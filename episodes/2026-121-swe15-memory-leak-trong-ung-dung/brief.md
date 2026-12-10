# Brief — Memory Leak trong ứng dụng

- **ID:** 2026-121-swe15-memory-leak-trong-ung-dung
- **Series / tập:** SWE-15 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, chặng 2 "Kỹ thuật viết code production")
- **Pillar:** SWE
- **Format:** code-in-60s
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** brick-toy — khối gạch tích tụ vì còn được tham chiếu, không được thu hồi. Khác style các tập láng giềng (SWE-02..06: telestrator, game-show, living-screencast, assembly-line-diagram, circuit-board; và 5 tập gần nhất). motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do, và chọn style chưa dùng ở 5 tập gần nhất; 5 tập SWE-11..15 phải đôi một khác style.
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Memory leak ở ứng dụng có GC thường là object không còn cần nhưng vẫn còn được tham chiếu (cache không giới hạn, listener chưa gỡ, danh sách toàn cục), nên bộ thu gom không thu hồi và bộ nhớ tăng dần.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; biết đọc code Python cơ bản.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Định nghĩa memory leak và leak 'logic' trong ngôn ngữ có GC có nguồn (Python docs gc/tracemalloc, hoặc nguồn chính thống).
2. Nguyên nhân phổ biến: cache/dict toàn cục tăng vô hạn, callback/listener không gỡ, tham chiếu vòng chỉ là chuyện khác (Python GC xử lý vòng — không gọi là nguyên nhân leak nếu có nguồn nói vậy).
3. Cách phát hiện: theo dõi bộ nhớ theo thời gian, tracemalloc snapshot so sánh (kiểm nguồn).
4. Cách sửa: giới hạn kích thước (LRU/maxsize), gỡ đăng ký, weakref khi phù hợp.
5. Ví dụ Python 3 chạy được: dict toàn cục cache tăng mãi vs `functools.lru_cache(maxsize=…)`/giới hạn; đếm số phần tử/dùng tracemalloc ở mức tương đối, assert không phụ thuộc số byte tuyệt đối.

## Ngoài phạm vi
Không số MB/byte tuyệt đối trên màn hình (phụ thuộc máy); không bàn C/C++ malloc/free sâu (chỉ nhắc ngắn nếu có nguồn); không so sánh runtime.

## Ràng buộc
- Ví dụ giả định phải ghi rõ "giả định" trên hình suốt thời gian hiển thị nội dung và trong lời.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình là Python 3 chạy được, lưu ở `research/code/`, output trên hình do code sinh và có assert (`research/code/onscreen_*.py`).
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn.
- Không nội dung kinh nghiệm cá nhân; nếu có ý kiến phải đánh dấu `[OPINION]`.
- Quy tắc chuỗi bắt buộc: `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`.
