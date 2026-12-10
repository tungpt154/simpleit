# Publish — 2026-109-it21-docker-khac-virtual-machine-the-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed` (QA lần 2), `stage: production`. **Chưa publish-ready**: không chuyển stage cho tới khi người nghe VO và duyệt các mục bên dưới.
- Fact-check: passed (0 blocker, 0 major, minor #1–#5 + ghi chú #6), kèm "Thay đổi sau gate" (6 đề xuất minor đã áp dụng vào script) và "Delta fact-check chữ trên hình" (0 lỗi cần đổi hình; điều kiện cho nhãn "process isolation" nằm dưới thanh "Windows" đã được sửa sau QA lần 1). Xem [fact-check](fact-check.md).
- QA: QA lần lượt hai lượt. Lần 1 **FAILED** (3 major: M1 nhãn "process isolation" đứng riêng, M2 thiếu nhãn TTS trên hình, M3 outro không có phụ đề cháy), producer đã sửa. **Lần 2 PASSED** (0 blocker, 0 major) trên mp4 mới; đây là lần dùng cho mọi số đo trong file này. Số đo lần 1 là bản cũ, không dùng. Xem [qa](qa.md). Reviewer **không nghe được âm thanh**; mọi phát biểu về giọng, nhạc, khoảng lặng là việc của người nghe.
- Việc còn mở trước khi đăng: nghe toàn bộ VO (đặc biệt "Kernel" ở nhịp 6), xem trên điện thoại, chủ kênh xác nhận minor m1 (trang 8/9 một cột với khung nét đứt), kiểm 24 fps trên từng nền tảng (chưa thử đăng bản nháp), kiểm nguồn gốc sample `electric_bass` (FreePats, CC0) khi publish, mở lại link nguồn.
- Lệch giữa các tài liệu (không chặn):
  - Script v1.0 có cột thời điểm ước lượng đến 90 s, header ước lượng 75–82 s; thực tế VO 78,12 s (gồm outro) theo `vo.json`, video 79,625 s. Mốc lấy từ `vo.json`, không từ script.
  - Nhãn "process isolation" **không có trong lời đọc** (lấy từ cột Visual của script nhịp 8, tên chế độ Windows trong S12). Trên hình nó phải nằm dưới thanh "Windows" (sửa sau QA lần 1, QA lần 2 xác nhận). Caption chỉ nhắc "process isolation" trong ngữ cảnh Windows, không dùng nó làm tên chung cho container.
  - Hình hook vẽ VM chỉ có phần mềm + kernel (không vẽ guest OS), tầng guest OS có ở trang 2 (fact-check delta: chấp nhận).
  - Trang 9 "container: chung kernel" không hedge "Linux thông thường" và VO nhịp 9 cũng không hedge (qa.md m7, fact-check C17: chấp nhận vì trang 3 và 8 đã nêu ngoại lệ). Caption luôn hedge "container Linux thông thường".
  - Storyboard nói nhãn TTS xám 32 px đứng yên "≥ 4,3 s"; qa.md đo từ 75,33 s đến hết 79,6 s (khoảng 4,3 s). Khớp.
  - `pronunciation.tsv` cột tts viết "Dokker"/"Kernel"/"mac"; phụ đề và hình dùng chữ gốc "Docker"/"kernel"/"Mac" (qa.md xác nhận). Không phải lỗi.
  - Tôi chưa đối chiếu lại toàn bộ frame render; phần chữ trên hình dựa vào qa.md, storyboard và fact-check delta. Đã xem `exports/poster.jpg` (xem mục Thông tin chung).

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (VO 78,12 s gồm outro; video 79,625 s). Mọi mục trong `pronunciation.tsv` đang là `ear?`; chưa ai nghe. Nghe liền toàn bộ MP4 trên loa điện thoại:

- [ ] 0,00–9,12 s (nhịp 1): hook "Ví dụ giả định… hai virtual machine, hay hai container? Một khác biệt cốt lõi nằm ở kernel." Kiểm "virtual machine", "container", "kernel" cuối câu. Khoảng lặng 8,12–8,53 s (theo qa.md): nghe có tự nhiên không.
- [ ] 9,42–18,38 s (nhịp 2): "hypervisor"; **"guest O S"** (ASR nghe "os"; đọc từng chữ cái "O S"); "kernel riêng".
- [ ] 18,68–26,44 s (nhịp 3): **"boot"** (ASR nghe "bút"; phải nghe là "bu-t" tiếng Anh, không thành "bút"); "Container Linux thông thường"; "process"; "kernel của máy chủ".
- [ ] 26,74–34,50 s (nhịp 4): **"cơ chế"** (ASR nghe "cửa chỉ"; kiểm có rõ "cơ chế chính"); "namespace"; "cgroups" (kiểm không bị đọc thành từ lạ).
- [ ] 34,80–40,56 s (nhịp 5): **"Docker" đọc theo tts "Dokker"** (en_check: nguyên chữ ASR nghe "docking"; kiểm có nghe là "Docker" tự nhiên không, không lạ tai); **"OCI"** (viết "OCI", en_check "O C I" FAIL; kiểm nghe ra "O-C-I" hay một từ lạ).
- [ ] 40,86–49,26 s (nhịp 6): **"Kernel" (ASR nghe "con am", rủi ro lớn nhất của tập)** ở câu "không chứa kernel" cuối câu 1; "layer", "image".
- [ ] 49,56–58,92 s (nhịp 7): **"mac" viết thường** ("trên Mac hay Windows"; en_check "Mac" FAIL, "mac" PASS); "Dokker Desktop"; "Kernel Linux"; "virtual machine Linux".
- [ ] 59,22–68,66 s (nhịp 8): **"ranh giới cô lập"** (ASR nghe "danh… quốc"; kiểm "ranh" không thành "danh", "cô lập" không thành "quốc lập"); **"Hyper V isolation"** (bỏ gạch nối trong tts); "Kernel" lặp 3 lần. Khoảng lặng 62,3–63,3 s (theo qa.md): nghe có tự nhiên không, và có khớp với lúc thanh "Windows" vào hình (~63,2 s).
- [ ] 68,96–74,72 s (nhịp 9): **"mang kernel riêng"** (ASR nghe "bằng"; kiểm "mang" rõ); "có thể kết hợp".
- [ ] Khoảng lặng 74,72–75,32 s; 75,32–78,12 s outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; nhãn TTS xám hiện từ 75,33 s đến hết.
- [ ] Nhạc/foley không lấn lời; ngắt câu tự nhiên.

Nếu nghe thấy sai hay khó hiểu, tạo lại beat tương ứng, chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Chuỗi 210 tập công nghệ, IT-21 (mã chỉ để nội bộ, không đưa vào tiêu đề hay caption). Khái niệm: virtual machine có hypervisor cung cấp phần cứng ảo, mỗi VM có guest OS và kernel riêng; container là process chạy cô lập, container Linux thông thường dùng chung kernel của máy chủ và không boot hệ điều hành riêng; trên Linux kernel có namespace (góc nhìn riêng) và cgroups (giới hạn tài nguyên); Docker là một công cụ làm việc với container, container là khái niệm rộng hơn, có chuẩn OCI; image là các layer chỉ đọc không chứa kernel, container thêm một lớp ghi mỏng; Docker Desktop trên Mac/Windows chạy container Linux trong một VM Linux; ranh giới cô lập của container phụ thuộc kernel dùng chung, Windows có Hyper-V isolation (mỗi container trong VM, kernel riêng); hai thứ có thể kết hợp. Ví dụ hook là **giả định**.
- File: `exports/it21-docker-khac-virtual-machine-the-nao.vi.mp4`. Theo qa.md (QA lần 2, đo trên mp4 hiện hành): H.264 High yuv420p 1080×1920, **24 fps**, AAC-LC 48 kHz stereo; video 79,625 s (trong mục tiêu 30–90 s), audio 79,60 s; −14,0 LUFS, LRA 1,7 LU, true peak −2,2 dBTP (≤ −1,5). Dung lượng MP4: chưa đo trong lượt này; người đăng kiểm trước khi tải lên. docs/04 không nêu giới hạn dung lượng; chưa so với giới hạn tải từng nền tảng. Tôi không tự đo lại số kỹ thuật.
- SRT: `captions/subtitles_vi.srt` (32 cue; giống hệt `exports/subtitles_vi.srt` theo qa.md). Phụ đề đã cháy trong MP4, **kể cả cue 32 outro** (sửa sau QA lần 1). Không có bản tiếng Anh.
- Giọng Hải Đăng (TTS, chủ kênh cho phép 2026-11-27 theo qa.md của các tập cùng chuỗi). Phong cách Lemo Opuscar (swiss-motion). Asset và giấy phép: `assets/LICENSES.md`; qa.md m9: `electric_bass` ghi FreePats/CC0 theo INSTRUMENTS.md của thư viện Lemo (khớp), **chưa đối chiếu nguồn gốc FreePats**; hi-hat là tick tổng hợp (không cần license); VCSL, Inter OFL, VieNeu Apache-2.0 đủ dòng.
- Ảnh bìa: `exports/poster.jpg` (1080×1920, frame 0,5 s). Đã xem ảnh: cờ "Ví dụ giả định", tiêu đề 2 dòng "VIRTUAL MACHINE hay CONTAINER?", dòng "khác biệt: kernel" (kernel màu xanh), hai ngăn xếp cạnh nhau (VM: 2 ô phần mềm + kernel trên hypervisor; container: 2 ô phần mềm trên một kernel dùng chung) trên thanh "máy chủ", nhãn "virtual machine" / "container". Hook đủ thông tin, căn giữa (tâm 539,5); chưa có hộp phụ đề ở frame này (qa.md m6), không ảnh hưởng. Phần dưới khung (y > 1300) để trống nên khi nền tảng crop 4:5 hoặc 1:1, kiểm tiêu đề không bị cắt. Xem crop từng nền tảng.
- Nhãn AI: Facebook Reels **bật** khai báo AI; TikTok **bật** AI-generated; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ) nhưng giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Trên hình có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Kiểm lại giao diện trước đăng.
- Lịch đăng do người chọn; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không có dòng tình huống giả định của EXP; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S2) và dòng chân mô tả.
- Hashtag: không dấu, chữ thường, 5–7 thẻ; `#Shorts` viết hoa (YouTube). Không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không số khởi động/dung lượng/hiệu năng, không "nhẹ hơn/nhanh hơn", không tên sản phẩm ngoài những gì có trong video (Docker, Docker Desktop, Linux, Windows, Mac, Hyper-V). Số trong caption viết bằng chữ số, khớp phụ đề (video không có số trong lời; chỉ "2" của ví dụ giả định nếu cần).

