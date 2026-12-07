# Code SEC-02 — demo toy XSS (giáo dục/phòng thủ)
- Chạy: `python3 -I demo.py` (output lưu ở `output.txt`)
- Python: 3.9.6 (macOS, Darwin); chỉ thư viện chuẩn (`html`, `html.parser`). `html.escape` có từ Python 3.2.
- Ngày chạy: 2026-12-07
- Chỉ in chuỗi HTML ra terminal; dùng `html.parser` để chứng minh bằng assert rằng bản SAI sinh thẻ `<b>`/`<script>`, bản ĐÚNG chỉ còn là text. Không trình duyệt, không mạng, không payload đánh cắp. Chuỗi vào là ví dụ giả định sách giáo khoa.
- Mục [4] chỉ minh hoạ ngữ cảnh: escape cho HTML body không đủ nếu đặt giá trị vào thuộc tính không có dấu nháy (dùng thuộc tính vô hại `data-extra`).
- Giới hạn: `html.parser` của Python không phải trình duyệt; kết luận "trình duyệt sẽ coi là thẻ" dựa trên [S1][S2], không phải chạy thật trên trình duyệt.
