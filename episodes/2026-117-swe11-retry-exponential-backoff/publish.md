# Publish — 2026-117-swe11-retry-exponential-backoff

Bản tiếng Việt · SWE-11 · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và điền link vào `status.yaml` (`published` hiện để trống).

## Điều kiện đầu vào

- `gates.fact_check: passed` (v2; mục "Delta fact-check chữ/hình trên màn hình": 0 blocker, 0 major, minor ghi nhận; mục "Delta fact-check nhãn 1 ô = x s": 0 blocker, 0 major, minor nhịp 5/8 và 5 chỗ ngắt phụ đề) và `gates.qa: passed` (lần 1 failed vì 1 major dòng AWS; mục "QA delta lần 2": passed, 0 blocker, 0 major, còn minor và mục cần người nghe). Xem [fact-check](fact-check.md) và [QA](qa.md). Đúng theo `status.yaml` ngày 2026-12-10.
- **`stage` vẫn là `production`.** Chưa publish-ready: còn chờ người nghe VO và xem trên điện thoại (xem "Danh sách nghe" và "Danh sách xem điện thoại"). Chỉ khi người đã nghe và xem xong mới được chuyển bước. Agent này không đổi gate hay stage.
- Nếu người sửa hình (kể cả minor a, c bên dưới) thì cần **delta QA** trước khi đăng. Nếu đổi lời đọc hoặc chữ trên hình thì cần **delta fact-check**. Sửa phụ đề (minor b) cần xuất lại SRT và dựng lại MP4, tối thiểu delta QA.
- Giọng Hải Đăng (VieNeu TTS). Hình ghi tiếng Anh cho thuật ngữ (retry, client, server, jitter, idempotent, header, exponential backoff). Lời giải thích bằng tiếng Việt.
- Chưa kiểm link nguồn bằng công cụ web (không có công cụ web ở bước này). Các URL chép nguyên từ `research/sources.md`, truy cập ghi 2026-12-10 theo file đó.
- Không có shell ở bước này, nên **không chạy được `ls` hay `ffprobe`**. Đã xác nhận bằng cách mở từng file: `exports/swe11-retry-exponential-backoff.vi.mp4` có mặt (công cụ đọc báo "binary mp4", không phải "không tìm thấy"; chưa mở nội dung), `exports/poster.jpg` đã xem, `exports/subtitles_vi.srt` đã đọc (25 cue). Danh sách đầy đủ `exports/` và dung lượng MP4 chưa đo. Số đo kỹ thuật lấy từ qa.md (QA delta lần 2), không tự đo.

## Danh sách nghe (QA chưa ai nghe bằng tai)

Nghe MP4 hiện hành trên loa điện thoại. Mốc lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (lời nhịp 1–9 từ 0,00 đến 64,24 s; outro 64,84–67,64 s, tổng lời 67,64 s; MP4 dài 69,125 s theo qa.md). `pronunciation.tsv` không đọc được ở bước này; các mục phát âm đang ở trạng thái `ear?` theo qa.md và fact-check.

