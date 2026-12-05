# rag_toy.py
Mô phỏng đơn giản, không phải hệ RAG thật: chấm điểm theo số từ trùng, lấy top-1, ghép prompt, in ra. Không gọi LLM/API; tài liệu giả định (không dấu để tránh lỗi tách từ).
- Môi trường: Python 3 (xem dưới), macOS, chỉ thư viện chuẩn (`re`).
- Chạy: `python3 -I rag_toy.py` ; ngày chạy: 2026-11-28 ; output: `output.txt`
- Lưu ý: tài liệu "Mat khau" cũng được 2 điểm chỉ vì trùng "moi", "ngay" — truy xuất từ khoá thô, dễ chọn sai nếu câu hỏi khác (minh hoạ điểm yếu, không phải hệ thật).
Python 3.9.6
