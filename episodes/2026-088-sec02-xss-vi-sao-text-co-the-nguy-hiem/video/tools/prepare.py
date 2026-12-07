"""prepare.py - SEC-02 XSS (halftone-dossier): một nguồn thời gian cho hình, nhạc, mix, phụ đề -> ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (lời đọc 0-81,98 s, outro 82,58-85,38 s), ../words.json (Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,kw,beat,burn}], sil[[a,b],...], cuts[...], outro }
Phụ đề theo `text` của vo.json (giữ chữ Latin: XSS, HTML, Jinja2, HttpOnly, html.escape, f-string), không theo `tts_text`."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 85.38 and len(VO['beats']) == 11, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chuỗi con của chữ Whisper nghe được, chữ thường)
 'b1_the': (1, 15, 'thẻ'), 'b1_xss': (1, 27, 'xss'), 'b1_demo': (1, 19, 'demo'),
 'b2_kd': (2, 7, 'dữ'), 'b2_coi': (2, 18, 'coi'), 'b2_code': (2, 21, 'code'), 'b2_src': (2, 17, 'browser'),
 'b3_fstr': (3, 7, 'f'), 'b3_hi': (3, 12, 'hi'), 'b3_the': (3, 14, 'thẻ'), 'b3_ng': (3, 18, 'giữ'), 'b3_du': (3, 22, 'dữ'),
 'b4_the': (4, 1, 'thẻ'), 'b4_khong': (4, 20, 'không'),
 'b5_esc': (5, 2, 'escape'), 'b5_html': (5, 7, 'html'), 'b5_ky': (5, 9, 'các'), 'b5_the': (5, 13, 'thẻ'), 'b5_ma': (5, 17, 'mã'), 'b5_nen': (5, 20, 'nên'),
 'b6_than': (6, 6, 'thần'), 'b6_tt': (6, 9, 'thuộc'), 'b6_js': (6, 11, 'javascript'), 'b6_url': (6, 13, 'udl'), 'b6_mitre': (6, 20, 'mitre'), 'b6_hq': (6, 29, 'hiệu'),
 'b7_jinja': (7, 2, 'junior'), 'b7_auto': (7, 5, 'auto'), 'b7_bat': (7, 9, 'bật'), 'b7_js': (7, 12, 'javascript'), 'b7_text': (7, 18, 'text'), 'b7_tc': (7, 20, 'text'), 'b7_ih': (7, 24, 'innerhtml'),
 'b8_in': (8, 1, 'input'), 'b8_owasp': (8, 4, 'owasp'), 'b8_kdd': (8, 11, 'không'), 'b8_sc': (8, 17, 'chữ'),
 'b9_csp': (9, 5, 'csp'), 'b9_dp': (9, 8, 'lớp'), 'b9_tb': (9, 14, 'thất'), 'b9_ck': (9, 16, 'cookie'), 'b9_kn': (9, 26, 'không'),
 'b10_text': (10, 8, 'text'), 'b10_esc': (10, 10, 'escape'), 'b10_theo': (10, 18, 'theo'), 'b10_tpl': (10, 22, 'template'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} - sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[11]; HOLD = 0.6; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 85.98, DUR
# điểm cắt (tâm khoảng lặng giữa hai nhịp VO; dot wipe 0,44 s)
CUTS = [8.79, 15.09, 28.81, 37.83, 48.21, 56.99, 63.37, 74.31, 82.28]
for c, (a, b) in zip(CUTS, [(8.64, 8.94), (14.94, 15.24), (28.66, 28.96), (37.68, 37.98), (48.06, 48.36), (56.84, 57.14), (63.22, 63.52), (74.16, 74.46), (81.98, 82.58)]):
    assert a - 0.01 <= c <= b + 0.01, (c, a, b)
FLIP = BEAT[4]['start']                       # lật trang B3 -> B4
# lặng thật: nhạc + foley = 0 trước hai con dấu (khoảng 0,3 s, không cắt giọng đọc)
SIL = [[round(K['b1_xss'] - 0.34, 2), round(K['b1_xss'] - 0.02, 2)], [round(K['b10_text'] - 0.30, 2), round(K['b10_text'] + 0.0, 2)]]
K.update({'flip': FLIP, 'dur': DUR, 'end': DUR, 'tts0': OUT['start'], 'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1],
          'stamp1': K['b1_xss'], 'stamp2': round(K['b10_text'] + 0.02, 3)})
GLUE = ['f-string', 'html.escape', 'Content Security Policy', 'input filtering', 'output encoding', 'Theo MITRE', 'Jinja2', 'Cookie HttpOnly', 'thẻ HTML', 'thẻ script', 'thẻ b', 'ngữ cảnh', 'không chạy', 'in ra']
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
# (nhịp, chỉ số từ bắt đầu cụm, chuỗi con Whisper, văn bản, từ khoá tô vàng, lùi giờ bắt đầu); "|" = xuống dòng. Cụm kết thúc khi cụm sau bắt đầu (-0,04 s).
CUES = [
 (1, 0, 'một', 'Một bình luận chỉ là chữ,|nhưng ghép thẳng vào HTML', ['chữ', 'HTML'], 0),
 (1, 11, 'thì', 'thì bị hiểu là thẻ HTML.', ['thẻ HTML'], 0),
 (1, 17, 'đây', 'Đây là demo in ra terminal,', ['in ra'], 0),
 (1, 22, 'và', 'và lỗi này có tên: XSS.', ['XSS'], 0),
 (2, 0, 'xss', 'XSS xảy ra khi ứng dụng', ['XSS'], 0),
 (2, 6, 'đưa', 'đưa dữ liệu không tin cậy|vào trang,', ['không tin cậy'], 0),
 (2, 14, 'theo', 'theo cách khiến browser|coi nó là code.', ['code'], 0),
 (3, 0, 'hàm', 'Hàm render comment này|ghép chuỗi bằng f-string.', ['f-string'], 0),
 (3, 9, 'gửi', 'Gửi vào chữ hi trong thẻ b,|kết quả giữ nguyên thẻ b.', ['thẻ b'], 0),
 (3, 22, 'dữ', 'Dữ liệu đã thành một phần|của HTML.', ['HTML'], 0),
 (4, 0, 'với', 'Với thẻ script, kết quả|cũng giữ nguyên.', ['script'], 0),
 (4, 8, 'đây', 'Đây là chuỗi sách giáo khoa|vô hại,', ['vô hại'], -0.12),
 (4, 16, 'mình', 'mình chỉ in ra, không chạy.', ['không chạy'], 0),
 (5, 0, 'cách', 'Cách sửa: escape|trước khi ghép,', ['escape'], 0),
 (5, 6, 'bằng', 'bằng html.escape.', ['html.escape'], 0),
 (5, 9, 'các', 'Các ký tự của thẻ được đổi|thành mã thay thế,', ['mã thay thế'], 0),
 (5, 20, 'nên', 'nên browser chỉ hiển thị|chúng như văn bản.', ['văn bản'], 0),
 (6, 0, 'nhưng', 'Nhưng escape phải đúng|ngữ cảnh.', ['ngữ cảnh'], 0),
 (6, 6, 'thần', 'Thân HTML, thuộc tính,', ['thuộc tính'], 0),
 (6, 11, 'javascript', 'JavaScript hay URL', ['URL'], 0),
 (6, 14, 'cần', 'cần cách encoding khác nhau.', ['encoding'], 0),
 (6, 19, 'theo', 'Theo MITRE, output encoding', ['MITRE'], 0),
 (6, 23, 'đúng', 'đúng ngữ cảnh là giải pháp|hiệu quả nhất.', ['hiệu quả nhất'], 0),
 (7, 0, 'trong', 'Trong template Jinja2|có autoescape, nhưng cần bật.', ['autoescape'], 0),
 (7, 10, 'còn', 'Còn trong JavaScript,|nếu nội dung chỉ là text,', ['text'], 0),
 (7, 19, 'dùng', 'dùng textContent|thay vì innerHTML.', ['textContent'], 0),
 (8, 0, 'lọc', 'Lọc input chưa đủ:', ['chưa đủ'], 0),
 (8, 4, 'owasp', 'OWASP nói input filtering|là phòng thủ không đầy đủ.', ['OWASP'], 0),
 (8, 14, 'đừng', 'Đừng chỉ tìm chữ script|rồi chặn.', ['chặn'], 0),
 (9, 0, 'content', 'Content Security Policy,|gọi tắt CSP,', ['CSP'], 0),
 (9, 6, 'chỉ', 'chỉ là lớp dự phòng|khi lớp đầu thất bại.', ['dự phòng'], 0),
 (9, 16, 'cookie', 'Cookie HttpOnly chỉ hạn chế', ['HttpOnly'], 0),
 (9, 22, 'việc', 'việc JavaScript đọc cookie,', ['cookie'], 0),
 (9, 26, 'không', 'không ngăn XSS xảy ra.', ['không ngăn XSS'], 0),
 (10, 0, 'tóm', 'Tóm lại: coi chuỗi từ|người dùng là text,', ['text'], 0),
 (10, 9, 'và', 'và escape đúng chỗ trước khi|đưa vào trang.', ['escape'], 0),
 (10, 18, 'theo', 'Theo mình, hãy để template|hoặc thư viện làm việc đó.', ['Theo mình'], 0),
]
cues = []
for n, (beat, idx, w, text, kw, off) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']) + off, 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'kw': [unicodedata.normalize('NFC', k) for k in kw], 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat and gph not in c['text']: raise AssertionError(('ngắt dòng giữa cụm cố định', gph, c['text']))
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
        c['kw'] = [k.replace(gph, gph.replace(' ', NB)) for k in c['kw']]
    c['text'] = c['text'].replace('|', '\n')
    for k in c['kw']: assert k.replace(NB, ' ') in c['text'].replace(NB, ' ').replace('\n', ' '), ('từ khoá không có trong cụm', k, c['text'])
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
outro = unicodedata.normalize('NFC', OUT['text'])
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + HOLD, 3), 'text': '\n'.join(wrap(outro.split(' '))), 'kw': ['Follow'], 'beat': 11, 'burn': True})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'cuts': CUTS, 'outro': outro}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:4]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
