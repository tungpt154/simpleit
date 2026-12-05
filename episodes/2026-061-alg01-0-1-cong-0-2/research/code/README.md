# research/code — ALG-01

| File | Nội dung |
|---|---|
| `float_demo.py` | Demo đầy đủ: `0.1 + 0.2`, `== 0.3`, `Decimal(0.1)`, `Decimal` từ float vs từ chuỗi, `math.isclose` (cả trường hợp gần 0), `Fraction`, sắc thái `round()`, `hex()`/`as_integer_ratio()`, khai triển nhị phân của 1/10 **tính bằng chia dài** (không gõ tay) và chứng minh chu kỳ `0011`. Cuối file có `assert` tự kiểm. |
| `snippet.py` | Bản đề xuất đưa lên màn hình (5 dòng code + 2 dòng import, chỉ ASCII). |
| `output.txt` | Output thật của cả hai file + kiểm tra chéo bằng Node.js. |

## Môi trường chạy
- Ngày chạy: 2026-11-28
- Python 3.9.6 (`/usr/bin/python3`, CPython), macOS 27.2.1 (build 26B131), arm64
- `sys.float_info`: `mant_dig=53`, `radix=2`, `dig=15`, `epsilon=2.220446049250313e-16`
- Node.js v25.6.0 (chỉ để kiểm chéo khẳng định 5: JavaScript `Number` cũng cho `0.30000000000000004`)

## Chạy lại
```
python3 float_demo.py
python3 snippet.py
node -e 'console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3)'
```
Kết quả không phụ thuộc phiên bản Python 3.x trên máy dùng IEEE 754 binary64 (repr ngắn nhất có từ Python 3.1 — nguồn S1). Docs tham chiếu là bản 3.15.2; máy chạy 3.9.6; các API dùng ở đây (`math.isclose` từ 3.5, `Decimal`, `Fraction`, `float.hex`, `as_integer_ratio`) đều có ở 3.9.

Kiểm tra ASCII: `LC_ALL=C grep -n '[^ -~]' float_demo.py snippet.py` không trả về dòng nào.
