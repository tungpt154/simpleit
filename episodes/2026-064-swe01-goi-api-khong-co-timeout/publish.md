# Publish — 2026-064-swe01-goi-api-khong-co-timeout

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 6 minor, đã áp dụng v1.1). Sau đó có Delta rút gọn v1.2 (passed), ghi chú sau sửa lỗi render (đã bỏ số đếm âm tiết khỏi lời đọc) và Delta chữ trên hình bản living-screencast 2026-11-30 (passed, 0 blocker, 0 major, 4 minor).
- QA: `status.yaml` ghi **passed**, dựa trên `qa.md` ngày 2026-11-30 (bản export hiện hành): passed kèm ghi chú, 0 blocker, 0 major, 8 minor, 4 mục còn chờ người nghe/kiểm.
- `stage` vẫn là `production` theo `status.yaml`. **Không** chuyển sang `publish-ready` cho tới khi con người nghe hết danh sách dưới đây và xem lại các minor. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Style thực tế của bản dựng là Lemo **living-screencast** (storyboard, `qa.md`). Header `script.vi.md` còn ghi "dark-keynote" là ghi chú cũ, không dùng.
- **30 fps so với 24 fps của series:** bản này xuất 30 fps CFR vì `STYLE.md` của living-screencast quy định vậy, khác 24 fps của các tập dark-keynote (ví dụ tập ALG-01). Docs/04 ghi hành vi mã hoá lại fps của từng nền tảng là **chưa xác nhận**, nên cần xem preview trên cả ba app (xem "Việc con người làm").
- Mốc thời gian dưới đây lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s; thêm hai khoảng lặng thiết kế 0,9 s trước nhịp 6 và 1,4 s trước nhịp 7; VO + outro kết thúc 82,14 s) và đối chiếu bảng nhịp trong `storyboard.md`. Cột thời gian trong script (ước lượng) và mốc trong `qa.md` bản cũ không dùng.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; các điểm dưới đây dựa trên ASR (faster-whisper medium) trong `qa.md`, `asr_diffs` trong `vo.json` và `pronunciation.tsv` của tập. `pronunciation.tsv` có 8 dòng `ear?` (timeout, ReadTimeout, requests, get, None, byte, production, server), chưa ai nghe xác nhận. Nghe liền toàn bộ 0,00–82,14 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **0,00–5,60 s (nhịp 1) — "Dòng code này chạy đã 8 giây…".** ASR nghe "dòng code" thành "gióng cốt/Gióng code". Nghe rõ "tám giây" và "xoay mãi".
- [ ] **5,90–13,66 s (nhịp 2).** "timeout" đọc "tham-ao" (ASR có chỗ ra "tham ảo"/"timeout"); "requests" đọc "ri-quét-s" (ASR ra "request add"): xem chữ "s" cuối có thành âm lạ không; "server" đọc "xơ-vờ".
- [ ] **13,96–22,20 s (nhịp 3).** "ri-quét-s" (ASR ra "zqs"), "production" đọc "prô-đắc-sần" (ASR ra "perodaction"), "đặt tham-ao". Nghe có hiểu được là "production" và "timeout" không.
- [ ] **22,50–30,02 s (nhịp 4).** "Vì sao nguy hiểm" (ASR nghe "vì sang" ở khoảng 22,5 s); "ri-quét đang chờ"; "lỗi có thể lan ra cả hệ thống".
- [ ] **30,32–41,44 s (nhịp 5).** "giây thứ hai" (ASR nghe "dây thứ 2"); "ba luồng", "sáu việc", "ba việc" không bị lẫn; "một ri-quét chờ lâu" (ASR ra "zquest").
- [ ] **41,44–42,34 s.** Khoảng lặng 0,9 s trước nhịp 6 (theo `qa.md`: 41,33–42,43 s) có tự nhiên không, có giống lỗi mất tiếng không.
- [ ] **42,34–50,26 s (nhịp 6) — ưu tiên.** "tham-ao bằng ba, năm": ASR nghe ra "timeout bằng 3 năm". Nghe một mình có thể thành "ba năm". Kiểm độ ngắt giữa "ba" và "năm" (đề xuất của QA: đọc "ba rồi năm" hoặc "ba và năm" nếu mơ hồ). "tính giữa các **bai**": ASR ra "bài" 4 lần trong toàn video (nhịp 6, nhịp 8 hai lần, và một lần nữa); âm trùng "bài" tiếng Việt, có tab `Byte` và phụ đề `byte` hỗ trợ, nhưng người chỉ nghe có thể hiểu sai. Cân nhắc đọc "bai-t" hoặc "bít" nếu nghe mơ hồ.
- [ ] **50,26–51,66 s.** Khoảng lặng 1,4 s trước nhịp 7 (theo `qa.md`: 50,73–51,67 s), click chuột là âm đầu tiên sau đó. Nghe có tự nhiên không.
- [ ] **51,66–60,30 s (nhịp 7) — ưu tiên.** "**ReadTimeout**" đọc "rít tham-ao", khoảng 54 s: đây là tên lỗi chính của video, phải nghe rõ (ASR ra "zip timeout", "thàm ảo"). "ri-quét-s ném ra" (ASR ra "liquid"). "Con số này mình đo trên một máy" phải nghe đủ. Hợp âm lúc đóng băng (khoảng 54–56 s) có lấn lời không.
- [ ] **60,60–70,92 s (nhịp 8).** "tham-ao không phải giới hạn tổng thời gian"; "mỗi hai giây một bai" (ASR ra "buy server"); "mười giây"; "Truyền nân thì cũng chờ mãi" (ASR nghe "chuyền nân"): "None" phải nghe ra "nân".
- [ ] **71,22–78,74 s (nhịp 9).** "Số ba, năm chỉ là ví dụ" (ASR ra "Số 3, 5": ổn); "đặt tham-ao rõ ràng" (ASR ra "áo"); "code" (ASR ra "cốt").
- [ ] **79,34–82,14 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Từ 82,14 s tới 83,60 s là đuôi tối; thông báo outro có nhãn "Giọng đọc tạo bằng TTS (AI)".

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SWE-01, tập 1/30 của series SWE, đồng thời là tập 64 trong thư mục `episodes/` của dự án (chuỗi công nghệ 210 tập). Pillar Phần mềm & Engineering, format code-in-60s. Khái niệm: `requests` mặc định không có timeout; không đặt thì có thể chờ rất lâu, thậm chí vô hạn; chờ lâu giữ luồng/kết nối; `timeout=(3, 5)` = (chờ kết nối, chờ đọc giữa các byte); timeout đọc không phải giới hạn tổng thời gian; `timeout=None` = chờ mãi.
- **File:** `exports/swe01-goi-api-khong-co-timeout.vi.mp4` (tên theo `storyboard.md` và `qa.md`; publisher-prep không có shell nên **chưa liệt kê thư mục `exports/` và chưa đo md5**). Số đo theo `qa.md` (2026-11-30, đo trên file export): 1080×1920, 30 fps CFR, H.264, yuv420p, tv, bt709, AAC 48 kHz stereo, video 83,63 s / audio 83,60 s, 14,9 MB (~1,42 Mbps); **−14,2 LUFS** integrated, LRA 2,2 LU, **true peak −2,6 dBTP**. Đây là lần QA mới nhất; không dùng số của bản dựng trước.
- **SRT:** `exports/subtitles_vi.srt`, 33 cụm (32 cụm lời + 1 cụm outro), khớp VO theo `qa.md` và Delta fact-check. Phụ đề đã burn vào hình (viên thuốc kính mờ, 40 px). Chữ viết số bằng chữ số (8 giây, 3 luồng, 6 việc, (3, 5), 10 giây). Không có chip mã tập.
- **Số đo trên hình:** `8 giây` là mốc dừng của demo (còn chờ khi bị kill), **không phải** thời gian treo tối đa; `~5 giây` (ReadTimeout đo 5,03 s) và `10 giây mà không lỗi` (nhỏ giọt 2 giây/byte) là kết quả đo trên một máy: Python 3.9.6, requests 2.32.5, urllib3 2.6.3, macOS arm64 (S5, `research/code/output.txt`). Hình gắn nhãn "mô phỏng", "đo trên một máy". Caption phải giữ cùng cách nói, không bỏ rào.
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font, nhạc, mascot: `video/CREDITS`, `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg` **cũ hơn video** theo `qa.md` (poster sửa 28/11 09:19, video 30/11 10:23; cửa sổ x 122–957 so với 132–947 ở frame 0 của video, nhân vật khác tư thế). Nên xuất lại poster từ bản chốt trước khi dùng; nếu không, chọn bìa bằng cách chọn frame ngay trên app nền tảng (gợi ý frame 0–3 s: code + `8 giây` + vòng quay đã hiện đủ). Xem crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SWE đăng vào **thứ 5**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định". Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt. Không có thẻ mã tập. Bộ thẻ dùng: `#python #requests #timeout #laptrinh #api`, YouTube thêm `#Shorts`.
- **Số và tên:** viết số bằng chữ số, khớp phụ đề (8 giây, 3 luồng, 6 việc, (3, 5), 10 giây). Không thêm benchmark, phiên bản hay số liệu mà video không có. Tên thư viện chỉ nói `requests`; tên lỗi `ReadTimeout`; không nói tới thư viện khác. Không đưa mã tập (SWE-01) vào tiêu đề hay caption.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1–S4 truy cập 2026-11-28 qua WebFetch; fact-check ghi đã mở lại S1–S4 (S3, S4 chỉ đối chiếu được các đoạn trích ngắn). Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Requests docs — Quickstart, mục "Timeouts" — https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts | "Nearly all production code should use this parameter in nearly all requests"; không đặt thì có thể treo vô hạn; không đặt rõ thì requests không timeout; timeout không phải giới hạn toàn bộ việc tải response |
| S2 | A | Requests docs — Advanced Usage, mục "Timeouts" — https://requests.readthedocs.io/en/latest/user/advanced/#timeouts | mặc định không timeout, có thể treo "minutes or more"; connect và read; tuple đặt riêng; read tính giữa các byte; không phải wall clock; `None` = chờ mãi |
| S3 | B | AWS Builders' Library — Timeouts, retries, and backoff with jitter — https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter | "set a timeout on any remote call"; chờ lâu giữ tài nguyên lâu hơn, server có thể cạn tài nguyên |
| S4 | B | Google SRE Book — Ch. 22 Addressing Cascading Failures — https://sre.google/sre-book/addressing-cascading-failures/ | cascading failure; cạn tài nguyên và thread starvation gây lỗi |
| S5 | A (tự chạy) | `research/code/output.txt` (Python 3.9.6, requests 2.32.5, urllib3 2.6.3, macOS arm64) | còn chờ sau 8,0 s; `ReadTimeout` sau 5,03 s; 3/6 việc bắt đầu ở giây 2; nhỏ giọt không lỗi, tổng 10,0 s; không có URL |

