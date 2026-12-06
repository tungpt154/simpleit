"""prepare.py — ALG-02: một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy:  python3 tools/prepare.py   (sau tools/align.py; không cần venv; cần ffmpeg để đo hai khoảng lặng)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, chữ hiển thị có số), ../words.json (mốc từng từ, Whisper), ../../pronunciation.tsv
Ra  : ../timeline.json { dur, bpm, s16, K{tên: giây}, cues[{t0,t1,text,burn}], sil[[a,b],…] }
  K    = mốc hành động. A = gắn vào TỪ trong lời đọc (nhịp, chỉ số từ trong words.json — kiểm lại theo vo.json v1.1, 74,36 s);
         O = gắn vào một mốc khác + độ lệch (đã đo trên storyboard); mọi mốc làm tròn về lưới móc kép 72 BPM (S16 = 0,2083 s = 5 khung 24 fps).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), NFC, split(' '). burn=false: chỉ vào .srt (outro).
"""
import csv, json, os, re, subprocess, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VOP = os.path.join(EP, 'assets', 'audio', 'vo.vi')
VO = json.load(open(os.path.join(VOP, 'vo.json')))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json')))}
LEX = {unicodedata.normalize('NFC', r['term']): r['tts'] for r in csv.DictReader((l for l in open(os.path.join(EP, 'pronunciation.tsv'), encoding='utf-8') if not l.startswith('#')), delimiter='\t')}
BPM = 72; S16 = 60 / BPM / 4
MAX = 30; MIN_HOLD = 1.8; HARD_MIN = 1.5
NB = '\u00a0'
GLUE = ['ít bước hơn', 'số bước', 'n đủ lớn', '3n² + 5n + 7', 'O(n log n)', 'tăng chậm hơn', 'hàm O(n²)', 'hàm O(n)', 'Big O', 'cận trên', 'tốc độ tăng',
        'số hạng nhỏ', 'thời gian thật', 'hằng số', 'bao nhiêu giây', 'n bằng 1000', 'n bằng 10', 'n nhỏ', 'hàm B', 'hàm A', 'n lớn']
assert VO['total'] == 74.36 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại chỉ số từ trong bảng A'


def wt(beat, i):
    """Mốc bắt đầu từ thứ i của nhịp (Whisper); không sớm hơn đầu nhịp."""
    b = WORDS[beat]
    return max(b['words'][i]['t0'], b['start'])


snap = lambda t: round(round(t / S16) * S16, 4)
# tên: (nhịp, chỉ số từ trong words.json, chữ Whisper mong đợi — assert để lần sau vo.json đổi thì báo)
A = {
 'b1_hamA': (1, 6, 'Hàm'), 'b1_On': (1, 14, 'ô'), 'b1_hamB': (1, 17, 'Hàm'), 'b1_On2': (1, 25, 'ô'), 'b1_voi': (1, 30, 'Với'), 'b1_10': (1, 33, '10,'), 'b1_hamnao': (1, 34, 'hàm'),
 'b2_dem': (2, 0, 'Đếm'), 'b2_1000': (2, 5, '1000'), 'b2_hamB': (2, 7, 'hàm'), 'b2_100': (2, 11, '100,'), 'b2_hamO': (2, 12, 'hàm'), 'b2_buoc': (2, 20, 'bước'),
 'b3_100': (3, 3, '100'), 'b3_bang': (3, 9, 'bằng'), 'b3_den': (3, 11, 'để'), 'b3_1000': (3, 14, '1000'), 'b3_B': (3, 16, 'B'), 'b3_10': (3, 20, '10'),
 'b4_big': (4, 1, 'Big'), 'b4_giay': (4, 13, 'dây.'), 'b4_motaso': (4, 14, 'Big'), 'b4_sobuoc': (4, 18, 'số'), 'b4_cantren': (4, 32, 'cận'),
 'b5_sohang': (5, 9, 'số'), 'b5_vidu': (5, 12, 'Ví'), 'b5_5n': (5, 18, '5n'), 'b5_7': (5, 20, '7'), 'b5_chi': (5, 21, 'chỉ'), 'b5_On': (5, 24, 'O'), 'b5_vi2': (5, 29, 'vì'), 'b5_nlon': (5, 33, 'n'),
 'b6_100': (6, 1, '100'), 'b6_On': (6, 9, 'ô'), 'b6_van': (6, 15, 'vẫn'), 'b6_hai': (6, 22, 'hai'),
 'b8_giay': (8, 4, 'giây,'), 'b8_do': (8, 6, 'đo'), 'b8_prof': (8, 11, 'Profiler.'), 'b8_bigO': (8, 12, 'Big'),
 'b9_do': (9, 5, 'đo'), 'b9_modo': (9, 8, 'đo'), 'b9_voi': (9, 14, 'Với'), 'b9_hamO': (9, 17, 'hàm'), 'b9_chua': (9, 21, 'chưa'), 'b9_ithon': (9, 25, 'hơn'), 'b9_nhung': (9, 32, 'Nhưng'), 'b9_du': (9, 35, 'đủ'),
 'o_kenh': (10, 1, 'kênh'), 'o_va': (10, 2, 'và'), 'o_an': (10, 3, 'ấn'), 'o_de': (10, 5, 'để'), 'o_khong': (10, 6, 'không'), 'o_lo': (10, 8, 'lỡ'), 'o_moi': (10, 10, 'mới.'),
}
for k, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']
    assert got == w, f'{k}: nhịp {b} từ {i} là {got!r}, mong {w!r} — chỉ số từ đã lệch, sửa bảng A'
