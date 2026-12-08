# Brief — Deadlock xảy ra khi nào?

- **ID:** 2026-105-it15-deadlock-xay-ra-khi-nao
- **Series / tập:** IT-15 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** precise-mechanism (khác style của các tập láng giềng; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** deadlock (chưa có research; tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Deadlock là khi các luồng chờ nhau giữ khoá theo vòng tròn nên không ai tiến được; nó xảy ra khi đủ bốn điều kiện Coffman, và phá một điều kiện (ví dụ lấy khoá theo thứ tự cố định) là tránh được.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; đã dùng máy tính nhiều nhưng chưa biết hệ điều hành làm gì bên dưới.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng, bỏ cái không có nguồn)
1. Bốn điều kiện cần (Coffman 1971): mutual exclusion, hold and wait, no preemption, circular wait.
2. Ví dụ giả định: luồng A giữ khoá 1 chờ khoá 2, luồng B giữ khoá 2 chờ khoá 1.
3. Cách phòng: lấy khoá theo thứ tự toàn cục cố định (phá circular wait); dùng timeout/try-lock; giữ ít khoá.
4. Ví dụ Python 3 có thể dùng threading.Lock với timeout để minh hoạ; code phải chạy được và không treo vĩnh viễn (dùng timeout).
5. Deadlock khác livelock/starvation (chỉ nhắc nếu cần).

## Ràng buộc
- Hệ điều hành/ngôn ngữ cụ thể chỉ nêu khi có nguồn; nói rõ "thường" / "trên Linux" khi không phổ quát. Không số liệu benchmark/độ trễ nếu không có nguồn; ví dụ giả định phải ghi rõ trên hình.
- Code trên màn hình (nếu có) là Python 3, chạy được, lưu ở `research/code/`.
- Không nội dung bảo mật, không cần ẩn danh hoá.
- Không nói deadlock ở database chi tiết. Tập liên quan: IT-16 (mutex), IT-11.
