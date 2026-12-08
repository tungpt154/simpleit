# Script (vi) — Kubernetes giải quyết bài toán gì?

- **ID:** 2026-110-it22-kubernetes-giai-quyet-bai-toan-gi
- **Phiên bản:** v1.0 (2026-12-08, chờ fact-check lần 1)
- **Số từ (VO):** khoảng 224 từ viết (tách bằng dấu cách, chưa gồm outro cố định). Chỉ có 2 con số đọc (3, 3) và nhiều thuật ngữ tiếng Anh. **Ước lượng:** 72–82 s lời đọc; bắt buộc đo lại bằng TTS (`render.py --verify 3`). Nếu quá 82 s, cắt theo thứ tự: nửa sau nhịp 7, nhịp 6, vế "như bộ điều nhiệt" ở nhịp 5.
- **Ý chính:** Kubernetes điều phối container trên nhiều máy: bạn khai báo trạng thái mong muốn, hệ thống liên tục đưa trạng thái thực tế về gần trạng thái đó (không phải mọi lỗi đều tự hết).
- **Style (Lemo, gợi ý từ brief):** briefing-board; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do.

## Phương án hook
1. "Ví dụ giả định: ứng dụng chạy 3 bản sao trên 3 máy, rồi một bản biến mất. Ai tạo bản thay thế? Đó là việc của Kubernetes." (tình huống cụ thể, nêu đúng vấn đề; được chứng minh bởi nhịp 3–5 và `reconcile_demo.out` vòng 3)
2. "Bạn muốn 3 bản sao ứng dụng luôn chạy, nhưng có một bản chết. Ai lo chuyện đó?" (câu hỏi, cùng bằng chứng, ít rõ "giả định" hơn)

