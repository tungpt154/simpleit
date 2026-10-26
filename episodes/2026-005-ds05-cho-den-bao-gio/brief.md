# Brief — Chờ đến bao giờ?

- **ID:** 2026-005-ds05-cho-den-bao-gio
- **Series:** Chuyện làng Đình Sinh — tập 5/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: mọi lần chờ một request đều cần giờ hẹn (timeout); dài quá thì vô dụng, ngắn quá thì bỏ cuộc oan.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề.

## Ví dụ thực tế mở đầu
Bà Hai chờ thư trả lời từ lò rèn để báo giá cho khách; Cam kẹt ở bến đò; khách của bà cũng đứng chờ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Timeout là thời gian tối đa client chờ một request hoàn tất.
2. Request chờ lâu giữ tài nguyên; nhiều request như vậy có thể làm server cạn tài nguyên.
3. Timeout quá dài giảm tác dụng; quá ngắn gây timeout oan, gửi lại nhiều, tăng tải.
4. Cách chọn: chấp nhận một tỉ lệ timeout oan (ví dụ 0,1%) và lấy percentile độ trễ tương ứng (p99.9).
5. Timeout chỉ dừng việc chờ, không có nghĩa việc kia chưa xảy ra.

## Ngoài phạm vi
Retry (tập 6, 8), deadline propagation, cấu hình của thư viện cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 4, tập 6
