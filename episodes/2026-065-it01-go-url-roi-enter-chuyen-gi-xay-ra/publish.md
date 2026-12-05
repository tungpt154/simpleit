# Publish — 2026-065-it01-go-url-roi-enter-chuyen-gi-xay-ra

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Gồm: vòng gốc script v1 (0 blocker, 0 major, 4 minor; đã áp dụng nguyên văn: IP minh hoạ `203.0.113.7` kèm nhãn "ví dụ", thẻ TLS "bản mới: 1.3", "chẳng hạn 200 OK", "chữ đầu tiên"); theo dõi và delta **rút gọn** v1.1 sang v1.2 (275 âm tiết viết, chỉ xoá, không thêm khẳng định); **Delta chữ trên hình (bản transit-map)** ngày 2026-11-30: passed, 0 blocker, 0 major, 3 minor. M1 (nhãn tuyến tắt thành `CACHE / DÙNG LẠI KẾT NỐI`) và M2 (thẻ `DNS và kết nối thường được dùng lại`) đã được áp dụng; QA Lần 2 và 3 đọc lại chuỗi này trên file export và thấy khớp. M3 (nhãn `VÒNG 6 / HIỂN THỊ` dính nhau) đã cải thiện nhưng còn minor Q1b (xem dưới). Fact-checker chưa đọc lại chữ trên hình sau các lần sửa này; việc đối chiếu chữ là của QA.
- QA: `status.yaml` ghi **passed**, dựa trên **Lần 3 (delta)** của `qa.md` (2026-11-30): 0 blocker, 0 major, minor còn lại Q12, Q13, Q1b, Q5, Q3, Q6, Q8b, Q9b. Phần đầu `qa.md` vẫn ghi "FAILED" và Lần 2 cũng failed (Q2 và Q2b: bố cục lệch trái, khung nghỉ ga 4 lệch −270/−68 px); đó là lịch sử, Q2b đã sửa và đo lại ở Lần 3 (lệch 0…+1,0 px). Số đo của Lần 1 và 2 không dùng trong tài liệu này. QA không nghe được giọng đọc: `pronunciation.tsv` của tập vẫn **toàn bộ `ear?`** (chưa ai nghe).
- `stage` trong `status.yaml` hiện ghi `production`, giữ nguyên; **không** đặt `publish-ready`. Chỉ chuyển khi con người đã nghe hết danh sách dưới đây. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- **Thời lượng và fps:** video 89,53 s, sát mục tiêu 90 s của chuỗi (backlog: 60–90 s, tối đa 100 s); đạt nhưng gần ngưỡng, không còn chỗ để thêm nội dung. Video **30 fps** (style `transit-map`), trong khi các tập khác của chuỗi thường 24 fps; không phải lỗi, chỉ cần xem preview sau khi nền tảng mã hoá lại.
- **Lệch giữa các file (chưa chọn im lặng):** script ghi style `game-show` (thí sinh, cúp, bảng điểm) nhưng phim dựng là `transit-map` (ga tàu điện, đồng hồ điểm 0/6…6/6; không thí sinh, không cúp). Lời đọc giữ nguyên script. Do đó caption **không** nhắc "thí sinh", "cúp", "bảng điểm"; "vòng", "điểm", "thắng", "Trúng" chỉ là thủ pháp trò chơi (fact-check #21).
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s; tổng 88,04 s tính cả outro). `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; mốc trong ngoặc ở checklist là mốc ước lượng từ `qa.md` (Whisper trên mix), người nghe tự canh trong nhịp. Cột "planned" của script và số "87,24 s / 83,84 s" trong delta rút gọn của fact-check là ước lượng/đo cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 10,24 | hook: gõ example.com, Enter, DNS · TCP · TLS · HTTP, "Cùng chơi 6 vòng!" |
| 2 | 10,54 | 10,08 | vòng 1: tách URL (https, example.com, đường dẫn) |
| 3 | 20,92 | 10,72 | vòng 2: DNS, địa chỉ IP, "Trúng!" |
| 4 | 31,94 | 9,52 | vòng 3: TCP, bắt tay 3 bước (chào, đáp lại, xác nhận) |
| 5 | 41,76 | 7,68 | vòng 4: TLS, mã hoá và xác thực máy chủ |
| 6 | 49,74 | 9,36 | vòng 5: HTTP, yêu cầu, "chẳng hạn 200 OK", HTML |
| 7 | 59,40 | 9,68 | vòng 6: HTML thành DOM, ghép CSS, bố cục, vẽ |
| (lặng) | 69,12 | 0,54 | im hoàn toàn 69,12–69,66 s (theo qa.md) |
| 8 | 69,68 | 4,56 | thực tế thường nhanh hơn: DNS và kết nối hay được dùng lại hoặc lấy từ cache |
| (lặng) | 74,28 | 0,74 | im hoàn toàn 74,28–75,02 s (theo qa.md) |
| 9 | 75,04 | 9,60 | tổng kết: Enter là cả chuỗi; "Hết 6 vòng, bạn thắng!" |
| 10 (outro) | 85,24 | 2,80 | "Follow kênh…" |

Lời đọc hết 88,04 s; phim 89,53 s (video) / 89,50 s (audio) theo qa.md.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Các điểm dưới đây lấy từ "Danh sách người nghe" của `qa.md` Lần 3, `asr_diffs` trong `vo.json` và ASR Whisper trên bản mix, đối chiếu với nhịp trong `vo.json`. Nghe liền toàn bộ 0–88,04 s có tiếng, rồi xem lại một lượt tắt tiếng. Nếu nghe sai nghĩa: tạo lại nhịp đó, chạy lại timing, render và QA lại; không sửa phụ đề cho khớp lời đọc sai.

- [ ] **"DNS" (TTS "đi-en-ét")**: nhịp 1 (≈ 4–6 s), nhịp 3 (20,92–31,64 s, nhiều lần), nhịp 8 (≈ 71 s), nhịp 9 (≈ 78 s). Nghe có ra từng chữ cái D-N-S không.
- [ ] **"TCP" (TTS "ti-xi-pi")**: nhịp 1, nhịp 4 (31,94–41,46 s).
- [ ] **"TLS" (TTS "ti-eo-ét")**: nhịp 1, nhịp 5 (41,76–49,44 s), nhịp 9. "eo" cho chữ L có tự nhiên không.
- [ ] **"HTTP" (TTS "hát-ti-ti-pi")**: nhịp 1, nhịp 6, nhịp 9.
- [ ] **"https" chữ thường (TTS "hát-ti-ti-pi-ét")** ở ≈ 13,4 s và ≈ 17,9 s (nhịp 2), và "Vì là https" ở nhịp 5 (≈ 42–44 s). Có đúng "hát-ti-ti-pi-ét" (khác "HTTP" ở nhịp 6 không). Whisper nghe "Riêng" thành "Dìng" ở ≈ 17,6 s: nghe câu "Riêng https báo hiệu…".
- [ ] **"tách URL" ở ≈ 11 s (nhịp 2) và ≈ 78 s (nhịp 9).** TTS "iu-a-ar". Whisper nghe thành "Thank you Aura" và "Take UR"; vo.json cũng ghi nhịp 9 "tách URL, hỏi DNS" bị nghe thành "take urdnn". Nghe có thành "tách iu-a-ar" rõ không.
- [ ] **"IP" (TTS "ai-pi")** ở nhịp 3 (≈ 22–31 s, hai lần).
- [ ] **"HTML" (TTS "hát-ti-em-eo")** ở nhịp 6 (≈ 58 s) và nhịp 7 (≈ 60 s).
- [ ] **"DOM" (TTS "đom") ở ≈ 60 s (nhịp 7).** Whisper nghe "kê đom". Có thành "đom" gọn không.
- [ ] **"CSS" (TTS "xi-ét-ét")** ở nhịp 7 (≈ 62–64 s).
- [ ] **"example.com" (TTS "ích-xam-pồ chấm com")** ở ≈ 0, 12, 25 s. Whisper nghe "xsample.com"; nghe tay xem có tự nhiên không, "chấm com" có rõ không.
- [ ] **"Enter" (TTS "en-tơ")** ở nhịp 1 và nhịp 9 (≈ 76 s).
- [ ] **"Trúng!" ≈ 31 s (cuối nhịp 3)** (Whisper nghe "Chúng") và **"chào" ≈ 33 s (nhịp 4, "chào, đáp lại, rồi xác nhận")** (Whisper nghe "trào").
- [ ] **"Hết 6 vòng, bạn thắng!" ≈ 83–85 s (cuối nhịp 9).** Nghe "sáu vòng" rõ, không dính sang outro 85,24 s.
- [ ] **Số đọc thành chữ**: "sáu vòng" (nhịp 1), "vòng một … vòng sáu", "ba bước", "hai trăm ô-kê", "một lần nữa" (nhịp 5). Nghe có tự nhiên không.
- [ ] **Chéo mờ thẻ TCP sang TLS ≈ 38–46 s.** Thẻ TLS vào sớm ≈ 1,6 s so với lời "Vòng 4: TLS" (41,76 s) và thẻ TCP rời sớm ≈ 0,5 s trước "Qua vòng 3!" (Q13, QA chấp nhận). Xem có lệch nghĩa không; cảnh vòng ga 4 rơi (≈ 44,5–46,25 s) có chịu được trên điện thoại không.
- [ ] **Các khoảng lặng.** 69,12–69,66 s và 74,28–75,02 s im hoàn toàn (digital zero, theo qa.md) trên toàn mix; nghe có đột ngột không (kèm tấm "veil" 69–75 s). 44,32–44,84 s **không** im toàn mix: nhạc và foley tắt, lời vẫn chạy (lời ≈ −21,5 dB), nghe có tự nhiên không.
- [ ] **Từ 85,24 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện trong khối kết. Câu outro có trong `.srt` (cue 31).
- [ ] **Xem tắt tiếng.** Hook 0–10 s: khung 0 đã đủ URL `https://example.com/index.html`, `DNS · TCP · TLS · HTTP`, `6 VÒNG`, 6 ga, đồng hồ 0/6; camera đứng yên tới ≈ 10,1 s. Nhãn ga 6 `VÒNG 6 / HIỂN THỊ` **biến mất khoảng 70,25–84,7 s** (Q12): xem có thấy lạ không, lời vẫn nói vòng 6 và đồng hồ 6/6.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập IT-01, tập 1/30 của series IT, đồng thời là tập 65 trong thư mục episode của dự án (chuỗi 210 tập công nghệ). Pillar Công nghệ thông tin, format explainer, công cụ Lemo-Opuscar, style `transit-map`. Khái niệm: từ khi gõ URL tới khi trang hiện ra là chuỗi 6 bước (tách URL, hỏi DNS, mở kết nối TCP, bắt tay TLS nếu https, gửi HTTP, trình duyệt dựng và vẽ trang); thực tế thường nhanh hơn vì DNS và kết nối hay được dùng lại hoặc lấy từ cache.
- **File:** `exports/it01-go-url-roi-enter-chuyen-gi-xay-ra.vi.mp4`. Số đo **theo `qa.md` Lần 3** (publisher-prep không có shell nên không tự đo; chưa lấy md5): 1080×1920, 30 fps, H.264 yuv420p, color_range tv, bt709, AAC 48 kHz stereo, video 89,533 s, audio 89,500 s; −14,1 LUFS, LRA 2,1 LU, true peak −2,2 dBTP (đạt docs/04 ≤ −1 và mục tiêu riêng ≤ −1,5). Số đo Lần 1 và 2 (true peak −2,0, LRA 2,2) không dùng. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt`, 31 cue (30 cue VO + 1 cue outro 85,334–88,64 s), mỗi cue ≤ 2 dòng, ≤ 30 ký tự/dòng, cue ngắn nhất 1,642 s (theo qa.md). Phụ đề đã burn vào hình. Chữ số trong phụ đề (6, 3, 1, 200); lời đọc là chữ ("sáu", "ba").
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Inter (OFL), mẫu VCSL (CC0), foley tự tổng hợp: `video/CREDITS`, `assets/LICENSES.md` (QA xác nhận khớp).
- **Ảnh bìa:** `exports/poster.jpg`. Theo yêu cầu của người điều phối, ảnh bìa đã đổi sang khung ở **87,0 s** (đủ 6 ga có nhãn, để vá Q12). `qa.md` Lần 3 chỉ đo poster cũ ở 77,2 s (căn giữa 373–707, không phụ đề, nhưng thiếu nhãn ga 6); **chưa có QA đo lại poster 87,0 s**. Khung 85,3–88,6 s là vùng outro nên có thể kèm khối "Follow kênh…", nhãn TTS và phụ đề của cue outro: người đăng mở ảnh xem lại, kiểm tâm, chữ không bị cắt, rồi xem crop từng nền tảng. Nếu không ưng, chọn khung 0–10 s (hook, đủ URL và 6 ga).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), IT đăng vào **thứ 6**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP. Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước (bỏ S9, rồi S5; giữ S11 tới cuối). Luôn giữ **ít nhất một link hạng A (S11, MDN)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt, không có thẻ mã tập. Bộ thẻ dùng: `#internet #dns #tls #http #laptrinh`; YouTube thêm `#Shorts`.
- **Số và tên:** viết số bằng chữ số, khớp phụ đề (6 bước/6 vòng, 3 bước, 200 OK). Tập **không có** số ms, độ trễ, tên trình duyệt/hãng/sản phẩm, phần trăm. Caption không thêm. Chỉ dùng tên miền mẫu `example.com` (RFC 2606, S13). Địa chỉ `203.0.113.7` trên hình chỉ là **ví dụ** (nhãn "ví dụ"), không phải IP thật của example.com; nếu nhắc trong caption phải kèm chữ "ví dụ". RFC 5737 (dải địa chỉ dành cho tài liệu) được script và fact-check nhắc nhưng **không có trong `research/sources.md`**, nên publisher-prep không đưa link của nó.
- **Phần hư cấu / giả định:** không có tình huống hư cấu hay trải nghiệm cá nhân. "Sơ đồ" là minh hoạ tự dựng (hình ghi "Sơ đồ minh hoạ"), không phải sơ đồ mạng thật. "Điểm", "vòng", "thắng", "Trúng" là thủ pháp trò chơi, không phải khẳng định kỹ thuật. 6 vòng là cách chia để dạy; thực tế các bước chồng lấn và lặp (bỏ qua việc trang nạp thêm CSS/JS/ảnh).
- **OPINION / EXPERIENCE:** không có trong video. Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình" và tách khỏi phần sự thật; bản nháp dưới đây không thêm câu ý kiến nào.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**; sources.md ghi các link đã mở ngày 2026-11-28 (S2, S3 dùng lại từ ds31, chỉ xác nhận file tồn tại). Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 3986, URI: Generic Syntax — https://www.rfc-editor.org/rfc/rfc3986.txt | URL gồm scheme, authority (host), path, query, fragment |
| S2 | A | RFC 1034 / RFC 1035, Domain Names — https://www.rfc-editor.org/rfc/rfc1034.txt · rfc1035.txt (cùng thư mục) | DNS ánh xạ tên miền sang dữ liệu (địa chỉ); TTL = thời gian được cache |
| S3 | A | RFC 2181 · RFC 9499 (DNS Terminology) — https://www.rfc-editor.org/rfc/rfc2181.txt · rfc9499.txt | nuance DNS cache theo TTL; không dùng trong caption |
| S4 | A | RFC 9293, TCP, §3.5 — https://www.rfc-editor.org/rfc/rfc9293.txt | "three-way handshake" thiết lập kết nối TCP: SYN, SYN+ACK, ACK |
| S5 | A | RFC 9846, TLS 1.3 (thay RFC 8446) — https://www.rfc-editor.org/rfc/rfc9846.txt · https://www.rfc-editor.org/info/rfc9846 | TLS nhằm chống nghe lén, can thiệp, giả mạo |
| S6 | A | RFC 8446 (trang info, đã bị RFC 9846 thay) — https://www.rfc-editor.org/info/rfc8446 | chỉ xác nhận trạng thái; không dẫn làm căn cứ, không đưa vào caption |
| S7 | A | RFC 9110, HTTP Semantics — https://www.rfc-editor.org/rfc/rfc9110.txt | HTTP là giao thức yêu cầu/phản hồi; scheme https dùng kết nối TLS; cache rút ngắn chuỗi yêu cầu/phản hồi |
| S8 | A | RFC 9112, HTTP/1.1 — https://www.rfc-editor.org/rfc/rfc9112.txt | kết nối bền vững (dùng lại); định dạng dòng trạng thái `HTTP/1.1 200 OK` |
| S9 | A | RFC 9114 (HTTP/3) · RFC 9000 (QUIC) — https://www.rfc-editor.org/rfc/rfc9114.txt · rfc9000.txt | HTTP/3 chạy trên QUIC, QUIC đi trong gói UDP, không dùng TCP |
| S10 | A | RFC 6797, HSTS — https://www.rfc-editor.org/rfc/rfc6797.txt | chỉ nuance "http tự nâng lên https"; không dùng trong caption |
| S11 | A | MDN, Populating the page: how browsers work — https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work | DNS, TCP, TLS, request, parse DOM/CSSOM, layout, paint; IP "likely cached" |
| S12 | A | WHATWG HTML Living Standard, §13.2.1 — https://html.spec.whatwg.org/multipage/parsing.html | HTML được phân tích thành đối tượng Document (DOM) |
| S13 | A | RFC 2606, Reserved Top Level DNS Names — https://www.rfc-editor.org/rfc/rfc2606.txt | `example.com` dành riêng làm ví dụ |
| S14 | A (tự chạy) | `research/code/url_to_response.py`, `output.txt` (Python 3.9.6, chỉ stdlib) | luồng tách URL, getaddrinfo, connect, GET, `HTTP/1.1 200 OK` trên server cục bộ; không có URL |

