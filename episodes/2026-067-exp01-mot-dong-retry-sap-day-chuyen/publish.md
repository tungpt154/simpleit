# Publish — 2026-067-exp01-mot-dong-retry-sap-day-chuyen

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 7 minor, đã áp dụng thành v1.1), rồi Delta rút gọn v1.2 và Delta chữ trên hình bản oscilloscope-math (2026-11-30). Giữa chừng có một lỗi **major** về render (giọng đọc "mười lăm" thay vì "hai mươi ba phẩy bốn" ở hook); đã sửa trong `scripts/tts/lib.py`, render lại và xác nhận ngày 2026-11-28. Cuối cùng là **Delta chữ sau sửa (2026-11-30)**: passed, 0 blocker, 0 major, 2 minor (I3 và một ghi nhận, xem "Việc con người làm").
- QA: `status.yaml` ghi **passed**, dựa trên `qa.md` **Lần 1** (2026-11-30): passed, 0 blocker, 0 major, 9 minor. **Lưu ý trung thực:** sau QA, motion-producer đã dựng lại bản export để xử lý các minor (dời khối ô đọc, sửa chữ S6 và S9–S10, hạ foley 4 dB, đổi true peak). `qa.md` ghi rõ phần "Sửa sau QA" là **CHƯA được `qa-reviewer` kiểm độc lập lại**. Fact-check có kiểm lại phần chữ mới; bố cục, âm thanh và số đo kỹ thuật của bản sửa chỉ là số đo của chính người dựng. Bản đăng là bản đã sửa, nên các điểm đó cần con người kiểm bằng mắt và tai (xem checklist).
- `stage` vẫn là `qa` theo `status.yaml`. **Không** chuyển sang `publish-ready` cho tới khi con người nghe hết danh sách dưới đây và quyết định các minor. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng VO + outro 85,06 s) và đối chiếu bảng cảnh trong `storyboard.md`. `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; mốc trong ngoặc "(QA ước)" là ước lượng của `qa.md` Lần 1, người nghe cần tự canh trong nhịp. Cột thời gian "planned" trong script (0–80 s) là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Hết (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 7,36 | hook: giả sử, lỗi 5 giây, sau 44 giây tải gấp 23,4 lần, vẫn tăng |
| 2 | 7,66 | 11,90 | tình huống giả định: 100 client, 1 request mỗi giây |
| 3 | 12,20 | 20,68 | một dòng retry, thử lại ngay không giới hạn |
| 4 | 20,98 | 32,74 | giây 10 lỗi, giây 15 khoẻ lại, giả định 40 req/s |
| 5 | 33,04 | 42,56 | giới hạn 3 lần, tối đa 4 lần gọi, tải vẫn khoảng 335 |
| 6 | 42,86 | 48,06 | backoff, jitter, vẫn kẹt quanh 330 |
| 7 | 48,36 | 54,04 | trích AWS |
| (STOP, lặng) | 54,04 | 55,34 | digital zero theo QA 54,2–55,3 s |
| 8 | 55,34 | 70,56 | ngân sách retry: đỉnh 112, về 100; phụ thuộc giả định |
| (lặng 2) | 70,56 | 71,66 | chỉ còn hum rất nhỏ theo QA |
| 9 | 71,66 | 81,66 | khuyến nghị của mình, circuit breaker là tập khác |
| 10 (outro) | 82,26 | 85,06 | "Follow kênh…" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; các điểm dưới đây dựa trên ASR (faster-whisper medium) trong `qa.md`, `asr_diffs` trong `vo.json` và `pronunciation.tsv` của tập. Trong `pronunciation.tsv`, các số và `client`, `request`, `req/s`, `AWS` còn `ear?`; `retry`, `backoff`, `jitter`, `circuit breaker` ghi `ok` theo từ điển Đình Sinh nhưng ASR của QA vẫn nghe lệch ở các từ này, nên vẫn cần nghe. Nghe liền toàn bộ 0,00–85,06 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **0,00–7,36 s (nhịp 1) — ưu tiên.** "gấp **hai mươi ba phẩy bốn** lần" (hook). Từng có lỗi đọc thành "mười lăm" (đã sửa, ASR xác nhận "23,4"); nghe lại bằng tai. "sau 44 giây" phải nghe "bốn mươi bốn".
- [ ] **7,66–11,90 s (nhịp 2) và 12,20–20,68 s (nhịp 3).** "client" đọc "clai-ân": ASR nghe "c line/c lion" (QA ước 7,7–20 s). "request" đọc "rí-quét" (QA ước ≈ 8,8; 10–11; 18,8 s). Nghe có tự nhiên và nhất quán không; nếu vẫn lạ, đề xuất của `pronunciation.tsv` là thử "cờ-lai-ần".
- [ ] **20,98–32,74 s (nhịp 4).** "retry chồng thêm" (ASR nghe "ritri chọn"; QA ước ≈ 22,9 s); "rí-quét mới vẫn đến" (QA ước ≈ 22,8 s); "bốn mươi **rếch trên giây**" (QA ước ≈ 27–29 s; ASR từng nghe "rách/40z trên dây"). Nghe có hiểu là "req/s" không. "Giây thứ mười", "mười lăm" không lẫn nhau (ASR nghe "dây").
- [ ] **Foley sát lời (QA ước 15,7 · 21,4 · 26,5 s).** Bản sửa đã hạ 4 dB (người dựng đo −20,5 → −24,3 dBFS RMS tại 21,4 s, chưa ai kiểm độc lập). Nghe các tiếng blip/tick có che từ không.
- [ ] **33,04–42,56 s (nhịp 5).** "tối đa ba lần", "tối đa bốn lần gọi" không lẫn; "ba trăm ba mươi lăm" (335) nghe đủ ba tiếng "ba trăm ba mươi lăm" (QA ước ≈ 40 s). "mỗi rí-quét" (ASR nghe "mối request").
- [ ] **42,86–48,06 s (nhịp 6).** "backoff" (ASR "bacoff/bá corp"; QA ước 43–45 s), "jitter" (ASR "cheater"; QA ước 45–47 s), "ba trăm ba mươi" (330) khác "ba trăm ba mươi lăm" của nhịp 5.
- [ ] **48,36–54,04 s (nhịp 7).** "ây-đáp-liu-ét" (AWS) nghe ra được không (ASR ra "aws" ổn; QA ước ≈ 48,5 s); "retry" (ASR "retreat", QA ước ≈ 50 s).
- [ ] **Khoảng lặng STOP 54,04–55,34 s — ưu tiên.** QA đo digital zero ở 54,2–55,3 s (54,1–54,2 s còn đuôi −37 dBFS). Nghe **tiếng đầu tiên sau lặng** (khoảng 55,3 s) không chói, không giống lỗi mất tiếng.
- [ ] **55,34–70,56 s (nhịp 8).** "đỉnh **một trăm mười hai** rếch trên giây rồi về **một trăm**" (112 và 100); "rí-quét bị từ chối sớm" (ASR nghe "dí quét"; QA ước ≈ 63 s). ASR chạy cả file từng bỏ sót câu này do cắt cửa sổ; chạy riêng 55–72 s thì có đủ. Nghe lại để chắc câu "chỉ khi thêm ngân sách retry … mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này" đọc đủ.
- [ ] **70,56–71,66 s (lặng 2).** Có tự nhiên không (hum rất nhỏ, đúng thiết kế).
- [ ] **71,66–81,66 s (nhịp 9).** "Từ mô phỏng này, **khuyến nghị của mình**" (ASR từng nghe "mua phòng" cho "mô phỏng"); "ngân sách retry"; "Circuit breaker" (QA ước ≈ 79,7 s).
- [ ] **82,26–85,06 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Từ 85,06 s tới hết video (86,54 s) là đuôi tối.
- [ ] **Xem tắt tiếng.** Hook 0–5 s đọc được cờ "Tình huống giả định — mô phỏng, không phải sự cố có thật", "Dịch vụ lỗi 5 giây" và dòng "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)".

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập EXP-01, tập 1/30 của series EXP (kể sự cố), đồng thời là tập 67 trong thư mục `episodes/` (chuỗi 210 tập công nghệ). Pillar Kinh nghiệm làm việc thực tế, format incident-story, công cụ Lemo-Opuscar style `oscilloscope-math`. Khái niệm: trong một mô phỏng một tầng, retry ngay không giới hạn khuếch đại tải lên dịch vụ đang lỗi và có thể giữ nó quá tải sau khi đã khoẻ lại; giới hạn số lần, backoff và jitter chưa đủ trong mô hình này; ngân sách retry (hết ngân sách thì không thử lại) làm tải về lại bình thường, đổi lại một số request bị từ chối sớm. Toàn bộ là **tình huống giả định**, không sự cố có thật, không tên công ty.
- **File:** `exports/exp01-mot-dong-retry-sap-day-chuyen.vi.mp4` (tên theo `storyboard.md` và `qa.md`; publisher-prep không có shell nên **chưa liệt kê thư mục `exports/`, chưa đo md5**). Số đo theo `qa.md` mục "Đo lại trên file xuất" (do motion-producer đo trên bản đã sửa, **không phải** QA độc lập): 1080×1920, 24 fps (theo STYLE.md của Lemo, không phải 30 fps trong docs/04; lệch có chủ ý đã ghi nhận), H.264 High, yuv420p, tv, bt709, AAC-LC 48 kHz stereo, **86,54 s**, **−14,1 LUFS** integrated, LRA 2,4 LU, **true peak −1,8 dBTP**. Dung lượng **54,9 MB** (bảng Spec của `qa.md`, theo bản trước sửa; mục "Sửa sau QA" không ghi lại dung lượng, nên cần xem lại khi đăng). Không dùng số true peak −1,6 dBTP của lần QA đầu.
- **SRT:** `exports/subtitles_vi.srt`, 35 cụm (34 cụm burn-in + 1 cụm outro; theo `qa.md`). Phụ đề burn-in từ frame 0; cảnh outro không burn phụ đề vì câu đã nằm trên hình, `.srt` vẫn có cụm outro. Fact-check đã so `.srt` với `vo.json`: giống từng ký tự (1116 = 1116, 2026-11-30). Chữ viết số bằng chữ số (5 giây, 44 giây, 23,4, 100, 40, 335, 330, 112). Không có chip mã tập.
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font, nhạc, foley: `video/CREDITS`, `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg` (đã xem: 1080×1920, đây là khung chốt S9 có "Δ = 223", tức là bản sau sửa; chưa kiểm ngày sửa file). Khung này có cờ "Tình huống giả định — mô phỏng, không phải sự cố có thật" và "Khuyến nghị của mình", nhưng **tiết lộ luôn kết luận**. Chấp nhận được; nếu muốn bìa hợp hook hơn, chọn frame 0–3 s (cờ + "Dịch vụ lỗi 5 giây" + "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)"). Bìa nào cũng phải giữ cờ giả định trong khung. Xem crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), EXP đăng vào **Chủ nhật**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng, theo thứ tự này (dòng EXP rồi dòng TTS). Không dùng dòng "làng hư cấu". Ngoài chân mô tả, **mọi caption còn mở đầu bằng dòng cờ giả định** (khác câu chân mô tả) vì phần xem trước của nền tảng thường chỉ hiện những dòng đầu.

```text
Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **dòng cờ giả định ở đầu**, **ít nhất một link hạng A** (S3) và **cả hai dòng chân mô tả**. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt; không dùng `#chuyenlangdinhsinh`. Không có thẻ mã tập. Bộ thẻ dùng: `#retry #backoff #thietkehethong #sre #laptrinh`, YouTube thêm `#Shorts`.
- **Số và tên:** số viết bằng chữ số, khớp phụ đề (5 giây, 44 giây, 23,4 lần, 100, 40 req/s, 150 req/s, 335, 330, 112). Không thêm số hay phiên bản mà video không có. Không có tên sản phẩm; chỉ nhắc AWS Builders' Library như tên nguồn. Không đưa mã tập (EXP-01) vào tiêu đề hay caption. Không có % chuẩn cho ngân sách retry.
- **Tiêu đề:** lấy tiêu đề backlog "Một dòng retry khiến hệ thống sập dây chuyền" (là câu khẳng định, không phải câu hỏi) và thêm nhãn "(giả định)". Từ "sập dây chuyền" mạnh so với mô hình một tầng (thực chất là kẹt quá tải trong mô hình), nên cờ giả định đứng ngay trong tiêu đề YouTube và dòng đầu mọi caption.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1–S4 truy cập 2026-11-28 qua WebFetch (S4 đối chiếu bằng văn bản PDF); fact-check ghi đã mở lại S1–S4 và `retry_sim.py` chạy khớp `output.txt`. Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | B | AWS Builders' Library — Timeouts, retries, and backoff with jitter — https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter | "When failures are caused by overload, retries that increase load can make matters significantly worse" (câu duy nhất được đọc thành lời, nhịp 7); backoff = chờ giữa các lần thử; jitter = thêm ngẫu nhiên để rải retry theo thời gian |
| S2 | B | Google SRE Book, ch. 22 "Addressing Cascading Failures" — https://sre.google/sre-book/addressing-cascading-failures/ | "the retries themselves may be keeping the backend in an overloaded mode" (chỉ hiện trên hình, không đọc); khuyến nghị giới hạn retry và retry budget |
| S3 | A | Microsoft Azure Architecture Center — Retry Storm antipattern — https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/ | retry thường xuyên có thể cản dịch vụ hồi phục; giới hạn số lần thử, tăng dần khoảng chờ |
| S4 | A | Bronson, Aghayev, Charapko, Zhu — "Metastable Failures in Distributed Systems", HotOS 2021 — https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf | retry là cơ chế duy trì trạng thái lỗi phổ biến (work amplification); giảm nhẹ: tắt retry hoặc đặt retry budget; ví dụ trong paper dùng goodput 0, mô phỏng của tập dùng 40 ("cùng ý tưởng, không cùng số") |
| S5 | tự chạy | `research/code/retry_sim.py`, `output.txt`, `output_graceful.txt` (Python 3.9.6, `python3 -I`, seed 42, chỉ thư viện chuẩn) | mọi con số "mô phỏng"; không có URL |

