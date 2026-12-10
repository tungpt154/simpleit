# Brief — Context Switching có tốn chi phí?

- **ID:** 2026-104-it14-context-switching-co-ton-chi-phi
- **Series / tập:** IT-14 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** hologram-hud (khác style của các tập láng giềng; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** context-switch (chưa có research; tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Khi CPU đổi từ luồng này sang luồng khác, hệ điều hành phải lưu và nạp lại trạng thái; việc đó có chi phí trực tiếp và gián tiếp (cache nguội), nên nhiều luồng hơn không tự động nhanh hơn.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; đã dùng máy tính nhiều nhưng chưa biết hệ điều hành làm gì bên dưới.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng, bỏ cái không có nguồn)
1. Context switch lưu trạng thái (thanh ghi, con trỏ lệnh...) của luồng cũ và nạp của luồng mới.
2. Chi phí trực tiếp: thời gian hệ điều hành làm việc đó, không chạy code của người dùng.
3. Chi phí gián tiếp: cache/TLB không còn nội dung hữu ích cho luồng mới (nêu định tính).
4. Chuyển giữa thread cùng process thường rẻ hơn chuyển giữa process (không đổi không gian địa chỉ) — cần nguồn.
5. Quá nhiều luồng runnable so với số lõi → tốn thêm thời gian chuyển. KHÔNG nêu con số micro-giây trừ khi có nguồn đáng tin; ưu tiên không có số.

## Ràng buộc
- Hệ điều hành/ngôn ngữ cụ thể chỉ nêu khi có nguồn; nói rõ "thường" / "trên Linux" khi không phổ quát. Không số liệu benchmark/độ trễ nếu không có nguồn; ví dụ giả định phải ghi rõ trên hình.
- Code trên màn hình (nếu có) là Python 3, chạy được, lưu ở `research/code/`.
- Không nội dung bảo mật, không cần ẩn danh hoá.
- Không đi vào thuật toán lập lịch. Tập liên quan: IT-11, IT-13.
