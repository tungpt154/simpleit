# Fact-check — 2026-085-alg18-bloom-filter-tra-loi-nhanh-co-the-sai

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 6 minor, 2 nit). Các minor nên sửa trước storyboard; không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06 (tải vào thư mục tạm riêng, đọc bằng `pdftotext`/parser, không chạy mã trong đó): S1 (Broder & Mitzenmacher PDF, §1, §2, §2.5), S2 (Bigtable OSDI 2006, đoạn Bloom filters), S3 (trang Cassandra docs Bloom Filters, đọc toàn văn trang). S4 không dùng trong VO/hình nên không mở lại. Bài Bloom 1970 không dùng (đúng: script không viết "bài gốc nói").

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Bloom filter kiểm tra bằng một mảng bit nhỏ, nhưng đôi khi trả lời sai, và chỉ sai theo một hướng." | nhịp 1 | FACT (hook) | S1, E1 | P | minor m1 | Đúng với điều kiện không xoá bit; điều kiện nói ở nhịp 5 và 8, nhưng hook nói trơn. Xem m1. |
| 2 | "Tên trong video là ví dụ giả định" + nhãn | nhịp 1, 9 | ASSUMPTION | — | V | — | Có nhãn trong VO và trên hình. Ví dụ "tên đăng nhập" không gắn với dịch vụ thật. |
| 3 | Hai câu trả lời "chắc chắn không có" / "có thể có" | nhịp 2 | FACT | S1 §2 | V | — | S1: "If not, then clearly y is not a member of S. If all hi(y) are set to 1, we assume that y is in S, although we are wrong with some probability." Diễn đạt lại đúng. SourceTag "Internet Mathematics, 2005" đúng (Vol. 1 No. 4). |
| 4 | Mảng m bit toàn 0; thêm: băm k lần, đặt k bit thành 1 | nhịp 3 | FACT | S1 §2 | V | — | Khớp S1 §2 và §2.5 ("hash the element k times and set the bits to 1"). |
| 5 | Demo m=16, k=3, thêm an, binh, chi → `0111001011100010` | nhịp 3 | FACT (ví dụ giả định) | E1 | V | — | Chạy lại: giống từng ký tự. Tự dò vị trí: an {9,2,8}, binh {6,2,3}, chi {10,1,14} → bit 1 tại 1,2,3,6,8,9,10,14 = đúng chuỗi. Ô 2 trùng giữa an và binh (khớp mô tả "ô trùng nhau hiện rõ"). |
| 6 | Kiểm tra: một bit 0 → chắc chắn không có (`dung`); k bit đều 1 → có thể có (`an`) | nhịp 4 | FACT | S1 §2, E1 | V | — | dung → {5,15,4}: cả ba bit 0 (output `definitely not`); an → 3 bit đều 1. Lưu ý storyboard: `dung` có ba bit 0 chứ không chỉ một; "dừng ở ô 0" vẫn đúng vì quét theo thứ tự. |
| 7 | False positive do bit bị phần tử khác đặt | nhịp 5 | FACT | S1 §2, hình 1 | V | — | S1: "a Bloom filter may yield a false positive, where it suggests that an element x is in S even though it is not." |
| 8 | "Phần tử đã thêm thì luôn đủ k bit bằng 1, nên không bị bỏ sót, miễn là không xoá bit." / "false negative = 0 ở cả 4 cấu hình đo" | nhịp 5 | FACT (suy ra) | S1 (suy ra), E1 | V | — | S1 không có câu nguyên văn "không false negative"; hệ quả trực tiếp của cơ chế (bit đã đặt thì không bị xoá). E1: cột `false_neg` = 0 ở 4 dòng, có assert. Điều kiện "miễn là không xoá bit" có mặt đúng chỗ. Đã tự đo lại. |
| 9 | "Đổi bộ nhớ lấy độ chính xác" | nhịp 6 | FACT | S1 §1, S3, E1 | V | — | S1: "space savings often outweigh this drawback when the probability of an error is made sufficiently low"; S3: "more accurate by allowing them to consume more RAM"; E1 assert 4>8>10>16. |
| 10 | 4 bit/phần tử sai "khoảng 15%" (đo 15.1%, công thức 14.7%) | nhịp 6 | FACT | E1, S1 | V | — | Tự đo lại: 15080/100000 = 15.08%; công thức (1-e^(-3/4))^3 = 0.14689 → 14.7%. "15.1%" trên hình là 15.08 làm tròn; "khoảng 15%" trong VO hợp lý. |
| 11 | 8 bit, k=6: "2.3%" (đo 2.27%, công thức 2.16%) | nhịp 6 | FACT | E1, S1 | V | — | Đo 2266/100000 = 2.266% → 2.27%; VO 2.3% (làm tròn 1 chữ số, kèm "khoảng"). Công thức 0.021577 → 2.16%. |
| 12 | 10 bit, k=7: đo 0.80%, công thức 0.82% | nhịp 6 (hình) | FACT | E1, S1 | V | — | Đo 803/100000 = 0.803%; công thức 0.008194 → 0.82%. |
| 13 | 16 bit, k=11: "khoảng 0.04%" (đo 0.04%, công thức 0.05%) | nhịp 6 | FACT | E1, S1 | P | minor m2 | Số đếm thật 45/100000 = **0.045%**; công thức 0.0459% → 0.05%. "0.04%" là kết quả cắt cụt do `%.4f` in 0.0004; làm tròn thường cho 0.05% (hoặc 0.045%). Dùng "0.04%" làm cột "đo" bên cạnh công thức "0.05%" tạo cảm giác lệch hơn thực tế (0.045 vs 0.046). Xem m2. Không phải lỗi lớn vì VO có "khoảng". |
| 14 | "Số đo khớp gần công thức, vốn chỉ là xấp xỉ." / `f = (1 - e^(-kn/m))^k` (xấp xỉ) | nhịp 6 | FACT | S1 §2 | V | — | S1: p ≈ e^(-kn/m), "very close (within O(1/m)) approximation"; giả định hàm băm ngẫu nhiên hoàn hảo; "silently assume kn < m". Cả 4 cấu hình thoả kn<m. Nhãn "xấp xỉ" và "một cấu hình đo, không phải mọi trường hợp" có đủ. |
| 15 | Bảng ghi k=3, 6, 7, 11 (đổi theo bit/phần tử) | nhịp 6 (hình) | FACT | E1, S1 | V | — | k = round(ln2·m/n) theo S1 (k tối ưu = ln2·m/n). VO không nói k đổi; hình có cột k. Nit n1. |
| 16 | Bigtable dùng Bloom filter để biết SSTable có thể chứa dữ liệu không, giảm số lần đọc đĩa | nhịp 7 | FACT | S2 | P | minor m3 | S2 (tự đọc): "Clients can specify that Bloom filters should be created for SSTables in a particular locality group. A Bloom filter allows us to ask whether an SSTable might contain any data for a specified row/column pair. For certain applications, a small amount of tablet server memory used for storing Bloom filters drastically reduces the number of disk seeks required for read operations. Our use of Bloom filters also implies that most lookups for non-existent rows or columns do not need to touch disk." Khớp nội dung, nhưng bản gốc là tính năng tuỳ chọn theo locality group và "for certain applications"; VO/thẻ nói trơn "Bigtable dùng nó". Chỉ nói giảm số lần đọc đĩa, không nói "nhanh hơn" cụ thể, đúng mức. Xem m3. |
| 17 | Thẻ Cassandra: `bloom_filter_fp_chance` mặc định 0.01 (0.1 với LCS); hạ 0.1 → 0.01 cần khoảng 3 lần bộ nhớ | nhịp 7 (chỉ hình) | FACT | S3 | V | minor m4 | **Đã tự mở và đọc toàn trang.** Nguyên văn: "The default value for bloom_filter_fp_chance is 0.1 for tables using LeveledCompactionStrategy and 0.01 for all other cases." và "the bloom filter for bloom_filter_fp_chance = 0.01 will require about three times as much memory as the same table with bloom_filter_fp_chance = 0.1." Số và điều kiện đều xác nhận, nên **giữ được thẻ**. Lưu ý m4: trang không có số phiên bản rõ (banner trang ghi "prerelease version"), và 3 lần là "cùng một bảng". Không có lý do bỏ thẻ. |
| 18 | "Bloom filter không lưu phần tử nên không liệt kê được." | nhịp 8 | FACT (suy ra) | S1 (suy ra) | V | nit n2 | Đúng về cấu trúc: chỉ mảng bit, không có danh sách phần tử, chỉ trả lời membership (S1 §1 "representing a set ... to support membership queries"). Không có câu nguyên văn trong S1; script đã ghi nó là suy ra trong ghi chú, nhưng nhãn bảng ghi `FACT [S1 §2.5, E1]`. Nên ghi "suy ra từ cấu trúc". |
| 19 | Đặt bit về 0 để xoá làm hỏng bộ lọc vì bit dùng chung; cần counting Bloom filter | nhịp 8 | FACT | S1 §2.5 | V | — | Khớp nguyên văn: "we may be setting a location to 0 that is hashed to by some other element in the set. In this case, the Bloom filter no longer correctly reflects all elements in the set." và counting Bloom filter (Fan et al., counter thay bit). |
| 20 | "xoá bit của `user0` → 2 phần tử thật bị báo 'chắc chắn không có'" (m=8000, k=6, n=1000) | nhịp 8 | FACT (đo) | E1 | V | — | Chạy lại: `...reported 'definitely not': 2`. Là kết quả của đúng cấu hình đó, nhãn nêu cấu hình. VO không nói con số 2. |
| 21 | "Chắc chắn không có thì bỏ qua việc tốn kém. Có thể có thì vẫn phải kiểm tra ở nguồn thật." | nhịp 9 | FACT (suy ra) | S1, S2, S3 | V | — | Suy luận hợp lệ từ ngữ nghĩa "probably exists"; S3: Cassandra "may scan an SSTable for a row, only to find that it does not exist". Script khai báo đây là suy luận. Chấp nhận. |
| 22 | Tiêu đề "Bloom Filter: trả lời nhanh nhưng có thể sai?" | tiêu đề | hook | — | P | minor m5 | Từ "nhanh" không được nội dung chứng minh: không có benchmark tốc độ, S2 chỉ nói giảm số lần đọc đĩa. Xem m5. "Có thể sai" được chứng minh (false positive). |
| 23 | Không có OPINION/EXPERIENCE/UNVERIFIED | toàn script | — | — | V | — | Đúng; không có ý kiến cá nhân, không có kinh nghiệm cần ẩn danh. Không nhắc "bài gốc 1970", không "không bao giờ sai", không tên sản phẩm khác (đã grep: 1970 chỉ nằm trong danh sách "bỏ khỏi hình/VO" và ghi chú không dùng). Một nhắc "Cassandra" chỉ ở thẻ nguồn có tên docs chính thức (hạng A, được phép). |
| 24 | "Dòng dài nhất ... là 52 ký tự gồm thụt lề" | mục Code | format | E1 | P | minor m6 | Đo thực: dòng `        return all(self.bits[p] for p in self._idx(item))` = **57** ký tự (dòng 22 file). Chỉ sai con số trong ghi chú bố cục, không phải code; storyboard phải xử lý theo 57. |