Caption TikTok/Facebook dùng S1 (bắt buộc) và S2 nếu còn chỗ. Mô tả YouTube liệt kê S1, S2 (hạng A) và S3, S4 (hạng B, ghi rõ hạng) vì nhịp 4 dựa trên hai nguồn này.

### Bám fact-check

- **Không viết** "timeout=5 nghĩa là xong trong 5 giây" hay bất kỳ ý "request chắc chắn kết thúc trong N giây". Timeout đọc tính **giữa các byte**, không phải tổng thời gian (nhịp 8; S1, S2).
- **Không viết "chắc chắn treo"** hay "luôn treo mãi mãi". Dùng "có thể chờ rất lâu, thậm chí vô hạn" (S1 "may hang indefinitely", S2 "minutes or more"; hệ điều hành/TCP có thể đóng kết nối sớm hơn).
- **Không nêu giá trị timeout "chuẩn"** hay khuyến nghị con số nào. `(3, 5)` chỉ là ví dụ; giá trị đúng tuỳ dịch vụ. Docs requests cũng chỉ dùng số làm ví dụ.
- **Không khẳng định mặc định của thư viện khác.** Chỉ nói cho `requests` (S1, S2). Không viết "nhiều thư viện mặc định chờ vô hạn".
- **Không viết "sập hệ thống"**, "làm sập", "chết cả hệ thống". Chỉ dùng "tài nguyên cạn dần" và "lỗi có thể lan ra cả hệ thống" (hedge "có thể", S3, S4). Demo 3 luồng, 6 việc chỉ là minh hoạ mô phỏng, không phải số liệu thực tế hay bằng chứng sập.
- **Không dùng "8 giây" như mức treo tối đa hay điển hình.** Đó là mốc dừng của demo.
- Câu "gần như mọi request ở production đều nên đặt timeout" là diễn đạt lại S1 (Quickstart), không phải Advanced. Nếu trích tiếng Anh, giữ nguyên văn "Nearly all production code should use this parameter in nearly all requests" và ghi Quickstart.
- "Số đầu là chờ kết nối, số sau là chờ server gửi dữ liệu, tính giữa các byte" (S2). Không nói thêm chi tiết như connect timeout áp cho từng IP, hay phân biệt `ConnectTimeout` với `ReadTimeout` (video bỏ qua).
- `timeout=None` = chờ mãi (S2, đã chạy `onscreen.py`, vẫn chờ sau 4 s). Không nói "luôn" ngoài phạm vi `requests`.
- Số đo phải kèm "đo trên một máy" và môi trường (Python 3.9.6, requests 2.32.5) khi nêu ở mô tả dài; caption ngắn giữ "đo trên một máy".
- Không có ví dụ sự cố công khai có tên (chưa tìm được postmortem hạng A/B); **không viết** "công ty X từng sập vì quên timeout". Chuyện sự cố để dành cho series EXP.
- Tập không có OPINION hay EXPERIENCE (trừ "Con số này mình đo trên một máy", là mô tả cách đo). Caption không thêm ý kiến. Nếu buộc phải thêm, câu đó mở bằng "Theo mình". Không có phần hư cấu.

