# Brief — Vì sao 0.1 + 0.2 != 0.3?

- **ID:** 2026-061-alg01-0-1-cong-0-2
- **Series / tập:** ALG-01 (chuỗi 210 tập công nghệ — `backlog/ke_hoach_210_video_cong_nghe.md`, style `series/tech-shorts/style.md`)
- **Pillar:** ALG
- **Format:** explainer (có code Python)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản en đang tạm dừng)
- **Độ dài mục tiêu:** 60–90s (tối đa 100s, tính cả câu outro)
- **Giọng đọc:** VieNeu v3 Turbo, **Hải Đăng**

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: máy tính lưu số thực bằng **hệ nhị phân**. Số 0.1 trong hệ nhị phân là một dãy lặp vô hạn, nên máy chỉ lưu được **giá trị gần đúng**. Vì vậy cộng hai số gần đúng thì ra một số lệch rất nhỏ so với 0.3. Không nên so sánh số thực bằng `==`. Hãy dùng `math.isclose`, hoặc `decimal` khi cần đúng tuyệt đối theo hệ thập phân.

## Khán giả
Sinh viên IT và dev mới đi làm. Đã từng viết `if a == b` với số thực, hoặc từng thấy `0.30000000000000004` và nghĩ đó là bug của Python.

## Ví dụ thực tế mở đầu
Gõ `0.1 + 0.2` vào Python, kết quả là `0.30000000000000004`, và `0.1 + 0.2 == 0.3` trả về `False`.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Kiểu `float` của Python (CPython) trên gần như mọi máy là IEEE 754 binary64 ("double precision").
2. 0.1 trong hệ nhị phân là phân số lặp vô hạn, nên không biểu diễn chính xác được. Máy lưu giá trị gần nhất có thể biểu diễn.
3. `decimal.Decimal(0.1)` cho thấy giá trị thật đang được lưu (0.1000000000000000055511151231257827021181583404541015625).
4. `0.1 + 0.2` ra `0.30000000000000004` và `0.1 + 0.2 == 0.3` là `False` (kiểm tra bằng code chạy thật).
5. Đây không phải lỗi riêng của Python: mọi ngôn ngữ dùng IEEE 754 binary64 đều cho kết quả này (vd. JavaScript `Number`). Cần nguồn.
6. Tương tự 1/3 trong hệ thập phân (0.333…): hệ đếm nào cũng có phân số không viết hết được.
7. Cách xử lý: so sánh với sai số bằng `math.isclose`. Cần đúng theo hệ thập phân thì dùng `decimal.Decimal("0.1")` (khởi tạo từ chuỗi). Cần phân số chính xác thì dùng `fractions`.
8. (Sắc thái) `round(0.1 + 0.2, 2) == 0.3` cho `True` nhưng không phải cách so sánh tổng quát. Researcher kiểm tra và ghi sắc thái.

## Ngoài phạm vi
- Tính tiền (để dành cho ALG-10). Chỉ được nhắc một câu "tập sau" nếu cần.
- Cấu trúc bit chi tiết (sign/exponent/mantissa), float32, các chế độ làm tròn, NaN/Infinity.
- Giá trị `rel_tol` mặc định của `math.isclose`: chỉ đưa lên màn hình nếu có nguồn.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Code trên màn hình: Python 3, chỉ ký tự ASCII, chạy được. Lưu bản chạy được ở `research/code/`.
- Series / tập liên quan: ALG-10 (tiền), ALG-28/30 (benchmark).
