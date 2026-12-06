# Sources — 2026-075-alg08-recursion-co-the-lam-crash

Thư viện `research-library/` chưa có topic `recursion-call-stack` (tạo mới). Mọi nguồn dưới đây đã **mở và đọc ngày 2026-12-06** (trang bằng webfetch; mã nguồn CPython tải bằng curl vào thư mục tạm và đọc bằng grep/sed).

**Phiên bản:** docs Python đọc ở bản **3.15.2**; code chạy trên **Python 3.9.6** (CPython, macOS arm64), xem `code/README.md`. Docs Java đọc ở bản SE 21.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Python 3.15.2 docs — `sys` — `getrecursionlimit()`, `setrecursionlimit()` | https://docs.python.org/3/library/sys.html | 2026-12-06 | KĐ2/KĐ3: `getrecursionlimit()`: "Return the current value of the recursion limit, the maximum depth of the Python interpreter stack. This limit prevents infinite recursion from causing an overflow of the C stack and crashing Python." · `setrecursionlimit(limit)`: "The highest possible limit is platform-dependent. A user may need to set the limit higher when they have a program that requires deep recursion and a platform that supports a higher limit. This should be done with care, because a too-high limit can lead to a crash." "If the new limit is too low at the current recursion depth, a RecursionError exception is raised." (Changed in 3.5.1). · Docs **không** ghi giá trị mặc định 1000 (đã grep trang `sys.html`: không có), dùng S3. Trang đọc 100.000/109.273 ký tự đầu (đủ phần hai hàm). |
| S2 | A | Python 3.15.2 docs — Built-in Exceptions — `RecursionError` | https://docs.python.org/3/library/exceptions.html | 2026-12-06 | KĐ3: "exception RecursionError: This exception is derived from RuntimeError. It is raised when the interpreter detects that the maximum recursion depth (see sys.getrecursionlimit()) is exceeded." "Added in version 3.5: Previously, a plain RuntimeError was raised." · Docs **không** ghi nguyên văn "maximum recursion depth exceeded" (thông điệp quan sát từ E1). |
| S3 | A | CPython source: `Include/internal/pycore_ceval.h` (main) và `Python/ceval.c` (nhánh 3.9) | https://raw.githubusercontent.com/python/cpython/main/Include/internal/pycore_ceval.h ; https://raw.githubusercontent.com/python/cpython/3.9/Python/ceval.c | 2026-12-06 | KĐ2: `#define Py_DEFAULT_RECURSION_LIMIT 1000` (cả main và 3.9; có `#ifndef`, nghĩa là có thể đổi khi biên dịch). Mặc định 1000 là giá trị của **CPython**, không phải của "Python" nói chung. |
| S4 | A | What's New In Python 3.12 — mục `sys` (Improved Modules) | https://docs.python.org/3/whatsnew/3.12.html | 2026-12-06 | Sắc thái: "`sys.setrecursionlimit()` and `sys.getrecursionlimit()`. The recursion limit now applies only to Python code. Builtin functions do not use the recursion limit, but are protected by a different mechanism that prevents recursion from causing a virtual machine crash." Chỉ đọc 100.000/215.180 ký tự đầu. Không dùng trên hình; chỉ giải thích vì sao video nói "giới hạn của trình thông dịch". |
| S5 | A | Guido van Rossum, "Tail Recursion Elimination" (Neopythonic, 2009-04-22) | http://neopythonic.blogspot.com/2009/04/tail-recursion-elimination.html | 2026-12-06 | KĐ5: "If you want a short answer, it's simply unpythonic." "TRE is incompatible with nice stack traces." Lý do: stack trace/debug. Tác giả là người tạo Python (hạng A cho quan điểm thiết kế; là **quan điểm 2009 của Guido**, không phải điều khoản trong tài liệu ngôn ngữ). |
| S6 | A | Guido van Rossum, "Final Words on Tail Calls" (Neopythonic, 2009-04-27) | http://neopythonic.blogspot.com/2009/04/final-words-on-tail-calls.html | 2026-12-06 | KĐ5: Guido: tail call elimination "a fine feature for some languages, but I don't think it fits Python"; bỏ stack frame làm trace và debugger không thấy giá trị (`x`, `y`) của frame đã xoá; "The elimination of stack traces for some calls but not others would certainly confuse many users." |
| S7 | A | Oracle — Java SE 21 API: `java.lang.StackOverflowError` | https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StackOverflowError.html | 2026-12-06 | KĐ4: "Thrown when a stack overflow occurs because an application recurses too deeply." Lớp con của `VirtualMachineError` → `Error`. Không ghi độ sâu mặc định. |

## Code tự chạy

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| E1 | A (tự chạy) | `research/code/onscreen_alg08.py` + `output.txt` (Python 3.9.6, macOS arm64) | episodes/2026-075-alg08-recursion-co-the-lam-crash/research/code/onscreen_alg08.py | 2026-12-06 | `getrecursionlimit()` = 1000; `total(10)` = 55, `total(100)` = 5050; thiếu điều kiện dừng → `RecursionError: maximum recursion depth exceeded`; có điều kiện dừng nhưng `total(100000)` vẫn `RecursionError`; vòng lặp `total(100000)` = 5000050000; biến thể tail vẫn lỗi; stack tường minh cho cùng kết quả; `setrecursionlimit(3000)` cho phép `total(2500)`. |

## Không tìm được nguồn / không dùng
- **Cơ chế "mỗi lời gọi tạo một stack frame" nguyên văn:** docs Python không có một câu duy nhất. Dựa vào S1 ("maximum depth of the Python interpreter stack") và S7; đưa vào dạng giải thích khái quát, không trích nguyên văn "stack frame". Nếu cần câu trích, chưa có nguồn đã mở: dùng cách nói "mỗi lời gọi chiếm một chỗ trên stack, tối đa 1000 chỗ (CPython mặc định)".
- **Số độ sâu Java mặc định, kích thước stack C/Linux (8 MB):** chưa mở nguồn; **không nêu** số.
- **Crash (segfault) của CPython khi setrecursionlimit quá cao:** S1 nói "can lead to a crash", không nêu ví dụ cụ thể; không demo (ngoài phạm vi, nguy cơ).
- **Số giây / benchmark:** không đo.
- **Thông điệp lỗi trên bản Python mới:** chỉ chạy được 3.9.6; không khẳng định nguyên văn cho mọi bản.
- **Ngôn ngữ có tail call optimization (Scheme...):** chưa mở nguồn; không nêu tên ngôn ngữ nào "có TCO" trên video.

- **S8** — What's New in Python 3.14, docs.python.org: "tail call optimization of Python functions, which is currently not implemented in CPython" (do fact-checker 2026-12-06 bổ sung; hạng A; dùng cho nhịp 8).
