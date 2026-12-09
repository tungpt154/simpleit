# Publish — 2026-118-swe12-debounce-va-throttle-khac-nhau

Bản tiếng Việt · SWE-12 · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và điền link vào `status.yaml` (`published` hiện để trống).

## Điều kiện đầu vào

- `gates.fact_check: passed` (kể cả mục "Delta fact-check chữ trên hình", 0 blocker, 0 major, 0 minor) và `gates.qa: passed` (0 blocker, 0 major, 7 minor M1–M7). Xem [fact-check](fact-check.md) và [QA](qa.md). Đúng theo `status.yaml` ngày 2026-12-10.
- **`stage` vẫn là `production`.** Chưa publish-ready: còn chờ người nghe VO và xem trên điện thoại (xem "Danh sách nghe" và "Danh sách xem điện thoại"). Chỉ khi người đã nghe và xem xong mới được chuyển bước. Agent này không đổi gate hay stage.
- Nếu người sửa hình (M1–M6 hoặc lỗi phát hiện khi xem) thì cần **delta QA** trước khi đăng. Sửa lời đọc thì cần cả delta fact-check.
- Giọng Hải Đăng (VieNeu TTS). Hình ghi tiếng Anh cho thuật ngữ (debounce, throttle, leading, trailing, lodash). Lời giải thích bằng tiếng Việt.
- Chưa kiểm link nguồn bằng công cụ web (không có công cụ web ở bước này). Các URL chép nguyên từ `research/sources.md`, truy cập ghi 2026-12-10 theo file đó.

## Danh sách nghe (QA mới chỉ đo số, chưa ai nghe bằng tai)

Nghe MP4 hiện hành trên loa điện thoại. Mốc lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (tổng lời 70,34 s; outro 67,54–70,34 s). `pronunciation.tsv` không đọc được ở bước này, các mục phát âm đang ở trạng thái `ear?` theo QA và fact-check.

| Mốc (vo.json) | Cần nghe | Ghi chú từ QA |
|---|---|---|
| 0,00 (nhịp 1), 14,12 (nhịp 3), 20,74 (nhịp 4), 41,08 (nhịp 7), 49,52 (nhịp 9), 59,58 (nhịp 10) | "dee bounce" (TTS đọc "dee bounce" thay cho "debounce") | `ear?`. ASR tách thành "de", "debounce chờ" hay "nibals chơi" |
| 6,06 và 29,2 (nhịp 2, 5) | "mi li giây" đọc tiếng Việt | `ear?` |
| 29,2 (nhịp 5), 46,66 (nhịp 8), 49,52 (nhịp 9) | "throttle" | `ear?` |
| 46,66 (nhịp 8) | "scroll" | `ear?` |
| 49,52 (nhịp 9) | "Lodash" | `ear?` |
| 41,08 (nhịp 7) | "MDN" | `ear?` |
| 49,52 (nhịp 9) | "leading", "trailing" (hình ghi chữ, lời nói "chạy ở đầu, ở cuối") | `ear?` |
| 14,12 (nhịp 3) | "gộp" (ASR nghe "gục"), "sát" (ASR nghe "sắt") | điểm ASR nghi vấn |
| 35,42 (nhịp 6) | "mô phỏng" (ASR nghe "mua phòng") | điểm ASR nghi vấn |
| 41,08 (nhịp 7) | "dừng" (ASR nghe "dẫn") | điểm ASR nghi vấn |
| 59,58 (nhịp 10) | câu "debounce chờ yên lặng…" (ASR nghe "nibals chơi", có thể bị đọc mờ) | điểm ASR nghi vấn, nghe kỹ |
| ~23,2 (trong nhịp 4, 20,74–28,90) | "yên lặng" (ASR nghe "hiên lạng") | điểm ASR nghi vấn |

Nhạc, foley và khoảng lặng:

