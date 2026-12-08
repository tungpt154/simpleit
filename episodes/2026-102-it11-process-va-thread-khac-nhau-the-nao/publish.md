# Publish — 2026-102-it11-process-va-thread-khac-nhau-the-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `gates.fact_check: passed` (gate gốc 2026-12-08 và hai bản delta, xem [fact-check](fact-check.md)) và `gates.qa: passed` (QA lần 2, 2026-12-08: 0 blocker, 0 major, 3 minor mới n1–n3; xem mục "QA lần 2" trong [qa.md](qa.md)). Phần "FAILED" ở đầu qa.md là QA lần 1 đã được thay thế, không dùng số đo hay kết luận của lần 1.
- `status.yaml`: `stage: production`. **Chưa publish-ready**: còn chờ người nghe toàn bộ VO (QA không nghe được audio), xem trên điện thoại, chủ kênh chốt cỡ chữ code và thử đăng nháp 24 fps (xem "Việc con người làm trước khi đăng").
- Giọng Hải Đăng (TTS). `pronunciation.tsv` còn `ear?` ở mọi dòng.
- Tập là giải thích khái niệm hệ điều hành, không có EXPERIENCE/OPINION và không có phần hư cấu. Ví dụ bộ đếm 50 → 51 là minh hoạ theo OSTEP, không phải sự cố thật.

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` (bản hiện hành; mốc bắt đầu của từng nhịp, `start`), đối chiếu bảng nhịp trong storyboard. Không dùng cột "Thời điểm" ước lượng của script. Nghe liền toàn bộ 0,00–77,54 s (lời đọc kết thúc 73,74 s, outro 73,74–76,54 s) trên loa điện thoại:

- [ ] Nhịp 1, 0,00–8,0 s: "Hai thread cùng cộng một vào biến đếm đang là năm mươi. Kỳ vọng là năm mươi hai, nhưng có thể ra năm mươi mốt. Vì sao? Hãy so sánh process và thread." Nghe số năm mươi / năm mươi hai / năm mươi mốt; nhịp ngắt giữa "Vì sao?" và "Hãy so sánh".
- [ ] Nhịp 2, 8,3 s: "process", "không gian địa chỉ riêng".
- [ ] Nhịp 3, 13,4 s: **fork** (Whisper nghe "forb", `pronunciation.tsv` ghi en_check FAIL), "process cha và con" (cha/chà), "Linux", "shared memory", "có thể dùng shared memory" (đúng chữ "có thể").
- [ ] Nhịp 4, 22,1 s: "thread", **data**, **heap** (en_check FAIL: ASR nghe "HIP"), **stack**, "dùng chung bộ nhớ" (chung/trung).
- [ ] Nhịp 5, 31,28 s: "Thử bằng Python", "process chính", "process con", "process cha vẫn thấy giá trị cũ" (cha/chà, con/còn).
- [ ] Nhịp 6, 40,38 s: "chung bộ nhớ", "race condition", "như số năm mươi mốt lúc đầu"; nghe rõ "có thể khác mỗi lần", không nghe thành "luôn".
- [ ] Nhịp 7, 52,28 s: "sinh tín hiệu lỗi" (ASR nghe "xinh tiến"), "mặc định", "kết thúc cả process", "thường không kéo bên kia" (đúng chữ "thường").
- [ ] Nhịp 8, 62,26 s: "không phải lúc nào cũng tốt hơn", câu "Tóm lại" đủ rõ.
- [ ] Outro, 73,74 s: nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa cuối câu; nhãn "Giọng đọc tạo bằng TTS (AI)" hiện trên thẻ.
- [ ] Nhạc nền không lấn lời ở mọi nhịp (QA chưa nghe).
- [ ] Điền kết quả vào `pronunciation.tsv` (hiện `ear?`: process, thread, shared memory, race condition, Python, Linux, fork, heap, stack, data, 50, 52, 51, 1). Nếu nghe thấy sai, tạo lại beat tương ứng rồi chạy lại timing, render và QA; không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tên tập: "Process và Thread khác nhau thế nào?" (IT-11, chuỗi 210 tập; mã tập chỉ ghi ở đây, không đưa vào tiêu đề hay caption). Khái niệm: process, address space, fork trên Linux, shared memory, thread chung data + heap nhưng riêng stack + thanh ghi, race condition, tín hiệu SIGSEGV trên Linux.
- File: `exports/2026-102-it11-process-va-thread-khac-nhau-the-nao.vi.mp4` (phụ đề đã cháy trong video). Số đo theo qa.md (QA lần 2, đo trên mp4 hiện hành): H.264 High yuv420p, 1080×1920, **24 fps**, 1861 frame, AAC-LC 48 kHz stereo, **77,54 s** (video 77,542 s / audio 77,500 s), **−14,1 LUFS**, LRA 1,7 LU, **true peak −2,3 dBTP**. Dung lượng chưa ghi trong qa.md; chưa đo, chưa so với giới hạn tải của nền tảng.
- SRT: `captions/subtitles_vi.srt` (giống byte `exports/subtitles_vi.srt`), 34 cue. Upload rời chỉ khi cần; xem preview để tránh hai lớp phụ đề.
- Ảnh bìa: `exports/poster.jpg`, frame tại **3,4 s** của bản hiện hành. QA ghi đủ thông tin chính (bảng đếm 50, Thread A/B +1, "Kỳ vọng: 52", "Có thể ra: 51"), không phải khung chuyển động. Xem crop trên từng nền tảng trước khi chọn.
- Phong cách hình: Lemo Opuscar iso-infographic. Font Inter và JetBrains Mono (SIL OFL 1.1; đã có trong `assets/LICENSES.md`, `video/CREDITS`). Không có nhạc ngoài.
- Nhãn AI theo `series/tech-shorts/publish-notes.md`: Facebook Reels **bật** khai báo AI; TikTok **bật** AI-generated; YouTube Shorts không bắt buộc, giữ dòng TTS, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện nền tảng trước đăng; đây không phải đợt xác minh chính sách mới.
- Lịch đăng do người chọn, giờ Việt Nam. Theo §9 backlog, IT đăng thứ 6.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập không phải EXP, không cần dòng tình huống giả định, không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S2) cùng dòng TTS.
- Hashtag: không dấu, chữ thường, 5–7 thẻ; riêng `#Shorts` viết hoa. Không đặt hashtag kênh (tên kênh chưa chốt).
- Không đưa benchmark, "thread nhanh hơn process N lần", thời gian tạo thread/process, kích thước stack, GIL, scheduler, context switch, mutex/semaphore hay tên sản phẩm. Số 50/51/52 chỉ là ví dụ minh hoạ; số 1 là output demo.

