# Publish — 2026-121-swe15-memory-leak-trong-ung-dung

Bản tiếng Việt · SWE-15 · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và điền link vào `status.yaml` (`published` hiện để trống).

## Điều kiện đầu vào

- `gates.fact_check: passed` (v2, kèm mục "Delta fact-check chữ trên hình": 0 blocker, 0 major, 2 minor tuỳ chọn D2, D3) và `gates.qa: passed` (mục "QA delta lần 2": 0 blocker, 0 major, còn minor và mục cần người nghe). Xem [fact-check](fact-check.md) và [QA](qa.md). Đúng theo `status.yaml` ngày 2026-12-10.
- **`stage` vẫn là `production`.** Chưa publish-ready: còn chờ người nghe VO và xem trên điện thoại (xem "Danh sách nghe" và "Danh sách xem điện thoại"). Chỉ khi người đã nghe và xem xong mới được chuyển bước. Agent này không đổi gate hay stage.
- Nếu người sửa hình thì cần **delta QA** trước khi đăng. Nếu đổi lời đọc hoặc chữ trên hình thì cần **delta fact-check**.
- Giọng Hải Đăng (VieNeu TTS). Hình ghi tiếng Anh cho thuật ngữ (garbage collector, dict, cache, maxsize, tracemalloc, snapshot, leak). Lời giải thích bằng tiếng Việt.
- Chưa kiểm link nguồn bằng công cụ web (không có công cụ web ở bước này). Các URL chép nguyên từ `research/sources.md`, truy cập ghi 2026-12-10 theo file đó.
- Không có shell ở bước này, nên không chạy được `ls` hay `ffprobe`. Tên file lấy theo yêu cầu của người điều phối và đã xác nhận bằng cách mở từng file: `exports/swe15-memory-leak-trong-ung-dung.vi.mp4` có mặt (công cụ đọc báo "binary mp4", không phải "không tìm thấy"), `exports/poster.jpg` đã xem, `exports/subtitles_vi.srt` và `captions/subtitles_vi.srt` đã đọc. Danh sách đầy đủ thư mục `exports/` chưa liệt kê được. Số đo kỹ thuật lấy từ qa.md (QA delta lần 2).

## Danh sách nghe (QA chưa ai nghe bằng tai)

Nghe MP4 hiện hành trên loa điện thoại. Mốc lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (VO nhịp 1–9 kết thúc ở 63,60 s, outro 64,20–67,00 s; MP4 dài 68,13 s theo qa.md). `pronunciation.tsv` của tập này: toàn bộ thuật ngữ Anh ở trạng thái `ear?`, chỉ số và `ok`.

| Mốc (vo.json) | Cần nghe | Ghi chú từ `pronunciation.tsv` và QA |
|---|---|---|
| 4,30 (nhịp 2) và 11,16 (nhịp 3) | **"D I C T"** (đọc rõ từng chữ cái cho `dict`) | Thay cho "dick t" bị QA báo nghe kỳ/phản cảm. `ear?`. Nếu vẫn nghe tệ thì phải đổi cách đọc (cần render lại, delta QA) |
| 18,98 (nhịp 4), 31,90 (nhịp 6), 40,52 (nhịp 7), 51,38 (nhịp 8) | **"cache"** | `ear?`. en_check cho "cache" nghe ra "CAS", chưa có biến thể sạch, giữ chữ gốc. Đứng đầu danh sách nghe |
| 40,52 (nhịp 7) | **"max size"** (cho `maxsize`) | `ear?`. en_check FAIL cả hai cách viết, chỉ ASR tiếng Việt nghe "max size" ổn |
| 0,00 (nhịp 1), 11,16 (nhịp 3), 58,88 (nhịp 9) | **garbage collector** (TTS đọc "garbage collecter") | `ear?`. ASR nghe nhịp 1 là "cabbage collector"; nghe xem có thành "cabbage" không |
| 31,90 (nhịp 6) | **"trace malloc"** (cho `tracemalloc`) | `ear?`. Verify-vi nghe "My Lock" cho "malloc" |
| 40,52 (nhịp 7) | **"L R U cache"** (cho `lru_cache`) | `ear?`. Verify-vi nghe "lờ giờ ucash". Nghe kỹ |
| 18,98 (nhịp 4) | **"G C dot collect"** (cho `gc.collect`) | `ear?`. Verify nghe "gccollect" |
| 51,38 (nhịp 8) | **"leak"** (nhịp 8, cuối câu "…thì chưa chắc là leak", khoảng 58 s) và 58,88 (nhịp 9) | ASR nghe nhịp 8 là "lĩ". Nghe xem rõ "lịch/lích" hay bị nuốt |
| 4,30 (nhịp 2) và 51,38 (nhịp 8) | **"xoá"** ("không có đoạn nào xoá", "cách xoá rõ ràng") | Điểm cần nghe theo yêu cầu người điều phối; không có dòng trong `pronunciation.tsv` |
| 31,90 (nhịp 6) | "snapshot" | `ear?` |
| 11,16 (nhịp 3) | "object" | `ear?` |
| 18,98 (nhịp 4), 40,52 (nhịp 7) | số "một nghìn", "hai nghìn", "một trăm hai mươi tám" | `ok` theo tsv, vẫn nghe độ tự nhiên (nhịp 4, 7 có khoảng 7 số) |
| 4,30 (nhịp 2) | "vào một dict" (ASR nghe "và") | điểm ASR nghi vấn nhỏ |
| 0,00 (nhịp 1) | "nhé" (ASR nghe "nha") | điểm ASR nghi vấn nhỏ |

