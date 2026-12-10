# Xử lý ngoại lệ trong Python

## Hành vi đã kiểm chứng

- Nếu một ngoại lệ trong `try` khớp với `except` và khối xử lý kết thúc bình thường, luồng tiếp tục sau toàn bộ khối `try/except`. Ngoại lệ không được xử lý ở đó có thể truyền lên tầng gọi. [Python Tutorial](https://docs.python.org/3/tutorial/errors.html#handling-exceptions)
- `pass` là một câu lệnh không thực hiện hành động. [Python Language Reference](https://docs.python.org/3/reference/simple_stmts.html#the-pass-statement)
- `PermissionError` biểu thị thao tác thiếu quyền cần thiết. [Python Built-in Exceptions](https://docs.python.org/3/library/exceptions.html#PermissionError)

## Áp dụng

Với tác vụ ghi tệp bắt buộc, báo thành công sau khi ghi xong. Nếu chưa thể xử lý lỗi tại chỗ, cho phép tầng gọi nhận lỗi hoặc báo thất bại phù hợp. [SWE-02 · bằng chứng thực thi](../../episodes/2026-097-swe02-dung-nuot-exception/research/code/output.txt)

Không diễn giải bài học thành cấm `except` hoặc cấm `pass` trong mọi trường hợp.
