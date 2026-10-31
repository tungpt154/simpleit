# Fact-check — 2026-025-ds25-cho-phien-muoi-lang

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại S1 (Stripe blog), S2 (RFC 6585, bản .txt từ rfc-editor.org), S3 (AWS API Gateway throttling), S4 (Azure Throttling pattern); so khớp nguyên văn — tất cả câu trích trong `research/sources.md` đều có trong nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Chợ đông nhất năm… mà không ai mua được gì." | Hook | ASSUMPTION | — | Nhịp 4–5 chứng minh | — | — |
| 2 | 8.000 người; khách 10 làng; đông gấp 10; cổng tắc; một nhóm chiếm kín quầy | Nhịp 2–5 | ASSUMPTION | — | Hư cấu. "Nhóm khách làng bên" là khách bình thường, không bị gán là kẻ xấu — không vi phạm bible §3 | — | — |
| 3 | Ống tre: mỗi khắc +5 thẻ, đầy thì thôi; vào phải nộp 1 thẻ; hết thì chờ; mỗi làng mỗi phiên ≤ 10 thẻ; cái giá: chờ / về tay không | Nhịp 6 | ASSUMPTION | — | Đúng ngữ nghĩa token bucket (tốc độ nạp đều, có sức chứa, tiêu 1 thẻ / yêu cầu). Tuy nhiên **sức chứa của ống không được nêu** — xem #7 | — | — |
| 4 | Rate limiting — "giới hạn số yêu cầu **mỗi người** được gửi trong một khoảng thời gian"; on-screen "giới hạn tốc độ yêu cầu" | Nhịp 7 | FACT | S1, S2 | partially — S1: "control the rate of traffic sent or received" (không nhất thiết theo từng người; chính ống tre trong chuyện là giới hạn chung cả chợ). On-screen dùng "giới hạn tốc độ", glossary chuẩn là "giới hạn tần suất (rate limiting)" | minor | VO: "…gọi là **rate limiting** — giới hạn tần suất: chỉ cho một số yêu cầu đi qua trong một khoảng thời gian." On-screen: **RATE LIMITING** · giới hạn tần suất |
| 5 | Token bucket: mỗi yêu cầu lấy một thẻ; thẻ thêm đều đặn; ống rỗng thì từ chối | Nhịp 8 | FACT | S1, S3 | verified (S1: "take tokens on each request, and slowly drip more tokens into the bucket. If the bucket is empty, reject the request"; S3: "a token counts for a request") | — | — |
| 6 | Ống đầy thì đợt dồn vào ngay — nhưng chỉ tới số thẻ đang có; gọi là burst; on-screen `burst ≤ sức chứa của ống` | Nhịp 9 | FACT | S3, S4 | verified (S3: burst "is the capacity of the token bucket"; S4: "Supports bursts up to a configured size and enforces a steady refill rate") | — | — |
| 7 | (thiếu) sức chứa ống trong chuyện làng | Nhịp 6 / 9 | — | — | Nhịp 9 dạy "burst = sức chứa", nhưng chuyện làng chỉ có tốc độ nạp (+5/khắc), không có con số sức chứa → người xem khó thấy hai tham số riêng biệt (refill rate vs capacity). `sources.md` có nhắc "ống chứa tối đa ba mươi thẻ" nhưng script không dùng | minor | Nhịp 6 VO: "Mỗi khắc, ông bỏ thêm năm thẻ — ống chỉ chứa ba mươi, đầy thì thôi." On-screen: **Ống thẻ: mỗi khắc +5 · chứa tối đa 30 · hết thẻ thì chờ** (gắn ASSUMPTION) |
| 8 | Bị từ chối nhận HTTP 429 "Too Many Requests"; có thể kèm lời dặn bao lâu nữa thử lại (`Retry-After`) | Nhịp 10 | FACT | S2 | verified (RFC 6585 §4: "the user has sent too many requests in a given amount of time ('rate limiting')"; "MAY include a Retry-After header") | — | — |
| 9 | "Mỗi người dùng một ống riêng, một **quota** riêng"; visual "mười ống tre nhỏ, mỗi ống một làng" | Nhịp 11 | FACT | S1, S3, S4 | partially — từng ý có nguồn (S1 "every Stripe user has a bucket"; S3 per-client throttles **và** quotas; S4 per-principal limits), nhưng (a) gộp bucket theo người với quota như một thứ — S3 tách throttle (tốc độ) và quota (tổng trong một kỳ); (b) mâu thuẫn với chuyện làng: làng có **một ống chung** + hạn mức 10 thẻ/làng/phiên (tức là quota), không có mười ống | minor | VO: "Thường còn có giới hạn riêng cho từng người dùng — một ống riêng, hoặc một hạn mức tổng cho cả kỳ gọi là **quota** — để một người gửi dồn không làm khó tất cả." Visual: giữ một ống chung ở cổng + bảng đếm "≤ 10 thẻ/phiên" cạnh từng làng (khớp nhịp 6) |
| 10 | Khác với làng: chỉ là con số đếm; nhiều máy thì giữ con số khớp nhau là một bài toán | Nhịp 12 | FACT | S1, S4 | verified (S4: "Local counters are fast but undercount when the same caller reaches multiple replicas. A centralized counter… adds latency") | — | — |
| 11 | "Mở cổng cho tất cả cùng lúc thì không ai vào được." | Câu kết | OPINION | — | Câu của series, đúng tinh thần (quá tải làm hỏng cho mọi người). Hơi tuyệt đối nhưng là câu ngôn ngữ làng, đã khớp outline — chấp nhận | — | — |
| 12 | "Nhưng rồi… hội làng còn đông hơn — không thể từ chối mãi." | Teaser | ASSUMPTION | — | Khớp outline tập 26 | — | — |