Nhạc và nhịp:

- **Nhạc không lấn lời**: QA chỉ có mix tổng −14,2 LUFS, chưa tách stem. Nghe cả phim, đặc biệt các đoạn nhiều thuật ngữ Anh (nhịp 4, 6, 7) và nhịp 8.
- Ngắt câu và khoảng im ở bước ngoặt (nhịp 3 "nên nó không bị thu hồi", nhịp 4 sau "vẫn một nghìn mục", nhịp 8 giữa hai vế "Theo mình").
- Khớp hình–lời đã được QA kiểm ở nhịp 3 (viền xanh khi VO nói "vẫn truy cập được"), nhịp 6 (cột không giới hạn khi VO nói "cache không giới hạn tăng"), outro.

## Danh sách xem điện thoại

Xem trên điện thoại thật và xem trước khung dọc trong từng ứng dụng:

- **Code 30 px** (Inconsolata) ở nhịp 2 (4,3–11,2 s) và nhịp 7 (40,5–51,1 s): thẻ rộng 744 px, chữ nằm trong vùng an toàn nhưng QA nhận xét "hơi nhỏ trên điện thoại".
- **Chữ dấu chồng (Nunito)** sau khi đổi font: tiêu đề hook "vẫn" (khung 0), phụ đề có "cần", "biết", "chỉ", "còn", "gần", "nhất", "ấn". Đặc biệt "chỉ" có còn dấu hỏi, không đọc thành "chi".
- **Nhãn nhịp 6** ("không giới hạn" / "có giới hạn", khoảng 31,9–40,2 s): đủ đậm, tâm quanh 540, cỡ khoảng 30 px; có đọc rõ không.
- **9 cú whip ngang** ở các ranh giới nhịp (ước theo vo.json: 4,3 / 11,2 / 19,0 / 27,1 / 31,9 / 40,5 / 51,4 / 58,9 / 64,2 s; mốc thật của cú whip chưa đo): bóng mờ và viên phụ đề chồng bóng. QA đo chênh sáng giữa hai khung liên tiếp tối đa 8,2/255, không chớp mạnh, nhưng 9 lần trong 68 s có thể gây khó chịu.
- Nhãn "Ví dụ giả định" ở khung 0 đến hết nhịp 9 và nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro: có đọc được không.
- **24 fps**: xác nhận video phát đúng và không bị nền tảng báo lỗi/tái mã hoá xấu (xem mục "Việc con người làm").

## Minor còn mở của QA (chưa sửa)

