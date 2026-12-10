"""prepare.py (IT-23) — một nguồn thời gian cho hình, nhạc, mix, phụ đề: ../timeline.json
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
BPM = 96; S16 = 60 / BPM / 4
MAX = 30            # ký tự/dòng (khung đối xứng 720 px, Inter 500 40 px)
MIN_HOLD = 1.8   # mục tiêu khi chia cụm (STYLE §4)
HARD_MIN = 1.5   # sàn bắt buộc: câu nói < 3,6 s mà không vừa 2 dòng thì không thể chia thành 2 × 1,8 s (docs/04: ≥ 1,2 s)
GLUE = ['đường dẫn app', 'đường dẫn api', 'reverse proxy', 'forward proxy', 'backend A', 'backend B', 'load balancing', 'X-Forwarded-For', 'ví dụ', 'giả định', 'tiền tố', 'đường dẫn', 'người dùng', 'tên host', 'điểm đơn lẻ', 'Theo mình', 'có thể', 'không thấy', 'Python 3.9.6', 'giao diện', 'kết nối', 'dữ liệu', 'địa chỉ', 'chứng chỉ', 'phù hợp', 'phổ biến']  # không ngắt dòng/cụm giữa các cụm này
NB = '\u00a0'
NO_BURN_BEFORE = 0.0  # phụ đề có từ giây 0 (không có cảnh số khổng lồ)


def wt(beat, i):
    """Mốc bắt đầu từ thứ i của nhịp (Whisper); không sớm hơn đầu nhịp (từ đầu tiên hay bị lệch do đệm 0,5 s)."""
    b = WORDS[beat]
    return max(b['words'][i]['t0'], b['start'])


snap = lambda t: round(round(t / S16) * S16, 4)
A = {  # tên: (nhịp, chỉ số từ trong words.json); chỉ số lấy theo words.json của tập này
    'b1_app': (1, 11), 'b1_api': (1, 17), 'b1_ai': (1, 28), 'b1_req': (1, 30),
    'b2_rev': (2, 4), 'b2_dung': (2, 7), 'b2_nhan': (2, 11), 'b2_chuyen': (2, 15), 'b2_tra': (2, 21), 'b2_client': (2, 24),
    'b3_fwd': (3, 3), 'b3_chon': (3, 6), 'b3_rev': (3, 8), 'b3_phia': (3, 11), 'b3_nen': (3, 13), 'b3_khong': (3, 17),
    'b4_req': (4, 4), 'b4_A': (4, 9), 'b4_req2': (4, 10), 'b4_B': (4, 15), 'b4_cat': (4, 16),
    'b5_cong': (5, 0), 'b5_chon': (5, 4), 'b5_duong': (5, 7), 'b5_load': (5, 12), 'b5_cache': (5, 14), 'b5_giu': (5, 16), 'b5_https': (5, 22),
    'b6_ket': (6, 2), 'b6_proxy': (6, 6), 'b6_ip': (6, 7), 'b6_header': (6, 13), 'b6_fwded': (6, 14), 'b6_x': (6, 16), 'b6_pho': (6, 21), 'b6_spec': (6, 25),
    'b7_nhung': (7, 0), 'b7_gia': (7, 5), 'b7_trong': (7, 7), 'b7_client': (7, 9), 'b7_proxy': (7, 14), 'b7_noi': (7, 16), 'b7_chi': (7, 20), 'b7_proxy2': (7, 24),
    'b8_tat': (8, 3), 'b8_tra': (8, 6), 'b8_502': (8, 7), 'b8_la': (8, 8), 'b8_theo': (8, 13), 'b8_nang': (8, 17), 'b8_no': (8, 20),
    'b9_rev': (9, 2), 'b9_dung': (9, 4), 'b9_nhan': (9, 8), 'b9_chuyen': (9, 13),
}
K = {k: snap(wt(*v)) for k, v in A.items()}
for b in VO['beats']:  # đầu/cuối từng nhịp (không làm tròn: là mốc của file âm thanh)
    K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUTRO = next(b for b in VO['beats'] if b.get('kind') == 'outro')
DUR = round(OUTRO['start'] + OUTRO['duration'] + 1.5, 3)


NUMSYL = {'1': 1, '2': 1}


def syl(w):
    core = w.strip('.,?!:;').replace(NB, ' ')
    if core in NUMSYL: return NUMSYL[core]
    return len(LEX[core].split()) if core in LEX else len(core.split())


def glue(text):
    text = unicodedata.normalize('NFC', text)   # vo.json có thể chứa chữ dạng NFD ("thế") → so khớp hỏng
    for g in map(lambda x: unicodedata.normalize('NFC', x), GLUE): text = re.sub(re.escape(g), lambda m: m.group(0).replace(' ', NB), text, flags=re.I)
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
    ws = glue(b['text']).split(' ')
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
for c in cues:
    c['burn'] = c['t0'] >= NO_BURN_BEFORE
    c.pop('speech_end', None)

# tự kiểm: không mất chữ, ≤ 2 dòng × 30, mỗi cụm ≥ 1,8 s, không chồng nhau
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    got = ' '.join(c['text'].replace('\n', ' ') for c in cues if c['beat'] == b['beat']).replace(NB, ' ')
    assert got == unicodedata.normalize('NFC', ' '.join(b['text'].split())), (b['beat'], got)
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
        on = max(asr[j][0]['t0'], b['start'])
        if abs(on - c['t0']) > .2: RETIME.append((c, round(on, 2)))
for c, on in RETIME:
    k = cues.index(c); old = c['t0']
    if k and cues[k - 1]['beat'] == c['beat']: on = round(max(on, cues[k - 1]['t0'] + HARD_MIN), 3)   # không rút cụm trước dưới 1,5 s
    if abs(on - old) < .03: continue
    if k and abs(cues[k - 1]['t1'] - old) < 1e-6: cues[k - 1]['t1'] = round(min(on, cues[k - 1]['t1'] + .6), 3) if on > old else on
    c['t0'] = on
    print(f"retime cụm {k + 1}: {old:.2f} -> {on:.2f}")
def _merge_short():   # cụm < 1,5 s sau retime: gộp với cụm kề (cùng nhịp) nếu còn vừa 2 dòng × 30
    k = 0
    while k < len(cues):
        c = cues[k]
        if c['t1'] - c['t0'] < HARD_MIN - 1e-6:
            for o in ([k + 1] if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] else []) + ([k - 1] if k and cues[k - 1]['beat'] == c['beat'] else []):
                a, z = sorted([o, k]); merged = wrap((cues[a]['text'] + ' ' + cues[z]['text']).replace('\n', ' ').split(' '))
                if merged:
                    cues[a] = {**cues[a], 'text': '\n'.join(merged), 't1': cues[z]['t1']}; del cues[z]; k = max(0, a - 1); break
            else: k += 1
            continue
        k += 1
_merge_short()
for k, c in enumerate(cues):   # giữ ≥ 1,5 s và không chồng
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] and c['t1'] < nxt and nxt - c['t1'] < 1.0: c['t1'] = nxt   # không để hở giữa hai cụm cùng nhịp
    if c['t1'] > nxt: c['t1'] = nxt
    if c['t1'] - c['t0'] < HARD_MIN - 1e-6:
        need = round(c['t0'] + HARD_MIN, 3)
        if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] and need - nxt <= .2: cues[k + 1]['t0'] = need; c['t1'] = need   # đẩy cụm sau trễ ≤ 0,2 s
        else: c['t1'] = round(min(nxt, need), 3)
_merge_short()
for k, c in enumerate(cues): assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6 and (k == 0 or c['t0'] >= cues[k - 1]['t1'] - 1e-6), ('cụm quá ngắn/chồng sau retime', k + 1, c)
cues.append({'t0': OUTRO['start'], 't1': round(OUTRO['start'] + OUTRO['duration'] + .6, 3), 'text': '\n'.join(wrap(OUTRO['text'].split())), 'beat': OUTRO['beat'], 'burn': False})  # chỉ vào .srt
json.dump({'dur': DUR, 'bpm': BPM, 's16': S16, 'K': K, 'cues': cues, 'outro': OUTRO['text']},
          open(os.path.join(V, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f'timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c["t1"] - c["t0"] for c in cues):.2f}s)')
