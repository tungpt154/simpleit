"""prepare.py — ALG-04: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 72,98 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], outroWords[11], sil[[a,b],…] }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT; lệch thì báo để sửa bảng).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 72.98 and len(VO['beats']) == 11, 'vo.json đã đổi: kiểm lại chỉ số từ (bảng A) và mốc X'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '

def wt(beat, i):   # mốc bắt đầu từ i của nhịp; không sớm hơn đầu nhịp
    return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)

A = {   # tên: (nhịp, chỉ số từ, chữ Whisper nghe được)
 'b1_arr': (1, 10, 'Array'), 'b1_one': (1, 12, '1'), 'b1_ll0': (1, 14, 'Linklist'), 'b1_end': (1, 18, 'bước.'),
 'b2_doc': (2, 3, 'đọc,'), 'b2_dich': (2, 4, 'dịch'), 'b2_nhay': (2, 6, 'nhảy'), 'b2_gan': (2, 14, 'gán'), 'b2_do': (2, 17, 'đó'),
 'b3_array': (3, 0, 'Array'), 'b3_thang': (3, 9, 'thẳng'), 'b3_ll': (3, 14, 'link'), 'b3_tung': (3, 28, 'từng'), 'b3_nut': (3, 29, 'nút'),
 'b4_dich': (4, 6, 'dịch'), 'b4_vi': (4, 14, 'vị'), 'b4_dich2': (4, 19, 'dịch'),
 'b5_hai': (5, 3, 'hai'), 'b5_gan': (5, 5, 'gán'), 'b5_neu': (5, 6, 'nếu'), 'b5_o1': (5, 16, 'ô'), 'b5_khong': (5, 19, 'không'),
 'b6_tim': (6, 6, 'tìm'), 'b6_buoc': (6, 9, 'bước'), 'b6_noi': (6, 13, 'nối,'), 'b6_re': (6, 14, 'rẻ'),
 'b7_nhung': (7, 8, 'những'), 'b7_giay': (7, 15, 'dây,'), 'b7_mot': (7, 16, 'một'),
 'b8_array': (8, 6, 'Array'), 'b8_999': (8, 8, '999'), 'b8_ll': (8, 12, 'linked'), 'b8_bu': (8, 15, 'một'), 'b8_con': (8, 17, 'còn'), 'b8_O': (8, 23, 'O'), 'b8_tb': (8, 26, 'tính'),
 'b9_can': (9, 8, 'cần'), 'b9_deque': (9, 16, 'dùng'), 'b9_bin': (9, 18, 'Binary'),
 'b10_lay': (10, 9, 'lấy'), 'b10_xoa': (10, 14, 'xóa'), 'b10_da': (10, 18, 'đã'), 'b10_moi': (10, 21, 'mỗi'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ đã lệch, sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[11]; HOLD = 1.14; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 74.12

# mốc theo bản dựng (giây tuyệt đối). Trượt dọc bàn (hop) = 0,46 s, bắt đầu ở khoảng nghỉ trước nhịp kế; H5 và H7 bắt đầu SAU lặng thật.
X = {
 'H1_0': 5.88, 'H2_0': 13.06, 'H3_0': 20.40, 'H4_0': 26.14, 'H5_0': 32.14, 'H6_0': 39.22, 'H7_0': 45.94, 'H8_0': 54.70, 'H9_0': 63.00, 'H10_0': 70.00,
 'pull0': 71.60, 'pull1': 73.40,
 'b2_lbl': 6.50,
 'b3_tung2': round(K['b3_nut'] + .10, 3),
 'b4_sh0': 21.90, 'b4_new': K['b4_vi'], 'b4_src': 25.00,
 'b6_a0': 32.70, 'b6_a1': 33.15,
 'b7_hai': 39.40,
 'b9_py': 54.88,
 'trio0': 70.36, 'tts0': 72.00,
 'sil1_a': round(BEAT[5]['start'] + BEAT[5]['duration'], 3), 'sil1_b': BEAT[6]['start'],
 'sil2_a': round(BEAT[7]['start'] + BEAT[7]['duration'], 3), 'sil2_b': BEAT[8]['start'],
}
for i in range(1, 11): X[f'H{i}_1'] = round(X[f'H{i}_0'] + .46, 3)
K.update({k_: round(v, 3) for k_, v in X.items()}); K.update({'dur': DUR, 'end': DUR})
assert K['sil1_b'] == K['H5_0'] and K['sil2_b'] == K['H7_0']
for a, b in [('b2_doc', 'b2_dich'), ('b2_dich', 'b2_nhay'), ('b3_ll', 'b3_tung2'), ('b6_a0', 'b6_a1'), ('b6_a1', 'b6_tim'), ('b6_tim', 'b6_buoc'), ('b8_array', 'b8_999'), ('b8_999', 'b8_ll'), ('b8_ll', 'b8_bu'), ('b5_hai', 'b5_gan')]:
    assert K[a] < K[b], (a, b)
assert K['b1_ll0'] + .1 < K['b1_end'] and K['b4_sh0'] + .6 < K['b4_new'] and K['pull1'] < DUR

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

# phụ đề: (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper mong đợi, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, '1', '1.000.000 phần tử, lấy|phần tử thứ 900.000.'), (1, 10, 'Array', 'Array mất 1 bước. Linked list|mất 900.000 bước.'),
 (2, 0, 'Một', '1 bước là đọc, dịch hay nhảy|qua một phần tử,'), (2, 11, 'hoặc', 'hoặc một phép gán con trỏ.'), (2, 17, 'đó', 'Đó là số thao tác do code|đếm, không phải giây.'),
 (3, 0, 'Array', 'Array là dãy ô đánh chỉ số,'), (3, 7, 'nên', 'nên đi thẳng tới ô thứ i.'), (3, 14, 'link', 'Linked list chỉ có con trỏ|next, nên code này phải'), (3, 25, 'đi', 'đi từ đầu, từng nút một.'),
 (4, 0, 'Chén', 'Chèn vào giữa array thì phải|dịch các phần tử phía sau.'), (4, 12, 'Chén', 'Chèn tại vị trí 500.000|là dịch 500.000 phần tử.'),
 (5, 0, 'Linklist', 'Linked list chỉ cần 2|phép gán,'), (5, 6, 'nếu', 'nếu đã có sẵn nút đứng trước.'), (5, 13, 'khi', 'Khi đó là O(1),|không phụ thuộc n.'),
 (6, 0, 'Chưa', 'Chưa có nút thì phải đi tìm:|499.999 bước nhảy,'), (6, 11, 'rồi', 'rồi mới nối. Rẻ ở chỗ nối,|đắt ở chỗ tìm.'),
 (7, 0, 'Hai', 'Hai bên gần bằng nhau|về số bước,'), (7, 8, 'những', 'nhưng đừng suy ra bằng nhau|về giây.'), (7, 16, 'một', 'Một bước dịch và một bước|nhảy con trỏ không cùng giá.'),
 (8, 0, 'Xóa', 'Xoá phần tử đầu thì khác:'), (8, 6, 'Array', 'array dịch 999.999 phần tử,|linked list chỉ 1 bước.'), (8, 17, 'còn', 'Còn thêm vào cuối array|là O(1) tính trung bình.'),
 (9, 0, 'Python', 'Python list là array,|không phải linked list.'), (9, 8, 'cần', 'Cần thêm bớt ở 2 đầu thì|nên dùng deque. Binary search'), (9, 20, 'ở', 'ở tập trước cũng cần truy cập|theo chỉ số nhanh.'),
 (10, 0, 'Vậy', 'Vậy hãy chọn theo thao tác|chính của bạn:'), (10, 9, 'lấy', 'lấy theo chỉ số, hay xoá|ở đầu, hay đã có nút.'), (10, 21, 'mỗi', 'Mỗi cái hợp với một|kiểu việc.'),
]
GLUE = ['1.000.000', '900.000', '500.000', '499.999', '999.999', 'O(1)', 'linked list', 'Linked list', 'Binary search']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[11]['start']
    c['t1'] = round(nxt - 0.04, 3)
cues[0]['t0'] = 0.0
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if ' ' in gph and gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
    for gph in GLUE: c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    L = c['text'].split('\n'); assert len(L) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in L), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, round(c['t1'] - c['t0'], 3))
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 11, 'burn': False})
OUTW = []
for i, w in enumerate(WORDS[11]['words']):
    t = max(w['t0'], OUT['start'] + .1); t = max(t, (OUTW[-1] + .12) if OUTW else 0); OUTW.append(round(t, 3))
assert len(OUTW) == 11 and OUTW[-1] < K['pull1']
json.dump({'outroWords': OUTW, 'dur': DUR, 'K': K, 'cues': cues, 'sil': [[K['sil1_a'], K['sil1_b']], [K['sil2_a'], K['sil2_b']]], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {K['sil1_a']}–{K['sil1_b']}, {K['sil2_a']}–{K['sil2_b']}")
