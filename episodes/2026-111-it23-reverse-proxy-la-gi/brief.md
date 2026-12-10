# Brief — Reverse Proxy là gì?

- **ID:** 2026-111-it23-reverse-proxy-la-gi
- **Series / tập:** IT-23 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** map-explainer — bản đồ đường đi của request, hợp với luồng client → proxy → các backend (khác style các tập láng giềng IT-11…IT-19 và các tập trong brief này; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do và chọn style chưa dùng ở 5 tập gần nhất)
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Reverse proxy đứng trước các server backend, nhận request thay cho chúng rồi chuyển tiếp tới backend phù hợp và trả phản hồi về client.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Reverse proxy nhận request từ client, chuyển tới một hoặc nhiều backend rồi trả response (kiểm docs nginx/RFC 9110/MDN).
2. Khác forward proxy (đứng trước client) — phân biệt có nguồn.
3. Công dụng thường gặp: routing theo đường dẫn/host, cân bằng tải, kết thúc TLS, cache (mỗi ý có nguồn).
4. Client thường chỉ thấy địa chỉ của proxy, không thấy backend; header như X-Forwarded-For/Forwarded dùng để báo IP gốc (kiểm RFC 7239/MDN).
5. Ví dụ Python 3 chạy được: proxy tối thiểu bằng thư viện chuẩn trên localhost chuyển 2 đường dẫn tới 2 backend giả (kiểm thật, ghi rõ là minh hoạ, không phải production).

## Ràng buộc
- Không số liệu hiệu năng, không nói 'proxy làm site nhanh hơn' nếu không có nguồn.
- Chỉ nêu nginx/HAProxy làm ví dụ khi có nguồn; không so sánh sản phẩm.
- Không hướng dẫn cấu hình để vượt kiểm soát truy cập.
- Tập liên quan: IT-05 (HTTP/HTTPS), IT-25 (VPN, chưa làm).
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình (nếu có) là Python 3 chạy được, lưu ở `research/code/`, output do code sinh và có assert; không hiển thị code nếu không cần.
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn; ví dụ giả định phải ghi rõ "giả định" trên hình và trong lời.
- Không nội dung khai thác/tấn công; chỉ phòng thủ & giáo dục.
