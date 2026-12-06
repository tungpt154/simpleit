# Brief — Hash Map tìm dữ liệu O(1) bằng cách nào?

- **ID:** 2026-072-alg05-hash-map-tim-o-1-bang-cach-nao
- **Series / tập:** ALG-05 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `hash-table` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/hash-table.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-05: **Hash Map tìm dữ liệu O(1) bằng cách nào?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Hash function biến khoá thành chỉ số bucket; collision xử lý bằng chaining hoặc open addressing; tra cứu O(1) là **trung bình** (giả định hash phân bố tốt, load factor được kiểm soát), trường hợp xấu O(n) — để dành tập 27 (không giải thích sâu). Python `dict` dùng open addressing; chỉ nêu nếu kiểm chứng tài liệu/CPython.

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Cài một hash table nhỏ bằng Python (chaining) để hiện khoá → hash → bucket → collision; đếm số lần so sánh bằng code. Cẩn thận: Python `hash()` của str bị ngẫu nhiên hoá giữa các lần chạy, nên dùng hàm băm tự viết đơn giản để số trên hình tái lập được.

## Ngoài phạm vi
Backlog đã sửa: KHÔNG nói 'O(1) luôn luôn'. Không giải thích hash flooding/DoS, resize chi tiết (chỉ nhắc nếu có chỗ), consistent hashing.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`precise-mechanism`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
