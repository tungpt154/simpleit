# research/code — ALG-05

| File | Nội dung |
|---|---|
| `onscreen_alg05.py` | Code **trên màn hình** (`SNIPPET`, 14 dòng, ASCII, ≤ 27 ký tự/dòng, `exec` thật): hash table chaining 8 bucket, hàm băm tự viết `sum(map(ord, k)) % M`. Mọi số của video do file này tính và `assert`: [B] 6 khoá -> bucket (collision: dog và owl cùng bucket 2), số so sánh khi tra; [C] 1.000 khoá "user0".."user999", số so sánh trung bình/tối đa theo M và load factor, hash tệ h(k)=0; [D] `dict` thật: khoá không hash được, `hash(0..3)`, `hash(1)==hash(1.0)==hash(True)`, `hash('cat')` khác nhau giữa hai tiến trình với `PYTHONHASHSEED` khác nhau. |
| `output.txt` | Output thật. |

Định nghĩa "so sánh": mỗi lần so khoá trong bucket với khoá cần tìm (`a == k`). Bước tính hash và nhảy tới bucket **không** tính là so sánh.

## Môi trường
- Ngày chạy: 2026-12-06; Python 3.9.6 (CPython), macOS arm64; `sys.hash_info.algorithm = siphash24`, width 64.
- Chỉ thư viện chuẩn.

## Chạy lại
```
python3 onscreen_alg05.py > output.txt
```
Xác định, không đo giây (các dòng `hash('cat')` là số của tiến trình con với `PYTHONHASHSEED=1/2` cố định nên cũng lặp lại được trên cùng build/OS; không đưa lên hình). Kiểm ASCII: `LC_ALL=C grep -n '[^ -~]' onscreen_alg05.py` không trả dòng nào.
Lưu ý: `[C]` dùng `poly` (nhân 31, cộng mã ký tự, mod 2^32, rồi mod M) là hàm băm **thứ hai**, không nằm trên hình; hình dùng hàm tổng mã ký tự cho dễ đọc, và `[C]` cũng chạy hàm tổng đó cho thấy nó yếu (TB 23,91 so sánh với M = 1024).
