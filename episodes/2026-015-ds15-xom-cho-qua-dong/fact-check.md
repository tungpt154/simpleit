# Fact-check — 2026-015-ds15-xom-cho-qua-dong

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** failed (0 blocker · 1 major · 3 minor)

Phương pháp: tải lại S1–S6 (Azure Sharding pattern, Azure WAF partition-data, MongoDB Hashed Sharding & Choose a Shard Key, DynamoDB partition-key & write-sharding), đối chiếu nguyên văn. Mọi câu trích **có thật, đúng nguyên văn**. Đã đọc thêm phần mô tả bốn chiến lược (lookup, range, hash, geographic) của S1 để đánh giá cách script xếp "chia theo xóm".

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | 5.000+ người; xóm Thượng dăm người, xóm Bến vài chục, xóm Chợ hàng trăm, đông gấp mười; ông Lành đổi cách chia: tên chủ hộ → quy tắc cố định → sổ 1–5; cái giá: tra "cả xóm Chợ" phải lật đủ năm cuốn | VO nhịp 1–6 | ASSUMPTION | — | hư cấu; ẩn dụ hash (bàn tính ra một số cố định từ tên) **đúng**, cái giá **đúng** (S3: range query thành broadcast) | — | — |
| 2 | "một shard bị dồn việc hơn hẳn các shard khác gọi là hot partition — phân vùng nóng" | VO + on-screen nhịp 7 | FACT | S2 | verified ("A partition that experiences disproportionately high access rates or load compared to other partitions"). Glossary dự án: "mảnh nóng (hot partition)" — script dùng "phân vùng nóng". | minor | Dùng "mảnh nóng" theo glossary (và khớp "chia mảnh dữ liệu" ở tập 14), hoặc cập nhật glossary trước. |
| 3 | "Gốc rễ là dữ liệu lệch — data skew — vì shard key chia không đều: xóm thì đông, xóm thì vắng." | VO + on-screen nhịp 8 | FACT | S1, S2 | partially. S1 "Data skew… leads to hotspots" đúng; nhưng hot partition còn đến từ **lượt truy cập lệch** dù dữ liệu đều — và S2 nhấn mạnh "The shards don't have to be the same size. It's more important to balance the number of requests", đúng là ý của câu kết tập này. Nói "gốc rễ là dữ liệu lệch" làm yếu câu kết. | minor | VO: "Gốc rễ là phân bố lệch — **data skew** — vì **shard key** chia không đều: xóm thì đông người, đông việc; xóm thì vắng." On-screen: `data skew` = dữ liệu hoặc lượt hỏi dồn về một chỗ. |
| 4 | "Chia theo nhóm, hay theo khoảng khoá liền nhau — range partitioning — giữ dòng gần nhau ở một chỗ: hỏi theo nhóm thì nhanh, nhưng dễ lệch." · on-screen `range partitioning` · + hỏi theo nhóm nhanh · − dễ lệch | VO + on-screen nhịp 9 | FACT | S1 | **partially — gây nhầm.** Từng mảnh đều có nguồn (S1 range: "works well with range queries… doesn't balance load evenly"; geographic: "that region's shard carries a disproportionate share"). Nhưng (a) câu VO đặt "chia theo nhóm" và "theo khoảng" chung một nhãn `range partitioning`; người xem vừa nghe "shard key = tên xóm" (nhịp 8) sẽ hiểu **chia theo xóm = range partitioning**. Sai: chia theo một tập giá trị rời (xóm) là kiểu lookup/list/geographic theo S1, không phải range. (b) On-screen gắn cho range ưu điểm "**hỏi theo nhóm** nhanh" — ưu điểm thật của range là **hỏi theo khoảng** (vd. tên từ A đến E, ngày 1–7); với range theo tên chủ hộ, "cả xóm Chợ" vẫn phải hỏi mọi sổ. Ghi chú writer nói "không khẳng định chia theo xóm là range" — nhưng câu chữ trên màn hình làm người xem kết luận đúng như thế. Kết quả: phần so sánh hash vs range (khái niệm liên quan bắt buộc theo outline) bị mờ. | **major** | Tách rõ hai kiểu, gắn đúng ưu điểm: **VO:** "Chia theo xóm là chia theo nhóm. Còn chia theo khoảng khoá liền nhau, như tên vần A đến E một sổ, gọi là **range partitioning**. Cả hai giữ dòng gần nhau ở một chỗ — hỏi theo nhóm, theo khoảng thì nhanh — nhưng dễ lệch." · **On-screen:** theo nhóm (xóm) · `range partitioning` = theo khoảng (A–E, F–K…) · + hỏi theo nhóm/khoảng nhanh · − dễ lệch. (Nếu thiếu âm tiết: bỏ "như tên vần A đến E một sổ" ở VO, để ví dụ ở on-screen/visual "dải khoá A–Z".) |
| 5 | "Cách mới là hash partitioning: tính một con số từ khoá, rồi chia theo số đó. Tải rải đều hơn. Nhưng hộ cùng xóm nằm rải rác — hỏi cả xóm thì phải hỏi mọi shard." | VO + on-screen nhịp 10 | FACT | S1, S3 | verified (S1 "computes the shard… based on a hash"; "reduces the chance of hotspots" — VO "đều hơn", không nói "luôn đều": đúng; S3 "more even data distribution… at the cost of… Broadcast Operations… ranged query"). | — | — |
| 6 | "Và hash không cứu được một khoá quá nóng: cùng một khoá luôn ra cùng một số. Quầy bà Hai, ngày ghi cả trăm dòng — vẫn dồn vào đúng một cuốn." · ⚠ **1 khoá quá nóng → vẫn 1 shard** | VO + on-screen nhịp 11 | FACT (suy luận) | S4, S6 | verified — **suy luận đúng và đủ căn cứ**: hash là hàm xác định; S4 "Each unique shard key value can exist on no more than a single chunk at any given time" và khoá tần suất cao "can become a bottleneck"; S6 cần kỹ thuật riêng (thêm hậu tố) để tránh "a single 'hot' partition key value taking all of the workload". Đúng sắc thái ⚠ của outline. Chi tiết nhỏ: khoá đã chọn ở nhịp 6 là **tên chủ hộ**, nên ví dụ nên là *hộ* bà Hai chứ không phải *quầy*. | minor | VO: "…**Hộ** bà Hai buôn gạo, ngày ghi cả trăm dòng — vẫn dồn vào đúng một cuốn." |
| 7 | "Khác với làng ở chỗ: máy tính hash trong nháy mắt. Nhưng nếu chỉ chia lấy dư, thêm một shard là phần lớn khoá phải đổi chỗ." · `hash(key) mod N` | VO + on-screen nhịp 12 | FACT | S1 | verified (nguyên văn "With a standard hash function, such as hash(key) mod N, adding or removing a shard reassigns most keys"; "nếu chỉ chia lấy dư" giữ đúng để không nói sai về consistent hashing). Ký hiệu là pseudo-code, đã ghi rõ trong script. | — | — |
| 8 | "Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc." | câu kết | OPINION (câu của series) | S2 | đúng kỹ thuật (S2 "It's more important to balance the number of requests"). Không phải tục ngữ. | — | — |
| 9 | "Nhưng rồi… cả chợ ngày nào cũng hỏi kho: 'Giá gạo hôm nay bao nhiêu?'" | teaser | ASSUMPTION | outline tập 16 | khớp outline và mở đầu script tập 16 | — | — |

