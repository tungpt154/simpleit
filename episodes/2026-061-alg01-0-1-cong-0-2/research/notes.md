# Research notes — ALG-01 · Vì sao 0.1 + 0.2 != 0.3?

Ngày: 2026-11-28. Docs Python đọc ở bản 3.15.2, code chạy trên Python 3.9.6 (CPython, macOS arm64). Thư viện research chưa có gì về chủ đề này, nên toàn bộ là research mới.

## Tóm tắt dễ hiểu (mỗi ý có ID nguồn)

1. **Python lưu `float` dạng nhị phân 64 bit (binary64, "double").** Gần như mọi nền tảng ánh xạ `float` của Python sang IEEE 754 binary64 [S1]. CPython lưu bằng kiểu `double` của C, độ chính xác thường là 53 bit [S10, S5]. Máy chạy demo: `sys.float_info.mant_dig = 53`, `radix = 2` [E1].
2. **0.1 không viết hết được trong hệ nhị phân.** Trong cơ số 2, 1/10 là phân số lặp vô hạn `0.0001100110011…` [S1]. Demo tính dãy này bằng phép chia dài chứ không gõ tay, rồi chứng minh nó lặp: phần dư sau chữ số thứ 1 và thứ 5 đều bằng 1/5, nên khối `0011` lặp mãi [E1]. Dừng ở số bit hữu hạn nào thì cũng chỉ được giá trị gần đúng [S1]. Máy lưu **giá trị biểu diễn được gần nhất**, tức `3602879701896397 / 2**55`. Giá trị này hơi **lớn hơn** 1/10 một chút [S1, E1].
3. **Xem giá trị thật đang lưu:** `Decimal(0.1)` → `0.1000000000000000055511151231257827021181583404541015625` [S1, S3, E1]. Python chỉ *in* `0.1` vì từ 3.1 nó chọn chuỗi ngắn nhất cho ra đúng giá trị đó [S1].
4. **Kết quả:** `0.1 + 0.2` → `0.30000000000000004`, `0.1 + 0.2 == 0.3` → `False` [E1]. Lý do: 0.1 và 0.2 đều được lưu hơi lớn hơn giá trị thật, còn 0.3 được lưu hơi *nhỏ hơn*. `Decimal(0.3) = 0.29999999999999998889…`, trong khi `Decimal(0.1 + 0.2) = 0.30000000000000004440…` [E1]. Hai giá trị lệch nhau `5.551115123125783e-17` [E1].
5. **Không phải bug của Python.** Docs Python nói rõ "this is not a bug in Python" [S1, S10]. JavaScript `Number` cũng là IEEE 754 binary64 [S7, S8], và Node cho đúng `0.30000000000000004`, `false` [E1]. FAQ Python cho biết Python "behaves like many popular languages including C and Java" [S10].
6. **So sánh với 1/3:** trong hệ thập phân, 1/3 viết thành 0.3, 0.33, 0.333… và không bao giờ đúng 1/3 [S1]. Hệ nhị phân gặp đúng vấn đề đó với 1/10. Demo [E1] cho thấy 1/2, 1/4, 5/8 viết hết được ở cả hai hệ; 1/10, 2/10, 3/10 viết hết được ở hệ 10 nhưng không ở hệ 2; 1/3 không viết hết ở cả hai.
7. **Cách xử lý:**
   - So sánh có sai số: `math.isclose(0.1 + 0.2, 0.3)` → `True` [S2, E1].
   - Cần đúng theo hệ thập phân: `Decimal("0.1") + Decimal("0.2")` → `0.3`, và `== Decimal("0.3")` → `True` [S3, E1]. **Phải khởi tạo từ chuỗi.**
   - Cần phân số chính xác: `Fraction("0.1") + Fraction("0.2")` → `3/10` [S4, E1].
8. **`round()`:** `round(0.1 + 0.2, 2) == 0.3` → `True` [E1], nhưng đây không phải cách so sánh tổng quát (xem phần sắc thái).

