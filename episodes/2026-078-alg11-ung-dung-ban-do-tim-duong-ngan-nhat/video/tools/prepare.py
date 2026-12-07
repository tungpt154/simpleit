"""prepare.py — ALG-11 (risograph): một nguồn thời gian cho hình, nhạc, mix, phụ đề -> ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (73,56 s kể cả outro), ../words.json (mốc từng từ, Whisper medium; chữ Whisper nghe sai nhiều chỗ — chỉ dùng THỜI GIAN, chỉ số từ kiểm bằng thời gian tăng dần + nằm trong nhịp)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  cues = phụ đề <= 2 dòng x 30 ký tự, mỗi cụm >= 1,4 s (mục tiêu 1,5–1,8 s), NFC, cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
  sil = ba khoảng lặng thật (nhạc + foley = 0) đặt đúng chỗ lời đọc nghỉ (ffmpeg silencedetect -38 dB)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 73.56 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ trong words.json)
 'b1_direct': (1, 4), 'b1_4': (1, 7), 'b1_via': (1, 8), 'b1_C': (1, 10), 'b1_3': (1, 13), 'b1_q': (1, 14), 'b1_gd': (1, 27),
 'b2_dothi': (2, 5), 'b2_node': (2, 10), 'b2_edge': (2, 14), 'b2_w': (2, 18), 'b2_cost': (2, 23),
 'b3_dij': (3, 0), 'b3_open': (3, 7), 'b3_tong': (3, 12), 'b3_A': (3, 26), 'b3_C': (3, 27), 'b3_B': (3, 28), 'b3_D': (3, 29), 'b3_E': (3, 30), 'b3_path': (3, 31), 'b3_7': (3, 34),
 'b4_pop': (4, 3), 'b4_noi': (4, 9), 'b4_doi': (4, 11), 'b4_push': (4, 17), 'b4_bo': (4, 22), 'b4_res': (4, 25),
 'b5_gd': (5, 3), 'b5_nhung': (5, 9), 'b5_luoi': (5, 15), 'b5_dich': (5, 21), 'b5_9': (5, 23), 'b5_mo55': (5, 25), 'b5_55': (5, 27),
 'b6_them': (6, 1), 'b6_h': (6, 2), 'b6_tren': (6, 9), 'b6_man': (6, 16), 'b6_mo': (6, 17), 'b6_neu': (6, 26), 'b6_vanto': (6, 34), 'b6_cung': (6, 37), 'b6_10': (6, 42),
 'b7_co': (7, 0), 'b7_92': (7, 8), 'b7_82': (7, 11), 'b7_con': (7, 12), 'b7_con2': (7, 19), 'b7_tra': (7, 29), 'b7_10': (7, 32), 'b7_2': (7, 35),
 'b8_osrm': (8, 5), 'b8_con': (8, 7), 'b8_val': (8, 13), 'b8_astar': (8, 16),
 'b9_tom': (9, 0), 'b9_dt': (9, 4), 'b9_dij': (9, 7), 'b9_a': (9, 16),
 'b10_follow': (10, 0),
}
K = {}; last = {}
for n, (b, i) in A.items():
    ws = WORDS[b]['words']; assert i < len(ws), (n, b, i, len(ws))
    t = wt(b, i); K[n] = t
    assert BEAT[b]['start'] - 1e-6 <= t <= BEAT[b]['start'] + BEAT[b]['duration'] + 0.05, (n, t)
    assert last.get(b, -1) <= t + 1e-6 or n in ('b1_gd',), ('thứ tự từ', n, t, last.get(b))
    last[b] = t
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 74.76
SIL = [[13.78, 14.28], [44.52, 45.03], [48.92, 49.36]]   # lời đọc nghỉ thật: trước "Dijkstra, công bố 1959" · trước "Nếu h không đánh giá quá cao" · trước "Có tường thì lợi giảm"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR})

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

# (nhịp, chỉ số từ bắt đầu cụm, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (-0,04 s).
CUES = [
 (1, 0, 'Từ A sang B, đi thẳng mất 4,|vòng qua C chỉ mất 3.'), (1, 14, 'Vậy máy tìm đường ngắn nhất|thế nào?'), (1, 22, 'Mọi số trong video là|ví dụ giả định.'),
 (2, 0, 'Bản đồ được coi là đồ thị|có trọng số:'), (2, 10, 'giao lộ là nút,|đoạn đường là cạnh,'), (2, 18, 'trọng số là chi phí, như|độ dài hay thời gian.'),
 (3, 0, 'Dijkstra, công bố năm 1959,'), (3, 7, 'mở lần lượt nút có tổng|chi phí từ điểm xuất phát'), (3, 19, 'nhỏ nhất. Ở đây thứ tự là|A, C, B, D,'), (3, 30, 'E, đường tới E tốn 7.'),
 (4, 0, 'Trong Python, heapq giữ nút|nhỏ nhất ở đầu.'), (4, 9, 'Nó không đổi mục tại chỗ,|nên ta đẩy mục mới vào'), (4, 21, 'và bỏ mục cũ khi lấy ra.'),
 (5, 0, 'Dijkstra giả định trọng số|không âm.'), (5, 9, 'Nhưng nó mở theo mọi hướng:|lưới 10x10 không tường,'), (5, 21, 'đích cách 9 bước, nó mở|55 nút trên lưới này.'),
 (6, 0, 'A* thêm h, ước lượng phần|đường còn lại;'), (6, 9, 'trên lưới này h là khoảng|cách Manhattan.'), (6, 17, 'Nó mở nút có g cộng h|nhỏ nhất.'), (6, 26, 'Nếu h không đánh giá quá cao,|đường vẫn tối ưu.'), (6, 37, 'Cùng lưới đó, A* mở 10 nút.'),
 (7, 0, 'Có tường thì lợi giảm:|Dijkstra mở 92 nút,'), (7, 10, 'A* mở 82, con số phụ|thuộc cách phá hoà,'), (7, 19, 'Còn h đánh giá quá cao|thì A* có thể trả đường'), (7, 31, 'tốn 10 thay vì 2.'),
 (8, 0, 'Engine mã nguồn mở như OSRM|còn thêm tiền xử lý,'), (8, 12, 'còn Valhalla dựa trên A*,|gồm cả A* hai chiều.'),
 (9, 0, 'Tóm lại: bản đồ là đồ thị;'), (9, 7, 'Dijkstra mở theo chi phí|tăng dần;'), (9, 16, 'A* thêm ước lượng không quá|cao để đi có hướng.'),
]
GLUE = ['10x10', '1959', 'Python 3', '55 nút', '92 nút', '82,', '10 nút', 'A*', 'g cộng h', 'OSRM', 'Valhalla', 'Manhattan', 'Dijkstra', 'heapq', '9 bước']
cues = []
for n, (beat, idx, text) in enumerate(CUES):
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
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').replace('*', '').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
SCRIPT = {}   # lời đọc dùng số: lấy từ vo.json 'text' (đã bỏ dấu *), so sánh sau khi bỏ * hai phía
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
for c in cues: print(f"{c['t0']:6.2f}-{c['t1']:6.2f} {c['t1']-c['t0']:.2f}", repr(c['text']))
