# Publish — 2026-111-it23-reverse-proxy-la-gi

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed` (QA lần 2), `stage: production`. **Chưa publish-ready**: không chuyển stage cho tới khi người nghe VO và duyệt các mục bên dưới.
- Fact-check: passed. Lần 1 failed (1 major C11c: cột Visual nhịp 7 nói proxy nối "địa chỉ của mình"; 5 minor), đã sửa; "Lần kiểm 2" passed (0 blocker, 0 major, 0 minor); "Delta fact-check chữ trên hình" passed (1 minor khuyến nghị về chip 127.0.0.1 ở nhịp 7); "Delta fact-check chữ mới sau QA lần 1" passed (chú thích 127.0.0.1 và cờ giả định ở nhịp 3: verified). Code demo chạy lại, `diff` với `output.txt` rỗng. Xem [fact-check](fact-check.md).
- QA: hai lượt. Lần 1 **FAILED** (3 major: M1 thẻ "Theo mình" chạm đáy tấm nhịp 8, M2 chồng hình người/cổng/mũi tên nhịp 9, M3 sơ đồ nhịp 3 lệch +12,5 px), producer đã sửa. **Lần 2 PASSED về hình và kỹ thuật** (0 blocker, 0 major), đo trên mp4 mới; đây là lần dùng cho mọi số đo trong file này. Số lần 1 là bản cũ, không dùng (24 fps, 73,375 s, −14,1 LUFS, LRA 2,0, true peak −2,2 dBTP, 30 cue; sau sửa các số này đo lại trùng, nhưng chỉ trích qa.md lần 2). Xem [qa](qa.md). Reviewer **không nghe được âm thanh**; mọi phát biểu về giọng, nhạc, khoảng lặng là việc của người nghe.
- Việc còn mở trước khi đăng: nghe toàn bộ VO (mục `pronunciation.tsv` đều `ear?`, Whisper nghe lệch nhiều chỗ; nếu nghe sai thì phải sửa `pronunciation.tsv`, render lại VO, QA lại: **có thể thành blocker**), xem trên điện thoại, 24 fps chưa thử đăng bản nháp, chuyển cảnh lưới 0,7 s tạm ra ngoài vùng an toàn (đã ghi trong storyboard), minor còn mở của QA lần 2 (xem "Việc con người làm trước khi đăng").
- Lệch giữa các tài liệu (không chặn, đã nêu để người duyệt biết):
  - Chú thích trong `status.yaml` còn ghi "còn ... delta fact-check chữ mới nhịp 7", nhưng `fact-check.md` đã có mục "Delta fact-check chữ mới sau QA lần 1" (verified, 0 lỗi). Tôi coi delta đó là đã xong; không sửa `status.yaml`.
  - `qa.md` dòng đầu (kết luận FAILED, `gates.qa = failed`) là của **lần 1**; kết luận hiện hành nằm ở mục "QA lần 2" cuối file (PASSED), khớp `status.yaml`.
  - `fact-check.md` dòng "Kết quả lần 1: failed" là lịch sử; kết quả hiện hành là "Lần kiểm 2" passed.
  - Script nhịp 9 có thời điểm ước lượng 66–72 s và header ước lượng 75–85 s; thực tế VO 71,88 s gồm outro theo `vo.json`, video 73,375 s (đuôi lặng 72,0–73,4 s). Mốc lấy từ `vo.json`, không từ script.
  - Script C9 ghi "`Forwarded` là bản chuẩn hoá, ít dùng hơn"; VO và hình **không** nói "ít dùng hơn". Caption cũng không nói.
  - Script cột Visual nhịp 5 nhắc "ví dụ nginx: `location` + `proxy_pass`"; hình đã bỏ dòng này (fact-check delta: chấp nhận). Caption không nêu tên sản phẩm trong phần diễn giải; nginx chỉ có thể xuất hiện qua tên nguồn.
  - `storyboard.md` của tập không có mục "Metadata đăng bài" nên không có tiêu đề/hashtag nháp để kế thừa; tiêu đề lấy từ backlog IT-23 "Reverse Proxy là gì?" và `status.yaml`, hashtag đặt theo `series/tech-shorts/publish-notes.md`.
  - Phụ đề video: hình nhịp 6 ghi "(de-facto, không thuộc spec hiện hành)", VO nói "không thuộc spec" (có hedge "phổ biến"); caption dùng cách nói của hình, bám MDN.
  - Chưa phát hiện lệch về số đo giữa `qa.md` lần 2, `vo.json` và storyboard (storyboard ghi 24 fps, tâm 540, mốc nhịp khớp `vo.json`).

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` (start đến start + duration; VO 71,88 s gồm outro; video 73,375 s), đối chiếu bảng nhịp của storyboard. Cột "heard" là chữ Whisper nhận ra trong `vo.json`/`qa.md`, **chỉ là cảnh báo, không phải kết luận**. Mọi mục trong `pronunciation.tsv` đang là `ear?`; chưa ai nghe. Nghe liền toàn bộ MP4 trên loa điện thoại:

