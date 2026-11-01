# Fact-check — 2026-043-ds43-ghi-so-roi-quen-bao

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 4 minor)

Phương pháp: tự tải lại S1–S7 bằng `curl` (HTML → text, `/tmp/ds43src/`), grep nguyên văn từng câu trích trong `research/sources.md`. **Tất cả câu trích đều có nguyên văn trong nguồn** (37/37 cụm đã grep). Kiểm thêm ngữ cảnh của các câu dễ bị đọc sai:
- S1 có câu "If you require the message to be processed exactly once… you can use Amazon SQS FIFO" — đây là tính năng sản phẩm, script không dùng. Đúng.
- S2 "duplicate message processing" nằm trong mục Error handling của change feed (Cosmos DB) khi xử lý lại một lô — là cơ chế trùng của một cách làm relay cụ thể. Chỗ "đưa xong, chưa kịp gạch" của script dựa chính vào S6 ("crash after publishing a message but before recording the fact that it has done so"); S2 chỉ là bổ trợ. Đúng.
- S6 "if and only if the database transaction commits" là "có gửi ⇔ commit", không phải "gửi đúng một lần". Script không dịch thành "đúng một lần". Đúng.
- Metadata: S2 `ms.date 2026-02-23`; S5 `ms.date 2021-06-23`, trang ghi "This content is an excerpt from the eBook, .NET Microservices Architecture for Containerized .NET Applications".
- S8 (Debezium) không được script dùng ở lời đọc/màn hình, chỉ ở ghi chú (ID tin để khử trùng); không mở lại, không ảnh hưởng verdict.

## Hạng nguồn (quyết định của fact-checker)

Transactional outbox là **design pattern**, không có RFC/đặc tả. Quyết định:

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S1 | A | **A (giữ)** | AWS Prescriptive Guidance là tài liệu chính thức của nhà cung cấp, mô tả pattern ở mức chung (Intent, Motivation, Issues) rồi mới tới sản phẩm. Khi không có đặc tả, docs chính thức là nguồn gốc gần nhất theo `docs/07`. Chỉ dùng các câu mô tả pattern; **không** dùng câu về sản phẩm (SQS FIFO exactly-once, DynamoDB CDC). |
| S2 | A | **A (giữ)** | Azure Architecture Center, tài liệu chính thức, có tác giả, cập nhật 2026-02-23. Nhất quán với ds36 (giữ Azure Architecture Center = A). Chỉ dùng phần pattern chung (Overview, Solution, Summary); phần Cosmos DB (partition, change feed, Service Bus duplicate detection) là đặc thù sản phẩm, không lên video. |
| S3 | A | A | PostgreSQL docs — nguồn gốc cho tính all-or-nothing của transaction. |
| S4 | A | A | Kafka docs — định nghĩa at-least-once. Về 2PC chỉ là **gián tiếp** (ngữ cảnh consumer ghi ra hệ thống khác). |
| S5 | A | **B (hạ)** | Trang tự ghi là trích đoạn eBook *.NET Microservices Architecture for Containerized .NET Applications* (2021) — sách hướng dẫn kiến trúc. ds36 đã xếp **chính eBook này** hạng B; giữ nhất quán. Không ý nào mất nguồn A (xem F1). |
| S6, S7 | B | B | microservices.io (Richardson) — nguồn gốc của tên pattern, nhưng là sách/blog chuyên gia → B, bổ trợ. |

