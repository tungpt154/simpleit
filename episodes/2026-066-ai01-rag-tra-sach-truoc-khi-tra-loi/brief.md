# Brief — RAG là gì? Tra sách trước khi trả lời

- **ID:** 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi
- **Series / tập:** AI-01 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** AI
- **Format:** explainer
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** living-screencast (một ứng dụng chat; nhân vật pixel là phần mềm chạy đi lục tài liệu rồi mới trả lời)
- **Topic trong thư viện research:** rag

## Ý chính (1 câu)
> RAG (retrieval-augmented generation) là truy xuất các đoạn tài liệu liên quan rồi đưa cùng câu hỏi vào mô hình để câu trả lời dựa trên tài liệu đó, thay vì chỉ dựa vào kiến thức đã học khi huấn luyện.

## Khán giả
Dev / sinh viên mới tiếp cận LLM, hay nghe "RAG" nhưng chưa rõ bản chất.

## Ví dụ thực tế mở đầu
Hỏi một mô hình về tài liệu nội bộ của bạn nó bịa; cho nó "tra sách" trước thì khác.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Thuật ngữ RAG xuất phát từ Lewis et al. 2020 (NeurIPS): kết hợp bộ nhớ tham số của mô hình với bộ nhớ ngoài truy xuất được (mở bài báo gốc để trích đúng).
2. Quy trình: truy xuất tài liệu liên quan → ghép vào prompt → mô hình sinh câu trả lời (tài liệu chính thức của nhà cung cấp/giải thích hạng A/B).
3. Lý do dùng: mô hình không biết dữ liệu riêng/mới hơn lúc huấn luyện; RAG bổ sung lúc truy vấn, không cần huấn luyện lại.
4. RAG **không** loại bỏ hoàn toàn bịa đặt: truy xuất kém hoặc mô hình diễn giải sai vẫn cho kết quả sai (nguồn; tập AI-13 sẽ đào sâu).
5. Mô hình/API thay đổi nhanh: không nêu tên sản phẩm, phiên bản, giá, giới hạn ngữ cảnh cụ thể.

## Ngoài phạm vi
Embedding (AI-07), vector DB (AI-08), chunking (AI-14), rerank, đánh giá. Không gọi API LLM.

## Code ví dụ
Python thuần: 4 tài liệu nhỏ, truy xuất theo từ khoá (đếm từ trùng), ghép prompt rồi in ra prompt; ghi rõ "mô phỏng đơn giản, không phải hệ RAG thật".

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Tập này **chưa có** bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
