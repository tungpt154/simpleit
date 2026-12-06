# research/code — ALG-06

| File | Nội dung |
|---|---|
| `onscreen_alg06.py` | Hai đoạn code **trên màn hình** (`A_SRC`, `B_SRC`, ASCII, ≤ 27 ký tự/dòng, `exec` thật) và các biến thể: vòng trong chạy hằng số (3), `range(i)`, nhân đôi, hai con trỏ, bộ đếm nhị phân. Mọi số do file này tính và `assert`. |
| `output.txt` | Output thật. |
| `check_b_reset.py` (E2) | Do fact-checker viết: bản `b_reset` (đặt `j = 0` trong vòng ngoài) = n(n+1)/2 (55, 5.050, 500.500), bản bỏ `j <= i` = n², kiểm lại n·⌈log₂ n⌉, tỉ lệ gấp đôi n, `range(i)` tăng dần so với `range(i+1,n)` giảm dần. |
| `check_b_reset_output.txt` | Output của E2. |

Định nghĩa "phép toán": mỗi lần chạy thân vòng trong (biến `ops` tăng 1). Không đo giây.

Kết quả chính: A (hai `for`, vòng trong `range(n)`) = n² (n = 10, 100, 1000 → 100, 10.000, 1.000.000). B (`for` + `while`, con trỏ j chỉ tăng) = n (10, 100, 1.000). Gấp đôi n: A gấp 4, B gấp 2.

## Môi trường
- 2026-12-06, Python 3.9.6 (CPython), macOS arm64, chỉ thư viện chuẩn (`math`, `platform`, `sys`).
- Chạy lại: `python3 onscreen_alg06.py > output.txt` (dưới 1 giây).
- Kiểm ASCII: `LC_ALL=C grep -n '[^ -~]' onscreen_alg06.py` không trả dòng nào.
