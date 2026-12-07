# Fact-check — 2026-078-alg11-ung-dung-ban-do-tim-duong-ngan-nhat

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-06
- **Kết quả:** passed sau delta lần 2 (lần 1: failed, 1 major, 3 minor)

Nguồn đã tự mở lại 2026-12-06: S1 (pdftotext toàn văn 3 trang), S3 (đọc ảnh trang tr. 104-105: consistency, Lemma 2-3, Theorem 2, Corollary), S2, S4, S5, S6 (fetch, trích nguyên văn khớp bảng sources). Code chạy lại bằng `python3 -I` (3.9.6): `output.txt` khớp byte-by-byte; `snippet.py` in đúng `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}`.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | A-B đi thẳng 4, vòng qua C = 1+2 = 3 | Nhịp 1 VO/hình | FACT/ASSUMPTION | E1 | verified | — | Giữ |
| 2 | "Mọi số là ví dụ giả định" | Nhịp 1, nhãn | ASSUMPTION | — | verified (có nhãn) | — | Giữ |
| 3 | Bản đồ = đồ thị có trọng số; giao lộ=nút, đoạn đường=cạnh, trọng số=chi phí (độ dài, thời gian) | Nhịp 2 | FACT (diễn giải mô hình hoá) | S1, S2 | partially: S1 nói "nodes/branches/length", S2 có dữ liệu mạng đường; không có câu nguồn riêng cho ánh xạ giao lộ-nút, và "thời gian" là diễn giải. Không sai, không gán sản phẩm | minor | Thêm nhãn "cách mô hình hoá phổ biến" hoặc bỏ gắn [S1,S2] như bằng chứng trực tiếp |
| 4 | Dijkstra công bố 1959 | Nhịp 3 | FACT | S1 | verified (Numer. Math. 1, 1959) | — | |
| 5 | Dijkstra mở lần lượt nút có tổng chi phí từ nguồn nhỏ nhất | Nhịp 3 | FACT | S1 ("in order of increasing length", set A "in order of increasing minimum path length from P"; Step 2 chọn nút B có khoảng cách nhỏ nhất) | verified | — | |
| 6 | Thứ tự A0, C1, B3, D4, E7; đường A-C-B-D-E = 7; B đổi 4→3 | Nhịp 3 hình | FACT | E1 | verified (chạy lại) | — | |
| 7 | heapq giữ nút nhỏ nhất ở đầu (heappop lấy nhỏ nhất) | Nhịp 4 VO | FACT | S4 | verified | — | |
| 8 | heapq không đổi mục tại chỗ; đẩy mục mới, bỏ mục cũ khi lấy ra | Nhịp 4 VO + code | FACT | S4 (đổi ưu tiên/xoá phá bất biến heap; giải pháp thêm entry mới, entry cũ bị bỏ khi pop) | verified. Lưu ý: S4 minh hoạ bằng cờ REMOVED, code dùng `if d > dist[u]: continue`; cùng kỹ thuật lazy deletion, VO không nói sai | — | Giữ |
| 9 | Dijkstra giả định trọng số không âm (gắn S2, không gắn bài 1959) | Nhịp 5 VO/hình | FACT | S2 ("with nonnegative weights"); S1 không nêu | verified, gán nguồn đúng. VO chỉ nói "giả định", không nói "sai"; khớp Q&A của S2 (cài đặt khác vẫn đúng nhưng chậm mũ) | — | Giữ; không thêm "sai với trọng số âm" |
| 10 | Dijkstra "mở theo mọi hướng" | Nhịp 5 VO | FACT (diễn đạt minh hoạ) | S1 + E1 | verified: hệ quả của thứ tự tăng dần; lưới 10x10 từ góc cho thấy | — | |
| 11 | Lưới 10x10 không tường, đích cách 9 bước, Dijkstra mở 55 | Nhịp 5 | ASSUMPTION/FACT | E1 | partially: 55 đúng với phá hoà của code (toạ độ lớn pop sau); kiểm 200 phá hoà ngẫu nhiên ra 46..55. Nhãn "phụ thuộc phá hoà" chỉ xuất hiện ở nhịp 7 | minor | Thêm "trên lưới này" / "tối đa 55" hoặc nhãn phá hoà ngay nhịp 5; hoặc đổi "mở khoảng 50 nút" không nên (giữ số chạy thật + nhãn) |
| 12 | "Mở nút" = lấy khỏi hàng đợi và duyệt láng giềng (kể cả đích), mỗi nút một lần | Nhịp 5-7 (ngầm) | FACT (định nghĩa đếm) | E1 README | verified: code đếm `len(done)` khi pop, bỏ mục cũ | — | Giữ; storyboard chú thích khi hiện số |
| 13 | A* thêm h, ước lượng phần đường còn lại; mở nút có g+h nhỏ nhất | Nhịp 6 | FACT | S3 (f=g^+h^, chọn f nhỏ nhất) | verified | — | |
| 14 | h không đánh giá quá cao thì đường vẫn tối ưu | Nhịp 6 | FACT | S3 Theorem 1 (h^ ≤ h ⇒ admissible) | verified. Điều kiện phụ của bài (chi phí cạnh ≥ δ > 0) không nêu; chấp nhận được vì "đơn giản hoá" và ví dụ có chi phí dương. Bản cài đặt đóng-một-lần cần thêm consistency; Manhattan trên lưới thoả (S3 tr. 104) | — | Giữ |
| 15 | h "như đường chim bay"; "dùng được khi chi phí là độ dài" | Nhịp 6 VO/nhãn | FACT + suy luận | S3 (ví dụ airline distance là cận dưới cho đường bộ) | partially: đúng cho độ dài; "khi chi phí là độ dài" là suy luận được đánh dấu, không nói thời gian — đạt. Nhưng code dùng **Manhattan**, không phải chim bay; trên lưới 4 hướng 82 là của Manhattan (Euclid chạy thử = 81 trên cùng lưới, 10 không tường) | minor | Hình lưới ghi "h = Manhattan (lưới 4 hướng)" hoặc chú thích "chim bay là ví dụ cho đường bộ; lưới này dùng Manhattan" |
| 16 | Cùng lưới không tường: A* mở 10, cùng chi phí 9 | Nhịp 6 | FACT | E1 | verified (10 ổn định mọi phá hoà thử; chim bay cũng 10) | — | |
| 17 | "Không phải lúc nào cũng nhanh hơn"; thêm tường: Dijkstra 92, A* 82 | Nhịp 7 VO/hình; takeaway; ý chính | FACT | E1 | **unsupported / gây hiểu lầm.** Số 92 và 82 đúng (E1), nhưng 82 < 92: A* vẫn mở ÍT hơn, chỉ lợi ít hơn so với 55 vs 10. Ví dụ không chứng minh "không nhanh hơn". Thử 200 phá hoà ngẫu nhiên: A* luôn ≤ Dijkstra (Dijkstra cố định 92; A* 48..82). S3 Theorem 2 + Corollary còn nói với h nhất quán A* mở không nhiều hơn thuật toán kém thông tin hơn (Dijkstra ≈ h=0), trừ chi tiết phá hoà. "Nhanh" (thời gian) cũng chưa đo. Takeaway "không phải lúc nào cũng mở ít nút hơn" cũng không được chứng minh | **major** | Đổi thành khẳng định có chứng cứ: "Có tường thì lợi giảm: 92 so với 82, và con số phụ thuộc phá hoà." Bỏ "không phải lúc nào cũng nhanh hơn" khỏi VO, ý chính, takeaway, nhãn "Không cắt" của mục thứ tự cắt, caption. Nếu muốn giữ ý "không luôn nhanh hơn" thì cần ví dụ chạy được mà A* ≥ Dijkstra (vd. h gần 0 hoặc đích bị chắn hoàn toàn) và nguồn |
| 18 | Cả hai cùng chi phí 25 | Nhịp 7 hình | FACT | E1 | verified | — | |
| 19 | S-A-G, h(A)=100 quá cao → A* trả 10, tối ưu là 2 | Nhịp 7 | FACT/ASSUMPTION | E1, S3 Theorem 1 | verified: S→A→G = 1+1 = 2, S→G = 10; h(A)=100 > thật 1 vi phạm điều kiện Theorem 1; f(G)=10 < f(A)=101 nên pop G trước. Dùng "có thể" đúng (Theorem 1 là điều kiện đủ) | — | Giữ |
| 20 | OSRM: engine mã nguồn mở, có tiền xử lý (CH, MLD) | Nhịp 8 | FACT | S5 | verified. README: "pre-processing pipelines" CH & MLD, không giải thích thuật toán; VO không mô tả cách hoạt động. Không ám chỉ app thương mại | — | Giữ |
| 21 | Valhalla dựa trên A*, gồm A* hai chiều | Nhịp 8 | FACT | S6 | verified (AStar, BidirectionalAStar, TimeDep*, MultiModal đều A*). Không nói là "chỉ A*" | — | Giữ |
| 22 | Tóm tắt: bản đồ là đồ thị; Dijkstra chi phí tăng dần; A* ước lượng không quá cao | Nhịp 9 | FACT | S1-S3 | verified; câu "không phải lúc nào cũng mở ít nút hơn" ở mục Takeaway của file = như #17 | — | Sửa theo #17 |
| 23 | Hook: "Từ A sang B, đi thẳng 4, vòng qua C chỉ 3. Máy tìm đường ngắn nhất thế nào?" | Nhịp 1 | FACT | E1 | verified: nhịp 3-4 chứng minh | — | |
| 24 | Tiêu đề "Ứng dụng bản đồ tìm đường ngắn nhất thế nào?" | Tiêu đề | — | — | OK: nội dung không nói app thương mại dùng gì; đã nói rõ là ví dụ giả định | — | |