**Season-2 §2.1 (≥1 nguồn A mỗi giải pháp) sau khi hạ S5:**
- Dual-write problem → S1, S2 (A). ✓
- Transactional outbox (cùng transaction, all-or-nothing) → S1, S2, S3 (A). ✓
- Message relay, đánh dấu/xoá → S1 (xoá), S2 (marks as processed) (A). ✓
- At-least-once → idempotent consumer → S1 ("make the consuming service idempotent by tracking the processed messages"), S4 (định nghĩa), S2 (A). ✓
- "Không cần 2PC" → A: suy trực tiếp từ cơ chế ở S1/S2/S3 (chỉ một transaction cục bộ của một database) + S4 (gián tiếp: "many of the output systems… will not support a two-phase commit"); B nói thẳng: S6 "2PC is not used", S5 "usually do not want to use distributed transactions in messaging". Chấp nhận cho một dòng nhỏ trên màn hình viết "không cần".
- "Khác với làng" (nhịp 12) → S3, S1, S2 (A). ✓

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Chú Tào ghi sổ xong… mà cả vùng không ai hay." · **Ghi sổ xong — cả vùng không hay** | Hook (VO + on-screen) | ASSUMPTION | (S1 "fails after committing the transaction"; S5) | Nhịp 3 và 8 chứng minh. Đúng trường hợp outbox giải quyết (hỏng **sau** commit, trước khi gửi), không phải "quên viết". Khớp teaser ds42 trong outline hàng 42. | — | — |
| 2 | "Vùng Đình Sinh năm ấy có năm làng. Kho xuất gạo, chú Tào ghi sổ, rồi đưa tin cho đầu mối." · bốn làng Gốm, Chè, Chài, Lụa | Nhịp 2 | ASSUMPTION | — | Câu mốc là biến thể đã duyệt (season-2 §3). Chú Tào = thủ kho, "hay quên" (bible §3). Đầu mối theo chủ đề = pub/sub (season-2 §5, ds42). | — | — |
| 3 | "Việc đông: chú ghi xong thì bị gọi đi. Sổ đã đổi, cả vùng không hay." | Nhịp 3 | ASSUMPTION | (S1, S2 Overview, S5) | Ánh xạ đúng chiều 1 của dual-write (ghi xong, tin mất). | — | — |
| 4 | "Báo trước, ghi sau? Tin đi rồi, sổ ghi hỏng phải bỏ. Các làng làm theo tin sổ không có." | Nhịp 4 | ASSUMPTION | (S1 "data could get corrupted"; S6 "no guarantee that the transaction will commit") | Ánh xạ đúng chiều 2. ⚠ "lệch hai chiều" đạt. | — | — |
| 5 | "dòng 'cần báo' ghi vào sổ kho, chung một lần chốt với dòng chính. Chưa chốt thì như chưa có dòng nào." | Nhịp 5 | ASSUMPTION | (S1, S2, S3) | Ánh xạ đúng: cùng nơi lưu + cùng transaction, all-or-nothing. **Không** nói "cùng lúc". Không dùng "dấu/ký". Visual dùng "nét gạch ngang chốt" — trùng chữ "gạch" với việc đánh dấu đã gửi (F3). | minor (F3) | Xem F3 |
| 6 | "Một người khác đọc dòng 'cần báo', đưa cho đầu mối, xong thì gạch." | Nhịp 6 | ASSUMPTION | (S1, S2, S6) | Đúng relay. Visual "các dòng 'cần báo' đã chốt" khớp S1 ("recognizes only those rows that are part of a committed (successful) transaction"). | — | — |
| 7 | "Giá: tin chậm một nhịp. Có hôm đưa xong, chưa kịp gạch thì bị gọi; lần sau đưa lại. Các làng phải nhận ra tin trùng." | Nhịp 7 | ASSUMPTION | (S1 "polling rate is configurable", S2 "periodically queries"; S6 Issues) | Cái giá được **chứng minh bằng cảnh**, đúng chỗ sinh tin trùng (gửi xong, trước khi đánh dấu). Nhận ra bằng số hiệu = idempotency key (bible §4, ds07). | — | — |
| 8 | "Trong hệ thống, ghi dữ liệu và gửi tin là hai việc ở hai nơi. Hỏng giữa chừng là lệch, theo cả hai chiều. Gọi là dual-write." | Nhịp 8 VO | FACT | S1, S2 (A); S5, S6 (B) | **verified**. S1: "writes to two different systems… A failure in one of these operations might result in inconsistent data"; hai chiều ở S1 Motivation. | — | — |
| 9 | On-screen: "① ghi xong, chưa gửi → mất tin · ② gửi rồi, ghi hỏng → tin không có trong dữ liệu" | Nhịp 8 on-screen | FACT | S1 (A); S6 (B); E1 1b, 1c | **verified**. | — | — |
| 10 | "Tin cần gửi ghi vào bảng outbox, trong cùng một transaction với dữ liệu: có cả hai, hoặc không gì." · "bảng `outbox` trong **cùng database**" | Nhịp 9 | FACT | S1, S2, S3 (A); S5, S6 (B) | **verified**. S1 "outbox table is also updated in the same transaction… the entire transaction is rolled back"; S2 "commits everything or rolls back everything"; S3 "all-or-nothing". "Bảng" là cách làm với CSDL quan hệ (S6: với NoSQL outbox có thể là thuộc tính bản ghi) — đơn giản hoá chấp nhận được, không sai. | — | Nhãn: bỏ S5 khỏi nhóm A (F1). |
| 11 | Dòng nhỏ: "không cần `2PC` / distributed transaction (ds19)" | Nhịp 9 on-screen | FACT | S1/S2/S3 (A, suy từ cơ chế), S4 (A, gián tiếp); S6, S5 (B) | **verified**. Viết "không cần", không viết "không dùng được" → ⚠ đạt. Khớp ds19 (2PC: prepare → commit, coordinator hỏng có thể treo). | — | Nhãn "FACT [S5][S4]" → "[S4]; bổ trợ [S5][S6]" (F1). |
| 12 | "Một tiến trình khác, message relay, đọc bảng, gửi tin, rồi đánh dấu hoặc xoá dòng đã gửi." | Nhịp 10 | FACT | S1 (xoá), S2 (đánh dấu) (A); S5, S6 (B) | **verified**. Không nói "luôn đánh dấu". "Đánh dấu" ở đây là động từ thường (mark as processed), đúng chữ của outline hàng 43; không dùng "dấu" như danh từ con dấu. | — | — |
| 13 | "Cái giá: tin chậm hơn." · "tin tới chậm hơn" | Nhịp 11 | FACT | S1, S2 (A); S5 (B) | **verified**. Không có con số độ trễ. | — | — |
| 14 | "Relay hỏng sau khi gửi, trước khi đánh dấu, thì gửi lại: at-least-once, có thể trùng." · "`at-least-once` = không mất, có thể trùng" | Nhịp 11 | FACT | S4, S1, S2 (A); S6 (B); E1 kịch bản 4 | **verified**. S6 nói đúng cơ chế; S4 định nghĩa "never lost but may be redelivered"; S1 "might be delivered more than once". Không có chữ "exactly-once"/"đúng một lần" ở bất kỳ đâu → ⚠ đạt. "Không mất" đúng trong phạm vi: đã commit thì dòng outbox bền (S3) và relay gửi lại. | — | — |
| 15 | "Bên nhận phải idempotent: nhận trùng cũng không hại." · "`idempotent consumer`: ghi ID tin đã xử lý, gặp lại thì bỏ qua" | Nhịp 11 | FACT | S1 (A, "we recommend… idempotent by tracking the processed messages"); S6, S7 (B) | **verified**. "Phải" theo S6 ("must be idempotent"); S1 chỉ "recommend" nhưng hậu quả nếu không làm là xử lý hai lần (E1: −20 thay vì −10). "Nhận trùng cũng không hại" đúng định nghĩa S7. | — | — |
| 16 | "Khác với làng ở chỗ: chú Tào vẫn viết từng dòng, bị gọi giữa chừng là sổ dở dang. Database thì lưu cả hai, hoặc không dòng nào." · "transaction là **một khối** · hỏng trước commit → không bước nào có hiệu lực" | Nhịp 12 | FACT | S3, S1, S2 (A) | **verified**. S3 "none of the steps affect the database at all"; "intermediate states… not visible". Hơi căng với nhịp 5 ("chưa chốt thì như chưa có dòng nào") — xem F2. | minor (F2) | Xem F2 |
| 17 | "Hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ." | Nhịp 13 | OPINION | — | Câu kết outline, đúng kỹ thuật: dòng chính và dòng outbox trong cùng nơi lưu, cùng transaction. | — | — |
| 18 | "Nhưng rồi… làng mới xin vào sổ chung, thêm một cuốn sổ là chép lại gần hết." · "Tập sau: Thêm một cuốn sổ, chép lại cả kho" | Nhịp 14 | ASSUMPTION | (ds44 research E: mod N, 5→6 dời 0.83) | Khớp outline hàng 43 (cột tập sau) và hàng 44, brief ds44 ("phải chép lại gần hết"). "Gần hết" đúng với 5/6 ≈ 83% (ds44 `rehash_demo.py` đo 0.8346). Tên tập "cả kho" là tên ds44 đã duyệt; VO dùng "gần hết", không tuyệt đối. Mầm không sinh từ cái giá của outbox — lựa chọn biên tập đã duyệt ở outline (ghi chú, không phải lỗi). | — | — |
| 19 | Header: "Số âm tiết (VO): đếm tay 297… **Chưa chạy** lệnh bible §6" | Header script | — | — | Lệnh bible §6 (locale mặc định) ra **314** — khớp số người điều phối đo; ≤ 330. (C-locale: 300, chỉ tham khảo.) Header chưa ghi kết quả lệnh như season-2 §2.4 yêu cầu (F4). | minor (F4) | Xem F4 |

