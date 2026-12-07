# Brief — Ứng dụng bản đồ tìm đường ngắn nhất thế nào?

- **ID:** 2026-078-alg11-ung-dung-ban-do-tim-duong-ngan-nhat
- **Series / tập:** ALG-11 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md` Chặng 2, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner–intermediate
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `shortest-path` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/shortest-path.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (backlog Chặng 2 — Thuật toán trong đời thực)
Hook: **Ứng dụng bản đồ tìm đường ngắn nhất thế nào?**

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Đồ thị có trọng số; Dijkstra mở rộng nút có tổng chi phí nhỏ nhất (trọng số không âm); A* thêm heuristic ước lượng còn bao xa (heuristic không đánh giá quá cao thì vẫn tối ưu). Không khẳng định sản phẩm bản đồ thương mại nào dùng thuật toán gì.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Ví dụ thực tế / minh hoạ
Một đồ thị nhỏ giả định (vài nút) chạy Dijkstra từng bước bằng code Python có thật (heapq); so sánh số nút phải mở của Dijkstra và A* trên lưới nhỏ giả định, số do code đếm. Mọi dữ liệu là ví dụ giả định, ghi rõ. Không nhắc tên công ty/sản phẩm cụ thể nếu không có tài liệu chính thức.

## Ngoài phạm vi
Không đi sâu chứng minh toán học; không so sánh benchmark thương mại.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`map-explainer`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác mọi style đã dùng: dark-keynote, dataviz, spreadsheet, game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote, và các style gán song song cho ALG-11..20: map-explainer, blueprint, archive-lighttable, neon-tubes, telestrator, assembly-line-diagram, iso-infographic, security-xray, microgame, risograph.