| Mốc (vo.json) | Cần nghe | Ghi chú từ QA / fact-check |
|---|---|---|
| 18,60 (nhịp 3) | **"idempotent"** đọc "idem potent" (hai lần trong nhịp) | `ear?`. ASR hai lần nghe thành "Adam Potent". Đứng đầu danh sách nghe; nếu nghe thành "Adam" thì phải đổi cách đọc (render lại, delta QA) |
| 45,32 (nhịp 7) | **"RFC"** đọc "R F C" | ASR nghe "Giờ FC". Nghe xem có rõ ba chữ cái không |
| 7,98 (nhịp 2) | **"5xx"** đọc "five x x" | `ear?`. Nghe xem có tự nhiên không; số 408, 429 đọc "bốn trăm linh tám", "bốn trăm hai mươi chín" |
| 45,32 (nhịp 7) | **"Retry-After"** đọc "retry, after" | `ear?`. Có ngắt dấu phẩy, nghe xem có thành hai từ rời không |
| 25,54 (nhịp 4) | **"exponential backoff"** đọc "exponential back off" | `ear?`. ASR nghe "backoff" bình thường |
| 39,66 (nhịp 6) | **"jitter"** | ASR nghe "gí tờ". Nghe xem có đúng âm tiếng Anh |
| 0,00 (nhịp 1), 33,84 (nhịp 5), 39,66 (nhịp 6) | "client" | ASR nghi sai, giữ chữ Latin. Nghe kỹ |
| 45,32 (nhịp 7) | "server", "header" | ASR nghi sai, giữ chữ Latin |
| 25,54 (nhịp 4), 58,80 (nhịp 9) | **"trần"** | ASR nghe "trận" (nhịp 4) và "chần" (nhịp 9). Nghe xem có rõ dấu huyền không |
| 0,00 (nhịp 1) | "dội" (ASR nghe "rỗi") | điểm ASR nghi vấn |
| 7,98 (nhịp 2) | "vĩnh" (ASR nghe "vinh") | điểm ASR nghi vấn |
| 39,66 (nhịp 6) | "ngẫu" (ASR nghe "nỗ") | điểm ASR nghi vấn |
| 45,32 (nhịp 7) | "giây" (ASR nghe "dây") | điểm ASR nghi vấn |
| 33,84 (nhịp 5) | "giây một, ba, bảy, mười lăm" | Số đọc đúng, tự nhiên không |
| 53,38 (nhịp 8) | "năm lần gọi" | Số đọc đúng |

Nhạc, foley và khoảng lặng:

- **Khoảng lặng thật 58,45–58,85 s** (QA đo RMS −79,8 dB; nhạc và foley dừng hẳn từ 58,3 s, còn đuôi lời nhỏ đến ~58,47 s, lời vào lại ~58,9 s). Nghe để chắc nhịp trước khi sang nhịp 9.
- **Tiếng "tách" khi nhạc cắt cứng ~58,3 s**: QA không nghe bằng tai được, cần người xác nhận có tiếng click hay không.
- **Nhạc không lấn lời**: QA đo stem nhạc ≈ 0,04 so với lời ≈ 0,5–0,8 peak; vẫn cần nghe cả mix. Hợp âm (nhịp 1, 5) và mưa nốt (nhịp 6) không chói.
- **Cú vặn núm nhịp 6** (nhịp 6 chạy 39,66–45,32 s; vặn TIME/DIV 2 s sang 1 s ~40,3–41,3 s theo qa.md): nghe xem có khớp nốt rải của nhạc không, sau lời "Thêm jitter" khoảng 0,6–1,6 s.
- Khớp hình–lời (theo qa.md): xung giây 1, 3, 7, 15 hiện ở 38,0–38,9 s đúng lúc lời "ở giây 1, 3, 7, 15"; con trỏ nhịp 7 chạy 0 đến 120 s khoảng 48–50 s; dòng "Theo mình: nên cân nhắc dùng" gõ lúc 50,1 s, trễ ~1 s so với lời (49–50,4 s), QA chấp nhận.

## Danh sách xem điện thoại

Xem trên điện thoại thật và xem trước khung dọc trong từng ứng dụng:

- Nhãn kênh (`client 1/2/3`, `tải`) và nhãn STIX "Tạm thời", "Vĩnh viễn", "Idempotent": cỡ nhỏ nhất 30 px, có đủ đọc không.
- Các dòng mono 30 px (ba dòng số nhịp 6, `Retry-After: 120`, `AWS: "clusters of calls"`) và chữ mono nhỏ ở outro ("Giọng đọc tạo bằng TTS (AI)"): có đọc được không, có bị UI nền tảng che không (đáy y > 1470 để trống).
- Nhãn `1 ô = x s` (mono 30 px, góc phải khung scope, mực y 512–535, cách khung scope ~21 px): có đọc rõ, có bị hiểu thành tham số retry không (xem minor a).
- Dòng `AWS: "clusters of calls"` 38,0–40,75 s: đọc trọn trong khoảng 2,2 s (QA delta lần 2) có đủ nhanh trên điện thoại không.
- Dòng "Theo mình: nên cân nhắc dùng" và "Tản ra" (nâng lên y 1278–1311, cách hộp phụ đề 27–32 px): có chật không (xem minor c).
- Dòng số nhịp 6 sát mép phải khung scope (mép phải 881, khung 900): có bị cắt trong khung ứng dụng không.
- Độ lớn nhạc so với lời.

