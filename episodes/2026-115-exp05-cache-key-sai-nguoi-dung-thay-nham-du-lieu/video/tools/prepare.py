"""prepare.py — EXP-05 (visual-investigation): một nguồn thời gian cho hình, nhạc, mix, phụ đề → ../timeline.json
Chạy: python3 tools/prepare.py  (sau tools/align.py; chỉ thư viện chuẩn)
Vào : ../assets/audio/vo.vi/vo.json (79,56 s kể cả outro), ../words.json (mốc từng từ, Whisper medium; chữ Whisper nghe có thể sai nên ASSERT chỉ kiểm chuỗi con)
Ra  : ../timeline.json { dur, K{tên: giây}, cues[{t0,t1,text,beat,burn}], sil[[a,b],…], outro }"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
VO = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
WORDS = {b['beat']: b for b in json.load(open(os.path.join(V, 'words.json'), encoding='utf-8'))}
assert VO['total'] == 79.56 and len(VO['beats']) == 9, 'vo.json đã đổi: kiểm lại bảng A, cues'
BEAT = {b['beat']: b for b in VO['beats']}
MAX = 30; HARD_MIN = 1.3; NB = ' '
def wt(beat, i): return round(max(WORDS[beat]['words'][i]['t0'], BEAT[beat]['start']), 3)
A = {   # tên: (nhịp, chỉ số từ trong words.json, chuỗi con của chữ Whisper nghe được, chữ thường)
 'b1_bob': (1, 12, 'bóp'), 'b1_thay': (1, 18, 'thấy'),
 'b2_bon': (2, 3, 'bốn'), 'b2_hai': (2, 7, 'hai'), 'b2_bob': (2, 18, 'bob'),
 'b3_prof': (3, 8, 'profile'), 'b3_alice': (3, 9, 'alice'), 'b3_trung': (3, 17, 'cùng'), 'b3_muc': (3, 20, 'mục'), 'b3_db': (3, 33, 'database'),
 'b4_vary': (4, 11, 'very'), 'b4_lang': (4, 17, 'accept'), 'b4_hai': (4, 24, 'hai'),
 'b5_private': (5, 5, 'private'), 'b5_nocache': (5, 23, 'no'), 'b5_nostore': (5, 43, 'no'),
 'b6_key': (6, 3, 'khi'), 'b6_sua': (6, 19, 'sửa'), 'b6_gia': (6, 34, 'giá'), 'b6_khong': (6, 30, 'không'),
 'b7_chung': (7, 21, 'chỉ'), 'b7_rieng': (7, 31, 'lấy'), 'b7_mdn': (7, 33, 'mdn'),
 'b8_nghi': (8, 24, 'nếu'),
}
for n, (b, i, w) in A.items():
    got = WORDS[b]['words'][i]['w'].lower(); assert w in got, f'{n}: nhịp {b} từ {i} là {got!r}, mong chứa {w!r} — sửa bảng A'
K = {n: wt(b, i) for n, (b, i, _) in A.items()}
for b in VO['beats']: K[f"beat{b['beat']}"] = b['start']; K[f"beat{b['beat']}_end"] = round(b['start'] + b['duration'], 3)
# mốc cắt hình: đầu nhịp − 0,15 s; nhịp 1 = 0; outro (cut9) = hết nhịp 8 + 0,30 s
for n in range(2, 9): K[f'cut{n}'] = round(BEAT[n]['start'] - 0.15, 3)
K['cut1'] = 0.0; K['cut9'] = round(BEAT[8]['start'] + BEAT[8]['duration'] + 0.30, 3)
K['cut6b'] = round(K['b6_sua'] + 1.55, 3)
OUT = BEAT[9]; HOLD = 0.57; DUR = round(OUT['start'] + OUT['duration'] + HOLD, 3)
SIL = []
K.update({'dur': DUR, 'end': DUR, 'tts0': OUT['start']})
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
 (1, 0, 'tình', 'Tình huống giả định.|Alice mở trang hồ sơ.'), (1, 9, 'vài', 'Vài giây sau, Bob mở cùng|trang đó,'), (1, 17, 'và', 'và thấy tên với email|của Alice.'),
 (2, 0, 'trong', 'Trong mô phỏng, 4 lần gọi|thì 2 lần trả sai,'), (2, 11, 'và', 'và cả hai đều là lần của Bob.'),
 (3, 0, 'nguyên', 'Nguyên nhân: cache key chỉ|có đường dẫn /profile.'), (3, 9, 'alice', 'Alice và Bob đi cùng một key,'), (3, 16, 'nên', 'nên cùng trúng một mục cache.'), (3, 22, 'cả', 'Cả mô phỏng chỉ có 1 mục,|và 1 lần đọc database.'),
 (4, 0, 'với', 'Với cache HTTP,|key tối thiểu'), (4, 6, 'gồm', 'gồm method và URL.'), (4, 10, 'header', 'Header Vary mở rộng key,'), (4, 15, 'nhưng', 'nhưng Vary Accept-Language|chỉ tách theo ngôn ngữ.'), (4, 24, 'hai', 'Hai người cùng ngôn ngữ|vẫn chung một mục.'),
 (5, 0, 'còn', 'Còn Cache-Control thì sao?'), (5, 5, 'private', 'private cấm cache dùng chung|lưu response,'), (5, 12, 'nhưng', 'nhưng trình duyệt của chính|người dùng vẫn có thể lưu.'), (5, 23, 'no', 'no-cache không có nghĩa là|không cache:'), (5, 31, 'nó', 'nó chỉ buộc kiểm tra lại|với máy chủ trước khi dùng.'), (5, 43, 'no', 'no-store cấm lưu, nhưng RFC'), (5, 50, 'cũng', 'cũng nói nó không đủ để|bảo đảm riêng tư.'),
 (6, 0, 'bài', 'Bài học một: key phải gồm|mọi đầu vào làm đổi kết quả,'), (6, 13, 'như', 'như user id, ngôn ngữ, quyền.'), (6, 19, 'sửa', 'Sửa key, mô phỏng ra 2 mục,'), (6, 26, 'hai', '2 lần đọc database, 0 lần sai.'), (6, 33, 'cái', 'Cái giá là cache trúng ít hơn.'),
 (7, 0, 'bài', 'Bài học hai, theo quan điểm|của mình: nội dung riêng'), (7, 11, 'của', 'của từng người thì đừng đưa|vào cache dùng chung.'), (7, 21, 'chỉ', 'Chỉ cache phần dùng chung, còn|phần cá nhân thì lấy riêng.'), (7, 33, 'mdn', 'MDN cũng khuyên dùng private|cho nội dung cá nhân hoá.'),
 (8, 0, 'bài', 'Bài học ba, mình khuyên: kiểm|thử bằng hai người dùng,'), (8, 11, 'gọi', 'gọi lần lượt cùng một URL,|kể cả khi đã là warm cache.'), (8, 24, 'nếu', 'Nếu nghi ngờ đã lộ dữ liệu,'), (8, 31, 'hãy', 'hãy xoá cache rồi rà lại key|và header.'),
]
GLUE = ['cache key', 'user id', 'no-cache', 'no-store', 'Cache-Control', 'Accept-Language', 'lấy riêng', 'cache HTTP', 'warm cache']
cues = []
for n, (beat, idx, w, text) in enumerate(CUES):
    got = WORDS[beat]['words'][idx]['w'].lower(); assert w in got, f'cue {n}: nhịp {beat} từ {idx} là {got!r}, mong chứa {w!r}'
    t0 = round(max(WORDS[beat]['words'][idx]['t0'], BEAT[beat]['start']), 3)
    if idx == 0: t0 = round(BEAT[beat]['start'] if beat > 1 else 0.0, 3)
    cues.append({'t0': t0, 't1': None, 'text': unicodedata.normalize('NFC', text), 'beat': beat, 'burn': True})
for q, c in enumerate(cues):
    nxt = cues[q + 1]['t0'] if q + 1 < len(cues) else OUT['start']
    last = q + 1 == len(cues) or cues[q + 1]['beat'] != c['beat']
    c['t1'] = round(min(nxt - 0.04, BEAT[c['beat']]['start'] + BEAT[c['beat']]['duration'] + 0.25) if last else nxt - 0.04, 3)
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
    if b.get('kind') == 'outro' or b['beat'] == 9: continue
    want = norm(b['text']); got = norm(' '.join(c['text'] for c in cues if c['beat'] == b['beat']))
    assert got == want, ('phụ đề khác lời đọc', b['beat'], got, want)
for k_, c in enumerate(cues):
    Ls = c['text'].split('\n'); assert len(Ls) <= 2 and all(len(l.replace(NB, ' ')) <= MAX for l in Ls), c
    assert c['t1'] - c['t0'] >= HARD_MIN - 1e-6, ('cụm quá ngắn', c, c['t1'] - c['t0'])
    assert k_ == 0 or c['t0'] >= cues[k_ - 1]['t1'] - 1e-6, ('chồng', c)
cues.append({'t0': OUT['start'], 't1': round(OUT['start'] + OUT['duration'] + .6, 3), 'text': '\n'.join(wrap(unicodedata.normalize('NFC', OUT['text']).split(' '))), 'beat': 9, 'burn': True})
json.dump({'dur': DUR, 'K': K, 'cues': cues, 'sil': SIL, 'outro': OUT['text']}, open(os.path.join(V, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sh = sorted((round(c['t1'] - c['t0'], 2), c['text'].replace('\n', ' / ')) for c in cues)[:4]
print(f"timeline.json: dur {DUR}s, {len(K)} mốc, {len(cues)} cụm phụ đề, ngắn nhất {sh}")
