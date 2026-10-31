# Script (vi) — Chợ phiên mười làng

- **ID:** 2026-025-ds25-cho-phien-muoi-lang
- **Series:** Chuyện làng Đình Sinh — tập 25/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~332 → **Ước lượng:** ~85–90s
- **Ý chính:** Mở cổng cho tất cả cùng lúc thì không ai mua được; phát thẻ theo nhịp đều — có giới hạn cho mỗi người — thì chợ vẫn chạy.

## Phương án hook
1. (Hình) Cổng chợ phiên chật cứng, quầy bà Hai bị chen nghiêng, không ai cầm được bao gạo nào. VO: "Chợ đông nhất năm… mà không ai mua được gì."
2. "Khách đông gấp chục — và chợ đứng im."
3. "Ông Cổng mở toang cổng. Đó là lúc chợ tắc."
**Chọn:** #1 — nghịch lý "đông mà không bán được" là câu hỏi thật, được trả lời ở nhịp 6 và câu kết.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Chợ đông nhất năm… mà không ai mua được gì. | **Chợ đông nhất năm — không ai mua được gì** | Cổng chợ chật cứng, quang gánh vướng vào nhau; quầy bà Hai bị chen nghiêng. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có tám nghìn người. Chợ phiên cuối năm, khách mười làng kéo đến. | Cartouche: **Làng Đình Sinh · 8.000 người** · **Chợ phiên: khách 10 làng** | Cờ phướn, đường làng kín người; ông Cổng ngồi ghế tre, điếu cày, bên cổng chợ. | ASSUMPTION |
| 3 | 10–16s | Phiên thường: khách vào, mua, ra. | **Phiên thường — vào, mua, ra** | Dòng người thưa, đều; ông Cổng rít điếu cày. | ASSUMPTION |
| 4 | 16–23s | Phiên cuối năm: khách đông gấp chục. Ai cũng chen vào cùng lúc, cổng tắc. | **Phiên cuối năm — đông gấp 10** | Cổng chợ như cổ chai; người trong chợ muốn ra bị chặn lại. | ASSUMPTION |
| 5 | 23–31s | Một nhóm khách làng bên chiếm kín quầy bà Hai. Người khác đứng ngoài cả buổi. | **Một nhóm chiếm kín quầy** | Một nhóm áo cùng màu vây quanh quầy bà Hai; phía sau, người khác kiễng chân. | ASSUMPTION |
| 6 | 31–47s | Ông Cổng đặt một ống tre ở cổng. Mỗi khắc, ông bỏ thêm năm thẻ — ống chỉ chứa ba mươi, đầy thì thôi. Ai vào phải nộp một thẻ; hết thẻ thì chờ. Mỗi làng cả phiên tối đa mười thẻ. Cái giá: có người phải chờ, có người về tay không. | **Ống thẻ: mỗi khắc +5 · chứa tối đa 30 · hết thẻ thì chờ** · **mỗi làng cả phiên ≤ 10 thẻ** | Ông Cổng thả thẻ tre vào ống, trên ống khắc vạch "30"; cạnh cổng là tấm bảng đếm thẻ của từng làng; khách nộp thẻ qua cổng; người đến khi ống rỗng ngồi chờ bên luỹ tre; một người lắc đầu quay về. | ASSUMPTION |
| 7 | 47–52s | *(tiếng mõ)* Trong hệ thống, đây là **rate limiting** — giới hạn tần suất: chỉ cho một số yêu cầu đi qua trong một khoảng thời gian. | **RATE LIMITING** · giới hạn tần suất | Tờ giấy lật sang mặt sau: cổng chợ thu nhỏ thành ô "API" mực chàm. | FACT [S1][S2] |
| 8 | 52–60s | Cái ống tre của ông Cổng là **token bucket**. Mỗi yêu cầu lấy một thẻ. Thẻ được thêm vào đều đặn. Ống rỗng thì từ chối. | `token bucket` · +thẻ đều đặn · rỗng → từ chối | Ống tre thành biểu tượng "bucket", thẻ tre thành "token". | FACT [S1][S3] |
| 9 | 60–66s | Ống đầy thì một đợt khách dồn tới vào ngay được — tối đa bằng số thẻ trong ống. Gọi là **burst**. | `burst` ≤ sức chứa của ống | Một đoàn khách vào liền một lượt cho đến khi ống cạn. | FACT [S3][S4] |
| 10 | 66–73s | Bị từ chối, máy nhận mã **HTTP 429** — "Too Many Requests", gửi quá nhiều. Có thể kèm lời dặn bao lâu nữa thử lại. | `429 Too Many Requests` · `Retry-After` | Tấm thẻ tre khắc "429" treo ở cổng, kèm hình nén hương đang cháy (chờ). | FACT [S2] |
| 11 | 73–78s | Có thể thêm giới hạn riêng cho từng người dùng: mỗi người một ống, hoặc một hạn mức tổng cho cả kỳ, gọi là **quota** — để một người gửi dồn không làm khó tất cả. | `per-user bucket` = mỗi người một ống · `quota` = hạn mức cả kỳ | Giữ một ống chung ở cổng; cạnh đó tấm bảng đếm "≤ 10 thẻ/phiên" của từng làng (khớp nhịp 6) được gắn nhãn `quota`. | FACT [S1][S3][S4][S5] |
| 12 | 78–85s | Khác với làng ở chỗ: không có thẻ tre nào. Máy chỉ giữ một con số đếm cho mỗi người — và khi chạy nhiều máy, giữ con số ấy khớp nhau lại là một bài toán. | **Khác với làng:** chỉ là con số đếm — nhiều máy thì phải đồng bộ | Ống tre tan thành một con số; nhiều ô máy, mỗi ô một con số hơi lệch nhau. | FACT [S1][S4] |
| 13 | 85–89s | Mở cổng cho tất cả cùng lúc thì không ai vào được. | Cartouche đỏ son: *"Mở cổng cho tất cả cùng lúc thì không ai vào được."* | Quay về mặt trước: cổng chợ thông, dòng người đều; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 89–92s | Nhưng rồi… hội làng còn đông hơn — không thể từ chối mãi. | **Tập sau:** Hội làng không đủ cơm | Sân đình kín mâm cỗ; bếp nghi ngút khói, nồi cơm cạn. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `rate limiting`, `token bucket`, `token`, `burst`, `HTTP 429 Too Many Requests`, `Retry-After`, `quota`.

