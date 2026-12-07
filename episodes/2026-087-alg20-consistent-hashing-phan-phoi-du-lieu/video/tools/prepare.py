"""prepare.py — ALG-20 (risograph): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (76,94 s kể cả outro), ../words.json (mốc từng từ, Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 76.94 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chuỗi con của chữ Whisper nghe được, chữ thường)
 'b1_80': (1, 13, '80'), 'b1_20': (1, 23, '20'), 'b1_sim': (1, 26, 'mô'),
 'b2_ban': (2, 3, 'băm'), 'b2_doin': (2, 10, 'đổi'), 'b2_du': (2, 16, 'phần'), 'b2_azure': (2, 21, 'azure'), 'b2_hau': (2, 31, 'hầu'),
 'b3_5980': (3, 3, '5'), 'b3_chi': (3, 6, 'chỉ'), 'b3_moi': (3, 12, 'không'), 'b3_cache': (3, 16, 'với'),
 'b4_tron': (4, 6, 'là'), 'b4_moi': (4, 10, 'mỗi'), 'b4_khoa': (4, 17, 'khóa'), 'b4_di': (4, 23, 'rồi'), 'b4_nut': (4, 30, 'tới'),
 'b5_chi': (5, 3, 'chỉ'), 'b5_gap': (5, 12, 'gặp'), 'b5_doi': (5, 18, 'mới'), 'b5_sangE': (5, 21, 'và'), 'b5_mp': (5, 25, 'mô'), 'b5_2049': (5, 27, '2049'), 'b5_khong': (5, 30, 'không'),
 'b6_1n': (6, 4, '1'), 'b6_n': (6, 9, 'với'), 'b6_kv': (6, 15, 'đó'), 'b6_tu': (6, 23, 'từ'), 'b6_99': (6, 30, 'đổi'), 'b6_vong': (6, 34, 'vòng'),
 'b7_1d': (7, 5, '1'), 'b7_lech': (7, 9, 'lệch'), 'b7_nang': (7, 10, 'nút'), 'b7_181': (7, 14, '1'), 'b7_gp': (7, 19, 'giải'), 'b7_vn': (7, 22, 'virtual'), 'b7_moi': (7, 24, 'mỗi'), 'b7_100': (7, 32, '100'), 'b7_110': (7, 35, '1'), 'b7_doi': (7, 37, 'đổi'),
 'b8_chia': (8, 2, 'chia'), 'b8_vong': (8, 11, 'vòng'), 'b8_vn': (8, 14, 'virtual'), 'b8_sang': (8, 25, 'và'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[9]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 78.14, DUR
SIL = [[34.37, 34.89], [44.29, 44.84], [54.36, 54.82]]   # lời đọc nghỉ thật (silencedetect −38 dB): trước "Thêm nút E" · trước nhịp 6 (1/(N+1)) · trước "Nhưng nếu mỗi nút chỉ một điểm"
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
# (nhịp, chỉ số từ bắt đầu cụm, chuỗi con Whisper, văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'cụm', 'Cụm cache 4 nút, thêm|nút thứ 5.'), (1, 8, 'trên', 'Chia dư theo N thì khoảng|80% khoá phải đổi nút.'), (1, 19, 'vòng', 'Vòng băm chỉ khoảng 20%.'), (1, 24, 'đây', 'Đây là mô phỏng,|dữ liệu giả định.'),
 (2, 0, 'cách', 'Cách quen thuộc: băm khoá|rồi chia dư cho N.'), (2, 10, 'đổi', 'Đổi N từ 4 sang 5,|phần dư đổi gần hết.'), (2, 21, 'azure', 'Azure cũng nêu: thêm hoặc bớt|shard sẽ gán lại hầu hết khoá.'),
 (3, 0, 'còn', 'Còn phí hơn: 5980 khoá chỉ|xáo giữa các nút cũ,'), (3, 12, 'không', 'không sang nút mới. Với cache,|bản sao đó'), (3, 21, 'nằm', 'nằm ở nút không còn được|tra tới.'),
 (4, 0, 'vòng', 'Vòng băm: coi không gian băm|là một vòng tròn.'), (4, 10, 'mỗi', 'Mỗi nút có vị trí trên vòng.'), (4, 17, 'khóa', 'Khoá băm ra một vị trí,'), (4, 23, 'rồi', 'rồi đi theo chiều kim đồng hồ|tới nút đầu tiên.'),
 (5, 0, 'thêm', 'Thêm nút E: chỉ khoá mà đi|theo chiều kim đồng hồ'), (5, 12, 'gặp', 'gặp điểm của E đầu tiên|mới đổi chủ, và đều sang E.'), (5, 25, 'mô', 'Mô phỏng: 2049 khoá chuyển,'), (5, 30, 'không', '0 khoá chuyển giữa các|nút cũ.'),
 (6, 0, 'tỷ', 'Tỉ lệ này khoảng 1/(N+1),|với N là số nút cũ.'), (6, 15, 'đó', 'Đó là kỳ vọng chứ không|đảm bảo.'), (6, 23, 'từ', 'Từ 99 lên 100 nút: chia dư|đổi 99,0% khoá,'), (6, 34, 'vòng', 'vòng chỉ 0,9%.'),
 (7, 0, 'nhưng', 'Nhưng nếu mỗi nút chỉ một|điểm, tải bị lệch:'), (7, 10, 'nút', 'nút nặng nhất gấp 1,81 lần|trung bình.'), (7, 19, 'giải', 'Giải pháp là virtual node:|mỗi nút có nhiều điểm'), (7, 29, 'trên', 'trên vòng. Với 100 điểm,|còn 1,10.'), (7, 37, 'đổi', 'Đổi lại, phải lưu nhiều|điểm hơn.'),
 (8, 0, 'tóm', 'Tóm lại: chia dư xáo gần hết|khoá khi đổi N.'), (8, 11, 'vòng', 'Vòng băm kèm virtual node chỉ|chuyển khoảng 1/(N+1) khoá,'), (8, 25, 'và', 'và chỉ sang nút mới.'),
]
GLUE = ['1/(N+1)', 'virtual node', '99,0%', '0,9%', '20%', '80%', '1,81', '1,10', '100 điểm', 'nút cũ', 'nút mới', 'Chia dư', 'chia dư', 'thứ 5', '4 nút', '4 sang 5', '5980', '2049', '99 lên 100', 'N+1']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[9]['start']
    c['t1'] = round(nxt - 0.04, 3)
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 9, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((c['t1'] - c['t0'], c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:3]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
