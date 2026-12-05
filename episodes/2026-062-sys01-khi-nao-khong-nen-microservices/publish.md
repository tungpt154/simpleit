# Publish — 2026-062-sys01-khi-nao-khong-nen-microservices

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (failed: 1 major M1 phán quyết chưa đánh dấu là ý người viết, 7 minor m1–m7). Script v2 đã áp M1 và m1–m7; **Delta v2** (2026-11-28) passed, 0 blocker, 0 major, 3 minor (m8–m10). Sau đó có **Delta chữ trên hình (bản game-show)** (2026-11-28): passed, 0 blocker, 0 major, 3 minor mới (m11–m13). Minor còn mở của fact-check: m9 (thời lượng, đã đo lại bằng TTS), m10 (nghe ngắt nghỉ sau "nói:"), m11 (dấu "Ý MÌNH" vào sau từ phán quyết; QA Lần 2 xác nhận đã chỉnh cỡ dấu, không che chữ), m12 (bảng 4 ô ở S9, 73–81 s, không có nhãn cố định "ý mình"), m13 (chữ hình "Không hứa tách sau dễ" không có dấu).
- QA: `status.yaml` ghi **passed**, dựa trên **Lần 2** của `qa.md` (2026-11-30, qa-reviewer độc lập, kiểm lại sau vòng sửa): 0 blocker, 0 major, 5 minor còn lại (cộng vài ghi chú minor về chạm bóng). Lần 1 **failed** (1 major: nhãn nguồn S4/S9 dính tấm phụ đề) đã sửa và đo lại đạt ở Lần 2; số đo Lần 1 không dùng trong tài liệu này. **Phần nghe bằng tai QA không làm được**, nên mục nghe bên dưới vẫn mở, trong đó ưu tiên số 1 là "hàm giờ" ở 2,9–3,3 s (nếu thật sự nghe ra "ham-xtơ" thì thành major, phải tạo lại nhịp 1).
- `stage` trong `status.yaml` hiện là `production` và **giữ nguyên**; chỉ chuyển `publish-ready` khi con người đã nghe hết danh sách dưới đây. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s giữa các nhịp, riêng trước nhịp 9 là 0,9 s). `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; mốc trong ngoặc ở checklist là mốc từ `qa.md` Lần 2 (Whisper trên audio file export), người nghe tự canh trong nhịp. Cột thời gian "planned" trong script (≈76 s) là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 6,16 | hook giả định: 12 service, "hàm giờ" thành gọi qua mạng, lỗi ở đâu |
| 2 | 6,46 | 8,08 | định nghĩa microservices, API, triển khai độc lập |
| 3 | 14,84 | 12,24 | cái giá phải trả, log rải, "bốn vòng", phán quyết là ý mình |
| 4 | 27,38 | 9,84 | vòng 1: văn hoá DevOps; "Theo mình: chưa nên!" |
| 5 | 37,52 | 8,96 | vòng 2: ranh giới service; "Theo mình: chưa nên!" |
| 6 | 46,78 | 7,52 | vòng 3: sản phẩm mới; ý kiến Fowler, chưa đồng thuận |
| 7 | 54,60 | 8,88 | vòng 4: miền phức tạp; "Theo mình: nên cân nhắc!" |
| 8 | 63,78 | 8,48 | vòng thưởng: monolith chia module rõ, không đảm bảo tách sau dễ |
| (lặng) | 72,31–73,14 | 0,83 | im lặng thật trước nhịp 9 (silencedetect) |
| 9 | 73,16 | 10,64 | câu S1 "so với monolith tương đương"; "Theo mình" chốt |
| (lặng) | 83,85–84,38 | 0,53 | im lặng trước outro |
| 10 (outro) | 84,40 | 2,80 | "Follow kênh…" (phim kết 88,32 s) |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Các điểm dưới đây lấy từ ASR (Whisper medium) trên audio của file export và `asr_diffs` trong `vo.json`. `pronunciation.tsv` của tập có 16 mục: 5 mục còn `ear?` (microservices, DevOps, cloud, module, app), 1 `ear-ok` (log), 1 `fixed` (API), còn lại `ok`. Nghe liền toàn bộ 0–88 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **2,9–3,3 s (nhịp 1) — ƯU TIÊN SỐ 1.** "Gọi **hàm giờ** thành gọi qua mạng": Lần 1 ASR nghe "Hamster" (`vo.json` ghi `hàm giờ` → `hamster`); Lần 2 ASR nghe "ham giờ". Nếu tai nghe "ham-xtơ" hoặc "ham" thì đổi nghĩa ngay ở câu hook, **phải tạo lại nhịp 1** (đổi cách viết trong `pronunciation.tsv`, kiểm lại mốc thời gian, mix, phụ đề; fact-checker kiểm lại nếu đổi lời). Cùng nhịp: "app" (TTS "áp", `ear?`), "mười hai service".
- [ ] **73–81 s (nhịp 9) — ưu tiên.** "so với **monolith** tương đương": ASR nghe "manualit" (`words.json` cũng vậy). Đây là câu quan trọng nhất của S9 (mốc so sánh của S1); các chỗ khác ASR nghe "monolith" đúng. Cùng nhịp: "hãng cloud" (73–75 s) và câu chốt "đúng chỗ thì tốt, sai chỗ thì đắt" (≈81–83,8 s).
- [ ] **27,4–35 s (nhịp 4).** "văn hoá **DevOps**" (TTS "đép ốp", ASR nghe "đẹp ốp"): tự nhiên chưa, có ra "đép-ốp" không. "Hãng **cloud**" (TTS "cờ-lao", ≈30–31 s; ASR nghe "cửa Lao"): có ra "cloud" không, hay thành "cửa lao" (nghĩa lạ). Có ngắt nghỉ sau "nói:" để tách lời tài liệu khỏi "theo mình: chưa nên!" không (fact-check m10).
- [ ] **≈51 s (nhịp 6).** "Fowler **khuyên** bắt đầu bằng monolith": ASR nghe "Quyên". Có ra "khuyên" không.
- [ ] **≈39–40 s (nhịp 5).** "**Ranh** giới service dễ **lệch**": ASR nghe "Danh giới … dễ lạch". Phụ âm đầu "ranh", thanh "lệch".
- [ ] **≈21–22 s (nhịp 3).** "**Log** một yêu cầu **rải** ở nhiều service": ASR nghe "lọc" và "giải" (`vo.json` ghi log → lọc, rải → giải). "Rải" thành "giải" thì đổi nghĩa. Cùng nhịp: "bốn vòng nhé" (24–25 s, ASR nghe "4 vòng" là chấp nhận được).
- [ ] **54,4–60 s (nhịp 7).** "thay đổi thường xuyên, đội đủ năng lực": ASR nghe lặp "đổi". Có lặp từ không. "Hãng cloud" lần 2 (≈59–61 s).
- [ ] **36,9–37,1 s (cuối nhịp 4) và 46,1–46,3 s (cuối nhịp 5).** Tiếng con dấu (thump 95 Hz) vào lúc đuôi "nên!" còn nghe được: QA đo cao hơn đuôi lời +2,6 / +4 dB ở cửa 50 ms, có thể che khoảng 50 ms cuối của "nên!". Buzzer thì đạt (thấp hơn lời 12–23 dB). Nghe "nên!" có bị nuốt không.
- [ ] **63,78–72,26 s (nhịp 8).** "chia **module** rõ ràng" (TTS "mô-đun", `ear?`).
- [ ] **72,31–73,14 s (im lặng 0,83 s).** Im lặng thật có tự nhiên không, có giống lỗi mất tiếng không; nốt đầu sau im lặng (73,16 s).
- [ ] **6,5–14,5 s (nhịp 2).** "Microservices" (số nhiều, `ear?`), "API" (TTS "ây-pi-ai") có tự nhiên không. Foley thả thí sinh 7–8,5 s có lấn lời không (QA đo thấp hơn lời ≈ 8–11 dB).
- [ ] **58–62,5 s (nhịp 7).** Nhạc S7 có lấn lời không (QA đo thấp hơn lời −17,5 dB RMS; cửa sát nhất −10 dB ở 60,5 s).
- [ ] **Từ 84,4 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" ("và ấn" ASR nghe "bạn"; câu outro cố định), không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" nằm trên thẻ outro.
- [ ] **Xem tắt tiếng.** Hook 0–5 s thấy ngay "Ví dụ giả định", "12 service", "Lỗi ở đâu?"; S9 thấy rõ chữ "(so với monolith / tương đương)".

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SYS-01, tập 1/30 của series SYS (Thiết kế hệ thống, kiến trúc & trade-off), đồng thời là tập 62 trong thư mục episode của dự án (chuỗi 210 tập công nghệ). Pillar thiết kế hệ thống, format trade-off, công cụ Lemo-Opuscar, style `game-show`, nhân vật đồ chơi chung chung "Monolith" và "Microservices". Khái niệm: microservices đổi độ phức tạp trong một chương trình lấy độ phức tạp của hệ phân tán; 4 "vòng" tình huống (vận hành, ranh giới/nghiệp vụ, sản phẩm mới, miền phức tạp) đều là **phán quyết ý kiến** của người viết hoặc ý kiến có gắn tên của Fowler; không có ngưỡng số người hay số liệu.
- **File:** `exports/sys01-khi-nao-khong-nen-microservices.vi.mp4`. Số đo **theo `qa.md` Lần 2** (publisher-prep không có shell nên không tự đo; chưa đo lại, chưa lấy md5): 1080×1920, 24 fps CFR (2119 frame), H.264 yuv420p, color_range tv, bt709, AAC 48 kHz stereo, 88,32 s (≤ 90 s); −14,0 LUFS, LRA 1,7 LU, true peak −1,7 dBTP (đạt ngưỡng ≤ −1,5 dBTP yêu cầu riêng). Silencedetect −60 dB: 72,31–73,14 s và 83,85–84,38 s.
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng. 24 fps là theo style Lemo (docs/04 có ngoại lệ); cần xem preview sau khi nền tảng mã hoá lại.
- **SRT:** `exports/subtitles_vi.srt`, 37 cụm (36 cụm burned + câu outro; theo qa.md bằng `timeline.json`), mỗi cụm ≤ 2 dòng, dòng dài nhất 30 ký tự, cụm ngắn nhất 1,8 s. Phụ đề đã burn vào hình. Chữ phụ đề viết số bằng chữ số ("12 service", "Vòng 1–4"); riêng "bốn vòng" (24–25 s) giữ chữ, là từ đếm (QA ghi chú, chủ kênh quyết nếu muốn đổi).
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Baloo 2 (OFL 1.1), nhạc/foley tổng hợp bằng code: `video/CREDITS`, `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, lấy ở ≈37,4 s (theo qa.md). **Đã đọc ảnh: poster KHÔNG có nhãn "Ví dụ giả định".** Nội dung poster: thẻ "Vòng 1: Vận hành / Chưa quen hệ phân tán", từ phán quyết "Chưa nên!" kèm dấu "Ý MÌNH", dòng nguồn "Nguồn: Azure Architecture Center", không có phụ đề, không có "12 service". Vì poster không chứa ví dụ 12 service nên không thiếu nhãn giả định theo nghĩa nội dung, nhưng khi đứng một mình nó là một chữ "Chưa nên!" trên nền tài liệu nguồn; dấu "Ý MÌNH" là thứ duy nhất nói đó là ý kiến. Nếu dùng làm bìa, **đừng đặt tiêu đề/caption nào khiến "Chưa nên!" giống lời của tài liệu**. Phương án an toàn hơn: chọn frame 0–5 s (có "Ví dụ giả định" + "12 service" + "Lỗi ở đâu?") hoặc frame S9 câu chốt có dấu "Ý MÌNH" (≈82–83 s); xem crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog, như `publish.md` của ALG-01 và SEC-01), SYS đăng vào **thứ 3**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP (nhãn "Ví dụ giả định" của hook được viết thẳng trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước (nguồn Fowler hạng B, rồi nguồn đối trọng). Luôn giữ **ít nhất một link hạng A (S1, Azure Architecture Center — Microservices architecture style)**, dòng chân mô tả và cụm "Ví dụ giả định". Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube, thành 6 thẻ). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ: `#microservices #monolith #thietkehethong #kientruc #laptrinh`.
- **Không số liệu, không tên sản phẩm/công ty:** tập không có số đo, ngưỡng số người, tỉ lệ, độ trễ hay benchmark; số duy nhất là "12 service" (giả định) và "4 vòng". Không nêu tên công ty làm ví dụ. Trong caption, tài liệu được trích **theo tiêu đề trang** (như bảng nguồn bên dưới); không viết "hãng X nói" hay tên công ty trong văn xuôi. Video đọc "hãng cloud"; caption có thể viết "tài liệu kiến trúc cloud".
- **Số trong caption** viết bằng chữ số, khớp phụ đề. Không đưa mã tập vào caption.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**; sources.md ghi các link đã mở ngày 2026-11-28. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Azure Architecture Center — Microservices architecture style — https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices | định nghĩa; "Each service is simpler, but the entire system as a whole is more complex" (so với monolith tương đương); cần "mature DevOps culture"; log tương quan giữa service khó; nên đánh giá năng lực đội; hiểu domain nghiệp vụ kém thì ranh giới lệch |
| S2 | A | Azure Architecture Center — Architecture styles — https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/ | microservices hợp "complex domains that require frequent changes"; cần thực hành DevOps trưởng thành; "complexity must match the domain" |
| S3 | A | Azure Architecture Center — Data considerations for microservices — https://learn.microsoft.com/en-us/azure/architecture/microservices/design/data-considerations | dữ liệu nhất quán là thách thức; API "chatty" có thể phải vẽ lại ranh giới. Không dùng trong caption |
| S4 | B (ý kiến) | Martin Fowler — MicroservicePremium (2015) — https://martinfowler.com/bliki/MicroservicePremium.html | microservices thêm "premium" chi phí/rủi ro; khuyên đừng cân nhắc nếu monolith còn quản được; có phản chứng "many teams find microservices a better place" khi đủ phức tạp |
| S5 | B (ý kiến) | Martin Fowler — MonolithFirst (2015) — https://martinfowler.com/bliki/MonolithFirst.html | khuyên bắt đầu bằng monolith, chia module rõ; chuyển chức năng giữa service khó hơn; giới kiến trúc "by no means unanimous" |
| S6 | B | James Lewis & Martin Fowler — Microservices (2014) — https://martinfowler.com/articles/microservices.html | định nghĩa, gọi từ xa tốn hơn trong tiến trình, lỗi một phần. Không dùng trong caption |
| S7 | A (vendor, đối trọng) | AWS Prescriptive Guidance — Decomposing monoliths into microservices (Introduction) — https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/introduction.html | monolith vẫn có thể là lựa chọn hợp lệ ở một số hoàn cảnh, nhưng hướng dẫn nghiêng về phía tách; chỉ làm góc nhìn đối trọng, **không** làm căn cứ cho "đừng dùng microservices" |

