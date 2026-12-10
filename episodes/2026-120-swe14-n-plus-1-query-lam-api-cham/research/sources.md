# Sources — 2026-120-swe14-n-plus-1-query-lam-api-cham

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | SQLAlchemy 2.0 · Relationship Loading Techniques (ORM Querying Guide) | https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html | 2026-12-10 | Gọi tên "N plus one problem"; với N đối tượng được nạp, truy cập thuộc tính lazy-load phát ra N+1 câu SELECT. `selectinload` phát một SELECT dùng IN trên khoá chính của đối tượng cha; `joinedload` nối JOIN vào SELECT gốc. |
| S2 | A | Django (trang docs bản 6.1) · QuerySet API reference · select_related / prefetch_related | https://docs.djangoproject.com/en/stable/ref/models/querysets/#select-related | 2026-12-10 | `select_related` tạo SQL join, lấy đối tượng liên quan trong cùng truy vấn, giới hạn ở quan hệ đơn trị (FK, one-to-one) để tránh kết quả lớn. `prefetch_related` làm một lookup riêng cho mỗi quan hệ, "join" bằng Python, thường dùng toán tử IN; IN lớn có thể có vấn đề hiệu năng riêng ("Always profile"). Ví dụ Pizza: không prefetch thì chạy một truy vấn bảng Topping cho mỗi pizza; `prefetch_related` giảm còn 2 truy vấn. |
| S3 | A | Django · Database access optimization | https://docs.djangoproject.com/en/stable/topics/db/optimization/ | 2026-12-10 | Truy cập DB nhiều lần để lấy các phần của cùng một tập dữ liệu thường kém hiệu quả hơn lấy hết trong một truy vấn; đặc biệt khi truy vấn nằm trong vòng lặp. Nên "profile first": xem mình đang chạy truy vấn nào (`django.db.connection.queries`, django-debug-toolbar, công cụ giám sát DB). |
| S4 | A | Python docs · sqlite3 · Connection.set_trace_callback | https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.set_trace_callback | 2026-12-10 | Callback được gọi cho mỗi câu SQL thực sự được SQLite thực thi; tham số duy nhất là câu lệnh (str). |
| D1 | A (tự chạy) | Demo đếm truy vấn (Python 3.9.6, sqlite3 trong bộ nhớ) | [demo.py](code/demo.py), [output.txt](code/output.txt), [onscreen_pen.py](code/onscreen_pen.py) | 2026-12-10 | N=5: N+1=6, JOIN=1, IN=2; N=20: 21 / 1 / 2; ba cách cho cùng kết quả. Dữ liệu giả định. |

## Không tìm được nguồn / bị bỏ (phải bỏ khỏi script)
- "Mỗi truy vấn tốn một round trip mạng đến DB" làm lý do chậm: các trang đã mở chỉ nói định tính "truy cập nhiều lần kém hiệu quả hơn một lần" (S3) — không có câu về round trip. Script dùng đúng câu của S3, không nói "round trip". Ví dụ sqlite trong bộ nhớ cũng không có mạng, nên demo chỉ đếm truy vấn.
- Mọi số ms/độ trễ/"chậm gấp X lần": không có nguồn, không đưa vào.
- "JOIN luôn nhanh hơn": không nói; S2 nêu đánh đổi (kết quả lớn khi join quan hệ nhiều, IN lớn).
- Lazy loading: chỉ nhắc theo S1 (truy cập thuộc tính kích hoạt truy vấn); không đi sâu.
- Cách `assertNumQueries` trong Django: trang S3 không nhắc, bỏ.
