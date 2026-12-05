# retry_sim.py — mô phỏng retry storm (MÔ PHỎNG, không phải đo thực)

- Môi trường: Python 3.9.6 (macOS, Darwin), chỉ dùng thư viện chuẩn (`math`, `random`, `sys`). Chạy ngày 2026-11-28.
- Chạy: `python3 -I retry_sim.py > output.txt` ; biến thể: `python3 -I retry_sim.py graceful > output_graceful.txt`.
- Xác định: `random.Random(42)`; chạy lại cho output giống hệt (đã diff).

## Mô hình (giả định, phải nói rõ là "mô phỏng")
- 100 client, mỗi client gửi 1 yêu cầu mới/giây -> tải bình thường 100 req/s.
- Dịch vụ lỗi hoàn toàn giây 10..14 (T = 5 s).
- Khi khoẻ: xử lý tối đa 150 req/s. Quá tải (>150): chỉ còn 40 req/s thành công (giả định "thất bại tốn tài nguyên", cùng ý tưởng ví dụ ở Bronson et al. 2021 §2.1). Biến thể `graceful`: quá tải vẫn xử lý 150 req/s (không sụp goodput).
- Bước 1 giây, retry sớm nhất sau 1 s. Backoff: 2, 4, 8 s (trần 8); jitter = đều ngẫu nhiên trong [0, mức backoff], làm tròn, tối thiểu 1 s. Ngân sách: +0,1 token mỗi yêu cầu mới, trần 10, mỗi retry tốn 1 token.
- Chính sách: A retry ngay vô hạn; B retry ngay tối đa 3; C 3 lần + backoff không jitter; D 3 lần + backoff + jitter; E = D + ngân sách retry.

## Kết quả chính (output.txt, mô hình quá tải làm sụp goodput)
| Chính sách | Đỉnh tải | Tải giây 44 | Về bình thường? |
|---|---|---|---|
| A ngay, vô hạn | 2340 req/s (23,4x) | 2340 | Không, tăng mãi |
| B ngay, tối đa 3 | 400 (4,0x) | 335 | Không (kẹt ~3,3x) |
| C backoff, không jitter | 348 (3,5x) | 328 | Không |
| D backoff + jitter | 357 (3,6x) | 323 | Không |
| E D + ngân sách | 112 (1,1x) | 100 | Có, 1 s sau khi khoẻ lại |

Biến thể `graceful` (output_graceful.txt): tất cả đều về 100 req/s; đỉnh A 600 (6,0x), B 400, C 300, D 316, E 112; thời gian về bình thường A/D 10 s, B 4 s, C 12 s, E 1 s.

## Lưu ý khi dùng số
- Số cụ thể (100, 150, 40, 5 s) là tham số tự chọn; kết luận định tính (nhân tải (k+1) lần khi outage; retry có thể giữ tải cao sau khi dịch vụ đã khoẻ) mới là điều mô phỏng minh hoạ.
- Mô phỏng KHÔNG cho thấy jitter giảm đỉnh tải (D đỉnh 357 > C 348). Không dùng nó để "chứng minh" jitter; lợi ích của jitter dựa vào nguồn S1/S2/S3.
- "Về bình thường" = từ giây đó trở đi tải <= 1,1 x 100 req/s đến hết mô phỏng.
