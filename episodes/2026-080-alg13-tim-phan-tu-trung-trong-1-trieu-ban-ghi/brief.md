# Brief — Tìm phần tử trùng trong 1 triệu bản ghi

- **ID:** 2026-080-alg13-tim-phan-tu-trung-trong-1-trieu-ban-ghi
- **Series / tập:** ALG-13 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md` Chặng 2, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner–intermediate
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `hash-set-dedup` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/hash-set-dedup.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (backlog Chặng 2 — Thuật toán trong đời thực)
Hook: **Tìm phần tử trùng trong 1 triệu bản ghi**

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): So sánh 2 vòng lặp lồng nhau O(n²) với Set O(n) trung bình; đánh đổi bộ nhớ lấy tốc độ; lưu ý phần tử phải hashable. Không bịa số đo thời gian: nếu nêu thì chạy thật và ghi rõ là đo trên máy nào/giả định, hoặc chỉ đếm số phép so sánh.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Ví dụ thực tế / minh hoạ
Code Python tìm trùng bằng 2 cách; đếm số phép so sánh/thao tác bằng code, không dùng số 'nghe nói'. Mọi dữ liệu là ví dụ giả định, ghi rõ. Không nhắc tên công ty/sản phẩm cụ thể nếu không có tài liệu chính thức.

## Ngoài phạm vi
Không đi sâu chứng minh toán học; không so sánh benchmark thương mại.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`archive-lighttable`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác mọi style đã dùng: dark-keynote, dataviz, spreadsheet, game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote, và các style gán song song cho ALG-11..20: map-explainer, blueprint, archive-lighttable, neon-tubes, telestrator, assembly-line-diagram, iso-infographic, security-xray, microgame, risograph.
