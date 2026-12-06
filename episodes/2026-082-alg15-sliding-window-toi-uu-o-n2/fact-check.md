# Fact-check — 2026-082-alg15-sliding-window-toi-uu-o-n2

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả (lần 1):** failed (0 blocker, 1 major, 6 minor, 2 nit). Số liệu, code và nhịp 1–6 đều đúng; lỗi major nằm ở phạm vi câu điều kiện áp dụng/max (nhịp 7, 8). Sửa xong thì chạy lại gate (chỉ cần kiểm lại nhịp 7, 8).
- **Kết quả lần 2 (delta, 2026-12-06):** **passed** (0 blocker, 0 major). Xem mục "Delta lần 2" cuối file.

Nguồn đã **tự mở lại** 2026-12-06: S1 (docs `collections`, deque Recipes; tải HTML bằng curl vào thư mục riêng và WebFetch) và S2 (docs `itertools`, recipe `sliding_window`). S3/S4 (TCP) không dùng trong VO/hình nên không mở lại.

- S1 `moving_average`: `s += elem - d.popleft(); d.append(elem); yield s / n`; ví dụ `[40, 30, 50, 46, 39, 44] --> 40.0 42.0 45.0 43.0`. Khớp sources.md. Recipe dùng deque, có phần tử đệm `0`, và chia ra trung bình. Code trên hình dùng `a[i - k]`. Cùng ý, không giống hệt.
- S2 `sliding_window('ABCDEFG', 3) → ABC BCD CDE DEF EFG` có trong HTML. Script không dùng S2 trong VO/hình, chỉ nằm ở research.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Mảng 100.000 số. Tìm tổng lớn nhất của 50.000 số liền nhau." | nhịp 1 | ASSUMPTION | — | V | — | Dữ liệu giả định, có nhãn. |
| 2 | "Tính lại từng đoạn: gần 2,5 tỉ phép cộng." / `2.499.999.999` | nhịp 1 | FACT | E1 | V | m1 | Tự tính: (n-k+1)(k-1) = 50.001 × 49.999 = 2.499.999.999 < 2,5 tỉ. Làm tròn "gần 2,5 tỉ" đúng. Xem m1 (hàng này tính bằng công thức, không bằng vòng lặp đếm). |
| 3 | "chưa tới 150 nghìn" / `149.999` | nhịp 1 | FACT | E1 | P | m2 | Tự tính: (k-1) + 2(n-k) = 49.999 + 100.000 = 149.999 < 150.000, làm tròn đúng. Nhưng 149.999 là cộng cả trừ (99.999 cộng + 50.000 trừ). VO "cộng số mới, trừ số cũ: chưa tới 150 nghìn" đứng ngay sau "phép cộng" nên nhãn đơn vị không rõ; hình ghi "149.999 phép". Xem m2. |
| 4 | Đơn vị không công bằng? Vế trượt đếm nhiều loại phép hơn (cả trừ), vế tính lại chỉ đếm cộng | nhịp 1, 5 | kiểm đơn giản hoá | E1 | V | — | Vế trượt bị tính **bất lợi** cho chính nó nên kết luận "ít hơn hẳn" không bị thổi phồng. Cả hai đều không đếm phép so sánh `max`; có nhãn "số phép cộng/trừ". Xem m2. |
| 5 | Ví dụ nhỏ `[2,1,5,1,3,2]`, k=3: tổng 8, 7, 9, 6; max 9 ở `5,1,3`; 4 cửa sổ | nhịp 2 | FACT | E1 | V | — | Tính tay và chạy lại: `(9, 8) (9, 8)`. |
| 6 | "hai cửa sổ kề nhau chung gần hết số" | nhịp 3 | FACT | toán | P | **m3** | Chung k-1 trên k phần tử. Với k=3 (hình) là 2/3, với k=50.000 là gần hết. Với k nhỏ (k=2: 1/2; k=1: không chung) "gần hết" yếu. Không sai ở các ví dụ có trong video, nhưng phát biểu chung cần chính xác. |
| 7 | "Trượt một bước chỉ thêm một số ở cuối và mất một số ở đầu." `8 + 1 - 2 = 7` | nhịp 3 | FACT | E1 | V | — | Tính tay: 2+1+5=8, bỏ 2, thêm 1 → 7. Đúng. |
| 8 | "Tài liệu Python cũng có công thức cùng ý, tên moving_average." | nhịp 4 | FACT | S1 | V | — | Đã đối chiếu code recipe. "Cùng ý" đúng (giữ tổng chạy, cộng mới, trừ cũ), không nói "giống hệt". Giữ nguyên chữ "cùng ý". SourceTag "cộng phần tử mới, trừ phần tử rời đi" khớp. |
| 9 | "Highlight dòng 4 của `sliding`": `s += a[i] - a[i - k]` | nhịp 4 | FACT (code) | E1 | V | n1 | Code chạy được, `114 114`. Nhưng đếm dòng: dòng đó là dòng thứ 4 **trong thân** hàm, thứ 5 tính cả `def`. Storyboard cần thống nhất đếm dòng. |
| 10 | "Tính lại là O(n·k)" | nhịp 5 | FACT | E1 | V | — | Số đếm `(n-k+1)(k-1)` = Θ((n-k)·k). Khi n=1000, k=10: 8.919 ≈ n·k. |
| 11 | "chỉ thành O(n²) khi k cỡ nửa n, như ví dụ đầu" | nhịp 5 | FACT (suy luận) | E1 | P | **m4** | Đúng với hàng k=500 (249.999 ≈ n²/4) và k=50.000. Nhưng "chỉ ... khi k cỡ nửa n" nghe như điều kiện cần. Thực tế n·k là cỡ n² bất cứ khi k tỉ lệ với n (k = n/3, n/10…); k cỡ nửa n là trường hợp tồi nhất, (n-k+1)(k-1) lớn nhất quanh k ≈ n/2. Chữ "cỡ" nới lỏng, nhưng nên nói đúng ý. Không có nguồn trích; đây là suy luận toán đơn giản, đã khai trong script. |
| 12 | "Cửa sổ trượt mỗi bước 2 phép, không phụ thuộc k: tổng cỡ n." | nhịp 5 | FACT | E1 | P | **m5** | Công thức đã assert: (k-1)+2(n-k) ≤ 2n. "mỗi bước 2 phép" chỉ đúng với các bước **sau** cửa sổ đầu; cửa sổ đầu tốn k-1 phép (có phụ thuộc k). Tổng vẫn cỡ n nên kết luận đúng, và hình ghi "2 phép/bước". Cần thêm "sau cửa sổ đầu" hoặc chấp nhận vì tổng bao trùm. |
| 13 | Bảng (n,k,tính lại,trượt): 1.000·10·8.919·1.989; 1.000·500·249.999·1.499; 100.000·50.000·2.499.999.999·149.999 | nhịp 5 | FACT | E1 | V | — | Tự tính: 991×9=8.919; 9+1.980=1.989; 501×499=249.999; 499+1.000=1.499. Chạy lại `window_demo.py` (rc=0, `diff` với output.txt rỗng). n=10.000/k=5.000: 5.001×4.999=24.999.999, 4.999+10.000=14.999 (có trong research, không lên hình). |
| 14 | Nhãn "số phép cộng/trừ do code đếm" cho hàng n=100.000 | nhịp 1, 5 | FACT | E1 | P | **m1** | `window_demo.py`: với n=100.000 chỉ vế sliding được đếm bằng vòng lặp; vế naive là công thức `(n-k+1)(k-1)` (assert chỉ tự so với chính nó ở hàng này). Công thức được kiểm bằng vòng lặp đếm thật ở n ≤ 10.000 (4 hàng), nên đáng tin; tự tính tay cũng khớp. Nhưng nhãn "do code đếm" cho 2.499.999.999 hơi quá. Đề xuất: "số phép tính theo công thức đã kiểm bằng code đếm ở n nhỏ hơn" hoặc đổi nhãn "do code tính". |
| 15 | "Mảng nhỏ thì chưa thấy lợi: 6 số, cả hai cách đều 8 phép." | nhịp 6 | FACT | E1 | V | — | naive 4×2=8; sliding 2+3×2=8. Hook không hứa "luôn nhanh hơn". |
| 16 | "Dùng được khi cửa sổ là đoạn liên tiếp, độ dài cố định, và giá trị cập nhật được bằng thêm rồi bỏ, như tổng hay trung bình." | nhịp 7 | FACT (suy luận) | E1, S1 | P | **M1** | Xem M1 bên dưới. Phần "tổng" [E1], "trung bình" [S1 chia cho n] đúng; điều kiện "độ dài cố định" đúng cho **cách cộng mới, trừ cũ**; nhưng bị trình bày như điều kiện của "sliding window" nói chung. |
| 17 | "Số âm vẫn ổn." | nhịp 7 | FACT | E1 | V | — | 2.000 ca ngẫu nhiên có số âm khớp; mảng toàn âm → -7 (tự chạy lại). Đúng cho cửa sổ cố định, và VO không nói cho cửa sổ co giãn. |
| 18 | `[5,1,1,1]`, k=3: "max 5 → sau khi 5 rời đi, max mới 1 không suy ra được từ max cũ 5" | nhịp 7 | FACT (suy luận) | E1 | P | **m6** | Cửa sổ `5,1,1` max 5; `1,1,1` max 1 (đã assert). Nhưng một ví dụ chỉ cho thấy max **giảm**, chưa chứng minh "không suy ra được". Phản chứng đầy đủ cần cặp có cùng max cũ 5 và cùng số rời, nhưng max mới khác nhau (vd `[5,1,1,1]` và `[5,4,1,1]`, mới `1` và `4`). Ngoài ra khi số rời đi **không** phải max thì max mới = max(max cũ, số mới), suy ra được. "Không suy ra" chỉ đúng khi số rời đi chính là max, như VO nói. Chấp nhận về nội dung; nên thêm cặp phản chứng hoặc nói "chỉ từ max cũ thì không biết". |
| 19 | "Còn max của cửa sổ thì không: khi số lớn nhất rời đi, bạn không suy ra max mới từ max cũ." | nhịp 7 | FACT | E1 | P | **M1** | Xem M1. |
| 20 | Nhãn "với số thực (float), cộng trừ lặp có thể lệch so với tính lại" | nhịp 7 | FACT | E1 | V | — | Chạy lại: `recompute 0.30000000000000004 | sliding 0.0 | equal: False`. VO không nói; chỉ nhãn nhỏ, "có thể" đủ hedge. Không nói "float không dùng được". Ghi nhãn "ví dụ: [0.1,0.1,0.1,1e16,…]" nếu có chỗ; đừng đưa số vì khó đọc. |
| 21 | Điều kiện ở nhịp 7 không nghe như "theo sách" | nhịp 7 | kiểm nguồn | notes/sources | V | — | VO không có "theo sách/CLRS/định nghĩa". Nhãn trong script thừa nhận "suy luận đã kiểm bằng code, không có nguồn trích". Đạt. Nhưng trên hình, ba dấu `✓` có thể đọc như danh sách "quy định"; thêm nhãn nhỏ "suy luận từ ví dụ, không phải định nghĩa chính thức" thì chặt hơn (nit n2). |
| 22 | "Đừng tính lại phần chung. Chỉ cập nhật phần thay đổi, khi bài toán cho phép." | nhịp 8 | khuyến nghị kỹ thuật | E1, S1 | V | — | Đã khai không phải quy tắc có nguồn. "khi bài toán cho phép" giữ hedge. Không nói "luôn O(n)". |
| 23 | Hook / tiêu đề "tối ưu một bài toán O(n²)" | tiêu đề | FACT | E1 | V | — | Được nhịp 5 chứng minh (O(n²) khi k tỉ lệ n). Với k nhỏ nhịp 5 nói rõ hàng k=10 là ~n·k. Không clickbait. Khuyến nghị nhấn ở caption "với k cỡ nửa n". |
| 24 | Nhãn "ví dụ giả định" suốt video | toàn script | ASSUMPTION | — | V | n2 | Có ở nhịp 1 (VO + nhãn), 2, và nhãn trên hình. Nhịp 3–8 cần chip/nhãn thường trực (script ghi "nhãn trên hình suốt video"); storyboard phải giữ. Nhịp 7 `[5,1,1,1]` và nhịp 6 dùng lại ví dụ nhỏ nên vẫn được che bởi nhãn; không có dữ liệu thật nào. |
| 25 | Không đưa thời gian chạy / benchmark / "nhanh gấp X lần" | toàn script | — | — | V | — | Grep script: không có giây, "nhanh gấp", "theo sách", "phỏng vấn", tên công ty. Thời gian đo ~0,11 s/0,0006 s nằm trong README research, không lên video. |
| 26 | Bảo mật, PII, ẩn danh | toàn script | — | — | V | — | Không có EXPERIENCE, không PII, không nội dung bảo mật. Không có asset bên thứ ba (LICENSES.md trống, chấp nhận khi storyboard chưa chọn asset). |

