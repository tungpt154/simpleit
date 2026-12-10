"""prepare.py — IT-14 (hologram-hud): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (71,86 s kể cả outro), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT).
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,45 s, NFC, cụm cố định không ngắt dòng (GLUE), số bằng chữ số."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 71.86 and len(VO['beats']) == 8, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.45; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper nghe được)
 'b1_loi': (1, 2, '4'), 'b1_40': (1, 8, '40'), 'b1_co': (1, 12, 'Có'), 'b1_khong': (1, 18, 'Không'), 'b1_vi': (1, 21, 'vì'), 'b1_cpu': (1, 24, 'CPU'), 'b1_day': (1, 31, 'Đây'),
 'b2_so': (2, 1, 'số'), 'b2_cpu': (2, 9, 'CPU'), 'b2_moi': (2, 18, 'mỗi'), 'b2_ctx': (2, 23, 'context'),
 'b3_luu': (3, 5, 'lưu'), 'b3_cu': (3, 10, 'cũ,'), 'b3_vitri': (3, 14, 'vị'), 'b3_nap': (3, 21, 'nạp'), 'b3_moi': (3, 25, 'luồng'),
 'b4_truc': (4, 5, 'trực'), 'b4_cv': (4, 9, 'công'), 'b4_hdh': (4, 12, 'hệ'), 'b4_cpu': (4, 19, 'CPU'), 'b4_khong': (4, 20, 'không'),
 'b5_cache': (5, 7, 'cache,'), 'b5_cache2': (5, 8, 'cache'), 'b5_cu': (5, 14, 'cũ'), 'b5_moi': (5, 16, 'luồng'), 'b5_nap': (5, 20, 'nạp'), 'b5_bn': (5, 23, 'bộ'), 'b5_miss': (5, 27, 'cache'),
 'b5_lm': (5, 31, 'em'), 'b5_neu': (5, 34, 'nếu'), 'b5_ws': (5, 49, 'working'), 'b5_lon': (5, 51, 'lớn'), 'b5_miss2': (5, 60, 'cache'), 'b5_vua': (5, 62, 'nếu'), 'b5_gan': (5, 66, 'gần'),
 'b6_cung': (6, 4, 'cùng'), 'b6_chung': (6, 12, 'dùng'), 'b6_khong': (6, 19, 'không'), 'b6_pt': (6, 22, 'patch'), 'b6_con': (6, 24, 'Còn'), 'b6_tlb': (6, 31, 'TLB,'), 'b6_noi': (6, 32, 'nơi'), 'b6_dung': (6, 38, 'không'),
 'b6_mot': (6, 41, 'Một'), 'b6_xoa': (6, 46, 'xóa'), 'b6_nhung': (6, 48, 'nhưng'), 'b6_giu': (6, 53, 'giữ'),
 'b7_40': (7, 1, '40'), 'b7_chua': (7, 3, 'chưa'), 'b7_chac': (7, 4, 'chắc'), 'b7_chi': (7, 8, 'chi'), 'b7_bo': (7, 18, 'bộ'), 'b7_cfs': (7, 21, 'CFS'), 'b7_tranh': (7, 27, 'tránh'), 'b7_de': (7, 31, 'để'),
 'b8_follow': (8, 0, 'Follow'), 'b8_kenh': (8, 1, 'kênh'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[8]; HOLD = 1.4; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3); assert DUR == 73.26
# lời đọc nghỉ thật (ffmpeg silencedetect −42 dB, ≥ 0,28 s): trước "Nếu vừa cache" · trước nhịp 7 (bước ngoặt) · trước nhịp 5 (cache)
SIL = [[28.14, 28.54], [43.22, 43.60], [58.78, 59.20]]
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'tts0': 70.9})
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
# (nhịp, chỉ số từ Whisper bắt đầu cụm, chữ Whisper, văn bản "|" = xuống dòng, lead giây). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, 0, 'Máy', 'Máy có 4 lõi, mà bạn|cho chạy 40 luồng tính toán.', 0), (1, 12, 'Có', 'Có nhanh hơn 4 luồng không?|Không tự động.', 0.1), (1, 21, 'vì', 'Vì mỗi lần CPU đổi luồng|đều có chi phí.', 0.1), (1, 31, 'Đây', 'Đây là ví dụ giả định.', 0.32),
 (2, 0, 'Khi', 'Khi số luồng chạy được|nhiều hơn số lõi,', 0), (2, 9, 'CPU', 'CPU phải đổi qua đổi lại|giữa các luồng.', 0.1), (2, 18, 'mỗi', 'Mỗi lần đổi gọi là|context switch.', 0.1),
 (3, 0, 'Lúc', 'Lúc đó, hệ điều hành lưu|thanh ghi của luồng cũ,', 0), (3, 11, 'trong', 'trong đó có vị trí lệnh|đang chạy dở.', 0.1), (3, 20, 'rồi', 'Rồi nạp thanh ghi|của luồng mới.', 0.1),
 (4, 0, 'Chi', 'Chi phí đầu tiên|là trực tiếp.', 0), (4, 7, 'đó', 'Đó là công việc của|hệ điều hành,', 0.1), (4, 15, 'nên', 'nên trong lúc ấy CPU|không chạy code của bạn.', 0.1),
 (5, 0, 'Chi', 'Chi phí thứ hai khó thấy|hơn: cache.', 0), (5, 8, 'cache', 'Cache còn dữ liệu của|luồng cũ,', 0.1), (5, 15, 'nên', 'nên luồng mới có thể phải|nạp lại từ bộ nhớ.', 0.1), (5, 25, 'đó', 'Đó là cache miss.|Bài đo lmbench nêu:', 0.1),
 (5, 34, 'nếu', 'nếu tổng vùng dữ liệu của các|tiến trình đang đổi qua lại,', 0.1), (5, 47, 'gọi', 'gọi là working set,|lớn hơn cache,', 0.1), (5, 54, 'thì', 'thì mỗi lần chuyển đều|kèm cache miss.', 0.1), (5, 62, 'nếu', 'Nếu vừa cache thì|gần như không.', 0.1),
 (6, 0, 'Chuyển', 'Chuyển giữa các luồng cùng|một tiến trình thường nhẹ hơn:', 0), (6, 11, 'chúng', 'chúng dùng chung không gian|địa chỉ, nên không cần đổi', 0.1), (6, 22, 'patch', 'page table. Còn đổi sang|tiến trình khác thì TLB,', 0.1),
 (6, 32, 'nơi', 'nơi lưu bản dịch địa chỉ,|không còn đúng.', 0.1), (6, 41, 'Một', 'Một cách xử lý là|xoá TLB,', 0.1), (6, 48, 'nhưng', 'nhưng một số phần cứng|giữ lại được.', 0.1),
 (7, 0, 'Nên', 'Nên 40 luồng chưa chắc|nhanh hơn 4.', 0), (7, 8, 'chi', 'Chi phí tuỳ phần cứng và|khối lượng công việc.', 0.1), (7, 18, 'bộ', 'Bộ lập lịch CFS của Linux|cũng chủ ý tránh đổi quá dày,', 0.1), (7, 31, 'để', 'để khỏi làm hỏng cache.', 0.1),
]
GLUE = ['context switch', 'working set', 'page table', 'cache miss', 'Bộ lập lịch', '4 lõi', '40 luồng', '4 luồng', 'Nên 40', 'hơn 4.']
cues = []
for n, (beat, idx, w, text, lead) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'] - lead, BEAT[beat]['start'] if idx else 0.0), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[8]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in c['text'].replace('|', ' ') and gph in c['text']: pass
        elif gph in flat: raise AssertionError(('ngắt dòng giữa cụm cố định', gph, c['text']))
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['text'] = c['text'].replace('|', '\n')
def norm(s):
    s = unicodedata.normalize('NFC', ' '.join(s.replace(NB, ' ').replace('\n', ' ').split())).lower()
    return ' '.join(''.join(ch for ch in s if ch not in '.,;:!?"').split())
for b in VO['beats']:
    if b.get('kind') == 'outro': continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 8, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((c['t1'] - c['t0'], c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:3]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {sh}), lặng {SIL}")
