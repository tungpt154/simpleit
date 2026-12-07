"""prepare.py — ALG-17 (iso-infographic): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 74,94 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s (mục tiêu 1,5–1,8 s), NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
  sil = ba khoảng lặng thật (nhạc + foley = 0) đặt đúng ba chỗ lời đọc nghỉ (ffmpeg silencedetect −38 dB)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 74.94 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.4; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_ring': (1, 9, 'cây'), 'b1_20': (1, 15, '20'), 'b1_cn': (1, 17, 'cây'), 'b1_100': (1, 22, '100'), 'b1_chi': (1, 26, 'chỉ'), 'b1_3': (1, 28, '3'), 'b1_tang': (1, 29, 'tầng.'),
 'b2_pg': (2, 12, 'PostgreSQL'), 'b2_inno': (2, 21, 'InnoDB'), 'b2_sql': (2, 31, 'SQL'), 'b2_vay': (2, 34, 'vậy.'),
 'b3_trang': (3, 11, 'trang'), 'b3_8': (3, 18, '8'), 'b3_co': (3, 22, 'có'), 'b3_moi': (3, 25, 'mỗi'), 'b3_nhieu': (3, 34, 'nhiều'), 'b3_nhanh': (3, 41, 'nhánh.'),
 'b4_100': (4, 1, '100'), 'b4_100b': (4, 5, '100'), 'b4_trieu': (4, 10, 'triệu,'), 'b4_3': (4, 12, '3'), 'b4_nhi': (4, 14, 'Nhị'), 'b4_20': (4, 21, '20'), 'b4_trong': (4, 23, 'Trong'),
 'b5_ti': (5, 2, 'tỷ'), 'b5_500': (5, 7, '500'), 'b5_4': (5, 14, '4'), 'b5_nhi': (5, 16, 'cây'), 'b5_30': (5, 20, '30,'), 'b5_cay': (5, 21, 'cây'), 'b5_them': (5, 28, 'thêm'), 'b5_tang': (5, 30, 'tầng'),
 'b6_luu': (6, 0, 'Lưu'), 'b6_inno': (6, 16, 'InnoDB,'), 'b6_nua': (6, 26, 'nửa'), 'b6_15': (6, 28, '15'), 'b6_khoa': (6, 31, 'Khoá'), 'b6_nhieu': (6, 42, 'nhiều'),
 'b7_tim': (7, 9, 'tìm'), 'b7_khoang': (7, 12, 'khoảng'), 'b7_lay': (7, 14, 'lấy'), 'b7_hash': (7, 23, 'H'), 'b7_chi': (7, 25, 'chỉ'),
 'b8_tom': (8, 0, 'Tóm'), 'b8_nhieu': (8, 6, 'nhiều'), 'b8_moi': (8, 8, 'mỗi'), 'b8_nen': (8, 12, 'nên'), 'b8_ho': (8, 19, 'hỗ'),
 'b9_follow': (9, 0, 'Follow'), 'b9_kenh': (9, 1, 'kênh'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 76.14
SIL = [[10.24, 10.54], [44.47, 44.88], [55.14, 55.74]]    # lời đọc nghỉ thật ở đây: trước thẻ PostgreSQL · trước "cây còn tự cân bằng" (gốc tách) · trước "Khoá dài"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'tts0': 73.08})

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
 (1, 0, 'Tìm', 'Tìm 1 khoá trong cỡ|1 triệu bản ghi.'), (1, 9, 'cây', 'Cây nhị phân cân bằng cần|20 tầng. Cây nhiều nhánh,'), (1, 20, 'giả', 'giả định 100 nhánh mỗi nút,|chỉ cần 3 tầng.'),
 (2, 0, 'Đó', 'Đó là một lý do nhiều database|dùng B-tree cho index.'), (2, 12, 'PostgreSQL', 'PostgreSQL mặc định tạo|index B-tree.'), (2, 19, 'index', 'Index của InnoDB trong MySQL,|trừ index không gian,'), (2, 28, 'cũng', 'cũng là B-tree.|SQLite cũng vậy.'),
 (3, 0, 'Vì', 'Vì sao cây thấp?|Database lưu dữ liệu thành các'), (3, 11, 'trang', 'trang kích thước cố định,|ví dụ 8 kB ở PostgreSQL.'), (3, 22, 'có', 'Có thể hiểu mỗi nút là|một trang. Một trang chứa được'), (3, 34, 'nhiều', 'nhiều khoá, nên mỗi nút|có nhiều nhánh.'),
 (4, 0, 'Với', 'Với 100 nhánh mỗi nút,|100 mũ 3 là 1 triệu,'), (4, 11, 'nên', 'nên 3 tầng. Nhị phân chỉ|có 2 nhánh, cần 20 tầng.'), (4, 23, 'Trong', 'Trong mô hình này, số tầng|là số trang phải'), (4, 33, 'đi', 'đi qua từ gốc đến lá.'),
 (5, 0, 'Với', 'Với 1 tỉ khoá và giả định|500 nhánh mỗi nút,'), (5, 11, 'B3', 'B-tree chỉ cần 4 tầng.|Cây nhị phân cần 30.'), (5, 21, 'cây', 'Cây còn tự cân bằng, chỉ cao|thêm một tầng khi nút gốc đầy.'),
 (6, 0, 'Lưu', 'Lưu ý: số này tính cho cây|đầy và là giả định.'), (6, 12, 'Ở', 'Ở clustered index của InnoDB,|chèn ngẫu nhiên thì trang đầy'), (6, 23, 'từ', 'từ khoảng một nửa đến 15/16.|Khoá dài thì ít nhánh hơn,'), (6, 37, 'nên', 'nên cây thật có thể|nhiều tầng hơn.'),
 (7, 0, 'B', 'B-tree còn giữ khoá|theo thứ tự, nên tìm bằng,'), (7, 11, 'tìm', 'tìm khoảng và lấy dữ liệu|theo thứ tự đều dùng được.'), (7, 23, 'H', 'Hash index chỉ so sánh bằng.'),
 (8, 0, 'Tóm', 'Tóm lại, trong mô hình này:|nhiều nhánh,'), (8, 8, 'mỗi', 'mỗi nút một trang, nên ít|trang phải đi qua'), (8, 18, 'và', 'và hỗ trợ cả tìm khoảng.'),
]
GLUE = ['1 triệu', '20 tầng', '3 tầng', '100 nhánh', '100 mũ 3', '8 kB', '500 nhánh', '1 tỉ', '4 tầng', '15/16', '1 tầng', 'một tầng', 'B-tree', 'PostgreSQL', 'InnoDB', 'MySQL', '2 nhánh', 'Hash index', '1 khoá', 'nhiều tầng']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[9]['start']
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 9, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
