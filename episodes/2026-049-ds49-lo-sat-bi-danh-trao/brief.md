# Brief — Lô sắt bị đánh tráo

- **ID:** 2026-049-ds49-lo-sat-bi-danh-trao
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 49/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 49)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: bảo mật chuỗi cung ứng phần mềm: phần mềm mình làm phụ thuộc thành phần của bên khác; cần kiểm nguồn gốc (chữ ký của nơi làm), kiểm toàn vẹn (hash so với giá trị lấy qua kênh tin cậy), ghim phiên bản, và giữ danh mục thành phần (SBOM) để khi một thành phần có lỗi tra được nhanh sản phẩm nào bị ảnh hưởng, nếu danh mục đủ và cập nhật; chữ ký chứng minh nguồn gốc, không chứng minh an toàn.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Phường rèn mua sắt qua nhiều tay trung gian; một lô bị trộn sắt kém; dao gãy hàng loạt, không ai biết dao nào làm từ lô nào.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Software supply chain: phần mềm gồm nhiều thành phần bên thứ ba; rủi ro khi thành phần bị giả mạo/xâm phạm (NIST SP 800-218 SSDF).
2. Checksum/hash phát hiện thay đổi nhưng chỉ có ý nghĩa nếu giá trị đối chiếu đến từ kênh tin cậy; chữ ký số chứng minh nguồn gốc.
3. Ghim phiên bản (pin) và kiểm toàn vẹn khi tải.
4. SBOM: danh mục thành phần, giúp xác định sản phẩm bị ảnh hưởng (NTIA Minimum Elements 2021).
5. Provenance (SLSA) ghi lại cách/ở đâu artifact được build.
6. Chữ ký hợp lệ không có nghĩa thành phần không có lỗi/độc hại.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 49 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Sự cố cụ thể chỉ khi có nguồn A/B và đúng; không hướng dẫn tấn công.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — phòng thủ
- Series / tập liên quan: ds28 (con dấu), ds20–21 (phường), ds50

## Ghi chú sau research (2026-11-01)
- **Không** "biết ngay" (major): NTIA "more quickly"; CSRB Log4j cho thấy thực tế chưa dùng được → "tra được nhanh, nếu danh mục đủ và cập nhật".
- Định nghĩa "software supply chain" lấy từ SLSA (SSDF không định nghĩa). Phiên bản: SSDF v1.1, SLSA v1.2, NTIA 2021.
- Chữ ký chỉ chứng minh **người giữ khoá** đã ký, cần khoá công khai đúng của nơi làm → dùng lại hình mẫu dấu treo ở đình (ds28). Hash lấy cùng đường với hàng không chống được tráo.
- Ghim phiên bản ≠ ghim mã tóm tắt; bản vốn xấu thì ghim không giúp.
- Truyện: lô sắt bị tráo **giữa đường** (để không hiểu là dấu chặn được cả sắt kém do chính nơi làm).
- Không nêu sự cố/tên dự án có thật trong video (quyết định của lead, như các tập khác). Không số liệu.
- "Khác với làng": khuyến nghị K1 (lô của lô, ghi rõ chỗ chưa biết).
