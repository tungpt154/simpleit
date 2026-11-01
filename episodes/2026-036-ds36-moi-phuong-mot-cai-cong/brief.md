# Brief — Mỗi phường một cái cổng

- **ID:** 2026-036-ds36-moi-phuong-mot-cai-cong
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 36/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 36)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: API gateway là một lối vào chung, gom các việc mọi service đều phải làm (xác thực, giới hạn tần suất, định tuyến, ghi log) — nhưng nó thành chỗ mọi request phải qua và không thay việc kiểm quyền trong từng service.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem mùa 1.

## Ví dụ thực tế mở đầu
Khách các làng đổ về thị trấn; bốn phường (ds21) mỗi nơi tự kiểm thẻ bài, tự phát thẻ tre (ds25), tự ghi sổ; người lạ đi lạc; có phường quên kiểm.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. API gateway: điểm vào duy nhất cho client, định tuyến request tới service phía sau.
2. Gateway thường đảm nhận cross-cutting concerns: authentication, rate limiting, logging, có thể chuyển đổi giao thức.
3. (Sửa sau research) Gateway và load balancer là hai **chức năng** khác nhau (chia tải vs lối vào chung + chính sách) nhưng **hay nằm chung một sản phẩm** (LB tầng 7 cũng định tuyến theo URL; gateway thường có sẵn chia tải). Không nói là hai loại sản phẩm tách biệt; thiếu thời lượng thì bỏ ý này khỏi lời đọc.
4. Gateway thành điểm phải qua — cần nhiều bản để tránh bottleneck/SPOF.
5. (Sửa sau research) Gateway kiểm quyền mức thô; service vẫn nên tự kiểm **quyền chi tiết theo nghiệp vụ**, và chỉ nhận request đi qua gateway (chặn đường đi vòng).

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 36 + "Ghi chú cho người viết").
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
So sánh sản phẩm gateway, BFF chi tiết, service mesh.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? có nhẹ (authN/authZ) — mức khái niệm
- Series / tập liên quan: ds01 (bottleneck), ds02 (bàn phân thư = LB), ds09 (SPOF), ds21 (bốn phường), ds25 (thẻ tre), ds27 (authN/authZ), ds37 (trống lệch)
