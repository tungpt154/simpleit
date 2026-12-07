# Brief — Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?

- **ID:** 2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2
- **Series / tập:** ALG-06 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `complexity-analysis` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/complexity-analysis.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-06: **Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Độ phức tạp tính theo **tổng số phép toán** chứ không theo số vòng `for` lồng nhau: vòng trong có thể chạy số lần phụ thuộc chỉ số ngoài (tổng 1+2+…+n vẫn là O(n²) nhưng ví dụ khác như vòng trong nhân đôi/ bị chặn / tổng cộng chỉ O(n) thì không). Chọn các ví dụ đúng và có thể đếm bằng code.

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Hai đoạn code Python trông giống nhau (2 vòng lồng) nhưng đếm số phép toán cho n = 10, 100, 1000 ra khác bậc (vd. một cái O(n), một cái O(n²)). Đếm bằng code có assert. Liên hệ ALG-02 chỉ nhắc, không giải thích lại Big O.

## Ngoài phạm vi
Không chứng minh toán học dài; không master theorem; không đo giây.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`pen-plotter`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
