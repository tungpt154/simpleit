"""prepare.py — một nguồn thời gian cho hình, nhạc, mix, phụ đề: ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; không cần venv)
Vào : ../../assets/audio/vo.vi/vo.json (mốc nhịp), ../words.json (mốc từng từ, Whisper), ../../pronunciation.tsv
Ra  : ../timeline.json { dur, bpm, K{tên: giây}, scenes{s1..s10: giây}, cues[{t0,t1,text,burn}] }
  Lưới tempo CỐ ĐỊNH 120 BPM (phách 0,5 s, móc đơn 0,25 s, móc kép 0,125 s). Lời đọc không nằm trên lưới nên:
  - K  = mốc hành động gắn vào CỤM TỪ trong lời đọc (tìm theo tts_text, đối chiếu với Whisper), làm tròn về lưới móc kép;
  - scenes = đầu mỗi cảnh = phách gần lời nhất, không muộn hơn lời quá 0,1 s và không cắt vào lời nhịp trước ⇒ ô nhịp cuối của đoạn dài/ngắn khác 4 phách.
  - cues = phụ đề: ≤ 2 dòng × 30 ký tự, ≥ 1,8 s (sàn 1,5 s), thời gian chia theo số âm tiết đọc thật, đầu cụm bám mốc từ Whisper.
"""
import csv, difflib, json, os, re, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json')))}
LEX = {r['term']: r['tts'] for r in csv.DictReader((l for l in open(os.path.join(EP, 'pronunciation.tsv'), encoding='utf-8') if not l.startswith('#')), delimiter='\t')}
BPM = 120; BEAT = 60 / BPM; S8 = BEAT / 2; S16 = BEAT / 4
MAX = 30; MIN_HOLD = 1.8; HARD_MIN = 1.5
NB = ' '
GLUE = ['12 service', 'Vòng 1', 'Vòng 2', 'Vòng 3', 'Vòng 4', 'hãng cloud', 'bốn vòng', 'theo Fowler', 'Theo mình', 'theo mình', 'chưa nên!', 'nên cân nhắc!',
        'văn hoá DevOps', 'Chưa chắc?', 'chia module', 'qua API', 'so với monolith', 'monolith tương đương']
nfc = lambda s: unicodedata.normalize('NFC', s)
norm = lambda w: re.sub(r'[^\w]', '', nfc(w).lower())
snap16 = lambda t: round(round(t / S16) * S16, 4)


def tts_tokens(beat):
    b = next(x for x in VO['beats'] if x['beat'] == beat)
    return [w for w in re.split(r'[\s]+', nfc(b['tts_text'])) if w]


_MAP = {}
def time_map(beat):
    """chỉ số token tts_text → thời điểm bắt đầu (Whisper nếu khớp, nội suy nếu không)."""
    if beat in _MAP: return _MAP[beat]
    tt = [norm(w) for w in tts_tokens(beat)]; ww = WORDS[beat]['words']; wn = [norm(w['w']) for w in ww]
    sm = difflib.SequenceMatcher(None, tt, wn, autojunk=False); known = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): known[a + k] = ww[b + k]['t0']
    st = WORDS[beat]['start']; en = WORDS[beat]['end']
    xs = [-1] + sorted(known) + [len(tt)]; ts = {-1: st, len(tt): en, **known}
    out = []
    for i in range(len(tt)):
        if i in known: out.append(max(known[i], st)); continue
        lo = max(x for x in xs if x < i); hi = min(x for x in xs if x > i)
        out.append(ts[lo] + (ts[hi] - ts[lo]) * (i - lo) / (hi - lo))
    _MAP[beat] = out; return out


def P(beat, phrase, nth=0):
    """thời điểm bắt đầu của cụm (tts_text, không phân biệt hoa/thường) trong nhịp."""
    tt = [norm(w) for w in tts_tokens(beat)]; ph = [norm(w) for w in phrase.split()]; hits = []
    for i in range(len(tt) - len(ph) + 1):
        if tt[i:i + len(ph)] == ph: hits.append(i)
    assert len(hits) > nth, (beat, phrase, hits)
    return time_map(beat)[hits[nth]]


