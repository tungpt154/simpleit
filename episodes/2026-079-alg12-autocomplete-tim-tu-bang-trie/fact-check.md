# Fact-check — 2026-079-alg12-autocomplete-tim-tu-bang-trie

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 8 minor, 1 nit). Minor nên sửa trước storyboard; không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (PDF slide Sedgewick & Wayne 5.2, tải vào thư mục riêng, trích bằng `pdftotext`: slide 7, 15, 16, 18, 43, 44), S4 (docs Python `bisect`, `bisect_left`). S2, S3 không dùng làm căn cứ cho khẳng định nào trong script nên không mở lại. Slide 8-12, 38-42 chỉ đối chiếu qua mô tả của researcher cho các câu phụ (cờ kết thúc từ, thứ tự); các câu đó đã được E1 (assert) chứng minh độc lập.

V = verified, P = partially, U = unsupported, W = wrong.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Gõ car, ra car, card, care, cart. 8 từ này là dữ liệu giả định." / `['car','card','care','cart']` | nhịp 1 | FACT + ASSUMPTION | E1 | V | — | Chạy lại: khớp. Nhãn "giả định" có trên VO và hình. |
| 2 | "Cách đơn giản là kiểm từng từ trong danh sách." / `[w for w in words if w.startswith(prefix)]` | nhịp 2 | FACT | E1 | V | — | Khớp dòng 56-57. Không nói tốc độ. |
| 3 | "Trie đi thẳng tới nhánh của tiền tố." | nhịp 2 | FACT | S1 sl.44, E1 | V | nit n1 | Xem n1 (đối chiếu bisect). |
| 4 | "Trie, từ retrieval, đọc là try." | nhịp 3 | FACT | S1 sl.7 | V | — | Slide 7: `Tries. [from retrieval, but pronounced "try"]`. Khớp nguyên văn. |
| 5 | "Mỗi cạnh là một ký tự, các từ chung phần đầu dùng chung đường đi." | nhịp 3 | FACT | S1 sl.7, 15, 18; E1 | P | **minor m1** | Slide 7: "Store characters in nodes (not keys)"; slide 15: ký tự "implicitly defined by link index". "Cạnh = ký tự" là cách vẽ/diễn đạt chuẩn, và đúng trong demo (mỗi key của dict là một cạnh). "Dùng chung đường đi" có ở slide 18 ("share common prefixes") và E1 (13 < 27). Chỉ chênh về cách vẽ so với sách. Xem m1. |
| 6 | "8 từ, 27 ký tự, chỉ 13 node, tính cả gốc." | nhịp 3 | FACT | E1 | V | — | Tự đếm tay: 3+4+4+4+3+2+3+4 = 27; node = gốc + 7 (nhánh c: c, ca, car, card, care, cart, cat) + 5 (nhánh d: d, do, dog, don, done) = 13. Chạy lại: khớp. "Tính cả gốc" bắt buộc giữ (đúng như script). |
| 7 | "Tìm car: đi theo từng ký tự, đúng 3 bước." / `c` 1 · `a` 2 · `r` 3 | nhịp 4 | FACT | S1 sl.18, E1 | V | — | `steps == len(prefix)`; chạy lại 1,2,3,4. "Bước" ở đây = một cạnh đi qua. |
| 8 | "...không phụ thuộc số từ trong cây." | nhịp 4 | FACT (suy từ thuật toán) | E1 | P | **minor m2** | Soi điểm (2). Đúng cho **số cạnh phải đi**: vòng lặp chạy `len(prefix)` lần, tôi chạy thêm trie 200.000 từ `car*` (578.609 node): `car` vẫn 3 bước. Nhưng "bước" không đồng nghĩa "thời gian": mỗi bước là một tra cứu dict (trung bình O(1), nhưng là kết quả của hash, không phải đảm bảo tuyệt đối) và slide 18 chỉ nói "examine all L characters". Không sai, nhưng cần dùng đúng chữ "bước = cạnh". Hình có dòng "số bước = độ dài tiền tố": giữ. Xem m2. |
| 9 | "Gõ cx thì dừng sau 1 bước: không có đường, không có gợi ý." / `cx → []` | nhịp 4 | FACT | S1 sl.8-11 (null link = miss), E1 | V | — | Chạy lại: `find_prefix_node('cx')` → `(None, 1)`, `autocomplete('cx')` → `[]`. |
| 10 | "duyệt cây con bên dưới, ra car, card, care, cart theo thứ tự chữ cái." | nhịp 5 | FACT | S1 sl.44, E1 | V | — | Slide 44: `Node x = get(root, prefix, 0); collect(x, prefix, queue)` = "find subtrie for all keys beginning with sh" rồi "collect keys in that subtrie". Code dùng `sorted(n.children)`: thứ tự chữ cái đúng. VO không nói thứ tự này là phổ biến. |
| 11 | "Chỉ bước tìm node tốn theo độ dài tiền tố; liệt kê tốn theo số node phải duyệt" | nhịp 5 | FACT (suy luận từ thuật toán, có khai) | S1 sl.18, 44; E1 | P | **minor m3** | Soi điểm (1). Phân tách hai pha là **đúng** với thuật toán trong slide 44 và code (`find_prefix_node` chạy `len(prefix)` lần; `collect` thăm mọi node cây con). Không có Big-O nguyên văn trong nguồn, và script đã khai rõ "suy luận từ thuật toán". Không nói quá nguồn vì không dùng ký hiệu O(...). Hai chỗ mềm: (a) "tốn theo số node phải duyệt" bỏ qua `sorted()` ở mỗi node và việc nối chuỗi `acc + ch` (chi phí thực tế hơi cao hơn tuyến tính theo node); ở mức kể chuyện chấp nhận được, nhưng "theo" nên hiểu là "tăng theo", không phải "bằng". (b) Gắn nhãn "FACT [S1 slide 44]" cho cả câu dễ làm người đọc nghĩ slide nói chi phí; slide chỉ nói các bước. Giữ nhãn "suy luận từ thuật toán" trên hình hoặc SourceTag. Xem m3. |
| 12 | "tiền tố ngắn như c kéo cả cây con lớn." / "tiền tố `c` → cả cây con dưới `c`" | nhịp 5 | FACT (khái quát từ một ví dụ) | E1 | P | **minor m4** | Trong demo: cây con dưới `c` có 7 node trên 13 (5 từ trên 8), dưới `car` 4 node: đúng. Nhưng "tiền tố ngắn kéo cây con lớn" là xu hướng, không phải quy luật (tiền tố ngắn hiếm gặp vẫn dẫn tới cây con nhỏ). Chữ "như c" ràng buộc vào ví dụ nên chấp nhận; nên thêm "thường" hoặc "trong ví dụ này". Xem m4. |
| 13 | "ca không phải từ trong danh sách, mà vẫn có gợi ý." / `ca → [car, card, care, cart, cat]`, `is_word=False` | nhịp 6 | FACT | E1 | V | — | Assert trong code; chạy lại khớp. |
| 14 | "car vừa là từ, vừa là tiền tố của card, care, cart, nên cần cờ kết thúc từ." | nhịp 6 | FACT | S1 sl.8-11, E1 | V | — | `car.is_word == True` và có node con. "Cờ kết thúc từ" = `is_word`; sách dùng value khác null (khác tên, cùng vai trò), hình ghi `is_word` nên không sai. |
| 15 | "Cái giá là bộ nhớ: trong demo, mỗi node là một dict." | nhịp 7 | FACT | E1, S1 sl.15-16, 18 | P | **minor m5** | Soi điểm (4). Mô tả đúng code (`self.children = {}`). Khác với R-way trie của sách (mảng R link, R = 256; slide 15-16) và "wastes space" ở slide 18 do **R null link ở mỗi node**, một cơ chế khác với dict. Script không nhập nhằng hai thứ (nhãn "demo dùng dict mỗi node, không phải cài đặt chuẩn"), nhưng (a) "không phải cài đặt chuẩn" gây hiểu lầm nhẹ vì trie bằng dict cũng là cài đặt rất thông dụng; chính xác hơn: "khác cài đặt mảng R link trong sách"; (b) trên hình chỉ có số node, không có số byte, mà 8509 node < 10000 ký tự, nên bằng chứng trên hình chưa thể hiện "giá" mà chỉ thể hiện mức chia sẻ. "Giá" ở đây là chi phí mỗi node (một object + một dict), điều chỉ được nói bằng lời, không đo (đúng vì `getsizeof` bị loại). Chấp nhận được nhưng nên chỉnh. Xem m5. |
| 16 | "26 từ chung tiền tố pre, 104 ký tự, chỉ 30 node." | nhịp 7 | FACT | E1 | V | — | `shared`: `"pre"+a..z`: 26 × 4 = 104 ký tự; node = 1 + 3 + 26 = 30 (assert). Chạy lại khớp. |
| 17 | "1000 từ ngẫu nhiên 10 chữ cái, ra 8509 node" / 10000 ký tự | nhịp 7 | FACT | E1 | V | — | Chạy lại: 1000 từ, 10000 ký tự, 8509 node (seed 7, a-z). Tôi đếm thêm tiền tố khác nhau: độ dài 1 → 26, 2 → 515, 3 → 969, 4 → 998. Tức chỉ hai-ba tầng đầu có chia sẻ. |
| 18 | "vì ít chia sẻ" | nhịp 7 | FACT (diễn giải) | S1 sl.18, E1 | V (có điều kiện) | **minor m6** | Soi điểm (3). Diễn giải **đúng**: số node = số tiền tố khác nhau của mọi từ; 8509/10000 = 85% vì từ ngẫu nhiên hầu như không trùng tiền tố sau tầng 2-3 (số liệu trên). Nhưng đây là so sánh hai tập khác kích thước, nên chỉ có **tỉ lệ** node/ký tự (30/104 ≈ 29% so với 8509/10000 ≈ 85%) mới so được; nếu hình/VO để người xem so thẳng "30 với 8509" sẽ hiểu nhầm là trie tốn nhiều node hơn nhiều lần vì dữ liệu lớn hơn. Slide 18 viết "sublinear space possible if many short strings share common prefixes": ý đúng hướng nhưng nói về mảng R link. Xem m6. |
| 19 | "Trie không phải cách duy nhất: danh sách sắp xếp kèm bisect cho cùng kết quả trên 9 tiền tố thử." / `trie == quét == bisect` | nhịp 8 | FACT | S4, E1 | P | **minor m7** | Soi điểm (5). Đúng và đã rào ("trên 9 tiền tố thử", không nói nhanh/chậm). Chạy lại: `random check ... for 9 prefixes; words: 973 nodes: 1548 chars: 6133`, assert qua. Hai điểm: (a) 973 từ không phải 1000: sinh 2000 mẫu rồi bỏ trùng; chữ "973 từ ngẫu nhiên, seed 12" đúng nhưng alphabet chỉ gồm `a`, `b`, `c`, độ dài 1-8 (tôi kiểm: `set` ký tự = {a, b, c}), và 9 tiền tố gồm `""` (khớp cả 973) và `zzz` (0 kết quả); nên đây là kiểm thử nhỏ, không phải chứng minh tương đương. Ký hiệu `trie == quét == bisect` trên hình dễ đọc thành đẳng thức tổng quát. (b) S4 (hạng A) chỉ chứng minh `bisect_left` là điểm chèn bên trái; việc "tiền tố nằm liền nhau trong danh sách đã sắp xếp" là suy luận đúng của code, được E1 kiểm. Không có `key=` (3.10+), không dùng: đúng. Xem m7. |
| 20 | "Trie cũng không xếp hạng gợi ý; thứ tự ở đây chỉ là chữ cái." | nhịp 8 | FACT (hạn chế phạm vi) | E1 | P | **minor m8** | Vế sau đúng (E1). Vế trước đọc như khẳng định chung về trie: có các biến thể lưu điểm/trọng số, nên câu "trie không xếp hạng" là quá rộng và không có nguồn; "cũng" làm nó nghe như thuộc tính của trie. Nên hạn định vào demo. Xem m8. |
| 21 | "Thực tế còn xếp hạng, tập này không đi sâu." | nhịp 9 | FACT (không nguồn, không số liệu) | — (sources: "không có nguồn đọc được") | P | **minor m8** | Là câu hạn chế phạm vi, không nêu sản phẩm/cách làm/số liệu, hợp lý với kiến thức chung, nhưng sources.md thừa nhận không có nguồn A/B. Không gây hiểu lầm; gộp vào m8. |
| 22 | "trie đi theo tiền tố tới đúng nhánh rồi liệt kê, đổi lại bằng bộ nhớ." | nhịp 9 | FACT | S1, E1 | V (kèm m5) | — | Khớp nội dung nhịp 3-7. Dòng lớn "đổi lại bằng node" nhất quán. Chữ "đổi lại" ngụ ý trade-off, không nói trie tốt hơn mọi cách. |
| 23 | "Demo dùng ASCII · dữ liệu giả định · không nêu sản phẩm cụ thể" | nhịp 9 | ASSUMPTION | E1 | V | — | Đúng: demo chỉ ASCII; chưa có câu nào về tiếng Việt có dấu. |
| 24 | Tiêu đề / hook "Autocomplete tìm từ nhanh bằng cách nào?" | tiêu đề, nhịp 1 | FACT (hook) | E1 | V | nit n1 | Xem mục Hook. |
| 25 | Số trên hình: 8 / 27 / 13 / 3 / 1 / 26 / 104 / 30 / 1000 / 10000 / 8509 / 9 / 973 | on-screen | FACT | E1 | V | — | Mọi số đã đối chiếu `output.txt` và chạy lại: khớp. Không có số nào ngoài E1. |
| 26 | Khối code A-E "trích nguyên văn" từ `trie_demo.py` (dòng 56-57, 20-27, 29-38, 40-53, 60-66, 69) | mục Code | code | E1 | V | — | `sed -n` các dải dòng: khớp từng ký tự với khối trong script. Docstring của khối C nằm trong trích dẫn (nếu giảm hình thì cắt khối, đừng sửa). |
| 27 | Không có OPINION / EXPERIENCE / UNVERIFIED | toàn script | — | — | V | — | Đúng: không câu nào là ý kiến cá nhân; khuyến nghị duy nhất ("chưa gồm xếp hạng") là hạn định phạm vi. |

