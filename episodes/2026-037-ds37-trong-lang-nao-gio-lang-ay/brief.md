# Brief — Trống làng nào giờ làng ấy

- **ID:** 2026-037-ds37-trong-lang-nao-gio-lang-ay
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 37/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 37)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: đồng hồ của các máy khác nhau luôn lệch và trôi; đồng bộ (NTP) làm giảm lệch nhưng không về 0, nên không thể xếp thứ tự sự việc giữa nhiều máy chỉ bằng giờ ghi trên đó khi không biết sai số; một nơi đánh số khi nhận cho ra một thứ tự cả vùng cùng chấp nhận — không phải thứ tự gửi thật.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Còn mười bao gạo cuối; thư làng Chè ghi giờ Thìn, thư Đình Sinh ghi giờ Mão; theo giờ trên thư Đình Sinh trước, thật ra làng Chè gửi trước vì trống làng Chè đánh sớm.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Đồng hồ vật lý của các máy lệch nhau (offset) và trôi (drift) theo thời gian.
2. NTP đồng bộ đồng hồ qua mạng, giảm lệch nhưng không loại bỏ được hoàn toàn; sai số phụ thuộc mạng (RFC 5905).
3. Dùng timestamp của nhiều máy để xếp thứ tự có thể sai khi lệch lớn hơn khoảng cách giữa hai sự việc.
4. Một bộ đánh số tập trung (sequencer) cho ra một thứ tự tổng mà mọi bên chấp nhận, nhưng đó là thứ tự nhận chứ không phải thứ tự gửi; và là một điểm phải qua.
5. Có hệ thống dùng đồng hồ với sai số được biết/giới hạn (vd. TrueTime của Spanner) — chỉ nhắc để tránh tuyệt đối hoá; không bắt buộc đưa vào video.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 37 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Chi tiết thuật toán NTP, leap second, PTP, con số độ lệch cụ thể không nguồn.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds13 (đường đứt), ds36 (trạm ở cổng thị trấn đánh số), ds38 (logical clock)

## Ghi chú sau research (2026-11-01)
- Câu kết: "Mỗi làng một cái trống. So trống cho đỡ lệch, nhưng đừng tin chúng nói cùng một giờ." (bản cũ dễ hiểu thành "đừng đồng bộ giờ").
- KĐ2: sai số phụ thuộc **đường mạng và độ ổn định đồng hồ**. KĐ3: "lệch **giữa hai đồng hồ**".
- Thứ tự ở trạm là thứ tự **nhận**, không phải thứ tự thật hay công bằng (Lamport tr.561). Số ghi **ở trạm lúc thư tới**.
- "Trạm hỏng thì tắc" chỉ đúng với fixed sequencer cơ bản — không nói thành quy luật.
- Không: con số lệch/trôi "điển hình"; "NTP làm giờ khớp hoàn toàn"; "máy làm hàng nghìn việc mỗi mili-giây"; số TrueTime.
- Truyện: dùng "trống điểm giờ", **không** "trống canh"; tên giờ Mão/Thìn chỉ là nhãn, không quy đổi ra giờ đồng hồ.
- "Khác với làng": khuyến nghị K1 (máy ước được mình sai tối đa bao nhiêu; tránh "chắc chắn", "đảm bảo").