## Soi các điểm được yêu cầu

1. **"Chỉ sai một hướng"**: đúng khi chỉ thêm, không xoá bit. VO nhịp 1 nói trơn, nhịp 5 nêu điều kiện ("miễn là không xoá bit"), nhịp 8 nêu phản ví dụ có số đo. Không có chỗ nói "không bao giờ sai". Chấp nhận, minor m1 để hook chặt hơn. Không phải major vì điều kiện nằm trong cùng video và được chứng minh bằng demo xoá.
2. **Công thức là xấp xỉ**: S1 xác nhận (p ≈ e^(-kn/m), giả định hàm băm ngẫu nhiên hoàn hảo, kn<m). VO và hình đều nói "xấp xỉ". Đạt.
3. **"Không liệt kê được" và "phải kiểm tra ở nguồn thật"**: cả hai là suy luận, không có câu nguyên văn trong nguồn; suy luận đúng và nhỏ, không đưa sự kiện mới. Đạt (n2).
4. **Bigtable**: chỉ khẳng định giảm số lần đọc đĩa, không nói "nhanh gấp N lần", không nói "hiện nay". Phạm vi hơi rộng so với "for certain applications" (m3).
5. **"nhanh" trong tiêu đề**: không có benchmark, S2 không đo thời gian. Đề xuất đổi (m5). Hook #1 (VO) không dùng "nhanh", nên VO không bị ảnh hưởng.
6. **Ví dụ tên đăng nhập**: có nhãn giả định ở VO nhịp 1, trên hình nhịp 1 và nhịp 9. Không nói tên dịch vụ thật. Đạt.
7. **Không "bài gốc 1970 nói"**: đúng. Chỉ S1 §1 nhắc "Burton Bloom introduced Bloom filters in the 1970s [Bloom 70]", script không dùng.