Hạng A trong tập này là S3 và S4 (S1, S2 là hạng B). Caption TikTok/Facebook dùng S3 (bắt buộc), thêm S1 và S4 nếu còn chỗ. Mô tả YouTube liệt kê cả S1–S4, ghi rõ hạng.

### Bám fact-check

- **Không viết** "backoff + jitter là đủ", "giới hạn số lần và giãn cách là đủ để hồi phục", hay bất cứ ý nào gần với đó. Mô phỏng cho thấy KHÔNG đủ khi quá tải làm sụp goodput; chỉ ngân sách retry (E) hồi phục trong mô hình.
- **Không gán hiệu ứng mô phỏng cho jitter.** Không viết "jitter giảm đỉnh tải" hay so C với D để khen/chê jitter (D đỉnh 357 > C đỉnh 348 không được dùng). Chỉ nói "thêm backoff và jitter, tải vẫn kẹt quanh 330". Định nghĩa jitter = "độ ngẫu nhiên" theo S1.
- **"Tối đa 3 lần thử, tối đa 4 lần gọi" chỉ là suy ra từ định nghĩa**, có điều kiện "nếu lần nào cũng lỗi". Không viết thành quy luật "tải bị nhân (k+1) lần". Không dùng 243x (S1) hay 64 attempts (S2): đó là ví dụ nhân qua nhiều tầng, khác khẳng định này.
- **Giả định "khoẻ xử lý 150 req/s; quá tải chỉ còn 40 req/s" là của MÔ HÌNH**, không phải số đo thật hay số của nguồn nào. Caption phải gọi là "giả định của mô hình". Không nói 40 req/s là thực tế, không gán số 40 cho S4.
- **Kết luận chỉ trong phạm vi mô phỏng.** Mọi số đi kèm "mô phỏng"/"trong mô phỏng". Không viết "retry luôn làm sập hệ thống". Nếu dịch vụ quá tải mà vẫn xử lý bình thường, trong mô phỏng mọi chính sách đều hồi phục (biến thể graceful); kết quả phụ thuộc giả định đó. Mô hình đơn giản hoá: một tầng, lỗi hoàn toàn 5 giây, mọi client giống nhau, client mới luôn đến; không phản ánh hệ thống thật.
- **2340 req/s (23,4×) là ảnh chụp ở giây 44**, tải vẫn đang tăng, không phải đỉnh hay trạng thái dừng. Không viết "tải lên tới 2340" như mức tối đa.
- **Khuyến nghị là OPINION của người viết**: mở bằng "Theo mình" hoặc "khuyến nghị của mình", nêu rõ rút ra từ mô phỏng này, không nói "đủ" hay "luôn". Không nói chung chung "chuyên gia khuyên".
- **Ngân sách retry:** nói "hết ngân sách là thôi không thử lại", kèm chi phí "một số request bị từ chối sớm". **Không nêu % chuẩn** hay số "10%", "60 retries/phút" (S2 chỉ là ví dụ), không đưa tham số 0,1 token/request của mô phỏng.
- **Không tên công ty, không sự cố có thật, không thời điểm thật.** Trích dẫn chỉ AWS Builders' Library và Google SRE đúng câu đã duyệt; không dùng câu "delay recovery" của S1. Circuit breaker chỉ là teaser "chuyện của một tập khác", không khẳng định cơ chế, không hứa số tập hay ngày.
- **Không viết "sập hệ thống" như một sự kiện có thật.** Từ "sập dây chuyền" chỉ xuất hiện trong tiêu đề và luôn đi cùng cờ giả định.
- Số `335` không kèm đơn vị trong lời đọc nhịp 5 (minor còn mở của fact-check); trong caption ghi "≈335 req/s".
- **Phần hư cấu/OPINION:** toàn bộ tập là tình huống giả định (hư cấu có chủ đích, được gắn cờ), không có EXPERIENCE. OPINION duy nhất là câu khuyến nghị nhịp 9; nếu thêm ý kiến nào khác vào caption, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, SỐ LIỆU TỪ MÔ PHỎNG: không phải sự cố có thật của ai.

