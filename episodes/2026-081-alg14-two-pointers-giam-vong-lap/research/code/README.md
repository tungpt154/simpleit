# research/code - ALG-14

| File | Nội dung |
|---|---|
| `two_pointers_demo.py` | Two-sum trên mảng đã sắp xếp: brute force vs hai con trỏ, assert bằng nhau (20.000 ca ngẫu nhiên, seed 14), đếm số cặp/bước, phản ví dụ khi mảng CHƯA sắp xếp, ca trùng/âm/rỗng. Dữ liệu giả định. |
| `snippet.py` | Bản đề xuất lên màn hình (ASCII, 15 dòng). Output: `snippet_output.txt`. |
| `output.txt` | Output thật của `two_pointers_demo.py`. |

Môi trường: Python 3.9.6 (/usr/bin/python3), macOS arm64, `python3 -I`, ngày chạy 2026-12-06.
Chạy lại: `python3 -I two_pointers_demo.py`; `python3 -I snippet.py`.

Lưu ý: "brute 499500 cặp" là số cặp i<j duyệt khi KHÔNG có đáp án (n*(n-1)/2, n=1000); hai con trỏ 999 bước = n-1. Khi có đáp án sớm, cả hai dừng sớm (ví dụ nhỏ: 12 cặp vs 6 bước).
