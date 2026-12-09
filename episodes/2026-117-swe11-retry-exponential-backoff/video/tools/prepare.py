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
BPM = 84; S16 = 60 / BPM / 4
MAX = 30            # ký tự/dòng (khung đối xứng 720 px, Inter 500 40 px)
MIN_HOLD = 1.8   # mục tiêu khi chia cụm (STYLE §4)
HARD_MIN = 1.5   # sàn bắt buộc: câu nói < 3,6 s mà không vừa 2 dòng thì không thể chia thành 2 × 1,8 s (docs/04: ≥ 1,2 s)
GLUE = ['yêu cầu', 'giới hạn', 'ngẫu nhiên', 'thời gian chờ', 'khoảng ngẫu nhiên', 'cấp số nhân', 'sai quyền', 'hợp lệ', 'Service Unavailable', 'exponential backoff', 'quá tải', 'thử lại', 'ví dụ giả định', 'cùng lúc', 'ba client', 'mười lăm', 'ba mươi giây', 'Retry-After', 'tối đa năm lần gọi', 'mức bắt đầu', 'một giây', 'cấp số nhân', 'báo lỗi', 'ngày giờ', 'không idempotent', 'five x x', 'lần gọi']  # không ngắt dòng/cụm giữa các cụm này
NB = '\u00a0'
NO_BURN_BEFORE = 2.6  # 0–2.6 s: con số khổng lồ là thông điệp, không đè phụ đề (STYLE §4)


def wt(beat, i):
    """Mốc bắt đầu từ thứ i của nhịp (Whisper); không sớm hơn đầu nhịp (từ đầu tiên hay bị lệch do đệm 0,5 s)."""
    b = WORDS[beat]
    return max(b['words'][i]['t0'], b['start'])


snap = lambda t: round(round(t / S16) * S16, 4)
A = {  # tên: (nhịp, chỉ số từ trong words.json) — kiểm lại theo từng tập (words.json: Whisper vi trên lời đọc thật)
    'b2_trans': (2, 7), 'b2_perm': (2, 18),            # "Lỗi tạm thời" / "Lỗi vĩnh viễn"
    'b3_idem': (3, 4), 'b3_no': (3, 18), 'b3_unsure': (3, 23),   # "idempotent" / "Không idempotent" / "tự (thử lại)"
    'b4_up': (4, 4), 'b4_ceil': (4, 16), 'b4_par': (4, 18), 'b4_1': (4, 22), 'b4_dbl': (4, 24), 'b4_cap': (4, 27),   # "giả định" / "một (giây)" / "nhân (đôi)" / "30"
    'b5_3c': (5, 6), 'b5_fail': (5, 9), 'b5_same': (5, 17), 'b5_1': (5, 21), 'b5_3': (5, 22), 'b5_7': (5, 23), 'b5_15': (5, 24),
    'b6_jit': (6, 1), 'b6_vals': (6, 13), 'b6_sc': (6, 21),     # "jitter" / "Chạy thử với ba client" / "tản ra"
    'b7_hdr': (7, 6), 'b7_op': (7, 15), 'b7_fmt': (7, 23),      # "header" / "Nên cân nhắc" / "số (giây hoặc ngày giờ)"
    'b8_lim': (8, 9), 'b8_err': (8, 18),                         # "tối đa" / "báo (lỗi)"
    'b9_adj': (9, 15),                                           # "Hãy chỉnh theo dịch vụ"
}
K = {k: round(wt(*v), 3) for k, v in A.items()}                  # không làm tròn lưới nhạc: mốc xung phải đúng chỗ từ được nói
for b in VO['beats']:  # đầu/cuối từng nhịp (không làm tròn: là mốc của file âm thanh)
    K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUTRO = next(b for b in VO['beats'] if b.get('kind') == 'outro')
DUR = round(OUTRO['start'] + OUTRO['duration'] + 1.5, 3)
B = lambda n: next(b for b in VO['beats'] if b['beat'] == n)
K.update({'b5_poster': round(K['beat5_end'] - .08, 3), 'end': DUR})


def syl(w):
    core = w.strip('.,?!:;').replace(NB, ' ')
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
    c['burn'] = True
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

cues[0]['t0'] = 0.0
cues.append({'t0': OUTRO['start'], 't1': round(OUTRO['start'] + OUTRO['duration'] + .6, 3), 'text': '\n'.join(wrap(OUTRO['text'].split())), 'beat': OUTRO['beat'], 'burn': False})  # chỉ vào .srt
json.dump({'dur': DUR, 'bpm': BPM, 's16': S16, 'K': K, 'cues': cues, 'outro': OUTRO['text']},
          open(os.path.join(V, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f'timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c["t1"] - c["t0"] for c in cues):.2f}s)')