Giả sử 100 client, mỗi client gửi 1 request mỗi giây, và dịch vụ lỗi 5 giây. Mỗi client có một dòng retry: lỗi là thử lại ngay, không giới hạn. Trong mô phỏng này, sau 44 giây tải đã gấp 23,4 lần bình thường và vẫn đang tăng.

Giả định của mô hình: dịch vụ khoẻ xử lý 150 req/s, quá tải chỉ còn 40 req/s. Giới hạn 3 lần thử: tải vẫn ≈335 req/s. Thêm backoff và jitter: vẫn kẹt ≈330. Chỉ khi thêm ngân sách retry (hết ngân sách là thôi không thử lại), tải mới đỉnh 112 rồi về 100, đổi lại một số request bị từ chối sớm. Kết quả phụ thuộc giả định này.

Theo mình, từ mô phỏng này: giới hạn số lần và giãn cách chưa chắc đủ, nên thêm ngân sách retry.

Nguồn hạng A: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#retry #backoff #thietkehethong #sre #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Một dòng retry khiến hệ thống sập dây chuyền (giả định)** (55 ký tự)

Biến thể: **Một dòng retry khiến hệ thống sập dây chuyền (tình huống giả định, mô phỏng)** (76 ký tự)

Mô tả vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, SỐ LIỆU TỪ MÔ PHỎNG: không phải sự cố có thật của ai.

