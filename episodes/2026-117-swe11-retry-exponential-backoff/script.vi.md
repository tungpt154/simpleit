# SWE-11 · Retry đúng cách: exponential backoff

**Ý chính:** thử lại ngay hoặc cách đều nhau khiến nhiều client cùng dội vào dịch vụ đang quá tải. Giãn khoảng chờ theo cấp số nhân, thêm jitter và đặt giới hạn.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Nhãn |
|---|---|---|---|---|
| 1 | Theo VO | Dịch vụ đang quá tải và trả về lỗi 503. Nếu nhiều client cùng thử lại ngay, dịch vụ đã chật có thể bị dội thêm. Đây là ví dụ giả định. | 503 Service Unavailable / Thử lại ngay → có thể quá tải thêm / Ví dụ giả định | ASSUMPTION · FACT S3 S4 |
| 2 | Theo VO | Trước hết, đừng thử lại mọi lỗi. Lỗi tạm thời như 408, 429 hay 5xx thường đáng thử. Lỗi vĩnh viễn, như sai quyền hoặc yêu cầu không hợp lệ, thử lại vẫn thất bại. | Tạm thời: 408, 429, 5xx (thường đáng thử) / Vĩnh viễn: sai quyền, yêu cầu sai | FACT S3 |
| 3 | Theo VO | Thao tác cũng cần idempotent: gửi nhiều lần cho cùng tác dụng như gửi một lần. Không idempotent thì nên tránh tự thử lại nếu chưa chắc. | Idempotent / Không chắc → nên tránh tự thử lại | FACT S1 S3 |
| 4 | Theo VO | Exponential backoff nghĩa là mỗi lần lỗi, chờ lâu hơn theo cấp số nhân, tới một mức trần. Giả định bắt đầu 1 giây, nhân đôi, trần 30 giây. | Mức chờ tối đa: 1 → 2 → 4 → 8 → 16 → 30 s (trần) / Tham số giả định | FACT S2 · ASSUMPTION · D1 |
| 5 | Theo VO | Nhưng như vậy chưa đủ. Nếu ba client lỗi cùng lúc, cả ba vẫn thử lại cùng lúc ở giây 1, 3, 7, 15. | 3 client: tại giây 1, 3, 7, 15 / Vẫn đồng loạt / AWS: "clusters of calls" / Giả định | FACT S2 · ASSUMPTION · D1 |
| 6 | Theo VO | Thêm jitter, tức là một khoảng ngẫu nhiên vào thời gian chờ. Chạy thử với ba client: các lần gọi tản ra. | Jitter = ngẫu nhiên (minh hoạ, giả định) / Giây thử lại (cộng dồn), mỗi dòng một client: `0.3 · 0.6 · 3.2 · 3.8` / `0.5 · 1.3 · 1.5 · 5.6` / `<0.1 · 0.9 · 1.2 · 1.9` / Tản ra | FACT S2 S3 · ASSUMPTION · D1 |
| 7 | Theo VO | RFC cho phép server gửi header Retry-After để gợi ý thời gian chờ. Nên cân nhắc dùng nó. Giá trị là số giây hoặc một mốc ngày giờ. | Retry-After: 120 / số giây hoặc ngày giờ / Theo mình: nên cân nhắc dùng | FACT S4 S5 · OPINION |
| 8 | Theo VO | Cuối cùng, đặt giới hạn. Ở ví dụ này, tối đa 5 lần gọi, gồm lần đầu, rồi báo lỗi. | Tối đa 5 lần gọi, gồm lần đầu (giả định) / Hết lượt → báo lỗi | ASSUMPTION · D1 |
| 9 | Theo VO | Theo mình, không có con số chuẩn cho mức bắt đầu, trần hay số lần. Hãy chỉnh theo dịch vụ của bạn. | Theo mình: không có con số chuẩn / Chỉnh theo dịch vụ | OPINION |

## Đếm từ
VO khoảng 236 từ viết (v1: 271). Giảm chủ yếu do bỏ các cụm số đọc to (dãy 1,2,4,8,16,30 và ba số jitter) nên số âm tiết thực giảm nhiều hơn. Phải đo lại bằng TTS (mục tiêu ≤ 82 s).

## Hook (3 phương án, đều được nội dung chứng minh)
- A (dùng): "Dịch vụ đang quá tải và trả về lỗi 503. Nếu nhiều client cùng thử lại ngay..." (beat 1).
- B: "Thử lại thật nhanh có thể làm dịch vụ sập thêm." (cascading failure, S3)
- C: "Chờ 1, 2, 4, 8 giây vẫn chưa đủ. Vì sao?" (beat 5, S2)

## Ghi chú cho storyboard
- Huy hiệu "Ví dụ giả định" phải hiện bền suốt beat 4–8 (không chỉ lúc nhắc bằng lời).
- Beat 4: dãy 1→2→4→8→16→30 chỉ nằm trên hình (VO không đọc); với giới hạn 5 lần gọi thì chỉ dùng 4 mức chờ đầu (1, 2, 4, 8); 16 và 30 là mức trần nếu có thêm lượt.
- Beat 5: giây 1, 3, 7, 15 là cộng dồn (1, 1+2, 1+2+4, 1+2+4+8), giả định phản hồi tức thì.
- Beat 6: ba dòng số nằm trên hình, VO không đọc. Giá trị < 0.1 hiện "<0.1", không hiện 0.0.
- Beat 9: dòng hình bắt đầu bằng "Theo mình:".

## Ghi chú cho fact-check
- Beat 2: 408 và 5xx từ S3; "sai quyền/yêu cầu không hợp lệ" từ S3; không nêu 404.
- Beat 4: "nhân đôi" và 1/30 giây là tham số giả định; S2 chỉ nói "hằng số".
- Beat 5: "clusters of calls" của S2 (mô phỏng OCC), chỉ ở hình.
- Beat 6: số hiển thị là output seed 7 của `onscreen_backoff.py` (D1), định dạng qua `show()`; jitter là biến thể minh hoạ tự viết, không phải công thức AWS.
- Beat 7: RFC dùng MAY cho server; "nên cân nhắc dùng" là OPINION, không là yêu cầu RFC.
- Beat 1: 503 = quá tải tạm thời hoặc bảo trì (S4); "trả 503" là giả định.
