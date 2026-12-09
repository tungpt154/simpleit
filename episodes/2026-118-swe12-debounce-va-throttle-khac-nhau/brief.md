# Brief — Debounce và Throttle khác nhau thế nào?

- **ID:** 2026-118-swe12-debounce-va-throttle-khac-nhau
- **Series / tập:** SWE-12 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, chặng 2 "Kỹ thuật viết code production")
- **Pillar:** SWE
- **Format:** code-in-60s
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** countdown — đồng hồ đếm ngược bị reset (debounce) so với nhịp cố định (throttle). Khác style các tập láng giềng (SWE-02..06: telestrator, game-show, living-screencast, assembly-line-diagram, circuit-board; và 5 tập gần nhất). motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do, và chọn style chưa dùng ở 5 tập gần nhất; 5 tập SWE-11..15 phải đôi một khác style.
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Cả hai giới hạn tần suất xử lý event nhưng khác nhau: debounce chỉ chạy sau khi event ngừng đến một khoảng yên lặng; throttle chạy tối đa một lần trong mỗi khoảng thời gian.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; biết đọc code Python cơ bản.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Định nghĩa debounce và throttle có nguồn (MDN, lodash docs, hoặc nguồn chính thống); nêu trailing/leading edge nếu có nguồn.
2. Ví dụ điển hình: ô tìm kiếm (debounce) và sự kiện scroll/resize (throttle) — kiểm nguồn nói gì.
3. Ví dụ Python 3 chạy được: mô phỏng chuỗi event theo dấu thời gian giả định (đồng hồ giả, không sleep) và cho ra thời điểm chạy của debounce vs throttle; assert; ghi rõ là mô phỏng, không phải thư viện thật.

## Ngoài phạm vi
Không nói 'debounce nhanh hơn/tốt hơn'; không số ms 'chuẩn'. Không đi sâu requestAnimationFrame hay thư viện cụ thể.

## Ràng buộc
- Ví dụ giả định phải ghi rõ "giả định" trên hình suốt thời gian hiển thị nội dung và trong lời.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình là Python 3 chạy được, lưu ở `research/code/`, output trên hình do code sinh và có assert (`research/code/onscreen_*.py`).
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn.
- Không nội dung kinh nghiệm cá nhân; nếu có ý kiến phải đánh dấu `[OPINION]`.
- Quy tắc chuỗi bắt buộc: `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`.