K = {k: snap(wt(b, i)) for k, (b, i, _) in A.items()}
# nhịp 7: Whisper chỉ nghe 4/5 chữ "O" → mốc theo đường bao năng lượng 10 ms của beat_07.wav (ghi ở storyboard "Ghi chú nhịp 7")
K.update({'b7_o1': snap(49.38), 'b7_o2': snap(49.97), 'b7_o3': snap(50.42), 'b7_o4': snap(51.23), 'b7_o5': snap(52.39)})
for b in VO['beats']:
    K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUTRO = next(b for b in VO['beats'] if b.get('kind') == 'outro')
HOLD = 1.14                                               # giữ khung cuối sau outro (storyboard: ≈ 75,5 s)
DUR = round(OUTRO['start'] + OUTRO['duration'] + HOLD, 3)

# hai khoảng lặng thật = khoảng nghỉ tự nhiên của lời đọc (đo bằng ffmpeg silencedetect trên vo.vi.wav)
sd = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', os.path.join(VOP, 'vo.vi.wav'), '-af', 'silencedetect=noise=-45dB:d=0.5', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', sd)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', sd)]
pairs = list(zip(st, en))
pick = lambda lo, hi: next((round(a, 3), round(b, 3)) for a, b in pairs if lo <= a <= hi)
SIL = [pick(31.0, 32.0), pick(66.9, 67.3)]
assert abs(SIL[0][0] - 31.59) < .05 and abs(SIL[0][1] - 32.33) < .05 and abs(SIL[1][0] - 67.11) < .05 and abs(SIL[1][1] - 67.65) < .05, SIL
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1]})

# mốc hành động không gắn vào một từ cụ thể: lấy từ bảng nhịp storyboard.md, làm tròn về lưới móc kép (5 khung)
X = {
 'push0': 14.9, 'push1': 15.6, 'pull0': 16.9, 'pull1': 17.2,
 'rs1_0': 14.78, 'rs1_1': 15.2, 'rs2_0': 17.2, 'rs2_1': 18.4,
 'curveA0': 16.35, 'curveA1': 16.75, 'curveB1': 17.1, 'ringEq0': 15.55, 'ringEq1': 16.2, 'chipEq': 16.22, 'vline0': 15.5,
 'chipLess0': 12.28, 'chipTen': 18.92, 'bracket0': 18.6,
 'ped1_0': 20.0, 'ped1_1': 21.2, 'ped2_0': 29.4, 'ped2_1': 30.4, 'ped3_0': 38.8, 'ped3_1': 39.8, 'push6_0': 40.0, 'push6_1': 40.8, 'pull6_0': 44.5, 'pull6_1': 45.4,
 'ped4_0': 46.6, 'ped4_1': 47.6, 'ped5_0': 54.0, 'ped5_1': 55.0,
 'whip0': 59.9, 'whip1': 61.2, 'jcut': 59.3,
 'ringDo0': 61.0, 'ringDo1': 61.4, 'ans0': 61.5, 'ans1': 64.0, 'card0': 62.4, 'card1': 63.1, 'rs3_0': 62.9, 'rs3_1': 63.6,
 'noteA0': 64.0, 'hl0': 64.96, 'hl1': 66.2, 'lblAssume': 64.0, 'rs4_0': 67.68, 'rs4_1': 68.9, 'vline2': 68.3, 'noteB0': 69.0, 'ttsLbl': 74.0,
 'tipsil_a': 41.4, 'tipsil_b': 41.9,
 'dotA10': 9.96, 'dotB10': 11.48, 'dotA100': 15.30, 'dotB100': 15.50, 'dotA1000': 18.30, 'dotB1000': 18.50,
 'tab0': 6.6, 'ytick0': 7.3, 'ttl4_0': 47.1, 'ttl4_1': 48.9, 'axlog': 48.8, 'sub7': 50.8, 'sub4_0': 23.2, 'sub4_1': 26.3, 'pencil58': 54.5,
}
for _k, _v in X.items(): K[_k] = snap(_v)
K.update({'dur': DUR, 'end': DUR})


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


