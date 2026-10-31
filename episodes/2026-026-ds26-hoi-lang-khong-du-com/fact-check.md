# Fact-check — 2026-026-ds26-hoi-lang-khong-du-com

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại S1 (AWS Well-Architected REL05-BP01), S2 (Azure Throttling), S3 (Azure Autoscaling), S4 (SRE ch.22), S5 (SRE ch.21), S6 (AWS Builders' Library — URL cũ redirect tới builder.aws.com, tiêu đề khớp); so khớp nguyên văn — tất cả câu trích đều có trong nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hội làng đông gấp ba… mà bếp chỉ nấu đủ một." | Hook | ASSUMPTION | — | Nhịp 4 chứng minh | — | — |
| 2 | 8.500 người; đã phát thẻ ở cổng nhưng không thể từ chối mãi; đông gấp 3, bếp không kịp | Nhịp 2–4 | ASSUMPTION | — | Hư cấu; nối đúng tập 25 | — | — |
| 3 | Mượn thêm bếp nhưng mất cả canh giờ | Nhịp 5 | ASSUMPTION | — | Ánh xạ đúng autoscaling không tức thì | — | — |
| 4 | Cắt món phụ, mâm nào cũng có cơm canh; người già trẻ nhỏ trước; khách muộn hẹn dịp sau; cái giá: không ai ăn đủ món | Nhịp 6 | ASSUMPTION | — | Phân vai đúng: cắt món = degradation; khách muộn = shedding; người già trẻ nhỏ = ưu tiên theo criticality. Có cái giá | — | — |
| 5 | Graceful degradation — "xuống cấp có kiểm soát" | Nhịp 7 (VO + on-screen) | FACT | S1, S2 | verified về khái niệm; **thuật ngữ lệch glossary** (glossary: "suy giảm có kiểm soát") | minor | VO: "…gọi là **graceful degradation** — suy giảm có kiểm soát." On-screen: **GRACEFUL DEGRADATION** · suy giảm có kiểm soát |
| 6 | Thiếu sức, tắt bớt chức năng không thiết yếu để giữ chức năng cốt lõi; trả lời kém đầy đủ nhưng vẫn chạy | Nhịp 8 | FACT | S1, S2 | verified (S2: "Turn off or degrade nonessential features so that essential features have enough resources… trades response completeness for availability"; S1: "continue to perform their core function") | — | — |
| 7 | Gần quá tải, chủ động bỏ bớt yêu cầu, ưu tiên theo mức quan trọng — load shedding — để yêu cầu được nhận vẫn nhanh | Nhịp 9 | FACT | S4, S5, S6 | verified (S4: "drops some proportion of load… as the server approaches overload"; S5: "rejecting requests based on their criticality"; S6: "keep latency low for the requests that the server decides to accept") | — | — |
| 8 | Autoscaling: máy mới cần thời gian khởi động; đợt đông có khi qua rồi máy mới sẵn sàng; vẫn phải capacity planning | Nhịp 10 | FACT | S3, S4 | verified (S3: "Autoscaling isn't an instant solution"; "A demand spike might pass before new instances are ready"; S4: "proper capacity planning is still needed") | — | — |
| 9 | Khác với làng: máy không tự biết đâu là "cơm canh"; phải chọn trước phần nào được cắt và thử trước | Nhịp 11 | FACT | S1 | verified ("as much a business discussion as a technical one"; "the pathways taken in case of component failure need to be tested") | — | — |
| 10 | "Khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất." | Câu kết | OPINION | — | Đúng về kỹ thuật | — | — |
| 11 | "Nhưng rồi… hội đông, người lạ ra vào — có người lạ vào được kho lương." | Teaser | ASSUMPTION | — | Khớp outline tập 27; visual "bóng người lạ không rõ mặt" đúng bible §3 | — | — |

## Ẩn dụ
- Phân biệt graceful degradation (giảm lượng việc mỗi yêu cầu) và load shedding (bỏ một phần yêu cầu) rõ ràng, đúng S4. Thứ tự "còn chủ động bỏ bớt" không đảo quan hệ hai khái niệm.
- Autoscaling được nói rõ là không tức thì, có bằng chứng hình ảnh (bếp mới đỏ lửa thì hội đã tàn). Không gây hiểu lầm "thêm máy là xong".
- Lưu ý nhỏ (không tính lỗi): S1 dùng graceful degradation cả cho trường hợp **dependency hỏng**, không chỉ quá tải; tập này chỉ nói ngữ cảnh quá tải — chấp nhận để giữ một ý chính.

## Code
- Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 1

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 317 từ · timeline kết thúc **92s**.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #5 "xuống cấp có kiểm soát" (minor) | resolved | "suy giảm có kiểm soát" theo glossary (VO, on-screen). |

**Lỗi mới:**

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| N1 | Timeline | Kết thúc 92s, vượt ~90s (VO 317 từ còn dư). | minor | Dồn mốc: nhịp 4 16–24s, nhịp 5 24–32s… teaser 87–90s; VO đủ ngắn để đọc trong 90s. |

Không có câu FACT nào thay đổi; nội dung kỹ thuật như vòng 1 (đã verified).

**Nhất quán:** ống thẻ tre của ông Cổng (tập 25) đúng; teaser tập 25 ("hội làng còn đông hơn") dẫn đúng; teaser dẫn đúng tập 27, người lạ không mặt đúng bible §3.

**Verdict:** **passed** — 0 blocker · 0 major · 1 minor mới (thời lượng).

## Changelog script v2.1 — 2026-10-29
- Script v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
