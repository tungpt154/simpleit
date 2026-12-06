# Brief — Vì sao không nên dùng số thực để tính tiền?

- **ID:** 2026-077-alg10-khong-dung-so-thuc-de-tinh-tien
- **Series / tập:** ALG-10 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `money-decimal` (xem `research-library/topic-map.md`; researcher tạo/cập nhật `research-library/topics/money-decimal.md`, `topic-map.md`, `catalog.md`)

## Ý chính và hook (theo backlog mục 2, Chặng 1)
> Tập ALG-10: **Vì sao không nên dùng số thực để tính tiền?** — xem dòng tương ứng trong backlog để lấy "Ý chính".

Hướng nội dung dự kiến (cần researcher kiểm chứng, **chưa phải sự thật đã xác nhận**): Số thực nhị phân (IEEE 754 float) không biểu diễn chính xác nhiều phân số thập phân (liên hệ ALG-01, chỉ nhắc) nên cộng/nhân tiền bị sai số tích luỹ; giải pháp: số nguyên theo đơn vị nhỏ nhất (cent/đồng minor units) hoặc kiểu decimal (Python `decimal.Decimal`, khởi tạo từ **chuỗi**, không từ float). Phải nói rõ làm tròn (rounding mode) là quyết định nghiệp vụ.

## Khán giả
Sinh viên IT và dev mới đi làm.

## Ví dụ thực tế / minh hoạ
Ví dụ Python chạy được: cộng 0.1 ba lần / tổng giá trị tiền bằng float vs Decimal vs số nguyên cent; lưu output thật. Đơn vị tiền: dùng ví dụ giả định, ghi rõ giả định; không nhắc tên ngân hàng/sản phẩm cụ thể. Không nêu 'sự cố tài chính thật' nếu không có nguồn chính thống.

## Ngoài phạm vi
Không tư vấn tài chính/pháp lý/kế toán; không tiền mã hoá; không giải thích lại IEEE 754 chi tiết (ALG-01).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? không.
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được; lưu bản chạy được ở `research/code/` (có assert). Số liệu hiện trên hình do code tính ra.
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Không bịa; mỗi khẳng định cần nguồn hạng A/B hoặc ghi rõ "ví dụ giả định".
- Style Lemo ứng viên: **`sketchnote`** (chọn sau khi có script; được đổi sang style khác nếu STYLE.md không hợp, phải ghi lý do trong TREATMENT). Phải khác các style đã dùng: dark-keynote (ALG-01), dataviz (ALG-02), spreadsheet (ALG-03), game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, và các style gán cho ALG-04..10 song song: brick-toy, precise-mechanism, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote.