- [ ] 0,00–8,80 s (nhịp 1): hook "Ví dụ giả định: một website có hai server… Đường dẫn app là giao diện, đường dẫn API là dữ liệu… Ai chia request về đúng server?" Kiểm "website", "server", "app" (tts để nguyên "app"), "API" (tts "API"; en_check "A P I" FAIL, "API" PASS), "request". Ngắt câu tự nhiên.
- [ ] 9,10–16,54 s (nhịp 2): "reverse proxy", "backend", "request", "response", "client". Whisper: "các" nghe "cái".
- [ ] 16,84–23,96 s (nhịp 3): **"forward proxy" (tts "forward, proxy" có dấu phẩy; en_check nguyên chữ FAIL, ASR "Forward Proceed")**: nghe xem dấu phẩy có làm đứt lạ không; "Khác forward, proxy: forward, proxy do client chọn"; "client có thể không thấy backend" phải nghe rõ "có thể". Whisper: "khác" nghe "khắc".
- [ ] 24,26–32,10 s (nhịp 4): **"app" (heard "add")** ở "request vào app"; "API"; **"backend A" / "backend B"** (A đọc ây, B đọc bi); **"cắt tiền tố" (heard "các tiên tố")**: kiểm "cắt tiền" không thành "các tiên"; "demo", "Python".
- [ ] 32,40–40,24 s (nhịp 5): **"cache" (tts "cash")**: phải nghe ra /kæʃ/ ("cát-sờ"), **không** thành "cash" nghĩa là tiền (en_check "cache" FAIL, "cash" PASS; cần nghe thật); "load balancing"; "tên host"; "TLS", "HTTPS" (en_check PASS); "chứng chỉ".
- [ ] 40,54–47,90 s (nhịp 6): **"X-Forwarded-For" (tts "X forwarded for")**: nghe ra "X forwarded for" tự nhiên, không đứt thành "X forwarded 4"; "Forwarded"; "header"; "spec" ("không thuộc spec"); "IP gốc" (tts "IP"). Whisper: "kết" nghe "kiết". Khoảng lặng 47,75–48,0 s (theo qa.md: −52,7 dB, lời "Nhưng" vào ~48,2 s): nghe có tự nhiên không.
- [ ] 48,20–55,88 s (nhịp 7): **"IP do proxy tin cậy" (heard "IPs of Proxy", Whisper "do" nghe "dập")**: kiểm "do proxy" không thành "of proxy"; "client gửi một IP giả"; "proxy chỉ nối thêm vào sau". Đối chiếu hình: chip 203 hiện ~52,0 s, chip 127 pop ~52,75–52,9 s (qa.md, chậm ~0,3–0,4 s so với chữ "Proxy" nhưng khớp "nối thêm").
- [ ] 56,18–63,70 s (nhịp 8): **"Backend B" (heard "Bài can bê")** và "tắt thì demo trả" (Whisper nghe "chả"): kiểm "B" đọc "bi" và "trả" rõ; **"502" đọc "năm không hai"** (thời điểm lời "502" ~57,96 s theo qa.md, khớp tiếng `thud`); "là lựa chọn của demo". Nhạc tắt hẳn ~57,9–59,9 s (theo qa.md), vào lại nhẹ ~60,0 s; câu **"Theo mình"** (~60,3 s) phải nghe rõ vì là [OPINION].
- [ ] 64,00–68,48 s (nhịp 9): "Nhớ nhé: reverse proxy đứng trước backend…" (Whisper "backend" nghe "bác kèn"): kiểm "backend" rõ.
- [ ] 69,08–71,88 s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; đuôi lặng 72,0–73,4 s; nhãn "Giọng đọc tạo bằng TTS (AI)" trên thẻ outro.
- [ ] Nhạc/foley không lấn lời (theo qa.md nhạc ~16 dB dưới lời); ngắt câu tự nhiên; "client" nhiều lần (tts để nguyên, en_check "client" FAIL ASR "Clang", dấu phẩy gây ngắt lạ nên không dùng): nghe có ra "client" tiếng Anh không.

