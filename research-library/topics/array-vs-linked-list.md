# array-vs-linked-list — Array (mảng) và Linked List (danh sách liên kết)

- **Tập dùng:** ALG-04 (liên quan ALG-03, ALG-07 stack/queue, ALG-09) · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-071` (FACT-CHECK GATE passed 2026-12-06; xem `fact-check.md` của tập). Khẳng định đã qua gate; điều gate ghi là "không nên nói" vẫn có hiệu lực.
- **Một câu:** Array lấy phần tử thứ i trong O(1) nhưng chèn/xoá đầu/giữa phải dịch phần tử; linked list nối lại con trỏ rất rẻ **khi đã có nút**, nhưng truy cập theo chỉ số (và tìm vị trí) là O(n).

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Array `get_at(i)`/`set_at` Θ(1); linked list `get_at(i)`/`set_at` O(n) | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf (mục Array/Linked List Sequence, bảng worst case) | A | 2026-12-06 | alg04 S1 |
| K2 | Linked list: chèn/xoá ở đầu Θ(1); `insert_at(i)`/`delete_at(i)` = n (do phải tới vị trí i) | cùng MIT Lecture 2 (bảng worst case) | A | 2026-12-06 | alg04 S1 |
| K3 | Chèn khi đã có nút là số phép gán cố định (OpenJDK `linkBefore`); chỉ số thì phải duyệt (`node(index)` đi từ đầu hoặc cuối bên gần hơn) | https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/LinkedList.java ; https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html | A | 2026-12-06 | alg04 S6, S7 |
| K4 | Python `list` là dynamic array (mảng liên tục các **tham chiếu**), không phải linked list; `a[i]` có chi phí không phụ thuộc kích thước/chỉ số | https://docs.python.org/3/faq/design.html (How are lists implemented in CPython?); MIT Lecture 2 ("Python 'list' is a dynamic array") | A | 2026-12-06 | alg04 S1, S2 |
| K5 | Python list: `l[k]` O(1); `insert(k,x)`, `del l[k]` O(n-k); `append` O(1) amortized; pop cuối O(1), pop giữa O(n) | https://docs.python.org/3/library/time-complexity.html | A | 2026-12-06 | alg04 S3 |
| K6 | `collections.deque`: append/pop hai đầu O(1); truy cập chỉ số O(1) ở hai đầu, O(n) ở giữa; list `pop(0)`/`insert(0,v)` tốn O(n) di chuyển bộ nhớ | https://docs.python.org/3/library/collections.html | A | 2026-12-06 | alg04 S4 |
| K7 | CPython cấp phát dư khi list tăng: chuỗi 0, 4, 8, 16, 24, 32, 40, 52, 64, 76 …; chèn dịch bằng `memmove` | https://raw.githubusercontent.com/python/cpython/main/Objects/listobject.c (`list_resize`, `ptr_wise_atomic_memmove`) | A | 2026-12-06 | alg04 S5 |
| K8 | Rust docs: "almost always better to use Vec or VecDeque because array-based containers are generally faster, more memory efficient, and make better use of CPU cache" (khuyến nghị, không số đo) | https://doc.rust-lang.org/std/collections/struct.LinkedList.html | A | 2026-12-06 | alg04 S8 |
| K9 | Đếm thật (n = 1.000.000): lấy thứ 900.000: array 1 vs linked list 900.000 bước; chèn giữa: array dịch 500.000, linked list tìm 499.999 + 2 phép gán; có sẵn nút: 2 phép gán; xoá đầu: array dịch 999.999 vs 1 | tự chạy: `episodes/2026-071-alg04-array-va-linked-list-chon-sai/research/code/onscreen_alg04.py` | A (tự chạy) | 2026-12-06 | alg04 E1 |

## Sắc thái và hiểu lầm phổ biến
- "Linked list chèn O(1)" chỉ khi đã có nút hoặc chèn ở đầu; tìm vị trí vẫn O(n).
- Chèn **cuối** array (append) là O(1) amortized; O(n) chỉ cho đầu/giữa.
- Đơn vị "bước" (dịch phần tử vs nhảy con trỏ) không cùng giá thật; không so thành giây.
- Python list là mảng **tham chiếu**; không khẳng định mọi dữ liệu nằm liền nhau.
- Locality chỉ ở mức khái niệm; "thường" chứ không "luôn".
- Singly vs doubly: xoá nút bất kỳ trong singly cần nút trước; Java LinkedList là doubly.
- "Binary search không hợp linked list" là suy luận từ K1.

## Không được nói (đã bị bác hoặc không có nguồn)
- "Linked list luôn chậm"/"array luôn nhanh"; mọi tỉ lệ nhanh gấp X lần, giây, số cache line.
- "Chèn linked list luôn O(1)"; "chèn array luôn O(n)".
- "deque là linked list" (chưa đọc source deque).
- Trích CLRS, Knuth, Stroustrup (không mở được).
- Số byte mỗi node (chưa có nguồn).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-071-alg04-array-va-linked-list-chon-sai/research/code/onscreen_alg04.py` + `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
- Ví dụ công khai: Java `LinkedList.node(int)` (duyệt từ đầu/cuối) và `linkBefore` (OpenJDK).
