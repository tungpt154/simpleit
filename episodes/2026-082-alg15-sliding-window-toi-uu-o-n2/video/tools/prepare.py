"""prepare.py — ALG-15 (marker-paper): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 72,61 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT, Whisper nghe sai nhiều từ tiếng Việt nên chữ ở đây là chữ nghe được).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,3 s (mục tiêu 1,5), NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 72.61 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '; LEAD = 0.06

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper nghe được)
 'b1_100': (1, 1, '100'), 'b1_50': (1, 9, '50'), 'b1_lai': (1, 14, 'tính'), 'b1_25': (1, 19, '2'), 'b1_cong': (1, 24, 'cộng'), 'b1_chua': (1, 30, 'chưa'), 'b1_150': (1, 32, '150'), 'b1_vd': (1, 37, 'đều'),
 'b2_6': (2, 3, '6'), 'b2_3': (2, 9, '3'), 'b2_4': (2, 14, '4'), 'b2_lon': (2, 17, 'lớn'), 'b2_9': (2, 20, '9,'), 'b2_thang': (2, 21, 'cách'), 'b2_cong': (2, 27, 'cộng'),
 'b3_chung': (3, 6, 'trung'), 'b3_truot': (3, 11, 'trượt'), 'b3_them': (3, 15, 'thêm'), 'b3_mat': (3, 21, 'mất'), 'b3_vay': (3, 26, 'Vậy'), 'b3_cong': (3, 30, 'cộng'), 'b3_tru': (3, 33, 'chứ'),
 'b4_dong': (4, 1, 'cốt'), 'b4_tai': (4, 6, 'Tài'), 'b4_ten': (4, 15, 'tên'),
 'b5_nk': (5, 3, 'owner'), 'b5_n2': (5, 6, 'chỉ'), 'b5_nua': (5, 17, 'như'), 'b5_truot': (5, 26, 'cửa'), 'b5_sau': (5, 29, 'sau'), 'b5_hai': (5, 33, 'mỗi'), 'b5_kphu': (5, 37, 'không'), 'b5_tong': (5, 41, 'tổng'),
 'b6_nho': (6, 1, 'nhỏ'), 'b6_6': (6, 6, '6'), 'b6_ca': (6, 10, 'cả'), 'b6_loi': (6, 16, 'lợi'),
 'b7_cong': (7, 1, 'cộng'), 'b7_doan': (7, 11, 'đoạn'), 'b7_dai': (7, 14, 'độ'), 'b7_gia': (7, 18, 'và'), 'b7_nhu': (7, 28, 'như'), 'b7_am': (7, 33, 'Số'), 'b7_on': (7, 36, 'ổn.'), 'b7_con': (7, 37, 'Còn'), 'b7_mach': (7, 38, 'Max'),
 'b7_khi': (7, 46, 'Khi'), 'b7_chi': (7, 52, 'chỉ'), 'b7_bai': (7, 61, 'Bài'),
 'b8_dung': (8, 2, 'đừng'), 'b8_chi': (8, 11, 'chỉ'), 'b8_khi': (8, 17, 'khi'), 'b8_phep': (8, 21, 'phép.'),
 'b9_follow': (9, 0, 'Follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
K['b7_on_end'] = round(WORDS[7]['words'][36]['t1'], 3)
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 73.81
# hai khoảng lặng thật: lời đọc nghỉ ở "…vẫn ổn. | Còn max…" (peel 7a→7b) và giữa nhịp 7 → 8 (peel sang tờ chốt)
SIL = [[56.60, 57.05], [63.76, 64.20]]   # lời đọc nghỉ thật (ffmpeg silencedetect −38 dB: 56,568–57,075 và 63,734–64,224)
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'dur': DUR, 'end': DUR, 'tts0': round(OUT['start'] + 0.2, 2),
          'peel7b': 56.83})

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

# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Mằng', 'Mảng 100.000 số. Tìm tổng|lớn nhất của 50.000 số'), (1, 12, 'liền', 'liền nhau. Tính lại từng đoạn:|gần 2,5 tỉ phép cộng.'), (1, 24, 'cộng', 'Cộng số mới, trừ số cũ:|chưa tới 150 nghìn phép cộng,'), (1, 36, 'trừ,', 'trừ. Đều là ví dụ giả định.'),
 (2, 0, 'Ví', 'Ví dụ nhỏ: 6 số, mỗi cửa sổ|là 3 số liền nhau.'), (2, 13, 'có', 'Có 4 cửa sổ, lớn nhất là 9.'), (2, 21, 'cách', 'Cách thẳng: cửa sổ nào cũng|cộng lại từ đầu.'),
 (3, 0, 'Nhưng', 'Nhưng hai cửa sổ kề nhau|chung k trừ 1 số.'), (3, 11, 'trượt', 'Trượt một bước chỉ thêm một|số ở cuối và mất một số ở đầu.'), (3, 26, 'Vậy', 'Vậy đừng cộng lại: cộng|số mới, trừ số vừa rời đi.'),
 (4, 0, 'Trong', 'Trong code chỉ là một dòng.'), (4, 6, 'Tài', 'Tài liệu Python cũng có công|thức cùng ý,'), (4, 15, 'tên', 'tên moving_average.'),
 (5, 0, 'Tính', 'Tính lại là O(n·k), chỉ thành|O(n²) khi k tỉ lệ với n,'), (5, 17, 'như', 'như k cỡ nửa n ở ví dụ đầu.'), (5, 26, 'cửa', 'Cửa sổ trượt: sau cửa sổ đầu,|mỗi bước 2 phép,'), (5, 37, 'không', 'không phụ thuộc k:|tổng cỡ n.'),
 (6, 0, 'Mang', 'Mảng nhỏ thì chưa thấy lợi:'), (6, 6, '6', '6 số ở trên, cả hai cách|đều 8 phép.'), (6, 16, 'lợi', 'Lợi ích lộ ra khi n và k lớn.'),
 (7, 0, 'Cách', 'Cách cộng mới, trừ cũ dùng|được khi cửa sổ là đoạn'), (7, 12, 'liên', 'liên tiếp, độ dài cố định,'), (7, 18, 'và', 'và giá trị cập nhật được|bằng thêm rồi bỏ,'), (7, 28, 'như', 'như tổng hay trung bình.|Số âm vẫn ổn.'),
 (7, 37, 'Còn', 'Còn max của cửa sổ thì|không trừ được:'), (7, 46, 'Khi', 'khi số lớn nhất rời đi,'), (7, 52, 'chỉ', 'chỉ từ max cũ thì không biết|max mới. Bài đó cần cách khác.'),
 (8, 0, 'Tóm', 'Tóm lại: đừng tính lại phần|chung giữa hai cửa sổ.'), (8, 11, 'chỉ', 'Chỉ cập nhật phần thay đổi,|khi bài toán cho phép.'),
]
GLUE = ['100.000 số', '50.000 số', '2,5 tỉ', '150 nghìn', '6 số', '3 số', '4 cửa sổ', 'là 9', 'k trừ 1 số', '8 phép', '2 phép', 'O(n·k),', 'O(n²)', 'moving_average.', 'n và k', 'k lớn', 'max cũ', 'max mới', 'cỡ n.']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'] - LEAD, BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[9]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'] or gph.rstrip('.,') in c['text'], ('ngắt dòng giữa cụm cố định', gph, c['text'])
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