### Nguồn

ID/URL lấy từ `research/sources.md` của tập này. Chưa kiểm link bằng công cụ web; fact-check ngày 2026-12-08 đã mở lại man7 fork(2), signal(7), pthreads(7) và OSTEP ch.26. Người đăng mở lại các link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Linux man-pages, pthreads(7) — https://man7.org/linux/man-pages/man7/pthreads.7.html | Thread chung global memory (data, heap), mỗi thread có stack riêng |
| S2 | A | Linux man-pages, fork(2) — https://man7.org/linux/man-pages/man2/fork.2.html | Process cha/con chạy trong memory space riêng |
| S4 | A | Linux man-pages, shm_overview(7) — https://man7.org/linux/man-pages/man7/shm_overview.7.html | POSIX shared memory cho phép process chia sẻ vùng nhớ |
| S5 | A | Linux man-pages, signal(7) — https://man7.org/linux/man-pages/man7/signal.7.html | SIGSEGV; hành động mặc định kết thúc process |
| S7 | B | OSTEP ch.26, Concurrency: An Introduction — https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf | Ví dụ bộ đếm 50, race condition, thread chia sẻ dữ liệu dễ |

OSTEP (S6, S7, S8) là hạng B trong `sources.md`, không ghi là hạng A. Link hạng A trong caption là man7.

### Bám fact-check

