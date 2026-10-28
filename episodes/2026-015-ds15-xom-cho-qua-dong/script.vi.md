# Script (vi) — Xóm Chợ quá đông

- **ID:** 2026-015-ds15-xom-cho-qua-dong
- **Series:** Chuyện làng Đình Sinh — tập 15/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.2
- **Số âm tiết (VO):** ~328 → **Ước lượng:** ~88–90s
- **Ý chính:** Chia đều số cuốn sổ chưa chắc chia đều công việc; rải hộ theo một quy tắc trộn đều giúp cân tải, nhưng hỏi theo nhóm khó hơn, và một hộ quá đông việc vẫn dồn vào một cuốn.

## Phương án hook
1. (Hình) Một người giữ sổ bị vây kín giữa đám đông; bốn người giữ sổ khác ngồi quạt dưới gốc đa. VO: "Năm cuốn sổ. Một người ngập việc. Bốn người ngồi chơi."
2. "Chia làm năm rồi — sao vẫn tắc?"
3. "Xóm Chợ đông gấp mười. Và cuốn sổ của xóm ấy nghẹt thở."
**Chọn:** #1 — đối lập hình ảnh rõ, gợi lại tập 2 (Cam ngập việc, bốn người ngồi chơi) nên người xem theo series nhận ra ngay; được giải thích ở nhịp 7–8.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Năm cuốn sổ. Một người ngập việc. Bốn người ngồi chơi. | **5 cuốn sổ — 1 người ngập việc** | Người giữ sổ xóm Chợ bị vây kín; bốn người giữ sổ kia ngồi quạt dưới gốc đa. | ASSUMPTION |
| 2 | 3–9s | Làng Đình Sinh, hơn năm nghìn người. Sổ chia theo xóm, mỗi xóm một người giữ. | Cartouche: **Làng Đình Sinh · 5.000+ người** · `5 xóm → 5 sổ` | Năm cuốn sổ mỏng ở năm mái nhà, nhãn năm xóm (như tập 14). | ASSUMPTION |
| 3 | 9–14s | Xóm Thượng: dăm người. Xóm Bến: vài chục. | **Xóm Thượng: dăm người · Xóm Bến: vài chục** | Người giữ sổ xóm Thượng ngủ gật; xóm Bến có vài người xếp hàng. | ASSUMPTION |
| 4 | 14–24s | Xóm Chợ: hàng trăm. Ai buôn bán cũng dọn về gần chợ — xóm ấy đông gấp mười các xóm khác. | **Xóm Chợ: hàng trăm — đông gấp 10** | Nhà cửa mọc dày quanh chợ; cuốn sổ xóm Chợ phồng dày, người giữ sổ đổ mồ hôi. | ASSUMPTION |
| 5 | 24–29s | Cả làng lại chờ — chờ đúng một người. | **4 sổ rảnh · 1 sổ nghẹt** | Hàng người dài trước một nhà duy nhất — gợi lại hàng người ở tập 1. | ASSUMPTION |
| 6 | 29–43s | Ông Lành đổi cách chia: lấy tên chủ hộ, tính theo một quy tắc cố định ra một số, từ một đến năm. Số nào vào sổ ấy. Cái giá: muốn tra "cả xóm Chợ" phải lật đủ năm cuốn. | **Tên chủ hộ → quy tắc cố định → sổ số 1–5** · **Giá:** tra "cả xóm Chợ" = lật cả 5 cuốn | Ông Lành gảy bàn tính bên một cái tên, ra số "3"; hộ của xóm Chợ toả đều ra năm cuốn sổ. | ASSUMPTION |
| 7 | 43–48s | *(tiếng mõ)* Trong hệ thống, một shard bị dồn việc hơn hẳn các shard khác gọi là **hot partition** — mảnh nóng. | **HOT PARTITION** · mảnh nóng | Tờ giấy lật sang mặt sau. Năm ô shard, một ô đỏ rực, mũi tên dồn vào; biểu tượng sổ xóm Chợ cạnh ô đó. | FACT [S2] |
| 8 | 48–54s | Gốc rễ là phân bố lệch — **data skew** — vì **shard key** chia không đều: xóm thì đông người, đông việc; xóm thì vắng. | `data skew` = dữ liệu hoặc lượt hỏi dồn về một chỗ · `shard key` (= `partition key`, tập 14) = tên xóm → lệch | Năm cột cao thấp khác nhau, một cột vượt hẳn. | FACT [S1][S2] |
| 9 | 54–62s | Chia theo xóm là chia theo một danh sách giá trị: xóm nào sổ nấy. Còn **range partitioning** chia theo khoảng khoá liền nhau, như tên vần A đến E một sổ: hỏi theo khoảng thì nhanh. Cả hai đều dễ lệch. | theo danh sách giá trị (xóm → sổ) · `range partitioning` = theo khoảng (A–E, F–K…) · + hỏi theo khoảng nhanh · − cả hai dễ lệch | Khung chia đôi: bên trái năm nhãn xóm, mỗi nhãn một mũi tên vào một sổ; bên phải dải khoá A–Z cắt thành từng khúc liền nhau, một khúc đông nghịt. | FACT [S1] |
| 10 | 62–69s | Cách mới là **hash partitioning**: tính một con số từ khoá, rồi chia theo số đó. Tải rải đều hơn. Nhưng hộ cùng xóm nằm rải rác — hỏi cả xóm phải hỏi mọi shard. | `hash(key) → shard` · + tải đều hơn · − hỏi theo nhóm/khoảng phải hỏi mọi shard | Các khoá đi qua một "cối xay" `hash`, rơi đều vào năm ô; câu hỏi "cả xóm Chợ" toả ra cả năm ô. | FACT [S1][S3] |
| 11 | 69–76s | Và hash không cứu được một khoá quá nóng: cùng một khoá luôn ra cùng một số. Hộ bà Hai buôn gạo, ngày ghi cả trăm dòng — vẫn dồn vào đúng một cuốn. | ⚠ **1 khoá quá nóng → vẫn 1 shard** | Biểu tượng hộ bà Hai: hàng trăm dòng cùng một khoá chui qua `hash`, cùng rơi vào một ô. | FACT [S4][S6] |
| 12 | 76–81s | Khác với làng ở chỗ: máy tính hash trong nháy mắt. Nhưng nếu chỉ chia lấy dư, thêm shard là phần lớn khoá đổi chỗ. | **Khác với làng:** `hash(key) mod N` → thêm shard, phần lớn khoá phải chuyển | Thêm ô thứ sáu; phần lớn mũi tên đổi hướng, dữ liệu dịch chuyển hàng loạt. | FACT [S1] |
| 13 | 81–86s | Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc. | Cartouche đỏ son: *"Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc."* | Quay về mặt trước tờ tranh: năm người giữ sổ cùng bận vừa phải; con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 86–90s | Nhưng rồi… cả chợ ngày nào cũng hỏi kho: "Giá gạo hôm nay bao nhiêu?" | **Tập sau:** Ai cũng hỏi giá gạo | Hàng người trước kho lương; chú Tào trả lời cùng một câu, mồ hôi nhễ nhại. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code chạy được. Biểu thức `hash(key) → shard` và `hash(key) mod N` là **ký hiệu minh hoạ** (pseudo-code), `hash(key) mod N` lấy nguyên văn từ S1. Thuật ngữ trên màn hình: `hot partition`, `data skew`, `shard key`, `range partitioning`, `hash partitioning`, `shard`.

