# research/code — ALG-17

| File | Nội dung |
|---|---|
| `btree_levels.py` | Tính số tầng tối thiểu của cây cân bằng đầy với fan-out giả định (2, 100, 500, 512) cho N = 1.000 / 1.000.000 / 1.000.000.000; có `assert`. **Mọi fan-out là giả định**, không phải số của sản phẩm nào. Cây thật không đầy (InnoDB: trang 1/2 đến 15/16 đầy, nguồn S3), nên tầng thực có thể nhiều hơn. |
| `output.txt` | Output thật. |

**Mô hình:** số tầng h nhỏ nhất thoả F^h >= N, coi F^h là sức chứa xấp xỉ của cây đầy lý tưởng (F = số nhánh tối đa mỗi nút). Đếm chặt (mỗi nút tối đa F-1 khoá) thì đúng N = 1.000.000 với F = 100 cần 4 tầng, vì 100^3 - 1 = 999.999; vì vậy script nói "cỡ 1 triệu" và "mô hình", không nói chính xác.

Môi trường: Python 3.9.6 (`/usr/bin/python3`), macOS arm64, 2026-12-06. Chạy: `python3 -I btree_levels.py`.
