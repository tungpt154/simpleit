# research/code — ALG-10

| File | Nội dung |
|---|---|
| `money_demo.py` | Demo đầy đủ có `assert`: 0.1+0.1+0.1, 10 x 0.1, 1.000.000 x 0.10, `Decimal(0.1)` vs `Decimal("0.1")`, `round(2.675, 2)`, 4 rounding mode trên 7.325, làm tròn từng dòng vs trên tổng (giả định phí 8%), chia 10000 cent cho 3 bằng số nguyên, `Decimal(1)/Decimal(3)` (prec 28), minor units 0/2/3. Mọi số tiền là **giả định**. |
| `snippet.py` | Bản đề xuất lên màn hình (ASCII, 11 dòng). Output: `snippet_output.txt`. |
| `output.txt` | Output thật của `money_demo.py`. |

## Môi trường
- Ngày chạy: 2026-12-06; Python 3.9.6 (`/usr/bin/python3`), macOS arm64, chạy bằng `python3 -I`.
- Docs tham chiếu: Python 3.15.2.
- Giá trị minor unit (USD 2, EUR 2, VND 0, JPY 0, KWD 3) lấy từ ISO 4217 List One do SIX công bố (Pblshd 2026-09-17), đã tải và phân tích XML (xem sources S5).

## Chạy lại
```
python3 -I money_demo.py
python3 -I snippet.py
```
Lưu ý: kết quả `B float = 25.64` cho thấy tổng float nhỏ **có thể trông đúng**; sai số không xuất hiện ở mọi phép cộng.
