# Publish — 2026-105-it15-deadlock-xay-ra-khi-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `gates.fact_check: passed` (0 blocker, 0 major, 4 minor; delta chữ trên hình cũng passed, 4 minor). Xem [fact-check](fact-check.md).
- `gates.qa: passed` (0 blocker, 0 major, minor M1–M9). Xem [QA](qa.md), gồm mục "Đổi cách đọc 2026-12-08", "QA delta sau đổi VO 2026-12-08" và "Hạ true peak 2026-12-08". Đầu qa.md vẫn ghi "7 minor" (số cũ); bảng lỗi liệt kê M1–M8 và QA delta thêm M9; `publish.md` này theo M1–M9 (9).
- `status.yaml`: `stage: production`. **Chưa publish-ready.** Còn việc của người: nghe toàn bộ VO (QA không nghe được âm thanh, `pronunciation.tsv` toàn `ear?`), xem trên điện thoại, và hai quyết định của chủ kênh (code 30 px, 24 fps). Xem hai mục dưới đây.
- 2026-12-08: chủ kênh đổi cách đọc "mutual exclusion" (cột tts nay `mutual exclusion,`, trước là `mutual exclu sion` bị đọc tách "exclu" + "sion"). VO và video đã dựng lại, sau đó chạy lại loudnorm để hạ true peak. Bản đổi chưa ai nghe.
- Giọng Hải Đăng (TTS). Thuật ngữ tiếng Anh nằm trên hình và trong lời đọc: deadlock, mutual exclusion, hold and wait, no preemption, circular wait, timeout, sleep, OSTEP, Coffman.
- Thân bản này là chuẩn bị đăng; không phải xác nhận được phép đăng.

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` bản hiện hành sau khi dựng lại 2026-12-08 (đầu và cuối từng nhịp; tổng lời đọc 79,62 s, mp4 80,83 s). Các mốc "~xx s" trong mục 6 cũ của qa.md là của bản trước, lệch ~0,3 s trở đi, không dùng. Nghe liền toàn bộ video trên loa điện thoại.

- [ ] **Ưu tiên 1, nghe "exclusion" liền một từ** (nhịp 4, từ "Mutual" ở 20,16 s): bản cũ bị đọc tách "exclu" + "sion". Cột tts nay `mutual exclusion,`; chỉ ASR (Whisper) nghe ra "Mutual Exclusion." liền, chưa ai nghe bằng tai.
- [ ] **Ưu tiên 2, dấu ",:" ở nhịp 4**: tts_text là "Một, mutual exclusion,: mỗi khoá…". Dấu phẩy thêm để TTS đọc đúng có làm ngắt hơi quá dài sau "exclusion" không.
- [ ] **Ưu tiên 3, ba khoảng lặng mới** (digital zero ~0,30 s, nhạc/foley = 0): 31,70–32,00 · 47,50–47,80 · 54,20–54,50 s (theo qa.md đổi VO); nghe không bị cụt tiếng, không hụt hơi giữa nhịp.
- [ ] 0,00–3,52 s (nhịp 1): "Hai luồng, hai khoá, và cả hai chờ nhau. Đây là tình huống giả định." ASR từng nghe "chờ" thành "chở"; nghe "chờ" có rõ không.
- [ ] 3,82–11,02 s (nhịp 2): "khoá một / khoá hai"; chữ cái **A**, **B** đọc "ây/bi" hay "a/bê" (qua tts: "Luồng A", "Luồng B"; nhịp 6 cũng có "A lấy khoá một…", "B lấy khoá hai…", nằm trong 34,70–47,50 s).
- [ ] 11,32–19,40 s (nhịp 3): **Coffman** (ASR từng nghe "kaufman"), "năm một nghìn chín trăm bảy mươi mốt" có tự nhiên không, **OSTEP** đọc "O step" (ASR từng nghe "old"). Phải nghe ra "ô-step"/"ốt-step" chấp nhận được.
- [ ] 19,70–31,70 s (nhịp 4), các mốc từ: "1." 19,76 · "Mutual" 20,16 · "2." 23,20 · "3." 25,86 · "4." 28,88 · "Circular" 29,34. Ngoài "exclusion" và dấu ",:" ở trên: **hold, and wait** (dấu phẩy thêm vào, nghe có ngắt lạ không), **no preemption**, **circular wait** (ASR từng nghe "web/wave", ưu tiên nghe).
- [ ] 32,00–34,40 s (nhịp 5): "Thiếu một điều kiện, deadlock không thể xảy ra."
- [ ] 34,70–47,50 s (nhịp 6): **Python** (ASR từng nghe "bài turn"), **time out** (tách 2 từ; kiểm có bị ngắt), "một giây", **sleep**, "không phẩy một giây", "xen kẽ" (ASR "sen"). Nhạc có lấn lời ở đoạn code (khoảng 35–47 s) không.
- [ ] 47,80–54,20 s (nhịp 7): "hết giờ" (ASR từng nghe "header"), **time out** hai lần, "Timeout không sửa deadlock".
- [ ] 54,50–62,98 s (nhịp 8): "khoá một trước, rồi mới khoá hai".
- [ ] 63,28–71,92 s (nhịp 9): **circular wait**, "Sách O step nói" (ASR từng gộp thành "wick psychostep", đọc "wait sách O step" có dính nhau không), "ai lờ nó thì vẫn có thể bị deadlock".
- [ ] 72,22–76,22 s (nhịp 10) và outro 76,82–79,62 s: nhịp ngắt giữa câu chốt và outro, nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa cuối.
- [ ] **Âm thanh qua loudnorm hai lần** (một lần trong build, một lần chạy lại trực tiếp trên mp4 để hạ true peak): nghe có bị nén, bơm hơi hay méo lạ ở chỗ nhạc/lời nổi không. QA chỉ đo số, không nghe được.

Nếu nghe thấy sai hoặc thiếu thuật ngữ, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp lời đọc sai.

## Thông tin chung

- **Tập IT-15** (nội bộ, không đưa vào tiêu đề/caption) trong chuỗi 210 tập công nghệ, series IT. Khái niệm: deadlock, 4 điều kiện (mutual exclusion, hold and wait, no preemption, circular wait), `acquire(timeout=...)` trong Python, sửa bằng thứ tự khoá cố định.
- **File:** `exports/2026-105-it15-deadlock-xay-ra-khi-nao.vi.all.mp4`. Lưu ý: tên thực tế có đuôi `.vi.all.mp4`, **khác quy ước** `<slug>.vi.mp4` của các tập khác (QA M1). Giữ nguyên tên khi tải lên, hoặc đổi nếu người đăng muốn; không ảnh hưởng nội dung.
- **Số đo (bản dựng lại 2026-12-08, theo qa.md "QA delta" và "Hạ true peak"; đo trên mp4 này sau lần loudnorm thứ hai):** video 80,83 s (audio 80,80 s; lời đọc `vo.json` 79,62 s) · 1080×1920 · **24 fps** · H.264 + AAC 48 kHz stereo · −14,0 LUFS, LRA 1,7 LU · true peak −2,27 dBTP (astats oversample 192 kHz −2,273; 384 kHz −2,268; đạt ≤ −1,5). Số cũ (81,125 s, −14,1 LUFS, −2,0 dBTP, 1947 frame) đã lỗi thời. Dung lượng file: qa.md không ghi; chưa đo ở bước này.
- **Loudnorm hai lần (trung thực):** âm thanh đã qua loudnorm một lần trong build (TP đích −2,5, true peak ra −1,50 dBTP, sát ngưỡng) và một lần nữa chạy lại trực tiếp trên mp4 để hạ true peak (hình copy nguyên, md5 luồng hình không đổi). Người nghe chú ý có bị nén lạ không. Tuỳ chọn: nếu chủ kênh muốn đúng quy ước một lần, dựng lại sạch với `LOUDNORM_TP=-2.5`, sau đó đo lại và QA lại.
- **SRT:** `exports/subtitles_vi.srt` (32 cụm, gồm outro), trùng `captions/subtitles_vi.srt` (giống hệt theo qa.md, `cmp` không khác). MP4 đã có phụ đề cháy; xem preview để tránh hiển thị hai lớp phụ đề.
- **Ảnh bìa:** `exports/poster.jpg`, giữ nguyên frame ~9,8 s (md5 trùng sau loudnorm lại). Hiện là frame giữa chuyển động, không có tiêu đề "Deadlock xảy ra khi nào?" (qa.md đo ~8 s ở bản cũ; producer ghi ~9,8 s; người xem lại file). Đề xuất bìa sạch hơn: frame ~3 s hoặc ~11 s (QA M8), hoặc frame hook 0–3 s có tiêu đề.
- **Nhãn AI theo nền tảng:** Facebook Reels **bật** khai báo AI. TikTok **bật** nhãn AI-generated. YouTube Shorts không bắt buộc (hoạt hình đồ hoạ), vẫn **giữ dòng TTS** trong mô tả; trả lời trung thực nếu Studio hỏi. Theo `series/tech-shorts/publish-notes.md`; kiểm lại giao diện từng app trước đăng, đây không phải đợt xác minh chính sách mới.
- **Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng** (chỉ một dòng; không dùng dòng "làng hư cấu" và không dùng dòng riêng của tập EXP):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Quy tắc cắt ký tự:** cắt đoạn diễn giải và bớt nguồn phụ trước; luôn giữ ít nhất một link hạng A (S3) và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường, theo chủ đề; riêng `#Shorts` viết hoa. Không tự đặt hashtag kênh (tên kênh chưa chốt).
- **Quy tắc caption:** không mã tập, số viết bằng chữ số, không số liệu hiệu năng hay tên sản phẩm nào ngoài Python và OSTEP. Video không có OPINION/EXPERIENCE; nếu người đăng thêm ý kiến, mở bằng "Theo mình".
- Lịch đăng do người chọn (backlog §9 xếp IT vào thứ 6); agent không lên lịch hay đăng.

