# Notes — RAG là gì? (AI-01)

## Khẳng định đã có nguồn
1. **Gốc thuật ngữ**: Lewis et al. (NeurIPS 2020) định nghĩa RAG là mô hình "kết hợp bộ nhớ tham số (đã học sẵn) và bộ nhớ phi tham số" khi sinh văn bản. Trong paper: tham số = seq2seq tiền huấn luyện; phi tham số = chỉ mục vector của Wikipedia, truy cập bằng retriever. [S1]
   - Sắc thái: paper gốc fine-tune cả hệ (retriever + generator); ngày nay "RAG" thường dùng rộng hơn: đưa đoạn truy xuất vào prompt của mô hình có sẵn. Nói "từ ý tưởng của paper này", đừng nói mọi hệ RAG hiện nay làm đúng như paper.
2. **Quy trình 3 bước**: truy xuất đoạn liên quan -> ghép vào prompt cùng câu hỏi -> mô hình sinh câu trả lời. [S2][S3]
3. **Vì sao**: mô hình huấn luyện offline nên không biết dữ liệu tạo sau đó, và không biết dữ liệu riêng/chuyên ngành [S2][S3]; RAG bổ sung ở lúc truy vấn, kho tri thức có thể cập nhật độc lập [S2]. "Không cần huấn luyện lại" là suy ra từ S2 (cập nhật kho, không đụng model) — nói "không cần huấn luyện lại để thêm tài liệu".
4. **Không loại bỏ bịa đặt**: S4 cho thấy mô hình dùng RAG vẫn yếu ở việc từ chối khi tài liệu không có đáp án, tích hợp nhiều đoạn, và bị thông tin sai đánh lừa. S3: nội dung truy xuất có thể chứa chỉ thị độc hại, không có cách chặn hoàn toàn. Nói: "giảm bịa, không triệt tiêu" (S1 chỉ nói "factual hơn baseline" trong thí nghiệm của họ; S4 nêu RAG nhằm giảm hallucination). Mức nguồn A (peer-reviewed AAAI theo trang arXiv; chưa mở bản AAAI -> fact-checker nên xác nhận).
5. Giới hạn: không thể nhét hết tài liệu vào prompt nên phải chọn đoạn liên quan [S3] (đây là lý do cần bước truy xuất).

## Ví dụ mở đầu
Giả định (không phải case study thật): hỏi chatbot "công ty cho nghỉ phép mấy ngày?" -> mô hình chưa thấy tài liệu nội bộ nên có thể đoán; đưa đúng đoạn quy định vào prompt thì trả lời dựa trên đó. Phải gắn nhãn "ví dụ giả định" trên hình. Code toy dùng đúng kịch bản này (số 12 ngày là dữ liệu bịa cho demo).

## Code
`research/code/rag_toy.py` (+ output.txt, README.md). Chấm điểm = số từ trùng, top-1, in prompt. Chạy Python 3.9.6, 2026-11-28. Trên hình ghi "Mô phỏng đơn giản, không phải hệ RAG thật". Tài liệu viết không dấu trong code vì tách từ bằng regex; nếu muốn hiển thị có dấu trên màn hình, chỉ là trình bày — hoặc đổi code sang chuỗi có dấu (re `\w` với Unicode vẫn chạy được; cần chạy lại).

## Hiểu lầm phổ biến / sắc thái
- "RAG = fine-tuning": sai. Fine-tuning đổi trọng số mô hình; RAG đưa tài liệu vào prompt lúc hỏi, trọng số giữ nguyên (trong cách dùng phổ biến; paper gốc có fine-tune hệ của họ nên tránh nói "RAG không bao giờ huấn luyện"). [S1][S2]
- "RAG = vector DB / embedding": truy xuất có thể dùng từ khoá (như toy), vector hay kết hợp; S2 minh hoạ bằng embedding nhưng định nghĩa RAG là truy xuất + sinh [S1]. Embedding/vector DB là tập AI-07/08.
- "Có RAG là hết bịa": sai [S4]; chất lượng truy xuất kém hoặc mô hình diễn giải sai vẫn cho kết quả sai. Chi tiết để AI-13.
- "Nhét hết tài liệu vào prompt cho xong": không đủ chỗ, phải chọn [S3].
- Truy xuất sai đoạn -> mô hình trả lời sai một cách tự tin (suy ra từ S4 + toy; đánh dấu là diễn giải).

## OPINION / không phải sự thật
- Mọi nhận định "RAG dễ dùng", "nên dùng RAG trước khi fine-tune" nếu scriptwriter muốn thêm => [OPINION], không có nguồn.
- Ẩn dụ "tra sách trước khi trả lời" là ẩn dụ, không phải mô tả kỹ thuật; hợp lệ nhưng nhắc "mô hình không thật sự 'đọc hiểu' như người" nếu mở rộng (không nguồn, tránh).

## Không được nêu
Tên sản phẩm/phiên bản/giá/giới hạn context. (S2/S3 chỉ là nguồn, không nêu trên hình tên vendor trừ khi cần ghi nguồn.)

## Gợi ý chữ trên hình (≤ 27 ký tự/dòng, đã đếm)
- "RAG = tra tài liệu rồi mới trả lời" -> tách: "RAG: tra tài liệu trước" (22) / "rồi mới trả lời" (15)
- "1. Truy xuất đoạn liên quan" (27)
- "2. Ghép vào prompt" (18)
- "3. Mô hình trả lời" (18)
- "Ví dụ giả định" (14)
- "Mô phỏng đơn giản," (18) / "không phải hệ RAG thật" (22)
- "Giảm bịa, không hết bịa" (23)
- "Truy xuất sai → trả lời sai" (27)
- "RAG ≠ fine-tuning" (17)
