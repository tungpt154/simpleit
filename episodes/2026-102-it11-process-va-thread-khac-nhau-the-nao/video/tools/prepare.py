"""Derive captions, picture cues (hits) and the on-screen code from the checked episode.  Run: python3 video/tools/prepare.py"""
import difflib, json, math, re, unicodedata
from pathlib import Path

VIDEO = Path(__file__).resolve().parents[1]
EPISODE = VIDEO.parent
FPS = 24

CAPTIONS = [
    "Hai thread cùng cộng 1 vào biến đếm đang là 50. | Kỳ vọng là 52, nhưng có thể ra 51. | Vì sao? Hãy so sánh process và thread.",
    "Process là một chương trình đang chạy, | với không gian địa chỉ riêng: | vùng bộ nhớ mà nó truy cập được.",
    "Trên Linux, sau fork, process cha và con | chạy trong hai vùng nhớ riêng: | bên này ghi, bên kia không bị ảnh hưởng. | Muốn chia sẻ, process có thể dùng shared memory.",
    "Thread là một luồng thực thi bên trong process. | Các thread của cùng process dùng chung | bộ nhớ toàn cục, gồm data và heap. | Nhưng mỗi thread có stack và thanh ghi riêng.",
    "Thử bằng Python: thread sửa biến toàn cục | thì process chính thấy giá trị mới. | Process con sửa biến đó trong vùng nhớ riêng, | nên process cha vẫn thấy giá trị cũ.",
    "Thread chung bộ nhớ nên chia sẻ dữ liệu dễ, | nhưng cũng dễ đụng nhau. | Hai thread cùng ghi một biến chung | thì kết quả phụ thuộc thời điểm chạy, | có thể khác mỗi lần. | Đó là race condition, như số 51 lúc đầu.",
    "Trên Linux, thread truy cập bộ nhớ sai | sẽ sinh tín hiệu lỗi, mà hành động | mặc định là kết thúc cả process. | Còn process bị cách ly nên lỗi | ở một bên thường không kéo bên kia.",
    "Nhưng thread không phải lúc nào cũng tốt hơn: | với tác vụ tách biệt, ít chia sẻ dữ liệu, process hợp hơn. | Tóm lại, process là bộ nhớ riêng; | thread là chung bộ nhớ, dễ chia sẻ nhưng dễ đụng nhau.",
]
# name -> (beat number, phrase in the beat text): the time of that phrase's first word
ACTIONS = {
    # beat 1
    "h_plus": (1, "cùng cộng"), "h_50": (1, "đang là 50"), "h_exp": (1, "Kỳ vọng"), "h_52": (1, "52,"), "h_may": (1, "nhưng có thể"), "h_51": (1, "ra 51"),
    "h_why": (1, "Vì sao"), "h_cmp": (1, "Hãy so sánh"), "h_proc": (1, "process và"), "h_thr": (1, "và thread"),
    # beat 2
    "p_proc": (2, "Process là"), "p_prog": (2, "chương trình"), "p_run": (2, "đang chạy"), "p_addr": (2, "không gian"), "p_mem": (2, "vùng bộ nhớ"),
    # beat 3
    "f_linux": (3, "Trên Linux"), "f_fork": (3, "sau fork"), "f_two": (3, "chạy trong hai"), "f_write": (3, "bên này ghi"), "f_other": (3, "bên kia không"),
    "f_share": (3, "Muốn chia sẻ"), "f_shm": (3, "shared memory"),
    # beat 4
    "t_thread": (4, "Thread là"), "t_same": (4, "Các thread của"), "t_common": (4, "dùng chung"), "t_data": (4, "data"), "t_heap": (4, "heap"),
    "t_own": (4, "Nhưng mỗi"), "t_stack": (4, "stack"), "t_reg": (4, "thanh ghi"),
    # beat 5
    "c_py": (5, "Thử bằng"), "c_thr": (5, "thread sửa"), "c_see": (5, "thì process chính"), "c_child": (5, "Process con"), "c_own": (5, "trong vùng nhớ"), "c_old": (5, "nên process cha"),
    # beat 6
    "r_easy": (6, "chia sẻ dữ liệu dễ"), "r_clash": (6, "cũng dễ đụng"), "r_two": (6, "Hai thread cùng ghi"), "r_time": (6, "kết quả phụ thuộc"),
    "r_vary": (6, "có thể khác"), "r_race": (6, "race condition"), "r_51": (6, "như số 51"),
    # beat 7
    "s_linux": (7, "Trên Linux"), "s_bad": (7, "truy cập bộ nhớ sai"), "s_sig": (7, "sinh tín hiệu"), "s_term": (7, "kết thúc cả"),
    "s_iso": (7, "Còn process"), "s_other": (7, "lỗi ở một bên"),
    # beat 8
    "e_but": (8, "Nhưng thread"), "e_sep": (8, "với tác vụ"), "e_less": (8, "ít chia sẻ"), "e_proc": (8, "process hợp"),
    "e_sum": (8, "Tóm lại"), "e_p": (8, "process là bộ nhớ"), "e_t": (8, "thread là chung"), "e_easy": (8, "dễ chia sẻ"),
}
# beats whose cues must follow the spoken words closely (the 1.8 s floor made beat 6 lag +0.4..1.0 s); every cue still >= 1.4 s
MIN_CUE = {5: 1.42}
GLUE = {"bộ nhớ", "chia sẻ", "dữ liệu", "tín hiệu", "thanh ghi", "tác vụ", "vùng nhớ", "race condition", "shared memory", "cả process", "đang chạy", "địa chỉ", "thực thi", "toàn cục", "mặc định", "kết thúc", "thời điểm", "process hợp", "process cha", "process con", "thread của", "sinh tín", "chương trình", "đang chạy", "cùng cộng"}