# tên: (nhịp, cụm trong tts_text, lần xuất hiện)
A = {
    # B1 hook
    'b1_12': (1, 'mười hai'), 'b1_goi': (1, 'gọi hàm'), 'b1_qua': (1, 'qua mạng'), 'b1_loi': (1, 'lỗi nằm'), 'b1_khoan': (1, 'rất khó'),
    # B2
    'b2_micro': (2, 'microservices'), 'b2_moi': (2, 'mỗi service'), 'b2_goi': (2, 'gọi nhau'), 'b2_loiich': (2, 'lợi ích'), 'b2_trienkhai': (2, 'triển khai'),
    # B3
    'b3_gia': (3, 'cái giá'), 'b3_goi': (3, 'gọi qua mạng'), 'b3_dulieu': (3, 'dữ liệu'), 'b3_vanhanh': (3, 'phải vận hành'), 'b3_log': (3, 'log'),
    'b3_choi': (3, 'mình chơi'), 'b3_bon': (3, 'bốn vòng'), 'b3_phanquyet': (3, 'phán quyết'), 'b3_rutra': (3, 'rút ra'),
    # B4 vòng 1
    'b4_vong': (4, 'vòng một'), 'b4_doi': (4, 'đội chưa'), 'b4_tailieu': (4, 'tài liệu'), 'b4_vanhoa': (4, 'văn hoá'), 'b4_trienkhai': (4, 'triển khai'), 'b4_giamsat': (4, 'giám sát'),
    'b4_neu': (4, 'nếu chưa'), 'b4_theomink': (4, 'theo mình'), 'b4_chuanen': (4, 'chưa nên'),
    # B5 vòng 2
    'b5_vong': (5, 'vòng hai'), 'b5_chuahieu': (5, 'chưa hiểu'), 'b5_ranhgioi': (5, 'ranh giới'), 'b5_fowler': (5, 'fowler'), 'b5_chuyen': (5, 'chuyển chức'),
    'b5_khohon': (5, 'khó hơn'), 'b5_theomink': (5, 'theo mình'), 'b5_chuanen': (5, 'chưa nên'),
    # B6 vòng 3
    'b6_vong': (6, 'vòng ba'), 'b6_sanpham': (6, 'sản phẩm'), 'b6_chuachac': (6, 'chưa chắc'), 'b6_ykien': (6, 'đây là'), 'b6_fowler': (6, 'fowler'),
    'b6_monolith': (6, 'monolith'), 'b6_chuatn': (6, 'dù giới'),
    # B7 vòng 4
    'b7_vong': (7, 'vòng bốn'), 'b7_mien': (7, 'domain nghiệp'), 'b7_thaydoi': (7, 'thay đổi'), 'b7_doidu': (7, 'đội đủ'), 'b7_theobang': (7, 'theo bảng'),
    'b7_hop': (7, 'microservices'), 'b7_theomink': (7, 'theo mình'), 'b7_nencannhac': (7, 'nên cân'),
    # B8 vòng thưởng
    'b8_chuachac': (8, 'chưa chắc'), 'b8_fowler': (8, 'fowler'), 'b8_monolith': (8, 'monolith'), 'b8_module': (8, 'chia'), 'b8_theomink': (8, 'theo mình'),
    'b8_khongdb': (8, 'không đảm'), 'b8_tachsau': (8, 'tách sau'), 'b8_giu': (8, 'giữ hệ'),
    # B9
    'b9_tailieu': (9, 'tài liệu'), 'b9_moi': (9, 'mỗi service'), 'b9_cahe': (9, 'cả hệ'), 'b9_soVoi': (9, 'so với'), 'b9_theomink': (9, 'theo mình'),
    'b9_khongte': (9, 'không tệ'), 'b9_dungcho': (9, 'đúng chỗ'), 'b9_saicho': (9, 'sai chỗ'),
}
K = {k: snap16(P(*v)) for k, v in A.items()}
K['b2_micro'] = snap16(VO['beats'][1]['start'])   # từ dài đầu nhịp: mốc Whisper muộn
for b in VO['beats']:
    K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUTRO = next(b for b in VO['beats'] if b.get('kind') == 'outro')
