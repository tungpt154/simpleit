# Brief — Firewall bảo vệ hệ thống thế nào?

- **ID:** 2026-112-it24-firewall-bao-ve-he-thong-the-nao
- **Series / tập:** IT-24 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** security-xray — soi lớp, hợp ý tưởng gói tin đi qua bộ lọc và bị cho phép/chặn (khác style các tập láng giềng IT-11…IT-19 và các tập trong brief này; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do và chọn style chưa dùng ở 5 tập gần nhất)
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Firewall lọc lưu lượng mạng theo bộ quy tắc (nguồn, đích, cổng, giao thức, chiều đi) và cho phép hoặc chặn từng gói/kết nối; nó giảm bề mặt tấn công chứ không thay thế các biện pháp bảo mật khác.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Firewall áp quy tắc để cho phép/chặn lưu lượng (kiểm NIST SP 800-41 hoặc nguồn chính thống).
2. Quy tắc xét thuộc tính như địa chỉ, cổng, giao thức, chiều đi.
3. Chính sách mặc định: chặn mọi thứ trừ cái cho phép (default deny) so với cho phép mọi thứ trừ cái chặn (có nguồn).
4. Stateless (từng gói) và stateful (theo dõi kết nối) — khác biệt có nguồn.
5. Firewall mạng và firewall trên máy (host-based).
6. Ví dụ Python 3 chạy được: bộ khớp quy tắc minh hoạ 'khớp quy tắc đầu tiên thắng' trên dữ liệu giả định (kiểm thật; ghi rõ là mô hình đơn giản, không phải firewall thật).

## Ràng buộc
- Chỉ phòng thủ và giáo dục: không nêu cách vượt/né firewall, không payload, không công cụ quét nhắm mục tiêu thật.
- Không nói 'có firewall là an toàn'; nêu giới hạn (ví dụ không chặn được mọi tấn công) chỉ khi có nguồn.
- Không dùng địa chỉ IP thật của tổ chức; dùng dải tài liệu (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 — RFC 5737) hoặc dải riêng.
- Không so sánh sản phẩm hoặc nhà cung cấp.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình (nếu có) là Python 3 chạy được, lưu ở `research/code/`, output do code sinh và có assert; không hiển thị code nếu không cần.
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn; ví dụ giả định phải ghi rõ "giả định" trên hình và trong lời.
- Không nội dung khai thác/tấn công; chỉ phòng thủ & giáo dục.