| # | Mốc | Nội dung | Ảnh hưởng khi đăng |
|---|---|---|---|
| Q3 | nhịp 1–3 (0–18 s), outro (64–68 s) | Nửa dưới khung trống nhiều: nhịp 3 trống y ~1100–1300, outro nửa dưới trống (~y 900–1450) vì bàn xếp lên trên. Không chồng hình | Bố cục lệch về nửa trên. QA chấp nhận được |
| Q-code | nhịp 2 và 7 | Chữ code 30 px hơi nhỏ trên điện thoại | Xem điện thoại; nếu khó đọc thì cần phóng chữ (delta QA) |
| Q6 | 9 ranh giới nhịp | 9 cú whip ngang, bóng mờ nhiều lớp | Xem điện thoại; nếu khó chịu thì giảm số lớp bóng (delta QA) |
| D2, D3 | nhịp 4 và 6 (fact-check delta) | Khay 48→96 gạch và hai cột 12:2 viên là minh hoạ không số, không có nhãn "minh hoạ"; tỉ lệ hình 6:1 so với đo thực ~14:1 | Tuỳ chọn. Huy hiệu "Ví dụ giả định" đã phủ; hình không phóng đại so với đo thực |
| Q8 | toàn phim | Hình dùng 2D plan view thay cho demo 3D của style `brick-toy`, đã khai trong `video/TREATMENT.md` §1 | Chủ kênh quyết, không ảnh hưởng độ chính xác nội dung |
| Header script | `script.vi.md` | Header còn ghi "~229 từ", dòng "Ý chính" và vài ghi chú cũ nhắc weakref/maxsize=None đã cắt, còn dòng "cắt nhịp 8 rồi 5" | Chỉ là dọn tài liệu, không ảnh hưởng video |

Bản QA lần 1 có 2 major (font Fredoka vẽ sai dấu chồng; nhịp 3 lệch tâm). Cả hai đã sửa và QA delta lần 2 xác nhận đạt. Không lấy mốc thời gian hay số đo của QA lần 1 cho bản này.

## Thông tin chung

- 68,13 s (video) · 1080×1920 · **24 fps** (ngoại lệ Lemo, theo storyboard; xác nhận trên nền tảng chưa làm) · H.264 yuv420p/AAC 48 kHz stereo · −14,2 LUFS · LRA 2,0 · true peak −2,2 dBFS, không clip (theo qa.md, QA delta lần 2). Dung lượng MP4: chưa đo, xem "Việc con người làm".
- File: [Video MP4](exports/swe15-memory-leak-trong-ung-dung.vi.mp4) · [Ảnh bìa](exports/poster.jpg) (đã xem: khung hook đầu, thẻ "Có GC vẫn tăng bộ nhớ?", huy hiệu vàng "Ví dụ giả định", khay gạch xanh; dấu "vẫn" hiển thị đúng) · [Phụ đề SRT](exports/subtitles_vi.srt) (29 cue, ≤ 2 dòng × ≤ 30 ký tự; `captions/` và `exports/` giống hệt nhau theo qa.md). MP4 có sẵn phụ đề.
- Phong cách hình: Lemo-Opuscar `brick-toy` bản 2D plan view, font Nunito. License theo `assets/LICENSES.md` (QA xác nhận đã có Nunito và ghi chú engine 2D ALG-04), không cần dòng ghi công bổ sung trong caption.
- Khái niệm: ví dụ **giả định** bằng Python. Garbage collector chỉ thu hồi object không còn truy cập được (unreachable). Object nằm trong dict toàn cục vẫn truy cập được nên không bị thu hồi, nhờ vậy số mục không giảm sau `gc.collect()`. Cách sửa: giới hạn kích thước (`lru_cache(maxsize=128)`). Tìm chỗ tăng bằng hai snapshot `tracemalloc` rồi so sánh. Tham số 1000, 2000, 128 là tham số của demo (D1: `research/code/demo.py`, `verify.py`, `output.txt`, `onscreen_leak.py`; chạy trên Python 3.9.6).
- Mốc trong video (theo vo.json): 00:00 hook · 00:04 ví dụ dict toàn cục · 00:11 garbage collector chỉ thu hồi object không còn truy cập được · 00:19 chạy thử 1000/2000 · 00:27 còn cần ≠ còn truy cập được · 00:32 tracemalloc · 00:41 lru_cache maxsize 128 · 00:51 ý kiến "Theo mình" · 00:59 tóm lại · 01:04 outro.
- Chuỗi: chuỗi 210 tập công nghệ, series SWE. Mã tập chỉ để trong phần nội bộ này, **không** đưa vào tiêu đề hay caption.
- **Nhãn AI theo nền tảng** (theo `series/tech-shorts/publish-notes.md`): TikTok **bật** nhãn AI-generated; Facebook Reels **bật** khai báo AI; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ), vẫn giữ dòng TTS và trả lời trung thực nếu mục khai báo hỏi về giọng tổng hợp.
- **Chân mô tả bắt buộc** (nguyên văn, cả ba nền tảng, không biến thể):
  ```
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Đây là tập SWE nên **không** dùng dòng "giả định" của tập EXP. Việc giả định của ví dụ được nói riêng trong caption ("Ví dụ giả định").
- **Quy tắc cắt ký tự**: nếu nền tảng cắt caption, cắt đoạn diễn giải và bớt nguồn phụ (S4, S1) trước. Luôn giữ ít nhất một link hạng A (S2) và dòng TTS.
- **Hashtag**: không dấu, chữ thường, 5–7 thẻ, `#Shorts` viết hoa. Chưa có hashtag kênh, không tự đặt. Dùng: `#memoryleak #python #laptrinh #garbagecollector #tracemalloc` (YouTube thay thẻ cuối bằng `#Shorts`).
- **Quy tắc nội dung**: số bằng chữ số, khớp phụ đề. Caption **không** có số byte/MB, tốc độ hay tỉ lệ. Không tên sản phẩm. Không nói "thường/phổ biến" về nguyên nhân leak (không có nguồn). Mọi ý "cache nên có giới hạn" phải mở bằng "Theo mình".
- **Bảng nguồn** (từ `research/sources.md` của tập này):

