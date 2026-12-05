#!/usr/bin/env python3
"""Sinh research-library/catalog.md: mọi nguồn trong episodes/*/research/sources.md, gộp theo URL.

Dùng: python3 scripts/research-catalog.py   (chạy lại sau mỗi lần research xong một tập)
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "research-library" / "catalog.md"
SID = re.compile(r"^[A-Z]{1,2}\d+[a-z]?$")  # S1, E1, K2…
URL = re.compile(r"https?://[^\s)|>\]]+")


def rows(path: Path):
    """[(id, hạng, tiêu đề, url, ngày truy cập)] từ bảng nguồn của một tập; bỏ dòng tiêu đề/mẫu."""
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.startswith("| ") or line.startswith("| ID") or line.startswith("|--"):
            continue
        cols = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cols) < 5 or not SID.match(cols[0]) or not cols[2]:  # bỏ bảng phụ (khẳng định → nguồn) và dòng mẫu trống
            continue
        m = URL.search(cols[3])
        yield cols[0], cols[1], cols[2], (m.group(0).rstrip(".,;") if m else cols[3]), cols[4]


def build():
    by_url: dict[str, dict] = {}
    for src in sorted(ROOT.glob("episodes/*/research/sources.md")):
        ep = src.parts[-3]
        for sid, grade, title, url, date in rows(src):
            key = url if url.startswith("http") else f"{ep}#{sid}"  # nguồn không URL (code tự chạy, "như S2") là riêng của tập
            e = by_url.setdefault(key, {"grade": grade, "title": title, "url": url, "dates": set(), "eps": []})
            e["dates"].add(date)
            e["eps"].append(f"[{ep.split('-', 2)[2]} {sid}](../episodes/{ep}/research/sources.md)")
    lines = [
        "# Danh mục nguồn đã research (tự sinh — KHÔNG sửa tay)",
        "",
        "> Sinh bằng `python3 scripts/research-catalog.py`. Gộp theo URL; cột *Dùng ở* trỏ tới bảng nguồn gốc của tập (có trích dẫn nguyên văn).",
        "> Dùng lại nguồn phải theo quy tắc ở [README.md](README.md#quy-tắc-dùng-lại).",
        "",
        f"Tổng: **{len(by_url)}** nguồn khác nhau.",
        "",
        "| Hạng | Tiêu đề | URL | Truy cập gần nhất | Dùng ở |",
        "|---|---|---|---|---|",
    ]
    for _, e in sorted(by_url.items(), key=lambda kv: kv[1]["title"].lower()):
        title = e["title"].replace("|", "/")[:160]
        lines.append(f"| {e['grade']} | {title} | {e['url']} | {max(e['dates'])} | {', '.join(e['eps'])} |")
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return by_url


if __name__ == "__main__":
    got = build()
    assert got and all(k for k in got), "không đọc được nguồn nào — kiểm tra định dạng sources.md"
    print(f"{OUT.relative_to(ROOT)}: {len(got)} nguồn")
