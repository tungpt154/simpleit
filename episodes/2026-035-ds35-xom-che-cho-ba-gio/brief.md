# Brief — Làng Chè chờ ba ngày

- **ID:** 2026-035-ds35-lang-che-cho-ba-ngay
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 35/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 35)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: đưa bản sao của thứ ít thay đổi tới gần người dùng (CDN/edge) giảm độ trễ do khoảng cách; thứ thay đổi liên tục hoặc cần đúng tuyệt đối vẫn phải hỏi nơi gốc (origin).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem mùa 1.

## Ví dụ thực tế mở đầu
Làng Chè (xa nhất, đi về ~3 ngày — ASSUMPTION) muốn xem mẫu hàng, danh mục phải về tận Đình Sinh.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. CDN: mạng các máy chủ đặt ở nhiều nơi, giữ bản sao nội dung để phục vụ người dùng từ chỗ gần hơn origin (RFC 3466/6707).
2. (Sửa sau research) Xa thì mỗi lượt đi về lâu hơn; đưa nội dung gần lại **rút ngắn thời gian mỗi lượt đi về** (số lượt không đổi — giảm số lượt là batching ds34). CDN chọn máy gần nhất theo độ trễ, không hẳn gần nhất trên bản đồ.
3. Thích hợp cho nội dung tĩnh/ít đổi; nội dung động hoặc theo người dùng thường vẫn về origin.
4. (Sửa sau research) Bản ở edge có thể cũ; cần hết hạn (TTL — RFC 9111) hoặc chủ động xoá (purge/invalidate — RFC 8007); purge **không tức thì**, và trình duyệt/proxy vẫn có thể giữ bản cũ tới hết hạn.
5. Cái giá: thêm nơi phải quản lý, nguy cơ phục vụ bản cũ.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 35 + "Ghi chú cho người viết").
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Tên nhà cung cấp CDN, edge computing, số liệu tăng tốc.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds16–18 (bảng giá, cache, invalidation — chỉ nhắc bằng hình, không dạy lại), ds17 (giá cũ làm lỗ → vì sao giá không để ở nhánh), ds34, ds36

## Ghi chú sau research
- "Giá lúc chốt đơn, và việc trừ kho, vẫn phải hỏi kho chính" là **lựa chọn** vì cần đúng tuyệt đối, không phải luật của CDN (giá sản phẩm vẫn thường được cache).
