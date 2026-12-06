"""prepare.py — ALG-08: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 76,34 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords, sil }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được: ASSERT — lệch thì báo để sửa bảng). Whisper nghe lệch vài từ tiếng Anh
      (CPython → "SavePython", except → "Accept"); chỉ số vẫn đúng vị trí nên dùng được; chữ mong đợi ghi đúng như Whisper nghe.
  Các cú khoá/đập (hit) snap về lưới móc kép 120 BPM (0,125 s = 3 khung 24 fps).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert len(VO['beats']) == 11 and VO['total'] <= 82 + 6, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.49; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
sn = lambda t: round(round(t / 0.125) * 0.125, 3)   # lưới móc kép

A = {  # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_100': (1, 14, '100'), 'b1_100k': (1, 21, '.000'), 'b1_loi': (1, 25, 'lỗi.'),
 'b2_goi': (2, 3, 'gọi'), 'b2_moi': (2, 8, 'mới'), 'b2_cho': (2, 12, 'chỗ'), 'b2_stack': (2, 14, 'call'), 'b2_cu': (2, 18, 'cũ'), 'b2_van': (2, 19, 'vẫn'), 'b2_cho2': (2, 22, 'chờ'),
 'b3_gap': (3, 2, 'gặp'), 'b3_dung': (3, 4, 'kiện'), 'b3_ket': (3, 6, 'kết'), 'b3_duoc': (3, 9, 'được'), 'b3_nguoc': (3, 11, 'ngược'), 'b3_gio': (3, 15, 'gọi.'), 'b3_thieu': (3, 16, 'Thiếu'), 'b3_mai': (3, 23, 'mãi.'),
 'b4_nhung': (4, 0, 'Nhưng'), 'b4_chan': (4, 2, 'chặn'), 'b4_1': (4, 14, '1'), 'b4_nghin': (4, 15, 'nghìn'), 'b4_mac': (4, 20, 'mặc'), 'b4_vuot': (4, 24, 'Vờ'), 'b4_loi': (4, 30, 'lỗi'), 'b4_re': (4, 31, 'Recursion'),
 'b5_bat': (5, 6, 'bắt'), 'b5_exc': (5, 11, 'Accept,'), 'b5_voi': (5, 12, 'với'), 'b5_may': (5, 17, 'máy'), 'b5_ct': (5, 20, 'chương'), 'b5_nkb': (5, 24, 'nếu'), 'b5_bat2': (5, 27, 'bắt'),
 'b6_con': (6, 1, 'hàm'), 'b6_dung': (6, 8, 'rừng'), 'b6_do': (6, 11, 'độ'), 'b6_100k': (6, 14, '100'), 'b6_goi': (6, 16, 'lời'), 'b6_vuot': (6, 18, 'vượt'), 'b6_nen': (6, 22, 'nên'), 'b6_thuat': (6, 25, 'thuật'),
 'b7_khi': (7, 1, 'độ'), 'b7_vong': (7, 9, 'vòng'), 'b7_voi': (7, 11, 'với'), 'b7_100k': (7, 13, '.000'), 'b7_ra': (7, 16, 'ra'),
 'b8_tail': (8, 3, 'tail'), 'b8_cung': (8, 5, 'cũng'), 'b8_vi': (8, 9, 'vì'), 'b8_theo': (8, 16, 'Theo'), 'b8_hoi': (8, 23, 'hồi'),
 'b9_cay': (9, 10, 'cây'), 'b9_dothi': (9, 12, 'đồ'), 'b9_chi': (9, 19, 'chỉ'),
 'b10_moi': (10, 2, 'mỗi'), 'b10_cho': (10, 7, 'chỗ'), 'b10_1000': (10, 14, '1000'), 'b10_vuot': (10, 16, 'vượt'), 'b10_re': (10, 19, 'Cursion'), 'b10_dk': (10, 21, 'điều'),
 'b11_1': (11, 0, 'Follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ đã lệch, sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[11]; HOLD = 1.14; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == round(VO['total'] + HOLD, 2), DUR
# mốc theo storyboard (giây tuyệt đối; hit snap lưới 0,125 s)
X = {
 # B1
 'lock1': sn(K['b1_100']), 'lock2': sn(K['b1_100k']), 'erase0': 5.875, 'erase1': 6.625,
 # B2
 'scan0': 6.5, 'scan1': 7.125, 'top2_in': 6.75, 'sp2': sn(K['b2_goi']), 'sp3': sn(K['b2_moi'] - .0), 'sp4': sn(K['b2_cho']), 'stackbox': sn(K['b2_stack'] + .05), 'wait1': sn(K['b2_cu']), 'wait2': sn(K['b2_van'] + .05), 'wait3': sn(K['b2_cho2'] - .3),
 'hotplus': sn(K['b2_moi']),
 # B3
 'code3_in': 12.375, 'hotstop0': sn(K['b3_gap']), 'lockstop': sn(K['b3_dung']), 'ret0': sn(K['b3_ket'] + .0), 'ret1': sn(K['b3_duoc']), 'ret2': sn(K['b3_nguoc'] + .125), 'ret3': sn(K['b3_gio']), 'bad_in': sn(K['b3_thieu'] - .125),
 'regrow0': sn(K['b3_thieu'] + .25), 'regrow1': 18.375,
 # B4
 'sil1_a': round(K['beat3_end'] + .04, 3), 'sil1_b': 18.22, 'pull0': 18.375, 'slam': sn(K['b4_chan']), 'lim_in': 20.625, 'roll0': sn(K['b4_1'] + .0), 'lock1000': sn(K['b4_nghin'] + .125), 'cap_in': sn(K['b4_mac']), 'note_in': 24.375,
 'over0': sn(K['b4_vuot']), 'glitch': sn(K['b4_loi']), 'err_in': sn(K['b4_re'] - .1),
 # B5
 'code5_in': 27.75, 'pk0': 29.875, 'catch': sn(K['b5_exc']), 'ok_in': sn(K['b5_may']), 'tier1': sn(K['b5_ct']), 'tier2': sn(K['b5_bat2']),
 # B6
 'six_in': 35.5, 'chk': sn(K['b6_dung'] - .25), 'tall0': 37.875, 'tall1': 39.625, 'n100k': sn(K['b6_100k'] + .0), 'over6': sn(K['b6_vuot']), 'err6': sn(K['b6_nen'] + .25), 'two': sn(K['b6_thuat']),
 # B7
 'seven_in': 42.75, 'whileHot': sn(K['b7_vong']), 'roll7': sn(K['b7_voi'] + .0), 'lock7': sn(K['b7_ra'] + .0), 'solid': sn(K['b7_ra'] + .0), 'note7': 44.5,
 # B8
 'eight_in': 47.625, 'err8': sn(K['b8_cung'] + .5), 'tier2_8': sn(K['b8_vi'] + .375), 'reject': 49.5, 'tier1_8': sn(K['b8_theo'] + .0),
 # B9
 'sil2_a': round(K['beat8_end'] + .02, 3), 'sil2_b': BEAT[9]['start'], 'nine_in': round(BEAT[9]['start'] + .035, 3), 'tree0': sn(K['b9_cay']), 'graph0': sn(K['b9_dothi'] + .0), 'row2_9': sn(K['b9_chi']),
 # B10
 'ten_in': round(BEAT[10]['start'] - .085, 3), 'l1': sn(K['b10_moi']), 'l2': sn(K['b10_1000'] - .25), 'l3': sn(K['b10_vuot']), 'l4': sn(K['b10_dk']), 'down0': round(BEAT[10]['start'] + BEAT[10]['duration'] - .065, 3), 'hook_in': sn(K['b10_dk'] + .125),
 # outro
 'out0': round(BEAT[11]['start'] - .165, 3), 'tts0': round(BEAT[11]['start'] + .71, 3),
}
K.update({k: round(v, 3) for k, v in X.items()}); K.update({'dur': DUR, 'end': DUR})
assert K['sil1_a'] < K['sil1_b'] <= BEAT[4]['start'] + .05 and K['sil2_a'] < K['sil2_b'] <= BEAT[9]['start'] + .02
for a, b in [('scan0', 'scan1'), ('sp2', 'sp3'), ('sp3', 'sp4'), ('wait1', 'wait2'), ('wait2', 'wait3'), ('ret0', 'ret1'), ('ret1', 'ret2'), ('ret2', 'ret3'), ('slam', 'lim_in'), ('lim_in', 'roll0'), ('roll0', 'lock1000'), ('over0', 'glitch'),
             ('tall0', 'tall1'), ('roll7', 'lock7'), ('l1', 'l2'), ('l2', 'l3'), ('l3', 'l4')]:
    assert K[a] < K[b], (a, b, K[a], K[b])

def wrap(words):
    one = ' '.join(words)
    if len(one) <= MAX: return [one]
    best, sc = [], 1e9
    for i in range(1, len(words)):
        a, b = ' '.join(words[:i]), ' '.join(words[i:])
        if len(a) > MAX or len(b) > MAX: continue
        s = abs(len(a) - len(b))
        if s < sc: best, sc = [a, b], s
    assert best, one
    return best
# phụ đề: (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper mong đợi, văn bản)
CUES = [
 (1, 0, 'Hàm', 'Hàm này cộng dồn các số đến n, và nó đúng.'), (1, 11, 'Với', 'Với n bằng 100, chạy tốt.'), (1, 17, 'với', 'Với n bằng 100000, Python báo lỗi.'),
 (2, 0, 'Mỗi', 'Mỗi lần hàm gọi chính nó, lời gọi mới'), (2, 9, 'chiếm', 'chiếm thêm một chỗ trên call stack.'), (2, 16, 'lời', 'Lời gọi cũ vẫn đứng đó chờ kết quả.'),
 (3, 0, 'Đến', 'Đến khi gặp điều kiện dừng,'), (3, 6, 'kết', 'kết quả mới được trả ngược về từng lời gọi.'), (3, 16, 'Thiếu', 'Thiếu điều kiện dừng thì hàm gọi mãi.'),
 (4, 0, 'Nhưng', 'Nhưng CPython chặn trước khi stack tràn.'), (4, 7, 'trình', 'Trình thông dịch đặt giới hạn khoảng 1000'), (4, 16, 'lời', 'lời gọi lồng nhau, mặc định của CPython.'), (4, 24, 'Vờ', 'Vượt giới hạn, Python dừng bằng lỗi RecursionError.'),
 (5, 0, 'Recursion', 'RecursionError là lỗi bình thường,'), (5, 6, 'bắt', 'bắt được bằng try và except.'), (5, 12, 'với', 'Với giới hạn mặc định, máy không sập.'), (5, 20, 'chương', 'Chương trình chỉ dừng nếu không ai bắt lỗi.'),
 (6, 0, 'Còn', 'Còn hàm của mình đã có điều kiện dừng đúng.'), (6, 10, 'nhưng', 'Nhưng độ sâu cỡ 100000 lời gọi vượt xa giới hạn,'), (6, 22, 'nên', 'nên vẫn lỗi. Thuật toán không sai.'),
 (7, 0, 'Khi', 'Khi độ sâu có thể lớn, viết lại bằng vòng lặp.'), (7, 11, 'với', 'Với 100000, vòng lặp ra kết quả.'),
 (8, 0, 'Viết', 'Viết lại kiểu tail call cũng không cứu được,'), (8, 9, 'vì', 'vì CPython không tối ưu tail call.'), (8, 16, 'Theo', 'Theo Guido van Rossum, người tạo Python,'), (8, 23, 'hồi', 'hồi đó lý do là giữ stack trace dễ đọc khi debug.'),
 (9, 0, 'Theo', 'Theo quan điểm của mình, đệ quy không xấu.'), (9, 9, 'với', 'Với cây hay đồ thị, nó thường đọc dễ hơn.'), (9, 19, 'chỉ', 'Chỉ cần đổi khi độ sâu có thể lớn.'),
 (10, 0, 'Tóm', 'Tóm lại: mỗi lời gọi chiếm một chỗ trên stack,'), (10, 10, 'xin', 'CPython cho khoảng 1000 chỗ.'), (10, 16, 'vượt', 'Vượt thì RecursionError.'), (10, 21, 'điều', 'Điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu.'),
]
GLUE = ['call stack', 'tail call', 'stack trace', 'Guido van Rossum', 'try và except', 'giới hạn mặc định', 'khoảng 1000', 'RecursionError']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = BEAT[beat]['start'] if idx == 0 else max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start'])
    cues.append({'t0': round(t0, 3), 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
cues[0]['t0'] = 0.0
for q, c in enumerate(cues):
    nxt = cues[q + 1] if q + 1 < len(cues) else None
    endb = BEAT[c['beat']]['start'] + BEAT[c['beat']]['duration']
    c['t1'] = round(min(nxt['t0'] - .04, endb + .3) if nxt else endb + .2, 3)
for c in cues:
    words = c['text'].split(' '); txt = c['text']
    for g in GLUE: txt = txt.replace(g, g.replace(' ', NB))
    ws = txt.split(' ')           # split(' '): NBSP giữ nguyên trong cụm cố định
    lines = wrap([x for x in ws]); c['text'] = '\n'.join(lines)
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 11, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {K['sil1_a']}–{K['sil1_b']}, {K['sil2_a']}–{K['sil2_b']}")
