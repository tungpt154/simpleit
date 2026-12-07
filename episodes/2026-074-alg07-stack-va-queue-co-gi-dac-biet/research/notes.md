# Notes — ALG-07 Stack và Queue

## Khẳng định có nguồn
1. **Stack = LIFO**: phần tử vào sau ra trước [S5, S1]. Python: `list.append` để đẩy, `list.pop()` (không chỉ số) để lấy [S1].
2. **Queue = FIFO**: vào trước ra trước [S5, S1].
3. Demo 1,2,3: stack ra 3,2,1; queue ra 1,2,3 [E1].
4. **Queue bằng list chậm**: `append`/`pop` ở cuối nhanh; chèn/lấy ở đầu chậm vì mọi phần tử khác phải dịch một ô [S1, S3]. `pop(0)` là O(n) (`pop(k)` = O(n-k)) [S3]. List là mảng liên tục [S4].
5. **Dùng `collections.deque` cho queue**: thiết kế để append/pop nhanh cả hai đầu [S1]; ~O(1) hai phía [S2]; `popleft()` lấy đầu [S2].
6. Số đếm cho hình: rút hết hàng đợi n phần tử bằng `pop(0)` → n(n-1)/2 lần dịch (mô hình): 10 → 45; 1.000 → 499.500; 100.000 → 4.999.950.000 [E1, theo S3 chú thích 2]. Chỉ nói "số lần dịch phần tử (mô hình đếm)", không nói giây.
7. **Ứng dụng có nguồn**: BFS dùng queue [S6]; DFS là đệ quy, hoặc dùng stack tường minh thay cho function call stack [S6]; đánh giá biểu thức có ngoặc bằng stack [S5]. Demo BFS `A B C D E`, DFS `A B D C E` [E1] (thứ tự DFS phụ thuộc cách đẩy hàng xóm, ở đây đẩy ngược để duyệt B trước C).
8. Undo: S5 chỉ nêu như bài tập; trong video mô tả "ví dụ giả định": hành động gần nhất bị hoàn tác trước (E1 [D] minh hoạ).

## Hiểu lầm / sắc thái
- Stack và queue là **hành vi (giao diện)**, không phải kiểu bộ nhớ: stack có thể làm bằng list, queue bằng deque; deque làm được cả hai [S2 "generalization of stacks and queues"].
- `list.pop()` cuối O(1), nhưng `append` là **amortized** O(1) (thỉnh thoảng resize) [S3 chú thích 1, S4]. Đừng nói "luôn đúng một bước".
- `list.pop(0)` **vẫn đúng** kết quả FIFO, chỉ **chậm khi hàng đợi dài** [S1]; với vài phần tử không đáng kể. Không nói "list làm queue là sai".
- `deque` truy cập giữa theo chỉ số O(n) [S2]: đổi lấy hai đầu nhanh; cần truy cập ngẫu nhiên thì dùng list.
- `pop()`/`popleft()` trên rỗng → `IndexError` [S2, E1].
- "Queue" trong hệ thống (message queue) là chủ đề khác (SYS-09); đừng trộn.
- DFS "dùng stack" vs "dùng đệ quy" là hai cách cùng ý [S6]; thứ tự thăm DFS phụ thuộc thứ tự đẩy.
- Phạm vi: không heap/priority queue, không nội bộ deque.

## Gợi ý mở đầu
Hook bằng chính demo: cùng đẩy 1,2,3, một nơi ra 3,2,1 (stack), một nơi ra 1,2,3 (queue). Ví dụ đời thường (chồng đĩa, hàng chờ) là ví dụ giả định, ghi như vậy.

## Không tìm được nguồn
Xem cuối `sources.md` (call stack cơ chế, sản phẩm cụ thể dùng undo, job queue in ấn, benchmark giây).