Nếu nghe thấy sai hay khó hiểu, sửa `pronunciation.tsv`, tạo lại beat tương ứng, chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Chuỗi 210 tập công nghệ, IT-23 (mã chỉ để nội bộ, không đưa vào tiêu đề hay caption). Khái niệm: reverse proxy (RFC 9110 gọi là "gateway", a.k.a. reverse proxy) đứng trước các backend, nhận request thay chúng, chuyển tới backend phù hợp rồi trả response về client; khác forward proxy (do client chọn); client **có thể** không thấy backend; công dụng thường gặp: chọn backend theo đường dẫn hoặc tên host, load balancing, cache, giữ chứng chỉ TLS để nói HTTPS với client; backend thấy kết nối đến từ proxy, IP gốc có thể nằm trong `Forwarded` (RFC 7239) hoặc `X-Forwarded-For` (de-facto, không thuộc spec hiện hành); header có thể bị giả, chỉ tin IP do proxy tin cậy thêm; demo trả 502 khi backend B tắt là lựa chọn của demo; [OPINION] "Theo mình, nếu chỉ có một proxy, nó là điểm đơn lẻ có thể hỏng". Ví dụ hook (website có hai server) là **giả định**.
- File: `exports/it23-reverse-proxy-la-gi.vi.mp4`. Theo qa.md (QA lần 2, đo trên mp4 hiện hành): H.264 yuv420p 1080×1920, **24 fps**, AAC 48 kHz stereo; video 73,375 s (trong mục tiêu 30–90 s), audio 73,43 s; −14,1 LUFS, LRA 2,0 LU, true peak −2,2 dBTP (≤ −1,5). Dung lượng MP4: chưa đo; người đăng kiểm trước khi tải lên. docs/04 không nêu giới hạn dung lượng; chưa so với giới hạn tải từng nền tảng. Tôi không tự đo lại số kỹ thuật.
- SRT: `captions/subtitles_vi.srt` (30 cue; giống hệt `exports/subtitles_vi.srt` theo qa.md). Phụ đề đã cháy trong MP4. Không có bản tiếng Anh.
- Giọng Hải Đăng (TTS). Phong cách Lemo Opuscar (`pictogram-motion`, đổi từ `map-explainer` theo storyboard). Asset và giấy phép: `assets/LICENSES.md` (Inter Tight + JetBrains Mono OFL, sample CC0 VCSL/VSCO/FreePats, foley tổng hợp, hình tự vẽ, giọng Hải Đăng; theo qa.md đủ dòng, chưa đối chiếu độc lập `CREDITS`).
- Ảnh bìa: `exports/poster.jpg` (1080×1920, frame 5,0 s theo qa.md). **Đã xem ảnh**: cờ "Ví dụ giả định · minh hoạ, không phải production · Python 3.9.6"; hình người → ô "?" nét đứt → hai hộp backend A và B; dưới mỗi hộp là dòng request ("GET /app/home?x=1 → backend A thấy /home?x=1", "GET /api/users → backend B thấy /users"); phụ đề "là dữ liệu. Người dùng chỉ gõ một địa chỉ."; chấm tiến độ ở trên. Hook đủ thông tin (tình huống, câu hỏi bằng dấu "?", hai đường request), căn giữa (hộp A/B 232–848 và thẻ phụ đề đều quanh x=540). Lưu ý: poster **không có tiêu đề chữ "Reverse Proxy"** (đây là hook dạng câu hỏi, đáp ở nhịp 2) và phụ đề cắt giữa câu ("là dữ liệu. …"); nếu muốn bìa có tên chủ đề, người đăng chọn frame khác hoặc thêm tiêu đề ở caption. Vùng dưới khung (y > 1440) trống nên khi crop 4:5 hoặc 1:1 kiểm tiêu đề/phụ đề không bị cắt; xem crop từng nền tảng.
- Nhãn AI: Facebook Reels **bật** khai báo AI (docs/04: giọng TTS thuộc diện này); TikTok **bật** AI-generated (chưa xác minh điều kiện bắt buộc, giữ bật theo `series/tech-shorts/publish-notes.md`); YouTube Shorts không bắt buộc (hoạt hình đồ hoạ, docs/04) nhưng giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Trên hình có nhãn "Giọng đọc tạo bằng TTS (AI)" ở thẻ outro. Kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không có dòng tình huống giả định của EXP; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S1) và dòng chân mô tả. Giới hạn ký tự từng nền tảng chưa xác minh (docs/04).
- Hashtag: không dấu, chữ thường, 5–7 thẻ (chủ đề: `#reverseproxy #proxy #backend #http #networking #devops`); `#Shorts` viết hoa (chỉ YouTube). Không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không mã tập trong tiêu đề/caption. Số viết bằng chữ số, khớp phụ đề ("502", "2 server" nếu cần). Không số hiệu năng, không "nhanh hơn", không tên sản phẩm trong phần diễn giải, không so sánh sản phẩm, không HAProxy.

