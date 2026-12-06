# Fact-check — 2026-072-alg05-hash-map-tim-o-1-bang-cach-nao

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 4 minor, 3 nit). Minor nên sửa trước storyboard, không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (MIT 6.006 Lec 4, tải PDF, `pdftotext`, grep), S2 (algs4 mục 3.4), S3 (CPython `dictobject.c`, tải raw, grep; kiểm thêm các tag v3.9.6, v3.12.0, v3.13.0), S4 (Python glossary "hashable"). S5, S6, S7 không mở lại: S5 chỉ dùng cho điều bị loại khỏi hình (hash str ngẫu nhiên hoá), S6 trùng ý S4, S7 chỉ là ngữ cảnh. Đã **chạy lại** `research/code/onscreen_alg05.py` (`python3 -I`, 3.9.6): rc = 0, output **giống hệt** `output.txt` (diff rỗng). Tự tính lại độc lập bảng n = 1.000 bằng đoạn code mới viết (không lưu): 63,00/127 · 15,13/40 · 2,60/7 · 2,18/6 · 1,07/2, khớp.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Tìm lần lượt, trung bình 500,5 lần so sánh" (list 1.000 phần tử) | VO + hình nhịp 1 | FACT | E1 ((n+1)/2), cùng cách đếm ALG-03 | V | — | Là trung bình khi tra mọi khoá có mặt; nhịp 6 ghi thêm "nhiều nhất 1.000". Không nói "tối đa" ở hook ✓. |
| 2 | "Dùng bảng băm, trung bình chỉ khoảng 1 lần" / hình `1,07` | VO + hình nhịp 1 | FACT | E1 [C] M=4096 | **P** | **minor (m1)** | Số đúng (1,07; tối đa 2) nhưng là hàng tốt nhất của bảng nhịp 6 (n/M = 0,244). Cùng hàm băm, M = 1.024 cho 2,18; M = 8 cho 63,00. VO không nói "bảng đủ rộng"; nhãn trên hình mới nói "bảng 4.096 ô". Xem m1. |
| 3 | Nhãn hook "n = 1.000 khoá · bảng 4.096 ô · hàm băm nhân 31 · số lần so sánh do code đếm" | hình nhịp 1 | FACT | E1 | V | nit (n1) | Khớp E1 (`poly`: x*31 + ord, mod 2^32, rồi mod M). Nhãn nên ghi thêm "khoá mẫu user0…user999" vì kết quả phụ thuộc tập khoá (VO nói "tên"). |
| 4 | "Hàm băm biến khoá thành số, chia lấy dư cho số ô ra chỉ số ô" | VO nhịp 2 | FACT | S1 (h: khoá → {0..m−1}), S2 (hàm băm → chỉ số mảng), S3 ("hash mod the table size") | V | — | Tách hai bước (hash, rồi mod) là đúng với S3; S1 gộp một bước. Không sai. |
| 5 | Ví dụ 6 khoá, 8 ô: cat 312→0, dog 314→2, ant 323→3, bee 300→4, fox 333→5, owl 338→2 | hình nhịp 2–4 | ASSUMPTION + FACT (số) | E1 [B] | V | — | Tính tay: 99+97+116 = 312; 312 mod 8 = 0; 314→2; 323→3; 300→4; 333→5; 338→2 ✓. Nhãn "ví dụ giả định · hàm minh hoạ" có ở nhịp 2 ✓. |
| 6 | "Tra dog: tính lại chỉ số, nhảy thẳng tới ô đó, không duyệt cả danh sách" | nhịp 3 | FACT | S2, E1 | V | — | `get("dog")` duyệt chuỗi ô 2 (dog đứng đầu) = 1 lần so sánh ✓. |
| 7 | "dog và owl cùng rơi vào ô 2. Đó là collision, chuyện bình thường, không làm mất dữ liệu" | nhịp 4 | FACT | S1 (pigeonhole: luôn tồn tại a, b có h(a) = h(b)), E1 (`get` tìm đủ 6 khoá) | V | — | "Bình thường" đúng theo S1 khi m << u. |
| 8 | "Mỗi ô giữ một chuỗi ngắn, nên tra owl chỉ so thêm một khoá: 2 lần so sánh" + bảng `1·1·1·1·1·2, tổng 7, trung bình 1,17` | nhịp 4 | FACT | S1 (chaining), E1 [B] | V | — | 7/6 = 1,1667 ✓. "Chuỗi ngắn" đúng cho ví dụ (dài nhất 2). Hình ghi "chaining" ✓. |
| 9 | Code `put`/`get` 14 dòng, ASCII, dòng dài nhất 26 ký tự | nhịp 5 | code | E1 [A] | V | nit (n2) | Chạy lại: `exec` đúng SNIPPET, assert qua. `get` trả `None` khi không thấy (ngầm định, đúng như README). Khoá trùng: `put` không ghi đè mà thêm cặp mới; ví dụ không có khoá trùng nên không sai, chỉ là mô hình tối giản. |
| 10 | "Nếu hàm băm chia khoá khá đều và bảng đủ rộng, chuỗi mỗi ô vẫn ngắn, nên tra cứu là O(1) trung bình" | VO nhịp 6, 9 | FACT (đơn giản hoá) | S1 dòng "If keys roughly evenly distributed over indices, chain size is n/m = n/Ω(n) = O(1)"; "load factor α = n/m = O(1), so O(1) in expectation"; S2 Assumption J, Property L | V | — | Xem mục "Soi rủi ro (2)": "khá đều" gần như nguyên văn S1 ("roughly evenly"), không phải đơn giản hoá thành sai. Điều kiện "bảng đủ rộng" tương ứng m = Ω(n). VO không nói "luôn O(1)" ✓. |
| 11 | Bảng n = 1.000: `8·63,00·127`, `64·15,13·40`, `512·2,60·7`, `1.024·2,18·6`, `4.096·1,07·2` | hình nhịp 6 | FACT (số tự đếm) | E1 [C] | V | — | Tự chạy + tự tính lại: khớp. Cột "nhiều nhất" = số so sánh nhiều nhất = chuỗi dài nhất ✓. |
| 12 | "Bảng chật thì chuỗi dài ra, vì vậy bảng thật được nới rộng khi đầy" | VO nhịp 6 | FACT | S1 ("rebuild with new size m"), S3 ("resize the table when it's USABLE_FRACTION (currently two-thirds) full") | V | — | Không nêu 2/3 hay chi tiết resize ✓. Chỉ dựa S1 + S3; không nói "mọi bảng". |
| 13 | Chú thích "list 1.000 phần tử: trung bình 500,5 · nhiều nhất 1.000" | hình nhịp 6 | FACT | E1 | V | — | — |
| 14 | "hàm băm tệ dồn mọi khoá vào một ô thì chuỗi dài bằng cả danh sách, và tra cứu thành O(n)" / `h(k) = 0`, `xấu nhất: O(n)` | nhịp 7 | FACT | S1 ("h(k) = constant, chain size is Θ(n)"), E1 (500,5 / 1.000 / chuỗi 1.000) | V | — | Đúng cho chaining; với open addressing cũng suy biến, nhưng VO nói trong mô hình chaining nên không sai. |
| 15 | "Tập sau sẽ nói kỹ" | nhịp 7 | FACT (tham chiếu) | `backlog/ke_hoach_210_video_cong_nghe.md` dòng 31 (ALG-05: "trường hợp xấu để dành cho tập 27") và dòng 63 (27: "Vì sao Hash Table có thể chậm thành O(n)?") | V | nit (n3) | Hứa hẹn khớp backlog, nhưng "tập sau" là mơ hồ (ALG-27 cách 22 tập). Nếu lịch đổi thì phải sửa. |
| 16 | "Python dict cũng là bảng băm" | VO nhịp 8 | FACT | S3 (dòng đầu file: "Dictionary object implementation using a hash table"), S4 ("these data structures use the hash value internally") | V | — | — |
| 17 | "theo mã nguồn CPython, nó dùng open addressing: khoá đụng độ được cất vào ô khác trong mảng, không dùng chuỗi" | VO nhịp 8 + thẻ hình | FACT | S3 comment: "Open addressing is preferred over chaining since the link overhead for chaining would be substantial"; S1 định nghĩa "store somewhere else in the array (open addressing)" | V | **minor (m2)** | **Chấp nhận** vì VO ghi rõ "theo mã nguồn CPython" và không đổ cho docs. Tự kiểm: cùng comment có ở tag v3.9.6 (dòng 751), v3.12.0 (1039), v3.13.0 (1220) và main (1350), nên không phải chi tiết mới/dễ đổi. Nhưng `sources.md` ghi "nhánh main, chưa pin commit": cần pin (xem m2). |
| 18 | "Hình trên chỉ là mô hình đơn giản" / thẻ "Mô hình trong video: chaining" vs "Python dict (theo mã nguồn CPython): open addressing" | nhịp 8 | FACT + chú thích | S3 | V | — | Chặn đúng hiểu nhầm "dict dùng chuỗi". |
| 19 | "Khoá phải có mã băm không đổi, nên list không làm khoá được" | VO nhịp 8 | FACT (đơn giản hoá) | S4 ("hash value which never changes during its lifetime"; "mutable containers (such as lists or dictionaries) are not [hashable]") | V | nit (n2) | Chuỗi "nên" là rút gọn: S4 nói list thuộc nhóm mutable không hashable (list không định nghĩa `__hash__`). Không sai. |
| 20 | `{[1, 2]: "x"}` → `TypeError: unhashable type: 'list'` | hình nhịp 8 | FACT / code | E1 [D] | V | nit (n2) | E1 thử `d[bad] = 0` (gán khoá), hình hiện dạng literal. Tự chạy literal ở 3.9.6: cùng thông báo `unhashable type: 'list'`. Nên thêm một dòng literal vào E1 cho khớp hình. |
| 21 | "tuple (1, 2) làm khoá được; list, dict, set thì không" | hình nhịp 8 | FACT | S4, S6, E1 [D] | V | nit (n2) | S4: tuple chỉ hashable nếu phần tử hashable; ví dụ `(1, 2)` đúng. Đừng khái quát "mọi tuple". |
| 22 | "Hàm băm chọn ô → nhảy thẳng tới ô → O(1) trung bình"; subline "hàm băm tệ hoặc bảng quá chật: xấu nhất O(n)" | nhịp 9 | FACT | S1, S2, E1 | **P** | **minor (m3)** | Vế "bảng quá chật": với hàm băm tốt thì bảng chật làm trung bình tăng theo n/M (E1: 63,00 ở M = 8), đó không phải "trường hợp xấu nhất" theo nghĩa nhịp 7. Gộp hai thứ trong một câu dễ hiểu nhầm. |
| 23 | Tiêu đề "Hash Map tìm dữ liệu O(1) bằng cách nào?" | hook/tiêu đề | FACT | — | V | **minor (m4)** | Tiêu đề không có "trung bình" nhưng nội dung nhấn "trung bình" ở nhịp 1, 6, 9, và backlog đã sửa chính tập này vì lý do đó. Chấp nhận; nhưng xem m4 (thuật ngữ). |
| 24 | Không có OPINION / EXPERIENCE / UNVERIFIED; không PII; không nội dung an ninh mạng | toàn script | — | — | V | — | Hash flooding, `hash()` cụ thể, benchmark, "O(1) luôn luôn", bảng wiki: đã tìm bằng đọc script, **không có** ✓. |

