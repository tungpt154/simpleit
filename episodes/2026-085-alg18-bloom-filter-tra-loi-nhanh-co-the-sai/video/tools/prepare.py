"""prepare.py — ALG-18 (bauhaus-shapes): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (77,56 s kể cả outro), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s (mục tiêu ≥ 1,5 s), NFC, cụm cố định không ngắt dòng (GLUE), số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 77.56 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.4; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_kt': (1, 10, 'kiểm'), 'b1_sai': (1, 22, 'sai'), 'b1_huong': (1, 28, 'hướng'), 'b1_them': (1, 32, 'thêm'), 'b1_ten': (1, 35, 'Tên'),
 'b2_chac': (2, 7, 'chắc'), 'b2_hoac': (2, 11, 'hoặc'), 'b2_co': (2, 12, 'có'),
 'b3_mang': (3, 1, 'mảng'), 'b3_bam': (3, 8, 'băm'), 'b3_dat': (3, 11, 'đặt'), 'b3_vd': (3, 16, 'ví'), 'b3_k3': (3, 22, '3'), 'b3_an': (3, 24, 'an'), 'b3_binh': (3, 25, 'bình'), 'b3_chi': (3, 26, 'chi.'),
 'b4_kt': (4, 0, 'Kiểm'), 'b4_mot': (4, 4, 'một'), 'b4_0': (4, 7, '0'), 'b4_chac': (4, 9, 'chắc'), 'b4_dung': (4, 15, 'Dũng.'), 'b4_ca': (4, 16, 'Cả'), 'b4_1': (4, 20, '1'), 'b4_co': (4, 22, 'có'), 'b4_an': (4, 27, 'An.'),
 'b5_sai': (5, 0, 'Xai'), 'b5_bit': (5, 3, 'Bit'), 'b5_chuoi': (5, 15, 'chuỗi'), 'b5_deu': (5, 19, 'đều'), 'b5_ta': (5, 22, 'ta'), 'b5_co': (5, 24, 'có'), 'b5_fp': (5, 28, 'false'), 'b5_phan': (5, 30, 'Phần'), 'b5_du': (5, 36, 'đủ'), 'b5_bo': (5, 44, 'bỏ'), 'b5_mien': (5, 46, 'miễn'),
 'b6_doi': (6, 1, 'bộ'), 'b6_1000': (6, 9, '1000'), 'b6_4': (6, 14, '4'), 'b6_15': (6, 21, '15%,'), 'b6_8': (6, 22, '8'), 'b6_23': (6, 25, '2'), 'b6_16': (6, 27, '16'), 'b6_005': (6, 30, '0'), 'b6_so': (6, 32, 'Số'), 'b6_cong': (6, 36, 'công'), 'b6_xap': (6, 41, 'xấp'),
 'b7_big': (7, 0, 'Bigtable'), 'b7_dung': (7, 3, 'dùng'), 'b7_sst': (7, 8, 'SS'), 'b7_giam': (7, 17, 'giảm'),
 'b8_luu': (8, 2, 'lưu'), 'b8_dat': (8, 10, 'đặt'), 'b8_xoa': (8, 15, 'xóa'), 'b8_hong': (8, 18, 'hỏng'), 'b8_vi': (8, 21, 'vì'), 'b8_can': (8, 25, 'cần'), 'b8_count': (8, 26, 'cao'),
 'b9_tom': (9, 0, 'Tóm'), 'b9_chac': (9, 2, 'chắc'), 'b9_bo': (9, 7, 'bỏ'), 'b9_co': (9, 12, 'có'), 'b9_van': (9, 16, 'vẫn'), 'b9_nguon': (9, 21, 'nguồn'),
 'b10_follow': (10, 0, 'Follow'), 'b10_kenh': (10, 1, 'kênh'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 78.76
SIL = [[32.86, 33.16], [51.04, 51.48], [71.62, 72.04]]    # lời đọc nghỉ thật: trước "ta nhận có thể có sai" · trước "Số đo khớp gần công thức" · trước "Có thể có thì vẫn phải kiểm tra"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'tts0': 75.52})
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
 (1, 0, 'Tên', 'Tên đăng nhập này có|người dùng chưa?'), (1, 8, 'Blomfield', 'Bloom filter kiểm tra bằng|một mảng bit nhỏ,'), (1, 17, 'nhưng', 'nhưng đôi khi trả lời sai,|và chỉ sai theo một hướng,'), (1, 29, 'khi', 'khi ta chỉ thêm phần tử.'), (1, 35, 'Tên', 'Tên trong video là|ví dụ giả định.'),
 (2, 0, 'Nó', 'Nó chỉ có hai câu trả lời:'), (2, 7, 'chắc', 'chắc chắn không có,|hoặc có thể có.'),
 (3, 0, 'Một', 'Một mảng m bit toàn 0.'), (3, 5, 'thêm', 'Thêm phần tử: băm k lần,|đặt k bit thành 1.'), (3, 16, 'ví', 'Ví dụ 16 bit, k bằng 3,'), (3, 23, 'thêm', 'thêm an, binh, chi.'),
 (4, 0, 'Kiểm', 'Kiểm tra: chỉ cần một bit|bằng 0 là'), (4, 9, 'chắc', 'chắc chắn không có,|như chữ dung.'), (4, 16, 'Cả', 'Cả k bit bằng 1 là|có thể có, như chữ an.'),
 (5, 0, 'Xai', 'Sai ở đâu? Bit có thể do|phần tử khác đặt.'), (5, 11, 'Nếu', 'Nếu k bit của chuỗi lạ|tình cờ đều là 1,'), (5, 22, 'ta', 'ta nhận "có thể có" sai:|false positive.'), (5, 30, 'Phần', 'Phần tử đã thêm thì luôn|đủ k bit bằng 1,'), (5, 41, 'nên', 'nên không bị bỏ sót,|miễn là không xoá bit.'),
 (6, 0, 'Đổi', 'Đổi bộ nhớ lấy độ chính xác.'), (6, 7, 'thử', 'Thử với 1000 phần tử giả định:'), (6, 14, '4', '4 bit mỗi phần tử sai|khoảng 15%,'), (6, 22, '8', '8 bit khoảng 2.3%,'), (6, 27, '16', '16 bit khoảng 0.05%.'), (6, 32, 'Số', 'Số đo khớp gần công thức,|vốn chỉ là xấp xỉ.'),
 (7, 0, 'Bigtable', 'Bigtable có thể dùng nó|để biết một SSTable'), (7, 10, 'có', 'có thể chứa dữ liệu hay không,|giảm số lần đọc đĩa.'),
 (8, 0, 'Blumfinter', 'Bloom filter không lưu phần tử|nên không liệt kê được.'), (8, 10, 'đặt', 'Đặt bit về 0 để xoá sẽ|làm hỏng bộ lọc,'), (8, 21, 'vì', 'vì bit dùng chung;|cần counting Bloom filter.'),
 (9, 0, 'Tóm', 'Tóm lại: chắc chắn không có|thì bỏ qua việc tốn kém.'), (9, 12, 'có', 'Có thể có thì vẫn phải|kiểm tra ở nguồn thật.'),
]
GLUE = ['16 bit', '4 bit', '8 bit', 'k bit', 'm bit', '1000', 'false positive', 'Bloom filter', 'chắc chắn không có', 'có thể có', 'k lần', 'k bằng 3', 'counting Bloom filter']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[10]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?"').split())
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
sh = sorted((c['t1'] - c['t0'], c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:3]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {sh}), lặng {SIL}")
