"""Verify the three runs and record their observable output."""

from pathlib import Path
from subprocess import run
import sys
from tempfile import TemporaryDirectory


def main():
    directory = Path(__file__).resolve().parent
    print(sys.version.split()[0])
    with TemporaryDirectory() as tmp:
        for version, denied, expected in (
            ("bad", True, (0, True, False, False)),
            ("fixed", True, (1, False, True, False)),
            ("fixed", False, (0, True, False, True)),
        ):
            report = Path(tmp) / f"{version}-{denied}.csv"
            command = [sys.executable, "demo.py", version, str(report)]
            if denied:
                command.append("--denied")
            result = run(command, cwd=directory, text=True, capture_output=True)
            stdout = result.stdout.strip()
            stderr = result.stderr.strip().splitlines()
            has_error = bool(stderr and stderr[-1] == "PermissionError: Không có quyền ghi")
            actual = (result.returncode, stdout == "Đã xuất báo cáo", has_error, report.exists())
            assert actual == expected, (actual, expected)
            if report.exists():
                assert report.read_text(encoding="utf-8") == "item,total\nexample,1\n"
            print(f"{version}, denied={denied} · exit={result.returncode} · file={report.exists()}")
            print(stdout or stderr[-1])


if __name__ == "__main__":
    main()
