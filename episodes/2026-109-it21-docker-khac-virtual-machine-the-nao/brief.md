# Brief — Docker khác Virtual Machine thế nào?

- **ID:** 2026-109-it21-docker-khac-virtual-machine-the-nao
- **Series / tập:** IT-21 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** teardown — tách lớp (layer) từng tầng, hợp với so sánh ngăn xếp VM và container (khác style các tập láng giềng IT-11…IT-19 và các tập trong brief này; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do và chọn style chưa dùng ở 5 tập gần nhất)
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Container chia sẻ kernel của máy chủ; virtual machine chạy hệ điều hành khách riêng (kernel riêng) trên phần cứng ảo hoá.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. VM: hypervisor ảo hoá phần cứng; mỗi VM có guest OS và kernel riêng.
2. Container: các process được cô lập, dùng chung kernel của host.
3. Trên Linux, cô lập bằng namespaces và cgroups (kiểm nguồn kernel/man7).
4. Docker image gồm các layer chỉ đọc; container thêm lớp ghi mỏng (kiểm docs Docker).
5. Hệ quả: container cần kernel tương thích với host (ví dụ container Linux cần kernel Linux) — nêu có nguồn.
6. Container cô lập yếu hơn VM theo mô hình chia sẻ kernel (nêu thận trọng, có nguồn; không nói 'không an toàn').

## Ràng buộc
- Không số liệu khởi động/dung lượng/hiệu năng.
- Docker là công cụ cụ thể, container là khái niệm rộng hơn: nói rõ.
- Không nói 'container nhẹ hơn' như số đo; nếu dùng 'nhẹ hơn' phải gắn nguồn và nói lý do (không chạy kernel riêng).
- Không đi sâu Docker Desktop trên macOS/Windows trừ khi có nguồn và đủ thời lượng.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình (nếu có) là Python 3 chạy được, lưu ở `research/code/`, output do code sinh và có assert; không hiển thị code nếu không cần.
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn; ví dụ giả định phải ghi rõ "giả định" trên hình và trong lời.
- Không nội dung khai thác/tấn công; chỉ phòng thủ & giáo dục.