## Lỗi và đề xuất

### Major
- **M1 — Nhịp 7 (và nhãn nhịp 8): "dùng được khi…" và "max thì không" dễ đọc thành "sliding window không làm được max / chỉ cửa sổ cố định".** Video đặt tên kỹ thuật là "Sliding Window". Bài toán max của cửa sổ trượt là bài kinh điển của chính kỹ thuật này và giải được O(n) bằng cấu trúc khác; cửa sổ co giãn cũng là sliding window. Điều mà script kiểm chứng được (E1) chỉ là: **cách cộng mới, trừ cũ** không áp dụng được cho max. Script tự thừa nhận cả hai điều đó ở "Bỏ khỏi hình/VO" nhưng VO nhịp 7 lại không nêu chủ ngữ, nên người xem hiểu rộng hơn bằng chứng. Phải sửa vì đây là đơn giản hoá thành sai với người biết bài toán.
  - Đề xuất VO nhịp 7 (nguyên văn): "Cách cộng mới, trừ cũ dùng được khi cửa sổ là đoạn liên tiếp, độ dài cố định, và giá trị cập nhật được bằng thêm rồi bỏ, như tổng hay trung bình. Số âm vẫn ổn. Còn max của cửa sổ thì không trừ được: khi số lớn nhất rời đi, bạn không suy ra max mới từ max cũ. Bài đó cần cách khác." Không nêu tên cách, không nêu độ phức tạp (không có nguồn).
  - Đề xuất hình nhịp 7: ba dòng ghi đầu "Cách cộng mới, trừ cũ dùng được khi:". Dòng ✗: "max cửa sổ: không trừ được, cần cách khác".
  - Đề xuất nhịp 8 (nhãn nhỏ): "chỉ đúng khi cửa sổ liên tiếp và giá trị cập nhật được" → "cách này chỉ đúng khi cửa sổ liên tiếp và giá trị cập nhật được bằng thêm rồi bỏ". Tương ứng nhịp 8 VO đã hedge "khi bài toán cho phép", giữ nguyên.
  - Nếu cắt thứ tự mục 3 ("bỏ 'độ dài cố định'") thì càng cần chủ ngữ "cách cộng mới, trừ cũ"; ghi lại ở storyboard.

