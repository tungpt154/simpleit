# Brief — Hội làng không đủ cơm

- **ID:** 2026-026-ds26-hoi-lang-khong-du-com
- **Series:** Chuyện làng Đình Sinh — tập 26/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi tải vượt sức, thêm máy (autoscaling) cần thời gian; trong lúc đó hệ thống nên giữ chức năng cốt lõi (graceful degradation) và chủ động bỏ bớt phần việc ít quan trọng (load shedding) thay vì sập cả.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 25 (rate limiting).

## Ví dụ thực tế mở đầu
Hội làng đông gấp ba dự tính, bếp không kịp, mâm cỗ trống.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Autoscaling = tự thêm/bớt instance; không tức thì vì cần thời gian cấp phát và khởi động; đợt tăng có thể qua trước khi máy mới sẵn sàng.
2. Capacity planning vẫn cần dù có autoscaling.
3. Graceful degradation: tắt/giảm chức năng không thiết yếu để giữ chức năng cốt lõi.
4. Load shedding: bỏ một phần tải khi gần quá tải, ưu tiên theo mức quan trọng, để giữ tốt cho phần được nhận.
5. Chọn phần nào là cốt lõi là quyết định nghiệp vụ, phải thử trước.

## Ngoài phạm vi
Thuật toán autoscaling cụ thể, con số thời gian khởi động, priority queue chi tiết.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 25 (rate limiting), 23 (fallback), 27
