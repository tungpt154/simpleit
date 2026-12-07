# Fact-check — 2026-081-alg14-two-pointers-giam-vong-lap

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 5 minor, 2 nit). Minor nên sửa trước storyboard; không chặn gate.

Nguồn đã **tự mở lại** 2026-12-06: S1 (Hoffmann, ETH, v12.pdf tải bằng curl vào thư mục riêng, pdftotext; mục 12.3: "If the tuples to be tested are picked a bit more cleverly, we obtain an O(n2) algorithm", thân vòng "If si+sj+sk > 0 then k = k-1 else j = j+1", "initial sorting can be done in O(n log n) time", bất biến "no suitable triple that contains si and sl for any l < j or l > k", "essentially the best algorithm known"); S2 (algs4 1.4: "brute-force ... time proportional to N^2"; TwoSumFast "N log N"; trang không có hai con trỏ tuyến tính cho 2-Sum, khớp ghi chú researcher; trang không in công thức N(N-1)/2). S3/S4/S5 không dùng làm căn cứ trong script, không mở lại.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Mảng 1.000 số đã sắp xếp, không có cặp nào: vòng lồng xét 499.500 cặp | nhịp 1 (hook) | FACT (ví dụ giả định) | E1 | verified | — | 1000*999/2 = 499500; chạy lại khớp. Có "không có cặp nào" trong chính câu hook. |
| 2 | Hai con trỏ chỉ cần 999 bước | nhịp 1 | FACT | E1 | verified | — | Khi không có đáp án, mỗi bước tăng i hoặc giảm j, khoảng cách j-i đi từ 999 về 0 nên đúng 999 bước (không chỉ "tối đa"). Chạy lại: `twoptr steps=999`. |
| 3 | "Số đếm trên ví dụ giả định, không phải thời gian đo" | nhịp 1 | ASSUMPTION | — | verified | — | Đúng nhãn. |
| 4 | Hai vòng for lồng thử mọi cặp; n(n-1)/2 cặp, tăng theo n^2 | nhịp 2 | FACT | S2, E1 | verified | minor m3 | S2 chỉ nói "proportional to N^2"; N(N-1)/2 là tổ hợp (E1 đếm). Phạm vi S2 dùng đúng (chỉ brute). Xem m3. |
| 5 | Mô tả thuật toán: i đầu, j cuối; bằng thì xong; nhỏ hơn i+=1; lớn hơn j-=1 | nhịp 3 | FACT | S1, E1 | verified | — | Khớp vòng trong S1 (đổi dấu so với 0 thành target). Code `snippet.py` khớp. |
| 6 | Nhãn "'two pointers' là cách gọi phổ biến" | nhịp 3 | ASSUMPTION | — | verified (chấp nhận) | nit n1 | Khẳng định đã được hạ xuống "cách gọi phổ biến", không "thuật ngữ chính thức"; không nguồn A/B nhưng không dùng làm căn cứ kỹ thuật. Chấp nhận. Nên giữ chữ "phổ biến", không đổi thành "tên chuẩn". |
| 7 | Mảng [1,3,4,6,8,11,15], target 10 → 6 bước ra 4+6; brute 12 cặp | nhịp 4 | FACT | E1 | verified | — | Chạy lại: `brute (2,3,12)`, `twoptr (2,3,6)`. Tự đếm brute: i=1 có 6 cặp, i=3 có 5 cặp (tới 11), rồi 4+6 là cặp thứ 12. |
| 8 | Dãy tổng 16, 12, 9, 11, 9, 10 | nhịp 4 hình | FACT | E1 | verified | — | Tự tính: 1+15=16>10 (j--); 1+11=12>10 (j--); 1+8=9<10 (i++); 3+8=11>10 (j--); 3+6=9<10 (i++); 4+6=10 xong. Script chạy lại in `[16,12,9,11,9,10]`. |
| 9 | Kết quả `(2, 3)` = chỉ số của 4 và 6 | nhịp 4 | FACT | E1 | verified | — | a[2]=4, a[3]=6. |
| 10 | "Bước" nhất quán giữa nhịp 1 và 4 | nhịp 1, 4 | định nghĩa | E1 | verified | minor m1 | Cả hai nơi: 1 bước = 1 lần tính a[i]+a[j] (steps++ trước phép cộng); "cặp" của brute = 1 lần tính tổng. 999 và 6 cùng đơn vị, nhất quán. Điểm yếu là VO chưa nói rõ "bước = một lần cộng". Xem m1. |
| 11 | Lập luận bỏ qua: mảng tăng dần; 1+8=9<10 nên 1+bất kỳ số còn lại không lớn hơn 8 cũng <10, bỏ 1 không mất đáp án | nhịp 5 | FACT (suy luận từ S1) | S1, E1 | verified | minor m2 | Đúng toán học: với mảng không giảm (kể cả trùng), a[l] <= a[j] với i<l<=j nên a[i]+a[l] <= a[i]+a[j] < target. Số lớn hơn j (11, 15) đã bị loại ở bước trước vì tổng > target, đúng bất biến S1. Suy luận là mở rộng từ bất biến 3-Sum (S1 chỉ có 3-Sum): script đã khai trong ghi chú; đúng mức. Tự chạy thêm 100.000 ca ngẫu nhiên (có trùng, âm): 0 sai khác brute. Xem m2 về cách nói "còn lại". |
| 12 | Tổng > target thì bỏ j, lập luận tương tự | nhịp 5 (dòng phụ) | FACT | S1 | verified | — | Đối xứng: a[l]+a[j] >= a[i]+a[j] > target với l>=i. |
| 13 | Mảng chưa sắp xếp [1,3,4,8,6], target 12: có 4+8 nhưng hai con trỏ báo không có; sắp xếp rồi tìm ra | nhịp 6 | FACT | E1 | verified | nit n2 | Tự lần: tổng 7, 9, 10, 14 rồi i=j dừng → None; sau sorted: 9, 11, 12. Khớp E1. Nit n2 về mô tả hình. |
| 14 | Chưa sắp xếp thì phải sắp xếp trước, tốn O(n log n) | nhịp 7 | FACT | S1 (S2) | verified | — | S1 (trong ngoặc): "initial sorting can be done in O(n log n) time". Không gắn riêng cho `sorted()`, đúng. |
| 15 | Quét O(n); tổng O(n log n) | nhịp 7 | FACT (suy ra) | S1, E1 | verified | — | Quét O(n) có E1 (steps <= n-1, 20.000 ca). Tổng = O(n log n + n) = O(n log n): suy luận đúng. Nhãn "O(n) chỉ là phần quét trên mảng đã sắp xếp" đủ để tránh nói quá. |
| 16 | "vẫn nhanh hơn O(n^2) khi n lớn" | nhịp 7 | FACT (tiệm cận) | S1, S2 | verified | — | So sánh tiệm cận, không hứa về thời gian đo; "khi n lớn" đúng mức. Không nói nhanh hơn với mọi n. |
| 17 | Tóm lại, ở bài tìm cặp... giảm vòng lặp nhờ dữ liệu có thứ tự; không có thứ tự thì lập luận không còn đúng | nhịp 8 | FACT | S1, E1 | verified | — | Giới hạn "ở bài tìm cặp" được giữ; không nói "thay mọi vòng lồng", không "luôn nhanh hơn". "Mỗi bước loại một phần tử" đúng (i++ hoặc j--). Câu cuối khớp nhịp 6. |
| 18 | Không có OPINION/EXPERIENCE/UNVERIFIED | toàn script | — | — | verified | — | Đúng; không có tên công ty, sản phẩm, PII. |
| 19 | Tiêu đề/hook "Two Pointers giúp giảm vòng lặp ra sao?" | tiêu đề | FACT | S1, E1 | verified | — | Nhịp 2–7 chứng minh. Không clickbait. Hook là trường hợp xấu nhất, đã khai. |