## Minor còn mở (chưa sửa)

| # | Mốc | Nội dung | Ảnh hưởng khi đăng / cách sửa tuỳ chọn |
|---|---|---|---|
| a | nhịp 5 (33,84–39,66 s) và nhịp 8 (53,38–58,50 s); nhẹ hơn nhịp 7 (45,32–53,08 s) | Nhãn `1 ô = 2 s` hơi mơ hồ: `frame()` vẽ mọi mức lưới cùng lúc, lưới 1 s chỉ mờ hơn lưới 2 s khoảng 30% (đo cột sáng 2 s ~48–49 so với 1 s ~35–37). Xung rơi đúng giây 0, 1, 3 nên người đếm theo ô nhỏ có thể hiểu 1 ô = 1 s. Nhịp 6 "1 ô = 1 s" trùng base 1 s và nhịp 7 "1 ô = 20 s" đứng cạnh `Retry-After: 120` có thể bị đọc như tham số | Chữ không sai về số. Hai cách sửa (fact-check nhãn): (1) giảm alpha các mức lưới nhỏ hơn mức nhãn xuống ≤ 25% trong `frame()` (giữ nhãn nguyên văn); (2) đổi nhãn nhịp 5 và 8 thành "ô lớn = 2 s" (hoặc "vạch sáng = x s" cho cả phim). **Nếu sửa cần delta QA** (đổi chữ trên hình có thể cần cả delta fact-check) |
| b | phụ đề, 5 chỗ ngắt giữa cụm | "mọi / lỗi" (cue 4), "gửi nhiều / lần" (cue 8→9), "cùng tác / dụng" (cue 9), "con / số chuẩn" (cue 23), "chờ lâu / hơn" (cue 11→12; theo SRT hiện hành là cue 11→12) | Chỉ ảnh hưởng đọc. Thêm GLUE trong `film_sub.js` / `prepare.py` cho "mọi lỗi", "nhiều lần", "tác dụng", "số chuẩn", "lâu hơn", rồi dựng lại MP4 và xuất lại SRT. Cần delta QA; nội dung chữ không đổi nên không cần delta fact-check |
| c | 50,1–53,4 s (nhịp 7) | "Theo mình: nên cân nhắc dùng": mực y 1278–1311, cách hộp phụ đề 27 px tính cả đuôi chữ (32 px tính chân dòng), dưới ngưỡng 30 px | QA chấp nhận. Sửa tuỳ chọn: nâng nhãn thêm ~3–5 px; cần delta QA |
| d | cả phim | 24 fps thay vì 30 fps của checklist; ngoại lệ Lemo đã ghi trong storyboard và playbook | Chủ kênh xác nhận nền tảng nhận 24 fps (TikTok, YouTube Shorts, Facebook Reels) |
| e | 43–45 s (nhịp 6) | Fact-check ghi nhận: cột "tải" cao 4 ở giây ~0 (3 lần gọi đầu + lần thử lại 0,04 s của client 3, hiển thị `<0.1`) có thể làm người xem hiểu jitter vẫn cho thử lại gần như ngay. Đúng với biến thể `uniform(0, trần)` | Không sai. Khi trả lời comment: nói rõ jitter chỉ giảm trùng, không loại hẳn |
| f | 7,7–8,2 s, 44,5–45,6 s | Chuyển cảnh crossfade, chữ cũ mờ dần khi chữ mới hiện (QA: không đè rõ) | Thoáng qua, xem trên điện thoại |