## Danh sách lỗi và đề xuất sửa

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| F1 | `research/sources.md` S5; nhãn nhịp 8–11 | S5 là trích đoạn eBook .NET Microservices (2021); ds36 đã xếp chính eBook này hạng B. Nhãn hiện coi S5 là A, và nhãn dòng 2PC "FACT [S5][S4]" dựa S5 như nguồn A chính. Không ý nào mất nguồn A. | minor | Đổi hạng S5 → B trong sources.md và mục "Nguồn A cho từng giải pháp". Nhãn nhịp 9 dòng nhỏ: "FACT [S1][S2][S3] (cơ chế), [S4]; bổ trợ [S5][S6]". Nhịp 8, 10, 11: chuyển S5 sang "bổ trợ". Caption giữ một link A (S1 hoặc S2), không dùng S5 làm link A duy nhất. |
| F2 | Nhịp 12 VO | Nhịp 5 vừa nói theo lệ làng "chưa chốt thì như chưa có dòng nào" (tức làng cũng đã all-or-nothing), rồi nhịp 12 nói "bị gọi giữa chừng là sổ dở dang". Không sai — chỗ khác thật là ở làng, dòng viết dở **vẫn nằm trên trang** và cả làng phải theo lệ mà bỏ qua; database thì tự bảo đảm, không ai thấy trạng thái dở (S3) — nhưng người xem có thể thấy hai câu ngược nhau. | minor | Ví dụ: "Khác với làng ở chỗ: ở làng, dòng viết dở vẫn nằm trên trang, cả làng phải nhớ bỏ qua. Database thì tự lo: lưu cả hai, hoặc không dòng nào." (+~6 âm tiết, vẫn ≤ 330.) Hoặc giữ nguyên nếu visual nhịp 12 cho thấy rõ "dòng mực ướt" vs "khung trống". |
| F3 | Nhịp 5 visual (storyboard) | Chốt (commit) vẽ là "một nét gạch ngang chốt dưới khung"; đánh dấu đã gửi (nhịp 6, 10) là "gạch một nét bút qua dòng". Hai việc khác bản chất cùng chữ/cùng hình "gạch" → dễ lẫn commit với marked-as-sent. | minor | Storyboard: dành chữ/hình "gạch" chỉ cho đánh dấu đã gửi. Chốt dùng hình khác (khung khép kín + chữ "đã chốt", hoặc nét viền khung đậm), vẫn **không** dùng con dấu/chữ ký (season-2 §5). |
| F4 | Header script | Vẫn ghi "Chưa chạy lệnh bible §6" và ước lượng 320–325. | minor | Ghi: "Lệnh bible §6 (locale mặc định): **314** (≤ 330)". Bấm giờ ở QA. |