## Sắc thái — scriptwriter KHÔNG được đơn giản hoá sai

- **"Gần như mọi máy", không phải "mọi máy".** S1 dùng chữ "almost all platforms". S5 dùng chữ "usually implemented using double in C". Lời đọc nên nói "trên hầu hết máy tính hiện nay".
- **`Decimal(0.1)` khác `Decimal("0.1")`.** Truyền float vào thì Decimal chép lại *chính xác giá trị nhị phân đã lệch* [S3]. Vì vậy:
  - `Decimal(0.1) + Decimal(0.2)` → `0.3000000000000000166533453694`, **không** ra 0.3 [E1].
  - Kết quả này còn bị làm tròn theo độ chính xác mặc định 28 chữ số của context Decimal. Không nên đưa nó lên màn hình như "giá trị thật của 0.1 + 0.2". Giá trị thật là `Decimal(0.1 + 0.2)` [E1].
  - Nếu script dùng `Decimal(0.1)` để "soi" giá trị đang lưu, phải nói rõ rằng *cách sửa* là `Decimal("0.1")` (dùng chuỗi).
- **`Fraction(0.1)` cũng mang theo phần lệch:** ra `3602879701896397/36028797018963968`, không phải `1/10` [S4, E1]. Phải dùng `Fraction("0.1")` hoặc `Fraction(1, 10)`.
- **`math.isclose` gần 0:** mặc định `abs_tol=0.0`, nên `isclose(x, 0)` luôn `False` với mọi `x` khác 0. Khi so với 0 phải truyền `abs_tol` [S2, E1: `isclose(1e-20, 0.0)` → `False`]. Không cần nói trong video 60–90s. Nhưng nếu nói "luôn dùng isclose" thì đó là đơn giản hoá; nói "thường dùng isclose" thì an toàn.
- **`rel_tol` mặc định = `1e-09`** ("same within about 9 decimal digits") — **có nguồn** [S2]. Brief cho phép đưa lên màn hình nếu có nguồn. Đề xuất: không cần đưa, để giảm tải.
- **`round()` không phải cách so sánh tổng quát:**
  - Làm tròn trước khi cộng không giúp được: `round(0.1,1)+round(0.1,1)+round(0.1,1) == round(0.3,1)` → `False` [S1, E1].
  - `round()` có thể cho kết quả bất ngờ: `round(2.675, 2)` → `2.67`, vì 2.675 thực ra được lưu là `2.67499999…` [S6, E1].
  - Python làm tròn "half to even": `round(0.5)` → `0`, `round(2.5)` → `2` [S6, E1].
  - Hai số chỉ lệch nhau `2e-12` vẫn có thể bị làm tròn ra hai kết quả khác nhau: `0.125 ± 1e-12` làm tròn 2 chữ số ra `0.13` và `0.12`, trong khi `isclose` trả về `True` [E1]. Ví dụ này do researcher tự dựng, đã chạy thật.
  - Docs có dùng `round()` để "compare rough approximations" [S1], nên không được nói `round()` là *sai*. Chỉ nói được là nó *không phải cách so sánh tổng quát*.
- **"Không phải bug" ≠ "mọi ngôn ngữ in ra y hệt".** S1 lưu ý có ngôn ngữ không *hiển thị* phần lệch theo mặc định. Chỉ khẳng định được cho Python và JavaScript (đã chạy). Với các ngôn ngữ khác, nói "nhiều ngôn ngữ phổ biến như C, Java" [S10] là an toàn.
- **Phép cộng không "sai".** Phép cộng IEEE làm tròn đúng quy tắc. Lỗi nằm ở chỗ **đầu vào** 0.1 và 0.2 vốn đã là giá trị gần đúng. Lời đọc tránh nói "máy tính cộng sai".
- **Thuật ngữ:** "binary64" và "double precision" đều đúng [S1]. Có thể nói "số thực dấu phẩy động 64 bit" (floating-point). Theo brief, không đi vào sign/exponent/mantissa.

