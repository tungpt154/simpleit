"""prepare.py — SWE-15: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 67,0 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11] }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT; lệch thì báo để sửa bảng).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert abs(VO['total'] - 67.0) < .05 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper nghe được)
 'b2_dict': (2, 12, 'DICT'), 'b2_moi': (2, 15, 'mỗi'), 'b2_xoa': (2, 27, 'xóa.'),
 'b3_thu': (3, 6, 'thu'), 'b3_obj': (3, 14, 'object'), 'b3_dict': (3, 17, 'DICT'), 'b3_giu': (3, 20, 'vẫn'),
 'b4_1a': (4, 4, '1'), 'b4_gc': (4, 15, 'gọi'), 'b4_1b': (4, 19, '1'), 'b4_2k': (4, 24, '2'),
 'b5_can': (5, 7, 'cần'), 'b5_ne': (5, 13, 'chỉ'),
 'b6_tm': (6, 8, 'Trace'), 'b6_truoc': (6, 11, 'trước'), 'b6_sau': (6, 13, 'sau'), 'b6_cmp': (6, 15, 'so'), 'b6_dem': (6, 17, 'Trong'),
 'b7_max': (7, 11, 'max'), 'b7_run': (7, 15, 'cache'), 'b7_2k': (7, 25, '2000'),
 'b8_theo': (8, 0, 'Theo'), 'b8_theo2': (8, 15, 'theo'),
 'b9_leak': (9, 2, 'Leak'), 'b9_nc': (9, 9, 'không'), 'b9_nhung': (9, 12, 'nhưng'), 'b9_van': (9, 13, 'vẫn'), 'b9_eq': (9, 16, 'tham'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ đã lệch, sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; DUR = round(OUT['start'] + OUT['duration'] + 1.14, 3)
O0 = OUT['start']; X = {'trio0': O0 + .32, 'tts0': O0 + 2.02, 'pull0': O0 + 2.12, 'pull1': O0 + 3.82}
for i in range(1, 10): X[f'H{i}_0'] = round(BEAT[i + 1]['start'] - .30, 3); X[f'H{i}_1'] = round(X[f'H{i}_0'] + .46, 3)
K.update({k_: round(v, 3) for k_, v in X.items()}); K.update({'dur': DUR, 'end': DUR})
for i in range(1, 10): assert K[f'beat{i}_end'] <= K[f'H{i}_0'] + .02, ('hop chạm lời', i)
assert K['b6_dem'] + 1.9 < K['beat6_end'] + .6 and K['b7_run'] + 1 < K['beat7_end'] and K['H9_1'] < K['trio0'] and K['pull1'] < DUR

def wrap(words):
    one = ' '.join(words)
    if len(one) <= MAX: return [one]
    best, sc = [], 1e9
    for i in range(1, len(words)):
        a, b = ' '.join(words[:i]), ' '.join(words[i:])
        if len(a) > MAX or len(b) > MAX: continue
        s = abs(len(a) - len(b))
        if s < sc: best, sc = [a, b], s
    return best

# phụ đề: (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper mong đợi, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Có', 'Có garbage collector|mà bộ nhớ vẫn tăng mãi?'), (1, 9, 'xem', 'Xem ví dụ giả định này nhé.'),
 (2, 0, 'Giả', 'Giả sử một dịch vụ lưu|hồ sơ người dùng'), (2, 10, 'và', 'vào một dict toàn cục.'), (2, 15, 'mỗi', 'Mỗi người dùng mới thêm một|mục, và không có đoạn nào xoá.'),
 (3, 0, 'Gap', 'Garbage collector chỉ|thu hồi object'), (3, 9, 'không', 'không còn truy cập được.'), (3, 14, 'object', 'Object nằm trong dict toàn cục'), (3, 20, 'vẫn', 'vẫn truy cập được, nên nó|không bị thu hồi.'),
 (4, 0, 'Ta', 'Ta chạy thử. Sau 1000 người|dùng khác nhau,'), (4, 10, 'cache', 'cache có 1000 mục. Gọi|gc.collect,'), (4, 18, 'vẫn', 'vẫn 1000 mục. Thêm lên 2000'), (4, 26, 'người', 'người dùng, cache có 2000 mục.'),
 (5, 0, 'Bộ', 'Bộ thu gom không biết bạn còn|cần mục đó hay không.'), (5, 12, 'nó', 'Nó chỉ biết mục đó còn|truy cập được.'),
 (6, 0, 'Muốn', 'Muốn tìm chỗ tăng, chụp hai|snapshot bằng tracemalloc,'), (6, 11, 'trước', 'trước và sau, rồi so sánh.'), (6, 17, 'Trong', 'Trong demo, cache không|giới hạn tăng'), (6, 24, 'nhiều', 'nhiều hơn hẳn cache có|giới hạn.'),
 (7, 0, 'Khách', 'Cách sửa là giới hạn|kích thước.'), (7, 7, 'Với', 'Với lru_cache, đặt maxsize|bằng 128,'), (7, 15, 'cache', 'cache chỉ giữ tối đa 128|mục gần nhất.'), (7, 24, 'Chạy', 'Chạy 2000 người dùng, cache|vẫn dừng ở 128.'),
 (8, 0, 'Theo', 'Theo mình, cache nào cũng|nên có giới hạn hoặc'), (8, 10, 'cách', 'cách xoá rõ ràng. Còn theo|mình, bộ nhớ'), (8, 19, 'tăng', 'tăng mà dữ liệu đó thật sự|cần thì chưa chắc là leak.'),
 (9, 0, 'Tóm', 'Tóm lại, leak khi có|garbage collector là object'), (9, 9, 'không', 'không cần nữa nhưng vẫn còn|được tham chiếu.'),
]
GLUE = ['garbage collector', 'gc.collect', '1000', '2000', '128']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[10]['start']
    c['t1'] = round(nxt - 0.04, 3)
    if c['t1'] - c['t0'] < HARD_MIN - 1e-6: c['t1'] = round(min(nxt, c['t0'] + HARD_MIN), 3)       # hở 0,04 s không đủ 1,5 s: nối sát cụm sau
cues[0]['t0'] = 0.0
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if ' ' in gph and gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
    for gph in GLUE: c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, round(c['t1'] - c['t0'], 3))
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[10]['words']):
    t = max(w['t0'], OUT['start'] + .1); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11 and OUTW[-1] < K['pull1']
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s)")