## Kiểm từng ⚠ (season-2 §2.5; outline-s2 ghi chú, mục 43)

| ⚠ | Kết quả | Căn cứ |
|---|---|---|
| Outbox cho at-least-once, **không** exactly-once | **đạt** | Không có "exactly-once", "đúng một lần", "không bao giờ trùng" ở VO/on-screen. Nhịp 7 và 11 nói rõ có thể trùng. S4, S6, S1. |
| "Cùng transaction" ≠ "cùng lúc / viết liền tay" | **đạt** | Grep VO + on-screen: không có "cùng lúc". Truyện dùng "chung một lần chốt", Engineering dùng "cùng một transaction: có cả hai, hoặc không gì"; nhịp 12 sửa đúng chỗ hở. S3, S1, S2. |
| Dual-write lệch theo **cả hai chiều** | **đạt** | Nhịp 3 (mất tin), nhịp 4 (tin không có trong sổ), nhịp 8 VO "theo cả hai chiều" + on-screen ①②. S1 Motivation; E1 1b/1c. |
| "Không cần 2PC" ≠ "2PC không dùng được" | **đạt** | Chỉ ở dòng nhỏ nhịp 9, chữ "không cần". Không câu nào nói 2PC "không thể". |
| (Yêu cầu thêm) Tin trùng sinh khi relay gửi xong mà hỏng trước khi đánh dấu | **đạt** | Nhịp 7 (truyện) và 11 (Engineering) đặt đúng chỗ hỏng. S6 Issues; E1 kịch bản 4. |
| (Yêu cầu thêm) Không "dấu"/"ký" cho chốt hay đánh dấu | **đạt** | VO/on-screen: chỉ có "đăng ký" (đăng ký nhận tin, nhịp 2 visual) và "đánh dấu" (động từ, phần Engineering, đúng outline). Visual nhịp 8 "dấu chéo đỏ" là ký hiệu X trên sơ đồ; nhịp 13 "con dấu đỏ góc tranh" là chữ ký tranh của phong cách, không gắn với commit. Không cái nào biểu diễn việc chốt hay đánh dấu đã gửi. |
| (Thêm) Outbox không chữa việc lập trình viên **quên viết** dòng outbox | **đạt** | Tên tập "quên báo" được giải nghĩa bằng cảnh "bị gọi đi"/"lá tin để quên trên bàn" (hỏng giữa chừng), không ngụ ý outbox chữa việc quên viết (S6 Drawbacks). |

