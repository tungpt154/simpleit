# Notes — Deadlock xảy ra khi nào?

## Khẳng định đã kiểm chứng
1. Deadlock cần đủ 4 điều kiện: mutual exclusion, hold-and-wait, no preemption, circular wait; thiếu một thì không deadlock. [S1] (gốc: Coffman 1971 [S2], chỉ xác nhận metadata)
2. Ví dụ: Thread 1 giữ L1 chờ L2, Thread 2 giữ L2 chờ L1; đồ thị có chu trình. [S1]
3. Deadlock KHÔNG chắc xảy ra mỗi lần chạy; chỉ khi lịch chạy xen kẽ đúng lúc (vd. context switch sau khi T1 lấy L1). [S1]
4. Phòng bằng thứ tự lấy khoá cố định = phá circular wait; OSTEP gọi là kỹ thuật "probably the most practical". [S1]
5. Phá hold-and-wait: lấy mọi khoá cùng lúc qua một khoá chung (giảm đồng thời). [S1] Phá no-preemption: trylock, thất bại thì nhả khoá đã giữ và thử lại; có thể gây livelock. [S1]
6. Python: `Lock.acquire(timeout=t)` chờ tối đa t giây, trả False nếu hết giờ. [S3]
7. Code demo chạy 10/10 lần đúng như mô tả (xem research/code/README.md). Bản lỗi hết giờ ~1.6 s, bản sửa ~0.2 s (đo trên Python 3.9.6/macOS, chỉ để minh hoạ; không nêu như số liệu).

## Sắc thái
- Timeout KHÔNG sửa deadlock, chỉ để chương trình thoát khỏi chờ vô hạn; phải xử lý khi hết giờ (nhả khoá, thử lại). Demo dùng timeout để không treo.
- Lock ordering chỉ là quy ước; ai lờ đi là hỏng. Với nhiều khoá, thứ tự toàn cục khó; OSTEP nêu thứ tự một phần (vd. Linux mm). [S1]
- Deadlock có thể ẩn sau API (Vector.AddAll). [S1]
- Livelock: vẫn chạy nhưng không tiến; starvation: brief cho phép chỉ nhắc khi cần; chưa có trích dẫn riêng cho starvation, nên bỏ hoặc không định nghĩa chi tiết.
- Hiểu lầm: "có khoá là deadlock" (sai); "deadlock nghĩa là chương trình sập" (thực ra bị kẹt, CPU thường rảnh; chưa có nguồn nên đừng nói về CPU).
- Ví dụ trên hình là GIẢ ĐỊNH, ghi rõ.

## Không được nói
- "Python tự phát hiện deadlock" (sai; chỉ timeout của ta).
- "Thứ tự khoá loại bỏ mọi deadlock" (chỉ circular wait giữa các khoá đó).
- Số liệu tần suất/độ trễ; tên sự cố thật; chi tiết deadlock database (ngoài phạm vi).
- "Coffman nói chính xác như thế" khi chưa đọc toàn văn.

## Không tìm được nguồn
- Toàn văn Coffman 1971 (ACM 403); case study công khai về deadlock sản phẩm thật (chưa tìm); starvation định nghĩa.

## Thư viện research
Chưa có topic `deadlock`; sau khi qua FACT-CHECK GATE: tạo topics/deadlock.md, cập nhật topic-map, chạy scripts/research-catalog.py (chưa làm vì gate chưa passed).
