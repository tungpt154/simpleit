# Brief — Hashing và Encryption có giống nhau?

- **ID:** 2026-092-sec06-hashing-va-encryption-co-giong-nhau
- **Series / tập:** SEC-06 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `glass-product` (chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..06)
- **Topic research-library:** `hashing-vs-encryption`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> Hash là một chiều (không có khoá, không 'giải hash' ra bản gốc, cùng đầu vào → cùng đầu ra, dùng kiểm tra toàn vẹn/lưu mật khẩu); encryption là hai chiều (cần khoá, giải mã được bản gốc). Chọn theo mục đích: cần lấy lại dữ liệu → encryption; chỉ cần kiểm tra khớp → hash.

## Hook dự kiến
Cả hai đều biến dữ liệu thành chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại bản gốc.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. Hash function: đầu vào bất kỳ → đầu ra độ dài cố định, tất định (cùng input cùng output), một chiều theo nghĩa không thể (thực tế) suy ngược ra input (NIST FIPS 180-4 / FIPS 202 hoặc glossary NIST CSRC; Python hashlib docs).
2. Encryption: biến plaintext thành ciphertext bằng thuật toán và khoá, người có khoá giải mã lại được (NIST CSRC glossary; OWASP Cryptographic Storage Cheat Sheet).
3. Dùng đúng chỗ: mật khẩu → hash chậm có salt (SEC-05), không mã hoá để lưu; dữ liệu cần đọc lại (vd. số liệu cần hiển thị) → mã hoá, khoá quản lý riêng (OWASP).
4. Mã hoá không thay thế hash cho mật khẩu và ngược lại; 'Base64 không phải mã hoá' (Base64 là encoding, ai cũng giải được, không có khoá) — chỉ nêu nếu có nguồn (RFC 4648).
5. Demo Python: `hashlib.sha256` (tất định, đổi 1 ký tự → hash khác hẳn; không có hàm giải ngược) vs mã hoá có khoá. Python stdlib KHÔNG có AES — researcher phải chọn: hoặc minh hoạ bằng `cryptography` (Fernet, ghi rõ thư viện bên thứ ba, đã kiểm tra API) hoặc chỉ mô tả khái niệm; KHÔNG tự viết thuật toán mã hoá 'ngây thơ' (XOR) mà gọi là mã hoá thật trừ khi ghi rõ là đồ chơi.

## Ngoài phạm vi
Chi tiết thuật toán AES/RSA, chế độ mã hoá, quản lý khoá, chữ ký số, HMAC (chỉ nhắc nếu cần), so sánh hiệu năng.

## Code ví dụ
Python 3: `hashlib.sha256` (stdlib) + một demo mã hoá/giải mã bằng thư viện đã kiểm chứng (Fernet của `cryptography`) HOẶC mô tả không code cho phần mã hoá nếu không muốn phụ thuộc thư viện; chọn và ghi rõ lý do. Output thật, có assert.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