## Hiểu lầm phổ biến
1. "Đây là bug của Python" → sai [S1, S10]. FAQ Python ghi đúng hiểu lầm này: "think it is a bug in Python. It's not." [S10]
2. "Python lưu 0.1 chính xác vì nó in ra 0.1" → sai. Đó chỉ là cách hiển thị ngắn nhất [S1, E1].
3. "Dùng `Decimal(0.1)` là hết lỗi" → sai. Phải dùng chuỗi `Decimal("0.1")` [S3, E1].
4. "Cứ `round()` rồi so `==` là xong" → không tổng quát [S1, S6, E1].
5. "Máy tính tính sai" → không chính xác. Biểu diễn đầu vào mới là gần đúng [S1].

## Ví dụ thực tế cho mở đầu
- Ví dụ trong brief: gõ `0.1 + 0.2` ra `0.30000000000000004`, và `== 0.3` ra `False`. Đã chạy thật trên Python 3.9.6 và cả Node v25.6.0 [E1].
- "Câu hỏi thực tế" có nguồn A: FAQ chính thức của Python có mục "Why are floating-point calculations so inaccurate?". Mục này viết rằng người dùng thấy `1.2 - 1.0` → `0.19999999999999996` "and think it is a bug in Python" [S10]. Có thể dùng làm câu chuyển: "Đến mức docs Python phải có hẳn một mục FAQ cho câu hỏi này".
- Không tìm và không dùng postmortem hay sự cố công khai nào: chủ đề tiền để dành cho ALG-10.

## Code đề xuất trên màn hình (ASCII, 7 dòng, đã chạy — `research/code/snippet.py`)
```python
from decimal import Decimal
import math

print(0.1 + 0.2)             # 0.30000000000000004
print(0.1 + 0.2 == 0.3)      # False
print(Decimal(0.1))          # exact value stored
print(math.isclose(0.1 + 0.2, 0.3))           # True
print(Decimal("0.1") + Decimal("0.2"))        # 0.3
```
- Output thật: `0.30000000000000004` / `False` / `0.1000000000000000055511151231257827021181583404541015625` / `True` / `0.3` [E1].
- Dòng `Decimal(0.1)` in ra 55 chữ số, nên trên màn hình 920px sẽ phải xuống dòng hoặc cuộn. Storyboard cân nhắc tách thành nhịp riêng.
- Nếu cần chia nhịp: nhịp 1 gồm dòng 4–5; nhịp 2 dòng 6; nhịp 3 (cách xử lý) gồm dòng 7–8 cùng 2 dòng import.
- Chú thích tiếng Việt đặt ngoài khối code (theo style).

## Không tìm được nguồn
- **KĐ6 dạng tổng quát "hệ đếm nào cũng có phân số không viết hết được"**: không có nguồn A/B nêu nguyên văn. Đề xuất viết lại thành: "Giống 1/3 trong hệ thập phân là 0.333… không bao giờ hết, thì 1/10 trong hệ nhị phân cũng lặp mãi" [S1, E1].
- **KĐ5 dạng "mọi ngôn ngữ dùng binary64 đều cho kết quả này"**: chỉ có nguồn cho "same kind of thing", kèm lưu ý về cách hiển thị [S1]. Đề xuất viết lại thành: "Không phải lỗi của Python. JavaScript cũng ra đúng số này, vì cùng dùng chuẩn IEEE 754" [S1, S7, S8, E1]. Có thể nói thêm "nhiều ngôn ngữ phổ biến như C, Java cũng vậy" [S10].
- **IEEE 754-2019 toàn văn**: paywall, không đọc được. Chỉ dùng được tên chuẩn và năm 2019 [S9]. Không trích nội dung kỹ thuật nào từ chuẩn.
