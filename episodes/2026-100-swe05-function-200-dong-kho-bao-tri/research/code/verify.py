"""Run the demonstrated inputs before and after extracting functions."""

import json
import sys

from demo import after, before, count_items


def verify():
    single = [("  An  ", 2)]
    multiple = [("  An ", 2), ("Bình", 3)]
    cases = [
        ([], " | Tổng: 0"),
        (single, "An | Tổng: 2"),
        (multiple, "An, Bình | Tổng: 5"),
    ]
    for orders, expected in cases:
        assert before(orders) == after(orders) == expected
    total = count_items(multiple)
    assert total == 5
    return {
        "before": before(multiple),
        "after": after(multiple),
        "isolated": f"count_items(orders) → {total}",
    }


if __name__ == "__main__":
    result = verify()
    if "--json" in sys.argv:
        print(json.dumps(result, ensure_ascii=False))
    else:
        print("Python", sys.version.split()[0])
        print("Trước:", result["before"])
        print("Sau:", result["after"])
        print(result["isolated"])
        print("Khớp đầu ra với danh sách trống, một đơn và nhiều đơn.")
