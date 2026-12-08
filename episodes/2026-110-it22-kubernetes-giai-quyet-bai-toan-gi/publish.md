# Publish — 2026-110-it22-kubernetes-giai-quyet-bai-toan-gi

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed` (chú thích trong file: "có điều kiện: người nghe VO"), `stage: production`. **Chưa publish-ready**: không chuyển stage cho tới khi người nghe VO và duyệt các mục bên dưới. `published` (TikTok, YouTube Shorts, Facebook Reels) để trống.
- Fact-check: passed. Lần kiểm đầu: 0 blocker, 0 major, 5 minor (C4, C9, C12, C13, C14); cả 6 chỗ sửa đã áp dụng vào script/hình ("Thay đổi sau gate"). **Delta bản dựng spreadsheet** (2026-12-08): 0 blocker, 0 major, 1 minor (D6: Pod mới ở cột 3 là minh hoạ, cờ giả định còn hiện nên chấp nhận). Xem [fact-check](fact-check.md). Bản dựng hiện hành là **spreadsheet** (`video/`, `exports/`); bản swiss-motion v1 (`video-swiss-motion-v1/`, `exports-swiss-motion-v1/`, `storyboard-swiss-motion-v1.md`) chỉ là lưu trữ, **không dùng** và không được QA.
- QA: một lượt, **PASSED có điều kiện** (0 blocker, 0 major, **8 minor m1–m8**), đo trên mp4 spreadsheet hiện hành. Xem [qa](qa.md). Reviewer **không nghe được âm thanh**; mọi phát biểu về giọng, nhạc, foley, đồng bộ nghe–nhìn là việc của người nghe.
- Việc còn mở trước khi đăng: người nghe toàn bộ VO theo danh sách bên dưới (nếu nghe sai phải sửa `pronunciation.tsv`, render lại VO, QA lại: **có thể thành blocker**), xem trên điện thoại, người xác nhận license sample bass Karoryfer, 24 fps chưa thử đăng bản nháp, 8 minor của QA (xem "Việc con người làm trước khi đăng").
- Lệch giữa các tài liệu (không chặn, nêu để người duyệt biết, không tự chọn im lặng):
  - **License nhạc**: `assets/LICENSES.md` còn ghi Karoryfer "xem LICENSE đi kèm gói mẫu; kiểm lại license trước khi đăng", trong khi qa.md (m7) dẫn `~/lemo-opuscar/core/audio/INSTRUMENTS.md` ghi Karoryfer (Sneakybass, erhu, Weresax) là **CC0 1.0, không bắt buộc ghi công**. Tôi không mở được INSTRUMENTS.md (ngoài repo) nên không tự xác nhận; `LICENSES.md` chưa được cập nhật. Người xác nhận lần cuối rồi sửa dòng này.
  - **Thời lượng**: qa.md đo video 65,50 s, audio 65,60 s; `timeline.json` `dur` 65,54 s; `storyboard.md` ghi 65,6 s; `vo.json` tổng 64,04 s (lời 60,64 s + outro 61,24–64,04 s) và fact-check ghi "64.0 s". Chênh nhỏ do đuôi lặng ~1,5 s và làm tròn; số đo trong file này lấy từ qa.md. Mốc nghe lấy từ `vo.json`, **không** từ cột thời điểm của script (script ước 72–82 s và các mốc 0–7/7–16/16–27/27–38/38–50/50–60/60–70/70–77/77–83 s, không còn đúng; qa.md ghi "VO 65 s" cũng là số làm tròn).
  - **Hình/lời nhịp 7**: chữ trên hình giữ "một điểm truy cập không đổi" (theo đề xuất fact-check C12), VO đã đổi thành "Service giúp nơi khác tìm được ứng dụng, dù các Pod phía sau thay đổi". Caption dùng cách nói của VO (bám S6), **không** viết "IP cố định".
  - Hình ghi "3 máy · 3 bản sao"; hai ô Pod ở khung 0 không có chữ "Pod" và các ô chưa có nhãn "node" (khác mô tả "3 thẻ node, mỗi thẻ 1 Pod" trong script); fact-check coi là chênh hình thức, qa.md m-hook chấp nhận.
  - `qa.md` m8 ("`publish.md` chưa có, cần dòng ghi chú TTS"): file này đã thêm dòng chân mô tả vào cả ba nền tảng, nên m8 coi như xử lý (người đăng vẫn phải giữ nguyên dòng đó khi dán).
  - `fact-check.md` tiêu đề "Kết quả: passed (… 5 minor)" là lần kiểm đầu; hai mục sau (Thay đổi sau gate, Delta spreadsheet) mới là hiện hành. Delta không chạy lại `reconcile_demo.py` (code không đổi, không hiện trên hình).
  - `status.yaml` còn `pillar`, `format`, `tool`, `owner` để trống và `languages: [vi, en]` dù bản en tạm dừng; không ảnh hưởng nội dung đăng, không sửa ở đây.
  - `storyboard.md` (bản spreadsheet) không có mục "Metadata đăng bài"; tiêu đề lấy từ backlog IT-22 "Kubernetes giải quyết bài toán gì?" và `status.yaml`; hashtag đặt theo `series/tech-shorts/publish-notes.md`. Beat sheet nằm ở `video/TREATMENT.md` §5 và §7 (tôi chưa đọc file này; mốc nghe lấy từ `vo.json` và `video/timeline.json`).
  - `research/sources.md` ghi trích nguyên văn qua công cụ fetch; fact-check đã tự mở lại S1, S3–S11 ngày 2026-12-08 (S2 không mở lại vì chỉ hỗ trợ khẳng định bị cấm).

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` (start đến start + duration; VO 64,04 s gồm outro; video 65,50 s theo qa.md); đối chiếu mốc gõ chữ trong `video/timeline.json` (mốc Whisper của producer). Cột "ASR" là chữ Whisper nhận ra trong `vo.json`/qa.md, **chỉ là cảnh báo, không phải kết luận**. Chưa ai nghe (reviewer không nghe được). Nghe liền toàn bộ MP4 trên loa điện thoại:

