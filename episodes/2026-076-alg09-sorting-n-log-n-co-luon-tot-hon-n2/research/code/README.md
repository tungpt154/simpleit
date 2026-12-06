# research/code - ALG-09

| File | Noi dung |
|---|---|
| `onscreen_alg09.py` | `SNIPPET` (insertion sort 11 dong, ASCII, <= 27 ky tu/dong, `exec` that, tra ve so phep so sanh) + merge sort top-down, binary insertion sort, va `sorted()` cua Python (dem so lan `__lt__` bang lop boc `Cnt`). Moi so cua video do file nay tinh va `assert`. |
| `output.txt` | Output that. |

Dinh nghia "phep so sanh": moi lan hoi `a < b` (hoac `<=` trong insertion) giua hai phan tu = 1.
Khong do giay. Du lieu: `random` (seed co dinh), `sorted`, `reversed`, `nearly` (n//100 cap ke nhau bi doi cho, it nhat 1), va muc E (dung 1 cap doi cho o n = 1000).

Moi truong: Python 3.9.6 (CPython), macOS arm64, chi thu vien chuan, ngay 2026-12-06.
LUU Y: `sorted()` o 3.9.6 la Timsort theo schema minrun CU; CPython main (2025+) doi cach chon minrun (listsort.txt). So `sorted()` chi la tham khao, khong ghi la "Timsort hien tai".

Chay lai: `python3 onscreen_alg09.py > output.txt` (xac dinh, vai giay).
Kiem ASCII: `LC_ALL=C grep -n '[^ -~]' onscreen_alg09.py` khong tra dong nao.
