"""prepare.py — IT-16 (microgame): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 69,0 s), ../words.json (mốc từng từ, Whisper medium)
  A = mốc gắn vào TỪ (nhịp, chỉ số từ, chữ Whisper nghe được — ASSERT). cues = phụ đề ≤ 2 dòng × 30 ký tự (mọi cụm ≤ 30), ≥ 1,5 s, NFC, split(' '), cụm cố định không ngắt (GLUE)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 69.0 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, cues, SIL'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '; LEAD = 0.12
LEADS = {(2, 14): 0.06, (5, 5): 0.0, (5, 21): 0.04}   # cụm sau bắt đầu muộn hơn một chút để cụm trước đủ ≥ 1,5 s (không lệch lời quá 0,12 s)
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {
 'b1_phong': (1, 1, 'phòng'), 'b1_nguoi1': (1, 7, 'người,'), 'b1_may': (1, 9, 'máy'), 'b1_nguoi3': (1, 18, 'người.'), 'b1_gia': (1, 22, 'giả'), 'b1_mutex': (1, 31, 'Mutex'), 'b1_sem': (1, 33, 'Semaphore.'),
 'b2_mutex': (2, 0, 'Mutex'), 'b2_khi': (2, 7, 'Khi'), 'b2_vung': (2, 12, 'vùng'), 'b2_tuc': (2, 14, 'tức'), 'b2_chi': (2, 17, 'chỉ'), 'b2_cac': (2, 22, 'các'), 'b2_chan': (2, 26, 'chặn'),
 'b3_luong': (3, 5, 'luôn'), 'b3_khoa': (3, 7, 'khóa'), 'b3_chu': (3, 10, 'chủ'), 'b3_khac': (3, 13, 'luôn'), 'b3_mo': (3, 15, 'mở'), 'b3_kxd': (3, 20, 'không'), 'b3_dinh': (3, 22, 'định'), 'b3_loi': (3, 25, 'lỗi'), 'b3_tuy': (3, 26, 'tùy'),
 'b4_bon': (4, 2, 'bốn'), 'b4_lock': (4, 11, 'QuickLog.'), 'b4_moi': (4, 12, 'Mỗi'), 'b4_chi': (4, 14, 'chỉ'), 'b4_ket': (4, 18, 'kết'), 'b4_400': (4, 21, '400'),
 'b5_dem': (5, 4, 'đếm,'), 'b5_acq': (5, 6, 'Acquire'), 'b5_giam': (5, 9, 'giảm,'), 'b5_rel': (5, 11, 'Release'), 'b5_tang': (5, 14, 'tăng,'), 'b5_ve': (5, 15, 'về'), 'b5_acq2': (5, 18, 'Acquire'), 'b5_cho': (5, 20, 'chờ,'), 'b5_sem3': (5, 21, 'Semaphore'), 'b5_3': (5, 26, '3'), 'b5_choo': (5, 27, 'chỗ.'),
 'b6_8': (6, 1, '8'), 'b6_3': (6, 4, '3'), 'b6_gia': (6, 7, 'giả'), 'b6_do': (6, 9, 'đo'), 'b6_dinh': (6, 17, 'đỉnh'), 'b6_3b': (6, 19, '3,'), 'b6_khong': (6, 20, 'không'),
 'b7_gh': (7, 4, 'giới'), 'b7_tai': (7, 8, 'tài'), 'b7_kn': (7, 18, 'kết'), 'b7_db': (7, 21, 'database'),
 'b8_nhiphan': (8, 1, 'nghị'), 'b8_khoitao': (8, 3, 'khởi'), 'b8_dung': (8, 7, 'dùng'), 'b8_nhung': (8, 11, 'nhưng'), 'b8_thuong': (8, 12, 'thường'), 'b8_lock': (8, 19, 'lock'), 'b8_nen': (8, 25, 'nên'), 'b8_tuy': (8, 33, 'tùy'),
 'b9_mutex': (9, 2, 'mutex'), 'b9_sem': (9, 7, 'semaphore'), 'b9_chu': (9, 14, 'chủ'), 'b9_doc': (9, 21, 'đọc'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3)
SIL = [[26.41, 26.90], [48.92, 49.46], [58.32, 58.80]]   # lời đọc nghỉ thật (silencedetect −38 dB): trước "kết quả đúng 400000" · trước nhịp 8 (chủ sở hữu) · trước "Tóm lại"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR})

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

# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu −0,04 s (kể cả qua khe giữa hai nhịp). Cụm bắt đầu sớm LEAD giây trước từ đầu.
CUES = [
 (1, 0, 'Một', 'Một phòng họp, mỗi lần|chỉ 1 người.'), (1, 8, '3', '3 máy in dùng chung, mỗi lần|tối đa 3 người.'), (1, 19, 'Hai', 'Hai tình huống giả định|này cần hai công cụ khác nhau:'), (1, 31, 'Mutex', 'mutex và semaphore.'),
 (2, 0, 'Mutex', 'Mutex là khoá loại trừ|tương hỗ.'), (2, 7, 'Khi', 'Khi một luồng ở trong|vùng găng,'), (2, 14, 'tức', 'tức đoạn code chỉ 1 luồng|được chạy,'), (2, 22, 'các', 'các luồng khác bị chặn|ở ngoài.'),
 (3, 0, 'Với', 'Với mutex của POSIX,'), (3, 5, 'luôn', 'luồng nào khoá thì là|chủ sở hữu.'), (3, 13, 'luôn', 'Luồng khác mở khoá thì|hành vi không xác định,'), (3, 23, 'hoặc', 'hoặc báo lỗi, tuỳ loại.'),
 (4, 0, 'Trong', None), (4, 11, 'QuickLog.', 'with lock. Mỗi lúc chỉ|1 luồng vào,'), (4, 18, 'kết', 'kết quả đúng 400000.'),
 (5, 0, 'Semaphore', 'Semaphore là một bộ đếm.'), (5, 5, 'gọi', None), (5, 15, 'về', 'Về 0 thì acquire phải chờ.'), (5, 21, 'Semaphore', 'Semaphore 3 nghĩa là|có 3 chỗ.'),
 (6, 0, 'Giờ', 'Giờ 8 luồng giành 3 máy in|giả định. Đo lại thì'), (6, 12, 'số', 'số luồng dùng cùng lúc|đỉnh là 3, không vượt.'),
 (7, 0, 'Nên', 'Nên semaphore hợp để giới|hạn đồng thời.'), (7, 8, 'tài', 'Tài liệu của Python nêu|ví dụ giới hạn số'), (7, 18, 'kết', 'kết nối tới|database server.'),
 (8, 0, 'Semaphore', 'Semaphore nhị phân, khởi tạo|bằng 1, dùng được như khoá.'), (8, 11, 'nhưng', 'Nhưng thường nó không có|chủ sở hữu.'), (8, 19, 'lock', 'Lock của Python|cũng không có.'), (8, 25, 'nên', 'Nên có chủ sở hữu hay không|là tuỳ thư viện.'),
 (9, 0, 'Tóm', 'Tóm lại, mutex cho|1 luồng vào.'), (9, 7, 'semaphore', 'Semaphore cho|tối đa N luồng vào.'), (9, 14, 'chủ', 'Chủ sở hữu có hay không thì|đọc tài liệu'), (9, 24, 'thư', 'thư viện bạn dùng.'),
]
CUES = [c if c[3] else ((4, 0, 'Trong', 'Trong Python, 4 luồng cùng|cộng một bộ đếm bên trong') if c[0] == 4 else (5, 5, 'gọi', 'Gọi acquire thì đếm giảm,|gọi release thì đếm tăng.')) for c in CUES]
GLUE = ['with lock', '400000', '3 máy in', 'tối đa 3', 'tối đa N', 'N luồng', '1 luồng', '1 người', '3 người', '3 chỗ', 'Semaphore 3', '8 luồng', '4 luồng', 'Về 0', 'chủ sở hữu', 'xác định', 'số luồng', 'dùng cùng lúc', 'thư viện', 'hoặc báo lỗi']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'] - LEADS.get((beat, idx), LEAD), BEAT[beat]['start'], 0.0), 3)   # kể cả cụm đầu nhịp: không hiện trước giọng quá LEAD (QA m6)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'] or c['text'].count('|') == 0, ('ngắt dòng giữa cụm cố định', gph, c['text'])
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
