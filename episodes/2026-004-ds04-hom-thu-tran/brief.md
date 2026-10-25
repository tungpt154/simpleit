# Brief — Hòm thư tràn

- **ID:** 2026-004-ds04-hom-thu-tran
- **Series:** Chuyện làng Đình Sinh — tập 4/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: hàng đợi chỉ là chỗ chờ — nếu việc đến nhanh hơn việc được xử lý mãi, hàng đợi cứ dài ra; phải giới hạn nó, báo bên gửi chậm lại (backpressure), hoặc thêm người xử lý.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Đã biết hình ảnh hòm thư từ tập 3 (không bắt buộc).

## Ví dụ thực tế mở đầu
Hòm thư trước kho lương đầy ứ, thư rơi xuống đất, ướt mưa; chú Tào đọc không kịp.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Queue là bộ đệm giữa bên gửi và bên xử lý.
2. Nếu tốc độ đến trung bình lớn hơn tốc độ xử lý, hàng đợi tiếp tục dài ra và độ trễ tăng.
3. Hàng đợi có giới hạn: đầy thì từ chối việc mới; việc nằm trong hàng đợi tốn bộ nhớ và tăng độ trễ.
4. Backpressure: bên nhận báo ngược để bên gửi chậm lại / bị từ chối bớt.
5. Nhiều consumer cùng đọc một hàng đợi giúp xử lý nhanh hơn, nhưng có thể đẩy quá tải xuống chỗ phía sau.
6. Hàng đợi không lưu bền có thể mất message khi sập.

## Ngoài phạm vi
Tên sản phẩm cụ thể, con số dung lượng, dead-letter queue, thứ tự message, timeout (tập 5).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 3 (hòm thư), tập 5
