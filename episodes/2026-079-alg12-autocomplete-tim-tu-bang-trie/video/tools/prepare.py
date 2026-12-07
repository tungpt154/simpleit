"""prepare.py — ALG-12 (blueprint): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 76,52 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT). Whisper nghe sai chính tả
      các từ TTS đọc kiểu Anh (ca, các, ke, cát = car, card, care, cart) nhưng thứ tự/độ dài từ giữ nguyên nên mốc dùng được.
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s (mục tiêu 1,5 s), NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE).
  sil = ba khoảng lặng thật (nhạc + foley = 0) đặt đúng chỗ lời đọc nghỉ (ffmpeg silencedetect −38 dB)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert len(VO['beats']) == 10 and VO['beats'][-1]['start'] == 73.72, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.38; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_car': (1, 3, 'ca,'), 'b1_card': (1, 4, 'cát,'), 'b1_care': (1, 5, 'kè'), 'b1_cart': (1, 6, 'cát,'), 'b1_8': (1, 7, '8'), 'b1_gia': (1, 13, 'giả'), 'b1_lam': (1, 15, 'Làm'), 'b1_tung': (1, 22, 'từng'),
 'b2_kiem': (2, 4, 'kiểm'), 'b2_tung': (2, 5, 'tương'), 'b2_danh': (2, 8, 'danh'), 'b2_trie': (2, 10, 'trai'), 'b2_nhanh': (2, 14, 'nhánh'),
 'b3_trie': (3, 0, 'trai,'), 'b3_moi': (3, 8, 'mỗi'), 'b3_chung': (3, 16, 'trung'), 'b3_8': (3, 23, '8'), 'b3_27': (3, 25, '27'), 'b3_13': (3, 29, '13'), 'b3_tinh': (3, 31, 'tính'),
 'b4_tim': (4, 0, 'Tìm'), 'b4_car': (4, 1, 'ca'), 'b4_dung': (4, 7, 'đúng'), 'b4_3': (4, 8, '3'), 'b4_khong': (4, 10, 'không'), 'b4_go': (4, 17, 'Gõ'), 'b4_dung2': (4, 21, 'dừng'), 'b4_1': (4, 23, '1'), 'b4_khong2': (4, 25, 'không'),
 'b5_duyet': (5, 2, 'duyệt'), 'b5_duoi': (5, 6, 'dưới,'), 'b5_car': (5, 7, 'giá'), 'b5_card': (5, 9, 'cắt'), 'b5_care': (5, 10, 'cây,'), 'b5_cart': (5, 11, 'cắt'), 'b5_chu': (5, 15, 'chữ'), 'b5_chi': (5, 17, 'Chỉ'), 'b5_tim': (5, 19, 'tìm'), 'b5_ds': (5, 24, 'dài'),
 'b5_buoc2': (5, 27, 'bước'), 'b5_liet': (5, 28, 'liệt'), 'b5_nen': (5, 36, 'nên'), 'b5_c': (5, 41, 'C'), 'b5_lon': (5, 47, 'lớn.'),
 'b6_ca': (6, 0, 'Ca'), 'b6_gy': (6, 10, 'gợi'), 'b6_con': (6, 12, 'còn'), 'b6_car': (6, 13, 'Ca'), 'b6_vua': (6, 17, 'vừa'), 'b6_card': (6, 22, 'các'), 'b6_nen': (6, 25, 'nên'), 'b6_co': (6, 27, 'cơ'),
 'b7_gia': (7, 1, 'giá'), 'b7_demo': (7, 6, 'demo'), 'b7_moi': (7, 7, 'mỗi'), 'b7_26': (7, 12, '26'), 'b7_pre': (7, 17, 'Pride,'), 'b7_104': (7, 18, '104'), 'b7_30': (7, 22, '30'), 'b7_1000': (7, 24, '1000'), 'b7_10': (7, 28, '10'), 'b7_8509': (7, 32, '8509'), 'b7_vi': (7, 34, 'vì'),
 'b8_khong': (8, 1, 'không'), 'b8_duynhat': (8, 4, 'duy'), 'b8_danh': (8, 6, 'danh'), 'b8_bisect': (8, 11, 'bay'), 'b8_cho': (8, 13, 'cho'), 'b8_9': (8, 18, '9'), 'b8_demo': (8, 22, 'Demo'), 'b8_chua': (8, 24, 'chưa'), 'b8_thu': (8, 28, 'thứ'), 'b8_chu': (8, 34, 'chữ'),
 'b9_lai': (9, 1, 'lại,'), 'b9_trie': (9, 2, 'tra'), 'b9_tien': (9, 5, 'tiền'), 'b9_dung': (9, 8, 'đúng'), 'b9_liet': (9, 11, 'liệt'), 'b9_doi': (9, 13, 'đổi'), 'b9_bo': (9, 16, 'bộ'), 'b9_demo': (9, 18, 'Demo'), 'b9_hang': (9, 23, 'hạng.'),
 'b10_follow': (10, 0, 'Follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3)
# lời đọc nghỉ thật ở đây (silencedetect): trước "Gõ cx" · trước "Demo này chưa gồm xếp hạng" (nhịp 8) · trước "Demo này chưa gồm xếp hạng" (nhịp 9, ngay trước dấu đóng)
SIL = [[23.30, 23.66], [63.20, 63.74], [71.42, 71.78]]
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'stamp': SIL[2][1] + 0.02})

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

# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Vọ', 'Gõ car, ra car,|card, care, cart.'), (1, 7, '8', '8 từ này là dữ liệu giả định.'), (1, 15, 'Làm', 'Làm sao tìm nhanh mà|không xét từng từ?'),
 (2, 0, 'Cách', 'Cách đơn giản là kiểm|từng từ trong danh sách.'), (2, 10, 'trai', 'Trie đi thẳng tới nhánh|của tiền tố.'),
 (3, 0, 'trai,', 'Trie, từ retrieval,|đọc là try.'), (3, 8, 'mỗi', 'Mỗi cạnh là một ký tự,|các từ chung phần đầu'), (3, 19, 'dùng', 'dùng chung đường đi. 8 từ,'), (3, 25, '27', '27 ký tự, chỉ 13 node,|tính cả gốc.'),
 (4, 0, 'Tìm', 'Tìm car: đi theo từng ký tự,|đúng 3 bước,'), (4, 10, 'không', 'không phụ thuộc số từ|trong cây.'), (4, 17, 'Gõ', 'Gõ cx thì dừng sau 1 bước:'), (4, 25, 'không', 'không có đường,|không có gợi ý.'),
 (5, 0, 'Từ', 'Từ đó, duyệt cây con|bên dưới,'), (5, 7, 'giá', 'ra car, card, care, cart|theo thứ tự chữ cái.'), (5, 17, 'Chỉ', 'Chỉ bước tìm node tăng theo|độ dài tiền tố;'), (5, 27, 'bước', 'bước liệt kê tăng theo|số node phải duyệt,'), (5, 36, 'nên', 'nên tiền tố ngắn như c|thường kéo cả cây con lớn.'),
 (6, 0, 'Ca', 'ca không phải từ trong|danh sách, mà vẫn có gợi ý.'), (6, 12, 'còn', 'Còn car vừa là từ,|vừa là tiền tố của'), (6, 22, 'các', 'card, care, cart,|nên cần cờ kết thúc từ.'),
 (7, 0, 'Cách', 'Cái giá là bộ nhớ:|trong demo,'), (7, 7, 'mỗi', 'mỗi node là một dict.'), (7, 12, '26', '26 từ chung tiền tố pre,'), (7, 18, '104', '104 ký tự, chỉ 30 node.'), (7, 24, '1000', '1000 từ ngẫu nhiên 10 chữ cái,|ra 8509 node, vì ít chia sẻ.'),
 (8, 0, 'Trai', 'Trie không phải cách|duy nhất:'), (8, 6, 'danh', 'danh sách sắp xếp kèm bisect|cho cùng kết quả trên'), (8, 18, '9', '9 tiền tố thử.'), (8, 22, 'Demo', 'Demo này chưa gồm xếp hạng;'), (8, 28, 'thứ', 'thứ tự ở đây chỉ là chữ cái.'),
 (9, 0, 'Tóm', 'Tóm lại: trie đi theo|tiền tố tới đúng nhánh'), (9, 10, 'rồi', 'rồi liệt kê, đổi lại|bằng bộ nhớ.'), (9, 18, 'Demo', 'Demo này chưa gồm xếp hạng.'),
]
GLUE = ['8 từ', '27 ký tự', '13 node', '3 bước', '1 bước', '104 ký tự', '30 node', '8509 node', '1000 từ', '10 chữ cái', '26 từ', '9 tiền tố']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[10]['start']
    c['t1'] = round(nxt - 0.04, 3)
    if q + 1 < len(cues) and cues[q + 1]['beat'] != c['beat']:     # giữ qua khe giữa hai nhịp (lời đọc nghỉ ~0,3 s) để không có thẻ rỗng
        c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
