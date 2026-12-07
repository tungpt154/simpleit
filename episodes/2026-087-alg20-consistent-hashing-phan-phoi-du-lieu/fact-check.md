# Fact-check — 2026-087-alg20-consistent-hashing-phan-phoi-du-lieu

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **failed** (0 blocker, **1 major**, 5 minor, 2 nit). Sửa M1 rồi kiểm lại; các số liệu và nguồn còn lại đều khớp.

Nguồn đã **tự mở lại** ngày 2026-12-06 (tải vào thư mục riêng, trích bằng `python3 -I` / `pdftotext`): S1 Azure Sharding pattern (HTML), S2 Karger 1997 (§4, Thm 4.4 proof), S3 Chord (§4.1, §4.2/Thm 1, §6.2), S4 Dynamo (§4.2). Code chạy lại: `snippet.py` và `consistent_hash_demo.py` (Python 3.9.6, `-I`): rc 0, `ALL ASSERTS PASSED`; `snippet.py` khớp `snippet_output.txt` từng ký tự; `consistent_hash_demo.py` khớp `output.txt` (chỉ khác 2 dòng header timestamp/phiên bản).

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Nhịp | Loại | Nguồn | Verdict | Mức | Ghi chú / đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | `mod N : 7955 / 10000`, `ring  : 2049 / 10000` | 1, hình | FACT | E1 | V | — | Khớp `snippet_output.txt` và `output.txt` (vnodes=100). |
| 2 | "khoảng 80%" khoá đổi nút (N=4→5) | 1 | FACT + suy luận toán | E1, S2 | V | n1 | Đo 79,5%; N/(N+1)=80% là suy ra toán (tự kiểm: trong một chu kỳ N(N+1) số nguyên, đúng N giá trị có `x%N == x%(N+1)`, tức giữ chỗ 1/(N+1)). Không có nguồn nào trích nguyên văn 80%. Nhãn script ghi "FACT [S1,S2,E1]"; nên ghi "suy luận toán, khớp E1". "Khoảng" đủ hedge. |
| 3 | "Vòng băm chỉ khoảng 20%" | 1 | FACT | E1, S2 Thm 4.4 | P | m1 | Đo 20,5%; 20 bộ khoá 19,1%–20,7% (TB 19,9%) khớp output. Nhưng con số chỉ đúng với 100 điểm/nút; với 1 điểm/nút là 27,7%, 10 điểm là 14,5% (output). Nhịp 1 không nói "100 điểm/nút" (chỉ nói ở nhịp 5, 7). Xem m1. |
| 4 | "Đây là mô phỏng, dữ liệu giả định" + nhãn suốt video | 1–8 | ASSUMPTION | — | V | — | Đúng quy định. Giữ nhãn. |
| 5 | Chia dư: băm khoá rồi `% N`; đổi N 4→5 phần dư đổi gần hết | 2 | FACT | S1, S2, E1 | V | — | S2 §4: "almost every item would be hashed to a new location" (ngữ cảnh hash tuyến tính mod p); S1 như dưới. |
| 6 | Trích Azure "adding or removing a shard reassigns most keys" | 2 | FACT | S1 | V | — | Trang Azure hiện tại: "With a standard hash function, such as hash(key) mod N, adding or removing a shard reassigns most keys and triggers large-scale data migration." Đoạn trích trên hình là tiền tố nguyên văn của câu này, đúng. VO "gán lại hầu hết khoá" đúng nghĩa. |
| 7 | "N/(N+1) = 80% khi N = 4" (dòng phụ) | 2 | suy luận toán | E1 | V | n1 | Đúng toán; xem n1 về nhãn. Lưu ý cách dùng N ở M1. |
| 8 | "5980 khoá chỉ xáo giữa các nút cũ, không sang nút mới" | 3 | FACT | E1 | V | — | Output: `mod keys moved between OLD nodes=5980`. Đọc code: đếm khoá đổi nút và nút đích khác E. 7955−5980=1975 sang E, hợp lý (~20%). |
| 9 | "Với cache, đó là dữ liệu nằm sai chỗ" | 3 | diễn giải | S2 §4 | P | m2 | Là suy luận, không phải nguyên văn. Hợp lý (sau khi đổi N, bản sao cache ở nút cũ không còn được tra tới), nhưng "sai chỗ" chưa nói rõ "sai chỗ so với hàm băm mới". Cũng đúng cho 1975 khoá sang E (nhưng đó là phần tối thiểu cần chuyển, S2 "minimum needed"); câu chữ "còn phí hơn" đã phân biệt đúng. Chấp nhận; gợi ý m2. Câu nằm trong danh sách có thể cắt. |
| 10 | Vòng băm: không gian băm là một vòng; mỗi nút một vị trí; khoá đi theo chiều kim đồng hồ tới nút đầu tiên; lớn nhất quay về nhỏ nhất | 4 | FACT | S3 §4.2, S4 §4.2 | V | — | S3: "successor(k) is the first node clockwise from k"; S4: "largest hash value wraps around to the smallest hash value", "walking the ring clockwise to find the first node with a position larger than the item's position". Script gắn [S3, S4], **không** gán Karger (S2 dùng đoạn [0,1]; đã xác nhận). Đạt. |
| 11 | "chỉ khoá nằm ngay trước các điểm của E đổi chủ, và đều sang E" | 5 | FACT (diễn giải) | S2 §4.2, S3 Thm 1, S4 | V | m3 | Đúng với quy tắc successor/clockwise: khoá thuộc E là khoá nằm ở cung ngay phía trước (ngược chiều kim đồng hồ) mỗi điểm của E, vì successor của chúng giờ là E. Khoá khác không đổi (S2: "No items move between old buckets"; S3: "only to or from the joining or leaving node"). Mơ hồ nhỏ: "trước" dễ đọc ngược khi người xem vừa nghe "đi theo chiều kim đồng hồ". Xem m3. |
| 12 | "2049 khoá chuyển, 0 khoá chuyển giữa các nút cũ" | 5 | FACT | E1, S2, S3 | V | — | Output: `ring keys moved to OLD node=0` (với mọi vnodes 1/10/100/200). Tương đương "0 khoá giữa nút cũ": khoá đổi chủ mà nút đích không phải E thì mới là chuyển giữa nút cũ; đếm = 0 (và assert). Khớp. |
| 13 | "Tỉ lệ này khoảng 1/N, là kỳ vọng chứ không đảm bảo" | 6 | FACT | S2 Thm 4.4, S3 §4.1 | **P** | **M1** | Xem M1. "Kỳ vọng chứ không đảm bảo" đúng (S3 "O(1/N)", S2 expected; sim dao động 14,5%–27,7%). |
| 14 | "Từ 99 lên 100 nút: chia dư đổi 99,0%, vòng chỉ 0,9%" | 6 | FACT | E1 | V | — | `N=99->100: mod 0.990 ... ring(100 vn) 0.009` (theory 0.990 / 0.010). Một lần chạy; nhãn "mô phỏng" có. |
| 15 | Dòng phụ "20 bộ khoá giả định: 19,1%–20,7% (N = 4 → 5)" | 6 | FACT | E1 | V | M1 | Số đúng (`min=0.191 max=0.207`). Vấn đề là đặt cạnh "≈ 1/N" (M1). |
| 16 | "nếu mỗi nút chỉ một điểm, tải lệch: nặng nhất gấp 1,81 lần trung bình" (nhẹ nhất 0,30) | 7 | FACT | E1, S3 §6.2, S4 §4.2 | V | — | `vnodes=1 ... max/mean=1.81 min/mean=0.30`. Đo trên 4 nút cũ, một lần chạy; nhãn có. Khớp S4 "non-uniform data and load distribution", S3 §6.2 "some nodes store no keys". |
| 17 | "virtual node: mỗi nút có nhiều điểm trên vòng. Với 100 điểm, còn 1,10" (nhẹ nhất 0,88) | 7 | FACT | S3, S4, E1 | V | — | `vnodes=100 ... 1.10 / 0.88`. S4: "each node gets assigned to multiple points in the ring ... virtual nodes". Không nói 100 là chuẩn (đúng; 100 là tham số demo). |
| 18 | "Đổi lại, phải lưu nhiều điểm hơn" / "vòng có 400 điểm thay vì 4" | 7 | FACT | E1, S3 §6.2 | V | — | 4×100=400 từ code. S3 §6.2: "routing table space usage will increase" (trong ngữ cảnh Chord). VO không nói "bộ nhớ" hay mở rộng sang hệ thống khác; đúng mức. Không có số byte/độ trễ. |
| 19 | Takeaway: chia dư xáo gần hết; vòng + vnode chỉ chuyển khoảng 1/N, chỉ sang nút mới | 8 | FACT | S1–S4, E1 | P | M1 (cùng gốc) | "Chỉ sang nút mới" đúng khi thêm nút (S3 Thm 1 nói "to or from the joining or leaving node": với bớt nút là chỉ từ nút rời). Cùng vấn đề N như M1. |
| 20 | Code `snippet.py` chạy được, ASCII, khớp output | code | code | E1 | V | m4 | Đã chạy lại, khớp. Script đã tự khai dòng dài nhất ~80 ký tự (m4: storyboard phải xuống dòng). |
| 21 | Hook/tiêu đề "Consistent Hashing giúp phân phối dữ liệu ra sao?" | tiêu đề | — | nội dung | V | — | Hook (80%/20% + số thật) được nhịp 2, 5, 6 chứng minh; không clickbait. Tiêu đề nói "phân phối" nhưng nội dung chủ yếu về di chuyển khoá khi đổi N + cân tải (nhịp 7): chấp nhận. |
| 22 | Phạm vi cấm: không hệ thống thương mại, không hot key, không benchmark | toàn script | — | — | V | — | Grep script: Redis/Cassandra/DynamoDB chỉ xuất hiện trong dòng "Bỏ khỏi hình/VO", không trong VO/on-screen. Không "luôn đúng 1/N". Không nhầm Dynamo 2007 với DynamoDB (S4 chỉ ghi trong sources, không trong VO). |
| 23 | Không có OPINION/EXPERIENCE/UNVERIFIED; không PII, không an ninh mạng | toàn script | — | — | V | — | Đúng: nội dung thuần thuật toán; nhãn "giả định" đủ. Không có câu chuyện kinh nghiệm nên không cần ẩn danh. |

