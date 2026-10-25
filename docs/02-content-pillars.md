# 02 — Chủ đề & định dạng

## Pillars

| Mã | Pillar | Góc tiếp cận | Ví dụ ý tưởng |
|---|---|---|---|
| `ALG` | Thuật toán & Lập trình | Trực quan hoá từng bước, so sánh trước/sau | Binary search tìm bug bằng `git bisect`; vì sao `0.1 + 0.2 != 0.3` |
| `SWE` | Phần mềm & Engineering | Thực hành tốt, code review, testing | Test flaky đến từ đâu; vì sao nên viết commit message tốt |
| `IT` | Công nghệ thông tin | Hệ thống chạy thế nào bên dưới | Gõ URL rồi Enter thì chuyện gì xảy ra; DNS hoạt động ra sao |
| `SYS` | System design & trade-off | Bài toán → các lựa chọn → đánh đổi | Cache-aside vs write-through; khi nào **không** nên tách microservice |
| `SEC` | An ninh mạng & bảo mật | Cơ chế lỗi + cách phòng thủ | SQL injection và prepared statement; vì sao không tự viết thuật toán mã hoá |
| `EXP` | Kinh nghiệm thực tế | Câu chuyện ẩn danh → bài học | Sự cố do thiếu timeout; bài học từ một đợt migration |
| `AI` | AI & ứng dụng thực tế | Dùng được ngay, nêu giới hạn | RAG là gì bằng ví dụ thư viện; khi nào LLM *không* nên dùng |

## Định dạng (formats)

| Format | Độ dài gợi ý | Cấu trúc |
|---|---|---|
| **Explainer** | 45–75s | Hook → vấn đề → giải thích bằng hình → ví dụ → takeaway |
| **Myth vs Fact** | 30–45s | Niềm tin phổ biến → sự thật có nguồn → hệ quả thực tế |
| **Trade-off** | 60–90s | Bài toán → A vs B → khi nào chọn A / B → quan điểm (đánh dấu) |
| **Code in 60s** | 45–60s | Đoạn code có bug/khó hiểu → phân tích → bản sửa |
| **Incident story** | 60–90s | Bối cảnh (ẩn danh) → sự cố → nguyên nhân gốc → bài học |
| **Interview Q** | 30–60s | Câu hỏi → cách nghĩ → đáp án → lỗi hay gặp |
| **Series** | n × 45–60s | Một chủ đề lớn chia nhỏ, mỗi tập tự đứng được |

## Gắn nhãn

Trong `brief.md` của mỗi tập: `pillar`, `format`, `level` (`beginner` / `intermediate` / `advanced`), `languages` (`vi`, `en`).

## Nguồn ý tưởng

Ghi vào `backlog/ideas.md`: câu hỏi người xem để lại ở comment, câu hỏi phỏng vấn, sự cố đã ẩn danh, release/changelog lớn, khái niệm hay bị hiểu sai.