### Minor
- **m1 — Nhãn "do code đếm" cho hàng n=100.000.** Vế tính lại là công thức đã kiểm bằng đếm thật ở n ≤ 10.000. Đổi nhãn thành "số phép tính theo công thức, đã kiểm bằng code đếm với n nhỏ hơn" hoặc "do code tính". Số vẫn đúng.
- **m2 — Nhãn đơn vị "phép cộng" vs "phép".** Vế trượt gồm cả trừ (149.999 = 99.999 cộng + 50.000 trừ). Nên: VO "gần 2,5 tỉ phép cộng. Cộng số mới, trừ số cũ: chưa tới 150 nghìn phép" hoặc hình "149.999 phép cộng/trừ". Hai vế đều không đếm phép so sánh `max`; ghi trong nhãn "chưa tính phép so sánh". Số vẫn đúng và có lợi cho vế sliding (đếm nhiều hơn).
- **m3 — Nhịp 3 "chung gần hết số".** Đổi: "Nhưng hai cửa sổ kề nhau chung k trừ 1 số." Hoặc "chung phần lớn số, ví dụ này 2 trên 3". Giữ nếu muốn gọn, vì ví dụ đang hiển thị là 2/3 và k lớn thì "gần hết" đúng; không phải lỗi sự thật.
- **m4 — Nhịp 5 "chỉ thành O(n²) khi k cỡ nửa n".** Đổi: "chỉ thành cỡ n² khi k tỉ lệ với n, như k cỡ nửa n ở ví dụ đầu". Giữ "ví dụ đầu" (đã được liệt vào không cắt).
- **m5 — Nhịp 5 "mỗi bước 2 phép".** Đổi: "Cửa sổ trượt: sau cửa sổ đầu, mỗi bước 2 phép, không phụ thuộc k: tổng cỡ n." Hình đã ghi `2 phép/bước`; thêm "sau cửa sổ đầu".
- **m6 — Nhịp 7 ví dụ `[5,1,1,1]`.** Nên thêm phản chứng (cùng max cũ 5, cùng số rời, nhưng max mới 1 hoặc 4: `[5,1,1,1]` vs `[5,4,1,1]`) hoặc nói rõ "chỉ từ max cũ thì không biết". Chưa có trong `window_demo.py` (chỉ assert max(m[1:4])==1 và max(m[0:3])==5); nếu thêm, scriptwriter/researcher chạy lại và lưu output.

