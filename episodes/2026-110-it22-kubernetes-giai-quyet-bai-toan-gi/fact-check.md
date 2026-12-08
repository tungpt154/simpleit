# Fact-check — 2026-110-it22-kubernetes-giai-quyet-bai-toan-gi

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 5 minor)

Nguồn đã tự mở lại bằng WebFetch 2026-12-08 (đều mở được; công cụ cắt trang ở ký tự 100000, nhưng mọi câu trích nằm trong phần đã đọc): S1 kubernetes.io; S3 Pods; S4 Deployment (cả YAML); S5 ReplicaSet; S6 Service; S7 Controllers; S8 kube-scheduler; S9 Pod Lifecycle; S10 Container Runtimes; S11 Nodes. S2 (Overview) không mở lại: chỉ hỗ trợ khẳng định bị cấm/không dùng trong script. Đối chiếu bằng câu trích, không chỉ tóm tắt của researcher.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| C1 | K8s là hệ thống mã nguồn mở tự động triển khai, mở rộng, quản lý ứng dụng container | VO+hình nhịp 2 | FACT | S1: "open source system for automating deployment, scaling, and management of containerized applications" | verified | — | |
| C2 | Node = máy trong cụm | VO nhịp 2 | FACT | S11: "may be a virtual or physical machine, depending on the cluster" | verified | — | VO "máy" đủ đúng |
| C3 | Khai báo desired state; Deployment Controller đưa actual về desired | VO nhịp 3 | FACT | S4 nguyên văn | verified | — | |
| C4 | 2 dòng `kind: Deployment`, `replicas: 3` nguyên văn manifest docs | hình nhịp 3 | FACT | S4: YAML mở lại, khớp từng dòng | verified | minor | Hai dòng nằm ở các cấp thụt lề khác nhau trong manifest gốc; khi dựng giữ đúng chữ, ghi "trích 2 dòng" hoặc dùng "…" giữa hai dòng. Không hiện chữ "[S4]" trên hình (chỉ "trích từ tài liệu Kubernetes") |
| C5 | Pod là đơn vị triển khai nhỏ nhất | nhịp 4 | FACT | S3: "smallest deployable units of computing that you can create and manage" | verified | — | |
| C6 | Thường không tạo Pod trực tiếp, dùng Deployment | nhịp 4 | FACT | S3 (mở lại) | verified | — | |
| C7 | Deployment/ReplicaSet giữ số bản sao bằng tạo/xoá Pod | nhịp 4, 5 | FACT | S4, S5 ("creating and deleting Pods as needed to reach the desired number") | verified | — | "Deployment giữ số bản sao" là đơn giản hoá hợp lệ (Deployment tạo ReplicaSet), không thành sai |
| C8 | Controller là vòng lặp không kết thúc, so sánh và điều chỉnh để gần desired; ẩn dụ bộ điều nhiệt | nhịp 5, 9 | FACT | S7 (mở lại): "non-terminating loop", "controllers are control loops", thermostat "closer to the desired state" | verified | — | "Controller là một vòng lặp" bám S7; không nói "tức thì" |
| C9 | Thiếu Pod thì (controller) tạo Pod mới | nhịp 5 | FACT | S5 | verified | minor | Hình nhịp 5 ghi Pod mới "tên mới". S9: Pod thay thế "may reuse the old Pod's .metadata.name" với UID khác. Với ReplicaSet tên thường có hậu tố ngẫu nhiên nhưng docs không hứa. Đề xuất: ghi "Pod mới" (bỏ "tên mới") hoặc coi đây là hình minh hoạ giả định |
| C10 | Scheduler chọn node cho Pod chưa gán; không node phù hợp thì Pod chờ | nhịp 6 | FACT | S8 (mở lại): "selects an optimal node...", "the pod remains unscheduled until the scheduler is able to place it" | verified | — | Vai tách đúng: nhịp 5 controller tạo, nhịp 6 Scheduler chỉ chọn node; S8 xác nhận scheduler không tạo Pod. Giữ thứ tự câu, không nói Scheduler tạo Pod |
| C11 | Pod tạm thời, có thể bị thay | nhịp 7 | FACT | S3 "relatively ephemeral, disposable"; S9 "replaced by a new, near-identical Pod"; S6 | verified | — | VO không nói Pod chuyển node (đúng S9) |
| C12 | Service cho một điểm truy cập không đổi để nơi khác tìm được ứng dụng | nhịp 7 | FACT (diễn giải) | S6: Service "method for exposing a network application"; vấn đề IP Pod đổi, "Enter Services"; "frontend clients should not need to be aware" khi Pod đổi. Trang không dùng từ "stable". Chỗ có mô tả cluster IP chỉ thấy "Kubernetes assigns this Service an IP address (the cluster IP)"; phần headless bị cắt | partially | minor | Diễn giải hợp lý, đã tự gắn cờ. Không nói IP cố định (đúng). Phương án sát docs hơn: "Service giúp nơi khác tìm được ứng dụng, dù các Pod phía sau thay đổi." (vẫn giữ được nghĩa; hình "một điểm truy cập" có thể giữ) |
| C13 | K8s không thay container; điều phối container chạy trên container runtime ở mỗi node | nhịp 8 | FACT (một phần là cách nói riêng) | S3, S10: "You need to install a container runtime into each node..."; S11 | verified phần runtime; "không thay container" unsupported nguyên văn | minor | Phần runtime đúng nguyên văn. "Không thay container" là diễn đạt của mình, hệ quả logic của S3/S10 nhưng không có trong docs, và hình ghi in hoa "KHÔNG thay container". Đề xuất VO: "Kubernetes không tự chạy container. Nó điều phối container chạy trên container runtime ở mỗi node." Hoặc giữ nguyên nếu chấp nhận hedge; không được nói "không thay Docker" |
| C14 | Ví dụ 3 bản sao/3 máy, 1 chết; "hiện tại 2 / mong muốn 3" | nhịp 1, 5 | ASSUMPTION | code | verified là giả định; có chữ "Ví dụ giả định" trong lời và hình | minor | "Một bản chết" mơ hồ: S9 nói container lỗi trong Pod thì kubelet "may try to restart that specific container" (không tạo Pod mới). Câu trả lời nhịp 5 ("thiếu một Pod thì tạo Pod mới") đúng cho trường hợp Pod biến mất. Đề xuất nhẹ: hook "rồi một bản biến mất" hoặc giữ vì đã gắn giả định; không chặn |

