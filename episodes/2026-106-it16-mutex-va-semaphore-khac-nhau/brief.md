# Brief — Mutex và Semaphore khác nhau?

- **ID:** 2026-106-it16-mutex-va-semaphore-khac-nhau
- **Series / tập:** IT-16 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** microgame (khác style của các tập láng giềng; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** mutex-semaphore (chưa có research; tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Mutex là khoá cho một luồng vào vùng găng tại một thời điểm (có chủ sở hữu); semaphore là bộ đếm cho phép tối đa N luồng cùng dùng một tài nguyên.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; đã dùng máy tính nhiều nhưng chưa biết hệ điều hành làm gì bên dưới.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng, bỏ cái không có nguồn)
1. Mutex: loại trừ tương hỗ; thường chỉ luồng đã khoá mới mở khoá (khái niệm ownership; ghi rõ khác biệt theo thư viện nếu có).
2. Semaphore: giá trị đếm; acquire giảm, release tăng; khi về 0 thì chờ.
3. Semaphore nhị phân gần giống mutex nhưng không có ownership (nêu thận trọng, có nguồn).
4. Ví dụ giả định: 1 phòng họp 1 người (mutex) vs 3 máy in dùng chung (semaphore N=3); kèm ví dụ Python 3 threading.Lock và threading.Semaphore chạy được.
5. Semaphore dùng để giới hạn đồng thời, ví dụ giới hạn số kết nối.

## Ràng buộc
- Hệ điều hành/ngôn ngữ cụ thể chỉ nêu khi có nguồn; nói rõ "thường" / "trên Linux" khi không phổ quát. Không số liệu benchmark/độ trễ nếu không có nguồn; ví dụ giả định phải ghi rõ trên hình.
- Code trên màn hình (nếu có) là Python 3, chạy được, lưu ở `research/code/`.
- Không nội dung bảo mật, không cần ẩn danh hoá.
- Không nói condition variable, monitor, lock-free. Tập liên quan: IT-15, IT-11.
