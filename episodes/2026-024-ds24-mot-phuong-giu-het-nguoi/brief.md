# Brief — Một phường giữ hết người khuân vác

- **ID:** 2026-024-ds24-mot-phuong-giu-het-nguoi
- **Series:** Chuyện làng Đình Sinh — tập 24/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi mọi việc dùng chung một nhóm tài nguyên, một chỗ chậm có thể giữ hết tài nguyên đó; bulkhead chia tài nguyên thành từng ngăn riêng để chỗ hỏng chỉ làm hỏng ngăn của nó — đổi lại là dùng tài nguyên kém hiệu quả hơn.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 23 (circuit breaker).

## Ví dụ thực tế mở đầu
Hai mươi người khuân vác của làng ngồi chờ hết trước lò than, trong khi kho gạo không còn ai khiêng.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Một service chậm/không phản hồi có thể giữ tài nguyên của bên gọi (vd. connection pool) đến cạn, làm bên gọi không gọi được service khác.
2. Bulkhead: chia tài nguyên thành các pool riêng (vd. mỗi service một connection pool) để lỗi chỉ ảnh hưởng pool của nó.
3. Tên gọi lấy từ vách ngăn khoang thân tàu.
4. Cái giá: dùng tài nguyên kém hiệu quả hơn, thêm chi phí/độ phức tạp.
5. Có nhiều mức cách ly: thread pool, semaphore, process, container, VM.

## Ngoài phạm vi
Rate limiting (tập 25), cấu hình thư viện cụ thể, cell-based architecture chi tiết.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 23 (circuit breaker), 25 (rate limiting)
