# Brief — Race Condition xuất hiện ở đâu?

- **ID:** 2026-119-swe13-race-condition-xuat-hien-o-dau
- **Series / tập:** SWE-13 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, chặng 2 "Kỹ thuật viết code production")
- **Pillar:** SWE
- **Format:** code-in-60s
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** pip-simulation — hai luồng cùng đọc-sửa-ghi một giá trị, mô phỏng thứ tự thực thi. Khác style các tập láng giềng (SWE-02..06: telestrator, game-show, living-screencast, assembly-line-diagram, circuit-board; và 5 tập gần nhất). motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do, và chọn style chưa dùng ở 5 tập gần nhất; 5 tập SWE-11..15 phải đôi một khác style.
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Khi nhiều luồng/tiến trình truy cập chung dữ liệu và kết quả phụ thuộc thứ tự thực thi, ta có race condition; mẫu kinh điển là read-modify-write không nguyên tử (ví dụ tăng bộ đếm, kiểm-tra-rồi-làm, trừ tồn kho).

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ; biết đọc code Python cơ bản.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Định nghĩa race condition có nguồn (vd. Wikipedia chỉ làm điểm đầu, ưu tiên tài liệu chính thống/sách giáo khoa/CWE-362).
2. `counter += 1` gồm đọc, cộng, ghi — hai luồng có thể xen kẽ (kiểm bằng nguồn Python docs / FAQ về thread-safe; chú ý GIL không đảm bảo nguyên tử cho `+=` — phải kiểm bằng nguồn và/hoặc chạy thật).
3. Cách giảm: khoá (lock), thao tác nguyên tử, ràng buộc/transaction ở DB, thiết kế tránh chia sẻ trạng thái.
4. Ví dụ Python 3 chạy được và xác định (deterministic): mô phỏng xen kẽ thứ tự bước của hai luồng (không phụ thuộc thời điểm thật), cho ra mất cập nhật; bản dùng threading.Lock; assert; không hứa tái hiện race thật ổn định.

## Ngoài phạm vi
Không khẳng định race luôn xảy ra hay xảy ra tần suất nào; không số liệu. Không đi sâu memory model/atomics ngôn ngữ cụ thể; không bàn deadlock (đã có IT-15).

## Ràng buộc
- Ví dụ giả định phải ghi rõ "giả định" trên hình suốt thời gian hiển thị nội dung và trong lời.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình là Python 3 chạy được, lưu ở `research/code/`, output trên hình do code sinh và có assert (`research/code/onscreen_*.py`).
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn.
- Không nội dung kinh nghiệm cá nhân; nếu có ý kiến phải đánh dấu `[OPINION]`.
- Quy tắc chuỗi bắt buộc: `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`.
