"""Mốc hình, âm và phụ đề cho bản telestrator của SWE-02 → timeline.json.

Đầu vào : assets/audio/vo.vi/vo.json (lời đọc đã render), words.json (Whisper), onscreen.json (research/code/onscreen_telestrator.py).
Đầu ra  : timeline.json  { fps, duration, cuts, cues, K, scenes, segs, freezes, grooves, events, onscreen }
Mọi mốc VO lấy từ từ-nói thật; phần còn lại là cấu trúc của phim (xem TREATMENT.md).
"""
import difflib
import json
import math
from pathlib import Path
import re

VIDEO = Path(__file__).resolve().parents[1]
EPISODE = VIDEO.parent
FPS = 30
fr = lambda t: round(t * FPS) / FPS

CAPTIONS = [
    "Màn hình báo đã xuất báo cáo. | Nhưng tệp đâu rồi? Xem thử một tình huống giả định trong Python.",
    "Tác vụ cần ghi một tệp báo cáo. | Lần này, mình mô phỏng việc thiếu quyền ghi. | Hàm ghi phát sinh lỗi ngay trước khi tạo tệp.",
    "Chương trình bắt lỗi ở đây. | Bên trong khối xử lý chỉ có một dòng, | và dòng đó chẳng làm gì. | Thế là chương trình chạy tiếp đến lệnh in thông báo thành công.",
    "Người chạy thấy báo thành công dù báo cáo chưa được tạo. | Từ thông báo đó, họ cũng chẳng biết | rằng sự cố nằm ở quyền ghi.",
    "Ở đây, hàm xuất không thể tự sửa quyền ghi. | Bỏ khối bắt lỗi đi để lỗi truyền lên. | Khi hàm ghi thất bại, dòng báo thành công bên dưới sẽ không chạy.",
    "Chạy lại khi ghi được tệp thì thông báo thành công mới xuất hiện. | Nếu tầng gọi có thể báo lỗi cho người dùng | hoặc chọn một cách xử lý phù hợp, đó là nơi để bắt lỗi.",
    "Với việc bắt buộc như ghi báo cáo, | hãy chỉ báo xong sau khi việc đó thực sự hoàn tất.",
]
NBSP = " "
GLUE = ["không thể", "báo thành công", "bên dưới", "sẽ không chạy", "tự sửa", "thành công", "báo cáo", "xử lý", "phù hợp", "thiếu quyền", "quyền ghi", "tình huống", "giả định", "không chạy", "bắt lỗi", "truyền lên"]


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def word(value):
    return re.sub(r"[^\w]", "", value.casefold())


def word_starts(text, beat):
    planned = [word(token) for token in text.split(" ")]
    spoken = [word(token["w"]) for token in beat["words"]]
    matcher = difflib.SequenceMatcher(None, planned, spoken, autojunk=False)
    anchors = {0: beat["start"], len(planned): beat["end"]}
    for block in matcher.get_matching_blocks():
        for count in range(block.size):
            anchors[block.a + count] = max(beat["start"], beat["words"][block.b + count]["t0"])
    ticks = sorted(anchors)
    result = []
    for left, right in zip(ticks, ticks[1:]):
        for index in range(left, right):
            amount = (index - left) / (right - left)
            result.append(anchors[left] + amount * (anchors[right] - anchors[left]))
    return result


def wrap(text):
    if len(text) <= 33:
        return text
    words = text.split(" ")
    choices = [(" ".join(words[:i]), " ".join(words[i:])) for i in range(1, len(words))]
    choices = [pair for pair in choices if max(map(len, pair)) <= 36]
    assert choices, text

    def score(pair):
        join = (pair[0].split(" ")[-1] + " " + pair[1].split(" ")[0]).casefold().strip(",.")
        punct = 7 if pair[0][-1] in ",.?" else 0
        glued = any(join in g for g in GLUE)
        return abs(len(pair[0]) - len(pair[1])) + 18 * glued - punct

    return "\n".join(min(choices, key=score))