- Ví dụ bộ đếm 50 → 51 là **minh hoạ theo OSTEP** (Fig 26.7), không phải sự cố thật. Kỳ vọng 52, **có thể** ra 51. Không viết "luôn ra 51" hay "thread luôn gây lỗi". Chữ trên hình "ví dụ: 51, không phải 52" không được nói thành kết quả chắc chắn.
- Sau fork trên Linux, cha và con ở hai vùng nhớ riêng; ghi bên này không ảnh hưởng bên kia. Muốn chia sẻ, process **có thể** dùng shared memory (không viết "phải": còn mmap file, pipe, IPC khác).
- Thread cùng process chung bộ nhớ toàn cục (data, heap), mỗi thread có stack và thanh ghi riêng. Không viết "chung mọi thứ".
- Linux: truy cập bộ nhớ sai sinh SIGSEGV, hành động **mặc định** kết thúc cả process (handler tuỳ chỉnh có thể đổi). Không viết "crash một thread luôn làm sập process".
- Process cách ly nên lỗi một bên **thường** không kéo bên kia. Không viết "không bao giờ ảnh hưởng"; process vẫn tương tác qua file, shared memory, IPC.
- Thread không phải lúc nào cũng tốt hơn; process hợp hơn cho tác vụ tách biệt, ít chia sẻ dữ liệu.
- Demo Python chỉ chứng minh gián tiếp (cha còn thấy 1 sau process con); không minh hoạ race (GIL), không trình bày như bằng chứng race. Code trên hình là bản rút gọn `share_demo_screen.py`, cùng hành vi với `share_demo.py` (đã chạy lại).
- Không nói "tab trình duyệt là process" hay chi phí context switch (ngoài tập).
- Không có OPINION/EXPERIENCE; không có câu "Theo mình" trong tập. Nếu thêm quan điểm vào caption thì mở bằng "Theo mình" và không viết như sự thật.

## TikTok

Tiêu đề: **Process và Thread khác nhau thế nào?**

Caption vi:

```text
Hai thread cùng cộng 1 vào bộ đếm đang là 50: kỳ vọng 52, nhưng có thể ra 51 (ví dụ minh hoạ theo OSTEP). Process có vùng nhớ riêng; thread cùng process chung bộ nhớ nên chia sẻ dữ liệu dễ, nhưng cũng dễ đụng nhau. Có demo Python và lưu ý trên Linux.

Nguồn hạng A: man7 fork(2) https://man7.org/linux/man-pages/man2/fork.2.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#process #thread #hedieuhanh #laptrinh #racecondition
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Process và Thread khác nhau thế nào?** (46 ký tự)

Biến thể: **Process và Thread khác nhau thế nào? (Đồ hoạ hệ điều hành)** (59 ký tự)

Mô tả vi:

```text
Hai thread cùng cộng 1 vào bộ đếm đang là 50. Kỳ vọng là 52, nhưng có thể ra 51. Đây là ví dụ minh hoạ theo OSTEP, không phải sự cố thật.

Video so sánh process và thread: process là chương trình đang chạy với không gian địa chỉ riêng; sau fork trên Linux, process cha và con chạy trong hai vùng nhớ riêng, và muốn chia sẻ có thể dùng shared memory. Thread cùng process chung data và heap, nhưng mỗi thread có stack và thanh ghi riêng. Demo Python cho thấy thread sửa biến toàn cục thì process chính thấy, còn process con sửa thì process cha vẫn thấy giá trị cũ.

Chia sẻ dữ liệu giữa thread dễ nhưng có thể gây race condition. Trên Linux, truy cập bộ nhớ sai sinh tín hiệu SIGSEGV và hành động mặc định là kết thúc cả process; process cách ly nên lỗi một bên thường không kéo bên kia. Thread không phải lúc nào cũng tốt hơn: với tác vụ tách biệt, ít chia sẻ dữ liệu, process hợp hơn.

Nguồn:
S2 — Linux man-pages, fork(2): https://man7.org/linux/man-pages/man2/fork.2.html
S1 — Linux man-pages, pthreads(7): https://man7.org/linux/man-pages/man7/pthreads.7.html
S5 — Linux man-pages, signal(7): https://man7.org/linux/man-pages/man7/signal.7.html
S7 — OSTEP ch.26 (hạng B): https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#process #thread #hedieuhanh #laptrinh #racecondition #Shorts
```

Upload SRT nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Tiêu đề: **Process và Thread khác nhau thế nào?**

Caption vi:

```text
Process có không gian địa chỉ riêng; thread cùng process chung bộ nhớ (data, heap) nhưng mỗi thread có stack và thanh ghi riêng. Nhờ chung bộ nhớ, thread chia sẻ dữ liệu dễ, nhưng cũng dễ đụng nhau: hai thread cùng cộng 1 vào bộ đếm 50 có thể ra 51 thay vì 52 (ví dụ minh hoạ theo OSTEP). Process thường được cách ly tốt hơn khi tác vụ tách biệt, ít chia sẻ dữ liệu.