### Nguồn

ID/URL theo `research/sources.md` của tập này. Chưa kiểm link trong lượt này (không có công cụ web); fact-check đã mở lại S1, S2, S3, S4, S6, S7, S10, S11, S12, S15, S16 ngày 2026-12-08. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S2 | A | Docker Docs, What is a container? — https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/ | Container là process chạy cô lập; VM "pretending to be a whole computer"; container dùng chung kernel; Docker Desktop chạy container Linux trong Linux VM |
| S1 | A | Docker Docs, Docker overview — https://docs.docker.com/get-started/docker-overview/ | VM boot OS riêng gồm kernel riêng; container chia sẻ kernel host; image không có kernel; container Linux cần kernel Linux |
| S6 | A | Linux man-pages, namespaces(7) — https://man7.org/linux/man-pages/man7/namespaces.7.html | Định nghĩa namespace |
| S7 | A | Linux man-pages, cgroups(7) — https://man7.org/linux/man-pages/man7/cgroups.7.html | cgroups giới hạn và theo dõi tài nguyên nhóm process |
| S12 | A | Microsoft Learn, Windows containers: Isolation modes — https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/hyperv-container | Process isolation (chung kernel) và Hyper-V isolation (mỗi container trong VM, kernel riêng) |
| S10 | A | OCI Runtime Specification, spec.md — https://github.com/opencontainers/runtime-spec/blob/main/spec.md | OCI là chuẩn cho container, không riêng Docker |

