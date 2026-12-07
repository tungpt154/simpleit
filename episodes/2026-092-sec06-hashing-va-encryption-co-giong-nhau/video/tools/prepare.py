"""prepare.py — SEC-06 (glass-product): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (84,65 s kể cả outro), ../words.json (Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 84.65 and len(VO['beats']) == 8, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '; GAP = 0.03
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
# tên: (nhịp, chỉ số từ trong words.json, chuỗi con chữ Whisper nghe được — chữ thường). Chỉ số theo Whisper (SHA-256 = 2 từ, "RFC 4648" = 2 từ).
A = {
 'b1_hash': (1, 4, 'hash'), 'b1_nhung': (1, 14, 'nhưng'), 'b1_chi': (1, 15, 'chỉ'), 'b1_lay': (1, 21, 'lấy'),
 'b2_sha': (2, 4, 'sh'), 'b2_5': (2, 9, 'num'), 'b2_1tr': (2, 12, '1'), 'b2_64': (2, 17, '64'), 'b2_hex': (2, 20, 'hex'),
 'b2_cung': (2, 21, 'cùng'), 'b2_output': (2, 25, 'output'), 'b2_doi': (2, 26, 'đổi'), 'b2_hello2': (2, 27, 'hello'), 'b2_hellp': (2, 29, 'h'),
 'b2_vidu': (2, 32, 'ví'), 'b2_63': (2, 35, '63'), 'b2_kt': (2, 38, 'ký'),
 'b3_hash': (3, 0, 'hash'), 'b3_nguoc': (3, 5, 'ngược'), 'b3_theo': (3, 6, 'theo'), 'b3_nist': (3, 7, 'nist'), 'b3_tim': (3, 8, 'tìm'), 'b3_kkt': (3, 14, 'không'),
 'b3_cach': (3, 21, 'cách'), 'b3_doan': (3, 25, 'đoán'), 'b3_hash2': (3, 27, 'hash'), 'b3_so': (3, 32, 'so'), 'b3_thuan': (3, 34, 'hash'), 'b3_phat': (3, 36, 'phát'),
 'b3_doi': (3, 41, 'bị'), 'b3_nhung': (3, 43, 'nhưng'), 'b3_ai': (3, 48, 'ai'), 'b3_file': (3, 51, 'cả'), 'b3_qua': (3, 56, 'qua'),
 'b4_luu': (4, 0, 'lưu'), 'b4_chi': (4, 6, 'chỉ'), 'b4_py': (4, 10, 'python'), 'b4_noi': (4, 12, 'nói'), 'b4_mk': (4, 21, 'mật'), 'b4_ham': (4, 24, 'ham'), 'b4_salt': (4, 27, 'shock'), 'b4_nhu': (4, 28, 'như'),
 'b5_fer': (5, 0, 'fur'), 'b5_crypto': (5, 3, 'crypto'), 'b5_thu': (5, 4, 'thư'), 'b5_cai': (5, 9, 'cải'), 'b5_pip': (5, 11, 'pip'), 'b5_tao': (5, 12, 'tạo'), 'b5_enc': (5, 14, 'encrypt'), 'b5_hello': (5, 15, 'hello'), 'b5_cipher': (5, 17, 'cipher'),
 'b5_dung': (5, 18, 'đúng'), 'b5_decrypt': (5, 21, 'decrypt'), 'b5_hello2': (5, 24, 'hello'), 'b5_sai': (5, 25, 'sai'), 'b5_invalid': (5, 29, 'invalid'), 'b5_token': (5, 30, 'token'),
 'b5_cung': (5, 31, 'cùng'), 'b5_enc2': (5, 33, 'encrypt'), 'b5_hai1': (5, 37, '2'), 'b5_khac': (5, 39, 'khác'),
 'b6_con': (6, 0, 'còn'), 'b6_b64': (6, 1, 'base64'), 'b6_nhin': (6, 2, 'nhìn'), 'b6_nhung': (6, 6, 'nhưng'), 'b6_rfc': (6, 8, 'fc'), 'b6_noi': (6, 9, 'nói'), 'b6_khong': (6, 11, 'không'),
 'b6_giai': (6, 19, 'giải'), 'b6_key': (6, 23, 'key'), 'b6_no': (6, 24, 'nó'), 'b6_kp': (6, 27, 'không'),
 'b7_can': (7, 0, 'cần'), 'b7_lay': (7, 1, 'lấy'), 'b7_nhu': (7, 5, 'như'), 'b7_enc': (7, 12, 'encryption'), 'b7_va': (7, 13, 'và'), 'b7_nen': (7, 14, 'nên'), 'b7_key': (7, 16, 'ký'),
 'b7_chi': (7, 21, 'chỉ'), 'b7_hash': (7, 27, 'hash'), 'b7_con': (7, 28, 'còn'), 'b7_owasp': (7, 32, 'owasp'), 'b7_dao': (7, 38, 'đảo'), 'b7_theo': (7, 41, 'theo'), 'b7_hoi': (7, 44, 'hỏi'), 'b7_co': (7, 46, 'có'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[8]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 85.85, DUR
# khoảng lặng THẬT của lời đọc (silencedetect −38 dB, vo.vi.wav): sau "giải ngược." · trước "Đúng key thì…". Nhạc + foley = 0 ở đây (+ lùi vào từ trước 0,5 s ở lặng 1: xung ngược tắt).
SIL = [[19.45, 20.30], [48.55, 49.07]]
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'dur': DUR, 'end': DUR, 'tts0': OUT['start']})
# (nhịp, chỉ số từ Whisper bắt đầu cụm, chuỗi con Whisper, văn bản theo vo.json; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−GAP).
CUES = [
 (1, 0, 'cùng', 'Cùng một chữ hello. Hash và'), (1, 6, 'encryption', 'encryption đều biến nó thành|chuỗi khó đọc,'), (1, 14, 'nhưng', 'nhưng chỉ một trong hai cho|bạn lấy lại hello.'),
 (2, 0, 'bắt', 'Bắt đầu với hash.|SHA-256 nhận đầu vào 5 byte'), (2, 11, 'hay', 'hay 1 triệu byte đều ra|64 ký tự hex.'), (2, 21, 'cùng', 'Cùng input thì cùng output.|Đổi hello thành hellp,'), (2, 31, 'ở', 'ở ví dụ này 63 trên 64|ký tự khác đi.'),
 (3, 0, 'hash', 'Hash không có phép giải ngược.'), (3, 6, 'theo', 'Theo NIST, tìm ngược ra|đầu vào là'), (3, 14, 'không', 'không khả thi về mặt|tính toán.'),
 (3, 21, 'cách', 'Cách thường gặp là đoán thử:|hash từng ứng viên'), (3, 31, 'rồi', 'rồi so khớp. Hash thuần phát|hiện được dữ liệu bị đổi,'),
 (3, 43, 'nhưng', 'nhưng không chống giả mạo:|ai sửa được'), (3, 51, 'cả', 'cả file lẫn hash|thì qua mặt được.'),
 (4, 0, 'lưu', 'Lưu ý: SHA-256 ở đây chỉ|để minh hoạ.'), (4, 10, 'python', 'Python docs nói nó không|phù hợp để hash mật khẩu.'), (4, 21, 'mật', 'Mật khẩu cần hàm chậm|có salt,'), (4, 28, 'như', 'như trong tập về lưu mật khẩu.'),
 (5, 0, 'fur', 'Fernet nằm trong cryptography,|thư viện bên thứ ba,'), (5, 9, 'cải', 'cài bằng pip. Tạo key,|encrypt hello ra ciphertext.'), (5, 18, 'đúng', 'Đúng key thì decrypt|lấy lại hello.'), (5, 25, 'sai', 'Sai key thì báo|InvalidToken.'),
 (5, 31, 'cùng', 'Cùng plaintext, encrypt|hai lần ra'), (5, 37, '2', 'hai token khác nhau.'),
 (6, 0, 'còn', 'Còn Base64? Nhìn cũng khó đọc.'), (6, 6, 'nhưng', 'Nhưng RFC 4648 nói Base64'), (6, 11, 'không', 'không cho bí mật về mặt|tính toán.'), (6, 19, 'giải', 'Giải lại không cần key.'), (6, 24, 'nó', 'Nó là encoding,|không phải encryption.'),
 (7, 0, 'cần', 'Cần lấy lại dữ liệu, như|địa chỉ cần hiển thị,'), (7, 11, 'thì', 'thì encryption, và nên cất|key tách khỏi dữ liệu.'), (7, 21, 'chỉ', 'Chỉ cần kiểm tra khớp|thì hash.'), (7, 28, 'còn', 'Còn mật khẩu thì OWASP nói|không lưu bằng encryption'),
 (7, 38, 'đảo', 'đảo ngược được. Theo mình,'), (7, 43, 'hãy', 'hãy hỏi trước: có cần lấy|lại bản gốc không?'),
]
GLUE = ['5 byte', '1 triệu byte', '64 ký tự hex', '63 trên 64', 'RFC 4648', 'Hash thuần', 'hai lần', 'hai token', 'Theo NIST', 'Theo mình', 'địa chỉ', 'hash mật khẩu', 'mật khẩu', 'Mật khẩu', 'đoán thử', 'so khớp', 'qua mặt được', 'không khả thi', 'ứng viên']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = wt(beat, idx)
    if idx == 0: t0 = round(BEAT[beat]['start'], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[8]['start'] - 0.04
    c['t1'] = round(nxt - GAP, 3)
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': unicodedata.normalize('NFC', 'Follow kênh và ấn thích để\nkhông bỏ lỡ video mới!'), 'beat': 8, 'burn': True})
assert norm(cues[-1]['text']) == norm(OUT['text'])
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:4]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
