# complexity-analysis — Phân tích độ phức tạp từ code (đếm phép toán, vòng lặp lồng nhau)

- **Tập dùng:** ALG-06 (nền cho ALG-08, ALG-09, ALG-10) · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-073` (FACT-CHECK GATE passed 2026-12-06; xem `fact-check.md` của tập). Khẳng định đã qua gate; điều gate ghi là "không nên nói" vẫn có hiệu lực.
- **Một câu:** Độ phức tạp của đoạn code là tổng số lần các phép toán được thực thi (chi phí × tần suất), tính bằng cách cộng số lần chạy vòng trong qua mọi vòng ngoài, không phải đếm số vòng `for` lồng nhau.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Tổng thời gian chạy do hai yếu tố: chi phí mỗi câu lệnh và tần suất thực thi; cost model chọn một phép toán đại diện để đếm | https://algs4.cs.princeton.edu/14analysis/ (Mathematical models; Order-of-growth classifications) | A | 2026-12-06 | alg06 S1 |
| K2 | Vòng trong `for j = i+1..N-1` chạy 0+1+…+(N−1) = N(N−1)/2 lần; 1+2+…+N ~ N²/2 | https://algs4.cs.princeton.edu/lectures/keynote/14AnalysisOfAlgorithms.pdf (slide Example: 2-SUM; Diversion: estimating a discrete sum) | A | 2026-12-06 | alg06 S2 |
| K3 | Mẫu "typical" của bảng order-of-growth: một `for` → N, hai `for` lồng (double loop) → N² (T(2N)/T(N)=4), ba → N³, `while (N>1) N=N/2` → log N | cùng slide, mục Common order-of-growth classifications | A | 2026-12-06 | alg06 S2 |
| K4 | Bộ đếm nhị phân: vòng `while` trong `Increment` có thể Θ(log n), nhưng n lần gọi có tổng Θ(n) (chính xác 2n − #bit 1 của n); nhân worst-case × n cho cận O(n log n) đúng nhưng lỏng; amortized = trung bình trên chuỗi thao tác, không dính xác suất | https://jeffe.cs.illinois.edu/teaching/algorithms/notes/09-amortize.pdf (9.1–9.2) | A | 2026-12-06 | alg06 S3 |
| K5 | Ý tưởng hai con trỏ (sắp xếp, quét tiến hai đầu) giải "sum of three" với mỗi phần tử a thì quét B và C tuyến tính | https://algs4.cs.princeton.edu/14analysis/ (Creative problems, "Sum of three") | A | 2026-12-06 | alg06 S1 |
| K6 | Đếm bằng code (Python 3.9.6): A (`for i`/`for j in range(n)`) = n²: 100, 10.000, 1.000.000; B (`for` + `while` với j chỉ tăng) = n: 10, 100, 1.000 (n = 10, 100, 1000); gấp đôi n: A ×4, B ×2; vòng trong hằng số 3 → 3n; `range(i)` → n(n−1)/2 (45, 4.950, 499.500); nhân đôi → n·⌈log₂ n⌉ (40, 700, 10.000); bộ đếm nhị phân 18, 197, 1.994 | `episodes/2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2/research/code/onscreen_alg06.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg06 E1 |

## Sắc thái và hiểu lầm phổ biến
- Số vòng `for` lồng nhau **không** quyết định bậc; phải cộng số lần vòng trong chạy qua mọi vòng ngoài.
- Vòng trong phụ thuộc chỉ số ngoài (`range(i)`) vẫn là O(n²): n(n−1)/2, chỉ khác hằng 1/2.
- `while` trong `for` có thể tổng O(n) nếu con trỏ chỉ tiến và không reset; nếu reset mỗi vòng ngoài thì có thể n² (suy luận từ code E1, ví dụ tự viết).
- "n × worst case một lần" là cận trên đúng nhưng có thể lỏng (bộ đếm nhị phân), nên amortized.
- Bảng "typical code framework" của Sedgewick là mẫu thường gặp, không phải quy tắc từ hình dạng code.
- Số đếm không phải giây; không suy tỉ lệ giây từ tỉ lệ số phép toán.

## Không được nói (đã bị bác hoặc không có nguồn)
- "Hai vòng lồng nhau luôn là O(n²)" như trích dẫn từ sách (không tìm được nguồn câu này).
- Thống kê % lập trình viên nhầm; case study sự cố do nhầm bậc vòng lồng: không có nguồn A/B.
- CLRS/Knuth: không mở được toàn văn.
- "B nhanh hơn A 1.000 lần" như tốc độ thật.
- Mọi benchmark giây.

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2/research/code/onscreen_alg06.py` + `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
- Ví dụ công khai: bộ đếm nhị phân (Erickson, K4); 2-SUM brute force N² vs N log N (Sedgewick–Wayne, S1 tập alg06).
