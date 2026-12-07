# recursion-call-stack — Đệ quy, call stack và RecursionError

- **Tập dùng:** ALG-08 · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-075` (FACT-CHECK GATE passed 2026-12-06; xem `fact-check.md` của tập). Khẳng định đã qua gate; điều gate ghi là "không nên nói" vẫn có hiệu lực.
- **Một câu:** Mỗi lời gọi hàm chiếm một chỗ trên call stack; CPython chặn đệ quy quá sâu bằng `RecursionError` (mặc định 1000) thay vì để tràn stack C.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | `sys.getrecursionlimit()` trả độ sâu tối đa của Python interpreter stack; giới hạn này ngăn đệ quy vô hạn làm tràn C stack và crash Python | https://docs.python.org/3/library/sys.html (getrecursionlimit) | A | 2026-12-06 | alg08 S1 |
| K2 | `setrecursionlimit`: mức cao nhất tuỳ nền tảng; "a too-high limit can lead to a crash"; đặt limit quá thấp so với độ sâu hiện tại thì ném `RecursionError` (từ 3.5.1) | https://docs.python.org/3/library/sys.html (setrecursionlimit) | A | 2026-12-06 | alg08 S1 |
| K3 | `RecursionError` kế thừa `RuntimeError`, ném khi vượt độ sâu tối đa; thêm ở 3.5 (trước là `RuntimeError`) | https://docs.python.org/3/library/exceptions.html (RecursionError) | A | 2026-12-06 | alg08 S2 |
| K4 | Mặc định CPython `Py_DEFAULT_RECURSION_LIMIT` = 1000 (3.9 và main; có `#ifndef`). Docs `sys` không ghi số này | https://raw.githubusercontent.com/python/cpython/main/Include/internal/pycore_ceval.h ; https://raw.githubusercontent.com/python/cpython/3.9/Python/ceval.c | A | 2026-12-06 | alg08 S3 |
| K5 | Từ 3.12: giới hạn chỉ áp dụng cho code Python; built-in được bảo vệ bằng cơ chế khác | https://docs.python.org/3/whatsnew/3.12.html (sys) | A | 2026-12-06 | alg08 S4 |
| K6 | Guido (2009): Python không làm tail recursion/tail call elimination vì "unpythonic", không tương thích stack trace, khó debug (quan điểm thiết kế 2009) | http://neopythonic.blogspot.com/2009/04/tail-recursion-elimination.html ; http://neopythonic.blogspot.com/2009/04/final-words-on-tail-calls.html | A (quan điểm của tác giả ngôn ngữ) | 2026-12-06 | alg08 S5, S6 |
| K7 | Java: `StackOverflowError` "Thrown when a stack overflow occurs because an application recurses too deeply" (con của `VirtualMachineError`) | https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StackOverflowError.html | A | 2026-12-06 | alg08 S7 |
| K8 | Chạy thật Python 3.9.6: limit = 1000; `total(100)` = 5050; thiếu điều kiện dừng → `RecursionError: maximum recursion depth exceeded`; có điều kiện dừng nhưng `total(100000)` vẫn lỗi; vòng lặp `total(100000)` = 5000050000; biến thể tail vẫn lỗi | tự chạy: `episodes/2026-075-alg08-recursion-co-the-lam-crash/research/code/onscreen_alg08.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg08 E1 |

## Sắc thái và hiểu lầm phổ biến
- Không nói "đệ quy xấu" hay "Python crash": `RecursionError` là exception bắt được, được thiết kế để tránh crash [K1].
- 1000 là mặc định **CPython**; độ sâu chạy được thực tế hơi dưới 1000 (996 trong E1, phụ thuộc số frame đã dùng và phiên bản).
- Hai nguyên nhân: thiếu điều kiện dừng, hoặc điều kiện dừng đúng nhưng dữ liệu quá sâu.
- Dạng tail không giúp trong Python [K6, K8]. Không nói "không bao giờ" (là quan điểm 2009).
- Thông điệp lỗi có thể có hậu tố (`in comparison`) và khác giữa các bản.
- Tăng `setrecursionlimit` không phải cách chữa; có thể crash thật [K2].

## Không được nói (không có nguồn)
- Kích thước stack (byte/frame, 8 MB), độ sâu mặc định Java/C.
- Câu trích "stack frame" nguyên văn từ docs Python.
- Ngôn ngữ nào có tail call optimization.
- Benchmark giây; demo crash thật khi đặt limit cao.

## Ví dụ và demo dùng lại được
- `episodes/2026-075-alg08-recursion-co-the-lam-crash/research/code/onscreen_alg08.py` + `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
