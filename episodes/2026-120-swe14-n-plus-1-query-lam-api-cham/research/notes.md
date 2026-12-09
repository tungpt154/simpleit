# Notes — SWE-14 N+1 query

## Khẳng định có nguồn
1. N+1: lấy danh sách N bản ghi bằng 1 truy vấn, rồi mỗi bản ghi chạm quan hệ lại phát thêm 1 truy vấn -> N+1 câu SELECT tổng cộng. [S1] (SQLAlchemy mô tả đúng cơ chế với lazy load; tên gọi "N plus one problem" có trong tài liệu.) Ví dụ Django tương tự: mỗi pizza gọi `toppings.all()` thì một truy vấn cho mỗi pizza. [S2]
2. Số truy vấn tăng theo N (6 với 5 bài, 21 với 20 bài, ví dụ giả định). [D1]
3. Vì sao chậm (định tính): truy cập DB nhiều lần cho một tập dữ liệu thường kém hiệu quả hơn một truy vấn, nhất là trong vòng lặp. [S3] Không số liệu.
4. Cách giảm: JOIN (Django `select_related`, SQLAlchemy `joinedload`) lấy dữ liệu liên quan trong cùng truy vấn [S1][S2]; truy vấn theo lô bằng IN (Django `prefetch_related`, SQLAlchemy `selectinload`) [S1][S2]. Demo: JOIN 1 truy vấn, IN 2 truy vấn, cùng kết quả. [D1]
5. Đánh đổi (sắc thái): `select_related` giới hạn ở quan hệ đơn trị để tránh tập kết quả lớn; IN rất dài có thể gây vấn đề riêng; "Always profile". [S2]
6. Phát hiện: xem/đếm các truy vấn thực sự chạy cho mỗi lần xử lý; Django khuyên xem truy vấn qua `connection.queries`, debug toolbar hoặc công cụ giám sát DB [S3]. Demo dùng `set_trace_callback` của sqlite3 để đếm câu SQL thật [S4][D1]. (Gắn vào "mỗi request" là cách dùng, không phải câu nguồn nói; script nói "mỗi lần xử lý" như gợi ý, gắn nhãn OPINION.)

## Hiểu lầm / sắc thái
- Không phải ORM nào cũng lazy mặc định; N+1 cũng xảy ra với SQL thuần trong vòng lặp (demo).
- Demo sqlite trong bộ nhớ: không đo thời gian; chỉ chứng minh số truy vấn.
- Số truy vấn của IN = 2 vì cả danh sách tác giả được lấy một lần; số tác giả khác nhau chỉ làm IN dài hơn.

## Ví dụ mở đầu
Giả định (không case study công khai): 5 bài viết, mỗi bài kèm tên tác giả -> 6 truy vấn.