## TikTok

Caption vi:

```text
requests.get(url) chạy 8 giây vẫn chưa xong, không báo lỗi? Trong ví dụ mô phỏng này, server nhận kết nối nhưng không trả lời. requests mặc định không có timeout, nên có thể chờ rất lâu, thậm chí vô hạn.

Chờ lâu thì còn giữ luồng và kết nối; nhiều request cùng chờ thì tài nguyên cạn dần. Cách sửa: requests.get(url, timeout=(3, 5)). Số đầu là chờ kết nối, số sau là chờ server gửi dữ liệu, tính giữa các byte, không phải tổng thời gian. (3, 5) chỉ là ví dụ, giá trị đúng tuỳ dịch vụ.

Nguồn hạng A: requests docs https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #requests #timeout #laptrinh #api
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Gọi API không có timeout nguy hiểm thế nào?** (44 ký tự)

Biến thể: **Gọi API không có timeout nguy hiểm thế nào? (Python requests)** (63 ký tự)

Mô tả vi:

```text
Dòng requests.get(url) chạy đã 8 giây mà vẫn chưa xong, không báo lỗi. Trong ví dụ mô phỏng này, server nhận kết nối nhưng không trả lời, còn requests mặc định không có timeout nên cứ ngồi chờ.

Theo tài liệu requests, gần như mọi request ở production đều nên đặt timeout. Nếu không, chương trình có thể treo rất lâu, thậm chí vô hạn. Request đang chờ vẫn giữ luồng và kết nối; nhiều request cùng chờ thì tài nguyên cạn dần, và lỗi có thể lan ra cả hệ thống. Với một pool 3 luồng và 6 việc, khi server im lặng, 3 luồng bị giữ và 3 việc xếp hàng (minh hoạ mô phỏng).

