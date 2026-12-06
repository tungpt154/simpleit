# Research notes — ALG-04 · Array và Linked List: chọn sai sẽ thế nào?

Ngày research: 2026-12-06. ID nguồn → `research/sources.md`. Code/đầu ra → `research/code/` (E1).

## Ý chính
Array: lấy phần tử thứ i trong 1 bước, nhưng chèn/xoá ở đầu/giữa phải **dịch** các phần tử sau. Linked list: nối lại con trỏ rất rẻ **khi đã đứng ở đúng nút**, nhưng lấy phần tử thứ i phải **đi** i bước từ đầu. Điểm bất ngờ: chèn vào giữa linked list **không rẻ nếu chưa có nút** vì tìm vị trí cũng tốn cỡ n/2 bước. [S1, S3, S6, E1]

## Quy ước đếm (BẮT BUỘC nêu nhất quán)
"Bước" = đọc/dịch 1 phần tử ở array, hoặc 1 lần nhảy `.next` / 1 phép gán con trỏ ở linked list. **Không phải giây**; một bước dịch (bộ nhớ liền kề) và một bước nhảy con trỏ không cùng giá thật. Video chỉ nói "số thao tác". [E1 README]

## Tóm tắt (mỗi ý gắn nguồn)
1. **Lấy phần tử thứ i.** Array 1 bước, linked list i bước: n = 1.000.000, i = 900.000 → 1 vs 900.000 [S1, E1]. Linked list không có "nhảy thẳng": chỉ có `next`; Java LinkedList cũng "traverse the list from the beginning or the end" [S7, S6]. (Java đi từ đầu hoặc cuối, bên gần hơn; code ví dụ của tập đi từ đầu, nói rõ "từ đầu".)
2. **Chèn vào giữa array.** Dịch n − k phần tử; n = 1.000.000, k = 500.000 → 500.000 phần tử bị dịch [E1]; Python: `l.insert(k, x)` là O(n − k) [S3], thực hiện bằng `memmove` [S5].
3. **Chèn vào linked list khi đã có nút:** 2 phép gán, không phụ thuộc n [E1, S6 `linkBefore`]. Chèn/xoá đầu: Θ(1) [S1].
4. **Nhưng nếu chưa có nút:** phải đi k − 1 bước rồi mới nối: 499.999 bước nhảy + 2 phép gán [E1]. MIT bảng worst case: linked list `insert_at(i)` = n [S1]. → "Rẻ ở chỗ nối, đắt ở chỗ tìm."
5. **Xoá đầu:** array dịch n − 1 (999.999), linked list 1 [E1, S1]. Đây là chỗ linked list thắng rõ (với n = 1.000.000).
6. **Chèn cuối array:** O(1) amortized, không phải O(n) [S1, S3]. Cấp phát dư: CPython tăng 0, 4, 8, 16, 24, 32, 40, 52, 64, 76 … [S5]; mô phỏng công thức: 1.000.000 append chỉ ~86 lần cấp phát lại [E1, mô phỏng]. Đừng nói "chèn array luôn chậm".
7. **Python `list` là mảng (dynamic array), không phải linked list** [S1, S2]; chứa **mảng con trỏ** tới đối tượng [S2, S5]. Python không có linked list built-in; cần thêm/bỏ ở hai đầu thì `collections.deque` (O(1) hai đầu; "slows to O(n) in the middle") [S3, S4]. `list.pop(0)`/`insert(0, v)` "incur O(n) memory movement" [S4].
8. **Liên hệ ALG-03:** binary search cần truy cập theo chỉ số nhanh; trên linked list mỗi lần "nhảy tới giữa" đã tốn O(n) bước [S1 get_at = n]. (Suy luận từ S1, không phải câu trích.)
9. **Locality (mức khái niệm):** docs Rust khuyên "almost always better to use Vec or VecDeque" vì array-based containers "generally faster, more memory efficient, and make better use of CPU cache" [S8]. Chỉ nói "thường", không số liệu.

## Số cho hình (do E1 tính, xem output.txt)
| n | get i (array / ll) | chèn giữa: array dịch | ll tìm + nối | xoá đầu: array / ll |
|---|---|---|---|---|
| 10 (i=7, k=5) | 1 / 7 | 5 | 4 + 2 | 9 / 1 |
| 1.000 (i=900, k=500) | 1 / 900 | 500 | 499 + 2 | 999 / 1 |
| 1.000.000 (i=900.000, k=500.000) | 1 / 900.000 | 500.000 | 499.999 + 2 | 999.999 / 1 |

Chú ý: k = 5 với n = 10 dịch 5; ll tìm k − 1 = 4 bước (đến nút trước vị trí k). Đừng nói "bằng nhau".

## Sắc thái / hiểu lầm cần giữ
- "Linked list chèn O(1)" **chỉ khi đã có nút/chèn ở đầu**; ghi điều kiện trên hình và trong lời.
- "Array chèn O(n)": đúng cho đầu/giữa; cuối là O(1) amortized.
- Linked list không "luôn chậm", array không "luôn nhanh": phụ thuộc thao tác chính. Ngoài phạm vi: benchmark. Cho hầu hết ứng dụng thông thường, array/dynamic array là lựa chọn mặc định hợp lý (S8 cho Rust; Python `list` là mảng, S2). Chỉ nói đây là khuyến nghị của docs, không phải định luật.
- Big O ẩn hằng số: dịch 1.000.000 phần tử liền kề và nhảy 1.000.000 con trỏ không cùng thời gian (không có số đo ở đây; **đừng** nói cái nào nhanh hơn bao nhiêu).
- Singly vs doubly: code ví dụ là singly; Java LinkedList là doubly [S7]. Xoá một nút bất kỳ trong singly cần biết nút **trước**; đừng nói "xoá nút bất kỳ O(1)" mà không nói điều này (không có nguồn riêng cho singly-delete-given-node, nên video nên bỏ xoá giữa).
- Python `list` là mảng con trỏ: đừng nói "dữ liệu nằm liền nhau trong RAM" cho Python nói chung.

## Gợi ý script (≤ 250–270 từ VO; nhiều số)
- Hook (hiện đủ): "1.000.000 phần tử: lấy phần tử thứ 900.000: array 1 bước, linked list 900.000 bước."
- Ví dụ: cùng dãy số lưu 2 cách; ba thao tác (lấy thứ i, chèn giữa, xoá đầu), bảng n = 1.000.000.
- Twist: chèn giữa linked list: nối 2 phép gán nhưng tìm 499.999 bước; chèn giữa array dịch 500.000. Rẻ chỗ nối, đắt chỗ tìm.
- Kết: chọn theo thao tác chính; Python `list` là array; cần hai đầu thì deque; ALG-03 cần truy cập ngẫu nhiên.
- Code trên hình: SNIPPET hiện 20 dòng, ≤ 34 ký tự/dòng, quá dài cho 1 cảnh (ALG-03 dùng 11 dòng ≤ 27); chia thành 2 cảnh (get_ll; insert_after) hoặc rút gọn.

## Không nên nói
- "Linked list luôn chậm / luôn thua array"; "array luôn nhanh hơn"; mọi tỉ lệ "nhanh gấp X lần", giây, cache line cụ thể.
- "Chèn linked list luôn O(1)"; "chèn array luôn O(n)"; "xoá nút bất kỳ trong singly list O(1)".
- "deque là linked list" (chưa đọc source deque).
- Trích CLRS/Knuth/Stroustrup.
- "Python list lưu giá trị liền nhau".

## Không tìm được nguồn
Xem cuối `sources.md`.