## Lỗi cần sửa

### M1 (major) — "1/N" không nhất quán với "N" dùng trên hình, ra 25% thay vì ~20%
- Nhịp 2 hình: "N/(N+1) = 80% khi N = 4"; nhịp 6 hình: "N = 99 → 100"; dòng phụ nhịp 6: "≈ 1/N là kỳ vọng; ... 19,1%–20,7% (N = 4 → 5)". Trong cả ba, N là **số nút cũ**. Với cách dùng đó, 1/N ở N=4 là 25%, không phải ~20% như nhịp 1 nói và như dữ liệu đo (19,1%–20,7%). Người xem tính nhẩm sẽ thấy 25% ≠ 20%, và số kỳ vọng thật là 1/(N+1) (S2 Thm 4.4; demo in `ring expected 1/(N+1)`).
- Nguồn S3 dùng N là số nút **sau** khi nút thứ N gia nhập ("when an N-th node joins ... O(1/N)"), nên "1/N" đúng nếu N = số nút sau khi thêm, nhưng script không định nghĩa như vậy; còn là O(1/N) (tiệm cận) nên ở N nhỏ chưa nên đọc là 1/N chính xác. Ở N=99→100 khác biệt không đáng kể, nhưng ví dụ chính N=4→5 thì có.
- Đề xuất (scriptwriter chọn một): (a) nhịp 6/8 đổi thành "khoảng 1/(N+1)" (N = số nút trước khi thêm), nhất quán với nhịp 1 và nhịp 2; hoặc (b) giữ "1/N" nhưng định nghĩa "N = số nút sau khi thêm" trên hình ở nhịp 6 và dòng phụ ghi "(N = 5 → 20%)". Nhịp 8 và Ý chính/Takeaway sửa cùng cách (hoặc nói "khoảng một phần N", kèm định nghĩa). `pronunciation.tsv` mục `1/N` cập nhật theo.