## Soi các điểm được yêu cầu

1. **2-Sum nhịp 5 (suy luận từ bất biến 3-Sum).** Đúng, kể cả mảng có trùng: dùng a[l] <= a[j] (không giảm) chứ không cần khác nhau. Điều kiện i<j giữ không dùng một phần tử hai lần. 3-Sum của S1 dùng j=i (cho phép lặp phần tử), khác 2-Sum ở đây (i<j); không ảnh hưởng lập luận vì script không trích S1 cho điều đó. Mức: minor m2 về diễn đạt.
2. **Định nghĩa "bước".** Nhất quán (một lần tính tổng); xem m1.
3. **Nhịp 7.** O(n) chỉ cho phần quét, tổng O(n log n) khi chưa sắp xếp, nhãn tiệm cận "khi n lớn" đúng. Pass.
4. **Nhịp 2 dùng S2.** Đúng phạm vi: chỉ "brute ~ N^2"; không gắn S2 cho hai con trỏ (S2 không có bản tuyến tính, đã xác nhận). Lưu ý: SourceTag "Sedgewick & Wayne, mục 1.4" cạnh dòng `n(n-1)/2` dễ làm hiểu rằng S2 in công thức đó; xem m3.
5. **Nhãn "two pointers là cách gọi phổ biến".** Chấp nhận (n1).
6. **Nhịp 8 không nói quá.** Đạt.

