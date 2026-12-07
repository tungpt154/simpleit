"""Derive captions, visual cues and code excerpts from the checked episode."""

import ast
import difflib
import json
import math
from pathlib import Path
import re

VIDEO = Path(__file__).resolve().parents[1]
EPISODE = VIDEO.parent
FPS = 24

CAPTIONS = [
    "Màn hình báo đã xuất báo cáo. | Nhưng tệp đâu rồi? Xem thử một tình huống giả định trong Python.",
    "Tác vụ cần ghi một tệp báo cáo. | Lần này, mình mô phỏng việc thiếu quyền ghi. | Hàm ghi phát sinh lỗi ngay trước khi tạo tệp.",
    "Chương trình bắt lỗi ở đây. | Bên trong khối xử lý chỉ có một dòng, | và dòng đó chẳng làm gì. | Thế là chương trình chạy tiếp đến lệnh in thông báo thành công.",
    "Người chạy thấy báo thành công dù báo cáo chưa được tạo. | Từ thông báo đó, họ cũng chẳng biết | rằng sự cố nằm ở quyền ghi.",
    "Ở đây, hàm xuất không thể tự sửa quyền ghi. | Bỏ khối bắt lỗi đi để lỗi truyền lên. | Khi hàm ghi thất bại, dòng báo thành công bên dưới sẽ không chạy.",
    "Chạy lại khi ghi được tệp thì thông báo thành công mới xuất hiện. | Nếu tầng gọi có thể báo lỗi cho người dùng | hoặc chọn một cách xử lý phù hợp, đó là nơi để bắt lỗi.",
    "Với việc bắt buộc như ghi báo cáo, | hãy chỉ báo xong sau khi việc đó thực sự hoàn tất.",
]
ACTIONS = {
    "permission": (2, "thiếu quyền"),
    "skip": (3, "và dòng đó"),
    "falseSuccess": (3, "chạy tiếp"),
    "propagate": (5, "Khi hàm ghi thất bại"),
    "trueSuccess": (6, "thông báo thành công"),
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
    keep_together = {"thành công", "xử lý", "phù hợp", "không thể", "tình huống", "báo cáo", "dòng báo"}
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
        "bad": ast.get_source_segment(source, functions["export_bad"]).splitlines(),
        "fixed": ast.get_source_segment(source, functions["export_fixed"]).splitlines(),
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
    timeline = {"duration": duration, "cuts": cuts, "hits": hits, "cues": cues, "code": get_code()}
    (VIDEO / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n")
    print(f"{duration:.2f} s · {len(cues)} cues · {len(hits)} action hits")
    for cue in cues:
        print(f"{cue['t0']:05.2f}–{cue['t1']:05.2f} {cue['text'].replace(chr(10), ' / ')}")


if __name__ == "__main__":
    main()