## Soi các điểm được yêu cầu

1. **Nhịp 5, chi phí tìm vs liệt kê.** Không nói quá nguồn: không dùng Big-O, tách hai pha khớp slide 44 (`get` rồi `collect keys in that subtrie`) và code. Đã khai là suy luận. Chỉ nên làm mềm "tốn theo" thành "tăng theo" và giữ nhãn "suy luận từ thuật toán" gần câu này (m3, m4).
2. **Nhịp 4 "đúng 3 bước, không phụ thuộc số từ".** Đúng về số cạnh (kiểm bằng trie 578.609 node vẫn 3 bước). Không được hiểu thành thời gian cố định tuyệt đối; hình "số bước = độ dài tiền tố" đủ (m2).
3. **Nhịp 7 "vì ít chia sẻ".** Diễn giải đúng, có số đếm tiền tố khác nhau chứng minh. Cần giữ so sánh theo tỉ lệ node/ký tự, không để người xem so 30 với 8509 (m6).
4. **Demo dict ≠ R-way array.** Đã tách đúng ("trong demo, mỗi node là một dict"). Cần sửa nhãn "không phải cài đặt chuẩn" (m5). Không cặp "wastes space" của slide 18 (R null link) vào demo dict.
5. **Nhịp 8 bisect 9 tiền tố, 973 từ, seed 12.** Số đúng; không nói nhanh/chậm; đã rào "trên 9 tiền tố thử". Cần tránh dấu `==` như đẳng thức tổng quát và nêu alphabet a-b-c nhỏ nếu hình ghi "ngẫu nhiên" (m7).
6. **"Retrieval, đọc là try."** Verified, slide 7 nguyên văn.
7. **Câu ngầm cấm.** Grep script: không có "nhanh hơn hash", "chỉ trie", Google/Facebook/điện thoại, sản phẩm nào dùng trie. Hash table không được nhắc. Câu nhịp 2 ("Cách đơn giản... Trie đi thẳng tới nhánh") đối lập quét với trie, không nói trie là cách duy nhất; nhịp 8 bù lại bằng bisect (n1). Slide 43 (autocomplete trong điện thoại/search bar) không được dùng.

