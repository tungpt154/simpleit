# Fact-check — 2026-001-ds01-tin-nhan-qua-truong-lang

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** failed

Cách đối chiếu: mọi nguồn trong `research/sources.md` được tải lại trực tiếp (HTML gốc, curl) ngày 2026-10-26 và so khớp **nguyên văn** từng câu trích — không qua công cụ tóm tắt. Tất cả câu trích của S1–S4 đều có thật trên trang.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: chuyện cụ Bá chuyển tin; mốc 50 / 200 / 1.000 người; đội đưa tin năm người | VO + on-screen | ASSUMPTION | — | (hư cấu) | — | Nhân vật, địa điểm, mốc dân số khớp bible §2–3. |
| 2 | "Trong phần mềm, cụ Bá có tên: bottleneck — nút thắt cổ chai." | VO + on-screen nhịp 7 | FACT | S1, S2 | verified | — | S1: "Scalability is typically limited by the introduction of bottlenecks or synchronization points within the system"; S2: "100% utilization is usually a sign of a bottleneck". |
| 3 | "Khi mọi yêu cầu phải đi qua một chỗ — điều phối tập trung — cả hệ thống chỉ chạy nhanh bằng chỗ đó." | VO nhịp 8 · `centralized coordination` | FACT | S1 | verified (ý) / partially (nhãn) | — | S1 nói "bottlenecks or synchronization points" và "Avoid needless communication, coordination, and waiting". Cụm "centralized coordination" không có nguyên văn trong nguồn nhưng là cách gọi đúng cho mô hình trong truyện. Chấp nhận. |
| 4 | "Số việc xong mỗi giờ — throughput — bị chặn lại. Việc đến nhiều hơn sức xử lý thì phải xếp hàng, nên thời gian chờ — latency — tăng lên." | VO + on-screen nhịp 9 | FACT | S1, S2, S3 (S4 cho định nghĩa) | verified | — | S2: saturation = "extra work which it can't service, often queued"; S3: "work piles up … latency suffers". Định nghĩa trên màn hình là nghĩa rộng, ghi chú đã nêu rõ S4 định nghĩa theo nghĩa mạng — chấp nhận được. |
| 5 | "Ai cũng phải đứng đợi tin đi rồi về — **giao tiếp đồng bộ** — nên người chờ không làm được việc gì khác." | VO + on-screen nhịp 10 (`synchronous communication`) | FACT | S1 | **unsupported** (theo nguồn đã dẫn) + **gây hiểu lầm** | **major** | (a) S1 (Azure scale-out) không định nghĩa synchronous communication và không nói người chờ "không làm được việc gì khác"; S1 chỉ nói "Avoid needless … waiting" và khuyên dùng "asynchronous communication protocols". (b) Câu VO đánh đồng *đồng bộ* với *bị chặn (blocking)*. Chính tập 3 của series dành nhịp "Khác với làng" để sửa đúng hiểu lầm này (Azure Async Request-Reply: "Application code can make a synchronous API call in a nonblocking way"). Tập 1 không được gieo một hiểu lầm mà tập 3 phải gỡ. **Sửa VO:** "Ai cũng phải đứng đợi tin đi rồi về mới làm tiếp — gọi là **giao tiếp đồng bộ**." (bỏ vế "nên người chờ không làm được việc gì khác"). **Sửa nguồn:** thêm Azure Competing Consumers ("the application logic must wait for each task to complete before it continues") — đã dùng ở tập 3 (S3) — vào sources.md và gắn nhãn nhịp 10. |
| 6 | "Cách làng làm gọi là scale out: thêm người làm song song, thay vì bắt một người làm nhanh hơn." | VO + on-screen nhịp 11 | FACT | S1 | verified | — | S1: "design your application so that it can scale horizontally, adding or removing instances". Ghi chú đã giữ đúng sắc thái "chỉ giúp khi nhân đúng chỗ nghẽn" (S1: "if your backend database is the bottleneck, it won't help to add more web servers"); trong truyện, phần được nhân lên đúng là phần nghẽn. |
| 7 | "Khác với làng ở chỗ: máy không biết mệt như cụ Bá. Nhưng mỗi máy vẫn chỉ xử lý được chừng ấy việc mỗi giây — quá mức đó, việc phải xếp hàng." | VO + on-screen nhịp 12 | FACT | S2, S3 | verified | minor | S3: mỗi task "can process up to 500 requests per second"; S2: "often queued". Vế "việc phải xếp hàng" bỏ sót trường hợp bị từ chối/rớt (S3: "traffic is dropped") — đó lại là mầm của tập 4. **Đề xuất:** "…quá mức đó, việc phải xếp hàng, hoặc bị bỏ." |
| 8 | "Hệ thống không chậm vì người trong làng làm việc chậm. Nó chậm vì tất cả đều phải đi qua cùng một người." | VO + cartouche nhịp 13 | OPINION (câu kết) | — | đúng trong ngữ cảnh tập | — | Nói về chính hệ thống trong truyện; không phải tục ngữ. Đạt. |
| 9 | "Nhưng rồi… năm người đưa tin — ai nhận thư nào?" / "Tập sau: Năm người đưa tin, một hàng dài" | VO + on-screen nhịp 14 | ASSUMPTION (teaser) | — | khớp | — | Khớp tiêu đề và chuyện tập 2, khớp "Mầm tập sau" trong outline. |