### Nguồn

ID/URL theo `research/sources.md` của tập này. **Chưa kiểm link trong lượt này** (không có công cụ web); fact-check đã mở lại S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12 ngày 2026-12-08 (RFC 9110 và 7239 qua file `.txt` rfc-editor.org, MDN qua fetch, nginx/f5 qua curl). Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 9110 HTTP Semantics, mục 3.7 Intermediaries — https://www.rfc-editor.org/rfc/rfc9110.html | Gateway (a.k.a. reverse proxy) nhận request, chuyển vào server khác; proxy do client chọn; load balancing, caching |
| S3 | A | RFC 7239 Forwarded HTTP Extension — https://www.rfc-editor.org/rfc/rfc7239.html | `Forwarded` báo IP gốc; mục 8.1 header không đáng tin tuyệt đối vì có thể bị sửa |
| S4 | A | MDN, X-Forwarded-For — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For | de-facto, "Not part of any current specification"; chỉ dùng IP do trusted proxy thêm |
| S5 | A | MDN, Proxy servers and tunneling — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling | forward vs reverse proxy; reverse proxy "can hide the identities of servers"; load-balancing, authentication, decryption, caching |

Nguồn khác trong sources.md (S2 cùng URL RFC 9110 mục 15.6.3 về 502; S6 nginx proxy_module; S7 nginx core; S8 NGINX Reverse Proxy; S9 nginx load balancing; S10 NGINX SSL Termination; S11 RFC 5737; S12 nginx request processing, đều hạng A) không đưa vào caption. Không có nguồn hạng B/C được dẫn.

### Bám fact-check

- Ví dụ "website có hai server" là **giả định**. Demo (Python 3.9.6, localhost, chỉ thư viện chuẩn) chỉ để **minh hoạ**, không phải production. Mọi caption nhắc "ví dụ giả định" ở câu đầu.
- Không "proxy làm site nhanh hơn", không số hiệu năng, không "bảo mật hơn", không so sánh sản phẩm, không HAProxy, không round-robin.
- Client **"có thể"** không thấy backend (S5 "can hide"); không viết "luôn ẩn backend".
- `Forwarded` (RFC 7239) là header chuẩn hoá để báo IP gốc; `X-Forwarded-For` là de-facto, **không thuộc spec hiện hành** (MDN). Không viết "Forwarded ít dùng hơn".
- Header IP gốc **có thể bị giả** (RFC 7239 mục 8.1); chỉ tin IP do proxy tin cậy thêm vào (MDN). Chỉ ở mức giáo dục/phòng thủ: không hướng dẫn giả IP để né chặn.
- `127.0.0.1` ở demo là **bên vừa kết nối tới proxy** (localhost), **không** phải "địa chỉ của chính proxy". Ở nhịp 6, `127.0.0.1 (proxy)` là địa chỉ bên kết nối tới backend, nên hai chỗ không mâu thuẫn; caption chỉ nói theo nhịp 7 nếu cần, kèm "ở demo".
- Cắt tiền tố đường dẫn (`/app/home?x=1` thành `/home?x=1`) và trả 502 khi backend tắt là **lựa chọn của demo**, không phải mọi proxy; RFC 9110 chỉ nói 502 cho "invalid response" nên không viết "RFC quy định 502 khi backend tắt".
- TLS: chỉ nói "giữ chứng chỉ TLS để nói HTTPS với client". Không nói gì về kết nối phía sau (HTTP thường hay mã hoá lại), không "kết thúc TLS".
- "Theo mình, nếu chỉ có một proxy, nó là điểm đơn lẻ có thể hỏng" là **[OPINION]**, không có nguồn A. Nếu đưa vào caption phải mở bằng "Theo mình" và giữ "có thể".
- "Chọn backend theo tên host" chỉ ở mức nginx (chọn server theo header Host, S12); demo chỉ làm theo đường dẫn.
- Không `[EXPERIENCE]`, không PII, không credentials. IP dùng là 203.0.113.9 (dành cho tài liệu, RFC 5737) và 127.0.0.1.