## Đơn giản hoá

- "Bước" = cạnh, không phải thời gian: chấp nhận khi hình giữ "số bước = độ dài tiền tố" (m2).
- "Liệt kê tốn theo số node": bỏ `sorted()` và nối chuỗi: chấp nhận ở mức kể chuyện, không nói "O(số node)" (m3).
- "Cạnh là ký tự" thay vì "ký tự ngầm định theo chỉ số link": chấp nhận, đúng với demo dict.
- Bỏ Unicode/tiếng Việt có dấu: có nhãn "demo dùng ASCII" ở nhịp 9; không đơn giản hoá thành sai.

## Code

- File: `research/code/trie_demo.py`, `output.txt` · Môi trường: Python 3.9.6, macOS arm64, `python3 -I` · chạy lại 2026-12-06.
- rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng (SAME).
- Kiểm thêm (tự viết, không lưu vào episode): `autocomplete('cx')` = `[]`, 1 bước; cây con `c` = 7 node, `car` = 4 node; trie 200.000 từ `car*` vẫn 3 bước tới `car`; số tiền tố khác nhau theo độ dài (seed 7): 26 / 515 / 969 / 998; tập bisect: 973 từ, alphabet {a, b, c}, số kết quả theo 9 tiền tố `336, 114, 44, 100, 31, 33, 12, 0, 973`.
- Khối code trên hình khớp từng dòng với file; chạy được; ASCII.
- Khớp lời nói: có. `research/code/unicode_note_output.txt` không dùng trong script (đúng).

