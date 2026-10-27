# Script (vi) — Thư lạc hay chỉ đến chậm?

- **ID:** 2026-006-ds06-thu-lac-hay-cham
- **Series:** Chuyện làng Đình Sinh — tập 6/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v3
- **Số âm tiết (VO):** ~301 → **Ước lượng:** ~80–85s
- **Ý chính:** Quá giờ mà chưa có biên nhận không có nghĩa là thư đã lạc — chỉ là mình chưa biết.

## Phương án hook
1. (Hình) Mặt trời đứng bóng; bà Hai cầm tờ đơn, nhìn về phía bến đò. VO: "Quá giờ Ngọ. Thư đã tới… hay đã lạc?"
2. "Không có tin — là thư lạc, hay tin về chậm?"
3. "Bà Hai gửi lại một lá thư — và lò rèn làm hai lần."
**Chọn:** #1 — nối thẳng câu "Nhưng rồi…" của tập 5; được trả lời ở nhịp 4 và nhịp 9.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Quá giờ Ngọ. Thư đã tới… hay đã lạc? | **Thư tới — hay thư lạc?** | Mặt trời đứng bóng; bà Hai cầm tờ đơn, nhìn về phía bến đò. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có một nghìn người. Bà Hai đã có giờ hẹn: quá giờ thì thôi chờ. Nhưng bà vẫn không biết bác Thiết đã nhận thư chưa. | Cartouche: **Làng Đình Sinh · 1.000 người** · `Quá giờ → ?` | Mặt trời giờ Ngọ trên mái chợ (từ tập 5); dấu hỏi lớn trên đầu bà Hai. | ASSUMPTION |
| 3 | 11–23s | Có khi thư lạc dọc đường. Có khi thư tới, bác đã rèn xong, chỉ là tin trả lời về chậm. Có khi bác đang rèn dở. | **Ba chuyện có thể đã xảy ra** | Ba ô tranh: thư rơi xuống sông; bác Thiết rèn xong, người mang tin trả lời còn ở bến; bác Thiết đang đập búa. | ASSUMPTION |
| 4 | 23–29s | Nhìn từ quầy gạo, cả ba chuyện trông giống hệt nhau: im lặng. | **Nhìn từ chợ: chỉ thấy im lặng** | Ba ô tranh mờ đi, chỉ còn bà Hai và con đường vắng. | ASSUMPTION |
| 5 | 29–45s | Làng đặt lệ biên nhận: thư tới nơi, người nhận đóng dấu, gửi biên nhận về. Quá giờ không thấy biên nhận, người gửi gửi lại. Cái giá: có hôm lá thư đầu vẫn tới — bác Thiết cầm hai lá thư giống hệt nhau. | **Biên nhận đóng dấu** · không thấy biên nhận → gửi lại | Bác Thiết đóng dấu đỏ lên mảnh giấy, Na mang về. Cảnh sau: bác Thiết cầm hai lá thư giống nhau, gãi đầu. | ASSUMPTION |
| 6 | 45–51s | *(tiếng mõ)* Trong hệ thống, biên nhận là **acknowledgement** — gọi tắt là ack: bên nhận báo đã nhận, hoặc đã xử lý xong. | **ACK** · acknowledgement · biên nhận | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Biên nhận đóng dấu thu nhỏ thành biểu tượng trên mũi tên đi ngược `consumer → producer`. | FACT [S3][S4] |
| 7 | 51–58s | Gửi lại khi chưa thấy ack là **retry**. Nhiều lỗi chỉ thoáng qua: thử lại sau một lúc thường được. Nhưng phải có giới hạn số lần — hết lượt thì báo lỗi, không âm thầm bỏ. | `retry` = thử lại · có giới hạn | Mũi tên thứ hai nét đứt nối tiếp mũi tên đầu; bộ đếm "lần 1, 2, 3 — dừng". | FACT [S1] |
| 8 | 58–66s | Điều quan trọng: hết giờ không có nghĩa là thất bại. Request có thể đã xử lý xong, chỉ là câu trả lời bị mất. | ⚠ `timeout` ≠ thất bại | Mũi tên request tới đích, đích chuyển màu "xong"; mũi tên trả lời đứt giữa đường. | FACT [S1][S2][S5] |
| 9 | 66–74s | Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần — **at-least-once delivery**. Đổi lại, nó có thể tới hai lần. | `at-least-once` = ít nhất một lần — có thể trùng | Hai bản message giống nhau xếp hàng trước ô "Bên nhận". | FACT [S3][S4][S6] |
| 10 | 74–82s | Khác với làng ở chỗ: bác Thiết nhìn là biết hai lá thư giống nhau. Máy thì không. Không được thiết kế để nhận ra bản trùng, nó sẽ làm cả hai lần. | **Khác với làng:** máy không tự nhận ra bản trùng | Biểu tượng bác Thiết nhíu mày cạnh một máy chủ xử lý hai lần, ra hai kết quả. | FACT [S1][S3] |
| 11 | 82–87s | Im lặng không có nghĩa là thất bại. Nó chỉ có nghĩa là mình chưa biết. | Cartouche đỏ son: *"Im lặng không có nghĩa là thất bại. Nó chỉ có nghĩa là mình chưa biết."* | Quay về mặt trước: biên nhận đỏ dấu trong tay bà Hai, con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 12 | 87–91s | Nhưng rồi… bác Thiết nhận hai lá thư giống hệt nhau. | **Tập sau:** Hai con dao cho một đơn hàng | Bác Thiết đặt hai lá thư cạnh nhau trên đe; hai con dao đang nguội. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `ack` / `acknowledgement`, `retry`, `timeout`, `at-least-once`.

