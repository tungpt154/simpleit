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

CAPTIONS = [
    "Sếp nhờ đổi cách trình bày báo cáo. | Bạn mở ra, thấy một hàm 200 dòng làm đủ việc. | Nên sửa ở đâu? Ví dụ giả định nhé.",
    "Đây là bản rút gọn. Cùng một hàm vừa làm sạch tên, | vừa tính tổng số món, vừa ghép thành dòng báo cáo.",
    "Muốn đổi câu chữ, bạn phải tìm đoạn trình bày | giữa các bước kia. Theo mình, | số dòng là dấu hiệu để xem lại. | Hãy nhìn vào các việc đang bị trộn với nhau.",
    "Thử tách mỗi phần có việc riêng | thành một hàm có tên rõ. | Hàm xuất chỉ còn gọi các bước theo thứ tự cũ.",
    "Giờ muốn sửa cách hiển thị thì tìm hàm trình bày. | Muốn kiểm tra cách tính tổng, gọi riêng hàm tính, | khỏi tạo dòng báo cáo.",
    "Mình chạy bản trước và sau với cùng dữ liệu. | Trong những ca đã thử, đầu ra khớp. | Đây là bước kiểm xem việc tách có đổi hành vi không.",
    "Theo mình, khi sửa một hàm dài, | thử hỏi phần nào có lý do thay đổi riêng. | Tách phần đó, đặt tên theo việc nó làm, | rồi chạy lại các ca kiểm tra.",
]
ACTIONS = {
    "count": (2, "vừa tính"),
    "format": (2, "vừa ghép"),
    "orchestrate": (4, "Hàm xuất"),
    "isolated": (5, "gọi riêng"),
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
    keep_together = {"thành công", "xử lý", "phù hợp", "không thể", "tình huống", "báo cáo", "dòng báo", "trình bày", "dữ liệu", "thứ tự", "dấu hiệu", "hiển thị", "tính tổng", "đã thử", "trước và"}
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
        "bad": ast.get_source_segment(source, functions["before"]).splitlines(),
        "fixed": ast.get_source_segment(source, functions["after"]).splitlines(),
    }


def main():
    vo = read_json(EPISODE / "assets/audio/vo.vi/vo.json")
    aligned = read_json(VIDEO / "words.json")
    duration = math.ceil((vo["total"] + 1) * FPS) / FPS
    cuts = [round(beat["start"] * FPS) / FPS for beat in vo["beats"]]
    hits = {}
    cues = []
    for i, (beat, heard) in enumerate(zip(vo["beats"], aligned)):
        text = beat["text"]
        starts = word_starts(text, heard)
        sections = CAPTIONS[i].split(" | ") if i < len(CAPTIONS) else [text]
        assert " ".join(sections) == text, (sections, text)
        for name, (number, phrase) in ACTIONS.items():
            if number == beat["beat"]:
                index = len(text[:text.index(phrase)].split())
                hits[name] = round(starts[index] * FPS) / FPS
        offset = 0
        cue_start = starts[0]
        available_until = min(
            beat["start"] + beat["duration"] + 0.25,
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
    hits["format"] = max(hits["format"], hits["count"] + 29 / FPS)
    results = json.loads(subprocess.check_output(
        [sys.executable, "-B", str(EPISODE / "research/code/verify.py"), "--json"], text=True
    ))
    action, output = results["isolated"].split(" → ")
    results.update({"isolatedCall": action, "isolatedValue": output})
    timeline = {"duration": duration, "cuts": cuts, "hits": hits, "cues": cues, "code": get_code(), "results": results}
    (VIDEO / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n")
    print(cuts, hits)
    print(f"{duration:.2f} s · {len(cues)} cues · {len(hits)} action hits")
    for cue in cues:
        print(f"{cue['t0']:05.2f}–{cue['t1']:05.2f} {cue['text'].replace(chr(10), ' / ')}")


if __name__ == "__main__":
    main()
