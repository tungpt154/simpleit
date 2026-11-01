# Brief — Sổ chỉ ghi thêm, không tẩy

- **ID:** 2026-041-ds41-so-chi-ghi-them-khong-tay
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 41/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 41)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: event sourcing: thay vì chỉ lưu trạng thái cuối, lưu mọi sự kiện đã xảy ra theo thứ tự, chỉ ghi thêm; trạng thái được suy ra bằng cách phát lại; sửa sai bằng sự kiện bù; chụp nhanh (snapshot) để đỡ phát lại — đổi lại phức tạp hơn và khó xoá hẳn dữ liệu.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Sổ nợ ghi số dư, sai thì tẩy sửa; khi chị Lái hỏi 'sao nợ tôi ra con số này?' không ai lần lại được.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Event sourcing: lưu chuỗi sự kiện thay đổi trạng thái vào một kho chỉ ghi thêm (append-only); trạng thái hiện tại là kết quả phát lại các sự kiện.
2. Sự kiện không bị sửa; sửa sai bằng sự kiện bù (compensating event).
3. Snapshot định kỳ giúp không phải phát lại từ đầu.
4. Có sẵn lịch sử/audit trail như một hệ quả.
5. Cái giá: phức tạp hơn, đòi hỏi quản lý phiên bản sự kiện; xoá dữ liệu (vd. yêu cầu xoá thông tin cá nhân) khó hơn.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 41 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
CQRS chi tiết, sản phẩm event store, chống sửa (để ds50).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds40 (CRDT), ds42 (pub/sub), ds50 (audit log chống sửa — không dạy trước)

## Ghi chú sau research (2026-11-01)
- KĐ2: "theo nguyên tắc không sửa" — không nói "không ai sửa được" (chống sửa là ds50).
- Câu kết: "Giữ lại từng việc đã xảy ra thì con số cuối lúc nào cũng lần lại được."
- Không ngụ ý hệ thống cộng lại từ đầu mỗi lần hỏi (thường dựng sẵn bản xem, có độ trễ).
- "Mỗi tháng chốt" chỉ là chuyện làng; phần Engineering không nêu tần suất; hình sau khi chốt vẫn còn trang cũ.
- Xoá dữ liệu "khó hơn", không "không thể"; nếu nhắc luật chỉ GDPR, có điều kiện/ngoại lệ.
- Dòng đính chính là một việc mới có nghĩa ("ghi nhầm, bớt lại 2 quan"), không phải "sửa số dư thành X".
- Ví dụ thật: sổ kế toán (S2) — nói chung, không nêu chuẩn mực. "Khác với làng": khuyến nghị K1.
