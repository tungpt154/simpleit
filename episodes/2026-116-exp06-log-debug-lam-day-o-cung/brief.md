# Brief — Một log debug làm đầy ổ cứng

- **ID:** 2026-116-exp06-log-debug-lam-day-o-cung
- **Series / tập:** EXP-06 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** EXP
- **Format:** incident-story (Sự cố → Triệu chứng → Nguyên nhân → Bài học)
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** data-physical (đề xuất; khác các tập lân cận. motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** log-disk-full

## Ý chính (1 câu)
> Log debug ghi mỗi request, không xoay vòng và không giới hạn dung lượng, nên ổ đĩa đầy dần; khi hết chỗ, dịch vụ không ghi được file/DB và lỗi; cần mức log hợp lý, log rotation/giới hạn kích thước, cảnh báo dung lượng đĩa.

## Khán giả
Kỹ sư phần mềm và người quan tâm công nghệ; từng gặp hoặc sắp gặp tình huống này.

## Ví dụ thực tế mở đầu
Một dòng log debug ghi mỗi request; sau vài ngày ổ đầy và dịch vụ ngừng hoạt động (giả định).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. **Tình huống giả định/tổng hợp**, KHÔNG phải sự kiện có thật; phải ghi rõ trên video ("Tình huống giả định/mô phỏng") và trong publish.md. Không tên công ty, không sự cố có thật.
2. Log level (DEBUG/INFO/WARNING/ERROR) và việc bật DEBUG ở production tăng mạnh khối lượng log (nguồn: Python logging docs).
3. Xoay vòng log: `logging.handlers.RotatingFileHandler`/`TimedRotatingFileHandler` (đúng tham số maxBytes, backupCount theo docs) và/hoặc logrotate; chỉ nêu khi đối chiếu tài liệu.
4. Khi đĩa đầy, ghi file thất bại (ENOSPC) và các thao tác ghi khác cũng lỗi; không bịa hành vi riêng của DB cụ thể nếu không có nguồn.
5. Không ghi dữ liệu nhạy cảm vào log (PII/credentials) — nhắc ngắn nếu có nguồn (OWASP Logging Cheat Sheet).
N. Mọi con số trên màn hình là của **mô phỏng/ví dụ** do chính tập chạy, ghi rõ "mô phỏng"; không nêu số liệu như đo thực. Số nào lấy từ tài liệu thì có ID nguồn.

## Ngoài phạm vi
Các chủ đề có tập riêng trong kế hoạch; tên công ty/sự cố thật.

## Code ví dụ
Python 3: mô phỏng xác định: ghi N dòng log mỗi 'request' vào thư mục tạm, đo dung lượng theo số request, so với RotatingFileHandler (maxBytes, backupCount) giữ dung lượng bị chặn trên. Số lấy từ output; không làm đầy đĩa thật.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3** (SQL/shell giữ nguyên bên trong nếu chủ đề cần), chạy được, lưu ở `research/code/`.
- Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check.py), mọi thuật ngữ vào `pronunciation.tsv` và danh sách nghe của publish.md.
- Giọng Hải Đăng, outro cố định tự thêm. Chưa có bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
