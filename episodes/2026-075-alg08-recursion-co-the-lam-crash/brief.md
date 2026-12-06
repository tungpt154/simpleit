# Brief — Recursion có thể làm chương trình crash?

- **ID:** 2026-075-alg08-recursion-co-the-lam-crash
- **Series / tập:** ALG-08 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `recursion-call-stack` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/recursion-call-stack.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-08: **Recursion có thể làm chương trình crash?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Mỗi lời gọi hàm tạo stack frame; đệ quy không có điều kiện dừng đúng/quá sâu làm hết stack. Python: `RecursionError` khi vượt giới hạn đệ quy (`sys.getrecursionlimit()`, mặc định thường 1000 — kiểm chứng tài liệu `sys`); ngôn ngữ khác có thể crash do stack overflow (C/Java `StackOverflowError`). Cách chữa: điều kiện dừng đúng, chuyển sang vòng lặp/stack tường minh; Python không tối ưu tail call (kiểm chứng nguồn chính thống).

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Hàm đệ quy đếm ngược/tính tổng đúng và hàm thiếu điều kiện dừng; chạy thật trong Python để lấy thông báo `RecursionError` (lưu output thật). Không crash máy; nói rõ giới hạn là cài đặt của Python/CPython chứ không phải 'đệ quy xấu'.

## Ngoài phạm vi
Không memoization/DP, không hướng dẫn tăng giới hạn stack OS, không đo giây.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`hologram-hud`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