Cách sửa chỉ là một tham số: requests.get(url, timeout=(3, 5)). Số đầu là thời gian chờ kết nối. Số sau là thời gian chờ server gửi dữ liệu, tính giữa các byte. Khi hết hạn, requests ném ra ReadTimeout (trong demo, sau khoảng 5 giây, đo trên một máy) để chương trình xử lý thay vì đứng im.

Lưu ý: timeout không phải giới hạn tổng thời gian. Server nhỏ giọt mỗi 2 giây một byte thì không lỗi, dù cả request chạy tới 10 giây. Truyền timeout=None thì cũng chờ mãi. (3, 5) chỉ là ví dụ; giá trị đúng tuỳ dịch vụ. Với mỗi lời gọi mạng, hãy đặt timeout rõ ràng.

Nguồn:
S1 (hạng A) — requests docs, Quickstart, Timeouts: https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts
S2 (hạng A) — requests docs, Advanced Usage, Timeouts: https://requests.readthedocs.io/en/latest/user/advanced/#timeouts
S3 (hạng B) — AWS Builders' Library, Timeouts, retries, and backoff with jitter: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
S4 (hạng B) — Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
Số đo trong video tự chạy trên một máy: Python 3.9.6, requests 2.32.5, macOS arm64.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #requests #timeout #laptrinh #api #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
requests.get(url) chạy 8 giây vẫn chưa xong, không lỗi? Trong ví dụ mô phỏng này, server không trả lời, và requests mặc định không có timeout nên có thể chờ rất lâu, thậm chí vô hạn. Chờ lâu còn giữ luồng và kết nối, nhiều request cùng chờ thì tài nguyên cạn dần.

