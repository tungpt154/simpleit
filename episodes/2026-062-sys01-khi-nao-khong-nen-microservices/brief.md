# Brief — Khi nào KHÔNG nên dùng Microservices?

- **ID:** 2026-062-sys01-khi-nao-khong-nen-microservices
- **Series / tập:** SYS-01 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** SYS
- **Format:** trade-off
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** game-show (mỗi tình huống là một vòng: "nên / không nên", thẻ phán quyết)
- **Topic trong thư viện research:** microservices (có research liên quan ở ds21)

## Ý chính (1 câu)
> Microservices đổi độ phức tạp trong một chương trình lấy độ phức tạp của hệ phân tán; với đội nhỏ, miền chưa rõ ranh giới hoặc sản phẩm mới thì chi phí thường lớn hơn lợi ích.

## Khán giả
Dev mới đi làm / sinh viên, hay nghe "microservices là hiện đại" và muốn biết khi nào đừng làm.

## Ví dụ thực tế mở đầu
Một ứng dụng nhỏ bị tách thành 12 service; gọi hàm thành gọi qua mạng, lỗi nằm ở đâu không ai biết.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Microservices = ứng dụng chia thành các service nhỏ, triển khai độc lập, giao tiếp qua mạng (nguồn: tài liệu kiến trúc của nhà cung cấp cloud / tác giả có uy tín).
2. Cái giá: cuộc gọi trong tiến trình thành cuộc gọi qua mạng (độ trễ, lỗi một phần), dữ liệu phân tán khó nhất quán, vận hành/triển khai/giám sát nhiều thành phần hơn.
3. Các tình huống KHÔNG nên (đội nhỏ, ranh giới miền chưa rõ, sản phẩm đang tìm hướng đi): cần nguồn hạng A/B; nếu chỉ có quan điểm tác giả thì ghi là OPINION.
4. Có phương án giữa: modular monolith (chia module rõ ràng trong một tiến trình).
5. Không nêu tên công ty hay vụ việc cụ thể trong video (quy ước dự án); có thể đưa vào research để tham khảo.

## Ngoài phạm vi
Kubernetes, service mesh, tên công ty/vụ việc cụ thể, hướng dẫn tách monolith (ALG/SYS tập khác).

## Code ví dụ
Có thể không cần code; nếu có thì Python mô phỏng độ trễ gọi hàm vs gọi qua mạng cục bộ (số tự đo, ghi rõ môi trường). Không bắt buộc.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Tập này **chưa có** bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
