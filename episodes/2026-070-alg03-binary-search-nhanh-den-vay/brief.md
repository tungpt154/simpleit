# Brief — Vì sao Binary Search nhanh đến vậy?

- **ID:** 2026-070-alg03-binary-search-nhanh-den-vay
- **Series / tập:** ALG-03 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `binary-search` (chưa có file; researcher tạo `research-library/topics/binary-search.md` và cập nhật `topic-map.md`, `catalog.md`)

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: Binary Search nhanh vì **mỗi lần so sánh loại bỏ một nửa** phần còn lại của danh sách **đã sắp xếp**, nên số bước tăng theo log₂ n (1 triệu phần tử ≈ 20 bước, so với tối đa 1 triệu bước của tìm tuần tự). Điều kiện: dữ liệu phải sắp xếp và truy cập ngẫu nhiên theo chỉ số được.

## Khán giả
Sinh viên IT và dev mới đi làm. Biết `for` + `if x == target` nhưng chưa thấy tại sao "chia đôi" lại mạnh đến thế, hoặc quên điều kiện đã sắp xếp.

## Ví dụ thực tế mở đầu
Tìm một số trong danh sách đã sắp xếp: tìm tuần tự vs chia đôi. Với danh sách 1.000.000 phần tử, tìm tuần tự tối đa 1.000.000 lần so sánh, chia đôi tối đa 20. Số lần so sánh **do code Python đếm** (không đo giây), có assert. Một ví dụ nhỏ (vd. 16 phần tử đã sắp xếp, tìm một giá trị) để hiện từng bước lo/hi/mid trên hình.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Binary search chỉ đúng trên dữ liệu đã sắp xếp; mỗi bước so sánh phần tử giữa rồi bỏ nửa không chứa đích.
2. Số bước tối đa ≈ ⌊log₂ n⌋ + 1; n = 1.000.000 → 20 lần so sánh (tính bằng code, nêu rõ định nghĩa "lần so sánh" dùng trong ví dụ).
3. Độ phức tạp thời gian O(log n) (liên hệ ALG-02, chỉ nhắc, không giải thích lại); tìm tuần tự O(n).
4. Cần truy cập ngẫu nhiên O(1) theo chỉ số: trên linked list thì chia đôi không có lợi như vậy (chỉ nhắc nếu có nguồn; chi tiết dành cho ALG-04).
5. Lỗi kinh điển: tính `mid = (lo + hi) / 2` có thể tràn số nguyên ở ngôn ngữ có int cố định (Java: bug đã được ghi nhận ở thư viện chuẩn, 2006). **Cần nguồn chính thống**; Python int không tràn nên đừng ngụ ý Python bị. Nếu không chắc nguồn, không đưa vào video.
6. Python có sẵn `bisect` (module chuẩn): `bisect_left`/`bisect_right` — chỉ nêu nếu kiểm chứng đúng với tài liệu Python hiện hành.
7. Cách viết đúng (vòng lặp `lo`/`hi`, bất biến) hay sai lệch 1 đơn vị (off-by-one); không bắt người xem học thuộc, chỉ mô tả bất biến.

## Ngoài phạm vi
- Biến thể (lower/upper bound, tìm trên đáp án, rotated array), cây nhị phân tìm kiếm.
- So sánh array và linked list chi tiết (ALG-04), Big O chi tiết (ALG-02), sắp xếp (ALG-09).
- Không đưa benchmark thời gian chạy (giây).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được. Lưu bản chạy được ở `research/code/` (có assert).
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Style Lemo: **chọn sau script**. Hình chủ đạo: dải ô sắp xếp bị "cắt đôi" mỗi bước. Phải khác các style đã dùng ở ALG-01 (dark-keynote), ALG-02 (dataviz), SYS-01 (game-show), SEC-01 (ascii-crt), SWE-01 (living-screencast), IT-01 (transit-map), AI-01 (whiteboard), EXP-01 (oscilloscope-math).