Giả sử 100 client, mỗi client gửi 1 request mỗi giây, và dịch vụ chỉ lỗi 5 giây. Mỗi client có một dòng retry: lỗi là thử lại ngay, không giới hạn. Mỗi lần thử lại là thêm một request đổ vào dịch vụ đang lỗi. Trong mô phỏng này, sau 44 giây tải đã gấp 23,4 lần bình thường và vẫn đang tăng.

Giả định của mô hình (không phải số đo thật): dịch vụ khoẻ xử lý 150 req/s, quá tải chỉ còn 40 req/s, nên retry giữ nó quá tải ngay cả khi lỗi đã hết.
- Giới hạn tối đa 3 lần thử (tối đa 4 lần gọi mỗi request nếu lần nào cũng lỗi): tải vẫn ≈335 req/s sau khi dịch vụ khoẻ lại.
- Thêm backoff (giãn cách tăng dần) và jitter (độ ngẫu nhiên): tải vẫn kẹt ≈330 req/s.
- Thêm ngân sách retry (hết ngân sách là thôi không thử lại): tải đỉnh 112 req/s rồi về 100, đổi lại một số request bị từ chối sớm.
Nếu dịch vụ quá tải mà vẫn xử lý bình thường, trong mô phỏng mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này. Mô hình chỉ có một tầng dịch vụ, không phản ánh hệ thống thật.

