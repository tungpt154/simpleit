# Research notes — ALG-11 · Ứng dụng bản đồ tìm đường ngắn nhất thế nào?

Ngày: 2026-12-06. ID → `research/sources.md`. Code → `research/code/` (E1). Mọi đồ thị, lưới, số liệu là **ví dụ giả định**.

## Ý chính
Bản đồ có thể mô hình hoá thành **đồ thị có trọng số**: nút = giao lộ/điểm, cạnh = đoạn đường, trọng số = chi phí (độ dài, thời gian...). **Dijkstra** mở lần lượt nút có tổng chi phí từ điểm xuất phát nhỏ nhất [S1, S2], đúng với trọng số không âm [S2]. **A\*** chọn nút có `f = g + h` nhỏ nhất, với `h` ước lượng phần còn lại; nếu `h` không bao giờ đánh giá quá cao thì vẫn ra đường tối ưu [S3]. Mọi demo giả định [E1]. Không khẳng định app thương mại nào dùng gì.

## Tóm tắt (mỗi ý gắn nguồn)
1. **Bài toán.** Tìm đường có tổng độ dài nhỏ nhất giữa hai nút [S1]. Mô hình đồ thị: ý tưởng mô hình chính là cách dùng của S1/S2; ví dụ thành phố nối bằng đường có trong S3.
2. **Dijkstra.** Xây đường ngắn nhất từ nguồn tới các nút khác "theo thứ tự độ dài tăng dần cho đến khi tới Q" [S1]; hiện đại: lặp lại nhận nút ngoài cây có khoảng cách nhỏ nhất rồi relax cạnh của nó [S2]. Điều kiện: trọng số không âm [S2]. Thời gian với hàng đợi ưu tiên: tỉ lệ E log V trong trường hợp xấu nhất [S2].
3. **Ví dụ từng bước (E1).** Cạnh trực tiếp A-B = 4, nhưng A-C-B = 1+2 = 3. Thứ tự mở: A(0), C(1), B(3), D(4), E(7); đường tới E = A-C-B-D-E, chi phí 7. Bài học: nút gần nhất trước, và khoảng cách tạm có thể được cải thiện (B từ 4 xuống 3) trước khi B được "chốt".
4. **heapq.** `heappush`/`heappop` giữ min-heap, lấy phần tử nhỏ nhất [S4]. Docs không cho đổi ưu tiên tại chỗ; cách chuẩn: đẩy entry mới, bỏ entry cũ khi lấy ra (lazy deletion) [S4]. Code E1 làm đúng vậy (`if d > dist[u]: continue`).
5. **A\*.** `f(n) = g(n) + h(n)`; mở nút có f nhỏ nhất [S3]. Ví dụ h trong bài: khoảng cách đường chim bay tới đích, là cận dưới của độ dài đường bộ [S3]. **Theorem 1:** nếu `h^(n) <= h(n)` với mọi n thì A* "admissible" (tìm đường tối ưu) [S3]. h = 0 hợp lệ, và khi đó A* hành xử như Dijkstra (suy ra từ định nghĩa f; E1 chạy `h=0`).
6. **Số nút mở (E1, lưới giả định 10x10, Manhattan).** Không tường: Dijkstra 55, A* 10, cùng chi phí 9. Có bức tường (8 ô): Dijkstra 92, A* 82, cùng chi phí 25 (heuristic bị tường "lừa" nên tiết kiệm ít hơn). Đếm do code, phụ thuộc cách phá hoà.
7. **Heuristic quá cao thì sao (E1).** Đồ thị S-A-G: đường S-A-G chi phí 2; với h(A)=100 > thật (1), A* trả đường trực tiếp 10, không tối ưu. Khớp điều kiện Theorem 1 [S3].
8. **Trọng số âm (E1, S2).** Dijkstra chuẩn "chốt mỗi nút một lần": với cạnh -2 cho kết quả sai (dist[C]=3 thay vì 2). Nhưng S2 ghi bản cài đặt của họ vẫn đúng khi có trọng số âm (không chu trình âm) với giá phải trả là thời gian mũ. Nói: "Dijkstra giả định trọng số không âm", không nói "chắc chắn sai".
9. **Hệ thống thực.** Hai engine mã nguồn mở đã đọc: OSRM có hai pipeline Contraction Hierarchies và Multi-Level Dijkstra [S5]; Valhalla dựng các bộ tìm đường dựa trên A* (A* hai chiều cho tuyến thường, bản phụ thuộc giờ) [S6]. Ý: engine thực thường **thêm** tiền xử lý/biến thể ngoài Dijkstra/A* thuần. Không suy rộng sang sản phẩm thương mại.

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **Không nói "Google Maps dùng Dijkstra/A\*"** hoặc bất kỳ app thương mại nào. Không có nguồn chính thức đã đọc. Có thể nói "engine mã nguồn mở như OSRM, Valhalla" kèm [S5][S6], hoặc bỏ.
- **Không nói "app bản đồ chạy đúng Dijkstra trên cả bản đồ"**: S5 cho thấy tiền xử lý (CH/MLD). Nói "ý tưởng cốt lõi".
- **"Đường ngắn nhất" = chi phí nhỏ nhất theo trọng số chọn**; có thể là thời gian, không nhất thiết khoảng cách. Giao thông thật đổi theo giờ (Valhalla có bản time-dependent [S6]), nhưng đừng nói ứng dụng nào làm thế nào.
- **Dijkstra không "đi thẳng về phía đích"**: nó mở theo mọi hướng như vòng sóng (E1: không tường mở 55 nút để tới đích cách 9 bước). Dùng như hình ảnh, nhưng "vòng sóng" là diễn đạt minh hoạ, nguồn chỉ nói "theo thứ tự độ dài tăng dần" [S1].
- **A\* không phải "luôn nhanh hơn"**: tuỳ heuristic; với h=0 bằng Dijkstra; có tường chỉ tiết kiệm 92 → 82 (E1). Không có nguồn để nói "luôn".
- **"Không đánh giá quá cao" = không vượt chi phí thật còn lại** (admissible, [S3]). Heuristic đường chim bay hợp lệ khi chi phí = độ dài; nếu chi phí là **thời gian**, đường chim bay (km) không dùng trực tiếp được (cần chia cho tốc độ tối đa): suy luận, nguồn S3 chỉ nêu ví dụ khoảng cách. Đừng nói chi tiết này như sự thật nguồn.
- **Cài đặt "đóng mỗi nút một lần" cần heuristic nhất quán (consistent)**; Manhattan trên lưới bước 1 thì nhất quán. Bài gốc cho phép mở lại nút [S3]. Không đưa vào video (quá chi tiết), nhưng không nói "A* luôn đóng mỗi nút một lần".
- **Hai nút "mở" khác nghĩa**: "mở nút" (expand) = lấy khỏi hàng đợi và duyệt láng giềng; dùng nhất quán với E1 (số nút lấy ra và đóng, kể cả đích).
- Dijkstra 1959 là "Problem 2" trong bài báo hai bài toán; nút bắt đầu P và dừng khi Q vào tập A [S1]. Có thể nói "Dijkstra công bố năm 1959" [S1]; không nói giai thoại (cuộc cà phê 20 phút...): không có nguồn đã đọc.
- Khái niệm "heap nhị phân" không được [S4] gọi tên Big-O cho push/pop; dùng E log V theo S2.

