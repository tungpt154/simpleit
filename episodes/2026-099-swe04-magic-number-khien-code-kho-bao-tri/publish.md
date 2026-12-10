# Publish — 2026-099-swe04-magic-number-khien-code-kho-bao-tri

Bản tiếng Việt · SWE-04 (mã tập chỉ ghi ở đây, không đưa vào tiêu đề hay caption) · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và tự điền liên kết vào `status.yaml` (`published` hiện để trống). Chỉ có bản `vi`.

## Điều kiện đầu vào

- **Gate theo `status.yaml`:** `fact_check: passed`, `qa: passed`. `stage` vẫn là `qa`, chưa chuyển sang `publish-ready`. Tập chỉ chuyển bước khi người nghe xong danh sách bên dưới và xác nhận.
- **Fact-check:** passed, kể cả hai lượt delta on-screen. Xem [fact-check](fact-check.md).
- **QA:** lượt 2 passed có điều kiện (0 blocker, 0 major; 4/4 major của lượt 1 đã đóng). Xem [QA](qa.md). Điều kiện còn mở: người nghe giọng đọc và foley, người xem thử trên điện thoại.
- Giọng đọc Hải Đăng (VieNeu TTS, chạy cục bộ). QA không nghe được bằng tai nên mọi mục nghe dưới đây là việc của con người.

### Danh sách nghe (làm trước khi đăng)

Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (bản hiện hành, tổng 76,28 s, outro 73,48 s) và đối chiếu `pronunciation.tsv`. Trong `vo.json`, mốc là đầu và độ dài của từng nhịp, nên chỉ ghi nhịp để người nghe tìm đúng cụm.

