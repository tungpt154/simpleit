# Fact-check — 2026-022-ds22-phieu-moi-phuong-cu

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Đã mở lại trực tiếp: S1 (Azure, API design — microservices), S2 (Google AIP-180), S3 (Protocol Buffers proto3 guide), S4 (Stripe blog, Brandur Leach, 2017-08-05), S5 (RFC 9745, Standards Track, March 2025), S6 (RFC 8594, Informational, May 2019). Trích dẫn khớp nguyên văn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–5: phiếu bị trả lại; bỏ ô "cỡ", thêm "dài"/"rộng"; dao dài như kiếm; 7.000 người | VO/on-screen | ASSUMPTION | — | hư cấu, có nhãn; minh hoạ đúng breaking change do xoá trường | — | — |
| 2 | "Giờ **cả chục phường**, cả năm xóm vẫn giữ phiếu cũ." | VO 4 | ASSUMPTION | — (nhất quán) | Tập 21 vừa kết thúc bằng việc gộp lại còn 3 phường lớn; "cả chục phường" mâu thuẫn với điều đó | minor | "Giờ các phường khác, cả năm xóm vẫn giữ phiếu cũ." |
| 3 | Lệ của cụ Bá: chỉ thêm ô; ô mới bỏ trống thì làm như cũ; không xoá/đổi nghĩa; mẫu 2 song song; báo trước ngày bỏ; "cái giá: phải đọc cả hai mẫu" | VO/on-screen 6 | ASSUMPTION → ánh xạ | S1, S2 | ánh xạ đúng; cái giá có nói ra (S1: "Multiple versions add cost…") | — | — |
| 4 | "API contract — giao kèo giữa một service và những bên gọi nó" | VO 7 | FACT | S1 ("An API serves as a contract between a service and clients or consumers of that service") | verified | — | — |
| 5 | "backward compatibility: bên gọi cũ vẫn chạy được khi bên kia đã lên bản mới" | VO 8 | FACT | S2 ("Existing client code must not be broken by a service updating to a new minor or patch release") | verified | — | — |
| 6 | "Thêm trường mới thường an toàn — miễn là nó không bắt buộc, và thiếu nó thì mọi việc vẫn như cũ." | VO/on-screen 9 | FACT | S2 ("New required fields must not be added…"; "default behavior matching the behavior before the field was introduced"), S1 ("must handle requests from older clients that omit the new field"), S3 ("Adding new fields is safe") | verified. Có từ "thường" và điều kiện rõ ràng, không tuyệt đối hoá. | — | — |
| 7 | "Xoá trường, đổi tên, hay đổi nghĩa một trường là breaking change" | VO/on-screen 10 | FACT | S2 ("Removing a component is a backwards incompatible change"; "Renaming … remove and add"; "must not change visible behavior or semantics"), S1 | verified | — | — |
| 8 | "Buộc phải phá vỡ thì ra phiên bản mới, giữ bản cũ chạy song song, rồi **báo trước ngày bỏ — deprecation**." / on-screen "(HTTP: Deprecation, Sunset)" | VO/on-screen 11 | FACT | S1 ("introduce a new API version. Continue to support the previous version"; "Deprecate old versions"), S5, S6 | partially: VO gộp *deprecation* (đánh dấu là sắp bỏ, không nên dùng nữa — S5: "does not change any behavior of the resource") với *ngày bỏ/tắt* (S6 — Sunset). On-screen có tách hai header, nhưng VO thì gán "báo trước ngày bỏ" cho deprecation. | minor | Đổi VO thành: "…giữ bản cũ chạy song song, đánh dấu nó là sắp bỏ — **deprecation** — và báo trước ngày tắt hẳn." |
| 9 | "người đọc phiếu lạ còn biết hỏi lại. Phần mềm thì không — như Protocol Buffers, bản cũ gặp trường lạ thì lặng lẽ bỏ qua." / on-screen "trường lạ có thể bị bỏ qua lặng lẽ" | VO/on-screen 12 | FACT | S3 ("old binaries simply ignore the new field when parsing"), S1 ("clients should ignore fields that they don't recognize") | verified. Đã giới hạn đúng ở ví dụ Protocol Buffers; on-screen có "có thể". (Chi tiết: proto3 vẫn giữ trường lạ khi serialize lại, nhưng không dùng nó — "bỏ qua" về mặt xử lý là đúng.) | — | — |
| 10 | Câu kết "Đổi luật thì dễ. Bắt cả làng đổi theo cùng một lúc thì không." | cartouche 13 | OPINION | S1 | đúng về kỹ thuật | — | — |
| 11 | Teaser "lò than chậm, phường rèn ngồi chờ, kéo theo cả làng" → "Tập sau: Một lò than tắt, cả làng đứng chờ" | VO/on-screen 14 | ASSUMPTION | outline #23; `episodes/2026-023-ds23-mot-lo-than-tat/script.vi.md` | verified: tên tập khớp nguyên văn với outline và tiêu đề script tập 23; chuyện (than chậm → rèn chờ → cả làng) khớp nhịp 3–5 của tập 23. Lưu ý: phường than phải tồn tại như một phường riêng — xem lỗi major ở fact-check tập 21. | — | — |