## Điểm rủi ro script tự nêu
- Điểm truy cập không đổi: partially, xem C12 (minor).
- Không thay container: xem C13 (minor).
- Controller tạo Pod, Scheduler chỉ chọn node: verified (S5, S8). Thứ tự nhịp 5 -> 6 không gây hiểu sai.
- Vòng lặp không kết thúc: verified bằng trang S7 gốc ("non-terminating loop"). S7 còn có "potentially, your cluster never reaches a stable state" nên "gần hơn" (không "ngay lập tức") đúng; VO/hình không nói "ngay" hay "mọi lỗi".
- Pod chờ khi không có node phù hợp: verified (S8).
- Không có: "Google tạo ra", "tự phục hồi mọi lỗi", số phiên bản K8s, kubectl, so sánh sản phẩm, "reconciliation". Đã rà VO và on-screen: sạch. `nginx:1.14.2` không hiện trên hình (đúng hướng dẫn).

## Code
- `research/code/reconcile_demo.py`: chạy lại `python3 -I` (Python 3.9.6), exit 0, `diff` với `reconcile_demo.out` rỗng. Output vòng 3: current=3 sau khi "tao pod-4 -> node-a" (lúc mất pod-1, current=2, có assert). Khớp ví dụ nhịp 5 (2 -> 3, Pod mới tên mới). Là mô hình giả định, không phải mã K8s; scheduler "ít Pod nhất" là giả định, script không nói đó là thuật toán thật và không hiện code trên hình.
- YAML: so từng dòng với S4 trang gốc, khớp; nếu hiện chỉ 2 dòng thì nguyên chữ.