## Đơn giản hoá

- "Chỉ có hai câu trả lời": đúng về ngữ nghĩa API; không biến thành sai.
- "Đổi bộ nhớ lấy độ chính xác": đúng, có số đo kèm điều kiện.
- "Có thể có thì phải kiểm tra ở nguồn thật": đúng trong dùng làm bộ lọc sơ bộ; không nói thay thế được database (đúng, đã bỏ).
- Số đo là một cấu hình (SHA-256 có salt, user0..999, guest0..99999, Python 3.9.6); có nhãn, không khái quát.

## Code

- File: `research/code/bloom_demo.py`, `output.txt` · Python 3.9.6, `python3 -I`, macOS arm64 · chạy lại 2026-12-06: rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng (khớp từng ký tự).
- Đếm thô tự chạy lại (nhập module, không sửa file): false positive 15080 / 2266 / 803 / 45 trên 100000; false negative 0 (assert trong `measure`).
- Code hiện trên hình = dòng 17–22 của `bloom_demo.py` (`add`, `might_contain`), trích đúng, ASCII, đúng lớp. Hàm `_idx` không hiện, đã nói rõ.
- Dòng dài nhất 57 ký tự (m6), không phải 52.
- Mọi số trên màn hình có nguồn: E1 hoặc S3. ID `[S#]` đều có trong `sources.md`.
- Nhận xét ngoài phạm vi: `assert abs(fp - theory) < 0.3 * theory + 0.002` là ngưỡng lỏng, chỉ để kiểm hợp lý; không ảnh hưởng lời nói.

