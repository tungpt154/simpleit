"""Derive captions, visual cues and code excerpts from the checked episode."""

import ast
import difflib
import json
import math
from pathlib import Path
import re
import subprocess
import sys

VIDEO = Path(__file__).resolve().parents[1]
EPISODE = VIDEO.parent
FPS = 24

# 120 BPM. Staging changes land on beat starts. New sets start on bar lines.
STEP = 0.5
BAR = 4 * STEP
ROUNDS = {0, 3, 4, 7}

CAPTIONS = [
    "Bạn xóa lời chào để nó biến mất. | Vừa lưu xong, chữ Xin chào lại hiện ra. Bạn đoán vì sao?",
    "Trong ví dụ này, None nghĩa là chưa đặt lời chào, | nên dùng câu mặc định. | Chuỗi rỗng nghĩa là bạn đã chọn để trống.",
    "Hàm cũ kiểm tra theo kiểu: | nếu giá trị được xem là sai, dùng câu mặc định. | Thế là nó thay cả chuỗi rỗng bằng Xin chào.",
    "Trong Python, cả ba giá trị trên bảng | đều cho kết quả sai khi thử đúng sai. | Chúng có cùng kết quả kiểm tra dù ý nghĩa khác nhau.",
    "Muốn giữ lựa chọn để trống? Chỉ kiểm tra trường hợp chưa đặt. | Hàm dùng câu mặc định khi điều kiện này khớp. | Các chuỗi được trả về nguyên vẹn.",
    "Chạy lại nhé. Nếu bạn chưa đặt lời chào, | vẫn thấy Xin chào. Nếu đã chọn để trống, | lời chào biến mất như mong muốn.",
    "Khi giá trị rỗng vẫn hợp lệ, | hãy kiểm tra đúng điều kiện thiếu dữ liệu của bạn. | Với ví dụ này, điều kiện đó là None.",
]
ACTIONS = {
    "emptyMeaning": (2, "Chuỗi rỗng"),
    "override": (3, "Thế là"),
    "truthReveal": (4, "đều cho"),
    "falsy": (4, "Chúng có"),
    "identity": (5, "Chỉ kiểm tra"),
    "keepEmpty": (6, "Nếu đã chọn"),
}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def word(value):
    return re.sub(r"[^\w]", "", value.casefold())


def word_starts(text, beat):
    planned = [word(token) for token in text.split()]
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
    words = text.split()
    choices = [(" ".join(words[:i]), " ".join(words[i:])) for i in range(1, len(words))]
    choices = [pair for pair in choices if max(map(len, pair)) <= 36]
    assert choices, text
    keep_together = {"thành công", "xử lý", "phù hợp", "không thể", "tình huống", "chuỗi rỗng", "mặc định", "lời chào", "dữ liệu", "điều kiện", "trường hợp", "kiểm tra"}
    def score(pair):
        join = " ".join(map(word, (pair[0].split()[-1], pair[1].split()[0])))
        punctuation = 7 if pair[0][-1] in ",.?" else 0
        return abs(len(pair[0]) - len(pair[1])) + 18 * (join in keep_together) - punctuation
    lines = min(choices, key=score)
    return "\n".join(lines)


def get_code():
    source = (EPISODE / "research/code/demo.py").read_text(encoding="utf-8")
    functions = {node.name: node for node in ast.parse(source).body if isinstance(node, ast.FunctionDef)}
    return {
        "bad": ast.get_source_segment(source, functions["old_title"]).splitlines(),
        "fixed": ast.get_source_segment(source, functions["new_title"]).splitlines(),
    }


def main():
    vo = read_json(EPISODE / "assets/audio/vo.vi/vo.json")
    aligned = read_json(VIDEO / "words.json")
    assert len(vo["beats"]) == len(aligned)
    schedule = []
    end_previous = 0.0
    for index, beat in enumerate(vo["beats"]):
        headroom = 0.22 if index else 0
        quantum = BAR if index in ROUNDS else STEP
        start = math.ceil((end_previous + headroom) / quantum) * quantum
        schedule.append({"beat": beat["beat"], "start": start, "duration": beat["duration"]})
        end_previous = start + beat["duration"]
    duration = math.ceil((end_previous + 1) / STEP) * STEP
    cuts = [beat["start"] for beat in schedule]

    hits = {}
    cues = []
    for i, (beat, heard) in enumerate(zip(vo["beats"], aligned)):
        text = beat["text"]
        delta = cuts[i] - beat["start"]
        starts = [time + delta for time in word_starts(text, heard)]
        sections = CAPTIONS[i].split(" | ") if i < len(CAPTIONS) else [text]
        assert " ".join(sections) == text, (sections, text)
        for name, (number, phrase) in ACTIONS.items():
            if number == beat["beat"]:
                index = len(text[:text.index(phrase)].split())
                hits[name] = round(starts[index] / STEP) * STEP
        offset = 0
        cue_start = starts[0]
        available_until = min(
            cuts[i] + beat["duration"] + 0.40,
            cuts[i + 1] if i + 1 < len(cuts) else duration,
        )
        minimum = min(1.8, (available_until - cue_start) / len(sections))
        for j, section in enumerate(sections):
            t0 = cue_start
            offset += len(section.split())
            last = offset == len(starts)
            t1 = available_until
            if not last:
                remaining = len(sections) - j - 1
                t1 = max(t0 + minimum, min(starts[offset], available_until - minimum * remaining))
            cue_start = t1
            cues.append({"t0": round(t0, 3), "t1": round(t1, 3), "text": wrap(section), "burn": i < len(CAPTIONS)})

    # Keep the three answer stamps on successive beats, then introduce the term.
    hits["falsy"] = max(hits["falsy"], hits["truthReveal"] + 1.0)
    fixtures = json.loads(subprocess.check_output(
        [sys.executable, "-B", str(EPISODE / "research/code/verify.py"), "--json"], text=True
    ))
    timeline = {
        "duration": duration, "cuts": cuts, "beats": schedule, "hits": hits,
        "cues": cues, "code": get_code(), "fixtures": fixtures,
    }
    (VIDEO / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n")
    print("Starts:", cuts, "Hits:", hits)
    print(f"{duration:.2f} s · {len(cues)} cues · {len(hits)} action hits")
    for cue in cues:
        print(f"{cue['t0']:05.2f}–{cue['t1']:05.2f} {cue['text'].replace(chr(10), ' / ')}")


if __name__ == "__main__":
    main()