## Takeaway (1 câu)
Chọn shard key sao cho **công việc** chia đều chứ không chỉ dữ liệu: hash giúp rải đều, đổi lại câu hỏi theo nhóm khó hơn — và một khoá quá nóng vẫn cần cách xử lý riêng.

## Ghi chú cho fact-checker
- "Gấp mười", "dăm người / vài chục / hàng trăm", "5.000+" là **minh hoạ**.
- (v2) **Chia theo xóm ≠ range partitioning.** Theo quyết định của lead, nhịp 9 gọi đúng tên: chia theo xóm là chia theo **một danh sách giá trị rời** (gần lookup/list/geographic strategy trong S1); range partitioning là chia theo **khoảng khoá liền nhau** và có ưu điểm **truy vấn theo khoảng** (S1: range "works well with range queries"). Cả hai đều dễ lệch (S1: range "doesn't balance load evenly"; geographic: "that region's shard carries a disproportionate share of the load"). Không còn gộp chung một nhãn.
- (v2) Nhịp 8: "phân bố lệch" bao gồm cả lượt truy cập lệch, không chỉ dữ liệu lệch — S2: "The shards don't have to be the same size. It's more important to balance the number of requests."
- ⚠ Nhịp 11 (nuance bắt buộc của outline; v2: "hộ bà Hai" vì khoá là tên chủ hộ) — **suy luận** từ nguồn, không có câu nguyên văn: hash là hàm xác định nên cùng một khoá luôn vào cùng một shard; S4 — "Each unique shard key value can exist on no more than a single chunk at any given time"; khoá xuất hiện quá nhiều "can become a bottleneck". S5: mỗi partition DynamoDB có giới hạn throughput. S6 mô tả cách xử lý riêng cho khoá nóng (thêm hậu tố ngẫu nhiên/tính toán vào khoá) — đổi lại phải đọc mọi hậu tố rồi gộp. Không đi vào cách xử lý trong video.
- Nhịp 10: S1 — hash "reduces the chance of hotspots" (giảm khả năng, không loại bỏ); VO dùng "rải đều hơn", không nói "luôn đều". S3: sau hash, khoá "gần nhau" hiếm khi nằm cùng shard nên truy vấn theo khoảng thường phải broadcast.
- Nhịp 12: S1 — "With a standard hash function, such as hash(key) mod N, adding or removing a shard reassigns most keys… Consistent hashing reduces this impact". VO dùng "nếu chỉ chia lấy dư" để không nói sai về consistent hashing. Ẩn dụ bàn tính ở nhịp 6 cũng là "tính ra một số" — điểm khác với làng là tốc độ và chuyện thêm sổ.
- Hình ảnh tiến hoá: năm sổ xóm (tập 14), hàng người dài (tập 1), Cam ngập việc / bốn người ngồi chơi (tập 2) — cùng một bài học "chia việc cho đều", giờ ở tầng dữ liệu.
- Thuật ngữ theo `docs/glossary.md`: "mảnh nóng (hot partition)", "chia mảnh dữ liệu (sharding)".

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` v1 (failed, 1 major · 3 minor) và quyết định của lead: **major** nhịp 9 tách rõ "chia theo danh sách giá trị (xóm)" với `range partitioning` (theo khoảng khoá liền nhau, ưu điểm là hỏi theo khoảng); không gộp nhãn. Minor: "mảnh nóng" theo glossary; nhịp 8 "phân bố lệch" gồm cả lượt hỏi; nhịp 11 "hộ bà Hai" thay "quầy bà Hai" (khớp khoá tên chủ hộ); rút gọn nhịp 2, 3, 6, 10, 12; dồn mốc thời gian để kết thúc ≤ 90s.
- v2.1 (2026-10-26, lead) — theo re-check N1: nối shard key với partition key của tập 14.
- v2.2 (2026-10-28, lead) — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (chỉ đổi câu dẫn, không đổi nội dung kỹ thuật; không cần fact-check lại).