- [ ] 0,00–6,96 s (nhịp 1, hook): "Ví dụ giả định: ứng dụng chạy **ba** bản sao trên **ba** máy, rồi một bản biến mất. Ai tạo bản thay thế? Đó là việc của **Kubernetes**." Kiểm "Kubernetes" (nghe rõ, tự nhiên), số "3" đọc "ba" (2 lần), "ví dụ giả định" phải nghe rõ.
- [ ] 7,26–14,30 s (nhịp 2): "Kubernetes là hệ thống mã nguồn mở, tự động triển khai, mở rộng và quản lý ứng dụng **container**. Mỗi máy trong cụm gọi là một **node**." Kiểm "container", "node" (ASR ở nhịp 6 từng nghe "nốt").
- [ ] 14,60–22,52 s (nhịp 3): "Bạn khai báo **desired state**, ví dụ ba bản sao. Trong tài liệu chính thức, đó là dòng **replicas** của một **Deployment**." Kiểm **"desired state"** (lần 1 trong 2; mọi biến thể en_check FAIL, giữ nguyên chữ; ASR nghe "desire"), "replicas", "Deployment".
- [ ] 22,82–29,22 s (nhịp 4): "Bản sao chạy trong **Pod**, đơn vị triển khai nhỏ nhất. Thường bạn không tạo **Pod** trực tiếp, mà để **Deployment** giữ đúng số bản sao." **"Pod"** (tts `pod ,`, dấu phẩy là mẹo để en_check PASS; ASR "post"): nghe có ngắt lạ hay đọc "pót/pốt" không (2 lần trong nhịp).
- [ ] 29,52–38,32 s (nhịp 5): "**Controller** là một vòng lặp không kết thúc. Nó so sánh trạng thái hiện tại với **desired state** (lần 2), rồi điều chỉnh cho gần hơn, như bộ điều nhiệt. Thiếu một **Pod** thì tạo **Pod** mới." Kiểm "Controller", "desired state" (ASR "design"), 2 lần "Pod" (ASR "port"). Hình: thiếu Pod ở "hiện tại 2 ≠ mong muốn 3" là ví dụ giả định.
- [ ] 38,62–43,58 s (nhịp 6): "**Pod** mới cần chỗ chạy: **Scheduler** chọn **node** phù hợp. Không có **node** phù hợp thì **Pod** phải chờ." Kiểm "Scheduler", "node" (2 lần, ASR "nốt"), 2 lần "Pod" (mở câu: tts `pod , mới`).
- [ ] 43,88–49,96 s (nhịp 7): "**Pod** là tạm thời, có thể bị thay. **Service** giúp nơi khác tìm được ứng dụng, dù các **Pod** phía sau thay đổi." Kiểm "Service", 2 lần "Pod" (ASR "port").
- [ ] 50,26–55,86 s (nhịp 8): "Kubernetes không tự chạy container. Nó điều phối container chạy trên **container runtime** ở mỗi **node**." Kiểm cả cụm "container runtime", "không tự chạy" phải nghe rõ "không".
- [ ] 56,16–60,64 s (nhịp 9): "Nhớ nhé: bạn khai báo trạng thái mong muốn, Kubernetes liên tục kéo thực tế về gần đó." Nghe "gần đó" (hedge) rõ.
- [ ] 61,24–64,04 s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; nhãn "Giọng đọc tạo bằng TTS (AI)" trên hình từ ~62,75 s đến hết (qa.md; đứng yên 2,75 s).
- [ ] Toàn bộ: **số lần "Pod" (khoảng 8–9)** có đều và tự nhiên không; **nhạc nền** (marimba/xylophone/bass) có lấn lời không; **foley** gõ phím/Enter/cuộn có to quá không; **đồng bộ nghe–nhìn** (mốc gõ chữ lấy từ Whisper của producer, vd. Kubernetes 7,375 s, Pod 23,75 s, node 14,0 s, desired state 16,875 s) có lệch so với tiếng thật không; ngắt câu, tốc độ, hơi thở giữa các cue.

