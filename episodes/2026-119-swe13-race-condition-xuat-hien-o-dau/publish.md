# Publish — 2026-119-swe13-race-condition-xuat-hien-o-dau

Bản tiếng Việt · SWE-13 · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và điền link vào `status.yaml` (`published` hiện để trống). Chỉ có bản `vi` (bản tiếng Anh đang tạm dừng).

## Điều kiện đầu vào

- `gates.fact_check: passed` (kể cả "Delta fact-check chữ trên hình" D1–D12 và mục "Áp dụng sau gate"; 0 blocker, 0 major, các minor còn lại D4, D7, D9 là tuỳ chọn) và `gates.qa: passed` (lần 1 failed, **QA delta lần 2 passed**: 0 blocker, 0 major, minor còn mở m5b, m6b, m10, m7). Xem [fact-check](fact-check.md) và [QA](qa.md). Đúng theo `status.yaml` ngày 2026-12-10. Phần "Kết luận" ở giữa `qa.md` là của lần 1 (failed), chỉ lấy kết quả "QA delta lần 2".
- **`stage` vẫn là `production`.** Chưa publish-ready: còn chờ người nghe VO và xem trên điện thoại (xem "Danh sách nghe" và "Danh sách xem điện thoại"). Chỉ khi người đã nghe và xem xong mới được chuyển bước. Agent này không đổi gate hay stage.
- Sửa hình (kể cả m10) thì cần **delta QA** trước khi đăng. Đổi lời đọc hoặc chữ trên hình thì cần **delta fact-check**.
- Giọng Hải Đăng (VieNeu TTS). Thuật ngữ tiếng Anh trên hình: race condition, thread, Lock, GIL, bytecode, UPDATE, PostgreSQL, Read Committed, CWE-362. Lời giải thích bằng tiếng Việt.
- Chưa kiểm link nguồn bằng công cụ web (không có công cụ web ở bước này). Các URL chép nguyên từ `research/sources.md`, truy cập ghi 2026-12-10 theo file đó.
- Tên file trong `exports/` lấy theo danh sách người điều phối cung cấp; agent này **không có công cụ liệt kê thư mục** nên chưa tự `ls`. Đã mở được `exports/poster.jpg` và `exports/subtitles_vi.srt`; MP4 chưa mở/đo (xem "Việc con người làm", mục 7).

## Danh sách nghe (QA chỉ đo số và ASR, chưa ai nghe bằng tai)

Nghe MP4 hiện hành trên loa điện thoại. Mốc đầu nhịp lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (tổng lời 69,2 s; nhịp 1 từ 0,00; nhịp 2 từ 7,98; nhịp 3 từ 19,64; nhịp 4 từ 28,26; nhịp 5 từ 40,64; nhịp 6 từ 48,78; nhịp 7 từ 61,88; outro 66,40–69,20). Vị trí trong nhịp ghi "theo qa.md" là ước lượng của QA, chưa đối chiếu từng từ. `pronunciation.tsv` (ở gốc thư mục tập) còn toàn `ear?` cho các thuật ngữ.

