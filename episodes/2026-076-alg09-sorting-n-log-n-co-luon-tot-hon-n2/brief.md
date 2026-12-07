# Brief — Sorting O(n log n) có luôn tốt hơn O(n²)?

- **ID:** 2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2
- **Series / tập:** ALG-09 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `sorting` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/sorting.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-09: **Sorting O(n log n) có luôn tốt hơn O(n²)?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Big O bỏ hằng số và chỉ đúng khi n đủ lớn: với n nhỏ, thuật toán O(n²) đơn giản (insertion sort) có thể nhanh hơn; vì vậy nhiều thư viện dùng lai (Python Timsort dùng insertion sort cho đoạn nhỏ — kiểm chứng tài liệu/CPython listsort.txt). Cũng: insertion sort tốt với dữ liệu gần như đã sắp xếp.

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Đếm số phép so sánh (comparison) của insertion sort vs merge sort bằng code Python trên các n khác nhau và dữ liệu gần sắp xếp; **không đo giây** (quy tắc: số liệu tự đo phải ghi rõ cách đo; ưu tiên đếm thao tác). Nếu nhắc 'nhanh hơn' trên n nhỏ thì phải có nguồn hoặc đếm; không bịa ngưỡng chung 'n < 10'.

## Ngoài phạm vi
Không giải thích chi tiết quicksort/heap sort, không chứng minh cận dưới n log n (có thể nhắc 1 câu nếu có nguồn), không benchmark giây.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`swiss-motion`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
