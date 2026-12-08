# Brief — Process và Thread khác nhau thế nào?

- **ID:** 2026-102-it11-process-va-thread-khac-nhau-the-nao
- **Series / tập:** IT-11 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** iso-infographic (khác style của các tập láng giềng; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** process-thread (chưa có research; tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Process là chương trình đang chạy với không gian bộ nhớ riêng; thread là luồng thực thi bên trong process, các thread chia sẻ bộ nhớ của process — nên nhanh để cộng tác nhưng dễ đụng nhau.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; đã dùng máy tính nhiều nhưng chưa biết hệ điều hành làm gì bên dưới.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng, bỏ cái không có nguồn)
1. Process có không gian địa chỉ riêng; các process cách ly nhau (trừ khi dùng IPC/shared memory).
2. Thread cùng process dùng chung heap/code/dữ liệu toàn cục, nhưng mỗi thread có stack và thanh ghi riêng.
3. Lỗi ghi đè bộ nhớ trong một thread có thể ảnh hưởng cả process; crash một process thường không kéo process khác.
4. Hệ quả: chia sẻ dữ liệu giữa thread rẻ nhưng cần đồng bộ (dẫn sang IT-16).

## Ràng buộc
- Hệ điều hành/ngôn ngữ cụ thể chỉ nêu khi có nguồn; nói rõ "thường" / "trên Linux" khi không phổ quát. Không số liệu benchmark/độ trễ nếu không có nguồn; ví dụ giả định phải ghi rõ trên hình.
- Code trên màn hình (nếu có) là Python 3, chạy được, lưu ở `research/code/`.
- Không nội dung bảo mật, không cần ẩn danh hoá.
- Không nói về GIL của Python, coroutine, hay chi tiết scheduler (ngoài phạm vi). Tập kế: IT-12, IT-14, IT-16.