Nếu nghe thấy sai hay khó hiểu, sửa `pronunciation.tsv`, tạo lại beat tương ứng, chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai. (Tôi không tìm thấy `pronunciation.tsv` ở `assets/audio/` hoặc `assets/audio/vo.vi/`; checklist lấy từ `vo.json` (tts_text) và qa.md. Người nghe tìm đúng đường dẫn khi cần sửa.)

## Thông tin chung

- Chuỗi 210 tập công nghệ, IT-22 (mã chỉ để nội bộ, không đưa vào tiêu đề hay caption). Khái niệm: Kubernetes là hệ thống mã nguồn mở tự động triển khai, mở rộng, quản lý ứng dụng container (S1); node là máy trong cụm (S11); người dùng khai báo desired state (vd. 3 bản sao), Deployment Controller đưa trạng thái thực tế về desired state (S4); Pod là đơn vị triển khai nhỏ nhất, thường không tạo trực tiếp mà qua Deployment (S3, S4, S5); controller là vòng lặp không kết thúc, so sánh trạng thái hiện tại với desired state rồi điều chỉnh **gần hơn** (S7), thiếu Pod thì tạo Pod mới (S5); Scheduler chỉ chọn node cho Pod chưa được gán, không có node phù hợp thì Pod chờ (S8); Pod tạm thời, có thể bị thay bằng Pod mới (S3, S9); Service giúp nơi khác tìm được ứng dụng dù các Pod phía sau thay đổi (S6); Kubernetes không tự chạy container, nó điều phối container chạy trên container runtime ở mỗi node (S3, S10). Không có `[OPINION]` hay `[EXPERIENCE]` trong tập này. Ví dụ "3 máy · 3 bản sao · 1 bản biến mất", "hiện tại 2 / mong muốn 3" và việc Pod mới nhảy lên ô trống ở cột 3 là **giả định/minh hoạ**, không phải mã hay hành vi chắc chắn của Kubernetes; `research/code/reconcile_demo.py` chỉ là mô hình đơn giản (scheduler "ít Pod nhất" là giả định, không hiện trên hình).
- File: `exports/it22-kubernetes-giai-quyet-bai-toan-gi.vi.mp4` (bản dựng spreadsheet). Theo qa.md: H.264 High yuv420p 1080×1920, **24 fps**, AAC-LC 48 kHz stereo; video 65,50 s (trong mục tiêu 30–90 s), audio 65,60 s; **−14,2 LUFS**, LRA 1,4 LU, true peak **−1,9 dBTP** (≤ −1,5; astats oversample −1,94 dB). Loudnorm chạy một lần (build.log: trước −19,49 LUFS, −2,86 dBTP). Dung lượng MP4: chưa đo; người đăng kiểm trước khi tải lên. Chưa so với giới hạn tải từng nền tảng (docs/04 chưa xác minh). Tôi không tự đo lại số kỹ thuật.
- SRT: `captions/subtitles_vi.srt` (28 cue, ≤ 2 dòng, ≤ 30 ký tự/dòng; giống hệt `exports/subtitles_vi.srt` theo qa.md). Phụ đề đã cháy trong MP4. Không có bản tiếng Anh.
- Giọng Hải Đăng (TTS, VieNeu-TTS v3 Turbo, chạy local; chủ kênh xác nhận được dùng 2026-11-27 theo `assets/LICENSES.md`). Phong cách Lemo Opuscar `spreadsheet`. Asset: font Inter (SIL OFL 1.1), sample nhạc VCSL (CC0) và Karoryfer (**license cần người xác nhận**, xem phần Lệch), foley/sfx tổng hợp bằng code; chi tiết `assets/LICENSES.md`.
- Ảnh bìa: `exports/poster.jpg` (1080×1920; byte-identical với `video/out/still/po_6.0.jpg` theo qa.md, tức frame ~6,0 s). **Đã xem ảnh**: cờ vàng "Ví dụ giả định" ở hàng 1; hàng 3 "3 máy · 3 bản sao · 1 bản biến mất ✗"; hai ô Pod xanh đậm và một ô nét đứt đỏ có ✗; "Ai tạo bản thay thế?" (thanh công thức và hàng 8); phụ đề "Đó là việc của Kubernetes." Hiểu được khi tắt tiếng, căn quanh x=540. Lưu ý: **chữ "Kubernetes" chỉ có trong dòng phụ đề**, không có tiêu đề chữ riêng; hai ô Pod không có nhãn "Pod". Nếu muốn bìa có tên chủ đề rõ hơn, chọn frame khác (vd. cảnh "Kubernetes / mã nguồn mở…" ~7,4–14 s) hoặc nêu tên chủ đề ở caption. Vùng y > 1450 gần như trống; khi crop 4:5 hoặc 1:1 kiểm cờ, hàng 3 và phụ đề không bị cắt.
- Nhãn AI: Facebook Reels **bật** khai báo AI (docs/04: giọng TTS thuộc diện này); TikTok **bật** AI-generated (chưa xác minh điều kiện bắt buộc, giữ bật theo `series/tech-shorts/publish-notes.md`); YouTube Shorts không bắt buộc (hoạt hình đồ hoạ) nhưng giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Trên hình có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối (~62,75 s đến hết, qa.md). Kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không có dòng tình huống giả định của EXP; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S1) và dòng chân mô tả. Giới hạn ký tự từng nền tảng chưa xác minh (docs/04).
- Hashtag: không dấu, chữ thường, 5–7 thẻ (chủ đề: `#kubernetes #container #devops #hatang #congnghe`); `#Shorts` viết hoa (chỉ YouTube). Không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không mã tập trong tiêu đề/caption. Số viết bằng chữ số, khớp phụ đề ("3 bản sao", "2", "3"). Không số phiên bản Kubernetes, không năm, không số liệu hiệu năng, không tên sản phẩm/nhà cung cấp, không kubectl hay lệnh cài đặt, không so sánh Docker/Swarm/ECS.

