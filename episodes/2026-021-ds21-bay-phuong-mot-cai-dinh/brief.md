# Brief — Bảy phường cho một cái đinh

- **ID:** 2026-021-ds21-bay-phuong-mot-cai-dinh
- **Series:** Chuyện làng Đình Sinh — tập 21/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: tách hệ thống thành microservices có chi phí thật (gọi qua mạng chậm hơn, lời gọi nào cũng có thể hỏng, vận hành nặng hơn); nếu tách, hãy tách theo năng lực nghiệp vụ độc lập, không tách theo từng bước xử lý.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề; nối tiếp tập 20.

## Ví dụ thực tế mở đầu
Một cái đinh phải đi qua bảy phường ở năm xóm, mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận; một phường nghỉ, đinh không xong.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Microservices: nhiều service nhỏ, mỗi service một tiến trình, giao tiếp qua cơ chế nhẹ (thường HTTP), deploy độc lập.
2. Nên tổ chức theo business capability.
3. Gọi từ xa đắt hơn gọi trong tiến trình; chuỗi phụ thuộc dài làm cộng dồn độ trễ.
4. Lời gọi service nào cũng có thể hỏng (partial failure) — phải thiết kế để chịu được.
5. Chi phí vận hành: deploy tự động, monitoring, xử lý lỗi, eventual consistency.
6. Các chức năng thay đổi cùng nhau nên đóng gói và deploy cùng nhau; tách ra sẽ thành coupling chặt, gọi nhau "chatty".

## Ngoài phạm vi
API contract & versioning (tập 22), circuit breaker (tập 23), bulkhead (tập 24).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 2–3, 6 (đội đưa tin, hòm thư, biên nhận), 20, 22
