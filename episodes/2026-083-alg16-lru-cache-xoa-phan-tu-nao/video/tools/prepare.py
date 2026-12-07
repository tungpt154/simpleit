"""prepare.py — ALG-16 (assembly-line-diagram): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 73,0 s), ../words.json (mốc từng từ, Whisper medium; chữ nghe được sai nhiều ở thuật ngữ nên mọi chỉ số đều ASSERT chữ nghe được)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 73.0 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
def _w(x): return ''.join(ch for ch in x if ch not in '.,;:!?').lower()   # Whisper đổi dấu câu giữa các lần chạy
MAX = 30; HARD_MIN = 1.45; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ Whisper, chữ Whisper nghe được — ASSERT)
 'b1_day': (1, 9, 'đầy,'), 'b1_moi': (1, 12, 'mới'), 'b1_nao': (1, 16, 'nào?'), 'b1_ky': (1, 17, 'Ký'),
 'b2_bo': (2, 4, 'bỏ'), 'b2_lau': (2, 7, 'lâu'), 'b2_chua': (2, 9, 'chưa'), 'b2_no': (2, 12, 'Nó'),
 'b3_A': (3, 1, 'A,'), 'b3_B': (3, 2, 'B,'), 'b3_C': (3, 3, 'C.'), 'b3_doc': (3, 4, 'Đọc'), 'b3_them': (3, 6, 'thêm'), 'b3_D': (3, 7, 'D.'), 'b3_bo': (3, 11, 'bỏ'), 'b3_A2': (3, 16, 'A'), 'b3_duoc': (3, 22, 'được'), 'b3_thu': (3, 29, 'Thứ'), 'b3_C2': (3, 36, 'C,'),
 'b4_hash': (4, 3, 'hát'), 'b4_tb': (4, 9, 'trung'), 'b4_ds': (4, 12, 'Dành'), 'b4_cu': (4, 20, 'cũ'), 'b4_co': (4, 23, 'Có'), 'b4_thao': (4, 27, 'tháo'), 'b4_sua': (4, 31, 'sửa'), 'b4_con': (4, 33, 'con'), 'b4_khong': (4, 35, 'không'),
 'b5_get': (5, 2, 'get,'), 'b5_dua': (5, 3, 'đưa'), 'b5_khi': (5, 9, 'Khi'), 'b5_bo': (5, 11, 'bỏ'), 'b5_xoa': (5, 17, 'xóa'), 'b5_them': (5, 21, 'Thêm'), 'b5_lam': (5, 26, 'làm'), 'b5_khong': (5, 28, 'không'),
 'b6_cung': (6, 5, 'cũng'), 'b6_voi': (6, 14, 'với'), 'b6_goi': (6, 18, 'gọi'), 'b6_c1': (6, 19, '1,'), 'b6_c2': (6, 20, '2,'), 'b6_c3': (6, 21, '1,'), 'b6_c4': (6, 22, '3,'), 'b6_c5': (6, 23, '2,'), 'b6_c6': (6, 24, '1'), 'b6_cho': (6, 25, 'cho'), 'b6_hit': (6, 27, 'hit'), 'b6_5': (6, 29, '5'),
 'b7_xap': (7, 9, 'sắp'), 'b7_lay': (7, 12, 'lấy'), 'b7_vai': (7, 16, 'vài'), 'b7_bo': (7, 19, 'bỏ'), 'b7_truy': (7, 24, 'truy'), 'b7_mau': (7, 27, 'mẫu'), 'b7_vi': (7, 28, 'vì'), 'b7_ton': (7, 31, 'tốn'),
 'b8_tb': (8, 4, 'trung'), 'b8_dua': (8, 7, 'dựa'), 'b8_ban': (8, 10, 'Bản'), 'b8_chua': (8, 14, 'chưa'), 'b8_nhieu': (8, 18, 'nhiều'), 'b8_cung': (8, 21, 'cùng'),
 'b9_lru': (9, 2, 'L'), 'b9_bo': (9, 5, 'bỏ'), 'b9_hash': (9, 12, 'hardmap'), 'b9_giup': (9, 19, 'giúp'), 'b9_tb': (9, 24, 'trung'),
 'b10_follow': (10, 0, 'Follow'), 'b10_kenh': (10, 1, 'kênh'), 'b10_de': (10, 5, 'để'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert _w(got) == _w(w), f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 74.2
SIL = [[12.82, 13.28], [28.64, 29.11], [56.92, 57.46]]   # lời đọc nghỉ thật (ffmpeg silencedetect −38 dB): trước "Thêm A, B, C" · trước "Có node trong tay, tháo ra" · trước "Lưu ý"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'tts0': K['b10_de']})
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
 (1, 0, 'Các', 'Cache chỉ chứa được 3 phần tử|và đã đầy.'), (1, 10, 'phần', 'Phần tử mới đến,|bỏ cái nào?'), (1, 17, 'Ký', 'Key A, B, C, D là|ví dụ giả định.'),
 (2, 0, 'LRU,', 'LRU, least recently used,'), (2, 4, 'bỏ', 'bỏ phần tử lâu nhất|chưa được dùng.'), (2, 12, 'Nó', 'Nó hợp khi lần dùng gần đây|đoán tốt lần dùng sắp tới.'),
 (3, 0, 'Thêm', 'Thêm A, B, C. Đọc A.'), (3, 6, 'thêm', 'Thêm D. Cache đầy nên|bỏ B, không phải A.'), (3, 16, 'A', 'A vào đầu tiên nhưng vừa|được đọc, mà đọc cũng là dùng.'), (3, 29, 'Thứ', 'Thứ tự cũ đến mới|giờ là C, A, D.'),
 (4, 0, 'Làm', 'Làm sao nhanh?|Hash map tìm node theo key,'), (4, 9, 'trung', 'trung bình O(1). Danh sách|liên kết đôi giữ thứ tự cũ'), (4, 21, 'đến', 'đến mới. Có node trong tay,'), (4, 27, 'tháo', 'tháo ra chỉ cần sửa hai|con trỏ, không phải duyệt.'),
 (5, 0, 'Mỗi', 'Mỗi lần get, đưa node|về phía mới nhất.'), (5, 9, 'Khi', 'Khi đầy, bỏ node phía cũ nhất|và xóa key khỏi map.'), (5, 21, 'Thêm', 'Thêm key đã có chỉ làm mới,|không bỏ ai.'),
 (6, 0, 'Bản', 'Bản Python thuần của|functools.lru_cache'), (6, 5, 'cũng', 'cũng dùng dict và danh sách|liên kết đôi.'), (6, 14, 'với', 'Với maxsize 2, gọi|1, 2, 1, 3, 2,'), (6, 24, '1', '1 cho 1 hit và 5 miss.'),
 (7, 0, 'Vedit', 'Redis có allkeys-lru,|nhưng chỉ xấp xỉ LRU:'), (7, 12, 'lấy', 'lấy mẫu ngẫu nhiên vài key|rồi bỏ key lâu nhất chưa'), (7, 24, 'truy', 'truy cập trong mẫu, vì LRU|thật tốn thêm bộ nhớ.'),
 (8, 0, 'Lưu', 'Lưu ý: O(1) là trung bình,|vì dựa vào dict.'), (8, 10, 'Bản', 'Bản tự cài này chưa an toàn|khi nhiều thread cùng dùng.'),
 (9, 0, 'Tóm', 'Tóm lại: LRU bỏ phần tử|lâu chưa dùng nhất.'), (9, 12, 'hardmap', 'Hash map cộng danh sách|liên kết đôi giúp get và put'), (9, 23, 'nhanh,', 'nhanh, trung bình O(1).'),
]
GLUE = ['3 phần tử', 'maxsize 2', '1 hit', '5 miss', 'O(1)', 'Hash map', 'hash map', 'Python thuần', 'least recently used', 'A, B, C, D']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert _w(got) == _w(w), f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat and gph not in c['text']: print('  (cụm bị ngắt dòng, cho phép nếu dài):', gph, '|', c['text'].replace('|', ' / '))
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro' or b['beat'] == 10: continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
