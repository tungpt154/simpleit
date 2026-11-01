# Brief — Một trăm lá thư cho một trăm cái bát

- **ID:** 2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 34/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 34)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi đường xa, cái đắt là số lần khứ hồi (round trip) chứ không phải lượng dữ liệu; gộp nhiều câu hỏi vào một lần gửi (batching) giảm số chuyến, đổi lại phải chờ gom và phải xử lý lỗi từng phần.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem mùa 1.

## Ví dụ thực tế mở đầu
Bà Hai đặt một trăm món gốm, mỗi món một lá thư hỏi giá, mỗi lá một chuyến đò đi về.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Mỗi request qua mạng tốn ít nhất một round trip; với khoảng cách lớn, độ trễ khứ hồi chiếm phần lớn thời gian của request nhỏ.
2. Chatty API / N+1: gửi N request nhỏ thay vì một request gộp làm thời gian cộng dồn theo N (nếu tuần tự).
3. Batch API: một request mang nhiều thao tác; có thể thành công một phần, nên phản hồi phải nói rõ từng món.
4. Pagination: kết quả dài chia trang, trang sau dùng mốc tiếp (page token) — ghi chú phụ.
5. Cái giá của batching: chờ gom đủ làm tăng độ trễ của món đầu; gói lớn hơn.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 34 + "Ghi chú cho người viết").
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Con số độ trễ cụ thể không nguồn, HTTP/2 multiplexing chi tiết, GraphQL.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds33 (mỗi chuyến tốn công), ds35 (làng Chè xa)

## Ghi chú sau research (2026-11-01)
- KĐ1: bỏ chữ "phần lớn" → "một phần đáng kể" hoặc có điều kiện.
- KĐ3: batch tuỳ thiết kế — nguyên khối (AIP-231 batch get) hoặc trả từng món (phải nói rõ món nào). Truyện là **hỏi giá** (đọc).
- Không "batch luôn nhanh hơn"; không con số độ trễ cụ thể.
- TLS 1.3 nay là **RFC 9846** (thay RFC 8446, đã xác minh 2026-11-01) — dẫn RFC 9846 nếu nhắc.
- Nếu nhắc hình ds33 thì không vẽ mỗi lá thư một lần bắt tay mới.
