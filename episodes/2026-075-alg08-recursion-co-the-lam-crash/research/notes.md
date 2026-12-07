# Research notes — ALG-08 · Recursion có thể làm chương trình crash?

Ngày research: 2026-12-06. ID nguồn → `research/sources.md`. Code/đầu ra → `research/code/` (E1).

## Ý chính
Mỗi lời gọi hàm chiếm một chỗ trên call stack. Đệ quy thiếu điều kiện dừng sẽ gọi mãi. Python **tự chặn trước** khi hết stack C: vượt giới hạn (mặc định 1000 ở CPython) thì ném `RecursionError`, không phải crash máy. Chữa: điều kiện dừng đúng; nếu độ sâu thật sự lớn thì dùng vòng lặp/stack tường minh.

## Tóm tắt (mỗi ý gắn nguồn)
1. **Giới hạn:** `sys.getrecursionlimit()` = "the maximum depth of the Python interpreter stack. This limit prevents infinite recursion from causing an overflow of the C stack and crashing Python" [S1]. Mặc định 1000 trong mã nguồn CPython (`Py_DEFAULT_RECURSION_LIMIT 1000`, 3.9 và main) [S3]; chạy thật in 1000 [E1 mục A]. Docs `sys` **không** ghi số 1000 [S1].
2. **Lỗi:** `RecursionError` kế thừa `RuntimeError`, ném khi interpreter phát hiện vượt độ sâu tối đa; thêm ở 3.5, trước đó là `RuntimeError` [S2]. Thông điệp quan sát: `maximum recursion depth exceeded` (có thể kèm hậu tố như `in comparison`) [E1 C, D].
3. **Hai nguyên nhân khác nhau** [E1]: (a) thiếu điều kiện dừng: `total(10)` vẫn lỗi (C); (b) điều kiện dừng đúng nhưng dữ liệu sâu: `total(100000)` lỗi (D). `total(100)` = 5050 chạy tốt (B).
4. **Cách chữa không đệ quy:** vòng lặp `total(100000)` = 5000050000 [E1 F]; stack tường minh cho cùng kết quả [E1 I].
5. **Tail call:** viết lại thành dạng tail (`total(n-1, a+n)`) vẫn `RecursionError` ở n = 100000 [E1 G]. Lý do thiết kế: Guido (2009) coi tail recursion elimination là "unpythonic", không tương thích stack trace đẹp, làm debug khó, và loại bỏ frame làm debugger không thấy giá trị [S5, S6]. Đây là **quan điểm thiết kế của người tạo Python năm 2009**, không phải điều khoản ngôn ngữ mới nhất; không tìm được nguồn 2026 xác nhận tình trạng hiện tại ngoài việc E1 (3.9.6) vẫn lỗi.
6. **Ngôn ngữ khác:** Java ném `StackOverflowError` "when a stack overflow occurs because an application recurses too deeply" [S7]. Với C: **không có nguồn đã mở**, chỉ nói "ngôn ngữ khác có thể hết stack", không nói chi tiết.
7. **Chỉnh giới hạn:** `setrecursionlimit(limit)`; mức cao nhất tuỳ nền tảng; "a too-high limit can lead to a crash" [S1]. E1 H: đặt 3000 thì `total(2500)` chạy được; không khuyến khích, không demo crash.
8. **3.12:** giới hạn chỉ áp dụng cho code Python; hàm built-in được bảo vệ bằng cơ chế khác [S4]. Chỉ để hiểu sắc thái, không đưa lên hình.

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **Không nói "đệ quy xấu / đệ quy gây crash".** Đệ quy đúng (có điều kiện dừng, độ sâu vừa) hoàn toàn bình thường. Brief: giới hạn là cài đặt của Python/CPython.
- **Không nói "Python crash".** Python ném `RecursionError` (bắt được bằng `try/except`) chính để tránh crash [S1]. "Crash" thật chỉ xảy ra khi hết stack C mà không có chốt chặn (vd. đặt limit quá cao [S1]) hoặc ở ngôn ngữ khác; title "có thể làm crash" cần diễn giải: chương trình dừng với lỗi/exception, chương trình của bạn chết nếu không bắt. Tránh hứa crash cả máy.
- **1000 là mặc định CPython, không phải hằng của mọi Python** [S3 có `#ifndef`; docs nói "platform-dependent" cho giới hạn cao nhất, S1]. Nói "mặc định 1000" kèm CPython.
- **Độ sâu chạy được thực tế < 1000** (E1: 996 khi gọi từ trong hàm; phụ thuộc số frame sẵn có/phiên bản). Đừng nói "đúng 1000 lần gọi đều chạy". Nói "khoảng 1000".
- **`total(100)` an toàn, `total(100000)` lỗi**: dùng các số này do E1 tính, không bịa mốc khác.
- **Tail call**: nói "Python không tối ưu tail call (quan điểm thiết kế của Guido: giữ stack trace dễ debug)". Không nói "không bao giờ" (Guido 2009; không có nguồn 2026 cho tương lai).
- **Thông điệp lỗi**: chỉ hiện đúng output E1 (3.9.6). Bản mới có thể khác chữ; nếu quay màn hình lại phải chạy lại.
- **Không nói số byte stack, số frame Java mặc định, 8 MB** (không nguồn).
- Mỗi frame **không** "tốn bao nhiêu byte" (không nguồn).

## Hiểu lầm phổ biến
- "RecursionError nghĩa là code sai thuật toán": có thể chỉ là dữ liệu quá sâu (E1 D).
- "Tăng setrecursionlimit là chữa": đẩy vấn đề đi, có thể crash thật [S1].
- "Viết kiểu tail là hết lỗi": ở Python không [E1 G, S5, S6].
- "Chuyển sang vòng lặp luôn tốt hơn": với cấu trúc cây/đồ thị đệ quy tự nhiên đọc dễ hơn; chỉ chuyển khi độ sâu có thể lớn. (OPINION nhẹ, không có nguồn; gắn `[OPINION]` nếu dùng.)

## Ví dụ cho mở đầu
Không dùng sự cố công ty. Ví dụ tự dựng, chạy thật: `total(n)` = 1 + 2 + ... + n. `total(100)` = 5050; bỏ điều kiện dừng → `RecursionError: maximum recursion depth exceeded`; có điều kiện dừng nhưng `total(100000)` vẫn lỗi; vòng lặp ra 5000050000 [E1]. Hook gợi ý: "Hàm đúng, vẫn chết ở n = 100000" (đúng với E1 D, giải thích: giới hạn 1000).

## Code trên màn hình (ASCII, ≤ 27 ký tự/dòng, đã chạy)
```
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)
```
Thiếu điều kiện dừng: `def total(n): return n + total(n - 1)` (2 dòng). Vòng lặp: `s = 0 / while n > 0: / s += n / n -= 1` (đã chạy). Chi tiết `code/onscreen_alg08.py`.

## Không tìm được nguồn (phải bỏ)
Xem cuối `sources.md`: câu trích "stack frame" từ docs, độ sâu/kích thước stack Java/C/OS, ngôn ngữ có TCO, ví dụ crash khi limit cao, benchmark giây.