**Chọn:** #1. Lý do: mở bằng tình huống cụ thể trong 3 giây, ghi "giả định" ngay trong lời và trên frame đầu (luật: ví dụ 3 bản sao, 1 chết là giả định), không hứa quá nội dung: câu trả lời chỉ là "controller tạo Pod mới để về đủ số lượng" (nhịp 5), kèm giới hạn ở nhịp 6 và 8.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Ví dụ giả định: ứng dụng chạy 3 bản sao trên 3 máy, rồi một bản biến mất. Ai tạo bản thay thế? Đó là việc của Kubernetes. | Ví dụ giả định / 3 máy · 3 bản sao · 1 bản biến mất ✗ / Ai tạo bản thay thế? | Frame đầu hiện trọn 3 thẻ node, mỗi thẻ có 1 Pod; một Pod mờ có dấu ✗; nhãn "ví dụ giả định" rõ | ASSUMPTION (ví dụ do mình dựng) |
| 2 | 7–16s | Kubernetes là hệ thống mã nguồn mở, tự động triển khai, mở rộng và quản lý ứng dụng container. Mỗi máy trong cụm gọi là một node. | KUBERNETES / mã nguồn mở / tự động triển khai · mở rộng · quản lý container / node = máy trong cụm | Bảng điều phối hiện tiêu đề; ba thẻ node sáng lên kèm nhãn "node" | FACT [S1] · FACT [S11] (node là máy ảo hoặc vật lý, trong cụm) |
| 3 | 16–27s | Bạn không ra lệnh từng bước. Bạn khai báo desired state, ví dụ 3 bản sao. Trong tài liệu chính thức, đó là dòng replicas của một Deployment. | desired state: 3 bản sao / `kind: Deployment` / `replicas: 3` / "trích 2 dòng từ tài liệu Kubernetes" (… giữa hai dòng) | Thẻ "mong muốn: 3" bên trái; bên phải hiện 2 dòng trích nguyên văn từ manifest nginx của docs (không sửa chữ) kèm nhãn nguồn | FACT [S4] · FACT [S7] |
| 4 | 27–38s | Bản sao chạy trong Pod, đơn vị triển khai nhỏ nhất. Thường bạn không tạo Pod trực tiếp, mà để Deployment giữ đúng số bản sao. | POD = đơn vị triển khai nhỏ nhất / Deployment → giữ số bản sao | Deployment ở trên nối xuống 3 Pod; Pod nằm trong thẻ node | FACT [S3] · FACT [S4][S5] |
| 5 | 38–50s | Controller là một vòng lặp không kết thúc. Nó so sánh trạng thái hiện tại với desired state, rồi điều chỉnh cho gần hơn, như bộ điều nhiệt. Thiếu một Pod thì tạo Pod mới. | CONTROLLER: vòng lặp / hiện tại 2 ≠ mong muốn 3 → tạo Pod mới / như bộ điều nhiệt (docs) | Vòng tròn mũi tên quanh bảng; "hiện tại 2" so với "mong muốn 3"; một Pod mới xuất hiện | FACT [S7] · FACT [S5] (ReplicaSet tạo/xoá Pod để đạt số lượng) · ASSUMPTION (số 2 và 3 là ví dụ giả định) |
| 6 | 50–60s | Pod mới cần chỗ chạy: Scheduler chọn node phù hợp. Không có node phù hợp thì Pod phải chờ. | SCHEDULER: chọn node cho Pod / không có node phù hợp → Pod chờ | Pod mới trôi tới một trong các node; nhánh phụ: các node đầy, Pod đứng ở hàng chờ | FACT [S8] |
| 7 | 60–70s | Pod là tạm thời, có thể bị thay. Service giúp nơi khác tìm được ứng dụng, dù các Pod phía sau thay đổi. | POD: tạm thời / SERVICE → một điểm truy cập không đổi | Pod thay nhau (cũ mờ, mới sáng) phía sau một thẻ "Service" đứng yên | FACT [S3][S6] · diễn giải "điểm truy cập không đổi" từ S6 (xem mục rủi ro) |
| 8 | 70–77s | Kubernetes không tự chạy container. Nó điều phối container chạy trên container runtime ở mỗi node. | Kubernetes điều phối container / cần container runtime ở mỗi node | Thẻ node có tầng "container runtime" bên dưới Pod; Kubernetes ở tầng điều phối bên trên | FACT [S3][S10] · FACT [S11] |
| 9 | 77–83s | Nhớ nhé: bạn khai báo trạng thái mong muốn, Kubernetes liên tục kéo thực tế về gần đó. | KHAI BÁO mong muốn → kéo thực tế về GẦN đó | Hai thẻ "mong muốn" và "thực tế" khớp dần; sau đó outro cố định tự nối | FACT [S7] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Ghi chú hình thức: không có `OPINION`/`EXPERIENCE`/`[UNVERIFIED]` trong tập này. Thời điểm là ước lượng, cần đo lại sau TTS. Khẳng định "gần hơn" (không "ngay lập tức", không "mọi lỗi") là chủ ý, bám S7 và S8.

## Code / YAML trên màn hình
- **YAML (nhịp 3):** chỉ trích nguyên văn 2 dòng từ manifest `nginx-deployment` của docs [S4]: `kind: Deployment` và `replicas: 3`. Ghi "trích từ tài liệu Kubernetes" cạnh hình. Không sửa tên/số; không hiện `image: nginx:1.14.2` nếu không cần.
- **Mô hình Python** `research/code/reconcile_demo.py` (Python 3.9.6, có assert, output `reconcile_demo.out`): chỉ là mô hình đơn giản, dữ liệu giả định, không phải mã Kubernetes; scheduler "node ít Pod nhất" là giả định. Chỉ dùng làm tham chiếu cho nhịp 5 (vòng 3: current 2 → tạo Pod mới tên mới). Không bắt buộc hiện code trên hình; nếu hiện phải ghi "mô hình giả định".

## Takeaway (1 câu)
Bạn khai báo trạng thái mong muốn; Kubernetes liên tục đưa trạng thái thực tế về gần trạng thái đó.

## Khẳng định cần fact-check

