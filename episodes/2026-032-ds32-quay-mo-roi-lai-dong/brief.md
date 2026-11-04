# Brief — Quầy mở rồi lại đóng

- **ID:** 2026-032-ds32-quay-mo-roi-lai-dong
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 32/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 32)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi các máy của một dịch vụ bật/tắt liên tục, bên gọi tìm chúng qua một service registry. Máy tự đăng ký (hoặc được bên khác đăng ký thay), gia hạn định kỳ, im quá hạn thì bị gạch. Nhưng danh sách chỉ nói máy ở đâu, không chứng minh bên trả lời là thật.
> *(Sửa 2026-11-01 theo fact-check M3. Bản cũ ngụ ý tự đăng ký là cách duy nhất.)*

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem mùa 1.

## Ví dụ thực tế mở đầu
Quầy gốm mở theo mẻ lò, đóng khi hết hàng; trang ghi chỗ quầy chép tay chậm; người đưa tin tới quầy đã đóng.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Service discovery: client tìm vị trí các instance đang chạy của một service, vì instance thay đổi động.
2. Service registry: instance tự đăng ký (self-registration) hoặc được bên thứ ba đăng ký; registry xoá instance khi không còn nhận heartbeat/không qua health check trong một khoảng.
3. Client-side discovery (client hỏi registry rồi tự chọn) và server-side discovery (đi qua một router/load balancer hỏi registry).
4. Registry có thể trễ: có lúc danh sách còn instance đã chết.
5. Registry thành thành phần phụ thuộc quan trọng (cần dự phòng).
6. (Sửa sau research) Có tên trong danh sách **không chứng minh** bên trả lời ở địa chỉ đó là thật; người gọi phải tự xác thực khi kết nối (RFC 9665). Registry vẫn nên kiểm ai được đăng ký (NIST). Seed sang ds33.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 32 + "Ghi chú cho người viết").
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
So sánh sản phẩm (Consul, etcd, Eureka…), Kubernetes chi tiết, gossip.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds02 (health check, bàn phân thư), ds11 (heartbeat), ds31 (trang ghi chỗ quầy), ds33 (kẻ giả quầy)

## Ghi chú sau research (2026-11-01)
- NIST SP 800-204 khuyên đăng ký bên thứ ba hơn tự đăng ký → phần Engineering thêm "hoặc có bên khác đăng ký thay".
- Đóng có trật tự → tự huỷ đăng ký; chỉ chết đột ngột mới chờ im quá hạn. "Gạch" có thể là đánh dấu rồi mới xoá.
- TTL (ds31) và lease/heartbeat khác nhau hoàn toàn — không gộp.
- Không con số heartbeat chung; nếu có số thì ghi hệ thống nào + ID nguồn.
- Kiểu tấn công "chiếm chỗ quầy vừa đóng" chỉ ở truyện (ASSUMPTION); phần Engineering dùng mối đe doạ chung của NIST.
