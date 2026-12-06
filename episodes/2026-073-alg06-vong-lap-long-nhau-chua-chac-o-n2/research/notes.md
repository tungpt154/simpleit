# Research notes — ALG-06 · Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?

Ngày research: 2026-12-06. ID nguồn → `research/sources.md`. Code/đầu ra → `research/code/` (E1).

## Ý chính (để scriptwriter bám)
Độ phức tạp phụ thuộc **tổng số lần phép toán được thực thi**, không phụ thuộc số chữ `for` lồng nhau. Phải hỏi: vòng trong chạy **bao nhiêu lần ở mỗi vòng ngoài**, rồi **cộng lại**. [S1: tổng thời gian = chi phí mỗi câu lệnh × tần suất thực thi]

## Định nghĩa dùng trong video (nói/ghi nhất quán)
"Phép toán" = một lần chạy thân vòng trong (`ops += 1`). Đếm bằng code, không đo giây. (Cost model kiểu S1.)

## Tóm tắt dễ hiểu
1. **Khung quen thuộc, và vì sao dễ nhầm.** Giáo trình thường minh hoạ: một `for` → N, hai `for` lồng (cả hai tới N) → N² ("double loop", T(2N)/T(N) = 4); ba → N³. Slide ghi là mã **"typical"** [S2]. Đó là mẫu thường gặp, không phải quy tắc suy diễn từ hình dạng code.
2. **Ví dụ A (đúng là n²).** `for i in range(n): for j in range(n): ops += 1` → n·n: n = 10, 100, 1000 → 100, 10.000, 1.000.000; gấp đôi n thì ×4 [E1].
3. **Ví dụ B (hai vòng nhưng O(n)).** `for i in range(n)` + `while j < n and j <= i: j += 1` (j không bao giờ về 0) → đúng n lần: 10, 100, 1000; gấp đôi n thì ×2 [E1]. Vòng ngoài n lần nhưng vòng trong **tổng cộng** chỉ n lần vì chung một biến j chỉ tăng. Đây là ý tưởng hai con trỏ / amortized. B là code ví dụ ta viết, đơn giản có chủ ý.
4. **Vòng trong phụ thuộc chỉ số ngoài vẫn có thể O(n²).** `for j in range(i)` → 0+1+…+(n−1) = n(n−1)/2 [S2, E1]: n = 10, 100, 1000 → 45, 4.950, 499.500. Bỏ hằng 1/2 và số hạng nhỏ vẫn là O(n²) [S4/topic big-o K2]. Cho thấy: vòng trong **ngắn dần** không làm bậc giảm. Đừng nói "ít hơn n² nên không phải O(n²)".
5. **Vòng trong chạy hằng số** (vd. 3 lần) → 3n → O(n) [E1: 30, 300, 3000; tính toán].
6. **Vòng trong nhân đôi** (`j = 1; while j < n: j *= 2`) → ⌈log₂ n⌉ lần mỗi vòng ngoài → n·⌈log₂ n⌉ = O(n log n) [E1: 40, 700, 10.000]. Mẫu `while (N>1) N = N/2` cho log N có ở S2; phần "nhân vào n" là tính toán.
7. **Trường hợp "trung bình trên chuỗi thao tác" (amortized).** Bộ đếm nhị phân: một lần `Increment` có vòng `while` chạy tối đa Θ(log n); nếu nhân worst-case × n ra cận O(n log n) (đúng nhưng lỏng), tổng thật chỉ Θ(n): bit B[i] đổi ⌊n/2^i⌋ lần, tổng < 2n, chính xác 2n − (số bit 1 của n) [S3, E1: n = 10, 100, 1000 → 18, 197, 1994; n = 1024 → 2047]. Đây là lý do "n lần × worst case" có thể quá lỏng. Nhưng amortized không phải xác suất [S3].
8. **Phương pháp thực hành.** Viết số lần vòng trong cho từng i, cộng lại (tổng), rồi bỏ hằng và số hạng nhỏ. 1 + 2 + … + N ~ N²/2 [S2]. Đếm bằng code với vài n rồi gấp đôi n xem tỉ lệ ×2 hay ×4 là cách kiểm nhanh (từ E1; heuristic, không chứng minh).

