# Sources — 2026-116-exp06-log-debug-lam-day-o-cung

Ngày truy cập tất cả: 2026-12-09. Đã mở và đọc từng trang. Thư viện research chưa có nguồn cho topic này (không có gì để dùng lại).

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Python docs — logging (trang hiển thị bản 3.15.x; cập nhật 2026-12-08) | https://docs.python.org/3/library/logging.html | 2026-12-09 | Bảng level: DEBUG=10 "Detailed information, typically only of interest to a developer trying to diagnose a problem", INFO=20, WARNING=30 (ví dụ "disk space low"), ERROR=40, CRITICAL=50. Root logger mặc định WARNING. `setLevel`: bỏ qua message ít nghiêm trọng hơn level. `Handler.handleError`/`logging.raiseExceptions` (mặc định True): lỗi trong logging được xử lý, "most users will not care about errors in the logging system". |
| S2 | A | Python docs — logging.handlers (RotatingFileHandler, TimedRotatingFileHandler) | https://docs.python.org/3/library/logging.handlers.html | 2026-12-09 | `RotatingFileHandler(filename, mode='a', maxBytes=0, backupCount=0, ...)`: "By default, the file grows indefinitely"; "if either of maxBytes or backupCount is zero, rollover never occurs"; file cũ đổi tên `.1`, `.2`... tới backupCount. `TimedRotatingFileHandler(filename, when='h', interval=1, backupCount=0, ...)`: backupCount khác 0 thì giữ tối đa backupCount file, xoá file cũ nhất. |
| S3 | A | OWASP Logging Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | 2026-12-09 | Dữ liệu "should usually not be recorded directly in the logs": session ID, access token, mật khẩu, PII/dữ liệu cá nhân nhạy cảm, connection string, khoá mã hoá... Mô tả tấn công làm ngập log "to exhaust disk space available for non-logging facets of system functioning"; nên dùng partition riêng cho log; "Ensure failures in the logging processes/systems do not prevent the application from otherwise running". Trang KHÔNG bàn về rotation hay hoạch định dung lượng. |
| S4 | A | Linux man-pages — errno(3) | https://man7.org/linux/man-pages/man3/errno.3.html | 2026-12-09 | ENOSPC: "No space left on device (POSIX.1-2001)". EDQUOT: "Disk quota exceeded". |
| S5 | A | Linux man-pages — write(2) | https://man7.org/linux/man-pages/man2/write.2.html | 2026-12-09 | write lỗi ENOSPC: "The device containing the file referred to by fd has no room for the data." (EDQUOT: quota người dùng cạn). |
| S6 | A | Mô phỏng của tập: `research/code/log_growth_sim.py`, `output.txt` | (local) | 2026-12-09 | Mọi con số trên màn hình (Python 3.9.6, macOS). Là mô phỏng, không phải đo thực. |

Phiên bản: docs Python hiển thị 3.15.x (2026-12-08); code chạy trên Python 3.9.6. `maxBytes`/`backupCount`/`raiseExceptions` là API ổn định lâu năm; nên ghi "theo docs Python" thay vì ghi số phiên bản.

## Không tìm được nguồn (phải bỏ khỏi script)
- Hành vi cụ thể của DB cụ thể (PostgreSQL/MySQL...) khi đĩa đầy: không research, bỏ. Chỉ nói chung "ghi file/ghi dữ liệu có thể lỗi" theo S4/S5.
- "Mặc định logrotate chạy hằng ngày / cấu hình logrotate cụ thể": chưa mở man page logrotate, chỉ được nhắc tên "logrotate" chung chung, không nêu tham số.
- Số liệu thật về tỉ lệ log DEBUG so với INFO, hoặc "bao lâu đầy ổ" ngoài mô phỏng: không có nguồn, chỉ dùng số mô phỏng ghi rõ "mô phỏng/giả định".
- Bất kỳ sự cố thật nào (tên công ty, ngày): không dùng; tập là tình huống giả định.
- Ngưỡng cảnh báo đĩa chuẩn (80%/90%): không có nguồn, bỏ con số; chỉ nói "cảnh báo khi dung lượng sắp hết".