### Minor
- **m1** Nhịp 1: "khoảng 20%" đúng chỉ với 100 điểm/nút. Thêm vào nhãn nhịp 1 "vòng 100 điểm/nút" (nhãn trên hình, không cần thêm VO) để không mâu thuẫn với 27,7% (1 điểm) khi nhịp 7 cho thấy tải lệch.
- **m2** Nhịp 3: đổi "dữ liệu nằm sai chỗ" thành rõ nghĩa hơn, ví dụ "bản sao cache nằm ở nút không còn được tra tới" (ý của S2 §4 "cached data is useless"), hoặc cắt câu theo thứ tự cắt số 3.
- **m3** Nhịp 5: cân nhắc "chỉ khoá nằm ở cung ngay trước mỗi điểm của E (ngược chiều kim đồng hồ từ điểm đó)" hoặc để hình giải thích; "trước" có thể bị đọc ngược chiều.
- **m4** Mục Code: dòng `build_ring` ~80 ký tự (script đã tự khai). Storyboard phải xuống dòng mà không đổi nội dung; phần `assert` ẩn được.
- **m5** Số từ VO: script ghi 248, đếm lại cột VO = 247 (chênh 1, không ảnh hưởng). Ước lượng 78–88 s vẫn chưa đo; cắt theo "Thứ tự cắt" nếu `vo.json` > 82 s. Các câu "Không cắt" của script hợp lý.

