# Brief — Thư đi qua nhiều tay

- **ID:** 2026-033-ds33-thu-di-qua-nhieu-tay
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 33/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 33)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: TLS giúp thư trên đường không bị đọc, sửa thì bị phát hiện, và giúp biết chắc đang nói chuyện với đúng bên (nhờ certificate có chữ ký của CA) — nhưng không bảo đảm thư tới nơi và không bảo vệ dữ liệu ở hai đầu.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem mùa 1.

## Ví dụ thực tế mở đầu
Thư báo giá đi qua lái đò, trạm làng khác; có người mở đọc, có người sửa giá; kẻ giả quầy làng Gốm (seed ds32) nhận thư thay.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. TLS cung cấp: bí mật (confidentiality), toàn vẹn (integrity: sửa trên đường bị phát hiện, kết nối thất bại), xác thực server (và tuỳ chọn client).
2. Server chứng minh danh tính bằng certificate do CA ký; client kiểm chuỗi chữ ký tới một CA mình tin (RFC 5280).
3. Hai bên thiết lập khoá phiên qua kênh mở (key exchange) trong handshake; kẻ nghe lén không suy ra được khoá (RFC 8446).
4. TLS không chống được việc chặn/bỏ/làm chậm gói tin; không bảo vệ dữ liệu sau khi đã tới đầu nhận.
5. Cái giá: handshake thêm khứ hồi/tính toán lúc bắt đầu kết nối (theo kết nối, không theo từng request).

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 33 + "Ghi chú cho người viết").
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Chi tiết cipher suite, phiên bản cũ, mTLS sâu, Let's Encrypt/sản phẩm cụ thể, cách tấn công MITM từng bước (luật 9).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có — chỉ giáo dục/phòng thủ; không mô tả tấn công từng bước
- Series / tập liên quan: ds28 (con dấu = chữ ký số — nhắc bằng hình), ds32, ds34

## Ghi chú sau research (2026-11-01)
- Dẫn **RFC 9846** (TLS 1.3 hiện hành, thay RFC 8446) — fact-checker xác nhận lại.
- Không dùng hình "ổ khoá của bên nhận khoá thư" (static RSA, TLS 1.3 đã bỏ); hai bên cùng góp phần tạo khoá chung; khoá riêng của server chỉ để ký lên lần bắt tay. Theo phương án A trong `research/notes.md` §4.
- Người bảo chứng là người **mỗi bên tự tin**, không phải "cả vùng tin". Giấy chứng nhận ai cũng chép được → phải kiểm thêm dấu riêng trên lần trao đổi và tên trên giấy.
- "Làm chậm" và "tốn tính toán" không có nguồn → không đưa vào FACT.
