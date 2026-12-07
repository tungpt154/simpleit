"""prepare.py — SEC-04 (briefing-board): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (76,34 s kể cả outro), ../words.json (mốc từng từ, Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 76.34 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A và cues'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chuỗi con của chữ Whisper nghe được, chữ thường)
 'b1_ghi': (1, 9, 'ghi'), 'b1_khac': (1, 21, 'authentication'),
 'b2_a': (2, 0, 'authentication'), 'b2_pw': (2, 10, 'password'), 'b2_az': (2, 17, 'authorization'), 'b2_thong': (2, 28, 'thông'),
 'b3_ham': (3, 0, 'hàm'), 'b3_dung': (3, 6, 'đúng'), 'b3_sai': (3, 11, 'sai'),
 'b4_chi': (4, 2, 'chỉ'), 'b4_an': (4, 13, 'an'), 'b4_nen': (4, 17, 'nên'),
 'b5_kt': (5, 2, 'kiểm'), 'b5_admin': (5, 10, 'admin'), 'b5_con': (5, 14, 'còn'), 'b5_deny': (5, 21, 'deny'),
 'b6_401': (6, 2, '401'), 'b6_thieu': (6, 5, 'thiếu'), 'b6_403': (6, 12, '403'), 'b6_tc': (6, 19, 'từ'),
 'b7_server': (7, 4, 'ở'), 'b7_moi': (7, 6, 'trên'), 'b7_an': (7, 9, 'ấn'), 'b7_no': (7, 20, 'nó'), 'b7_vi': (7, 31, 'vì'),
 'b8_one': (8, 5, '1'), 'b8_owasp': (8, 7, 'owas'),
 'b9_a': (9, 2, 'authentication'), 'b9_z': (9, 7, 'authorization'), 'b9_theo': (9, 13, 'theo'), 'b9_moi': (9, 15, 'mỗi'), 'b9_hay': (9, 20, 'hãy'),
 'b10_f': (10, 0, 'follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 0.96; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 77.3, DUR
K.update({'dur': DUR, 'end': DUR, 'tts0': OUT['start']})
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
# (nhịp, chỉ số từ bắt đầu cụm, chuỗi con Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'anh', 'An đăng nhập đúng password,'), (1, 5, 'rồi', 'rồi vẫn đọc được ghi chú|của Bình.'), (1, 13, 'đây', 'Đây là demo dữ liệu giả,|cho thấy authentication'), (1, 22, 'khác', 'khác authorization.'),
 (2, 0, 'authentication', 'Authentication trả lời|câu hỏi: bạn là ai.'), (2, 8, 'ví', 'Ví dụ, password đúng giúp|xác minh danh tính.'), (2, 17, 'authorization', 'Authorization trả lời câu hỏi|khác: bạn được phép làm gì.'),
 (2, 28, 'thông', 'Thông thường, authentication|đến trước,'), (2, 33, 'rồi', 'rồi mới tới authorization.'),
 (3, 0, 'hàm', 'Hàm login nhận tên|và password.'), (3, 6, 'đúng', 'Đúng thì trả về user,|sai thì trả None.'),
 (4, 0, 'bản', 'Bản đầu chỉ cần có user là|trả về tài liệu bất kỳ.'), (4, 13, 'an', 'An đăng nhập đúng, nên đọc|được tài liệu của Bình.'),
 (5, 0, 'bản', 'Bản sửa kiểm tra từng|tài liệu:'), (5, 7, 'chỉ', 'chỉ owner hoặc admin mới|được đọc, còn lại bị từ chối.'), (5, 19, 'đó', 'Đó là deny by default.'),
 (6, 0, 'trên', 'Trên HTTP, 401 nghĩa là thiếu|hoặc sai thông tin xác thực.'), (6, 12, '403', '403 nghĩa là server hiểu|request nhưng từ chối,'), (6, 21, 'thường', 'thường gặp khi đã đăng nhập|mà không đủ quyền.'), (6, 31, 'một', 'Một số hệ thống trả 404 để|giấu sự tồn tại của tài liệu.'),
 (7, 0, 'kiểm', 'Kiểm quyền phải làm ở server,|trên mỗi request.'), (7, 9, 'ấn', 'Ẩn nút trên giao diện chỉ|giúp trải nghiệm tốt hơn.'), (7, 20, 'nó', 'Nó không được là thứ|quyết định ai được truy cập,'), (7, 31, 'vì', 'vì phía client dễ bị vượt qua.'),
 (8, 0, 'broken', 'Broken Access Control|xếp số 1 trong OWASP'), (8, 8, 'top', 'Top 10 bản 2025.'),
 (9, 0, 'tóm', 'Tóm lại: authentication là|bạn là ai,'), (9, 7, 'authorization', 'authorization là bạn|được làm gì.'), (9, 13, 'theo', 'Theo mình, mỗi lần đọc|dữ liệu,'), (9, 20, 'hãy', 'hãy tự hỏi: user này có|quyền với tài liệu này không?'),
]
GLUE = ['Broken Access Control', 'deny by default', 'Top 10', 'bản 2025', 'HTTP, 401', 'trả 404', 'OWASP']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[10]['start']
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
    if b['beat'] == 10: continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((c['t1'] - c['t0'], c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:4]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