## Hook & tiêu đề

- Được nội dung chứng minh: **có, ở mức đã hứa.** Hook #1 hiện đủ 8 từ và kết quả trên frame đầu; nhịp 3-5 trả lời "cách nào" (đi theo tiền tố tới nhánh rồi liệt kê). "Nhanh" được thể hiện bằng **số bước tìm node = độ dài tiền tố**, không bằng benchmark; không có so sánh tốc độ với quét hay bisect (và script không nói có). Nhịp 8 chặn hiểu nhầm "nhanh hơn mọi cách".
- **nit n1:** câu hook "Làm sao tìm nhanh mà không xét từng từ?" cộng với nhịp 2 ("Trie đi thẳng tới nhánh") có thể gợi ý chỉ trie tránh được quét từng từ; bisect (nhịp 8) cũng không xét từng từ. Nhịp 8 đã nói "không phải cách duy nhất", nên chỉ là nit; không cần sửa nếu nhịp 8 không bị cắt (nhịp 8 nằm trong danh sách "không cắt").

## Bảo mật, PII, ẩn danh

- [x] Không PII, không credentials, không tên công ty/sản phẩm/người.
- [x] Ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Bảo mật: không áp dụng (không có nội dung an ninh mạng).
- [x] Dữ liệu từ đều giả định, có nhãn.

