"""prepare.py — IT-13 Virtual Memory (blueprint, dọc 1080×1920): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json (đầu/cuối nhịp, 85,51 s gồm outro), ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }
  A = mốc gắn vào TỪ (nhịp, chỉ số từ trong words.json, chữ Whisper nghe được — ASSERT). Whisper nghe sai chính tả các từ
      TTS đọc kiểu Anh (đẻ = đè, giờ .a .m = RAM, x64 = x86-64, fall = fault) nhưng thứ tự/độ dài từ giữ nguyên nên mốc dùng được.
  cues = phụ đề ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), NFC, tách bằng split(' '), cụm cố định không ngắt dòng (GLUE).
  sil = ba khoảng lặng thật (nhạc + foley = 0), đặt trong chỗ lời đọc nghỉ (ffmpeg silencedetect −38 dB):
        trước dấu 'VÍ DỤ GIẢ ĐỊNH' · trước nhịp page fault · trước câu 'Nhưng nếu nhu cầu vượt RAM'."""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert len(VO['beats']) == 8 and VO['beats'][-1]['start'] == 72.56, 'vo.json đã đổi: kiểm lại bảng A, cues, sil'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.5; NB = ' '

def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ, chữ Whisper)
 'b1_addr': (1, 8, '0x1000,'), 'b1_nhung': (1, 9, 'nhưng'), 'b1_khac': (1, 13, 'khác'), 'b1_sao': (1, 15, 'Sao'), 'b1_day': (1, 20, 'Đây'), 'b1_vi': (1, 22, 'ví'), 'b1_gd': (1, 24, 'giả'), 'b1_co': (1, 26, 'còn'), 'b1_that': (1, 33, 'thật.'),
 'b2_virtual': (2, 3, 'Virtual'), 'b2_diachi': (2, 5, 'địa'), 'b2_ao': (2, 12, 'ảo,'), 'b2_moi': (2, 13, 'mỗi'), 'b2_nhu': (2, 21, 'như'), 'b2_thuc': (2, 27, 'thực'), 'b2_he': (2, 29, 'hệ'), 'b2_chia': (2, 36, 'chia'), 'b2_ram': (2, 38, 'RAM'),
 'b3_trang': (3, 3, 'chia'), 'b3_moi': (3, 7, 'Mỗi'), 'b3_bang': (3, 11, 'bảng'), 'b3_ghi': (3, 13, 'ghi'), 'b3_khung': (3, 19, 'khung'), 'b3_x86': (3, 23, 'x8664,'), 'b3_4kib': (3, 28, 'KB,'), 'b3_hai': (3, 29, 'hai'), 'b3_nhung': (3, 36, 'nhưng'), 'b3_non': (3, 41, 'nên'), 'b3_hai2': (3, 44, 'hai'),
 'b4_truy': (4, 2, 'truy'), 'b4_phan': (4, 6, 'phần'), 'b4_he': (4, 12, 'hệ'), 'b4_cpu': (4, 19, 'CPU'), 'b4_ten': (4, 31, 'tên'), 'b4_tlb': (4, 33, 'TLB.'),
 'b5_neu': (5, 0, 'Nếu'), 'b5_ram': (5, 5, 'RAM,'), 'b5_bao': (5, 8, 'báo'), 'b5_pf': (5, 9, 'page'), 'b5_giao': (5, 12, 'giao'), 'b5_he': (5, 17, 'Hệ'), 'b5_tim': (5, 20, 'tìm'), 'b5_nap': (5, 24, 'nạp'), 'b5_swap': (5, 27, 'swap'), 'b5_cap': (5, 29, 'cấp'), 'b5_roi': (5, 32, 'rồi'), 'b5_chay': (5, 33, 'chạy'), 'b5_voi': (5, 36, 'Với'), 'b5_pf2': (5, 41, 'page'), 'b5_sai': (5, 49, 'sai.'),
 'b6_lon': (6, 8, 'lớn'), 'b6_ram': (6, 10, 'jam,'), 'b6_chua': (6, 12, 'chưa'), 'b6_day': (6, 16, 'đẩy'), 'b6_swap': (6, 18, 'swap.'), 'b6_nhung': (6, 19, 'Nhưng'), 'b6_vuot': (6, 23, 'vượt'), 'b6_paging': (6, 29, 'piecing,'), 'b6_thr': (6, 32, 'thrashing'), 'b6_cham': (6, 34, 'chậm'),
 'b7_moi': (7, 2, 'mỗi'), 'b7_bang': (7, 11, 'bảng'), 'b7_ram': (7, 17, 'giam'), 'b7_pf': (7, 19, 'page'), 'b7_nap': (7, 22, 'nạp'),
 'b8_follow': (8, 0, 'Follow'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w']; assert got == w, f'{n}: nhịp {b} từ {i} là {got!r}, mong {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[8]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3)
SIL = [[6.93, 7.19], [42.68, 43.18], [59.94, 60.55]]
K.update({'sil1_a': SIL[0][0], 'sil1_b': SIL[0][1], 'sil2_a': SIL[1][0], 'sil2_b': SIL[1][1], 'sil3_a': SIL[2][0], 'sil3_b': SIL[2][1], 'dur': DUR, 'end': DUR, 'stamp': 7.23})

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
 (1, 0, 'Hai', 'Hai chương trình cùng in ra|địa chỉ 0x1000,'), (1, 9, 'nhưng', 'nhưng dữ liệu lại khác nhau.'), (1, 15, 'Sao', 'Sao không đè lên nhau?|Đây là ví dụ giả định,'), (1, 26, 'còn', 'còn cơ chế phía sau|thì có thật.'),
 (2, 0, 'Lý', 'Lý do là virtual memory.|Địa chỉ in ra là địa chỉ ảo.'), (2, 13, 'mỗi', 'Mỗi process có không gian|địa chỉ riêng,'), (2, 21, 'như', 'như thể có bộ nhớ riêng.', 0.13), (2, 27, 'thực', 'Thực ra hệ điều hành cùng|phần cứng đang chia nhau'), (2, 38, 'RAM', 'RAM giữa nhiều chương trình.'),
 (3, 0, 'Bộ', 'Bộ nhớ được chia thành|các trang.'), (3, 7, 'Mỗi', 'Mỗi process có một bảng trang,'), (3, 13, 'ghi', 'ghi trang ảo nào nằm ở|khung RAM nào.'), (3, 22, 'Trên','Trên x86-64, trang thường|là 4 KiB.'), (3, 29, 'hai', 'Hai process dùng cùng địa chỉ|ảo, nhưng bảng trang khác nhau'), (3, 41, 'nên', 'nên trỏ tới hai khung RAM|khác nhau.'),
 (4, 0, 'Mỗi', 'Mỗi lần truy cập, trên|x86-64'), (4, 6, 'phần', 'phần cứng tự dịch địa chỉ.|Hệ điều hành lập bảng.'), (4, 17, 'để', 'Để nhanh, CPU giữ các|bản dịch gần đây'), (4, 26, 'cho', 'trong một bộ nhớ đệm|tên là TLB.'),
 (5, 0, 'Nếu', 'Nếu trang chưa nằm trong RAM,'), (5, 6, 'phần', 'phần cứng báo page fault|và giao cho hệ điều hành.'), (5, 17, 'Hệ', 'Hệ điều hành tìm một|khung trống,', 0.14), (5, 24, 'nạp', 'nạp trang từ swap hoặc|cấp trang mới,'), (5, 32, 'rồi', 'rồi chạy lại lệnh.|Với truy cập hợp lệ,'), (5, 41, 'page', 'page fault không có nghĩa là|chương trình sai.'),
 (6, 0, 'Nhờ', 'Nhờ vậy tổng bộ nhớ ảo|có thể lớn hơn RAM:'), (6, 11, 'chăng', 'trang chưa cần dùng|được đẩy ra swap.'), (6, 19, 'Nhưng', 'Nhưng nếu nhu cầu vượt RAM,|hệ thống liên tục paging,'), (6, 30, 'gọi', 'gọi là thrashing, và|chậm rõ rệt.'),
 (7, 0, 'Tóm', 'Tóm lại: mỗi process có|không gian địa chỉ'), (7, 9, 'ảo', 'ảo riêng. Bảng trang ánh xạ|nó sang RAM,'), (7, 18, 'và', 'và page fault giúp nạp|trang khi cần.'),
]
GLUE = ['0x1000', 'x86-64', '4 KiB', 'page fault', 'virtual memory', 'hai khung']
cues = []
for n, (beat, idx, w, text, *lead) in enumerate(CUES):   # lead = hiện sớm hơn từ đầu cụm (giây) để cụm ≥ 1,5 s
    got = WORDS[beat]['words'][idx]['w']; assert got == w, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    if lead: t0 = round(t0 - lead[0], 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else BEAT[8]['start']
    c['t1'] = round(nxt - 0.04, 3)
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph.lower() in flat.lower() and gph not in c['text'].replace('|', '\n').replace('\n', ' ') : pass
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
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 8, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {min(c['t1'] - c['t0'] for c in cues if c['burn']):.2f}s), lặng {SIL}")
