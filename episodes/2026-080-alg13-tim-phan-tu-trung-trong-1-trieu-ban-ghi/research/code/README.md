# research/code — ALG-13

| File | Nội dung |
|---|---|
| `dedup_demo.py` | Demo đầy đủ có `assert`: 2 cách tìm trùng (vòng lặp lồng nhau vs set), đếm phép so sánh (n(n-1)/2) và số lần tra set, kiểm tra hai cách cho cùng kết quả, đối tượng không hashable (list/dict/set), `{1, 1.0, True}` là 1 phần tử, trường hợp xấu (mọi hash bằng nhau), kích thước bộ nhớ, đo thời gian. Dữ liệu là **giả định** (id sinh tự động). |
| `snippet.py` | Bản đề xuất lên màn hình (ASCII, 19 dòng). Output: `snippet_output.txt`. |
| `output.txt` | Output thật của `dedup_demo.py`. |

## Môi trường
- Ngày chạy: 2026-12-06; Python 3.9.6 (`/usr/bin/python3`), macOS arm64, `python3 -I`.
- Docs tham chiếu: Python 3.15.2.
- Thời gian/bộ nhớ trong output là **đo trên máy này**, không phổ quát. Dòng "extrapolated ... ~19197 s" là **ước lượng ngoại suy**, không đo; không đưa lên hình như số đo.

## Chạy lại
```
python3 -I dedup_demo.py
python3 -I snippet.py
```
