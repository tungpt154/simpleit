# Brief — Trong luỹ tre là người nhà?

- **ID:** 2026-051-ds51-trong-luy-tre-la-nguoi-nha
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 51/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 51)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: zero trust: bỏ giả định 'đã ở trong mạng là được tin'; mỗi yêu cầu tới mỗi tài nguyên đều được xác thực và cấp quyền, theo phiên ngắn, đặc quyền tối thiểu — để kẻ lọt vào không đi lại tự do; zero trust là một tập nguyên tắc kiến trúc, không phải một sản phẩm.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Cổng xóm Chợ kiểm kỹ (luỹ tre chỉ bao xóm Chợ), nhưng vào trong luỹ tre rồi thì kho, đình, phường không ai hỏi nữa; kẻ gian lọt vào đi khắp nơi.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Mô hình perimeter tin ngầm mọi thứ bên trong ranh giới mạng (NIST SP 800-207).
2. Zero trust: không có tin cậy ngầm dựa trên vị trí mạng; xác thực và cấp quyền trước mỗi phiên truy cập tài nguyên.
3. Truy cập theo từng phiên, đặc quyền tối thiểu, chính sách động.
4. Mục tiêu: hạn chế di chuyển ngang (lateral movement) khi bị xâm nhập.
5. Zero trust là tập nguyên tắc/kiến trúc, không phải một sản phẩm đơn lẻ.
6. Cái giá: phức tạp, phụ thuộc vào hệ thống danh tính và chính sách.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 51 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
So sánh sản phẩm ZTNA, kỹ thuật tấn công di chuyển ngang.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — phòng thủ
- Series / tập liên quan: ds27 (least privilege), ds36 (gateway, luỹ tre), ds46 (nơi cấp thẻ), ds52

## Ghi chú sau research (2026-11-01)
- **Mạch truyện với ds27 và ds36 (major):** kho đã có sổ quyền từ ds27, phường tự xem sổ quyền từ ds36. Chọn cách (a) cho cả hai: vào trong luỹ rồi, **kho và phường** chỉ tra **tên tự xưng** trong sổ quyền, không soi lại thẻ bài ("người nhà"); **đình** không hỏi gì (gian giữ sổ ở đình, tách khỏi nơi cấp ở đình của ds46). *(Sửa 2026-11-01 theo fact-check ds51 F1; outline hàng 51 đã sửa theo.)*
- NIST cấp quyền **theo phiên**, xác thực có thể là "gần đây" → không ngụ ý "đăng nhập lại ở mỗi cửa"; hình: trình thẻ bài đã cấp sẵn để cửa soi.
- KĐ1 thêm "thường/mặc định". Không "chặn hết": kẻ cầm thẻ hợp lệ vẫn vào phần thẻ đó cho phép.
- NIST không có nguyên văn "not a product" → "tập nguyên tắc, không phải món mua về là xong" (S3).
- Không vẽ dỡ cổng/phá luỹ — zero trust vẫn giữ biên.
- Chỉ "thẻ bài"; không "thẻ tre", "dấu", "giấy uỷ quyền". Không số liệu, không vụ xâm nhập thật.
- "Khác với làng": khuyến nghị K1 (máy gọi máy cũng phải trình thẻ — nối mũi tên Rèn → Than ds36). Không dùng lại ý "kiểm ở mọi yêu cầu" của ds27.