## Thông tin chung

- 69,125 s (video) · 1080×1920 · **24 fps** · H.264 High (yuv420p) / AAC LC 48 kHz stereo · −14,1 LUFS · LRA 2,3 · true peak −2,2 dBTP, không clip (theo qa.md, QA delta lần 2, bản hiện hành). Dung lượng MP4: chưa đo, xem "Việc con người làm".
- File: [Video MP4](exports/swe11-retry-exponential-backoff.vi.mp4) (đã xác nhận có mặt, chưa đo dung lượng) · [Ảnh bìa](exports/poster.jpg) (đã xem, xem "Ảnh bìa" dưới đây) · [Phụ đề SRT](exports/subtitles_vi.srt) (25 cue; `exports/` và `captions/` giống hệt nhau theo qa.md). MP4 có sẵn phụ đề.
- **Ảnh bìa**: đã xem lại sau lần dựng lại. Khung hiển thị huy hiệu "Ví dụ giả định", tiêu đề "3 client: tại giây 1, 3, 7, 15", ba kênh `client 1/2/3` cùng kênh `tải`, mỗi kênh có xung trùng nhau (lần gọi đầu ở giây 0, rồi giây 1, 3, 7, 15), nhãn `1 ô = 2 s`, dòng "Vẫn đồng loạt" và dòng `AWS: "clusters of calls"` hiện đủ ở dưới. Khớp mô tả khung ~39,3 s và đúng bản đã sửa lỗi dòng AWS (dòng AWS nằm dưới "Vẫn đồng loạt", không đè xung). Không đo được mốc giây chính xác của poster. Nếu sửa nhãn `1 ô = x s` (minor a) hoặc dựng lại thì phải trích lại poster.
- Phong cách hình: Lemo-Opuscar (`oscilloscope-math`), máy hiện sóng nhiều kênh. Font và nhạc theo `assets/LICENSES.md` (QA xác nhận font OFL, mẫu VCSL CC0, giọng Hải Đăng, nhãn TTS), không cần dòng ghi công bổ sung trong caption.
- Khái niệm: khi gọi lại một dịch vụ lỗi, chỉ thử lại lỗi tạm thời, chú ý thao tác idempotent, giãn khoảng chờ theo cấp số nhân tới một mức trần (exponential backoff), thêm jitter để các client không thử lại cùng lúc, cân nhắc Retry-After nếu server gửi, và đặt giới hạn số lần gọi. Ví dụ là **giả định**: bắt đầu 1 giây, nhân đôi, trần 30 giây, tối đa 5 lần gọi (gồm lần đầu, tức 4 lần chờ 1, 2, 4, 8 giây, cộng dồn ở giây 1, 3, 7, 15). Ba client lỗi cùng lúc nếu không có jitter thì thử lại cùng lúc ở giây 1, 3, 7, 15; có jitter (seed 7, **biến thể tự viết**: ngẫu nhiên đều từ 0 đến mức trần của lần đó) thì tản ra, ba dòng `0.3 · 0.6 · 3.2 · 3.8` / `0.5 · 1.3 · 1.5 · 5.6` / `<0.1 · 0.9 · 1.2 · 1.9` (D1: `research/code/backoff.py`, `verify.py`, `onscreen_backoff.py`, `output.txt`, `onscreen_output.txt`).
- Mốc trong video (theo vo.json): 00:00 hook (503, ví dụ giả định) · 00:08 lỗi tạm thời và vĩnh viễn · 00:19 idempotent · 00:26 exponential backoff, tham số giả định · 00:34 ba client vẫn trùng nhịp · 00:40 jitter · 00:45 Retry-After · 00:53 giới hạn số lần · 00:59 "không có con số chuẩn" · 01:05 outro.
- Chuỗi: chuỗi 210 tập công nghệ, series SWE. Mã tập (SWE-11) chỉ để trong phần nội bộ này, **không** đưa vào tiêu đề hay caption.
- **Nhãn AI theo nền tảng** (theo `series/tech-shorts/publish-notes.md`): TikTok **bật** nhãn AI-generated; Facebook Reels **bật** khai báo AI; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ), vẫn giữ dòng TTS và trả lời trung thực nếu mục khai báo hỏi về giọng tổng hợp.
- **Chân mô tả bắt buộc** (nguyên văn, cả ba nền tảng, không biến thể):
  ```
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Đây là tập SWE nên **không** dùng dòng "giả định" của tập EXP. Việc giả định của ví dụ được nói riêng trong caption.
- **Quy tắc cắt ký tự**: nếu nền tảng cắt caption, cắt đoạn diễn giải và bớt nguồn phụ (S2, S3) trước. Luôn giữ ít nhất một link hạng A (S1 hoặc S4) và dòng TTS.
- **Hashtag**: không dấu, chữ thường, 5–7 thẻ, `#Shorts` viết hoa. Chưa có hashtag kênh, không tự đặt. Dùng: `#retry #exponentialbackoff #laptrinh #backend #api` (+ `#Shorts` thay `#api` ở YouTube).
- **Quy tắc nội dung**: số bằng chữ số, khớp phụ đề. Tham số 1 giây, trần 30 giây, 5 lần gọi luôn gắn chữ "giả định". Không nói "backoff luôn tốt hơn", không số "giảm bao nhiêu % lần gọi", không số liệu hiệu năng, không "thundering herd", không "Full Jitter", không logo AWS/Google. Jitter trong video là biến thể tự viết, không gán cho AWS.
- **Bảng nguồn** (từ `research/sources.md` của tập này, ID và hạng đúng như file đó; chưa kiểm link):

