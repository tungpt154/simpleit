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
FPS = 30

CAPTIONS = [
    "Lớp còn chỗ, nhưng đã đóng đăng ký. | Hàm trả lời gì? Thử đọc ví dụ giả định này nhé.",
    "Ở bản đầu, điều kiện còn chỗ nằm bên trong điều kiện đang mở. | Muốn đọc tới nhánh có thể đăng ký, | bạn đi qua hai tầng kiểm tra.",
    "Đổi cách viết. Nếu đăng ký đã đóng, trả kết quả ngay. | Lần gọi hàm kết thúc ở đó, | nên nó bỏ qua bước kiểm tra số chỗ.",
    "Nếu vẫn mở mà hết chỗ, trả kết quả hết chỗ. | Qua cả hai bước, dòng cuối báo có thể đăng ký. | Dòng này bớt thụt vào.",
    "Chạy thử bản trước và sau. Với lớp đang mở, | hết chỗ vẫn báo hết chỗ, | còn chỗ vẫn báo có thể đăng ký.",
    "Quay lại câu đầu. Đã đóng thì báo đã đóng. | Ngay cả khi lớp cũng hết chỗ, kết quả vẫn vậy, | vì điều kiện đóng được kiểm tra trước.",
    "Trong ví dụ này, hai điều kiện nằm cùng cấp. | Mỗi điều kiện dừng đi kèm kết quả, | còn dòng cuối dành cho ca hợp lệ. | Nhìn từ trên xuống dễ hiểu hơn.",
    "Ít tầng lồng giúp luồng xử lý bớt phức tạp. | Khi sửa hay thêm điều kiện dừng, | theo mình, để chúng cùng một chỗ sẽ dễ bảo trì hơn. | Nhớ kiểm lại thứ tự ưu tiên.",
    "Trả về sớm còn giúp bỏ qua phần xử lý phía sau. | Ví dụ, khi lớp đã đóng, | hàm bỏ qua phép kiểm tra số chỗ.",
    "Theo mình, nên trả về sớm khi đầu vào sai, | người dùng thiếu quyền, hoặc trạng thái chưa cho phép làm tiếp. | Ví dụ, lớp đã đóng đăng ký.",
    "Cách này cũng hợp với trường hợp biên có kết quả riêng, | hoặc hàm có nhiều điều kiện buộc phải dừng. | Hãy kiểm cả ca có nhiều lý do cùng đúng.",
    "Quá nhiều điểm trả về rải rác có thể làm luồng khó theo dõi. | Nếu đã mở tệp hay giữ khóa, | hãy bảo đảm tài nguyên được giải phóng trên mọi đường thoát.",
]
ACTIONS = {
    "nestedCheck": (2, "nằm bên trong"),
    "nestedOK": (2, "có thể đăng ký"),
    "closedExit": (3, "trả kết quả"),
    "fullExit": (4, "trả kết quả"),
    "normalExit": (4, "Qua cả hai bước"),
    "rowA": (5, "hết chỗ vẫn"),
    "rowB": (5, "còn chỗ vẫn"),
    "rowC": (6, "Đã đóng thì"),
    "both": (6, "Ngay cả"),
    "benefitOutcome": (7, "Mỗi điều kiện"),
    "benefitMain": (7, "còn dòng cuối"),
    "maintain": (8, "Khi sửa"),
    "priority": (8, "Nhớ kiểm"),
    "permission": (10, "người dùng thiếu quyền"),
    "state": (10, "hoặc trạng thái"),
    "manyGuards": (11, "hoặc hàm"),
    "overlapCheck": (11, "Hãy kiểm"),
    "resources": (12, "Nếu đã mở"),
    "cleanup": (12, "hãy bảo đảm"),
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
    keep_together = {"thành công", "xử lý", "phù hợp", "không thể", "tình huống", "báo cáo", "dòng báo", "trình bày", "dữ liệu", "thứ tự", "dấu hiệu", "đăng ký", "còn chỗ", "hết chỗ", "trả về", "điều kiện", "kiểm tra", "lý do", "dòng cuối", "trước và", "tài nguyên", "giải phóng", "đường thoát", "bảo trì"}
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
        "bad": ast.get_source_segment(source, functions["nested"]).splitlines(),
        "fixed": ast.get_source_segment(source, functions["guarded"]).splitlines(),
    }


def main():
    vo = read_json(EPISODE / "assets/audio/vo.vi/vo.json")
    aligned = read_json(VIDEO / "words.json")
    assert [beat["beat"] for beat in aligned] == [beat["beat"] for beat in vo["beats"]]
    assert len(CAPTIONS) + 1 == len(aligned)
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
    results = json.loads(subprocess.check_output(
        [sys.executable, "-B", str(EPISODE / "research/code/verify.py"), "--json"], text=True
    ))
    timeline = {"duration": duration, "cuts": cuts, "hits": hits, "cues": cues, "code": get_code(), "results": results}
    (VIDEO / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n")
    print(cuts, hits)
    print(f"{duration:.2f} s · {len(cues)} cues · {len(hits)} action hits")
    for cue in cues:
        print(f"{cue['t0']:05.2f}–{cue['t1']:05.2f} {cue['text'].replace(chr(10), ' / ')}")


if __name__ == "__main__":
    main()
