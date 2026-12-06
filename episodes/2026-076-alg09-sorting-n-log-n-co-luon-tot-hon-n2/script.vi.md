# Script (vi) — Sorting O(n log n) có luôn tốt hơn O(n²)?

- **ID:** 2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2
- **Phiên bản:** v2 (2026-12-06, sửa theo fact-check v1 failed)
- **Thay đổi v1 → v2:** M1 (nhịp 4 hình: bỏ "giữa 1/2 n lg n và n lg n", ghi `4.932 ≈ 1/2 n lg n (≈ 4.983)` + `lg = log cơ số 2`); M2 (nhịp 9 VO và hình có điều kiện "dữ liệu ngẫu nhiên và n lớn"); m1 (nhịp 1 VO "cặp kề nhau"); m2 (nhịp 2 VO/hình "lần hỏi thứ tự giữa hai phần tử", thống nhất với `<=` của code); m3 (log cơ số 2); m4 (nhịp 6 gắn S7, bỏ "chưa qua gate"); m5 ("từ n = 4", không phải n = 3); m6 (nhịp 8 thêm câu "số so sánh không phải mọi chi phí"); m7 (chip Java "mảng số nguyên thủy"; MAX_MINRUN là trần minrun; Java `size < 65 + bits`). Để giữ VO ≤ ~265 từ đã rút: nhịp 2 bỏ vế "và mình đếm phép so sánh, không đo giây" (giữ chip trên hình), nhịp 4 bỏ "luôn chia đôi rồi trộn lại" (theo "Thứ tự cắt" mục 2–3; giữ "thuần túy"). Code `insertion` không đổi (39 ký tự, để storyboard xử lý).
- **Số từ (VO):** 263 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; "O(n log n)" và "O(n²)" tính 2 và 1 từ; "1.000" tính 1; chưa tính outro tự động). **Ước lượng:** ≈ 78–88 s lời đọc (3,3 từ/s; chưa đo; nhiều số và ký hiệu O() nên có rủi ro vượt 82 s, xem "Thứ tự cắt"), cộng outro ≈ 3 s.
- **Ý chính:** O(n log n) thắng O(n²) khi n đủ lớn, nhưng Big O bỏ hằng số và không nói gì về hình dạng dữ liệu. Với dữ liệu gần như đã sắp xếp, insertion sort (O(n²)) cần ít phép so sánh hơn merge sort; với dữ liệu ngẫu nhiên và n lớn, merge sort thắng rõ. Vì vậy thư viện thật dùng thuật toán lai.
- **Định nghĩa "phép so sánh" (dùng nhất quán):** mỗi lần hỏi `a < b` giữa hai phần tử = 1 phép so sánh [E1]. Không đo giây. Dữ liệu trên hình là **ví dụ dựng sẵn** (ASSUMPTION), không phải dữ liệu thật của ai.

## Thay đổi so với brief (ghi lại để fact-checker / storyboarder biết)
- Brief cũ đặt giả thuyết "với n nhỏ, insertion sort (O(n²)) có thể nhanh hơn". Research (E1 mục D) **bác** giả thuyết này theo số đếm so sánh trên dữ liệu ngẫu nhiên: merge sort ít so sánh hơn từ n = 4 (n = 3 hoà; liệt kê mọi hoán vị: n = 4: 4,667 vs 4,917; trung bình 200 seed: n = 8: 15,72 vs 18,98). Do đó script **không** nói "n nhỏ thì O(n²) thắng" và **không** nêu ngưỡng "n nhỏ" chung.
- Hướng mới: hook bằng dữ liệu **gần như đã sắp xếp** n = 1.000 (insertion 1.000 vs merge 4.933), rồi dữ liệu ngẫu nhiên n = 1.000 (250.099 vs 8.705), kết bằng thư viện thật (Timsort, Java).
- Tiêu đề giữ nguyên: "Sorting O(n log n) có luôn tốt hơn O(n²)?" — câu trả lời đúng là "không luôn luôn", được chứng minh ở nhịp 1–5.
- Không đo giây, không nói "nhanh hơn X lần" về thời gian, không nói "O(n)" cho Timsort, không nêu ngưỡng "dùng insertion khi n ≤ k" như quy luật.