| ID | Hạng | Nguồn | URL |
|---|---|---|---|
| S1 | A | Python docs · tracemalloc (trang 3.15; module có từ 3.4) | https://docs.python.org/3/library/tracemalloc.html |
| S2 | A | Python Language Reference · Data model §3.1 | https://docs.python.org/3/reference/datamodel.html |
| S3 | A | Python docs · weakref | https://docs.python.org/3/library/weakref.html (**không dùng trong video**: nhịp weakref đã cắt sau fact-check lần 1; không đưa vào caption) |
| S4 | A | Python docs · functools (`lru_cache`) | https://docs.python.org/3/library/functools.html |
| S5 | **B** | MDN · Memory management (JavaScript) | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management |
| S6 | A | Python docs · gc | https://docs.python.org/3/library/gc.html |
| D1 | A (tự chạy) | Demo dict toàn cục vs `lru_cache` | `research/code/demo.py`, `verify.py`, `output.txt`, `onscreen_leak.py` (không phải URL, không đưa vào caption) |

- **Về S5 (hạng B)**: là tài liệu MDN về JavaScript, không phải Python. Chỉ làm nguồn **khái niệm chung** cho câu nhịp 5 "bộ thu gom không biết bạn còn cần mục đó hay không" (GC quy "còn cần" về "không thể truy cập", vì bài toán xác định tự động là không giải được). Phần Python (reachable thì không bị thu) dựa S2. Vì là hạng B nên **không** dùng làm link hạng A duy nhất và không đưa vào caption. Nếu có người hỏi thì nói rõ "theo MDN, ví dụ JavaScript, khái niệm chung cho ngôn ngữ có GC", không gắn "theo Python".
- **Bám fact-check.** Được nói:
  - Garbage collector chỉ thu hồi object không còn truy cập được; object còn truy cập được thì không bị thu (S2).
  - Trong ví dụ giả định, dict toàn cục giữ 1000 mục sau 1000 người dùng, vẫn 1000 sau `gc.collect()`, và 2000 mục sau 2000 người dùng (D1, S6).
  - `tracemalloc`: chụp hai snapshot trước và sau rồi so sánh để tìm chỗ tăng (S1). Trong demo, cache không giới hạn tăng nhiều hơn hẳn cache có giới hạn (so tương đối, không số byte).
  - `lru_cache(maxsize=128)` chỉ giữ tối đa 128 mục gần nhất; chạy 2000 người dùng, cache dừng ở 128 (S4, D1).
  - Tóm lại: khi có garbage collector, leak là object không cần nữa nhưng vẫn còn được tham chiếu. Đây là cách diễn đạt mô tả của video, không phải định nghĩa chuẩn có nguồn (sources.md ghi rõ không có).
  - **KHÔNG được viết**: số byte/MB, tốc độ, tỉ lệ hit, "nhanh gấp N lần"; "nguyên nhân leak phổ biến/thường gặp nhất là cache hoặc dict toàn cục" (không có nguồn); "listener/callback không gỡ gây leak", "tham chiếu vòng không gây leak", C/C++ malloc/free (đã bỏ khỏi VO); weakref và `maxsize=None` (đã cắt khỏi video); "cache nào cũng phải có giới hạn" như sự thật (đó là ý kiến); "bộ nhớ tăng là leak" (video nói chưa chắc); "Python luôn/không bao giờ thu hồi X" ngoài những gì S2 nói; con số 1000/2000/128 như giá trị chuẩn; hứa hẹn "hết leak" khi dùng `lru_cache`.
