# Brief — Cả làng gửi lại cùng một lúc

- **ID:** 2026-008-ds08-ca-lang-gui-lai
- **Series:** Chuyện làng Đình Sinh — tập 8/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: retry dồn dập có thể đánh sập lại một hệ thống vừa hồi phục; cần chờ tăng dần (exponential backoff), thêm ngẫu nhiên (jitter) và giới hạn số lần thử (retry limit / budget).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề.

## Ví dụ thực tế mở đầu
Cầu sang xóm Chợ gãy; ai cũng gửi lại liên tục; cầu vừa sửa xong, hàng trăm người dồn lên, cầu lại quá tải.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Retry storm / thundering herd: retry dồn dập khi dịch vụ quá tải hoặc đang hồi phục làm vấn đề tệ hơn, kéo dài sự cố.
2. Exponential backoff: thời gian chờ tăng theo cấp số nhân sau mỗi lần thử, thường có mức trần.
3. Chỉ backoff thì các client vẫn dồn cụm; jitter thêm ngẫu nhiên để rải các lần thử.
4. Giới hạn số lần retry mỗi request; retry budget trên toàn server; hết budget thì báo lỗi.
5. Retry ở nhiều tầng nhân số lần thử (ví dụ 4^3 = 64).

## Ngoài phạm vi
Công thức jitter cụ thể, circuit breaker (tập 23), rate limiting (tập 25), con số retry budget.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 6 (gửi lại), tập 7 (số hiệu đơn), tập 9 (mở chương II)
