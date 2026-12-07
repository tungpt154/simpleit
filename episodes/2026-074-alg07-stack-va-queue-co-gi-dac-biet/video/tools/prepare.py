"""prepare.py — ALG-07: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 72,86 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11], sil[[a,b],…] }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT, lệch thì báo để sửa bảng);
  X = mốc theo thiết kế (giây tuyệt đối), đối chiếu với từ gần nhất; lưới 120 BPM (móc kép = 3 khung 24 fps).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 72.86 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '

def wt(beat, i):   # mốc bắt đầu từ i của nhịp; không sớm hơn đầu nhịp
    return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)

A = {
 'b1_push': (1, 1, '123'), 'b1_s': (1, 9, '3,'), 'b1_q': (1, 16, '1,'), 'b1_end2': (1, 21, 'stack'),
 'b2_vao': (2, 2, 'vào'), 'b2_ra': (2, 4, 'ra'), 'b2_lifo': (2, 8, 'live'), 'b2_vd': (2, 10, 'ví'), 'b2_dia': (2, 16, 'đĩa'), 'b2_lay': (2, 22, 'lấy'),
 'b2_py': (2, 27, 'Python,'), 'b2_append': (2, 32, 'append'), 'b2_day': (2, 34, 'đẩy'), 'b2_pop': (2, 36, 'pop'), 'b2_layra': (2, 41, 'lấy'),
 'b3_vao': (3, 2, 'vào'), 'b3_ra': (3, 4, 'ra'), 'b3_fifo': (3, 8, 'phai'), 'b3_vd': (3, 12, 'ví'), 'b3_hang': (3, 16, 'hàng'), 'b3_ai': (3, 18, 'ai'),
 'b3_dung': (3, 27, 'dùng'), 'b3_coll': (3, 28, 'collections'), 'b3_pl': (3, 33, 'pop'),
 'b4_lay': (4, 12, 'lấy'), 'b4_dau': (4, 14, 'đầu'), 'b4_dich': (4, 23, 'dịch'), 'b4_rut': (4, 26, 'Rút'), 'b4_1000': (4, 30, '1000'), 'b4_pop0': (4, 34, 'pop'),
 'b4_mo': (4, 36, 'mô'), 'b4_nua': (4, 41, 'nửa'), 'b4_con': (4, 45, 'Con'), 'b4_nhanh': (4, 56, 'nhanh.'),
 'b5_10': (5, 1, '10'), 'b5_45': (5, 6, '45'), 'b5_100': (5, 10, '100'), 'b5_mo': (5, 14, 'mô'), 'b5_5': (5, 19, '5'), 'b5_doi': (5, 23, 'Đổi'),
 'b5_deque': (5, 25, 'deck'), 'b5_giua': (5, 31, 'giữa'), 'b5_list': (5, 34, 'list.'),
 'b6_bfs': (6, 6, 'BFS'), 'b6_abcde': (6, 10, 'ABCDE,'), 'b6_dfs': (6, 15, 'DFS'), 'b6_abdce': (6, 21, 'ABDCE,'), 'b6_hoan': (6, 22, 'hoàn'),
 'b6_undo': (6, 24, 'Andu'), 'b6_vd': (6, 27, 'ví'), 'b6_viec': (6, 31, 'việc'), 'b6_hoan2': (6, 34, 'hoàn'),
 'b7_quy': (7, 4, 'quy'), 'b7_khong': (7, 8, 'không'),
 'b8_stack': (8, 2, 'stack'), 'b8_queue': (8, 9, 'queue'), 'b8_dung': (8, 16, 'dùng'), 'b8_stack2': (8, 19, 'stack'), 'b8_queue2': (8, 22, 'queue.'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ đã lệch, sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; HOLD = 1.1; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 73.96

X = {
 # B1 → B2: bảng chữ gập xuống, hộp stack dựng lên
 'hookFold0': 5.65, 'hookFold1': 6.05, 'boxRise': 6.10,
 's_in1': 6.55, 's_in2': 6.80, 's_in3': 7.05, 's_out3': K['b2_ra'], 's_out2': 7.95, 's_out1': 8.40, 'shelfClear1': 9.00,
 's2_in1': 10.30, 's2_in2': 10.60, 's2_in3': 10.90, 's2_out': K['b2_lay'], 'clear2': 12.50, 'sx_in': K['b2_day'], 'sx_out': K['b2_layra'],
 'lbl_lifo': 6.30, 'lbl_vd': K['b2_vd'], 'code_s0': K['b2_py'], 'code_s1': K['b2_pop'], 'src_s': 13.30,
 # B3
 'stackFold0': 17.05, 'stackFold1': 17.45, 'tunRise': 17.48,
 'q_in1': 17.95, 'q_in2': 18.20, 'q_in3': 18.45, 'q_out1': 18.90, 'q_out2': 19.30, 'q_out3': 19.70, 'clearQ1': 20.60,
 'q2_in1': 20.90, 'q2_in2': 21.15, 'q2_in3': 21.40, 'q2_out': 22.42, 'clearQ2': 23.50, 'qx_in': 24.80, 'qx_out': 26.06,
 'lbl_fifo': 17.70, 'lbl_vdq': K['b3_vd'], 'code_q0': K['b3_dung'], 'code_q1': K['b3_pl'], 'src_q': 24.10,
 'tunFold0': 26.15, 'tunFold1': 26.45,
 # trang 1 (B3 → B4)
 'turn1_0': 26.40, 'turn1_1': 27.55,
 # B4
 'rackRise': 27.20, 'l_pop': K['b4_lay'], 'l_shift0': 31.28, 'l_shift1': 31.80, 'code_l': 28.30, 'cap_l': K['b4_dich'],
 'tab_hdr': K['b4_rut'] - .1, 'row1': 33.00, 'row2': K['b4_1000'], 'row3': 34.60, 'form': K['b4_nua'] + .0, 'hl2': K['b4_nua'],
 'dqRise': K['b4_con'], 'dq_pop': 37.90, 'cap_dq': 38.10,
 # B5
 'tabFold0': 42.85, 'tabFold1': 43.20, 'big': 43.25, 'cards': K['b5_doi'], 'hl_r1': K['b5_45'], 'hl_r3': K['b5_100'],
 'turn2_0': 47.90, 'turn2_1': 49.00,
 # B6
 'graphRise': 48.90, 'bfs_line': 50.45, 'bfs_n0': 50.88, 'dfs_line': 54.20, 'dfs_n0': 54.55, 'badgeStep': .24,
 'note': 53.40, 'undo': K['b6_hoan'], 'noteEnd': 61.40, 'bfsFold': 52.20,
 'turn3_0': 59.40, 'turn3_1': 60.50,
 # B7
 'boxesRise': 60.30, 'flip0': K['b7_quy'] + .5, 'idx_err': 62.10,
 # B8
 'tk1': K['b8_stack'] - .1, 'tk2': K['b8_queue'] - .1, 'tk3': K['b8_dung'], 'flip1': K['b8_stack2'],
 'piecesFold': 69.30, 'bookClose0': 69.85, 'bookClose1': 71.30, 'sign': 70.00, 'tts': 71.45,
 # lặng thật (nhạc + foley = 0)
 'sil1_a': K['beat4_end'], 'sil1_b': K['beat5'],
 'sil2_a': K['beat7_end'], 'sil2_b': K['beat8'],
}
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR, 'end': DUR})
assert K['sil1_a'] == 39.14 and K['sil1_b'] == 39.44 and K['sil2_a'] == 63.4 and K['sil2_b'] == 63.7
for a, b in [('s_in1', 's_in2'), ('s_in2', 's_in3'), ('s_in3', 's_out3'), ('s_out3', 's_out2'), ('s_out2', 's_out1'), ('q_in1', 'q_in2'), ('q_in2', 'q_in3'), ('q_in3', 'q_out1'),
             ('q_out1', 'q_out2'), ('q_out2', 'q_out3'), ('l_shift0', 'l_shift1'), ('row1', 'row2'), ('row2', 'row3'), ('tabFold0', 'tabFold1'), ('turn1_0', 'turn1_1'), ('turn2_0', 'turn2_1'),
             ('turn3_0', 'turn3_1'), ('bookClose0', 'bookClose1'), ('note', 'noteEnd'), ('hookFold0', 'hookFold1')]:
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

# phụ đề: (nhịp, chỉ số từ bắt đầu, chữ Whisper, văn bản "|"=xuống dòng, t0 ghi đè hoặc None)
CUES = [
 (1, 0, 'Đẩy', 'Đẩy 1, 2, 3 vào hai chỗ.|Một chỗ lấy ra 3, 2, 1.', 0.0), (1, 12, 'chỗ', 'Chỗ kia lấy ra 1, 2, 3.|Đó là stack và queue.', None),
 (2, 0, 'Stack', 'Stack là vào sau, ra trước,|gọi tắt LIFO.', None), (2, 10, 'ví', 'Ví dụ giả định: chồng đĩa,|đĩa đặt lên cuối cùng', None), (2, 21, 'được', 'được lấy ra đầu tiên.|Trong Python,', None),
 (2, 28, 'list', 'list dùng làm stack: append|để đẩy vào,', None), (2, 36, 'pop', 'pop không chỉ số|để lấy ra.', None),
 (3, 0, 'Q', 'Queue là vào trước, ra trước,|gọi tắt FIFO.', 17.48), (3, 10, 'cũng', 'Cũng là ví dụ giả định:|hàng chờ,', None), (3, 18, 'ai', 'ai đến trước được|phục vụ trước.', 22.08),
 (3, 25, 'Với', 'Với queue, dùng|collections.deque', None), (3, 30, 'và', 'và lấy bằng popleft.', None),
 (4, 0, 'Sao', 'Sao không dùng list cho queue?|Vẫn ra đúng thứ tự,', 26.88), (4, 11, 'nhưng', 'nhưng lấy ở đầu list thì mọi|phần tử còn lại phải dịch', None),
 (4, 24, 'một', 'một ô. Rút hết hàng đợi|1.000 phần tử bằng pop(0),', None), (4, 36, 'mô', 'mô hình đếm ra gần nửa|triệu lần dịch.', None), (4, 45, 'Con', 'Còn deque được thiết kế|để lấy ở hai đầu đều nhanh.', None),
 (5, 0, 'Tháng', 'Hàng 10 phần tử chỉ cần|45 lần dịch;', None), (5, 9, 'hàng', 'hàng 100.000 phần tử, mô hình|đếm ra gần 5 tỷ lần dịch.', None), (5, 23, 'Đổi', 'Đổi lại, deque truy cập|phần tử ở giữa chậm hơn list.', None),
 (6, 0, 'Rượt', 'Duyệt đồ thị theo chiều rộng,|BFS, dùng queue: ra A B C D E.', 48.14), (6, 11, 'rượt', 'Duyệt theo chiều sâu, DFS,|dùng stack tường minh:', None), (6, 20, 'ra', 'ra A B D C E.', None),
 (6, 22, 'hoàn', 'Hoàn tác, undo, giống stack,|ví dụ giả định:', None), (6, 31, 'việc', 'việc gần nhất|hoàn tác trước.', None),
 (7, 0, 'Stack', 'Stack và queue là quy tắc|lấy ra,', 59.78), (7, 8, 'không', 'không phải một cấu trúc|lưu trữ riêng.', None),
 (8, 0, 'Tóm', 'Tóm lại: stack ra phần tử|vào sau cùng,', 63.70), (8, 9, 'queue', 'queue ra phần tử|vào đầu tiên.', None), (8, 16, 'dùng', 'Dùng list cho stack,|deque cho queue.', None),
]
GLUE = ['A B C D E', 'A B D C E', 'collections.deque', 'pop(0)', '1.000', '100.000', '1, 2, 3', '3, 2, 1', 'gọi tắt LIFO', 'gọi tắt FIFO', 'popleft', 'deque cho queue', 'list cho stack']
NUMWORDS = [('một nghìn', '1.000'), ('một trăm nghìn', '100.000'), ('năm tỷ', '5 tỷ'), ('mười phần', '10 phần')]
cues = []
for n, (beat, idx, w, text, ov) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0 and beat == 1: t0 = 0.0
    if ov is not None: t0 = ov
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
ENDHOLD = {8: 70.0}
for q, c in enumerate(cues):
    if q + 1 < len(cues): c['t1'] = round(cues[q + 1]['t0'] - 0.04, 3)
    else: c['t1'] = 70.0
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat and gph not in c['text']: raise AssertionError(('ngắt dòng giữa cụm cố định', gph, c['text']))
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
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-3, ('cụm quá ngắn', round(c['t1'] - c['t0'], 3), c)
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 9, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[9]['words']):
    t = max(w['t0'], K['sign'] + .05); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s)")