## Đánh giá riêng: "chia theo xóm" vs range vs hash
- Tập 14 chọn khoá = tên xóm → về bản chất là chia theo **nhóm giá trị rời** (S1: lookup/geographic; trong nhiều database gọi là list partitioning), không phải range. Writer biết điều này (ghi chú), nhưng câu chữ nhịp 9 vẫn khiến người xem đánh đồng → **confusing**, cần sửa (#4).
- Phần hash (nhịp 6, 10, 11, 12) **đúng và rõ**: rải đều hơn, đổi lại hỏi theo nhóm/khoảng phải hỏi mọi shard, không cứu được một khoá đơn lẻ quá nóng, `mod N` làm đổi chỗ hàng loạt.

## Code
- Không có code chạy được; `hash(key) → shard`, `hash(key) mod N` là pseudo-code, đã ghi rõ trong script — chấp nhận.

## Hook & tiêu đề
- "Xóm Chợ quá đông"; hook "Năm cuốn sổ. Một người ngập việc. Bốn người ngồi chơi." được chứng minh ở nhịp 3–5, 7–8. Gợi lại tập 2 hợp lý.

## Nhất quán series
- Năm xóm, ông Lành, bà Hai, chú Tào (teaser) nhất quán bible. Tập này xác lập chợ ở xóm Chợ → xem minor #1 của tập 13 (quầy bà Hai đặt ở xóm Đoài). Không tục ngữ bịa.
- Quan sát (không tính lỗi): kết thúc 95s, vượt khung 70–90s.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh — không áp dụng
- [x] Bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 1 (#4 chia theo xóm bị gộp nhãn với range; ưu điểm range nói sai thành "theo nhóm") · Minor: 3 (#2 thuật ngữ glossary, #3 data skew vs load skew, #6 "quầy" → "hộ")

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 328 từ · timeline kết thúc 90s (trước: 95s).
- Phương pháp: mở lại Azure Sharding pattern (S1), Azure partition-data (S2), MongoDB Hashed Sharding (S3), MongoDB Choose a Shard Key (S4), DynamoDB write sharding (S6) bằng WebFetch/curl. Nguyên văn đã kiểm: S1 range "works well with range queries… doesn't balance load evenly"; geographic "that region's shard carries a disproportionate share of the load"; hash "reduces the chance of hotspots"; "`hash(key) mod N`, adding or removing a shard reassigns most keys"; S2 "Hot partition — A partition that experiences disproportionately high access rates or load…", "It's more important to balance the number of requests."; S3 "more even data distribution… at the cost of reducing Targeted Operations vs. Broadcast Operations"; S4 "Each unique shard key value can exist on no more than a single chunk at any given time"; S6 "a single 'hot' partition key value taking all of the workload". **Tất cả có thật.**

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #4 chia theo xóm bị gộp nhãn range (**major**) | resolved | Nhịp 9 tách rõ: "Chia theo xóm là chia theo một danh sách giá trị: xóm nào sổ nấy. Còn range partitioning chia theo khoảng khoá liền nhau, như tên vần A đến E một sổ: hỏi theo khoảng thì nhanh. Cả hai đều dễ lệch." Ưu điểm của range gắn đúng là **hỏi theo khoảng**. Danh sách giá trị rời ≈ lookup/geographic của S1 (trong nhiều database gọi là list partitioning) — đúng. Nhịp 10 hash: "rải đều hơn" (không tuyệt đối), cái giá hỏi theo nhóm phải hỏi mọi shard — đúng S3. Nhịp 11: hash không cứu được một khoá quá nóng — đúng sắc thái ⚠ outline. |
| #2 "phân vùng nóng" (minor) | resolved | "mảnh nóng" theo glossary. |
| #3 data skew vs load skew (minor) | resolved | "phân bố lệch"; on-screen "dữ liệu hoặc lượt hỏi dồn về một chỗ"; "đông người, đông việc". |
| #6 "quầy" → "hộ" (minor) | resolved | "Hộ bà Hai buôn gạo". |

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa (nguyên văn) |
|---|---|---|---|---|
| N1 | On-screen nhịp 8 | Tập 14 dạy tên `partition key` (= tên xóm); tập 15 dùng `shard key` = tên xóm mà không nối hai tên. S1: "shard key, sometimes referred to as the partition key". Người xem theo series có thể tưởng hai khái niệm. | minor | On-screen nhịp 8: `shard key` (= `partition key`, tập 14) = tên xóm → lệch |

**Nhất quán:** năm sổ xóm (tập 14), hàng người (tập 1), bốn người ngồi chơi (tập 2) đúng; chợ ở xóm Chợ khớp tập 13 v2; teaser dẫn đúng hook tập 16.

**Verdict:** **passed** — 0 blocker · 0 major · 1 minor mới.
