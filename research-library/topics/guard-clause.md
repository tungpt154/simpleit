# Guard clause và trả về sớm

- Trong hàm Python thông thường, `return` kết thúc lần gọi hiện tại với giá trị trả về. Nếu đi ra khỏi khối `try` có `finally`, Python thực thi `finally` trước khi rời hàm. [Python Language Reference](https://docs.python.org/3/reference/simple_stmts.html#the-return-statement)
- Khi các trường hợp dừng được xác định rõ, có thể đưa chúng thành các nhánh trả về trước luồng chính để giảm việc lồng điều kiện. [Martin Fowler](https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html)
- Lúc đổi cấu trúc, kiểm cả các đầu vào mà nhiều nhánh có thể áp dụng. Thứ tự các nhánh quyết định lý do dừng đầu tiên. Ví dụ trạng thái đăng ký ưu tiên `CLOSED` trước `FULL`. [Demo SWE-06](../../episodes/2026-101-swe06-early-return-giam-long-nhau/research/code/verify.py)