Caption dùng S11 (bắt buộc), thêm S4 (bắt tay 3 bước) và S5 (TLS) nếu còn chỗ; S9 cho dòng HTTP/3. S2, S7, S8, S12 để ở mô tả YouTube/comment ghim. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Không viết "4 lần bắt tay".** Chỉ TCP và TLS là bắt tay; DNS là truy vấn (hỏi–đáp), HTTP là yêu cầu–phản hồi. Viết "hỏi DNS", "mở kết nối TCP", "bắt tay TLS", "gửi HTTP".
- **Dùng "thường" cho DNS và TCP** (có cache, kết nối được dùng lại; http thuần không có TLS). Không viết "luôn", "mọi lần". Nuance chỉ đúng một ý: "Thực tế thường nhanh hơn vì DNS và kết nối hay được dùng lại hoặc lấy từ cache." **Không** viết "cache bỏ qua cả DNS, TCP và TLS cùng lúc" (đó là lý do đã đổi nhãn M1) và **không** nêu thời gian ms.
- **HTTP/3.** Dòng được phép: "HTTP/3 chạy trên QUIC (UDP), không dùng TCP" (RFC 9114 §1, RFC 9000). Không viết QUIC "tích hợp TLS 1.3" (video không nói).
- **TLS.** Chỉ viết "TLS 1.3 là bản mới" (RFC 9846 thay RFC 8446). **Không** viết "mọi kết nối https dùng TLS 1.3" (TLS 1.2 vẫn còn). **https = mã hoá đường truyền + xác thực server**; không viết "an toàn tuyệt đối", "không thể bị nghe lén", không nói gì về an toàn của chính website.
- **Địa chỉ IP.** `203.0.113.7` chỉ là ví dụ; không viết đó là IP của example.com.
- **"Vòng này chỉ có khi dùng https"** đã bị xoá khỏi lời; caption có thể nói "nếu là https" nhưng không thêm "chỉ khi https" (bỏ qua HSTS, S10).
- **"200 OK"** chỉ là ví dụ ("chẳng hạn"); không khẳng định example.com thật trả 200; HTTP/2 và HTTP/3 chỉ có mã trạng thái, không có chữ "OK" dạng dòng văn bản như HTTP/1.1.
- **"Lúc này bạn mới thấy chữ đầu tiên"** là mốc lần vẽ đầu; không viết "trang chỉ hiện khi tải xong hết" (trình duyệt có thể vẽ từng phần).
- **"Ghép với CSS"** là cách nói gọn của CSSOM + render tree (S11). Không cần sửa trong caption, đừng viết thêm thuật ngữ mới.
- **Không** nhắc số ms, tên trình duyệt/hãng/CDN/nhà cung cấp DNS, không số liệu "nhanh hơn bao nhiêu".
- **Trò chơi.** Không viết "thí sinh", "cúp", "bảng điểm" (video dựng transit-map, không có). "Thắng" chỉ là câu kết.
- **Câu hỏi "có đúng 6 bước không":** đó là cách chia để dạy; thực tế các bước chồng lấn và lặp (video không nói hết).

