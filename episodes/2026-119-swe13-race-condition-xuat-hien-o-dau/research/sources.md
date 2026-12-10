# Sources — 2026-119-swe13-race-condition-xuat-hien-o-dau

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | MITRE CWE-362: Concurrent Execution using Shared Resource with Improper Synchronization | https://cwe.mitre.org/data/definitions/362.html | 2026-12-10 | Mô tả: mã cần truy cập tạm thời độc quyền vào tài nguyên dùng chung, nhưng có khoảng thời gian (timing window) mà đoạn mã khác chạy đồng thời sửa được tài nguyên đó. Có TOCTOU là mục con (CWE-367). Giảm thiểu: "Minimize the usage of shared resources". Kiểm thử hộp đen có thể bỏ sót race có khung thời gian rất hẹp. |
| S2 | A | Python FAQ · What kinds of global value mutation are thread-safe? | https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe | 2026-12-10 | GIL: chỉ một luồng chạy trong PVM tại một thời điểm; Python chỉ chuyển luồng giữa các lệnh bytecode; `i = i+1` và `D[x] = D[x] + 1` nằm trong danh sách KHÔNG nguyên tử; "When in doubt, use a mutex!". Trang không có ví dụ `n += 1`. |
| S3 | A | Python docs · threading, Lock objects (trang hiển thị 3.15.3) | https://docs.python.org/3/library/threading.html#lock-objects | 2026-12-10 | Khi một luồng đã acquire khoá, các lần acquire sau bị chặn đến khi release; Lock hỗ trợ `with`. |
| S4 | A | PostgreSQL docs · 13.2 Transaction Isolation, Read Committed (trang hiển thị bản 19) | https://www.postgresql.org/docs/current/transaction-iso.html | 2026-12-10 | Ở Read Committed, UPDATE gặp hàng đã bị transaction đồng thời khác cập nhật thì chờ transaction đó commit/rollback; nếu commit thì áp dụng lên phiên bản mới của hàng sau khi đánh giá lại WHERE. |
| D1 | A (tự chạy) | Mô phỏng hai luồng đọc-cộng-ghi | [demo.py](code/demo.py), [verify.py](code/verify.py), [output.txt](code/output.txt) | 2026-12-10 | Lịch `ABAABB` cho 1 thay vì 2; cùng lịch có `threading.Lock` cho 2; hai luồng thật có Lock cho 2000. Python 3.9.6. |
| D2 | A (tự chạy, cục bộ) | `dis` của `c += 1` | [bytecode_py39.txt](code/bytecode_py39.txt) | 2026-12-10 | Trên Python 3.9.6: LOAD, INPLACE_ADD, STORE là các lệnh riêng. Theo phiên bản, KHÔNG dùng làm khẳng định chung trong video. |

## Không tìm được nguồn (phải bỏ khỏi script)
- Rằng `counter += 1` (dạng `+=`) không nguyên tử: S2 chỉ liệt kê `i = i+1`. Script dùng dạng `counter = counter + 1`, không nói về `+=`.
- Tần suất / xác suất race xảy ra, hay "ở Python 3.x race này tái hiện được ổn định": không có nguồn, bỏ. Video nói rõ là mô phỏng thứ tự.
- Khẳng định "SELECT rồi UPDATE tách rời trong DB sẽ mất cập nhật" như một sự thật của PostgreSQL: không có nguồn đã mở; chỉ nói như lời khuyên [OPINION] và ví dụ giả định, không như FACT.
- Khẳng định "thao tác nguyên tử" cho `+=` bằng `itertools.count` hay thư viện khác: chưa kiểm, bỏ.
- Số liệu, vụ sự cố thực tế (postmortem): chưa mở được nguồn phù hợp, không dùng case study thật; mở bằng ví dụ giả định.
