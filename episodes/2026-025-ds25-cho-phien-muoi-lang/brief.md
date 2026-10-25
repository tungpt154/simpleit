# Brief — Chợ phiên mười làng

- **ID:** 2026-025-ds25-cho-phien-muoi-lang
- **Series:** Chuyện làng Đình Sinh — tập 25/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: rate limiting giới hạn số yêu cầu mỗi người được gửi trong một khoảng thời gian; token bucket cho phép một đợt dồn tới đúng bằng số thẻ còn trong ống, rồi chỉ cho vào theo tốc độ thẻ được thêm; vượt giới hạn thì nhận HTTP 429.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 24.

## Ví dụ thực tế mở đầu
Cổng chợ phiên tắc nghẽn, quầy bà Hai bị chen đổ, không ai mua được gì.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Rate limiter giới hạn số request của mỗi user trong một khoảng thời gian.
2. Token bucket: mỗi request lấy một token; token được thêm đều đặn; bucket rỗng thì từ chối; dung lượng bucket = burst tối đa.
3. HTTP 429 Too Many Requests; có thể kèm Retry-After.
4. Giới hạn theo từng người dùng giúp công bằng: một người gửi dồn không làm sập dịch vụ của người khác.
5. Quota (hạn mức) theo từng client.

## Ngoài phạm vi
Load shedding / graceful degradation (tập 26), so sánh chi tiết leaky bucket / sliding window, cấu hình sản phẩm cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không (chỉ nhắc rate limiting như cơ chế bảo vệ tải)
- Series / tập liên quan: tập 4 (backpressure), 8 (backoff), 24, 26
