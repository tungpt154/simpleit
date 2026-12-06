# research/code — ALG-02

| File | Nội dung |
|---|---|
| `step_count.py` | Hai hàm **giả định** `a(n) = 100·n` bước và `b(n) = n·n` bước. Đếm bằng vòng lặp thật, assert khớp công thức. Bảng n = 10, 100, 1000; điểm giao nhau (b ít bước hơn với n = 1..99, bằng nhau tại n = 100, nhiều hơn với n ≥ 101); tỉ số b/a; kiểm 3n²+5n+7 = O(n²) (c = 15, n0 = 1; hoặc c = 4, n0 = 7); giá trị 1, log₂ n, n, n·log₂ n, n², 2^n tại n = 1000. Có `assert`. |
| `onscreen.py` | Code **trên màn hình** (ASCII, mỗi dòng ≤ 27 ký tự). Chạy thật, assert output khớp 3 dòng của video. |
| `timing_vs_steps.py` | Chỉ cho ghi chú nội bộ: hai cách tính tổng đều O(n), `timeit` (min của `repeat`) cho biết vòng lặp Python chậm hơn `sum()` ~5×. **Không dùng số giây trong video** (phụ thuộc máy). |
| `output.txt` | Output thật của cả ba file. |

## Môi trường chạy
- Ngày chạy: 2026-12-06
- Python 3.9.6 (`/usr/bin/python3`, CPython), macOS 27.2.1 (build 26B131), arm64
- Chỉ thư viện chuẩn (`math`, `io`, `contextlib`, `timeit`, `platform`)

## Chạy lại
```
python3 step_count.py
python3 onscreen.py
python3 timing_vs_steps.py
```
`step_count.py` và `onscreen.py` quyết định (không phụ thuộc máy). `timing_vs_steps.py` có số giây phụ thuộc máy; chỉ assert tỉ lệ > 1,5.

Kiểm tra ASCII: `LC_ALL=C grep -n '[^ -~]' step_count.py onscreen.py timing_vs_steps.py` không trả về dòng nào.
