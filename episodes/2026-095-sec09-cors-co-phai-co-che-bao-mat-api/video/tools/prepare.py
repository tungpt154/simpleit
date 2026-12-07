"""prepare.py — SEC-09 (pictogram-motion): một nguồn thời gian cho hình, nhạc, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (76,52 s kể cả outro; bỏ nhịp giả "401" dài 0 s), ../words.json (Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chữ đầu)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], trans[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 76.84, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEATS = [b for b in VO['beats'] if b['beat'] <= 8]; OUT = [b for b in VO['beats'] if b.get('kind') == 'outro'][0]
assert len(BEATS) == 8 and OUT['beat'] == 402 and OUT['start'] == 74.04
BEAT = {b['beat']: b for b in BEATS}
MAX = 30; HARD_MIN = 1.3; NB = ' '; GAP = 0.03
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
# tên: (nhịp, chỉ số từ trong words.json, chữ đầu Whisper nghe được — chữ thường). Whisper nghe CORS = cost/cos/cores, API = AFI, GET = get…: chỉ kiểm chữ đầu.
A = {
 'b1_cors2': (1, 20, 'c'), 'b1_vay': (1, 19, 'vậy'),
 'b2_o': (2, 7, 'ở'), 'b2_lieu': (2, 12, 'liệu'), 'b2_cors': (2, 16, 'c'),
 'b3_origin': (3, 6, 'origin'), 'b3_app': (3, 7, 'app'), 'b3_chuong': (3, 9, 'chương'), 'b3_origin2': (3, 13, 'origin'), 'b3_doc': (3, 17, 'đọc'), 'b3_no': (3, 21, 'nó'), 'b3_duyet': (3, 25, 'duyệt'),
 'b4_yeu': (4, 8, 'yêu'), 'b4_chu': (4, 13, 'chủ'), 'b4_trinh': (4, 14, 'ch'), 'b4_chan': (4, 17, 'chặn'), 'b4_doc': (4, 19, 'đọc'),
 'b5_kem': (5, 7, 'kèm'), 'b5_hoi': (5, 16, 'hỏi'), 'b5_toi': (5, 25, 'tới'), 'b5_chu': (5, 27, 'chủ'), 'b5_thatc': (5, 28, 'yêu'),
 'b6_khong': (6, 3, 'không'), 'b6_401': (6, 7, '401'), 'b6_origin': (6, 9, 'origin'), 'b6_co': (6, 12, 'có'), 'b6_giu': (6, 16, 'd'), 'b6_token': (6, 18, 'token'), 'b6_kiem': (6, 20, 'kiểm'), 'b6_duong': (6, 24, 'đường'),
 'b7_cau': (7, 5, 'cấu'), 'b7_phan': (7, 10, 'phản'), 'b7_dang': (7, 15, 'đăng'), 'b7_cong': (7, 19, 'cổng'), 'b7_chi': (7, 28, 'chỉ'), 'b7_can': (7, 31, 'cần'),
 'b8_cors': (8, 2, 'c'), 'b8_bao': (8, 16, 'bảo'), 'b8_theo': (8, 25, 'theo'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert got.startswith(w), f'{n}: nhịp {b} từ {i} là {got!r}, mong bắt đầu {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in BEATS: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
HOLD = 1.0; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 77.84, DUR
# mốc hình theo lời (giây). Hằng số "xung" ở B1 theo storyboard (≈1,8 · 3,0 · 3,2): VO nói "một dòng curl" ở 1,78.
K.update({'b1_req': 1.9, 'b1_resp': 3.1, 'b1_ok': 3.3, 'b1_flash': round(K['b1_cors2'] - .1, 3),
 'b2b': K['b2_o'], 'b2_x': round(K['b2_lieu'] + .05, 3), 'b2c': round(K['b2_cors'] - .2, 3),
 'b3a': BEAT[3]['start'], 'b3_hl_a': round(K['b3_app'] - .1, 3), 'b3b': round(K['b3_chuong'] - .35, 3), 'b3_hl_b': K['b3_origin2'], 'b3_read': K['b3_doc'], 'b3_out': round(K['b3_doc'] + .15, 3),
 'b3c': round(K['b3_no'] - .12, 3), 'b3_x': round(K['b3_duyet'] - .05, 3),
 'b4_req': round(K['b4_yeu'] - .1, 3), 'b4_tick': round(K['b4_chu'] + .2, 3), 'b4b': round(K['b4_trinh'] - .1, 3), 'b4_up': round(K['b4_chan'] - .06, 3), 'b4_drop': K['b4_doc'],
 'b5_cap': round(K['b5_kem'] - .2, 3), 'b5_a1': round(K['b5_hoi'] - .1, 3), 'b5_tick': round(K['b5_chu'] + .15, 3), 'b5c': K['b5_thatc'],
 'b6_run': K['b6_khong'], 'b6_stop': round(K['b6_401'] - .16, 3), 'b6_slam': round(K['b6_401'] + .04, 3), 'b6_chip': round(K['b6_origin'] - .15, 3), 'b6b': round(K['b6_co'] - .1, 3), 'b6_ok': K['b6_giu'], 'b6c': round(K['b6_token'] - .06, 3), 'b6_authz': round(K['b6_kiem'] - .2, 3), 'b6_src': round(K['b6_duong'] + .15, 3),
 'b7_bad': round(K['b7_cau'] - .3, 3), 'b7_pass': round(K['b7_phan'] - .15, 3), 'b7_x': round(K['b7_dang'] - .1, 3), 'b7_plate': round(K['b7_cong'] - .1, 3), 'b7b': round(K['b7_chi'] - .6, 3), 'b7_ok': K['b7_can'],
 'b8_r1': round(K['b8_cors'] - .25, 3), 'b8_r2': round(K['b8_bao'] - .2, 3), 'b8b': round(K['b8_theo'] - .3, 3),
 'out0': OUT['start'], 'out1': round(OUT['start'] + OUT['duration'], 3), 'dur': DUR, 'end': DUR, 'tick_done': round(OUT['start'] + .28, 3), 'rows_stop0': round(OUT['start'] + .28, 3)})
# khoảng lặng THẬT: (1) ngay trước bốn trăm linh một ("401" slam): nhạc + foley = 0; (2) 72,82 → 73,72 trước outro: foley = 0, nhạc chỉ còn pedal.
SIL = [[round(K['b6_stop'], 3), round(K['b6_slam'] - .04, 3)]]; PEDAL = [[K['beat8_end'], OUT['start']]]
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'pedal_a': PEDAL[0][0], 'pedal_b': PEDAL[0][1]})
TRANS = [[BEAT[i - 1]['start'] + BEAT[i - 1]['duration'], BEAT[i]['start']] for i in range(2, 9)]
for a, b in TRANS: assert abs((b - a) - .3) < .011, (a, b)
TRANS = [[round(a, 3), round(b, 3)] for a, b in TRANS]
# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ đầu Whisper, văn bản theo vo.json; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−GAP).
CUES = [
 (1, 0, 'bạn', 'Bạn bật CORS cho API,|nhưng một dòng curl'), (1, 10, 'vẫn', 'vẫn gọi được nó, nếu API|không đòi token.'), (1, 19, 'vậy', 'Vậy CORS làm gì?'),
 (2, 0, 'thông', 'Thông thường, trình duyệt|không cho JavaScript'), (2, 7, 'ở', 'ở origin này đọc dữ liệu|của origin khác.'), (2, 16, 'c', 'CORS là cách máy chủ cho|phép một origin được đọc.'),
 (3, 0, 'trong', 'Trong demo, máy chủ chỉ|cho origin app.example.'), (3, 9, 'chương', 'Chương trình Python gửi|origin other.example vẫn'), (3, 17, 'đọc', 'đọc được dữ liệu. Nó không|phải trình duyệt,'), (3, 26, 'nên', 'nên không có bước kiểm CORS.'),
 (4, 0, 'với', 'Với yêu cầu đơn giản,|như GET thường,'), (4, 8, 'yêu', 'yêu cầu vẫn tới máy chủ.|Trình duyệt chỉ chặn'), (4, 18, 'javascript', 'JavaScript đọc phản hồi, nếu|máy chủ không cho origin đó.'),
 (5, 0, 'yêu', 'Yêu cầu phức tạp hơn,|ví dụ kèm header'), (5, 9, 'authorization', 'Authorization, thì trình|duyệt gửi preflight hỏi trước.'), (5, 18, 'lúc', 'Lúc đó chỉ yêu cầu hỏi trước|tới máy chủ.'), (5, 28, 'yêu', 'Yêu cầu thật chỉ gửi nếu|preflight qua.'),
 (6, 0, 'đường', 'Đường dẫn riêng,|không có token, trả 401,'), (6, 8, 'dù', 'dù origin được phép.|Có token thì được dữ liệu.'), (6, 18, 'token', 'Token và kiểm quyền ở từng|đường dẫn mới'), (6, 27, 'là', 'là phần bảo vệ API.'),
 (7, 0, 'c', 'CORS không vô dụng, nhưng|cấu hình quá rộng,'), (7, 9, 'như', 'như phản chiếu mọi origin|kèm đăng nhập, là mở cổng'), (7, 20, 'cho', 'cho JavaScript lạ đọc dữ|liệu người dùng.'), (7, 28, 'chỉ', 'Chỉ cho origin cần thiết.'),
 (8, 0, 'tóm', 'Tóm lại: CORS quyết định|JavaScript ở origin khác'), (8, 9, 'có', 'có được đọc phản hồi|hay không.'), (8, 16, 'bảo', 'Bảo vệ API vẫn cần token|và kiểm quyền.'), (8, 25, 'theo', 'Theo mình, hãy coi CORS là|cài đặt cho trình duyệt,'), (8, 36, 'không', 'không phải khoá cửa API.'),
]
GLUE = ['app.example', 'other.example', 'GET thường', 'Theo mình', 'trả 401', 'máy chủ', 'Python gửi']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert got.startswith(w), f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong bắt đầu {w!r}'
    t0 = wt(beat, idx)
    if (beat, idx) == (1, 19): t0 = round(t0 - .35, 3)   # 'Vậy' nghe sớm hơn Whisper ~0,25 s; cụm cần ≥ 1,5 s
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
LAST_END = {1: BEAT[2]['start'] - .03, 2: BEAT[3]['start'] - .3 + .15, 3: BEAT[4]['start'] - .15, 4: K['beat4_end'] + .03, 5: BEAT[6]['start'] - .05, 6: BEAT[7]['start'] - .03, 7: BEAT[8]['start'] - .09, 8: K['beat8_end'] + .28}
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else None
    same = nxt is not None and cues[q + 1]['beat'] == c['beat']
    c['t1'] = round((nxt - GAP) if same else LAST_END[c['beat']], 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat and gph not in c['text']: raise AssertionError(('ngắt dòng giữa cụm cố định', gph, c['text']))
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in BEATS:
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': unicodedata.normalize('NFC', 'Follow kênh và ấn thích để\nkhông bỏ lỡ video mới!'), 'beat': 402, 'burn': True})
assert norm(cues[-1]['text']) == norm(OUT['text'])
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'pedal': PEDAL, 'trans': TRANS, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues)[:5]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