### Nit
- **n1** — Dòng "dòng 4" của `sliding` cần thống nhất cách đếm (thân hàm hay cả `def`).
- **n2** — Nhãn "ví dụ giả định" phải ở trên hình suốt video (nhịp 3–8); thêm nhãn "suy luận, không phải định nghĩa chính thức" cho khối điều kiện nhịp 7.

## Soi các điểm được yêu cầu
1. **Làm tròn và nhãn:** "gần 2,5 tỉ" và "chưa tới 150 nghìn" đúng về mặt làm tròn; nhãn đơn vị cần chỉnh (m2).
2. **"Chung gần hết số" với k nhỏ:** không sai ở ví dụ đã chọn, yếu khi k nhỏ (m3).
3. **"Cùng ý" với `moving_average`:** đúng, đã đối chiếu code recipe. Khác biệt (deque, chia n, phần tử đệm 0, chỉ số `a[i-k]`) không làm "cùng ý" sai.
4. **"Mỗi bước 2 phép" và "O(n²) khi k cỡ nửa n":** đúng về kết luận, hơi chặt chưa đủ (m4, m5).
5. **Nhịp 7:** không nghe như "theo sách"; nhưng phạm vi quá rộng so với tên "sliding window" (M1). `[5,1,1,1]` chấp nhận được, có thể tăng độ chặt (m6). Nhãn float đúng.
6. **Nhãn "ví dụ giả định":** có và đủ, cần giữ trên hình suốt video (n2).

