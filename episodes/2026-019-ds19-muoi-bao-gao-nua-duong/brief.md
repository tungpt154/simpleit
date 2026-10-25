# Brief — Mười bao gạo đi nửa đường

- **ID:** 2026-019-ds19-muoi-bao-gao-nua-duong
- **Series:** Chuyện làng Đình Sinh — tập 19/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: trong một database, transaction là "hoặc tất cả, hoặc không gì"; khi việc trải qua hai nơi lưu dữ liệu, phải chọn cách khác — saga (từng bước, có bước hoàn tác, nhưng người khác thấy được trạng thái nửa chừng) hoặc two-phase commit (cùng giữ chỗ chờ lệnh, nhưng treo nếu người điều phối hỏng).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề; nên biết tập 14 (sổ từng xóm).

## Ví dụ thực tế mở đầu
Sổ xóm Đông đã trừ mười bao gạo, xe gãy trục giữa đường, phải quay về, sổ xóm Đoài chưa cộng: mười bao "biến mất" trên giấy.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Atomicity trong một database: tất cả thành công hoặc không gì thành công.
2. ACID không áp dụng trực tiếp qua nhiều nơi lưu dữ liệu độc lập.
3. Saga = chuỗi local transaction; bước sau hỏng → compensating transaction đảo ngược bước trước.
4. Compensating transaction không nhất thiết đưa dữ liệu về y nguyên; là logic nghiệp vụ.
5. Saga không có isolation như một ACID transaction — trạng thái nửa chừng có thể bị thấy (dirty read).
6. Two-phase commit: chuẩn bị (prepare) rồi commit; bên đã prepare vẫn giữ khoá; 2PC kinh điển bị treo (block) nếu coordinator hỏng.

## Ngoài phạm vi
Choreography vs orchestration; Paxos Commit; outbox pattern; chi tiết từng mức isolation.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 6–7 (biên nhận, số hiệu đơn — idempotency), 14 (sổ từng xóm), 20