## Ẩn dụ
- Câu chuyện dẫn người xem tới hiểu đúng: một điểm mọi việc phải đi qua giới hạn thông lượng và làm tăng thời gian chờ; thêm người song song ở **đúng** chỗ nghẽn giúp được. Cái giá (phải chia việc cho năm người) được để làm mầm tập 2 — đúng bible §7.3.
- Điểm duy nhất gây hiểu sai là nhịp 10 (đồng bộ = không làm được gì khác), xem #5.
- Không có tuyệt đối hoá không chính đáng ngoài #5.

## Code
- Không có code trên màn hình. Thuật ngữ trên màn hình viết đúng chính tả gốc.

## Hook & tiêu đề
- Được nội dung chứng minh: có — hook "Cả làng xếp hàng… chỉ để nhắn một câu" được chứng minh ở nhịp 4–5; tiêu đề "Tin nhắn phải đi qua trưởng làng" khớp nội dung.
- Thời lượng: VO đếm được ~334 từ/âm tiết (lệnh đếm trong bible §6), nhỉnh hơn trần ~330 — **minor**: đọc to bấm giờ; nếu vượt 90s, cắt "Việc đê, việc mùa… đành để đấy." thành "Việc làng đành để đấy." (Sửa #5 ở trên cũng giảm ~7 âm tiết.)

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh (nếu EXPERIENCE) — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật (nếu SEC) — không áp dụng
- [x] Không bịa ca dao/tục ngữ; nhân vật, địa điểm nhất quán với bible.

## Tổng kết
- Blocker: 0 · Major: 1 · Minor: 2
- Gate: **failed** — sửa #5 (VO nhịp 10 + nguồn) là có thể pass.

## Re-check (v2) — 2026-10-26

Kiểm lại script v2 + sources.md. Tự mở lại nguồn: S5 (Azure Competing Consumers) và S3 (Google SRE ch.21), tải trang gốc bằng curl ngày 2026-10-26.

**Các lỗi vòng 1:**
- #5 (major, nhịp 10 đánh đồng đồng bộ với blocking) → **đã sửa.** VO giờ là "Ai cũng phải đứng đợi tin đi rồi về mới làm tiếp — gọi là giao tiếp đồng bộ." Nhãn đổi sang [S5]. Câu S5 có nguyên văn trên trang: "Tasks must run synchronously, and the application logic must wait for each task to complete before it continues." Hết mâu thuẫn với tập 3.
- #7 (minor, nhịp 12 thiếu trường hợp bị bỏ) → **đã sửa.** Đã thêm "hoặc bị bỏ". S3 có câu "latency suffers as traffic is dropped".
- Thời lượng (minor, rút nhịp 4) → **đã sửa** ("Việc làng đành để đấy.").

**Lỗi mới:**
- N1 · minor · Thời lượng và metadata không khớp nhau. Bảng thời gian kết thúc ở **94s**, trong khi header ghi "~325 âm tiết → ~85–90s". Lệnh đếm của bible cho ra **333**. Sửa: cập nhật header thành "~333 → ~90–94s", rồi đọc to và bấm giờ. Nếu vượt 90s thì rút nhịp 2, ví dụ "Luật làng: muốn nhắn ai, phải nhờ cụ Bá chuyển giúp."

**Nhất quán:** Teaser dẫn đúng sang tập 2 (Cam bị vây kín thư, bốn người ngồi gốc đa = hook tập 2). Nhân vật và thuật ngữ khớp bible và glossary.

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.