DUR = round(OUTRO['start'] + OUTRO['duration'] + 1.1, 3)

# đầu mỗi cảnh: phách (0,5 s) trong [hết lời nhịp trước − 0,05 ; đầu lời + 0,1], gần đầu lời nhất; không có thì móc đơn; không có thì móc kép
scenes = {'s1': 0.0}
beats = [b for b in VO['beats']]
for i, b in enumerate(beats[1:], start=1):
    prev_end = beats[i - 1]['start'] + beats[i - 1]['duration']; lo, hi = prev_end - 0.05, b['start'] + 0.1
    if b['beat'] == 9: lo = prev_end + 0.2   # khoảng lặng thật 0,9 s: hình đổi giữa im lặng, âm quay lại ở đầu lời
    for g in (BEAT, S8, S16):
        c = [k * g for k in range(int(lo / g), int(hi / g) + 2) if lo <= k * g <= hi]
        if c: scenes[f's{i + 1}'] = round((min(c) if b['beat'] == 9 else min(c, key=lambda x: abs(x - b['start']))), 4); break
    else: scenes[f's{i + 1}'] = round(b['start'], 4)


def syl(w):
    core = w.strip('.,?!:;()').replace(NB, ' ')
    return len(re.split(r'[\s-]+', LEX[core])) if core in LEX else len(core.split())


def glue(text):
    text = nfc(text)
    for g in map(nfc, GLUE): text = re.sub(re.escape(g), g.replace(' ', NB), text)
    return text


def wrap(words):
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
    ws = [w for w in glue(b['text']).split(' ') if w]
    inner = set(); a0 = 0
    for e0 in range(len(ws)):
        if re.search(r'[.?!]$', ws[e0]) or e0 == len(ws) - 1:
            if len(' '.join(ws[a0:e0 + 1])) <= MAX: inner.update(range(a0 + 1, e0 + 1))
            a0 = e0 + 1
    asr = WORDS[b['beat']]['words']
    s0 = max(b['start'], asr[0]['t0']); s1 = min(b['start'] + b['duration'], asr[-1]['t1'])
    tot = sum(syl(w) for w in ws); acc = 0; times = []
    for w in ws: times.append(s0 + (s1 - s0) * acc / tot); acc += syl(w)
    onsets = [max(x['t0'], b['start']) for x in asr]
    snapw = lambda t: min(onsets, key=lambda o: abs(o - t)) if min(abs(o - t) for o in onsets) < .25 else t
    tw = times + [s1]
    sent, a = [], 0
    for e in range(len(ws)):
        if re.search(r'[.?!]$', ws[e]) or e == len(ws) - 1: sent.append([a, e + 1]); a = e + 1
    units = []
    for u in sent:
        if units and tw[u[1]] - tw[u[0]] < MIN_HOLD: units[-1][1] = u[1]
        elif units and tw[units[-1][1]] - tw[units[-1][0]] < MIN_HOLD: units[-1][1] = u[1]
        else: units.append(u)
    for a, e in units:
        for k in range(1, e - a + 1):
            cuts, ok = [], True
            for q in range(1, k):
                tgt = tw[a] + (tw[e] - tw[a]) * q / k
                cand = range((cuts[-1] if cuts else a) + 1, e - (k - q) + 1)
                sc = lambda c: abs(tw[c] - tgt) - (1.0 if re.search(r'[.?!]$', ws[c - 1]) else .35 if re.search(r'[,;:]$', ws[c - 1]) else 0) + (99 if c in inner else 0) + (9 if tw[c] - tw[cuts[-1] if cuts else a] < (HARD_MIN if re.search(r'[.?!]$', ws[c - 1]) else MIN_HOLD) or tw[e] - tw[c] < MIN_HOLD * (k - q) else 0)
                if not cand: ok = False; break
                cuts.append(min(cand, key=sc))
            parts = list(zip([a] + cuts, cuts + [e]))
            if ok and all(wrap(ws[x:y]) for x, y in parts): break
        for x, y in parts:
            cues.append({'t0': round(snapw(tw[x]), 3), 'text': '\n'.join(wrap(ws[x:y])), 'beat': b['beat']})
    first = next(i for i, c in enumerate(cues) if c['beat'] == b['beat']); cues[first]['t0'] = round(b['start'] + 0.05, 3)   # từ đầu nhịp: Whisper hay báo muộn (đệm 0,5 s)
    cues[-1]['speech_end'] = round(s1, 3)