def read_json(p): return json.loads(p.read_text(encoding="utf-8"))
def word(v): return re.sub(r"[^\w]", "", v.casefold())
def nfc(s): return unicodedata.normalize("NFC", s)


def word_starts(text, beat):
    planned = [word(x) for x in text.split(' ')]
    spoken = [word(x["w"]) for x in beat["words"]]
    m = difflib.SequenceMatcher(None, planned, spoken, autojunk=False)
    anchors = {0: beat["start"], len(planned): beat["end"]}
    for b in m.get_matching_blocks():
        for c in range(b.size):
            anchors[b.a + c] = max(beat["start"], beat["words"][b.b + c]["t0"])
    ticks = sorted(anchors); res = []
    for l, r in zip(ticks, ticks[1:]):
        for i in range(l, r):
            res.append(anchors[l] + (i - l) / (r - l) * (anchors[r] - anchors[l]))
    # starts must be non-decreasing
    for i in range(1, len(res)): res[i] = max(res[i], res[i - 1])
    return res


def wrap(text, lim=30):
    if len(text) <= lim: return text
    ws = text.split(' ')
    ch = [(" ".join(ws[:i]), " ".join(ws[i:])) for i in range(1, len(ws))]
    ch = [p for p in ch if max(map(len, p)) <= lim]
    assert ch, text
    def score(p):
        join = " ".join(map(word, (p[0].split(' ')[-1], p[1].split(' ')[0])))
        return abs(len(p[0]) - len(p[1])) + 18 * (join in GLUE) - (7 if p[0][-1] in ",.?:;" else 0)
    return "\n".join(min(ch, key=score))


def main():
    vo = read_json(EPISODE / "assets/audio/vo.vi/vo.json")
    al = read_json(VIDEO / "words.json")
    assert [b["beat"] for b in al] == [b["beat"] for b in vo["beats"]]
    assert len(CAPTIONS) + 1 == len(al)
    duration = math.ceil((vo["total"] + 1) * FPS) / FPS
    q = lambda t: round(t * FPS) / FPS
    cuts = [q(b["start"]) for b in vo["beats"]]
    hits, cues, spans = {}, [], []
    for i, (beat, heard) in enumerate(zip(vo["beats"], al)):
        text = nfc(beat["text"]); starts = word_starts(text, heard)
        secs = [nfc(s) for s in CAPTIONS[i].split(" | ")] if i < len(CAPTIONS) else [text]
        assert " ".join(secs) == text, (secs, text)
        for name, (n, ph) in ACTIONS.items():
            if n == beat["beat"]:
                assert ph in text, (name, ph)
                pre = text[:text.index(ph)].rstrip(' '); idx = len(pre.split(' ')) if pre else 0
                hits[name] = q(starts[idx])
        off = 0; c0 = starts[0]
        avail = min(beat["start"] + beat["duration"] + 0.25, cuts[i + 1] if i + 1 < len(cuts) else duration)
        mn = min(MIN_CUE.get(i, 1.8), (avail - c0) / len(secs))
        for j, s in enumerate(secs):
            t0 = c0; off += len(s.split(' ')); last = off == len(starts); t1 = avail
            if not last:
                rem = len(secs) - j - 1
                t1 = max(t0 + mn, min(starts[off], avail - mn * rem))
            c0 = t1
            cues.append({"t0": round(t0, 3), "t1": round(t1, 3), "text": wrap(s).replace(' ', ' ') if False else wrap(s), "burn": i < len(CAPTIONS)})
    for c in cues:
        assert all(len(l) <= 30 for l in c["text"].split("\n")), c
        if c["burn"]: assert c["t1"] - c["t0"] >= 1.4, c
    onscreen = read_json(VIDEO / "onscreen.json")
    T = {"duration": duration, "fps": FPS, "cuts": cuts, "hits": hits, "cues": cues, "code": onscreen["code"], "output": onscreen["output"]}
    (VIDEO / "timeline.json").write_text(json.dumps(T, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(cuts); print(f"{duration:.2f} s · {len(cues)} cues · {len(hits)} hits")
    for c in cues: print(f"{c['t0']:05.2f}-{c['t1']:05.2f} ({c['t1']-c['t0']:.1f}) {c['text'].replace(chr(10), ' / ')}")
    print({k: round(v, 2) for k, v in hits.items()})


if __name__ == "__main__":
    main()
