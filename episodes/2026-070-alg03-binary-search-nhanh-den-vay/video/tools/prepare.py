"""prepare.py — ALG-03: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 71,16 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11], sil[[a,b],…] }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT, lệch thì báo để sửa bảng);
  X = mốc theo storyboard (đo trên bảng nhịp), đã đối chiếu với từ gần nhất; lưới 90 BPM (móc kép = 4 khung 24 fps) áp cho cú gõ/hit, không ép cho mốc đã neo vào từ.
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 71.16 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '

def wt(beat, i):   # mốc bắt đầu từ i của nhịp; không sớm hơn đầu nhịp
    return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)

# tên: (nhịp, chỉ số từ trong words.json, chữ Whisper mong đợi)
A = {
 'b1_seq': (1, 15, '1'), 'b1_bin': (1, 24, '20'),
 'b2_doc': (2, 5, 'đọc'), 'b2_doi': (2, 10, 'đối'),
 'b3_tim': (3, 7, 'tìm'), 'b3_giua': (3, 9, 'phần'), 'b3_nho': (3, 13, 'nhỏ'), 'b3_trai': (3, 20, 'mọi'), 'b3_nen': (3, 29, 'nên'),
 'b4_chi': (4, 14, 'chỉ'), 'b4_tim': (4, 19, 'tìm'),
 'b5_neu': (5, 9, 'nếu'), 'b5_phan': (5, 24, 'phân'), 'b5_roi': (5, 30, 'dời'), 'b5_keo': (5, 36, 'kéo'), 'b5_lo': (5, 39, 'low'),
 'b6_tang': (6, 12, 'tăng'), 'b6_gap2': (6, 15, 'gấp'), 'b6_20': (6, 20, '20'), 'b6_vuot': (6, 23, 'vượt'), 'b6_1tr': (6, 24, '1'), 'b6_20b': (6, 30, '20,'), 'b6_O1': (6, 33, 'O'), 'b6_O2': (6, 41, 'O'),
 'b7_phai': (7, 10, 'phải'), 'b7_neu': (7, 23, 'Nếu'), 'b7_sai': (7, 29, 'sai'),
 'b8_vi': (8, 9, 'vị'),
 'b9_du': (9, 2, 'dữ'), 'b9_moi': (9, 7, 'mỗi'), 'b9_nen': (9, 17, 'nên'), 'b9_20': (9, 26, '20'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ đã lệch, sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.14; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 72.30

# mốc theo storyboard / bản dựng (giây tuyệt đối). Cuộn (hop) = 0,46 s, đặt ở khoảng nghỉ giữa hai nhịp.
X = {
 'H1_0': 6.16, 'H1_1': 6.62, 'H2_0': 10.62, 'H2_1': 11.08, 'H3_0': 25.94, 'H3_1': 26.40, 'H4_0': 36.00, 'H4_1': 36.46,
 'H5_0': 47.40, 'H5_1': 47.86, 'H6_0': 56.20, 'H6_1': 56.66, 'H7_0': 61.20, 'H7_1': 61.66,
 'push0': 53.20, 'push1': 54.20, 'pull0': 68.20, 'pull1': 69.20,
 # B2
 'b2_pop0': 6.70, 'b2_x': 8.00, 'arrow_a0': K['b2_doi'], 'arrow_a1': 8.90, 'cmpAppear': 9.30, 'cmp0': 9.60, 'cmp1': 9.95, 'cmp2': 10.30,
 # B3 / B4 (dải 16 ô)
 'sw0': 11.10, 'sw1': 12.00, 'tim0': K['b3_tim'], 'tim1': 13.40, 'lohi': 13.50, 'mid1': K['b3_giua'], 'bar1_0': K['b3_giua'], 'bar1_1': 14.86,
 'res0': K['b3_nho'], 'res1': 15.40, 'greyL0': K['b3_trai'], 'strike1_0': K['b3_nen'], 'arrow0': 18.60, 'arrow1': 19.30, 'lo8': 19.64,
 'range0': 20.30, 'foldA0': 20.30, 'foldA1': 20.80, 'bar2_0': 20.36, 'bar2_1': 21.16, 'mid2': 21.20, 'strike2_0': 21.30,
 'lo12': 21.46, 'foldB0': 21.50, 'foldB1': 21.96, 'bar3_0': 21.56, 'bar3_1': 22.36, 'mid3': 22.40, 'strike3_0': 22.46, 'hi12': 22.50,
 'foldC0': 22.66, 'foldC1': 23.12, 'bar4_0': 22.70, 'bar4_1': 23.46, 'mid4': 23.14, 'found': 23.50, 'chipB': 23.60, 'bar_end': 24.60,
 'seq0': K['b4_tim'], 'seq1': 25.86, 'chipS': 25.90,
 # B5
 'hl1': 26.50, 'inv0': 28.26, 'inv1': 30.30, 'hl3': K['b5_phan'], 'hl7': K['b5_roi'], 'hl9': K['b5_keo'], 'hl2': K['b5_lo'],
 'mini0': 26.50, 'mini_lo8': 32.70, 'mini_lo12': 33.10, 'mini_hi12': 33.85,
 # B6
 't_row0': 36.80, 't_row1': 37.40, 't_row2': 38.00, 't_row3': 38.60, 'fx0': K['b6_tang'], 'fx1': 39.70, 't_amber': K['b6_gap2'],
 'cnt0': 39.80, 'cnt1': K['b6_vuot'], 'bound0': K['b6_1tr'], 'bound1': 43.15, 't20': K['b6_20b'], 'note0': 43.60, 'note1': 44.60, 'o_log': K['b6_O1'], 'o_lin': K['b6_O2'],
 # B7
 'c1_0': 47.90, 'c1_1': 48.70, 'c2_0': K['b7_phai'], 'c2_1': 51.80, 'lbl0': K['b7_neu'], 'lbl1': 54.28, 'arr0': 54.30, 'red0': K['b7_sai'], 'red1': 55.30,
 'miss0': 55.32, 'miss1': 55.95, 'src0': 54.80,
 # B8
 'call0': 56.75, 'call1': 57.65, 'ins0': K['b8_vi'], 'ins1': 59.26, 'cell12': 59.30, 'bnote0': 59.40, 'bnote1': 60.45, 'srcb0': 60.10,
 # B9 / B10
 't1_0': K['b9_du'], 't1_1': 62.75, 'plus': 63.10, 't2_0': K['b9_moi'], 't2_1': 64.90, 'eq': K['b9_nen'], 't3_0': 65.50, 't3_1': 67.00, 'pop20': K['b9_20'],
 'cardL': 67.20, 'cardR': 67.45, 'stripF': 67.60, 'merge0': 68.20, 'merge1': 68.60, 'tts0': 71.00,
 # lặng thật (nhạc + foley = 0): khoảng nghỉ tự nhiên của lời đọc trước 47,40 và trước 61,20
 'sil1_a': 47.10, 'sil1_b': 47.40, 'sil2_a': 60.90, 'sil2_b': 61.20,
}
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR, 'end': DUR})
assert K['sil1_a'] == round(BEAT[6]['start'] + BEAT[6]['duration'], 3) and K['sil1_b'] == BEAT[7]['start'] and K['sil2_a'] == round(BEAT[8]['start'] + BEAT[8]['duration'], 3) and K['sil2_b'] == BEAT[9]['start']
# kiểm thứ tự trong cùng một chuỗi hành động
for a, b in [('sw0', 'sw1'), ('tim0', 'tim1'), ('bar1_0', 'bar1_1'), ('res0', 'res1'), ('arrow0', 'arrow1'), ('foldA0', 'foldA1'), ('foldB0', 'foldB1'), ('foldC0', 'foldC1'), ('bar2_0', 'bar2_1'), ('bar3_0', 'bar3_1'),
             ('bar4_0', 'bar4_1'), ('seq0', 'seq1'), ('fx0', 'fx1'), ('cnt0', 'cnt1'), ('bound0', 'bound1'), ('note0', 'note1'), ('c1_0', 'c1_1'), ('c2_0', 'c2_1'), ('lbl0', 'lbl1'), ('miss0', 'miss1'),
             ('call0', 'call1'), ('bnote0', 'bnote1'), ('t1_0', 't1_1'), ('t2_0', 't2_1'), ('t3_0', 't3_1'), ('merge0', 'merge1'), ('inv0', 'inv1')]:
    assert K[a] < K[b], (a, b)
assert K['src0'] + 1.2 <= K['H6_0'] and K['o_lin'] + .8 <= K['H5_0'] + .7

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

# ───── phụ đề: (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper mong đợi, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Tìm', 'Tìm một số trong 1 triệu|số đã sắp xếp.'), (1, 10, 'tìm', 'Tìm lần lượt, tối đa|1 triệu lần so sánh.'), (1, 20, 'chia', 'Chia đôi, tối đa|20 lần.'),
 (2, 0, 'Một', 'Một lần so sánh là đọc|một phần tử rồi đối chiếu'), (2, 12, 'với', 'với số cần tìm,|cho cả hai cách.'),
 (3, 0, 'Hử', 'Thử với 16 số đã sắp xếp,|tìm 38.'), (3, 9, 'phần', 'Phần tử ở giữa|nhỏ hơn 38.'), (3, 16, 'vì', 'Vì đã sắp xếp, mọi phần tử|bên trái nó'), (3, 26, 'cũng', 'cũng nhỏ hơn, nên bỏ|cả nửa đó.'),
 (4, 0, 'Mỗi', 'Mỗi lần so sánh, khoảng|cần xét co lại'), (4, 9, 'còn', 'còn nhiều nhất một nửa,|chỉ 4 lần là thấy,'), (4, 19, 'tìm', 'tìm lần lượt|mất 13 lần.'),
 (5, 0, 'Hai', 'Hai chỉ số low và high giữ một|điều: nếu số cần tìm có'), (5, 14, 'trong', 'trong mảng, nó nằm trong|khoảng từ low đến high.'), (5, 24, 'phân', 'Phần tử giữa nhỏ hơn thì|dời low lên,'),
 (5, 33, 'lớn', 'lớn hơn thì kéo high xuống.'), (5, 39, 'low', 'Low vượt high|nghĩa là không có.'),
 (6, 0, 'Cứ', 'Cứ gấp đôi danh sách, số lần|so sánh tối đa'), (6, 11, 'chỉ', 'chỉ tăng thêm 1. Gấp đôi từ 1,|phải 20 lần mới vượt 1 triệu,'), (6, 26, 'nên', 'nên tối đa là 20,'), (6, 31, 'đó', 'đó là O(log n);|tìm lần lượt là O(n).'),
 (7, 0, 'Nhưng', 'Nhưng có điều kiện.'), (7, 4, 'danh', 'Danh sách phải sắp xếp,|và phải truy cập được'), (7, 14, 'phần', 'phần tử giữa ngay, như|mảng hay list Python.'), (7, 23, 'Nếu', 'Nếu chưa sắp xếp, kết quả|sai chứ không chỉ chậm.'),
 (8, 0, 'Python', 'Python có sẵn module|bisect,'), (8, 6, 'nhưng', 'nhưng nó trả vị trí chèn,|không phải có hay không.'),
 (9, 0, 'Tóm', 'Tóm lại: dữ liệu đã|sắp xếp,'), (9, 7, 'mỗi', 'mỗi lần so sánh bỏ ít nhất|khoảng một nửa,'), (9, 17, 'nên', 'nên 1 triệu phần tử chỉ cần|tối đa 20 lần.'),
]
GLUE = ['1 triệu', '20 lần', 'O(log n)', 'O(n)', 'tối đa', '13 lần', '4 lần', 'từ 1,', 'a[low..high]', 'Gấp đôi', 'list Python']
NUMWORDS = [('một triệu', '1 triệu'), ('bốn lần', '4 lần'), ('thêm một', 'thêm 1')]   # quy tắc chữ số của người dùng; so sánh không phân biệt hoa/thường và dấu câu
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'] - 0.0, BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    if idx == 0 and beat == 7: t0 = 47.34          # "Nhưng" (Whisper) vào sớm hơn đầu nhịp 0,06 s; giữ 1,5 s
    if (beat, idx) == (7, 4): t0 = 48.90          # nhường cụm "Nhưng có điều kiện." đủ 1,5 s (cụm sau trễ 0,08 s so với từ "danh")
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[9]['start'] + BEAT[9]['duration']
    c['t1'] = round(nxt - 0.04 if q + 1 < len(cues) else nxt, 3)
cues[0]['t0'] = 0.0
# GLUE: nối bằng NBSP rồi kiểm không ngắt dòng; tách bằng '|' do người viết (kiểm sau)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
    # NBSP bên trong cụm cố định
    for gph in GLUE:
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
# kiểm: ghép phụ đề từng nhịp == lời đọc (sau khi đổi số ra chữ số)
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text'])
    for a, z in NUMWORDS: want = want.replace(a, z)
    got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c)
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[10]['words']):
    t = max(w['t0'], K['merge1'] + .02); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11 and OUTW[-1] + .3 < K['tts0'] + 1
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {K['sil1_a']}–{K['sil1_b']}, {K['sil2_a']}–{K['sil2_b']}")
