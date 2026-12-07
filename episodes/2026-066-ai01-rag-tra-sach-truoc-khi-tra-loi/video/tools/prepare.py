"""prepare.py — một nguồn thời gian cho hình, nhạc, mix, phụ đề: ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; không cần venv)
Vào : ../../assets/audio/vo.vi/vo.json (mốc nhịp, chữ hiển thị có số), ../words.json (mốc từng từ, Whisper), ../../pronunciation.tsv
Ra  : ../timeline.json { dur, bpm, s16, K{tên: giây}, cues[{t0,t1,text,burn}] }
  K    = mốc hành động gắn vào từ trong lời đọc (beat, chỉ số từ trong words.json), làm tròn về lưới móc kép 96 BPM.
  cues = phụ đề: chữ hiển thị (0.3, 64 bit) — thời gian chia theo SỐ ÂM TIẾT ĐỌC THẬT trong khoảng nói của nhịp, đầu cụm bám mốc từ Whisper gần nhất.
         Mỗi cụm ≤ 2 dòng × 30 ký tự, hiện ≥ 1,8 s (STYLE.md §4 / DIRECTOR §7). burn=false: chỉ vào .srt (cảnh số khổng lồ mở đầu).
"""
import csv, json, os, re, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json')))}
LEX = {r['term']: r['tts'] for r in csv.DictReader((l for l in open(os.path.join(EP, 'pronunciation.tsv'), encoding='utf-8') if not l.startswith('#')), delimiter='\t')}
BPM = 100; S16 = 60 / BPM / 4
MAX = 30            # ký tự/dòng (khung đối xứng 720 px, Inter 500 40 px)
MIN_HOLD = 1.8   # mục tiêu khi chia cụm (STYLE §4)
HARD_MIN = 1.5   # sàn bắt buộc: câu nói < 3,6 s mà không vừa 2 dòng thì không thể chia thành 2 × 1,8 s (docs/04: ≥ 1,2 s)
GLUE = ['chatbot: công ty', 'trả lời', '6 điểm', 'mô phỏng', 'truy xuất', 'bộ nhớ', 'đơn giản', 'có thể', 'cập nhật', 'Bước 1', 'Bước 2', 'Bước 3', 'năm 2020', 'năm 2023', '12 ngày phép', 'ngày phép', 'tài liệu', 'mô hình', 'sáu mô hình', 'câu trả lời', 'thế nào,']  # không ngắt dòng/cụm giữa các cụm này
NB = '\u00a0'
NO_BURN_BEFORE = 0.0  # phụ đề có từ giây 0 (không có cảnh số khổng lồ)


def wt(beat, i):
    """Mốc bắt đầu từ thứ i của nhịp (Whisper); không sớm hơn đầu nhịp (từ đầu tiên hay bị lệch do đệm 0,5 s)."""
    b = WORDS[beat]
    return max(b['words'][i]['t0'], b['start'])


snap = lambda t: round(round(t / S16) * S16, 4)
A = {  # tên: (nhịp, chỉ số từ) — chỉ số theo words.json (xem bảng `python3 tools/prepare.py --words`)
    'b1_cong': (1, 5), 'b1_may': (1, 10), 'b1_chua': (1, 12), 'b1_noibo': (1, 17), 'b1_doan': (1, 22),
    'b2_rag': (2, 5), 'b2_tra': (2, 7), 'b2_roi': (2, 11),
    'b3_rag': (3, 1), 'b3_3': (3, 3), 'b3_b1': (3, 5), 'b3_truy': (3, 7), 'b3_toi': (3, 12), 'b3_vi': (3, 15), 'b3_prom': (3, 25),
    'b4_b2': (4, 0), 'b4_ghep': (4, 2), 'b4_prompt': (4, 9), 'b4_tuc': (4, 10), 'b4_b3': (4, 17), 'b4_mohinh': (4, 19), 'b4_dua': (4, 23),
    'b5_bang': (5, 0), 'b5_dem': (5, 6), 'b5_doan': (5, 9), 'b5_6': (5, 13), 'b5_nen': (5, 15), 'b5_chon': (5, 17), 'b5_he': (5, 18), 'b5_khac': (5, 26),
    'b6_gia': (6, 0), 'b6_dao': (6, 7), 'b6_12': (6, 9), 'b6_nam': (6, 13), 'b6_them': (6, 14), 'b6_kho': (6, 22), 'b6_ma': (6, 25),
    'b7_thuat': (7, 0), 'b7_rag': (7, 2), 'b7_bai': (7, 6), 'b7_nam': (7, 8), 'b7_ytuong': (7, 10), 'b7_bonho': (7, 15), 'b7_voi': (7, 22), 'b7_ngoai': (7, 24),
    'b7_ngaynay': (7, 29), 'b7_dua': (7, 36), 'b7_prompt': (7, 41),
    'b8_nhung': (8, 0), 'b8_giam': (8, 3), 'b8_khong': (8, 6), 'b8_nc': (8, 10), 'b8_6': (8, 17), 'b8_yeu': (8, 23), 'b8_tl': (8, 26), 'b8_hoac': (8, 32),
    'b8_theo': (8, 37), 'b8_doan': (8, 39), 'b8_sai': (8, 43), 'b8_kho': (8, 48),
    'b9_tom': (9, 0), 'b9_rag': (9, 2), 'b9_dua': (9, 4), 'b9_prom': (9, 10), 'b9_tra': (9, 15), 'b9_phan': (9, 17), 'b9_sau': (9, 29),
}
K = {k: snap(wt(*v)) for k, v in A.items()}
for b in VO['beats']:  # đầu/cuối từng nhịp (không làm tròn: là mốc của file âm thanh)
    K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUTRO = next(b for b in VO['beats'] if b.get('kind') == 'outro')
