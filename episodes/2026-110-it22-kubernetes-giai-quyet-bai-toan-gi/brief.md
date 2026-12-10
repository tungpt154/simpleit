# Brief — Kubernetes giải quyết bài toán gì?

- **ID:** 2026-110-it22-kubernetes-giai-quyet-bai-toan-gi
- **Series / tập:** IT-22 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer
- **Level:** beginner → intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–85 s lời đọc (VO kết thúc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa tuyệt đối 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng. Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check, `pronunciation.tsv`; người nghe duyệt cuối).
- **Style dự kiến (Lemo-Opuscar):** briefing-board — bảng điều phối với các thẻ Pod/Node, hợp ý tưởng điều phối và trạng thái mong muốn (khác style các tập láng giềng IT-11…IT-19 và các tập trong brief này; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do và chọn style chưa dùng ở 5 tập gần nhất)
- **Topic trong thư viện research:** chưa có research (tạo topic sau khi qua fact-check)

## Ý chính (1 câu)
> Kubernetes điều phối các container trên nhiều máy: bạn khai báo trạng thái mong muốn, hệ thống liên tục đưa trạng thái thực tế về đúng trạng thái đó.

## Khán giả
Kỹ sư phần mềm mới vào nghề và người quan tâm công nghệ.

## Khẳng định dự kiến (researcher PHẢI kiểm chứng bằng nguồn, bỏ cái không có nguồn)
1. Kubernetes là hệ thống mã nguồn mở điều phối container (kiểm docs kubernetes.io).
2. Mô hình khai báo: mô tả desired state; controller so sánh với trạng thái hiện tại và điều chỉnh (control loop / reconciliation).
3. Pod là đơn vị nhỏ nhất triển khai; Deployment quản lý số bản sao; Service cho địa chỉ ổn định (kiểm docs).
4. Scheduler chọn node cho Pod; Pod lỗi được tạo lại theo desired state.
5. Không phải thứ thay thế Docker/container: nó chạy trên container runtime.

## Ràng buộc
- Không nói 'Kubernetes do Google tạo ra' trừ khi có nguồn đúng câu chữ; không số phiên bản, không so sánh sản phẩm khác (Swarm, ECS…).
- Không nói K8s 'luôn tự phục hồi mọi lỗi'; nêu giới hạn đúng docs.
- Nếu hiển thị YAML Deployment tối thiểu thì phải lấy từ docs chính thức và ghi nguồn; nếu không kiểm chứng được thì không hiện.
- Không kèm hướng dẫn cài đặt/lệnh cluster thật.
- Mở đầu phải hiện đủ thông tin ngay khung đầu (quy tắc 1 của chuỗi), không chip mã tập, số bằng chữ số trên phụ đề.
- Code trên màn hình (nếu có) là Python 3 chạy được, lưu ở `research/code/`, output do code sinh và có assert; không hiển thị code nếu không cần.
- Không số liệu benchmark/độ trễ/dung lượng nếu không có nguồn; ví dụ giả định phải ghi rõ "giả định" trên hình và trong lời.
- Không nội dung khai thác/tấn công; chỉ phòng thủ & giáo dục.