## Ẩn dụ
- Token bucket được kể đúng: nạp đều theo nhịp (refill rate), đầy thì dừng nạp (capacity), mỗi lượt vào tiêu một thẻ, đợt dồn tối đa bằng số thẻ đang có (burst). Điểm yếu duy nhất là thiếu con số sức chứa (#7) và lệch giữa "một ống chung" ở phần làng với "mỗi người một ống" ở phần Engineering (#9).
- Phần làng "hết thẻ thì đứng chờ" vs phần Engineering "từ chối" — đã có ghi chú; 429 + Retry-After kéo hai ý về khớp nhau. Chấp nhận.
- "Thẻ tre ↔ rate limit token" khớp bible §4.

## Code
- Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- Ông Cổng, bà Hai đúng bible (bible ghi ông Cổng gác cổng làng; ở đây gác cổng chợ phiên — chấp nhận, bible §4 đặt "thẻ tre phát ở cổng chợ").

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 332 từ · timeline kết thúc **92s**.
- Phương pháp: tải lại AWS API Gateway throttling (S3), AWS API Gateway usage plans, Azure Throttling pattern (S4) bằng curl. Nguyên văn đã kiểm: S3 "throttling rate, which is the rate, in requests per second, that tokens are added to the token bucket"; "throttling burst, which is the capacity of the token bucket"; S4 token bucket "Supports bursts up to a configured size and enforces a steady refill rate"; "Per-principal rate limits…"; "Local counters are fast but undercount when the same caller reaches multiple replicas." Trang usage plans: "A quota limit sets the target maximum number of requests with a given API key that can be submitted within a specified time interval."

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #4 định nghĩa gắn "mỗi người" + thuật ngữ (minor) | resolved | "giới hạn tần suất: chỉ cho một số yêu cầu đi qua trong một khoảng thời gian" — đúng glossary, không gắn "mỗi người". |
| #7 thiếu sức chứa ống (minor) | resolved | Nhịp 6: "Mỗi khắc, ông bỏ thêm năm thẻ — ống chỉ chứa ba mươi, đầy thì thôi" → hai tham số riêng refill rate (+5/khắc) và capacity (30) khớp S3. Nhịp 9 "tối đa bằng số thẻ trong ống" + on-screen `burst ≤ sức chứa của ống` đúng. |
| #9 gộp bucket theo người với quota (minor) | resolved | Nhịp 11 tách "mỗi người một ống" (per-user bucket — S1 Stripe, S4 per-principal) và "hạn mức tổng cho cả kỳ, gọi là quota" — đúng định nghĩa quota của AWS (số yêu cầu tối đa trong một khoảng thời gian chỉ định). Visual: một ống chung + bảng "≤ 10 thẻ/phiên" gắn nhãn `quota`, khớp nhịp 6. |

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa |
|---|---|---|---|---|
| N1 | sources.md / nhãn nhịp 11 | Định nghĩa "quota = hạn mức tổng cho cả kỳ" không có nguyên văn trên trang S3 (trang throttling chỉ nói "throttles and quotas"); câu định nghĩa nằm ở trang usage plans của API Gateway. | minor | Thêm vào sources.md: `S5 | A | AWS Docs — Usage plans and API keys for REST APIs in API Gateway | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html | 2026-10-26 | "A quota limit sets the target maximum number of requests with a given API key that can be submitted within a specified time interval."`; nhãn nhịp 11 → FACT [S1][S3][S4][S5]. |
| N2 | Timeline | Kết thúc 92s, vượt ~90s; VO 332 từ (sát trần ~330–335). | minor | Dồn mốc 1–2s (vd. nhịp 3 10–15s, nhịp 4 15–22s) hoặc cắt "— để một người gửi dồn không làm khó tất cả" ở nhịp 11 thành on-screen. |

**Nhất quán:** "thẻ tre phát ở cổng chợ ↔ rate limit token" đúng bible §4 (tập 8 v2 đã bỏ thẻ tre khỏi jitter, nên không còn trùng). Ông Cổng đúng bible. Teaser dẫn đúng tập 26.

**Verdict:** **passed** — 0 blocker · 0 major · 2 minor mới.

## Changelog script v2.1 — 2026-10-29
- Script v2.1: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Chỉ đổi cụm cố định, không đổi khẳng định kỹ thuật; `gates.fact_check` giữ `passed`.
