# Code — log_growth_sim.py (MÔ PHỎNG, không phải đo thực)

- Môi trường: Python 3.9.6, macOS (Darwin 27.2.0), chỉ dùng thư viện chuẩn. Chạy 2026-12-09.
- Chạy: `python3 -I log_growth_sim.py` (đầu ra lưu ở `output.txt`; chạy 2 lần cho cùng md5 = xác định).
- Ghi tối đa ~4 MB vào thư mục tạm (tự xoá). Không làm đầy đĩa thật. Phần ENOSPC dùng "ổ đĩa ảo" (stream giả ném `OSError(errno.ENOSPC)`), không phải ổ thật.
- Mô phỏng: 10.000 request, mỗi request 4 dòng DEBUG + 1 dòng INFO (định dạng giả định, thời gian cố định để kích thước xác định).

## Output chính
| Cấu hình | Kích thước |
|---|---|
| DEBUG, FileHandler (không xoay vòng) | 4.005.046 B, 1 file |
| INFO, FileHandler | 758.890 B (DEBUG ≈ 5,28x INFO) |
| DEBUG, RotatingFileHandler(maxBytes=200000, backupCount=3) | 605.728 B, 4 file (app.log, .1, .2, .3); cận trên lý thuyết 800.000 B |
| Trung bình DEBUG | 400,5 B/request |
| [giả định] 1.000.000 request/ngày, ổ 10 GB | ~400,5 MB/ngày, đầy sau ~25 ngày (số học từ giả định, không phải đo) |
| Ổ ảo 50.000 B | ứng dụng vẫn chạy 10000/10000 request; 48.560 lần "Logging error" ra stderr |

## Lưu ý khi dùng số
- 5,28x và 400,5 B/request chỉ đúng với định dạng dòng log giả định này; đừng nói "DEBUG luôn gấp 5 lần".
- Cận trên Rotating = maxBytes x (backupCount+1) là suy ra từ mô tả docs [S2] (file hiện tại + backupCount file cũ), chạy mô phỏng khớp (605.728 <= 800.000). Một bản ghi lớn hơn maxBytes thì vượt, không thử ở đây.
- Python logging KHÔNG làm ứng dụng sập khi ghi lỗi (xem notes N4).
