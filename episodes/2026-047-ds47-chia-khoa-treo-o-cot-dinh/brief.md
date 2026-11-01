# Brief — Chìa khoá treo ở cột đình

- **ID:** 2026-047-ds47-chia-khoa-treo-o-cot-dinh
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 47/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 47)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: quản lý bí mật (secrets management): không viết mật khẩu/khoá vào mã nguồn hay cấu hình chép khắp nơi; cất ở một kho bí mật có kiểm soát truy cập, ghi nhật ký ai lấy, mỗi dịch vụ một bí mật riêng, xoay vòng định kỳ và khi có người rời đi — đổi lại kho bí mật thành nơi phải bảo vệ nhất, và dịch vụ vẫn phải chứng minh mình là ai với kho (secret zero).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Chú Tào hay quên nên khắc mã khoá kho lên cột đình, chép vào sổ mọi phường; thợ đã nghỉ vẫn biết mã.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Hard-coded credentials là điểm yếu được liệt kê (CWE-798).
2. Bí mật nên được lưu tập trung, mã hoá, có kiểm soát truy cập và audit (OWASP Secrets Management Cheat Sheet).
3. Rotation: thay bí mật định kỳ và khi nghi lộ / nhân sự rời đi (NIST SP 800-57 về cryptoperiod).
4. Least privilege: mỗi dịch vụ chỉ có bí mật nó cần.
5. Vấn đề 'secret zero': dịch vụ cần một danh tính ban đầu để xác thực với kho bí mật.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 47 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Tên sản phẩm vault, cách khai thác bí mật lộ.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — phòng thủ
- Series / tập liên quan: ds27 (least privilege), ds46 (danh tính), ds48

## Ghi chú sau research (2026-11-01)
- KĐ2 dẫn nguồn A (CWE-798 mitigations, SP 800-57 §9.1/§9.3/§5.5.2, SP 800-53 IA-5 g), OWASP chỉ bổ trợ.
- KĐ3: "đổi khi có người nghỉ" dẫn **SP 800-53 IA-5 i** (+PS-4 b), không dẫn SP 800-57. "Đổi theo mùa" chỉ cho **chìa của phường (dịch vụ)**; không khái quát "mọi mật khẩu nên đổi định kỳ" (SP 800-63B-4). Lộ/nghi lộ thì đổi ngay. Không nêu chu kỳ cụ thể.
- Least privilege: chìa chỉ mở đúng gian kho phường cần (ds27).
- Nếu chú Tào bào chữ trên cột thì vẫn phải đổi khoá (bản chép trong sổ các phường còn đó).
- "Hòm hỏng thì không ai lấy được chìa" chỉ có nguồn B → nếu dùng, nói nhẹ.
- Cụm "secret zero" chỉ có nguồn B; nói khái niệm ("phải có một thứ để chứng minh mình trước khi lấy chìa"), có thể không dùng tên.
- "Khác với làng": khuyến nghị K1.
- Quyết định của lead: **không** nêu tên công ty trong video (vụ FTC chỉ để publisher-prep cân nhắc cho mô tả, nếu chủ series cho phép).