### Nguồn

ID/URL theo `research/sources.md` của tập này. **Chưa kiểm link** ở bước này (không có công cụ web); fact-checker đã mở S1, S3 ngày 2026-12-08, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | B | OSTEP, chương 32 "Common Concurrency Problems" — https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf | 4 điều kiện, "thiếu một thì không deadlock", "không nhất thiết xảy ra", lock ordering, "quy ước" |
| S2 | A | Coffman, Elphick, Shoshani, "System Deadlocks" (1971) — https://doi.org/10.1145/356586.356588 | Chỉ metadata và abstract; **toàn văn chưa mở**. Không đưa vào caption |
| S3 | A | Python docs, threading (Lock.acquire) — https://docs.python.org/3/library/threading.html | `acquire(timeout=)` chờ tối đa số giây đó, trả `False` khi hết giờ |

Trong caption dùng S3 (hạng A) và S1 (hạng B). Không dùng S2 làm link vì chưa đọc toàn văn.

### Bám fact-check (điều được và KHÔNG được viết)

- Ví dụ (2 luồng, 2 khoá, Python 3) là **giả định**, không phải hệ thống thật. Caption giữ chữ "ví dụ giả định".
- 4 điều kiện: nói "theo OSTEP" hoặc "qua OSTEP". **Không** viết "theo Coffman 1971" như đã đọc bài gốc (S2 chưa mở toàn văn; OSTEP gán [C+71]). Nếu nhắc, dùng đúng cụm trên video: "Coffman và cộng sự (1971), qua OSTEP".
- "Hết giờ" là do **timeout của ví dụ**. **Không** viết hay ngụ ý "Python tự phát hiện deadlock".
- "Timeout không sửa deadlock, chỉ giúp thoát chờ vô hạn" là **suy luận** từ S3 và demo, không phải câu trích của nguồn (fact-check #10). Hình không hedge riêng cho câu này (fact-check m2); lời đọc đã đúng. Trong caption viết như điều video cho thấy ("trong ví dụ này"), không viết như định lý.
- Thứ tự khoá chỉ là **quy ước**: phá circular wait nhưng **không loại bỏ mọi deadlock**; ai bỏ qua quy ước vẫn có thể bị deadlock (S1). Không viết "hết deadlock", "luôn an toàn".
- Có khoá chưa chắc có deadlock; deadlock không xảy ra mỗi lần chạy (sleep 0.1 giây chỉ để ép xen kẽ). Không viết "dùng khoá là bị deadlock".
- OSTEP nói thứ tự khoá "có lẽ là kỹ thuật thực dụng nhất" (S1): gán cho OSTEP, không tự khẳng định.
- Không nhắc livelock, starvation, trylock, deadlock database, số liệu tần suất ngoài đời, hay sự cố có thật (đều bỏ có chủ ý).

## TikTok

Tiêu đề (không có trường riêng, đặt dòng đầu caption): Deadlock xảy ra khi nào?

Caption vi:

```text
Deadlock xảy ra khi nào? Theo OSTEP, cần đủ 4 điều kiện: mutual exclusion, hold and wait, no preemption, circular wait. Thiếu một điều kiện thì không deadlock. Ví dụ Python giả định với 2 luồng, 2 khoá: hết giờ là do timeout của ví dụ. Lấy khoá theo cùng một thứ tự thì phá được circular wait.

Nguồn: https://docs.python.org/3/library/threading.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#deadlock #hedieuhanh #laptrinh #python #concurrency
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Deadlock xảy ra khi nào?** (22 ký tự)

Biến thể: **Deadlock xảy ra khi nào? 4 điều kiện qua ví dụ Python** (53 ký tự). Không dùng hậu tố "(Đình Sinh #NN)" vì đây không phải series Đình Sinh.

Mô tả vi:

```text
Hai luồng, hai khoá, mỗi luồng giữ một khoá và chờ khoá của luồng kia: đó là deadlock. Theo OSTEP (chương 32), deadlock cần đủ 4 điều kiện: mutual exclusion, hold and wait, no preemption, circular wait. Thiếu một điều kiện thì deadlock không thể xảy ra, và có khoá chưa chắc đã có deadlock.

Video chạy một ví dụ Python giả định, không phải hệ thống thật. Mỗi luồng lấy khoá thứ hai với acquire(timeout=1.0); thêm sleep 0.1 giây để hai luồng xen kẽ đúng lúc. Kết quả bản lỗi: cả hai hết giờ do timeout của ví dụ. Python không tự phát hiện deadlock trong ví dụ này; timeout chỉ giúp chương trình thoát khỏi chờ vô hạn.

Cách sửa trong ví dụ: cho mọi luồng lấy khoá cùng một thứ tự (khoá 1 rồi khoá 2) để phá circular wait. OSTEP gọi đây là kỹ thuật có lẽ thực dụng nhất, nhưng thứ tự khoá chỉ là quy ước; nếu bị bỏ qua thì vẫn có thể bị deadlock.

Nguồn:
S1 — OSTEP, chương 32: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf
S3 — Python docs, threading: https://docs.python.org/3/library/threading.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#deadlock #hedieuhanh #laptrinh #python #concurrency #Shorts
```

Upload SRT nếu cần phụ đề rời, nhưng xem preview tránh hai lớp phụ đề. Giữ dòng TTS và khai báo trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Tiêu đề: **Deadlock xảy ra khi nào?**

Caption vi:

```text
Deadlock xảy ra khi nào? Theo OSTEP, cần đủ 4 điều kiện cùng lúc; thiếu một điều kiện thì không deadlock. Trong ví dụ Python giả định, 2 luồng lấy 2 khoá theo thứ tự ngược nhau thì cả hai hết giờ do timeout của ví dụ. Cho mọi luồng lấy khoá cùng một thứ tự thì phá được circular wait, nhưng thứ tự khoá chỉ là quy ước, không loại bỏ mọi deadlock.

Nguồn A: Python docs, threading https://docs.python.org/3/library/threading.html
Đọc thêm: OSTEP, chương 32 https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#deadlock #hedieuhanh #laptrinh #python #concurrency
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong 4 điều kiện của deadlock, bạn thấy điều kiện nào dễ phá nhất trong code của mình?**

Nội dung ghim:

> Theo OSTEP, deadlock cần đủ 4 điều kiện: mutual exclusion, hold and wait, no preemption, circular wait. Thiếu một điều kiện là không deadlock. Video dùng ví dụ Python giả định; lấy khoá theo cùng một thứ tự phá circular wait, nhưng thứ tự chỉ là quy ước nên không loại bỏ mọi deadlock. Nguồn: OSTEP ch.32 https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf ; Python docs https://docs.python.org/3/library/threading.html

Lưu ý trả lời comment: giữ đúng "ví dụ giả định"; nói hết giờ là do timeout của ví dụ, Python không tự phát hiện deadlock; nói "qua OSTEP" khi nhắc Coffman; không khẳng định thứ tự khoá giải quyết mọi trường hợp, không bàn livelock hay sự cố có thật khi chưa có nguồn. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hoặc dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- Tập cùng series kế tiếp: **IT-16 "Mutex và Semaphore khác nhau?"** (backlog §6 chặng 2). Tập này đã có thư mục `episodes/2026-106-it16-mutex-va-semaphore-khac-nhau/`. Liên hệ: khoá trong ví dụ deadlock chính là mutex; tập sau giải thích mutex và semaphore khác nhau ở mô hình sử dụng. Có thể ghim trả lời "tập sau nói về khoá". Không hứa ngày phát hành.
- Theo lịch luân phiên (§9), IT đăng thứ 6 và tập kế trong lịch là series AI (thứ 7). Tập AI cụ thể do người chọn lịch quyết định; IT-16 đến ở lượt IT kế tiếp.

## Việc con người làm trước khi đăng

1. Nghe liền toàn bộ video theo checklist trên (QA không nghe được), trước hết "exclusion" liền một từ và dấu ",:" ở nhịp 4 (bản đọc mới 2026-12-08), ba khoảng lặng mới, và âm thanh qua loudnorm hai lần có bị nén lạ không; rồi OSTEP "O step", Coffman, circular wait, time out, hold, and wait, A/B, các số đọc bằng chữ. Ghi kết quả vào `pronunciation.tsv`/`qa.md`; nếu sai thì tạo lại beat, chạy lại timing, render, QA. Tuỳ chọn: dựng lại sạch với `LOUDNORM_TP=-2.5` nếu muốn loudnorm đúng một lần.
2. Xem trên điện thoại ở cả ba app; kiểm hook khi tắt tiếng và safe zone.
3. Chữ code 30 px (phụ đề 40 px) thấp hơn `docs/04`; **chờ chủ kênh xác nhận** (ngoại lệ đã ghi ở storyboard). Chữ phụ xám nhạt ước 26–29 px (QA M4): xem có đọc được trên điện thoại.
4. **24 fps** là quy ước của repo, chưa thử đăng nháp trên nền tảng; đăng bản nháp kiểm lại sau khi nền tảng mã hoá.
5. Ảnh bìa: `poster.jpg` là frame giữa chuyển động, không có tiêu đề (QA M8). Chọn frame sạch hơn (~3 s hoặc ~11 s) nếu muốn.
6. Dấu tick xanh cạnh Luồng A/B ở cảnh sửa vẫn còn khi thẻ hiện "Phá circular wait" và "Đủ 4 điều kiện mới deadlock" (~66 s, ~74 s), có thể bị đọc là "4 điều kiện đã được thoả" (fact-check m3). Người xem xét và quyết định có sửa hay không.
7. Các minor còn mở của QA (không chặn đăng):
   - M1 tên file `.vi.all.mp4`.
   - M2 camera truck làm bảng lệch tâm +30/−31 px ở 4,0–4,5 s và 6,0–7,5 s (storyboard đã ghi là lệch có chủ ý).
   - M3 cụm bảng+tick lệch 2,5–4,5 px ở 64–76 s.
   - M4 chữ phụ 26–29 px.
   - M5 phụ đề cụm 2 (2,30–3,78 s) sớm ~0,2 s; ba cụm < 1,5 s.
   - M6 cờ "Ví dụ giả định" bị nội dung trượt cắt qua ≤ 4 frame ở 34,83–34,96 · 47,92–48,04 · 54,62–54,71 · 76,96 s.
   - M7 Luồng B sát khối Khoá 1 ở 55–76 s.
   - M8 poster.
   - M9 (mới, QA delta 2026-12-08) ~32,3 s: hai tiêu đề thẻ "Cần đủ 4 điều kiện" và "Thiếu 1 điều kiện, không deadlock" chồng nhau ~0,2–0,3 s lúc cross-fade. Có chủ ý (hiệu ứng chuyển), không do đổi VO.
8. Mở lại S1 và S3 (và đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối); chưa kiểm link ở bước này.
9. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả và ít nhất một link hạng A trên mỗi caption.
10. Chọn lịch, tự đăng. Sau đăng mới ghi URL vào `status.yaml`; chỉ khi đó nhắc cập nhật stage. Agent không publish.