| ID | Hạng | Nguồn | URL |
|---|---|---|---|
| S1 | A | RFC 9110 · HTTP Semantics, §9.2.2 Idempotent Methods | https://www.rfc-editor.org/rfc/rfc9110.txt |
| S2 | B | AWS Architecture Blog · Exponential Backoff and Jitter (Marc Brooker, 2015) | https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ |
| S3 | A | Google Cloud · Cloud Storage · Retry strategy | https://cloud.google.com/storage/docs/retry-strategy |
| S4 | A | RFC 9110 §10.2.3 Retry-After và §15.6.4 503 Service Unavailable | https://www.rfc-editor.org/rfc/rfc9110.txt |
| S5 | A | RFC 6585 §4 · 429 Too Many Requests | https://www.rfc-editor.org/rfc/rfc6585.html |
| D1 | A (tự chạy) | Demo backoff + jitter, đồng hồ giả | `research/code/backoff.py`, `verify.py`, `onscreen_backoff.py`, `output.txt` (không phải URL, không đưa vào caption) |

  Ghi chú: S1 và S4 cùng một URL (RFC 9110 bản .txt), khác mục. S3 là tài liệu của một sản phẩm (Cloud Storage); video khái quát thành "lỗi tạm thời / vĩnh viễn", caption không nói đây là quy định chung của mọi dịch vụ. S2 là hạng B (blog kỹ thuật), nên giữ ít nhất một link A khi cắt.

