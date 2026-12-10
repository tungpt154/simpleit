# Brief — Một cache key sai khiến người dùng thấy nhầm dữ liệu

- **ID:** 2026-115-exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu
- **Series / tập:** EXP-05 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** EXP
- **Format:** incident-story (Sự cố → Triệu chứng → Nguyên nhân → Bài học)
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** visual-investigation (đề xuất; khác các tập lân cận. motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** cache-key

## Ý chính (1 câu)
> Cache key thiếu ngữ cảnh (người dùng, ngôn ngữ, quyền) làm hai yêu cầu khác nhau trúng cùng một mục cache nên người dùng nhìn thấy dữ liệu của người khác; key phải gồm mọi đầu vào làm đổi kết quả, và dữ liệu riêng tư không được lưu ở cache dùng chung.

## Khán giả
Kỹ sư phần mềm và người quan tâm công nghệ; từng gặp hoặc sắp gặp tình huống này.

## Ví dụ thực tế mở đầu
Trang hồ sơ hiển thị tên người dùng khác vì cache key chỉ dùng đường dẫn, không có user id (giả định).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. **Tình huống giả định/tổng hợp**, KHÔNG phải sự kiện có thật; phải ghi rõ trên video ("Tình huống giả định/mô phỏng") và trong publish.md. Không tên công ty, không sự cố có thật.
2. Cache hoạt động theo key; hai request cùng key nhận cùng giá trị (định nghĩa, nguồn tài liệu cache). Nếu kết quả phụ thuộc người dùng mà key không chứa thì rò dữ liệu.
3. Với HTTP cache dùng chung (CDN/proxy), dữ liệu riêng tư cần `Cache-Control: private`/`no-store` và `Vary` đúng (nguồn: RFC 9111 / RFC 9110 / MDN). Chỉ nêu header có trong nguồn, kiểm tra ngữ nghĩa từng giá trị.
4. Cách sửa: đưa mọi biến đầu vào vào key (user id, locale…), hoặc không cache nội dung theo người dùng ở tầng chung; kiểm thử với hai người dùng khác nhau.
5. Đây là rủi ro bảo mật/riêng tư: chỉ ở mức phòng thủ, không hướng dẫn khai thác.
N. Mọi con số trên màn hình là của **mô phỏng/ví dụ** do chính tập chạy, ghi rõ "mô phỏng"; không nêu số liệu như đo thực. Số nào lấy từ tài liệu thì có ID nguồn.

## Ngoài phạm vi
Các chủ đề có tập riêng trong kế hoạch; tên công ty/sự cố thật.

## Code ví dụ
Python 3: mô phỏng cache dict nhỏ: hàm get_profile với key sai (chỉ path) và key đúng (path + user_id); hai người dùng gọi lần lượt, in kết quả cho thấy rò rỉ và bản sửa. Dữ liệu giả (tên Alice/Bob), số/dòng lấy từ output.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3** (SQL/shell giữ nguyên bên trong nếu chủ đề cần), chạy được, lưu ở `research/code/`.
- Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check.py), mọi thuật ngữ vào `pronunciation.tsv` và danh sách nghe của publish.md.
- Giọng Hải Đăng, outro cố định tự thêm. Chưa có bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
