# research/code — ALG-07

| File | Nội dung |
|---|---|
| `onscreen_alg07.py` | `SNIPPET` (14 dòng, ASCII, `exec` thật): đẩy 1, 2, 3 vào `list` (stack) và `deque` (queue); ra 3, 2, 1 và 1, 2, 3. Cộng: mô hình đếm số phần tử phải dịch khi `pop(0)` (n-1) vs `pop()` cuối (0), rút hết hàng đợi n phần tử = n(n-1)/2 lần dịch (n = 10: 45; 1.000: 499.500; 100.000: 4.999.950.000); undo bằng stack; BFS (queue) và DFS (stack) trên đồ thị 5 đỉnh; `IndexError` khi rỗng; `deque` hai đầu. Mọi số có `assert`. |
| `output.txt` | Output thật. |

Lưu ý: "số lần dịch" là **mô hình đếm theo mô tả của docs** (footnote [2] trang time-complexity: `pop(k)` dịch n-k-1 phần tử), không phải đo bộ nhớ thật hay đo giây. Không dùng cho tuyên bố tốc độ thực tế.

## Môi trường
- 2026-12-06, Python 3.9.6 (CPython), macOS arm64; chỉ thư viện chuẩn.
- Chạy lại: `python3 onscreen_alg07.py > output.txt` (dưới 1 giây).
- Kiểm ASCII: `LC_ALL=C grep -n '[^ -~]' onscreen_alg07.py` không trả dòng nào.
