# Publish — 2026-112-it24-firewall-bao-ve-he-thong-the-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed`, `stage: production`. **Chưa publish-ready**: không chuyển stage cho tới khi người nghe VO và duyệt các mục bên dưới. `published` (TikTok, YouTube Shorts, Facebook Reels) để trống.
- Fact-check: passed. Lần 1 failed (1 major C4b: hình nhịp 4 nói "hai rule đổi chỗ" nhưng code chỉ tái hiện được khi thêm một rule mới lên đầu bảng; 3 minor), đã sửa; "Lần kiểm 2 (delta)" passed (0 blocker, 0 major, 0 minor); "Delta fact-check chữ trên hình (sau dựng)" passed (0 blocker, 0 major, 3 minor tuỳ chọn). Code `research/code/first_match_demo.py` chạy lại, khớp `.out`. Xem [fact-check](fact-check.md).
- QA: **vòng 3 PASSED** (0 blocker, 0 major, **8 minor còn lại: m1' (nhãn CHO PHÉP sát ngưỡng 1,46–1,50 s), m3, m4, m6, m8, m9, m10, m11**), đo trên mp4 hiện hành (bản dựng lại sau FIX `b3_port`). Xem [qa](qa.md). Vòng 2 FAILED (M1 chip "port" trễ) đã được sửa; M1, m2, m5, m7 đã xử lý. Reviewer **không nghe được âm thanh**; mọi phát biểu về giọng, nhạc, khoảng lặng là việc của người nghe.
- Việc còn mở trước khi đăng: người nghe toàn bộ VO theo danh sách bên dưới (mọi dòng `pronunciation.tsv` đều `ear?`; nếu nghe sai phải sửa `pronunciation.tsv`, render lại VO, QA lại: **có thể thành blocker**), xem trên điện thoại, 24 fps chưa thử đăng bản nháp, 8 minor của QA (xem "Việc con người làm trước khi đăng").
- Lệch giữa các tài liệu (không chặn, nêu để người duyệt biết):
  - `vo.json` tổng VO 66,92 s (gồm outro 64,12–66,92 s); `qa.md` đo video 68,417 s (1642 frame), audio 68,417 s; outro cháy 64,17–67,50 s (SRT 64,12–67,52). Số đo trong file này lấy từ `qa.md`; mốc nghe lấy từ `vo.json`. Chưa đối chiếu lại `storyboard.md` (mốc và tổng thời lượng trong đó là bản trước khi dựng lại, có thể cũ); script ước 78–88 s và các mốc 8/15/25/36/50/62/69/77/84 s không còn đúng.
  - VO nhịp 5 nói "chặn **mọi** lưu lượng chưa được cho phép rõ ràng" (có hedge "nói chung"); chữ trên hình bỏ "mọi" ("chặn thứ chưa được cho phép rõ ràng"). Caption dùng cách nói của hình kèm "nói chung", theo NIST ES ("Generally").
  - Nhịp 8: VO có "thường không đọc được dữ liệu ứng dụng đã mã hoá"; chữ trên hình không có "thường" (qa m6; fact-check cho là không sai vì bám nguồn). Caption dùng "thường".
  - `qa.md` m11 ("`publish.md` còn cũ") và dòng "chưa có `publish.md`": file này đã cập nhật theo bản dựng lại (3306 đọc "ba ba không sáu", TCP/UDP đọc "ti si pi"/"iu di pi", số đo vòng 3) và có dòng chân mô tả ở cả ba nền tảng. `qa.md` chưa kiểm lại file này.
  - `status.yaml` còn `pillar`, `format`, `owner` để trống và `languages: [vi, en]` dù bản en tạm dừng; không ảnh hưởng nội dung đăng, không sửa ở đây.
  - `storyboard.md` không có mục "Metadata đăng bài" nên không có tiêu đề/hashtag nháp để kế thừa; tiêu đề lấy từ backlog IT-24 "Firewall bảo vệ hệ thống thế nào?" và `status.yaml`; hashtag đặt theo `series/tech-shorts/publish-notes.md`.
  - Giữa `qa.md` và `vo.json` không phát hiện lệch số đo (mốc nhịp, 27 cue, 24 fps, tâm 539,5).

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` bản dựng lại (start đến start + duration; VO 66,92 s gồm outro; video 68,417 s theo qa.md) và các mốc đo trên `vo.wav` trong qa.md vòng 3. Chữ ASR chỉ là cảnh báo, không phải kết luận. Mọi mục trong `pronunciation.tsv` đang là `ear?`; chưa ai nghe. Nghe liền toàn bộ MP4 trên loa điện thoại. Chữ trên hình và phụ đề vẫn là "3306", "TCP", "UDP"; chỉ lời đọc đổi.

- [ ] 0,00–6,40 s (nhịp 1, hook): "Một gói tin đến **port** **ba ba không sáu** của máy chủ, mà không **rule** nào nhắc tới. **Firewall** cho qua hay chặn? Ví dụ giả định." Kiểm **"ba ba không sáu" ~0,9–2,05 s** (đọc từng chữ số, rõ "ba/ba/không/sáu", tự nhiên, không vướng "port"), **còi hai âm nhẹ ~1,44 s** có lấn lời không, "port" (en_check FAIL mọi biến thể, ASR nghe POP/POST/POTS; rủi ro cao, lặp nhiều lần), "rule" (ASR "ru"), "hay chặn" (ASR "hai chặng").
- [ ] 6,70–10,54 s (nhịp 2): "Firewall là bộ lọc lưu lượng mạng. Nó áp một bộ rule để cho phép hoặc chặn." Kiểm "firewall", "rule", "áp" (ASR "app").
- [ ] 10,84–17,72 s (nhịp 3): "IP nguồn, IP đích, giao thức như **ti si pi** hay **iu di pi**, **port**, và chiều đi, vào hay ra". Kiểm **TCP/UDP ~14,2–15,3 s**: "ti si pi" (14,22–14,72) và "iu di pi" (14,82–15,28) rõ từng chữ cái, không dính vào "như", không thành từ lạ (ASR chỉ nghe ra "tcpi udp", không chứng minh được cả hai). Kiểm **"port" ~15,66 s** (và các lần lặp) và **chip "port" sáng khớp tiếng** (sau sửa, hình 15,79 s vs tiếng 15,67 s). Kiểm "IP" (en_check "I P" FAIL), "đích" (ASR "địch"). Nên nghe thẳng 12–17,5 s để xác nhận hình–lời.
- [ ] 18,02–26,18 s (nhịp 4): "Trong mô hình này, rule xét theo thứ tự: gói đầu khớp rule cho phép, gói hai khớp rule chặn. Trong mô hình này, thêm rule lên đầu bảng, kết quả có thể đổi." Kiểm "xét" (ASR "set") và ngắt câu giữa hai vế; hai câu đều phải nghe rõ "trong mô hình này" và "có thể".
- [ ] 26,48–36,96 s (nhịp 5): **khoảng lặng 1 ≈ 28,64–28,96 s** (qa.md: VO im thật, nhạc/foley im 28,44–29,00 s); "default deny" vào ~28,97 s cùng **còi hai âm ~29,0 s và timpani**. Kiểm **"default deny"** (cả cụm), **"NIST"** (đọc chữ hay thành "nist"; en_check PASS, giữ nguyên chữ), "Hướng dẫn của NIST khuyến nghị, nói chung, chặn mọi lưu lượng chưa được cho phép rõ ràng" (hedge "nói chung" phải rõ), "rủi ro" (ASR "do").
- [ ] 37,26–46,38 s (nhịp 6): **"stateless"** (en_check PASS) và **"stateful"** (tts "state ful"; nguyên chữ en_check FAIL; ASR "statful"): nghe có ra "stét-phul" tự nhiên, không đứt thành hai từ lạ. "Mô hình này chỉ là stateless" phải nghe rõ.
- [ ] 46,68–52,20 s (nhịp 7): **"host-based firewall"** (giữ gạch nối; ASR "hostbase"): nghe ra "host based" tự nhiên; "thêm một lớp bảo vệ".
- [ ] 52,50–57,70 s (nhịp 8): "Nhưng firewall chỉ hiệu quả với lưu lượng nó kiểm tra được, và thường không đọc được dữ liệu ứng dụng đã mã hoá." **Đoạn 56,2–57,1 s**: qa.md đo nhạc im ≈56,28–56,55 s **dưới lời** (VO vẫn đọc "dữ liệu" ~56,3–56,7), không phải khoảng lặng thật; ổ khoá 57,05 s. **Cần người nghe** xem hiệu ứng có như ý.
- [ ] 58,00–63,52 s (nhịp 9): "Nhớ nhé: firewall xét lưu lượng theo rule, không khớp thì theo mặc định, và nó chỉ là một lớp bảo vệ." Kiểm "xét" (ASR "sẽ").
- [ ] 64,12–66,92 s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" (cue 27 cháy 64,17–67,50 s); nhãn "Giọng đọc tạo bằng TTS (AI)" trên hình từ ~64,38 s tới hết phim (qa.md).
- [ ] Toàn bộ: **nhạc có lấn lời không** (chưa nghe; qa.md không đo được cảm nhận), **hai tiếng còi hai âm** (~1,44 s ở "3306" và ~29,0 s ở "default") và timpani ~29,0 s có chói/lấn lời không, ngắt nhịp câu tự nhiên; nghe hết VO một lượt.

Nếu nghe thấy sai hay khó hiểu, sửa `pronunciation.tsv`, tạo lại beat tương ứng, chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Chuỗi 210 tập công nghệ, IT-24 (mã chỉ để nội bộ, không đưa vào tiêu đề hay caption). Khái niệm: firewall là bộ lọc lưu lượng mạng, áp một bộ rule để cho phép hoặc chặn; rule có thể xét IP nguồn, IP đích, giao thức (TCP/UDP), port, chiều vào/ra (NIST SP 800-41 Rev.1, 2.1.1); **trong mô hình đơn giản của video**, rule được xét theo thứ tự, thêm một rule lên đầu bảng có thể đổi kết quả; gói không khớp rule nào thì theo mặc định (default deny = chặn); hướng dẫn của NIST (Rev.1, 2009) khuyến nghị, nói chung, chặn lưu lượng chưa được cho phép rõ ràng vì giảm rủi ro tấn công; stateless không theo dõi trạng thái luồng, stateful theo dõi kết nối và chặn gói lệch trạng thái mong đợi, mô hình trong video chỉ là stateless; host-based firewall chạy trên chính máy cần bảo vệ, thêm một lớp bảo vệ; firewall chỉ hiệu quả với lưu lượng nó kiểm tra được và thường không đọc được dữ liệu ứng dụng đã mã hoá. Không có `[OPINION]` hay `[EXPERIENCE]` trong tập này. Ví dụ ba gói tin, bảng rule, máy chủ 192.0.2.10 và port 3306 là **giả định** (IP thuộc dải tài liệu RFC 5737); "mô hình đơn giản" không phải firewall thật.
- File: `exports/it24-firewall-bao-ve-he-thong-the-nao.vi.mp4`. Theo qa.md: H.264 High yuv420p 1080×1920, **24 fps**, AAC-LC 48 kHz stereo; video 68,417 s (1642 frame; trong mục tiêu 30–90 s), audio 68,417 s; −14,1 LUFS, LRA 1,9 LU, true peak −2,3 dBTP (≤ −1,5), không clip (số đo vòng 3). Dung lượng MP4: chưa đo; người đăng kiểm trước khi tải lên. docs/04 không nêu giới hạn dung lượng; chưa so với giới hạn tải từng nền tảng. Tôi không tự đo lại số kỹ thuật.
- **Âm thanh chuẩn hoá một lần** (qa vòng 3): `finalize.py` đo `out/mix.wav` rồi áp loudnorm tuyến tính một lần cộng AAC một lần; qa.md xác nhận không có lần chuẩn hoá thứ hai. Ghi chú "hai lượt" trong comment của file chỉ là đo + áp của cùng một lần. (Ghi chú "chuẩn hoá hai lần"/m7 của bản cũ đã bỏ; m7 đã xử lý.)
- SRT: `captions/subtitles_vi.srt` (27 cue, mỗi cue ≥ 1,50 s, ≤ 2 dòng; giống hệt `exports/subtitles_vi.srt` theo qa.md). Phụ đề đã cháy trong MP4. Không có bản tiếng Anh.
- Giọng Hải Đăng (TTS, VieNeu-TTS v3 Turbo; chủ kênh xác nhận giấy phép 2026-11-27 theo qa.md). Phong cách Lemo Opuscar `security-xray`. Asset và giấy phép: `assets/LICENSES.md` (font Be Vietnam Pro và JetBrains Mono OFL, sample CC0 VSCO 2 CE và VCSL, foley/sfx tổng hợp bằng code, hình vẽ bằng code, IP RFC 5737; theo qa.md đủ dòng).
- Ảnh bìa: `exports/poster.jpg` (1080×1920; qa.md vòng 2 ghi khung 2,0 s). Mô tả sau là từ lượt xem poster trước khi dựng lại, **chưa xem lại poster bản mới**, người đăng kiểm lại: cờ "Ví dụ giả định, mô hình đơn giản"; ba gói (198.51.100.7 → port 443; 198.51.100.7 → port 22; 203.0.113.5 → port 3306 có dấu "?"); bảng "bộ rule" 3 hàng (1 CHẶN 198.51.100.0/24 :22; 2 CHO PHÉP bất kỳ :443; 3 CHO PHÉP 203.0.113.0/24 :22); máy chủ 192.0.2.10; câu hỏi "? CHO QUA hay CHẶN". Hook đủ thông tin, tắt tiếng vẫn hiểu, căn giữa quanh x=540. Lưu ý: poster **không có tiêu đề chữ "Firewall"** (từ "firewall" chưa xuất hiện trên bìa; chỉ có "bộ rule"); nếu muốn bìa có tên chủ đề, người đăng chọn frame khác (vd. cảnh tiêu đề "FIREWALL = bộ lọc lưu lượng" ở ~7,6–18,7 s) hoặc nêu tên chủ đề ở caption. Bìa không có phụ đề; vùng y > 1250 trống, nên khi crop 4:5 hoặc 1:1 kiểm cờ và câu hỏi không bị cắt.
- Nhãn AI: Facebook Reels **bật** khai báo AI (docs/04: giọng TTS thuộc diện này); TikTok **bật** AI-generated (chưa xác minh điều kiện bắt buộc, giữ bật theo `series/tech-shorts/publish-notes.md`); YouTube Shorts không bắt buộc (hoạt hình đồ hoạ, docs/04) nhưng giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Trên hình có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối (từ ~64,38 s tới hết phim, qa.md). Kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không có dòng tình huống giả định của EXP; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S1) và dòng chân mô tả. Giới hạn ký tự từng nền tảng chưa xác minh (docs/04).
- Hashtag: không dấu, chữ thường, 5–7 thẻ (chủ đề: `#firewall #baomat #mangmaytinh #networking #security`); `#Shorts` viết hoa (chỉ YouTube). Không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không mã tập trong tiêu đề/caption. Số viết bằng chữ số, khớp chữ trên hình/phụ đề ("3306", "port 22", "443", "TCP", "UDP"); lời đọc là "ba ba không sáu", "ti si pi", "iu di pi" nhưng caption không viết cách đọc. Không số liệu hiệu năng hay tỷ lệ tấn công bị chặn, không tên sản phẩm/nhà cung cấp, không so sánh sản phẩm, không ufw/iptables/nftables trong phần diễn giải.

### Nguồn

ID/URL theo `research/sources.md` của tập này. **Chưa kiểm link trong lượt này** (không có công cụ web); fact-check đã mở lại S1 (PDF NIST tải về, pdftotext), S2, S3, S4, S5 ngày 2026-12-08. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | NIST SP 800-41 Rev.1, Guidelines on Firewalls and Firewall Policy (2009, bản Legacy) — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf | ruleset, thuộc tính rule (2.1.1), stateless/stateful (2.1.1, 2.1.2), host-based (2.2.1), giới hạn (2.3), "Generally ... not expressly permitted ... should be blocked" (ES, Phụ lục A) |
| S2 | A | RFC 5737, IPv4 Address Blocks Reserved for Documentation — https://www.rfc-editor.org/rfc/rfc5737 | 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 dành cho tài liệu |
| S5 | A | iptables(8) man page (man7.org) — https://man7.org/linux/man-pages/man8/iptables.8.html | quy tắc xét tuần tự: không khớp thì xét quy tắc kế; hết chain thì theo policy (chỉ dùng khi cần nguồn cho "xét theo thứ tự") |

Nguồn khác trong sources.md (S3 nftables quick reference, S4 nftables configuring chains; đều hạng A) không đưa vào caption; S4 nhắc rằng accept không nhất thiết là cuối cùng, nên không viết "mọi firewall dừng ở rule khớp đầu". Không có nguồn hạng B/C được dẫn. SP 800-41 Rev.1 là bản 2009; trang CSRC không ghi Rev.2 hay withdrawn nhưng không cho biết có bản mới hơn: **không gọi là "chuẩn hiện hành"**.

### Bám fact-check

- Ví dụ ba gói tin, bảng rule và máy chủ là **giả định** (IP dải RFC 5737, port tự chọn); chạy bằng mô hình Python đơn giản (Python 3.9.6, `first_match_demo.py`), **không phải firewall thật**. Mọi caption nhắc "ví dụ giả định" ngay từ câu đầu.
- "Rule xét theo thứ tự" chỉ nói **trong mô hình đơn giản**; không viết "mọi firewall dừng ở rule khớp đầu" (S4).
- "Thêm rule lên đầu bảng, kết quả có thể đổi" là kết quả của mô hình; **không** viết "đổi chỗ hai rule" hay "đảo thứ tự" (6/6 hoán vị của ví dụ không đổi kết quả; fact-check C4b).
- Default deny = chặn lưu lượng chưa được cho phép rõ ràng. NIST **khuyến nghị "nói chung"** (Generally); gọi "hướng dẫn của NIST (SP 800-41 Rev.1, 2009)". Không viết "chuẩn bắt buộc", "chuẩn hiện hành", "mọi firewall mặc định chặn", và không đặt tên "default allow" như một khái niệm NIST.
- Stateless/stateful: chỉ nêu định nghĩa theo NIST; mô hình trong video là stateless. Không gợi ý ví dụ rule của video theo dõi kết nối.
- Host-based firewall: "thêm một lớp bảo vệ" (S1 2.2.1), không nói "đủ để bảo vệ máy".
- Giới hạn: "chỉ hiệu quả với lưu lượng nó kiểm tra được; **thường** không đọc được dữ liệu ứng dụng đã mã hoá" (S1 2.3).
- Không viết: "có firewall là an toàn", "an toàn tuyệt đối", "chặn mọi tấn công/mã độc", số liệu hiệu năng/độ trễ/tỷ lệ chặn, tên sản phẩm hay công cụ (ufw, iptables, nftables), so sánh sản phẩm, "3306 là MySQL" (video không gán tên sản phẩm cho 3306).
- Chỉ ở mức giáo dục và phòng thủ: **không** hướng dẫn cấu hình rule thật, không cú pháp lệnh, không cách vượt/né firewall, không quét port.
- Không `[OPINION]`, không `[EXPERIENCE]`, không PII, không credentials. Mọi IP đều là giả định (192.0.2.10, 198.51.100.7, 203.0.113.5).

## TikTok

Caption vi:

```text
Ví dụ giả định: một gói tin đến port 3306 của máy chủ mà không rule nào nhắc tới. Firewall cho qua hay chặn? Firewall là bộ lọc lưu lượng mạng, áp một bộ rule để cho phép hoặc chặn. Gói không khớp rule nào thì theo mặc định (default deny là chặn); hướng dẫn của NIST (SP 800-41 Rev.1, 2009) khuyến nghị, nói chung, chặn lưu lượng chưa được cho phép rõ ràng. Firewall chỉ là một lớp bảo vệ, có giới hạn. Ví dụ chỉ là mô hình đơn giản, không phải firewall thật.

Nguồn: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf (hạng A) · https://www.rfc-editor.org/rfc/rfc5737 (hạng A, IP ví dụ)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#firewall #baomat #mangmaytinh #networking #security
```

Bật nhãn AI-generated.

## YouTube Shorts

Tiêu đề: **Firewall bảo vệ hệ thống thế nào?** (33 ký tự)

Biến thể: **Firewall bảo vệ hệ thống thế nào? Rule và default deny** (khoảng 54 ký tự) · hoặc bản có số tập nếu chủ kênh chốt quy ước: **Firewall bảo vệ hệ thống thế nào? (Công nghệ #24)** (chuỗi chưa có quy ước số tập; chỉ dùng nếu chủ kênh chốt). Tất cả < 100 ký tự.

Mô tả vi:

```text
Ví dụ giả định: một gói tin đến port 3306 của máy chủ mà không rule nào nhắc tới. Firewall cho qua hay chặn?

Firewall là bộ lọc lưu lượng mạng: nó áp một bộ rule để cho phép hoặc chặn. Mỗi rule có thể xét IP nguồn, IP đích, giao thức như TCP hay UDP, port và chiều đi (vào hay ra). Trong mô hình đơn giản của video, rule được xét theo thứ tự, và thêm một rule lên đầu bảng thì kết quả có thể đổi.

Gói không khớp rule nào thì theo chính sách mặc định. Default deny nghĩa là chặn. Hướng dẫn của NIST (SP 800-41 Rev.1, 2009, bản cũ) khuyến nghị, nói chung, chặn lưu lượng chưa được cho phép rõ ràng, vì cách làm này giảm rủi ro tấn công.

Có hai kiểu: stateless không theo dõi trạng thái của luồng; stateful theo dõi kết nối và chặn gói lệch khỏi trạng thái mong đợi. Mô hình trong video chỉ là stateless. Firewall cũng có thể chạy ngay trên máy cần bảo vệ (host-based firewall), thêm một lớp bảo vệ.

Firewall chỉ hiệu quả với lưu lượng nó kiểm tra được và thường không đọc được dữ liệu ứng dụng đã mã hoá, nên nó chỉ là một lớp bảo vệ, không phải bảo mật hoàn chỉnh.

Địa chỉ IP trong video thuộc các dải dành cho tài liệu (RFC 5737). Ví dụ là mô hình Python đơn giản bằng dữ liệu giả định, không phải firewall thật và không phải hướng dẫn cấu hình.

Nguồn:
S1 — NIST SP 800-41 Rev.1, Guidelines on Firewalls and Firewall Policy: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
S2 — RFC 5737, địa chỉ IPv4 dành cho tài liệu: https://www.rfc-editor.org/rfc/rfc5737

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#firewall #baomat #mangmaytinh #networking #security #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề (phụ đề đã cháy trong MP4). Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio.

## Facebook Reels

Tiêu đề: **Firewall bảo vệ hệ thống thế nào? Gói không khớp rule thì sao**

Caption vi:

```text
Ví dụ giả định: một gói tin đến port 3306 của máy chủ mà không rule nào nhắc tới, firewall cho qua hay chặn? Firewall áp một bộ rule lên lưu lượng để cho phép hoặc chặn; gói không khớp rule nào thì theo mặc định (default deny là chặn). Hướng dẫn của NIST (SP 800-41 Rev.1, 2009) khuyến nghị, nói chung, chặn lưu lượng chưa được cho phép rõ ràng. Firewall chỉ là một lớp bảo vệ và có giới hạn, vì thường không đọc được dữ liệu ứng dụng đã mã hoá. Ví dụ là mô hình đơn giản bằng dữ liệu giả định, không phải firewall thật.

Nguồn hạng A: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
Đọc thêm (hạng A, IP dành cho tài liệu): https://www.rfc-editor.org/rfc/rfc5737

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#firewall #baomat #mangmaytinh #networking #security
```

Bật công cụ khai báo AI khi đăng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Với lưu lượng đi vào một hệ thống, bạn nghĩ chính sách mặc định nên là chặn hay cho phép, và vì sao? (Chỉ cần nói nguyên tắc, đừng chia sẻ cấu hình hay địa chỉ thật.)**

Nội dung ghim:

> Điểm mấu chốt của video: firewall áp một bộ rule lên lưu lượng để cho phép hoặc chặn; gói không khớp rule nào thì theo mặc định. Hướng dẫn của NIST (SP 800-41 Rev.1, 2009) khuyến nghị, nói chung, chặn lưu lượng chưa được cho phép rõ ràng. Firewall chỉ là một lớp bảo vệ và có giới hạn (thường không đọc được dữ liệu ứng dụng đã mã hoá). Ba gói tin, bảng rule và địa chỉ IP là giả định (dải RFC 5737); mô hình Python đơn giản, không phải firewall thật. Nguồn A: S1 https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf ; S2 https://www.rfc-editor.org/rfc/rfc5737

Trả lời comment: giữ đúng "trong mô hình đơn giản này", "nói chung", "có thể", "thường". Không nói "mọi firewall dừng ở rule khớp đầu", không nói "NIST bắt buộc" hay "chuẩn hiện hành" (đây là bản 2009, chưa kiểm có bản mới hơn), không "có firewall là an toàn", "chặn mọi tấn công", không số liệu hiệu năng hay tỷ lệ chặn, không so sánh sản phẩm hay nêu tên công cụ (ufw, iptables, nftables), không gán "3306 là MySQL" (video không nói). Không hướng dẫn cấu hình rule thật, không chỉ cách vượt hay né firewall, không quét port, kể cả khi được hỏi; chỉ nói video ở mức khái niệm giáo dục và phòng thủ. Không yêu cầu hay nhắc lại IP, cấu hình hay tên hệ thống thật của người bình luận. Nếu có người kể trải nghiệm công việc thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Theo `backlog/ke_hoach_210_video_cong_nghe.md` (series IT, chặng 3), IT-25 "VPN thực sự làm gì?" là tập kế tiếp trong series IT (chưa làm trong thư mục episodes). Chỉ là gợi ý, không hứa ngày phát hành; thứ tự đăng thực tế theo lịch xoay vòng §9 của backlog (chưa đọc lại §9 trong lượt này). Liên hệ chủ đề: firewall lọc lưu lượng theo rule, còn VPN là "đường hầm" bảo vệ lưu lượng giữa các điểm, nên "lưu lượng đi ngang mạng" là bước nối tự nhiên. Khi trả lời comment hỏi về VPN, chỉ nói sẽ có tập riêng, không nêu nội dung chưa qua gate. Tập liền trước cùng chặng là IT-23 "Reverse Proxy là gì?" (`episodes/2026-111-it23-reverse-proxy-la-gi/`, đã có `publish.md`, chưa publish-ready).

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên (mục "Người phải nghe" của qa.md vòng 3). Ưu tiên: "**ba ba không sáu**" ~0,9–2,05 s và còi ~1,44 s; "**ti si pi**"/"**iu di pi**" ~14,2–15,3 s (ASR chỉ nghe ra "tcpi udp"); "**port**" ~15,66 s (en_check FAIL) và chip khớp tiếng; "**stateful**" (tts "state ful") và "stateless"; "**host-based firewall**"; "**NIST**"; "IP"; "**default deny**"; "firewall"; "rule"; ngắt nhịp, nhất là khoảng nghỉ 28,64–28,96 s và đoạn 56,2–57,1 s (nhạc im dưới lời, ổ khoá 57,05 s); **nhạc có lấn lời không**; **còi ~29,0 s và timpani**. Nếu nghe sai: sửa `pronunciation.tsv`, render lại VO, QA lại; **có thể thành blocker**.
2. Xem MP4 trên điện thoại ở từng ứng dụng: hook khi tắt tiếng, cỡ chữ (nhỏ nhất 30 px theo qa.md), phụ đề (đáy hộp ≤ y 1427, trong giới hạn 1440), safe zone, crop ảnh bìa (poster cũ không có chữ "Firewall").
3. 8 minor của QA vòng 3, chấp nhận nhưng nên nhìn lại:
   - m1' (20,67–22,17 s và 25,38–26,88 s): hai nhãn "→ CHO PHÉP" thấy được ~1,46–1,50 s, sát ngưỡng 1,5 s của style (biên, chấp nhận; nên kéo thêm 0,1 s mỗi nhãn nếu có dịp); 3 từ, VO và phụ đề nhắc cùng lúc.
   - m3 (0–37 s): nhãn gói 3 lệch ~+8 px so với hộp gói, cách mép an toàn 900 chỉ ~2 px; cụm tổng vẫn đối xứng 539,5.
   - m4 (22,3–37,5 s): dấu ✓/✗ đè nhẹ viền trái hàng rule (✓ nay màu trắng).
   - m6 (nhịp 8): chữ trên hình thiếu "thường" so với VO; hình hơi tuyệt đối hơn lời. Caption đã dùng "thường".
   - m8: cue phụ đề 10/11 ngắt giữa cụm "thêm rule lên | đầu bảng".
   - m9 (0–25 s): bảng rule có ô trống thứ 4 chưa giải thích, trông như hộp thiếu nội dung trước khi hàng chèn/hàng mặc định xuất hiện.
   - m10 (0,00–0,08 s): 2 frame đầu thiếu câu hỏi và phụ đề (fade vào); không ảnh hưởng hook 3 s.
   - m11: `publish.md` cũ (đã cập nhật ở lượt này; qa.md chưa kiểm lại file này).
   - Đã xử lý ở vòng 3: M1 (chip "port"), m2 (✓ nhịp 8 thành huy hiệu tròn trắng/xanh trong khung, tâm 539,5), m5 (✓ nay trắng), m7 (loudnorm một lần).
   - Đã khai báo, chấp nhận: 4 đường quét chuyển cảnh 0,4 s (37,17–37,50; 46,58–46,96; 52,42–52,75; 57,92–58,25 s theo qa.md, chữ tạm bị cắt ở mép quét), dolly nhịp 7/8, thẻ phóng nhịp 9.
4. 24 fps theo chuẩn Lemo chưa xác nhận thực nghiệm trên từng nền tảng; chưa thử đăng bản nháp. Xem sau khi tải lên bản nháp.
5. Đo dung lượng MP4 và kiểm giới hạn dung lượng/thời lượng/ký tự caption của TikTok, YouTube Shorts, Facebook Reels (68,417 s, trong mục tiêu 30–90 s; docs/04 ghi giới hạn nền tảng chưa xác minh).
6. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả (nguyên văn) và tối thiểu một link hạng A (S1) trên mỗi caption.
7. Mở lại S1, S2 (và S5 nếu dùng) vì chưa kiểm link ở đây; đối chiếu caption không thêm "NIST bắt buộc", "chuẩn hiện hành", "an toàn tuyệt đối", số hiệu năng, tên công cụ, cách vượt/né; "nói chung" và "trong mô hình đơn giản" vẫn còn.
8. Chọn ảnh bìa (`exports/poster.jpg` hoặc frame khác có chữ "FIREWALL"), kiểm SRT hiển thị đúng, không thêm lớp phụ đề che nội dung.
9. Chọn lịch, tự đăng. Sau khi đăng mới ghi URL vào `status.yaml`. Agent không publish.
