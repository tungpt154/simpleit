# Brief — Bảy lớp rào quanh kho lương

- **ID:** 2026-052-ds52-bay-lop-rao-quanh-kho-luong
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 52/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 52)
- **Pillar:** SEC
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: phòng thủ nhiều lớp (defense in depth): không biện pháp nào kín; xếp nhiều lớp độc lập — ngăn chặn, phát hiện, ứng phó — để một lớp hỏng thì lớp khác vẫn đỡ; đổi lại tốn kém, phức tạp, và quá phiền thì người dùng lách.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Mỗi lần có chuyện, làng lại mong một cách duy nhất chặn hết; rồi chính cách đó có lỗ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Defense in depth: tích hợp nhiều lớp biện pháp an ninh để rủi ro không phụ thuộc một lớp duy nhất (NIST glossary/SP 800-53 Rev. 5).
2. Các lớp gồm ngăn chặn, phát hiện, ứng phó/phục hồi (NIST CSF 2.0 functions).
3. Các lớp nên độc lập để một lỗi không vô hiệu hoá nhiều lớp.
4. Mô hình 'pho mát Thuỵ Sĩ' (James Reason) từ khoa học an toàn — chỉ nhắc nếu ghi nguồn.
5. Cái giá: chi phí, độ phức tạp; kiểm soát quá phiền khiến người dùng tìm cách lách.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 52 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Danh sách sản phẩm, con số tỉ lệ ngăn chặn.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — phòng thủ
- Series / tập liên quan: ds27, ds28, ds45–51 (nhắc bằng hình), ds53 (chương IV)

## Ghi chú sau research (2026-11-01)
- Thêm lớp **xử lý/khôi phục** bằng hình (trống báo ds29, bản sao ở làng bên ds30; IR-4, CP-10), vì bảy lớp cũ chỉ có ngăn + phát hiện.
- Không nói "lỗ không trùng nhau" tuyệt đối → "lỗ ở những chỗ khác nhau"; sự cố xảy ra khi lỗ tạm thẳng hàng.
- Các lớp **khác loại** (tránh common-mode failure) nhưng vẫn phải phối hợp — không nói "không liên quan gì nhau".
- CSF 2.0 chỉ dùng cho nghĩa từng chữ (ngăn/phát hiện/ứng phó/phục hồi), không nói CSF định nghĩa "lớp".
- Số "bảy" là chi tiết truyện (không liên tưởng OSI). Không con số tỉ lệ ngăn chặn. Không "nhiều lớp yếu = một lớp mạnh".
- Pho mát Thuỵ Sĩ: Reason, BMJ 2000 (ngành an toàn), không nêu năm ra đời mô hình.
- "Khác với làng": khuyến nghị K1. Câu kết giữ dạng so sánh "kín hơn".
- **Viết script sau khi ds45–ds51 đã có script**, để hình nhắc lại khớp các tập đó.