- **Hư cấu / OPINION**: ví dụ dịch vụ lưu hồ sơ người dùng là **giả định**, nhãn "Ví dụ giả định" trên hình và lời. Nhịp 8 là OPINION: "Theo mình, cache nào cũng nên có giới hạn hoặc cách xoá rõ ràng. Còn theo mình, bộ nhớ tăng mà dữ liệu đó thật sự cần thì chưa chắc là leak." Trong caption, câu này phải giữ "Theo mình". Không có EXPERIENCE, không PII (user_id là số giả).

## TikTok

**Tiêu đề**  
Có garbage collector vẫn bị memory leak?

**Caption**  
Ví dụ giả định bằng Python: một dict toàn cục lưu hồ sơ người dùng và không có đoạn nào xoá. Garbage collector chỉ thu hồi object không còn truy cập được, nên sau gc.collect cache vẫn còn 1000 mục, rồi 2000 mục khi thêm người dùng. Với lru_cache(maxsize=128), cache dừng ở 128 mục. Theo mình, cache nên có giới hạn hoặc cách xoá rõ ràng.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/reference/datamodel.html

#memoryleak #python #laptrinh #garbagecollector #tracemalloc

Nhãn AI: bật AI-generated.

## YouTube Shorts

**Tiêu đề** (dưới 100 ký tự)  
Có garbage collector vẫn bị memory leak?

Biến thể: `Có garbage collector vẫn bị memory leak? (Python)`

**Mô tả**  
Ví dụ giả định bằng Python: một dịch vụ lưu hồ sơ người dùng vào dict toàn cục, mỗi người dùng mới thêm một mục và không có đoạn nào xoá. Theo Python Language Reference, object chỉ có thể bị thu gom khi không còn truy cập được, mà object trong dict toàn cục vẫn truy cập được. Trong demo, sau 1000 người dùng cache có 1000 mục, gọi gc.collect vẫn 1000 mục, rồi 2000 mục khi có 2000 người dùng. Để tìm chỗ tăng, chụp hai snapshot bằng tracemalloc rồi so sánh. Với lru_cache(maxsize=128), cache chỉ giữ tối đa 128 mục gần nhất và dừng ở 128 dù chạy 2000 người dùng. Các số 1000, 2000, 128 là tham số của demo, không phải số liệu thực. Theo mình, cache nên có giới hạn hoặc cách xoá rõ ràng, và bộ nhớ tăng mà dữ liệu đó thật sự cần thì chưa chắc là leak.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/reference/datamodel.html  
https://docs.python.org/3/library/functools.html  
https://docs.python.org/3/library/tracemalloc.html

#memoryleak #python #laptrinh #tracemalloc #Shorts

Khai báo AI: không bắt buộc, giữ dòng TTS, trả lời trung thực nếu được hỏi.

## Facebook Reels

**Tiêu đề**  
Có garbage collector mà bộ nhớ vẫn tăng? Memory leak trong Python

**Caption**  
Một ví dụ giả định bằng Python: dict toàn cục lưu hồ sơ người dùng, không ai xoá. Garbage collector chỉ thu hồi object không còn truy cập được, nên cache vẫn giữ 1000 mục sau gc.collect và lên 2000 mục khi thêm người dùng. Giới hạn kích thước bằng lru_cache(maxsize=128) thì cache dừng ở 128 mục. Các số này là tham số của demo. Theo mình, cache nên có giới hạn hoặc cách xoá rõ ràng.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.python.org/3/reference/datamodel.html  
https://docs.python.org/3/library/functools.html

#memoryleak #python #laptrinh #garbagecollector #tracemalloc

