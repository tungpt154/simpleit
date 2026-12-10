# Script (vi) — N+1 query âm thầm làm API chậm

- **ID:** 2026-120-swe14-n-plus-1-query-lam-api-cham
- **Phiên bản:** v1
- **Số từ (VO):** 252 → **Ước lượng:** ~80s (kiểm lại bằng TTS thử sau fact-check)
- **Ý chính:** lấy N bản ghi bằng 1 truy vấn rồi chạy thêm 1 truy vấn cho mỗi bản ghi thì ra N+1 truy vấn; có thể giảm bằng JOIN hoặc truy vấn theo lô (IN).

## Phương án hook
1. "API trả về 5 bài viết kèm tên tác giả. Bạn đoán code ngây thơ chạy bao nhiêu truy vấn? Trong ví dụ giả định này là 6."
2. "Danh sách có 20 bài thì 21 truy vấn. Đây là N+1."
3. "Code chạy đúng mà lại âm thầm gọi database cả chục lần."
**Chọn:** #1 — hiện đủ số liệu ngay khung đầu (5 bài, 6 truy vấn), được demo D1 chứng minh.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | API trả về 5 bài viết, mỗi bài kèm tên tác giả. Trong ví dụ giả định này, code ngây thơ sẽ chạy bao nhiêu truy vấn? Câu trả lời là 6. | Ví dụ giả định · 5 bài viết + tác giả / 1 + 5 = 6 truy vấn | Sáu nét bút: 1 nét danh sách, 5 nét con | ASSUMPTION · D1 |
| 2 | 8–22s | Trước hết, một truy vấn lấy danh sách 5 bài. Sau đó, với mỗi bài, code lại hỏi database tên tác giả. Tổng cộng là 1 cộng 5, tức 6 truy vấn. | vòng lặp for + SELECT name FROM authors WHERE id = ? (6 câu SQL thật, từ onscreen_pen.py) | Từng nét con vẽ khi vòng lặp chạy | FACT · D1 |
| 3 | 22–34s | Đây là N+1 query. Lấy N bản ghi bằng 1 truy vấn, rồi mỗi bản ghi thêm 1 truy vấn nữa, tổng là N+1. Tài liệu SQLAlchemy mô tả đúng như vậy. | N bản ghi → N+1 truy vấn / 5 bài → 6 · 20 bài → 21 | Số nét tăng theo N | FACT · S1 · D1 |
| 4 | 34–46s | Vì sao đáng ngại? Danh sách dài ra thì số truy vấn tăng theo. Tài liệu Django nói, truy cập database nhiều lần cho cùng một tập dữ liệu thường kém hiệu quả hơn lấy một lần, nhất là trong vòng lặp. | Số truy vấn tăng theo N / Không đo thời gian ở video này | Hai cột nét: 5 bài và 20 bài | FACT · S3 · D1 |
| 5 | 46–62s | Cách giảm thứ nhất là JOIN. Gộp bảng tác giả vào cùng truy vấn, chỉ còn 1 truy vấn. Cách thứ hai là truy vấn theo lô: 1 truy vấn lấy bài viết, 1 truy vấn dùng IN lấy các tác giả cần thiết, tổng là 2. | JOIN: 1 truy vấn / IN: 2 truy vấn / cùng kết quả (assert trong demo) | 6 nét còn 1 nét; rồi 2 nét | FACT · S1 · S2 · D1 |
| 6 | 62–74s | Django có select_related cho JOIN và prefetch_related cho IN. SQLAlchemy có joinedload và selectinload. Đổi lại, JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra, và IN quá dài cũng có thể gây vấn đề riêng. Hãy profile trước khi chọn. | select_related · prefetch_related / joinedload · selectinload / Có đánh đổi: profile trước | Bảng tên hàm hai ORM | FACT · S1 · S2 |
| 7 | 74–82s | Làm sao phát hiện? Theo mình, nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu. Trong ví dụ này, sqlite3 có set_trace_callback để đếm từng câu SQL. | Theo mình: đếm truy vấn mỗi lần xử lý / set_trace_callback | Bộ đếm nét | OPINION (cách dùng) · FACT · S3 · S4 |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

## VO liền mạch (để đếm từ)
API trả về 5 bài viết, mỗi bài kèm tên tác giả. Trong ví dụ giả định này, code ngây thơ sẽ chạy bao nhiêu truy vấn? Câu trả lời là 6. Trước hết, một truy vấn lấy danh sách 5 bài. Sau đó, với mỗi bài, code lại hỏi database tên tác giả. Tổng cộng là 1 cộng 5, tức 6 truy vấn. Đây là N+1 query. Lấy N bản ghi bằng 1 truy vấn, rồi mỗi bản ghi thêm 1 truy vấn nữa, tổng là N+1. Tài liệu SQLAlchemy mô tả đúng như vậy. Vì sao đáng ngại? Danh sách dài ra thì số truy vấn tăng theo. Tài liệu Django nói, truy cập database nhiều lần cho cùng một tập dữ liệu thường kém hiệu quả hơn lấy một lần, nhất là trong vòng lặp. Cách giảm thứ nhất là JOIN. Gộp bảng tác giả vào cùng truy vấn, chỉ còn 1 truy vấn. Cách thứ hai là truy vấn theo lô: 1 truy vấn lấy bài viết, 1 truy vấn dùng IN lấy các tác giả cần thiết, tổng là 2. Django có select_related cho JOIN và prefetch_related cho IN. SQLAlchemy có joinedload và selectinload. Đổi lại, JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra, và IN quá dài cũng có thể gây vấn đề riêng. Hãy profile trước khi chọn. Làm sao phát hiện? Theo mình, nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu. Trong ví dụ này, sqlite3 có set_trace_callback để đếm từng câu SQL.

## Code trên màn hình
Sinh bởi `research/code/onscreen_pen.py` (không gõ tay): 6 câu SELECT thật của N+1; bảng `N+1: 6 / JOIN: 1 / IN: 2`; `5 bài -> 6 truy vấn | 20 bài -> 21 truy vấn`. Mã nguồn đầy đủ: `research/code/demo.py`.

## Takeaway (1 câu)
Lấy danh sách rồi truy vấn thêm cho từng dòng thì ra N+1; gộp bằng JOIN hoặc theo lô bằng IN, và đếm truy vấn để thấy.

## Ghi chú cho fact-checker
- Đã đơn giản hoá: "Django nói…" là diễn giải câu của S3 ("less efficient"), không có "round trip" hay số liệu.
- Câu 1 "6 truy vấn" đúng theo D1 với dữ liệu giả định; "N+1" ở ý 3 là cơ chế lazy-load theo S1, demo dùng vòng lặp SQL thuần cùng cơ chế.
- "JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra" diễn giải S2 (select_related tránh tập kết quả lớn khi join quan hệ "many"); chấp nhận được nhưng nên kiểm câu.
- Câu 7 là OPINION về cách dùng; S3 chỉ nói nên xem truy vấn, không nói "mỗi yêu cầu".
- Chưa đo độ dài VO thực bằng TTS.