Nguồn khác trong sources.md (S3, S4, S5, S8, S9, S11, S13–S16, đều hạng A) không đưa vào caption. Không có nguồn hạng B/C được dẫn.

### Bám fact-check

- **Chỉ nói chung kernel cho "container Linux thông thường"**. Không viết "container luôn chung kernel" hay "container không bao giờ có kernel riêng". Windows có Hyper-V isolation: mỗi container trong một VM, kernel riêng (S12, dùng "effectively gets its own kernel").
- Không số khởi động / dung lượng / hiệu năng. **Không dùng** câu "starts in about a second" hay "smaller and starts faster" của S1/S2, dù dẫn S2.
- Không "container nhẹ hơn VM", không "container yếu hơn VM", không "VM an toàn hơn". Chỉ nói **"ranh giới cô lập phụ thuộc kernel dùng chung"**.
- Không gán cơ chế namespace/cgroups cho định nghĩa của docs Docker (các trang overview/what-is-a-container không nhắc chúng). Chỉ ghi: "trên Linux, kernel cung cấp namespace và cgroups" và dẫn **S6/S7**, không dẫn S1/S2 cho câu này.
- Docker là **một công cụ** làm việc với container; container là khái niệm rộng hơn, có chuẩn OCI. Đây là diễn giải (S10 không nhắc Docker): không dùng chữ "chỉ" mang sắc thái hạ thấp, không viết "Docker = container".
- "VM giống máy tính ảo, giả làm cả một máy tính" (S2); không gọi VM là emulator.
- "Process isolation" chỉ nhắc cạnh "Windows" và đối trọng "Hyper-V isolation"; không viết thành tên chế độ chung của container, không thêm "yếu/an toàn".
- Docker Desktop trên Mac hoặc Windows chạy container Linux trong VM Linux: bám S1/S2 (câu nguyên văn trong cả hai). Không dẫn S16 làm nguồn chính cho "Mac".
- Số layer trong video là minh hoạ: không nêu số layer thật; không nói gì về volume (lớp ghi mất khi xoá container chỉ nói theo S3/S4).
- Không có `[OPINION]` / `[EXPERIENCE]` nên caption không thêm ý kiến cá nhân. Duy nhất phần hư cấu là **ví dụ hook giả định** (đã có nhãn "Ví dụ giả định" trong VO, hình và caption). Không nội dung bảo mật khai thác, không PII.

