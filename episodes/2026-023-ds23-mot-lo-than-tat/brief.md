# Brief — Một lò than tắt, cả làng đứng chờ

- **ID:** 2026-023-ds23-mot-lo-than-tat
- **Series:** Chuyện làng Đình Sinh — tập 23/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: một chỗ chậm có thể kéo cả hệ thống hỏng theo (cascading failure), và circuit breaker ngăn điều đó bằng cách tạm ngừng gọi chỗ đang hỏng, báo lỗi ngay, rồi thỉnh thoảng thử lại.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Đã xem (hoặc không cần xem) các tập về timeout (5), retry (6) và microservices (21).

## Ví dụ thực tế mở đầu
Một lò than nguội, và hàng người của các phường đứng chờ nối nhau tới tận chợ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Cascading failure: lỗi ở một phần làm tăng khả năng các phần khác lỗi theo.
2. Bên gọi chờ bên chậm thì giữ tài nguyên (luồng, kết nối, bộ nhớ); cạn tài nguyên làm hỏng cả phần không liên quan.
3. Circuit breaker có ba trạng thái Closed / Open / Half-Open; Open thì từ chối ngay không gọi; Half-Open cho một số ít yêu cầu đi thử.
4. Fail fast: khi quá tải hoặc backend không có, báo lỗi sớm và rẻ thay vì chờ hết hạn.
5. Open có thể trả giá trị mặc định (fallback).

## Ngoài phạm vi
Bulkhead (tập 24), rate limiting (tập 25), cách chọn ngưỡng cụ thể, thư viện cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 5 (timeout), 6 (retry), 21–22 (các phường), 24 (bulkhead)