Cách sửa: requests.get(url, timeout=(3, 5)). Số đầu là chờ kết nối, số sau là chờ server gửi dữ liệu, tính giữa các byte, không phải tổng thời gian. (3, 5) chỉ là ví dụ, giá trị đúng tuỳ dịch vụ.

Nguồn hạng A: requests docs https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts
Đọc thêm: https://requests.readthedocs.io/en/latest/user/advanced/#timeouts

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #requests #timeout #laptrinh #api
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn từng gặp chương trình đứng im vì một lời gọi mạng không có timeout chưa? Lúc đó bạn phát hiện ra bằng cách nào?**

Nội dung ghim:

> Tóm tắt: requests mặc định không có timeout, nên một lời gọi mạng có thể chờ rất lâu, thậm chí vô hạn. Chờ lâu thì giữ luồng và kết nối. Cách sửa là đặt timeout, ví dụ timeout=(3, 5): số đầu chờ kết nối, số sau chờ server gửi dữ liệu giữa các byte (không phải tổng thời gian). (3, 5) chỉ là ví dụ, giá trị đúng tuỳ dịch vụ. Nguồn A: S1 https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts ; S2 https://requests.readthedocs.io/en/latest/user/advanced/#timeouts . Số đo trong video (5 giây, 10 giây) đo trên một máy, Python 3.9.6, requests 2.32.5.