## Phương án hook
1. **(số liệu đối lập, dữ liệu gần sắp xếp)** "1.000 số, gần như đã sắp xếp, chỉ một cặp đứng sai chỗ. Insertion sort, O(n²), cần 1.000 phép so sánh. Merge sort, O(n log n), cần 4.933." Chứng minh ở nhịp 3–4 (E1 mục E). Rủi ro: có thể bị hiểu "O(n²) luôn tốt hơn"; đã chặn bằng nhịp 5 (ngẫu nhiên: ngược lại) và nhịp 6–7.
2. **(câu hỏi)** "Thuật toán O(n log n) có luôn ít phép so sánh hơn O(n²) không? Với 1.000 số gần như đã sắp xếp, câu trả lời là không." Chứng minh ở nhịp 3–5. Rủi ro: câu hỏi suông, số liệu đến muộn.
3. **(phản trực giác, có điều kiện)** "Thuật toán chậm trên giấy lại thắng thuật toán nhanh trên giấy, nếu dữ liệu gần như đã sắp xếp." Rủi ro: "chậm/nhanh" mơ hồ (dễ bị hiểu là giây), không có số ở giây 0.

**Chọn:** #1. Lý do: cụ thể, hai số đều do code đếm [E1], đủ thông tin ở frame đầu, điều kiện ("gần như đã sắp xếp") nằm ngay trong câu đầu. #3 để dành cho caption nếu sửa "chậm/nhanh" thành "ít phép so sánh hơn".

## Kịch bản