## Code

- `two_pointers_demo.py`: chạy lại `python3 -I` (Python 3.9.6, macOS arm64) rc=0, `ALL OK`, `diff` với `output.txt` rỗng. `snippet.py`: in `(2, 3)`, assert qua, khớp `snippet_output.txt`.
- Tự viết kiểm riêng (không lưu): dãy tổng nhịp 4 `[16,12,9,11,9,10]`; nhịp 6 `[7,9,10,14]` (None) và sau sort `[9,11,12]`; 100.000 ca ngẫu nhiên khớp brute.
- ASCII: đạt. Dòng hiện trên hình (1–11) dài tối đa 24 ký tự; dòng assert (không hiện trên hình) dài 31.
- Mọi số trên màn hình có trong `output.txt`.

## Hook & tiêu đề
Được chứng minh. Con số 499.500/999 là trường hợp không có đáp án, đã nói trong hook.

## Bảo mật, PII, ẩn danh
- [x] Không PII/credentials/tên công ty. Ẩn danh: không áp dụng. Bảo mật: không áp dụng.

## Lỗi và đề xuất

### Minor
- **m1 — "bước" chưa được định nghĩa trong VO.** Nhịp 1/4 dùng "bước" cho hai con trỏ và "cặp" cho brute: người xem có thể hiểu 6 bước và 12 cặp là hai đơn vị khác nhau. Đề xuất: trên hình nhịp 4 thêm nhãn "mỗi bước = một lần cộng"; hoặc VO nhịp 4: "Chỉ 6 lần cộng là ra 4 cộng 6, trong khi vòng lồng nhau phải xét tới 12 cặp."
- **m2 — Nhịp 5 "không lớn hơn 8" và "còn lại".** "Bất kỳ số nào còn lại" chưa nói rõ là các số nằm giữa i và j. Đề xuất VO: "Thì 1 cộng bất kỳ số nào đang xét, không lớn hơn 8, cũng nhỏ hơn 10." Hoặc giữ nguyên nhưng hình ghi rõ "(các số giữa i và j)".
- **m3 — SourceTag nhịp 2.** S2 chỉ hỗ trợ "~ N^2"; n(n-1)/2 là đếm tổ hợp/E1. Đề xuất: SourceTag "Sedgewick & Wayne 1.4: brute force tỉ lệ N^2"; công thức n(n-1)/2 gắn nhãn "số cặp".
- **m4 — Nhịp 7 nguồn.** SourceTag chỉ Hoffmann; ý O(n log n) của sắp xếp là một chú thích trong ngoặc của S1 về 3-Sum. Chấp nhận, nhưng nếu muốn chắc có thể thêm S2 (TwoSumFast: N log N cho 2-Sum bản sắp xếp) làm đối chiếu, không bắt buộc.
- **m5 — Số từ.** Ghi chú script nêu rủi ro vượt 82 s (≈ 264 từ trong cột VO theo đếm của fact-checker, gần 267 ghi trong script). Đây là việc của bước TTS/QA; thứ tự cắt đã ghi, không cắt các câu "không có cặp nào", "ví dụ giả định", "mảng phải đã sắp xếp".

