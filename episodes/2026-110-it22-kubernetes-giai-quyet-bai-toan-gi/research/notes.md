# Notes — IT-22 Kubernetes giải quyết bài toán gì?

## Ví dụ mở đầu (gợi ý)
Không tìm case study/postmortem công khai trong lượt này (không bịa). Dùng ví dụ giả định, ghi rõ "giả định": ứng dụng chạy 3 bản sao trên 3 máy, một bản chết, hệ thống tự tạo bản thay thế để về lại 3. Chạy thật mô hình đơn giản: code/reconcile_demo.py (Python 3.9.6, có assert, output reconcile_demo.out). ĐÂY LÀ MÔ HÌNH ĐƠN GIẢN dữ liệu giả định, không phải mã Kubernetes; scheduler trong mô hình ("node ít Pod nhất") là giả định, không phải thuật toán thật. Ví dụ docs có thật: nginx Deployment `replicas: 3` [S4]; thermostat [S7].

## Khẳng định đã kiểm chứng
1. XÁC NHẬN. Mã nguồn mở, nền tảng/hệ thống quản lý ứng dụng container, tự động hoá triển khai/mở rộng/quản lý [S1][S2]. Từ "container orchestration" chỉ có ở tiêu đề trang chủ [S1]; Overview nói "managing containerized workloads" [S2]. Dùng "điều phối container" an toàn theo S1.
2. XÁC NHẬN. Control loop vòng lặp không kết thúc; controller theo dõi trạng thái cụm, tạo/yêu cầu thay đổi, "move the current state closer to the desired state" [S7]. Deployment: "You describe a desired state..." [S4]. Từ "reconciliation" KHÔNG đọc thấy trong các trang đã lấy: nên nói "đưa trạng thái thực tế về gần trạng thái mong muốn", tránh trích "reconcile" như thuật ngữ docs.
3. XÁC NHẬN. Pod là đơn vị triển khai nhỏ nhất [S3]; Deployment quản lý Pod/ReplicaSet và số bản sao qua `.spec.replicas` [S4][S5]; Service cho cách truy cập ổn định khi tập Pod thay đổi [S6]. Lưu ý: docs diễn đạt Service là "method for exposing a network application"; "địa chỉ ổn định" là diễn giải từ vấn đề IP Pod đổi [S6] — nói "một điểm truy cập không đổi" là hợp lý, không bịa số/IP cụ thể.
4. XÁC NHẬN có sắc thái. Scheduler chọn node cho Pod chưa được gán [S8]. Pod lỗi: ReplicaSet/controller tạo Pod mới để đạt số lượng mong muốn [S5]; Pod không được "chuyển node" mà bị thay bằng Pod mới gần giống [S9]. Pod mới không đảm bảo ở cùng node [S9].
5. XÁC NHẬN (phần "chạy trên container runtime"). Mỗi node cần container runtime để Pod chạy [S3][S10]; node chạy kubelet, runtime, kube-proxy [S11]. Docs không có câu "không thay thế Docker"; dùng cách nói "K8s không thay container, nó điều phối container chạy trên runtime".

## CÓ THỂ nói
- K8s là hệ thống mã nguồn mở để tự động triển khai, mở rộng, quản lý ứng dụng container [S1].
- Bạn khai báo trạng thái mong muốn (ví dụ "3 bản sao"); controller liên tục so sánh và điều chỉnh [S4][S7].
- Pod nhỏ nhất để triển khai; thường không tạo Pod trực tiếp mà qua Deployment [S3]; Deployment/ReplicaSet giữ số bản sao [S4][S5].
- Pod là tạm thời, có thể bị thay; Service giúp nơi khác tìm được ứng dụng [S6].
- Scheduler chọn node phù hợp cho Pod mới; nếu không có node phù hợp, Pod chờ [S8].
- K8s chạy trên container runtime ở mỗi node [S10].
- Một node có thể là máy ảo hoặc máy vật lý [S11].

## KHÔNG được nói
- "Google tạo ra Kubernetes" (docs chỉ có "Google open sourced ... in 2014"); số năm, "15 năm kinh nghiệm" (cấm số liệu nếu không cần; chỉ dùng nếu đúng câu docs).
- "Tự phục hồi mọi lỗi / luôn tự sửa": S9 nêu Pod có thể lỗi không phục hồi được; K8s xoá Pod và dựa vào thành phần khác để chữa. Nếu cần nói self-healing, trích đúng S2: restart container lỗi, thay container, không đưa traffic tới khi sẵn sàng; và nói "khi controller còn chạy và có node phù hợp" [S7][S8].
- "Pod lỗi được di chuyển sang node khác" (sai, S9: bị thay bằng Pod mới).
- "Scheduler nằm tạo Pod" (scheduler chỉ chọn node [S8]; controller mới tạo Pod).
- "Kubernetes thay thế Docker", "Kubernetes là container runtime", "K8s dùng Docker" (docs: dockershim đã gỡ [S10]; dù vậy không cần nhắc số phiên bản).
- Số phiên bản K8s, lệnh kubectl, hướng dẫn cài đặt, so sánh Swarm/ECS/Nomad, benchmark, số node tối đa, thời gian phục hồi.
- "Trạng thái luôn ổn định/đạt desired ngay lập tức": S7 nói cụm có thể không bao giờ đạt trạng thái ổn định; controller làm "closer", không tức thời.
- Từ "reconciliation" như trích dẫn docs (không thấy trong trang đã đọc).

## Sắc thái / hiểu lầm
- Hiểu lầm: K8s = Docker; K8s tự sửa mọi thứ; Pod = container (Pod có thể chứa một hay nhiều container, S3 mô tả "set of running containers" ở S6 tooltip — nói "Pod bao một hoặc vài container" cẩn trọng; chưa đọc sâu đoạn multi-container).
- Controller tạo/yêu cầu thay đổi "where needed" [S7] — không nói "tức thì".
- Nếu không có node phù hợp (hết tài nguyên), Pod ở trạng thái chưa được xếp [S8]: đây là giới hạn đúng docs, hợp để dạy "không tự phục hồi mọi lỗi".
- YAML: nếu hiện, chỉ dùng manifest S4 nguyên văn (có `image: nginx:1.14.2`, đây là tag image ví dụ của docs). Rút gọn trích dòng thì ghi "trích từ docs" và giữ nguyên chữ; khuyên chỉ hiện `replicas: 3` hoặc cả manifest đã trích — không sửa tên/số.
- Mô hình Python minh hoạ: Pod mất thì tạo Pod mới tên mới (khớp S9: thay thế, không di chuyển).

## Gợi ý ví dụ thực tế
- Thermostat từ docs [S7] làm ẩn dụ hợp lệ (nguồn A).
- Ví dụ "3 bản sao, 1 chết" giả định + mô hình code (ghi "giả định" trên hình và trong lời).
- Không có case study công khai đã kiểm: không dùng "Pokémon Go", "Spotify" v.v. (không research, không nguồn).

## Không tìm được nguồn
Xem cuối sources.md.