## Lỗi và đề xuất (nguyên văn thay thế; scriptwriter quyết định)

### Minor
- **m1 — Nhịp 3 "Mỗi cạnh là một ký tự".** Có thể giữ. Nếu muốn khớp sách hơn: SourceTag "Sedgewick & Wayne, *Algorithms* 4th ed. (khái niệm trie)", và hình vẽ cạnh ghi ký tự, không phải node. Không bắt buộc.
- **m2 — Nhịp 4.** Đề xuất VO: "Tìm car: đi theo từng ký tự, đúng 3 bước, số bước chỉ theo độ dài tiền tố, không theo số từ trong cây." Hoặc giữ nguyên VO và bảo đảm dòng phụ "số bước = độ dài tiền tố" luôn hiện.
- **m3 — Nhịp 5.** Đề xuất VO: "...Chỉ bước tìm node tăng theo độ dài tiền tố; bước liệt kê tăng theo số node phải duyệt, nên..." và SourceTag/nhãn: "suy luận từ thuật toán, không phải kết luận của sách". Không thêm ký hiệu O(...).
- **m4 — Nhịp 5, "tiền tố ngắn như c kéo cả cây con lớn".** Đề xuất: "tiền tố ngắn như c thường kéo cả cây con lớn" hoặc "trong ví dụ này, c kéo cả cây con lớn" (cây con dưới `c`: 7/13 node).
- **m5 — Nhịp 7, nhãn "demo dùng dict mỗi node, không phải cài đặt chuẩn".** Đề xuất: "demo dùng dict mỗi node; sách dùng mảng R link". VO: "Cái giá là bộ nhớ: mỗi node là một đối tượng riêng; trong demo, một dict." Không thêm số byte.
- **m6 — Nhịp 7.** Đề xuất thêm trên hình hai tỉ lệ cạnh số: `30 node / 104 ký tự` và `8509 node / 10000 ký tự`; VO: "...1000 từ ngẫu nhiên 10 chữ cái ra 8509 node, gần bằng số ký tự, vì ít chia sẻ."
- **m7 — Nhịp 8.** Đề xuất thay `trie == quét == bisect` bằng "cùng kết quả trên 9 tiền tố thử"; nhãn dữ liệu: "973 từ giả định (chỉ chữ a, b, c, độ dài 1-8, seed 12)". VO giữ nguyên.
- **m8 — Nhịp 8 và 9, xếp hạng.** Đề xuất nhịp 8: "Demo này không xếp hạng gợi ý; thứ tự ở đây chỉ là chữ cái." Nhịp 9: "Một hệ thống thật thường còn thêm bước xếp hạng; tập này không đi sâu." hoặc: "Tập này chưa gồm xếp hạng." (an toàn nhất vì không cần nguồn).

