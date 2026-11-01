# Brief — Công tắc ở quầy bà Hai

- **ID:** 2026-056-ds56-cong-tac-o-quay-ba-hai
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 56/60, chương IV (vận hành & phát hành). Xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 56.
- **Pillar:** SWE
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: feature flag (công tắc tính năng) cho phép dựng (deploy) một tính năng lên môi trường thật mà chưa mở (release) cho người dùng; mở cho một nhóm nhỏ trước, và có chuyện thì tắt ngay (kill switch) mà không cần dựng lại; đổi lại, flag cũ không dọn sẽ thành nợ kỹ thuật, và cả hai đường (tắt, mở) đều phải được thử.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Cách bán chịu mới đã dựng sẵn ở mọi quầy trong chợ thị trấn (nối teaser ds55) nhưng chưa ai dám mở: mở cùng lúc cho cả chợ thì sai khắp nơi, mà muốn thu lại phải dựng lại quầy. Bác Thiết gắn cho mỗi quầy một cần gạt; bà Hai mở trước ở quầy mình; thấy chưa ổn thì gạt đậy lại.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Feature flag là cơ chế để một chương trình đã dựng mang sẵn nhiều đường chạy, chọn đường nào lúc đang chạy theo một luật (OpenFeature specification, glossary).
2. Deploy ≠ release: đưa mã mới lên môi trường thật với tính năng tắt rồi mở sau, không cần dựng lại.
3. Có thể mở trước cho một nhóm hẹp (targeting) thay vì cho tất cả.
4. Kill switch: tắt tính năng đang lỗi mà không cần dựng lại hay vá khẩn (hotfix).
5. Cái giá: flag đã mở cho mọi người mà không dọn thì thành nợ kỹ thuật; phải thử cả hai trạng thái; thêm phức tạp.
6. (Sắc thái, cần xác minh) Đóng công tắc có hoàn tác được những gì đã xảy ra lúc đang mở không? Flag có tránh được rủi ro hay chỉ dời nó?

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn. Hạng B (Fowler/Hodgson) chỉ bổ trợ.
- Kiểm các ⚠ của tập này (outline-s2 hàng 56 không có ⚠ riêng ở "Ghi chú cho người viết"; các ⚠ do researcher đề xuất nằm ở `research/notes.md` §6).
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "số hiệu" chỉ cho idempotency key; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering. Mới ở tập này: **cần gạt / công tắc** = feature flag (season-2 §5: "Công tắc đậy/mở cách bán mới ở quầy").

## Ngoài phạm vi
- Thử một quầy trước rồi mở dần, so số đo (canary / progressive rollout): đó là ds53; ở đây chỉ nhắc "mở trước cho quầy bà Hai" trong một câu.
- Hai dãy quầy, chuyển khách qua lại (blue-green): ds54. Đổi mẫu sổ khi chợ đang mở (schema migration): ds55.
- A/B test, thí nghiệm nhiều biến thể; trunk-based development, cách chia nhánh.
- Cách cài đặt cụ thể (SDK, API, cấu hình), tên sản phẩm hay hãng cung cấp dịch vụ flag, mọi con số tỉ lệ.
- Lời hứa giao hàng đo được (SLO/SLA): ds57 (chỉ là teaser).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không (không có chuyện tấn công; không bàn việc kẻ gian đổi flag)
- Series / tập liên quan: ds53 (canary, không lặp), ds54 (dãy quầy mới, nhắc nhẹ nếu cần), ds55 (chuẩn bị tập này qua teaser), ds39–41 (sổ nợ chị Lái, nhắc bằng hình), ds57 (teaser)

## Ghi chú sau research (2026-11-01)
- Nguồn hạng A dự kiến của outline ("OpenFeature specification") chỉ định nghĩa **flag và API đánh giá**, không nói về deploy ≠ release, kill switch hay flag debt. Các ý đó dựa trên tài liệu chính thức của Microsoft Learn, Google Cloud, AWS, AOSP và một bài peer-reviewed (Rahman et al., MSR 2016); Fowler/Hodgson chỉ bổ trợ (B). Xem `research/sources.md`.
- Không nói "đóng công tắc là hoàn tác": nguồn chỉ nói tính năng quay về hành vi cũ mà không cần dựng lại; **không có nguồn** về việc những gì đã xảy ra lúc đang mở (vd. khoản đã ghi) có được hoàn lại hay không → bỏ khỏi lời đọc.
- Không nói "flag lúc nào cũng nên dọn": kill switch dài hạn có chủ đích là có thật (S11 B; S3 nói "some flags persist"). Câu cái giá nói "không dọn thì **dễ** thành nợ".
- Dữ liệu của Rahman (Chrome) là một dự án trình duyệt máy tính; không dùng con số trên video.
- "Khác với làng": khuyến nghị K1 (xem `notes.md` §4).
- Dân số: dùng câu mốc "Vùng Đình Sinh, năm ấy có năm làng." (biến thể của season-2 §3), tránh lệch mốc với ds55/ds57 đang viết song song.
