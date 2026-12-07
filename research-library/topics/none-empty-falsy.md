# None, rỗng và falsy trong Python

- `None`, chuỗi rỗng và số `0` đều được xem là sai trong ngữ cảnh Boolean. Các giá trị khác nhau có thể có cùng kết quả kiểm tra đúng/sai. [Python · Truth Value Testing](https://docs.python.org/3/library/stdtypes.html#truth-value-testing)
- `not x` cho `True` nếu `x` được xem là sai. [Python · Boolean Operations](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not)
- Dùng `is None` khi muốn kiểm tra riêng giá trị `None`. `is` kiểm tra đồng nhất đối tượng. [Python · Identity comparisons](https://docs.python.org/3/reference/expressions.html#is-not) · [PEP 8](https://peps.python.org/pep-0008/#programming-recommendations)
- Cách biểu diễn trạng thái chưa đặt là quy ước nghiệp vụ. Trong ví dụ cài đặt lời chào, `None` dùng mặc định và chuỗi rỗng là một lựa chọn hợp lệ. [SWE-03 · kết quả demo](../../episodes/2026-098-swe03-none-chuoi-rong-va-falsy/research/code/output.txt)
