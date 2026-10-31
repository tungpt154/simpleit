# Fact-check — 2026-021-ds21-bay-phuong-mot-cai-dinh

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** failed

Đã mở lại trực tiếp: S1 (Lewis & Fowler, "Microservices"), S2 (Azure, Microservices architecture style), S3 (Azure, Identify microservice boundaries), S4 (Fowler, MicroservicePremium), S5 (Shopify, "Deconstructing the Monolith"). Trích dẫn khớp nguyên văn. Trang S3 cũng không có cụm "distributed monolith", nên quyết định không đưa cụm này lên video là đúng.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Mỗi công đoạn một phường, mỗi phường một xóm: **than**, nung, rèn, tôi, mài…" và lời giải ở nhịp 6/11: gộp công đoạn, chỉ còn ba phường "Nông cụ", "Nồi", "Sửa xe" | VO 3, 6; visual 6, 11 | ASSUMPTION → ánh xạ | — (nhất quán series) | **Mâu thuẫn với tập 22–23 và làm yếu bài học.** (a) Tập này xếp "than" vào nhóm *công đoạn* phải gộp, nhưng tập 23 (đã có script) lại dựng chuỗi `Than → Rèn → Xe → Chợ`, trong đó phường than là một phường riêng cấp than cho phường rèn. Người xem sẽ thấy làng quay lại đúng kiểu tách theo công đoạn mà tập 21 vừa bảo là sai. (b) Ba phường cuối cùng không có "phường rèn", trong khi tập 22 lấy "phường rèn" làm nhân vật chính và còn nhắc "phường nông cụ" như một phường khác. | **major** | Sửa ở tập 21 (ít tốn công nhất). Nhịp 3 VO: "Mỗi công đoạn một phường, mỗi phường một xóm: nung, rèn, tôi, mài, tra cán…". Nhịp 6 VO: "Chỉ tách những việc độc lập: than cho cả làng, đồ rèn, nồi, sửa xe — mỗi phường làm trọn một việc." Visual nhịp 6/11: gộp lại thành bốn phường "Than", "Rèn", "Nồi", "Sửa xe". (Phường than cấp than cho nhiều phường = một năng lực độc lập, không phải một bước của việc rèn dao.) Nếu muốn giữ nguyên tập 21 thì phải sửa tập 23 cho khớp. |
| 2 | "Lúc hai phường… Lúc bảy phường: mỗi lần chuyển là một lá thư, một lần chờ, một tờ biên nhận"; "Hôm phường tôi nghỉ, sáu phường kia đứng chờ… chờ hai ngày" | VO 4–5 | ASSUMPTION | — | hư cấu, có nhãn; minh hoạ đúng network cost và partial failure | — | — |
| 3 | "microservice: một service nhỏ, chạy riêng, nói chuyện với nhau qua mạng, triển khai độc lập" | VO 7 | FACT | S1 ("suite of small services, each running in its own process and communicating with lightweight mechanisms"; "independently deployable"), S2 | verified | — | — |
| 4 | "gọi qua mạng đắt hơn gọi trong cùng một chỗ. Chuỗi A gọi B, B gọi C càng dài, độ trễ càng cộng dồn." | VO 8 | FACT | S1 ("Remote calls are more expensive than in-process calls"), S2 ("service A calls B, which calls C… the extra latency can become a problem") | verified | — | — |
| 5 | "Lời gọi nào cũng có thể hỏng vì bên kia không sẵn sàng — partial failure. Hệ thống phải được thiết kế để chịu được." | VO 9 | FACT | S1 ("Any service call could fail due to unavailability of the supplier"; "introduces additional complexity to handle it") | verified | — | — |
| 6 | "Mỗi service thêm là thêm việc triển khai, theo dõi, xử lý lỗi — operational overhead" | VO 10 | FACT | S4 ("automated deployment, monitoring, dealing with failure, eventual consistency"), S2 ("mature DevOps culture") | verified | — | — |
| 7 | "Tách theo công đoạn thì các service phải đổi cùng nhau, gọi nhau liên tục — dấu hiệu chúng nên là một. Hãy tách theo năng lực nghiệp vụ độc lập." | VO/on-screen 11 | FACT | S2 ("single business capability"; "Functions that are likely to change together should be packaged and deployed together…"), S3 ("overly chatty … belong in the same service"; "derived from business requirements, rather than technical concerns"), S1 ("organized around business capability") | verified. Sắc thái ⚠ "tách theo năng lực nghiệp vụ, không theo bước xử lý" đã được nói đúng; phần truyện cần sửa theo #1 cho khớp. | — | — |
| 8 | "mạng nhanh hơn người đưa tin rất nhiều. Nhưng một yêu cầu có thể đi qua rất nhiều lời gọi." / on-screen "lời gọi nào cũng có thể hỏng" | VO/on-screen 12 | FACT | S5 ("adds latency and decreases reliability with every call"), S2 | verified | — | — |
| 9 | Câu kết "Tách ra không làm việc đơn giản hơn. Nó **chỉ** chuyển cái phức tạp ra đường làng." | cartouche 13 | OPINION | S2 ("Each service is simpler, but the entire system as a whole is more complex"), S4 | partially: "chỉ chuyển" nghe như tách ra không có lợi gì, trong khi tập 20 vừa nêu lợi ích thật (triển khai/scale độc lập). Vẫn chấp nhận được với một câu series, nhưng hơi tuyệt đối. | minor | "Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng." |
| 10 | Teaser "phường rèn đổi mẫu phiếu đặt hàng" → "Phiếu mới, phường cũ" | 14 | ASSUMPTION | outline #22 | khớp tập 22 (với điều kiện có phường rèn, xem #1) | — | — |