Khi trả lời comment:
- Chỉ khẳng định "mặc định không timeout" cho `requests` (S1, S2). Ai hỏi thư viện hoặc ngôn ngữ khác thì nói video không kiểm, khuyên đọc tài liệu của thư viện đó. Không đoán mặc định.
- Ai hỏi "nên đặt bao nhiêu giây": không đưa con số chuẩn. Trả lời giá trị tuỳ dịch vụ, dựa trên độ trễ bình thường và mức chấp nhận được của chính dịch vụ đó; `(3, 5)` chỉ là ví dụ.
- Ai hỏi "timeout=5 có nghĩa request xong trong 5 giây không": không. Với `requests`, timeout đọc tính giữa các byte; S2 ghi thời gian thực có thể lớn hơn giá trị đặt (không phải wall clock).
- Ai hỏi về `ConnectTimeout`, retry, backoff, circuit breaker: video không nói tới; trả lời "để dành cho tập sau" hoặc dẫn S2/S3. Không hứa ngày.
- Nếu có người nhắc đến "sập hệ thống": video chỉ nói "lỗi có thể lan ra" (S4); không khẳng định mức độ cụ thể.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** SWE đăng thứ 5, nên video kế tiếp sau tập này là IT ngày thứ 6: **"Gõ URL rồi Enter: chuyện gì xảy ra?"** (nội bộ: IT-01; thư mục tập đã có là `episodes/2026-065-it01-go-url-roi-enter-chuyen-gi-xay-ra`).
- **Tập kế tiếp cùng series SWE:** **"Vì sao không nên `except` rồi bỏ qua exception?"** (nội bộ: SWE-02), dự kiến thứ 5 tuần sau.
- Gợi ý liên quan: tập SWE-11 "Retry đúng cách: Exponential Backoff" và EXP-02 "Quên timeout, toàn bộ request bị treo" trong backlog sẽ đào sâu phần retry và sự cố. Video này chưa hứa các tập đó, không nêu ngày.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, ưu tiên: "ReadTimeout" (khoảng 54 s), "timeout bằng ba, năm" (khoảng 44 s), "bai" (có nghe thành "bài" không), "ri-quét-s", "tham-ao". Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Xem lại các minor trong `qa.md` và quyết định có sửa không: m1 (terminal còn `8 giây`/`Sau 8 giây: vẫn chờ` ở 42,3–51,7 s trong khi code đã có `timeout=(3, 5)`; nên thêm nhãn "lần chạy trước" hoặc làm mờ hẳn); m3 (dòng `timeout=None  # = chờ mãi` xám, gạch ngang, sát mép trên ở 62,6–70,9 s, gạch ngang có thể bị hiểu là "đã xoá"); nhãn "mô phỏng, đo trên một máy" sát tab `Byte` (33–41 s, 60–70 s); thẻ `Giá trị: tuỳ dịch vụ` nhỏ (71–78 s); cỡ chữ giao diện 26–30 px và phụ đề 40 px dưới mốc docs/04 (chủ kênh chốt); bố cục dồn nửa trên khung.
3. Fact-check m2 (dòng `timeout=(3, 5))` chưa thụt 4 dấu cách, vẫn là Python hợp lệ) là tuỳ chọn.
4. Xuất lại `exports/poster.jpg` từ bản chốt (poster hiện cũ hơn video) hoặc chọn bìa trong app; xem crop từng nền tảng.
5. Xem preview trên ba app: **30 fps** sau khi nền tảng mã hoá lại (docs/04 ghi chưa xác nhận); nút UI bên phải so với nội dung ở nhịp 6 (dòng `requests.get(url,` bắt đầu x≈140, chú thích `(kết nối, đọc)` chạm x≈1000 ở y≈800); safe zone; phụ đề không bị che.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
7. Mở lại S1, S2 (và S3, S4 nếu dán vào YouTube) trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không có "timeout=5 xong trong 5 giây", "chắc chắn treo", giá trị timeout "chuẩn", mặc định của thư viện khác, "sập hệ thống".
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (SWE vào thứ 5). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
- Poster đổi ngày 2026-11-30 (chọn khung từ video cuối, người dựng làm): SWE-01 = khung 1,0 s; SEC-01 = khung 20 s (không in chuỗi payload).
