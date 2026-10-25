# Brief — Hai con dao cho một đơn hàng

- **ID:** 2026-007-ds07-hai-con-dao-mot-don
- **Series:** Chuyện làng Đình Sinh — tập 7/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: vì gửi lại là chuyện thường, bên nhận phải idempotent — dùng số hiệu duy nhất (idempotency key) để nhận ra yêu cầu đã làm và không làm lần nữa.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề.

## Ví dụ thực tế mở đầu
Thư gửi lại → bác Thiết rèn hai con dao cho một đơn; kho lương xuất gạo hai lần.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Idempotent: làm nhiều lần cùng một yêu cầu có tác dụng như làm một lần.
2. Idempotency key: client tạo khoá duy nhất, gửi lại dùng đúng khoá cũ; server nhận ra và trả lại kết quả đã lưu.
3. Deduplication: ghi lại các khoá đã xử lý, bỏ qua bản trùng; ghi khoá và kết quả cùng một thao tác nguyên tử.
4. Một số thao tác tự nhiên đã idempotent (gán giá trị tuyệt đối), một số thì không (cộng thêm).
5. ⚠ Không có exactly-once miễn phí: at-least-once + xử lý idempotent → effectively-once.
6. Khoá chỉ được giữ một thời gian; xoá sớm quá thì bản trùng đến muộn lọt qua.

## Ngoài phạm vi
Thiết kế chi tiết của bảng dedup, transactional outbox/inbox, tên sản phẩm, retry storm (tập 8).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 6 (biên nhận, gửi lại), tập 8