DUR = round(OUTRO['start'] + OUTRO['duration'] + 1.5, 3)


NUMSYL = {'12': 2, '6': 1, '3': 1, '1': 1, '2': 1, '2020': 7, '2023': 8}


def syl(w):
    core = w.strip('.,?!:;').replace(NB, ' ')
    if core in NUMSYL: return NUMSYL[core]
    return len(LEX[core].split()) if core in LEX else len(core.split())


def glue(text):
    text = unicodedata.normalize('NFC', text)   # vo.json có thể chứa chữ dạng NFD ("thế") → so khớp hỏng
    for g in map(lambda x: unicodedata.normalize('NFC', x), GLUE): text = re.sub(re.escape(g), g.replace(' ', NB), text, flags=re.I)
    return text


def wrap(words):
    """≤ 2 dòng × MAX, cân nhau; [] nếu không xếp được."""
    one = ' '.join(words)
    if len(one) <= MAX: return [one]
    best, sc = [], 1e9
    for i in range(1, len(words)):
        a, b = ' '.join(words[:i]), ' '.join(words[i:])
        if len(a) > MAX or len(b) > MAX: continue
        s = abs(len(a) - len(b)) - (8 if re.search(r'[,;:]$', words[i - 1]) else 0)
        if s < sc: best, sc = [a, b], s
    return best


cues = []
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    ws = glue(b['text'].replace('R A G', 'RAG')).split(' ')
    ws = [w for w in ws if w]
    inner = set()   # ranh giới từ nằm BÊN TRONG một câu vừa một dòng: không bao giờ cắt ở đó
    a0 = 0
    for e0 in range(len(ws)):
        if re.search(r'[.?!]$', ws[e0]) or e0 == len(ws) - 1:
            if len(' '.join(ws[a0:e0 + 1])) <= MAX: inner.update(range(a0 + 1, e0 + 1))
            a0 = e0 + 1
    asr = [w for w in WORDS[b['beat']]['words']]
    s0 = max(b['start'], asr[0]['t0']); s1 = min(b['start'] + b['duration'], asr[-1]['t1'])
    tot = sum(syl(w) for w in ws); acc = 0; times = []
    for w in ws:  # thời điểm bắt đầu mỗi từ hiển thị, theo âm tiết đọc thật
        times.append(s0 + (s1 - s0) * acc / tot); acc += syl(w)
    onsets = [max(x['t0'], b['start']) for x in asr]
    snapw = lambda t: min(onsets, key=lambda o: abs(o - t)) if min(abs(o - t) for o in onsets) < .25 else t
    tw = times + [s1]                                  # tw[i] = lúc bắt đầu từ i; tw[len] = hết lời
    # câu (kết ở . ? !); câu nói < 1,8 s gộp vào câu trước (câu đầu thì gộp vào câu sau)
    sent, a = [], 0
    for e in range(len(ws)):
        if re.search(r'[.?!]$', ws[e]) or e == len(ws) - 1: sent.append([a, e + 1]); a = e + 1
    units = []
    for u in sent:
        if units and tw[u[1]] - tw[u[0]] < MIN_HOLD: units[-1][1] = u[1]
        elif units and tw[units[-1][1]] - tw[units[-1][0]] < MIN_HOLD: units[-1][1] = u[1]
        else: units.append(u)
    for a, e in units:  # chia cân mỗi khối thành k phần: gần điểm chia đều theo thời gian, ưu tiên sau dấu phẩy, mỗi phần ≥ 1,8 s
        for k in range(1, e - a + 1):
            cuts, ok = [], True
            for q in range(1, k):
                tgt = tw[a] + (tw[e] - tw[a]) * q / k
                cand = range((cuts[-1] if cuts else a) + 1, e - (k - q) + 1)
                sc = lambda c: abs(tw[c] - tgt) - (1.0 if re.search(r'[.?!]$', ws[c - 1]) else .35 if re.search(r'[,;:]$', ws[c - 1]) else 0) + (99 if c in inner else 0) + (9 if tw[c] - tw[cuts[-1] if cuts else a] < (HARD_MIN if re.search(r'[.?!]$', ws[c - 1]) else MIN_HOLD) or tw[e] - tw[c] < MIN_HOLD * (k - q) else 0)  # cắt đúng cuối câu thì chấp nhận phần ≥ 1,5 s
                if not cand: ok = False; break
                cuts.append(min(cand, key=sc))
            parts = list(zip([a] + cuts, cuts + [e]))
            if ok and all(wrap(ws[x:y]) for x, y in parts): break
        for x, y in parts:
            cues.append({'t0': round(snapw(tw[x]), 3), 'text': '\n'.join(wrap(ws[x:y])), 'beat': b['beat']})
    cues[-1]['speech_end'] = round(s1, 3)