Caption dùng S1 (bắt buộc, hạng A), thêm S2 và S5 nếu còn chỗ. S4 và S7 để ở mô tả YouTube/comment ghim. S5 và S4 là hạng B và là **ý kiến tác giả**: luôn ghi "ý kiến" khi nhắc. Không dùng nguồn nào ngoài bảng này. Demo đo gọi hàm với HTTP loopback ở `research/code/` không dùng trong video, không dùng trong caption.

### Bám fact-check

- **Mọi phán quyết là ý người viết.** "Chưa nên" (vòng 1, 2), "nên cân nhắc" (vòng 4) và "đúng chỗ thì tốt, sai chỗ thì đắt" là ý của người viết (câu cuối là tổng hợp của người viết, mở bằng "Theo mình"). "Monolith trước" (vòng 3) là ý kiến của Fowler, hạng B, có phản biện và chưa thống nhất. **Không** viết "tài liệu nói chưa nên", "chuẩn/quy tắc/khuyến nghị chính thức", "bắt buộc", "nên làm monolith", hay trình bày phán quyết như đáp án chung. Nguồn A chỉ nói: cần văn hoá DevOps trưởng thành (S1, S2); hợp với miền phức tạp, thay đổi thường xuyên (S2); mỗi service đơn giản hơn nhưng cả hệ thống phức tạp hơn so với monolith tương đương (S1).
- **Hook là giả định.** "App nhỏ tách thành 12 service" chỉ là ví dụ giả định, ghi "Ví dụ giả định" trong **mọi** caption. Không trình bày 12 như thống kê hay trường hợp có thật. "Lỗi nằm ở đâu rất khó lần ra" (không viết "không ai biết", "không thể").
- **Không số/ngưỡng.** Không "đội dưới N người", "dưới N service", "chậm hơn X lần", ms, %, tỉ lệ thất bại. Không dùng "distributed monolith" hay "modular monolith" như thuật ngữ chuẩn (video nói "monolith chia module rõ", đó là gợi ý của Fowler, không phải thuật ngữ).
- **Không tên công ty, không sự cố thật.** Không "Netflix/Amazon/…", không câu chuyện công ty chuyển đổi. Video nói "hãng cloud"; dòng nguồn trên hình là trích dẫn tài liệu. Caption trích theo tiêu đề trang.
- **Không khẳng định "microservices tệ" hay "monolith tốt hơn".** Thông điệp là "không tệ, đúng chỗ thì tốt". Không viết "đừng dùng microservices" như lời khuyên chung. Nhắc đúng tiêu đề video: khi nào chưa hợp, theo ý mình.
- **Fowler:** chỉ nêu là ý kiến (bài 2015), "khuyên bắt đầu bằng monolith, dù giới kiến trúc chưa thống nhất" (S5 "by no means unanimous"). Không viết "Fowler chứng minh", "đã được chứng minh". Câu "cách này không đảm bảo tách sau sẽ dễ" là **hedge của người viết** ("Theo mình"), không phải lời Fowler.
- **Bảng 4 ô ở S9 và "Phán quyết: ý mình"** (fact-check m12/m13): caption luôn gắn "phán quyết là ý của mình". Không trích riêng một phán quyết ra khỏi nhãn ý kiến.
- **Opinion:** mọi câu ý kiến trong caption mở bằng "Theo mình". Không có EXPERIENCE (video không kể trải nghiệm cá nhân hay công ty). Phần hư cấu/giả định: hook 12 service và hai nhân vật đồ chơi "Monolith"/"Microservices".