## Hiểu lầm phổ biến
- "Chỉ cần đi tiếp cạnh ngắn nhất từ mỗi nút" (tham lam cục bộ) sai: E1, cạnh A-B=4 vs A-C-B=3.
- "Đường ngắn nhất = ít nút nhất/ít cạnh nhất" sai khi có trọng số [S1].
- "A* luôn cho đường tối ưu" sai: chỉ khi h không đánh giá quá cao [S3, E1].
- "Dijkstra dùng được với mọi trọng số" sai [S2, E1].
- "Ứng dụng bản đồ = chạy Dijkstra trên toàn thế giới" không có nguồn, trái gợi ý của S5.

## Gợi ý mở đầu (ví dụ giả định)
Hình đồ thị 5 nút A..E; câu hỏi "A tới E" hiện cạnh trực tiếp A-B 4 vs đường vòng A-C-B 3. Hoặc lưới 10x10 với số nút Dijkstra mở (55) vs A* (10) cho cùng đường dài 9 [E1] (ghi rõ "ví dụ giả định").

## Code lên hình
`research/code/snippet.py` (22 dòng ASCII, tự chạy, có assert, in `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}`). Bản đầy đủ: `shortest_path_demo.py`.

## Không tìm được nguồn
Xem cuối `sources.md`: app thương mại dùng gì, tuyên bố "thuần Dijkstra toàn bản đồ", điều kiện không âm trong bài báo 1959, Fibonacci heap, "A* luôn mở ít hơn", quy mô đồ thị đường thực.