## Hook & tiêu đề

Hook #1 (tên đăng nhập, mảng bit nhỏ, đôi khi sai, một hướng) được chứng minh ở nhịp 4–5, 8. Không clickbait. Từ "nhanh" ở tiêu đề: m5.

## Bảo mật, PII, ẩn danh

- [x] Không PII, không credentials, không tên công ty/khách hàng; `an`, `binh`, `chi`, `dung` là tên giả, rất phổ biến, không liên hệ người thật.
- [x] Ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Bảo mật: không phải nội dung tấn công. SHA-256 chỉ dùng làm hàm băm phân phối; không có exploit, payload, CVE.
- [x] Không có tài sản bên thứ ba mới cần license từ phần này (không có asset; `assets/LICENSES.md` còn do storyboard/production).

## Lỗi và đề xuất (nguyên văn thay thế)

### Minor
- **m1 — Nhịp 1 "chỉ sai theo một hướng" trơn.** Đề xuất VO: "...nhưng đôi khi trả lời sai, và chỉ sai theo một hướng, khi ta chỉ thêm phần tử." Hoặc giữ nguyên nếu quá dài, vì nhịp 5 và 8 đã nêu điều kiện; khi đó giữ "miễn là không xoá bit" trong danh sách không cắt (đã có).
- **m2 — 16 bit: "đo 0.04%".** Đếm thật là 45/100000 = 0.045%. Đề xuất hình: `16 bit · k=11 · đo 0.045% · công thức 0.046%` (hoặc làm tròn cùng cách: `đo 0.05% · công thức 0.05%`). VO "khoảng 0.04%" đổi thành "khoảng 0.05%" (hoặc "dưới 0.1%"). Pronunciation.tsv cần cập nhật theo.
- **m3 — Nhịp 7 Bigtable nói trơn.** Đề xuất VO: "Bigtable có thể dùng nó để biết một SSTable có thể chứa dữ liệu hay không, giảm số lần đọc đĩa." Thẻ nguồn: "...Bloom filter (tuỳ chọn, theo locality group) giảm số lần đọc đĩa ở một số ứng dụng; phần lớn truy vấn hàng/cột không tồn tại không chạm đĩa."
- **m4 — Thẻ Cassandra.** Giữ thẻ (đã xác nhận). Đề xuất thêm "cùng một bảng" và mốc: "Cassandra docs (đọc 2026-12-06): `bloom_filter_fp_chance` mặc định 0.01 (0.1 với LeveledCompactionStrategy); cùng một bảng, 0.01 cần khoảng 3 lần bộ nhớ so với 0.1. Số trong tài liệu Cassandra, không phải quy luật chung." Ghi lại URL gốc/phiên bản nếu có.
- **m5 — Tiêu đề "trả lời nhanh nhưng có thể sai?".** Nội dung không chứng minh "nhanh". Đề xuất: `Bloom Filter: trả lời nhỏ gọn, có thể sai?` hoặc `Bloom Filter: chắc chắn không có, hoặc có thể có`. Nếu giữ "nhanh" thì phải thêm bằng chứng (benchmark có nguồn) và hiện nay chưa có.
- **m6 — Độ dài dòng code.** Sửa ghi chú: "57 ký tự gồm thụt lề" (không phải 52). Storyboard giảm cỡ chữ hoặc tách dòng, không đổi code.

### Nit
- **n1** — Nhịp 6: VO không nói k đổi theo cấu hình; hình có cột k. Có thể thêm chú thích "k chọn gần tối ưu" trên hình.
- **n2** — Nhịp 8 và 9: đổi nhãn bảng cho "không liệt kê được" thành `FACT (suy ra từ cấu trúc) [S1]`.

## Ghi chú cho TTS/pronunciation
`pronunciation.tsv` đủ cho "15%", "2.3%", "0.04%". Nếu sửa m2 phải thêm/đổi mục tương ứng. Chưa nghe thử (đánh dấu `ear?`), thuộc QA.

## Delta sau gate

