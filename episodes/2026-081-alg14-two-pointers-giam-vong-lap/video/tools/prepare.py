"""prepare.py — ALG-14 (ascii-crt): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (78,22 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số token Whisper, token nghe được — ASSERT, so không phân biệt hoa/thường và dấu câu).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s (mục tiêu ≥ 1,5 s), NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
  sil = hai khoảng lặng thật (nhạc + foley = 0) đặt đúng hai chỗ lời đọc nghỉ (ffmpeg silencedetect −38 dB, d ≥ 0,28 s)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 78.22 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.4; NB = ' '
nz = lambda s: ''.join(ch for ch in unicodedata.normalize('NFC', s).lower() if ch not in '.,;:!?')
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số token Whisper, token)
 'b1_khong': (1, 7, 'không'), 'b1_xet': (1, 19, 'xét'), 'b1_499': (1, 21, '499'), 'b1_cap': (1, 23, 'cặp.'), 'b1_chi': (1, 27, 'chỉ'), 'b1_999': (1, 29, '999'), 'b1_buoc': (1, 30, 'bước.'), 'b1_day': (1, 31, 'Đây'), 'b1_gia': (1, 38, 'giả'),
 'b2_vong': (2, 3, 'vòng'), 'b2_thu': (2, 7, 'thử'), 'b2_cap9': (2, 9, 'cặp,'), 'b2_noi': (2, 10, 'nơi'), 'b2_cap17': (2, 17, 'cặp,'), 'b2_tang': (2, 18, 'tăng'), 'b2_n2': (2, 20, 'nơi'), 'b2_pp': (2, 22, 'phương.'),
 'b3_y': (3, 3, 'y'), 'b3_day': (3, 8, 'dây'), 'b3_cong': (3, 11, 'cộng'), 'b3_tong': (3, 19, 'tầng'), 'b3_nho': (3, 24, 'Nhỏ'), 'b3_tien': (3, 28, 'tiến'), 'b3_lon': (3, 31, 'lớn'), 'b3_lui': (3, 35, 'lùi'),
 'b4_n1': (4, 1, '1,'), 'b4_n3': (4, 2, '3,'), 'b4_n4': (4, 3, '4,'), 'b4_n6': (4, 4, '6,'), 'b4_n8': (4, 5, '8,'), 'b4_n11': (4, 6, '11,'), 'b4_n15': (4, 7, '15,'), 'b4_tgt': (4, 8, 'target'), 'b4_10': (4, 9, '10.'), 'b4_chi': (4, 10, 'Chỉ'), 'b4_ra': (4, 15, 'ra'), 'b4_trong': (4, 19, 'trong'), 'b4_vong': (4, 21, 'vòng'), 'b4_12': (4, 27, '12'),
 'b5_gia': (5, 11, 'giả'), 'b5_1': (5, 13, '1'), 'b5_8': (5, 15, '8'), 'b5_10': (5, 19, '10,'), 'b5_thi': (5, 20, 'thì'), 'b5_giua': (5, 29, 'giữa'), 'b5_von': (5, 33, 'vốn'), 'b5_nen': (5, 42, 'nên'), 'b5_bo': (5, 43, 'bỏ'), 'b5_dap': (5, 48, 'đáp'),
 'b6_mang': (6, 2, 'mảng'), 'b6_n1': (6, 8, '1,'), 'b6_n3': (6, 9, '3,'), 'b6_n4': (6, 10, '4,'), 'b6_n8': (6, 11, '8,'), 'b6_n6': (6, 12, '6'), 'b6_tgt': (6, 14, 'target'), 'b6_12': (6, 15, '12'), 'b6_co': (6, 16, 'có'), 'b6_4': (6, 17, '4'), 'b6_8': (6, 19, '8'), 'b6_nhung': (6, 20, 'nhưng'), 'b6_bao': (6, 24, 'báo'), 'b6_co2': (6, 26, 'có.'), 'b6_sap': (6, 27, 'Sắp'), 'b6_tim': (6, 31, 'tìm'),
 'b7_sap': (7, 5, 'sắp'), 'b7_ton': (7, 8, 'tốn'), 'b7_phan': (7, 15, 'Phần'), 'b7_nen': (7, 21, 'nên'), 'b7_van': (7, 30, 'vẫn'), 'b7_n2': (7, 33, 'ô'), 'b7_khi': (7, 38, 'khi'),
 'b8_tom': (8, 0, 'Tóm'), 'b8_du': (8, 13, 'dữ'), 'b8_moi': (8, 18, 'mỗi'), 'b8_loai': (8, 20, 'loại'), 'b8_khong': (8, 29, 'Không'),
 'b9_follow': (9, 0, 'Follow'), 'b9_kenh': (9, 1, 'kênh'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert nz(got) == nz(w), f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 79.42
SIL = [[54.47, 54.90], [72.22, 72.64]]   # lời đọc nghỉ thật: sau "báo không có." (nhịp 6) · sau "mất đáp án." (nhịp 8)
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'dur': DUR, 'end': DUR})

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

# (nhịp, chỉ số token bắt đầu cụm, token, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Mà', 'Mảng 1.000 số đã sắp xếp,'), (1, 7, 'không', 'không có cặp nào đạt|tổng target.'), (1, 14, 'Hai', 'Hai vòng lặp lồng nhau|xét hết 499.500 cặp.'), (1, 24, 'Hai', 'Hai con trỏ chỉ cần|999 bước.'), (1, 31, 'Đây', 'Đây là số đếm trên|ví dụ giả định.'),
 (2, 0, 'Cách', 'Cách thẳng: hai vòng for|lồng nhau, thử mọi cặp.'), (2, 10, 'nơi', 'n(n-1)/2 cặp, tăng theo|n bình phương.'),
 (3, 0, 'Hai', 'Hai con trỏ: i đứng ở đầu|mảng, j ở cuối.'), (3, 11, 'cộng', 'Cộng a[i] với a[j]. Tổng|bằng target thì xong.'), (3, 24, 'Nhỏ', 'Nhỏ hơn thì i tiến một bước,|lớn hơn thì j lùi một bước.'),
 (4, 0, 'Mạng', 'Mảng 1, 3, 4, 6, 8, 11, 15,|target 10.'), (4, 10, 'chỉ', 'Chỉ 6 lần cộng là ra|4 cộng 6,'), (4, 19, 'trong', 'trong khi vòng lồng nhau|phải xét tới 12 cặp.'),
 (5, 0, 'Vì', 'Vì sao bỏ qua được các cặp?'), (5, 7, 'Vì', 'Vì mảng tăng dần. Giả sử|1 cộng 8 đã nhỏ hơn 10.'), (5, 20, 'thì', 'Thì 1 cộng bất kỳ số nào|còn lại giữa i và j,'), (5, 33, 'vốn', 'vốn không lớn hơn 8,|cũng nhỏ hơn 10.'), (5, 42, 'nên', 'Nên bỏ 1 không làm|mất đáp án.'),
 (6, 0, 'Điều', 'Điều kiện: mảng phải|đã sắp xếp.'), (6, 7, 'Với', 'Với 1, 3, 4, 8, 6 và|target 12,'), (6, 16, 'có', 'có 4 cộng 8, nhưng|hai con trỏ báo không có.'), (6, 27, 'Sắp', 'Sắp xếp trước thì tìm ra.'),
 (7, 0, 'Nếu', 'Nếu chưa sắp xếp, phải|sắp xếp trước,'), (7, 8, 'tốn', 'tốn O(n log n).'), (7, 15, 'Phần', 'Phần quét là O(n), nên tổng|là O(n log n),'), (7, 30, 'vẫn', 'vẫn nhanh hơn O(n^2)|khi n lớn.'),
 (8, 0, 'Tóm', 'Tóm lại, ở bài tìm cặp,'), (8, 6, 'hai', 'hai con trỏ giảm vòng lặp|nhờ dữ liệu có thứ tự,'), (8, 18, 'mỗi', 'mỗi bước loại một phần tử|mà không mất đáp án.'), (8, 29, 'Không', 'Không có thứ tự thì lập|luận này không còn đúng.'),
]
GLUE = ['1.000', '499.500 cặp', '999 bước', 'n(n-1)/2', 'n bình phương', 'O(n log n)', 'O(n^2)', 'target 10', 'target 12', 'a[i]', 'a[j]', '6 lần cộng', '4 cộng 6', '4 cộng 8', '12 cặp', '1 cộng 8', 'hơn 10', 'hơn 8', 'bỏ 1', 'khi n lớn', 'tổng target', 'một bước', 'i và j', 'Hai con trỏ', 'hai con trỏ']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert nz(got) == nz(w), f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[9]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 9, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
