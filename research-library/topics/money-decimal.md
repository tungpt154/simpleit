# money-decimal — Tính tiền: float vs Decimal vs số nguyên (minor units)

- **Tập dùng:** ALG-10 · **Cập nhật:** 2026-12-06 · **Fact-check bởi:** fact-checker độc lập, tập `2026-077` (FACT-CHECK GATE passed 2026-12-06; xem `fact-check.md` của tập). Khẳng định đã qua gate; điều gate ghi là "không nên nói" vẫn có hiệu lực.
- **Một câu:** Float nhị phân không biểu diễn chính xác đa số số thập phân (0.1), nên tiền nên tính bằng số nguyên minor units hoặc `Decimal` khởi tạo từ chuỗi; làm tròn là quyết định nghiệp vụ.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Đa số phân số thập phân không biểu diễn chính xác dạng nhị phân; 0.1 không biểu diễn chính xác; `0.1+0.1+0.1 == 0.3` là False; gần hết nền tảng map float Python sang IEEE 754 binary64 | https://docs.python.org/3/tutorial/floatingpoint.html | A | 2026-12-06 | alg10 S1 |
| K2 | `round()` không khắc phục: `round(0.1,1)*3 == round(0.3,1)` False; `round(2.675, 2)` = 2.67, "not a bug" (tie→even cho kiểu built-in) | https://docs.python.org/3/library/functions.html#round ; tutorial (K1) | A | 2026-12-06 | alg10 S3, S1 |
| K3 | `Decimal(float)` chuyển đúng giá trị nhị phân (vd `Decimal(3.14)` = `3.1400000000000001243...`); `Decimal('3.14')` = 3.14; `0.1+0.1+0.1-0.3` bằng đúng 0 trong decimal | https://docs.python.org/3/library/decimal.html | A | 2026-12-06 | alg10 S2 |
| K4 | Docs: decimal "suitable for accounting applications"; mặc định `prec=28`, `ROUND_HALF_EVEN`; `quantize()` làm tròn đến số chữ số cố định, "useful for monetary applications"; chia/nhân không nguyên cần `quantize` | https://docs.python.org/3/library/decimal.html (Decimal FAQ, Context); tutorial (K1) | A | 2026-12-06 | alg10 S2, S1 |
| K5 | Rounding modes: ROUND_CEILING/DOWN/FLOOR/HALF_DOWN/HALF_EVEN/HALF_UP/UP/05UP; `7.325` → HALF_EVEN 7.32, HALF_UP 7.33, DOWN 7.32, UP 7.33 | https://docs.python.org/3/library/decimal.html (Rounding modes); tự chạy E1 | A | 2026-12-06 | alg10 S2, E1 |
| K6 | ISO 4217 List One (công bố 2026-09-17, SIX là maintenance agency): minor units USD 2, EUR 2, VND 0, JPY 0, KWD 3 (BHD 3, CLF 4; 139 mục = 2, 17 = 0, 7 = 3, 2 = 4, 13 "N.A.") | https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml ; https://www.six-group.com/en/products-services/financial-information/data-standards.html | A | 2026-12-06 | alg10 S4, S5 |
| K7 | Tự chạy (Python 3.9.6): `0.1+0.1+0.1` = 0.30000000000000004; 10 lần +0.1 = 0.9999999999999999; 1.000.000 lần +0.10 float = 100000.00000133288 (cent nguyên: 10000000); `Decimal(0.1)` = 0.1000000000000000055511151231257827021181583404541015625; chia 10000 cent cho 3 = [3334, 3333, 3333]; `[33.33]*3` tổng 99.99; tổng float giỏ 5 mục nhỏ = 25.64 (đúng) | `episodes/2026-077-alg10-khong-dung-so-thuc-de-tinh-tien/research/code/money_demo.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg10 E1 |

## Sắc thái và hiểu lầm phổ biến
- Float **không đảm bảo** chính xác, không phải "luôn sai": `sum([0.1]*10) == 1.0` True (docs), tổng nhỏ có thể trông đúng (E1).
- `Decimal(0.1)` ≠ `Decimal("0.1")`; khởi tạo từ chuỗi (hoặc số nguyên).
- Decimal không tự làm tròn về 2 chữ số: chia và nhân phần trăm cần `quantize`.
- Số nguyên cent đúng cho cộng/trừ; chia/phần trăm vẫn cần quy tắc làm tròn và phân bổ phần dư.
- Hệ số 100 không phổ quát: VND/JPY 0, KWD 3 (ISO 4217 List One).
- Làm tròn từng dòng vs trên tổng có thể lệch 1 đơn vị nhỏ nhất (giả định, E1).
- Không có "mặc định banker's rounding" như nguồn: docs gọi `ROUND_HALF_EVEN`.

## Không được nói (không có nguồn)
- Sự cố tài chính thật do float; tên ngân hàng/sản phẩm.
- Quy định pháp luật/kế toán về làm tròn theo nước.
- Văn bản ISO định nghĩa "minor unit" (iso.org 403; chỉ có dữ liệu List One).
- Benchmark Decimal vs float; kiểu tiền Java/C#/SQL.
- Nội dung chi tiết IEEE 754-2019 (paywall; không đọc).
- "Mọi ngôn ngữ đều bị 0.1+0.2" (docs chỉ nói ngôn ngữ dùng float phần cứng).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-077-alg10-khong-dung-so-thuc-de-tinh-tien/research/code/money_demo.py`, `snippet.py`, `output.txt` (Python 3.9.6, macOS arm64, 2026-12-06).
- Liên quan: topic float/IEEE 754 của ALG-01 (`episodes/2026-061-alg01-0-1-cong-0-2/research/`).
