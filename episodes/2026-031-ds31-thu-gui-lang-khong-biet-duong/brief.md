# Brief — Thư gửi làng không biết đường

- **ID:** 2026-031-ds31-thu-gui-lang-khong-biet-duong
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 31/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 31)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: tên (ông Sành) khác địa chỉ (quầy ở đâu); DNS tra tên theo phân cấp — nơi trung tâm chỉ nói 'hỏi ai', mỗi vùng tự giữ bản ghi của mình — và kết quả được nhớ tạm trong một thời hạn (TTL), nên đổi địa chỉ không có hiệu lực ngay.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem mùa 1.

## Ví dụ thực tế mở đầu
Mùa 2 mở màn (nối teaser ds30 'làng bắt đầu buôn bán với các làng khác'): thư ghi 'gửi ông Sành', người đưa tin nhớ đường cũ, xóm Gốm dời quầy → đi lạc. Thử một sổ đường đi chung ở đình → chép không kịp.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Tên miền (name) và địa chỉ (address) là hai thứ khác nhau; DNS ánh xạ tên sang bản ghi (vd. địa chỉ).
2. DNS phân cấp: một vùng (zone) có thể uỷ quyền (delegate) phần dưới cho nơi khác; máy chủ authoritative của vùng đó trả lời cho tên của vùng.
3. Trước DNS, bảng HOSTS.TXT tập trung không theo kịp khi mạng lớn (RFC 1034 phần giới thiệu).
4. Mỗi bản ghi có TTL do bên giữ bản ghi đặt; resolver được phép nhớ (cache) tới hết TTL, nên thay đổi không có hiệu lực ngay ở mọi nơi.
5. Cái giá: tra qua nhiều nơi tốn thời gian (cache bù lại); dữ liệu cũ tới hết TTL.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 31 + "Ghi chú cho người viết").
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
DNSSEC, các loại bản ghi ngoài khái niệm chung, anycast, giá trị TTL 'chuẩn', tên sản phẩm DNS.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds30 (teaser), ds16–17 (bảng giá = cache, TTL — nhắc bằng hình), ds32 (quầy mở/đóng)

## Ghi chú sau research (2026-11-01)
- **Địa chỉ ≠ đường đi**: DNS trả địa chỉ (quầy ở đâu); tìm đường là việc của định tuyến. Câu kết đổi sang "Nhớ chỗ ở…". Nhịp "Khác với làng" khuyến nghị K1 (research/notes.md).
- HOSTS.TXT: RFC 1034 **§2.1**. TTL là mức tối đa (RFC 2181 §8); "quá hạn thì hỏi lại" không trình bày như luật tuyệt đối.
- Teaser sang ds32 không được ngụ ý DNS không xử lý được thay đổi nhanh (TTL có thể rất ngắn).
- Không con số "24–48 giờ", không TTL "chuẩn", không số ms.
