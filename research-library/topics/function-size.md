# Tách hàm theo công việc

- Tách một đoạn có ý nghĩa thành hàm có tên mô tả, rồi gọi hàm đó từ luồng chính. [Martin Fowler · Extract Function](https://refactoring.com/catalog/extractFunction.html)
- Trong demo, tính tổng tách khỏi trình bày nên có thể gọi riêng khi thử. Đầu ra khớp trên các đầu vào đã kiểm. [SWE-05 · kết quả demo](../../episodes/2026-100-swe05-function-200-dong-kho-bao-tri/research/code/output.txt)
- Đối chiếu đầu ra với dữ liệu đại diện khi tái cấu trúc. Một ca kiểm tra phản hồi cụ thể ứng với đầu vào cụ thể. [Python unittest](https://docs.python.org/3/library/unittest.html)
- 200 dòng là tình huống giả định của tập. Tránh dùng số dòng làm ngưỡng phổ quát hoặc xem toàn bộ hành vi là đã được chứng minh qua một số ca.