### Nguồn

ID/URL theo `research/sources.md` của tập này (truy cập 2026-12-08, trang bản "latest", không ghi số phiên bản). **Chưa kiểm link trong lượt này** (không có công cụ web); fact-check đã tự mở lại S1, S3–S11 ngày 2026-12-08. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Kubernetes — trang chủ — https://kubernetes.io/ | hệ thống mã nguồn mở tự động hoá triển khai, mở rộng, quản lý ứng dụng container |
| S3 | A | Pods — https://kubernetes.io/docs/concepts/workloads/pods/ | Pod là đơn vị triển khai nhỏ nhất; cần container runtime ở mỗi node; thường không tạo Pod trực tiếp; Pod tạm thời |
| S4 | A | Deployments — https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ | khai báo desired state; Deployment Controller; manifest mẫu `kind: Deployment`, `replicas: 3` |
| S5 | A | ReplicaSet — https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ | duy trì số Pod bằng tạo/xoá Pod |
| S6 | A | Service — https://kubernetes.io/docs/concepts/services-networking/service/ | IP Pod đổi, Service giúp tìm ứng dụng |
| S7 | A | Controllers — https://kubernetes.io/docs/concepts/architecture/controller/ | control loop "non-terminating", đưa trạng thái "closer to the desired state", ví dụ bộ điều nhiệt |
| S8 | A | kube-scheduler — https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/ | chọn node cho Pod chưa gán; không node phù hợp thì Pod chờ |
| S10 | A | Container Runtimes — https://kubernetes.io/docs/setup/production-environment/container-runtimes/ | cần container runtime ở mỗi node |

