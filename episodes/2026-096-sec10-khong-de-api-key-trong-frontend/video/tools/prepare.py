"""prepare.py — SEC-10 (instruction-manual): một nguồn thời gian cho hình, nhạc, phụ đề -> ../timeline.json
Chạy: python3 tools/prepare.py (sau tools/align.py). Chỉ thư viện chuẩn."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 62.06 and len(VO['beats']) == 9, 'vo.json đã đổi'
BEAT = {b['beat']: b for b in VO['beats']}
NB = ' '; MAX = 30; GAP = 0.03; HARD_MIN = 1.3
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
# mốc hình lấy từ từ Whisper: tên: (nhịp, chỉ số, chuỗi con chữ Whisper)
A = {'key_say': (1, 9, 'key'), 'user_read': (1, 22, 'người'), 'ma': (2, 2, 'mã'), 'may': (2, 7, 'máy'), 'tai': (2, 14, 'tải'),
     'build': (3, 16, 'build'), 'file2': (3, 17, 'file'), 'suyluan': (3, 28, 'suy'), 'key4': (4, 5, 'key'), 'vidu4': (4, 8, 'ví'), 'trinh': (4, 18, 'trinh'), 'server2': (4, 25, 'server'),
     'kiem': (5, 5, 'kiểm'), 'gioihan': (5, 9, 'giới'), 'nguoila': (5, 16, 'người'), 'motso': (6, 0, 'một'), 'quyen': (6, 12, 'quyền'), 'hay': (6, 15, 'hãy'), 'gh': (6, 22, 'giới'),
     'lo': (7, 0, 'lỡ'), 'xoa': (7, 5, 'xóa'), 'vi7': (7, 12, 'vì'), 'thu': (7, 22, 'thu'), 'tomlai': (8, 1, 'lại'), 'khong8': (8, 7, 'không'), 'theo': (8, 15, 'theo')}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r}'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; DUR = 63.5
# cửa sổ hình (giây) theo storyboard; tilt (hàng mới) = cuối cửa sổ cũ -> đầu cửa sổ mới
K.update({'dur': DUR, 'end': DUR, 'tts0': OUT['start'],
  'h1': 7.20, 'b2b': 11.20, 'h2': 13.70, 'h2_from': 13.35, 'h3': 21.78, 'h3_from': 21.60, 'b4b': 25.90, 'h4': 29.28, 'h4_from': 29.00, 'b5b': 32.70,
  'h5': 36.46, 'h5_from': 36.20, 'b6b': 39.90, 'b6c': 41.40, 'h6': 43.88, 'h6_from': 43.60, 'b7b': 48.60, 'h7': 50.85, 'h7_from': 50.50, 'h8': 54.50, 'h9': 58.80, 'h9_from': 58.50})
H = {'b2_arrow': 7.6, 'b2_slide0': 8.5, 'b2_slide1': 9.4, 'b2_net': 8.75, 'b2_ring': 10.3, 'b2_lens': 11.2, 'b2_res': 11.7,
 'b3_title': 13.7, 'b3_body': 14.7, 'b3_fly0': 15.7, 'b3_fly1': 16.6, 'b3_x': 16.7, 'b3_stop': 16.5, 'b3_inf': 17.4, 'b3_cwe': 19.6,
 'b4_arrow': 21.9, 'b4_lbl': 22.3, 'b4_fly0': 22.3, 'b4_fly1': 23.2, 'b4_white': 23.45, 'b4_ring': 23.5, 'b4_lens': 23.8, 'b4_code': 24.0, 'b4_env': 24.0, 'b4b_a1': 26.2, 'b4b_a2': 27.6, 'b4b_new': 27.2,
 'b5_gate': 29.3, 'b5_need': 29.4, 'b5_src': 29.8, 'b5_bar': 30.6, 'b5_needle': 32.0, 'b5_slide': 32.4, 'b5_p': [32.8, 33.3, 33.8, 34.3], 'b5_res': [33.1, 33.6, 34.1, 34.55], 'b5_lim': 33.0, 'b5_x': 34.45, 'b5_stop': 34.2,
 'b6_l': 36.7, 'b6_r': 38.6, 'b6_book': 39.9, 'b6_neq': 41.6,
 'b7_up': 44.5, 'b7_rm': 45.2, 'b7_old': 46.7, 'b7_commit': 46.7, 'b7_rev': 48.8, 'b7_k0': 48.9, 'b7_k1': 49.7, 'b7_x': 49.1, 'b7_src': 48.8,
 'b8_sec': 51.1, 'b8_not': 52.45, 'b8_run0': 53.2, 'b8_run1': 54.2, 'b8_op': 54.9, 'b9_land0': 59.4, 'b9_land1': 60.4, 'b9_bell': 61.0}
# cụm phụ đề: (nhịp, chỉ số từ bắt đầu, chuỗi con, văn bản vo.json; "|" = xuống dòng)
CUES = [
 (1, 0, 'trang', 'Trang web này gọi dịch vụ|ngoài, và API key nằm ngay'), (1, 12, 'trong', 'trong file JavaScript.|Ví dụ giả định, key giả,'), (1, 21, 'nh', 'nhưng người dùng của trang|có thể đọc được.'),
 (2, 0, 'vì', 'Vì sao? Mã JavaScript chạy|trên máy người dùng,'), (2, 10, 'nên', 'nên trình duyệt phải tải|nó về.'),
 (3, 0, 'theo', 'Theo tiêu chuẩn OWASP ASVS,'), (3, 5, 'khi', 'key bí mật không được nằm|trong mã nguồn hay file build.'), (3, 17, 'file', 'File JavaScript gửi cho người|dùng thuộc nhóm'), (3, 25, 'đó', 'đó, đây là suy luận của mình.'),
 (4, 0, 'một', 'Một cách làm là để key ở|server, ví dụ biến môi trường'), (4, 13, 'hoặc', 'hoặc kho quản lý key. Trình|duyệt chỉ gọi server'), (4, 23, 'của', 'của mình, server mới gọi|dịch vụ ngoài.'),
 (5, 0, 'nhưng', 'Nhưng server đó cũng phải|kiểm tra quyền'), (5, 8, 'và', 'và giới hạn số lần gọi.|Nếu không,'), (5, 16, 'người', 'người lạ vẫn có thể gọi server|của bạn và dùng hết hạn mức.'),
 (6, 0, 'một', 'Một số dịch vụ có loại key|thiết kế để công khai,'), (6, 12, 'quyền', 'quyền rất hẹp. Hãy đọc|tài liệu của dịch vụ.'), (6, 22, 'giới', 'Giới hạn phạm vi cũng không|phải bảo vệ tuyệt đối.'),
 (7, 0, 'lỡ', 'Lỡ lộ rồi thì sao? Xoá key|khỏi mã chưa chắc đủ,'), (7, 12, 'vì', 'vì bản cũ có thể đã bị tải về.'), (7, 21, 'nên', 'Nên thu hồi key cũ và tạo|key mới.'),
 (8, 0, 'tóm', 'Tóm lại: key bí mật ở server,'), (8, 7, 'không', 'không nằm trong file gửi cho|người dùng.'), (8, 15, 'theo', 'Theo mình, trước khi dán key|vào mã, hãy hỏi:'), (8, 25, 'key', 'key này có được phép|công khai không?'),
]
GLUE = ['API key', 'Ví dụ giả định', 'key giả', 'JavaScript', 'OWASP ASVS', 'Theo mình', 'thu hồi', 'key mới', 'key cũ', 'công khai']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = wt(beat, idx)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else K['h9'] + .0
    if q + 1 < len(cues) and cues[q + 1]['beat'] != c['beat']: nxt = min(nxt, BEAT[c['beat']]['start'] + BEAT[c['beat']]['duration'] + .25 + GAP) if False else nxt
    c['t1'] = round(nxt - GAP, 3)
    if q + 1 < len(cues) and cues[q + 1]['beat'] != c['beat']: c['t1'] = round(min(c['t1'], BEAT[c['beat']]['start'] + BEAT[c['beat']]['duration'] + .3), 3)
cues[-1]['t1'] = round(BEAT[8]['start'] + BEAT[8]['duration'] + .1, 3)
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
    assert norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat'])) == norm(b['text']), ('phụ đề khác lời đọc', b['beat'])
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .5, 3), 'text': unicodedata.normalize('NFC', 'Follow kênh và ấn thích để\nkhông bỏ lỡ video mới!'), 'beat': 9})
assert norm(cues[-1]['text']) == norm(OUT['text'])
json.dump({'dur': DUR, 'K': K, 'H': H, 'cues': cues, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('timeline.json: dur', DUR, '|', len(cues), 'cụm; ngắn nhất', sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', '/')) for c in cues)[:4])