## Ẩn dụ
- Chi phí thật của microservices (đắt hơn khi gọi qua mạng, độ trễ cộng dồn, partial failure, operational overhead) được nói đủ và có nguồn, không có câu "microservices là tệ".
- Nguyên tắc "tách theo năng lực nghiệp vụ, không theo bước xử lý" đúng. Nhưng danh sách phường trong truyện cần sửa (#1) để chính series không đi ngược bài học ở tập 23.
- Lệch outline: bỏ cụm "distributed monolith" vì không có nguồn A/B mở được. Chấp nhận, vì hiện tượng đã được mô tả bằng lời có nguồn ở nhịp 11.

## Code
- Không có code.

## Hook & tiêu đề
- Được nội dung chứng minh: có ("1 cái đinh · 7 phường", bà Hai chờ hai ngày). Outline viết "con dao", script dùng "cái đinh" cho khớp tên tập — chấp nhận.

## Nhất quán series
- Cụ Bá vuốt râu khi nghĩ: khớp bible. Đội đưa tin khăn màu từ tập 2 được callback đúng. Dân số 7.000 nằm trong khung. Không có tục ngữ bịa. Lỗi nhất quán chính: #1.
- Thời lượng: kết thúc ở 95s (bible §6: 70–90s). Nên rút nhịp 2 hoặc 4 khoảng 3–4s (không tính là lỗi riêng).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 1 · Minor: 1

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #1 (major, danh sách phường mâu thuẫn với tập 22–23) → **đã sửa.**
  - "Than" không còn nằm trong các công đoạn. Bảy công đoạn (Nung · Kéo · Chặt · Đập mũ · Mài · Tôi · Gói) chỉ hiện trên màn hình.
  - Nhịp 6 gộp các công đoạn về phường Rèn, và chỉ tách bốn việc độc lập: "than cho cả làng, rèn, nồi, sửa xe". Đúng như outline đã cập nhật (dòng 21).
  - Cái giá đổi thành "các phường vẫn phải đặt hàng nhau — rèn cần than, xe cần đinh". Câu này nối sang tập 22 (phường rèn, phiếu) và tập 23 (`Than → Rèn → Sửa xe → Chợ`). Đã kiểm script tập 23: dùng đúng bốn phường này.
- #9 (minor, câu kết "chỉ chuyển") → **đã sửa** thành "Tách ra không tự làm việc đơn giản hơn. Nó chuyển một phần cái phức tạp ra đường làng."
- Thời lượng (95s) → **đã sửa.** Giờ kết thúc ở 89s, VO 319 âm tiết.

**Lỗi mới:**
- N1 · minor (diễn đạt khi nghe) · Nhịp 5 VO: "Hôm **phường tôi** nghỉ, sáu phường kia đứng chờ." Khi nghe, "phường tôi" dễ hiểu thành "phường của tôi", vì người kể ở ngôi thứ ba. Sửa: "Hôm phường tôi thép nghỉ, sáu phường kia đứng chờ." On-screen/visual: "Cổng phường Tôi thép đóng then".

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Changelog script v2.2 — 2026-10-29
- Script v2.1 → v2.2: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