Nguồn hạng A: man7 fork(2) https://man7.org/linux/man-pages/man2/fork.2.html
Đọc thêm: OSTEP ch.26 https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#process #thread #hedieuhanh #laptrinh #racecondition
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Hai thread cùng cộng 1 vào bộ đếm đang là 50: theo bạn kết quả có thể là bao nhiêu, và vì sao?**

Nội dung ghim:

> Có thể là 52 (hai lần cộng không đụng nhau) hoặc 51 (cả hai cùng đọc 50 rồi cùng ghi 51). Đây là ví dụ minh hoạ theo OSTEP, và kết quả phụ thuộc thời điểm chạy nên có thể khác mỗi lần; hiện tượng này gọi là race condition. Nguồn: man7 fork(2) https://man7.org/linux/man-pages/man2/fork.2.html ; OSTEP ch.26 (hạng B) https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf

Lưu ý trả lời comment: giữ "có thể", không nói "luôn ra 51". Nếu bị hỏi về Python, nói rõ demo trong video chỉ cho thấy thread dùng chung biến toàn cục còn process con có vùng nhớ riêng, không dùng để chứng minh race (GIL nằm ngoài tập). Không nêu số liệu hiệu năng, không nói mọi lỗi thread đều làm sập process hay process không bao giờ ảnh hưởng nhau. Nếu người xem kể sự cố thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- Trong chuỗi IT (backlog, chặng 2): IT-12 **"RAM và SSD khác nhau ra sao?"** (so sánh tốc độ, tính bền vững, vai trò lưu trữ). Chưa sản xuất; chỉ là gợi ý, không hứa ngày phát hành.
- Theo lịch luân phiên §9, sau một tập IT (thứ 6) là series AI (thứ 7); IT-12 sẽ vào lượt IT kế tiếp. [Backlog §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất)
- Có thể dẫn sang IT-14 (context switching), IT-15 (deadlock), IT-16 (mutex và semaphore) khi các tập đó được làm; tập này cố ý không nói tới chúng.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên (0,00–77,54 s); ghi kết quả vào `pronunciation.tsv`. Đặc biệt fork, heap, "process cha và con", "chung bộ nhớ", "sinh tín hiệu lỗi", năm mươi / năm mươi hai / năm mươi mốt, và nhạc không lấn lời. Nếu sai thì tạo lại beat rồi render và QA lại.
2. Xem trên điện thoại và xem trước khung dọc trên từng app: hook khi tắt tiếng, chữ trong x 179–900, phụ đề (hộp kết thúc y 1438), chữ code.
3. Chủ kênh chốt cỡ chữ code **32 px** (< 34 px chuẩn trong docs/04; QA n3/m2, vẫn là mục mở). Cửa sổ code vẫn cuộn (chấp nhận trong QA).
4. Thử đăng nháp để kiểm 24 fps sau khi nền tảng mã hoá lại; quy ước 24 fps của repo chưa được xác nhận thực nghiệm trên cả ba app.
5. Minor còn mở từ qa.md, không chặn đăng, xem lại khi xem video: n1 khoảng 32,0 s (mái xanh process con overshoot, đỉnh chạm sát thanh terminal 0,2–0,3 s); n2 31,3–34,6 s (thanh terminal trống ~3,3 s trước khi hiện `sau thread : 1`); n3 cỡ chữ code như mục 3.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube Shorts giữ dòng TTS và khai báo trung thực nếu được hỏi. Giữ nguyên dòng TTS và tối thiểu một link hạng A trên mỗi caption.
7. Mở lại S1, S2, S4, S5, S7 (chưa kiểm link bằng công cụ); đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối.
8. Đo dung lượng file mp4 và so với giới hạn tải của từng nền tảng (chưa đo); nếu cần thì giảm bitrate.
9. Chọn bìa (`exports/poster.jpg`, frame 3,4 s), xem crop từng nền tảng.
10. Chọn lịch đăng (IT thứ 6 theo §9), tự đăng thủ công. Sau đăng mới điền URL vào `status.yaml`. Agent không publish.
