# Brief — Ghi sổ rồi, quên báo

- **ID:** 2026-043-ds43-ghi-so-roi-quen-bao
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 43/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 43)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: dual-write: ghi vào cơ sở dữ liệu và gửi message là hai việc riêng, hỏng giữa chừng thì lệch; transactional outbox ghi message vào một bảng 'cần gửi' trong CÙNG transaction với dữ liệu, một tiến trình khác đọc và gửi — đổi lại có thể gửi trùng nên bên nhận phải idempotent.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Chú Tào ghi sổ xong, chưa kịp đưa tin cho đầu mối thì bị gọi đi — sổ đã đổi mà bốn xóm xa không hay.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Dual-write problem: cập nhật DB và publish message không nằm trong cùng transaction nguyên tử → có thể chỉ một việc thành công.
2. Transactional outbox: ghi bản ghi message vào bảng outbox trong cùng local transaction với thay đổi nghiệp vụ.
3. Một message relay đọc outbox và publish, sau đó đánh dấu đã gửi.
4. Relay có thể publish trùng (at-least-once) → consumer phải idempotent.
5. Không cần distributed transaction/2PC giữa DB và broker.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 43 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
CDC chi tiết, sản phẩm cụ thể (Debezium chỉ nhắc nếu có nguồn), exactly-once.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds07 (số hiệu = idempotency), ds19 (distributed transaction), ds42 (pub/sub), ds44

## Ghi chú sau research (2026-11-01)
- **Không** nói "ghi cùng lúc": outbox bảo đảm hai dòng ở cùng một transaction (có cả hai hoặc không dòng nào). Truyện dùng "chốt sổ"; không dùng "dấu"/"ký" cho việc chốt hay đánh dấu.
- Dual-write lệch theo **hai chiều** (mất tin, hoặc có tin mà sổ không có).
- "Đánh dấu (hoặc xoá)"; tin trùng sinh ra khi người đưa hộ đưa xong mà chưa kịp gạch.
- "Không cần 2PC", không nói "2PC không dùng được". Không exactly-once.
- "Khác với làng": khuyến nghị K1 (research/notes.md).