- **Bám fact-check.** Được nói:
  - Dịch vụ quá tải trả 503 là **giả định** của ví dụ; 503 = tạm thời quá tải hoặc bảo trì (S4). Nhiều client cùng thử lại ngay **có thể** làm dịch vụ chật bị dội thêm, retry ngay hoặc trễ rất ngắn **có thể** gây cascading failure (S3).
  - Lỗi tạm thời như 408, 429, 5xx **thường** đáng thử lại; lỗi vĩnh viễn như sai quyền hoặc yêu cầu không hợp lệ thì thử lại vẫn thất bại (S3). Không nêu 404.
  - Idempotent: gửi nhiều lần cho cùng tác dụng như gửi một lần (S1). Không idempotent thì **nên tránh** tự thử lại nếu chưa chắc (RFC: SHOULD NOT trừ khi biết chắc; S1, S3).
  - Exponential backoff: mỗi lần lỗi chờ lâu hơn theo cấp số nhân, tới một mức trần (S2, S3). 1 giây, nhân đôi, trần 30 giây là **giả định**.
  - Backoff một mình vẫn còn các cụm lần gọi (AWS: "clusters of calls", S2, chỉ trích dẫn ngắn như trên hình). Jitter là thêm một khoảng ngẫu nhiên vào thời gian chờ để các lần gọi tản ra (S2, S3).
  - RFC cho phép server gửi header Retry-After để **gợi ý** thời gian chờ; giá trị là số giây hoặc một mốc ngày giờ (S4); 429 là quá nhiều yêu cầu, phản hồi có thể kèm Retry-After (S5).
  - Giới hạn 5 lần gọi (gồm lần đầu) là giả định; đặt giới hạn để không thử vô hạn.
  - **KHÔNG được viết**: "thundering herd" (S2 dùng "contention"/"clusters"); "Full Jitter" hoặc gán công thức/biến thể jitter của video cho AWS (công thức AWS là hình ảnh, không đọc được văn bản; code D1 là biến thể tự viết); "server phải/bắt buộc gửi Retry-After" hay "client phải tuân theo Retry-After" (RFC chỉ nói server MAY gửi để gợi ý; "nên cân nhắc dùng" là OPINION); "backoff luôn tốt hơn", "giảm X% lần gọi", bất kỳ số liệu hiệu năng nào; 1 giây, 30 giây, 5 lần là con số chuẩn hay mặc định của thư viện/nhà cung cấp nào; "404 không nên thử lại"; "mọi lỗi 5xx đều đáng thử"; "jitter loại hẳn việc trùng nhịp"; "thử lại ngay luôn gây sập"; tên sản phẩm/logo AWS hay Google ngoài chữ "AWS" trích dẫn ngắn đã có trên hình; đồng hồ giả của demo (giả định phản hồi tức thì) là hành vi thật.
- **Hư cấu / OPINION**: ví dụ giả định, không có EXPERIENCE, không PII. Hai OPINION: nhịp 7 "Theo mình: nên cân nhắc dùng" (nhãn nằm trên hình; lời nói "Nên cân nhắc dùng nó" không có "Theo mình", fact-check chấp nhận) và nhịp 9 "Theo mình, không có con số chuẩn cho mức bắt đầu, trần hay số lần. Hãy chỉnh theo dịch vụ của bạn" (cả lời và hình). Khi viết caption, mọi câu OPINION mở bằng "Theo mình".

## TikTok

**Tiêu đề**  
Retry đúng cách: exponential backoff là gì?

**Caption**  
Dịch vụ đang quá tải mà nhiều client cùng thử lại ngay thì có thể bị dội thêm. Trong ví dụ giả định này: chỉ thử lại lỗi tạm thời, chú ý thao tác idempotent, giãn khoảng chờ theo cấp số nhân tới một mức trần, thêm jitter (một khoảng ngẫu nhiên) để các lần gọi tản ra, rồi đặt giới hạn số lần. Mức bắt đầu 1 giây, trần 30 giây và 5 lần gọi là giả định, không phải con số chuẩn.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://www.rfc-editor.org/rfc/rfc9110.txt

#retry #exponentialbackoff #laptrinh #backend #api

Nhãn AI: bật AI-generated.

## YouTube Shorts

**Tiêu đề** (dưới 100 ký tự)  
Retry đúng cách: exponential backoff là gì?

Biến thể: `Retry đúng cách: exponential backoff là gì? (thêm jitter và giới hạn)`