## Ẩn dụ
- Sắc thái ⚠ "thay đổi kiểu thêm vào vs breaking change": đạt, có điều kiện "không bắt buộc + mặc định như cũ" theo đúng AIP-180.
- Sắc thái ⚠ "deprecation": đúng ý (song song, báo trước); chỉ cần tách khái niệm deprecation và ngày tắt (#8).
- "Khác với làng" chỉ ra một chỗ khác biệt có thật (máy không hỏi lại) và không khái quát cho mọi định dạng.

## Code
- Không có code. Tên header `Deprecation` (RFC 9745) và `Sunset` (RFC 8594) đúng chính tả, đúng số RFC; không có giá trị ngày giả.

## Hook & tiêu đề
- Được nội dung chứng minh: có (nhịp 5 cho thấy phiếu bị trả lại hoặc làm sai).

## Nhất quán series
- Ô số hiệu đơn được callback từ tập 7 (đúng bible §4: số hiệu đơn = idempotency key; mẫu phiếu = API contract). Bà Hai, cụ Bá đúng vai. Không có tục ngữ bịa. "Rằm tháng Chạp" là mốc minh hoạ, không gắn với sự kiện thật.
- Thời lượng kết thúc ở 94s (nhỉnh hơn 90s) — nên rút khoảng 2–4s ở nhịp 6 (không tính là lỗi riêng).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 2

## Re-check (v2) — 2026-10-26

Tự mở lại RFC 9745 và RFC 8594 (rfc-editor.org) bằng curl.
- RFC 9745: Standards Track, March 2025. Có nguyên văn: "The act of deprecation does not change any behavior of the resource", "will be or has been deprecated", "MUST NOT be earlier than the one given in the Deprecation header field".
- RFC 8594: Informational, May 2019. Có nguyên văn: "likely to become unresponsive at a specified point in the future".

**Các lỗi vòng 1:**
- #2 (minor, "cả chục phường") → **đã sửa** thành "các phường khác". Visual đổi thành phường than, nồi, sửa xe, khớp tập 21 v2.
- #8 (minor, gộp deprecation với ngày tắt) → **đã sửa.** VO giờ là "đánh dấu sắp bỏ — deprecation — và báo trước ngày tắt hẳn". On-screen tách `deprecation` và `sunset`. Truyện cũng có cả dấu "sắp bỏ" lẫn bảng báo ngày thôi nhận.
- Thời lượng (94s) → **đã sửa.** Giờ kết thúc ở 89s, VO 320 âm tiết.

**Lỗi mới:**
- N1 · minor (thuật ngữ) · Nhịp 7 dịch API contract là "**giao kèo**", trong khi glossary ghi "**giao ước API (API contract)**". Sửa VO/on-screen: "…mẫu phiếu ấy là API contract — giao ước giữa service và những bên gọi nó" (on-screen "API CONTRACT · giao ước"), và đổi "giao kèo" ở nhịp 8 thành "giao ước". Nếu nhóm muốn dùng "giao kèo" thì phải sửa glossary trước.

**Nhất quán:** Hook khớp teaser tập 21. Teaser dẫn đúng sang tập 23 (Than → Rèn → Sửa xe → Chợ). Ô "số hiệu" trên phiếu dùng đúng nghĩa idempotency key (bible §4).

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Changelog script v2.2 — 2026-10-29
- Script v2.1 → v2.2: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