- **26,0–26,4 s**: nhạc/foley phải dừng thật, lời đọc vẫn nói ("… ở 1700"). QA không tách được nhạc khỏi lời trong bản mix (mức −12 đến −16 dB), nên đây là điểm **người phải xác nhận bằng tai**.
- **49,1–49,5 s**: QA đo là lặng thật (−43 đến −46 dB). Nghe để chắc nhịp trước khi sang nhịp 9.
- Nhạc không lấn lời: QA chỉ có mix tổng −14,1 LUFS, chưa tách stem. Nghe cả đoạn nhịp 4, 6 và 9.
- Số đọc dài ("một nghìn hai trăm", "một nghìn bảy trăm", "ba nghìn sáu trăm", "ba nghìn") có tự nhiên không (nhịp 4, 6).
- Khớp hình–lời: vạch 1700 sáng ở 26,57 s, 3600 ở 28,66 s; throttle 0 ở 36,7 s, 500 ở 38,33 s, 1000 ở 38,81 s, 3000 ở 40,98 s (theo qa.md).

## Danh sách xem điện thoại

Xem trên điện thoại thật và xem trước khung dọc trong từng ứng dụng:

- Chữ nhỏ: nhãn mono, nhãn "MDN" (nhịp 7–8), hai dòng nhỏ ở outro ("Giọng đọc tạo bằng TTS (AI)", "Mô phỏng giả định, không phải thư viện thật"). Cao chữ hoa đo được 21–22 px, sát ngưỡng đọc (QA M6).
- Dấu hỏi của chữ "nghỉ" trong tiêu đề nhịp 2, 10,0–10,8 s: có đọc thành "nghi" không (QA M5).
- Cảm giác chớp khi hai ô co/giãn lúc re-layout: 14,1 s, 29,2 s, 41,1 s (QA M2).
- Chồng chữ khi chuyển từ tờ giấy sang hai ô: 59,6–59,8 s (QA M3).
- Chữ số "3600" sát mép phải ô Debounce (x=892, cách mép ô 8 px): có bị cắt trong khung dọc của ứng dụng không.
- Độ lớn nhạc so với lời.

## Minor còn mở của QA (chưa sửa)

| # | Mốc | Nội dung | Ảnh hưởng khi đăng |
|---|---|---|---|
| M1 | mọi khung có đồng hồ (hook, 14–60 s) | Chữ số đồng hồ ("500") tâm x=538,5, lệch 1,5 px so với 540 (ngưỡng 1 px), cả hai ô. Storyboard ghi 539 là làm tròn | Mắt thường khó thấy. Cần sửa hoặc ghi dung sai nếu muốn tuân luật căn tâm |
| M2 | 14,1 / 29,2 / 41,1 s | Lúc re-layout thân hai ô trống ~0,3–0,4 s, tiêu đề trống 1 khung ở 14,1 s | Có thể thấy như chớp, xem trên điện thoại |
| M3 | 59,6–59,8 s | Crossfade giấy sang hai ô, chữ giấy và chữ số chồng ~2 khung | Thoáng qua |
| M4 | 42–48,9 s | Đồng hồ Throttle đứng yên ở "ĐẾM 300" suốt thẻ 7–8, gần 7 s, trông như treo | Người xem có thể tưởng video lỗi. Nên cân nhắc sửa (về "CHỜ 500" hoặc làm mờ khi thẻ hiện) |
| M5 | 10,0–10,8 s | Dấu hỏi chữ "nghỉ" nhỏ, dễ đọc thành "nghi" | Xem điện thoại |
| M6 | 70,5 s (outro) | Hai dòng nhỏ outro cao chữ hoa ~21 px, xám tương phản thấp | Dòng "TTS (AI)" và "Mô phỏng giả định" khó đọc. Nên cân nhắc tăng cỡ/độ sáng |
| M7 | cả phim | Đồng hồ "0" hiện "000 ms", đúng thiết kế ô cố định nhưng có thể đọc thành "000" | QA chấp nhận được |

## Thông tin chung