## Hook & tiêu đề
Hook #1 được nội dung chứng minh (nhịp 3-5), có "giả định" trong lời và hình; không clickbait; không hứa "tự phục hồi mọi lỗi" (nhịp 6, 8 nêu giới hạn). Tiêu đề "Kubernetes giải quyết bài toán gì?" được trả lời bởi nhịp 3-9.

## Bảo mật, PII, ẩn danh
- [x] Không PII, không credential, không tên công ty/khách hàng
- [x] Không có EXPERIENCE nên không cần ẩn danh
- [x] Không phải nội dung SEC; không có lệnh cluster/cài đặt

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (C4, C9, C12, C13, C14). Không minor nào chặn gate; scriptwriter nên xem C12/C13 trước khi lên hình.
- Chưa mở: phần trang bị cắt sau ký tự 100000 (không chứa câu nào script dựa vào). TTS cần người nghe duyệt theo quy tắc phát âm.
- `gates.fact_check: passed`.

## Thay đổi sau gate (2026-12-08)

Áp dụng 5 minor, chỉ dùng đúng câu fact-checker đã đề xuất; không thêm ý mới; verdict và `gates.fact_check: passed` không đổi.

| Khẳng định | Cũ | Mới (câu do fact-checker đề xuất) |
|---|---|---|
| C12 (nhịp 7, lời) | "Service cho một điểm truy cập không đổi để nơi khác tìm được ứng dụng." | "Service giúp nơi khác tìm được ứng dụng, dù các Pod phía sau thay đổi." (chữ trên hình giữ "một điểm truy cập không đổi" theo đề xuất) |
| C13 (nhịp 8, lời) | "Kubernetes không thay container. Nó điều phối container chạy trên container runtime ở mỗi node." | "Kubernetes không tự chạy container. Nó điều phối container chạy trên container runtime ở mỗi node." |
| C13 (nhịp 8, hình) | "KHÔNG thay container / chạy trên container runtime (mỗi node)" | "Kubernetes điều phối container / cần container runtime ở mỗi node" |
| C9 (nhịp 5, hình/visual) | Pod mới "(tên mới)" | Pod mới (bỏ "tên mới") |
| C4 (nhịp 3, hình) | "trích từ tài liệu Kubernetes [S4]" | "trích 2 dòng từ tài liệu Kubernetes", đặt "…" giữa hai dòng; không hiện "[S4]" |
| C14 (nhịp 1, lời+hình) | "một bản chết" / "1 bản chết ✗" | "một bản biến mất" / "1 bản biến mất ✗" |

- Không cắt gì: VO đo bằng TTS (render.py) 64.0 s tổng gồm outro (outro bắt đầu 61.24 s), thấp hơn ngưỡng 82/88 s.

## Delta fact-check: bản dựng lại style spreadsheet (2026-12-08)

Phạm vi: so chữ trên màn hình của bản mới với `script.vi.md` (đã passed) và `research/sources.md`. Đối chiếu 3 nguồn: bảng "Chữ trên màn hình" ở `storyboard.md`, chuỗi `text:` thực tế trong `video/film.js` (ITEMS, COUNT/QUES/FLAG, tiêu đề cột, số hàng, phụ đề), và `captions/subtitles_vi.srt` + `video/timeline.json` (cues). Xem thêm các khung render từ `exports/*.vi.mp4` ở 0,1 s và 41,5 s. Không chạy lại `reconcile_demo.py` (code không đổi, không hiện trên hình).