Thời điểm ước lượng ở khoảng 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo chọn sau script (ứng viên `swiss-motion`, xem brief). Không hiện mã tập.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | 1.000 số, gần như đã sắp xếp, chỉ một cặp kề nhau đứng sai chỗ. Insertion sort, O(n²), cần 1.000 phép so sánh. Merge sort, O(n log n), cần 4.933. | Tiêu đề: `Sorting O(n log n) có luôn tốt hơn O(n²)?`<br>Hai số đối lập, đủ ngay frame đầu: `Insertion sort · O(n²): 1.000 phép so sánh` · `Merge sort · O(n log n): 4.933 phép so sánh`<br>Nhãn: "n = 1.000, đã sắp xếp, chỉ 1 cặp kề nhau bị đổi chỗ · ví dụ dựng sẵn · số phép so sánh do code đếm" | Hai con số lớn cạnh nhau; dải 1.000 ô thu nhỏ, hai ô kề nhau (vị trí 500 và 501) đỏ; không cận cảnh cắt thông tin | FACT [E1 mục E, S4, S5]; dữ liệu: ASSUMPTION (dựng sẵn) |
| 2 | 9–18s | Một phép so sánh là một lần hỏi thứ tự giữa hai phần tử: cái nào đứng trước? Dữ liệu trên hình là ví dụ dựng sẵn. | Dòng lớn: `1 phép so sánh = 1 lần so thứ tự hai phần tử`<br>Chip: "ví dụ dựng sẵn" · "đếm phép so sánh, không đo giây" · "(code dùng < hoặc <=: cùng một lần hỏi)" | `statement`: hai ô, dấu so sánh sáng lên, đếm +1 | FACT [E1]; "ví dụ dựng sẵn": ASSUMPTION |
| 3 | 18–26s | Insertion sort lùi từng phần tử về đúng chỗ, và dừng ngay khi gặp phần tử không lớn hơn nó. Mảng đã đúng thứ tự thì mỗi phần tử chỉ hỏi một lần: n trừ 1 phép so sánh. | Code `insertion` hiện trọn khung (xem mục Code), highlight `if a[j-1] <= a[j]:` → `break`<br>Subline: `đã sắp xếp: n - 1 phép so sánh` · `n = 1.000 → 999`<br>Chú thích: "1 cặp đứng sai chỗ: 1.000" | `code`: highlight dòng so sánh và `break`; bên cạnh dải ô, con trỏ lùi một bước rồi dừng | FACT [S4, E1 mục A, E] |
| 4 | 26–34s | Merge sort thuần túy vẫn tốn khoảng một nửa n log n phép so sánh, kể cả khi mảng đã đúng thứ tự. | Sơ đồ chia đôi `1.000 → 500 → 250 → …` rồi trộn<br>Subline: `đã sắp xếp, n = 1.000: 4.932 ≈ 1/2 n lg n (≈ 4.983)`<br>Chú thích: "lg = log cơ số 2" · "bản thuần túy, không kiểm tra 'đã sắp xếp' trước" | `strip`: dải cắt đôi nhiều tầng, mỗi tầng trộn lại | FACT [S5, E1 mục C] |
| 5 | 34–43s | Giờ xáo trộn 1.000 số ngẫu nhiên. Insertion sort cần 250.099 phép so sánh, gần bằng n² chia 4. Merge sort chỉ cần 8.705. | Hai số lớn: `Insertion: 250.099` · `Merge: 8.705`<br>Subline: `n² / 4 = 250.000` · `trung bình ~ n²/4 phép so sánh (insertion)`<br>Nhãn: "n = 1.000, ngẫu nhiên (seed 1) · ví dụ dựng sẵn" | `table`: thanh 250.099 rất dài so với 8.705 (thanh log hoặc cắt, có ghi chú thang) | FACT [S4, E1 mục C]; dữ liệu: ASSUMPTION |
| 6 | 43–48s | Big O chỉ nói về tốc độ tăng khi n lớn, và bỏ qua hằng số. | Dòng lớn: `Big O: tốc độ tăng khi n lớn, bỏ hằng số` | `statement`: hai đường cong (n² và n log n) tách xa khi n tăng; không số liệu mới | FACT [S7, gate 068 fact-check #8, #11] |
| 7 | 48–56s | Với dữ liệu ngẫu nhiên, merge sort trung bình ít phép so sánh hơn ngay từ n nhỏ. Insertion sort thắng nhờ dữ liệu gần đúng thứ tự. | Bảng trung bình 200 seed (ngẫu nhiên): `n = 8: insertion 18,98 · merge 15,72` · `n = 16: 71,65 · 45,72`<br>Chú thích: "đếm phép so sánh; chi phí phụ (gọi hàm, mảng tạm) không nằm trong số này" | `table`: 2 hàng, hàng merge sáng; chú thích nhỏ phía dưới | FACT [E1 mục D]; chú thích chi phí phụ: FACT [S1 muc BINSORT/minrun, S5] |
| 8 | 56–72s | Nhưng số so sánh không phải mọi chi phí. Nên thư viện thật dùng lai. Timsort của Python nhận các đoạn đã đúng thứ tự có sẵn, nên mảng đã sắp xếp chỉ cần n trừ 1 phép so sánh, và dùng binary insertion sort cho đoạn ngắn. Java cũng dùng insertion sort cho phần nhỏ, với ngưỡng riêng. | Thẻ Python: `Timsort: nhận "run" có sẵn` · `sorted() đã sắp xếp, n = 1.000: 999 phép so sánh` · `đoạn ngắn: binary insertion sort`<br>Thẻ Java: `Java (mảng số nguyên thủy): insertion sort cho phần nhỏ, ngưỡng riêng`<br>Chú thích (chi tiết cài đặt, đổi theo phiên bản, không phải quy luật chung): "CPython main: MAX_MINRUN = 64 (trần độ dài đoạn, không phải ngưỡng chuyển sang insertion) · OpenJDK master, DualPivotQuicksort: 44 / 65 (điều kiện thực: size < 65 + bits)"<br>SourceTag: `listsort.txt` · `DualPivotQuicksort.java` | `statement`: hai thẻ cạnh nhau; chú thích ngưỡng mờ, nhỏ, kèm "không phải quy luật chung" | FACT [S1, S2, S6, E1 mục C] |
| 9 | 72–80s | Tóm lại: với dữ liệu ngẫu nhiên và n lớn, O(n log n) thắng. Nhưng hằng số và hình dạng dữ liệu vẫn quan trọng. | Dòng lớn: `dữ liệu ngẫu nhiên, n lớn: O(n log n) thắng` · `Nhưng: hằng số và hình dạng dữ liệu vẫn quan trọng`<br>Subline: "1.000 số gần sắp xếp: 1.000 vs 4.933 · ngẫu nhiên: 250.099 vs 8.705" | `takeaway`: hai cặp số hook quay lại | FACT [E1, S1, S4, S5] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Tập này không có OPINION, EXPERIENCE hay UNVERIFIED trong bảng; ASSUMPTION chỉ là dữ liệu dựng sẵn.

Câu outro cố định do `render.py` tự thêm sau nhịp 9, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 6 (Big O...): bỏ hẳn lời đọc, giữ dòng trên hình ở nhịp 9 (nhịp 9 vẫn nói "hằng số").
2. (Đã áp dụng ở v2) Nhịp 4 rút còn "Merge sort thuần túy vẫn tốn khoảng một nửa n log n phép so sánh, kể cả khi mảng đã đúng thứ tự."; nhịp 2 bỏ vế "mình đếm phép so sánh, không đo giây" (giữ chip trên hình).
3. Nhịp 8: bỏ câu "Nhưng số so sánh không phải mọi chi phí." chỉ khi giữ chú thích "chi phí phụ" ở nhịp 7 (khi đó bỏ cả "Nên").
4. Nhịp 8: bỏ câu Java (giữ thẻ Java trên hình).
Không cắt: chữ "gần như đã sắp xếp" ở nhịp 1, "ví dụ dựng sẵn", "ngẫu nhiên" ở nhịp 5, "bản thuần túy" ở nhịp 4, "ngưỡng riêng" ở nhịp 8.

## Code trên màn hình
Python 3, ASCII. Bản chạy được: `research/code/onscreen_alg09.py` (Python 3.9.6; chuỗi `SNIPPET` được `exec`, có assert; đầu ra ở `research/code/output.txt`). Đây là chuỗi hiện trên hình, đếm 1 phép so sánh mỗi lần thực hiện `a[j-1] <= a[j]` (dùng `<=` để sort ổn định; mỗi lần là một lần hỏi thứ tự giữa hai phần tử, cùng một đơn vị đếm với `r[j] < l[i]` của merge sort):

```python
def insertion(a):
    n = 0
    for i in range(1, len(a)):
        j = i
        while j > 0:
            n += 1
            if a[j-1] <= a[j]:
                break
            a[j-1], a[j] = a[j], a[j-1]
            j -= 1
    return n
```

**Lưu ý cho storyboarder (rủi ro bố cục):** dòng dài nhất ~39 ký tự (`a[j-1], a[j] = a[j], a[j-1]` với 12 dấu cách), vượt giới hạn ~27 ký tự/dòng của style cho code card 720px. Cần (a) giảm cỡ chữ code, hoặc (b) rút indent từ 4 xuống 2 dấu cách (vẫn ~33 ký tự), hoặc (c) tách swap thành dòng ngắn hơn. Mọi thay đổi code phải chạy lại E1 và cập nhật `output.txt` trước khi lên hình. Code của merge sort **không** hiện trên hình (chỉ sơ đồ).

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]):
- Đã sắp xếp n = 1.000: insertion 999; merge 4.932; `sorted()` 999 (mục C).
- 1 cặp kề nhau (vị trí 500 và 501) bị đổi chỗ, n = 1.000, 1 inversion: insertion 1.000; merge 4.933 (mục E). **Không** hiện số `sorted()` 1.033 của mục E; không nói Timsort "n - 1" cho dữ liệu này (nhịp 8 chỉ nói mảng đã sắp xếp, 999).
- Ngẫu nhiên n = 1.000 (seed 1): insertion 250.099; merge 8.705; `n²/4` = 250.000 (mục C, D3).
- Trung bình 200 seed, ngẫu nhiên: n = 8: insertion 18,975 (hiện 18,98), merge 15,72; n = 16: insertion 71,645 (hiện 71,65), merge 45,715 (hiện 45,72) (mục D).
- Hằng số (chi tiết cài đặt, ghi rõ nhánh/ngày): CPython `main` `MAX_MINRUN = 64` [S2]; OpenJDK `master` `MAX_INSERTION_SORT_SIZE = 44`, `MAX_MIXED_INSERTION_SORT_SIZE = 65` [S6]. Truy cập 2026-12-06.

