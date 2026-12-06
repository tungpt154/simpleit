# Fact-check — 2026-086-alg19-heap-lay-top-k-nhanh

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 5 minor, 2 nit). Các minor nên sửa trước storyboard; không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (docs.python.org heapq: heapreplace, nlargest/nsmallest, Priority Queue Implementation Notes, Theory, ghi chú stability), S2 (tải `Lib/heapq.py` nhánh main vào thư mục riêng và **đọc từng dòng** `heapreplace` dòng 148-160 và `nlargest` dòng 537-592, không chỉ trích đoạn), S3 (Sedgewick, theo researcher; không mở lại vì chỉ dùng cho nền "log trên cỡ heap", xem ghi chú), topic `sorting` (ALG-09, đã qua gate) và `Objects/listsort.txt` (grep lg(n!)). Code chạy lại: `python3 -I snippet.py` và `python3 -I topk_demo.py` (Python 3.9.6): rc 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "1 triệu điểm số, chỉ cần 10 điểm cao nhất ... Có phải sắp xếp cả không? Không nhất thiết." + nhãn "ví dụ giả định" | nhịp 1 | ASSUMPTION + hook | E1, S1 | V | — | Hook được nhịp 2-5 chứng minh (min-heap cỡ k, chạy từng bước, 131 vs n). "1 triệu" là giả định, có nhãn, không nói "nhanh gấp X". Không clickbait. |
| 2 | Tiêu đề "Heap giúp lấy Top K nhanh như thế nào?" | tiêu đề | FACT | S1, S2, S3 | V | — | "Nhanh" chỉ được chứng minh ở mức số phép (suy ra n log k, 131 lần vào heap), không phải thời gian; nhịp 5 ghi "không phải benchmark" và nhịp 7 nêu ngoại lệ. Chấp nhận. |
| 3 | "Sắp xếp cả danh sách tốn khoảng n log n" / `sắp xếp hết ≈ n log n` | nhịp 2, 5 | FACT | topic `sorting` K3, K4 (Sedgewick: cận dưới ~lg(N!) so sánh; listsort.txt: Timsort "less than lg(N!) comparisons"); S1 chỉ có heapsort O(n log n) | P | **minor m1** | Xem mục "Soi (2)". Sự thật đúng ở mức "~n log n so sánh", nhưng SourceTag của nhịp 2 ghi docs `heapq` (Theory), mà trang đó chỉ nói heapsort. Sửa nguồn gắn nhãn. |
| 4 | "giữ nhóm k điểm cao nhất đang thấy, so mỗi điểm mới với người yếu nhất trong nhóm" | nhịp 2 | FACT | S1, S2 | V | — | Đọc mã `nlargest`: tạo heap cỡ n (= k trong video) từ n phần tử đầu, giữ `top = result[0][0]`, `if top < elem: heapreplace`. Đúng cách làm. Xem "Soi (4)". |
| 5 | "Khi k nhỏ" (nhịp 2); "k nhỏ so với n" (nhịp 7) | nhịp 2, 7 | FACT/khuyến nghị | S1 | V (định tính) | nit n1 | S1: "perform best for smaller values of n. For larger values, it is more efficient to use the sorted() function". Không có ngưỡng trong VO/hình, đúng. Xem "Soi (3)". |
| 6 | "Min-heap luôn để phần tử nhỏ nhất ở gốc, tức heap[0]. heapq của Python là min-heap." | nhịp 3 | FACT | S1 | V | — | S1: "every parent ... less than or equal to any of its children", "smallest element is always the root, heap[0]". |
| 7 | "Giữ 3 điểm cao nhất thì dùng min-heap cỡ 3." / `heap giữ tối đa 3 phần tử` | nhịp 3 | FACT | S1, E1 | V | — | Code: `len(heap) < k` push, sau đó chỉ `heapreplace` (cỡ không đổi, S1: "The heap size doesn't change"). |
| 8 | "Ba điểm đầu vào thẳng." (52, 91, 17) | nhịp 4 | FACT | E1 | V | — | `len(heap) < 3` → `heappush`. |
| 9 | "Điểm 88 lớn hơn heap[0], nên thay vào." (heap[0] = 17 → 88) | nhịp 4 | FACT | E1 | V | — | Output: `them 88 -> heap[0] = 52 | giu [91, 88, 52]`; trước đó heap[0] = 17, 88 > 17, `heapreplace` bỏ 17. |
| 10 | "64 và 95 cũng thay." | nhịp 4 | FACT | E1 | V | — | 64 > 52 thay 52 (heap[0] → 64); 95 > 64 thay 64 (heap[0] → 88). Đúng thứ tự "thay người yếu nhất". |
| 11 | "30 và 77 nhỏ hơn heap[0], bị bỏ ngay." / nhãn "so với heap[0] = 88" | nhịp 4 | FACT | E1 | V | — | Khi 30 và 77 đến, heap[0] = 88; 30 < 88, 77 < 88 → nhánh `elif` sai, không gọi heap. |
| 12 | Dải `heap[0]`: `52, 52, 17, 52, 64, 88, 88, 88` | nhịp 4 | FACT | E1 | V | — | Khớp từng số với 8 dòng output. |
| 13 | Kết quả `[95, 91, 88]` = `sorted(scores, reverse=True)[:3]` | nhịp 4 | FACT | E1 | V | — | Chạy lại; assert trong snippet và demo; thêm 2000 bộ ngẫu nhiên (trùng, âm, k>n, rỗng) top_k == nlargest == sorted()[:k]. |
| 14 | Nhóm sau từng bước: `[52]`, `[91, 52]`, ..., `[95, 91, 88]` | nhịp 4 (số liệu) | FACT | E1 | P | **minor m2** | Đúng với output, nhưng đó là nhóm đã **xếp giảm dần để dễ nhìn**, không phải danh sách `heap` thật (heapify mẫu ra `[1, 4, 2, 9, 8, 7]`). Nếu hình đặt ô trái nhất = to nhất và gắn "heap[0]" ở ô nhỏ nhất thì đúng; nếu hình vẽ danh sách như mảng `heap` thì sai và mâu thuẫn nhịp 6. Xem "Soi (5)". |
| 15 | "Heap chỉ có k phần tử, nên mỗi lần chỉnh tốn khoảng log k." | nhịp 5 | FACT | S1, S3 | V | — | S1: "clearly logarithmic on the total number of items in the tree"; S3: insert ≤ 1 + lg n so sánh (n = cỡ heap), remove-max ≤ 2 lg n. Trên heap cỡ k → ~log k. `heapreplace` là sift trong cây cỡ k. |
| 16 | "Với n phần tử, suy ra tổng khoảng n log k, so với n log n khi sắp xếp hết." / `tổng ≈ n log k (suy ra)` | nhịp 5 | INFERENCE | S1, S3 | V (có nhãn) | **minor m3** | Quyết định: **giữ vế n log k, giữ nhãn "suy ra"** (VO và hình đều có). Phép suy hợp lệ: n lần so sánh `x > heap[0]` O(1) + tối đa n lần push/replace mỗi lần O(log k). Chỉnh nhỏ: đây là cận **trên** (trường hợp xấu); trường hợp ngẫu nhiên chỉ ~131 lần chạm heap. Đề xuất "tối đa khoảng n log k". Không cần hạ thêm hedge. Xem "Soi (1)". |
| 17 | "Một lần chạy thử ... 100000 điểm ngẫu nhiên, k bằng 10: chỉ 131 điểm vào heap." / `131 lần vào heap` + "một lần chạy thử, phụ thuộc dữ liệu · không phải benchmark" | nhịp 5 | FACT | E1 | V | — | Chạy lại: `n = 100000 k = 10 so lan push/replace = 131 (0.131%)` (seed 7). "Vào heap" = push + replace (gồm 10 push đầu); hình dùng cùng định nghĩa. Hedge đủ. Xem "Soi (7)". |
| 18 | "Dữ liệu tăng dần thì cả n điểm đều vào." / `tăng dần: 100000 lần (= n)` | nhịp 5 | FACT | E1 | V | — | Chạy lại: 100000 = n; mỗi phần tử mới lớn hơn heap[0]. Đúng như ví dụ trường hợp xấu. |
| 19 | "heap[0] chỉ là điểm thấp nhất trong nhóm, không phải danh sách đã sắp xếp: muốn có thứ tự, sort k phần tử cuối." / `sorted(heap, reverse=True)` (dòng 10) | nhịp 6 | FACT | S1, E1 | V | — | S1 chỉ bảo đảm gốc là nhỏ nhất; `heapify([9,4,7,1,8,2])` → `[1, 4, 2, 9, 8, 7]` không sắp xếp. Dòng 10 `return sorted(heap, reverse=True)` đúng (chi phí k log k, không nói trong VO). |
| 20 | "Điểm trùng trong tuple thì cần bộ đếm phá hoà." / `tuple trùng điểm → thêm bộ đếm tie-break (theo docs)` | nhịp 6 | FACT | S1 | P | **minor m4** | S1: bộ đếm "serves as a tie-breaker so that two tasks with the same priority are returned in the order they were added. And ... the tuple comparison will never attempt to directly compare two tasks". Tự chạy: `(5,{'a':1})` vs `(5,{'b':2})` → `TypeError`; nhưng `(5,'b'),(5,'a')` so sánh được (xếp theo chuỗi). Vậy "cần" chỉ đúng khi phần tử thứ hai không so sánh được hoặc muốn giữ thứ tự thêm vào. Xem "Soi (5)". |
| 21 | "Heap không phải lúc nào cũng thắng. Khi n nhỏ hoặc k gần n, sorted() đủ dùng." | nhịp 7 | FACT + OPINION nhẹ | S1, S2 | P | **minor m5** | Nửa "k gần n": S1 "for larger values [of n], it is more efficient to use sorted()" và S2 `if n >= size: return sorted(...)` — có nguồn, còn mạnh hơn "đủ dùng" (là "hiệu quả hơn"). Nửa "n nhỏ": không có nguồn trực tiếp (S1 nói về n = số cần lấy), là phán đoán thực dụng. Nhãn OPINION có trong bảng script nhưng **không có trên hình**. Xem "Soi (6)". |
| 22 | Takeaway: "k nhỏ so với n → min-heap cỡ k" / "n nhỏ / k gần n → sorted() đủ dùng" | nhịp 7 | FACT/khuyến nghị | S1, S2 | V | — | Không nói "heap luôn nhanh hơn"; không ngưỡng. |
| 23 | Code 14 dòng trên màn hình | mục Code | code | E1 | V | — | Chạy được, assert qua, đầu ra `[95, 91, 88]`. Dòng 14 59 ký tự: ghi chú bố cục của script; khẳng định kỹ thuật không sai. |
| 24 | Nhãn "Mọi dữ liệu là ví dụ giả định" suốt video | nhịp 1 | ASSUMPTION | — | V | — | Đúng quy định. Không tên công ty/sản phẩm/bảng xếp hạng thật. |
| 25 | Phạm vi: không benchmark, không `heappush_max`, không đảo dấu | toàn script | — | S1 | V | — | grep script: `heappush_max`/`benchmark`/`nhanh gấp` chỉ xuất hiện trong phần "bỏ khỏi VO/hình" và phần rủi ro hook, không trong VO hay on-screen. Code chỉ dùng min-heap (chạy được cả trên 3.9.6). |