- 71,57 s (video) · 1080×1920 · 30 fps · H.264 High/AAC LC 48 kHz stereo · −14,1 LUFS · LRA 2,2 · true peak −1,6 dBFS (theo qa.md, bản hiện hành). Dung lượng MP4: chưa đo, xem "Việc con người làm".
- File: [Video MP4](exports/swe12-debounce-va-throttle-khac-nhau.vi.mp4) (3,9 MB, đã kiểm tên file) · [Ảnh bìa](exports/poster.jpg) (đã xem: khung hook đầu, "Debounce: 2 lần · Throttle: 4 lần" cùng nhãn "Ví dụ giả định") · [Phụ đề SRT](captions/subtitles_vi.srt) (27 cue, `captions/` và `exports/` giống hệt nhau theo qa.md). MP4 có sẵn phụ đề.
- Phong cách hình: Lemo-Opuscar. Font Inter và JetBrains Mono (OFL), mẫu CC0, foley tổng hợp, giọng Hải Đăng, engine Lemo; theo `assets/LICENSES.md` (QA xác nhận đủ mục), không cần dòng ghi công bổ sung trong caption.
- Khái niệm: debounce chạy sau khi event ngừng đến một khoảng yên lặng; throttle chạy tối đa một lần mỗi khoảng. Ví dụ là **mô phỏng giả định**: 13 event cách nhau 100 ms (0 đến 1200), thêm 2 event ở 3000 và 3100, khoảng chờ 500 ms. Debounce chạy 2 lần (1700, 3600), throttle chạy 4 lần (0, 500, 1000, 3000) (D1: `research/code/sim.py`, `onscreen_sim.py`, `output.txt`; số in trong `output.txt` khớp).
- Mốc trong video (theo vo.json): 00:00 hook · 00:06 đề bài · 00:14 debounce · 00:29 throttle · 00:41 ô tìm kiếm và scroll · 00:49 lưu ý mô hình đơn giản · 00:59 tóm lại · 01:07 outro.
- Chuỗi: chuỗi 210 tập công nghệ, series SWE. Mã tập chỉ để trong phần nội bộ này, **không** đưa vào tiêu đề hay caption.
- **Nhãn AI theo nền tảng** (theo `series/tech-shorts/publish-notes.md`): TikTok **bật** nhãn AI-generated; Facebook Reels **bật** khai báo AI; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ), vẫn giữ dòng TTS và trả lời trung thực nếu mục khai báo hỏi về giọng tổng hợp.
- **Chân mô tả bắt buộc** (nguyên văn, cả ba nền tảng, không biến thể):
  ```
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Đây là tập SWE nên **không** dùng dòng "giả định" của tập EXP. Việc giả định của ví dụ được nói riêng trong caption.
- **Quy tắc cắt ký tự**: nếu nền tảng cắt caption, cắt đoạn diễn giải và bớt nguồn phụ (S3) trước. Luôn giữ ít nhất một link hạng A (S1 hoặc S2) và dòng TTS.
- **Hashtag**: không dấu, chữ thường, 5–7 thẻ, `#Shorts` viết hoa. Chưa có hashtag kênh, không tự đặt. Dùng: `#debounce #throttle #laptrinh #javascript #frontend` (+ `#Shorts` ở YouTube).
- **Quy tắc nội dung**: số bằng chữ số, khớp phụ đề. Không số liệu hiệu năng, không tên sản phẩm ngoài MDN và Lodash đã có trong video, không "nhanh hơn/tốt hơn".
- **Bảng nguồn** (từ `research/sources.md` của tập này):

| ID | Hạng | Nguồn | URL |
|---|---|---|---|
| S1 | A | MDN Glossary · Debounce | https://developer.mozilla.org/en-US/docs/Glossary/Debounce |
| S2 | A | MDN Glossary · Throttle | https://developer.mozilla.org/en-US/docs/Glossary/Throttle |
| S3 | A | Lodash 4.17.15 Docs · `_.debounce`, `_.throttle` | https://lodash.com/docs/4.17.15 |
| D1 | A (tự chạy) | Mô phỏng debounce/throttle, mốc thời gian giả định | `research/code/sim.py`, `onscreen_sim.py`, `output.txt` (không phải URL, không đưa vào caption) |

