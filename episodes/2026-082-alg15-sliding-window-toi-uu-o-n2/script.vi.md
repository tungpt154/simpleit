# Script (vi) — Sliding Window: tối ưu một bài toán O(n²)

- **ID:** 2026-082-alg15-sliding-window-toi-uu-o-n2
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 277 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số như "100.000", "2,5" và tên như "moving_average" tính 1 từ; chưa tính outro). Theo từng nhịp: 39 + 31 + 38 + 17 + 40 + 24 + 66 + 22. **Ước lượng:** ≈ 80–86 s lời đọc (có thể vượt trần 82 s: áp dụng "Thứ tự cắt" bên dưới nếu `vo.json` > 82 s) (chưa đo thật; xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. VO có ít số (số lớn để trên hình) nhưng có ký hiệu `O(n·k)`, `O(n²)`, `moving_average`, `a[i - k]` nên cần tổng hợp giọng thử để đo.
- **Ý chính:** Muốn tổng của mọi đoạn k phần tử liên tiếp, đừng cộng lại từng đoạn: khi cửa sổ trượt một bước, cộng phần tử mới và trừ phần tử vừa rời đi. Cách này đưa chi phí từ cỡ n·k xuống cỡ n, nhưng chỉ áp dụng khi đoạn liên tiếp và giá trị cập nhật được bằng "thêm rồi bỏ".
- **Mọi dữ liệu (mảng, số phần tử) là ví dụ giả định** (nói ở nhịp 1, nhãn trên hình suốt video). Số phép cộng do code đếm, không phải đo thời gian.

## Phương án hook
1. **(số đếm bằng code)** "Mảng 100.000 số. Tìm tổng lớn nhất của 50.000 số liền nhau. Tính lại từng đoạn: gần 2,5 tỉ phép cộng. Cộng số mới, trừ số cũ: chưa tới 150 nghìn." Hiện `2.499.999.999` và `149.999` [E1]. Chứng minh ở nhịp 2–5 (cơ chế + đếm). Rủi ro: hiểu nhầm "luôn nhanh hơn cỡ đó"; đã chặn ở nhịp 5–6 (k nhỏ thì khác; mảng nhỏ không khác).
2. **(ví dụ nhỏ)** "Sáu số, cửa sổ 3 số liền nhau, tổng lớn nhất là 9. Bạn tính lại từng cửa sổ, hay có cách ít việc hơn?" Chứng minh ở nhịp 2–3 [E1]. Rủi ro: ở cỡ nhỏ hai cách cùng 8 phép (không hứa "ít phép hơn" ở cỡ này); hook yếu về động lực.
3. **(câu hỏi)** "Vòng lặp lồng nhau O(n²), có thể thành O(n) không? Với một dạng bài thì có." Chứng minh ở nhịp 3–5 [E1]. Rủi ro: dễ nghe như hứa mọi O(n²) đều giảm được; nhịp 7 phải nói rõ điều kiện.

**Chọn:** #1. Lý do: cụ thể, tự kiểm bằng code, hiện trọn trên frame đầu, nối liền các nhịp sau. #2 để dành làm cảnh mở nhịp 2; #3 dùng cho caption (kèm "với một dạng bài").

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `telestrator` (quyết sau script; theo brief). Không đưa số giây lên hình.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–11s | Mảng 100.000 số. Tìm tổng lớn nhất của 50.000 số liền nhau. Tính lại từng đoạn: gần 2,5 tỉ phép cộng. Cộng số mới, trừ số cũ: chưa tới 150 nghìn phép cộng, trừ. Đều là ví dụ giả định. | Tiêu đề: `Sliding Window: tối ưu một bài toán O(n²)`<br>Hai cột: `tính lại từng đoạn: 2.499.999.999 phép cộng` · `cộng mới, trừ cũ: 149.999 phép cộng/trừ`<br>Dòng phụ: `n = 100.000 · k = 50.000`<br>Nhãn: "Mảng và số phần tử là ví dụ giả định · số phép tính theo công thức, đã kiểm bằng code · chưa tính phép so sánh max"<br>SourceTag: chạy thử Python 3.9.6 | `compare`: hai cột số, số lớn trọn khung, cột phải nhỏ hơn hẳn | FACT [E1] · ASSUMPTION (nhãn "giả định") |
| 2 | 11–20s | Ví dụ nhỏ: 6 số, mỗi cửa sổ là 3 số liền nhau. Có 4 cửa sổ, lớn nhất là 9. Cách thẳng: cửa sổ nào cũng cộng lại từ đầu. | Mảng `[2, 1, 5, 1, 3, 2]`, `k = 3`<br>Bốn khung trượt: `2+1+5 = 8` · `1+5+1 = 7` · `5+1+3 = 9` · `1+3+2 = 6`<br>Đánh dấu `max = 9` ở khung `5, 1, 3`<br>Nhãn: "ví dụ giả định" | `array`: khung 3 ô trượt qua mảng, tổng hiện dưới từng khung, khung 9 được vòng tròn | FACT [E1] · ASSUMPTION |
| 3 | 20–31s | Nhưng hai cửa sổ kề nhau chung k trừ 1 số. Trượt một bước chỉ thêm một số ở cuối và mất một số ở đầu. Vậy đừng cộng lại: cộng số mới, trừ số vừa rời đi. | Từ khung `2,1,5` (8) sang `1,5,1`: `+ 1 (mới)` · `- 2 (rời đi)` → `8 + 1 - 2 = 7`<br>Chú thích: `s += số mới - số cũ`<br>Chip thường trực: "ví dụ giả định" | `array`: số rời đi mờ dần ở trái, số mới sáng ở phải, phép cộng/trừ hiện cạnh tổng | FACT [E1] (ví dụ nhỏ tính tay, khớp kết quả code) |
| 4 | 31–37s | Trong code chỉ là một dòng. Tài liệu Python cũng có công thức cùng ý, tên moving_average. | Code (highlight dòng thứ 4 trong thân hàm `sliding`, không tính dòng `def`):<br>`s += a[i] - a[i - k]`<br>Chip thường trực: "ví dụ giả định"<br>SourceTag: Python docs, collections, deque Recipes: `moving_average` (cộng phần tử mới, trừ phần tử rời đi) | `code`: hai hàm `naive` / `sliding` cạnh nhau (xem mục Code), dòng `s += ...` sáng lên | FACT [S1, E1] |
| 5 | 37–47s | Tính lại là O(n·k), chỉ thành O(n²) khi k tỉ lệ với n, như k cỡ nửa n ở ví dụ đầu. Cửa sổ trượt: sau cửa sổ đầu, mỗi bước 2 phép, không phụ thuộc k: tổng cỡ n. | Bảng số phép (`n`, `k`, tính lại, cửa sổ trượt):<br>`1.000 · 10 · 8.919 · 1.989`<br>`1.000 · 500 · 249.999 · 1.499`<br>`100.000 · 50.000 · 2.499.999.999 · 149.999`<br>Dòng phụ: `tính lại ~ n·k · trượt ~ n (sau cửa sổ đầu: 2 phép/bước)`<br>Nhãn: "số phép cộng/trừ: các hàng n ≤ 10.000 do code đếm; hàng n = 100.000 tính theo công thức, đã kiểm bằng code · không phải thời gian chạy"<br>Chip thường trực: "ví dụ giả định" | `table`: ba hàng; hàng `k = 500` và `k = 50.000` nhấn "k cỡ nửa n"; hàng `k = 10` ghi "k nhỏ: ~n·k, không phải n²" | FACT [E1] |
| 6 | 47–54s | Mảng nhỏ thì chưa thấy lợi: 6 số ở trên, cả hai cách đều 8 phép. Lợi ích lộ ra khi n và k lớn. | `6 số, k = 3: tính lại 8 phép · cửa sổ trượt 8 phép`<br>Dòng phụ: "độ phức tạp nói về n, k lớn, không phải mảng nhỏ"<br>Chip thường trực: "ví dụ giả định" | `compare`: hai cột cùng số 8, dấu `=` | FACT [E1] |
| 7 | 54–72s | Cách cộng mới, trừ cũ dùng được khi cửa sổ là đoạn liên tiếp, độ dài cố định, và giá trị cập nhật được bằng thêm rồi bỏ, như tổng hay trung bình. Số âm vẫn ổn. Còn max của cửa sổ thì không trừ được: khi số lớn nhất rời đi, chỉ từ max cũ thì không biết max mới. Bài đó cần cách khác. | Dòng đầu: `Cách cộng mới, trừ cũ dùng được khi:`<br>Ba dòng điều kiện: `✓ đoạn liên tiếp, độ dài k cố định` · `✓ thêm rồi bỏ được: tổng, trung bình` · `✓ số âm vẫn ổn`<br>Dòng ✗: `max của cửa sổ: không trừ được, cần cách khác`<br>Cặp phản chứng, k = 3: `[5, 1, 1, 1]` và `[5, 4, 1, 1]`: cùng max cũ `5`, cùng số rời đi `5`, cùng số mới `1`, nhưng max mới là `1` và `4`<br>Nhãn nhỏ: "suy luận, không phải định nghĩa chính thức" · "với số thực (float), cộng trừ lặp có thể lệch so với tính lại"<br>Chip thường trực: "ví dụ giả định" | `checklist` + `array`: hai mảng cạnh nhau, 5 rời đi, hai max mới khác nhau | FACT [E1] (suy luận đã kiểm bằng code, không có nguồn trích; cặp phản chứng assert trong `window_demo.py` mục 7b) |
| 8 | 72–80s | Tóm lại: đừng tính lại phần chung giữa hai cửa sổ. Chỉ cập nhật phần thay đổi, khi bài toán cho phép. | Dòng lớn: `Đừng tính lại phần chung · chỉ cập nhật phần thay đổi`<br>Nhãn nhỏ: "cách này chỉ đúng khi cửa sổ liên tiếp và giá trị cập nhật được bằng thêm rồi bỏ"<br>Chip thường trực: "ví dụ giả định" | `takeaway` | FACT [E1] |

Nhãn: `FACT [S#/E#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. "Đừng tính lại phần chung…" là khuyến nghị kỹ thuật rút ra từ phân tích đã kiểm bằng code [E1] và recipe [S1], không phải quy tắc có nguồn định nghĩa.

Câu outro cố định do `render.py` tự thêm sau nhịp 8, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 4: bỏ câu "Tài liệu Python cũng có công thức cùng ý, tên moving_average." khỏi VO (giữ SourceTag trên hình).
2. Nhịp 6: rút còn "Mảng nhỏ thì chưa thấy lợi: cả hai cách đều 8 phép." (giữ chữ "6 số, k = 3" trên hình).
3. Nhịp 7: bỏ "độ dài cố định," khỏi VO (giữ trên hình).
4. Nhịp 1: bỏ "Tìm tổng lớn nhất của 50.000 số liền nhau." khỏi VO nếu hình đã hiện `k = 50.000` (cân nhắc, vì làm mất định nghĩa bài toán ở giây đầu).
Không cắt: "ví dụ giả định" (nhịp 1), "như ví dụ đầu"/"chỉ thành O(n²) khi k cỡ nửa n" (nhịp 5), "cả hai cách đều 8 phép" (nhịp 6), "Số âm vẫn ổn", "max ... thì không" (nhịp 7), "khi bài toán cho phép" (nhịp 8).

## Code trên màn hình
Python 3, chỉ ASCII, chạy được. Bản chạy: `research/code/snippet.py` (Python 3.9.6; đầu ra `research/code/snippet_output.txt`: `114 114`; có assert `naive == sliding`). Số phép cộng trên hình lấy từ `research/code/output.txt` (tạo bởi `window_demo.py`, có assert công thức) [E1], không phải từ `snippet.py`.

```python
def naive(a, k):
    best = sum(a[:k])
    for i in range(1, len(a) - k + 1):
        best = max(best, sum(a[i:i + k]))
    return best

def sliding(a, k):
    s = sum(a[:k])
    best = s
    for i in range(k, len(a)):
        s += a[i] - a[i - k]
        best = max(best, s)
    return best
```

Số liệu trên hình (mọi số từ `research/code/output.txt` [E1]):
- Ví dụ nhỏ `[2, 1, 5, 1, 3, 2]`, k=3: tổng các cửa sổ 8, 7, 9, 6, max 9; số phép: tính lại 8, trượt 8 (naive 4 cửa sổ x 2 phép cộng; sliding 2 + 3x2).
- Bảng (n, k, tính lại, trượt): (1000, 10, 8919, 1989) · (1000, 100, 89199, 1899) · (1000, 500, 249999, 1499) · (10000, 5000, 24999999, 14999) · (100000, 50000, 2499999999, 149999). Công thức: tính lại `(n-k+1)(k-1)`, trượt `(k-1)+2(n-k)` (đã assert).
- `[5, 1, 1, 1]` và `[5, 4, 1, 1]`, k=3: cùng max cũ 5, cùng số rời 5, cùng số mới 1, max mới 1 và 4 (assert trong `window_demo.py` mục 7b; dòng thêm vào `output.txt`).
- Float: min tổng cửa sổ `[0.1,0.1,0.1,1e16,0.1,...]`, k=3: tính lại `0.30000000000000004`, trượt `0.0` (chỉ ghi chú "có thể lệch", không đưa số lên hình nếu không đủ chỗ).

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): "sliding window luôn O(n)", cửa sổ co giãn / điều kiện đơn điệu, max cửa sổ bằng monotonic deque, "theo sách/CLRS", hay gặp khi phỏng vấn, case study công ty/sản phẩm, benchmark giây, "sliding window" của TCP (chủ đề khác; có thể một câu trong caption, không đưa vào VO), "nhanh gấp X lần".

## Takeaway (1 câu)
Đừng tính lại phần chung giữa hai cửa sổ liên tiếp: chỉ cập nhật phần thay đổi, khi giá trị cần tính cộng–trừ được.

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (100.000, 50.000, 2,5 tỉ, 150 nghìn), nhịp 4 (moving_average), nhịp 5 (O(n·k), O(n²)), nhịp 7 (max).

## Ghi chú cho fact-checker
- **Nhịp 1 "gần 2,5 tỉ" / "chưa tới 150 nghìn":** làm tròn của `2499999999` và `149999` [E1]. Kiểm cách nói không sai (2.499.999.999 < 2,5 tỉ; 149.999 < 150.000). Số phép là "phép cộng" ở naive và "cộng/trừ" ở sliding (sliding đếm cả phép trừ: `(k-1)+2(n-k)`); VO nói "phép cộng" cho vế tính lại và không nói loại phép cho vế còn lại; hình ghi "149.999 phép". Fact-checker xem có cần chỉnh nhãn.
- **Nhịp 2:** tổng 8, 7, 9, 6, max 9 ở cửa sổ `5,1,3` [E1].
- **Nhịp 3 "chung gần hết số":** đúng với k lớn (chung k-1 trên k phần tử); với k=3 chung 2 trên 3. Nếu thấy mơ hồ, đổi thành "chung k-1 số".
- **Nhịp 4:** `moving_average` trong docs `collections` giữ tổng chạy, `s += elem - d.popleft()` [S1]; VO nói "cùng ý", không nói "giống hệt" (recipe dùng deque và chia trung bình, code trên hình dùng chỉ số `a[i - k]`).
- **Nhịp 5 "O(n·k)" / "tổng cỡ n":** công thức đếm đã assert [E1]; "mỗi bước 2 phép" đúng cho các bước sau cửa sổ đầu (cửa sổ đầu k-1 phép). "chỉ thành O(n²) khi k cỡ nửa n": suy luận toán đơn giản + số đếm [E1], không có nguồn trích. Hàng k=10 (8919 vs 1989) cho thấy tính lại là ~n·k, không phải n².
- **Nhịp 6:** 8 vs 8 [E1]. Không nói "luôn nhanh hơn".
- **Nhịp 7:** điều kiện áp dụng là **suy luận của researcher đã kiểm bằng code, không có nguồn** (`research/notes.md`); VO không ghi "theo sách". "Số âm vẫn ổn" cho cửa sổ cố định [E1: 2000 ca ngẫu nhiên có số âm, mảng toàn âm]. "Như tổng hay trung bình": tổng [E1], trung bình [S1 recipe]. Max không suy ra được: ví dụ `[5, 1, 1, 1]` [E1]; VO không khẳng định cách giải max (ngoài phạm vi). Nhãn float: [E1], chỉ nói "có thể lệch", không nói "số thực không dùng được".
- **Nhịp 8:** "khi bài toán cho phép" giữ hedge; không nói "luôn O(n)".
- **Không đưa thời gian chạy (giây)** lên hình/VO.
- **[UNVERIFIED]:** không có.

## Sửa sau FAIL (2026-12-06)
Chỉ đúng-hoá/làm rõ, không thêm khẳng định mới.
- **M1 (nhịp 7):** VO thêm chủ ngữ "Cách cộng mới, trừ cũ dùng được khi…"; "max của cửa sổ thì không trừ được… Bài đó cần cách khác" (không nêu tên cách, không nêu độ phức tạp). Hình: dòng đầu "Cách cộng mới, trừ cũ dùng được khi:", dòng ✗ "max của cửa sổ: không trừ được, cần cách khác". Nhịp 8: nhãn thêm "cách này… bằng thêm rồi bỏ".
- **m1 (nhịp 1, 5):** nhãn hàng n=100.000 đổi thành "tính theo công thức, đã kiểm bằng code"; nhịp 5 ghi rõ các hàng n ≤ 10.000 do code đếm.
- **m2 (nhịp 1):** VO "chưa tới 150 nghìn phép cộng, trừ"; hình "149.999 phép cộng/trừ" + "chưa tính phép so sánh max". `pronunciation.tsv` không đổi.
- **m3 (nhịp 3):** "chung gần hết số" -> "chung k trừ 1 số".
- **m4 (nhịp 5):** "chỉ thành O(n²) khi k tỉ lệ với n, như k cỡ nửa n ở ví dụ đầu".
- **m5 (nhịp 5):** thêm "sau cửa sổ đầu" (VO và dòng phụ).
- **m6 (nhịp 7):** thêm cặp phản chứng `[5,1,1,1]`/`[5,4,1,1]` (hình) và đổi VO thành "chỉ từ max cũ thì không biết max mới". Code: thêm mục 7b trong `research/code/window_demo.py` (assert). **Lưu ý: môi trường này không có shell nên chưa chạy lại**; dòng thêm vào `output.txt` do viết tay theo `print` mới. Fact-checker/researcher cần chạy lại `python3 -I window_demo.py` và `diff` với `output.txt`.
- **n1:** "dòng thứ 4 trong thân hàm `sliding`, không tính dòng `def`".
- **n2:** chip "ví dụ giả định" thường trực ở nhịp 3–8; nhịp 7 thêm nhãn "suy luận, không phải định nghĩa chính thức".
- **Số từ/thời lượng:** cập nhật 277 từ, ≈ 80–86 s (có thể phải cắt theo "Thứ tự cắt"). Chưa chạy TTS. Gate fact-check vẫn `pending`/failed cho tới khi fact-checker kiểm delta (nhịp 1, 3, 5, 7, 8).
