# Brief — Người đưa tin đứng chờ ở ngõ

- **ID:** 2026-003-ds03-dung-cho-o-ngo
- **Series:** Chuyện làng Đình Sinh — tập 3/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: gọi đồng bộ bắt bên gửi đứng chờ; bỏ việc vào hàng đợi (message queue) cho phép gửi rồi đi tiếp — đổi lại, không biết kết quả ngay.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không cần biết system design.

## Ví dụ thực tế mở đầu
Năm người đưa tin, cả năm đứng chờ trước cửa nhà người nhận; Cam đứng ở ngõ lò rèn đợi bác Thiết rèn xong mẻ sắt để lấy thư trả lời.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Synchronous: bên gọi chờ việc xong rồi mới đi tiếp; trong lúc chờ bị chặn (blocking).
2. Message queue: bên gửi đặt message vào hàng đợi; hàng đợi giữ message tới khi bên nhận lấy ra xử lý (asynchronous).
3. Decoupling: hai bên không cần chạy cùng lúc.
4. Cái giá: queue là kênh một chiều; muốn có kết quả phải có cơ chế trả lời riêng → phức tạp hơn.
5. Code có thể gọi đồng bộ theo kiểu non-blocking.

## Ngoài phạm vi
Hòm thư tràn / backpressure (tập 4), timeout (tập 5), ack & retry (tập 6), tên sản phẩm cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 1 (synchronous communication được nhắc), tập 2 (bàn phân thư), tập 4
