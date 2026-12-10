"""Derive captions, visual cues, the film->simulation time maps and the on-screen numbers (from research/code/onscreen.json)."""
import difflib, json, math, re, subprocess, sys
from pathlib import Path

VIDEO = Path(__file__).resolve().parents[1]
EP = VIDEO.parent
FPS = 30

CAPTIONS = [
    "Cùng một chuỗi event, debounce chạy 2 lần, | còn throttle chạy 4 lần. Vì sao? | Xem ví dụ giả định này nhé.",
    "Giả định có 13 event, cách nhau 100 mili giây. | Rồi im lặng một lúc, và thêm 2 event nữa. | Cả hai cách đều dùng khoảng chờ 500 mili giây.",
    "Debounce gộp các lần gọi sát nhau thành một. | Nó chờ đến khi event ngừng đến. | Mỗi event mới làm đồng hồ đếm lại từ đầu.",
    "Event cuối của đợt đầu ở 1200. | Yên lặng đủ 500 mili giây, debounce mới chạy, ở 1700. | Đợt sau chạy ở 3600.",
    "Throttle thì khác. Event vẫn đến liên tục, | nhưng nó chỉ cho chạy tối đa một lần | trong mỗi khoảng 500 mili giây.",
    "Trong mô phỏng này, nó chạy ngay ở event đầu tiên: | 0, 500 và 1000. Đợt sau chạy ở 3000.",
    "Theo tài liệu MDN, ô tìm kiếm là ví dụ điển hình | của debounce: chờ người dùng dừng gõ rồi mới xử lý.",
    "Còn sự kiện scroll là ví dụ điển hình của throttle.",
    "Lưu ý, đây là mô hình đơn giản: | debounce chỉ chạy ở cuối đợt, throttle chỉ chạy ở đầu. | Lodash cho chọn chạy ở đầu, ở cuối, hoặc cả hai, | nên kết quả thư viện thật có thể khác.",
    "Tóm lại: debounce chờ yên lặng rồi chạy một lần. | Throttle chạy đều, tối đa một lần mỗi khoảng. | Chọn cái nào là tuỳ bạn cần phản hồi vào lúc nào.",
]
# (beat number, phrase) -> time of the first word of the phrase; offset in seconds
ACT = {
    'h2a': (2, 'Giả định có', 0), 'rev0': (2, '13', 0.05), 'revEnd': (2, 'Rồi im', -0.3), 'h2b': (2, 'Rồi im', 0), 'h2c': (2, 'thêm 2', 0), 'rev13': (2, 'thêm 2', 0.05), 'rev14': (2, 'event nữa', 0), 'h2d': (2, 'Cả hai', 0),
    'a0': (3, 'gọi sát', 0), 'b3end': None,
    'a4wait': (4, 'Yên lặng', 0), 'a4run1': (4, 'ở 1700', 0.55), 'a4next': (4, 'Đợt sau', 0), 'a4run2': (4, 'ở 3600', 0.6),
    'b6go': (6, 'nó chạy ngay', 0), 'b6r500': (6, '500 và', -0.15), 'b6r1000': (6, 'và 1000', 0.15), 'b6next': (6, 'Đợt sau', 0), 'b6r3000': (6, 'ở 3000', 0.6),
    'row1': (9, 'debounce chỉ', 0), 'row2': (9, 'throttle chỉ', 0), 'row3': (9, 'Lodash cho', 0),
    'sumA': (10, 'debounce chờ', 0), 'sumB': (10, 'Throttle chạy', 0), 'merge': (10, 'Chọn cái', 0),
}

def rj(p): return json.loads(p.read_text(encoding='utf-8'))
def word(v): return re.sub(r'[^\w]', '', v.casefold())

def word_starts(text, beat):
    planned = [word(x) for x in text.split(' ')]
    spoken = [word(x['w']) for x in beat['words']]
    m = difflib.SequenceMatcher(None, planned, spoken, autojunk=False)
    anchors = {0: beat['start'], len(planned): beat['end']}
    for b in m.get_matching_blocks():
        for k in range(b.size): anchors[b.a + k] = max(beat['start'], beat['words'][b.b + k]['t0'])
    ticks = sorted(anchors); out = []
    for l, r in zip(ticks, ticks[1:]):
        for i in range(l, r): out.append(anchors[l] + (i - l) / (r - l) * (anchors[r] - anchors[l]))
    return out

def wrap(text):
    if len(text) <= 30: return text
    w = text.split(' ')
    ch = [(' '.join(w[:i]), ' '.join(w[i:])) for i in range(1, len(w))]
    ch = [c for c in ch if max(map(len, c)) <= 31]
    assert ch, text
    glue = {('đồng', 'hồ'), ('mô', 'hình'), ('yên', 'lặng'), ('người', 'dùng'), ('thư', 'viện'), ('sát', 'nhau'), ('ví', 'dụ'), ('điển', 'hình'), ('mili', 'giây'), ('tìm', 'kiếm'), ('gọi', 'sát'), ('một', 'lần'), ('tối', 'đa'), ('event', 'mới'), ('event', 'đầu'), ('event', 'ngừng'), ('chạy', 'ngay'), ('dừng', 'gõ'), ('chuỗi', 'event'), ('ô', 'tìm'), ('trong', 'mỗi'), ('thật', 'có'), ('sau', 'chạy'), ('khoảng', 'chờ'), ('cuối', 'đợt'), ('đầu', 'tiên'), ('cả', 'hai'), ('hết', 'chỗ')}
    def score(p):
        a_, b_ = word(p[0].split(' ')[-1]), word(p[1].split(' ')[0])
        return abs(len(p[0]) - len(p[1])) + 40 * ((a_, b_) in glue) - (8 if p[0][-1] in ',.:?' else 0)
    return '\n'.join(min(ch, key=score))

