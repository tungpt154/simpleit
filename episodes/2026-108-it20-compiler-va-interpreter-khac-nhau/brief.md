# Brief — Compiler và Interpreter khác nhau?

- **ID:** 2026-108-it20-compiler-va-interpreter-khac-nhau
- **Series / tập:** IT-20 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** sketchnote — bản ghi tay so sánh hai con đường, hợp với phép so sánh cạnh nhau (khác style các tập láng giềng IT-11…IT-19 và các tập trong brief này; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do và chọn style chưa dùng ở 5 tập gần nhất)
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Compiler dịch chương trình sang dạng khác (mã máy hoặc dạng trung gian) trước khi chạy; interpreter thực thi chương trình trực tiếp từng bước; thực tế nhiều hệ thống kết hợp cả hai (ví dụ CPython biên dịch ra bytecode rồi máy ảo thực thi).

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Compiler: dịch toàn bộ chương trình nguồn sang ngôn ngữ đích (thường mã máy hoặc bytecode) trước khi chạy.
2. Interpreter: đọc và thực thi chương trình, không tạo trước toàn bộ mã máy.
3. Compiled/interpreted là đặc tính của implementation, không phải của ngôn ngữ (cần nguồn).
4. CPython: mã nguồn → bytecode (.pyc) → máy ảo; kiểm bằng module dis (code chạy thật, ghi phiên bản Python).
5. Mô hình kết hợp: bytecode + VM, JIT (nói ở mức khái niệm, có nguồn).
6. Lỗi cú pháp được báo trước khi chạy dòng nào ở Python vì compile cả file trước (kiểm thật).

## Ràng buộc
- Không nói 'compiled luôn nhanh hơn interpreted' hay bất kỳ so sánh tốc độ nào nếu không có nguồn.
- Không nói 'Python là interpreted language' như sự thật tuyệt đối; nói implementation CPython.
- Tập liên quan: IT-19 (Python), IT-11.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình (nếu có) là Python 3 chạy được, lưu ở `research/code/`, output do code sinh và có assert; không hiển thị code nếu không cần.
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn; ví dụ giả định phải ghi rõ "giả định" trên hình và trong lời.
- Không nội dung khai thác/tấn công; chỉ phòng thủ & giáo dục.
