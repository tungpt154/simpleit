"""Verify settings and build fixtures from actual Python results."""

import json
import sys
from demo import DEFAULT, new_title, old_title


def run():
    for value, old, new in (
        (None, DEFAULT, DEFAULT),
        ("", DEFAULT, ""),
        ("Chào bạn", "Chào bạn", "Chào bạn"),
    ):
        assert (old_title(value), new_title(value)) == (old, new)
    values = (None, "", 0)
    assert [bool(value) for value in values] == [False, False, False]
    assert [not value for value in values] == [True, True, True]
    return {
        "fallback": DEFAULT,
        "oldEmpty": old_title(""),
        "fixedDefault": new_title(None),
        "fixedEmpty": new_title(""),
        "truth": [{"input": repr(value), "output": str(bool(value))} for value in values],
    }


if __name__ == "__main__":
    results = run()
    if "--json" in sys.argv:
        print(json.dumps(results, ensure_ascii=False))
    else:
        print(f"Python {sys.version.split()[0]}")
        for row in results["truth"]:
            print(f"bool({row['input']}) -> {row['output']}")
        for value in (None, "", "Chào bạn"):
            print(f"{value!r}: {old_title(value)!r} -> {new_title(value)!r}")