### Nit
- **n1** Nhãn nhịp 1, 2 nên ghi "(suy luận toán, khớp E1)" cho N/(N+1) thay vì FACT [S#].
- **n2** `research/sources.md` S1 có trích "Rebalancing is difficult without consistent hashing." đúng nguyên văn trên trang, nhưng trong trang đó câu đứng giữa mô tả hash strategy; script không dùng, không ảnh hưởng.

## Soi các điểm được yêu cầu

1. **80%/20% và nhãn "mô phỏng"**: số đo 79,5/20,5 làm tròn "khoảng" chấp nhận được; N/(N+1) đúng toán nhưng không phải trích nguồn (n1). Nhãn "mô phỏng, dữ liệu giả định" có ở VO nhịp 1 và hình. Đạt (m1).
2. **1/(N+1) vs 1/N**: không nhất quán, gây ra 25% vs 20% ở N=4. **Fail (M1)**. "Kỳ vọng chứ không đảm bảo" hedge đủ về tính ngẫu nhiên, nhưng không sửa được độ lệch N.
3. **"dữ liệu nằm sai chỗ"**: diễn giải hợp lý, không sai, nên làm rõ (m2).
4. **"ngay trước các điểm của E" / "0 khoá chuyển giữa nút cũ"**: đúng; 0 khớp output và assert (m3 về cách nói).
5. **Nhịp 7**: chỉ nói số điểm (400 so với 4), không nói bộ nhớ, không nói 100 là chuẩn. Đạt.
6. **Vòng/kim đồng hồ**: gắn S3/S4, không gán Karger; Azure nhịp 2 trích đúng nguyên văn. Đạt.
7. **Phạm vi**: không hệ thống thương mại, không hot key, không benchmark. Đạt.

## Code
- `research/code/consistent_hash_demo.py`, `snippet.py`, `output.txt`, `snippet_output.txt` · Python 3.9.6 · `python3 -I` · chạy lại 2026-12-06: rc 0, `ALL ASSERTS PASSED`, output khớp (trừ timestamp header). Tất định (SHA-256, không `random`).

## Quyết định gate
`gates.fact_check: failed` do M1. Sau khi scriptwriter sửa (chỉ cần thống nhất định nghĩa N ở nhịp 6, 8, Ý chính, Takeaway, pronunciation), fact-checker kiểm lại rồi chuyển `passed`; các minor có thể sửa cùng lúc.

---

## Delta lần 2 (2026-12-06): PASSED
- **M1 đã đóng**: mọi "1/N" trong VO, hình, Ý chính, Takeaway, `pronunciation.tsv` đã thành "1/(N+1)", N = số nút cũ. Còn "1/N" chỉ ở câu meta (dòng "Bỏ khỏi hình/VO" và log "Sửa sau FAIL"), không lên video. Nhất quán: N=4 -> 20% (đo 20,5%; 20 bộ khoá 19,1%-20,7%); N=99 -> 1/100 ~ 0,9% (đo); 99,0% mod N khớp N/(N+1).
- **m1** nhãn nhịp 1 "vòng 100 điểm/nút": đạt. **n1** nhãn nhịp 2 "suy luận toán, khớp E1", N = số nút cũ: đạt.
- **m2** nhịp 3 "bản sao đó nằm ở nút không còn được tra tới": đạt, là diễn giải từ S2 §4, đã ghi rõ trong script.
- **m3** nhịp 5: đối chiếu `lookup` (`bisect` lấy điểm đầu tiên có băm lớn hơn băm khoá = successor theo chiều kim đồng hồ, khớp S3/S4 và quy tắc nhịp 4). Khoá đổi chủ khi điểm E đầu tiên gặp theo chiều kim đồng hồ là E; cung đó nằm ngay trước mỗi điểm E. VO và visual đúng. Đạt.
- **Nhịp 6, 8, Takeaway**: "khoảng 1/(N+1)", "kỳ vọng chứ không đảm bảo", N=4 -> 20%: đạt.
- **Code**: chạy lại `snippet.py` và `consistent_hash_demo.py`, output khớp file đã lưu (chỉ khác header timestamp/version). 7955/2049 giữ nguyên.
- **Minor còn lại (không chặn)**: (1) VO ≈ 265 từ, ước 82-92 s, đo `vo.json` rồi cắt theo "Thứ tự cắt"; (2) `build_ring` ~80 ký tự cần xuống dòng khi dựng hình (m4); (3) cụm "ear?" trong `pronunciation.tsv` chưa nghe thử, "1/(N+1)" nên nghe kiểm; (4) S3 dùng O(1/N) với N sau khi thêm, tương đương, đã ghi trong script.
- Quyết định: `gates.fact_check: passed`, stage: storyboard.

---

## Delta chữ trên hình (2026-12-06, video đã dựng): PASSED, 0 blocker, 0 major, 3 minor, 2 nit

Phương pháp: đọc `film.js`, `onscreen.json`, bảng "Chữ trên màn hình"; chạy lại `python3 -I research/code/snippet.py` (7955 / 2049, khớp); tự dựng lại vòng 1 điểm và 100 điểm/nút bằng SHA-256 và so với `onscreen.json`. Không sửa video.

| # | Mục | Kết quả | Chi tiết |
|---|---|---|---|
| 1 | Chú giải "khoá đổi nút" (san hô) · "khoá giữ nguyên" (vàng), nhịp 1, 6 | V | Đúng nghĩa thanh: san hô = tỉ lệ khoá đổi nút, vàng = phần còn lại (BAR frac 0,7955 / 0,2049 / 0,99 / 0,009). |
| 2 | Nhịp 2: "h % 4", "h % 5", "minh hoạ: 20 khoá, h = 0..19" | V, kèm m1 | Tự tính: i%4==i%5 chỉ với i = 0..3, tức 4/20 vàng, 16/20 san hô. Đúng. Đây là số học trên 20 số nguyên liên tiếp, không phải băm và không phải số đo; trùng đúng 80/20 vì chu kỳ lcm(4,5)=20, là chủ ý minh hoạ N/(N+1). Nhãn "minh hoạ" 30 px hiện cùng lúc tô màu: đủ để không bị hiểu là đo. Còn nhãn đầu khung "mô phỏng, dữ liệu giả định" (10.000 khoá) cũng hiện ở nhịp này nên có nguy cơ người xem hiểu hai hàng ô là một phần của mô phỏng. Không mâu thuẫn số liệu (80% suy luận toán, khớp 79,5% đo). |
| 3 | Nhịp 3: nút A–E, độ dày mũi tên | V, kèm m2 | Không có số trên mũi tên. Số thật: 5980 giữa nút cũ vs 1975 sang E (7955-5980), tỉ lệ ~3:1; mũi tên dày 16 vs mảnh 6 là định tính. Hai điểm lệch thực tế: (a) vòng A→B→C→D→A suy ra chiều chuyển cố định, thực tế khoá chuyển giữa các cặp nút cũ khác nhau; (b) chỉ 2 mũi tên mảnh (từ A và C) vào E trong khi 1975 khoá tới từ cả 4 nút (480/488/500/507). Không phải số liệu sai, nhưng là hình khái niệm; nhịp 3 vẫn có nhãn "mô phỏng, dữ liệu giả định", khuyên không cần sửa trừ khi muốn chặt hơn. |
| 4 | Nhịp 4: 4 nút trên vòng, key-0, đi qua điểm quay về 0 | V, kèm n1 | Tự tính h(n+"#0")/2^256: A 0,6913, B 0,1077, C 0,5617, D 0,7640 (khớp `pts1`); key-0 = 0,8356. Điểm kế tiếp theo chiều kim đồng hồ (góc tăng, canvas y xuống = kim đồng hồ, vị trí 0 ở đỉnh) là B 0,1077 sau khi qua 1 -> 0. Khớp `bisect` + `i % len(ring)`. Dòng "giá trị băm lớn nhất quay về nhỏ nhất" đúng. |
| 5 | Khối code `lookup` (nhịp 4) và `build_ring` (nhịp 7) | V | Trích từ `snippet.py`, từng dòng đúng nội dung; chỉ xuống dòng hiển thị trong ngoặc (sau "ring," và sau `"#" +`, `nodes`). Ghép đúng các dòng hiển thị rồi `exec` chạy được: 400 điểm, `lookup(r,"key-0")` = C. Là phần trích (không có `h`, `import`, `assert`) nhưng không đổi nghĩa. `build_ring` hiển thị khớp `vnodes=100` mặc định. |
| 6 | Nhịp 5: vòng 720 ô, 147/720 ô san hô, "nút cũ", "nút E" | V, kèm n2 | Dựng lại 720 ô bằng ring 100 điểm: 147 ô đổi chủ, khớp từng ô với `moved` (assert mọi ô đổi chủ sang E). 147/720 = 20,4% chiều dài cung, gần 20,5% của 10.000 khoá (khác nhau vì đo cung và đo khoá khác nhau, đều ~20%). Hình không viết số 147 hay phần trăm nào; chỉ có "ring: 2049 khoá chuyển", nên không mâu thuẫn 20,5%. Nhãn "mô phỏng, dữ liệu giả định" có (TAG). 100 chấm ngoài vòng = 100 điểm E, khớp `epts`. Chú giải "nút cũ" = ô còn thuộc nút cũ: đúng. |
| 7 | Nhịp 7: 1,81/0,30 vs 1,10/0,88; cung 1 điểm rồi 400 điểm; "1 điểm/nút" ở nhịp 4 | V | Khớp `output.txt` (vnodes=1: 1,81/0,30; 100: 1,10/0,88). Kiểm độc lập bằng chiều dài cung: C sở hữu 0,454 = 1,82 x trung bình, D 0,073 = 0,29: khớp tải đo. 400 = 4 x 100. Nhịp 4 vẽ 1 điểm/nút nhưng không có chữ nói vậy; nhịp 7 nói rõ "1 điểm/nút". Khối code ở nhịp 4 hiển thị lookup chung nên không mâu thuẫn; nhưng với ring 100 điểm mặc định, key-0 sẽ sang C, không phải B (xem n1). |
| 8 | Nhịp 8: gạch chân san hô "chỉ sang nút mới" | V | Chỉ trang trí; câu đúng theo assert "0 khoá chuyển sang nút cũ". |
| 9 | "1/(N+1)", N = số nút cũ | V | Mọi chỗ trong `film.js` (nhịp 6, 8) đều "1/(N+1)" kèm "N = số nút cũ"; grep không còn "1/N" trên hình, `onscreen.json`, `timeline.json`. |

### Lỗi và đề xuất (không sửa video)
- **m1** (nhịp 2, khi hiện "minh hoạ: 20 khoá, h = 0..19"): cân nhắc đổi thành "minh hoạ, không phải số đo: h = 0..19" hoặc đặt cạnh nhãn đầu khung để không bị gộp với "mô phỏng 10.000 khoá". Không chặn.
- **m2** (nhịp 3, mũi tên): hình khái niệm; nếu muốn chặt hơn, thêm 4 mũi tên vào E (từ cả A–D) hoặc ghi "minh hoạ". Không chặn.
- **m3** (nhịp 2/5/3 nói chung): ba hình khái niệm (hàng 20 ô, mũi tên nút, vòng 1 điểm nhịp 4) dùng chung nhãn "mô phỏng" đầu khung; chấp nhận được, nhưng chỉ nhịp 2 có nhãn "minh hoạ" riêng.
- **n1** (nhịp 4): vòng 1 điểm/nút, key-0 -> B. Với `build_ring` mặc định 100 điểm (code nhịp 7) key-0 -> C. Hình nhịp 4 là minh hoạ khái niệm; nếu muốn, thêm nhãn nhỏ "minh hoạ: 1 điểm/nút" để khớp nhịp 7.
- **n2** (nhịp 5): tỉ lệ cung 20,4% khác 20,5% là do cách đo (cung vs khoá), không cần ghi.

Không có chữ/hình nói quá nguồn hay mâu thuẫn số liệu. `gates.fact_check` giữ `passed`.

---

## Delta chữ trên hình (lần 2) (2026-12-06): PASSED, 0 blocker, 0 major, 0 minor mới

Phương pháp: đọc `video/film.js`, `video/onscreen.json`, mở `exports/poster.jpg`, so với bảng "Chữ trên màn hình" và `output.txt`; chạy lại `python3 -I` cho `snippet.py` và `consistent_hash_demo.py`. Không sửa video.

| # | Mục | Kết quả | Chi tiết |
|---|---|---|---|
| 1 | Nhịp 2 "minh hoạ, không phải số đo: h = 0..19" | V, đóng m1 | Đúng ý m1: nói rõ đây là số học trên 0..19, không phải số đo, tách khỏi nhãn "mô phỏng" của 10.000 khoá. Số học 4/20 vàng, 16/20 san hô vẫn đúng. |
| 2 | Nhịp 4 "minh hoạ: 1 điểm/nút" | V, đóng n1 | Đúng ý n1: vòng 1 điểm/nút cho key-0 sang B (`onscreen.json` key.to = B); với 100 điểm/nút (code nhịp 7) key-0 sang C (đã kiểm ở lần trước). Nhãn nói rõ cấu hình. |
| 3 | Nhịp 8 bỏ "·": hai dòng "Mô phỏng, dữ liệu giả định" / "kiến thức lập trình" | V | Chỉ đổi định dạng, không đổi nghĩa; không thêm khẳng định. |
| 4 | Poster t = 3 s | V | Chữ khớp: 7955 / 10000 và 79,5%; 2049 / 10000 và 20,5% (output.txt: 7955, 2049; 0,795; 0,205). Thanh san hô/vàng tỉ lệ ~79,5/20,5. Chú giải "khoá đổi nút"/"khoá giữ nguyên" đúng nghĩa. "Mô phỏng, dữ liệu giả định: 10.000 khoá, 4 → 5 nút, vòng 100 điểm/nút" khớp E1 (keys=10000, N 4->5, vnodes=100). "chạy thử Python 3.9.6" khớp output.txt. Dòng cuối "Chia dư theo N thì khoảng 80% khoá phải đổi nút." là câu VO nhịp 1 (phụ đề), đúng. Tiêu đề khớp script. |
| 5 | Rà mọi chuỗi vẽ trong `film.js` và `onscreen.json` | V | Mọi chuỗi trùng bảng "Chữ trên màn hình" hoặc là nhãn/chú giải đã duyệt (legend, "nút cũ", "nút E", "h(key)", "một điểm trên vòng", trích Azure, "Giọng đọc tạo bằng TTS (AI)", outro). Số trong `onscreen.json` khớp output.txt: 7955/2049/5980/0, 1,81/0,30, 1,10/0,88, 99,0%/0,9%, 19,1%–20,7%, 400, 4. Không có chữ lạ, không còn "1/N", không còn "minh hoạ: 20 khoá". |
| 6 | Chạy lại code | V | `python3 -I snippet.py` và `consistent_hash_demo.py` rc=0; output khớp `snippet_output.txt` / `output.txt` (chỉ khác header timestamp/phiên bản). Asserts pass. |

Quyết định: giữ `gates.fact_check: passed`.
