# research/code — ds38

Mô phỏng kiểm chứng đồng hồ logic Lamport (và vector clock để đối chiếu). **Không phải code để đưa lên màn hình** — brief không có code trên màn hình.

- `lamport_demo.py` — Phần 1: kịch bản làng Gốm gửi hàng → làng Chài nhận, giờ trống lệch (độ lệch là `ASSUMPTION`). Phần 2: 2.000 lần chạy ngẫu nhiên (4 tiến trình, 40 bước, thư có thể tới lệch thứ tự, seed 38) kiểm (a) a→b ⇒ L(a)<L(b); (b) đếm phản ví dụ của chiều ngược; (c) L bằng nhau ⇒ đồng thời; (d) vector clock: a→b ⇔ V(a)<V(b); (e) thứ tự (L, mã tiến trình) là thứ tự toàn phần không xếp ngược cặp a→b.
- `output.txt` — output nguyên văn.

Chạy: `python3 -I lamport_demo.py` (exit 0 = mọi kiểm tra đạt).

Môi trường: Python 3.9.6 (chỉ thư viện chuẩn), macOS 15.5; chạy 2026-10-31T21:57Z (2026-11-01 giờ địa phương).

Quy tắc dùng trong code là dạng d = 1 phổ biến (Mattern 1989 §6 [S3]; Schwarz & Mattern 1994 Def. 3.5 [S4]): sự kiện nội bộ/gửi `C := C + 1`; nhận thư số t `C := max(C, t) + 1`. Lamport 1978 [S1] (IR1, IR2) chỉ yêu cầu tăng giữa hai sự kiện và khi nhận đặt C ≥ giá trị hiện tại và > Tm.

Kết quả chính (xem `output.txt`): (a) 0 vi phạm; (b) 849.660 cặp L(a)<L(b) mà không a→b; (c) 0; (d) 0; (e) 0. Kịch bản làng: giờ trống ghi "nhận" 9.0 < "gửi" 10.0, số Lamport gửi = 2 < nhận = 3; "Chài: kéo lưới" (1) < "Gốm: đóng lò" (3) nhưng không liên quan.
