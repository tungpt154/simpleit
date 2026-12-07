"""prepare.py — ALG-09: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (79,33 s gồm outro), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11], sil[[a,b],…] }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT, lệch thì sửa bảng);
  X = mốc theo thiết kế (storyboard), làm tròn về khung 24 fps. Phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' ')."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 79.33 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '; FPS = 24
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
q = lambda x: round(round(x * FPS) / FPS, 3)       # mốc hình đặt trên khung nguyên

# tên: (nhịp, chỉ số từ, chữ Whisper nghe được)
A = {
 'b1_chi': (1, 8, 'chỉ'), 'b1_ins': (1, 16, 'insertion'), 'b1_can1': (1, 23, 'cần'), 'b1_merge': (1, 29, 'mở'), 'b1_can2': (1, 36, 'cần'),
 'b2_phep': (2, 1, 'phép'), 'b2_lan': (2, 5, 'một'), 'b2_hai': (2, 11, 'hai'), 'b2_cai': (2, 14, 'cái'), 'b2_truoc': (2, 17, 'trước.'), 'b2_dl': (2, 19, 'liệu'), 'b2_vd': (2, 23, 'ví'),
 'b3_lui': (3, 2, 'lùi'), 'b3_tung': (3, 3, 'từng'), 'b3_ve': (3, 6, 'về'), 'b3_dung': (3, 10, 'dừng'), 'b3_khong': (3, 16, 'không'), 'b3_mang': (3, 20, 'Mảng'), 'b3_dungtt': (3, 22, 'đúng'), 'b3_moi': (3, 26, 'mỗi'), 'b3_n': (3, 33, 'N'),
 'b4_merge': (4, 0, 'Merge'), 'b4_mot': (4, 7, 'một'), 'b4_nlog': (4, 9, 'nLog'), 'b4_ke': (4, 13, 'kể'),
 'b5_xao': (5, 1, 'xáo'), 'b5_1000': (5, 3, '1'), 'b5_ins': (5, 8, 'insertion'), 'b5_can': (5, 10, 'cần'), 'b5_250': (5, 11, '250'), 'b5_phep': (5, 13, 'phép'), 'b5_gan': (5, 16, 'gần'), 'b5_merge': (5, 23, 'merge'), 'b5_chi': (5, 25, 'chỉ'), 'b5_8': (5, 27, '8'),
 'b6_big': (6, 0, 'Big'), 'b6_tang': (6, 7, 'tăng'), 'b6_bo': (6, 12, 'bỏ'),
 'b7_ins': (7, 4, 'nhiên,'), 'b7_merge': (7, 5, 'merge'), 'b7_it': (7, 9, 'ít'), 'b7_ngay': (7, 14, 'ngay'), 'b7_inss': (7, 18, 'Insertion'), 'b7_gan': (7, 24, 'gần'),
 'b8_nhung': (8, 0, 'Nhưng'), 'b8_nen': (8, 9, 'nên'), 'b8_tim': (8, 15, 'Team'), 'b8_nhan': (8, 19, 'nhận'), 'b8_nen2': (8, 28, 'nên'), 'b8_va': (8, 40, 'và'), 'b8_bin': (8, 42, 'binary'), 'b8_ngan': (8, 46, 'đoạn'), 'b8_java': (8, 48, 'Java'), 'b8_nho': (8, 54, 'phần'), 'b8_nguong': (8, 57, 'ngưỡng'),
 'b9_tom': (9, 1, 'lại,'), 'b9_voi': (9, 2, 'với'), 'b9_o': (9, 10, 'O'), 'b9_nhung': (9, 16, 'nhưng'), 'b9_hang': (9, 17, 'hàng'), 'b9_hinh': (9, 20, 'hình'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ lệch, sửa bảng A'
K = {n: q(wt(b, i)) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.0; DUR = q(OUT['start'] + OUT['duration'] + HOLD); assert abs(DUR - 80.33) < .05

# chuyển trang (lau giấy 0,42 s): trong khoảng nghỉ giữa hai nhịp lời đọc
WIPE = 0.42
H = {'H1': 10.86, 'H2': 17.00, 'H3': 26.30, 'H4': 31.70, 'H5': 42.08, 'H6': 45.92, 'H7': 52.52, 'H8': 65.62, 'H9': 69.07, 'H10': 75.93}
X = {k: q(v) for k, v in H.items()}
X.update({
 # P1 (hook): ô cặp, thanh đổ đầy
 'p1_pair0': 2.04, 'p1_pair1': 3.30, 'p1_bar1_0': 6.22, 'p1_bar1_1': 7.20, 'p1_bar2_0': 9.18, 'p1_bar2_1': 10.60,
 # P2
 'p2_l1': K['b2_phep'] - .12, 'p2_l2': K['b2_lan'] - .1, 'p2_l3': K['b2_hai'] - .1, 'p2_bars': 13.40, 'p2_ask0': K['b2_cai'], 'p2_ask1': 14.80, 'p2_cnt': K['b2_truoc'] + .3,
 'p2_chip2': K['b2_dl'], 'p2_chip3': K['b2_dl'] + .5, 'p2_chip1': K['b2_vd'],
 # P3
 'p3_sw1': K['b3_tung'], 'p3_sw2': K['b3_ve'] + .2, 'p3_stop': K['b3_khong'], 'p3_hl0': K['b3_dung'], 'p3_hl1': 21.60,
 'p3_sweep0': K['b3_dungtt'], 'p3_sweep1': 24.40, 'p3_sub1': K['b3_mang'] + .2, 'p3_sub2': K['b3_n'], 'p3_cap': 25.90,
 # P4
 'p4_head': K['b4_merge'] + .1, 'p4_cut0': 27.10, 'p4_cut_dt': .30, 'p4_join0': K['b4_mot'], 'p4_join_dt': .22, 'p4_sub': K['b4_nlog'] + .15, 'p4_lg': K['b4_nlog'] + .9, 'p4_note': K['b4_ke'],
 # P5
 'p5_shuf0': K['b5_xao'] - .1, 'p5_shuf1': 33.70, 'p5_note': 33.00, 'p5_la': K['b5_ins'], 'p5_roll1_0': K['b5_can'], 'p5_roll1_1': 36.90, 'p5_sub1': K['b5_gan'], 'p5_lb': K['b5_merge'], 'p5_roll2_0': K['b5_chi'], 'p5_roll2_1': 41.40, 'p5_scale': 41.50,
 # P6
 'p6_l1': K['b6_big'] + .12, 'p6_l2': K['b6_tang'] - .3, 'p6_l3': K['b6_bo'] - .1, 'p6_axes': 42.90, 'p6_c0': 43.10, 'p6_c1': 45.30, 'p6_gap': 45.35,
 # P7
 'p7_head': 46.50, 'p7_a0': K['b7_ins'] + .0, 'p7_a1': 47.50, 'p7_b0': K['b7_merge'] + .1, 'p7_b1': 48.20, 'p7_c0': 48.30, 'p7_c1': 49.10, 'p7_d0': K['b7_ngay'], 'p7_d1': 49.90,
 'p7_band': K['b7_inss'], 'p7_note': 51.30,
 # P8a / P8b
 'p8_hyb': K['b8_nhung'] + .4, 'p8_name': K['b8_tim'] - .1, 'p8_t1': K['b8_tim'], 'p8_runs': K['b8_nhan'], 'p8_t2': K['b8_nen2'] - .2, 'p8_one': K['b8_nen2'] + .2, 'p8_t3': K['b8_va'], 'p8_bs': K['b8_bin'], 'p8_fn1': 64.30,
 'p8b_name': K['b8_java'] + .04, 'p8b_t': K['b8_java'] + .2, 'p8b_vis': K['b8_nho'] - .3, 'p8b_fn': K['b8_nguong'] - .3,
 # P9
 'p9_s1': K['b9_voi'], 'p9_s3': K['b9_o'], 'p9_pair2': 72.30, 'p9_s2': K['b9_nhung'], 'p9_pair1': K['b9_hang'] + .2,
 # outro
 'o_empty0': 76.50, 'o_empty1': 77.30, 'tts0': 77.70,
 # lặng thật (nhạc + foley = 0): khoảng nghỉ tự nhiên của lời đọc ngay trước bước ngoặt
 'sil1_a': 31.70, 'sil1_b': 32.00, 'sil2_a': 52.52, 'sil2_b': 52.82,
})
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR, 'wipe': WIPE})
assert K['sil1_a'] == round(BEAT[4]['start'] + BEAT[4]['duration'], 3) and K['sil1_b'] == BEAT[5]['start'] and K['sil2_a'] == round(BEAT[7]['start'] + BEAT[7]['duration'], 3) and K['sil2_b'] == BEAT[8]['start']
for a, b in [('p1_pair0', 'p1_pair1'), ('p1_bar1_0', 'p1_bar1_1'), ('p1_bar2_0', 'p1_bar2_1'), ('p2_ask0', 'p2_ask1'), ('p3_hl0', 'p3_hl1'), ('p3_sweep0', 'p3_sweep1'), ('p5_shuf0', 'p5_shuf1'), ('p5_roll1_0', 'p5_roll1_1'),
             ('p5_roll2_0', 'p5_roll2_1'), ('p6_c0', 'p6_c1'), ('p7_a0', 'p7_a1'), ('p7_b0', 'p7_b1'), ('p7_c0', 'p7_c1'), ('p7_d0', 'p7_d1'), ('H1', 'H2'), ('H2', 'H3'), ('H3', 'H4'), ('H4', 'H5'), ('H5', 'H6'), ('H6', 'H7'),
             ('H7', 'H8'), ('H8', 'H9'), ('H9', 'H10'), ('o_empty0', 'o_empty1')]: assert K[a] < K[b], (a, b)
for h in H: assert K[h] + WIPE < K[f'beat{min(10, int(h[1:]) + 1)}'] + .45, h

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

# phụ đề: (nhịp, chỉ số từ bắt đầu cụm, chữ Whisper, văn bản; '|' = xuống dòng, t0 tuỳ chọn). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Một', '1.000 số, gần như đã sắp xếp,', None), (1, 8, 'chỉ', 'chỉ một cặp kề nhau|đứng sai chỗ.', None), (1, 16, 'insertion', 'Insertion sort, O(n²),|cần 1.000 phép so sánh.', None), (1, 29, 'mở', 'Merge sort, O(n log n),|cần 4.933.', None),
 (2, 0, 'Một', 'Một phép so sánh là một lần|hỏi thứ tự giữa hai phần tử:', None), (2, 14, 'cái', 'cái nào đứng trước?', 14.10), (2, 18, 'Dữ', 'Dữ liệu trên hình|là ví dụ dựng sẵn.', 15.66),
 (3, 0, 'Insertion', 'Insertion sort lùi từng|phần tử về đúng chỗ,', None), (3, 9, 'và', 'và dừng ngay khi gặp phần tử|không lớn hơn nó.', None), (3, 20, 'Mảng', 'Mảng đã đúng thứ tự thì mỗi|phần tử chỉ hỏi một lần:', None), (3, 33, 'N', 'n trừ 1 phép so sánh.', None),
 (4, 0, 'Merge', 'Merge sort thuần túy vẫn tốn|khoảng một nửa n log n', None), (4, 10, 'nPhép', 'phép so sánh, kể cả khi mảng|đã đúng thứ tự.', None),
 (5, 0, 'Giờ', 'Giờ xáo trộn 1.000 số|ngẫu nhiên.', None), (5, 8, 'insertion', 'Insertion sort cần|250.099 phép so sánh,', None), (5, 16, 'gần', 'gần bằng n² chia 4.', None), (5, 23, 'merge', 'Merge sort chỉ cần 8.705.', None),
 (6, 0, 'Big', 'Big O chỉ nói về tốc độ tăng|khi n lớn, và bỏ qua hằng số.', None),
 (7, 0, 'Với', 'Với dữ liệu ngẫu nhiên,|merge sort trung bình ít phép', None), (7, 11, 'so', 'so sánh hơn ngay từ n nhỏ.', None), (7, 18, 'Insertion', 'Insertion sort thắng nhờ dữ|liệu gần đúng thứ tự.', None),
 (8, 0, 'Nhưng', 'Nhưng số so sánh không phải|mọi chi phí,', None), (8, 9, 'nên', 'nên thư viện thật dùng lai.', None), (8, 15, 'Team', 'Timsort của Python nhận các|đoạn đã đúng thứ tự có sẵn,', None), (8, 28, 'nên', 'nên mảng đã sắp xếp chỉ cần|n trừ 1 phép so sánh,', None),
 (8, 40, 'và', 'và dùng binary insertion sort|cho đoạn ngắn.', None), (8, 48, 'Java', 'Java cũng dùng insertion sort|cho phần nhỏ,', None), (8, 56, 'với', 'với ngưỡng riêng.', 67.80),
 (9, 0, 'Tóm', 'Tóm lại: với dữ liệu ngẫu|nhiên và n lớn,', None), (9, 10, 'O', 'O(n log n) thắng.', None), (9, 16, 'nhưng', 'Nhưng hằng số và hình dạng|dữ liệu vẫn quan trọng.', None),
]
GLUE = ['1.000', 'O(n log n)', 'O(n²)', 'n trừ 1', '4.933', '250.099', '8.705', 'n log n', 'chia 4']
NUMWORDS = [('một nghìn', '1.000')]
cues = []
for n, (beat, idx, w, text, t0o) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3) if beat > 1 else 0.0
    if t0o is not None: t0 = t0o
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for k_, c in enumerate(cues):
    nxt = cues[k_ + 1]['t0'] if k_ + 1 < len(cues) else BEAT[10]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
    for gph in GLUE: c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text'])
    got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[10]['words']):
    t = max(w['t0'], K['o_empty1'] - .3, BEAT[10]['start'] - .1); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11 and OUTW[-1] + .3 < K['tts0'] + 2
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len([c for c in cues if c['burn']])} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s)")