## Code
- `research/code/window_demo.py`: `python3 -I`, Python 3.9.6, rc=0, output `diff` với `output.txt` rỗng. 2.000 ca ngẫu nhiên, edge case, float, assert công thức đều đạt.
- `research/code/snippet.py`: in `114 114`, khớp `snippet_output.txt`. ASCII, chạy được. Số lớn trên hình lấy từ `output.txt`, không từ snippet; script khai báo đúng.
- Tự kiểm công thức số học: 50.001×49.999, 49.999+2×50.000, 991×9, 501×499, 5.001×4.999 đều trùng output.
- Chưa đo giọng đọc nên giới hạn 82 s chưa chứng minh được (việc QA/TTS, không thuộc fact-check).

## Bảo mật, PII, ẩn danh
- [x] Không PII, credentials, tên công ty.
- [x] Không EXPERIENCE nên không cần ẩn danh.
- [x] Không nội dung an ninh mạng.

## Delta lần 2 (2026-12-06)
Chỉ kiểm lại phần đã sửa và rà toàn script. Không sửa nội dung.

| Mục | Kiểm | Verdict |
|---|---|---|
| M1 nhịp 7 | VO có chủ ngữ "Cách cộng mới, trừ cũ dùng được khi…"; "max của cửa sổ thì không trừ được… Bài đó cần cách khác", không nêu tên cách hay độ phức tạp, không phủ nhận sliding window nói chung. Hình khớp (dòng đầu, dòng ✗ "cần cách khác"). | Đã đạt |
| m6 cặp phản chứng | Tự tính tay k=3: `[5,1,1,1]`: `5,1,1` max 5 -> `1,1,1` max 1; `[5,4,1,1]`: `5,4,1` max 5 -> `4,1,1` max 4. Cùng max cũ 5, cùng số rời 5, cùng số mới 1, max mới 1 và 4. VO "chỉ từ max cũ thì không biết max mới" đúng. | Đã đạt |
| Nhịp 8 | Nhãn "cách này chỉ đúng khi… bằng thêm rồi bỏ" đúng phạm vi; VO giữ hedge "khi bài toán cho phép". | Đã đạt |
| m1, m2 nhịp 1/5 | Nhãn "tính theo công thức, đã kiểm bằng code"; "phép cộng, trừ"/"cộng/trừ"; "chưa tính phép so sánh max". 2.499.999.999 và 149.999 khớp output. | Đã đạt |
| m3, m4, m5 | "chung k trừ 1 số" đúng; "chỉ thành O(n²) khi k tỉ lệ với n" đúng; "sau cửa sổ đầu, mỗi bước 2 phép" đúng. | Đã đạt |
| Rà toàn script | Không còn câu nào suy ra "sliding window không làm được max" hay "luôn O(n)". Không có số giây, "nhanh gấp", "theo sách", PII. | Đạt |
| Code | Tự chạy `python3 -I window_demo.py`: rc=0, `diff` với `output.txt` rỗng, có dòng mục 7b (`[5,1,1,1] -> 1 | [5,4,1,1] -> 4`). | Đạt |