Theo mình, từ mô phỏng này: giới hạn số lần và giãn cách chưa chắc đủ, nên thêm ngân sách retry để dịch vụ lỗi còn đường hồi phục. Đây là khuyến nghị của mình, không phải kết luận chung.

Nguồn:
S3 (hạng A) — Microsoft Azure Architecture Center, Retry Storm antipattern: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/
S4 (hạng A) — Bronson et al., Metastable Failures in Distributed Systems, HotOS 2021: https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf
S1 (hạng B) — AWS Builders' Library, Timeouts, retries, and backoff with jitter: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
S2 (hạng B) — Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
Mọi con số trong video do mô phỏng tự chạy (Python, chỉ thư viện chuẩn), gắn "mô phỏng" trên hình.

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#retry #backoff #thietkehethong #sre #laptrinh #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, SỐ LIỆU TỪ MÔ PHỎNG: không phải sự cố có thật của ai.

Giả sử 100 client, mỗi client gửi 1 request mỗi giây, và dịch vụ lỗi 5 giây. Mỗi client có một dòng retry: lỗi là thử lại ngay, không giới hạn. Trong mô phỏng này, sau 44 giây tải đã gấp 23,4 lần bình thường và vẫn đang tăng.

Giả định của mô hình: dịch vụ khoẻ xử lý 150 req/s, quá tải chỉ còn 40 req/s. Giới hạn 3 lần thử: tải vẫn ≈335 req/s. Thêm backoff và jitter: vẫn kẹt ≈330. Chỉ khi thêm ngân sách retry (hết ngân sách là thôi không thử lại), tải mới đỉnh 112 rồi về 100, đổi lại một số request bị từ chối sớm. Kết quả phụ thuộc giả định này.

