# Fact-check — 2026-018-ds18-ca-cho-ua-vao-kho

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Đã mở lại trực tiếp: S1 (Vattani và cộng sự, PVLDB 8(8) 2015 — PDF đã được tải về và tách chữ để đọc), S2 (AWS Builders' Library), S3 (AWS Caching Best Practices), S4 (Oracle Coherence 14.1.1 — Refresh-Ahead). Trích dẫn khớp nguyên văn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–5: giờ Thìn xoá bảng, 200 người, năm xóm cùng giờ | VO/on-screen | ASSUMPTION | — | hư cấu, đã gắn nhãn | — | — |
| 2 | Ba lệ: một người đi hỏi / chép trước, xoá sau / mỗi bảng lệch giờ; cái giá "có người canh, có lúc phải đợi" | VO/on-screen 6 | ASSUMPTION → ánh xạ | S1, S2, S3, S4 | ánh xạ đúng: coalescing/locking (những người khác chờ — S1 "have the requests not acquiring the lock wait"), refresh-ahead, TTL jitter | — | — |
| 3 | "cache stampede — hay thundering herd" | VO/on-screen 7 | FACT | S1 ("known as cache stampede"), S3 ("Also known as dog piling, the thundering herd effect"), S2 | verified | — | — |
| 4 | "Một mục được đọc nhiều vừa hết hạn: rất nhiều yêu cầu cùng miss, cùng đi hỏi nguồn. Nguồn chậm đi, yêu cầu lại dồn thêm." | VO 8 | FACT | S1 ("When a frequently-accessed cache item expires, multiple requests … cache miss"; "several concurrent re-computations will increase the time of each individual recomputation by bogging down the system, in turn causing even more requests to be part of the stampede") | verified | — | — |
| 5 | "request coalescing: cùng một câu hỏi, chỉ một yêu cầu đi lấy, những yêu cầu khác chờ kết quả đó" | VO 9 | FACT | S2 ("request coalescing, where the servers or external cache ensure that only one pending request is out for uncached resources") | verified | — | — |
| 6 | "làm mới trước khi hết hạn — refresh-ahead" | VO 10 | FACT | S4 ("reload (refresh) any recently accessed cache entry … before its expiration"; "especially useful if objects are being accessed by a large number of users"), S1 (probabilistic early expiration), S2 (soft TTL) | verified | — | — |
| 7 | "cộng thêm một chút ngẫu nhiên vào thời hạn — TTL jitter — để các mục không hết hạn cùng lúc" | VO 11 | FACT | S3 ("many of your cache keys might expire within the same time window"; "add some randomness to your TTL") | verified. Phạm vi được giới hạn đúng (giúp *nhiều mục* không hết hạn cùng lúc; không nói nó chữa được một khoá đơn lẻ quá nóng). Ghi chú thêm: ví dụ code của AWS `3600 + rand()*120` chỉ cộng thêm, không trừ — script đã không đưa code này lên màn hình, tốt. | — | — |
| 8 | "Khác với làng ở chỗ: **dân làng thấy đám đông thì tự đứng đợi**. Còn các yêu cầu trong máy không biết nhau — việc gom phải được viết sẵn vào hệ thống." | VO 12 | FACT + so sánh ẩn dụ | S2 | Vế kỹ thuật verified. Nhưng vế "dân làng tự đứng đợi" **mâu thuẫn với chính câu chuyện**: nhịp 4–5 cho thấy 200 người thấy nhau mà vẫn cùng chạy vào kho, và phải đến khi cụ Bá "ra lệ" thì mới có việc chờ. Người xem sẽ thấy nhịp này nói ngược lại điều họ vừa xem. | minor | Đổi VO thành: "Khác với làng ở chỗ: dân làng còn nhìn thấy đám đông, được dặn là biết đứng đợi. Các yêu cầu trong máy thì không thấy nhau — việc gom phải được viết sẵn vào hệ thống." |
| 9 | Câu kết "Cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho." | cartouche 13 | OPINION | S2 ("addicted to its cache"; "surge of traffic to downstream services that can lead to outages"; "elevated from a helpful addition … to a necessary and critical part") | đúng về kỹ thuật | — | — |
| 10 | Teaser "xóm Đông chuyển mười bao gạo sang xóm Đoài" → "Mười bao gạo đi nửa đường" | 14 | ASSUMPTION | outline #19 | khớp tập 19 | — | — |

## Ẩn dụ
- Đã kiểm sắc thái ⚠ về các cách chống stampede: cả ba cách (gom yêu cầu, làm mới trước hạn, lệch thời hạn) đều có nguồn A/B và đều được nói đúng mức. Không có câu nào hứa "loại bỏ hoàn toàn" stampede.
- Ẩn dụ "năm bảng ở năm xóm cùng xoá giờ Thìn" thể hiện đúng nhiều bản cache/khoá cùng hết hạn; "200 người trước một bảng" thể hiện đúng một khoá nóng. Hai hình ảnh được tách đúng sang hai biện pháp.
- Câu "Khác với làng" cần sửa (#8) để không tự mâu thuẫn; bài học kỹ thuật thì không sai.

## Code
- Không có code chạy được. `TTL + ngẫu nhiên` chỉ là mô tả ý, đã ghi rõ trong script.

## Hook & tiêu đề
- Được nội dung chứng minh: có (nhịp 4–5).

## Nhất quán series
- Cụ Bá "ra ba lệ" phù hợp vai người quyết định. Hình ảnh lệch giờ gợi lại tập 8 (jitter khi retry) bằng hình, không giảng lại — đúng bible §7.7. Không có tục ngữ bịa.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Ghi chú biên tập (không tính là lỗi)
- Có 5 thuật ngữ trên màn hình. Nên giữ tên chính (cache stampede) ở cỡ chữ to, để ba tên biện pháp ở cỡ nhỏ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 1

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #8 (minor, "Khác với làng" tự mâu thuẫn với nhịp 4–5) → **đã sửa** đúng theo lời đề xuất ("dân làng còn nhìn thấy đám đông, được dặn là biết đứng đợi…").

**Lỗi mới:**
- N1 · minor (nhất quán với bible §4) · Ghi chú nói tập này gợi lại jitter của tập 8 "bằng hình ảnh 'bốc thăm lệch giờ'", nhưng visual nhịp 6 và 11 không có hình bốc thăm. Chỉ có "năm cái mõ đánh ở năm thời điểm khác nhau". Bible §4 ghi "thăm giấy cuộn bốc ngẫu nhiên = jitter". Sửa visual nhịp 6 (ô 3): "mỗi xóm bốc một thăm giấy cuộn để định giờ xoá; năm cái mõ đánh ở năm thời điểm khác nhau". Cách khác là bỏ câu đó khỏi ghi chú.

**Nhất quán:** Hook khớp teaser tập 17. Teaser dẫn đúng sang tập 19. VO 326 âm tiết, kết thúc 92s.

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Changelog (2026-10-29)
- Script v2 → v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (cụm cố định theo bible §5). Chỉ đổi cụm dẫn, không đổi khẳng định kỹ thuật; gate giữ `passed`.