## Code
- File: `research/code/snippet.py`, `shortest_path_demo.py` · Môi trường: Python 3.9.6, macOS arm64, `python3 -I` · Kết quả: `snippet.py` ra `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}` (assert qua); demo khớp `output.txt` từng dòng (55/10 không tường, 92/82 có tường, 10 vs 2, 25, 9) · Khớp lời nói: có (trừ #17 về diễn giải). Snippet trên hình khớp file (lazy-deletion dòng `if d > dist[u]`). Tường: cột x=4, y 0..7 = 8 ô (khớp "8 ô"). Kiểm bổ sung của fact-checker (script trong /tmp, không lưu repo): Euclid 10 và 81; 200 phá hoà ngẫu nhiên: Dijkstra không tường 46..55, có tường 92; A* Manhattan có tường 48..82.

## Hook & tiêu đề
- Được nội dung chứng minh: có (hook 5 nút chạy thật; tiêu đề không hứa cái không nói) — ghi chú: chưa đo thời lượng thật (ước lượng ~81 s, rủi ro > 82 s đã có thứ tự cắt; con người đo `vo.json`).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII; không EXPERIENCE; không SEC.
- [x] Không ám chỉ app thương mại; nhịp 8 chỉ hai engine mã nguồn mở, không logo (kiểm trên script).
- Không có asset bên thứ ba cần kiểm ở bước này.

## Tổng kết
- Blocker: 0 · Major: 1 (#17) · Minor: 3 (#3, #11, #15)
- Cần scriptwriter sửa #17 rồi kiểm lại các nhịp 7, 9, ý chính, takeaway, thứ tự cắt, caption. Không thay đổi nào khác bắt buộc.

## Delta lần 2 (2026-12-06, script v2)
Chạy lại `python3 -I`: `shortest_path_demo.py` khớp `output.txt` (diff rỗng): 55/10 không tường, 92/82 có tường (cùng chi phí 25), h(A)=100 → 10 so với 2; `snippet.py` ra đúng dict 5 nút.
- #17 (major): đóng. Nhịp 7 VO/nhãn chỉ nói "có tường thì lợi giảm: 92 so với 82, phụ thuộc cách phá hoà"; ý chính, hook 2, takeaway, "Không cắt", ghi chú fact-checker đã đồng bộ. Không còn "không phải lúc nào cũng nhanh hơn/ít nút hơn" ở chỗ nào (grep). Nhịp 9 không chứa khẳng định cũ.
- #3 (minor): đóng, nhịp 2 có nhãn "diễn giải".
- #11 (minor): đóng, nhịp 5 VO "trên lưới này" + nhãn 55 phụ thuộc phá hoà.
- #15 (minor): đóng, nhịp 6 VO không còn "chim bay", nói h = Manhattan lưới 4 hướng; chim bay chỉ là ví dụ S3 trên nhãn.
- Minor còn lại (không chặn): (a) "lợi giảm" đúng với 82 (phá hoà của code); các phá hoà khác cho A* 48..82, nên storyboard giữ nhãn "phụ thuộc cách phá hoà" cạnh số; (b) VO tăng ~10 từ, có thể > 82 s: đo `vo.json`, cắt theo thứ tự cắt; (c) số từ v2 ghi "≈ 275, chưa đếm lại" trong script; (d) mô tả ánh xạ nhịp 2 vẫn là diễn giải, không có câu nguồn riêng.
- Kết quả: Blocker 0 · Major 0 · gate passed.

## Delta chữ trên hình (2026-12-06, video đã dựng, style risograph)
Đối chiếu bảng "Chữ trên màn hình" (storyboard), `video/onscreen.json` và mọi chuỗi vẽ trong `video/film.js` với script v2 và code. Chạy lại `python3 -I`: `shortest_path_demo.py` khớp `output.txt` (diff rỗng); `snippet.py` in `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}`; Python 3.9.6.
- Nhịp 3: tự chạy Dijkstra từ A: mở A0 (B tạm 4, C tạm 1); mở C1 (B 4→3, D tạm 6 = 1+5); mở B3 (D 6→4); mở D4 (E tạm 7); mở E7. Thứ tự chốt A, C, B, D, E; chi phí tới E = 7 (số 9 thuộc lưới nhịp 5-6, không phải đồ thị này). Film.js khớp: B 4→3 (gạch, hiện sau khi C chốt), D 6→4 (sau khi B chốt), E 7, thời điểm nhãn tạm đúng thứ tự. Đúng.
- Nhịp 4: 14 dòng trong `onscreen.json` giống nguyên văn dòng 1-14 `snippet.py` (diff rỗng). Bỏ dòng 15-22 (khai báo g, gọi, print, assert) không đổi nghĩa thuật toán; kết quả hiển thị riêng dưới nhãn `Kết quả` và khớp print; `Python 3.9.6` đúng. Ghi chú nhỏ: đồ thị `g` không hiện trong code (đã có ở nhịp 1-3). Chấp nhận.
- Nhịp 5: `nút mở` + số đếm tới 55 (dij_open = 55 ô), `đích cách 9 bước` (path 10 điểm = 9 bước), nhãn phá hoà, Sedgewick & Wayne mục 4.4 (S2): đúng.
- Nhịp 6: `A* mở 10 nút` (astar_open = 10), `Dijkstra 55 nút · cùng chi phí 9`, `h = Manhattan (lưới 4 hướng)` (hình L 7+5 = 12, đúng 4 hướng), nhãn chim bay là ví dụ cho đường bộ, đã bỏ [S3]; `h không đánh giá quá cao → đường vẫn tối ưu`: đúng.
- Nhịp 7: `Dijkstra 92 nút`, `A* 82 nút`, `cùng chi phí 25`, tường 8 ô (khớp output.txt); nhãn "lợi giảm (92 so với 82); số nút phụ thuộc lưới và cách phá hoà" (không nói A* luôn nhanh hơn/chậm hơn). S-A-G: cạnh S-A 1, A-G 1, S-G 10, `h(A) = 100 quá cao`, `A* trả 10 · tối ưu là 2`: đúng nghĩa với output.txt (h=0 ra 2, h(A)=100 ra 10), giới hạn đúng trong ví dụ này.
- Nhịp 8: OSRM (Contraction Hierarchies, Multi-Level Dijkstra) và Valhalla (A*, gồm A* hai chiều) như S5/S6; nhãn nói chỉ hai engine mã nguồn mở; không nói Google Maps hay app nào (grep film.js/onscreen.json: không có tên sản phẩm/địa danh thật).
- Nhịp 9: ba dòng `Đồ thị có trọng số` / `Dijkstra: chi phí tăng dần` / `A*: thêm ước lượng h` + nhãn đơn giản hoá: khớp script. Nhãn "giả định", "(diễn giải)" có mặt (nhịp 1, 2, 5, 7, 9). Outro/TTS khớp storyboard.
- Mọi chữ khác khớp script; không số liệu bịa; không PII.
- Kết quả delta: Blocker 0 · Major 0 · Minor 0 mới. gates.fact_check giữ `passed`.
