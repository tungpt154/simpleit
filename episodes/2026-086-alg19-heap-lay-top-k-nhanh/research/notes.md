# Notes — ALG-19 Heap lấy Top K

## Khẳng định có nguồn (ID nguồn)
1. Min-heap: cha <= con; phần tử nhỏ nhất luôn ở gốc `heap[0]`. [S1]
2. `heapq` của Python là min-heap; `heappush`/`heappop` giữ bất biến; xem min bằng `heap[0]`. [S1]
3. Thêm/lấy phần tử là logarithmic theo số phần tử trong heap (lg n compares). [S1 Theory, S3]
4. Giữ top k lớn nhất = min-heap kích thước k: gốc là phần tử NHỎ nhất trong nhóm k đang giữ, nên là "ngưỡng vào nhóm". Phần tử mới x > heap[0] → `heapreplace`; ngược lại bỏ qua. [E1, S2 (CPython nlargest làm đúng cách này), S1 heapreplace "fixed-size heap"]
5. Mỗi lần heap có k phần tử → mỗi thao tác ~log k; n phần tử → ~n log k; sắp xếp hết ~n log n. [suy ra từ S3 + S1; không có nguồn trích nguyên "O(n log k)"]
6. `nlargest(n, it) == sorted(it, reverse=True)[:n]`. [S1; E1 kiểm 2000 bộ]
7. Docs: nlargest/nsmallest tốt khi n nhỏ; n lớn dùng `sorted()`; n==1 dùng min()/max(). CPython: n>=size thì dùng sorted(). [S1, S2]
8. `heapify` tuyến tính O(n). [S1, S2]
9. Python 3.14+ có `heappush_max`... (3.15.2 docs); trên Python cũ chỉ có min-heap. [S1]

## Ví dụ minh hoạ (giả định)
Điểm [52, 91, 17, 88, 64, 95, 30, 77], k=3 → [95, 91, 88]. heap[0] tiến triển 52,52,17,52,64,88,88,88. Từ 95 trở đi 30, 77 < 88 nên bị bỏ ngay (1 phép so sánh với heap[0]). [E1] Hook gợi ý: "Có 1 triệu điểm, chỉ cần top 10: có nên sắp xếp cả triệu?" (giả định, không nêu tên sản phẩm).
Số đếm: n=100000, k=10 ngẫu nhiên: 131 lần vào heap (0,131%); dữ liệu tăng dần: 100000 lần. [E1, minh hoạ, phụ thuộc phân bố]

## Hiểu lầm / sắc thái
- Không phải "heap luôn nhanh hơn": với n nhỏ hoặc k gần n, `sorted()` đơn giản và đủ (S1 nói thẳng); sort chạy bằng code C nên hằng số nhỏ (không đo, đừng khẳng định số).
- Dùng min-heap để lấy LỚN nhất (ngược trực giác); max-heap không phải lựa chọn mặc định trong `heapq` (3.14+ mới có hàm _max). Không nói "đảo dấu là cách chính thức".
- O(n log k) là trường hợp xấu nhất (dữ liệu tăng dần: mọi phần tử đều vào heap). Dữ liệu ngẫu nhiên thì ít khi vào heap (E1: 131/100000) nhưng đó là hành vi thường gặp, không phải bảo đảm.
- Heap không sắp xếp toàn bộ: `heap[0]` là min, phần còn lại không theo thứ tự; muốn kết quả có thứ tự phải sort k phần tử cuối (O(k log k)).
- Trùng điểm: top_k trả về cả giá trị trùng (E1 [5,5]); với tuple thì so sánh phần tử sau, có thể lỗi nếu không so sánh được; docs gợi ý bộ đếm tie-break (S1). Không ổn định (stable) như sorted().
- k=0: code demo lỗi IndexError; cần xử lý. k > n: trả hết n phần tử.
- Heap cần O(k) bộ nhớ, sorted copy cần O(n) (suy ra; S3 không đọc phần này; chỉ nói nếu fact-check chấp nhận).
- Streaming: heap xử lý được dòng dữ liệu không biết trước độ dài, không cần giữ hết (suy luận từ thuật toán; E1 là danh sách, hãy nói nhẹ).

## Không tìm được nguồn
- Nguyên văn "O(n log k)" ở nguồn A/B (chỉ suy ra); ngưỡng k so với n; benchmark/nhanh hơn X lần; công ty/sản phẩm thực dùng Top K. → bỏ hoặc ghi giả định.
