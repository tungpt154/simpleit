# stack-queue — Stack (LIFO) và Queue (FIFO)

- **Tập dùng:** ALG-07 (liên quan ALG-08 recursion/call stack, ALG-19 heap, SYS-09 message queue) · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-074` (FACT-CHECK GATE passed 2026-12-06; xem `fact-check.md` của tập). Khẳng định đã qua gate; điều gate ghi là "không nên nói" vẫn có hiệu lực.
- **Một câu:** Stack lấy ra phần tử vào sau cùng (LIFO), queue lấy ra phần tử vào đầu tiên (FIFO); trong Python dùng `list` (append/pop cuối) cho stack và `collections.deque` (append/popleft) cho queue.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Stack theo chính sách last-in-first-out; queue theo first-in-first-out | https://algs4.cs.princeton.edu/13stacks/ (APIs); https://docs.python.org/3/tutorial/datastructures.html (5.1.1, 5.1.2) | A | 2026-12-06 | alg07 S5, S1 |
| K2 | Python list làm stack: `append()` để đẩy, `pop()` không chỉ số để lấy | https://docs.python.org/3/tutorial/datastructures.html (5.1.1) | A | 2026-12-06 | alg07 S1 |
| K3 | List làm queue không hiệu quả: chèn/lấy ở đầu list chậm vì mọi phần tử khác bị dịch một ô; nên dùng `collections.deque` (nhanh hai đầu) | https://docs.python.org/3/tutorial/datastructures.html (5.1.2) | A | 2026-12-06 | alg07 S1 |
| K4 | `list.pop(k)` O(n-k) (pop(0) = O(n), pop cuối = O(1)); `append` O(1) amortized | https://docs.python.org/3/builtins/time-complexity.html (bảng list, chú thích 1 và 2) | A | 2026-12-06 | alg07 S3 |
| K5 | `deque`: "generalization of stacks and queues"; append/pop hai phía ~O(1) như nhau; `popleft`/`pop` rỗng → IndexError; truy cập chỉ số giữa O(n) | https://docs.python.org/3/library/collections.html (deque objects) | A | 2026-12-06 | alg07 S2 |
| K6 | CPython list là mảng biến độ dài liên tục (không phải linked list); `a[i]` chi phí không phụ thuộc kích thước | https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython | A | 2026-12-06 | alg07 S4 |
| K7 | BFS duy trì queue các đỉnh đã đánh dấu; DFS là đệ quy hoặc dùng stack tường minh thay "function call stack" | https://algs4.cs.princeton.edu/41graph/ (BFS, DFS, Web Exercises) | A | 2026-12-06 | alg07 S6 |
| K8 | Stack dùng để đánh giá biểu thức số học có ngoặc đầy đủ (`Evaluate.java`); undo nêu như bài tập chọn kiểu dữ liệu | https://algs4.cs.princeton.edu/13stacks/ | A | 2026-12-06 | alg07 S5 |
| K9 | Số liệu tự đếm: rút hết hàng đợi n phần tử bằng pop(0) → n(n-1)/2 lần dịch (mô hình): n=10 → 45; 1.000 → 499.500; 100.000 → 4.999.950.000; demo 1,2,3 ra 3,2,1 / 1,2,3; BFS A B C D E, DFS A B D C E | `episodes/2026-074-alg07-stack-va-queue-co-gi-dac-biet/research/code/onscreen_alg07.py` | A (tự chạy) | 2026-12-06 | alg07 E1 |

## Sắc thái và hiểu lầm phổ biến
- Stack/queue là giao diện hành vi; deque làm được cả hai.
- `pop(0)` vẫn đúng FIFO, chỉ chậm khi dài; `append` amortized.
- deque: truy cập giữa O(n).
- Thứ tự thăm DFS phụ thuộc thứ tự đẩy hàng xóm.
- Số lần dịch là mô hình đếm theo docs, không phải đo thực/giây.
- Message queue (hệ thống) là chủ đề khác (SYS-09).

## Không được nói (không có nguồn)
- Cơ chế call stack/stack overflow cứng (để ALG-08).
- Sản phẩm cụ thể dùng stack cho undo; hàng đợi in/job cụ thể.
- Benchmark giây pop(0) vs popleft; chi tiết cài đặt deque.

## Ví dụ và demo dùng lại được
- Code: `episodes/2026-074-alg07-stack-va-queue-co-gi-dac-biet/research/code/onscreen_alg07.py` + `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
