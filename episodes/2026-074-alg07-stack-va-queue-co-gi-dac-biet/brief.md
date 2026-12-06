# Brief — Stack và Queue có gì đặc biệt?

- **ID:** 2026-074-alg07-stack-va-queue-co-gi-dac-biet
- **Series / tập:** ALG-07 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `stack-queue` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/stack-queue.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-07: **Stack và Queue có gì đặc biệt?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Stack = LIFO (vào sau ra trước), Queue = FIFO (vào trước ra trước); xuất hiện trong call stack, BFS (queue), DFS/undo (stack), hàng đợi công việc. Python: `list` làm stack (append/pop), `collections.deque` cho queue (popleft O(1), còn `list.pop(0)` O(n) — kiểm chứng bằng tài liệu).

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Ví dụ nhỏ bằng code Python: đẩy 1,2,3 vào rồi lấy ra theo hai cách, ra thứ tự 3,2,1 vs 1,2,3. Một ví dụ thực tế (undo, hàng đợi in/ job) mô tả nhẹ, không nêu sản phẩm cụ thể nếu không có nguồn. Có research-library/topics tham khảo từ ds04 (xem topic-map).

## Ngoài phạm vi
Không priority queue/heap (ALG-19), không deque nội bộ chi tiết, không benchmark giây.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`paper-popup`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