Theo mình, từ mô phỏng này: giới hạn số lần và giãn cách chưa chắc đủ, nên thêm ngân sách retry.

Nguồn hạng A: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/
Đọc thêm: https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf
AWS Builders' Library (hạng B): https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#retry #backoff #thietkehethong #sre #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong hệ thống bạn làm, retry có giới hạn số lần hay ngân sách không, và bạn đặt giới hạn đó thế nào? (Không cần nêu tên công ty hay dịch vụ.)**

Nội dung ghim:

> Nhắc lại: đây là tình huống giả định, số liệu từ mô phỏng một tầng dịch vụ, không phải sự cố có thật. Trong mô hình, dịch vụ khoẻ xử lý 150 req/s và quá tải chỉ còn 40 req/s (giả định của mô hình). Giới hạn số lần, backoff và jitter chưa đủ để tải về lại bình thường trong mô phỏng này; thêm ngân sách retry thì tải đỉnh 112 req/s rồi về 100, đổi lại một số request bị từ chối sớm. Nếu quá tải mà dịch vụ vẫn xử lý bình thường, mọi chính sách trong mô phỏng đều hồi phục. Câu khuyến nghị là ý kiến của mình. Nguồn: S3 (A) https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/ ; S4 (A) https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf ; S1 (B) https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter ; S2 (B) https://sre.google/sre-book/addressing-cascading-failures/

