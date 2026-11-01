# Brief — Một tin, bốn hòm thư

- **ID:** 2026-042-ds42-mot-tin-bon-hom-thu
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 42/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 42)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: publish/subscribe: người gửi chỉ đưa tin vào một chủ đề (topic); ai cần chủ đề đó thì đăng ký; hệ thống chép tin tới mọi người đăng ký (fan-out) — người gửi không cần biết ai nhận; khác hàng đợi ở chỗ một tin tới nhiều người nhận.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Đình Sinh phải tự nhớ làng nào cần tin gì và tự gửi từng làng; thêm một làng là phải sửa danh sách.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Pub/sub: publisher gửi message tới topic; subscriber đăng ký topic; mỗi subscriber nhận một bản (fan-out).
2. Publisher và subscriber tách rời (decoupled) — không cần biết nhau.
3. Khác message queue điểm-điểm: mỗi message thường chỉ được một consumer xử lý.
4. Nhiều hệ thống pub/sub giao ít nhất một lần (at-least-once) → có thể trùng; thứ tự không luôn được bảo đảm.
5. Người gửi không biết ai đã xử lý xong.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 42 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
So sánh sản phẩm (Kafka, RabbitMQ…), chi tiết partition/consumer group.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds03–04 (hòm thư = queue), ds06–07 (at-least-once, số hiệu), ds41, ds43

## Ghi chú sau research (2026-11-01)
- **Số hiệu (ds07) chỉ giúp nhận ra tin trùng, không sắp lại thứ tự** (major nếu viết sai). Không dùng "số đếm" ds38 ở đây.
- Điểm khác với hàng đợi là **một tin tới nhiều bên** vs một tin một người nhận — không phải "tách rời" (hàng đợi cũng tách rời).
- Nhãn Engineering: mỗi **đăng ký (subscription)** nhận một bản.
- Giữ "thường/mặc định" cho at-least-once và không bảo đảm thứ tự. "Người gửi không biết", không nói "không ai biết".
- Cái giá có nguồn: thêm độ trễ & phức tạp, khó lần theo một tin, các làng có thể lệch nhau. Không nói broker là "điểm chết duy nhất". Không số ngày giữ tin/độ trễ.
- "Khác với làng": khuyến nghị K1 (làng đăng ký muộn thường không nhận được tin cũ, trừ khi hệ thống được đặt để giữ lại).
