# Fact-check — 2026-017-ds17-bang-gia-noi-doi

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Đã mở lại trực tiếp: S1 (Azure Cache-Aside), S2 (Azure Caching guidance), S3 (AWS Builders' Library), S4 (Fowler — TwoHardThings), S5 (AWS Caching Best Practices). Trích dẫn khớp nguyên văn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–5: bà Hai bán theo giá bảng cũ nên lỗ; 5.000 người; "cả tháng mới đổi giá" | VO/on-screen | ASSUMPTION | — | hư cấu, đã gắn nhãn; có một lỗ hổng logic (xem #2) | — | — |
| 2 | "Bà Hai nhập gạo giá mới, bán theo giá bảng cũ." | VO 5 | ASSUMPTION | — | Chuyện không khớp: nếu bà Hai nhập gạo ở kho với giá mới thì lúc trả tiền bà đã biết giá mới, nên khó tin là bà vẫn bán theo bảng | minor | Đổi VO thành: "Bà Hai lấy gạo ở kho, ghi nợ cuối tháng mới tính. Bà bán theo giá bảng cũ. Cuối tháng cộng sổ: lỗ." — hoặc để người khác (người mua buôn) nhập gạo giá mới. |
| 3 | Ba cách của làng: xoá theo giờ / kho đổi → xoá ngay / ghi giờ chép; "Bảng càng tươi, người càng phải chạy nhiều" | VO/on-screen 6 | ASSUMPTION → ánh xạ | S1, S2 | Cách 1 và 2 ánh xạ đúng sang TTL và invalidate-on-write. Cách 3 ("ghi giờ chép") không được nối với khái niệm kỹ thuật nào ở phần Engineering, mà phần Engineering lại nêu một cách thứ ba khác (write-through) | minor | Hoặc bỏ "ghi giờ chép" khỏi danh sách "ba cách" (để lại như chi tiết hình nền), hoặc đổi VO nhịp 6 thành "Làng bàn ra hai cách… Góc bảng ghi thêm giờ chép cho người xem biết." |
| 4 | "cache invalidation — làm cho bản sao trong cache khỏi nói chuyện cũ" | VO/on-screen 7 | FACT | S1, S2 | verified (S1: "invalidates the corresponding item in the cache") | — | — |
| 5 | Câu "There are only two hard things in Computer Science: cache invalidation and naming things." — "thường được cho là của Phil Karlton" | VO/on-screen 8 | FACT (về việc gán tên) | S4 | verified: Fowler ghi tên Karlton nhưng nói "couldn't find a satisfactory URL"; nơi sớm nhất tìm thấy trên mạng là blog Tim Bray (Bray nghe khoảng 1996–97). Cách nói "thường được cho là" là đủ thận trọng. Nguyên văn câu trích khớp. | — | (Không bắt buộc) Thêm dòng phụ đề tiếng Việt dưới câu trích tiếng Anh: "Chỉ có hai việc khó trong khoa học máy tính: làm mất hiệu lực cache và đặt tên." |
| 6 | "Dữ liệu đã cũ mà vẫn được trả ra gọi là stale data" | VO 9 | FACT | S1 ("detect when cached data becomes stale"), S3 | verified | — | — |
| 7 | "TTL: hết hạn sau một khoảng thời gian. Ngắn quá thì cứ phải vào kho; dài quá thì bảng cũ lâu." | VO 10 | FACT | S1, S2 ("If you make it too short … If you make the period too long, you risk the data becoming stale") | verified | — | — |
| 8 | "ghi vào kho trước, rồi xoá mục trong cache — invalidate on write" | VO 11 | FACT | S2 ("Invalidate on write: Write the change to the data store, and then remove the affected cache entry") | verified | — | — |
| 9 | "ghi kho và sửa bảng trong cùng một lần, đó là write-through: tươi ngay, nhưng ghi chậm hơn" | VO 11 | FACT | S2 ("Update the data store and the cache as part of the same write operation … readers the updated value immediately after a successful write, at the cost of higher write latency and more coordination logic") | verified. Ba khái niệm TTL / invalidate-on-write / write-through được mô tả đúng và phân biệt rõ. | — | — |
| 10 | "máy làm **hàng nghìn** việc cùng lúc, nên thứ tự cũng quan trọng. Xoá bảng trước khi sửa kho, giá cũ có thể bị chép lại ngay." | VO 12 | FACT | S1 (ghi chú "Update the data store before removing the item from the cache …") | verified về thứ tự; "hàng nghìn" là cách nói định lượng không có nguồn (ghi chú script nói đây là cách nói gọn) | minor | Đổi thành "máy làm rất nhiều việc cùng lúc" để không giống một con số. |
| 11 | On-screen "sửa kho trước, xoá cache sau" | on-screen 12 | FACT | S1 | verified (đúng như khuyến nghị; với thời lượng này, không cần nói tới race hiếm gặp còn lại khi làm đúng thứ tự) | — | — |
| 12 | Câu kết "Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật." | cartouche 13 | OPINION | S2 ("always maintain the authoritative copy in your source data store") | đúng về kỹ thuật | — | — |
| 13 | Teaser "bảng bị xoá đúng lúc chợ đông nhất" → "Bảng vừa xoá, cả chợ ùa vào kho" | 14 | ASSUMPTION | outline #18 | khớp tập 18 | — | — |

## Ẩn dụ
- Đã kiểm sắc thái ⚠: **TTL** (hết hạn theo thời gian; giới hạn được độ cũ nhưng không tươi ngay khi nguồn đổi), **invalidate-on-write** (ghi nguồn rồi xoá mục cache; lần đọc sau sẽ miss) và **write-through** (ghi cả hai trong cùng một thao tác; tươi ngay, ghi chậm hơn) đều được mô tả đúng. Việc scriptwriter đổi "sửa bảng" (theo outline) thành "**xoá** dòng" là đúng, vì nếu sửa bảng thì đó là write-through chứ không phải invalidate.
- Câu kết đúng nguyên tắc nguồn sự thật. Cái giá (chạy nhiều hơn / ghi chậm hơn) có nói ra.

## Code
- Không có code.

## Hook & tiêu đề
- Được nội dung chứng minh: có (sau khi sửa #2 thì chặt chẽ hơn). Tiêu đề "Bảng giá nói dối" là cách nói hình ảnh; nhịp 4 cho thấy bảng chỉ "nói chuyện hôm qua", không có ý gán ác ý cho bảng. Chấp nhận được.

## Nhất quán series
- Chú Tào và bà Hai xuất hiện đúng phạm vi bible. Không có tục ngữ bịa. Trích dẫn của người thật (Karlton) được gán thận trọng, có ghi nguồn.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Ghi chú biên tập (không tính là lỗi)
- Có 5 thuật ngữ trên màn hình (cache invalidation, stale data, TTL, invalidate on write, write-through). Outline yêu cầu nói về cả ba cách, nên chấp nhận được, nhưng nên giữ `stale data` ở cỡ chữ nhỏ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #2 (minor, lỗ hổng logic ở nhịp 5) → **đã sửa.** Giờ bà Hai lấy gạo ghi nợ, cuối tháng mới tính. On-screen "Kho tính giá mới — bà bán giá cũ".
- #3 (minor, "ba cách") → **đã sửa** thành "hai cách". "Ghi giờ chép" giờ chỉ còn là chi tiết kể chuyện.
- #10 (minor, "hàng nghìn việc") → **đã sửa** thành "rất nhiều việc" trong VO.

**Lỗi mới:**
- N1 · minor (chỉ trong ghi chú, không lên video) · Ghi chú cho fact-checker ở nhịp 12 vẫn còn câu "'Hàng nghìn việc cùng lúc' là cách nói gọn…", trong khi VO đã sửa. Sửa: đổi thành "'Rất nhiều việc cùng lúc' là cách nói gọn…".

**Nhất quán:** Teaser dẫn đúng sang tập 18. VO 322 âm tiết, kết thúc 92s.

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Changelog
- **2026-10-29 · script v2.1** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" (cụm cố định của series, bible §5). Không đổi nội dung kỹ thuật; gate giữ `passed`.
