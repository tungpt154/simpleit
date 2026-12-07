# research/code — ALG-08

| File | Nội dung |
|---|---|
| `onscreen_alg08.py` | Code **trên màn hình** (4 biến thể `total`: có điều kiện dừng, thiếu điều kiện dừng, vòng lặp, biến thể "tail"; ASCII, ≤ 27 ký tự/dòng, `exec` thật) và mọi số của video, có `assert`. |
| `output.txt` | Output thật (RecursionError thật). |

## Môi trường
- Ngày chạy: 2026-12-06; Python 3.9.6 (CPython), macOS arm64; chỉ thư viện chuẩn (`sys`, `platform`).
- Chỉ có Python 3.9.6 trên máy. Docs tham chiếu là 3.15.2; không chạy được trên bản mới, nên **thông điệp lỗi, độ sâu tối đa chính xác có thể khác giữa các bản** (không dùng số 996 làm khẳng định).

## Điều output cho thấy
- `sys.getrecursionlimit()` = 1000 (mặc định).
- `total(100)` = 5050 chạy tốt; thiếu điều kiện dừng → `RecursionError: maximum recursion depth exceeded`.
- Thông điệp có thể có hậu tố tuỳ chỗ vượt giới hạn (ví dụ `... in comparison`); đừng viết cứng nguyên văn thông điệp trên hình nếu không hiện đúng output thật.
- Có điều kiện dừng đúng nhưng `total(100000)` vẫn lỗi; vòng lặp `total(100000)` = 5000050000.
- Biến thể "tail" (`total(n-1, a+n)`) vẫn lỗi ở n = 100000: Python không tối ưu tail call.
- Độ sâu tối đa chạy được ≈ 996 (khi gọi từ trong một hàm; tham khảo, phụ thuộc số frame đã dùng và phiên bản).
- `setrecursionlimit(3000)` làm `total(2500)` chạy được (chỉ để chứng minh đây là giới hạn cài đặt; **không khuyến khích**, docs cảnh báo "a too-high limit can lead to a crash").

## Chạy lại
```
python3 onscreen_alg08.py > output.txt
```
Xác định, chạy dưới 1 giây, không đo giây. Kiểm ASCII: `LC_ALL=C grep -n '[^ -~]' onscreen_alg08.py` không ra dòng nào.
