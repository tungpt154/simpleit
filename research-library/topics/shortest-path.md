# shortest-path — Đường đi ngắn nhất: Dijkstra, A*, đồ thị có trọng số

- **Tập dùng:** ALG-11 · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** Bản đồ mô hình hoá thành đồ thị có trọng số; Dijkstra mở nút có tổng chi phí nhỏ nhất (trọng số không âm); A* thêm heuristic `h`, tối ưu nếu `h` không đánh giá quá cao.

## Khẳng định (đã đọc nguồn; tập đã qua gate)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Dijkstra 1959: tìm đường độ dài nhỏ nhất giữa hai nút P, Q; xây đường ngắn nhất từ P tới các nút theo thứ tự độ dài tăng dần đến khi tới Q; áp dụng được với độ dài cạnh phụ thuộc hướng. Bài **không** nêu rõ điều kiện không âm | https://ir.cwi.nl/pub/9256/9256D.pdf (Problem 2, Remark 1) | A | 2026-12-06 | alg11 S1 |
| K2 | Dijkstra giải single-source shortest paths trên đồ thị có hướng với trọng số không âm; thời gian tỉ lệ E log V (hàng đợi ưu tiên); cài đặt sách đúng với trọng số âm nếu không có chu trình âm nhưng thời gian mũ trường hợp xấu | https://algs4.cs.princeton.edu/44sp/ (Sedgewick & Wayne, 4.4) | B | 2026-12-06 | alg11 S2 |
| K3 | A*: chọn nút mở có `f = g^ + h^` nhỏ nhất; Theorem 1: nếu `h^(n) <= h(n)` mọi n thì A* admissible (tối ưu); ví dụ h = khoảng cách chim bay giữa các thành phố nối đường; chứng minh giả định chi phí cạnh >= delta > 0; bài gốc cho phép mở lại nút đã đóng | https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf (Hart-Nilsson-Raphael 1968, tr. 100-103) | A | 2026-12-06 | alg11 S3 |
| K4 | `heapq`: `heappush`/`heappop` giữ min-heap; đổi ưu tiên bằng đánh dấu removed + thêm entry mới (lazy deletion); docs không nêu Big-O push/pop trực tiếp | https://docs.python.org/3/library/heapq.html (Python 3.15.2) | A | 2026-12-06 | alg11 S4 |
| K5 | OSRM (engine mã nguồn mở trên dữ liệu OpenStreetMap) có hai pipeline: Contraction Hierarchies và Multi-Level Dijkstra | https://github.com/Project-OSRM/osrm-backend/blob/master/README.md | A | 2026-12-06 | alg11 S5 |
| K6 | Valhalla (Thor) có các bộ tìm đường dựa trên A*: forward A* cho "trivial paths", bidirectional A* cho tuyến không phụ thuộc giờ và không tầm thường, bản time-dependent forward/reverse, multimodal | https://valhalla.github.io/valhalla/contributing/architecture/thor/ | A | 2026-12-06 | alg11 S6 |
| K7 | Tự chạy (Python 3.9.6): đồ thị giả định A-E: thứ tự mở A,C,B,D,E; đường ngắn nhất A-C-B-D-E = 7 (A-B trực tiếp 4 > A-C-B 3); lưới 10x10 giả định: không tường Dijkstra 55 nút vs A* 10 (chi phí 9); có tường Dijkstra 92 vs A* 82 (chi phí 25); heuristic quá cao cho chi phí 10 thay vì 2; trọng số âm làm Dijkstra "đóng mỗi nút một lần" sai | `episodes/2026-078-alg11-ung-dung-ban-do-tim-duong-ngan-nhat/research/code/shortest_path_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg11 E1 |

## Sắc thái và hiểu lầm phổ biến
- Không khẳng định sản phẩm bản đồ thương mại dùng thuật toán gì; chỉ engine mã nguồn mở có tài liệu (K5, K6).
- Engine thực dùng tiền xử lý/biến thể (CH, MLD), không phải Dijkstra thuần toàn bản đồ (K5).
- A* không "luôn nhanh hơn": tuỳ heuristic; h = 0 giống Dijkstra; có vật cản tiết kiệm ít (K7).
- "Không đánh giá quá cao" = admissible; quá cao có thể ra đường không tối ưu (K3, K7).
- Dijkstra giả định trọng số không âm (K2); đừng gán điều kiện này cho bài 1959 (K1).
- Cài đặt "đóng mỗi nút một lần" cần heuristic nhất quán; Manhattan trên lưới bước 1 thì nhất quán. Bài gốc cho phép mở lại nút (K3).
- Số nút mở phụ thuộc phá hoà; chỉ nói "trên ví dụ này".

## Không được nói (không có nguồn)
- App thương mại (Google/Apple/Waze/Grab...) dùng Dijkstra/A*/thuật toán gì.
- Fibonacci heap / độ phức tạp tốt hơn E log V; "A* luôn mở ít nút hơn".
- Quy mô đồ thị đường thật; giai thoại về Dijkstra (nguồn chưa đọc).
- Heuristic cho chi phí là thời gian (đường chim bay chia tốc độ tối đa) là suy luận, chưa có nguồn.

## Ví dụ và demo dùng lại được
- Code: `episodes/2026-078-alg11-ung-dung-ban-do-tim-duong-ngan-nhat/research/code/shortest_path_demo.py`, `snippet.py`, `output.txt` (Python 3.9.6, macOS arm64).
- Liên quan: `research-library/topics/` — heap/priority queue (ALG-19), graph traversal; chưa có topic riêng.