## TikTok

Caption vi:

```text
Ví dụ giả định: một máy chủ cần chạy hai phần mềm. Dùng hai virtual machine hay hai container? Một khác biệt cốt lõi nằm ở kernel. Mỗi virtual machine có guest OS và kernel riêng; container Linux thông thường là process chạy cô lập, dùng chung kernel của máy chủ. Ranh giới cô lập phụ thuộc kernel dùng chung, và Windows còn có Hyper-V isolation với kernel riêng. Docker là một công cụ làm việc với container.

Nguồn: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/ (hạng A) · https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/hyperv-container (hạng A)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#docker #container #virtualmachine #kernel #linux #devops
```

Bật nhãn AI-generated.

## YouTube Shorts

Tiêu đề: **Docker khác Virtual Machine thế nào?** (37 ký tự)

Biến thể: **Docker khác Virtual Machine thế nào? Khác nhau ở kernel** (khoảng 56 ký tự) · hoặc bản có số tập nếu chủ kênh chốt quy ước: **Docker khác Virtual Machine thế nào? (Công nghệ #21)** (chuỗi chưa có quy ước số tập; chỉ dùng nếu chủ kênh chốt).

Mô tả vi:

```text
Ví dụ giả định: một máy chủ cần chạy hai phần mềm, mỗi phần mềm cần môi trường riêng. Dùng hai virtual machine, hay hai container? Một khác biệt cốt lõi nằm ở kernel.

Virtual machine giống một máy tính ảo: hypervisor cung cấp phần cứng ảo, nên mỗi virtual machine có guest OS riêng và kernel riêng. Container là một process bình thường chạy cô lập; container Linux thông thường dùng chung kernel của máy chủ và không boot hệ điều hành riêng. Trên Linux, kernel cung cấp hai cơ chế chính: namespace cho mỗi nhóm process một góc nhìn riêng, cgroups giới hạn tài nguyên nhóm đó được dùng.

Docker là một công cụ làm việc với container; container là khái niệm rộng hơn, có cả chuẩn OCI. Image gồm các layer chỉ đọc và không chứa kernel; khi chạy, container thêm một lớp ghi mỏng ở trên. Vì container Linux cần kernel Linux, trên Mac hay Windows, Docker Desktop chạy container Linux bên trong một virtual machine Linux.

Vì dùng chung kernel, ranh giới cô lập của container phụ thuộc vào kernel đó. Windows có chế độ Hyper-V isolation: mỗi container nằm trong một virtual machine với kernel riêng. Hai thứ này cũng có thể kết hợp.

Nguồn:
S2 — Docker Docs, What is a container?: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
S6 — Linux man-pages, namespaces(7): https://man7.org/linux/man-pages/man7/namespaces.7.html
S12 — Microsoft Learn, Windows containers: Isolation modes: https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/hyperv-container

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#docker #container #virtualmachine #kernel #linux #devops #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề (phụ đề đã cháy trong MP4). Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio.

## Facebook Reels

Tiêu đề: **Docker khác Virtual Machine ở đâu? Thử nhìn từ kernel**

Caption vi:

```text
Ví dụ giả định: chạy hai phần mềm trên một máy chủ bằng hai virtual machine hay hai container? Một khác biệt cốt lõi nằm ở kernel: mỗi virtual machine có kernel riêng, còn container Linux thông thường là process chạy cô lập, dùng chung kernel của máy chủ. Ranh giới cô lập phụ thuộc kernel dùng chung; Windows còn có Hyper-V isolation với kernel riêng cho mỗi container.

Nguồn hạng A: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
Đọc thêm (hạng A): https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/hyperv-container

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#docker #container #virtualmachine #kernel #linux #devops
```

Bật công cụ khai báo AI khi đăng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong ví dụ giả định, một máy chủ chạy hai phần mềm cần môi trường riêng. Bạn sẽ hỏi gì về kernel trước khi chọn giữa virtual machine và container?**

Nội dung ghim:

> Điểm mấu chốt của video: mỗi virtual machine có guest OS và kernel riêng; container Linux thông thường dùng chung kernel của máy chủ, nên ranh giới cô lập của nó phụ thuộc vào kernel đó. Windows có Hyper-V isolation, mỗi container nằm trong một virtual machine với kernel riêng. Docker là một công cụ làm việc với container, container là khái niệm rộng hơn (có chuẩn OCI). Ví dụ mở đầu là giả định. Nguồn A: S2 https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/ ; S12 https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/hyperv-container

Trả lời comment: giữ đúng "container Linux thông thường", "ranh giới phụ thuộc kernel dùng chung" và "Windows có Hyper-V isolation". Không nói "container luôn chung kernel", "container nhẹ hơn / yếu hơn VM", "VM an toàn hơn", không nêu số thời gian khởi động hay dung lượng. Không khẳng định cấu hình bảo mật cụ thể hay cách vượt ranh giới cô lập (nội dung chỉ ở mức giáo dục). Không gán namespace/cgroups cho định nghĩa của docs Docker; dẫn man7 (S6/S7). Nếu có người kể trải nghiệm công việc thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Theo `backlog/ke_hoach_210_video_cong_nghe.md`, IT-22 "Kubernetes giải quyết bài toán gì?" là tập kế tiếp của series IT. Thư mục `episodes/2026-110-it22-kubernetes-giai-quyet-bai-toan-gi/` đã có nhưng đang dựng lại và **chưa qua QA**; chỉ là gợi ý, không hứa ngày phát hành. Liên hệ chủ đề: tập này nói container là gì và khác VM ra sao, nên Kubernetes là bước tự nhiên để hỏi "nhiều container thì quản lý thế nào". Khi trả lời comment hỏi về Kubernetes, chỉ nói rằng sẽ có tập riêng, không nêu nội dung chưa qua gate. Lịch xoay vòng chi tiết xem §9 của backlog.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên, ưu tiên: "Kernel" nhịp 6 (~40,86–49,26 s, ASR nghe "con am", rủi ro lớn nhất), "boot" nhịp 3 (ASR "bút"), "cơ chế" nhịp 4, "ranh giới cô lập" nhịp 8, "mang kernel riêng" nhịp 9, "mac" nhịp 7, "O S" nhịp 2, "OCI", "Dokker"/"Dokker Desktop", "Hyper V isolation", hypervisor, cgroups, namespace, khoảng lặng 8,12–8,53 s và 62,3–63,3 s, nhạc có lấn lời không.
2. Xem MP4 trên điện thoại ở từng ứng dụng: hook khi tắt tiếng, cỡ chữ (chữ nhỏ nhất 30 px theo qa.md; nhãn TTS xám 32 px khá nhạt, đọc được nhưng nhỏ), phụ đề, safe zone, crop ảnh bìa.
3. Minor còn mở của QA lần 2, chấp nhận nhưng nên nhìn lại:
   - m1 (59,6–65,9 s trang 8; 69,9–71,9 s trang 9): trạng thái "một cột", cụm hình lệch trái có chủ ý (storyboard ghi), nửa phải có khung nét đứt; chủ kênh xác nhận chấp nhận. Trang 9 cuối (74,4–79,6 s) tâm 540 đạt.
   - m2: lệch tâm thoáng qua lúc wipe/pan (≤0,33 s mỗi lần): 10,7–11,0; 20,5; 21,5–21,8; 43,0–43,6; 45,5; 47,6; 48,6–48,8; 51,6–51,8; 55,3–55,4; 73,7–74,4 s.
   - m3: vượt vùng an toàn thoáng qua: x 172–907 ở 37,9–38,2 s (pull-back trang 5); x 168 ở 73,7–74,0 s; vài frame pan ở 9,5; 19,3; 27,2; 35,2; 41,3; 49,8; 59,5; 69,6 s.
   - m5: phụ đề trễ so với lời: cue 10 bắt đầu 20,36 s (lời ~19,9 s, trễ ~0,44 s); cue 28 bắt đầu 67,30 s (lời ~66,9 s, trễ ~0,4 s).
   - m6: frame 0 chưa có hộp phụ đề (chữ hiện từ ~0,5 s); hook đã đủ chữ, poster ở 0,5 s đủ thông tin.
   - m7 (trang 9, ~70–79 s): "container: chung kernel" không hedge "Linux thông thường" (VO nhịp 9 cũng không hedge); trang 3 và 8 đã nêu ngoại lệ. Caption luôn hedge.
   - m8: thoáng qua <0,1 s khi đổi cue: chữ phụ đề clip/lệch ở ~26,75; 59,25; 61,0; 69,0 s.
   - m9: video 24 fps (chuẩn Lemo, chưa xác nhận nền tảng); `electric_bass` FreePats/CC0 chưa đối chiếu nguồn gốc.
   - Mới ở QA lần 2: nhãn TTS xám nhạt 32 px nhỏ (75,33–79,6 s), đọc được trên nền, chấp nhận.
   - m4 (nhãn cuối trang đứng yên hơi dưới 1,5 s ở lần 1) đã khắc phục ở lần 2 (hold 1,54–1,9 s).
4. 24 fps theo chuẩn Lemo chưa xác nhận thực nghiệm trên từng nền tảng; chưa thử đăng bản nháp. Xem sau khi tải lên bản nháp.
5. Đo dung lượng MP4 và kiểm giới hạn dung lượng/thời lượng của TikTok, YouTube Shorts, Facebook Reels (79,625 s, trong mục tiêu 30–90 s).
6. Kiểm nguồn gốc sample `electric_bass` (FreePats, CC0) và dòng license trong `assets/LICENSES.md` trước khi publish.
7. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả và tối thiểu một link hạng A (S2) trên mỗi caption.
8. Mở lại S2, S6, S12 (và S1, S7, S10 nếu thêm; chưa kiểm link ở đây); đối chiếu caption không thêm số khởi động/dung lượng/hiệu năng, không "container luôn chung kernel", không "yếu hơn/an toàn hơn".
9. Chọn ảnh bìa (`exports/poster.jpg`), kiểm SRT hiển thị đúng, không thêm lớp phụ đề che nội dung.
10. Chọn lịch, tự đăng. Sau khi đăng mới ghi URL vào `status.yaml`. Agent không publish.