### Nit
- **n1** Giữ nhãn "cách gọi phổ biến", đừng nâng thành "tên chuẩn".
- **n2** Mô tả hình nhịp 6 "i đi qua mất 4 và 8": thực tế i bỏ 4 (i++ vì 4+6=10<12 trong khi 6 chưa phải số lớn nhất), rồi 8+6=14>12 nên j lùi và hai con trỏ gặp nhau. Nên nói "i bỏ qua 4 vì ghép với 6 chưa đủ 12", "cặp 4 và 8 không bao giờ được xét".

## Delta sau gate (2026-12-06)

Chỉ làm rõ/làm mềm, không thêm khẳng định mới. Gate `fact_check` giữ `passed`; người kiểm nên liếc lại các dòng đổi khi có delta-check ở storyboard.

| Mục | Thay đổi | Ghi chú |
|---|---|---|
| m1 | VO nhịp 4: "Chỉ 6 bước là ra 4 cộng 6" thành "Chỉ 6 lần cộng là ra 4 cộng 6"; thêm nhãn hình "mỗi bước = một lần cộng". Hook nhịp 1 ("999 bước") giữ nguyên. | Đơn vị khớp mục 10 (1 bước = 1 lần tính a[i]+a[j]). |
| m2 | VO nhịp 5: "bất kỳ số nào còn lại không lớn hơn 8" thành "bất kỳ số nào còn lại giữa i và j, vốn không lớn hơn 8"; thêm nhãn hình "còn lại = các số giữa i và j". | Các số giữa i và j ở bước đó: 3, 4, 6 (khớp dòng hình `1+6, 1+4, 1+3`). |
| m3 | SourceTag nhịp 2 chỉ gắn cạnh `~ n^2`: "Sedgewick & Wayne 1.4: brute force tỉ lệ N^2"; `n(n-1)/2` có nhãn "số cặp", không gắn nguồn. | S2 không in công thức. |
| m4 | Bỏ qua (tuỳ chọn). | |
| n1 | Giữ "cách gọi phổ biến". | Không đổi. |
| n2 | Mô tả hình nhịp 6 sửa thành: i bỏ qua 1, 3, 4 vì ghép với 6 chưa đủ 12; j lùi khi 8+6=14>12 rồi hai con trỏ gặp nhau; cặp 4 và 8 không bao giờ được xét. | Đã lần lại thuật toán, `[1,3,4,8,6]`, target 12: (i=0,j=4) 1+6=7<12 i++; (1,4) 3+6=9<12 i++; (2,4) 4+6=10<12 i++; (3,4) 8+6=14>12 j-- thành j=3=i, dừng, None. Nghĩa là i bỏ qua ba số 1, 3, 4 (không chỉ 4 như gợi ý ban đầu của n2); các tổng 7, 9, 10, 14 khớp mục 13. |

Thêm ở `pronunciation.tsv`: "6 lần cộng", "1 cộng bất kỳ" (chưa nghe thử).

Cụm bị cắt vì độ dài: chưa có (chưa đo thời lượng thật, xem báo cáo TTS).

## Delta chữ trên hình (2026-12-06, video đã dựng, style ascii-crt)

Phạm vi: chữ/hình MỚI của phim so với script (D1–D5) + rà mọi chuỗi vẽ trong `video/film.js` (49 chuỗi) và `video/onscreen.json`. Không sửa video.

Chạy lại: `python3 -I research/code/two_pointers_demo.py` rc=0, diff với `output.txt` rỗng; `snippet.py` in `(2, 3)`. Tự lần thuật toán lại: nhịp 4 tổng 16,12,9,11,9,10 với hướng j,j,i,j,i,xong; nhịp 6 chưa sắp xếp 7,9,10,14 (i,i,i,j rồi i=j=3 dừng, None); sau sắp xếp 9,11,12 (i,i,xong). `onscreen.json` (`st4`, `st6`, `st6s`, `mid5=[3,4,6]`) khớp từng bước.