Minor/nit còn lại (không chặn):
- **r1** Nhãn nhịp 5 "hàng n ≤ 10.000 do code đếm; hàng n = 100.000 tính theo công thức": thực tế ở n=100.000 vế sliding vẫn đếm bằng vòng lặp, chỉ vế tính lại là công thức. Chấp nhận (nhãn thận trọng hơn thực tế, số đúng).
- **r2** Độ dài VO ước 80-86 s chưa đo, có thể vượt trần 82 s: áp dụng "Thứ tự cắt" sau khi có `vo.json`. Khi cắt mục 3 ("độ dài cố định") giữ chủ ngữ "cách cộng mới, trừ cũ" trên hình.
- **r3** Dòng "Sửa sau FAIL" cuối script còn ghi "chưa chạy lại / gate pending"; nên cập nhật khi có dịp (không ảnh hưởng nội dung video).
- **r4** Storyboard giữ chip "ví dụ giả định" nhịp 3-8 và nhãn "suy luận, không phải định nghĩa chính thức" nhịp 7.

## Delta chữ trên hình (phim marker-paper, 2026-12-06)
Nguồn kiểm: `storyboard.md` (bảng "Chữ trên màn hình"), `video/onscreen.json`, mọi chuỗi trong `video/film.js`, chạy lại `python3 -I window_demo.py` (diff `output.txt` rỗng) và `snippet.py` (`114 114`). Không sửa video.

| Mục | Kiểm | Verdict |
|---|---|---|
| 7b `max mới là 1` / `max mới là 4` | Tự tính k=3: `[5,1,1,1]` -> bỏ 5, cửa sổ mới `[1,1,1]` max 1; `[5,4,1,1]` -> `[4,1,1]` max 4. Khớp dòng 7b `output.txt` và `onscreen.json` (`newmax` [1,4]). Hình: khung liền ô 0-2, khung nét đứt ô 1-3, đúng cửa sổ cũ/mới. | Đạt |
| 7b bỏ "nhưng" | Ý phản chứng còn nguyên: ba "cùng ..." rồi hai nhãn đỏ khác nhau dưới hai mảng. Mất chút nối tương phản bằng chữ. | Đạt (nit d1) |
| 7b `cùng max cũ 5, cùng số rời đi 5, / cùng số mới 1` | Khớp script và output. | Đạt |
| 8 dải 8 ô, hai khung 5 ô lệch 2 ô | Phần chung = ô 2-4 (3 ô), vạch gạch đúng 3 ô đó. Không chữ, không khẳng định số. | Đạt |
| 1 thanh đỏ một chấm | Tỉ lệ thật 149.999 / 2.499.999.999 = 6,0e-5, tức ≈ 0,04 px trên thanh 680 px. Hình dùng chấm bán kính 9 px, ghi rõ ở storyboard là nét chấm nhỏ nhất. Không có chữ nào hứa "đúng tỉ lệ". Chấm to hơn tỉ lệ thật, nhưng chiều đúng "nhỏ hơn hẳn". | Đạt (nit d2) |
| 5 bảng | Tiêu đề `n`, `k`, `tính lại`, `cửa sổ trượt`; ba hàng khớp `output.txt` (8.919/1.989, 249.999/1.499, 2.499.999.999/149.999). Còn `không phải thời gian chạy`, `(sau cửa sổ đầu: 2 phép/bước)`. | Đạt |
| 4 code | `onscreen.json` = đúng `snippet.py` dòng 7-13 (kiểm bằng script, nbsp đổi thành cách), 7 dòng chỉ `sliding`; vòng đỏ ở dòng `s += a[i] - a[i - k]` (chỉ số 4). Không hiện `naive`. Chạy được. | Đạt |
| 8 chốt hai dòng | `Đừng tính lại phần chung` / `chỉ cập nhật phần thay đổi`, bỏ dấu "·": nghĩa không đổi; kèm nhãn "chỉ đúng khi ... thêm rồi bỏ". | Đạt |
| Rà chữ khác | Mọi chuỗi trong `film.js` khớp script. Không có "luôn nhanh hơn", "nhanh gấp", benchmark, giây. Chip "ví dụ giả định" ở tờ 2-8, nhãn ở tờ 1. Outro cố định. | Đạt |

Nit không chặn: d1 có thể thêm "nhưng" nhỏ trước hai nhãn đỏ nếu còn chỗ (không bắt buộc). d2 cân nhắc ghi "không vẽ đúng tỉ lệ" cạnh chấm (không bắt buộc).
Kết luận delta: PASS, không blocker/major. `gates.fact_check` giữ `passed`.