## TikTok

Tiêu đề (dòng đầu caption): **Khi nào KHÔNG nên dùng Microservices?**

Caption vi:

```text
Khi nào KHÔNG nên dùng Microservices? Ví dụ giả định: một app nhỏ bị tách thành 12 service, gọi hàm giờ đây thành gọi qua mạng, và lỗi nằm ở đâu rất khó lần ra.

Video đi qua 4 vòng tình huống. Tài liệu kiến trúc nói microservices cần văn hoá DevOps trưởng thành và hợp với miền phức tạp, thay đổi thường xuyên. Phán quyết của từng vòng là ý của mình, không phải quy tắc hay ngưỡng trong tài liệu.

Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt. Hệ của bạn đang ở vòng mấy?

Nguồn hạng A: Azure Architecture Center, Microservices architecture style https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#microservices #monolith #thietkehethong #kientruc #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Khi nào KHÔNG nên dùng Microservices?**

Biến thể: **Khi nào KHÔNG nên dùng Microservices? (4 vòng, theo ý mình)**

Mô tả vi:

```text
Ví dụ giả định: một app nhỏ bị tách thành 12 service. Gọi hàm giờ đây thành gọi qua mạng, và lỗi nằm ở đâu rất khó lần ra. Video đi qua 4 "vòng" tình huống để xem khi nào microservices chưa hợp. Phán quyết của từng vòng là ý của mình, không phải quy tắc hay ngưỡng trong tài liệu.