## TikTok

Caption vi:

```text
Bạn gõ example.com rồi nhấn Enter. Trước khi thấy chữ nào, trình duyệt thường hỏi DNS, mở kết nối TCP (bắt tay 3 bước), bắt tay TLS nếu là https, gửi HTTP, rồi mới dựng và vẽ trang: 6 vòng. Thực tế thường nhanh hơn vì DNS và kết nối hay được dùng lại hoặc lấy từ cache. Hình trong video là sơ đồ minh hoạ, địa chỉ IP trên hình chỉ là ví dụ. HTTP/3 chạy trên QUIC (UDP), không dùng TCP.

Nguồn hạng A: MDN, Populating the page https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
TCP: RFC 9293 https://www.rfc-editor.org/rfc/rfc9293.txt

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#internet #dns #tls #http #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Gõ URL rồi Enter: chuyện gì xảy ra?**

Biến thể: **Gõ URL rồi Enter: chuyện gì xảy ra? (6 bước)**

Tiêu đề thứ ba (nếu muốn nhấn nội dung, vẫn không clickbait): **Gõ URL rồi Enter: DNS, TCP, TLS, HTTP làm gì?**

Cả ba đều dưới 100 ký tự (≈ 36, ≈ 46 và ≈ 48 ký tự theo đếm tay; kiểm lại khi dán). Không có mã tập.

Mô tả vi:

```text
Bạn gõ example.com rồi nhấn Enter. Trước khi thấy chữ nào, trình duyệt thường hỏi DNS, mở kết nối TCP, bắt tay TLS nếu là https, gửi HTTP, rồi mới dựng và vẽ trang. Video chia thành 6 vòng cho dễ nhớ.

