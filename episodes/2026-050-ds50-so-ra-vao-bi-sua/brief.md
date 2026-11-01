# Brief — Sổ ra vào bị sửa

- **ID:** 2026-050-ds50-so-ra-vao-bi-sua
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 50/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 50)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: audit log chống sửa: nhật ký ghi ai làm gì, lúc nào phải chỉ ghi thêm, cất nơi người bị ghi không sửa được, và móc nối bằng hash (mỗi mục gồm mã tóm tắt của mục trước) để sửa thì lộ — với điều kiện mã mới nhất được giữ ở nơi khác; nó phát hiện chứ không ngăn được việc sửa.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Sổ trực (ds29) để ngay trong kho; ai vào kho cũng sửa được trang của mình; khi điều tra, trang tuần trước đã bị sửa.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Log quản lý an ninh cần được bảo vệ khỏi sửa đổi trái phép và lưu tách khỏi hệ thống sinh log (NIST SP 800-92).
2. Separation of duties: người bị giám sát không quản lý log của chính mình.
3. Hash chain: mỗi mục chứa hash của mục trước → sửa một mục làm lệch các hash sau (Schneier & Kelsey 1999).
4. Kẻ nắm toàn bộ log có thể tính lại toàn chuỗi; cần neo bên ngoài (gửi hash mới nhất cho bên thứ ba/witness) (Crosby & Wallach 2009; RFC 9162).
5. Tamper-evident ≠ tamper-proof.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 50 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Blockchain, sản phẩm SIEM, tấn công xoá log từng bước.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — phòng thủ
- Series / tập liên quan: ds29 (sổ trực = logs), ds41 (append-only — không lặp), ds49, ds51

## Ghi chú sau research (2026-11-01)
- KĐ3: Schneier & Kelsey **dùng** hash chain, không phát minh; không nói "do S&K nghĩ ra".
- KĐ4: "gửi mã mới nhất cho bên ngoài giữ" dẫn Crosby & Wallach 2009 §2.2; RFC 9162 (Experimental) dùng Merkle tree, không có chữ "witness".
- KĐ2: separation of duties dẫn SP 800-53 Rev.5 AU-9(4), AC-5 (SP 800-92 chỉ "might want to consider").
- Không trích câu SP 800-92 §3.2 gộp "message digest" với "digital signature" (trái quy ước "mã tóm tắt" ≠ "dấu").
- Ý chính thêm hai điều kiện: phải có người thật sự so mã; mốc ngoài chỉ che các trang ghi **trước** lần gửi mã gần nhất.
- Truyện làm rõ ai ghi sổ: người canh ghi thay, hoặc người vào kho chỉ được ghi thêm một dòng.
- Mở đầu: "sổ ra vào kho" là một loại sổ trực (ds29).
- "Khác với làng": khuyến nghị K1 (người ngoài chỉ cần giữ một mã ngắn, không phải cả cuốn sổ).
