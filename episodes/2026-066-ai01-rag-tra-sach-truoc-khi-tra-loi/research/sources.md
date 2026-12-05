# Sources — 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi

Phiên bản phần mềm: không nêu sản phẩm/phiên bản trong video. Code toy: Python 3.9.6 (macOS), chỉ stdlib.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (arXiv 2005.11401; ghi "Accepted at NeurIPS 2020"; trang NeurIPS proceedings cùng tiêu đề) | https://arxiv.org/abs/2005.11401 | 2026-11-28 | RAG = mô hình "combine pre-trained parametric and non-parametric memory for language generation"; bộ nhớ tham số = seq2seq, phi tham số = chỉ mục vector Wikipedia + retriever; "updating their world knowledge ... remain open research problems"; RAG sinh ngôn ngữ "more specific, diverse and factual" hơn baseline chỉ-tham-số (trên thí nghiệm của paper) |
| S2 | A | Amazon SageMaker AI Docs — Retrieval Augmented Generation | https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize-rag.html | 2026-11-28 | Foundation model huấn luyện offline nên không biết dữ liệu tạo sau đó; RAG truy xuất dữ liệu ngoài và "augment your prompts by adding the relevant retrieved data in context"; prompt gốc được nối thêm ngữ cảnh rồi gửi cho model; kho tri thức cập nhật không đồng bộ (không cần huấn luyện lại) |
| S3 | A | LangChain Docs — Build a RAG agent (docs.langchain.com/oss/python/langchain/rag; URL cũ python.langchain.com/docs/tutorials/rag redirect 308) | https://docs.langchain.com/oss/python/langchain/rag | 2026-11-28 | RAG cho LLM "inference-time access" tới dữ liệu riêng/mới; bước Retrieve ("relevant splits are retrieved ... using a Retriever") rồi Generate ("prompt that includes both the question and the retrieved data"); không thể nhét hết tài liệu vào context nên phải chọn đoạn; văn bản truy xuất có thể chứa chỉ thị (prompt injection gián tiếp) |
| S4 | A | Chen et al., "Benchmarking Large Language Models in Retrieval-Augmented Generation" (AAAI 2024; arXiv 2309.01431) | https://arxiv.org/abs/2309.01431 | 2026-11-28 | RAG là phương pháp nhằm giảm hallucination, nhưng 6 LLM được thử còn yếu ở negative rejection, tích hợp thông tin, thông tin sai/ngược sự thật (counterfactual); kết luận "still a long way to go" (trang arXiv ghi accepted AAAI 2024; chưa tự mở bản AAAI) |
| S5 | B | Gao et al., "Retrieval-Augmented Generation for LLMs: A Survey" (arXiv 2312.10997, preprint) | https://arxiv.org/abs/2312.10997 | 2026-11-28 | Bối cảnh: LLM gặp hallucination, kiến thức lỗi thời; RAG là hướng khắc phục có nhiều biến thể (Naive/Advanced/Modular). Chỉ dùng tham khảo, không làm căn cứ cuối |

## Không tìm được nguồn (phải bỏ khỏi script)
- Số liệu "RAG giảm bịa X%": không có số đáng tin chung cho mọi hệ -> không nêu số.
- "RAG rẻ hơn fine-tuning" / "luôn tốt hơn fine-tuning": chưa mở nguồn nào xác nhận -> không nói.
- Ví dụ "mô hình bịa về tài liệu nội bộ" là kịch bản minh hoạ giả định, không có case study công khai cụ thể được mở -> ghi rõ "ví dụ giả định".
