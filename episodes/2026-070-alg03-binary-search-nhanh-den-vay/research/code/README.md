# research/code — ALG-03

| File | Nội dung |
|---|---|
| `onscreen_alg03.py` | Code **trên màn hình** (`SNIPPET`, 11 dòng, ASCII, ≤ 27 ký tự/dòng, `exec` thật) + bản có bộ đếm. Mọi số của video do file này tính và `assert`: ví dụ 16 phần tử tìm 38 (lo/hi/mid từng bước); tối đa tuần tự vs chia đôi với n = 16 (16 vs 5) và n = 1.000.000 (1.000.000 vs 20, quét mọi x kể cả không có trong mảng); công thức ⌊log₂ n⌋+1 đối chiếu bằng đếm với n = 1, 2, 3, 4, 7, 8, 15, 16, 17, 100, 1000, 1.000.000; `bisect_left/right`; mảng không sắp xếp; mô phỏng tràn int32. |
| `output.txt` | Output thật. |

Định nghĩa "lần so sánh": mỗi lần đọc một phần tử `a[i]` và đối chiếu với `x` = 1 lần (cả hai thuật toán).

## Môi trường chạy
- Ngày chạy: 2026-12-06
- Python 3.9.6 (CPython), macOS arm64
- Chỉ thư viện chuẩn (`bisect`, `math`, `platform`, `sys`)

## Chạy lại
```
python3 onscreen_alg03.py > output.txt
```
Xác định (không phụ thuộc máy), không đo giây. Chạy khoảng vài chục giây vì quét mọi x với n = 1.000.000.
Kiểm ASCII: `LC_ALL=C grep -n '[^ -~]' onscreen_alg03.py` không trả về dòng nào.
Lưu ý: dòng `[C]` của n = 10^9 (30) chỉ theo công thức, không quét; các n còn lại đã quét thật.
