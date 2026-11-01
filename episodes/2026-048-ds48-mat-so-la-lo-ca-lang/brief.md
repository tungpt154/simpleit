# Brief — Mất sổ là lộ cả làng

- **ID:** 2026-048-ds48-mat-so-la-lo-ca-lang
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 48/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 48)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: mã hoá dữ liệu lúc lưu trữ (encryption at rest): nếu ổ đĩa/bản sao lưu bị lấy mất, kẻ cầm được không đọc được nếu không có khoá; khoá phải quản lý và cất tách khỏi dữ liệu; mất khoá là mất dữ liệu; và nó không bảo vệ trước người/chương trình đã có quyền đọc hợp lệ hoặc kẻ chiếm được hệ thống đang chạy.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Bản sao sổ nợ cất ở kho làng bên (ds30) bị trộm khỏi kho; ai cầm được cũng đọc được nợ của từng nhà.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Storage encryption bảo vệ tính bí mật của dữ liệu lưu trữ khi phương tiện bị mất/đánh cắp (NIST SP 800-111).
2. Bảo mật phụ thuộc vào quản lý khoá; khoá cần lưu tách khỏi dữ liệu được mã hoá (NIST SP 800-57).
3. Mất khoá có thể làm mất vĩnh viễn khả năng đọc dữ liệu.
4. Không bảo vệ trước truy cập hợp lệ hay hệ thống đang chạy đã bị xâm nhập (dữ liệu đã giải mã khi dùng).
5. Bản sao lưu cũng cần được mã hoá.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 48 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Thuật toán cụ thể, so sánh sản phẩm KMS, con số.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — phòng thủ
- Series / tập liên quan: ds30 (bản sao ở làng bên), ds33 (mã hoá trên đường — khác), ds47 (giữ chìa)

## Ghi chú sau research (2026-11-01)
- KĐ1: SP 800-111 chỉ cho **thiết bị đầu cuối** (loại trừ backup tapes); phần bản sao lưu dẫn SP 800-53 CP-9(8), SP 800-209.
- **Không** nói "chìa không bao giờ để cùng sổ": khoá thường được lưu cùng dữ liệu ở dạng đã khoá (SP 800-57 B.3.4); thứ phải để riêng là cái **mở được** khoá (SP 800-209; HHS). Có thể dùng K2 để nói thẳng điều này.
- Liên tục (quyết định của lead): ds30 sao **sổ kho**; nay lệ cất bản sao ở làng bên áp cho mọi sổ, kể cả sổ nợ.
- "Mất chìa = mất sổ" chỉ khi mất **mọi bản** chìa → có bản sao chìa cất nơi khác.
- Không nói "admin luôn đọc được" (mã hoá tầng ứng dụng giấu được khỏi người quản trị kho).
- Không nêu tên công ty/sự cố; không con số; không "an toàn mãi mãi".
- "Khác với làng": khuyến nghị K1.
