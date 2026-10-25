# Brief — Thư lạc hay chỉ đến chậm?

- **ID:** 2026-006-ds06-thu-lac-hay-cham
- **Series:** Chuyện làng Đình Sinh — tập 6/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: hết giờ mà chưa có xác nhận (ack) không có nghĩa là thất bại — gửi lại (retry) giúp message tới nơi ít nhất một lần, đổi lại có thể tới hai lần.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề.

## Ví dụ thực tế mở đầu
Quá giờ Ngọ, bà Hai không biết thư đặt sắt đã tới lò rèn hay đã lạc.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Ack: bên nhận báo đã nhận / đã xử lý.
2. Retry: lỗi thoáng qua thường tự hết; thử lại sau một lúc có thể thành công; nên có giới hạn số lần.
3. ⚠ Timeout / không có ack ≠ thất bại: request có thể đã được xử lý, chỉ là phản hồi bị mất.
4. Gửi lại tới khi có ack → at-least-once delivery → có thể trùng.
5. Hệ thống không tự nhận ra bản trùng; xử lý trùng có thể gây đơn trùng, trừ tiền hai lần.

## Ngoài phạm vi
Idempotency key / dedup (tập 7), backoff & jitter (tập 8), exactly-once.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 5 (giờ hẹn), tập 7