Nguồn khác trong sources.md (S2 Overview, S9 Pod Lifecycle, S11 Nodes; đều hạng A) không đưa vào caption: S2 chỉ hỗ trợ khẳng định bị cấm, S9 và S11 là nguồn nền cho "Pod bị thay" và "node là máy". Không có nguồn hạng B/C được dẫn. Docs là bản "latest" tại thời điểm truy cập; video không nói số phiên bản.

### Bám fact-check

- Ví dụ "3 bản sao trên 3 máy, một bản biến mất", "hiện tại 2 / mong muốn 3" và việc Pod mới nhảy lên ô trống ở cột 3 là **giả định/minh hoạ** (fact-check C14, D6). Pod mới ở cột 3 **không** có nghĩa Pod mới được đặt vào node thứ 3: S9 chỉ nói Pod bị thay bằng Pod mới, không nói node nào. Mọi caption nhắc "ví dụ giả định" ngay từ câu đầu.
- Phân vai: **controller/ReplicaSet tạo Pod mới; Scheduler chỉ chọn node** (S5, S8). Không viết "Scheduler tạo Pod".
- Controller "đưa trạng thái thực tế về **gần** desired state", là vòng lặp không kết thúc (S7: có thể không bao giờ đạt trạng thái ổn định). Không viết "ngay lập tức", "luôn đúng", "tự động sửa mọi thứ".
- "Không có node phù hợp thì Pod chờ" (S8) là giới hạn được nêu trong video; không viết "Kubernetes luôn tự chạy lại ứng dụng".
- Service: "giúp nơi khác tìm được ứng dụng dù các Pod phía sau thay đổi" (diễn giải S6, fact-check C12 partially). Không viết "IP cố định" hay "địa chỉ không bao giờ đổi".
- Container: "Kubernetes không tự chạy container; nó điều phối container chạy trên container runtime ở mỗi node" (S3, S10). Không viết "không thay Docker", không nhắc dockershim hay số phiên bản.
- YAML chỉ hai dòng trích nguyên văn từ manifest mẫu của S4 (`kind: Deployment`, `replicas: 3`); không hiện `nginx:1.14.2`; không hiện "[S4]" trên hình.
- Không viết: "Google tạo ra Kubernetes" (sources.md: không có câu nguồn), "tự phục hồi mọi lỗi" (sai theo S9), số năm/phiên bản, kubectl, "reconciliation", so sánh sản phẩm, benchmark.
- Không `[OPINION]`, không `[EXPERIENCE]`, không PII, không credentials, không tên công ty/khách hàng. Không phải nội dung SEC; không có lệnh cluster/cài đặt.