Khi trả lời comment:
- Ai hỏi "chuyện này có thật không / của công ty nào": trả lời thẳng là tình huống giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể. Không gợi ý, không đoán tên.
- Ai hỏi "ngân sách retry nên đặt bao nhiêu %": không có con số chuẩn. Video và nguồn không đưa ngưỡng chung (S2 chỉ có một ví dụ minh hoạ, tham số của mô phỏng là tự chọn); giá trị tuỳ dịch vụ và phải tự đo.
- Ai hỏi "vậy backoff và jitter vô dụng à": không. Video chỉ nói trong mô phỏng này, với giả định quá tải còn 40 req/s, chúng chưa đủ để tải về bình thường. Mô phỏng không dùng để khen hay chê riêng jitter; mục đích của jitter theo S1 là rải retry theo thời gian.
- Ai hỏi "vì sao 40 req/s": đó là giả định của mô hình (quá tải làm giảm khả năng xử lý thực tế xuống dưới tải bình thường 100 req/s). Khi giả định này không đúng, mọi chính sách trong mô phỏng đều hồi phục; nói rõ kết quả phụ thuộc giả định.
- Ai hỏi "hệ thống thật có sập như vậy không": mô hình chỉ có một tầng, lỗi hoàn toàn 5 giây, mọi client giống nhau; video không khẳng định hệ thống thật sẽ như thế. Tham khảo S2, S3, S4.
- Ai hỏi về circuit breaker, timeout, idempotency: video chỉ nhắc circuit breaker là chuyện của tập khác; không hứa ngày hay số tập.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** EXP đăng Chủ nhật nên video kế tiếp sau tập này là **Thứ 2: ALG-02 "Big O thực sự đo cái gì?"** (phân biệt độ phức tạp tiệm cận với thời gian chạy thực tế). Chưa thấy thư mục tập ALG-02 trong snapshot git ban đầu (chỉ có các tập 061–067); nếu chưa làm thì lịch này chưa có video.
- **Tập kế tiếp cùng series EXP:** EXP-02 **"Quên timeout, toàn bộ request bị treo"** (dependency chậm làm cạn connection pool), dự kiến Chủ nhật tuần sau. Có liên quan SWE-01 "Gọi API không có timeout nguy hiểm thế nào?" (đã có sẵn) và SWE-11 "Retry đúng cách: Exponential Backoff" (chưa làm). Video này chưa hứa các tập đó, không nêu ngày. Câu "Circuit breaker là chuyện của một tập khác" tương ứng SYS-15 "Circuit Breaker hoạt động ra sao?" trong backlog; chưa cam kết.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, ưu tiên: hook "hai mươi ba phẩy bốn", khoảng lặng STOP 54,04–55,34 s và tiếng đầu tiên sau đó, "rếch trên giây" (nhịp 4 và nhịp 8), "client/request", "backoff/jitter/retry", số 335 và 330, 112 và 100, và blip foley ở 15,7 · 21,4 · 26,5 s. Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. **Bản sửa sau QA chưa được kiểm độc lập.** Cân nhắc cho `qa-reviewer` xem lại bản export hiện hành (bố cục: khoảng cách ô đọc tới khung phụ đề, thẻ nhỏ tới khung cờ, nhãn "5 giây"; âm thanh: foley, true peak −1,8 dBTP; tâm x=540), hoặc tự xem toàn bộ trên điện thoại thật rồi mới đăng. Bản này chưa được coi là xong về QA cho tới khi có người làm việc đó.
3. Quyết định hai minor còn mở của fact-check (Delta chữ sau sửa, 2026-11-30), tuỳ chọn:
   - I3: hai ký hiệu cuối dòng ở S6 ("·" sau `C: backoff`, "—" sau `D: backoff + jitter`) trông như chú giải kiểu nét nhưng đảo ngược với hình (C là nét đứt dài, D là nét chấm). Nên bỏ hai ký hiệu hoặc đổi cho khớp.
   - Dòng "vẫn kẹt ≈330 (mô phỏng)" đứng dưới D nên có thể bị đọc là chỉ nói về D, trong khi B, C, D đều ≈330 (335/328/323). Nếu muốn chặt hơn: "B, C, D: vẫn kẹt ≈330 (mô phỏng)".
4. Các minor còn lại trong `qa.md` (đã được người dựng xử lý, chưa kiểm lại): hook là khung tĩnh ≈5,9 s (rủi ro giữ chân), "bình thường = 100" chỉ có nét đứt từ bản sửa, cỡ chữ nhãn trục 26–28 px thấp hơn quy ước 30 px, `video/TREATMENT.md` §10 "So với demo" đạt 4/6 sát ngưỡng. Nhìn lại trên điện thoại thật rồi quyết.
5. Chọn bìa (xem mục Ảnh bìa) và xem crop từng nền tảng. Xem preview trên ba app: **24 fps** sau khi nền tảng mã hoá lại (docs/04 ghi chưa xác nhận); nút UI bên phải (chữ trong video nằm trong x 179–900, theo qa.md); phụ đề không bị che.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng cờ giả định ở đầu và **hai** dòng chân mô tả (EXP + TTS) trên mỗi caption/mô tả, cùng ít nhất link S3 (hạng A).
7. Mở lại S1–S4 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không có "backoff + jitter là đủ", không gán hiệu ứng mô phỏng cho jitter, không "tối đa k+1 lần" như quy luật chung, 40 req/s và 150 req/s ghi là giả định của mô hình, kết luận trong phạm vi mô phỏng, khuyến nghị gọi là ý kiến, không tên công ty hay sự cố thật, không % chuẩn cho ngân sách retry.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (EXP vào Chủ nhật). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
- Poster đổi ngày 2026-11-30: khung hook 3,2 s không phụ đề (bản cũ là khung kết, lộ kết luận Δ = 223). Người dựng làm, chưa qua QA.
