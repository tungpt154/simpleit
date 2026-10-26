# Script (vi) — Người đưa tin đứng chờ ở ngõ

- **ID:** 2026-003-ds03-dung-cho-o-ngo
- **Series:** Chuyện làng Đình Sinh — tập 3/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v3
- **Số âm tiết (VO):** ~331 → **Ước lượng:** ~85–90s
- **Ý chính:** Đứng chờ trả lời giữ chân người gửi; bỏ thư vào hòm rồi đi tiếp thì không — nhưng phải chấp nhận chưa biết kết quả ngay.

## Phương án hook
1. (Hình) Năm người đưa tin đứng trước năm cổng nhà, ngáp dài. VO: "Năm người đưa tin. Cả năm đang đứng chờ trước cửa nhà người khác."
2. "Bàn phân thư chia đều rồi — sao thư vẫn ùn ở sân đình?"
3. "Cam đứng ở ngõ lò rèn từ sáng tới chiều — chỉ để chờ một câu trả lời."
**Chọn:** #1 — hình tự kể chuyện, nối với cái kết "Nhưng rồi…" của tập 2, được chứng minh ở nhịp 4–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Năm người đưa tin. Cả năm đang đứng chờ trước cửa nhà người khác. | **5 người đưa tin — 5 người đứng chờ** | Năm cổng nhà, trước mỗi cổng một người đưa tin khăn màu đứng ngáp. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có một nghìn người. Thư đã chia đều. Nhưng luật cũ vẫn còn: đưa thư xong, phải đứng chờ thư trả lời. | Cartouche: **Làng Đình Sinh · 1.000 người** · `Gửi → đứng chờ → mang trả lời về` | Bàn phân thư dưới cây đa (từ tập 2); Cam nhận thư, chạy đi. | ASSUMPTION |
| 3 | 11–16s | Thư hỏi ngắn: không sao. Người nhận trả lời ngay. | **Thư ngắn — không vấn đề** | Người nhận viết vội hai chữ; Cam quay về ngay. | ASSUMPTION |
| 4 | 16–25s | Thư đặt sắt tới lò rèn. Bác Thiết đang dở mẻ sắt: "Đợi rèn xong đã." Cam đứng ở ngõ suốt buổi. | **Thư dài — đứng chờ cả buổi** | Bác Thiết đập búa, tia lửa; Cam ngồi xổm ở ngõ, bóng nắng dịch dần. | ASSUMPTION |
| 5 | 25–33s | Rồi cả đội cùng thế. Quýt chờ ngoài ruộng, Na chờ ở bến. Ở đình, thư mới chất đầy — không ai rảnh mà chạy. | **Cả đội đứng chờ — thư mới ùn ở đình** | Chia khung: năm người chờ ở năm nơi; ở giữa, bàn phân thư chất cao. | ASSUMPTION |
| 6 | 33–47s | Cụ Bá cho mỗi nhà đóng một hòm thư. Người đưa tin bỏ thư vào hòm rồi đi luôn. Bác Thiết rèn xong mới đọc; thư trả lời, chuyến sau mang về. Có điều: người gửi không còn biết kết quả ngay. | **Hòm thư trước cửa** · bỏ thư rồi đi | Hòm gỗ trước lò rèn; Cam thả thư, chạy tiếp; bà Hai ở chợ nhìn ra ngõ, chưa thấy trả lời. | ASSUMPTION |
| 7 | 47–54s | *(tiếng mõ)* Trong hệ thống, đứng chờ ở ngõ là gọi **synchronous** — đồng bộ: bên gọi phải chờ việc xong rồi mới đi tiếp. | **SYNCHRONOUS** · đồng bộ | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Hình Cam đứng chờ thu nhỏ thành biểu tượng trên mũi tên `request → … → response`. | FACT [S3][S4] |
| 8 | 54–58s | Nếu chờ kiểu đứng im như Cam, bên gọi bị chặn — **blocking** — không làm được việc khác. | `blocking` = bị chặn khi chờ | Biểu tượng ổ khoá trên mũi tên. | FACT [S1][S3] |
| 9 | 58–67s | Hòm thư là **message queue** — hàng đợi tin nhắn. Bên gửi bỏ message vào rồi đi tiếp. Hàng đợi giữ nó tới khi bên nhận lấy ra. Đó là **asynchronous** — bất đồng bộ. | `message queue` · `asynchronous` | Biểu tượng hòm thư giữa "Bên gửi" và "Bên nhận"; mũi tên vào và ra tách rời. | FACT [S1][S2] |
| 10 | 67–72s | Hai bên không cần sẵn sàng cùng lúc — gọi là **decoupling**, tách rời. Bác Thiết bận, thư vẫn nằm chờ trong hòm. | `decoupling` = tách rời | Ô "Bên nhận" mờ đi, message vẫn nằm trong hòm. | FACT [S1] |
| 11 | 72–77s | Cái giá: hàng đợi chỉ chuyển tin một chiều. Muốn biết kết quả, phải có đường trả lời riêng. | **Cái giá:** một chiều — trả lời phải đi đường riêng | Mũi tên trả lời đi vòng qua một hòm thứ hai. | FACT [S2][S4] |
| 12 | 77–83s | Khác với làng ở chỗ: máy có thể gửi đi, rồi làm việc khác trong lúc đợi trả lời — không phải đứng không như Cam. | **Khác với làng:** chờ ≠ đứng không | Biểu tượng Cam đứng chờ bị gạch; một máy vừa chờ vừa làm việc khác. | FACT [S4] |
| 13 | 83–89s | Đứng chờ không làm việc xong nhanh hơn. Nó chỉ làm người chờ không làm được việc gì khác. | Cartouche đỏ son: *"Đứng chờ không làm việc xong nhanh hơn. Nó chỉ làm người chờ không làm được việc gì khác."* | Quay về mặt trước: hòm thư trước mỗi nhà, người đưa tin chạy khắp ngõ, con dấu đỏ ở góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 89–92s | Nhưng rồi… hòm thư nhà kho lương bắt đầu tràn. | **Tập sau:** Hòm thư tràn | Hòm thư trước kho lương đầy ứ, thư thò ra miệng hòm; chú Tào gãi đầu. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `synchronous`, `blocking`, `message queue`, `asynchronous`, `decoupling`.

