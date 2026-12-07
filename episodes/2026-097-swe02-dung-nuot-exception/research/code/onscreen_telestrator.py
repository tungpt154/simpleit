"""Chuỗi và số hiện trên hình ở bản telestrator: lấy từ demo.py và output.txt, có assert.

Chạy: python3 research/code/onscreen_telestrator.py  ->  video/onscreen.json
Nguồn số: các bộ đếm trên thanh tỉ số (số thông báo thành công, số tệp được tạo, số lần PermissionError trong kết quả)
được suy ra từ output.txt (đã tạo bởi verify.py), không gõ tay.
"""
import ast
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
EPISODE = HERE.parents[1]
MESSAGE = "Đã xuất báo cáo"
ERROR_LINE = "PermissionError: Không có quyền ghi"


def parse_output(text):
    runs, current = {}, None
    for line in text.splitlines()[1:]:
        if " · exit=" in line:
            head, rest = line.split(" · exit=")
            version, denied = (part.split("=")[-1] if "=" in part else part for part in head.split(", "))
            exit_code, file_part = rest.split(" · file=")
            current = (version, denied == "True")
            runs[current] = {"exit": int(exit_code), "file": file_part == "True", "stdout": []}
        elif current:
            runs[current]["stdout"].append(line)
    return runs


def main():
    source = (HERE / "demo.py").read_text(encoding="utf-8")
    functions = {n.name: n for n in ast.parse(source).body if isinstance(n, ast.FunctionDef)}
    bad = ast.get_source_segment(source, functions["export_bad"]).splitlines()
    fixed = ast.get_source_segment(source, functions["export_fixed"]).splitlines()
    assert bad == ["def export_bad(write_report):", "    try:", "        write_report()",
                   "    except PermissionError:", "        pass", f'    print("{MESSAGE}")'], bad
    assert fixed == ["def export_fixed(write_report):", "    write_report()", f'    print("{MESSAGE}")'], fixed

    runs = parse_output((HERE / "output.txt").read_text(encoding="utf-8"))
    run_bad = runs[("bad", True)]
    run_denied = runs[("fixed", True)]
    run_ok = runs[("fixed", False)]
    assert run_bad == {"exit": 0, "file": False, "stdout": [MESSAGE]}, run_bad
    assert run_denied == {"exit": 1, "file": False, "stdout": [ERROR_LINE]}, run_denied
    assert run_ok == {"exit": 0, "file": True, "stdout": [MESSAGE]}, run_ok

    count = lambda run, s: sum(line.count(s) for line in run["stdout"])
    kind, _, reason = ERROR_LINE.partition(": ")
    data = {
        "code": {"bad": bad, "fixed": fixed},
        "message": MESSAGE,
        "error": {"kind": kind, "reason": reason},
        "bad": {"success": count(run_bad, MESSAGE), "file": int(run_bad["file"]), "permission": count(run_bad, "PermissionError")},
        "denied": {"success": count(run_denied, MESSAGE), "file": int(run_denied["file"])},
        "ok": {"success": count(run_ok, MESSAGE), "file": int(run_ok["file"])},
    }
    assert data["bad"] == {"success": 1, "file": 0, "permission": 0}
    assert data["denied"] == {"success": 0, "file": 0} and data["ok"] == {"success": 1, "file": 1}
    out = EPISODE / "video/onscreen.json"
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("ok", out.name, data["bad"], data["denied"], data["ok"])


if __name__ == "__main__":
    main()
