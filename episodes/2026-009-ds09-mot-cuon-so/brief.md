# Brief — Một cuốn sổ, một ngọn đèn dầu

- **ID:** 2026-009-ds09-mot-cuon-so
- **Series:** Chuyện làng Đình Sinh — tập 9/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: thứ gì chỉ có một bản là một điểm hỏng duy nhất (single point of failure); thêm bản dự phòng (redundancy, replication) giúp hệ thống vẫn phục vụ được khi một bản hỏng — đổi lại tốn thêm và phải giữ các bản khớp nhau.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Đã xem (hoặc không) chương I; không cần biết system design.

## Ví dụ thực tế mở đầu
Cuốn sổ duy nhất của ông Lành cháy sém trong đêm, ông lại ốm — cả chợ ngừng bán chịu vì không ai tra được sổ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Redundancy = nhiều bản giống nhau của cùng một thành phần, để tránh single point of failure. [S1][S2][S4]
2. Replication = sao chép dữ liệu từ một database sang một hoặc nhiều replica. [S5][S1]
3. Khi một bản hỏng, bản khác vẫn phục vụ được / có thể thay thế (high availability). [S2][S3]
4. Redundancy tốn chi phí, tăng độ phức tạp; phải giữ dữ liệu các bản khớp nhau. [S1][S2]
5. Sao chép thường là bất đồng bộ theo mặc định nên có một khoảng trễ nhỏ. [S5][S6]
6. Các bản nên đặt ở nơi tách biệt để tránh hỏng cùng lúc (cháy, lụt). [S4]

## Ngoài phạm vi
Replication lag & read-your-writes (tập 10), failover & sync/async (tập 11), split brain (tập 12), backup vs replica / RPO / RTO (tập 30). Không nói "replica thay cho backup".

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 8 (mầm), tập 10 (tiếp), tập 30 (replica ≠ backup — không được mâu thuẫn)