Vòng 1, tách URL: giao thức (https), tên máy chủ (example.com) và đường dẫn tới trang. Vòng 2, DNS: trình duyệt cần địa chỉ IP để nối mạng nên thường hỏi DNS, và máy chủ DNS đáp lại bằng địa chỉ IP (trên hình, 203.0.113.7 chỉ là ví dụ). Vòng 3, TCP: bắt tay 3 bước (chào, đáp lại, xác nhận) rồi hai bên mới nói chuyện được. Vòng 4, TLS: nếu là https thì bắt tay thêm một lần nữa để mã hoá đường truyền và để trình duyệt xác thực đúng máy chủ; TLS 1.3 là bản mới. Vòng 5, HTTP: trình duyệt gửi yêu cầu, máy chủ trả lời kèm mã trạng thái (chẳng hạn 200 OK) và nội dung HTML. Vòng 6, hiển thị: trình duyệt dựng HTML thành cây DOM, ghép với CSS, tính bố cục rồi vẽ ra màn hình.

Thực tế thường nhanh hơn vì DNS và kết nối hay được dùng lại hoặc lấy từ cache. Cách chia 6 vòng chỉ để dạy: các bước thật chồng lấn và lặp lại (trang còn tải thêm CSS, script, ảnh). Hình là sơ đồ minh hoạ tự dựng. HTTP/3 chạy trên QUIC (UDP), không dùng TCP.

