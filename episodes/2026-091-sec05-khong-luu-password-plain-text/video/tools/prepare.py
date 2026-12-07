"""prepare.py — SEC-05 (visual-investigation): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../assets/audio/vo.vi/vo.json (84,63 s kể cả outro), ../words.json (mốc từng từ, Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 84.63 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ trong words.json, chuỗi con của chữ Whisper nghe được, chữ thường)
 'b1_pw': (1, 10, 'password'), 'b1_ai': (1, 15, 'ai'), 'b1_ban': (1, 20, 'bản'), 'b1_ring': (1, 22, 'của'),
 'b2_never': (2, 4, 'không'), 'b2_plain': (2, 10, 'plaintext'), 'b2_noi': (2, 11, 'nơi'), 'b2_salted': (2, 16, 'lưu'), 'b2_hashed': (2, 20, 'hashed'),
 'b3_lo': (3, 5, 'lộ'), 'b3_thu': (3, 11, 'bị'), 'b3_nen': (3, 16, 'nên'),
 'b4_hash': (4, 3, 'liu'), 'b4_giai': (4, 10, 'giải'), 'b4_x': (4, 13, 'password'), 'b4_dn': (4, 14, 'lúc'), 'b4_hash2': (4, 19, 'hash'), 'b4_so': (4, 24, 'so'), 'b4_dalu': (4, 27, 'đã'),
 'b5_nhanh': (5, 2, 'nhanh'), 'b5_khong': (5, 6, 'không'), 'b5_cham': (5, 26, 'chậm'),
 'b6_salt': (6, 3, 'salty'), 'b6_cung': (6, 14, 'alice'), 'b6_saltk': (6, 20, 'salty'), 'b6_hashk': (6, 23, 'hash'), 'b6_luu': (6, 32, 'lưu'), 'b6_dn': (6, 36, 'lúc'),
 'b7_argon': (7, 7, 'argon'), 'b7_scrypt': (7, 8, 'không'), 'b7_bcrypt': (7, 12, 'script'), 'b7_pbkdf2': (7, 17, 'fbkdf2'), 'b7_demo': (7, 21, 'demo'), 'b7_argon2': (7, 35, 'argon'),
 'b8_theo': (8, 1, 'mình'), 'b9_khong': (9, 2, 'không'), 'b9_luu': (9, 5, 'lưu'), 'b9_salt': (9, 8, 'có'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
# mốc cắt hình: đầu nhịp − 0,15 s (giữa khoảng nghỉ 0,3 s của TTS); nhịp 1 = 0; outro = hết nhịp 9 + 0,3 s
for n in range(2, 10): K[f'cut{n}'] = round(BEAT[n]['start'] - 0.15, 3)
K['cut1'] = 0.0; K['cut10'] = round(BEAT[9]['start'] + BEAT[9]['duration'] + 0.30, 3)
# các cắt con (nhịp 2b, 3b, 4 nhịp con, 5c, 6b, 6c, 7c) — chốt theo lời (xem TREATMENT mục 5)
K.update({'cut2b': 12.10, 'cut3b': 19.30, 'cut5c': 37.90, 'cut6b': 44.40, 'cut6c': 48.80, 'cut7c': round(K['b7_demo'] - 0.15, 3), 'b4_r2': 29.50, 'b4_note': 28.50})
OUT = BEAT[10]; HOLD = 0.57; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 85.2, DUR
SIL = [[54.10, 54.65], [72.75, 73.20]]   # lời đọc nghỉ thật (silencedetect −38 dB, ≥ 0,25 s): trước nhịp 7 (54,04–54,73) · trước nhịp 8 ý kiến (72,71–73,23)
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
# (nhịp, chỉ số từ bắt đầu cụm, chuỗi con Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'hai', 'Hai user giả định,|alice và bob,'), (1, 7, 'dùng', 'dùng chung một password.|Nếu database lưu plain text,'), (1, 15, 'ai', 'ai đọc được database hay|bản sao của nó'), (1, 24, 'là', 'là thấy password dùng|được ngay.'),
 (2, 0, 'owasp', 'OWASP viết rõ: password|không bao giờ nên'), (2, 8, 'lưu', 'lưu dạng plain text.'), (2, 12, 'ist', 'NIST thì yêu cầu lưu dạng|salted và hashed.'),
 (3, 0, 'nếu', 'NIST còn nhắc: password|lộ ở một site'), (3, 9, 'có', 'có thể bị thử ở site khác,|nên dùng password khác nhau'), (3, 21, 'cho', 'cho từng dịch vụ|rất quan trọng.'),
 (4, 0, 'cách', 'Cách đúng là lưu hash.'), (4, 5, 'hash', 'Hash đi một chiều, không giải|ngược ra password.'), (4, 14, 'lúc', 'Lúc đăng nhập, hệ thống hash|password vừa nhập'), (4, 23, 'rồi', 'rồi so với hash đã lưu.'),
 (5, 0, 'nhưng', 'Nhưng hash nhanh như SHA-256|thuần không hợp,'), (5, 8, 'vì', 'vì cho phép kẻ tấn công|đoán thật nhiều lần'), (5, 18, 'trong', 'trong thời gian ngắn.'), (5, 22, 'cần', 'Cần hàm hash password|chậm có chủ đích.'),
 (6, 0, 'thứ', 'Thứ hai là salt:'), (6, 4, 'giá', 'giá trị ngẫu nhiên, riêng|cho từng password.'), (6, 12, 'trong', 'Trong demo, alice và bob|cùng password'), (6, 19, 'nhưng', 'nhưng salt khác nên hash khác.'), (6, 25, 'salty', 'Salt không phải bí mật, nó|được lưu cùng hash,'), (6, 35, 'và', 'và lúc đăng nhập hệ thống|lấy salt đã lưu để hash lại.'),
 (7, 0, 'thao', 'Theo trang OWASP hiện hành,'), (7, 5, 'ưu', 'ưu tiên Argon2id.'), (7, 8, 'không', 'Không có thì scrypt.|bcrypt cho hệ thống cũ,'), (7, 17, 'fbkdf2', 'PBKDF2 khi cần FIPS.'), (7, 21, 'demo', 'Demo dùng PBKDF2'), (7, 24, 'vì', 'vì nó có sẵn trong thư viện|chuẩn của Python,'), (7, 34, 'còn', 'còn Argon2id thì không.'), (7, 38, 'không', 'Không phải vì PBKDF2|tốt nhất.'),
 (8, 0, 'theo', 'Theo mình, đừng tự chế:'), (8, 5, 'dùng', 'dùng thư viện hay|framework có sẵn.'),
 (9, 0, 'tóm', 'Tóm lại: không lưu|plain text.'), (9, 5, 'lưu', 'Lưu hash chậm, có salt riêng|cho từng password.'),
]
GLUE = ['plain text', 'SHA-256', 'Argon2id', 'PBKDF2', 'hash chậm', 'alice và bob', 'salt riêng', 'database', 'Theo mình', 'thư viện']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    last = q + 1 == len(cues) or cues[q + 1]['beat'] != c['beat']
    c['t1'] = round(min(nxt - 0.04, BEAT[c['beat']]['start'] + BEAT[c['beat']]['duration'] + 0.25) if last else nxt - 0.04, 3)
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': True})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues)[:4]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