| Thứ tự | Mốc (vo.json) | Cần nghe | Ghi chú từ QA / pronunciation.tsv |
|---|---|---|---|
| **1 (đầu danh sách)** | 28,26 (nhịp 4) và 48,78 (nhịp 6) | **"CWE-362"** (TTS đọc "C W E ba sáu hai") và **"CWE"** (nhịp 6, "như C W E khuyên") | **Mọi biến thể đều FAIL ở en_check ASR** (ASR nghe "CV cap e", "cvcap"). Giữ tách chữ cái "C W E"; người nghe quyết định. Nếu nghe không ra "C W E" thì cần sửa VO, và đổi lời thì cần delta fact-check |
| 2 | 40,64 (nhịp 5; theo qa.md ~43 s) | "thread ing Lock" (`threading.Lock`) | `thread ing Lock` PASS, "threading Lock" FAIL (nghe ra "log"). Nghe có ra "thread-ing lock" tự nhiên không |
| 3 | 48,78 (nhịp 6; theo qa.md ~53–61 s) | "Postgres Q L" (PostgreSQL) | ASR nghe "postersquiller"; "PostgreSQL" viết liền FAIL |
| 4 | 48,78 (nhịp 6) | "read committed" (chữ thường) | "Read Committed" viết hoa FAIL (nghe ra "recommitted") |
| 5 | 48,78 (nhịp 6) | "update" (nhịp 6, 2 lần) | "UPDATE" viết hoa bị đọc từng chữ nên đã đổi chữ thường |
| 6 | 7,98 (nhịp 2; theo qa.md ~16 s) | "G I L" (GIL) | en_check PASS "GIL" và "G I L"; ASR nghe "gil" |
| 7 | 7,98 (nhịp 2; theo qa.md ~19 s) | "bytecode" | en_check PASS |
| 8 | 7,98 (nhịp 2; theo qa.md ~13,5 s) | "i bằng i cộng 1" | ASR nghe "y cộng 1". Kiểm "i" đọc "i" hay "ai". Hình hiện đúng `i = i + 1`; VO đọc bằng tiếng Việt |
| 9 | 19,64 (nhịp 3) và 40,64 (nhịp 5) | A/B đọc "ây" / "bi" | ASR đôi chỗ nghe "a"/"ấy". Nghe có phân biệt rõ A và B không |
| 10 | 19,64 (nhịp 3; theo qa.md ~20 s) và 28,26 (nhịp 4; theo qa.md ~29 s) | "xen kẽ" | ASR nghe "xem kẽ"/"sen kẽ" |
| 11 | 28,26 (nhịp 4, 12,08 s) | Nhịp câu dài ở nhịp 4 (một câu ~12 s, "…đoạn mã cần truy cập độc quyền vào dữ liệu dùng chung, nhưng có khoảng thời gian…") | Ngắt hơi có tự nhiên không; ASR nghe "vào" thành "và" |
| 12 | 28,26 (nhịp 4) | "race condition", và "race" riêng ở nhịp 7 (61,88) | ASR ổn; "race" riêng chưa kiểm |
| 13 | 0,00 (nhịp 1), 19,64 (nhịp 3) | Số "một/không/hai" | Nghe có rõ "một" (kết quả 1) với "hai" không |

Nhạc, foley và khoảng im:

- **Nhạc rút khoảng 27,9–28,7 s** (trước "race condition"): QA đo nhạc −27 dBFS (27,88) rồi −52 … −92 dBFS (28,0–28,7), lên lại −34 ở 28,75; foley tắt 27,13–28,6; VO im 27,75–28,25 và vào lại ở 28,38. Khoảng gần im thật chỉ ~0,3–0,5 s. QA không nghe, **người phải quyết định** có "rút" rõ và tự nhiên không.
- **Nhạc không lấn lời ở 0–8 s** (nhịp 1, hook). QA chỉ có mix tổng −14,1 LUFS, chưa nghe stem nào bằng tai.
- Khớp hình–lời (theo qa.md, lần 1 và delta): tiêu đề "Race condition" hiện đúng lúc VO nói "race" (28,74 s); bộ đếm ra 2 ở 47,8 s khớp "kết quả là 2"; thẻ "Theo mình: một lệnh UPDATE" hiện lúc 58,6 s khớp VO "Theo mình"; dòng "B chờ → kết quả 2 (cùng lịch)" hiện 46,4–49,4 s.

## Danh sách xem điện thoại

Xem trên điện thoại thật, bật giao diện ứng dụng (TikTok, Reels, Shorts):