| # | Khẳng định/hình | Kết quả | Mức |
|---|---|---|---|
| D1 | 499.500 = 500 x 999 (tường 50x10 = 500 ô `#`, `per_cell` 999); 499.500 cặp = n(n-1)/2 với n=1000; 999 = n-1; khớp `output.txt` và script | Đúng số học. Tường 500 ô = 499.500 cặp, 1 ô = 999 bước: tỉ lệ 500:1 đúng. "Ô" là ô ký tự đếm, không phải đơn vị thời gian; nhãn "không phải thời gian đo" hiện cùng lúc từ giây 0 ở nhịp 1 | Minor (D1-a) |
| D2 | Nhịp 4: `1+15=16  j -= 1`, `1+11=12  j -= 1`, `1+8=9  i += 1`, `3+8=11  j -= 1`, `3+6=9  i += 1`, `4+6=10  xong` | Đúng 6/6: tổng và hướng (tổng > 10 thì j lùi, < 10 thì i tiến). Con trỏ trên hình (hop theo `act`) khớp. 6 dòng = 6 lần cộng = "6 bước" | Đạt |
| D3 | Nhịp 8 lặp nhãn hook; "Ví dụ giả định / số đếm, không phải benchmark" | Số khớp nhịp 1. Nhãn giả định có mặt. Không nói nhanh hơn mọi trường hợp. Tường nhịp 8 không còn nhãn "mỗi ô = 999" (cố ý) | Minor (D1-a áp dụng cả đây) |
| D4 | Hai thanh `#` nhịp 7: 30 ký tự (sắp xếp) và 10 ký tự (quét) | Không có số liệu đi kèm nên không phải khẳng định sai, nhưng tỉ lệ 3:1 là tuỳ ý, có thể bị đọc là "sắp xếp tốn gấp 3 lần" (O(n log n) so với O(n) phụ thuộc n, không cố định 3). Không có nhãn "chỉ minh hoạ" trên hình | Minor (D4-a) |
| D5 | Màu thứ hai ô 4 và 8 + "4 + 8" (nhịp 6): ô là chỉ số 2 và 3 của `[1,3,4,8,6]`, đúng giá trị 4 và 8; sau sắp xếp theo đúng ô qua hoán đổi vị trí | Đúng. Ô 11, 15 mờ từ đầu nhịp 5: đúng (đã bị j loại ở bước 1–2). Ô 1 mờ khi "bỏ 1" đúng. "i j" chung ô khi i=j=3 ở nhịp 6: đúng. Tam giác cặp nhịp 2 là lưới 9x9 c>=r = 45 ô (= C(10,2)), không có chữ, không ghi n cụ thể; chỉ minh hoạ. `n(n-1)/2 cặp` và `~ n^2` + SourceTag Sedgewick & Wayne chỉ cạnh `~ n^2`: đúng cách gắn nguồn (S2 chỉ hỗ trợ N^2). "'two pointers' là cách gọi phổ biến" giữ đúng mức ASSUMPTION | Đạt |
| Khác | Điều kiện "mảng đã sắp xếp" (nhịp 6, 7); `sắp xếp O(n log n)` + `quét O(n)` = `O(n log n)`, `so với O(n^2) khi n lớn`, `O(n) chỉ là phần quét trên mảng đã sắp xếp`; `Có thứ tự → mỗi bước loại một phần tử → một lượt quét`; `→ không mất đáp án`; code 11 dòng | Khớp script và S1/E1. Không có câu "nhanh hơn mọi trường hợp", không có benchmark/PII/tên công ty | Đạt |

### Lỗi đề xuất (đều minor, không chặn)
- **D1-a (0:00–11,5, nhịp 1; cũng liên quan 64,9–73,6):** nhãn `mỗi ô = 999` không ghi đơn vị và nằm sát ô đơn dưới cùng, dễ bị đọc là chỉ gắn với ô đơn. Đề xuất: `mỗi ô = 999 cặp (tường) / 999 bước (1 ô)` hoặc `mỗi ô = 999 lần cộng` (cặp và bước cùng là một lần cộng). Tuỳ chọn: nhịp 8 thêm cùng nhãn nhỏ.
- **D4-a (55,4–64,6, nhịp 7):** thêm nhãn nhỏ "hình chỉ minh hoạ" hoặc đổi hai thanh thành độ dài không gợi tỉ lệ (hoặc bỏ thanh). Không bắt buộc.

### Kết luận delta
Không có blocker/major. `gates.fact_check` giữ `passed`.
