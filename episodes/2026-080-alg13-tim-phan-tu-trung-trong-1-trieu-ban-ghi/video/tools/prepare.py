"""prepare.py — ALG-13: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (75,4 s kể cả outro), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11], sil }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được: ASSERT, lệch thì báo để sửa bảng);
  X = mốc theo thiết kế (storyboard/TREATMENT), neo vào khoảng nghỉ giữa hai nhịp (hop) hoặc làm tròn.
  cues = phụ đề ≤ 2 dòng × 30 ký tự, NFC, split(' '), cụm cố định không ngắt dòng (GLUE), số bằng chữ số theo script."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 75.4 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)

A = {  # tên: (nhịp, chỉ số từ, chữ Whisper mong đợi)
 'b1_dup0': (1, 8, 'ID'), 'b1_dup1': (1, 11, '2'), 'b1_card1': (1, 15, 'tìm'), 'b1_lab': (1, 23, 'ví'),
 'b2_so': (2, 3, 'so'), 'b2_vong': (2, 7, '2'), 'b2_lt': (2, 10, 'lồng'), 'b2_6': (2, 12, '6'), 'b2_15': (2, 17, '15'), 'b2_voi': (2, 19, 'với'), 'b2_cong': (2, 25, 'công'), 'b2_500': (2, 29, '500'),
 'b3_o': (3, 10, 'ô'), 'b3_toc': (3, 17, 'tốc'), 'b3_khong': (3, 20, 'không'),
 'b4_set': (4, 4, 'set,'), 'b4_duyet': (4, 5, 'duyệt'), 'b4_hoi': (4, 10, 'hỏi'), 'b4_them': (4, 16, 'thêm'), 'b4_1': (4, 18, '1'), 'b4_moi': (4, 26, 'mỗi'), 'b4_tong': (4, 35, 'tổng'),
 'b5_giu': (5, 7, 'giữ'), 'b5_con': (5, 12, 'con'),
 'b6_if': (6, 2, 'if'), 'b6_moi': (6, 12, 'mỗi'), 'b6_o': (6, 16, 'o'), 'b6_nen': (6, 19, 'nên'),
 'b7_hash': (7, 5, 'hard'), 'b7_tuc': (7, 7, 'tức'), 'b7_list': (7, 14, 'List'), 'b7_bao': (7, 22, 'báo'), 'b7_doi': (7, 25, 'Đổi'), 'b7_tup': (7, 29, 'tupple'), 'b7_set': (7, 43, 'Set'),
 'b8_1': (8, 7, '1,'), 'b8_mot': (8, 15, 'một'), 'b8_con': (8, 18, 'còn'), 'b8_theo': (8, 24, 'Theo'), 'b8_cat': (8, 26, 'cắt'),
 'b9_tim': (9, 2, 'tìm'), 'b9_doi': (9, 11, 'đổi'), 'b9_xau': (9, 23, 'xấu'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r}: chỉ số từ đã lệch, sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 76.6

X = {
 # cuộn (hop) 0,46 s ở khoảng nghỉ giữa hai nhịp; H6 và H9 bắt đầu NGAY sau hai lặng thật
 'H1_0': 6.46, 'H1_1': 6.92, 'H2_0': 9.74, 'H2_1': 10.20, 'H3_0': 11.76, 'H3_1': 12.22, 'H4_0': 20.92, 'H4_1': 21.38, 'H5_0': 30.62, 'H5_1': 31.08,
 'H6_0': 36.14, 'H6_1': 36.60, 'H7_0': 42.56, 'H7_1': 43.02, 'H8_0': 55.76, 'H8_1': 56.22, 'H9_0': 64.40, 'H9_1': 64.86,
 'push0': 17.50, 'push1': 18.30, 'pull0': 20.40, 'pull1': 20.90,
 # S0
 'hero1': 3.94, 'hero2': 4.60,
 # S1 (code cách 1)
 'hl_i': K['b2_so'], 'hl_j': K['b2_vong'], 'hl_p': K['b2_lt'], 'res0': 9.30, 'res1': 9.52,
 # S2 (ma trận 6×6)
 'sw0': 10.26, 'sw1': 11.10, 'cnt0': 10.90, 'cnt1': 11.28,
 # S3 (bảng + ####, công thức, O(n²))
 'tr0': 12.34, 'tr1': 12.62, 'tr2': 12.92, 'form0': K['b2_cong'], 'form1': 13.95, 'widen0': K['b2_500'], 'widen1': 14.72, 'tag3': 14.95,
 'big0': K['b3_o'], 'big1': 18.30, 'chip3': 18.45, 'sub3_0': K['b3_toc'], 'sub3_1': 20.80,
 # S4 (code cách 2)
 'c2_h3': K['b4_set'], 'c2_h4': K['b4_duyet'], 'c2_h5': K['b4_hoi'], 'c2_h7': K['b4_them'], 'o2': 25.20, 'big2_0': K['b4_1'], 'big2_1': 27.30, 'sub2_0': K['b4_moi'], 'sub2_1': 28.90, 'tag2_0': K['b4_tong'], 'tag2_1': 30.40,
 # S5 (bộ nhớ)
 'ma0': 31.30, 'ba0': 31.50, 'ba1': 31.95, 'mb0': K['b5_giu'], 'bb0': 32.50, 'bb1': 33.25, 'lab5_0': K['b5_con'], 'lab5_1': 35.50,
 # S6 (vòng lặp ẩn)
 'c6_h': K['b6_if'], 'tag6': 37.00, 'scan0': K['b6_moi'], 'scan1': 40.30, 'eq1_0': K['b6_o'] - .06, 'eq1_1': 40.90, 'eq2_0': K['b6_nen'], 'eq2_1': 42.40, 'note6': 41.60,
 # S7 (hashable)
 'h7a0': 43.26, 'h7a1': 44.36, 'h7b0': K['b7_tuc'], 'h7b1': 46.16, 'te0': K['b7_list'], 'te1': 47.16, 'to0': K['b7_bao'], 'to1': 49.46, 'tu0': K['b7_tup'], 'tu1': 52.96, 'ord0': K['b7_set'], 'ord1': 55.86,
 # S8 (trùng là gì)
 'a0': K['b8_1'], 'a1': 58.96, 'mg0': K['b8_mot'] + .1, 'mg1': 59.66, 'ne1': K['b8_con'] + .12, 'ne2': 60.50, 'op0': K['b8_theo'], 'nm0': K['b8_cat'], 'nm1': 63.91,
 # S9 (chốt)
 't1_0': K['b9_tim'], 't1_1': 66.86, 't2_0': K['b9_doi'], 't2_1': 68.81, 'tag9': 67.26, 'sub9_0': K['b9_xau'], 'sub9_1': 71.76, 'ding9': 68.96,
 'merge0': 72.02, 'merge1': 72.48, 'tts0': 74.66,
 'sil1_a': 35.84, 'sil1_b': 36.14, 'sil2_a': 64.10, 'sil2_b': 64.40,
}
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR, 'end': DUR})
assert K['sil1_a'] == K['beat5_end'] and K['sil1_b'] == K['beat6'] and K['sil2_a'] == K['beat8_end'] and K['sil2_b'] == K['beat9']
for a, b in [('sw0', 'sw1'), ('cnt0', 'cnt1'), ('form0', 'form1'), ('widen0', 'widen1'), ('big0', 'big1'), ('sub3_0', 'sub3_1'), ('big2_0', 'big2_1'), ('sub2_0', 'sub2_1'), ('tag2_0', 'tag2_1'),
             ('ba0', 'ba1'), ('bb0', 'bb1'), ('lab5_0', 'lab5_1'), ('scan0', 'scan1'), ('eq1_0', 'eq1_1'), ('eq2_0', 'eq2_1'), ('h7a0', 'h7a1'), ('h7b0', 'h7b1'), ('te0', 'te1'), ('to0', 'to1'),
             ('tu0', 'tu1'), ('ord0', 'ord1'), ('a0', 'a1'), ('mg0', 'mg1'), ('nm0', 'nm1'), ('t1_0', 't1_1'), ('t2_0', 't2_1'), ('sub9_0', 'sub9_1'), ('merge0', 'merge1'), ('res0', 'res1')]:
    assert K[a] < K[b], (a, b)
for i in range(1, 9): assert K[f'H{i}_1'] - K[f'H{i}_0'] > .4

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
 (1, 0, 'Bảng', 'Bảng có 1 triệu id khách,|và vài id bị nhập hai lần.'), (1, 13, 'Làm', 'Làm sao tìm ra?|Dữ liệu trong video'), (1, 21, 'đều', 'đều là ví dụ giả định.'),
 (2, 0, 'Cách', 'Cách thứ nhất: so từng cặp|bằng hai vòng lặp lồng nhau.'), (2, 12, '6', '6 id đã phải so 15 cặp,|với 1 triệu id khác nhau,'), (2, 25, 'công', 'công thức cho khoảng|500 tỉ cặp.'),
 (3, 0, 'Số', 'Số cặp tăng cỡ bình phương|của n, gọi là O(n²).'), (3, 15, 'đó', 'Đó là tốc độ tăng,|không phải số giây.'),
 (4, 0, 'Cách', 'Cách thứ hai: dùng set.|Duyệt một lần,'), (4, 8, 'mỗi', 'mỗi id hỏi set đã thấy chưa,|rồi thêm vào.'), (4, 18, '1', '1 triệu id thì|1 triệu lần tra.'), (4, 26, 'mỗi', 'Mỗi lần tra trung bình O(1),|nên tổng trung bình O(n).'),
 (5, 0, 'Cái', 'Cái giá là bộ nhớ: set|phải giữ mọi id đã thấy.'), (5, 12, 'con', 'Con số trên hình chỉ là|một lần đo trên một máy.'),
 (6, 0, 'Cẩn', 'Cẩn thận: if x in list|trong vòng lặp trông gọn,'), (6, 11, 'nhưng', 'nhưng mỗi lần tra là O(n),'), (6, 19, 'nên', 'nên tổng vẫn là O(n²).'),
 (7, 0, 'Phần', 'Phần tử của set phải hashable,'), (7, 7, 'tức', 'tức có giá trị băm không đổi.'), (7, 14, 'List', 'List không phải, nên bỏ|vào set sẽ báo TypeError.'), (7, 25, 'Đổi', 'Đổi bản ghi sang tuple|(nếu mọi phần tử trong'),
 (7, 36, 'hard', 'tuple hashable), hoặc chỉ lấy|trường id.'), (7, 43, 'Set', 'Set không giữ thứ tự.'),
 (8, 0, 'Chung', 'Trùng là gì cũng cần|định nghĩa:'), (8, 7, '1,', '1, 1.0 và True là cùng một|phần tử,'), (8, 18, 'còn', 'còn "a" và "A" thì khác.'), (8, 24, 'Theo', 'Theo mình, cắt khoảng trắng|hay đổi chữ thường'), (8, 33, 'là', 'là quyết định nghiệp vụ.'),
 (9, 0, 'Tóm', 'Tóm lại: tìm trùng bằng set,|trung bình O(n),'), (9, 11, 'đổi', 'đổi lại tốn bộ nhớ.|O(1) chỉ là trung bình,'), (9, 23, 'xấu', 'xấu nhất vẫn có thể|thành O(n).'),
]
GLUE = ['1 triệu', '6 id', '15 cặp', '500 tỉ', 'O(n²)', 'O(n)', 'O(1)', 'if x in list', '1.0', 'Cách thứ']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else 72.6
    c['t1'] = round(nxt - 0.04, 3)
cues[0]['t0'] = 0.0
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
    for gph in GLUE: c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?"()').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
short = []
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
    if c['t1'] - c['t0'] < 1.5 - 1e-6: short.append((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')))
    assert c['t1'] - c['t0'] >= 1.1, ('cụm quá ngắn', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[10]['words']):
    t = max(w['t0'], K['merge1'] + .02); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11 and OUTW[-1] + .3 < K['tts0'] + 1
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len([c for c in cues if c['burn']])} cụm phụ đề; cụm < 1,5 s: {short}")