Ngày 2026-12-06, scriptwriter áp dụng các minor theo hướng làm rõ/làm mềm; không thêm khẳng định mới; gate fact_check vẫn `passed`; `status.yaml` stage: storyboard. Không chạy TTS (chưa tổng hợp thử).

- **m1** (script nhịp 1, VO): "chỉ sai theo một hướng" -> "chỉ sai theo một hướng, khi ta chỉ thêm phần tử."
- **m2** (script nhịp 6, VO + bảng hình; pronunciation.tsv; ghi chú số liệu và danh sách cắt): VO "16 bit khoảng 0.04%" -> "khoảng 0.05%" (0.045% làm tròn); hình `16 bit · k=11 · đo 0.045% (45/100000) · công thức 0.046%`; pronunciation.tsv mục `0.04%` -> `0.05%` = "không phẩy không năm phần trăm". Các dòng 4/8/10 bit giữ nguyên.
- **m3** (nhịp 7): VO "Bigtable dùng nó" -> "Bigtable có thể dùng nó"; thẻ nguồn thêm "(tuỳ chọn, theo locality group)" và "ở một số ứng dụng".
- **m4** (nhịp 7, thẻ Cassandra): thêm mốc "đọc 2026-12-06; trang ghi prerelease" và "cùng một bảng, 0.01 cần khoảng 3 lần bộ nhớ so với 0.1".
- **m5** (nhịp 1, tiêu đề hình; phương án hook #1 giữ nguyên VO): "Bloom Filter: trả lời nhanh nhưng có thể sai?" -> "Bloom Filter: trả lời nhỏ gọn, có thể sai?". Lưu ý: dòng `title` trong `status.yaml` và tiêu đề file script vẫn còn chữ "nhanh" (tên tập/slug, không phải tiêu đề hình); publisher/storyboard cân nhắc khi đặt tiêu đề đăng.
- **m6** (mục Code): "52 ký tự" -> "57 ký tự gồm thụt lề".
- **n1**: không áp dụng (không bắt buộc).
- **n2** (cột Nhãn nhịp 8 và 9): "không liệt kê được" ghi `FACT (suy ra từ cấu trúc) [S1]`; nhịp 9 ghi `FACT (suy ra từ ngữ nghĩa "có thể có")`.
- Hệ quả: VO nhịp 1 dài thêm 5 từ ("khi ta chỉ thêm phần tử") và nhịp 7 thêm 1 từ ("có thể"); số từ ghi ở đầu script (268) chưa cập nhật, khoảng 274; vẫn phải đo thật bằng `render.py` và cắt theo "Thứ tự cắt" nếu > 82 s.

## Delta chữ trên hình (video đã dựng, bauhaus-shapes)

Ngày 2026-12-06. Đã đọc `storyboard.md` (bảng chữ trên màn hình), `video/onscreen.json`, mọi chuỗi trong `video/film.js`, `video/timeline.json`; chạy lại `python3 -I research/code/bloom_demo.py` (diff với `output.txt` rỗng, ALL ASSERTS PASSED); mở lại S2 (PDF Bigtable, đoạn Bloom filters) và S3 (trang Cassandra). **Kết quả: PASS, 0 blocker, 0 major, 2 minor, 3 nit. `gates.fact_check` giữ `passed`.**

| Mục | Kết luận | Mức |
|---|---|---|
| Chú giải nhịp 1 `bit 0` / `bit 1` / `phép băm` (ô nhạt, ô xanh dương, chấm xanh lá) | V. Mô tả màu/hình, không đưa số liệu; khớp mảng 16 ô và 3 mũi tên dò của `an` (ô 9, 2, 8). | - |
| `SSTable` x3 + hình ba ô (hai ô gạch chéo, một ô vàng) 54.94-60.4s | V có điều kiện. Màu nhạt = "chắc chắn không có", vàng = "có thể có" (nhất quán nhịp 2, 4); khớp S2 "whether an SSTable might contain any data". Là hình minh hoạ, không phải số liệu: tỉ lệ 2/3 không mang nghĩa. Chưa có nhãn "minh hoạ" riêng trên hình này. | nit n3 |
| Thẻ Bigtable | V. Khớp S2 (tự đọc lại PDF): "particular locality group", "For certain applications", "drastically reduces the number of disk seeks", "most lookups for non-existent rows or columns do not need to touch disk". Có OSDI 2006 (đúng năm, không nói "hiện nay"); bỏ "drastically" là làm nhẹ, đúng. Thẻ là diễn đạt lại tiếng Việt, không phải trích nguyên văn nhưng không dùng ngoặc kép nên không sai. | - |
| Thẻ Cassandra | V. Tự fetch lại: trang ghi "You are viewing the documentation for a prerelease version"; mặc định 0.1 với LeveledCompactionStrategy, 0.01 cho các trường hợp khác; 0.01 "will require about three times as much memory" so với 0.1 cho cùng bảng. Thẻ viết tắt "LCS" (script gốc viết đầy đủ): người xem không rành có thể không hiểu LCS. | nit n4 |
| Nhịp 8: xoá 3 bit của `an` thì `binh` tắt do dùng chung ô 2 | V. Dựng lại bằng code (m=16, k=3, an/binh/chi): xoá bit [9,2,8] -> `0101001000100010`; `an` False, `binh` False (ô 2; binh dùng [6,2,3]), `chi` True. Đúng cơ chế (S1 §2.5) và khớp script "xoá làm hỏng vì bit dùng chung". Hình không nói "không xoá được" tuyệt đối; thẻ `counting Bloom filter = biến thể cho phép xoá` giữ đúng nghĩa (storyboard/script không có câu "không xoá được"). | - |
| Nhịp 8: số `2` (65.06s) và minh hoạ chỉ hỏng 1 phần tử (`binh`) | **Minor m7.** `2 phần tử thật bị báo ...` xuất hiện ở 65.06-65.3s, còn ghi chú `(đo: sau khi xoá bit của user0, 1000 phần tử, k=6)` tới sau (65.92s - 0.2). Trong khoảng ~0.7s người xem thấy hình 16 ô với 1 phần tử hỏng cạnh số 2 và có thể hiểu là kết quả của hình. Số 2 đúng (E1) nhưng thuộc một phép đo khác. Đề xuất: hiện dòng `(đo: ...)` cùng lúc hoặc trước số `2`; hoặc đổi dòng thành `đo riêng: 2 phần tử thật ...`. | minor |
| Chip `chuỗi lạ` / `đã thêm` nhịp 5 | V. Khớp lời đọc. `chuỗi lạ` có 3 ô [6,1,3] đều là bit 1 trong `0111001011100010` (đã kiểm). Lưu ý: ba vị trí này do người dựng chọn tay, không phải kết quả băm của một chuỗi cụ thể; chip không ghi tên chuỗi nên không sai, và `đã thêm` dùng vị trí thật của `an`. | nit n5 |
| `tiny: dung  -> definitely not`, `tiny: an    -> maybe` | V. Khớp từng ký tự `output.txt` (đúng số dấu cách theo `%-5s`). | - |
| Hàng 4 bit `đo 15.08% · công thức 14.69%` | V. 15080/100000 = 15.08%; `(1-e^{-3/4})^3` = 0.146892 -> 14.69%. Script ghi 15.1%/14.7% là cùng số làm tròn 3 chữ số; không mâu thuẫn. Các hàng còn lại: 2.27/2.16 (0.02266/0.021577), 0.80/0.82 (803/0.008194), 0.045/0.046 (45/0.000459) đều đúng. Nit n6: hàng 4 bit dùng 2 chữ số thập phân nhưng script dùng 1; thống nhất nếu sửa script. | nit |
| "2 phần tử" nhịp 8 | Xem m7. Phép đo riêng (n=1000, m=8000, k=6, xoá bit `user0`): chạy lại ra `2`. Nhãn cấu hình có trên hình. | - |
| Mảng `0111001011100010` | V. 16 ký tự, 8 bit 1 tại vị trí 1,2,3,6,8,9,10,14 (= hợp của an{9,2,8}, binh{6,2,3}, chi{10,1,14}); khớp `output.txt`. |  - |
| Tiêu đề "Bloom Filter: trả lời nhỏ gọn, có thể sai?" | V. Khớp brief/script đã sửa; không còn "nhanh" trên hình. **Còn lại (báo để quyết định, không bắt buộc):** `status.yaml title` ("... trả lời nhanh ...") và slug `...tra-loi-nhanh-co-the-sai` còn chữ "nhanh"; nếu dùng làm tiêu đề đăng thì "nhanh" không có bằng chứng trong tập. | nit n7 |
| Rà các chữ khác (cảnh 1-10, `onscreen.json`, `film.js`) | V. Khớp script/storyboard: nhãn giả định (cảnh 1, 9), `false negative = 0 ở cả 4 cấu hình đo (không xoá bit)`, `(xấp xỉ)`, `một cấu hình đo, không phải mọi trường hợp`, `Python 3.9.6` không hiện trên hình. Không có "luôn đúng", "không bao giờ sai", không số liệu ngoài E1/S2/S3. Outro/TTS nhãn đúng quy ước. | - |

### Lỗi cần sửa (nếu muốn)
- **m7 (minor, 65.06-65.92s):** số `2` hiện trước ghi chú "đo: ... 1000 phần tử, k=6"; dễ hiểu nhầm là kết quả của minh hoạ 16 ô (chỉ 1 phần tử hỏng). Hiện ghi chú sớm hơn hoặc cùng lúc.
- **n3 (nit, 54.9-60.4s):** hình ba SSTable thêm nhãn "minh hoạ" (hoặc để ý rằng tỉ lệ 2/3 không có nghĩa).
- **n4 (nit, ~56.6-60s):** thẻ Cassandra viết "LeveledCompactionStrategy" thay "LCS" nếu đủ chỗ.
- **n5, n6, n7:** không bắt buộc (xem bảng).

## Delta chữ trên hình (lần 2)

Ngày 2026-12-06, sau khi sửa QA fail. Đã đọc `storyboard.md` (bảng chữ), `video/film.js` (mọi chuỗi vẽ), `video/onscreen.json`, `video/timeline.json`; chạy lại `python3 -I research/code/bloom_demo.py` (diff `output.txt` rỗng); fetch lại trang Cassandra (S3). **Kết quả: PASS, 0 blocker, 0 major, 0 minor mới, 2 nit. `gates.fact_check` giữ `passed`.**

| Mục | Kết luận | Mức |
|---|---|---|
| Thẻ Cassandra rút gọn `Cassandra (docs prerelease): mặc định 0.01 (0.1 với LCS); 0.01 cần khoảng 3 lần bộ nhớ so với 0.1` (55,4-60,3 s) | V. Trang gốc: banner "prerelease version"; "default value for bloom_filter_fp_chance is 0.1 for tables using LeveledCompactionStrategy and 0.01 for all other cases"; "0.01 will require about three times as much memory as the same table with 0.1". Số và tỉ lệ đúng. "LCS" là viết tắt đúng của LeveledCompactionStrategy nhưng không giải nghĩa: người xem phổ thông không hiểu, không gây hiểu sai. Việc bỏ ngày đọc và câu "không phải quy luật chung": thẻ vẫn gắn rõ "Cassandra (docs prerelease)" và "khoảng"; ngữ cảnh nhịp 7 là nguồn tham chiếu, VO không đọc số này; nguy cơ bị hiểu thành quy luật chung thấp (không có "luôn", "mọi"), nhưng không còn rào "cùng một bảng". | nit n8 |
| Thẻ Bigtable | V. Chuỗi trong `film.js` trùng từng chữ với script/lần fact-check trước. | - |
| Nhịp 8 `phép đo riêng:` / `xoá bit của user0, 1000 phần tử, k=6` / `2 phần tử thật bị báo "chắc chắn không có"` / đĩa `2` | V. Chạy lại: `after clearing bits of user0: ... 'definitely not': 2` (n=1000, m=8000, k=6). Cả 4 phần hiện cùng lúc (tm+0.05..0.3 s, khung riêng `mbox` y 850-1180) và tách khỏi sơ đồ an/binh y 400-640. **m7 / QA M3 đã khắc phục**: số 2 không còn nằm trong sơ đồ, nhãn phép đo hiện cùng thời điểm; hết nguy cơ đọc "2 = an + binh". | resolved |
| Chip `an` (trái, x=400) / `binh` (phải, x=680) | V. Cùng thứ tự nhịp 3 (an trước binh); dấu X ở ô 2 (ô chung); xoá bit an làm binh tắt, đã kiểm bằng code lần 1 (`0101001000100010`). | - |
| `(hình minh hoạ)` dưới ba SSTable | V. Đóng n3: nhãn nói rõ hình không mang số liệu, tỉ lệ 2/3 không mang nghĩa. | resolved |
| Thẻ nguồn Broder & Mitzenmacher (nhịp 2) và hai thẻ phán quyết | V. Chữ `chắc chắn không có` (11,59 s) / `có thể có` (12,53 s) khớp lời đọc và S1 §2; thẻ nguồn `Broder & Mitzenmacher, khảo sát` / `(Internet Mathematics, 2005)` đúng S1 (Vol. 1 No. 4, 2005). Hiện từ 10,4 s tới hết nhịp. Thẻ cùng chữ ở nhịp 4, 9 (`Chắc chắn không có`, `Có thể có`) nhất quán. | - |
| `(xấp xỉ)` hiện 52,85 s | V. Đứng dưới dòng công thức (hiện 52,5 s), S1: công thức là xấp xỉ. Hiện sớm hơn VO "xấp xỉ" (~53,8 s) khoảng 1 s: không sai. | - |
| `Dữ liệu minh hoạ là giả định` (nhịp 9, 72,5 s) và nhãn nhịp 1 | V. Khớp script (mọi tên/số liệu là giả định). | - |
| Rà toàn bộ chuỗi `film.js`/`onscreen.json`: nhịp 1 (tiêu đề, `"an" đã có chưa?`, chú giải), 3-6 (chip, `chuỗi lạ`, `đã thêm`, bảng 4 hàng 15.08/14.69, 2.27/2.16, 0.80/0.82, 0.045/0.046 `(45/100000)`, `một cấu hình đo, không phải mọi trường hợp`), 8 (`không lưu phần tử → không liệt kê được`, `counting Bloom filter = biến thể cho phép xoá`), 10 (outro, TTS) | V. Không chữ nào ngoài bảng storyboard/script; số đều khớp `output.txt`/công thức; không có khẳng định tuyệt đối, PII, nội dung tấn công. | - |

Nit (không chặn):
- **n8 (thẻ Cassandra):** "mặc định 0.01" không nêu tham số (xác suất sai) nên người xem phổ thông có thể không rõ 0.01 là gì; "LCS" chưa giải nghĩa. Nếu còn chỗ: `xác suất sai mặc định 0.01 (0.1 với LCS)` hoặc thêm "cùng một bảng". Không bắt buộc.
- **n7 (còn lại từ lần 1):** `status.yaml title` và slug còn chữ "nhanh"; cân nhắc khi đặt tiêu đề đăng.

## Delta chữ trên hình (lần 3)

Ngày 2026-12-06, sau khi rút gọn hai thẻ nguồn nhịp 7. Đã đọc `video/film.js` (mọi chuỗi vẽ), `video/onscreen.json`; chạy lại `python3 -I research/code/bloom_demo.py` (diff `output.txt` rỗng); mở lại S2 (PDF Bigtable, §Bloom filters) và S3 (trang Cassandra). **Kết quả: PASS, 0 blocker, 0 major, 0 minor, 1 nit. `gates.fact_check` giữ `passed`.**

| Mục | Kết luận | Mức |
|---|---|---|
| Thẻ Bigtable mới `Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa` | V. PDF: "allowing clients to specify that Bloom filters should be created for SSTables in a particular locality group" (tức tuỳ chọn); "For certain applications ... drastically reduces the number of disk seeks". Chữ "tuỳ chọn" đúng và là rào chính; không nói luôn bật, không nói luôn giảm. Còn chút mơ hồ: "giảm số lần đọc đĩa" không còn rào "ở một số ứng dụng" nên đứng riêng có thể đọc là giảm chung chung; nhưng đã đi cùng "tuỳ chọn" và VO nhịp 7 dùng "có thể", mức mạnh không vượt nguồn. | nit n9 |
| Thẻ Cassandra mới `Cassandra (docs): xác suất sai mặc định 0.01 (0.1 với LCS)` | V. Trang: "default value for bloom_filter_fp_chance is 0.1 for tables using LeveledCompactionStrategy and 0.01 for all other cases". "xác suất sai" = false positive chance, đúng; "(docs)" đúng. Bỏ "prerelease": trang vẫn ghi banner "prerelease version" (bản chọn hiển thị 5.0); bỏ chữ này không làm thẻ mạnh hơn nguồn vì thẻ chỉ nêu giá trị mặc định, nhưng mất thông tin phiên bản. `LCS` chưa giải nghĩa: không sai nghĩa, chỉ khó hiểu với người xem phổ thông (nit đã nêu ở n8). Việc bỏ "3 lần bộ nhớ" chỉ làm thẻ yếu đi, không sai. | nit n10 |
| Rà mọi chuỗi `film.js` / `onscreen.json` | V. Không chuỗi lạ ngoài bảng/script: chip (an, binh, chi, đã thêm, chuỗi lạ), chú giải (bit 0/bit 1/phép băm/SSTable), nhãn nhịp 8, 4 hàng đo (15.08/14.69, 2.27/2.16, 0.80/0.82, 0.045/0.046), `tiny: ...`, `Python 3.9.6` đều như lần 2. Số đều khớp `output.txt`. | - |
| Chạy lại code | `bloom_demo.py` diff `output.txt` rỗng. | - |

Chi tiết đã bỏ khỏi hình (còn đúng nguồn, nên đưa vào `publish.md` nếu muốn): Google + OSDI 2006 (S2); "theo locality group", "ở một số ứng dụng", "phần lớn truy vấn hàng/cột không tồn tại không chạm đĩa" (S2); trang Cassandra là bản prerelease (5.0 trên bộ chọn), "0.01 cần khoảng 3 lần bộ nhớ so với 0.1 cho cùng một bảng", "đây là số trong tài liệu, không phải quy luật chung" (S3). Lưu ý script.vi.md dòng 28 và 79-80 vẫn mô tả thẻ cũ; scriptwriter nên đồng bộ với chữ trên hình mới.
