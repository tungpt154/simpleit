"""prepare.py — ALG-10 (sketchnote): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 82,68 s), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT; lệch thì báo để sửa bảng).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s, NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE); số bằng chữ số.
  sil = ba khoảng lặng thật (nhạc + foley = 0) đặt đúng ba chỗ lời đọc nghỉ (đo bằng ffmpeg silencedetect −40 dB)."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 82.68 and len(VO['beats']) == 10, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_kq': (1, 7, 'kết'), 'b1_so': (1, 14, 'so'), 'b1_false': (1, 18, 'da'), 'b1_sotien': (1, 20, 'số'), 'b1_vi': (1, 27, 'ví'),
 'b2_float': (2, 2, 'phần'), 'b2_thuc': (2, 5, 'số'), 'b2_luu': (2, 10, 'lưu'), 'b2_nhiphan': (2, 14, 'nhị'), 'b2_da': (2, 17, 'đa'), 'b2_nhu': (2, 22, 'như'), 'b2_gan': (2, 29, 'gần'), 'b2_bug': (2, 31, 'Đây'),
 'b3_kpl': (3, 0, 'Không'), 'b3_nhung': (3, 9, 'nhưng'), 'b3_dam': (3, 13, 'đảm'),
 'b4_luu': (4, 3, 'lưu'), 'b4_19': (4, 11, '19'), 'b4_1999': (4, 14, '1'), 'b4_cong': (4, 17, 'Cộng'), 'b4_chia': (4, 24, 'chia'), 'b4_quy': (4, 32, 'quy'),
 'b5_tao': (5, 4, 'tạo'), 'b5_ba': (5, 7, 'Ba'), 'b5_bang': (5, 14, 'bằng'), 'b5_nhung': (5, 19, 'nhưng'), 'b5_truyen': (5, 20, 'truyền'), 'b5_chep': (5, 29, 'chép'),
 'b6_dec': (6, 1, 'decimals'), 'b6_chia': (6, 10, 'chia'), 'b6_nhieu': (6, 17, 'nhiều'), 'b6_can': (6, 20, 'cần'),
 'b7_lam': (7, 0, 'Làm'), 'b7_7': (7, 7, '7'), 'b7_hop': (7, 13, 'hốp'), 'b7_dao': (7, 18, 'đao'), 'b7_lam2': (7, 22, 'Làm'), 'b7_lech': (7, 32, 'lệch'),
 'b8_dung': (8, 2, 'đừng'), 'b8_theo': (8, 7, 'theo'), 'b8_iso': (8, 10, 'ISO'), 'b8_usd': (8, 12, 'USD'), 'b8_vnd': (8, 21, 'VND'), 'b8_kwd': (8, 26, 'KWD'), 'b8_hay': (8, 29, 'hãy'),
 'b9_sn': (9, 9, 'số'), 'b9_hoac': (9, 15, 'hoặc'), 'b9_coi': (9, 20, 'coi'), 'b9_qd': (9, 24, 'quyết'),
 'b10_k': (10, 1, 'kênh'), 'b10_va': (10, 2, 'và'), 'b10_de': (10, 5, 'để'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[10]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 83.88
SIL = [[37.10, 37.38], [46.98, 47.31], [55.70, 56.08]]    # lời đọc nghỉ thật ở đây (silencedetect): trước "nhưng truyền thẳng", trước "cần quantize", trước "Làm tròn từng dòng"
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'tts0': 81.0})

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
 (1, 0, 'Cộng', 'Cộng 0.1 ba lần trong Python.'), (1, 7, 'kết', 'Kết quả không phải 0.3,|và so với 0.3 ra False.'), (1, 20, 'số', 'Số tiền trong video này|đều là ví dụ giả định.'),
 (2, 0, 'Nguyên', 'Nguyên nhân: float, tức số|thực dấu phẩy động,'), (2, 10, 'lưu', 'lưu số ở hệ nhị phân,|nên đa số số thập phân,'), (2, 22, 'như', 'như 0.1, chỉ được lưu|gần đúng.'), (2, 31, 'Đây', 'Đây không phải bug của|Python.'),
 (3, 0, 'Không', 'Không phải lúc nào sai|lệch cũng lộ ra,'), (3, 9, 'nhưng', 'nhưng float không đảm bảo|chính xác.'),
 (4, 0, 'Cách', 'Cách thứ nhất: lưu số nguyên|theo đơn vị nhỏ nhất.'), (4, 11, '19', '19.99 thành 1999 cent.'), (4, 17, 'Cộng', 'Cộng trừ số nguyên thì|chính xác.'), (4, 24, 'chia', 'Chia và nhân phần trăm thì|vẫn cần quy tắc làm tròn.'),
 (5, 0, 'Cách', 'Cách thứ hai: Decimal,|tạo từ chuỗi.'), (5, 7, 'Ba', 'Ba lần 0.1 cộng lại bằng|đúng 0.3.'), (5, 19, 'nhưng', 'Nhưng truyền thẳng float|0.1 vào thì Decimal'), (5, 29, 'chép', 'chép nguyên phần lệch|của float.'),
 (6, 0, 'Và', 'Và Decimal không tự làm|tròn về 2 chữ số:'), (6, 10, 'chia', 'chia hoặc nhân phần trăm|sẽ ra nhiều chữ số,'), (6, 20, 'cần', 'cần quantize về 2 chữ số.'),
 (7, 0, 'Làm', 'Làm tròn là quyết định|nghiệp vụ.'), (7, 7, '7', '7.325 về 2 chữ số:'), (7, 13, 'hốp', 'HALF_UP ra 7.33,'), (7, 18, 'đao', 'DOWN ra 7.32.'), (7, 22, 'Làm', 'Làm tròn từng dòng hay trên|tổng cũng có thể lệch 1 cent.'),
 (8, 0, 'Cuối', 'Cuối cùng, đừng mặc định|nhân 100.'), (8, 7, 'theo', 'Theo danh sách ISO 4217,'), (8, 12, 'USD', 'USD và EUR có 2 chữ số|thập phân,'), (8, 21, 'VND', 'VND và JPY có 0,|KWD có 3.'), (8, 29, 'hãy', 'Hãy tra đơn vị nhỏ nhất|theo từng tiền tệ.'),
 (9, 0, 'Tóm', 'Tóm lại: cần chính xác|với tiền,'), (9, 7, 'hãy', 'hãy dùng số nguyên đơn vị|nhỏ nhất hoặc Decimal'), (9, 17, 'từ', 'từ chuỗi, và coi làm tròn|là quyết định nghiệp vụ.'),
]
GLUE = ['2 chữ số', '1 cent', '1999 cent', '19.99', '7.325', 'HALF_UP', 'ISO 4217', 'nhân 100', 'KWD có 3', 'VND và JPY', 'USD và EUR', 'thập phân', 'ví dụ giả định', 'Python.']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[10]['start']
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 10, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
