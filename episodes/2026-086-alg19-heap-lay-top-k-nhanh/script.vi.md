# Script (vi) — Heap giúp lấy Top K nhanh như thế nào?

- **ID:** 2026-086-alg19-heap-lay-top-k-nhanh
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** ≈ 267 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số như "100000" tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 81 s lời đọc ở ~3,3 từ/s (chưa đo thật; xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. VO có khoảng 20 con số (điểm, 100000, 131) và tên viết tắt (`heapq`, `heap[0]`), nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** Muốn lấy k phần tử lớn nhất trong n phần tử khi k nhỏ, đừng sắp xếp hết: giữ một min-heap cỡ k, so mỗi phần tử mới với `heap[0]` (người yếu nhất trong nhóm). Chi phí suy ra ~n log k thay vì ~n log n; nhưng không phải lúc nào heap cũng thắng.
- **Mọi dữ liệu (điểm số, 1 triệu điểm, 100000 điểm) là ví dụ giả định** (nói ở nhịp 1, nhãn trên hình suốt video).

## Phương án hook
1. **(tình huống, đã chọn)** "Có 1 triệu điểm số, bạn chỉ cần 10 điểm cao nhất. Có phải sắp xếp cả 1 triệu điểm không? Không nhất thiết." Chứng minh ở nhịp 2–5 (min-heap cỡ k, chạy từng bước, chi phí suy ra) [S1, S2, S3, E1]. Rủi ro: "1 triệu" chỉ là giả định, không đo; đã ghi nhãn ở nhịp 1 và không nói "nhanh gấp X lần".
2. **(code chạy thật)** "Lấy 3 điểm cao nhất trong 8 điểm: 6 dòng Python, không sắp xếp danh sách, ra [95, 91, 88]." Chứng minh ở nhịp 4 [E1]. Rủi ro: "không sắp xếp danh sách" dễ hiểu sai vì cuối hàm vẫn `sorted(heap)` (chỉ k phần tử); phải nói rõ ở nhịp 6.
3. **(phản trực giác)** "Muốn lấy điểm CAO nhất, bạn lại dùng heap giữ điểm THẤP nhất." Chứng minh ở nhịp 3–4 (gốc min-heap là ngưỡng vào nhóm) [S1, E1]. Rủi ro: trừu tượng ở giây 0, thiếu số cụ thể; để dành cho caption.

**Chọn:** #1. Lý do: tình huống cụ thể, hiện trọn trên frame đầu (danh sách 8 điểm + code), mọi vế đều được nội dung chứng minh. #2 và #3 dùng cho caption/bình luận ghim.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `microgame` (quyết sau script, xem brief).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Có 1 triệu điểm số, bạn chỉ cần 10 điểm cao nhất. Có phải sắp xếp cả 1 triệu điểm không? Không nhất thiết. Dữ liệu đều là ví dụ giả định. | Tiêu đề: `Heap giúp lấy Top K nhanh như thế nào?`<br>`1.000.000 điểm → cần 10 điểm cao nhất`<br>Danh sách ví dụ nhỏ: `scores = [52, 91, 17, 88, 64, 95, 30, 77]`, `k = 3`<br>Nhãn: "Mọi dữ liệu trong video là ví dụ giả định" | Cảnh mở hiện trọn danh sách 8 điểm và nhãn "k = 3"; chưa cận cảnh | ASSUMPTION |
| 2 | 9–22s | Ví dụ nhỏ: 8 điểm, lấy 3 điểm cao nhất. Sắp xếp cả danh sách tốn khoảng n log n. Khi k nhỏ, giữ nhóm k điểm cao nhất đang thấy, so mỗi điểm mới với người yếu nhất trong nhóm. | Dòng lớn: `sắp xếp hết ≈ n log n`<br>Dưới: `giữ nhóm k điểm cao nhất · so điểm mới với người yếu nhất`<br>SourceTag: tập ALG-09 (topic `sorting`) / Timsort `listsort.txt` [S4] cho "sắp xếp hết ≈ n log n"; Python docs `heapq` [S1] cho cách làm nhóm cỡ k | `statement` rồi ba ô "nhóm k" cạnh danh sách; điểm mới so với ô yếu nhất | FACT [S4] (sort ≈ n log n so sánh: topic `sorting` ALG-09) · FACT [S1, S2] (cách làm nhóm cỡ k) |
| 3 | 22–30s | Min-heap luôn để phần tử nhỏ nhất ở gốc, tức heap[0]. heapq của Python là min-heap. Giữ 3 điểm cao nhất thì dùng min-heap cỡ 3. | `min-heap: cha <= con → nhỏ nhất ở gốc heap[0]`<br>`heapq = min-heap`<br>`k = 3 → heap giữ tối đa 3 phần tử` | `diagram`: cây 3 nút, gốc được đánh dấu "heap[0] = người yếu nhất" | FACT [S1] |
| 4 | 30–41s | Chạy thử. Ba điểm đầu vào thẳng. Điểm 88 lớn hơn heap[0], nên thay vào. 64 và 95 cũng thay. Còn 30 và 77 nhỏ hơn heap[0], bị bỏ ngay. Kết quả: 95, 91, 88. | Code `snippet.py` hiện trọn (xem mục Code)<br>Dải `heap[0]` theo từng bước: `52, 52, 17, 52, 64, 88, 88, 88`<br>Điểm 30 và 77: nhãn "bỏ ngay (so với heap[0] = 88)"<br>Kết quả: `[95, 91, 88]`<br>Nhãn nhóm: "nhóm (xếp giảm dần để dễ nhìn, không phải mảng heap thật)" | `code` + `array-viz`: từng điểm trong danh sách đi vào, thay hoặc bị bỏ; highlight dòng `elif x > heap[0]`. **Ghi chú storyboard (m2):** các ô nhóm xếp giảm dần chỉ để dễ nhìn, ô nhỏ nhất gắn "heap[0]"; KHÔNG vẽ như mảng `heap` thật (mảng thật không xếp thứ tự, khớp nhịp 6) | FACT [S1, S2, E1] |
| 5 | 41–59s | Heap chỉ có k phần tử, nên mỗi lần chỉnh tốn khoảng log k. Với n phần tử, suy ra tổng tối đa khoảng n log k, so với n log n khi sắp xếp hết. Một lần chạy thử với 100000 điểm ngẫu nhiên, k bằng 10: chỉ 131 điểm vào heap. Dữ liệu tăng dần thì cả n điểm đều vào. | `mỗi lần chỉnh heap ≈ log k → tổng tối đa ≈ n log k (suy ra, trường hợp xấu)`<br>`so với sắp xếp hết ≈ n log n`<br>Bảng: `n = 100000, k = 10, ngẫu nhiên: 131 lần vào heap` · `tăng dần: 100000 lần (= n)`<br>Nhãn: "một lần chạy thử (seed 7, Python 3.9.6), phụ thuộc dữ liệu · không phải benchmark" | `compare`: hai cột "ngẫu nhiên" và "tăng dần"; thanh nhỏ so với thanh đầy | FACT [S1, S3] · INFERENCE (n log k, suy ra từ S3) · FACT [E1] |
| 6 | 59–71s | Hai lưu ý. heap[0] chỉ là điểm thấp nhất trong nhóm, không phải danh sách đã sắp xếp: muốn có thứ tự, sort k phần tử cuối. Điểm trùng trong tuple thì có thể cần bộ đếm phá hoà. | `heap[0] = nhỏ nhất trong nhóm ≠ danh sách đã sắp xếp`<br>`muốn thứ tự → sorted(heap, reverse=True)` (dòng 10 của code)<br>`tuple trùng điểm → có thể cần bộ đếm tie-break (theo docs)` | `statement`: hai thẻ; dòng 10 của code sáng lên lại | FACT [S1, E1] |
| 7 | 71–81s | Heap không phải lúc nào cũng thắng. Theo mình, khi n nhỏ hoặc k gần n, sorted() thường đủ dùng. Tóm lại: cần k phần tử lớn nhất mà k nhỏ, hãy giữ min-heap cỡ k. | Dòng lớn: `k nhỏ so với n → min-heap cỡ k` · `n nhỏ / k gần n → sorted() thường đủ dùng`<br>Nhãn: "Theo mình" cạnh nửa "n nhỏ" (ý kiến); nửa "k gần n" theo docs<br>SourceTag: Python docs `heapq` | `takeaway` | FACT [S1, S2] (k gần n) · OPINION ("Theo mình", nửa "n nhỏ": khuyến nghị kỹ thuật, không phải quy tắc cứng) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có EXPERIENCE hay UNVERIFIED. Nhãn INFERENCE (suy ra) ở nhịp 5 giữ nguyên trên hình bằng chữ "(suy ra)".

Câu outro cố định do `render.py` tự thêm sau nhịp 7, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 4: bỏ câu "Kết quả: 95, 91, 88." khỏi VO (giữ trên hình).
2. Nhịp 5: bỏ câu "Dữ liệu tăng dần thì cả n điểm đều vào." khỏi VO (giữ trên hình bảng "tăng dần").
3. Nhịp 6: bỏ câu "Điểm trùng trong tuple thì cần bộ đếm phá hoà." khỏi VO (giữ trên hình).
4. Nhịp 2: bỏ câu "Ví dụ nhỏ: 8 điểm, lấy 3 điểm cao nhất." khỏi VO (giữ trên hình).
Không cắt: "đều là ví dụ giả định" (nhịp 1), "suy ra" (nhịp 5), "một lần chạy thử" (nhịp 5), "không phải danh sách đã sắp xếp" (nhịp 6), "Heap không phải lúc nào cũng thắng" (nhịp 7).

## Code trên màn hình
Python 3, ASCII, 14 dòng, bản chạy được `research/code/snippet.py` (Python 3.9.6, đầu ra `research/code/snippet_output.txt`: `[95, 91, 88]`; có `assert` so với `sorted(scores, reverse=True)[:3]`) [E1]. Dòng dài nhất (dòng 14, `assert top_k(scores, 3) == sorted(scores, reverse=True)[:3]`, 59 ký tự) vượt 34 ký tự: storyboard giảm cỡ chữ hoặc ngắt dòng bằng ngoặc, **không** đổi lời code ở bản chạy.

```python
import heapq

def top_k(nums, k):
    heap = []
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return sorted(heap, reverse=True)

scores = [52, 91, 17, 88, 64, 95, 30, 77]
print(top_k(scores, 3))
assert top_k(scores, 3) == sorted(scores, reverse=True)[:3]
```

Số liệu khác trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- `heap[0]` sau mỗi điểm: `52, 52, 17, 52, 64, 88, 88, 88`. Nhóm sau từng bước: `[52]`, `[91, 52]`, `[91, 52, 17]`, `[91, 88, 52]`, `[91, 88, 64]`, `[95, 91, 88]`, `[95, 91, 88]`, `[95, 91, 88]`.
- n = 100000, k = 10, ngẫu nhiên (seed 7): 131 lần vào heap (0,131%). Dữ liệu tăng dần: 100000 lần (= n, xấu nhất). Chỉ minh hoạ, phụ thuộc dữ liệu.

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): benchmark/"nhanh gấp X lần", ngưỡng k/n cụ thể, tên công ty/sản phẩm hay bảng xếp hạng thật, `heappush_max`/`heapify_max` (chỉ từ Python 3.14; chỉ dùng min-heap), mẹo "đảo dấu" như cách chính thức, "heap luôn nhanh hơn", chứng minh toán học, độ phức tạp bộ nhớ O(k) vs O(n) (suy ra, S3 không nói), streaming, `nlargest` (chỉ nhắc nếu storyboard cần, xem ghi chú dưới).