Nhãn AI: bật khai báo AI.

## Câu hỏi ghim

**Câu hỏi**: Trong dự án của bạn, cache nào đang có giới hạn hoặc cách xoá rõ ràng, và bạn phát hiện cache không giới hạn bằng cách nào?

**Nội dung ghim**: Đây là ví dụ giả định bằng Python (chạy thử trên Python 3.9.6). Các số 1000, 2000 và 128 là tham số của demo, không phải số liệu thực. Câu "cache nên có giới hạn" là ý kiến của mình, không phải quy tắc có nguồn. Nguồn: Python Language Reference (data model), tài liệu `functools` và `tracemalloc`.

**Lưu ý trả lời comment**:
- Hỏi "nguyên nhân leak phổ biến nhất là gì": không có nguồn để trả lời xếp hạng; nói video chỉ minh hoạ một dạng (object không cần nữa nhưng còn được tham chiếu).
- Hỏi về weakref, `maxsize=None`, listener không gỡ, tham chiếu vòng: video không nói; nếu trả lời thì chỉ dẫn tới tài liệu Python (S3, S4, S2), không tự khẳng định thêm.
- Hỏi số MB hay tốc độ tăng: không có số liệu, demo chỉ so tương đối.
- Hỏi về ngôn ngữ khác (JavaScript, Java…): video là Python. S5 (MDN, hạng B) chỉ là khái niệm chung về GC, không suy sang chi tiết ngôn ngữ khác.
- Hỏi "bộ nhớ tăng có phải leak không": nhắc đó là ý kiến "chưa chắc", tuỳ dữ liệu còn cần hay không.
- Không dẫn comment sang nội dung ngoài nguồn S1, S2, S4 (và S5 ở mức khái niệm).

## Tập tiếp theo

Theo lịch luân phiên (SWE vào thứ Năm, sau đó IT vào thứ Sáu; §9, và theo cách mẫu SWE-12 → IT-12), sau SWE-15 là IT-15, "Deadlock xảy ra khi nào?" (backlog, chặng 2 của IT). [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất) Đối chiếu với `status` các tập IT trước khi chốt, vì thứ tự sản xuất thực tế có thể khác. Ghi chú: IT-19 "Garbage Collection hoạt động thế nào?" là chủ đề liên quan trực tiếp, nên cân nhắc nhắc chéo khi đến tập đó; không hứa tập này trong caption. Tập SWE kế tiếp là SWE-16 "Unit Test và Integration Test".

## Việc con người làm trước khi đăng

1. Nghe lại bản MP4 theo "Danh sách nghe", theo thứ tự: "D I C T" (4,30 và 11,16 s; có nghe kỳ/phản cảm không), "cache", "max size", "garbage collector" (đọc "collecter"), "trace malloc", "L R U cache", "G C dot collect", "leak" ở nhịp 8, "xoá". Nếu cần đổi cách đọc thì render lại và làm delta QA.
2. Nghe nhạc có lấn lời không (nhịp 4, 6, 7, 8), ngắt câu và khoảng im.
3. Xem trên điện thoại theo "Danh sách xem điện thoại": code 30 px (nhịp 2 và 7), chữ dấu chồng Nunito (đặc biệt "vẫn", "chỉ"), nhãn nhịp 6, cảm giác 9 cú whip.
4. Quyết định về minor: khoảng trống nửa dưới (nhịp 1–3, outro), code 30 px, whip. Không minor nào chặn đăng theo QA. Nếu sửa hình thì chạy **delta QA**; nếu đổi lời đọc hoặc chữ trên hình thì chạy thêm **delta fact-check**.
5. Xác nhận **24 fps** chạy đúng trên từng nền tảng (QA ghi chưa xác nhận; đăng nháp/riêng tư để thử trước nếu có thể).
6. Đo dung lượng MP4 và so với giới hạn tải của từng nền tảng (chưa đo, chưa kiểm).
7. Kiểm các link S1, S2, S4 còn mở được (chưa kiểm bằng công cụ web).
8. Chỉ sau khi 1–7 xong, người cập nhật `stage` sang publish-ready (agent này không đổi stage/gate).
9. Bật nhãn AI trên TikTok và Facebook Reels, giữ dòng TTS ở cả ba nền tảng, đăng thủ công, rồi điền link vào `status.yaml`.