for k, c in enumerate(cues):
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    c['t1'] = round(min(nxt, c['speech_end'] + 0.6) if 'speech_end' in c else nxt, 3)
# QA lần 1: đổi cụm theo ĐẦU LỜI thật (words.json), không sớm hơn lời; cụm bị rút ngắn thì kéo cụm sau lùi để giữ ≥ 1,5 s
RETIME = {'chuyển chức': 42.50, 'nhiều so': 44.02, 'vẫn một': 65.56, 'Theo\u00a0mình, cách': 68.18, 'nhưng giữ': 70.40}
for pre, tn in RETIME.items():
    i = next(i for i, c in enumerate(cues) if c['text'].startswith(pre)); assert i, pre
    cues[i]['t0'] = tn; cues[i - 1]['t1'] = tn
k = 0
while k < len(cues):
    c = cues[k]
    if c['t1'] - c['t0'] < MIN_HOLD:
        for o in ([k - 1] if k and cues[k - 1]['beat'] == c['beat'] else []) + ([k + 1] if k + 1 < len(cues) and cues[k + 1]['beat'] == c['beat'] else []):
            a, z = sorted([o, k]); merged = wrap((cues[a]['text'] + ' ' + cues[z]['text']).replace('\n', ' ').split(' '))
            if merged:
                cues[a] = {**cues[a], 'text': '\n'.join(merged), 't1': cues[z]['t1'], **({'speech_end': cues[z]['speech_end']} if 'speech_end' in cues[z] else {})}
                del cues[z]; k = max(0, a - 1); break
        else: k += 1
        continue
    k += 1
for k in range(len(cues) - 1):
    c, n = cues[k], cues[k + 1]
    if c['t1'] - c['t0'] < MIN_HOLD and n['beat'] == c['beat'] and c['t1'] == n['t0']:
        span = n['t1'] - c['t0']
        c['t1'] = n['t0'] = round(c['t0'] + (MIN_HOLD if span >= 2 * MIN_HOLD else span / 2), 3)
for k, c in enumerate(cues):
    nxt = cues[k + 1]['t0'] if k + 1 < len(cues) else OUTRO['start']
    if c['t1'] - c['t0'] < MIN_HOLD: c['t1'] = round(min(nxt, c['t0'] + MIN_HOLD), 3)
for c in cues: c['burn'] = True; c.pop('speech_end', None)

for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    got = ' '.join(c['text'].replace('\n', ' ') for c in cues if c['beat'] == b['beat']).replace(NB, ' ')
    assert got == nfc(' '.join(b['text'].split())), (b['beat'], got)
for k, c in enumerate(cues):
    assert all(len(l) <= MAX for l in c['text'].split('\n')) and c['text'].count('\n') <= 1, c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c)
    assert k == 0 or c['t0'] >= cues[k - 1]['t1'] - 1e-6, ('chồng', c)

cues.append({'t0': OUTRO['start'], 't1': round(OUTRO['start'] + OUTRO['duration'] + .6, 3), 'text': '\n'.join(wrap(OUTRO['text'].split())), 'beat': OUTRO['beat'], 'burn': False})
json.dump({'dur': DUR, 'bpm': BPM, 'beat': BEAT, 's16': S16, 'K': K, 'scenes': scenes, 'cues': cues, 'outro': OUTRO['text']},
          open(os.path.join(V, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f'timeline.json: dur {DUR}s, {len(K)} mốc, {len(scenes)} cảnh, {len(cues)} cụm phụ đề (ngắn nhất {min(c["t1"] - c["t0"] for c in cues):.2f}s)')
print('scenes', scenes)
