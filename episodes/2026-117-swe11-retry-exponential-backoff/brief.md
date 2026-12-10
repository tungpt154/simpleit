# Brief — Retry đúng cách: Exponential Backoff

- **ID:** 2026-117-swe11-retry-exponential-backoff
- **Series / tập:** SWE-11 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, chặng 2 "Kỹ thuật viết code production")
- **Pillar:** SWE
- **Format:** code-in-60s
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** oscilloscope-math — trục thời gian và các lần thử lại giãn dần, jitter như nhiễu pha. Khác style các tập láng giềng (SWE-02..06: telestrator, game-show, living-screencast, assembly-line-diagram, circuit-board; và 5 tập gần nhất). motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do, và chọn style chưa dùng ở 5 tập gần nhất; 5 tập SWE-11..15 phải đôi một khác style.
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Thử lại ngay lập tức hoặc cách đều nhau khiến nhiều client cùng dội vào dịch vụ đang quá tải. Exponential backoff giãn khoảng chờ theo cấp số nhân, thêm jitter (ngẫu nhiên) để các client không thử lại đồng loạt, và cần giới hạn số lần/thời gian tối đa.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; biết đọc code Python cơ bản.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Retry chỉ an toàn với lỗi tạm thời (timeout, 429/503…) và thao tác idempotent; lỗi vĩnh viễn (400, 404…) không nên retry (kiểm RFC 9110 về idempotent, nguồn chính thống).
2. Exponential backoff: chờ base·2^n, có trần (cap).
3. Jitter tránh 'thundering herd'/đồng bộ retry — kiểm AWS Architecture Blog 'Exponential Backoff And Jitter' hoặc Google SRE/Cloud docs.
4. Header Retry-After (RFC 9110) nên được tôn trọng nếu có.
5. Ví dụ Python 3 chạy được: hàm retry với backoff+jitter dùng random có seed và đồng hồ giả (không sleep thật), assert chuỗi thời gian chờ bị chặn bởi cap; ghi rõ là minh hoạ.

## Ngoài phạm vi
Không nêu con số 'chuẩn' (base, cap, số lần) như thể là luật; chỉ là tham số ví dụ giả định. Không so sánh thư viện/sản phẩm. Không bàn circuit breaker sâu (chỉ nhắc nếu cần, có nguồn).

## Ràng buộc
- Ví dụ giả định phải ghi rõ "giả định" trên hình suốt thời gian hiển thị nội dung và trong lời.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình là Python 3 chạy được, lưu ở `research/code/`, output trên hình do code sinh và có assert (`research/code/onscreen_*.py`).
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn.
- Không nội dung kinh nghiệm cá nhân; nếu có ý kiến phải đánh dấu `[OPINION]`.
- Quy tắc chuỗi bắt buộc: `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`.