Nguồn:
S11 — MDN, Populating the page: how browsers work: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
S4 — RFC 9293, TCP (bắt tay 3 bước): https://www.rfc-editor.org/rfc/rfc9293.txt
S5 — RFC 9846, TLS 1.3: https://www.rfc-editor.org/rfc/rfc9846.txt
S1 — RFC 3986, cấu trúc URI: https://www.rfc-editor.org/rfc/rfc3986.txt
S9 — RFC 9114, HTTP/3 chạy trên QUIC: https://www.rfc-editor.org/rfc/rfc9114.txt

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#internet #dns #tls #http #laptrinh #Shorts
```

Ghi chú: mô tả có 5 nguồn; nếu YouTube cắt, bỏ S9, rồi S1, rồi S5 trước, giữ S11 và dòng TTS. Nếu bỏ S9 thì có thể giữ câu HTTP/3 (vẫn đúng) hoặc bỏ cả câu cho khỏi thiếu nguồn. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (`.srt` có thêm cue outro 85,3–88,6 s, hình cũng có khối outro). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Bạn gõ example.com rồi nhấn Enter. Trước khi thấy chữ nào, trình duyệt thường hỏi DNS, mở kết nối TCP (bắt tay 3 bước), bắt tay TLS nếu là https (mã hoá đường truyền, xác thực máy chủ), gửi HTTP, rồi mới dựng và vẽ trang. Thực tế thường nhanh hơn vì DNS và kết nối hay được dùng lại hoặc lấy từ cache.

Hình là sơ đồ minh hoạ; địa chỉ IP trên hình chỉ là ví dụ. 6 vòng chỉ là cách chia để dạy, các bước thật chồng lấn và lặp lại. HTTP/3 chạy trên QUIC (UDP), không dùng TCP.

Nguồn hạng A: MDN, Populating the page https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
Đọc thêm (TLS 1.3): https://www.rfc-editor.org/rfc/rfc9846.txt

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#internet #dns #tls #http #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong 6 vòng này, bạn muốn mình đào sâu vòng nào trước: DNS, bắt tay TCP hay TLS?**

Nội dung ghim:

> Tóm tắt: gõ URL rồi Enter, trình duyệt thường hỏi DNS, mở kết nối TCP (bắt tay 3 bước), bắt tay TLS nếu là https, gửi HTTP, rồi dựng DOM, ghép CSS, tính bố cục và vẽ trang. Thực tế thường nhanh hơn vì DNS và kết nối hay được dùng lại hoặc lấy từ cache. Chỉ TCP và TLS là bắt tay; DNS là truy vấn, HTTP là yêu cầu–phản hồi. Hình là sơ đồ minh hoạ, IP trên hình (203.0.113.7) chỉ là ví dụ; 6 vòng chỉ là cách chia để dạy. HTTP/3 chạy trên QUIC (UDP), không dùng TCP. Nguồn A: S11 https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work ; S4 https://www.rfc-editor.org/rfc/rfc9293.txt ; S5 https://www.rfc-editor.org/rfc/rfc9846.txt ; S7 https://www.rfc-editor.org/rfc/rfc9110.txt ; S9 https://www.rfc-editor.org/rfc/rfc9114.txt

Khi trả lời comment:
- Ai hỏi "có đúng 4 lần bắt tay không": không. Chỉ TCP (bắt tay 3 bước, S4) và TLS là bắt tay; DNS là truy vấn, HTTP là yêu cầu–phản hồi.
- Ai hỏi "HTTP/3 thì sao, có TCP không": HTTP/3 chạy trên QUIC, QUIC đi trong UDP nên không dùng TCP (S9). Video chỉ ghi chú vậy, không đi sâu; để dành cho tập sau (backlog có tập HTTP/2 và HTTP/3), không hứa ngày.
- Ai hỏi "có phải mọi trang dùng TLS 1.3": không khẳng định vậy; TLS 1.3 là bản mới, TLS 1.2 vẫn còn dùng (S11). Không nêu tỷ lệ.
- Ai hỏi "http có tự thành https không": một số site dùng HSTS để trình duyệt tự đổi http sang https (S10); video không đi vào, trả lời ngắn và dẫn nguồn, không nêu site cụ thể.
- Ai hỏi "nhanh hơn bao nhiêu ms / DNS cache bao lâu": video không nêu số; thời gian cache DNS theo TTL của bản ghi (S2, S3) và thay đổi theo từng trường hợp. Không đưa con số.
- Ai hỏi "IP 203.0.113.7 là của example.com à": không, đó chỉ là địa chỉ ví dụ trên hình, không phải IP thật của example.com.
- Ai hỏi "trình duyệt/DNS nào nhanh nhất": video không so sánh, không nêu tên sản phẩm; không trả lời.
- Ai hỏi "6 bước có chính xác tuyệt đối không": đó là cách chia để dạy; các bước thật chồng lấn và lặp (trang còn nạp thêm CSS, script, ảnh).
- Nếu người xem kể chuyện công ty/hệ thống thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** IT đăng thứ 6, nên video kế tiếp theo ngày là **AI-01 (thứ 7)**: **"RAG là gì? Tra sách trước khi trả lời"**, đã được làm sẵn (thư mục `2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi`). Sau đó là EXP-01 (Chủ nhật, đã làm sẵn ở `2026-067-exp01-mot-dong-retry-sap-day-chuyen`; EXP phải thêm dòng "tình huống giả định" theo `series/tech-shorts/publish-notes.md`, không áp dụng cho tập này), rồi vòng mới bắt đầu từ ALG-02 vào thứ 2.
- **Tập kế tiếp cùng series IT:** **"DNS là gì và vì sao cần nó?"** (nội bộ: IT-02), dự kiến thứ 6 tuần sau. Tập này chỉ nói DNS là một câu hỏi–đáp ở vòng 2; IT-02 là chỗ đào sâu (bản ghi, cache và TTL, resolver), caption tập này không hứa trước nội dung chi tiết.
- Các tập khác trong backlog liên quan tới chi tiết video chỉ lướt qua, có thể dẫn khi có người hỏi: **"TCP 3-Way Handshake trong 60 giây"** (IT-03), **"HTTP và HTTPS khác gì nhau?"** (IT-05), **"HTTP Status Code 200, 301, 404, 500"** (IT-06), **"HTTP/2 và HTTP/3 cải thiện điều gì?"** (IT-28). Không hứa ngày phát hành hay thứ tự.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, ưu tiên các thuật ngữ TTS đọc từng chữ cái: "DNS", "TCP", "TLS", "HTTP", "https" chữ thường (≈ 13,4 và 17,9 s), "tách URL" (≈ 11 s và ≈ 78 s), "IP", "HTML", "DOM" (≈ 60 s), "example.com" (≈ 0, 12, 25 s), "Trúng!" (≈ 31 s), "chào" (≈ 33 s), "Hết 6 vòng, bạn thắng!" (≈ 83–85 s), chéo mờ thẻ TCP sang TLS (≈ 38–46 s), hai khoảng im hoàn toàn 69,12–69,66 và 74,28–75,02 s, và đoạn nhạc/foley nghỉ 44,32–44,84 s. Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Chốt hoặc cập nhật `pronunciation.tsv` (toàn bộ các mục đang `ear?`).
3. Minor của QA Lần 3 còn mở (không chặn): **Q12** nhãn ga 6 `VÒNG 6 / HIỂN THỊ` ẩn khoảng 70,25–84,7 s (poster đã đổi sang 87,0 s để lấy khung có đủ nhãn; storyboard dòng nhãn ga vẫn ghi nhãn này và chưa ghi việc ẩn); **Q13** thẻ TLS vào sớm ≈ 1,6 s so với lời (39,7–41,76 s); **Q1b** dấu "Ể" của "HIỂN THỊ" cách dòng "VÒNG 6" ≈ 5 px ở khung cuối (88 s) và "TÁCH URL" ≈ 11–12 px (80–88 s); **Q5** tuyến xanh lá/đỏ chui dưới đồng hồ ở 64–68 s; **Q3** vòng mực ga 4 cắt "VÒNG 4 / TLS" ≈ 0,75 s ở 44,75–46,0 s; **Q6** thẻ TLS tràn x > 900 (viền tới ≈ 1030) ở ≈ 44,5–46,25 s; **Q8b** chữ "SYN / SYN-ACK / ACK" nhỏ (≈ 20 px) ở 38–40 s; **Q9b** thẻ nửa chữ mờ khi vào ≈ 71,5 s. Con người quyết định chấp nhận hay yêu cầu sửa.
4. Mở `exports/poster.jpg` (khung 87,0 s): kiểm đủ 6 ga có nhãn, chữ không bị cắt, tâm x=540, có hay không khối "Follow kênh…"/phụ đề outro lẫn trong ảnh; chưa có QA độc lập. Hoặc chọn khung hook 0–10 s. Xem crop từng nền tảng.
5. Xem preview trên ba app: 30 fps sau khi nền tảng mã hoá lại; nút UI bên phải; phụ đề; safe zone (phụ đề burn x 313–767, y 1277–1412 theo qa.md). Hook 0–10 s khi tắt tiếng.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S11 trên mỗi caption.
7. Mở lại S11, S4, S5, S9 (và S1, S7 nếu dùng) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không "4 lần bắt tay", không "mọi kết nối dùng TLS 1.3", có "thường" cho DNS/TCP/cache, không số ms, không tên sản phẩm, IP có nhãn "ví dụ", không "thí sinh/cúp".
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (IT vào thứ 6). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage (hiện `status.yaml` ghi `stage: production`; chỉ chuyển `publish-ready` sau khi nghe xong). Agent không publish.