### Nit
- **n1 — Hook/nhịp 2.** Xem mục Hook; không cần sửa nếu giữ nhịp 8.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (m1-m8; m1 tuỳ chọn) · Nit: 1

## Delta sau gate
Ngày 2026-12-06. Chỉ làm rõ/làm mềm, không thêm khẳng định mới; gate vẫn `passed`. Sửa trong `script.vi.md` (và `pronunciation.tsv`).

- **m3 (nhịp 5, VO):** "Chỉ bước tìm node tốn theo độ dài tiền tố; liệt kê tốn theo số node phải duyệt" → "Chỉ bước tìm node tăng theo độ dài tiền tố; bước liệt kê tăng theo số node phải duyệt". Hình: hai nhãn "tốn theo" → "tăng theo"; thêm nhãn cố định "suy luận từ thuật toán, không phải kết luận của sách".
- **m4 (nhịp 5, VO):** "tiền tố ngắn như c kéo cả cây con lớn" → "tiền tố ngắn như c thường kéo cả cây con lớn". Hình: dòng phụ → "trong ví dụ này, tiền tố `c` → cây con 7/13 node".
- **m2 (nhịp 4):** VO giữ nguyên; dòng phụ trên hình thành "luôn hiện": "số bước (số cạnh đi qua) = độ dài tiền tố; bước không phải thời gian".
- **m6 (nhịp 7):** VO giữ nguyên; hình thêm hai tỉ lệ `30 node / 104 ký tự` và `8509 node / 10000 ký tự`, ghi chú không so thẳng 30 với 8509.
- **m5 (nhịp 7):** nhãn "demo dùng dict mỗi node, không phải cài đặt chuẩn" → "demo dùng dict mỗi node; sách dùng mảng R link". VO giữ "trong demo, mỗi node là một dict".
- **m7 (nhịp 8, hình):** bỏ `trie == quét == bisect`; thay bằng "trie, quét, bisect: cùng kết quả trên 9 tiền tố thử"; thêm nhãn dữ liệu "973 từ giả định (chỉ chữ a, b, c, độ dài 1-8, seed 12)". VO giữ.
- **m8 (nhịp 8, VO):** "Trie cũng không xếp hạng gợi ý; thứ tự ở đây chỉ là chữ cái." → "Demo này chưa gồm xếp hạng; thứ tự ở đây chỉ là chữ cái." Nhãn hình thêm "demo này chưa gồm xếp hạng".
- **m8 (nhịp 9, VO):** "Thực tế còn xếp hạng, tập này không đi sâu." → "Demo này chưa gồm xếp hạng."
- **m1, n1:** giữ nguyên (m1 tuỳ chọn, n1 không cần sửa vì nhịp 8 còn).
- **Mục "Thứ tự cắt":** bỏ mục cũ "bỏ 'tập này không đi sâu'" (câu đã bị thay); thêm mục 4 (nhịp 3 bỏ câu retrieval/try) và mục 5 (nhịp 6 rút danh sách card, care, cart); cập nhật danh sách "Không cắt".
- **Ghi chú cho fact-checker / số từ:** cập nhật theo các câu trên (≈ 267 từ, giảm khoảng 1 từ).
- **pronunciation.tsv:** khoá "như c kéo" → "như c thường kéo" (tts "như xê thường kéo"), vẫn `ear?`.