**Mô tả**  
Ví dụ giả định: dịch vụ trả lỗi 503 và nhiều client cùng thử lại ngay, có thể làm dịch vụ đã chật bị dội thêm. Video đi qua năm ý: chỉ thử lại lỗi tạm thời (408, 429, 5xx thường đáng thử, lỗi quyền hoặc yêu cầu không hợp lệ thì không); chú ý thao tác idempotent, không idempotent thì nên tránh tự thử lại nếu chưa chắc; exponential backoff, tức mỗi lần lỗi chờ lâu hơn theo cấp số nhân tới một mức trần; thêm jitter, một khoảng ngẫu nhiên vào thời gian chờ để ba client không thử lại cùng lúc; và đặt giới hạn số lần gọi. Theo RFC 9110, server có thể gửi header Retry-After để gợi ý thời gian chờ, giá trị là số giây hoặc một mốc ngày giờ. Theo mình, nên cân nhắc dùng nó. Mức bắt đầu 1 giây, trần 30 giây và tối đa 5 lần gọi (gồm lần đầu) chỉ là giả định của ví dụ. Jitter trong video là một cách làm minh hoạ tự viết. Theo mình, không có con số chuẩn cho mức bắt đầu, trần hay số lần, hãy chỉnh theo dịch vụ của bạn.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://www.rfc-editor.org/rfc/rfc9110.txt  
https://cloud.google.com/storage/docs/retry-strategy  
https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/

#retry #exponentialbackoff #laptrinh #backend #Shorts

Khai báo AI: không bắt buộc, giữ dòng TTS, trả lời trung thực nếu được hỏi.

## Facebook Reels

**Tiêu đề**  
Thử lại ngay có thể dội thêm vào dịch vụ đang quá tải: retry đúng cách là gì?

**Caption**  
Khi dịch vụ quá tải, nhiều client cùng thử lại ngay có thể làm tình hình tệ hơn. Ví dụ giả định này đi qua các bước: chỉ thử lại lỗi tạm thời, chú ý thao tác idempotent, tăng khoảng chờ theo cấp số nhân tới một mức trần, thêm jitter để các lần gọi tản ra và đặt giới hạn số lần. Mức bắt đầu 1 giây, trần 30 giây và 5 lần gọi là giả định. Theo mình, không có con số chuẩn, hãy chỉnh theo dịch vụ của bạn.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://www.rfc-editor.org/rfc/rfc9110.txt  
https://cloud.google.com/storage/docs/retry-strategy

#retry #exponentialbackoff #laptrinh #backend #api

Nhãn AI: bật khai báo AI.

## Câu hỏi ghim

**Câu hỏi**: Ở dự án của bạn, khi gọi một API bị lỗi tạm thời, bạn đang thử lại ngay, chờ cố định hay giãn dần? Bạn đặt giới hạn bao nhiêu lần, và vì sao?

**Nội dung ghim**: Các con số 1 giây, trần 30 giây và 5 lần gọi trong video chỉ là giả định để minh hoạ, không phải mặc định của thư viện hay nhà cung cấp nào. Jitter trong video là một cách làm minh hoạ tự viết (ngẫu nhiên đều từ 0 đến mức trần), không phải công thức của AWS. Header Retry-After là gợi ý server có thể gửi, không phải yêu cầu bắt buộc. Nguồn: RFC 9110, RFC 6585, tài liệu retry của Google Cloud Storage và bài "Exponential Backoff and Jitter" của AWS.

**Lưu ý trả lời comment**:
- Hỏi "con số chuẩn là bao nhiêu": trả lời Theo mình là không có con số chuẩn, tuỳ dịch vụ và rủi ro; không nêu mặc định của một thư viện cụ thể như thể luật.
- Hỏi "backoff có luôn tốt hơn thử lại cố định": không khẳng định tuyệt đối; nói video chỉ minh hoạ vì sao thử lại ngay hoặc cùng nhịp có thể làm các lần gọi dồn lại.
- Hỏi về jitter của AWS ("Full Jitter", công thức): nhắc đây là biến thể tự viết, hướng người hỏi đọc bài gốc (S2); không tự gán công thức cho AWS.
- Hỏi "có phải thundering herd không": không dùng thuật ngữ này; nguồn dùng "clusters of calls".
- Hỏi về thao tác không idempotent (thanh toán...): nhắc RFC nói client SHOULD NOT tự thử lại trừ khi biết chắc ngữ nghĩa hoặc phát hiện được yêu cầu gốc chưa được áp dụng; không đưa ví dụ có thật hay tên hệ thống.
- Hỏi "có bắt buộc theo Retry-After": RFC chỉ nói server MAY gửi để gợi ý; "nên cân nhắc dùng" là ý kiến.
- Không đưa số liệu hiệu năng hay phần trăm giảm số lần gọi. Không dẫn comment sang nội dung ngoài nguồn S1–S5.

