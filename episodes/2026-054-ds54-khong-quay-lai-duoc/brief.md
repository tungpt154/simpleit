# Brief — Không quay lại được

- **ID:** 2026-054-ds54-khong-quay-lai-duoc
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 54/60, chương IV (vận hành & phát hành) (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 54)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: blue-green deployment: dựng môi trường mới song song với môi trường cũ, thử xong mới chuyển lưu lượng sang; có chuyện thì chuyển ngược về, nhanh hơn dựng lại bản cũ, miễn là chưa dỡ bên cũ; đổi lại tốn thêm một môi trường, và dữ liệu dùng chung là chỗ khó (đổi cấu trúc dữ liệu theo kiểu bỏ bớt thì bên cũ không chạy được nữa, quay lại không trọn).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Đổi xong mới thấy trục trặc, mà muốn quay lại thì đồ cũ đã dỡ, phải dựng lại từ đầu. (Hư cấu, `ASSUMPTION`; nối nhẹ với mầm ds53 "quả cân cũ đã cất kho, mất nửa ngày mới lấy ra".)

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Blue-green deployment: hai môi trường giống nhau, chạy hai phiên bản; blue đang phục vụ, green dựng và thử; thử xong thì chuyển lưu lượng từ blue sang green.
2. Rollback bằng cách chuyển lưu lượng ngược về môi trường cũ; nhanh/đáng tin hơn so với dựng lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ.
3. Bên cũ thường được giữ một thời gian rồi mới dỡ (công cụ cho đặt thời gian chờ).
4. Cái giá: cần thêm tài nguyên/môi trường song song.
5. Dữ liệu dùng chung là chỗ khó: tách đổi cấu trúc dữ liệu khỏi đổi mã; thay đổi phải tương thích ngược; đổi theo kiểu bỏ bớt thì bản cũ không chạy được.
6. "Khác với làng": chuyển lưu lượng không tức thì với mọi client nếu qua DNS (bộ nhớ đệm, TTL).

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 54: rollback khó khi dữ liệu/schema đã đổi; ⚠ sổ dùng chung thì quay lại không trọn).
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "số hiệu" chỉ cho idempotency key; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.
- Mốc dân số chương IV: ds53 ≈ 17.000–18.000, không đi lùi → ds54 dùng "mười tám nghìn".

## Ngoài phạm vi
Canary / chuyển dần theo tỉ lệ (ds53), cách đổi cấu trúc dữ liệu từng bước expand/contract (ds55), feature flag (ds56), tên sản phẩm/hãng cụ thể ngoài ví dụ có nguồn, số liệu thời gian/chi phí, chi tiết Kubernetes. Không hứa "không ngừng chợ chút nào".

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds31 (sổ ghi chỗ quầy "dùng đến ngày…", DNS), ds02 (bàn phân thư, load balancer), ds53 (canary; mầm vào ds54), ds55 (đổi cấu trúc sổ khi chợ mở; mầm ra từ ds54)
