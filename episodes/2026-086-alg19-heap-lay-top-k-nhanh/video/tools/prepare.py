"""prepare.py — ALG-19 (microgame): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 75,34 s), ../words.json (mốc từng từ, Whisper medium)
  A = mốc gắn vào TỪ (nhịp, chỉ số từ, chữ Whisper nghe được — ASSERT). cues = phụ đề ≤ 2 dòng × 30 ký tự, ≥ 1,4 s, NFC, split(' '), cụm cố định không ngắt dòng (GLUE)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 75.34 and len(VO['beats']) == 8, 'vo.json đã đổi: kiểm lại bảng A, cues, SIL'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.4; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {
 'b1_sap': (1, 14, 'sắp'), 'b1_khong': (1, 21, 'Không'), 'b1_du': (1, 24, 'Dữ'),
 'b2_8': (2, 3, '8'), 'b2_sap': (2, 10, 'sắp'), 'b2_khi': (2, 20, 'khi'), 'b2_giu': (2, 23, 'giữ'), 'b2_so': (2, 31, 'so'), 'b2_yeu': (2, 37, 'yếu'),
 'b3_nho': (3, 5, 'nhỏ'), 'b3_tuc': (3, 9, 'tức'), 'b3_heapq': (3, 12, 'HIP'), 'b3_giu': (3, 18, 'giữ'), 'b3_co': (3, 26, 'cỡ'),
 'b4_3': (4, 2, '3'), 'b4_88': (4, 8, '88'), 'b4_lon': (4, 9, 'lớn'), 'b4_thay': (4, 14, 'thay'), 'b4_64': (4, 16, '64'), 'b4_95': (4, 18, '95'), 'b4_30': (4, 22, '30'), 'b4_77': (4, 24, '77'),
 'b4_nho': (4, 25, 'nhỏ'), 'b4_bo': (4, 29, 'bị'), 'b4_ket': (4, 32, 'Kết'), 'b4_r95': (4, 34, '95,'), 'b4_r91': (4, 35, '91,'), 'b4_r88': (4, 36, '88.'),
 'b5_voi': (5, 14, 'với'), 'b5_lo': (5, 12, 'lo'), 'b5_suy': (5, 18, 'suy'), 'b5_toida': (5, 21, 'tối'), 'b5_so': (5, 27, 'so'), 'b5_mot': (5, 36, 'Một'), 'b5_100': (5, 41, '100'), 'b5_ca': (5, 46, 'ca'),
 'b5_chi': (5, 49, 'chỉ'), 'b5_131': (5, 50, '131'), 'b5_du': (5, 54, 'Dữ'), 'b5_cao': (5, 59, 'cả'),
 'b6_hip': (6, 3, 'HIP'), 'b6_khong': (6, 12, 'không'), 'b6_muon': (6, 19, 'muốn'), 'b6_diem': (6, 28, 'Điểm'), 'b6_co': (6, 33, 'có'),
 'b7_theo': (7, 7, 'Theo'), 'b7_khi': (7, 9, 'khi'), 'b7_ca': (7, 13, 'ca'), 'b7_sot': (7, 16, 'sót'), 'b7_tom': (7, 21, 'Tóm'), 'b7_hay': (7, 32, 'hãy'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[8]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3)
SIL = [[35.99, 36.46], [47.2, 47.57], [67.62, 68.24]]   # lời đọc nghỉ thật (silencedetect −38 dB): sau kết quả ✓ · trước "k bằng 10: chỉ 131" · trước "Tóm lại"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR})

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

# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper, văn bản; "|" = xuống dòng; không "|" thì tự ngắt). Cụm kết thúc khi cụm sau bắt đầu −0,04 s (kể cả qua khe giữa hai nhịp).
CUES = [
 (1, 0, 'Có', 'Có 1 triệu điểm số, bạn chỉ|cần 10 điểm cao nhất.'), (1, 12, 'Có', 'Có phải sắp xếp cả 1 triệu|điểm không? Không nhất thiết.'), (1, 24, 'Dữ', 'Dữ liệu đều là ví dụ|giả định.'),
 (2, 0, 'Ví', 'Ví dụ nhỏ: 8 điểm,|lấy 3 điểm cao nhất,'), (2, 10, 'sắp', 'sắp xếp cả danh sách tốn|khoảng n log n.'), (2, 20, 'khi', 'Khi k nhỏ, giữ nhóm k điểm|cao nhất đang thấy,'), (2, 31, 'so', 'so mỗi điểm mới với người|yếu nhất trong nhóm.'),
 (3, 0, 'MINHIP', 'Min-heap luôn để phần tử nhỏ|nhất ở gốc,'), (3, 9, 'tức', 'tức heap[0]. heapq của Python|là min-heap.'), (3, 18, 'giữ', 'Giữ 3 điểm cao nhất thì dùng|min-heap cỡ 3.'),
 (4, 0, 'Chạy', 'Chạy thử. Ba điểm|đầu vào thẳng.'), (4, 7, 'Điểm', 'Điểm 88 lớn hơn heap[0],|nên thay vào.'), (4, 16, '64', '64 và 95 cũng thay,'), (4, 21, 'còn', 'còn 30 và 77 nhỏ hơn heap[0],|bị bỏ ngay.'), (4, 32, 'Kết', 'Kết quả: 95, 91, 88.'),
 (5, 0, 'Hiếp', None), (5, 14, 'với', 'Với n phần tử, suy ra tổng|tối đa khoảng n log k,'), (5, 27, 'so', 'so với n log n khi sắp xếp hết.'), (5, 36, 'Một', 'Một lần chạy thử với 100000|điểm ngẫu nhiên,'), (5, 46, 'ca', 'k bằng 10: chỉ 131 điểm|vào heap.'), (5, 54, 'Dữ', 'Dữ liệu tăng dần thì cả n|điểm đều vào.'),
 (6, 0, 'Hai', 'Hai lưu ý. heap[0] chỉ là điểm|thấp nhất trong nhóm,'), (6, 12, 'không', 'không phải danh sách|đã sắp xếp,'), (6, 19, 'muốn', 'muốn có thứ tự, sort k phần tử|cuối.'), (6, 28, 'Điểm', 'Điểm trùng trong tuple|thì có thể cần bộ đếm phá hoà.'),
 (7, 0, 'Hiếp', 'Heap không phải lúc nào|cũng thắng.'), (7, 7, 'Theo', 'Theo mình, khi n nhỏ hoặc|k gần n,'), (7, 16, 'sót', 'sorted() thường đủ dùng.'), (7, 21, 'Tóm', 'Tóm lại: cần k phần tử|lớn nhất mà k nhỏ,'), (7, 32, 'hãy', 'hãy giữ min-heap cỡ k.'),
]
CUES = [c if c[3] else (5, 0, 'Hiếp', 'Heap chỉ có k phần tử, nên mỗi|lần chỉnh tốn khoảng log k,') for c in CUES]
GLUE = ['1 triệu', '10 điểm', '3 điểm', '8 điểm', 'n log n', 'n log k', 'log k', 'heap[0]', 'min-heap', '100000', 'k = 10', 'k bằng 10', '131 điểm', 'k gần n', 'cỡ k', 'cỡ 3', '95, 91, 88']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'] or c['text'].count('|') == 0, ('ngắt dòng giữa cụm cố định', gph, c['text'])
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    if '|' not in c['text'] and len(c['text'].replace(NB, ' ')) > MAX: c['text'] = '\n'.join(wrap(c['text'].split(' ')))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 8, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
