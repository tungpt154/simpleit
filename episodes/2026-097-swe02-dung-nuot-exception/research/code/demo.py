"""Export a synthetic CSV, optionally simulating a denied write."""

import argparse
from pathlib import Path


def write_report(destination, denied):
    if denied:
        raise PermissionError("Không có quyền ghi")
    destination.write_text("item,total\nexample,1\n", encoding="utf-8")


def export_bad(write_report):
    try:
        write_report()
    except PermissionError:
        pass
    print("Đã xuất báo cáo")


def export_fixed(write_report):
    write_report()
    print("Đã xuất báo cáo")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("version", choices=("bad", "fixed"))
    parser.add_argument("destination", type=Path)
    parser.add_argument("--denied", action="store_true")
    args = parser.parse_args()

    def write():
        write_report(args.destination, args.denied)

    export = export_bad if args.version == "bad" else export_fixed
    export(write)


if __name__ == "__main__":
    main()