- **Nút ứng dụng bên phải** so với nhãn B, Pip B và thẻ giá trị: QA đo nhóm đỏ (Pip B, vòng, thẻ B) kết thúc x ≤ 891, tức trong vùng an toàn 180–900, nên ít rủi ro, nhưng vẫn nên liếc.
- **Phụ đề so với thanh dưới** của ứng dụng: phụ đề đáy y 1436 (≤ 1440). Có bị thanh tiêu đề/tên kênh che không.
- **Mặt Pip** (QA m8): ở khung đã xem mắt nhìn thẳng; xem trên điện thoại xem có "lạ" hay cau có ở các đoạn liếc (13 s, 23–25 s) không.
- Nhãn "Bộ đếm" (cao chữ hoa ~26 px, cỡ quy đổi ~36 px) và dòng nhỏ outro ("Giọng đọc tạo bằng TTS (AI)") có đọc được không.
- Bảng bước ở 22–40 s (đã cách phụ đề ~43 px) có còn nhìn dính vào phụ đề không.
- Khoảng trống ~350 px giữa cụm hình và phụ đề ở 0–8 s và 49–72 s (QA m7, chấp nhận): xem có "nhẹ đáy" quá không.

## Minor còn mở của QA (chưa sửa; theo "QA delta lần 2")

| # | Mốc | Nội dung | Ảnh hưởng khi đăng |
|---|---|---|---|
| m5b | 33,6–40,6 s; 51,7–54,5 s | Phụ đề ngắt giữa cụm ("truy cập độc quyền / vào dữ liệu dùng chung", "nhưng có khoảng thời gian / đoạn mã khác chạy cùng lúc"). **"PostgreSQL" đứng một mình ~2,8 s** | Không sai chữ; hơi khó đọc nhịp. Sửa phụ đề burned-in cần delta QA, đổi chữ cần delta fact-check |
| m6b | `storyboard.md` | Storyboard (mục Beat nhịp 4) ghi nhạc "hạ −40 dB ở 27,94–28,69 s" nhưng thực đo nhạc −52 … −92 dBFS. **Cần sửa một dòng** trong storyboard cho khớp số đo | Chỉ là tài liệu, không ảnh hưởng video |
| m10 (mới) | 22,5–25,5 s; 47,5–48,5 s | Thẻ giá trị nghỉ dưới bộ đếm, đáy ~983–985 chạm/đè ~3–5 px lên mép trên bảng bước (978). Thoáng qua, vẫn đọc được. Storyboard chưa khai vị trí nghỉ này | Nên nâng ~10 px hoặc ghi vào storyboard. Nếu sửa hình cần delta QA |
| m7 | 0–8 s, 49–72 s | Khoảng trống ~350 px giữa cụm hình và phụ đề | QA chấp nhận; chủ kênh xem trên điện thoại |

## Thông tin chung

