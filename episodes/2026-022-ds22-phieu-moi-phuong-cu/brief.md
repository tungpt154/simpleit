# Brief — Phiếu mới, phường cũ

- **ID:** 2026-022-ds22-phieu-moi-phuong-cu
- **Series:** Chuyện làng Đình Sinh — tập 22/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: API là một giao kèo (contract); thêm trường mới (không bắt buộc) thường tương thích ngược, còn xoá, đổi tên hay đổi nghĩa một trường là thay đổi phá vỡ — khi buộc phải phá vỡ thì ra phiên bản mới, chạy song song, báo trước ngày bỏ bản cũ.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề; nối tiếp tập 21.

## Ví dụ thực tế mở đầu
Phường rèn bỏ ô "cỡ" trên phiếu đặt hàng, thay bằng "dài" và "rộng"; các phường khác vẫn gửi phiếu cũ — bị trả lại hoặc rèn sai.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. API là contract giữa service và client; thay đổi API có thể làm hỏng client.
2. Thêm trường mới là tương thích; không thêm trường bắt buộc vào request cũ; service phải xử lý request cũ thiếu trường mới.
3. Xoá trường là phá vỡ; đổi tên = xoá + thêm; đổi kiểu hoặc đổi nghĩa là phá vỡ.
4. Thay đổi phá vỡ → phiên bản mới, tiếp tục hỗ trợ bản cũ, cho client chọn; nhiều phiên bản tốn chi phí.
5. Deprecation: báo trước (ví dụ header Deprecation / Sunset).

## Ngoài phạm vi
Cách đặt tên phiên bản (URL/header/ngày) chi tiết; schema registry; contract testing.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 7 (số hiệu đơn trên phiếu), 21, 23