def main():
    vo = read_json(EPISODE / "assets/audio/vo.vi/vo.json")
    aligned = read_json(VIDEO / "words.json")
    onscreen = read_json(VIDEO / "onscreen.json")
    duration = math.ceil((vo["total"] + 1) * FPS) / FPS
    cuts = [fr(b["start"]) for b in vo["beats"]]
    starts = {}
    cues = []
    texts = {}
    for i, (beat, heard) in enumerate(zip(vo["beats"], aligned)):
        text = beat["text"]
        texts[beat["beat"]] = (text, word_starts(text, heard))
        sections = CAPTIONS[i].split(" | ") if i < len(CAPTIONS) else [text]
        assert " ".join(sections) == text, (sections, text)
        offset, cue_start = 0, texts[beat["beat"]][1][0]
        until = min(beat["start"] + beat["duration"] + 0.25, cuts[i + 1] if i + 1 < len(cuts) else duration)
        minimum = min(1.8, (until - cue_start) / len(sections))
        st = texts[beat["beat"]][1]
        for j, section in enumerate(sections):
            t0 = cue_start
            offset += len(section.split(" "))
            t1 = until
            if offset != len(st):
                remaining = len(sections) - j - 1
                t1 = max(t0 + minimum, min(st[offset], until - minimum * remaining))
            cue_start = t1
            cues.append({"t0": round(t0, 3), "t1": round(t1, 3), "text": wrap(section).replace(" ", " "), "burn": i < len(CAPTIONS)})

    def T(beat, phrase):
        text, st = texts[beat]
        low = text.casefold(); phrase = phrase.casefold()
        assert phrase in low, (beat, phrase)
        return fr(max(st[len(low[:low.index(phrase)].split())], vo["beats"][beat - 1]["start"] - 0.1))

    # ---- mốc theo lời đọc ----
    K = {
        "ring_msg": max(0.4, T(1, "đã xuất")),
        "red_zero": T(1, "tệp đâu"),
        "rewind0": T(1, "Python"),
        "strike": T(2, "thiếu quyền"),
        "nofile": T(2, "ngay trước"),
        "skip": T(3, "dòng đó"),
        "noact": T(3, "chẳng làm gì"),
        "row2": T(4, "chưa được tạo"),
        "row3": T(4, "Từ thông báo") - 0.1,
        "circle3": T(4, "sự cố"),
        "fnlabel": T(5, "tự sửa"),
        "del": T(5, "bỏ khối"),
        "up": T(5, "truyền lên"),
        "norun": T(5, "sẽ không chạy"),
        "caller": T(6, "Nếu tầng gọi"),
        "caller2": T(6, "hoặc chọn"),
        "stamp": T(7, "chỉ báo xong"),
    }
    K = {k: fr(v) for k, v in K.items()}
    wipes = [fr(cuts[3]), fr(cuts[4]), fr(cuts[7])]            # 19.875, 26.54, 48.25 (quét vàng)
    SRC = {"strike": 3.33, "except": 3.93, "pass": 4.45, "print": 5.4, "end_bad": 6.65}
    P0 = fr(K["strike"] - SRC["strike"])                        # đầu lần chạy 1× của bản lỗi
    R2 = fr(T(3, "lệnh in") - (SRC["print"] - SRC["pass"]))
    F_EXC = fr(cuts[2] - 0.12 + (SRC["except"] - SRC["strike"]) / 0.6)   # đóng băng ② tại except
    F_PASS0 = fr(14.4)
    F_PASS = fr(F_PASS0 + (SRC["pass"] - SRC["except"]) / 0.7)           # đóng băng ③ tại pass
    BAD_END = fr(R2 + SRC["end_bad"] - SRC["pass"])
    FD0 = fr(K["strike"] + 0.0 if False else T(5, "thất bại") - 0.9)    # đầu lần chạy bản sửa (lỗi ở src 0.9)
    FD_END = fr(FD0 + 2.3)
    REW2 = fr(cuts[5])
    FO0 = fr(REW2 + 0.5)
    FO_END = fr(FO0 + 2.2)
    FLAT0, FLAT1 = fr(cuts[6] - 0.1), fr(cuts[6] + 0.55)
    K.update(P0=P0, R2=R2, F_EXC=F_EXC, F_PASS=F_PASS, BAD_END=BAD_END, FD0=FD0, FD_END=FD_END, REW2=REW2, FO0=FO0,
             FO_END=FO_END, FLAT0=FLAT0, FLAT1=FLAT1, resume1=fr(cuts[2] - 0.12), resume2=F_PASS0)

    # ---- đoạn quay (clip) : film t → src giây ----  s0,s1 nội suy tuyến tính (ease: 'io' cho tua)
    # glyph: freeze | play | slow | rew ; mode: analysis | live | replay
    segs = [
        dict(t0=0, t1=K["rewind0"], clip="bad", s0=SRC["end_bad"], s1=SRC["end_bad"], glyph="freeze", mode="analysis"),
        dict(t0=K["rewind0"], t1=P0, clip="bad", s0=SRC["end_bad"], s1=0, glyph="rew", mode="replay", ease="io"),
        dict(t0=P0, t1=K["strike"], clip="bad", s0=0, s1=SRC["strike"], glyph="play", mode="live"),
        dict(t0=K["strike"], t1=K["resume1"], clip="bad", s0=SRC["strike"], s1=SRC["strike"], glyph="freeze", mode="analysis", freeze=1),
        dict(t0=K["resume1"], t1=F_EXC, clip="bad", s0=SRC["strike"], s1=SRC["except"], glyph="slow", mode="live"),
        dict(t0=F_EXC, t1=F_PASS0, clip="bad", s0=SRC["except"], s1=SRC["except"], glyph="freeze", mode="analysis", freeze=2),
        dict(t0=F_PASS0, t1=F_PASS, clip="bad", s0=SRC["except"], s1=SRC["pass"], glyph="slow", mode="live"),
        dict(t0=F_PASS, t1=R2, clip="bad", s0=SRC["pass"], s1=SRC["pass"], glyph="freeze", mode="analysis", freeze=3),
        dict(t0=R2, t1=BAD_END, clip="bad", s0=SRC["pass"], s1=SRC["end_bad"], glyph="play", mode="live"),
        dict(t0=BAD_END, t1=wipes[0], clip="bad", s0=SRC["end_bad"], s1=SRC["end_bad"], glyph="freeze", mode="analysis"),
        # --- chiếu lại bản sửa (sau quét vàng thứ hai) ---
        dict(t0=wipes[1], t1=FD0, clip="denied", s0=0, s1=0, glyph="freeze", mode="fix"),
        dict(t0=FD0, t1=FD_END, clip="denied", s0=0, s1=2.3, glyph="play", mode="live"),
        dict(t0=FD_END, t1=REW2, clip="denied", s0=2.3, s1=2.3, glyph="freeze", mode="analysis", freeze=4),
        dict(t0=REW2, t1=FO0, clip="denied", s0=2.3, s1=0, glyph="rew", mode="replay", ease="io"),
        dict(t0=FO0, t1=FO_END, clip="ok", s0=0, s1=2.2, glyph="play", mode="live"),
        dict(t0=FO_END, t1=FLAT0, clip="ok", s0=2.2, s1=2.2, glyph="freeze", mode="analysis"),
    ]
    for a, b in zip(segs, segs[1:]):
        if a["clip"] == b["clip"] or True:
            assert a["t1"] <= b["t0"] + 1e-6 or b["t0"] == wipes[1], (a, b)

    scenes = [
        dict(name="footage1", t0=0, t1=wipes[0]),
        dict(name="board1", t0=wipes[0], t1=wipes[1]),
        dict(name="footage2", t0=wipes[1], t1=FLAT1),
        dict(name="board2", t0=FLAT1, t1=wipes[2]),
        dict(name="outro", t0=wipes[2], t1=duration),
    ]
    freezes = [dict(t=s["t0"], t1=s["t1"], n=s["freeze"]) for s in segs if s.get("freeze")]

    # ---- sự kiện âm thanh (t, kind) ----
    ev = []
    add = lambda t, k, **kw: ev.append(dict(t=round(t, 3), k=k, **kw))
    add(K["ring_msg"], "ring"); add(K["red_zero"], "red")
    add(K["rewind0"], "rewind", d=P0 - K["rewind0"])
    for w in wipes: add(w - 0.17, "wipe")
    add(K["strike"], "freeze"); add(K["strike"] + .05, "error"); add(K["strike"] + .5, "ring"); add(K["nofile"], "red")
    add(K["resume1"], "bolt"); add(F_EXC, "freeze"); add(F_EXC + .15, "ring")
    add(F_PASS, "freeze"); add(K["skip"], "red"); add(K["noact"], "label")
    add(R2 + 1.45, "path"); add(R2 + (SRC["print"] - SRC["pass"]), "type")
    add(R2 + 1.55 + 0.0, "goal", d=.5)
    add(wipes[0] + .25, "tick"); add(K["row2"], "tick"); add(K["row3"], "tick")
    add(K["row2"] + .2, "circle"); add(K["circle3"], "circle")
    add(K["fnlabel"], "ring"); add(K["del"], "red"); add(K["del"] + .35, "fold"); add(K["up"], "bolt"); add(K["up"] + .3, "label")
    add(FD0 + 0.9, "error"); add(FD0 + .95, "freeze_soft"); add(K["norun"], "tick")
    add(FD_END, "label")
    add(REW2, "rewind", d=FO0 - REW2)
    add(FO0 + .58, "file"); add(FO0 + .6, "goal", d=.5, side="file"); add(FO0 + 1.6, "goal", d=.5); add(FO0 + 1.2, "type")
    add(K["caller"], "ring"); add(K["caller2"], "tick")
    add(FLAT0, "flatten", d=FLAT1 - FLAT0); add(K["stamp"], "stamp"); add(wipes[2] + .2, "tick")
    ev.sort(key=lambda e: e["t"])

    plays = [(s["t0"], s["t1"]) for s in segs if s["glyph"] in ("play", "slow")]
    timeline = dict(fps=FPS, duration=duration, cuts=cuts, cues=cues, K=K, wipes=wipes, scenes=scenes, segs=segs,
                    freezes=freezes, plays=plays, events=ev, src=SRC, onscreen=onscreen,
                    silences=[[fr(K["del"] - 0.5), fr(K["del"] + 0.05)], [fr(cuts[7] - 0.35), fr(cuts[7] + 0.05)]])
    (VIDEO / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{duration:.2f} s · {len(cues)} cues · {len(ev)} events")
    for k in ("P0", "strike", "F_EXC", "F_PASS", "R2", "BAD_END", "FD0", "FD_END", "FO0", "FO_END", "FLAT0", "FLAT1"):
        print(f"  {k:8s} {K[k]:.3f}")
    for c in cues:
        print(f"{c['t0']:05.2f}–{c['t1']:05.2f} {c['text'].replace(chr(10), ' / ')}")


if __name__ == "__main__":
    main()
