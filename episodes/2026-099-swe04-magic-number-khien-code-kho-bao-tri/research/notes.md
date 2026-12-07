# Notes: Magic number (ví dụ giả định: đổi trả 14 -> 30 ngày)

## Ví dụ mở đầu
Giả định, không phải hệ thống thật. Chạy: [D1]. Bản số trần sửa 2/3 chỗ: thông báo "30 ngày", can_return cho phép, nhưng hạn là 2026-12-15 (14 ngày) trong khi hôm nay 2026-12-20 -> hệ thống tự mâu thuẫn. Bản hằng số: hạn 2026-12-31, nhất quán.

## Khẳng định
1. Magic number / refactoring [S3]. Hiệu chỉnh: thẻ của Fowler hiện tên "Replace Magic Literal", "Replace Magic Number with Symbolic Constant" là tên cũ (alias). Có thể nói "còn gọi là". Định nghĩa "số xuất hiện trực tiếp mà ý nghĩa không rõ" là cách diễn đạt phổ biến, S3 chỉ có ví dụ 9.81 -> STANDARD_GRAVITY; ruff/pylint mô tả tác hại "khó đọc, khó bảo trì" [S4][S6]. Không tìm thấy trong S3 đoạn định nghĩa chính thức.
2. Hằng số trong Python [S1][S2][D2]. PEP 8 nói hằng "thường" định nghĩa ở mức module, viết HOA có gạch dưới: là quy ước, chữ "usually". "Python không có hằng số thật sự": không có đoạn tài liệu nào tôi đọc nói nguyên văn câu này; suy ra từ việc D2 gán lại được và S2 nói không kiểm tra lúc chạy. Nên nói "không có từ khoá const; tên HOA là quy ước". typing.Final: type checker báo lỗi, runtime thì không [S2], đã chạy xác nhận [D2] (Python 3.9.6; chưa chạy mypy nên đừng nêu thông báo lỗi cụ thể của mypy).
3. Đặt tên không làm giá trị đúng: lập luận logic, không cần nguồn; minh hoạ ở dòng cuối D1 (OPINION/logic, không phải số liệu).
4. Ngoại lệ 0/1 [S4][S5][S6][S7]. Cần chỉnh: (a) brief nói `0, 1, 2` -- `2` KHÔNG nằm trong danh sách mặc định của ruff hay pylint. Mặc định: 0, 1, -1 (+0.0, 1.0, -1.0, "", "__main__"). Nên bỏ "2" hoặc nói là phán đoán riêng. (b) Rule chỉ xét số/literal trong PHÉP SO SÁNH, không bắt `timedelta(days=14)` hay chuỗi "14 ngày" [S4]; cho nên ví dụ `<= 14` mới bị linter bắt, còn 2 chỗ kia thì không -> đừng nói "linter bắt hết". (c) Ruff PLR2004 mặc định bỏ qua cả chuỗi và bytes (allow-magic-value-types) [S5]. (d) Pylint rule là extension tuỳ chọn, phải bật [S6]. (e) Đây là quy ước của công cụ, không phải luật ngôn ngữ.
5. Tên nói nghĩa nghiệp vụ: không có nguồn A. S1 chỉ nói tên HOA, không nói nên đặt tên thế nào. Ví dụ FOURTEEN vs RETURN_WINDOW_DAYS: ghi là [OPINION]/thực hành tốt thông thường; ruff nói thay bằng "named constants" nhưng không bàn chất lượng tên.

## Không tìm được nguồn
- Câu nguyên văn "Python không có hằng số thật sự" trong tài liệu chính thức (tôi chỉ có S2 + D2).
- Định nghĩa chính thức "magic number" trong trang Fowler (trang chỉ có ví dụ).
- Nguồn A cho nguyên tắc "tên nói lý do chứ không giá trị" -> đánh dấu OPINION.

## Hiểu lầm / sắc thái
- Hằng HOA không bất biến; ai cũng gán lại được trong Python.
- Final không enforce runtime; chỉ có tác dụng nếu chạy mypy/pyright.
- Không đặt tên mọi số; chỉ khi ý nghĩa không tự rõ. 0/1 trong chỉ số/đếm là ngoại lệ mặc định của công cụ.
- Nếu 14 ở hai chỗ có nghĩa KHÁC nhau (vd. 14 ngày đổi trả và 14 ngày bảo hành) thì không gộp chung một hằng; mỗi nghĩa một tên (suy luận, không có nguồn).
- Hằng số chỉ giúp "một nơi sửa" trong cùng code; nếu giá trị đến từ cấu hình/DB thì ngoài phạm vi.