Chữ không phải code: `O(n²)`, `O(n log n)`, `n²/4`, `n - 1`, `merge ≈ 1/2 n lg n khi đã sắp xếp (cận trên n lg n)`, `lg = log cơ số 2` [S5]; `1/2 · 1.000 · lg 1.000 ≈ 4.983` (tính tay, ≈ 4.982,9).

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): mọi số giây, "nhanh hơn X lần" về thời gian, ngưỡng "n < 10/16/20" như quy luật, "Timsort O(n) / O(n log n) trường hợp xấu nhất", quicksort/heap sort, chứng minh cận dưới (không nhắc), "10–15 percent" của Sedgewick (đo thời gian, không đưa vào), binary insertion sort tốt hơn insertion ("7.987 so sánh trên mảng đã sắp xếp" chỉ để ghi chú).

## Takeaway (1 câu)
O(n log n) thắng khi n lớn (1.000 số ngẫu nhiên: 8.705 so với 250.099 phép so sánh), nhưng hằng số và hình dạng dữ liệu vẫn quan trọng (1.000 số gần như đã sắp xếp: insertion sort 1.000, merge sort 4.933), nên thư viện thật dùng thuật toán lai.

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- **O(n²)** → "ô của en bình phương"; **O(n log n)** → "ô của en lốc en"; **n²** → "en bình phương"; **n** → "en"; **a**, **b** → "a", "bê" (chỉ ở nhịp 2).
- **insertion sort**, **merge sort**, **Timsort**, **binary insertion sort**, **Python**, **Java**: giữ nguyên chữ (TTS đọc tiếng Anh), cần nghe thử; **Big O** → "Big ô" (cần nghe).
- Số: 1.000 → "một nghìn"; 4.933 → "bốn nghìn chín trăm ba mươi ba"; 250.099 → "hai trăm năm mươi nghìn không trăm chín mươi chín"; 8.705 → "tám nghìn bảy trăm linh năm"; "n trừ 1" → "en trừ một"; "chia 4" → "chia bốn".
- Kiểm `tts_text` trong `vo.json` ở các câu có số và O().