## Sắc thái — scriptwriter KHÔNG được đơn giản hoá sai
- **Không nói "nhiều vòng thì không bao giờ n²".** Nói: "số vòng lồng không quyết định, tổng số lần chạy mới quyết định".
- **Ví dụ B chỉ là O(n) vì j không reset.** Nếu đặt `j = 0` bên trong vòng ngoài thì lại có thể là n². Đừng bảo "while trong for luôn O(n)".
- **Ví dụ A và B chỉ đúng với định nghĩa "phép toán" đã nêu** (đếm lần chạy thân vòng trong). Bỏ qua chi phí khác (khởi tạo, so sánh điều kiện) vì Big O bỏ hằng số [S4].
- **Số hiện trên hình là số lần đếm, không phải giây.** Không nói "B nhanh hơn 1.000 lần". Tỉ lệ 1.000.000/1.000 là tỉ lệ số phép toán với n = 1000, không phải thời gian.
- **Big O chỉ là cận trên tiệm cận**; "A là O(n²)" cũng đúng về mặt hình thức cho B (cận lỏng) nhưng không chặt. Tập này nói về bậc chặt (Θ). Nếu muốn chính xác thuật ngữ: "tăng như n", không "B chỉ có thể O(n) mà không O(n²)". Liên hệ ALG-02 chỉ nhắc.
- **Amortized ≠ trung bình xác suất ≠ best case** [S3].
- **n(n−1)/2 vẫn là O(n²)**; chỉ khác hằng số 1/2 [S2].
- Logarit cơ số 2 vs khác: trong Big O chỉ đổi hằng số.

## Hiểu lầm phổ biến
- "Đếm số `for` lồng nhau là ra bậc." (Sai: B, hằng số, nhân đôi.)
- "Vòng trong phụ thuộc i thì không còn n²." (Sai: n(n−1)/2 vẫn O(n²).)
- "`while` trong `for` thì là n²." (Sai nếu con trỏ chỉ tiến, xem B.)
- "Vòng ngoài n lần × vòng trong worst case = đáp án." (Có thể đúng là cận trên nhưng lỏng, xem bộ đếm nhị phân.)
- "Big O = giây."

## Ví dụ thực tế cho hook
- Hook (số do code tính, E1): "Hai đoạn code, mỗi đoạn hai vòng lặp. Với n = 1000: đoạn A chạy 1.000.000 lần, đoạn B chạy 1.000 lần." Nên hiện cả hai đoạn và hai con số trọn khung từ frame đầu (theo style.md).
- Không có case study công khai về sự cố do vấn đề này (không tìm được nguồn A/B). Nói thẳng đây là ví dụ do ta viết, đã chạy.
- Ví dụ công khai có thể nhắc kèm: bài "2-SUM brute force N² → sort + binary search N log N" ở S1 (liên hệ ALG-03, ALG-09), và bộ đếm nhị phân ở S3 nếu muốn ví dụ "tổng nhỏ hơn n × worst case".

## Code trên màn hình (ASCII, ≤ 27 ký tự/dòng; đã chạy; xem `onscreen_alg06.py`)
```
def a(n):
  ops = 0
  for i in range(n):
    for j in range(n):
      ops += 1
  return ops
```
```
def b(n):
  ops = 0
  j = 0
  for i in range(n):
    while j < n and j <= i:
      j += 1
      ops += 1
  return ops
```
Kết quả (E1): n = 10 → A 100, B 10; n = 100 → 10.000, 100; n = 1000 → 1.000.000, 1.000. Lưu ý B dài 9 dòng; nếu thấy khó đọc cho người mới, dùng biến thể "vòng trong chạy 3 lần" (`for j in range(3)`, 3n), dễ giải thích hơn nhưng ít "bất ngờ".

## Không tìm được nguồn
Xem cuối `sources.md`: CLRS/Knuth, câu "hai vòng luôn n²" như quy tắc sách, thống kê hiểu lầm, case study sự cố, benchmark giây.