| # | Chữ/khẳng định mới hoặc thay đổi | Kết quả | Mức |
|---|---|---|---|
| D1 | Tiêu đề cột `A` `B` `C` (film.js: `'ABC'[c]`) | Chữ vỏ phần mềm, không có khẳng định. Cột A/B/C tương ứng 3 node nhưng không gán nghĩa nào bằng chữ. OK | none |
| D2 | Số hàng 2…78 (`String(n + 2)`, n < 77) | Chỉ là số thứ tự hàng, không phải số liệu. OK | none |
| D3 | Thanh công thức lặp chữ ô đang chọn | `barState` trả đúng `it.text` của ô đang gõ/chọn; không có chuỗi nào khác ngoài ITEMS. Khung 0,1 s ("Ai tạo bản thay thế?") và 41,5 s ("chọn node cho Pod") khớp ô đang chọn. OK | none |
| D4 | Toàn bộ ITEMS (35 chuỗi nội dung) | Khớp từng chuỗi với bảng storyboard và on-screen của script (nhịp 1–9). `kind: Deployment`, `…`, `replicas: 3` đúng nguyên văn S4; không có `nginx:1.14.2`, không số phiên bản. OK | none |
| D5 | Cờ `Ví dụ giả định` ở hàng 1 đóng băng | Có từ khung 0 đến `b8_kub` = 50,25 s. Pod mới nhảy lên ô trống diễn ra 37,25–41,0 s (b5_tao, b6_phuhop), Pod thay ở nhịp 7 (bắt đầu 46,6 s), cả hai trong lúc cờ còn hiện (xác nhận ở khung 41,5 s). OK | none |
| D6 | "Pod mới nhảy lên ô trống" | Đây là mô tả minh hoạ trong storyboard/TREATMENT, KHÔNG phải nhãn chữ trên hình (không có chuỗi nào như vậy trong film.js). Là chuyển động, không có khẳng định kỹ thuật bằng lời. Điểm cần lưu ý: Pod mới ở ô cột 3 có thể gợi hiểu "Pod mới vào node thứ 3". S9 chỉ nói Pod bị thay bằng Pod mới, không nói node nào. Cờ giả định còn hiện nên chấp nhận được | minor (đã ghi trong storyboard "Chỗ cân nhắc") |
| D7 | Phụ đề burned-in | Cues trong timeline.json đúng với lời đọc (kể cả sửa C12/C13/C14: "Service giúp nơi khác tìm được ứng dụng, dù các Pod phía sau thay đổi", "không tự chạy container", "một bản biến mất"). OK | none |
| D8 | Nhãn `Pod`/`node` trong ô, dải chéo "đầy", Pod nét đứt "chờ" | Là minh hoạ, bám S8 (không node phù hợp thì Pod chờ). Không có số liệu mới. OK | none |
| D9 | Dòng `Giọng đọc tạo bằng TTS (AI)` ở cuối | Khai báo hợp lệ, không phải khẳng định kỹ thuật | none |

Rà số liệu/khẳng định mới: không có số liệu, tên công ty, năm, phiên bản, `kubectl`, "tự phục hồi mọi lỗi", Google. Chỉ có số 3, 2, 1 như ví dụ giả định cũ. Không có PII/credential.

Ghi chú không chặn gate:
- Khung 0,1 s: hai ô Pod đặc không có chữ `Pod` và các ô chưa có nhãn `node` (khác mô tả "3 thẻ node, mỗi thẻ 1 Pod" ở script). Chỉ là chênh lệch hình thức, không sai kỹ thuật; để QA xem có cần nhãn hay không.
- Storyboard nói "so với v1 chữ mới chỉ A B C và số hàng": khẳng định này đúng theo film.js.

Kết quả delta: Blocker 0 · Major 0 · Minor 1 (D6, đã chấp nhận có cờ). Verdict: giữ `gates.fact_check: passed`. Không sửa script hay storyboard; `status.yaml` không đổi.
