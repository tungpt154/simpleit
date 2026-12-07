# Script (vi) — Ứng dụng bản đồ tìm đường ngắn nhất thế nào?

- **ID:** 2026-078-alg11-ung-dung-ban-do-tim-duong-ngan-nhat
- **Phiên bản:** v2 (2026-12-06, sửa sau FAIL; xem mục "Sửa sau FAIL")
- **Số từ (VO):** ≈ 275 từ viết (v1: 265, chưa đếm lại chính xác sau sửa) (đếm từ cách nhau bởi dấu cách trong cột VO; "10x10", "A*", số tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 80 s lời đọc nếu ~3,3 từ/s, chưa đo thật. VO có nhiều số (4, 3, 1959, 7, 10x10, 9, 55, 10, 92, 82, 2) và ký hiệu đọc theo chữ cái (A* , h, OSRM) nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** Bản đồ mô hình hoá thành đồ thị có trọng số. Dijkstra mở lần lượt nút có tổng chi phí nhỏ nhất (trọng số không âm). A* thêm ước lượng h còn bao xa; h không đánh giá quá cao thì vẫn tối ưu; có tường thì lợi về số nút mở giảm (92 so với 82), con số phụ thuộc cách phá hoà.
- **Mọi đồ thị, lưới và số là ví dụ giả định** (nói ở nhịp 1, nhãn trên hình suốt video). Không nói app bản đồ thương mại nào dùng thuật toán gì.

## Phương án hook
1. **(tình huống, code chạy thật)** "Từ A sang B, đi thẳng mất 4, vòng qua C chỉ mất 3." Hiện đồ thị 5 nút; chứng minh ở nhịp 3–4 (code ra B = 3, đường tới E = 7) [E1]. Rủi ro: người xem tưởng luôn phải vòng; hook chỉ nói ví dụ giả định.
2. **(con số)** "Trên lưới 10x10 này, Dijkstra mở 55 nút để đi 9 bước, A* mở 10." Chứng minh ở nhịp 5–6 [E1]. Rủi ro: dễ hiểu thành "A* luôn nhanh gấp 5 lần"; đã chặn ở nhịp 7 (có tường thì lợi giảm: 92 so với 82, phụ thuộc cách phá hoà). Để dành cho caption.
3. **(phản trực giác)** "Đường ngắn nhất không phải lúc nào cũng là cạnh nối thẳng." Chứng minh ở nhịp 1, 3 [S1, E1]. Rủi ro: trừu tượng ở giây 0, thiếu hình cụ thể.

**Chọn:** #1. Lý do: hình đồ thị 5 nút hiện trọn frame đầu, số tự kiểm được bằng code, dẫn thẳng vào Dijkstra.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `map-explainer` (quyết sau script, theo brief).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Từ A sang B, đi thẳng mất 4, vòng qua C chỉ mất 3. Vậy máy tìm đường ngắn nhất thế nào? Mọi số trong video là ví dụ giả định. | Tiêu đề: `Ứng dụng bản đồ tìm đường ngắn nhất thế nào?`<br>Đồ thị 5 nút A–E, trọng số: `A-B 4` · `A-C 1` · `C-B 2` · `B-D 1` · `C-D 5` · `D-E 3`; đường `A-B = 4` so với `A-C-B = 1 + 2 = 3`<br>Nhãn: "Đồ thị và số là ví dụ giả định" | `map`: 5 điểm nối bằng đường, hai lối từ A tới B tô khác màu, hiện đủ trọng số trên cạnh | FACT [E1] · ASSUMPTION |
| 2 | 9–18s | Bản đồ được coi là đồ thị có trọng số: giao lộ là nút, đoạn đường là cạnh, trọng số là chi phí, như độ dài hay thời gian. | `giao lộ = nút` · `đoạn đường = cạnh` · `trọng số = chi phí (độ dài, thời gian...)`<br>Nhãn: "Cách mô hình hoá phổ biến (diễn giải)" · "Đường ngắn nhất = tổng chi phí nhỏ nhất theo trọng số đã chọn" | `statement`: ba cặp ghép trên bản đồ nhỏ, nút/cạnh sáng lên theo từng cặp | Diễn giải (ánh xạ giao lộ→nút, chi phí = độ dài/thời gian là cách mô hình hoá, không phải câu nguồn trực tiếp); bối cảnh đồ thị có trọng số: S1, S2 |
| 3 | 18–28s | Dijkstra, công bố năm 1959, mở lần lượt nút có tổng chi phí từ điểm xuất phát nhỏ nhất. Ở đây thứ tự là A, C, B, D, E, đường tới E tốn 7. | `Dijkstra (1959): mở nút có tổng chi phí nhỏ nhất`<br>Thứ tự mở: `A 0` → `C 1` → `B 3` → `D 4` → `E 7`<br>Đường: `A-C-B-D-E = 7`<br>SourceTag: Dijkstra 1959 · chạy thử Python 3.9.6 | `map`: từng nút sáng theo thứ tự kèm tổng chi phí; `B` đổi `4` → `3` rồi mới được chốt; đường cuối tô đậm | FACT [S1, E1] |
| 4 | 28–36s | Trong Python, heapq giữ nút nhỏ nhất ở đầu. Nó không đổi mục tại chỗ, nên ta đẩy mục mới vào và bỏ mục cũ khi lấy ra. | Code `snippet.py` (xem mục Code): highlight `heappop`, `if d > dist[u]: continue`, `heappush`<br>Kết quả: `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}` | `code`: hàm `dijkstra`, highlight ba dòng; kết quả in ra bên dưới | FACT [S4, E1] |
| 5 | 36–44s | Dijkstra giả định trọng số không âm. Nhưng nó mở theo mọi hướng: lưới 10x10 không tường, đích cách 9 bước, nó mở 55 nút trên lưới này. | `Dijkstra giả định trọng số không âm`<br>Lưới 10x10 giả định, không tường: đích cách `9` bước · Dijkstra mở `55` nút<br>Nhãn cạnh `55`: "số nút phụ thuộc cách phá hoà"<br>SourceTag: Sedgewick & Wayne, mục 4.4 | `grid`: vòng ô sáng lan ra mọi hướng từ điểm xuất phát, đếm `55` | FACT [S2, E1] · ASSUMPTION (lưới) |
| 6 | 44–56s | A* thêm h, ước lượng phần đường còn lại; trên lưới này h là khoảng cách Manhattan. Nó mở nút có g cộng h nhỏ nhất. Nếu h không đánh giá quá cao, đường vẫn tối ưu. Cùng lưới đó, A* mở 10 nút. | `f = g + h` (`g`: chi phí đã đi · `h`: ước lượng còn lại)<br>`h` không đánh giá quá cao → đường vẫn tối ưu<br>Cùng lưới: A* mở `10` nút (Dijkstra `55`), cùng chi phí `9`<br>Nhãn: "h = Manhattan (lưới 4 hướng)" · "Đường chim bay là ví dụ h cho đường bộ [S3]; lưới này dùng Manhattan" | `grid`: A* đi gần thẳng tới đích, chỉ 10 ô sáng; công thức `f = g + h` hiện cạnh | FACT [S3, E1] |
| 7 | 56–66s | Có tường thì lợi giảm: Dijkstra mở 92 nút, A* mở 82, con số phụ thuộc cách phá hoà. Còn h đánh giá quá cao thì A* có thể trả đường tốn 10 thay vì 2. | Lưới có tường 8 ô (giả định): Dijkstra `92` nút · A* `82` nút · cùng chi phí `25`<br>Đồ thị S-A-G giả định: `h(A) = 100` quá cao → A* trả `10`, tối ưu là `2`<br>Nhãn: "Có tường: lợi giảm (92 so với 82); số nút phụ thuộc lưới và cách phá hoà" | `compare`: hai cột; cột trái lưới có tường với hai số, cột phải đồ thị S-A-G với đường sai tô đỏ | FACT [S3, E1] · ASSUMPTION |
| 8 | 66–73s | Engine mã nguồn mở như OSRM còn thêm tiền xử lý, còn Valhalla dựa trên A*, gồm cả A* hai chiều. | `OSRM`: có pipeline `Contraction Hierarchies` và `Multi-Level Dijkstra`<br>`Valhalla`: dựa trên A* (gồm A* hai chiều)<br>Nhãn: "Chỉ nói về hai engine mã nguồn mở, không nói về ứng dụng thương mại" | `statement`: hai thẻ engine; không logo, không ảnh app | FACT [S5, S6] |
| 9 | 73–81s | Tóm lại: bản đồ là đồ thị; Dijkstra mở theo chi phí tăng dần; A* thêm ước lượng không quá cao để đi có hướng. | Dòng lớn: `Đồ thị có trọng số · Dijkstra: chi phí tăng dần · A*: thêm ước lượng h`<br>Nhãn nhỏ: "Ví dụ giả định, đơn giản hoá cho dễ hiểu" | `takeaway` | FACT [S1, S2, S3, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 8: bỏ vế "gồm cả A* hai chiều" khỏi VO (giữ trên hình).
2. Nhịp 4: rút còn "Trong Python, heapq giữ nút nhỏ nhất ở đầu." (giữ chú thích lazy deletion trên hình).
3. Nhịp 7: bỏ vế "tốn 10 thay vì 2" khỏi VO (giữ trên hình), còn "Còn h đánh giá quá cao thì A* có thể trả đường sai."
4. Nhịp 3: bỏ "đường tới E tốn 7" khỏi VO (giữ trên hình).
Không cắt: "ví dụ giả định" (nhịp 1), "có tường thì lợi giảm ... phụ thuộc cách phá hoà" (nhịp 7; nếu phải rút thì giữ "phụ thuộc cách phá hoà"), "không đánh giá quá cao" (nhịp 6), "giả định trọng số không âm" (nhịp 5), "engine mã nguồn mở" (nhịp 8).

## Code trên màn hình
Python 3, ASCII, lấy nguyên văn từ `research/code/snippet.py` (không gõ lại khác; Python 3.9.6, có assert; đầu ra `research/code/snippet_output.txt`) [E1]. Các dòng 16–18 (khai báo đồ thị) dài hơn 34 ký tự: storyboard giảm cỡ chữ hoặc tách cảnh, không đổi nội dung.

```python
import heapq

def dijkstra(graph, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist.get(v, 1e9):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return dist

g = {"A": [("B", 4), ("C", 1)], "B": [("A", 4), ("C", 2), ("D", 1)],
     "C": [("A", 1), ("B", 2), ("D", 5)], "D": [("B", 1), ("C", 5), ("E", 3)],
     "E": [("D", 3)]}
dist = dijkstra(g, "A")
print(dist)
assert dist == {"A": 0, "C": 1, "B": 3, "D": 4, "E": 7}
```

Đầu ra: `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}` [E1].

Số liệu khác trên hình (lấy từ `research/code/output.txt` [E1]):
- Thứ tự mở: `A 0, C 1, B 3, D 4, E 7`; đường `A-C-B-D-E`, chi phí 7.
- Lưới 10x10, 4 hướng, bước 1. Không tường: Dijkstra mở 55, A* (Manhattan) mở 10, cùng chi phí 9. Có tường 8 ô: Dijkstra 92, A* 82, cùng chi phí 25.
- h quá cao (S-A-G, `h(A) = 100`, thật 1): A* trả chi phí 10, tối ưu 2. Với `h = 0` ra 2 (A* hành xử như Dijkstra).

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): app bản đồ thương mại và thuật toán của chúng, "app chạy Dijkstra trên cả bản đồ", Fibonacci heap, giai thoại Dijkstra, quy mô đồ thị đường thật, Big-O chi tiết, trọng số âm và cách cài đặt chịu được nó (chỉ nói "giả định không âm"), "A* luôn nhanh hơn/luôn tối ưu", "A* không luôn mở ít nút hơn Dijkstra" (không được chứng minh; 200 cách phá hoà đều A* ≤ Dijkstra), heuristic nhất quán (consistent), đường chim bay khi chi phí là thời gian, nói h là "đường chim bay" cho lưới này (lưới dùng Manhattan).

## Takeaway (1 câu)
Bản đồ là đồ thị có trọng số: Dijkstra mở nút theo chi phí tăng dần, còn A* thêm ước lượng không đánh giá quá cao để đi có hướng; có tường thì lợi về số nút mở giảm, con số phụ thuộc cách phá hoà.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (A, B, C, "3", "4"), nhịp 3 (1959, thứ tự A, C, B, D, E), nhịp 4 (heapq), nhịp 5 (10x10, 55), nhịp 6 (A*, h, g), nhịp 7 (92, 82), nhịp 8 (OSRM, Valhalla).

## Ghi chú cho fact-checker
- **Không nói app thương mại nào dùng thuật toán gì**; nhịp 8 chỉ nói OSRM và Valhalla (mã nguồn mở). "OSRM còn thêm tiền xử lý": S5 (Contraction Hierarchies, Multi-Level Dijkstra); S5 không giải thích cách hoạt động nên VO không mô tả. "Valhalla dựa trên A*, gồm A* hai chiều": S6. Câu không nói hai engine "không dùng Dijkstra/A* thuần".
- **"Dijkstra giả định trọng số không âm" (nhịp 5)** lấy từ S2 (Sedgewick & Wayne), **không** gán cho bài báo 1959; S1 không nêu điều kiện này. Hình ghi nguồn S2. S2 cũng nói bản cài đặt của sách vẫn đúng với trọng số âm (không chu trình âm) nhưng chậm mũ; VO chỉ nói "giả định", không nói "sai".
- **"Dijkstra, công bố năm 1959, mở lần lượt nút có tổng chi phí nhỏ nhất" (nhịp 3):** S1 "in order of increasing length until Q is reached", S2 mô tả hiện đại (nhận nút ngoài cây có khoảng cách nhỏ nhất). Năm 1959: S1. "Từ điểm xuất phát" = nút P/nguồn.
- **"Mở theo mọi hướng" (nhịp 5)** là diễn đạt minh hoạ cho "theo thứ tự tăng dần" [S1]; số 55 là E1 trên lưới giả định, đích cách 9 bước. "Mở nút" = lấy khỏi hàng đợi và duyệt láng giềng (kể cả đích), đúng với cách đếm của E1.
- **heapq (nhịp 4):** `heappop` lấy nhỏ nhất, "không đổi mục tại chỗ, đẩy mục mới, bỏ mục cũ khi lấy ra" là lazy deletion [S4]; code có `if d > dist[u]: continue`.
- **A\* (nhịp 6):** `f = g + h`, mở nút `f` nhỏ nhất, "h không đánh giá quá cao thì tối ưu" = Theorem 1 [S3]. Đường chim bay là ví dụ h trong S3 cho khoảng cách đường bộ; VO/hình nói h trên lưới này là Manhattan (lưới 4 hướng), chim bay chỉ là ví dụ S3 trên nhãn. "Cùng lưới đó A* mở 10" là E1, Manhattan.
- **"Có tường thì lợi giảm" (nhịp 7):** E1 trên lưới giả định có tường (92 so với 82; A* 82 là một cách phá hoà, 200 cách thử cho 48..82), không khẳng định A* không nhanh hơn. Ví dụ S-A-G (h quá cao → 10 thay vì 2) là E1, khớp điều kiện Theorem 1 [S3].
- **Nhịp 2:** cách mô hình hoá bản đồ thành đồ thị là cách dùng chung của S1/S2, không có câu nguồn riêng; "chi phí có thể là thời gian" là diễn giải, không gán cho sản phẩm cụ thể.
- **[UNVERIFIED]:** không có.

## Sửa sau FAIL (2026-12-06, theo fact-check.md)
- **#17 (major):** bỏ khẳng định "không phải lúc nào cũng nhanh hơn / mở ít nút hơn". Đổi ở: ý chính (đầu file), hook 2 (rủi ro), nhịp 7 (VO + nhãn hình: "Có tường thì lợi giảm: 92 so với 82, phụ thuộc cách phá hoà"), takeaway, thứ tự cắt (dòng "Không cắt"), danh sách "Bỏ khỏi hình/VO" (thêm khẳng định bị loại), ghi chú fact-checker nhịp 7. Nhịp 9 VO không chứa khẳng định này, giữ nguyên. Không có caption riêng trong file này; caption để publisher-prep, dùng cùng cách nói.
- **#3 (minor):** nhịp 2 gắn nhãn "Cách mô hình hoá phổ biến (diễn giải)"; cột nhãn ghi diễn giải, S1/S2 chỉ là bối cảnh.
- **#11 (minor):** nhịp 5 VO thêm "trên lưới này"; hình thêm nhãn cạnh 55: "số nút phụ thuộc cách phá hoà".
- **#15 (minor):** nhịp 6 VO bỏ "như đường chim bay", nói "trên lưới này h là khoảng cách Manhattan"; nhãn hình "h = Manhattan (lưới 4 hướng)", chim bay chỉ là ví dụ S3 cho đường bộ.
- Số từ VO tăng nhẹ (~+10 từ), có thể vượt 82 s: dùng thứ tự cắt; đo lại bằng `vo.json`. Chưa chạy TTS, chờ delta fact-check; gate chưa đặt passed.
