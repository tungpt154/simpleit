# Brief — Big O thực sự đo cái gì?

- **ID:** 2026-068-alg02-big-o-thuc-su-do-cai-gi
- **Series / tập:** ALG-02 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`, quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản en đang tạm dừng)
- **Độ dài mục tiêu:** 60–90s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**
- **Topic research-library:** `big-o` (chưa có file; researcher tạo `research-library/topics/big-o.md` và cập nhật `topic-map.md`, `catalog.md`)

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: **Big O không đo thời gian chạy (giây)**. Nó mô tả **số phép toán tăng theo kích thước đầu vào n như thế nào khi n lớn**, bỏ qua hằng số và các số hạng nhỏ. Vì vậy O(n) chưa chắc nhanh hơn O(n²) với n nhỏ; nhưng khi n đủ lớn, hạng tăng nhanh hơn sẽ thắng. Muốn biết thời gian thật thì phải đo (profile).

## Khán giả
Sinh viên IT và dev mới đi làm. Đã nghe "O(n)", "O(n²)", "O(log n)" nhưng hay hiểu là "O(n) = nhanh hơn O(n²) = luôn".

## Ví dụ thực tế mở đầu
Hai hàm giả định đếm số bước: hàm A làm `100 * n` bước (O(n)), hàm B làm `n * n` bước (O(n²)). Với n = 10, hàm B ít bước hơn hẳn (100 so với 1000). Đến n = 100 hai hàm bằng nhau (10000). Từ n = 1000, hàm A thắng áp đảo (100000 so với 1000000). Số bước tính bằng code Python chạy thật (đếm bước, **không đo giây**).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Big O mô tả tốc độ tăng của số phép toán (hoặc bộ nhớ) theo n khi n tiến tới lớn; là cận trên tiệm cận. Định nghĩa hình thức: f(n) = O(g(n)) nếu tồn tại hằng c > 0 và n0 sao cho f(n) ≤ c·g(n) với mọi n ≥ n0. Cần nguồn chính thống (giáo trình CLRS hoặc tài liệu đại học).
2. Big O bỏ hằng số nhân và số hạng bậc thấp: 3n² + 5n + 7 là O(n²).
3. Big O **không** cho biết thời gian chạy tuyệt đối: hằng số, phần cứng, ngôn ngữ, cache đều ảnh hưởng. Hai thuật toán cùng O(n) có thể chạy chậm nhanh khác nhau.
4. Với n nhỏ, thuật toán độ phức tạp tiệm cận cao hơn có thể nhanh hơn (ví dụ giả định 100n vs n²: giao nhau ở n = 100). Dùng số do code đếm bước, ghi rõ là ví dụ giả định.
5. Đồng nhất sai thường gặp: "Big O = trường hợp xấu nhất". Thực tế: Big O là ký hiệu cận trên, có thể áp cho trường hợp tốt nhất, trung bình hoặc xấu nhất; người ta hay phân tích worst-case rồi viết bằng O. (Cần nguồn; nếu rườm thì không đưa vào video, chỉ để vào ghi chú.)
6. Bảng thứ tự tăng thường gặp: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n). Cần nguồn; nếu đưa số cụ thể (vd. n = 1000 thì log₂ n ≈ 10) thì tính bằng code.
7. Muốn biết "nhanh bao nhiêu giây" thì đo bằng profiler hoặc `timeit` trên dữ liệu thật; Big O chỉ giúp dự đoán xu hướng khi n lớn lên.

## Ngoài phạm vi
- Big Θ, Big Ω, little-o (có thể nhắc đúng một cụm "cận trên" nhưng không giải thích).
- Phân tích amortized, độ phức tạp bộ nhớ chi tiết, đệ quy / master theorem.
- Tập riêng: vòng lặp lồng nhau (ALG-06), sắp xếp và constant factor (ALG-09), Hash Map O(1) trung bình (ALG-05).
- Không đưa số liệu benchmark thời gian chạy (giây) nào mà không tự đo và ghi rõ; ưu tiên **đếm bước**, không đo giây.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được. Lưu bản chạy được ở `research/code/` (có assert).
- Quy tắc người dùng cho tech-shorts (số bằng chữ số, không chip mã tập, mở đầu hiện đủ thông tin, outro cố định): xem `series/tech-shorts/style.md`.
- Style Lemo: **chọn sau script** (gợi ý `dark-keynote` hoặc `oscilloscope-math` / `dataviz`; đồ thị hai đường cong cắt nhau là hình chủ đạo). Phải khác 5 tập đã làm về cấu trúc: không dùng lại style của ALG-01 (dark-keynote) nếu chọn được style khác hợp lý.
