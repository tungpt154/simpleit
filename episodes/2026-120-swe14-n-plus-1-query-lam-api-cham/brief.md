# Brief — N+1 Query âm thầm làm API chậm

- **ID:** 2026-120-swe14-n-plus-1-query-lam-api-cham
- **Series / tập:** SWE-14 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, chặng 2 "Kỹ thuật viết code production")
- **Pillar:** SWE
- **Format:** code-in-60s
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** pen-plotter — mỗi truy vấn là một nét vẽ, danh sách + N nét con so với 2 nét. Khác style các tập láng giềng (SWE-02..06: telestrator, game-show, living-screencast, assembly-line-diagram, circuit-board; và 5 tập gần nhất). motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do, và chọn style chưa dùng ở 5 tập gần nhất; 5 tập SWE-11..15 phải đôi một khác style.
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Lấy danh sách N bản ghi bằng 1 truy vấn rồi chạy thêm 1 truy vấn cho từng bản ghi ra N+1 truy vấn; số truy vấn tăng theo N. Cách giảm: JOIN, eager loading, hoặc truy vấn theo lô (IN).

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; biết đọc code Python cơ bản.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Định nghĩa N+1 có nguồn (tài liệu ORM chính thống như Django `select_related/prefetch_related`, SQLAlchemy loading techniques, hoặc nguồn chính thống khác).
2. Vì sao chậm: mỗi truy vấn có chi phí vòng đi về (round trip) và xử lý — nêu định tính, không số liệu.
3. Ví dụ Python 3 + sqlite3 chạy được (bộ nhớ, dữ liệu giả định): đếm số câu lệnh SQL thật bằng `set_trace_callback`, so N+1 với JOIN/IN; assert số truy vấn (N+1 vs 1 hoặc 2); không đo thời gian.
4. Cách phát hiện: đếm/ghi log truy vấn mỗi request (nêu có nguồn).

## Ngoài phạm vi
Không số ms, không nói 'JOIN luôn nhanh hơn' (có đánh đổi: dữ liệu lặp, kết quả lớn). Không so sánh DB/ORM sản phẩm; lazy loading chỉ nhắc ngắn nếu có nguồn.

## Ràng buộc
- Ví dụ giả định phải ghi rõ "giả định" trên hình suốt thời gian hiển thị nội dung và trong lời.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình là Python 3 chạy được, lưu ở `research/code/`, output trên hình do code sinh và có assert (`research/code/onscreen_*.py`).
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn.
- Không nội dung kinh nghiệm cá nhân; nếu có ý kiến phải đánh dấu `[OPINION]`.
- Quy tắc chuỗi bắt buộc: `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`.