- 72,000 s (video và audio) · 1080×1920 · **24 fps** · H.264 High, yuv420p / AAC LC 48 kHz stereo · −14,1 LUFS · LRA 2,3 · true peak −2,1 dBFS (theo qa.md, QA delta lần 2, bản hiện hành). Lời đọc 69,2 s, outro 66,4–69,2. Dung lượng MP4: chưa đo, xem "Việc con người làm". **24 fps là chuẩn Lemo; `docs/04` ghi "chưa xác nhận với nền tảng"**, người đăng cần xác nhận khi tải lên từng nền tảng.
- File: [Video MP4](exports/swe13-race-condition-xuat-hien-o-dau.vi.mp4) (tên theo danh sách người điều phối cung cấp, chưa tự kiểm bằng `ls`) · [Ảnh bìa](exports/poster.jpg) (đã xem: khung hook, badge "Ví dụ giả định · mô phỏng", "2 luồng, mỗi luồng +1 / Kết quả: 1 hay 2?", bộ đếm 0 và hai Pip A, B; 1080×1920, không phụ đề; theo qa.md là khung ở 5,2 s) · [Phụ đề SRT](exports/subtitles_vi.srt) (28 cue; `captions/` và `exports/` giống hệt nhau theo qa.md). MP4 có sẵn phụ đề; cue 28 (outro) có trong SRT nhưng không burn vì thẻ outro đã có câu đó.
- Phong cách hình: Lemo-Opuscar, style `pip-simulation` (engine tự viết, xem `video/TREATMENT.md`). Font Inter, JetBrains Mono, Fredoka (OFL), three.js (MIT), mẫu nhạc cụ CC0, foley tổng hợp, giọng Hải Đăng; theo `assets/LICENSES.md` (QA xác nhận đủ mục, đã có link FreePats, VSCO2 CE, VCSL), không cần dòng ghi công bổ sung trong caption.
- Khái niệm: race condition là khi kết quả phụ thuộc thứ tự các luồng xen kẽ trên dữ liệu dùng chung. Ví dụ là **mô phỏng giả định, xác định (không ngẫu nhiên)**: hai luồng A, B cùng đọc-cộng-ghi một bộ đếm bắt đầu từ 0. Với lịch xen kẽ A đọc 0, B đọc 0, A ghi 1, B ghi 1 thì kết quả là 1 thay vì 2 (D1: `research/code/demo.py`, `verify.py`, `onscreen_pip.py`, `output.txt`; fact-check chạy lại: serial 2, interleaved 1, interleaved_lock 2). Với cùng lịch có `threading.Lock` (B chờ A xong) kết quả là 2. **Video không nói race xảy ra thường xuyên hay với xác suất nào.**
- Mốc trong video (theo vo.json): 00:00 hook · 00:08 ba bước đọc-cộng-ghi · 00:20 lịch xen kẽ · 00:28 race condition và CWE-362 · 00:41 khoá (Lock) · 00:49 giảm dùng chung dữ liệu và UPDATE · 01:02 race khó bắt, chỉ là mô phỏng · 01:06 outro.
- Chuỗi: chuỗi 210 tập công nghệ, series SWE. Mã tập chỉ để trong phần nội bộ này, **không** đưa vào tiêu đề hay caption.
- **Nhãn AI theo nền tảng** (theo `series/tech-shorts/publish-notes.md`): TikTok **bật** nhãn AI-generated; Facebook Reels **bật** khai báo AI; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ), vẫn giữ dòng TTS và trả lời trung thực nếu mục khai báo hỏi về giọng tổng hợp.
- **Chân mô tả bắt buộc** (nguyên văn, cả ba nền tảng, không biến thể):
  ```
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Đây là tập SWE nên **không** dùng dòng "giả định" của tập EXP. Việc giả định của ví dụ được nói riêng trong caption.
- **Quy tắc cắt ký tự**: nếu nền tảng cắt caption, cắt đoạn diễn giải và bớt nguồn phụ (S3, S4) trước. Luôn giữ ít nhất một link hạng A (S1) và dòng TTS.
- **Hashtag**: không dấu, chữ thường, 5–7 thẻ, `#Shorts` viết hoa. Chưa có hashtag kênh, không tự đặt. Dùng: `#racecondition #laptrinh #python #concurrency #thread` (YouTube thay `#thread` bằng `#Shorts`).
- **Quy tắc nội dung**: số bằng chữ số, khớp phụ đề. Không số liệu hiệu năng hay tần suất, không tên sản phẩm ngoài Python, PostgreSQL đã có trong video, không "nhanh hơn/tốt hơn".
- **Bảng nguồn** (từ `research/sources.md` của tập này; chưa kiểm link bằng công cụ web):

| ID | Hạng | Nguồn | URL |
|---|---|---|---|
| S1 | A | MITRE CWE-362: Concurrent Execution using Shared Resource with Improper Synchronization | https://cwe.mitre.org/data/definitions/362.html |
| S2 | A | Python FAQ · What kinds of global value mutation are thread-safe? | https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe |
| S3 | A | Python docs · threading, Lock objects | https://docs.python.org/3/library/threading.html#lock-objects |
| S4 | A | PostgreSQL docs · 13.2 Transaction Isolation, Read Committed | https://www.postgresql.org/docs/current/transaction-iso.html |
| D1 | A (tự chạy) | Mô phỏng hai luồng đọc-cộng-ghi, Python 3.9.6 | `research/code/demo.py`, `verify.py`, `output.txt` (không phải URL, không đưa vào caption) |
| D2 | A (tự chạy, cục bộ) | `dis` của `c += 1` trên Python 3.9.6 | `research/code/bytecode_py39.txt` (chỉ bằng chứng cục bộ theo phiên bản, **không dùng** trong caption hay video) |