## Tiêu chuẩn mùa 2 (season-2 §2)

- §2.1 Nguồn A cho từng giải pháp và cho "Khác với làng": **đạt** (xem bảng hạng nguồn, kể cả sau khi hạ S5).
- §2.2 Caption: publisher-prep phải giữ ít nhất một link A — đề xuất S1 (AWS) hoặc S2 (Azure).
- §2.4 Độ dài: lệnh bible §6 ra **314 ≤ 330**. Header chưa ghi (F4).
- §2.5 Các ⚠: đã kiểm từng mục (bảng trên).

## Liên tục series

- **ds42** (chưa có script, stage research): hook ds43 khớp nguyên văn ý teaser ở outline hàng 42 ("Chú Tào ghi sổ xong, chưa kịp đưa tin cho đầu mối thì bị gọi đi — sổ đổi mà cả vùng không hay"). Đầu mối "giá gạo" ở sân đình, hòm thư từng làng đã đăng ký: khớp outline hàng 42 và season-2 §5. **Khi viết ds42** phải giữ teaser đúng ý này và đặt đầu mối ở cùng chỗ (sân đình) — hoặc ds43 visual nhịp 2 phải sửa theo.
- **ds44** (chưa có script, stage research): teaser nhịp 14 khớp outline hàng 43/44 và brief ds44 ("từ 5 lên 6 sổ… phải chép lại gần hết"); năm cuốn sổ chia hộ khớp ds15 ("5 cuốn sổ"). Số "gần hết" khớp ds44 E1 (mod N dời 0.83).
- **ds07**: số hiệu kèm tên người gửi = idempotency key; "Kho-17" theo đúng quy ước (người gửi = kho). Nhắc "sổ nhận" ở nhịp 7 tương ứng sổ "những số đã làm" của bác Thiết ở ds07 ("số mới thì làm, số cũ thì chỉ gửi lại biên nhận") — không mâu thuẫn.
- **ds19**: 2PC, prepare → commit, coordinator hỏng có thể treo — dòng nhỏ "không cần 2PC" nối đúng.
- Bible §7.6: không tên sản phẩm trên video. Season-2 §5: "số hiệu" chỉ cho idempotency key, "hòm thư" = queue, tiếng mõ chỉ là tín hiệu chuyển — đều đúng.

## Code

- File: `research/code/outbox_sim.py` · Môi trường: macOS, `python3 -I` (Python 3.9.6, sqlite3 stdlib) · Chạy lại 2026-11-01: rc=0, output **trùng khớp từng byte** với `research/code/output.txt` (`diff` rỗng).
- Khớp lời nói: **có** — 1b (ghi xong, tin mất), 1c (tin có, sổ không), 2 (hai dòng không transaction hỏng giữa → lệch), 3a (hỏng trước COMMIT → không dòng nào), 3b (sau COMMIT relay vẫn gửi), 4 (relay hỏng sau gửi, trước đánh dấu → `m1` hai lần; không idempotent −20, idempotent −10).
- Không có code trên màn hình.

## Hook & tiêu đề

- Hook #1 được nhịp 3, 8 chứng minh; không clickbait.
- Tiêu đề "Ghi sổ rồi, quên báo": "quên" ở đây là lá tin bị bỏ lại khi bị gọi đi — truyện và Engineering đều mô tả hỏng giữa chừng sau khi đã ghi. Không ngụ ý outbox chữa việc quên viết. Chấp nhận.

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm / PII, không tên công ty/sản phẩm trên video, không sự cố "có thật".
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật — không áp dụng (pillar SYS, không nội dung tấn công).

## Tổng kết

- Blocker: 0 · Major: 0 · Minor: 4 (F1 hạng S5 + nhãn; F2 nhịp 12 hơi căng với nhịp 5; F3 storyboard tách hình "chốt" khỏi "gạch"; F4 header độ dài = 314).
- **Verdict: passed.** Nên sửa F1, F2, F4 trong script/sources trước khi dựng VO; F3 xử lý ở storyboard. QA bấm giờ bằng Thanh Bình.
