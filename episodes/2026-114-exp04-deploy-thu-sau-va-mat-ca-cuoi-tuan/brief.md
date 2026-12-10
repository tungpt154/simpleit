# Brief — Deploy thứ Sáu và mất cả cuối tuần

- **ID:** 2026-114-exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan
- **Series / tập:** EXP-04 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** EXP
- **Format:** incident-story (Sự cố → Triệu chứng → Nguyên nhân → Bài học)
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** countdown (đề xuất; khác các tập lân cận. motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** deploy-rollback

## Ý chính (1 câu)
> Thứ Sáu không phải lỗi; rủi ro là deploy khi không có cách quay lại nhanh, không đủ kiểm thử và ít người trực; cần rollback đã thử, kiểm tra sau deploy, triển khai dần và quy tắc theo năng lực đội, không theo ngày.

## Khán giả
Kỹ sư phần mềm và người quan tâm công nghệ; từng gặp hoặc sắp gặp tình huống này.

## Ví dụ thực tế mở đầu
Một bản deploy chiều thứ Sáu gây lỗi; không có rollback đã thử nên cả đội mất cuối tuần để sửa (giả định).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. **Tình huống giả định/tổng hợp**, KHÔNG phải sự kiện có thật; phải ghi rõ trên video ("Tình huống giả định/mô phỏng") và trong publish.md. Không tên công ty, không sự cố có thật.
2. Các thực hành giảm rủi ro khi triển khai: rollback, canary/triển khai dần, feature flag, kiểm tra sau deploy, theo dõi (nguồn: Google SRE book/workbook, tài liệu CI/CD hoặc AWS/Google/Azure well-architected). Chỉ nêu những gì có nguồn.
3. 'Đừng deploy thứ Sáu' là quy ước phổ biến trong ngành, KHÔNG phải luật hay chuẩn; phải đánh dấu [OPINION] nếu đưa quan điểm. Không bịa thống kê 'x% sự cố xảy ra thứ Sáu'.
4. Điều đáng sợ là không rollback được/migration không đảo ngược, không phải ngày trong tuần.
N. Mọi con số trên màn hình là của **mô phỏng/ví dụ** do chính tập chạy, ghi rõ "mô phỏng"; không nêu số liệu như đo thực. Số nào lấy từ tài liệu thì có ID nguồn.

## Ngoài phạm vi
Các chủ đề có tập riêng trong kế hoạch; tên công ty/sự cố thật.

## Code ví dụ
Python 3: mô phỏng nhỏ (hạt giống cố định) so hai quy trình triển khai: bản phát hành toàn bộ không rollback vs triển khai dần 5% → 25% → 100% có kiểm tra, đếm số người dùng bị ảnh hưởng khi bản lỗi. Số lấy từ output, ghi 'mô phỏng'.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3** (SQL/shell giữ nguyên bên trong nếu chủ đề cần), chạy được, lưu ở `research/code/`.
- Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check.py), mọi thuật ngữ vào `pronunciation.tsv` và danh sách nghe của publish.md.
- Giọng Hải Đăng, outro cố định tự thêm. Chưa có bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