## Takeaway (1 câu)
Rate limiting với token bucket cho phép một đợt dồn ngắn bằng đúng số thẻ còn trong ống, sau đó chỉ cho vào theo nhịp thẻ được thêm — và nói rõ với bên bị từ chối bằng HTTP 429.

## Ghi chú cho fact-checker
- 8.000 người, "mỗi khắc +5 thẻ", "ống chứa tối đa 30", "mỗi làng cả phiên ≤ 10 thẻ" là **minh hoạ** (ASSUMPTION). Sức chứa 30 (= burst) và tốc độ +5/khắc (= refill rate) là hai tham số riêng của token bucket (S3). Ống tre ở cổng chung cho cả chợ (giới hạn toàn hệ thống); hạn mức mỗi làng là giới hạn theo từng client — cả hai lớp đều có trong S3 (giới hạn account-level và per-client).
- ⚠ Burst: S3 định nghĩa burst là "the capacity of the token bucket" / "maximum bucket size"; S4: "Supports bursts up to a configured size and enforces a steady refill rate". Script nhấn: đợt dồn chỉ được tới số thẻ **đang có**, không phải không giới hạn.
- Nhịp 8: "Ống rỗng thì từ chối" theo S1 ("If the bucket is empty, reject the request"). Một số hệ thống cho chờ/xếp hàng thay vì từ chối; phần làng có "đứng chờ" — đây là đơn giản hoá cho truyện, phần Engineering nói "từ chối" đúng theo S1/S3.
- Nhịp 10: Retry-After là "MAY" trong RFC 6585 → script nói "có thể kèm".
- Nhịp 11 (v2): tách hai cơ chế — bucket riêng cho từng người dùng (S1: "every Stripe user has a bucket"; S4: per-principal rate limits) và quota = hạn mức tổng cho cả kỳ (S3 phân biệt throttle với quota trong usage plan). Ở làng: ống tre chung = rate limit chung; "mỗi làng cả phiên ≤ 10 thẻ" = quota.
- Nhịp 12: vấn đề bộ đếm khi nhiều máy lấy từ S4 ("Local counters are fast but undercount when the same caller reaches multiple replicas…").
- Token bucket không phải thuật toán duy nhất (S4 liệt kê leaky bucket, fixed window, sliding window) — không nói trong video để giữ một ý chính.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #4 (minor): dùng thuật ngữ glossary "giới hạn tần suất"; định nghĩa không còn gắn "mỗi người" (ống tre là giới hạn chung).
  - #7 (minor): thêm sức chứa ống (tối đa 30 thẻ) vào chuyện làng ở nhịp 6, để thấy hai tham số riêng: tốc độ thêm thẻ và sức chứa (= burst); nhịp 9 nói "tối đa bằng số thẻ trong ống".
  - #9 (minor): nhịp 11 tách bucket riêng cho từng người và quota (hạn mức cả kỳ); visual dùng một ống chung + bảng đếm "≤ 10 thẻ/phiên" của từng làng, khớp nhịp 6.
  - Cắt vài chữ ở nhịp 3, 4, 7 để giữ VO ≤ ~330.
- v2.1 (2026-10-26, lead) — theo re-check N1: thêm nguồn S5 cho định nghĩa quota.
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
