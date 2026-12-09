"""prepare.py — SWE-14: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (75,2 s), ../words.json (mốc từng từ, Whisper medium; Whisper nghe sai vài từ ("API"→"API trả với", "SQLAlchemy"→"sqlacme"): chỉ dùng MỐC THỜI GIAN, chữ lấy từ script)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}] }
  CUES = (nhịp, chỉ số từ trong words.json, chữ Whisper mong đợi, văn bản; '|' = xuống dòng). ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 75.6 and len(VO['beats']) == 8, 'vo.json đã đổi: kiểm lại bảng X và CUES'
BEAT = {b['beat']: b for b in VO['beats']}
MAX, HARD_MIN, NB = 30, 1.5, ' '
K = {}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[8]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 76.8
# Hop q = cấp tờ q lên (0,48 s) ngay khi lời của nhịp q kết thúc
X = {f'H{q}_0': round(K[f'beat{q}_end'] - .02, 2) for q in range(1, 7)}
X.update({f'H{q}_1': round(X[f'H{q}_0'] + .48, 2) for q in range(1, 7)}); X.update({'H7_0': 72.22, 'H7_1': 72.70})
# mốc hành động của bút (giây tuyệt đối). Một bút: hành động sau bắt đầu sau khi hành động trước kết thúc.
A = [
 # nhịp 1 (sổ sáu nét in xám; bút đậm lại)
 ('h0', .30, 1.10), ('h1', 1.35, 2.15), ('h2', 2.40, 3.20), ('h3', 3.45, 4.25), ('h4', 4.50, 5.30), ('h5', 5.55, 6.35), ('h6', 6.70, 7.10),
 # nhịp 2 (gạch dưới từng câu SQL, viết lại công thức)
 ('q0', 8.20, 9.00), ('q1', 9.20, 9.95), ('q2', 10.10, 10.85), ('q3', 11.0, 11.75), ('q4', 11.9, 12.65), ('q5', 12.8, 13.55), ('f1', 13.8, 15.45),
 # nhịp 3 (viết định nghĩa; bút đỏ khoanh N+1; về bút chàm)
 ('d0', 16.50, 19.20), ('d2', 19.50, 20.50), ('d3', 20.70, 21.60), ('d1', 22.40, 23.20),
 # nhịp 4 (hai cột nét)
 ('b0', 26.00, 27.90), ('n0', 27.95, 28.35), ('b1', 28.50, 34.30), ('n1', 34.40, 34.95),
 # nhịp 5
 ('jt', 36.70, 38.50), ('jk', 39.90, 40.30), ('it', 41.00, 42.80), ('sm', 43.00, 45.10), ('ik', 46.25, 46.95),
 # nhịp 6
 ('u0', 48.10, 48.80), ('u1', 50.10, 50.80), ('u2', 53.40, 53.90), ('u3', 54.00, 54.60), ('tr', 59.00, 61.80),
 # nhịp 7
 ('o1', 63.70, 66.90), ('cb', 68.60, 70.20), ('ct', 70.40, 71.70),
 # outro
 ('oa', 72.50, 73.80), ('ob', 73.95, 75.20),
]
SH = 0.40   # nhịp 1 dài thêm 0,40 s sau khi đổi cách đọc API: mọi hành động sau nhịp 1 dời +0,40 s
A = [(n, a, b) if a < 7.0 else (n, round(a + SH, 2), round(b + SH, 2)) for n, a, b in A]
A = [(n, 7.10, 7.50) if n == 'h6' else (n, a, b) for n, a, b in A]
for n, a, b in A: X[n + '_0'] = a; X[n + '_1'] = b
X['lamp0'] = 75.85
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR})
# kiểm: mỗi hành động đúng thứ tự, không chồng với hop
prev = None
for n, a, b in A:
    assert a < b, n
    if prev: assert prev[1] <= a + 1e-6, ('chồng', prev[0], n)
    prev = (n, b)
hops = [(K[f'H{q}_0'], K[f'H{q}_1']) for q in range(1, 8)]
for n, a, b in A:
    for h0, h1 in hops: assert b <= h0 + 1e-6 or a >= h1 - 1e-6, ('hành động chồng cấp giấy', n, h0, h1)
CUES = [
 (1, 0, 'API', 'API trả về 5 bài viết, mỗi bài|kèm tên tác giả.'), (1, 12, 'trong', 'Trong ví dụ giả định này, code|ngây thơ sẽ chạy'), (1, 23, 'bao', 'bao nhiêu truy vấn?|Câu trả lời là 6.'),
 (2, 0, 'Trước', 'Trước hết, một truy vấn lấy|danh sách 5 bài.'), (2, 10, 'sau', 'Sau đó, với mỗi bài, code lại|hỏi database tên tác giả.'), (2, 22, 'Tổng', 'Tổng cộng là 1 cộng 5,|tức 6 truy vấn.'),
 (3, 0, 'Đây', 'Đây là N+1 query.|Lấy N bản ghi bằng 1 truy vấn,'), (3, 14, 'rồi', 'rồi mỗi bản ghi thêm|1 truy vấn nữa, tổng là N+1.'), (3, 28, 'Phải', 'Tài liệu SQLAlchemy mô tả|đúng như vậy.'),
 (4, 0, 'Vì', 'Vì sao đáng ngại? Danh sách|dài ra thì số truy vấn'), (4, 12, 'tăng', 'tăng theo. Tài liệu Django|nói, truy cập database'), (4, 21, 'nhiều', 'nhiều lần cho cùng một tập dữ|liệu thường kém hiệu quả hơn'), (4, 34, 'lấy', 'lấy một lần, nhất là|trong vòng lặp.'),
 (5, 0, 'Cách', 'Cách giảm thứ nhất là JOIN.'), (5, 6, 'gục', 'Gộp bảng tác giả|vào cùng truy vấn,'), (5, 14, 'chỉ', 'chỉ còn 1 truy vấn. Cách thứ|hai là truy vấn theo lô:'), (5, 27, 'một', '1 truy vấn lấy bài viết,|1 truy vấn dùng IN lấy'), (5, 39, 'các', 'các tác giả cần thiết,|tổng là 2.'),
 (6, 0, 'Django', 'Django có select_related cho|JOIN và'), (6, 7, 'Prefetch', 'prefetch_related cho IN.'), (6, 11, 'SQLAlchemy', 'SQLAlchemy có joinedload|và selectinload.'),
 (6, 18, 'Đổi', 'Đổi lại, JOIN qua quan hệ|một-nhiều có thể làm kết quả'), (6, 31, 'phình', 'phình ra, và IN quá dài cũng|có thể'), (6, 40, 'gây', 'gây vấn đề riêng. Hãy profile|trước khi chọn.'),
 (7, 0, 'Làm', 'Làm sao phát hiện? Theo mình,|nên đếm số truy vấn'), (7, 11, 'thật', 'thật mỗi lần xử lý|một yêu cầu.'), (7, 19, 'Trong', 'Trong ví dụ này, sqlite3 có|set_trace_callback'), (7, 29, 'để', 'để đếm từng câu SQL.'),
]
GLUE = ['N+1 query', 'sqlite3 có', '1 cộng 5', '1 truy vấn', '5 bài', 'bao nhiêu truy vấn', 'Lấy N bản ghi', 'kém hiệu quả hơn', 'gây vấn đề riêng', 'trước khi chọn', 'các tác giả', 'vào cùng truy vấn', 'thường kém hiệu quả hơn', 'một yêu cầu']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].strip(',.?!').lower(); assert got == w.lower().strip(',.?!'), f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nb = c['beat']; last = q + 1 == len(cues) or cues[q + 1]['beat'] != nb
    c['t1'] = round(BEAT[nb]['start'] + BEAT[nb]['duration'], 3) if last else round(cues[q + 1]['t0'] - 0.04, 3)
cues[0]['t0'] = 0.0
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
    got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat'])); want = norm(b['text'])
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': 'Follow kênh và ấn thích\nđể không bỏ lỡ video mới!', 'beat': 8, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s)")