## Takeaway (1 câu)
Hết giờ mà chưa có ack thì chỉ là "chưa biết": retry giúp message tới nơi ít nhất một lần, nên bên nhận phải sẵn sàng gặp bản trùng.

## Ghi chú cho fact-checker
- Mốc 1.000 người là **minh hoạ**. Nhịp tăng dần của tập này là ba khả năng (lạc → xong mà tin về chậm → đang làm dở) thay cho mốc dân số — để dồn tới ý "nhìn từ ngoài thì giống hệt nhau".
- ⚠ Sắc thái bắt buộc (outline): nhịp 8 nói thẳng "hết giờ không có nghĩa là thất bại". S2: "A timeout or failure doesn't necessarily mean that side effects haven't happened." S1: service "process the request successfully, but fail to send a response". S5: "the connection break before the server can tell its client about it."
- Nhịp 6: ack được định nghĩa gọn là "báo đã nhận, hoặc đã xử lý xong" — hai mức này khác nhau tuỳ hệ thống; S3 mô tả consumer "report the message's processing status" / "acknowledge the message and report the results". Video không đi vào khác biệt này.
- Nhịp 7: "thường được" là cách nói của S1 ("likely to be successful"), không phải luôn luôn. "Có giới hạn số lần" — S1: "after a predefined number of attempts… treat the fault as an exception". Chi tiết chờ bao lâu giữa các lần (backoff, jitter) để dành tập 8.
- Nhịp 9: at-least-once theo S4 và S6. Ở làng, trùng lặp xuất phát từ người gửi gửi lại (producer retry); S4 cũng liệt kê nguồn trùng khác (ack bị mất, consumer sập khi đang xử lý) — không nêu hết trên video.
- Nhịp 10: S1 — retries "could cause the operation to be executed more than once"; S3 — "Duplicate processing can cause erroneous transactions, like duplicate orders or double billing." Cách giải quyết (idempotency) để dành tập 7, đúng mầm của outline.

## Lịch sử sửa
- **v3 (2026-10-27)** — nhịp 6: "Trong phần mềm" → "Trong hệ thống" (bible §5); fact-check re-check v3 passed.
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Nhịp 7: thêm vế "hết lượt thì báo lỗi, không âm thầm bỏ" để nối ý giới hạn số lần (nhịp 7) với at-least-once (nhịp 9).
