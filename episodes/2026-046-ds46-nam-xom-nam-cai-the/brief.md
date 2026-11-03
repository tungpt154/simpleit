# Brief — Năm làng, năm cái thẻ

- **ID:** 2026-046-ds46-nam-lang-nam-cai-the
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 46/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 46)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: SSO/liên kết danh tính: các bên tin một nhà cung cấp danh tính (IdP) xác thực người dùng và cấp bằng chứng có chữ ký; mỗi bên chỉ cần kiểm chữ ký — nhưng mỗi bên vẫn tự quyết quyền truy cập; đổi lại IdP thành điểm phụ thuộc và mục tiêu giá trị cao.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Mỗi làng tự cấp thẻ, tự giữ danh sách; chị Lái đi năm làng mang năm cái thẻ; mất thẻ, làng vẫn giữ danh sách cũ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Federated identity: relying party tin assertion/ID token do identity provider cấp và ký (OpenID Connect Core 1.0, SAML 2.0).
2. SSO: đăng nhập một lần ở IdP, dùng cho nhiều ứng dụng.
3. Relying party kiểm chữ ký, issuer, audience, thời hạn của token.
4. Xác thực tập trung không có nghĩa phân quyền tập trung — mỗi ứng dụng vẫn quyết authorization.
5. IdP là điểm phụ thuộc: hỏng/bị xâm phạm ảnh hưởng mọi bên (NIST SP 800-63C-4 về federation).

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 46 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Chi tiết luồng giao thức, so sánh sản phẩm IdP, tấn công.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — mức khái niệm
- Series / tập liên quan: ds27 (authN vs authZ), ds28 (con dấu = chữ ký số), ds45 (OAuth), ds47

## Ghi chú sau research (2026-11-01)
- **F1 (major):** không nói "mỗi bên chỉ cần kiểm chữ ký" — RP kiểm chữ ký, issuer, hạn, audience, nonce, chống dùng lại (NIST §4.9).
- **F2 (major):** **không có "thẻ chung dùng ở mọi làng"**. Người dùng có một tài khoản ở IdP; mỗi làng nhận **một tờ riêng ghi tên làng ấy, hạn ngắn**. Thẻ dùng ở mọi làng chính là loại đe doạ NIST liệt kê.
- Phải thoả thuận trước và lấy khoá kiểm (mẫu dấu) qua kênh an toàn.
- KĐ4: không nói IdP không dính gì tới quyền (IdP gửi thuộc tính; có thể không cấp cho một RP) — chỉ là mỗi làng tự **quyết** quyền.
- KĐ5: "bị kẻ gian chiếm thì có thể lan sang các RP" (NIST §6.1). Nửa "IdP ngừng" chỉ có nguồn B → nói nhẹ hoặc bỏ. Không "mọi bên", không "mục tiêu giá trị cao".
- Không hứa "khoá một chỗ là mọi làng biết ngay" (phiên ở RP tách khỏi IdP).
- Không nêu tên công ty/sự cố có thật trong video.
- "Khác với làng": khuyến nghị K1 (sửa luôn F2) hoặc K2.