# t1 = đầu cụm sau (liền mạch); cụm cuối của nhịp: tối đa nói xong + 0,6 s hoặc tới cụm sau
for k, c in enumerate(cues):
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    c['t1'] = round(min(nxt, c['speech_end'] + 0.6) if 'speech_end' in c else nxt, 3)
# gộp cụm < 1,8 s vào cụm trước (cùng nhịp) nếu còn vừa 2 dòng, không thì vào cụm sau
k = 0
while k < len(cues):
    c = cues[k]
    if c['t1'] - c['t0'] < MIN_HOLD:
        for o in ([k - 1] if k and cues[k - 1]['beat'] == c['beat'] else []) + ([k + 1] if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] else []):
            a, z = sorted([o, k]); merged = wrap((cues[a]['text'] + ' ' + cues[z]['text']).replace('\n', ' ').split(' '))  # split() không tham số cũng tách NBSP
            if merged:
                cues[a] = {**cues[a], 'text': '\n'.join(merged), 't1': cues[z]['t1'], **({'speech_end': cues[z]['speech_end']} if 'speech_end' in cues[z] else {})}
                del cues[z]; k = max(0, a - 1); break
        else:
            k += 1
        continue
    k += 1
# cụm < 1,8 s vì mốc ước lượng lệch nhẹ: dời ranh giới với cụm sau (cùng nhịp) muộn lại, miễn cụm sau vẫn ≥ 1,8 s
for k in range(len(cues) - 1):
    c, n = cues[k], cues[k + 1]
    if c['t1'] - c['t0'] < MIN_HOLD and n['beat'] == c['beat'] and c['t1'] == n['t0']:
        span = n['t1'] - c['t0']   # đủ chỗ thì cho cụm này 1,8 s; không thì chia đôi khoảng của hai cụm
        c['t1'] = n['t0'] = round(c['t0'] + (MIN_HOLD if span >= 2 * MIN_HOLD else span / 2), 3)
# cụm vẫn < 1,8 s (cuối nhịp, không gộp được): kéo dài vào khoảng lặng sau nó, không vượt cụm kế
for k, c in enumerate(cues):
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    if c['t1'] - c['t0'] < MIN_HOLD: c['t1'] = round(min(nxt, c['t0'] + MIN_HOLD), 3)
# nhịp 1: tay chỉnh (câu đầu 55 ký tự: tách "công ty" khỏi "ty" sẽ xấu, còn 2 cụm tự động < 1,5 s)
B1 = [(0.0, 1.6, 'Giả sử bạn hỏi chatbot:'), (1.6, 3.3, 'công\u00a0ty cho nghỉ phép\nmấy ngày?'), (3.3, 5.98, 'Nó chưa thấy tài liệu\nnội bộ, nên có thể đoán.')]
cues = [{'t0': a, 't1': b, 'text': x, 'beat': 1} for a, b, x in B1] + [c for c in cues if c['beat'] != 1]
for c in cues:
    c['burn'] = c['t0'] >= NO_BURN_BEFORE
    c.pop('speech_end', None)

