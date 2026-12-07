"""prepare.py — ALG-05: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (72,52 s), ../words.json (Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11], sil[[a,b],…], sec[mốc cắt] }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT); X = mốc theo treatment.
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE), số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 72.52 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, X, CUES'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper nghe được)
 'b1_seq': (1, 11, '500'), 'b1_tab': (1, 25, 'một'),
 'b2_ham': (2, 2, 'hàm'), 'b2_khoa': (2, 5, 'khóa'), 'b2_chia': (2, 8, 'chia'), 'b2_o': (2, 13, 'ô'), 'b2_vd': (2, 18, 'Ví'), 'b2_ham2': (2, 24, 'hàm'),
 'b3_nhay': (3, 6, 'nhảy'), 'b3_o': (3, 9, 'ô'), 'b3_khong': (3, 11, 'không'),
 'b4_o2': (4, 7, 'O2,'), 'b4_col': (4, 10, 'collision'), 'b4_moi': (4, 19, 'Mỗi'), 'b4_tra': (4, 26, 'Chao'), 'b4_hai': (4, 33, 'hai'),
 'b5_put': (5, 4, 'put'), 'b5_get': (5, 9, 'kết'), 'b5_duyet': (5, 14, 'diệt'),
 'b6_sao': (6, 1, 'sao'), 'b6_deu': (6, 11, 'đều'), 'b6_rong': (6, 15, 'rộng,'), 'b6_ngan': (6, 20, 'ngắn'), 'b6_O1': (6, 25, 'ô'), 'b6_tb': (6, 28, 'trung'), 'b6_chat': (6, 31, 'chặt'), 'b6_noi': (6, 41, 'nới'),
 'b7_te': (7, 4, 'tệ'), 'b7_don': (7, 5, 'dồn'), 'b7_chuoi': (7, 12, 'chuỗi'), 'b7_on': (7, 22, 'ô'),
 'b8_cpy': (8, 10, 'Cpython,'), 'b8_open': (8, 13, 'Open'), 'b8_khac': (8, 22, 'khác'), 'b8_chuoi': (8, 27, 'chuỗi,'), 'b8_hinh': (8, 28, 'hình'), 'b8_khoa': (8, 36, 'khóa'), 'b8_list': (8, 44, 'list'),
 'b9_ham': (9, 2, 'hàm'), 'b9_nhay': (9, 7, 'nhảy'), 'b9_nen': (9, 11, 'nên'), 'b9_tb': (9, 22, 'trung'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.10; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 73.62
X = {
 # chuyển cảnh: pan ngang = 0,5 s; cắt cứng đúng đầu nhịp
 'P1_0': 6.90, 'P1_1': 7.40, 'cutB4': 19.14, 'pull0': 19.30, 'pull1': 20.70, 'P5_0': 28.72, 'P5_1': 29.22, 'P6_0': 32.95, 'P6_1': 33.42,
 'cutB7': 43.48, 'P8_0': 50.40, 'P8_1': 50.90, 'cutB9': 63.68, 'P10_0': 69.30, 'P10_1': 69.75,
 # B1
 'strip0': 0.30, 'strip1': 1.70, 'hl_tab': 6.30, 'hl_tab1': 6.88,
 # B2
 'hdr2': 7.45, 'chip0': 7.60, 'box0': 7.72, 'f0': 8.15, 'f1': 9.00, 'cells0': 9.60, 'cells1': 10.90, 'ex0': 9.95, 'ex1': 11.40, 'note0': 12.96, 'note1': 14.40,
 'd_cat': 12.00, 'd_dog': 12.57, 'd_ant': 13.14, 'd_bee': 13.71, 'd_fox': 14.28, 'DROP': 0.60,
 # B3
 'fig3': 14.80, 'get0': 15.15, 'get1': 15.85, 'calc0': 15.95, 'calc1': 17.00, 'jump0': 16.40, 'jump1': 17.05, 'hl2': 17.10, 'nodup0': 17.72, 'nodup1': 18.60,
 # B4
 'b4_l0': 19.90, 'b4_l1': 20.60, 'owl0': 20.10, 'owl1': 20.80, 'coll0': 21.55, 'coll1': 22.55, 'chn0': 24.30, 'chn1': 25.00, 'cnt0': 24.90, 'walkd': 25.80, 'walkx': 26.35, 'walko': 26.65, 'two': 27.50, 'tot0': 27.75,
 # B5
 'code0': 29.25, 'code1': 29.95, 'mini0': 29.60, 'hl_put0': 29.76, 'hl_put1': 30.90, 'hl_get0': 31.06, 'hl_for0': 31.92,
 # B6
 'hdr6': 33.50, 'th0': 33.80, 'r0': 34.00, 'r1': 34.55, 'r2': 35.10, 'r3': 35.65, 'r4': 36.20, 'cond0': 35.40, 'hl4_0': 38.50, 'big0': 38.74, 'big1': 39.40, 'push0': 36.40, 'push1': 37.40, 'pull_0': 41.00, 'pull_1': 41.80,
 'list0': 39.90, 'pulse1_0': 40.20, 'pulse1_1': 41.20, 'sweep0': 42.34, 'sweep1': 43.00, 'src6': 41.30,
 # B7
 'hk0': 43.70, 'hk1': 44.45, 'e_1': 44.60, 'e_2': 44.78, 'e_3': 44.96, 'e_4': 45.14, 'e_5': 45.32, 'e_6': 45.50, 'dots': 45.90, 'bad0': 46.10, 'bad1': 47.30, 'on0': 48.08, 'on1': 48.80,
 # B8
 'hdr8': 51.00, 'dict0': 51.08, 'dict1': 52.30, 'cpy0': 53.18, 'op0': 54.10, 'sec0': 54.20, 'sec1': 57.00, 'arr0': 55.60, 'arr1': 56.60, 'mod0': 58.64, 'neq': 59.40, 'lit0': 60.40, 'lit1': 61.20, 'err0': 61.30, 'err1': 62.20, 'tup0': 62.40, 'tup1': 63.20,
 # B9 / B10
 'l1_0': 64.32, 'l2_0': 65.38, 'cards': 66.60, 'sub9': 66.90, 'l3_0': 68.14, 'stamp': 68.70, 'merge': 69.30, 'tts0': 71.00,
 'sil1_a': round(BEAT[6]['start'] + BEAT[6]['duration'], 3), 'sil1_b': BEAT[7]['start'], 'sil2_a': round(BEAT[8]['start'] + BEAT[8]['duration'], 3), 'sil2_b': BEAT[9]['start'],
}
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR})
# FIG.7: chip sau chỉ rơi khi chip trước đã nằm yên (thời gian rơi theo quãng đường)
_t = K['e_1']
for j in range(6):
    rest = 480 + 380 - 32 - 56 * j; d = round(.12 + .00075 * (rest - 428), 3)
    K['e_%d' % (j + 1)] = round(_t, 3); K['ed_%d' % (j + 1)] = d; _t += d + .03
K['dots'] = round(_t, 3); assert K['dots'] < K['on0']
assert (K['sil1_a'], K['sil1_b'], K['sil2_a'], K['sil2_b']) == (43.18, 43.48, 63.38, 63.68)
for a, b in [('f0', 'f1'), ('ex0', 'ex1'), ('note0', 'note1'), ('get0', 'get1'), ('calc0', 'calc1'), ('jump0', 'jump1'), ('nodup0', 'nodup1'), ('b4_l0', 'b4_l1'), ('owl0', 'owl1'), ('coll0', 'coll1'), ('chn0', 'chn1'), ('code0', 'code1'),
             ('big0', 'big1'), ('hk0', 'hk1'), ('bad0', 'bad1'), ('on0', 'on1'), ('sec0', 'sec1'), ('lit0', 'lit1'), ('err0', 'err1'), ('tup0', 'tup1'), ('sweep0', 'sweep1'), ('push0', 'push1'), ('pull_0', 'pull_1'), ('pull0', 'pull1'), ('arr0', 'arr1')]:
    assert K[a] < K[b], (a, b)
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
# phụ đề: (nhịp, chỉ số từ bắt đầu cụm, chữ Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Tìm', 'Tìm một tên trong 1.000 tên.'), (1, 6, 'tìm', 'Tìm lần lượt, trung bình|500,5 lần so sánh.'), (1, 16, 'dùng', 'Dùng bảng băm đủ rộng,|trung bình chỉ khoảng 1 lần.'),
 (2, 0, 'Cách', 'Cách làm: hàm băm biến khoá|thành số,'), (2, 8, 'chia', 'chia lấy dư cho số ô|ra chỉ số ô.'), (2, 18, 'Ví', 'Ví dụ 6 khoá, 8 ô, hàm chỉ|cộng mã ký tự để minh hoạ.'),
 (3, 0, 'Cha', 'Tra dog: tính lại chỉ số,|nhảy thẳng'), (3, 8, 'tới', 'tới ô đó, không duyệt|cả danh sách.'),
 (4, 0, 'Nhưng', 'Nhưng dog và owl cùng rơi|vào ô 2.'), (4, 8, 'đó', 'Đó là collision, chuyện bình|thường, không làm mất dữ liệu.'),
 (4, 19, 'Mỗi', 'Mỗi ô giữ một chuỗi ngắn,|nên tra owl chỉ so thêm'), (4, 31, 'một', 'một khoá: 2 lần so sánh.'),
 (5, 0, 'Cốc', 'Code chỉ vài dòng:|put cất cặp vào ô,'), (5, 9, 'kết', 'get tính lại ô rồi duyệt|chuỗi trong đó.'),
 (6, 0, 'Vì', 'Vì sao O(1)? Nếu hàm băm chia|khoá khá đều và bảng đủ rộng,'), (6, 16, 'chuỗi', 'chuỗi mỗi ô vẫn ngắn, nên|tra cứu là O(1) trung bình.'),
 (6, 30, 'bảng', 'Bảng chật thì chuỗi dài ra,|vì vậy'), (6, 38, 'bảng', 'bảng thật được nới|rộng khi đầy.'),
 (7, 0, 'Ngược', 'Ngược lại, hàm băm tệ dồn|mọi khoá vào một ô thì'), (7, 12, 'chuỗi', 'chuỗi dài bằng cả danh sách,|và tra cứu'), (7, 21, 'thành', 'thành O(n). Tập sau sẽ nói kỹ.'),
 (8, 0, 'Python', 'Python dict cũng là bảng băm,'), (8, 6, 'nhưng', 'nhưng theo mã nguồn CPython,|nó dùng open addressing:'), (8, 15, 'khóa', 'khoá đụng độ được cất vào ô|khác trong mảng,'),
 (8, 25, 'không', 'không dùng chuỗi. Hình trên|chỉ là mô hình đơn giản.'), (8, 36, 'khóa', 'Khoá phải có mã băm không đổi,|nên list không làm khoá được.'),
 (9, 0, 'Tóm', 'Tóm lại: hàm băm chọn ô,|ta nhảy thẳng tới đó,'), (9, 11, 'nên', 'nên với hàm băm tốt,|tra cứu là O(1) trung bình.'),
]
GLUE = ['1.000 tên', '500,5', '6 khoá', '8 ô', 'ô 2', '2 lần', 'O(1)', 'O(n)', 'open addressing', 'CPython', '1 lần', 'trung bình']
NUMWORDS = [('1000', '1.000'), ('500 ,5', '500,5'), ('500,5', '500,5'), ('một nghìn', '1.000'), ('sáu khoá', '6 khoá'), ('tám ô', '8 ô'), ('ô hai', 'ô 2'), ('hai lần', '2 lần'), ('một lần', '1 lần')]
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[9]['start'] + BEAT[9]['duration'] + .55
    c['t1'] = round(nxt - 0.04 if q + 1 < len(cues) else nxt, 3)
cues[0]['t0'] = 0.0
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
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c['text'], c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[10]['words']):
    t = max(w['t0'], K['merge'] + .35); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11 and OUTW[-1] + .3 < K['tts0'] + 2
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'sec': [0, K['P1_1'], K['cutB4'], K['P5_1'], K['cutB7'], K['P8_1'], K['cutB9'], K['P10_1']], 'outro': OUT['text']},
          open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s)")
