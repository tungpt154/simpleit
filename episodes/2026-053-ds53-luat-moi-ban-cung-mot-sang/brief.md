# Brief — Luật mới ban cùng một sáng

- **ID:** 2026-053-ds53-luat-moi-ban-cung-mot-sang
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 53/60, mở chương IV — vận hành chợ chung: phát hành & vận hành (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 53)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: canary release (phát hành thử) — đưa bản mới cho một phần nhỏ người dùng trước, so số đo với phần còn lại, ổn thì mở dần (progressive rollout), lệch thì thu về (rollback) — để lỗi chỉ ảnh hưởng một phạm vi nhỏ (blast radius); đổi lại phát hành chậm hơn, phải có cách đo để so, và canary không bắt được mọi lỗi.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước; người đã xem sẽ nhận ra "bắt mạch" (ds29) và quả cân mới cho năm chợ (teaser ds52).

## Ví dụ thực tế mở đầu
Cụ Bá chốt, sau khi nghe các trưởng xóm, dùng quả cân mới ở chợ cả năm xóm cùng một sáng; quả cân lệch → cả năm xóm bán sai một ngày. (Chuyện làng — `ASSUMPTION`.)

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Canary release = đưa bản mới cho một tập con nhỏ lưu lượng/người dùng trước, phần còn lại vẫn dùng bản cũ; đánh giá rồi mới quyết định tiếp tục.
2. Đánh giá bằng cách so số đo của canary với phần còn lại (control), không chỉ nhìn số đo chung cả hệ thống.
3. Ổn thì tăng dần phần được dùng bản mới (progressive rollout/delivery); không ổn thì dừng/rollback.
4. Mục đích: giới hạn phạm vi ảnh hưởng (blast radius) của lỗi phát hành.
5. Cái giá: chậm hơn, cần hệ thống đo và so; canary phải đủ lớn/đủ lâu để có tín hiệu.
6. Giới hạn: canary không bắt mọi lỗi; canary và control có thể dùng chung hạ tầng/dữ liệu nên không cách ly tuyệt đối.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc (outline ghi nguồn dự kiến hạng B và "⚠ tìm thêm nguồn A" — xem `research/sources.md`); nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 53; "Ghi chú cho người viết" không có mục riêng cho 53).
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "bắt mạch" = metrics (ds29); "số hiệu" chỉ cho idempotency key; "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "thẻ tre" = rate limit; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Tên sản phẩm/công cụ cụ thể (Argo, Flagger, Spinnaker…) trên video; con số phần trăm/thời gian canary; so sánh chi tiết với blue-green (ds54), feature flag (ds56), SLO (ds57); rollback khi dữ liệu/schema đã đổi (ds54–55); A/B testing.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không (phát hành & vận hành)
- Series / tập liên quan: ds29 (bắt mạch — metrics), ds52 (teaser quả cân), ds54 (blue-green — mầm: quả cân cũ đã cất kho), ds56 (feature flag — không lặp canary; không dùng quầy bà Hai làm quầy thử), ds57 (SLO)

## Ghi chú sau research (2026-11-01)
- Nguồn hạng A tìm được đều là **tài liệu chính thức của nền tảng/công cụ** (Kubernetes, Argo Rollouts, Flagger, Google Cloud Deploy, AWS, Azure). Chưa có RFC/đặc tả/chuẩn nào về "canary release" (Argo Rollouts viết rõ "there is no agreed upon standard"). SRE Workbook (hạng B) vẫn là nguồn chi tiết nhất về đánh giá canary. → fact-checker quyết có chấp nhận làm nguồn "A" cho một khái niệm thực hành.
- "Khác với làng": khuyến nghị K1 (canary và control có thể dùng chung hạ tầng/dữ liệu) — xem `research/notes.md` §4.
- Không nêu con số %/thời gian; không nêu tên công cụ trên video.