## Delta chữ trên hình (2026-12-06, video đã dựng, style blueprint)

Phạm vi: mọi chuỗi vẽ trong `video/film.js`, `video/onscreen.json`, bảng "Chữ trên màn hình" của `storyboard.md`; frame trích từ `video/out/video.mp4` (19.6 s, 25.6 s, 56.5 s, 62.5 s, 72.95 s). Chạy lại `python3 -I research/code/trie_demo.py`: `diff` với `output.txt` rỗng (SAME), `ALL ASSERTS PASSED`. Kết quả: **0 blocker, 0 major, 0 minor mới, 3 nit.** Gate giữ `passed`.

| # | Chữ/hình | Thời điểm | Verdict | Ghi chú |
|---|---|---|---|---|
| D1 | `FIG. 1` … `FIG. 7` | từng tờ (Fig.3 giữ qua nhịp 3-6) | V | Số bản vẽ, đúng thứ tự 1-7 (film.js: stageA..stageG), không mang số liệu/khẳng định. |
| D2 | nhãn `gốc` | ~19.17-19.94 s (hiện từ `b3_tinh`+0.05 = 19.17 s, tắt ở 19.94-20.24 s) | V | Có vẽ (film.js dòng 222; thấy ở frame 19.6 s, nằm cạnh node gốc trên cùng). Khớp lời "tính cả gốc" (words.json: "tính" 19.12 s). Node gốc có thật: 13 node = gốc + 12 (assert trong code). |
| D3 | nhãn `x` ở nhánh không tồn tại | ~24.34-26.6 s (nhịp 4, từ `b4_go`+0.6; tắt `b4_dung2`+1.5..1.9) | V | Nét đứt + gạch chéo ra từ node `c`, nhãn `x`: đúng `cx`, `find_prefix_node('cx')` = `(None, 1)`; không thêm từ/nhánh thật. Nhãn nằm cạnh dấu gạch chéo, nhánh đứt không đếm vào 13 node. |
| D4 | Cây 13 node | 10.84-45.98 s | V | Tự dựng lại trie từ `WORDS`: tập tên node trong `onscreen.json` == tập node của code (13). Nhánh/nhãn cạnh: root→c,d; c→a; a→r,t; r→d,e,t; d→o; o→g,n; n→e. Chỉ có car, card, care, cart, cat, do, dog, done; không từ lạ. Node `is_word` = đúng 8 từ (`don` không đánh dấu). Vùng cây con: `c` 7, `car` 4, `ca` 6 node, khớp tính lại. |
| D5 | `hai tập khác cỡ, so theo tỉ lệ` | ~56.5-57.4 s (từ `b7_8509`+1.2 = 56.48 s) | V | Chỉ diễn đạt cảnh báo; hai tỉ lệ `30 node / 104 ký tự` (28,8%) và `8509 node / 10000 ký tự` (85,1%) khớp output.txt; không benchmark, không nói "tốn X lần". |
| D6 | `danh sách sắp xếp` | 59.86-60.9 s | V | Mô tả đúng đầu vào của `autocomplete_bisect(sorted_words, ...)`; dải 24 ô không chữ, ghi minh hoạ trong storyboard (không phải 973). |
| D7 | `bisect_left` | ~60.96 s | V | Đúng tên hàm `bisect.bisect_left` (S4), đúng nghĩa với code E (điểm chèn bên trái, rồi đi tới khi hết tiền tố). Mũi tên chỉ đầu đoạn liền nhau: hợp. |
| D8 | dấu đóng đỏ `CHƯA GỒM XẾP HẠNG` | 72.8 s (rơi đúng "hạng.") | V | Khớp phạm vi script (nhịp 8-9 "Demo này chưa gồm xếp hạng"); hạn định vào demo, không khẳng định gì về trie hay sản phẩm thật. |
| D9 | Code hiển thị A-E | nhịp 2-8 | V | `onscreen.json`: `raw` == dòng 56-57, 20-27, 29-38, 40-53, 60-66 của `trie_demo.py` từng ký tự (True cả 5 khối). Hàng xuống dòng (cỡ 24 px, ngắt ở 48 ký tự) ghép lại == `raw` sau chuẩn hoá khoảng trắng; không đổi/thêm/bớt ký tự. Khoảng trắng đầu dòng chung bị cắt khi hiển thị, thụt tương đối giữ. |
| D10 | Độ phức tạp: `số bước (số cạnh đi qua) = độ dài tiền tố; bước không phải thời gian`; `tìm node: tăng theo độ dài tiền tố`; `liệt kê: tăng theo số node cây con`; `suy luận từ thuật toán, không phải kết luận của sách` | 19.94+ s; ~27.5-38 s | V | Khớp script (delta m2, m3), không ký hiệu O(...), không "luôn nhanh hơn". Frame 25.6 s thấy dòng này. |
| D11 | `trong ví dụ này, tiền tố c → cây con 7/13 node` | ~34-38 s | V | 7/13 tính lại đúng. |
| D12 | `ca → [...cat]`, `node ca: is_word = False`, `car: is_word = True và còn node con` | 38.94-45.98 s | V | Khớp assert. |
| D13 | `26 từ pre+a..z`, `1000 từ ngẫu nhiên 10 chữ cái`, `104`, `10000`, `30`, `8509`, trích slide 18 | 46.28-58 s | V | Số khớp output.txt. Trích dẫn "sublinear space possible if many short strings share common prefixes" khớp S1 slide 18 (sources.md). |
| D14 | `trie`/`quét`/`bisect` 9 dấu tick; `cùng kết quả trên 9 tiền tố thử`; `973 từ giả định (chỉ chữ a, b, c, độ dài 1-8, seed 12)` | 61-66 s | V | Khớp output.txt (9 tiền tố, 973 từ); không có `==`. |
| D15 | Mọi chữ còn lại (tiêu đề, ô gõ, kết quả hook, lưới 8 từ, `chạy thử Python 3.9.6`, SourceTag Sedgewick & Wayne, takeaway, `Demo dùng ASCII...`, outro, NOTE phụ đề) | cả phim | V | Khớp script/delta; không tên sản phẩm/công ty, không số ngoài E1. |

### Nit (không chặn, không bắt buộc sửa)
- **n2:** trích slide 18 ở 46-58 s nói về mảng R link; hình ngay trên đã ghi `sách dùng mảng R link` nên không gây hiểu nhầm. Giữ.
- **n3:** dải 24 ô ở nhịp 8 là minh hoạ (số ô và độ dài đoạn khớp không phải dữ liệu thật); storyboard đã ghi. Nếu muốn chặt hơn thêm nhãn "minh hoạ", không bắt buộc.
- **n4:** frame 73.6 s chỉ có "Mọi từ..." và FIG. 7 đang viết dở (hiệu ứng chuyển cảnh), không phải lỗi nội dung.

### Kết luận delta
Không có chữ/hình nào bịa số liệu hoặc sản phẩm thật; nhãn `gốc` có hiện và khớp "tính cả gốc"; `x` đúng nhánh `cx`; cây đúng 13 node/8 từ. `gates.fact_check` giữ **passed**.