| ID | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Kubernetes là hệ thống mã nguồn mở tự động triển khai, mở rộng, quản lý ứng dụng container | S1 | verified |
| C2 | Node là máy trong cụm (ảo hoặc vật lý; VO nói "máy trong cụm") | S11 | verified |
| C3 | Bạn khai báo desired state trong Deployment; Deployment Controller đưa trạng thái thực tế về desired state | S4 | verified |
| C4 | Hai dòng `kind: Deployment`, `replicas: 3` trích nguyên văn từ manifest docs | S4 | verified (đối chiếu trang gốc) |
| C5 | Pod là đơn vị triển khai nhỏ nhất | S3 | verified |
| C6 | Thường không tạo Pod trực tiếp mà qua workload resource như Deployment | S3 | verified |
| C7 | Deployment/ReplicaSet giữ số bản sao bằng tạo/xoá Pod | S4, S5 | verified |
| C8 | Controller là control loop không kết thúc, so sánh trạng thái và điều chỉnh để gần desired state; thermostat | S7 | verified |
| C9 | Thiếu Pod thì tạo Pod mới để đạt số lượng mong muốn (ReplicaSet/controller, không phải Scheduler) | S5 | verified |
| C10 | Scheduler chọn node phù hợp cho Pod chưa được gán; không node phù hợp thì Pod chờ | S8 | verified |
| C11 | Pod tạm thời, có thể bị thay bằng Pod mới | S3, S9 | verified |
| C12 | Service cho một điểm truy cập không đổi để nơi khác tìm được ứng dụng | S6 | partial (diễn giải từ vấn đề IP Pod đổi; docs: "method for exposing a network application") |
| C13 | Kubernetes không thay container; chạy trên container runtime ở mỗi node | S3, S10 | verified phần runtime; "không thay container" là cách nói của mình, docs không có câu này nguyên văn |
| C14 | Ví dụ 3 bản sao trên 3 máy, 1 bản chết, và "hiện tại 2 / mong muốn 3" | Giả định; `reconcile_demo.out` vòng 3 (mô hình đơn giản) | ASSUMPTION, nêu rõ "giả định" trong lời và trên hình |

## Cần fact-check chú ý (điểm rủi ro)
- **"Điểm truy cập không đổi" (nhịp 7):** là diễn giải S6 (IP Pod đổi, Service giải quyết việc tìm ứng dụng), không phải câu nguyên văn. Không nói "địa chỉ IP cố định".
- **"Không thay container" (nhịp 8):** docs không có câu nguyên văn; phần chắc chắn là "cần container runtime ở mỗi node" [S3][S10]. Không nói "không thay Docker", không nhắc dockershim hay số phiên bản.
- **Hook "Ai tạo bản thay thế?":** chỉ trả lời ở mức controller tạo Pod mới (S5). Không khẳng định "tự phục hồi mọi lỗi"; nhịp 6 và 8 nêu giới hạn (không có node phù hợp thì chờ). Không nói Pod bị chuyển sang node khác (S9: bị thay bằng Pod mới) và không nói Pod mới ở cùng/khác node.
- **Scheduler vs controller:** VO tách vai: controller tạo Pod, Scheduler chỉ chọn node (S8). Cần xác nhận thứ tự câu ở nhịp 5–6 không gây hiểu Scheduler tạo Pod.
- **"Vòng lặp không kết thúc" (nhịp 5):** S7 nói về control loop ("non-terminating loop"); nguồn lấy qua công cụ fetch, nên mở lại trang gốc. Không nói "đạt ngay lập tức" (S7: cụm có thể không bao giờ ổn định).
- **YAML trích 2 dòng (nhịp 3):** đối chiếu manifest S4 nguyên văn; không có số phiên bản K8s trên hình.
- **Không có từ "reconciliation"** trong VO và hình (không thấy trong trang docs đã đọc).
- Không đưa: "Google tạo ra", số năm/phiên bản, kubectl/cài đặt, so sánh Swarm/ECS, benchmark.

## Danh sách thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu ASR không ổn.

| Thuật ngữ | Đề xuất ghi ban đầu (tts) | Ghi chú |
|---|---|---|
| Kubernetes | Kubernetes | nhiều khả năng cần thử biến thể ("Koo ber net ees", "Kuber netes") |
| container | container | |
| node | node | |
| desired state | desired state | |
| replicas | replicas | |
| Deployment | Deployment | |
| Pod | Pod | ngắn, dễ bị đọc sai; thử "pod" |
| controller | controller | |
| Scheduler | Scheduler | |
| Service | Service | |
| container runtime | container runtime | đọc cả cụm |

Số trong VO (viết chữ số): `3` (nhịp 1, nhịp 3). `pronunciation.tsv` chuyển thành "ba". Các số 2, 3 trên hình ở nhịp 5 không đọc.