## Soi các điểm được yêu cầu

1. **Hook dùng hàm nhân 31 (n = 1.000, M = 4.096), nhịp 2–4 dùng tổng mã ký tự (n = 6, M = 8).** Hình có nhãn từng hàm: nhịp 1 "hàm băm nhân 31 · bảng 4.096 ô", nhịp 2 "hàm minh hoạ: tổng mã ký tự, không phải hàm dùng thực tế", nhịp 6 "hàm băm nhân 31". VO nhịp 2 nói "hàm chỉ cộng mã ký tự để minh hoạ" nên không câu nào ngụ ý cùng một hàm. Đạt. Rủi ro còn lại là m1 (hook chọn hàng M = 4.096) và n1 (nhãn khoá mẫu).
2. **"Chia khá đều" so với S1/S2.** S1 viết "If keys roughly evenly distributed over indices, chain size is n/m = O(1)" cho chaining, nên "khá đều" gần nguyên văn S1. Phần hàm universal (chọn ngẫu nhiên) của S1 và Assumption J (đều hoàn toàn) của S2 là lý thuyết chặt hơn; S2 tự ghi "in practice, the same behavior occurs". Cách nói không thành sai. Chưa có chỗ nào nói "đều tuyệt đối" hay "luôn".
3. **Open addressing chỉ dựa comment (main).** Chấp nhận với "theo mã nguồn CPython". Đã xác nhận comment tồn tại ở v3.9.6, v3.12.0, v3.13.0 và main; commit cuối cùng đụng file này trên main là `7e7ff8be` (2026-12-02). Cần pin trong `sources.md` (m2).
4. **VO không ngụ ý đã đo "tăng n vẫn ~1".** Đúng: E1 giữ n = 1.000 cố định và đổi M; VO nhịp 6 chỉ nói theo điều kiện ("nếu… thì"). Giữ nguyên; cảnh báo khi dựng: hình bảng nhịp 6 phải giữ cột "số ô" là biến, không thêm cột "n".
5. **"Tập sau sẽ nói kỹ" = ALG-27.** Khớp backlog dòng 31 và 63 (xem #15).
6. **Thuật ngữ so với `docs/glossary.md`.** Glossary chỉ có "hashing → hash / băm: biến dữ liệu thành chuỗi cố định, không đảo ngược được" (nghĩa hash mật mã). Không có "bảng băm", "ô/bucket", "collision". Dùng "hàm băm", "bảng băm", "hash table" nhất quán với gốc "băm" nhưng nghĩa trong video (chỉ số ô, đảo ngược không phải mục đích) khác định nghĩa glossary. Xem m4.
7. **Không "O(1) luôn luôn", không `hash()` cụ thể.** Đạt: không có trong VO/hình; `hash('cat')` chỉ nằm trong E1, không lên hình.

## Đơn giản hoá

- "Ô" thay "bucket", "bảng băm" thay "hash table", "hàm băm" gộp bước hash + mod ở một số chỗ: chấp nhận.
- "O(1) trung bình" thay "expected O(1)" (có amortized cho insert): chấp nhận vì video chỉ nói tra cứu.
- "Chia khá đều" thay Assumption J: chấp nhận (xem trên).
- Mô hình chaining thay open addressing của Python: đã tách rõ ở nhịp 8, không thành sai.

## Code

- File: `research/code/onscreen_alg05.py`, `output.txt`, `README.md` · Python 3.9.6, `python3 -I` · chạy lại 2026-12-06.
- Kết quả: rc = 0, "OK: tất cả assert đều qua", `diff` với `output.txt` rỗng. Khớp lời nói: nhịp 1 (500,5; 1,07), nhịp 2–4 (ô, collision, 7 so sánh/1,17), nhịp 6 (năm hàng M), nhịp 7 (500,5/1.000), nhịp 8 (TypeError, tuple).
- Mọi số trên màn hình lấy từ `output.txt`; ID `[S#]` đều có trong `sources.md`. ASCII/độ dài dòng có assert.

## Hook & tiêu đề

Hook #1 được chứng minh ở nhịp 6 (hàng 4.096 khớp 1,07 và highlight). "Trung bình" có ở cả hai vế. Không clickbait. Điểm yếu duy nhất là m1: hook là hàng đẹp nhất của bảng và VO không nêu "bảng đủ rộng".

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh hoá: không áp dụng (không có EXPERIENCE)
- [x] Bảo mật: không có exploit/payload; hash flooding bị loại khỏi nội dung. Ghi chú: "hash" ở đây không phải hash mật mã; video không nối với mật khẩu/bảo mật.

## Lỗi và đề xuất (nguyên văn thay thế)

### Blocker / Major
Không có.

### Minor
- **m1 — Hook: VO không nêu "bảng đủ rộng" (nhịp 1).** Đề xuất VO: "Tìm một tên trong 1.000 tên. Tìm lần lượt, trung bình 500,5 lần so sánh. Dùng bảng băm đủ rộng, trung bình chỉ khoảng 1 lần." Giữ nhãn trên hình "bảng 4.096 ô". Nếu muốn giữ nguyên VO thì bảo đảm hình hiện nhãn cỡ bảng ngay frame đầu (đã có theo script).
- **m2 — Pin nguồn S3 trong `sources.md`.** Sửa `sources.md` (không phải script): ghi "nhánh main, commit `7e7ff8be` (cập nhật cuối 2026-12-02); comment 'Open addressing is preferred over chaining…' cũng có ở tag v3.9.6, v3.12.0, v3.13.0". SourceTag trên hình giữ "CPython dictobject.c".
- **m3 — Nhịp 9 subline trộn trung bình và xấu nhất.** Đề xuất: "hàm băm tệ: xấu nhất O(n) · bảng quá chật: trung bình chậm dần". Hoặc rút còn "hàm băm tệ: xấu nhất O(n)" (khớp VO nhịp 9 vốn chỉ nói O(1) trung bình).
- **m4 — Thuật ngữ so với glossary.** Thêm vào `docs/glossary.md` (việc của chủ docs, không phải script): "hash table → bảng băm (hash table): mảng ô, khoá qua hàm băm ra chỉ số ô", "collision → đụng độ (collision): hai khoá khác nhau cùng ô", "bucket → ô (bucket)". Trong video, lần đầu nói "bảng băm" thì kèm "(hash table)" trên hình (script đã có ở nhịp 1). Tiêu đề giữ "Hash Map" theo backlog; VO dùng "bảng băm" — nếu cần, hình nhịp 1 ghi "Hash Map = bảng băm".

### Nit (không chặn)
- **n1.** Nhãn nhịp 1 thêm "khoá mẫu user0…user999" (hoặc "tên mẫu"), vì 1,07 phụ thuộc tập khoá và hàm băm.
- **n2.** Bổ sung vào E1 một dòng thử `{[1, 2]: "x"}` dạng literal (đã tự chạy: cùng lỗi). Hình tuple nên ghi `(1, 2)` đúng như ví dụ, không nói "mọi tuple". `put` không xử lý khoá trùng (mô hình tối giản), không cần nói trong video.
- **n3.** "Tập sau sẽ nói kỹ": nếu ALG-27 đổi thứ tự/tên thì sửa; cân nhắc "Chủ đề này sẽ có tập riêng" nếu muốn bền hơn.

## Ghi chú ngoài phạm vi fact-check (cho production)
- Độ dài VO ước lượng (269 từ ở 3,3 từ/s ≈ 81 s) chưa đo; áp "Thứ tự cắt" nếu `vo.json` dài, các mục "Không cắt" của script giữ nguyên.
- `pronunciation.tsv` chưa nghe thử (O(1), collision, dict, CPython).
- Khi cắt nhịp 5, code vẫn phải hiện đủ và chạy được (không hiện đoạn chưa kiểm).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (m1–m4) · Nit: 3 (n1–n3).
- Gate: **passed** → `status.yaml: gates.fact_check: passed`. Scriptwriter nên áp m1, m3 (và n1) trước storyboard; chỉ cần kiểm lại đúng nhịp 1 và 9 nếu đổi. m2 (sources.md) và m4 (glossary) là việc tài liệu.
- 2026-12-06: lead áp m1, m3, n1 vào script.vi.md; m2 ghi vào sources.md. m4 (glossary) để cuối.

## Delta chữ trên màn hình (2026-12-06)
Nguồn đối chiếu: `video/film.js` + `video/onscreen.json` (chuỗi thực render), `research/code/output.txt`, `script.vi.md`.

| Hạng mục | Kết quả |
|---|---|
| Tiêu đề FIG. 2–9 (`KHOÁ → Ô`, `TRA KHOÁ`, `COLLISION`, `MÃ NGUỒN`, `VÌ SAO O(1)?`, `HÀM BĂM TỆ`, `PYTHON DICT`) | OK, nhãn mô tả, không thêm khẳng định |
| Khối trạng thái (`bản nháp`, `hàm băm đều · bảng đủ rộng`, `xấu nhất: O(n)`, `mô hình ≠ dict thật`, `O(1) trung bình`) | OK, trích đúng nhịp; "bản nháp" là nhãn phong cách bản vẽ, không phải khẳng định kỹ thuật |
| `?` ở ô owl (FIG.4) | OK, chỉ là trạng thái chờ, đổi thành 2 khi tra xong (khớp E1: owl 2 so sánh) |
| `n = 1.000 khoá · hàm băm nhân 31` (FIG.6) | OK, khớp E1 mục C (user0…user999, hash tự viết poly 31); bảng chỉ đổi cột số ô, không có cột n |
| Dấu `O(1) TRUNG BÌNH` | OK, luôn kèm "trung bình"; không có "O(1) luôn luôn" trong film.js |
| Giá trị `hash()` cụ thể của str | Không xuất hiện trên hình (grep không thấy) |
| Số liệu | Khớp output.txt: 500,5; 1,07; 63,00/127; 15,13/40; 2,60/7; 2,18/6; 1,07/2; 500,5/1.000; tổng 7, TB 1,17 (1,1667) |
| FIG.8 owl ở ô 5 | Chữ trên hình KHÔNG ghi đây chỉ là vị trí minh hoạ; có `mô hình ≠ dict thật` và `theo mã nguồn CPython`, nhưng không câu nào nói "ô 2/ô 5 chỉ minh hoạ, không phải quy tắc dò thật" |

### Lỗi
- **Blocker / Major: không có.**
- **m5 (minor) — FIG.8: vị trí `dog` ô 2 và `owl` ô 5 có thể bị hiểu là kết quả thật của CPython.** CPython dò theo chuỗi dựa trên phần còn lại của hash (perturb), hash str còn ngẫu nhiên theo tiến trình (E1 mục D), nên ô 2 và 5 là bịa cho dễ hình dung. Đề xuất thêm một dòng nhỏ dưới mảng: `vị trí ô chỉ minh hoạ` (hoặc `ví dụ giả định: vị trí ô không phải kết quả thật`). Không cần nói quy tắc dò.
- **m3 (còn lại, minor) — FIG.9 subline** vẫn là bản trộn "xấu nhất O(n) · … trung bình chậm dần", khớp script hiện tại (script.vi.md dòng 30 chưa đổi). Không sai về nội dung; nếu muốn gọn thì rút còn `hàm băm tệ: xấu nhất O(n)`.

Kết luận delta: 0 blocker, 0 major, 2 minor (m5, m3 còn lại). Gate `fact_check` giữ `passed`.
