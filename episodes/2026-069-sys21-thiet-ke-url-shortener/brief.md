# Brief — Thiết kế URL Shortener trong 90 giây

- **ID:** 2026-069-sys21-thiet-ke-url-shortener
- **Series / tập:** SYS-21 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, chặng 3 "Thiết kế hệ thống thực tế")
- **Pillar:** SYS
- **Format:** explainer (thiết kế hệ thống theo luồng: tạo link → lưu → redirect)
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro; lời đọc kết thúc ≤ 82 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** dark-keynote (luồng "điều gì xảy ra bên trong"); quyết chính thức ở treatment, khác demo ≥ 4/6 mục
- **Topic trong thư viện research:** `url-shortener` (chưa có — tạo mới sau fact-check)

## Ý chính (1 câu)
> Rút gọn link là bài toán đọc nhiều hơn ghi: mỗi link cần một mã ngắn không trùng, lưu cặp mã → URL gốc, và khi mở link thì tra mã rồi trả redirect; chỗ khó là cách sinh mã và cách đọc nhanh.

## Khán giả
Dev mới đi làm / sinh viên chuẩn bị phỏng vấn system design, và người quan tâm công nghệ.

## Ví dụ thực tế mở đầu
Một link dài có tham số theo dõi biến thành `sho.rt/aB3dE9x` (tên miền giả định); bấm vào thì trình duyệt được đưa tới trang gốc.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Hai thao tác chính: tạo (URL dài → mã) và redirect (mã → URL dài). Tỉ lệ đọc ≫ ghi là **giả định thiết kế**, không phải số liệu có thật, trừ khi có nguồn.
2. Sinh mã: ba hướng phổ biến — (a) bộ đếm/ID tăng dần rồi mã hoá base62, (b) băm URL rồi cắt (có va chạm, phải xử lý), (c) chuỗi ngẫu nhiên và kiểm tra trùng. Trade-off từng hướng (đoán được/không đoán được, va chạm, phối hợp giữa nhiều server).
3. Toán độ dài mã: bảng chữ cái base62 (a–z, A–Z, 0–9), 62^7 = 3.521.614.606.208 (tự tính bằng code). Chỉ dùng như số học, không gắn với "dịch vụ nào đó".
4. Redirect: HTTP 301 (Moved Permanently) vs 302 (Found) theo RFC 9110; hệ quả với cache của trình duyệt và việc đếm lượt bấm. Kiểm tra cả 307/308 nếu nhắc.
5. Lưu trữ: bảng/khoá-giá trị với khoá chính là mã; tra cứu theo khoá là phép đơn giản; thêm cache cho mã nóng. Kiểm chứng cách diễn đạt nguồn uy tín (sách/tài liệu system design hạng A/B).
6. Mặt trái bảo mật (ở mức phòng thủ): mã đoán được cho phép dò link riêng tư; link rút gọn có thể che đích lừa đảo → cần kiểm tra/ cảnh báo. Chỉ nêu ở mức khái niệm.
7. Không nêu tên công ty hay dịch vụ thật như một dữ kiện ("X dùng cách Y") nếu không có nguồn hạng A/B; tên miền ví dụ phải là giả định (dùng tên miền dành riêng như `example.com` hoặc ghi rõ giả định).

## Ngoài phạm vi
Sharding, consistent hashing, CDN, analytics chi tiết, xác thực người dùng, rate limiting (đã/ sẽ có tập riêng).

## Code ví dụ
Python 3 chạy được, lưu ở `research/code/`: mã hoá/giải mã base62, tính 62^n, mô phỏng va chạm của hash cắt ngắn (số tự đo, ghi rõ tham số và seed). Chuỗi số trên màn hình do code in ra.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**.
- Giọng Hải Đăng, outro cố định tự thêm. Chưa có bản tiếng Anh. Bố cục căn giữa x=540.
- VO khoảng 250–270 từ viết nếu nhiều số/từ viết tắt (URL, HTTP, ID, DB).
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nguồn tài liệu sống phải mở lại.
