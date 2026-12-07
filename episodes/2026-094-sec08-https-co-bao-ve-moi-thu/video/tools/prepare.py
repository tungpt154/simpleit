"""prepare.py - SEC-08 HTTPS (circuit-board): một nguồn thời gian cho hình, nhạc, phụ đề -> ../timeline.json
Chạy: python3 tools/prepare.py (sau tools/align.py). Vào: assets/audio/vo.vi/vo.json (VO hết 63,06 s, outro 63,66-66,46), ../words.json (Whisper medium; chữ nghe có thể sai nên ASSERT chỉ kiểm chuỗi con).
Ra: timeline.json { dur, K{tên: giây}, whips[[a,b]...], cues[{t0,t1,text,beat}], ev[{t,type,..}] }. Phụ đề theo `text` của vo.json (giữ chữ Latin, số bằng chữ số)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 66.46 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại K, cues'
BEAT = {b['beat']: b for b in VO['beats']}; MAX = 30; HARD_MIN = 1.45; NB = ' '
def beat_end(n): return round(BEAT[n]['start'] + BEAT[n]['duration'], 3)
OUT = BEAT[9]; DUR = 68.0
# whip dọc trace trong khoảng lặng 0,3 s giữa hai nhịp VO: [hết VO nhịp n, bắt đầu nhịp n+1]
WH = [[beat_end(n), BEAT[n + 1]['start']] for n in range(1, 8)]
for a, b in WH: assert abs((b - a) - 0.30) < 0.02, (a, b)
# mốc hình (giây tuyệt đối, theo words.json + bảng Beats của storyboard); tên -> giây
K = {
 'sweep0': 0.0, 'sweep1': 0.6, 'tls_rim0': 0.9, 'tls_rim1': 2.4, 'http_stream0': 2.9, 'http_stream1': 5.0, 'tag_ul': 5.4,
 'h2': 7.62, 'lbl_ends': 7.7, 'lbl_http': 8.4, 'tls_on0': 9.3, 'tls_on1': 10.5, 'lbl_tls': 9.5, 'thr1': 11.3, 'thr2': 12.8, 'thr3': 14.3, 'threats': 11.3, 'hedge2': 12.4, 'src2': 12.8,
 'cert_lit': 17.2, 'lbl_cert': 17.2, 'cert_bind': 17.8, 'code_B': 18.0, 'cert_run0': 17.4, 'break': 20.3, 'err_box': 20.35, 'err_cap': 21.0, 'src3': 17.4,
 'h4': 23.3, 'bind4': 24.6, 'row1': 25.4, 'row23': 26.5, 'not4': 27.6, 'src4': 27.4,
 'lbl_pipe': 32.0, 'pipe_on': 31.7, 'pipe_off': 33.8, 'end_str': 34.0, 'code_C': 33.9, 'src5': 34.3,
 'h6': 38.1, 'outline': 38.8, 'infer': 40.0, 'demo_toy': 38.9, 'tag_https': 40.7, 'card_xss': 42.4, 'card_authz': 42.9, 'fence': 43.2, 'out_scope': 43.0, 'err_fade0': 26.6,
 'h7': 46.3, 'in7': 47.0, 'filter_on': 48.4, 'code_D': 48.0, 'out_pad': 49.4, 'ctx7': 50.0,
 's1': 54.0, 's2': 57.0, 's3': 58.3, 'src8': 57.8, 'trace8': 59.7, 'op8': 60.0,
 'fade0': 63.3, 'fade1': 64.4, 'tts_label': 64.5, 'light_off0': 65.0, 'light_off1': 67.5, 'tts0': OUT['start'],
}
GLUE = ['Let\'s Encrypt', 'RFC 9846', 'thân trang HTML', 'Theo mình', 'lỗi chứng chỉ', 'kết nối', 'HTTP gửi qua', 'chứng chỉ', 'tên miền', 'lỗi ứng dụng']
# (nhịp, chỉ số từ bắt đầu cụm (words.json), chuỗi con Whisper, văn bản "|"=xuống dòng, lùi giờ)
CUES = [
 (1, 0, 'kết', 'Kết nối này được bảo vệ|bằng TLS.', 0), (1, 8, 'vậy', 'Vậy mà ứng dụng vẫn in nguyên|đoạn HTML người dùng gửi lên.', 0), (1, 21, 'ví', 'Ví dụ minh hoạ,|chạy trên máy mình.', 0),
 (2, 0, 'htt', 'HTTPS là HTTP gửi qua', 0), (2, 4, 'kết', 'kết nối được TLS bảo vệ.', 0), (2, 10, 'theo', 'Theo RFC 9846,', 0),
 (2, 14, 'tls', 'TLS được thiết kế để ngăn', -0.1), (2, 20, 'nghe', 'nghe lén, sửa đổi và|giả mạo thông điệp.', 0),
 (3, 0, 'trên', 'Trên web, máy chủ chứng minh|danh tính', 0), (3, 8, 'bằng', 'bằng chứng chỉ mà trình|duyệt tin.', 0), (3, 15, 'xay', 'Sai tên miền thì thường|bị báo lỗi chứng chỉ.', 0),
 (4, 0, 'nhưng', 'Nhưng chứng chỉ xác thực|tên miền chỉ xác nhận', 0), (4, 10, 'khóa', 'khoá công khai thuộc về|một tên miền.', 0), (4, 18, "let's", "Let's Encrypt viết rằng|nó không nói gì về", 0), (4, 27, 'nội', 'nội dung trang hay|người điều hành.', 0),
 (5, 0, 'dữ', 'Dữ liệu chỉ được bảo vệ|trên đường đi.', 0), (5, 9, 'tơi', 'Tới hai đầu của kết nối,|nó ở dạng rõ:', 0), (5, 19, 'máy', 'máy chủ nhận đúng chuỗi|người dùng gửi.', 0),
 (6, 0, 'vì', 'Vì thế lỗi nằm ở ứng dụng|vẫn còn.', 0), (6, 9, 'từ', 'Từ định nghĩa và ví dụ|vừa chạy,', 0), (6, 17, 'có', 'có thể suy ra: XSS,', 0), (6, 22, 'thiếu', 'thiếu kiểm quyền nằm ngoài|phạm vi HTTPS.', 0),
 (7, 0, 'cách', 'Cách sửa nằm trong ứng dụng:|chuyển ký tự đặc biệt', 0), (7, 11, 'thành', 'thành văn bản thường trước|khi in ra thân trang HTML,', 0), (7, 22, 'như', 'như trong tập về XSS.', 0),
 (8, 0, 'tóm', 'Tóm lại, HTTPS bảo vệ|đường truyền. Nó không', 0), (8, 9, 'sửa', 'sửa lỗi ứng dụng và không|tự cho biết trang web', 0), (8, 20, 'đáng', 'đáng tin. Theo mình,', 0), (8, 24, 'thấy', 'thấy ổ khoá thì chỉ nên hiểu|là kết nối được bảo vệ.', 0),
]
cues = []
for n, (beat, idx, w, text, off) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']) + off, 3)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for g in GLUE:
        if g in flat and g not in c['text']: raise AssertionError(('ngắt dòng giữa cụm cố định', g, c['text']))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, round(c['t1'] - c['t0'], 2))
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
outro = unicodedata.normalize('NFC', OUT['text']); assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!'
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + 0.6, 3), 'text': 'Follow kênh và ấn thích để\nkhông bỏ lỡ video mới!', 'beat': 9})
# sự kiện âm thanh (mix.py): relay click, tick plot, chuông, tông đều
EV = [{'t': 0.0, 'type': 'bell', 'p': 79}, {'t': 1.0, 'type': 'relay'}, {'t': 2.2, 'type': 'relay'}, {'t': 5.5, 'type': 'tick'},
      {'t': 7.62, 'type': 'tick'}, {'t': K['lbl_http'], 'type': 'tick'}, {'t': K['lbl_tls'], 'type': 'tick'}, {'t': K['thr1'] + .12, 'type': 'relay', 'low': 1}, {'t': K['thr2'] + .12, 'type': 'relay', 'low': 1}, {'t': K['thr3'] + .12, 'type': 'relay', 'low': 1},
      {'t': K['threats'], 'type': 'tick'}, {'t': K['hedge2'], 'type': 'tick'}, {'t': K['src2'], 'type': 'tick'},
      {'t': K['cert_lit'], 'type': 'relay'}, {'t': K['cert_bind'], 'type': 'tick'}, {'t': K['code_B'], 'type': 'tick'}, {'t': K['break'], 'type': 'miss'}, {'t': K['err_box'], 'type': 'tick'},
      {'t': K['h4'], 'type': 'tick'}, {'t': K['bind4'], 'type': 'tick'}, {'t': K['row1'], 'type': 'relay'}, {'t': K['not4'], 'type': 'bell', 'p': 67}, {'t': K['src4'], 'type': 'tick'},
      {'t': K['lbl_pipe'], 'type': 'tick'}, {'t': K['pipe_off'], 'type': 'relay'}, {'t': K['pipe_off'] + .35, 'type': 'relay'}, {'t': K['code_C'], 'type': 'tick'}, {'t': K['src5'], 'type': 'tick'},
      {'t': K['h6'], 'type': 'tick'}, {'t': K['infer'], 'type': 'tick'}, {'t': K['card_xss'], 'type': 'bell', 'p': 60}, {'t': K['fence'], 'type': 'tick'}, {'t': K['out_scope'], 'type': 'tick'},
      {'t': K['h7'], 'type': 'tick'}, {'t': K['code_D'], 'type': 'tick'}, {'t': K['filter_on'], 'type': 'relay'}, {'t': K['out_pad'], 'type': 'relay'}, {'t': K['ctx7'], 'type': 'tick'},
      {'t': K['s1'], 'type': 'bell', 'p': 74}, {'t': K['s2'], 'type': 'tick'}, {'t': K['s3'], 'type': 'tick'}, {'t': K['src8'], 'type': 'tick'}, {'t': K['trace8'], 'type': 'bell', 'p': 67}, {'t': K['op8'], 'type': 'tick'}]
for a, b in WH: EV.append({'t': round(a + 0.02, 3), 'type': 'whip'})
TONES = [[9.3, 16.9], [31.7, 33.8], [54.0, 60.6]]   # tông hổ phách đều = dòng đang được bảo vệ
json.dump({'dur': DUR, 'K': K, 'whips': WH, 'cues': cues, 'ev': sorted(EV, key=lambda e: e['t']), 'tones': TONES, 'outro': outro}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues)[:3]
print(f'timeline.json: dur {DUR}s, {len(cues)} cụm phụ đề, ngắn nhất {sh}, whips {WH}')