## Ghi chú cho fact-checker (rủi ro fact-check)
- **Dữ liệu dựng sẵn:** nhịp 1, 2, 5 phải luôn có nhãn "ví dụ dựng sẵn". Không để người xem hiểu đó là benchmark thực tế hay "hầu hết dữ liệu thật".
- **"Gần như đã sắp xếp" = ít inversion** (ở đây đúng 1 inversion, 1 cặp kề nhau). Không dùng cho mảng "đã sắp xếp trừ phần tử cuối" (có thể nhiều inversion) [notes, E1 mục E]. Insertion 1.000 nằm trong [inversions, inversions + n - 1] = [1, 1.000] [S4, E1 mục B].
- **Đơn vị đếm:** insertion dùng `a[j-1] <= a[j]`, merge dùng `r[j] < l[i]`; cả hai = 1 lần hỏi thứ tự giữa hai phần tử. Lời đọc nói "a có nhỏ hơn b không" cho gọn; kiểm tra xem diễn đạt có chấp nhận được hay cần sửa thành "một lần hỏi thứ tự giữa hai phần tử".
- **Nhịp 3 "n trừ 1":** best case insertion = N - 1 [S4], E1 n = 1.000 → 999. "Dừng ngay khi gặp phần tử không lớn hơn" khớp code (`<=`).
- **Nhịp 4 "bản thuần túy ... khoảng một nửa n log n":** S5 "between 1/2 N lg N and N lg N"; E1 4.932 với n = 1.000 (không phải lũy thừa 2, thấp hơn 1/2 n lg n = 4.983 một chút, vì `n lg n` xấp xỉ). Cần fact-checker xác nhận cách nói "khoảng một nửa n log n" chấp nhận được; nếu không, đổi thành "giữa một nửa và một n log n phép so sánh". Nhắc: S5 nói thêm bước kiểm tra "đã sắp xếp" làm merge chạy tuyến tính; script chủ ý nói "bản thuần túy".
- **Nhịp 5 "gần bằng n² chia 4":** S4 "~N²/4 compares on the average"; E1 250.099 vs 250.000. Số 250.099 là một lần chạy seed 1, không phải trung bình lý thuyết; nhãn "seed 1" nằm trên hình.
- **Nhịp 6 (Big O):** nội dung dựa vào topic `big-o` (ALG-02, **chưa qua gate** tại thời điểm research). Không có nguồn trực tiếp trong `research/sources.md` của tập này. Fact-checker cần: (a) đối chiếu với `research-library/topics/big-o.md` hoặc (b) cho phép bỏ nhịp 6 (xem "Thứ tự cắt", mục 1). Không khẳng định gì ngoài "Big O mô tả tốc độ tăng khi n lớn, bỏ hằng số".
- **Nhịp 7 "ít phép so sánh hơn ngay từ n nhỏ":** đúng **theo số đếm trung bình 200 seed trên mảng ngẫu nhiên, n = 3..32** [E1 mục D]; n = 2 bằng nhau. Không khái quát thành "luôn", không nói về giây. "Insertion thắng nhờ dữ liệu gần đúng thứ tự" áp dụng khi dữ liệu có ít inversion (E1 mục E, S4). Chú thích "chi phí phụ không nằm trong số này": S1 (BINSORT: so sánh đắt hơn chuyển con trỏ; ở minrun 8 số lần gọi hàm tăng gây hại) và S5 (insertion cho mảng con nhỏ giảm thời gian 10–15 percent: không đưa số này lên hình).
- **Nhịp 8:** (a) "Timsort nhận các đoạn đã đúng thứ tự có sẵn" = "natural mergesort/natural runs" [S1]; (b) "mảng đã sắp xếp chỉ cần n trừ 1" [S1 "as few as N-1", E1 `sorted()` 999] — không nói cho dữ liệu gần sắp xếp (E1 mục E cho 1.033); (c) "binary insertion sort cho đoạn ngắn" [S1: boost run lên minrun; N < MAX_MINRUN thì cho cả mảng; S2 `binarysort`]; (d) "Java cũng dùng insertion sort cho phần nhỏ, ngưỡng riêng" [S6, `DualPivotQuicksort` cho mảng nguyên thủy, không phải mọi `sort` của Java; script nói "Java" gọn, cần xem có cần đổi thành "Java (sắp xếp mảng số nguyên thủy)" trên hình/chú thích]. Ngưỡng 64 / 44 / 65 chỉ trên hình ở dạng chú thích chi tiết cài đặt kèm nhánh và ngày truy cập; cách chọn minrun của CPython đã đổi năm 2025 [S1]. Không có ngưỡng "n nhỏ" chung.
- **Chỗ đã đơn giản hoá:** "chia đôi rồi trộn" cho merge sort top-down; bỏ stability, quicksort, heap sort, cận dưới lg(N!) (không nhắc); "binary insertion sort" chỉ gọi tên, không giải thích (tiếp theo ở trên hình: "tìm chỗ bằng chia đôi" nếu có chỗ).
- **Chưa đo:** thời lượng VO, cách TTS đọc O(), a/b, "Big O".
- **[UNVERIFIED]:** không có trong bảng. Nhịp 6 chưa có nguồn riêng trong tập (xem trên).
