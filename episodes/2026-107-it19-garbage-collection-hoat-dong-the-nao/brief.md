# Brief — Garbage Collection hoạt động thế nào?

- **ID:** 2026-107-it19-garbage-collection-hoat-dong-the-nao
- **Series / tập:** IT-19 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** data-physical (khác style của các tập láng giềng; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** garbage-collection (chưa có research; tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Garbage Collection tự thu hồi bộ nhớ của đối tượng không còn truy cập được từ chương trình; khác nhau ở cách tìm 'rác' (đếm tham chiếu, truy vết từ gốc) và đổi lại bằng chi phí/tạm dừng.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; đã dùng máy tính nhiều nhưng chưa biết hệ điều hành làm gì bên dưới.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng, bỏ cái không có nguồn)
1. Đối tượng 'còn sống' là đối tượng truy cập được từ các gốc (root: biến toàn cục, stack...).
2. Truy vết (tracing, mark-and-sweep): đánh dấu cái truy cập được, thu hồi phần còn lại.
3. Đếm tham chiếu: mỗi đối tượng có bộ đếm; về 0 thì giải phóng; chu trình tham chiếu là điểm yếu (CPython có thêm bộ thu gom chu trình — cần nguồn).
4. GC có chi phí (CPU, có thể tạm dừng chương trình tuỳ thuật toán); không tránh được rò rỉ nếu vẫn giữ tham chiếu.
5. Ví dụ Python 3 chạy được: hai đối tượng tham chiếu vòng + gc.collect() / weakref (phải kiểm thật).

## Ràng buộc
- Hệ điều hành/ngôn ngữ cụ thể chỉ nêu khi có nguồn; nói rõ "thường" / "trên Linux" khi không phổ quát. Không số liệu benchmark/độ trễ nếu không có nguồn; ví dụ giả định phải ghi rõ trên hình.
- Code trên màn hình (nếu có) là Python 3, chạy được, lưu ở `research/code/`.
- Không nội dung bảo mật, không cần ẩn danh hoá.
- Không so sánh hiệu năng JVM/Go/.NET GC, không nói generational chi tiết (chỉ nhắc nếu có nguồn và đủ thời lượng). Tập liên quan: IT-13.
