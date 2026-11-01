# Brief — Đưa thẻ bài cho người khác

- **ID:** 2026-045-ds45-dua-the-bai-cho-nguoi-khac
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 45/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 45)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: uỷ quyền có giới hạn (OAuth 2.0): thay vì đưa mật khẩu/thẻ của mình, người dùng cho phép bên thứ ba nhận một access token có phạm vi (scope), có hạn, thu hồi được; token kiểu bearer thì ai cầm cũng dùng được nên hạn phải ngắn; OAuth là uỷ quyền, không phải xác thực.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Chị Lái nhờ người làng Lụa lấy hàng ở kho, đưa luôn thẻ bài của mình: người đó làm được mọi việc chị làm, bao lâu cũng được.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. OAuth 2.0 cho phép ứng dụng bên thứ ba truy cập hạn chế tài nguyên thay mặt chủ sở hữu, không cần chia sẻ thông tin đăng nhập (RFC 6749 §1).
2. Access token có scope và thời hạn; có thể thu hồi (RFC 7009).
3. Bearer token: ai sở hữu token đều dùng được (RFC 6750) → cần bảo vệ, thời hạn ngắn; sender-constrained token (DPoP RFC 9449) gắn token với khoá của client.
4. OAuth 2.0 không phải giao thức xác thực người dùng; OpenID Connect thêm lớp xác thực.
5. Thực hành tốt hiện hành: RFC 9700.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 45 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Các grant type chi tiết, PKCE chi tiết, cách tấn công lấy token (luật 9).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — chỉ giáo dục/phòng thủ
- Series / tập liên quan: ds27 (thẻ bài = authN, sổ quyền = authZ), ds46 (SSO)

## Ghi chú sau research (2026-11-01)
- "Limited access … on behalf of" ở **Abstract** RFC 6749; §1 liệt kê cái hại của việc đưa mật khẩu.
- `expires_in` chỉ RECOMMENDED; thu hồi access token là SHOULD; thu hồi **không nhất thiết có hiệu lực ngay**. Không hứa "rút là mất hiệu lực ngay ở mọi nơi".
- "Hạn ngắn" = khuyến nghị ~1 giờ (RFC 6750 §5.3), không phải luật cứng; "ba ngày" chỉ là thời gian của làng, phần Engineering không nói đó là hạn token.
- **Không** nói "OAuth không xác thực ai cả": nơi cấp token có xác thực người dùng; điều đúng là OAuth không cho **ứng dụng** biết người dùng là ai (RFC 6749 §10.16; OIDC Core §1). Viết sai chỗ này = major.
- DPoP gắn token với **khoá** của client, không với danh tính người; không thay HTTPS.
- Truyện: chị Lái tự đến kho đồng ý, kho trao giấy thẳng cho người làng Lụa (sát RFC 6749 §1).
- "Khác với làng": khuyến nghị K1 (nối sang ds46).
- Quyết định của lead: **không** dùng vụ việc của công ty có thật trong video (series không đánh giá sản phẩm/công ty); ví dụ in ảnh của RFC 6749 §1 dùng được nếu nói là ví dụ của đặc tả.