# tự kiểm: không mất chữ, ≤ 2 dòng × 30, mỗi cụm ≥ 1,8 s, không chồng nhau
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    got = ' '.join(c['text'].replace('\n', ' ') for c in cues if c['beat'] == b['beat']).replace(NB, ' ')
    assert got == unicodedata.normalize('NFC', ' '.join(b['text'].replace('R A G', 'RAG').split())), (b['beat'], got)
for k, c in enumerate(cues):
    assert all(len(l) <= MAX for l in c['text'].split('\n')) and c['text'].count('\n') <= 1, c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c)
    assert k == 0 or c['t0'] >= cues[k - 1]['t1'] - 1e-6, ('chồng', c)

# ── sửa sau QA: bật cụm đúng lúc từ đầu cụm được NÓI (mốc Whisper của VO thật), thay vì ước lượng theo âm tiết
import difflib
def _norm(w): return re.sub(r'[^\w]', '', unicodedata.normalize('NFC', w).lower())
RETIME = []
for b in VO['beats']:
    if b.get('kind') == 'outro' or b['beat'] == 1: continue
    cs = [c for c in cues if c['beat'] == b['beat']]
    toks = []   # (chỉ số cụm, từ chuẩn hoá)
    for ci, c in enumerate(cs):
        for w in re.split(r'[\s\u00a0]+', c['text']):
            if _norm(w): toks.append((ci, _norm(w)))
    asr = [(x, _norm(x['w'])) for x in WORDS[b['beat']]['words'] if _norm(x['w'])]
    sm = difflib.SequenceMatcher(None, [t[1] for t in toks], [t[1] for t in asr], autojunk=False)
    first = {}
    for ci in range(len(cs)): first[ci] = next(i for i, t in enumerate(toks) if t[0] == ci)
    amap = {}
    for blk in sm.get_matching_blocks():
        for d in range(blk.size): amap[blk.a + d] = blk.b + d
    for ci, c in enumerate(cs):
        j = amap.get(first[ci])
        if j is None:   # từ đầu cụm bị Whisper nghe khác (vd. "Ý"): dùng từ khớp kế tiếp, lùi lại đúng số từ
            m = next((x for x in range(first[ci] + 1, first[ci] + 3) if x in amap and toks[x][0] == ci), None)
            if m is None or amap[m] - (m - first[ci]) < 0 or ci == 0: continue
            j = amap[m] - (m - first[ci])
            if cs[ci]['text'].startswith('RAG'): continue   # cụm 6: "R A G" đọc từng chữ, từ đầu nhịp 3 (10,17 s theo sóng âm) đã đúng
        on = max(asr[j][0]['t0'], b['start'])
        if abs(on - c['t0']) > .2: RETIME.append((c, round(on, 2)))
for c, on in RETIME:
    k = cues.index(c); old = c['t0']
    if k and abs(cues[k - 1]['t1'] - old) < 1e-6: cues[k - 1]['t1'] = round(min(on, cues[k - 1]['t1'] + .6), 3) if on > old else on
    c['t0'] = on
    print(f"retime cụm {k + 1}: {old:.2f} -> {on:.2f}")
for k, c in enumerate(cues):   # giữ ≥ 1,5 s và không chồng
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] and c['t1'] < nxt and nxt - c['t1'] < 1.0: c['t1'] = nxt   # không để hở giữa hai cụm cùng nhịp
    if c['t1'] > nxt: c['t1'] = nxt
    if c['t1'] - c['t0'] < HARD_MIN - 1e-6:
        need = round(c['t0'] + HARD_MIN, 3)
        if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] and need - nxt <= .2: cues[k + 1]['t0'] = need; c['t1'] = need   # đẩy cụm sau trễ ≤ 0,2 s
        else: c['t1'] = round(min(nxt, need), 3)
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn sau retime', k + 1, c)
for c in cues:   # quy tắc loạt: số viết bằng chữ số trong phụ đề (VO giữ nguyên "sáu")
    c['text'] = re.sub(r'\bsáu([\s\u00a0]+mô)', lambda m: '6' + m.group(1), c['text'])
cues.append({'t0': OUTRO['start'], 't1': round(OUTRO['start'] + OUTRO['duration'] + .6, 3), 'text': '\n'.join(wrap(OUTRO['text'].split())), 'beat': OUTRO['beat'], 'burn': False})  # chỉ vào .srt
json.dump({'dur': DUR, 'bpm': BPM, 's16': S16, 'K': K, 'cues': cues, 'outro': OUTRO['text']},
          open(os.path.join(V, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f'timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c["t1"] - c["t0"] for c in cues):.2f}s)')
