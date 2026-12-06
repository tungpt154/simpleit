# research/code — ALG-15

| File | Nội dung |
|---|---|
| `window_demo.py` | Demo đầy đủ có `assert`: max tổng k phần tử liên tiếp, naive (tính lại) vs sliding (cộng mới, trừ cũ); 2000 ca ngẫu nhiên (có số âm) so với oracle `sum(slice)`; đếm phép cộng bằng code; edge case k=1, k<=0, k>n; công thức `(n-k+1)(k-1)` và `(k-1)+2(n-k)`; recipe `sliding_window` của Python docs; trôi sai số float; max cửa sổ không "trừ" được. Dữ liệu **giả định**. |
| `snippet.py` | Bản đề xuất lên màn hình (ASCII, 18 dòng). Output: `snippet_output.txt` (`114 114`). |
| `output.txt` | Output thật của `window_demo.py`. |

## Môi trường
- Ngày chạy 2026-12-06; Python 3.9.6 (`/usr/bin/python3`), macOS arm64, `python3 -I`. Docs tham chiếu: Python 3.15.2.
- Thời gian đo ngẫu nhiên (n=10000, k=5000; naive ~0.11 s, sliding ~0.0006 s) chỉ để tham khảo nội bộ, **phụ thuộc máy, KHÔNG đưa lên video**; dùng số phép cộng do code đếm.

## Chạy lại
```
python3 -I window_demo.py
python3 -I snippet.py
```
