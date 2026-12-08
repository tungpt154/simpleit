# Notes — IT-19 Garbage Collection hoạt động thế nào?

## Ví dụ mở đầu (thực tế, chạy được)
Hai đối tượng trỏ vào nhau, `del` cả hai, vẫn còn sống; `gc.collect()` mới thu (code/cycle_demo.py, Python 3.9.6). Là ví dụ giả định do mình viết, ghi rõ "ví dụ minh hoạ" trên hình. Không tìm case study công khai nào để trích (không bịa).

## Khẳng định đã kiểm chứng
1. "Còn sống" = còn truy cập được; không còn truy cập được thì "có thể" bị thu. [S4] Ngôn ngữ spec nói "unreachable ... may be garbage-collected". Khái niệm "gốc (root)" theo McCarthy: "base registers". [S7] Nhắc về biến toàn cục/stack là cách diễn giải phổ biến; docs Python trong S1-S6 đã đọc không nêu "root" bằng từ này, nếu nói thì nói là cách hiểu chung (hạng B/handbook chưa đọc được). Nên nói "thường là biến toàn cục, biến trên stack" kèm "ví dụ".
2. Mark-and-sweep: đánh dấu mọi thứ truy cập được từ gốc, thu hồi phần không được đánh dấu. [S7] (McCarthy 1960, LISP). Python KHÔNG dùng mark-sweep thuần cho việc chính (xem 3).
3. Đếm tham chiếu: refcount về 0 thì hàm huỷ chạy [S5]; CPython dùng cách này, "collects most objects as soon as they become unreachable" [S4]. Điểm yếu là chu trình [S6]; CPython bổ sung bộ phát hiện chu trình [S1][S4]. Đây là đặc điểm của CPython, không phải mọi ngôn ngữ (S4: "Other implementations act differently").
4. Chi phí/tạm dừng: S1 cho phép `gc.disable()` và chỉnh tần suất, hàm ý GC có chi phí, nhưng KHÔNG nguồn nào đã đọc đo chi phí hay nêu "stop-the-world" cho Python. Nói chung chung "có chi phí, tuỳ thuật toán" cần thêm nguồn Handbook (chưa đọc) -> mức hiện tại: partially.
5. Rò rỉ khi còn giữ tham chiếu: kiểm bằng code (mục 3 của demo): đối tượng nằm trong list không bị gc.collect() thu. Docs S4: chỉ thu cái không còn reachable. verified (code + S4).

## Sắc thái
- `gc.collect()` trả số gì: 3.9 docs "number of unreachable objects found" [S2]; docs mới "sum of collected objects and uncollectable objects" [S1]. Thực tế trên 3.9.6: trả 4 cho 2 Node vì tính cả 2 `__dict__` (code/count_demo.out). KHÔNG nói "trả 2" hay "trả số đối tượng bạn nghĩ".
- Python cài trong máy là 3.9.6; docs hiện hành mô tả 3.14 (có ghi chú đổi hành vi collect(generation=1), threshold). Hành vi cơ bản (vòng cần gc.collect, del không đủ) đã chạy thật trên 3.9.6 nhưng chưa chạy trên 3.12+; nếu nói "mọi bản Python 3" cần thêm kiểm.
- Trong ví dụ, nếu tắt GC tự động (`gc.disable()`) kết quả ổn định; không tắt thì GC có thể chạy bất kỳ lúc nào, nên "còn sống sau del" không đảm bảo luôn xảy ra. Ghi trên hình "đã tắt GC tự động để minh hoạ".
- Có hàm `__del__`/finalizer: chưa nghiên cứu, không nói.
- weakref: không phải mọi kiểu dùng được (list, dict, tuple, int không) [S3]; ví dụ dùng class tự định nghĩa. weakref chỉ "kiểm tra" được, bản thân nó không giữ đối tượng sống; "until the object is actually destroyed the weak reference may return the object" [S3].
- Generational (ghi chú, brief bảo không đi sâu): mặc định 3 thế hệ, đối tượng mới ở thế hệ 0 [S1]. Ngưỡng mặc định (700 trong ví dụ docs vs 2000 trong InternalDocs nhánh main) khác nhau theo phiên bản: KHÔNG nói con số.

## Hiểu lầm phổ biến
- "Có GC thì không bao giờ rò rỉ bộ nhớ": sai, còn giữ tham chiếu thì không thu (kiểm bằng code).
- "`del x` giải phóng bộ nhớ": chỉ bỏ một tên/tham chiếu; có đối tượng khác trỏ vào thì còn sống.
- "Mọi ngôn ngữ GC giống nhau / Python dùng mark-sweep": sai; CPython = refcount + bộ thu chu trình [S4][S6].
- "Đếm tham chiếu thu xong ngay" đúng với CPython cho phần lớn đối tượng nhưng spec không đảm bảo [S4].

## Không được nói
- Con số tạm dừng (ms), % CPU, benchmark, so sánh JVM/Go/.NET.
- "GC của Python là mark-and-sweep" hoặc "Python không bao giờ thu chu trình".
- "gc.collect() trả số đối tượng bạn tạo" / "trả 2".
- "Mọi ngôn ngữ dùng đếm tham chiếu" / "Java dùng đếm tham chiếu" (không nghiên cứu).
- Ngưỡng 700/2000; "stop-the-world" cho Python.
- Khẳng định "root = biến toàn cục + stack" như định nghĩa chính thức của Python.

## Không tìm được nguồn
Xem cuối sources.md (Handbook mark-sweep, chi phí/tạm dừng định lượng, devguide URL).