## Takeaway (1 câu)
Cần k phần tử lớn nhất trong n phần tử mà k nhỏ: giữ một min-heap cỡ k và so mỗi phần tử mới với `heap[0]`; khi n nhỏ hoặc k gần n thì `sorted()` đã đủ.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (1 triệu, 10), nhịp 2–3 (n log n, heap[0], min-heap, heapq), nhịp 5 (100000, 131, n log k), nhịp 6 (tuple, sort), nhịp 7 (`sorted()`).

## Ghi chú cho fact-checker
- **"n log k" (nhịp 5)** là SUY RA, không có nguồn A/B nào trích nguyên [sources.md]: S3 nói insert ≤ 1 + lg n so sánh (n = cỡ heap), S1 nói thao tác heap là logarithmic theo số phần tử; heap ở đây chỉ có k phần tử, n phần tử → ~n log k. VO nói "suy ra tổng khoảng n log k", hình ghi "(suy ra)". Đề nghị quyết: giữ nhãn suy ra, hay bỏ vế "n log k" khỏi VO.
- **"sắp xếp cả danh sách tốn khoảng n log n" (nhịp 2, 5):** S1 chỉ nêu heapsort O(n log n); "sorted() là n log n" lấy từ topic `sorting` (ALG-09) trong thư viện: cần đối chiếu.
- **"Khi k nhỏ" (nhịp 2) / "k nhỏ so với n" (nhịp 7):** không có ngưỡng; S1 chỉ nói định tính (nlargest tốt cho n nhỏ, n lớn thì dùng `sorted()`; tham số n của docs = số phần tử cần lấy, tức k trong video).
- **"giữ nhóm k điểm cao nhất, so với người yếu nhất" và `heapreplace`:** CPython `nlargest` làm đúng cách này [S2, đọc theo trích đoạn, không từng dòng]; `heapreplace` "fixed-size heap" [S1].
- **Nhịp 3:** "min-heap luôn để phần tử nhỏ nhất ở gốc `heap[0]`" [S1]; "`heapq` là min-heap" [S1]. Không nói gì về max-heap hay đảo dấu.
- **Nhịp 4:** mọi số do `snippet.py`/`output.txt` ra (Python 3.9.6). Kiểm: 88 > heap[0]=17 thay; 64 > 52 thay; 95 > 64 thay; 30 và 77 < 88 bị bỏ. VO nói "64 và 95 cũng thay" (đúng: 64 thay 52, 95 thay 64).
- **Nhịp 5:** "131 lần vào heap" là một lần chạy (seed 7), phụ thuộc dữ liệu; VO ghi "một lần chạy thử", hình ghi "không phải benchmark". "Hầu hết điểm bị bỏ" **không** nói trong VO; chỉ nói số 131. "Dữ liệu tăng dần thì cả n điểm đều vào" [E1 = 100000 lần]. Không có số thời gian chạy.
- **Nhịp 6:** `heap[0]` ≠ kết quả đã sắp xếp [S1: chỉ bảo đảm nhỏ nhất ở gốc]; kết quả có thứ tự nhờ `sorted(heap, reverse=True)` trên k phần tử (dòng 10). Tie-break cho tuple: S1 có ghi chú entry count; **không** nói "heapq không stable" trong VO (S1 chỉ ghi heapsort "not stable"; nếu muốn nói thì cần xác nhận thêm).
- **Nhịp 7:** "Khi n nhỏ hoặc k gần n, `sorted()` đủ dùng" suy từ S1 ("for larger values, it is more efficient to use sorted()") và S2 (n >= size dùng sorted); "đủ dùng" là diễn đạt khuyến nghị, không phải số đo.
- **Ghi chú n1:** tham số `n` trong docs `heapq` (nlargest/nsmallest) = số phần tử cần lấy, tức **k** của video; nếu hiện trích docs trên hình, đổi chữ cho khớp.
- **Ghi chú n2:** không nói "nlargest làm y hệt đoạn code này". `nlargest` cùng thuật toán nhưng dựng heap bằng `heapify`, thêm chỉ số tie-break, và `sort` kết quả cuối [S2].
- **Phạm vi:** không benchmark, không tên công ty/sản phẩm, không Python 3.14 `_max`.
- **[UNVERIFIED]:** không có.