def main():
    vo = rj(EP / 'assets/audio/vo.vi/vo.json'); al = rj(VIDEO / 'words.json'); os_ = rj(EP / 'research/code/onscreen.json')
    assert [b['beat'] for b in al] == [b['beat'] for b in vo['beats']]
    n = len(CAPTIONS); assert n + 1 == len(al)
    dur = math.ceil((vo['total'] + 1.2) * FPS) / FPS
    q = lambda x: round(x * FPS) / FPS
    cuts = [q(b['start']) for b in vo['beats']]
    starts = []; hits = {}
    for b, a in zip(vo['beats'], al): starts.append(word_starts(b['text'], a))
    def at(beat, phrase, off=0):
        txt = vo['beats'][beat - 1]['text']; assert phrase in txt, (beat, phrase)
        idx = len(txt[:txt.index(phrase)].split(' ')); return starts[beat - 1][idx] + off
    for k, v in ACT.items():
        if v: hits[k] = round(at(*v), 3)
    ends = [b['start'] + b['duration'] for b in vo['beats']]
    cues = []
    for i, (b, a) in enumerate(zip(vo['beats'], al)):
        secs = CAPTIONS[i].split(' | ') if i < n else [b['text']]
        assert ' '.join(secs) == b['text'], (secs, b['text'])
        st = starts[i]; off = 0; c0 = st[0]
        avail = min(ends[i] + 0.25, cuts[i + 1] if i + 1 < len(cuts) else dur)
        mn = min(1.8, (avail - c0) / len(secs))
        for j, s in enumerate(secs):
            off += len(s.split(' ')); last = off == len(st); t1 = avail
            if not last:
                rem = len(secs) - j - 1; t1 = max(c0 + mn, min(st[off], avail - mn * rem))
            cues.append({'t0': round(c0, 3), 't1': round(t1, 3), 'text': wrap(s), 'burn': i < n}); c0 = t1
    # layout switches / cards / callouts / header
    hits.update(layA=cuts[2], layB=cuts[4], layAll=cuts[6], h3=cuts[2], cardA=cuts[6] + 0.45, cardB=cuts[7], cardEndA=cuts[8], cardEndB=cuts[8],
                callA1=cuts[2], callA2=cuts[3], callB1=cuts[4], callB2=cuts[5], paper=cuts[8], paperEnd=cuts[9] - 0.0)
    ev = os_['events']; D = os_['debounce']; Th = os_['throttle']
    # film time -> simulation ms (piecewise linear). -50 = "not started" (nothing has arrived)
    simA = [[0, -50], [hits['a0'], -50], [hits['a0'] + 0.2, 0], [ends[2] - 0.15, 1200], [hits['a4wait'], 1200], [hits['a4run1'], D[0]], [hits['a4next'] + 0.1, D[0]], [hits['a4run2'], D[1]], [dur, D[1]]]
    simB = [[0, -50], [hits['b6go'], -50], [hits['b6go'] + 0.2, 0], [hits['b6r500'], 500], [hits['b6r1000'], 1000], [hits['b6next'], 1300], [hits['b6r3000'], Th[3]], [hits['b6r3000'] + 0.7, 3200], [dur, 3200]]
    for A in (simA, simB):
        for x, y in zip(A, A[1:]): assert y[0] > x[0], (x, y)
    # tick reveal times (b2)
    nb = sum(1 for e in ev if e <= 1200)
    r0, r1 = hits['rev0'], hits['revEnd']
    reveal = [r0 + (r1 - r0) * i / (nb - 1) for i in range(nb)] + [hits['rev13'], hits['rev14']]
    reveal = [round(x, 3) for x in reveal]; assert len(reveal) == len(ev)
    outro = [b for b in vo['beats'] if b.get('kind') == 'outro']
    otext = outro[0]['text'] if outro else ''
    words = otext.split(' ')
    l1 = ' '.join(words[:5]); l2 = ' '.join(words[5:])
    tl = {'duration': dur, 'cuts': cuts, 'hits': hits, 'cues': cues, 'onscreen': os_, 'simA': simA, 'simB': simB, 'reveal': reveal, 'outroText': l1 + ' | ' + l2}
    (VIDEO / 'timeline.json').write_text(json.dumps(tl, ensure_ascii=False, indent=1) + '\n')
    print(f'{dur:.2f} s · cuts {cuts}'); print(hits)
    for c in cues: print(f"{c['t0']:05.2f}-{c['t1']:05.2f} {c['text'].replace(chr(10), ' / ')}")
    print('outro', tl['outroText'])
main()
