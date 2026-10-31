# Fact-check — 2026-027-ds27-nguoi-la-trong-kho

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại S1–S3 (NIST CSRC Glossary), S4–S5 (OWASP Cheat Sheets), S6 (NIST SP 800-57 Pt1 Rev5 PDF → pdftotext); so khớp nguyên văn — tất cả câu trích đều có trong nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Người lạ vào tận kho lương… bằng một câu nói." | Hook | ASSUMPTION | — | Nhịp 4–5 chứng minh | — | — |
| 2 | 9.000 người; ông Cổng chỉ hỏi "Anh là ai?"; người lạ xưng cháu cụ Bá; qua cổng là vào được mọi nơi | Nhịp 2–5 | ASSUMPTION | — | Hư cấu; chỉ mô tả lỗi thiết kế (tin lời khai), không hướng dẫn giả danh | — | — |
| 3 | Hai câu hỏi: "có đúng là anh?" (thẻ bài, người làng nhận mặt) / "anh được vào đâu?" (sổ quyền); cháu cụ Bá thật chỉ vào nhà cụ; cái giá: chậm hơn, sổ phải luôn đúng | Nhịp 6 | ASSUMPTION | — | Ánh xạ đúng AuthN/AuthZ + least privilege; có cái giá | — | — |
| 4 | Authentication — xác thực: kiểm tra bạn có đúng là người bạn nói không | Nhịp 7 | FACT | S1, S5 | verified (S1: "Verifying the identity of a user, process, or device…"; S5: "verifying that an individual, entity, or website is who or what it claims to be") | — | — |
| 5 | Authorization — phân quyền: quyết định bạn được làm gì, vào đâu; là bước khác, thường đến sau xác thực | Nhịp 8 | FACT | S2, S4, S6 | verified (S2: "decision to permit or deny a subject access"; S4: "Authorization is distinct from authentication"; S6: "Normally, authorization is granted only after… successful identity authentication") | — | — |
| 6 | Qua bước một vẫn có thể bị từ chối ở bước hai | Nhịp 9 | FACT | S2, S4 | verified (hệ quả trực tiếp của định nghĩa S2 "permit or deny") | — | — |
| 7 | Least privilege — đặc quyền tối thiểu; chưa cấp quyền thì mặc định là không | Nhịp 10 | FACT | S3, S4 | verified (S3: "minimum necessary"; S4: "deny access by default") | — | — |
| 8 | Khác với làng: máy không nhìn mặt, chỉ thấy mật khẩu, khoá, mã — **nên** phải kiểm quyền ở mỗi yêu cầu | Nhịp 11 | FACT | S4, S5 | partially — hai vế đều có nguồn (S5: authenticator "passwords, fingerprints, or security tokens"; S4: "Permission should be validated correctly on every request"), nhưng chữ "nên" tạo quan hệ nhân quả không có trong nguồn: kiểm quyền mỗi yêu cầu không phải *vì* máy không nhìn mặt; hệ quả đúng của "máy không nhìn mặt" là **ai cầm được mật khẩu/khoá thì máy coi là người đó**. Ngoài ra, làng ở nhịp 6 đã có người giữ sổ ở cửa kho (kiểm lần hai), nên "không chỉ một lần ở cổng" không thật sự là chỗ khác làng | minor | "Khác với làng ở chỗ: máy không nhìn mặt được ai. Ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy — nên phải giữ kỹ những thứ đó, và kiểm quyền ở mọi yêu cầu chứ không chỉ một lần ở cổng." |
| 9 | "Biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi." | Câu kết | OPINION | — | Đúng về kỹ thuật | — | — |
| 10 | "Nhưng rồi… không vào được kho, kẻ gian làm giả thư trưởng làng." | Teaser | ASSUMPTION | — | Khớp outline tập 28 | — | — |

## Ẩn dụ
- Tách "anh là ai?" và "anh được vào đâu?" là ẩn dụ chuẩn, không gây hiểu sai. Chi tiết "cháu cụ Bá **thật** cũng không vào được kho" minh hoạ rất tốt AuthN ✓ → AuthZ ✗.
- Người gác cổng ↔ authentication/authorization khớp bible §4.

## Code
- Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait, không gây sợ hãi vô căn cứ.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật (SEC): có phần phòng thủ rõ (AuthN + AuthZ + least privilege + deny by default); không exploit/payload; không CVE; không hướng dẫn vượt kiểm soát — chỉ "xưng tên", là lỗi thiết kế của làng
- [x] Kẻ gian là "người lạ" không mặt, không gắn vùng miền/nhóm người (bible §3)
- Thuật ngữ "xác thực / phân quyền" khớp glossary. Không có tục ngữ bịa.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 1

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 329 từ · timeline kết thúc 91s (chấp nhận, ~90s).
- Phương pháp: tải lại OWASP Authorization và Authentication Cheat Sheet (S4, S5) bằng curl. Nguyên văn: S4 "Permission should be validated correctly on every request…"; "an application should be configured to deny access by default"; S5 "Authentication (AuthN) is the process of verifying that an individual, entity, or website is who or what it claims to be by determining the validity of one or more authenticators (like passwords, fingerprints, or security tokens)…"

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #8 quan hệ nhân quả "nên" ở nhịp 11 (minor) | resolved | "Ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy — nên phải giữ kỹ những thứ đó, và kiểm quyền ở mọi yêu cầu." Hệ quả "ai cầm authenticator hợp lệ thì máy coi là chủ" đúng theo S5 (xác thực = kiểm tính hợp lệ của authenticator); "kiểm quyền ở mọi yêu cầu" đúng S4. |

**Lỗi mới:** không có.

**Bảo mật (§9 editorial):** chỉ ở mức phòng thủ; nhịp 11 nói lý do phải giữ kín mật khẩu/khoá, không mô tả cách lấy hay vượt kiểm soát. Người lạ không mặt, không gắn nhóm người.

**Nhất quán:** ông Cổng, cụ Bá, chú Tào đúng bible; teaser dẫn đúng tập 28.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.

## Changelog script v2.1 — 2026-10-29
- Script v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