- **Bám fact-check.** Được nói:
  - Debounce gộp các lần gọi sát nhau và chờ đến khi event ngừng (S1). Mỗi event mới làm "đồng hồ" đếm lại (ẩn dụ hình ảnh, S1/S3).
  - Throttle cho chạy tối đa một lần trong mỗi khoảng (S2, S3).
  - Ô tìm kiếm là ví dụ điển hình của debounce (S1) và scroll là ví dụ điển hình của throttle (S2).
  - 2 lần và 4 lần chỉ đúng với **mô hình đơn giản** (debounce chỉ chạy ở cuối đợt, throttle chỉ chạy ở đầu). Lodash cho chọn đầu/cuối/cả hai, throttle mặc định chạy cả đầu và cuối, nên kết quả thư viện thật có thể khác (S3).
  - **KHÔNG được viết**: "throttle luôn chạy 4 lần" hay "debounce luôn chạy 2 lần" như quy luật chung; "nhanh hơn", "tốt hơn", "tiết kiệm bao nhiêu %"; "wait chuẩn là 500 ms"; "đây là kết quả của Lodash" hay của thư viện cụ thể; "đồng hồ" như thể là API; "hiệu ứng vẫn cập nhật liên tục nên throttle tốt cho scroll" (đã rút khỏi lời, #11 fact-check).
- **Hư cấu / OPINION**: không có OPINION hay EXPERIENCE trong video. Câu "Chọn cái nào là tuỳ bạn cần phản hồi vào lúc nào" là diễn giải/điều kiện, không xếp hạng. Số 13, 100, 500, 1200, 1700, 3000, 3600 là giả định của mô phỏng, không phải giá trị chuẩn.

## TikTok

**Tiêu đề**  
Debounce và Throttle khác nhau thế nào?

**Caption**  
Cùng một chuỗi event, debounce chạy 2 lần còn throttle chạy 4 lần trong mô hình đơn giản. Debounce chờ event ngừng rồi chạy một lần. Throttle chạy tối đa một lần mỗi khoảng. Số liệu là ví dụ giả định, thư viện thật như Lodash cho chọn chạy ở đầu, cuối hoặc cả hai nên kết quả có thể khác.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://developer.mozilla.org/en-US/docs/Glossary/Debounce

#debounce #throttle #laptrinh #javascript #frontend

Nhãn AI: bật AI-generated.

## YouTube Shorts

**Tiêu đề** (dưới 100 ký tự)  
Debounce và Throttle khác nhau thế nào?

Biến thể: `Debounce và Throttle khác nhau thế nào? (2 lần vs 4 lần)`

**Mô tả**  
Ví dụ giả định: 13 event cách nhau 100 ms, rồi nghỉ, thêm 2 event, khoảng chờ 500 ms. Trong mô hình đơn giản này, debounce chạy 2 lần (ở 1700 và 3600), throttle chạy 4 lần (ở 0, 500, 1000 và 3000). Debounce chờ đến khi event ngừng rồi chạy một lần. Throttle chỉ cho chạy tối đa một lần trong mỗi khoảng. Theo tài liệu MDN, ô tìm kiếm là ví dụ điển hình của debounce, scroll là ví dụ điển hình của throttle. Đây là mô phỏng, không phải thư viện thật. Lodash cho chọn chạy ở đầu, ở cuối hoặc cả hai (throttle mặc định chạy cả đầu và cuối), nên kết quả thư viện thật có thể khác.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://developer.mozilla.org/en-US/docs/Glossary/Debounce  
https://developer.mozilla.org/en-US/docs/Glossary/Throttle  
https://lodash.com/docs/4.17.15

#debounce #throttle #laptrinh #javascript #Shorts

Khai báo AI: không bắt buộc, giữ dòng TTS, trả lời trung thực nếu được hỏi.

## Facebook Reels

**Tiêu đề**  
Debounce chờ yên lặng, throttle chạy theo nhịp: khác nhau thế nào?

**Caption**  
Với cùng một chuỗi event giả định, debounce chạy 2 lần còn throttle chạy 4 lần. Debounce chờ event ngừng rồi mới chạy. Throttle chạy tối đa một lần mỗi khoảng. Đây là mô hình đơn giản, Lodash cho chọn chạy ở đầu, cuối hoặc cả hai nên kết quả thư viện thật có thể khác. Chọn cái nào là tuỳ bạn cần phản hồi vào lúc nào.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://developer.mozilla.org/en-US/docs/Glossary/Debounce  
https://developer.mozilla.org/en-US/docs/Glossary/Throttle

#debounce #throttle #laptrinh #javascript #frontend

Nhãn AI: bật khai báo AI.

## Câu hỏi ghim

**Câu hỏi**: Với ô tìm kiếm của bạn, bạn muốn gọi tìm khi người dùng dừng gõ (debounce) hay theo nhịp mỗi khoảng (throttle)? Vì sao?

**Nội dung ghim**: Số 2 lần và 4 lần là kết quả của một mô hình đơn giản (debounce chỉ chạy ở cuối đợt, throttle chỉ chạy ở đầu). Lodash cho chọn chạy ở đầu, ở cuối hoặc cả hai, nên thư viện thật có thể cho số lần khác. Nguồn: MDN (Debounce, Throttle) và tài liệu Lodash.

**Lưu ý trả lời comment**:
- Hỏi "cái nào tốt hơn/nhanh hơn": trả lời là tuỳ lúc cần phản hồi, không xếp hạng.
- Hỏi về số lần chạy với thư viện cụ thể: nhắc đây là mô phỏng, hướng tới tài liệu S3 và tuỳ chọn leading/trailing, không tự tuyên bố kết quả của thư viện.
- Không đưa số liệu hiệu năng hay giá trị "chuẩn" của wait.
- Không dẫn comment sang nội dung ngoài nguồn S1–S3.

## Tập tiếp theo

Theo lịch luân phiên (SWE vào thứ Năm, sau đó IT vào thứ Sáu; §9), sau SWE-12 là IT-12, "RAM và SSD khác nhau ra sao?" (backlog, chặng 2 của IT). [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất) Đối chiếu với `research-library` và `status` các tập IT trước khi chốt, vì tập IT sẽ làm kế tiếp trên thực tế có thể khác theo tiến độ sản xuất.

## Việc con người làm trước khi đăng

1. Nghe lại bản MP4 theo "Danh sách nghe": đặc biệt "dee bounce", "mi li giây", "throttle", "scroll", "Lodash", "MDN", "leading/trailing", năm điểm ASR nghi vấn ("gộp", "sát", "mô phỏng", "dừng", "yên lặng" ở khoảng 23,2 s) và câu nhịp 10 bị ASR nghe thành "nibals chơi".
2. Xác nhận nhạc/foley dừng thật ở **26,0–26,4 s** và nhịp lặng ở 49,1–49,5 s; nhạc không lấn lời.
3. Xem trên điện thoại theo "Danh sách xem điện thoại": chữ nhỏ outro, nhãn MDN, dấu "nghỉ" (M5), chớp khi re-layout (M2), chồng chữ 59,6–59,8 s (M3).
4. Quyết định về minor: **M1** (chữ số đồng hồ lệch tâm 1,5 px, vượt ngưỡng 1 px của luật căn tâm; sửa hoặc ghi dung sai vào storyboard) và **M4** (đồng hồ Throttle đứng yên "ĐẾM 300" suốt 42–48,9 s, trông như treo). Cân nhắc M6 (chữ outro nhỏ). M2, M3, M5, M7 tuỳ mức chấp nhận.
5. Nếu sửa hình hoặc lời: chạy **delta QA** (và delta fact-check nếu đổi lời hoặc chữ), rồi mới tiếp tục.
6. Xác nhận tên file MP4 trong `exports/` và đo dung lượng; so với giới hạn tải của từng nền tảng (chưa kiểm).
7. Kiểm các link S1, S2, S3 còn mở được (chưa kiểm).
8. Chỉ sau khi 1–7 xong, người cập nhật `stage` sang publish-ready (agent này không đổi stage/gate).
9. Bật nhãn AI trên TikTok và Facebook Reels, giữ dòng TTS ở cả ba nền tảng, đăng thủ công, rồi điền link vào `status.yaml`.
