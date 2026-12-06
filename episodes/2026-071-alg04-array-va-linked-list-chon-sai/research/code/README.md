# research/code — ALG-04

| File | Nội dung |
|---|---|
| `onscreen_alg04.py` | Code trên màn hình (`SNIP_GET` + `SNIP_INSERT`, ASCII, `exec` thật) + mọi số của video: [A] lấy phần tử thứ i (array 1 bước, linked list i bước; n = 10, 1.000, 1.000.000); [B] chèn vào giữa (array dịch n-k; linked list tìm k-1 bước + 2 phép gán); [C] chèn sau nút đã có con trỏ (2 phép gán, không phụ thuộc n); [D] xoá phần tử đầu (array dịch n-1, linked list 1); [E] mô phỏng công thức tăng cấp phát của `list_resize` (CPython `listobject.c`); [F] deque. |
| `output.txt` | Output thật. |

"Bước" là đơn vị đếm của chính file này: array = đọc 1 phần tử hoặc dịch 1 phần tử; linked list = 1 lần nhảy `.next` hoặc 1 phép gán con trỏ. **Không phải thời gian**; một bước ở array (dịch liền kề trong bộ nhớ, thực chất `memmove`) và một bước ở linked list (nhảy con trỏ) không có cùng giá thật. Đừng so sánh "500.000 vs 499.999 bước" thành "bằng nhau về giây".
Phần [B]-[D] của array dùng `list.insert/del` thật của Python để kiểm kết quả đúng, còn số "dịch" là công thức `n - k` (đúng theo mô tả `memmove` trong listobject.c), không đo bên trong CPython.
Phần [E] là mô phỏng công thức trong source, không đo `list` thật.

Môi trường: Python 3.9.6, macOS arm64, 2026-12-06, chỉ thư viện chuẩn. Chạy: `python3 onscreen_alg04.py > output.txt` (dưới 1 giây... vài giây với n = 1.000.000).
