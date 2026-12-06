# Storyboard — ALG-07 "Stack và Queue có gì đặc biệt?"

Công cụ: Lemo-Opuscar, style `paper-popup`, 1080×1920, 24 fps (ngoại lệ Lemo). Chi tiết dựng: `video/TREATMENT.md`.

## Chữ trên màn hình (cần delta fact-check cho mục "phim tự thêm")

| Nhịp | Chữ trên hình | Nguồn | Ghi chú |
|---|---|---|---|
| Hook | `Stack và Queue` / `có gì đặc biệt?` | tiêu đề tập | giống script |
| Hook | 14 dòng code, gồm `from collections import deque` (29 ký tự, không xuống dòng) | `research/code/onscreen_alg07.py` SNIPPET | copy qua `onscreen.json` |
| Hook | `3, 2, 1` / `1, 2, 3`; `kết quả do code chạy ra` | code đã chạy; nhãn phim thêm | nhãn: delta |
| B2 | `Stack: vào sau, ra trước`, code `stack.append(x)`, `stack.pop()`, dòng nguồn `Python Tutorial 5.1.1` | script, docs | nguồn: delta |
| B3 | `Queue: vào trước, ra trước`, code `queue.append(x)`, `queue.popleft()`, dòng nguồn `Python Tutorial 5.1.2; docs collections.deque` | script, docs | nguồn: delta |
| B4–B5 | `số lần dịch phần tử khi rút hết hàng bằng pop(0)`, dòng nguồn `Python Tutorial 5.1.2; docs time complexity`, `(mô hình đếm, không phải giây)`, `n = 10: 45`, `n = 1.000: 499.500`, `n = 100.000: 4.999.950.000`, `n(n-1)/2`, `lần dịch (mô hình)` | `onscreen_alg07.py` | nhãn mô hình: delta |
| B5 | `list: truy cập theo chỉ số nhanh, đầu chậm`, `deque: hai đầu ~O(1), giữa O(n)`, `list cho stack · deque cho queue` | script + docs time complexity | delta |
| B6 | `BFS (queue): A B C D E`, `DFS (stack): A B D C E`, chú thích "DFS còn viết được bằng đệ quy; thứ tự thăm DFS phụ thuộc thứ tự đẩy (ở đây đẩy ngược để B trước C)" | `onscreen.json` | chú thích: delta |
| B6 | `Ví dụ giả định: undo`, `go, type, delete` → `delete`, `type` | minh hoạ giả định | không phải sản phẩm thật; delta |
| B7 | `quy tắc lấy ra (hành vi)`, `list hay deque đều có thể đóng vai ...`, `pop()/popleft() trên rỗng →` `IndexError` | script | delta cho `IndexError` |
| B8 | `Stack: vào sau, ra trước`, `Queue: vào trước, ra trước`, `list cho stack · deque cho queue` + `(với hàng dài)` (delta: thêm điều kiện), nhãn `stack`/`queue` trên hộp list/deque khớp câu kết |  script | delta |
| outro |  `Follow kênh và ấn thích để không bỏ lỡ video mới!`, `Giọng đọc tạo bằng TTS (AI)` | script; nhãn bắt buộc | |

Ẩn dụ hình ảnh (không phải sự thật kỹ thuật): hộp giấy = stack, ống = queue, thẻ 1/2/3, sách pop-up.
