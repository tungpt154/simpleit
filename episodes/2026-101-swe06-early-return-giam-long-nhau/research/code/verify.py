"""Check return values and export exact fixtures for the film."""

import json
import sys

from demo import guarded, nested

LABELS = {
    "CLOSED": "Đã đóng",
    "FULL": "Hết chỗ",
    "OK": "Có thể đăng ký",
}
CASES = (
    (False, 1, "Đóng, còn chỗ", "CLOSED"),
    (True, 0, "Mở, hết chỗ", "FULL"),
    (True, 1, "Mở, còn chỗ", "OK"),
    (False, 0, "Đóng, hết chỗ", "CLOSED"),
    (False, 2, "Đóng, còn chỗ", "CLOSED"),
    (True, 2, "Mở, còn chỗ", "OK"),
)


def verify():
    rows = []
    for opened, seats, scenario, expected in CASES:
        before = nested(opened, seats)
        after = guarded(opened, seats)
        assert before == after == expected
        rows.append({
            "input": scenario,
            "before": before,
            "after": after,
            "label": LABELS[after],
        })
    return rows


if __name__ == "__main__":
    results = verify()
    if "--json" in sys.argv:
        print(json.dumps(results[:4], ensure_ascii=False))
    else:
        print("Python", sys.version.split()[0])
        for (opened, seats, _, _), result in zip(CASES, results):
            print(f"{opened=}, {seats=}: {result['before']} -> {result['after']}")