- **Bám fact-check.** Được nói:
  - Hai luồng cùng cộng 1 vào bộ đếm 0 **có thể** cho 1 thay vì 2: đúng cho **một lịch xen kẽ cụ thể** trong mô phỏng (D1). Hook "kết quả 1 hay 2?" được video chứng minh trong mô hình đó.
  - Phép cộng **có thể tách** thành ba bước: đọc, cộng 1, ghi (mô hình, S2 chỉ nói `i = i+1` không nguyên tử).
  - Tài liệu Python liệt kê `i = i + 1` là không nguyên tử dù có GIL; **nói chung** Python chỉ chuyển luồng giữa các lệnh bytecode (S2).
  - Theo CWE-362: đoạn mã cần truy cập độc quyền vào tài nguyên dùng chung, nhưng có khoảng thời gian đoạn mã khác chạy đồng thời và sửa được nó (S1). Giảm thiểu: bớt dùng chung tài nguyên (S1).
  - Khi một luồng đã giữ `threading.Lock`, luồng khác lấy khoá phải chờ đến khi được nhả (S3).
  - PostgreSQL ở mức Read Committed: UPDATE thứ hai **trên cùng một hàng** chờ giao dịch đầu kết thúc (S4).
  - Race có thể khó bắt khi khoảng thời gian hẹp (S1).
  - **KHÔNG được viết**: "`+=` / `counter += 1` không nguyên tử" (nguồn chỉ nói `i = i+1`); race "xảy ra thường xuyên", "hay gặp", hoặc bất kỳ xác suất/tần suất nào; "Python luôn cho kết quả 1" hoặc "chạy là tái hiện được"; "mọi UPDATE đều xếp hàng" hoặc áp PostgreSQL Read Committed sang DB/mức cô lập khác; "gộp một lệnh UPDATE chắc chắn tránh mất cập nhật" như sự thật (S4 chỉ mô tả cơ chế chờ rồi áp lên bản mới); "Lock luôn là cách tốt nhất"; số liệu hiệu năng; sự cố thật hay tên công ty; chi tiết `dis` / bytecode 3.9.6 như khẳng định chung.
- **Hư cấu / OPINION**: ví dụ A, B, bộ đếm 0 và kết quả 1 là **giả định, mô phỏng thứ tự bước**, không phải đo trên hệ thống thật. Chuỗi bộ đếm 0→1→2 ở nhịp 6 là minh hoạ (D1 không mô phỏng DB). Có một OPINION: "Theo mình, nếu làm được, hãy gộp đọc và ghi thành một lệnh UPDATE" (VO 58–61 s và thẻ vàng "Theo mình: một lệnh UPDATE (PostgreSQL, Read Committed)"). Phạm vi ý kiến: PostgreSQL, Read Committed, UPDATE trên cùng một hàng. Không có EXPERIENCE.

## TikTok

**Tiêu đề**  
Race condition xuất hiện ở đâu?

**Caption**  
Hai luồng cùng cộng 1 vào một bộ đếm đang là 0: kết quả có thể là 1 thay vì 2. Đây là ví dụ giả định, mô phỏng một thứ tự bước cho trước, không nói tần suất. Theo CWE-362, race condition là khi đoạn mã cần truy cập độc quyền vào dữ liệu dùng chung, nhưng có khoảng thời gian đoạn mã khác chạy cùng lúc và sửa được nó. Có thể khoá hoặc bớt dùng chung dữ liệu.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://cwe.mitre.org/data/definitions/362.html

