"""prepare.py — SEC-03 (spy-titles): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (82,06 s kể cả outro), ../words.json (mốc từng từ, Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 82.06 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ Whisper, chuỗi con chữ thường của từ Whisper nghe được)
 'b1_bank': (1, 8, 'bank'), 'b1_trang': (1, 12, 'trang'), 'b1_req': (1, 21, 'request'), 'b1_tien': (1, 23, 'tiền'), 'b1_nganhang': (1, 25, 'ngân'), 'b1_loi': (1, 27, 'lỗi'), 'b1_csrf': (1, 31, 'csrf'),
 'b2_trinh': (2, 2, 'trình'), 'b2_cookie': (2, 6, 'cookie'), 'b2_trang': (2, 17, 'trang'), 'b2_neu': (2, 21, 'nếu'), 'b2_server': (2, 22, 'server'), 'b2_phanbiet': (2, 29, 'phân'), 'b2_that': (2, 33, 'thật'), 'b2_gia': (2, 36, 'giả'),
 'b3_mo': (3, 1, 'mô'), 'b3_server': (3, 8, 'server'), 'b3_that': (3, 17, 'thật'), 'b3_gia': (3, 20, 'giả'), 'b3_so': (3, 21, 'số'), 'b3_100': (3, 24, '140'),
 'b4_csrf': (4, 6, 'csrf'), 'b4_moi': (4, 8, 'mỗi'), 'b4_session': (4, 9, 'session'), 'b4_server': (4, 16, 'server'), 'b4_trang': (4, 25, 'trang'), 'b4_gia': (4, 32, 'giả'), 'b4_tuchoi': (4, 34, 'từ'), 'b4_con': (4, 36, 'còn'), 'b4_that': (4, 38, 'thật'),
 'b5_theo': (5, 0, 'theo'), 'b5_lop': (5, 4, 'lớp'), 'b5_kiem': (5, 7, 'kiểm'), 'b5_origin': (5, 8, 'origin'), 'b5_referer': (5, 10, 'referer'), 'b5_khong': (5, 14, 'không'), 'b5_tuchoi': (5, 20, 'từ'), 'b5_hdr': (5, 22, 'không'), 'b5_xacnhan': (5, 26, 'xác'), 'b5_vithieu': (5, 34, 'vì'), 'b5_chung': (5, 38, 'chứng'),
 'b6_same': (6, 0, 'same'), 'b6_lop': (6, 5, 'lớp'), 'b6_dung': (6, 12, 'đừng'), 'b6_hay': (6, 21, 'hãy'), 'b6_dung2': (6, 27, 'đừng'), 'b6_get': (6, 29, 'gst'), 'b6_doi': (6, 31, 'đổi'), 'b6_lax': (6, 34, 'lax'),
 'b7_neu': (7, 0, 'nếu'), 'b7_xss': (7, 3, 'xss'), 'b7_chong': (7, 7, 'chống'), 'b7_vuot': (7, 12, 'vượt'), 'b7_do': (7, 14, 'đó'),
 'b8_tom': (8, 0, 'tóm'), 'b8_cookie': (8, 4, 'cookie'), 'b8_duy': (8, 8, 'duy'), 'b8_theo': (8, 10, 'theo'), 'b8_request': (8, 12, 'request'), 'b8_csrf': (8, 20, 'csg'),
 'b9_follow': (9, 0, 'follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; HOLD = 0.94; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 83.0, DUR
SIL = [[19.96, 20.27], [71.95, 72.25]]   # hai lặng thật (nhạc + foley = 0): khe 0,3 s của lời đọc ngay trước nhịp 3 và nhịp 8; âm đầu tiên sau lặng = stab + slap
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'dur': DUR, 'end': DUR, 'tts0': OUT['start']})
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
# (nhịp, chỉ số từ Whisper bắt đầu cụm, chuỗi con Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'ví', 'Ví dụ giả định: bạn đang|đăng nhập bank.example.'), (1, 10, 'mở', 'Mở một trang khác, trình|duyệt có thể bị lừa gửi'), (1, 21, 'request', 'request chuyển tiền tới|ngân hàng.'), (1, 27, 'lỗi', 'Lỗi này tên là CSRF.'),
 (2, 0, 'vì', 'Vì sao? Trình duyệt tự gửi|cookie của site đích kèm'), (2, 11, 'request', 'request, kể cả khi request|do trang khác kích hoạt.'), (2, 21, 'nếu', 'Nếu server chỉ dựa vào cookie,|nó không phân biệt được'), (2, 32, 'request', 'request thật với|request giả.'),
 (3, 0, 'mình', 'Mình mô phỏng bằng Python,|dữ liệu giả.'), (3, 8, 'server', 'Server chỉ kiểm cookie sẽ|chấp nhận cả'), (3, 16, 'request', 'request thật lẫn request giả,'), (3, 21, 'số', 'số dư từ 100 còn 40.'),
 (4, 0, 'tách', 'Cách phòng phổ biến nhất là|CSRF token:'), (4, 8, 'mỗi', 'mỗi session một token|bí mật, khó đoán.'), (4, 16, 'server', 'Server so token trong request|với token đã lưu.'), (4, 25, 'trang', 'Trang khác không có token,|nên request giả bị từ chối,'), (4, 36, 'còn', 'còn request thật vẫn qua.'),
 (5, 0, 'theo', 'Theo OWASP, lớp bổ sung:'), (5, 7, 'kiểm', 'kiểm Origin, hoặc Referer|nếu thiếu Origin.'), (5, 14, 'không', 'Không khớp site của mình|thì từ chối.'), (5, 22, 'không', 'Không có header nào xác nhận|được nguồn thì cũng từ chối,'), (5, 34, 'vì', 'vì thiếu header không chứng|minh là cùng origin.'),
 (6, 0, 'same', 'SameSite cũng chỉ là lớp bổ|sung, không thay được token.'), (6, 12, 'đừng', 'Đừng giả định trình duyệt|nào cũng tự bật;'), (6, 21, 'hãy', 'hãy đặt SameSite rõ ràng.'), (6, 27, 'đừng', 'Đừng dùng GET để đổi|trạng thái:'), (6, 34, 'lax', 'Lax vẫn gửi cookie khi điều|hướng từ trang khác bằng GET.'),
 (7, 0, 'nếu', 'Nếu app có XSS, các biện|pháp chống CSRF có thể bị'), (7, 12, 'vượt', 'vượt qua. Đó là lỗi khác.'),
 (8, 0, 'tóm', 'Tóm lại: đừng coi cookie|là bằng chứng duy nhất.'), (8, 10, 'theo', 'Theo mình, request nào đổi|trạng thái'), (8, 17, 'cũng', 'cũng nên có CSRF token.'),
]
GLUE = ['bank.example', 'CSRF token', 'SameSite', 'request thật', 'request giả', 'bằng GET', 'dữ liệu giả', '100 còn 40', 'Đừng dùng GET', 'chống CSRF']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got or w == 'ví' and 'v' in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
OUTRO_T = BEAT[9]['start']
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUTRO_T
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat and gph not in c['text']: raise AssertionError(('ngắt dòng giữa cụm cố định', gph, c['text']))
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
cues.append({'t0': OUTRO_T, 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 9, 'burn': True})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:3]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