## Tập tiếp theo

Theo lịch luân phiên (SWE vào thứ Năm, sau đó IT vào thứ Sáu; §9), sau SWE-11 là IT-11, "Process và Thread khác nhau thế nào?" (backlog, chặng 2 của IT). [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất) Đối chiếu với `research-library` và `status` các tập IT trước khi chốt, vì tập IT sẽ làm kế tiếp trên thực tế có thể khác theo tiến độ sản xuất. Trong cùng series SWE, tập kế là SWE-12 "Debounce và Throttle khác nhau thế nào?" (đã có `episodes/2026-118-swe12-...`). Đã gần chủ đề: EXP-01 "Một dòng retry khiến hệ thống sập dây chuyền" (có thể gợi ý xem cùng nếu đã đăng).

## Việc con người làm trước khi đăng

1. Nghe lại bản MP4 theo "Danh sách nghe": đặc biệt **"idempotent"** (đọc "idem potent", ASR hai lần nghe "Adam Potent"), "R F C" (ASR nghe "Giờ FC"), "five x x", "retry, after", "exponential back off", "jitter" (ASR nghe "gí tờ"), client, server, header, "trần", và các số đọc to.
2. Xác nhận khoảng lặng thật **58,45–58,85 s** và có hay không tiếng **"tách"** lúc nhạc cắt ~58,3 s; nhạc không lấn lời; cú vặn núm nhịp 6 khớp nốt rải.
3. Xem trên điện thoại theo "Danh sách xem điện thoại": nhãn kênh 30 px, dòng mono 30 px, chữ mono nhỏ ở outro, nhãn `1 ô = x s`, dòng AWS, dòng "Theo mình: nên cân nhắc dùng".
4. Quyết định về minor: **a** (nhãn `1 ô = 2 s` nhịp 5 và 8 mơ hồ; giảm alpha lưới nhỏ hơn ≤ 25% hoặc đổi nhãn "ô lớn = 2 s"), **b** (5 chỗ ngắt phụ đề, thêm GLUE trong `film_sub.js`/`prepare.py`), **c** ("Theo mình: nên cân nhắc dùng" cách phụ đề 27 px), **d** (xác nhận 24 fps trên nền tảng). e, f tuỳ mức chấp nhận.
5. Nếu sửa hình: chạy **delta QA** (và delta fact-check nếu đổi chữ hoặc lời), trích lại poster nếu nhãn thay đổi, rồi mới tiếp tục.
6. Xác nhận tên file MP4 trong `exports/` (`swe11-retry-exponential-backoff.vi.mp4`), đo dung lượng và thông số bằng `ffprobe` (QA ghi 69,125 s, 24 fps, −14,1 LUFS, −2,2 dBTP); so với giới hạn tải từng nền tảng (chưa kiểm).
7. Kiểm các link S1/S4 (cùng URL), S2, S3, S5 còn mở được (chưa kiểm). Lưu ý S3 đã chuyển sang `docs.cloud.google.com` theo fact-check (nội dung còn nguyên); nếu link cũ chuyển hướng thì cập nhật bản cuối.
8. Chỉ sau khi 1–7 xong, người cập nhật `stage` sang publish-ready (agent này không đổi stage/gate).
9. Bật nhãn AI trên TikTok và Facebook Reels, giữ dòng TTS ở cả ba nền tảng, đăng thủ công, rồi điền link vào `status.yaml`.
