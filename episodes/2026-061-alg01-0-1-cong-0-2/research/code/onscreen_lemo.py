# Chuỗi trên màn hình của phim Lemo (video/film.js) — tính bằng máy, film.js chép lại; chạy để kiểm.
import struct
from decimal import Decimal
from fractions import Fraction
bits = format(struct.unpack('>Q', struct.pack('>d', 0.1))[0], '064b')       # 64 bit của 0.1 (binary64)
exact = str(Decimal(0.1))                                                    # giá trị thật đang lưu
# khai triển nhị phân của 1/10 (chia dài, không làm tròn)
f, digits = Fraction(1, 10), ''
for _ in range(17):
    f *= 2; d = int(f); digits += str(d); f -= d
print('bits64  ', bits, len(bits))
print('exact   ', exact, len(exact))
print('1/10 b2 ', '0.' + digits)
print('repr    ', repr(Decimal(0.1)))
print('node    ', 'node -e: see output.txt (0.30000000000000004 false)')
assert len(bits) == 64 and bits == '0011111110111001100110011001100110011001100110011001100110011010'
assert exact == '0.1000000000000000055511151231257827021181583404541015625'
assert digits.startswith('00011001100110011')