# ───── phụ đề: danh sách cụm của storyboard.md (bảng nhịp, cột "Chữ trên màn hình"), kiểm tự động ─────
# (t0, t1, văn bản; "|" = xuống dòng). Số bằng chữ số. Không ngắt giữa cụm cố định. Không phụ đề trong outro (chữ đã ở trên tờ), nhưng .srt có outro.
CUES = [
 (0.00, 1.50, 'Ví dụ giả định, hai hàm.'),
 (1.50, 3.80, 'Hàm A làm 100 nhân n bước,|tức O(n).'),
 (3.86, 6.30, 'Hàm B làm n nhân n bước,|tức O(n²).'),
 (6.44, 8.24, 'Với n bằng 10, hàm nào|ít bước hơn?'),
 (8.54, 10.70, 'Đếm thử. Hàm A mất|1000 bước,'),
 (10.76, 12.26, 'hàm B chỉ mất 100.'),
 (12.28, 14.22, 'Hàm O(n²) lại|ít bước hơn.'),
 (14.52, 17.10, 'Tăng n lên 100, số bước|của hai hàm bằng nhau.'),
 (17.14, 19.72, 'Đến n bằng 1000, hàm B|nhiều bước gấp 10 lần hàm A.'),
 (20.02, 21.52, 'Vậy Big O mô tả cái gì?'),
 (21.52, 23.15, 'Nó không cho biết|bao nhiêu giây.'),
 (23.20, 26.20, 'Big O mô tả số bước tăng|nhanh cỡ nào khi n lớn dần.'),
 (26.32, 29.22, 'Nói gọn, đó là cận trên của|tốc độ tăng, khi n đủ lớn.'),
 (29.52, 31.58, 'Vì thế Big O bỏ hằng số nhân|và số hạng nhỏ.'),
 (32.42, 34.30, 'Ví dụ 3n² + 5n + 7'),
 (34.30, 35.95, 'chỉ viết là O(n²),'),
 (36.02, 38.72, 'vì khi n lớn, n² lấn át|phần còn lại.'),
 (39.02, 41.95, 'Số 100 của hàm A cũng|biến mất trong O(n).'),
 (41.98, 43.95, 'Nhưng hằng số vẫn ảnh|hưởng đến thời gian thật.'),
 (44.04, 46.62, 'Hai hàm cùng O(n) có thể|chạy nhanh chậm khác nhau.'),
 (46.92, 49.30, 'Các mức thường gặp, từ tăng|chậm đến tăng nhanh:'),
 (49.30, 51.20, 'O(1), O(log n), O(n),'),
 (51.22, 53.48, 'O(n log n), O(n²).'),
 (53.78, 56.00, 'Muốn biết bao nhiêu giây,|hãy đo bằng timeit'),
 (56.00, 57.50, 'hoặc profiler.'),
 (57.56, 59.70, 'Big O chỉ giúp đoán xu hướng|khi n lớn lên.'),
 (60.00, 62.70, 'Tóm lại: Big O không đo giây,|mà đo số bước tăng theo n.'),
 (63.42, 64.95, 'Với n nhỏ, hàm O(n)'),
 (64.96, 67.10, 'chưa chắc ít bước hơn|hàm O(n²).'),
 (67.68, 69.20, 'Nhưng khi n đủ lớn, hàm'),
 (69.20, 70.96, 'có số bước tăng chậm hơn|sẽ ít bước hơn.'),
]
cues = []
for t0, t1, tx in CUES:
    tx = unicodedata.normalize('NFC', tx)
    beat = next(b['beat'] for b in VO['beats'] if b['start'] - .05 <= t0 < b['start'] + b['duration'] and b.get('kind') != 'outro')
    cues.append({'t0': t0, 't1': t1, 'text': tx.replace('|', '\n'), 'beat': beat, 'burn': True})
cues[0]['t0'] = 0.0
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    got = ' '.join(c['text'].replace('\n', ' ') for c in cues if c['beat'] == b['beat']).replace(NB, ' ')
    assert got == unicodedata.normalize('NFC', ' '.join(b['text'].split())), (b['beat'], got)
for k, c in enumerate(cues):
    assert all(len(l.replace(NB, ' ')) <= MAX for l in c['text'].split('\n')) and c['text'].count('\n') <= 1, c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c)
    assert k == 0 or c['t0'] >= cues[k - 1]['t1'] - 1e-6, ('chồng', c)
    assert not any(a < c['t1'] and c['t0'] < b for a, b in SIL), ('phụ đề đè lên khoảng lặng', c)
    assert c['text'] == unicodedata.normalize('NFC', c['text'])
    flat = c['text'].replace('\n', ' ')
    for g in GLUE:   # không ngắt dòng giữa cụm cố định
        if g in flat: assert g in c['text'], ('ngắt dòng giữa cụm cố định', g, c)
cues.append({'t0': OUTRO['start'], 't1': round(OUTRO['start'] + OUTRO['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUTRO['text']).split(' '))), 'beat': OUTRO['beat'], 'burn': False})
OUTW = [round(max(w['t0'], OUTRO['start']), 3) for w in WORDS[OUTRO['beat']]['words']]
json.dump({'outroWords': OUTW, 'dur': DUR, 'bpm': BPM, 's16': S16, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUTRO['text']}, open(os.path.join(V, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(f'timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c["t1"] - c["t0"] for c in cues):.2f}s), lặng {SIL}')