## Soi các điểm được yêu cầu

1. **"n log k" là suy ra.** Phương án đưa ra: **giữ**, giữ cả nhãn. Lý do: không nguồn A/B nào (S1, S3, Python docs) viết nguyên "O(n log k)" (researcher đã ghi, tôi không tìm thấy trong S1); nhưng phép suy chỉ gồm hai bước đã có nguồn (mỗi thao tác heap logarithmic theo số phần tử, S1/S3; heap ở đây có k phần tử, theo code) rồi nhân n, và VO nói "suy ra", hình ghi "(suy ra)". Hedge đã đủ; không cần hạ thêm. Việc cần làm là m3: nói rõ là cận trên ("tối đa khoảng n log k"), vì chính 131 cho thấy ngẫu nhiên thực tế ít hơn nhiều, tránh người xem hiểu n log k là chi phí điển hình. Việc bỏ hoàn toàn vế này sẽ làm mất ý chính của tập mà không cần thiết. Lưu ý: VO không nói "O(n log k)" bằng ký hiệu O, chỉ "khoảng", đúng mức.
2. **"sorted() ~ n log n".** S1 chỉ có heapsort O(n log n). Topic `sorting` (đã qua gate ALG-09) có K3 (cận dưới ~lg(N!) ~ N lg N so sánh với sắp xếp dựa trên so sánh, Sedgewick) và K4 (Timsort "less than lg(N!) comparisons needed" trên mảng một phần có thứ tự); `listsort.txt` tôi grep thấy đúng đoạn lg(n!). Topic `sorting` còn cấm nói "Timsort O(n log n) worst case". Script nói "khoảng n log n" (không "worst case", không O lớn), tương thích. Verdict P (m1): đúng ở mức số so sánh "~n log n" nhưng nguồn gắn ở nhịp 2 chưa đúng; đề xuất gắn SourceTag "tập ALG-09 / Timsort, listsort.txt" hoặc thêm một dòng nguồn vào `sources.md` cho "sắp xếp ~ n log n so sánh" (S4 = listsort.txt hoặc algs4 2.2). Không sửa VO.
3. **"k nhỏ so với n" không ngưỡng.** Chấp nhận: S1 chỉ định tính; script không đưa số, không nói "k < n/10" hay tương tự. Lưu ý thuật ngữ: tham số `n` của docs chính là k của video; không xuất hiện trên hình nên không gây nhầm (n1: nếu hiện trích docs, đổi chữ cho khớp).
4. **`heapreplace` và `nlargest` CPython.** Đã đọc mã. `heapreplace(heap, item)`: `returnitem = heap[0]; heap[0] = item; _siftup(heap, 0)` rồi trả `returnitem` (dòng 159-160...): tức pop nhỏ nhất, đặt item, cỡ heap không đổi; docstring: "can be more appropriate when using a fixed-size heap" và còn đưa đúng mẫu `if item > heap[0]: item = heapreplace(heap, item)` đúng như dòng `elif x > heap[0]: heapq.heapreplace(heap, x)` của snippet. `nlargest(n)`: n==1 → `max`; n >= len → `sorted(..., reverse=True)`; còn lại `result = [(elem, i) ...]` n phần tử đầu, `heapify`, `top = result[0][0]`, `if top < elem: heapreplace`, cuối `result.sort(reverse=True)`. Khác snippet ở: dựng heap bằng `heapify` (O(k), S1) thay vì k lần `heappush`; thêm chỉ số `order` làm tie-break; `sort` cuối. Cùng thuật toán, khác chi tiết cài đặt. VO không nói "nlargest làm y hệt đoạn code này" nên không sai; nếu storyboard thêm câu đó thì phải nêu khác biệt (n2). S2 nên đánh dấu là nhánh `main`, ngày truy cập; docs `nlargest` ở S1 vẫn đúng với mọi bản.
5. **Nhịp 6.** `heap[0]` ≠ danh sách sắp xếp: verified (xem #19). Rủi ro trình bày (m2): ở nhịp 4 nhóm hiện theo thứ tự giảm dần và nhịp 6 nói heap không sắp xếp, hai cảnh phải thống nhất bằng nhãn "nhóm (xếp lại cho dễ nhìn)". Tie-break tuple: m4, nên đổi "cần" thành "có thể cần" hoặc nêu điều kiện (phần tử thứ hai không so sánh được, hoặc muốn thứ tự thêm vào). Code trên màn hình không có tuple, nên câu này không được code chứng minh; ghi "theo docs" trên hình là đúng.
6. **Nhãn OPINION nhẹ ở nhịp 7.** Cần đánh dấu rõ hơn trên video ("Theo mình" hoặc "thường") vì style của dự án yêu cầu opinion có cụm trên hình. Một nửa câu (k gần n) thực ra là FACT mạnh hơn "đủ dùng"; nửa "n nhỏ" mới là phán đoán. Đề xuất ở m5; không phải major vì không có khẳng định số liệu sai, không có quy tắc cứng, tiêu đề phụ "đủ dùng" đã mềm.
7. **"131" chỉ minh hoạ.** Đạt: VO "Một lần chạy thử", hình "một lần chạy thử, phụ thuộc dữ liệu · không phải benchmark", README ghi seed 7. Nên thêm "(seed 7, Python 3.9.6)" vào SourceTag để truy vết. VO không nói "hầu hết điểm bị bỏ" (đúng, tránh diễn giải).
8. **Phạm vi.** Không `heappush_max`, không đảo dấu, không benchmark, không bộ nhớ O(k), không streaming: đạt.

## Đơn giản hoá
- "Người yếu nhất" cho `heap[0]`: ẩn dụ chấp nhận; luôn kèm "heap[0]". Không thành sai.
- "Ba điểm đầu vào thẳng": bỏ chi tiết `heappush` O(log k); không sai.
- "Heap chỉ có k phần tử nên mỗi lần chỉnh tốn khoảng log k": đúng cho push/replace; bỏ qua hằng số (2 lg k so sánh ở S3), chấp nhận.
- "n log k thay vì n log n": nếu bỏ chữ "tối đa" có thể hiểu là điển hình (m3).
- Không nói về Python phiên bản: code dùng `heapq` min-heap cũ, chạy 3.9.6; docs 3.15.2 chỉ tham chiếu.

## Code
- File: `research/code/snippet.py`, `topk_demo.py`, `output.txt`, `snippet_output.txt` · Python 3.9.6, `python3 -I`, macOS arm64 · chạy lại 2026-12-06.
- `snippet.py` in `[95, 91, 88]`; `topk_demo.py` rc 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng; hai con số 131 và 100000 khớp.
- Lưu ý ngoài phạm vi video: `top_k(nums, 0)` lỗi `IndexError` (README đã ghi); không xuất hiện trong VO/hình nên không ảnh hưởng.

## Bảo mật / PII / ẩn danh
Không có EXPERIENCE, không PII, không tên công ty/sản phẩm, không nội dung an ninh mạng. Đạt.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (m1-m5) · Nit: 2 (n1-n2).
- Gate: **passed** → `status.yaml: gates.fact_check: passed`.
- Đề xuất sửa (scriptwriter quyết, không áp trong vòng này):
  - **m1** nhịp 2: đổi nguồn của "sắp xếp ≈ n log n" thành tập ALG-09/Timsort (`listsort.txt` hoặc Sedgewick 2.2), không phải docs `heapq` (Theory); bổ sung S4 vào `sources.md`.
  - **m2** nhịp 4 (storyboard): ghi "nhóm (đã xếp giảm dần để dễ nhìn)", không vẽ như mảng `heap` thật.
  - **m3** nhịp 5: "suy ra tổng **tối đa** khoảng n log k"; hình `tổng ≤ n log k (suy ra)` hoặc giữ ≈ nhưng thêm "trường hợp xấu".
  - **m4** nhịp 6: "Điểm trùng trong tuple **có thể cần** bộ đếm phá hoà" hoặc nêu điều kiện; hình "(theo docs)" giữ nguyên.
  - **m5** nhịp 7: đổi "đủ dùng" thành "thường đủ, hoặc còn hiệu quả hơn khi k gần n" hoặc thêm cụm "Theo mình" trên hình; nửa "n nhỏ" là ý kiến.
  - n1: nếu hiện trích docs, nhớ tham số `n` của docs = k của video. n2: nếu nhắc `nlargest` làm "đúng như vậy", ghi khác biệt (heapify, tie-break, sort cuối).
- Nếu scriptwriter áp m1-m5, chỉ cần kiểm lại nhịp 2, 4, 5, 6, 7 (câu đổi).
- Việc ngoài gate (xem tiếp bên dưới): `pronunciation.tsv` chưa nghe (ear?); độ dài VO 82 s chưa đo; style Lemo, căn x=540: thuộc storyboard/QA.

## Delta sau gate

Ngày 2026-12-06. Chỉ làm rõ/làm mềm, không thêm khẳng định mới. Gate vẫn `passed`; `status.yaml: stage: storyboard`. Cần TTS lại (người điều phối chạy) vì VO đổi ở nhịp 5, 6, 7.

| Mục | File | Thay đổi |
|---|---|---|
| m1 | script.vi.md nhịp 2 (SourceTag, nhãn); research/sources.md | SourceTag "sắp xếp hết ≈ n log n" đổi sang tập ALG-09 (topic `sorting`) / Timsort `listsort.txt` [S4]; nhãn FACT [S1] đổi [S4] cho vế sort. Thêm dòng S4 vào sources.md (không có khẳng định mới: lấy từ topic `sorting` đã qua gate). |
| m2 | script.vi.md nhịp 4 (On-screen, Visual) | Thêm nhãn "nhóm (xếp giảm dần để dễ nhìn, không phải mảng heap thật)" và ghi chú storyboard: không vẽ như mảng `heap` thật, khớp nhịp 6. |
| m3 | script.vi.md nhịp 5 (VO, On-screen) | "suy ra tổng khoảng n log k" thành "suy ra tổng tối đa khoảng n log k"; hình `tổng tối đa ≈ n log k (suy ra, trường hợp xấu)`. Giữ nhãn suy ra. |
| m4 | script.vi.md nhịp 6 (VO, On-screen) | "thì cần bộ đếm phá hoà" thành "thì có thể cần bộ đếm phá hoà"; hình "có thể cần bộ đếm tie-break (theo docs)". |
| m5 | script.vi.md nhịp 7 (VO, On-screen, Nhãn) | VO: "Theo mình, khi n nhỏ hoặc k gần n, sorted() thường đủ dùng." Hình: "thường đủ dùng" + nhãn "Theo mình" cạnh nửa "n nhỏ". Nhãn: FACT (k gần n) + OPINION (n nhỏ). |
| n1 | script.vi.md, Ghi chú cho fact-checker | Ghi chú: `n` của docs = k của video; đổi chữ nếu hiện trích docs. |
| n2 | script.vi.md, Ghi chú cho fact-checker | Ghi chú: không nói "y hệt nlargest" (nlargest dùng heapify, thêm tie-break, sort cuối). VO không đổi. |
| #7 (soi 7) | script.vi.md nhịp 5 (On-screen) | Nhãn "một lần chạy thử (seed 7, Python 3.9.6)" để truy vết con số 131. |

Không đổi: `pronunciation.tsv` (không có từ mới; "Theo mình", "tối đa", "có thể" là từ thường), code, số liệu. Mục "Số từ" đầu script tăng ≈ 5 từ VO (tối đa, có thể, Theo mình, thường): ước lượng ≈ 272 từ, vẫn xử lý bằng "Thứ tự cắt" nếu `vo.json` > 82 s.

## Delta chữ trên hình (video đã dựng, microgame)

Ngày 2026-12-06. Đối chiếu `storyboard.md` (bảng "Chữ trên màn hình"), `video/onscreen.json`, mọi chuỗi vẽ trong `video/film.js`, `script.vi.md`. Chạy lại `python3 -I research/code/topk_demo.py`: `diff` với `output.txt` rỗng, `snippet.py` in `[95, 91, 88]`. Mở lại docs.python.org heapq: câu "perform best for smaller values of n. For larger values, it is more efficient to use the sorted() function" có thật.

| Chữ / hình mới | Kết quả |
|---|---|
| Từ lệnh `LẤY TOP 3!` `GIỮ NHÓM 3!` `NHỎ NHẤT Ở GỐC!` `CHẠY THỬ!` `TỐN BAO NHIÊU?` `ĐẾM LẦN VÀO!` `HAI LƯU Ý!` `TÓM LẠI!` | Đúng, chỉ mô tả nhịp, không khẳng định mới. "NHỎ NHẤT Ở GỐC" đúng min-heap của `heapq` [S1]. |
| `KHÔNG LUÔN THẮNG!` (nhịp 7) | Đúng, không tuyệt đối, khớp VO "Heap không phải lúc nào cũng thắng"; ngay sau đó thẻ nêu hai điều kiện (n nhỏ: Theo mình; k gần n: theo docs). |
| Nhịp 2 `nguồn: tập ALG-09 · Python docs heapq` | Đúng: ALG-09 trong backlog = "Sorting O(n log n) có luôn tốt hơn O(n²)?" (episode 2026-076-alg09, topic `sorting`); S4 trong sources.md. |
| Nhịp 2 nhóm `91 52 17`, ô `88`, dấu `>` | Khớp output.txt (nhóm sau bước 3, 88 > heap[0] = 17). |
| Nhịp 3 cây `[17, 91, 52]` gốc 17, con 91 và 52 | Đúng bất biến min-heap; khớp mảng `heapq` thật (`[17, 91, 52]`). |
| Nhịp 4 `heap[0] sau mỗi điểm`, dải `52 52 17 52 64 88 88 88`, nhóm cuối `[95, 91, 88]` | Khớp output.txt từng bước. Dấu `>` ở 88, 64, 95 và `<` ở 30, 77 so với heap[0] trước đó: đúng (17, 52, 64; 88, 88). Hai bước push không có dấu: đúng. |
| Nhịp 4 thẻ code 14 dòng | `onscreen.json` code == `snippet.py` từng dòng. Chỉ xuống dòng ở dòng 12 và 14 (không đổi ký tự). Tô sáng dòng `print` (dòng 13) lúc ra kết quả: ổn. |
| Nhịp 5 `131` và `100000`, `n = 100000, k = 10` | Khớp output.txt. Script không đưa công thức kỳ vọng k·ln(n/k) và hình không nói, nên không cần kiểm. Nhãn "một lần chạy thử (seed 7, Python 3.9.6), phụ thuộc dữ liệu · không phải benchmark" đủ. |
| Nhịp 5 `thanh nhỏ vẽ to hơn thật` | Đúng: 131/100000 x 560 px ≈ 0,7 px, vẽ tối thiểu 8 px. |
| Nhịp 5 `tổng tối đa ≈ n log k (suy ra, trường hợp xấu)`, `so với sắp xếp hết ≈ n log n` | Khớp script (m3 đã áp), giữ nhãn suy ra [S1, S3, S4]. |
| Nhịp 6 `nhóm`, `đã sắp xếp`, `≠` | Đúng ý [S1]: heap[0] chỉ bảo đảm nhỏ nhất. Cụm "nhóm" vẽ 88, 95, 91 như đống rời, không nhận là mảng; mảng heap thật là `[88, 91, 95]` (xem nit). |
| Nhịp 6 `dòng 10 của code` | Đúng: dòng 10 của `snippet.py` là `return sorted(heap, reverse=True)`; thẻ code vẽ dòng 3 đến 10 và sáng đúng dòng đó. |
| Nhịp 6 hai ô `88` `88`, bộ đếm `0` `1`, dấu `=` | Chỉ là minh hoạ tie-break theo docs `heapq` (entry count), nhãn "có thể cần" và "(theo docs)"; không bịa hành vi. Không có tuple thật trên hình. Chấp nhận. |
| Nhịp 7 `n nhỏ: Theo mình`, `k gần n: theo docs`, `nguồn: Python docs heapq` | Đúng: ý kiến được đánh dấu; "k gần n thì dùng sorted()" khớp trích docs (tham số n của docs = k của video) và S2 (n >= size dùng sorted). |
| Chữ còn lại (tiêu đề, nhãn giả định, nhịp 1 đến 3, outro, `Giọng đọc tạo bằng TTS (AI)`) | Khớp script. Không có benchmark, số giây hay tên riêng mới. |

Verdict delta: **PASS**. Blocker 0, major 0, minor 0, nit 2.
- **nit d1** (nhịp 6, khoảng 53 đến 62 s): thứ tự tile `88 95 91` không phải mảng thật (`[88, 91, 95]`); không gây sai vì vẽ như đống rời, chỉ cần giữ không thêm chỉ số.
- **nit d2** (nhịp 1, 0 đến 7 s): ~320 chấm rung đại diện "1 triệu điểm" là trang trí, không phải số thật; nhãn "ví dụ giả định" vẫn có suốt phim.

`status.yaml: gates.fact_check` giữ `passed`. Video không bị sửa.

## Delta chữ trên hình (lần 2)

Ngày 2026-12-06. Chỉ kiểm chữ mới/đổi sau sửa QA.
- Chạy lại `python3 -I research/code/topk_demo.py`: `diff` với `output.txt` rỗng.
- Dòng 10 của `snippet.py` đúng là `return sorted(heap, reverse=True)`. Thẻ nhịp 6 vẽ `code.slice(2,10)` (dòng 3 đến 10) và sáng hàng thứ 8 = dòng 10.
- Nhãn mới `dòng 10 của code đầy đủ` (film.js:365) đúng và rõ hơn nhãn cũ: nó nói đây là số dòng trong thẻ 14 dòng ở nhịp 4, không phải trong phần cắt đang hiện. Không gây hiểu sai.
- Rà toàn bộ chuỗi `T/TS(...)` trong film.js (nhịp 1 đến 7) và `onscreen.json` (code khớp `snippet.py` 14 dòng, chỉ bọc dòng). Không có chữ lạ ngoài bảng "Chữ trên màn hình"/script. Bố cục nhãn `heap[0]`, khối 4 dòng, dấu `>`/`<` đi cùng chip và thời điểm thẻ 14 dòng chỉ là thay đổi bố cục, không đổi nội dung khẳng định.

Verdict: **PASS**. Blocker 0, major 0, minor 0. `status.yaml: gates.fact_check` giữ `passed`. Video không bị sửa.
