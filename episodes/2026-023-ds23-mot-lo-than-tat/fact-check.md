# Fact-check — 2026-023-ds23-mot-lo-than-tat

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại toàn văn S1–S3 (curl → text) và so khớp từng câu trích trong `research/sources.md` với nguồn gốc. Mọi câu trích của S1, S2, S3 đều có nguyên văn trong nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một lò than tắt… và cả làng đứng chờ." | VO+on-screen nhịp 1 (hook) | ASSUMPTION | — | Nhịp 3–5 chứng minh hook | — | — |
| 2 | Bảy nghìn người; các phường đặt hàng nhau bằng phiếu; chuỗi Than → Rèn → Xe → Chợ chờ nhau | Nhịp 2–5 | ASSUMPTION | — | Hư cấu, nhất quán với tập 21–22 và bible §2 (dân số 5.000→10.000) | — | — |
| 3 | Cầu dao: trễ ba lần liền → ngừng đặt, báo "tạm hết"; qua một buổi cho một người thử; than về thì đặt lại; cái giá: khách bị từ chối sớm | Nhịp 6 | ASSUMPTION | — | Ánh xạ đúng 3 trạng thái và có nêu cái giá (bible §7.3) | — | — |
| 4 | Cascading failure — lỗi dây chuyền | Nhịp 7 | FACT | S3 | verified (S3: "failure that grows over time… increasing the probability that other portions of the system fail") | — | — |
| 5 | Bên gọi chờ bên chậm, vẫn giữ luồng, kết nối, bộ nhớ; cạn tài nguyên thì phần không liên quan cũng hỏng | Nhịp 8 | FACT | S2, S3 | verified (S2: "memory, threads, and database connections… might fail other unrelated parts of the system"; S3: "the frontend consumes resources waiting for a reply") | — | — |
| 6 | Closed: gọi bình thường, đếm lỗi; quá ngưỡng thì Open: từ chối ngay, không gọi | Nhịp 9 | FACT | S1, S2 | verified (S2 Closed/Open; S1 "without the protected call being made at all") | — | — |
| 7 | Hết thời gian chờ → Half-Open: cho vài yêu cầu thử; thành công thì đóng, lỗi thì mở tiếp | Nhịp 10 | FACT | S1, S2 | verified (S2: "When the timer expires… Half-Open"; "A limited number of requests…"; "If any request fails… reverts to the Open state"). "Thành công thì đóng" là đơn giản hoá chấp nhận được (S2 có thể cần một số lần thành công liên tiếp) | — | — |
| 8 | Fail fast — lỗi sớm, rẻ, thay vì chờ hết giờ | Nhịp 11 | FACT | S3 | verified (S3: "fail early and cheaply"; "immediately return an error… rather than consuming resources") | — | — |
| 9 | "Có thể kèm một câu trả lời dự phòng, gọi là fallback" + on-screen `fallback` = "tạm hết" | Nhịp 11 | FACT | S2 | partially — câu VO đúng (S2: "return a default value that's meaningful"), nhưng on-screen gán `fallback` = "tạm hết". Thông báo "tạm hết" chính là **lỗi trả về sớm (fail fast)**, không phải giá trị dự phòng; người xem dễ hiểu fallback = thông báo lỗi | minor | Đổi on-screen thành: `fail fast` = "tạm hết" · `fallback` = hàng làm sẵn. Nếu muốn giữ ví dụ trong VO: "Có thể kèm một câu trả lời dự phòng thay cho lỗi — như bán tạm con dao rèn sẵn — gọi là **fallback**." Visual: thẻ "TẠM HẾT" thu nhỏ thành ô `fail fast`; một con dao làm sẵn thu nhỏ thành ô `fallback`. |
| 10 | Khác với làng: cầu dao tự đếm lỗi, tự đổi trạng thái theo ngưỡng đặt sẵn — đặt sai thì ngắt oan, hoặc mở lại quá vội | Nhịp 12 | FACT | S2 | verified (S2 Recoverability: Open quá lâu "can raise exceptions even if the reason for the failure is resolved"; chuyển quá nhanh "can fluctuate") | — | — |
| 11 | "Biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo." | Nhịp 13 (câu kết) | OPINION | — | Đúng về kỹ thuật (fail fast + breaker chặn lan lỗi); không tuyệt đối hoá ("là cách", không phải "luôn") | — | — |
| 12 | "Nhưng rồi… đội khuân vác chung bị phường than giữ hết." | Nhịp 14 (teaser) | ASSUMPTION | — | Khớp outline tập 24 | — | — |

## Ẩn dụ
- Mô hình cầu dao ba trạng thái được kể đúng thứ tự: đếm lỗi (Closed) → ngừng gọi và báo ngay (Open) → sau một thời gian cho thử (Half-Open) → đóng lại hoặc mở tiếp. Không gây hiểu sai.
- "Trễ ba lần liền" là minh hoạ; S2 nói bộ đếm theo cửa sổ thời gian — phần Engineering không lặp chữ "liền", chấp nhận được.
- Nhịp "Khác với làng" có, và chỉ đúng chỗ gãy (tự động theo ngưỡng cấu hình).

## Code
- Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Tiêu đề "Một lò than tắt, cả làng đứng chờ" khớp outline và nội dung nhịp 3–5. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật — không áp dụng (pillar SYS)
- Nhân vật (bác Thiết, bà Hai) đúng bible; không có tục ngữ bịa; thuật ngữ "cầu dao (circuit breaker)" khớp glossary.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 1

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 327 từ · timeline kết thúc **93s**.
- Phương pháp: so v1/v2; đối chiếu outline hàng 21 v2 (bốn phường than, rèn, nồi, sửa xe), tập 22 (teaser) và tập 24.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #9 `fallback` = "tạm hết" (minor) | resolved | Nhịp 11 tách `fail fast` = báo "tạm hết" ngay (S3 "fail early and cheaply"; "immediately return an error") và `fallback` = bán tạm dao rèn sẵn (S2 "return a default value that's meaningful to the application"); nhịp 6 thêm hình dao rèn sẵn để fallback có hình ảnh làng. |

**Thay đổi khác đã kiểm:** nhịp 2 "Lò rèn bác Thiết giờ thành bốn phường: than, rèn, nồi, sửa xe" khớp outline hàng 21 v2; chuỗi `Than → Rèn → Sửa xe → Chợ` hợp lý (phường nồi không nằm trong chuỗi chờ — không mâu thuẫn).

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| N1 | Timeline | Kết thúc 93s, vượt ~90s (bible §6; yêu cầu re-check). VO 327 từ vẫn trong trần. | minor | Dồn mốc: nhịp 6 33–46s, các nhịp sau lùi 2s; teaser 88–90s. Hoặc cắt "Than về thì đặt lại." ở nhịp 6 (ý này đã có ở nhịp 10 Half-Open → Closed). |

**Nhất quán:** teaser tập 22 ("lò than chậm, phường rèn ngồi chờ, kéo theo cả làng") dẫn đúng hook; teaser tập 23 dẫn đúng tập 24. Bác Thiết, bà Hai đúng bible.

**Verdict:** **passed** — 0 blocker · 0 major · 1 minor mới (thời lượng).

## Changelog script v2.1 — 2026-10-29
- Script v2 → v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
