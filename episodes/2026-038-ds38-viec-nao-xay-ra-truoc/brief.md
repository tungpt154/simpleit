# Brief — Việc nào xảy ra trước?

- **ID:** 2026-038-ds38-viec-nao-xay-ra-truoc
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 38/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 38)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: đồng hồ logic Lamport: mỗi bên giữ một bộ đếm, mỗi việc tăng một, thư mang số, nhận thì lấy max rồi cộng một; nhờ vậy việc gây ra luôn có số nhỏ hơn việc nó gây ra — nhưng số nhỏ hơn KHÔNG chứng minh có quan hệ nhân quả (cần vector clock).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Làng Gốm báo 'đã gửi hàng', làng Chài báo 'đã nhận'; theo giờ trống, 'nhận' lại sớm hơn 'gửi'.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Quan hệ happened-before (→) định nghĩa thứ tự nhân quả giữa sự kiện trong hệ phân tán (Lamport 1978).
2. Lamport clock: tăng bộ đếm trước mỗi sự kiện; gửi kèm giá trị; khi nhận đặt bộ đếm = max(local, nhận) + 1.
3. Điều kiện đồng hồ: nếu a → b thì C(a) < C(b); chiều ngược lại không đúng.
4. Hai sự kiện đồng thời (concurrent) có thể có số bất kỳ; Lamport clock không phát hiện được tính đồng thời; vector clock thì có (Fidge/Mattern).
5. Có thể tạo thứ tự toàn phần bằng cách phá hoà theo ID tiến trình.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 38 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Chi tiết vector clock (chỉ nhắc tên), hybrid logical clock, chứng minh toán học.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds37 (trống lệch), ds39 (hai làng cùng sửa — đồng thời)

## Ghi chú sau research (2026-11-01)
- KĐ4 sửa: hai việc đồng thời có thể mang số bằng, lớn hơn hay nhỏ hơn; số bằng nhau thì chắc chắn đồng thời; nói chung số **không chứng minh được hai việc không liên quan** (S4 §3.2). Không nói "số bất kỳ" hay "không phát hiện được đồng thời" tuyệt đối.
- a→b nghĩa là a **có thể đã ảnh hưởng** b — xử lý chữ "gây ra" bằng nhịp "Khác với làng" (khuyến nghị K3; có thể gộp K2).
- Script phải nói rõ: **gửi cũng cộng một** trước khi ghi số lên thư.
- Không viết "Fidge phát minh vector clock". Phá hoà theo mã làng: thứ tự không duy nhất, không phải giờ thật.
- Nếu hiện bảng số, dùng đúng dãy trong research/code/output.txt Phần 1.