#racecondition #laptrinh #python #concurrency #thread

Nhãn AI: bật AI-generated.

## YouTube Shorts

**Tiêu đề** (dưới 100 ký tự)  
Race condition xuất hiện ở đâu?

Biến thể: `Race condition xuất hiện ở đâu? (Đọc-cộng-ghi cho kết quả 1 thay vì 2)`

**Mô tả**  
Ví dụ giả định, mô phỏng theo thứ tự các bước: hai luồng A và B cùng cộng 1 vào một bộ đếm đang là 0. Nếu A đọc 0, B đọc 0, rồi cả hai cùng ghi 1 thì kết quả là 1 chứ không phải 2. Đây là một lịch xen kẽ trong mô phỏng, video không nói race xảy ra thường xuyên hay với xác suất nào. Tài liệu Python liệt kê `i = i + 1` là không nguyên tử dù có GIL. Theo CWE-362, race condition là khi đoạn mã cần truy cập độc quyền vào tài nguyên dùng chung nhưng có khoảng thời gian đoạn mã khác chạy đồng thời và sửa được nó. Cách thứ nhất là khoá: khi một luồng đã giữ `threading.Lock`, luồng khác phải chờ. Cách thứ hai là bớt dùng chung dữ liệu. Theo mình, với PostgreSQL ở mức Read Committed, nếu làm được thì nên gộp đọc và ghi thành một lệnh UPDATE (đây là ý kiến, UPDATE thứ hai trên cùng một hàng chờ UPDATE đầu xong theo tài liệu PostgreSQL). Race có thể khó bắt khi khoảng thời gian hẹp.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://cwe.mitre.org/data/definitions/362.html  
https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe  
https://docs.python.org/3/library/threading.html#lock-objects  
https://www.postgresql.org/docs/current/transaction-iso.html

#racecondition #laptrinh #python #concurrency #Shorts

Khai báo AI: không bắt buộc, giữ dòng TTS, trả lời trung thực nếu được hỏi.

## Facebook Reels

**Tiêu đề**  
Race condition xuất hiện ở đâu? Một ví dụ mô phỏng: 1 thay vì 2

**Caption**  
Ví dụ giả định, mô phỏng: hai luồng cùng cộng 1 vào bộ đếm đang là 0, với một thứ tự xen kẽ cụ thể thì kết quả là 1 thay vì 2. Theo CWE-362, đó là khoảng thời gian mà đoạn mã khác chạy cùng lúc và sửa được dữ liệu dùng chung. Tài liệu Python liệt kê `i = i + 1` là không nguyên tử dù có GIL. Hai cách giảm rủi ro trong video: khoá, hoặc bớt dùng chung dữ liệu. Theo mình, với PostgreSQL ở mức Read Committed, nếu làm được thì nên gộp đọc và ghi thành một lệnh UPDATE.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://cwe.mitre.org/data/definitions/362.html  
https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe

#racecondition #laptrinh #python #concurrency #thread

Nhãn AI: bật khai báo AI.

## Câu hỏi ghim

**Câu hỏi**: Trong code của bạn, chỗ nào nhiều luồng hoặc nhiều request cùng đọc rồi ghi một dữ liệu dùng chung? Bạn bảo vệ bằng khoá, bằng một lệnh UPDATE, hay bằng cách giảm dùng chung dữ liệu?

**Nội dung ghim**: Đây là ví dụ giả định, mô phỏng một thứ tự bước cho trước (kết quả 1 thay vì 2), không đo tần suất hay xác suất. Nguồn: MITRE CWE-362, Python FAQ về thao tác thread-safe, tài liệu `threading.Lock` của Python, tài liệu PostgreSQL về mức Read Committed. Câu gộp thành một lệnh UPDATE là ý kiến ("Theo mình"), trong phạm vi PostgreSQL ở mức Read Committed, UPDATE trên cùng một hàng.

