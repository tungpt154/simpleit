# Code — mô phỏng so sánh cách phát hành (EXP-04)

**Đây là MÔ PHỎNG với tham số giả định. Không phải số đo thực, không phải thống kê ngành.** Mọi số trên màn hình lấy từ `output.txt` và ghi "mô phỏng".

## Môi trường
- Python 3.9.6 (macOS, `/usr/bin/python3` của Xcode), chỉ thư viện chuẩn (`math`, `random`, `statistics`, `bisect`).
- Chạy: `python3 deploy_sim.py > output.txt` (~15 giây). Hạt giống cố định `100..119` (20 lần chạy, lấy trung bình). Chạy lại hai lần cho output giống hệt (đã kiểm: `diff` rỗng). Chạy 2026-12-09.

## Ba quy trình
- **A**: phát hành 100% ngay, không rollback; sau khi phát hiện phải sửa tiến lên mất 240 phút (giả định).
- **A2**: phát hành 100% ngay, có rollback đã thử: 10 phút sau khi phát hiện (giả định).
- **B**: 5% -> 25% -> 100%, mỗi bước theo dõi 10 phút, tự rollback (10 phút) nếu tỉ lệ lỗi bản mới > 1% (cần >= 100 request mới kết luận). Nếu lỗi qua được kiểm tra thì chỉ còn phát hiện qua `detect` như A2.

`detect` (30 hoặc 180 phút) = thời gian để người/giám sát nhận ra lỗi khi không có kiểm tra tự động (tượng trưng cho đội đủ người và đội ít người trực). Giả định, không đo.

## Kết quả chính (trung bình 20 lần; 20.000 người dùng; "người bị ảnh hưởng" = người gặp >= 1 request lỗi)
| bug (% request lỗi) | detect | A | A2 | B |
|---|---|---|---|---|
| 30% | 30 ph | 19.660 (98,3%) | 9.057 (45,3%) | 257 (1,3%) |
| 30% | 180 ph | 19.966 (99,8%) | 18.854 (94,3%) | 257 (1,3%) |
| 5% | 30 ph | 9.822 (49,1%) | 1.897 (9,5%) | 47 (0,2%) |
| 5% | 180 ph | 13.001 (65,0%) | 7.569 (37,8%) | 47 (0,2%) |
| 0,3% | 30 ph | 796 (4,0%) | 120 (0,6%) | 67 (0,3%) |
| 0,3% | 180 ph | 1.226 (6,1%) | 561 (2,8%) | 511 (2,6%) |

## Điều mô phỏng cho thấy (và không cho thấy)
- Có rollback đã thử (A2) và/hoặc triển khai dần có kiểm tra (B) giảm số người bị ảnh hưởng so với A, trong **các tham số giả định này**.
- Khi phát hiện chậm (180 phút), chỉ có kiểm tra tự động theo từng bước (B) giữ nguyên kết quả; A2 xấu đi nhiều. Đây là ý "ít người trực".
- Lỗi hiếm (0,3%, dưới ngưỡng 1%) **lọt qua** các bước của B; với detect=180 B gần như bằng A2 (511 vs 561 người). Canary không phải bảo đảm bắt được mọi lỗi (khớp S1: canary phải đủ lớn/đủ lâu).
- Mô phỏng **không** mô hình hoá migration không đảo ngược: nếu dữ liệu đã bị ghi theo schema mới thì rollback (A2) không còn là 10 phút. Ý đó lấy từ S4, không từ mô phỏng.
- Không có ngày trong tuần trong mô phỏng; thứ Sáu chỉ xuất hiện qua `detect` dài (ít người trực), là giả định.
