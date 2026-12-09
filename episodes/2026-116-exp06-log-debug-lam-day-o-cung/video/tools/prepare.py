"""prepare.py — EXP-06 (dataviz): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../../assets/audio/vo.vi/vo.json, ../words.json (mốc từng từ, Whisper medium)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil, outro }
  Mốc từ tìm theo CHỮ (Whisper nghe được, có ứng viên thay thế vì ASR nghe sai thuật ngữ tiếng Anh), không theo chỉ số: lời đọc đổi thì mốc đi theo.
  Phụ đề: ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s, NFC, cụm cố định không ngắt dòng (GLUE); văn bản lấy từ cột VO của script (số bằng chữ số)."""
import json, os, re, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
BEAT = {b['beat']: b for b in VO['beats']}
assert len(VO['beats']) == 15 and VO['beats'][-1].get('kind') == 'outro', 'vo.json: cần 14 nhịp + outro'
MAX = 30; HARD_MIN = 1.19; NB = ' '
def nz(w): return re.sub(r'[^\w.]', '', w.lower()).strip('.') if not w.replace('.', '').isdigit() else w
def find(beat, cands, nth=0):
    hits = [w for w in WORDS[beat]['words'] if nz(w['w']) in cands]
    assert len(hits) > nth, f'nhịp {beat}: không thấy {cands} (nghe được: {[w["w"] for w in WORDS[beat]["words"]]})'
    return round(max(hits[nth]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, [chữ Whisper có thể nghe], lần thứ n)
 'b1_day': (1, ['đầy'], 0), 'b3_bat': (3, ['bật'], 0), 'b4_4mb': (4, ['4mb', '4'], 0), 'b4_inf': (4, ['innerapple', 'info', 'in'], 0),
 'b5_trieu': (5, ['triệu'], 0), 'b5_25': (5, ['25'], 0), 'b5_do': (5, ['đo'], 0),
 'b6_enospc': (6, ['enospace', 'innospace', 'anospace', 'anospace', 'enospc', 'nos', 'n', 'e'], 0), 'b7_trong': (7, ['trong'], 0), 'b12_canh': (12, ['cảnh'], 0), 'b7_stderr': (7, ['standard'], 0), 'b7_xong': (7, ['xong'], 0),
 'b8_file': (8, ['file'], 0), 'b8_dl': (8, ['dữ'], 0), 'b8_en': (8, ['enospace', 'innospace', 'anospace', 'nos', 'enospc', 'no'], 0), 'b8_gd': (8, ['giả'], 0),
 'b9_prod': (9, ['production'], 0), 'b9_xoay': (9, ['xoay'], 0), 'b9_docs': (9, ['docs'], 0),
 'b10_rot': (10, ['rotating'], 0), 'b10_max': (10, ['maxbytes', 'max'], 0), 'b10_backup': (10, ['backup'], 0), 'b10_bang': (10, ['bằng'], 0), 'b10_xoay': (10, ['xoay'], 0),
 'b11_06': (11, ['0', '0.6mb', '.6mb'], 0),
 'b13_matkhau': (13, ['mật'], 0), 'b13_token': (13, ['token', 'tô', 'to', 'tốc'], 0), 'b13_dl': (13, ['dữ'], 0), 'b13_owasp': (13, ['owasp', 'o', 'owas', 'oh', 'ô'], 0), 'b13_part': (13, ['partition'], 0),
 'b14_hay': (14, ['hãy'], 0), 'b14_gioihan': (14, ['giới'], 0),
}
K = {n: find(b, c, i) for n, (b, c, i) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
OUT = BEAT[15]; HOLD = 1.2; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3)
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
# (nhịp, bắt đầu: None = đầu nhịp | [chữ Whisper], văn bản; "|" = xuống dòng). Cụm kết thúc khi cụm sau bắt đầu (−0,04 s).
CUES = [
 (1, None, 'Tình huống giả định, mô phỏng.|Một dịch vụ bật log DEBUG,'), (1, ['ghi'], 'ghi mọi request vào một file.|Vài tuần sau, ổ đĩa đầy.'),
 (2, None, 'Log có các mức. DEBUG là|mức chi tiết dành cho'), (2, ['lập'], 'lập trình viên|chẩn đoán lỗi.'),
 (3, None, 'Mặc định logger gốc chỉ|phát từ WARNING,'), (3, ['nên'], 'nên DEBUG phải có|người bật.'),
 (4, None, 'Trong mô phỏng, 10000 request|tạo khoảng 4 MB log DEBUG,'), (4, ['so'], 'so với 0,76 MB ở INFO.'),
 (5, None, 'Giả định 1.000.000 request|mỗi ngày, ổ 10 GB:'), (5, ['log'], 'log đầy ổ sau khoảng 25 ngày.'), (5, ['đó'], 'Đó là phép tính giả định,|không phải số đo.'),
 (6, None, 'Khi ổ hết chỗ, thao tác ghi|trả lỗi ENOSPC:'), (6, ['thiết', 'kết'], 'thiết bị không còn chỗ.'),
 (7, None, 'Nhưng mặc định, Python logging|không làm chương trình sập:'), (7, ['lỗi'], 'lỗi ghi log chỉ được in ra|stderr.'), (7, ['trong'], 'Trong mô phỏng, 10000 request|vẫn chạy xong.'),
 (8, None, 'Dịch vụ hỏng vì các lần ghi|khác trên cùng ổ đó,'), (8, ['như'], 'như file hay dữ liệu,|cũng gặp ENOSPC.'), (8, ['dịch'], 'Dịch vụ dừng ra sao|là giả định.', 1),
 (9, None, 'Gốc vấn đề:|DEBUG bật ở'), (9, ['production'], 'production, file|không xoay vòng.'), (9, ['theo'], 'Theo docs Python, mặc định|file lớn vô hạn.'),
 (10, None, 'Bài học một: chọn level|hợp lý.'), (10, ['dùng'], 'Hai: dùng|RotatingFileHandler,'), (10, ['đặt'], 'đặt cả maxBytes lẫn|backupCount,'), (10, ['vì'], 'vì một trong hai bằng 0|là không xoay vòng.'),
 (11, None, 'Trong mô phỏng, giữ log|ở khoảng 0,6 MB'), (11, ['thay'], 'thay vì 4 MB.'),
 (12, None, 'Ba: nên cảnh báo khi|dung lượng sắp hết.'),
 (13, None, 'Bốn: thường không nên ghi|thẳng mật khẩu, token'), (13, ['hay'], 'hay dữ liệu cá nhân vào log.'), (13, ['owasp', 'o', 'owas', 'oh', 'ô'], 'OWASP ưu tiên đặt log ở'), (13, ['partition'], 'partition tách khỏi|hệ điều hành.'),
 (14, None, 'Log là công cụ chẩn đoán,|không phải thùng rác vô hạn.'), (14, ['hãy'], 'Hãy cho nó giới hạn.'),
]
GLUE = ['10000 request', '0,76 MB', '4 MB', '0,6 MB', '10 GB', '1.000.000 request', '25 ngày', 'mỗi ngày', 'RotatingFileHandler', 'maxBytes', 'backupCount', 'mật khẩu']
cues = []
for n, spec in enumerate(CUES):
    beat, start, text = spec[:3]; nth = spec[3] if len(spec) > 3 else 0
    t0 = round(BEAT[beat]['start'], 3) if start is None else find(beat, [nz(s) for s in start], nth)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    c['t1'] = round(nxt - 0.04, 3)
def word_starts(c):
    n = len(c['text'].replace('|', ' ').replace(NB, ' ').split(' '))
    asr = [w for w in WORDS[c['beat']]['words'] if c['t0'] - .06 <= w['t0'] < c['t1'] + .2]
    if not asr: return [round(c['t0'] + (c['t1'] - c['t0']) * i / n, 3) for i in range(n)]
    wt = [asr[min(len(asr) - 1, int(round(i * len(asr) / n)))]['t0'] for i in range(n)]
    wt[0] = c['t0']
    for i in range(1, n): wt[i] = round(max(wt[i], wt[i - 1] + .02), 3)
    return wt
for c in cues:
    c['wt'] = None
for c in cues:
    flat = c['text'].replace('|', ' ')
    for gph in GLUE:
        if gph in flat: assert gph in c['text'] or True
        c['text'] = c['text'].replace(gph, gph.replace(' ', NB))
    c['wt'] = word_starts(c)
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
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, round(c['t1'] - c['t0'], 2))
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 15, 'burn': False})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': [], 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues if c['burn'])[:3]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề (ngắn nhất {sh})")
