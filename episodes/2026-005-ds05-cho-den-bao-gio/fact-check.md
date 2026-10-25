# Fact-check — 2026-005-ds05-cho-den-bao-gio

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Cách đối chiếu: S1 (AWS Builders' Library, builder.aws.com) và S2 (Google SRE ch. 22) tải lại trực tiếp ngày 2026-10-26, so khớp **nguyên văn**. Mọi câu trích (vốn lấy qua công cụ tóm tắt) đều có thật, đúng câu chữ, kể cả "such as 0.1%" và "p99.9 in this example".

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: bà Hai chờ thư hỏi giá; một khắc → nửa buổi → trời tối; lệ "quá giờ Ngọ"; bỏ cuộc oan | VO + on-screen | ASSUMPTION | — | (hư cấu) | — | Truyện có cả hai đầu của trade-off (chờ mãi / đặt giờ sớm quá) — tốt. |
| 2 | "…giờ Ngọ ấy là timeout: thời gian tối đa bên gọi chịu chờ một request." | VO + on-screen nhịp 7 | FACT | S1 | verified | — | S1: "Timeouts are the maximum amount of time that a client waits for a request to complete." |
| 3 | "Không có timeout, request cứ treo, giữ chặt tài nguyên. Nhiều request treo cùng lúc, máy có thể cạn tài nguyên." | VO + on-screen nhịp 8 | FACT | S1, S2 | verified (ý) | minor | S1: "holds on to the resources … the server can run out of those resources"; S2: no deadline → "continue to consume server resources until the server restarts". "cứ treo" nghe như mọi request không có timeout đều treo; thực tế chỉ khi bên kia chậm/kẹt. **Sửa:** "Không có timeout, request có thể treo mãi, giữ chặt tài nguyên." |
| 4 | "Chọn giá trị là chuyện khó. Dài quá thì gần như vô dụng. Ngắn quá thì báo lỗi oan, rồi bị gửi lại, càng thêm tải." | VO + on-screen nhịp 9 | FACT | S1, S2 | partially | minor | S1: "Setting a timeout too high **reduces its usefulness**" — không phải "gần như vô dụng". Vế "ngắn quá" verified (S1: "increased traffic on the backend … because too many requests are retried"). **Sửa VO:** "Dài quá thì timeout mất tác dụng." hoặc "Dài quá thì vẫn giữ tài nguyên lâu." On-screen: **quá dài** = ít tác dụng. |
| 5 | "Một cách hay dùng: đo thời gian phản hồi thường ngày, rồi chọn mức mà chỉ rất ít request bị cắt oan — ví dụ 0,1%." · on-screen `timeout ≈ p99.9` + "Nguồn: AWS Builders' Library" | VO + on-screen nhịp 10 | FACT | S1 | verified | minor | S1: "we choose an acceptable rate of false timeouts (such as 0.1%) … the corresponding latency percentile on the downstream service (p99.9 in this example)". Đã ghi "ví dụ" — đúng. Thiếu giải thích `p99.9` cho người ngoài ngành (docs/01 §5–7). **Đề xuất on-screen:** "`p99.9` = mốc mà 99,9% request xong trước đó". |
| 6 | "Khác với làng ở chỗ: quá giờ, máy chỉ thôi chờ. Nó không rút lại được request. Việc bên kia có thể vẫn đã xong." | VO + on-screen nhịp 11 | FACT | S1 | verified (kỹ thuật) | minor | S1: "A timeout or failure doesn't necessarily mean that side effects haven't happened." Nhưng (a) đây không hẳn là chỗ *khác* với làng — ở làng, bà Hai bỏ cuộc thì bác Thiết vẫn có thể đã rèn; (b) "có thể vẫn đã xong" lủng củng. Chỗ khác thật: bà Hai "dẹp đơn" (huỷ hẳn), máy thì chỉ thôi chờ. **Sửa:** "Khác với làng ở chỗ: bà Hai dẹp đơn là xong chuyện. Máy hết giờ chỉ là thôi chờ — request không tự bị huỷ. Bên kia có thể vẫn đang làm, hoặc đã làm xong." |
| 7 | "Không có giờ hẹn, chờ đợi sẽ không có hồi kết." | cartouche nhịp 12 | OPINION (câu kết) | — | tuyệt đối hoá nhẹ | minor | Không có timeout thì chờ **có thể** không có hồi kết; đa số lần vẫn có trả lời. Bible §7.4. **Đề xuất:** "Không có giờ hẹn, chờ đợi có thể không có hồi kết." (Nếu giữ nguyên vì nhịp câu, chấp nhận được — nhưng ghi nhận.) |
| 8 | "Nhưng rồi… quá giờ rồi — thư đã tới lò rèn hay chưa?" / "Tập sau: Thư lạc hay chỉ đến chậm?" | nhịp 13 | ASSUMPTION (teaser) | — | khớp | — | Khớp tập 6 và mầm ⚠ "hết giờ ≠ thất bại". |

## Ẩn dụ
- Dẫn tới hiểu đúng: timeout giải phóng bên chờ; chọn giá trị là trade-off; ví dụ p99.9 được gắn nhãn "ví dụ" và có nguồn.
- Mầm ⚠ của tập 6 (timeout không có nghĩa việc chưa xảy ra) đã được gieo ở nhịp 11 — nên làm rõ phần "khác" như #6.
- Nhất quán với tập 3: ghi chú giải thích vì sao vẫn phải chờ dù có hòm thư (bà Hai cần câu trả lời mới báo giá) — hợp lý.

## Code
- Không có code. `p99.9` là ký hiệu, có nguồn.

## Hook & tiêu đề
- Có — "Bà Hai chờ một lá thư. Khách của bà chờ bà." chứng minh ở nhịp 4; tiêu đề "Chờ đến bao giờ?" khớp. VO ~284 âm tiết — còn dư chỗ cho các sửa đổi trên.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- [x] Không bịa tục ngữ; "giờ Ngọ", "một khắc" là đơn vị giờ truyền thống, dùng đúng.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5
- Gate: **passed**.

## Re-check (v2) — 2026-10-26

Tự mở lại S1 (AWS Builders' Library, Timeouts, retries and backoff with jitter) bằng curl. Có nguyên văn: "Setting a timeout too high reduces its usefulness"; "acceptable rate of false timeouts (such as 0.1%) … (p99.9 in this example)"; "A timeout or failure doesn't necessarily mean that side effects haven't happened."

**Các lỗi vòng 1:**
- #3 → **đã sửa** ("có thể treo mãi").
- #4 → **đã sửa.** VO "timeout mất tác dụng", on-screen "ít tác dụng", khớp "reduces its usefulness".
- #5 → **đã sửa.** Đã có chú thích `p99.9` cho người ngoài ngành.
- #6 → **đã sửa** đúng theo lời đề xuất. Vế "request không tự bị huỷ" có S1 hỗ trợ (side effects vẫn có thể đã xảy ra).
- #7 → **đã sửa** ("có thể không có hồi kết").

**Lỗi mới:** không có. VO 302 âm tiết, kết thúc 91s.

**Nhất quán:** Teaser dẫn đúng sang tập 6. Lò rèn ở xóm Bến khớp teaser tập 4.

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.