| # | Cụm cần nghe | Nhịp trong `vo.json` | Lý do |
|---|---|---|---|
| 1 | `const` ("Python không có từ khoá const") | nhịp 5, từ 35,44 s | `pronunciation.tsv`: `ear?`. Whisper-en nghe "cons"; âm đúng là /kɒnst/ |
| 2 | `fourteen` ("FOURTEEN tốt hơn / sẽ nói dối") | nhịp 6, từ 44,86 s | `ear?`. Whisper-en nghe ra "14" (đúng nghĩa), cần tai người xác nhận là tiếng Anh "fourteen" |
| 3 | `ruff` ("Ruff mặc định bỏ qua…") | nhịp 8, từ 57,94 s | `ear?`. ASR nghe "rough" hoặc "roof mark" (diff `ruff mặc` / `roof mark`). Cần nghe đúng /rʌf/ |
| 4 | `timedelta` ("không bắt timedelta days 14") | nhịp 8, cuối nhịp | ASR nghe "kim delta" (diff trong `vo.json`); `pronunciation.tsv` ghi pass nhưng cần xác nhận lại bằng tai |
| 5 | `RETURN_WINDOW_DAYS` đọc là "return window days" | nhịp 4 (từ 28,74 s) và nhịp 6 (từ 44,86 s) | Phải đọc tách từ, không đọc nguyên tên |
| 6 | `pep 8` | nhịp 5, từ 35,44 s | `pronunciation.tsv`: biến thể "pep 8" đạt, "PEP 8" và "P E P 8" FAIL. Xác nhận không bị đọc thành chữ cái |
| 7 | `PLR2004` | chỉ hiện trên hình ở nhịp 8, không có trong lời đọc | Không có dòng trong `pronunciation.tsv` vì VO không đọc mã này. Xác nhận lời đọc không lỡ nhắc mã, và mã đọc được trên hình |
| 8 | "window" (ASR nghe "windows") | nhịp 6 | Diff `window` / `windows` trong `vo.json`. Nghe xem có thừa âm "s" |
| 9 | "code" (ASR nghe "cốt") | nhịp 1 ("hai chỗ trong code") và nhịp 7 | Diff `code` / `cốt`. Cần nghe đúng "code" tiếng Anh |
| 10 | Quãng im lặng 26,6–28,3 s | cuối nhịp 3, ngay trước nhịp 4 | Mốc theo `qa.md` lượt 2 (im lặng #1). Nghe xem quãng nghỉ có tự nhiên, không bị đứt tiếng |
| 11 | Foley gõ terminal | các cảnh terminal (nhịp 3, 4, 5, 7) | Foley đổi sau lượt 1 nên QA chưa nghe được. Nghe xem tiếng gõ không đè từ khoá |
| 12 | Wipe 6,6 s | cảnh chuyển nhịp 1 sang nhịp 2 | Mốc theo `qa.md`: pixel wipe 6,6–7,2 s. Nghe tiếng wipe không đè lời |

Ngoài ra nghe cách đọc "không, một và âm một" (nhịp 8), "mười lăm tháng mười hai" (nhịp 3) và các số khác khớp với phụ đề. Các mốc 26,6–28,3 s và 6,6 s lấy từ `qa.md`, chưa tự đo lại; nếu nghe thấy lệch, lấy mốc theo bản MP4.

Ghi chú lệch tài liệu: `qa.md` mô tả file xuất là `exports/swe04-magic-number-khien-code-kho-bao-tri.vi.mp4`, còn tập 097 và 098 dùng tên `…vi.all.mp4`. Cả hai tên đều có trong `exports/`. Xem mục "Việc con người làm" để chọn đúng file đăng.

## Thông tin chung

- **MP4 đã kiểm trong QA:** `exports/swe04-magic-number-khien-code-kho-bao-tri.vi.mp4`. Trong `exports/` còn `2026-099-swe04-magic-number-khien-code-kho-bao-tri.vi.all.mp4`. Chưa đo, chưa đối chiếu hash hai file này với nhau; người đăng cần xác nhận file nào là bản cuối (số đo dưới đây thuộc file QA kiểm).
- **Thông số (theo qa.md lượt 2):** 77,83 s (video 77,77 s) · 1080×1920 · 30 fps CFR · H.264 High yuv420p · AAC LC 48 kHz stereo · −14,1 LUFS · LRA 2,0 LU · true peak −2,3 dBTP. Stem: nhạc −32,3 LUFS, foley −29,3 LUFS, nhạc thấp hơn lời khoảng 14 LU.
- **Ảnh bìa:** `exports/poster.jpg` (1080×1920; hình hiện pill "Đổi trả 14 → 30 ngày", tiêu đề "Ví dụ giả định", code và nhãn "✗ sót").
- **Phụ đề rời:** `captions/subtitles_vi.srt` (32 cue, khớp `vo.json` theo qa.md). Bản MP4 đã gắn phụ đề.
- **Tập:** SWE-04, tập 4/30 của series SWE (chặng 1). Khái niệm: magic number là số trần mà người đọc phải đoán nghĩa; đặt tên một lần để khi giá trị đổi chỉ sửa một chỗ.
- **Ví dụ giả định:** cửa hàng đổi chính sách đổi trả từ 14 lên 30 ngày, code còn sót một chỗ `days=14`. Ngày dùng trong demo (mua 2026-12-01, hôm nay 2026-12-20) là số giả định, chạy trên Python 3.9.6 (D1, D2). Hình `FOURTEEN = 30` chỉ là minh hoạ, không phải code của demo.
- **Nhãn AI:** tập dùng giọng TTS (Hải Đăng), hoạt hình đồ hoạ tự vẽ, không có người thật. Theo `series/tech-shorts/publish-notes.md`:
  - TikTok: **bật** nhãn nội dung AI-generated. [TikTok Help](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content)
  - Facebook Reels: **bật** khai báo AI. [Meta](https://about.fb.com/news/2026/02/meta-prepares-for-2026-us-midterms/)
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ; vẫn giữ dòng TTS trong mô tả và trả lời trung thực ở mục AI use nếu được hỏi. [YouTube Help](https://support.google.com/youtube/answer/14328491)
  - Các link trợ giúp nền tảng chép từ publish.md của tập 097 và 098, chưa kiểm lại trong lượt này.
- **Chân mô tả bắt buộc (nguyên văn, cả ba nền tảng):**
  ```
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Không dùng dòng "làng hư cấu" của Đình Sinh. Không phải tập EXP nên không có dòng tình huống giả định kiểu EXP; ví dụ giả định của tập này được nêu thẳng trong caption.
- **Ghi công bắt buộc (CC BY 4.0), đặt trong mô tả cả ba nền tảng:**
  ```
  Trống: "MuldjordKit" của Lars Muldjord (drumgizmo.org), bản FreePats, giấy phép CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Đã chuyển cao độ và âm lượng khi phối.
  ```
  Theo `video/CREDITS` và `assets/LICENSES.md`. Mẫu FreePats và VCSL là CC0 và font Inter, JetBrains Mono là OFL, không bắt buộc ghi công trong mô tả. Dòng ghi công này không được bị cắt khi rút caption (xem quy tắc cắt).
- **Quy tắc cắt ký tự:** cắt đoạn diễn giải và bớt nguồn phụ trước. Luôn giữ ít nhất một link hạng A, dòng chân mô tả TTS và dòng ghi công CC BY 4.0. Giới hạn ký tự từng nền tảng chưa kiểm lại trong lượt này; bản dưới đây ngắn hơn các giới hạn thường gặp nhưng người đăng cần xem khi dán.
- **Hashtag:** không dấu, chữ thường, 5–7 thẻ; `#Shorts` viết hoa. Chưa có hashtag kênh vì tên kênh chưa chốt, không tự đặt.
- **Quy tắc:** số viết bằng chữ số; không đưa mã tập vào tiêu đề hay caption; không nêu tên sản phẩm thương mại hay số liệu hiệu năng (video không có).
- **Nguồn** (chỉ lấy từ `research/sources.md` của tập này; chưa kiểm link bằng công cụ web trong lượt này, trạng thái "truy cập 2026-12-07" là của researcher/fact-checker):

| ID | Hạng | Nội dung | URL |
|---|---|---|---|
| S1 | A | PEP 8, quy ước đặt tên hằng | https://peps.python.org/pep-0008/ |
| S2 | A | Python docs, `typing.Final` | https://docs.python.org/3/library/typing.html |
| S3 | A | Fowler, Refactoring catalog, Replace Magic Literal | https://refactoring.com/catalog/replaceMagicLiteral.html |
| S4 | A | Ruff, `magic-value-comparison` (PLR2004) | https://docs.astral.sh/ruff/rules/magic-value-comparison/ |

  Nguồn phụ (S5 Ruff settings, S6 và S7 Pylint) không đưa vào caption. S3 không được nêu trong lời đọc nên không bắt buộc đưa vào caption; dùng nếu còn chỗ.
- **Bám fact-check. Được viết:**
  - Số trần như `14` nằm rải nhiều chỗ khiến đổi chính sách dễ sót; đặt tên một lần thì chỉ sửa một chỗ (ví dụ giả định, D1).
  - Python không có từ khoá `const`; tên viết hoa là quy ước theo PEP 8 (S1).
  - `Final` của `typing` chỉ để trình kiểm tra kiểu báo lỗi, không kiểm tra lúc chạy; thử trên Python 3.9.6 vẫn gán lại được (S2, D2).
  - Rule PLR2004 của ruff xét giá trị cứng trong phép so sánh, mặc định bỏ qua 0, 1, -1; chạy được khi bật rule này (S4).
- **Bám fact-check. KHÔNG được viết:**
  - Không viết "ruff mặc định bắt magic number" hay "ruff bắt mọi số". PLR2004 không nằm trong bộ rule bật sẵn của ruff (fact-check m1); luôn nói "khi bật rule PLR2004".
  - Không viết "ruff không bắt `timedelta(days=14)` nghĩa là code đó an toàn"; đó là phạm vi của rule.
  - Không nói "Python không có hằng số" tuyệt đối; chỉ nói không có từ khoá `const`.
  - Không nêu thông báo lỗi của mypy hay pyright (chưa chạy).
  - Không trích "định nghĩa" của Fowler; trang S3 chỉ có ví dụ trước/sau.
  - Không nói đặt tên đảm bảo giá trị đúng; video nói ngược lại (`= 3` vẫn chạy).
  - Không nói mọi số đều phải đặt tên; video nói không cần đặt tên mọi số.
  - Không nói hai chỗ cùng số 14 luôn gộp một hằng (không có nguồn, ngoài script).
- **Phần hư cấu / OPINION:** ví dụ cửa hàng, ngày mua và ngày hôm nay là giả định. Nhịp 6 ("tên nên nói lý do nghiệp vụ", "FOURTEEN sẽ nói dối" khi giá trị đổi) và nhịp 7, 9 là OPINION, đã đánh dấu "Theo mình" trong lời đọc và chip "Quan điểm" trên hình. Caption nào nêu ý này phải mở bằng "Theo mình".

## TikTok

**Tiêu đề**  
Vì sao số 14 trong code khiến đổi chính sách dễ sót?

**Caption**  
Đổi hạn đổi trả từ 14 lên 30 ngày, sửa 2 chỗ nhưng sót 1 chỗ. Trong ví dụ giả định này, một con số trần ở 3 nơi làm hệ thống vừa cho đổi trả vừa báo hạn đã qua. Theo mình, số nào người đọc phải đoán nghĩa thì nên đặt tên.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

Trống: "MuldjordKit" của Lars Muldjord (drumgizmo.org), bản FreePats, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Đã chuyển cao độ và âm lượng khi phối.

https://docs.astral.sh/ruff/rules/magic-value-comparison/

#python #laptrinh #cleancode #magicnumber #softwareengineering

Bật nhãn nội dung AI-generated khi đăng.

## YouTube Shorts

**Tiêu đề**  
Magic number khiến code khó bảo trì ra sao?

Biến thể: Magic number khiến code khó bảo trì ra sao? (Python)

**Mô tả**  
Một ví dụ Python giả định: cửa hàng đổi hạn đổi trả từ 14 lên 30 ngày, sửa 2 chỗ nhưng sót 1 chỗ nên hàm kiểm tra và hạn đổi trả cho hai kết quả trái nhau. Video cho thấy cách đặt tên `RETURN_WINDOW_DAYS` để chỉ sửa một nơi, vì sao Python không có từ khoá `const` (tên viết hoa là quy ước theo PEP 8, `typing.Final` chỉ để trình kiểm tra kiểu và không chặn gán lại lúc chạy), và rule PLR2004 của ruff khi bật chỉ xét số trong phép so sánh, mặc định bỏ qua 0, 1 và -1. Phần "tên nên nói lý do nghiệp vụ" là quan điểm của mình, không phải quy định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

Trống: "MuldjordKit" của Lars Muldjord (drumgizmo.org), bản FreePats, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Đã chuyển cao độ và âm lượng khi phối.

Nguồn:  
https://peps.python.org/pep-0008/  
https://docs.python.org/3/library/typing.html  
https://docs.astral.sh/ruff/rules/magic-value-comparison/

#python #laptrinh #cleancode #magicnumber #Shorts

Mục AI use khi tải: trả lời trung thực (giọng TTS, hình hoạt hình tự vẽ).

## Facebook Reels

**Tiêu đề**  
Số 14 nằm ở 3 chỗ, sửa sót 1 chỗ: chuyện gì xảy ra?

**Caption**  
Cửa hàng đổi hạn đổi trả từ 14 lên 30 ngày. Trong ví dụ Python giả định này, 2 chỗ đã sửa, 1 chỗ vẫn còn `days=14`: hàm cho phép đổi trả, thông báo ghi 30 ngày, nhưng hạn đổi trả lại là ngày đã qua. Đặt tên một lần (`RETURN_WINDOW_DAYS`) thì chỉ cần sửa một nơi. Python không có từ khoá `const`; tên viết hoa là quy ước theo PEP 8. Theo mình, tên nên nói lý do nghiệp vụ, và không cần đặt tên mọi số: ruff khi bật PLR2004 mặc định bỏ qua 0, 1 và -1.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

Trống: "MuldjordKit" của Lars Muldjord (drumgizmo.org), bản FreePats, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Đã chuyển cao độ và âm lượng khi phối.

https://peps.python.org/pep-0008/  
https://docs.astral.sh/ruff/rules/magic-value-comparison/

#python #laptrinh #cleancode #magicnumber #softwareengineering

Bật khai báo nội dung AI khi đăng.

## Bình luận ghim

**Câu hỏi:** Trong dự án của bạn, con số trần nào đang nằm ở nhiều chỗ mà không ai nhớ nghĩa của nó? Bạn sẽ đặt tên là gì, và tên đó nói lý do nghiệp vụ hay chỉ nói giá trị?

**Nội dung ghim gợi ý:** "Ví dụ trong video là giả định. Theo mình, tên nên nói lý do nghiệp vụ, nhưng đó là quan điểm, không phải quy định. Bạn thấy trường hợp nào số trần lại dễ đọc hơn hằng số?"

**Lưu ý khi trả lời comment:**
- Nhắc đúng phạm vi: ruff chỉ cờ số trong phép so sánh khi bật PLR2004; không nói "ruff bắt mọi magic number".
- Nếu ai hỏi về `Final`: chỉ nói trình kiểm tra kiểu báo lỗi, runtime không kiểm tra (S2). Video chưa chạy mypy hay pyright nên không trích thông báo lỗi.
- Nếu ai hỏi "hai chỗ cùng số 14 có luôn gộp một hằng không": trả lời nên xét ý nghĩa từng chỗ. Đây là suy luận, không có nguồn, nói rõ khi trả lời.
- Không đưa tên công ty, khách hàng hay dự án cụ thể vào câu trả lời.

## Tập tiếp theo

Theo lịch luân phiên (§9), sau SWE là IT. Theo thứ tự đã dùng ở tập 097 (IT-02) và 098 (IT-03), tập kế là IT-04, "TCP và UDP khác nhau thế nào?" (So sánh cơ chế đảm bảo truyền dữ liệu và chi phí giao thức). [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất). Cần người điều phối xác nhận vì `status.yaml` của 098 chưa cho biết tập IT-03 đã sản xuất xong chưa. Trong series SWE, tập kế tiếp là SWE-05, "Vì sao function 200 dòng khó bảo trì?".

## Việc con người làm trước khi đăng

1. Nghe toàn bộ MP4 ở tốc độ bình thường theo danh sách 12 mục ở trên, đối chiếu với phụ đề. Nếu có mục không đạt, báo lại để sửa VO hoặc foley; không đăng khi chưa xong. Sau đó mới chuyển `stage` sang `publish-ready`.
2. Xác nhận file đăng: `exports/swe04-magic-number-khien-code-kho-bao-tri.vi.mp4` (file QA đã kiểm) hay `…vi.all.mp4`. Nếu dùng file khác, đo lại thông số rồi mới tin các số ở mục Thông tin chung.
3. Xem thử trên điện thoại thật: cỡ chữ code là 28 px, thấp hơn mức 36 px của `docs/04-platform-specs.md`. QA chấp nhận có điều kiện vì chữ thực tế sau zoom cao khoảng 30–40 px; cần người xác nhận đọc được, hoặc ghi ngoại lệ vào docs/04. Video 30 fps đúng spec chung, không phải lỗi.
4. Xem trước trên từng ứng dụng để kiểm tra phụ đề (đáy y 1440) và nút giao diện không che chữ.
5. Minor còn mở của QA (không chặn đăng): N1, nhãn "nói dối" tương phản thấp khoảng 0,3 s ở khoảng 50,8–51,1 s; N2, mascot chạm nhẹ hàng hồng ở khoảng 50,25–50,75 s; N3, nửa dưới cửa sổ nhịp 8 thưa ở khoảng 62–66 s; m4, pill chương mờ khoảng 0,3–0,5 s quanh 13 s. Các mốc lấy từ `qa.md`, chưa đo lại trong lượt này.
6. Minor còn mở của fact-check: e1 (`research/code/onscreen_output.txt` còn dòng cũ `o + timedelta(days=14)`, chỉ là tệp output lưu, không ảnh hưởng video) và e2 ("ruff không cờ" đọc riêng có thể bị hiểu là "ổn"; lời đọc đã bù, giữ nguyên).
7. Dán caption từng nền tảng, giữ chân mô tả TTS, dòng ghi công CC BY 4.0 và nhãn AI theo nền tảng. Kiểm các link nguồn bằng tay.
8. Đăng thủ công, rồi điền liên kết vào `status.yaml`. Agent không đăng bài và không dùng credentials.
