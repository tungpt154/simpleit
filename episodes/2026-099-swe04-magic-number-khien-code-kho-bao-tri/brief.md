# SWE-04 · Magic Number khiến code khó bảo trì ra sao?

- **ID:** 2026-099-swe04-magic-number-khien-code-kho-bao-tri
- **Pillar:** SWE
- **Format:** code-in-60s
- **Level:** beginner–intermediate
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–75 s (VO kết thúc ≤ 82 s, tổng gồm outro ≤ 88 s)
- **Style dựng (đề xuất):** living-screencast (khác 097 dark-keynote và 098 game-show)

## Ý chính (1 câu)
> Con số trần trong điều kiện nghiệp vụ không nói lên ý nghĩa và dễ bị sửa sót; đặt tên cho nó (hằng số) để code tự giải thích và chỉ sửa một chỗ.

## Khán giả
Người mới học Python và lập trình viên đang đọc/sửa code người khác. Đã biết biến và hàm; chưa nghĩ đến chuyện "con số này nghĩa là gì" khi bảo trì.

## Ví dụ giả định (ghi rõ là ví dụ, không phải hệ thống thật)
Chính sách đổi trả của một cửa hàng online. Số `14` (ngày được đổi trả) xuất hiện trực tiếp ở nhiều chỗ trong code (kiểm tra điều kiện, thông báo cho khách, tính hạn). Chính sách đổi thành 30 ngày: sửa sót một chỗ → hai nơi trong hệ thống nói hai điều khác nhau. Bản sửa: `RETURN_WINDOW_DAYS = 14` một chỗ, tên nói rõ ý nghĩa. Các số khác không cần đặt tên (vd. `0`, `1`) — tránh dạy "đặt tên mọi số".

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. "Magic number" là số/literal xuất hiện trực tiếp trong code mà ý nghĩa không tự rõ; refactoring kinh điển "Replace Magic Number with Symbolic Constant" (Fowler) — cần nguồn.
2. Python không có hằng số thật sự: quy ước TÊN VIẾT HOA (PEP 8, mục Constants); `typing.Final` chỉ là gợi ý cho trình kiểm tra kiểu, không chặn gán lại lúc chạy — cần nguồn + chạy thử.
3. Đặt tên không tự làm giá trị đúng: nó chỉ cho ý nghĩa và một nơi sửa.
4. Không phải số nào cũng "magic": `0`, `1`, `2` trong ngữ cảnh hiển nhiên (chỉ số đầu, đếm, chia đôi) không cần đặt tên — cần nguồn (vd. quy tắc linter như pylint `magic-value-comparison` / ruff `PLR2004` và ngoại lệ mặc định của chúng) và nêu rõ đây là quy ước.
5. Tên hằng nên nói LÝ DO/nghĩa nghiệp vụ, không chỉ giá trị (`RETURN_WINDOW_DAYS` tốt hơn `FOURTEEN`).

## Ngoài phạm vi
Enum, file cấu hình/feature flag, quản lý cấu hình theo môi trường, hằng số ở ngôn ngữ khác (const/final), chuyện hiệu năng.

## Ràng buộc
- Ẩn danh hoá kinh nghiệm: không có — chỉ ví dụ giả định, ghi "ví dụ giả định" trên hình/VO.
- Nội dung bảo mật: không.
- Code Python 3 chạy được, lưu ở `research/code/`; chuỗi/kết quả hiện trên hình do máy chạy ra.
- Thuật ngữ tiếng Anh (magic number, constant, refactor…) đọc theo tiếng Anh; xem quy tắc phát âm trong `series/tech-shorts/style.md`.
- Series liên quan: SWE-02 (097), SWE-03 (098); quy trình theo `series/tech-shorts/production-lemo.md`.