## TikTok

Caption vi:

```text
Ví dụ giả định: một website có hai server, đường dẫn app là giao diện, đường dẫn api là dữ liệu, người dùng chỉ gõ một địa chỉ. Ai chia request về đúng server? Đó là việc của reverse proxy: đứng trước các backend, nhận request thay chúng, chuyển tới backend phù hợp rồi trả response về client. Khác forward proxy (do client chọn), reverse proxy đứng phía server nên client có thể không thấy backend. Demo Python chỉ để minh hoạ, không phải production.

Nguồn: https://www.rfc-editor.org/rfc/rfc9110.html (hạng A, mục 3.7) · https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling (hạng A)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#reverseproxy #proxy #backend #http #networking #devops
```

Bật nhãn AI-generated.

## YouTube Shorts

Tiêu đề: **Reverse Proxy là gì?** (20 ký tự)

Biến thể: **Reverse Proxy là gì? Nhận request thay backend** (khoảng 46 ký tự) · hoặc bản có số tập nếu chủ kênh chốt quy ước: **Reverse Proxy là gì? (Công nghệ #23)** (chuỗi chưa có quy ước số tập; chỉ dùng nếu chủ kênh chốt). Tất cả < 100 ký tự.

Mô tả vi:

```text
Ví dụ giả định: một website có hai server. Đường dẫn app là giao diện, đường dẫn api là dữ liệu, và người dùng chỉ gõ một địa chỉ. Ai chia request về đúng server?

Đó là việc của reverse proxy: đứng trước các backend, nhận request thay chúng, chuyển tới backend phù hợp rồi trả response về client. Khác forward proxy (do client chọn), reverse proxy đứng phía server nên client có thể không thấy backend.

Công dụng thường gặp: chọn backend theo đường dẫn hoặc tên host, load balancing, cache, và giữ chứng chỉ TLS để nói HTTPS với client.

Backend thấy kết nối đến từ proxy. IP gốc có thể nằm trong header Forwarded (RFC 7239) hoặc X-Forwarded-For, một header phổ biến nhưng chưa thuộc spec hiện hành (theo MDN). Header này có thể bị giả: trong demo, client gửi một IP giả (203.0.113.9, địa chỉ dành cho tài liệu) và proxy chỉ nối thêm địa chỉ của bên vừa kết nối tới nó (ở demo là 127.0.0.1, localhost). Chỉ tin IP do proxy tin cậy thêm vào.

Demo Python 3.9.6 chạy trên localhost, chỉ để minh hoạ, không phải production. Việc cắt tiền tố đường dẫn và trả 502 khi backend B tắt là lựa chọn của demo, không phải mọi proxy đều làm vậy.

Theo mình, nếu chỉ có một proxy, nó là điểm đơn lẻ có thể hỏng. (Ý kiến cá nhân, không phải nguồn.)

Nguồn:
S1 — RFC 9110, mục 3.7 Intermediaries: https://www.rfc-editor.org/rfc/rfc9110.html
S3 — RFC 7239, Forwarded HTTP Extension: https://www.rfc-editor.org/rfc/rfc7239.html
S4 — MDN, X-Forwarded-For: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#reverseproxy #proxy #backend #http #networking #devops #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề (phụ đề đã cháy trong MP4). Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio.

## Facebook Reels

Tiêu đề: **Reverse Proxy là gì? Ai chia request về đúng server**

Caption vi:

```text
Ví dụ giả định: website có hai server, người dùng chỉ gõ một địa chỉ, vậy ai chia request về đúng server? Đó là việc của reverse proxy: đứng trước các backend, nhận request thay chúng, chuyển tới backend phù hợp rồi trả response về client. Backend thấy kết nối từ proxy; IP gốc có thể nằm trong header Forwarded hoặc X-Forwarded-For, nhưng header này có thể bị giả, nên chỉ tin IP do proxy tin cậy thêm vào. Demo Python chỉ để minh hoạ, không phải production. Theo mình, nếu chỉ có một proxy, nó là điểm đơn lẻ có thể hỏng.

Nguồn hạng A: https://www.rfc-editor.org/rfc/rfc9110.html
Đọc thêm (hạng A): https://www.rfc-editor.org/rfc/rfc7239.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#reverseproxy #proxy #backend #http #networking #devops
```

Bật công cụ khai báo AI khi đăng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Backend của bạn đang lấy IP của client từ đâu: từ kết nối trực tiếp hay từ header do proxy thêm vào? Bạn tin header nào, và vì sao?**

Nội dung ghim:

> Điểm mấu chốt của video: reverse proxy đứng trước các backend, nhận request thay chúng, chuyển tới backend phù hợp rồi trả response về client. Backend thấy kết nối từ proxy, nên IP gốc có thể nằm trong Forwarded (RFC 7239) hoặc X-Forwarded-For (de-facto, không thuộc spec hiện hành theo MDN); header có thể bị giả, chỉ tin IP do proxy tin cậy thêm. Ví dụ hai server và demo Python 3.9.6 trên localhost là giả định/minh hoạ, không phải production. Nguồn A: S1 https://www.rfc-editor.org/rfc/rfc9110.html ; S3 https://www.rfc-editor.org/rfc/rfc7239.html ; S4 https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For

Trả lời comment: giữ đúng "client **có thể** không thấy backend", "IP gốc **có thể** nằm trong header", "chỉ tin IP do proxy tin cậy thêm". Không nói "proxy làm site nhanh hơn" hay nêu số hiệu năng, không "reverse proxy luôn ẩn backend / luôn bảo mật hơn", không so sánh sản phẩm (nginx, HAProxy, v.v.), không nói "RFC quy định 502 khi backend tắt", không khẳng định chi tiết về kết nối phía sau proxy khi TLS (HTTP thường hay mã hoá lại). Nhắc 127.0.0.1 ở demo là bên vừa kết nối tới proxy, không phải "địa chỉ của chính proxy". Câu về điểm đơn lẻ là ý kiến "theo mình", không phải nguồn. Không hướng dẫn giả IP để né chặn hay vượt kiểm soát truy cập (nội dung chỉ ở mức giáo dục/phòng thủ). Nếu có người kể trải nghiệm công việc thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Theo `backlog/ke_hoach_210_video_cong_nghe.md` (series IT, chặng 3), IT-24 "Firewall bảo vệ hệ thống thế nào?" là tập kế tiếp; thư mục `episodes/2026-112-it24-firewall-bao-ve-he-thong-the-nao/` đã có nhưng đang QA, chưa publish-ready. IT-25 "VPN thực sự làm gì?" chưa làm. Chỉ là gợi ý, không hứa ngày phát hành. Liên hệ chủ đề: reverse proxy là một điểm đứng giữa lưu lượng và backend, nên "ai lọc lưu lượng đi vào" là bước tự nhiên cho firewall. Khi trả lời comment hỏi về firewall/VPN, chỉ nói sẽ có tập riêng, không nêu nội dung chưa qua gate. Lịch xoay vòng chi tiết xem §9 của backlog.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên, ưu tiên: "cache" nhịp 5 (tts "cash", phải ra /kæʃ/ không phải "cash" nghĩa tiền), "X-Forwarded-For" nhịp 6, "Backend B" nhịp 8 (~56,2 s, heard "Bài can bê"), "app" nhịp 4 (heard "add"), "cắt tiền tố" nhịp 4 (heard "các tiên tố"), "IP do proxy" nhịp 7 (~48,2–55,9 s, heard "IPs of Proxy"), "forward proxy" nhịp 3 (tts có dấu phẩy), "client", "backend A/B", "502" (năm không hai), HTTPS/TLS, "Theo mình" (~60,3 s), ngắt câu, khoảng lặng 47,75–48,0 s, nhạc tắt ~57,9–59,9 s có tự nhiên. Nếu nghe sai: sửa `pronunciation.tsv`, render lại VO, QA lại; **có thể thành blocker**.
2. Xem MP4 trên điện thoại ở từng ứng dụng: hook khi tắt tiếng, cỡ chữ (nhỏ nhất 30 px theo qa.md), phụ đề (vùng y ≤ 1418), safe zone, crop ảnh bìa (poster frame 5,0 s, không có tiêu đề chữ).
3. Minor còn mở của QA lần 2, chấp nhận nhưng nên nhìn lại:
   - m7 (nhịp 2, ~13–16 s): đầu mũi tên người→cổng (lane x=516) và mũi tên response mờ (lane 564) cắm vào vòng tròn cổng, trông đè lên mép trên vòng; chủ ý "đi vào cổng"; có thể sửa cho đồng nhất với nhịp 4/9 ở vòng sau.
   - m2 (nhịp 7): trạng thái dựng 48,4–52,6 s ink lệch ~5 px (545,5 khi icon người hẹp hơn icon cổng; chip 203 đứng một mình ~51,75–52,6 s ink ~535–536); pop chip 127 ~52,75–52,9 s overshoot ≤0,25 s (543,5–545,5); dòng "(demo: localhost)" còn trượt ~10 px tới ~53,25 s. Cụm cuối (53,1–55,9 s) tâm 540, chú thích đứng yên ≥ 2,4 s.
   - Chuyển cảnh lưới 0,7 s tại 8,8 / 16,5 / 23,9 / 32,1 / 40,2 / 47,9 / 55,9 / 63,7 / 68,5 s: chữ/pictogram tạm ra ngoài vùng an toàn và chồng nhau giữa hai cảnh; storyboard cho phép và đã ghi; thẻ phụ đề bị che/ẩn một phần ở ~24,0 / 48,0 / 56,0 s. Xem trên app thật xem có gây khó chịu hoặc bị UI che.
   - Nhịp 8: chip "Theo mình" căn trái trong thẻ (thẻ căn 540): chủ ý.
   - Nhịp 7: hình mũi tên xanh từ cổng lên chip 127.0.0.1 có thể bị đọc thành "proxy tự thêm địa chỉ của nó"; đã thêm chú thích "bên vừa kết nối tới proxy (demo: localhost)" (hiện từ ~53,1 s, đứng yên từ ~53,5 s đến hết nhịp). Xem lại trên điện thoại có đọc kịp không.
   - Cờ giả định ẩn ở nhịp 5, 9 và thẻ outro (nội dung khái niệm chung; fact-check chấp nhận).
4. 24 fps theo chuẩn Lemo chưa xác nhận thực nghiệm trên từng nền tảng; chưa thử đăng bản nháp. Xem sau khi tải lên bản nháp.
5. Đo dung lượng MP4 và kiểm giới hạn dung lượng/thời lượng/ký tự caption của TikTok, YouTube Shorts, Facebook Reels (73,375 s, trong mục tiêu 30–90 s; docs/04 ghi giới hạn nền tảng chưa xác minh).
6. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả (nguyên văn) và tối thiểu một link hạng A (S1) trên mỗi caption.
7. Mở lại S1, S3, S4, S5 (chưa kiểm link ở đây); đối chiếu caption không thêm số hiệu năng, không "nhanh hơn", không "luôn ẩn backend", không "RFC quy định 502", không nói gì về phía sau TLS, và "Theo mình" vẫn đứng trước câu ý kiến.
8. Chọn ảnh bìa (`exports/poster.jpg` hoặc frame khác), kiểm SRT hiển thị đúng, không thêm lớp phụ đề che nội dung.
9. Chọn lịch, tự đăng. Sau khi đăng mới ghi URL vào `status.yaml`. Agent không publish.