**Lưu ý trả lời comment**:
- Hỏi "`counter += 1` có nguyên tử không": trả lời video không khẳng định về `+=`; tài liệu Python chỉ liệt kê `i = i+1` là không nguyên tử (S2). Không tự khẳng định cho `+=` hay cho phiên bản Python cụ thể.
- Hỏi "bao lâu thì race xảy ra / có hay gặp không": video chỉ mô phỏng một thứ tự, không có tần suất; không đưa số.
- Hỏi "một lệnh UPDATE có luôn tránh mất cập nhật không": đây là ý kiến trong phạm vi PostgreSQL Read Committed, cùng một hàng; DB khác hoặc mức cô lập khác thì xem tài liệu của chúng, đừng suy rộng.
- Không đưa số liệu hiệu năng, không kể sự cố thật hay tên công ty.
- Không dẫn comment sang nội dung ngoài nguồn S1–S4.

## Tập tiếp theo

Theo lịch luân phiên (SWE vào thứ Năm, sau đó IT vào thứ Sáu; §9), sau SWE-13 là IT-13, "Virtual Memory hoạt động thế nào?" (backlog, chặng 2 của IT: hệ điều hành ánh xạ địa chỉ ảo sang bộ nhớ vật lý). [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất) Đối chiếu với `research-library` và `status` các tập IT trước khi chốt, vì tập IT làm kế tiếp trên thực tế có thể khác theo tiến độ sản xuất. Trong mạch SWE, tập kế là SWE-14 "N+1 Query âm thầm làm API chậm".

## Việc con người làm trước khi đăng

1. Nghe lại bản MP4 theo "Danh sách nghe", **bắt đầu từ CWE-362 / CWE** (mọi biến thể đều FAIL ASR; nếu không nghe ra "C W E" thì sửa VO và chạy delta fact-check), rồi "thread ing Lock", "Postgres Q L", "read committed", "update", "G I L", "bytecode", "i bằng i cộng 1", "ây/bi", "xen kẽ", nhịp câu dài ở nhịp 4 (28,26–40,34 s).
2. Nghe nhạc rút ~27,9–28,7 s có tự nhiên không và nhạc không lấn lời 0–8 s.
3. Xem trên điện thoại theo "Danh sách xem điện thoại": nút app bên phải so với B và thẻ giá trị (≤ x 891), phụ đề so với thanh dưới, mặt Pip.
4. Quyết định về minor: **m5b** ("PostgreSQL" đứng một mình ~2,8 s; ngắt cue giữa cụm), **m10** (thẻ giá trị chạm mép bảng bước 3–5 px ở 22,5–25,5 s và 47,5–48,5 s; nâng ~10 px hoặc ghi vào storyboard), **m7** (khoảng trống ~350 px, QA đã chấp nhận). **m6b**: sửa một dòng trong `storyboard.md` (ghi "−40 dB" nhưng thực đo nhạc −52 … −92 dBFS).
5. Nếu sửa hình: chạy **delta QA**. Nếu đổi lời đọc hoặc chữ trên hình: chạy **delta fact-check**. Rồi mới tiếp tục.
6. **Xác nhận 24 fps** được từng nền tảng (TikTok, YouTube Shorts, Facebook Reels) chấp nhận và phát đúng (docs/04 ghi chưa xác nhận).
7. Xác nhận tên file MP4 trong `exports/` (`swe13-race-condition-xuat-hien-o-dau.vi.mp4`) và đo dung lượng; so với giới hạn tải của từng nền tảng (chưa kiểm).
8. Kiểm các link S1, S2, S3, S4 còn mở được (chưa kiểm).
9. Chỉ sau khi 1–8 xong, người cập nhật `stage` sang publish-ready (agent này không đổi stage/gate).
10. Bật nhãn AI trên TikTok và Facebook Reels, giữ dòng TTS ở cả ba nền tảng, đăng thủ công, rồi điền link vào `status.yaml`.