Điều có nguồn: microservices là chia ứng dụng thành các service nhỏ, mỗi service chạy tiến trình riêng, gọi nhau qua API và triển khai độc lập. Cái giá là gọi qua mạng tốn hơn và có thể lỗi, dữ liệu khó nhất quán, phải vận hành nhiều thành phần, log của một yêu cầu rải ở nhiều service. Tài liệu kiến trúc cloud nói microservices cần văn hoá DevOps trưởng thành, hợp với domain nghiệp vụ phức tạp và thay đổi thường xuyên, và mỗi service đơn giản hơn nhưng cả hệ thống phức tạp hơn so với monolith tương đương.

Ý kiến, không phải định luật: Fowler (bài viết 2015) khuyên bắt đầu bằng monolith và chia module rõ ràng, dù giới kiến trúc chưa thống nhất. Theo mình, cách này không đảm bảo tách sau sẽ dễ, nhưng giữ hệ thống đơn giản chừng nào còn được.

Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt. Hệ của bạn đang ở vòng mấy?

Nguồn:
S1 (hạng A) — Azure Architecture Center, Microservices architecture style: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices
S2 (hạng A) — Azure Architecture Center, Architecture styles: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/
S5 (ý kiến, hạng B) — Martin Fowler, MonolithFirst: https://martinfowler.com/bliki/MonolithFirst.html
S4 (ý kiến, hạng B) — Martin Fowler, MicroservicePremium: https://martinfowler.com/bliki/MicroservicePremium.html
S7 (hạng A, góc nhìn đối trọng) — AWS Prescriptive Guidance, Decomposing monoliths into microservices: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/introduction.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#microservices #monolith #thietkehethong #kientruc #laptrinh #Shorts
```

Ghi chú: mô tả có 5 nguồn; nếu YouTube cắt, bỏ S7 rồi S4 rồi S5 trước, giữ S1 và dòng TTS. Tiêu đề chính và biến thể đều dưới 100 ký tự; không có hậu tố "(Đình Sinh #NN)" vì không phải series đó. Phụ đề đã burn vào hình; chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Khi nào KHÔNG nên dùng Microservices? Ví dụ giả định: một app nhỏ bị tách thành 12 service, gọi hàm giờ đây thành gọi qua mạng, và lỗi nằm ở đâu rất khó lần ra.

Qua 4 vòng tình huống: tài liệu kiến trúc nói microservices cần văn hoá DevOps trưởng thành và hợp với miền phức tạp, thay đổi thường xuyên. Phán quyết từng vòng là ý của mình, không phải quy tắc trong tài liệu. Fowler (2015) khuyên bắt đầu bằng monolith, nhưng đó là ý kiến và giới kiến trúc chưa thống nhất.

Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt. Hệ của bạn đang ở vòng mấy?

Nguồn hạng A: Azure Architecture Center, Microservices architecture style https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices
Ý kiến (hạng B): Martin Fowler, MonolithFirst https://martinfowler.com/bliki/MonolithFirst.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#microservices #monolith #thietkehethong #kientruc #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Hệ của bạn đang ở vòng mấy? Bạn chọn (hoặc chưa chọn) tách thành microservices vì lý do gì?** (nhắc người xem không cần nêu tên công ty hay dữ liệu nội bộ).

Nội dung ghim:

> Tóm tắt (ví dụ giả định, phán quyết là ý của mình): microservices chia ứng dụng thành các service nhỏ, chạy tiến trình riêng, gọi nhau qua API và triển khai độc lập, nhưng đổi lại gọi qua mạng tốn hơn và có thể lỗi, dữ liệu khó nhất quán, phải vận hành nhiều thành phần. Tài liệu kiến trúc nói microservices cần văn hoá DevOps trưởng thành và hợp với miền phức tạp, thay đổi thường xuyên (S1, S2). Fowler (2015) khuyên bắt đầu bằng monolith, đó là ý kiến và chưa thống nhất (S5, S4). Theo mình, microservices không tệ: đúng chỗ thì tốt, sai chỗ thì đắt. Nguồn: S1 https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices ; S2 https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/ ; S5 https://martinfowler.com/bliki/MonolithFirst.html ; S4 https://martinfowler.com/bliki/MicroservicePremium.html ; góc nhìn đối trọng S7 https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/introduction.html

Khi trả lời comment:
- Ai hỏi "bao nhiêu người / bao nhiêu service thì nên tách": video và nguồn **không đưa ngưỡng số**; S1 chỉ dặn đánh giá kỹ xem đội có đủ kỹ năng và kinh nghiệm không. Không tự bịa con số.
- Ai hỏi "vậy monolith luôn tốt hơn?": không. "Monolith trước" là ý kiến của Fowler (S5), hạng B, chưa đồng thuận; chính S4 có nói nhiều đội thấy microservices tốt hơn khi độ phức tạp đủ lớn. S7 nghiêng về phía tách nhưng cũng nói monolith vẫn là lựa chọn hợp lệ ở một số hoàn cảnh. Phán quyết trong video là ý của mình.
- Ai hỏi về "modular monolith" hay "distributed monolith": video không dùng như thuật ngữ chuẩn (video nói "monolith chia module rõ" theo gợi ý của Fowler); không khẳng định chuẩn, không hứa "tách sau sẽ dễ".
- Ai hỏi "công ty X làm thế nào / có nên bắt chước công ty Y": không nêu tên, không bàn sự cố thật. Nhắc lại hook 12 service là ví dụ giả định.
- Ai hỏi số đo (chậm hơn bao nhiêu lần, bao nhiêu ms): video không có số đo; không đưa số.
- Ai hỏi cách tách monolith, Kubernetes, service mesh, Saga, API Gateway: ngoài phạm vi, trả lời "để dành cho tập sau" (backlog có các tập riêng về API Gateway, Saga).
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** SYS đăng thứ 3, nên video kế tiếp là **SEC-01 (Thứ 4)**: **"SQL Injection xảy ra như thế nào?"** (nội bộ: SEC-01, đã làm xong, `episodes/2026-063-sec01-sql-injection-xay-ra-the-nao`).
- **Tập kế tiếp cùng series SYS:** **"Monolith có thực sự lỗi thời?"** (nội bộ: SYS-02), dự kiến thứ 3 tuần sau; chưa làm. Lưu ý ý chính backlog ghi "Modular Monolith vẫn là lựa chọn tốt cho nhiều sản phẩm"; theo quy tắc của tập này, cần fact-check kỹ trước khi dùng thuật ngữ đó và câu "cho nhiều sản phẩm". Không hứa ngày phát hành.
- Có thể dẫn về sau (không hứa ngày): **"API Gateway có thực sự cần thiết?"** (SYS-10) và **"Saga Pattern thay thế transaction phân tán thế nào?"** (SYS-18) cho người hỏi về dữ liệu nhất quán giữa service.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên số 1: 2,9–3,3 s "hàm giờ"** (có ra "ham-xtơ/ham" không). Rồi 73–81 s "monolith tương đương", "hãng cloud" (≈30–31, 59–61, 73–75 s), "DevOps" (≈31–32 s), "Fowler khuyên" (≈51 s), "Ranh giới … lệch" (≈39–40 s), "Log … rải" (≈21–22 s), thump con dấu ở 36,9–37,1 s và 46,1–46,3 s (có che "nên!" không), im lặng 72,31–73,14 s. Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Chốt hoặc cập nhật `pronunciation.tsv` (5 mục còn `ear?`: microservices, DevOps, cloud, module, app).
3. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại; nút UI bên phải; **nhãn nguồn S9 ở đầu khung (y≈265–320) có bị thanh tên/tiêu đề của app che không** (QA đề nghị xem trên điện thoại thật); tấm phụ đề (đáy tới y=1439); safe zone.
4. Quyết các minor còn mở của QA Lần 2 (không chặn): **con dấu "Ý MÌNH" chạm bóng/viền chữ "đắt" ở 83,5–84,3 s** (hở 0 px ink-on-ink, không che nét; chủ kênh quyết giữ hay dời con dấu); con dấu S5 (46,29–46,5 s) chạm đáy "n"/"!" và sát viền khung; bóng thẻ vòng tới x=918 (>900; chữ trong 185–893); nhãn nguồn S9 chỉ hở 14 px với bảng 4 ô ở 73,75–73,79 s; ô "Nên cân nhắc!" trong bảng 4 ô S9 sát viền ô (~5 px, 73,2–73,4 s); "bốn vòng" viết chữ ở 24–25 s.
5. Quyết minor mở của fact-check: m12 (bảng 4 ô S9, 73–81 s, không có nhãn "ý mình" cố định; dễ đọc thành đáp án chung nếu người xem tua vào giữa) và m13 (chữ hình "Không hứa tách sau dễ" không có dấu). Caption đã luôn gắn "phán quyết là ý của mình" để bù.
6. Chọn bìa: `poster.jpg` (≈37,4 s) **không có "Ví dụ giả định"**; cân nhắc frame 0–5 s hoặc frame câu chốt S9 (xem mục Thông tin chung). Xem crop từng nền tảng.
7. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả, cụm "Ví dụ giả định" và ít nhất link S1 trên mỗi caption.
8. Mở lại S1, S2, S5, S4, S7 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không coi phán quyết là quy tắc của nguồn, không số/ngưỡng, không tên công ty, không "distributed/modular monolith" như chuẩn, không "microservices tệ".
9. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
10. Chọn lịch đăng (SYS vào thứ 3; SEC-01 thứ 4 liền sau). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage (hiện `stage: production`; chỉ chuyển `publish-ready` sau khi nghe xong). Agent không publish.
- Poster đổi ngày 2026-11-30: khung hook 1,5 s (có 'Ví dụ giả định', '12 service', 'Lỗi ở đâu?'); bản cũ là khung 'Chưa nên!' đứng riêng dễ bị đọc như lời của nguồn. Người dựng làm, chưa qua QA.
