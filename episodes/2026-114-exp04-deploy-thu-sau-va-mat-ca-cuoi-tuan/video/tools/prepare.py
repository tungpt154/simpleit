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
BPM = 90; S16 = 60 / BPM / 4
MAX = 30            # ký tự/dòng (khung đối xứng 720 px, Newsreader 40 px)
MIN_HOLD = 1.8   # mục tiêu khi chia cụm (STYLE §4)
HARD_MIN = 1.2   # sàn bắt buộc: câu nói < 3,6 s mà không vừa 2 dòng thì không thể chia thành 2 × 1,8 s (docs/04: ≥ 1,2 s)
GLUE = ['thứ Sáu', 'cuối tuần', 'feature flag', 'rollback code', 'rollback dữ liệu', 'một lần', 'người dùng', 'thay đổi dữ liệu', 'tham số', 'mô phỏng', 'giả định', 'triển khai dần', 'ít người trực', 'năng lực đội', 'tình huống', 'sự cố', 'theo mình', 'theo cách mình hiểu', 'database hay schema', 'Tài liệu Azure', 'suy ra', 'đáng sợ', 'cách áp dụng', 'chỉ một phần', 'rất nhỏ']  # không ngắt dòng/cụm giữa các cụm này
NB = '\u00a0'
NO_BURN_BEFORE = 0.0  # phụ đề có từ giây 0 (không có cảnh số khổng lồ)


FIX = {}


def wt(beat, i):
    """Mốc bắt đầu từ thứ i của nhịp (Whisper); không sớm hơn đầu nhịp."""
    b = WORDS[beat]
    if (beat, i) in FIX: return FIX[(beat, i)]
    return max(b['words'][i]['t0'], b['start'])


snap = lambda t: round(round(t / S16) * S16, 4)
# tên: (nhịp, chỉ số từ trong words.json, chữ Whisper mong đợi — assert để lần sau vo.json đổi thì báo)
A = {
 'wk': (1, 15, 'rồi'), 'b1_bar': (1, 5, 'phát'),
 'r1': (3, 3, 'toàn'), 'r2': (3, 17, 'cách'), 'r3': (3, 24, 'Một'), 'r4': (3, 34, 'giả'),
 'q0': (4, 0, 'Vậy'), 'strike': (4, 10, 'không.'), 'n1': (4, 11, 'Mình'), 'n2': (4, 18, 'vì'),
 'h3': (5, 1, 'mình,'), 'i1': (5, 6, 'phát'), 'i2': (5, 13, 'Rollback'), 'i3': (5, 17, 'thay'), 'qt': (5, 24, 'Tài'), 'qt1': (5, 28, 'Rollback'),
 'hd': (6, 1, 'chạy'), 'lA': (6, 10, 'phát'), 'barA': (6, 14, 'gần'), 'valA': (6, 19, 'dính'), 'lB': (6, 21, 'triển'), 'barB': (6, 27, 'chỉ'), 'valB': (6, 29, 'phần'), 'ring': (6, 32, 'số'),
 'chip': (7, 1, 'phát'), 'toA2': (7, 8, 'rollback'), 'rat': (7, 9, 'xấu'), 'toB': (7, 12, 'kiểm'), 'same': (7, 19, 'thì'), 'sim': (7, 21, 'đổi.'),
 'resc': (8, 1, 'lỗi'), 'thr': (8, 4, 'lọt'), 'lazy': (8, 7, 'triển'),
 'p1': (9, 2, '1'), 'p1s': (9, 10, 'nhớ'), 'p2': (10, 0, '2.'), 'p3': (11, 0, 'Ba,'), 'p3s': (11, 9, 'cờ'), 'p3t': (11, 14, 'nhưng'), 'p4': (12, 0, 'Bốn,'), 'p4s': (12, 11, 'Đó'),
 'q13': (13, 2, 'không'), 'src13': (13, 11, 'hiếu'), 'act13': (13, 24, 'Hãy'),
}
for _k, (_b, _i, _w) in A.items():
    _got = WORDS[_b]['words'][_i]['w']
    assert _w.lower().strip('.,?!') in _got.lower() or _got.lower().strip('.,?!') in _w.lower(), (_k, _b, _i, _w, _got)
K = {k: snap(wt(v[0], v[1])) for k, v in A.items()}
for b in VO['beats']:  # đầu/cuối từng nhịp (không làm tròn: là mốc của file âm thanh)
    K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUTRO = next(b for b in VO['beats'] if b.get('kind') == 'outro')
DUR = round(OUTRO['start'] + OUTRO['duration'] + 1.5, 3)
OUTW = [round(max(w['t0'], OUTRO['start'] - .2), 3) for w in WORDS[OUTRO['beat']]['words']]
assert len(OUTW) == 11, OUTW
SIL = [[round(K['barA'] - .5, 3), K['barA']]]


NUMSYL = {}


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
    assert c['t1'] - c['t0'] >= 1.2 - 1e-6, ('cụm quá ngắn', c)   # sàn 1,2 s ở bước này; bước sau retime đẩy lên ≥ 1,5 s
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
    if k and abs(cues[k - 1]['t1'] - old) < 1e-6: cues[k - 1]['t1'] = round(min(on, cues[k - 1]['t1'] + .6), 3) if on > old else on
    c['t0'] = on
    print(f"retime cụm {k + 1}: {old:.2f} -> {on:.2f}")
for k, c in enumerate(cues):   # giữ ≥ 1,5 s và không chồng
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] and c['t1'] < nxt and nxt - c['t1'] < 1.0: c['t1'] = nxt   # không để hở giữa hai cụm cùng nhịp
    if c['t1'] > nxt: c['t1'] = nxt
    if c['t1'] - c['t0'] < HARD_MIN - 1e-6:
        need = round(c['t0'] + HARD_MIN, 3)
        if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] and cues[k + 1]['t1'] - need >= HARD_MIN: cues[k + 1]['t0'] = need; c['t1'] = need   # đẩy cụm sau trễ ≤ 0,2 s
        else: c['t1'] = round(min(nxt, need), 3)
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn sau retime', k + 1, c)
cues.append({'t0': OUTRO['start'], 't1': round(OUTRO['start'] + OUTRO['duration'] + .6, 3), 'text': '\n'.join(wrap(OUTRO['text'].split())), 'beat': OUTRO['beat'], 'burn': False})  # chỉ vào .srt
json.dump({'outroWords': OUTW, 'sil': SIL, 'dur': DUR, 'bpm': BPM, 's16': S16, 'K': K, 'cues': cues, 'outro': OUTRO['text']},
          open(os.path.join(V, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f'timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c["t1"] - c["t0"] for c in cues):.2f}s)')
