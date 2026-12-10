"""prepare.py — IT-15 (iso-infographic): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 79,62 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s (mục tiêu 1,5–1,8 s), NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
  sil = ba khoảng lặng thật (nhạc + foley = 0) đặt đúng ba chỗ lời đọc nghỉ (ffmpeg silencedetect −38 dB)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 79.62 and len(VO['beats']) == 11, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.4; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_khoa': (1, 3, 'khóa'), 'b1_cho': (1, 7, 'chờ'), 'b1_nhau': (1, 8, 'nhau.'), 'b1_gia': (1, 13, 'giả'),
 'b2_A': (2, 1, 'A'), 'b2_giu1': (2, 2, 'giữ'), 'b2_cho2': (2, 6, 'chờ'), 'b2_B': (2, 10, 'B'), 'b2_giuB': (2, 11, 'giữ'), 'b2_choB': (2, 15, 'chờ'), 'b2_khong': (2, 18, 'Không'), 'b2_ditiep': (2, 25, 'đi'), 'b2_dl': (2, 29, 'deadlock.'),
 'b3_cof': (3, 9, 'Kaufman'), 'b3_1971': (3, 14, '1971,'), 'b3_ostep': (3, 17, 'OSTEP,'), 'b3_4': (3, 21, '4'),
 'b4_1': (4, 0, '1.'), 'b4_mut': (4, 1, 'Mutual'), 'b4_2': (4, 10, '2.'), 'b4_3': (4, 21, '3.'), 'b4_4': (4, 32, '4.'), 'b4_circ': (4, 33, 'Circular'), 'b4_tron': (4, 41, 'tròn.'),
 'b5_dl': (5, 4, 'deadlock'), 'b5_xay': (5, 7, 'xảy'),
 'b6_moi': (6, 0, 'Mỗi'), 'b6_time': (6, 7, 'time'), 'b6_A': (6, 11, 'A'), 'b6_B': (6, 18, 'B'), 'b6_slip': (6, 27, 'slip'), 'b6_vi': (6, 39, 'vì'),
 'b7_hetgio': (7, 4, 'header'), 'b7_to1': (7, 6, 'Timeout'), 'b7_to2': (7, 10, 'Timeout'), 'b7_thoat': (7, 19, 'thoát'),
 'b8_B': (8, 3, 'B'), 'b8_1': (8, 7, 'một'), 'b8_2': (8, 11, 'khóa'), 'b8_moi': (8, 14, 'mọi'), 'b8_vong': (8, 22, 'vòng'), 'b8_mat': (8, 26, 'mất'), 'b8_ca': (8, 28, 'cả'),
 'b9_pha': (9, 2, 'phá'), 'b9_circ': (9, 5, 'CircularWidth.'), 'b9_ostep': (9, 6, 'Psychostep'), 'b9_thutu': (9, 18, 'thứ'), 'b9_quy': (9, 23, 'quy'), 'b9_ai': (9, 25, 'ai'), 'b9_dl': (9, 33, 'deadlock.'),
 'b10_du': (10, 4, 'đủ'), 'b10_pha': (10, 9, 'phá'), 'b10_tranh': (10, 14, 'tránh'),
 'b11_follow': (11, 0, 'Follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[11]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 80.82, DUR
SIL = [[round(BEAT[4]['start'] + BEAT[4]['duration'], 2), BEAT[5]['start']], [round(BEAT[6]['start'] + BEAT[6]['duration'], 2), BEAT[7]['start']], [round(BEAT[7]['start'] + BEAT[7]['duration'], 2), BEAT[8]['start']]]
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'tts0': OUT['start']})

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

# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper, văn bản; "|" = xuống dòng, dt = dịch mốc bắt đầu)
CUES = [
 (1, 0, 'Hai', 'Hai luồng, hai khoá,|và cả hai chờ nhau.', 0), (1, 9, 'Đây', 'Đây là tình huống|giả định.', -0.2),
 (2, 0, 'Luồng', 'Luồng A giữ khoá 1 và|chờ khoá 2.', 0), (2, 9, 'Luồng', 'Luồng B giữ khoá 2 và|chờ khoá 1.', 0), (2, 18, 'Không', 'Không ai nhả khoá, nên không|ai đi tiếp. Đó là deadlock.', 0),
 (3, 0, 'Nhưng', 'Nhưng có khoá chưa chắc|đã có deadlock.', 0), (3, 8, 'theo', 'Theo Coffman và cộng sự|năm 1971, qua sách OSTEP,', 0), (3, 18, 'Deadlock', 'deadlock cần đủ 4 điều kiện|cùng lúc.', 0),
 (4, 0, '1.', 'Một, mutual exclusion: mỗi|khoá chỉ một luồng được giữ.', 0), (4, 10, '2.', 'Hai, hold and wait: vừa giữ|khoá, vừa chờ khoá khác.', 0), (4, 21, '3.', 'Ba, no preemption: không thể|giật khoá khỏi luồng đang giữ.', 0), (4, 32, '4.', 'Bốn, circular wait: các luồng|chờ nhau thành vòng tròn.', 0),
 (5, 0, 'Thiếu', 'Thiếu một điều kiện, deadlock|không thể xảy ra.', 0),
 (6, 0, 'Mỗi', 'Xem trong Python. Mỗi luồng|lấy khoá thứ hai với', 0), (6, 7, 'time', 'timeout 1 giây.', 0), (6, 11, 'A', 'A lấy khoá 1 rồi khoá 2,', 0), (6, 18, 'B', 'B lấy khoá 2 rồi khoá 1.', 0), (6, 25, None, 'Mình thêm sleep 0.1 giây để|hai luồng xen kẽ đúng lúc,', 0), (6, 39, 'vì', 'vì deadlock không xảy ra|mỗi lần chạy.', 0),
 (7, 0, 'Kết', 'Kết quả: cả hai hết giờ do|timeout của ví dụ.', 0), (7, 10, 'Timeout', 'Timeout không sửa deadlock,', -0.1), (7, 14, None, 'nó chỉ giúp chương trình|thoát khỏi chờ vô hạn.', 0),
 (8, 0, 'Cách', 'Cách sửa: cho B cũng lấy|khoá 1 trước, rồi mới khoá 2.', 0), (8, 13, None, 'Khi mọi luồng lấy khoá cùng|một thứ tự, vòng tròn chờ', 0), (8, 25, None, 'biến mất, và cả hai lấy được|đủ hai khoá.', 0),
 (9, 0, 'Cách', 'Cách này phá điều kiện|circular wait.', 0), (9, 6, 'Psychostep', 'Sách OSTEP nói đây có lẽ là|kỹ thuật thực dụng nhất.', 0), (9, 17, None, 'Nhưng thứ tự khoá chỉ là|quy ước,', 0), (9, 25, 'ai', 'ai lờ nó thì vẫn có thể bị|deadlock.', 0),
 (10, 0, 'Nhớ', 'Nhớ nhé: deadlock cần đủ|4 điều kiện,', 0), (10, 8, None, 'và phá một điều kiện|là tránh được.', 0),
]
GLUE = ['1 giây', '0.1 giây', '4 điều kiện', 'khoá 1', 'khoá 2', 'năm 1971', 'mutual exclusion', 'hold and wait', 'no preemption', 'circular wait', 'timeout của', 'thoát khỏi', 'Coffman']
cues = []
for n, (beat, idx, w, text, dt) in enumerate(CUES):
    if w is not None:
        got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']) + dt, 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[11]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat and gph not in c['text']: print('  (ngắt dòng giữa cụm cố định, bỏ qua kiểm:', gph, '|', c['text'], ')')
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 11, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
