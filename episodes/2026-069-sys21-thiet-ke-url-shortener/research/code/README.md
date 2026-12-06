# Code SYS-21 — base62, bảng 62^n, va chạm hash cắt ngắn

- File: `url_shortener_math.py` (chỉ thư viện chuẩn). Chạy: `python3 -I url_shortener_math.py` (~33 s). Output lưu ở `output.txt`.
- Môi trường: Python 3.9.6, macOS (Darwin, arm64), chạy ngày 2026-12-06. Không có phụ thuộc ngoài.
- Alphabet (quy ước, không phải chuẩn): `0-9`, `a-z`, `A-Z`. Thứ tự khác sẽ cho chuỗi khác với cùng số.
- Hash: SHA-256 của URL giả định `https://example.com/p/<salt>/<k>`, lấy phần dư mod 62^n (tương đương "cắt" n ký tự base62 với phân bố đều). Seed 2026 (+n); số lần chạy: n=4:200, n=5:100, n=6:20.
- Số đo va chạm là mô phỏng của chính repo, không phải số của dịch vụ nào. Dùng trên màn hình phải ghi "mô phỏng, seed 2026".
- Lưu ý: trình tự xuất hiện va chạm phụ thuộc salt sinh từ seed; chạy lại cùng Python/seed cho cùng kết quả, Python khác phiên bản có thể khác `random` nên số liệu có thể lệch chút (assert dùng ngưỡng).
