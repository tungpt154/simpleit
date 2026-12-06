# Brief — Array và Linked List: chọn sai sẽ thế nào?

- **ID:** 2026-071-alg04-array-va-linked-list-chon-sai
- **Series / tập:** ALG-04 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `array-vs-linked-list` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/array-vs-linked-list.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-04: **Array và Linked List: chọn sai sẽ thế nào?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Array truy cập theo chỉ số O(1) và liền kề trong bộ nhớ (cache-friendly); linked list chèn/xoá O(1) **khi đã có con trỏ tới nút**, nhưng truy cập theo chỉ số O(n) và nhảy con trỏ. Trong thực tế array/dynamic array thường thắng kể cả khi chèn nhiều (locality) — chỉ nói điều nguồn chứng minh được.

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Hai cách lưu cùng một dãy số; thao tác lấy phần tử thứ i, chèn vào giữa, xoá. Đếm bước/thao tác bằng code Python (không đo giây). Python `list` là dynamic array, không phải linked list; nhắc ALG-03 (binary search cần truy cập ngẫu nhiên).

## Ngoài phạm vi
Không benchmark giây; không khẳng định 'linked list luôn chậm'; locality chỉ nói ở mức khái niệm có nguồn (không số cache line cụ thể nếu không có nguồn).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`brick-toy`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