## TikTok

Caption vi:

```text
Ví dụ giả định: ứng dụng chạy 3 bản sao trên 3 máy, rồi một bản biến mất. Ai tạo bản thay thế? Với Kubernetes, bạn khai báo desired state (vd. 3 bản sao); controller liên tục so sánh trạng thái hiện tại với desired state rồi điều chỉnh cho gần hơn, thiếu Pod thì tạo Pod mới. Scheduler chọn node cho Pod; không có node phù hợp thì Pod phải chờ. Ví dụ chỉ là minh hoạ giả định.

Nguồn: https://kubernetes.io/ (hạng A) · https://kubernetes.io/docs/concepts/architecture/controller/ (hạng A, controller)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#kubernetes #container #devops #hatang #congnghe
```

Bật nhãn AI-generated.

## YouTube Shorts

Tiêu đề: **Kubernetes giải quyết bài toán gì?** (34 ký tự)

Biến thể: **Kubernetes giải quyết bài toán gì? Desired state và controller** (khoảng 62 ký tự) · hoặc bản có số tập nếu chủ kênh chốt quy ước: **Kubernetes giải quyết bài toán gì? (Công nghệ #22)** (chuỗi chưa có quy ước số tập; chỉ dùng nếu chủ kênh chốt). Tất cả < 100 ký tự.

Mô tả vi:

```text
Ví dụ giả định: ứng dụng chạy 3 bản sao trên 3 máy, rồi một bản biến mất. Ai tạo bản thay thế?

Kubernetes là hệ thống mã nguồn mở tự động triển khai, mở rộng và quản lý ứng dụng container. Mỗi máy trong cụm gọi là một node. Thay vì ra lệnh từng bước, bạn khai báo desired state (ví dụ 3 bản sao, là dòng replicas trong một Deployment). Ứng dụng chạy trong Pod, đơn vị triển khai nhỏ nhất; thường bạn không tạo Pod trực tiếp mà để Deployment giữ đúng số bản sao.

Controller là một vòng lặp không kết thúc: nó so sánh trạng thái hiện tại với desired state rồi điều chỉnh cho gần hơn, như bộ điều nhiệt. Thiếu một Pod thì tạo Pod mới. Scheduler chỉ chọn node cho Pod; không có node phù hợp thì Pod phải chờ.

Pod là tạm thời, có thể bị thay. Service giúp nơi khác tìm được ứng dụng, dù các Pod phía sau thay đổi. Kubernetes không tự chạy container: nó điều phối container chạy trên container runtime ở mỗi node.

Ví dụ 3 bản sao, "hiện tại 2 / mong muốn 3" và việc Pod mới xuất hiện ở ô nào trên hình là giả định minh hoạ, không phải hành vi chính xác của một cụm thật.

Nguồn:
S1 — Kubernetes: https://kubernetes.io/
S4 — Deployments: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
S7 — Controllers: https://kubernetes.io/docs/concepts/architecture/controller/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#kubernetes #container #devops #hatang #congnghe #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề (phụ đề đã cháy trong MP4). Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio.

## Facebook Reels

Tiêu đề: **Kubernetes giải quyết bài toán gì? Ai tạo bản thay thế khi một bản biến mất**

Caption vi:

```text
Ví dụ giả định: ứng dụng chạy 3 bản sao trên 3 máy, rồi một bản biến mất, ai tạo bản thay thế? Với Kubernetes, bạn khai báo desired state (vd. 3 bản sao); controller là vòng lặp không kết thúc, so sánh trạng thái hiện tại với desired state rồi điều chỉnh cho gần hơn, thiếu Pod thì tạo Pod mới. Scheduler chỉ chọn node cho Pod, và không có node phù hợp thì Pod phải chờ. Ví dụ là giả định minh hoạ, không phải hành vi chính xác của một cụm thật.

Nguồn hạng A: https://kubernetes.io/docs/concepts/architecture/controller/
Đọc thêm (hạng A): https://kubernetes.io/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#kubernetes #container #devops #hatang #congnghe
```

Bật công cụ khai báo AI khi đăng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khai báo "trạng thái mong muốn" thay vì ra lệnh từng bước: theo bạn, cách này giúp ích và gây khó khăn ở điểm nào? (Chỉ cần nói nguyên tắc, đừng chia sẻ cấu hình hay tên hệ thống thật.)**

Nội dung ghim:

> Điểm mấu chốt của video: bạn khai báo desired state (vd. 3 bản sao); controller là vòng lặp không kết thúc, liên tục đưa trạng thái thực tế về **gần** desired state, thiếu Pod thì tạo Pod mới. Scheduler chỉ chọn node cho Pod; không có node phù hợp thì Pod phải chờ. Pod là tạm thời; Service giúp nơi khác tìm được ứng dụng dù các Pod phía sau thay đổi. Kubernetes điều phối container chạy trên container runtime ở mỗi node. Ví dụ 3 bản sao, "hiện tại 2 / mong muốn 3" và vị trí Pod mới trên hình là giả định minh hoạ. Nguồn A: S1 https://kubernetes.io/ ; S4 https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ ; S7 https://kubernetes.io/docs/concepts/architecture/controller/

Trả lời comment: giữ đúng "gần hơn/gần đó", "giả định", "thiếu Pod thì tạo Pod mới" (controller tạo, Scheduler chỉ chọn node). Không nói "Kubernetes tự phục hồi mọi lỗi", "ngay lập tức", "luôn giữ ứng dụng chạy", không "Google tạo ra", không số phiên bản hay năm, không kubectl hay lệnh cài đặt, không so sánh Docker/Swarm/ECS hay nêu sản phẩm cloud, không "không thay Docker", không "IP cố định" cho Service, không nói Pod mới "được đặt vào node thứ 3" hay "chuyển node" (video chỉ nói Pod bị thay bằng Pod mới). Không hướng dẫn cấu hình cụm thật. Nếu có người kể trải nghiệm công việc thật, không trích tên công ty hay dữ liệu nội bộ, không yêu cầu hay nhắc lại cấu hình/tên hệ thống thật của người bình luận.

## Gợi ý tập tiếp theo

Theo `backlog/ke_hoach_210_video_cong_nghe.md` (series IT, chặng 3; tôi chỉ dựa vào `publish.md` của IT-23 và IT-24, chưa đọc lại bảng backlog hay §9 trong lượt này), IT-23 "Reverse Proxy là gì?" là tập kế tiếp (`episodes/2026-111-it23-reverse-proxy-la-gi/`, đã có `publish.md`, chưa publish-ready), rồi IT-24 "Firewall bảo vệ hệ thống thế nào?" (`episodes/2026-112-it24-firewall-bao-ve-he-thong-the-nao/`). Chỉ là gợi ý, không hứa ngày phát hành; thứ tự đăng thực tế theo lịch xoay vòng §9 của backlog (chưa đọc lại §9 ở đây). Liên hệ chủ đề: Kubernetes quản lý nhiều bản sao ứng dụng; reverse proxy là điểm đứng trước các backend, chia request về đúng backend, nên là bước nối tự nhiên. Khi trả lời comment hỏi các tập này, chỉ nói sẽ có tập riêng, không nêu nội dung chưa qua gate.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên. Ưu tiên (theo qa.md): "**Pod**" (~8–9 lần, tts `pod ,`, ASR từng nghe "post/port"), "**desired state**" (2 lần: nhịp 3 ở ~16,9 s và nhịp 5 ở ~33,0 s; en_check mọi biến thể FAIL), "Kubernetes", "Scheduler", "Deployment", "controller", "replicas", "container runtime", "node", "Service", số "3" đọc "ba" (nhịp 1, 3), **nhạc có lấn lời không**, **foley** gõ phím/cuộn có to quá không, **mốc gõ chữ** có lệch so với tiếng thật không, câu **outro** và nhãn TTS. Nếu nghe sai: sửa `pronunciation.tsv`, render lại VO, QA lại; **có thể thành blocker**.
2. Xem MP4 trên điện thoại ở từng ứng dụng: hook khi tắt tiếng, cỡ chữ (nhỏ nhất ≈ 30–32 px theo qa.md, sát ngưỡng), phụ đề (mực cuối y=1432, ≤ 1440), safe zone, crop ảnh bìa (poster không có tiêu đề chữ riêng).
3. 8 minor của QA, chấp nhận nhưng nên nhìn lại:
   - m1 (38,0–38,2 s; 61,0–61,3 s; vài nhịp cuộn): hàng dưới cùng bị cắt ngang ở mép vùng bảng (y≈1300) trong cú cuộn trang ("→ tạo Pod mới", "điều phối container"); đọc được ở frame kế.
   - m2 (thanh công thức, lúc gõ chữ): chữ mọc từ mép trái, tâm mực lệch −230…0 px trong ≤ 1 s; chữ xong đúng tâm. Ngoại lệ đã ghi trong storyboard.
   - m3 (7,2–7,4 s; 61,04–61,24 s): hộp phụ đề vàng thu thành thanh mỏng rỗng ~0,2 s giữa hai cue.
   - m4 (2,0–3,0 s, zoom 1,04×; xác nhận ở ~2,5 s): viền nét đứt của ô "Ai tạo bản thay thế?" bị cắt ở mép x240/x840; chữ không bị cắt.
   - m5 (~37,9–38,6 s, nhịp 5): ô Pod mới (xanh lá) chạm cạnh phải và cạnh dưới vòng chọn nét đứt xanh; có chủ đích nhưng sát mép, có thể dịch vào 4–6 px.
   - m6 (phụ đề cue 4, 21–22): ngắt giữa từ ghép "hệ / thống", "ứng / dụng".
   - m7 (`assets/LICENSES.md`): **người xác nhận license sample bass Karoryfer** (INSTRUMENTS.md ghi CC0 1.0, không bắt buộc ghi công; LICENSES.md còn "kiểm lại") rồi cập nhật dòng LICENSES.md thành CC0 kèm dẫn INSTRUMENTS.md. Chưa xong thì không đăng.
   - m8 (`publish.md` chưa có): đã tạo file này; giữ nguyên dòng TTS khi dán.
   - Cũng nhớ: lưu ý D6 của fact-check (Pod mới ở cột 3 chỉ là minh hoạ; cờ "Ví dụ giả định" còn hiện đến ~50,125 s). Hai ô Pod ở frame đầu không có nhãn "Pod".
4. 24 fps theo chuẩn Lemo chưa xác nhận thực nghiệm trên từng nền tảng; chưa thử đăng bản nháp. Xem sau khi tải lên bản nháp.
5. Đo dung lượng MP4 và kiểm giới hạn dung lượng/thời lượng/ký tự caption của TikTok, YouTube Shorts, Facebook Reels (65,50 s, trong mục tiêu 30–90 s; docs/04 ghi giới hạn nền tảng chưa xác minh).
6. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả (nguyên văn) và tối thiểu một link hạng A (S1) trên mỗi caption (ghi chú: caption TikTok/Facebook hiện dẫn S1 và S7; nếu phải cắt, giữ S1).
7. Mở lại S1, S4, S7 (và S3, S5, S6, S8, S10 nếu dùng) vì chưa kiểm link ở đây; đối chiếu caption không thêm "tự phục hồi mọi lỗi", "Google tạo ra", số phiên bản, kubectl, "không thay Docker", "IP cố định", và "gần hơn", "giả định" vẫn còn.
8. Chọn ảnh bìa (`exports/poster.jpg` ~6,0 s hoặc frame khác có tên "Kubernetes"), kiểm SRT hiển thị đúng, không thêm lớp phụ đề che nội dung.
9. Chọn lịch, tự đăng. Sau khi đăng mới ghi URL vào `status.yaml`. Agent không publish.