## Takeaway (1 câu)
Khi việc phía nhận kéo dài, đừng bắt bên gửi đứng chờ: bỏ việc vào hàng đợi rồi đi tiếp — và thiết kế sẵn đường để nhận kết quả sau.

## Ghi chú cho fact-checker
- Mốc 1.000 người là **minh hoạ**; nhịp tăng dần dựa trên độ dài công việc (thư ngắn → thư đặt sắt → cả đội), không phải dân số.
- Nhịp 7: định nghĩa synchronous theo S3 ("the application logic must wait for each task to complete before it continues") và S4 (synchronous request-reply). Tập 1 đã nhắc "giao tiếp đồng bộ" — tập này đào sâu đúng như ghi chú của tập 1.
- Nhịp 8: VO viết có điều kiện ("nếu chờ kiểu đứng im như Cam") để không ngụ ý mọi lời gọi đồng bộ đều chặn — khớp với nhịp 12. "blocking" ở đây là nghĩa khái niệm (bên gọi bị giữ lại trong lúc chờ), khớp S3 ("prevent request processing from blocking application business logic") và S1 ("remain responsive and unblocked").
- Nhịp 12 (khác với làng): S4 — "Application code can make a synchronous API call in a nonblocking way". Tức là "đồng bộ" (chờ kết quả rồi mới đi tiếp với **việc đó**) không bắt buộc phải "chặn" cả chương trình. Câu VO cố ý nói chung ("máy có thể…") để không đánh đồng synchronous với blocking tuyệt đối. Lý do vẫn cần hàng đợi cho việc dài: S4 — "you can't wait for the work to finish before you send a response".
- Nhịp 11 (cái giá): S2 — "Message queues are a one-way communication mechanism…"; S4 — "extra complexity when the client requires success notification". Ẩn dụ "chuyến sau mang trả lời về" = cơ chế trả lời riêng (ví dụ hàng đợi phản hồi trong S1).
- Không khẳng định async "nhanh hơn" cho từng việc: việc của bác Thiết vẫn mất chừng ấy thời gian; cái lợi là người gửi không bị giữ chân. Câu kết nói đúng ý này.
- Hòm thư ở đây chưa có giới hạn — đó là mầm của tập 4 (hòm tràn / backpressure).

## Lịch sử sửa
- **v2 (2026-10-26)** — sửa theo `fact-check.md`:
  - Nhịp 8: VO viết có điều kiện — "Nếu chờ kiểu đứng im như Cam, bên gọi bị chặn — blocking…" — để khớp với nhịp 12 (gọi đồng bộ có thể non-blocking). Cập nhật ghi chú tương ứng.
- **v3 (2026-10-26)** — theo yêu cầu của người làm: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (khớp ds02 v3). Không đổi gì khác. Cần fact-check lại nhịp 7, tạo lại `beat_07.wav` và dựng lại.
