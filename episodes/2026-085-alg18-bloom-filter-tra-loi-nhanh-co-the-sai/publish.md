# Publish — 2026-085-alg18-bloom-filter-tra-loi-nhanh-co-the-sai

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Lượt đầu passed (0 blocker, 0 major, 6 minor, 2 nit; delta sau gate áp m1 đến m6 và n2). Delta chữ trên hình lần 1, lần 2, **lần 3 (2026-12-06, sau khi rút gọn hai thẻ nguồn nhịp 7)**: passed, 0 blocker, 0 major, 0 minor, 1 nit mở (n9 và n10 trong bảng lần 3, xem "Minor và việc còn mở").
- QA: **passed** theo `status.yaml` và `qa.md` **lần 4 (delta, VO render lại sau khi đổi giọng đọc, 2026-12-07): PASSED có điều kiện**, không còn major/blocker mới. Điều kiện còn nguyên là phải có người nghe VO (xem checklist nghe tai). Điều kiện lần 3 (delta fact-check cho chữ hai thẻ nhịp 7) đã thoả vì `fact-check.md` lần 3 PASS; chữ phụ đề khớp từng từ với `vo.json` (qa.md lần 4), nhưng `fact-check.md` chưa có mục riêng cho bản dựng lại ngày 2026-12-07. Lịch sử: lần 1 failed (3 major M1 đến M3), lần 2 failed (còn M1 tốc độ đọc thẻ nhịp 7), lần 3 hết major, lần 4 passed có điều kiện. **Dòng đầu `qa.md` vẫn ghi "VERDICT LẦN 2: FAILED"** (là lịch sử; verdict hiện hành nằm ở mục "QA LẦN 4" cuối file). 3 mục minor còn mở: m10, m11 và nit (xem bên dưới). **Chưa ai nghe VO bản render lại ngày 2026-12-07**: QA chỉ kiểm âm thanh bằng số đo và không có ASR độc lập ngoài `asr_diffs`; mọi mục `pronunciation.tsv` vẫn `ear?` (file ghi "Chưa nghe thử").
- `stage` trong `status.yaml` hiện là `qa`. `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa` (chưa chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (30 fps, khác ngoại lệ 24 fps của series Lemo; bitrate sẽ bị nền tảng nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng dùng lại câu chữ của script và chữ trên hình đã qua fact-check (kèm delta) và `research/code/output.txt`; các chi tiết đưa thêm từ `fact-check.md` lần 3 (Bigtable locality group, Cassandra prerelease/3 lần bộ nhớ, LCS) đều là chi tiết fact-checker đã đối chiếu nguồn. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp + outro; `total` 77,56 s; `gap` 0,3 s; bản VO render lại 2026-12-07). Cột "planned" và ước lượng 82 s của script không dùng: đo thật 77,56 s nên không phải áp "Thứ tự cắt".

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 23 mục, **tất cả `ear?`** (bao gồm mục `0.1`, `0.01` ghi "chỉ trên hình, nếu đọc": VO không đọc hai số này). Cột ASR lấy từ `asr_diffs` trong `vo.json` bản mới (Whisper chạy trên lời đọc riêng; cột ASR của bản VO cũ đã lỗi thời và được thay): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Hai thuật ngữ đổi cách đọc theo yêu cầu 2026-12-07 là "false positive" và "big table" (Bigtable), đọc tiếng Anh. Nghe liền 0,00 đến 77,56 s (phim dài 78,767 s theo qa.md lần 4, đuôi hình giữ khung cuối; cụm phụ đề cuối kết thúc 78,16 s theo srt), rồi xem lại một lượt tắt tiếng.

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–9,68 · 2 = 9,98–13,42 · 3 = 13,72–20,84 · 4 = 21,14–27,78 · 5 = 28,08–40,72 · 6 = 41,02–54,14 · 7 = 54,44–60,28 · 8 = 60,58–68,50 · 9 = 68,80–74,16 · outro = 74,76–77,56.

- [ ] **Nhịp 1, 0,00–9,68 s: hook. Ưu tiên.** "blum phin-tờ" (Bloom filter; ASR bản mới nghe "blomfint"), "mảng" (ASR lệch "mạng": nghe có thành "mạng bit" không), "chỉ sai theo một hướng, khi ta chỉ thêm phần tử" (vế sau là rào của hook, không được nuốt), "Tên trong video là ví dụ giả định." (nhãn giả định của cả tập, phải nghe rõ). Phụ đề cụm 1 đến 5 (0,00–9,94 s, theo bản lần 3) khớp lời; qa.md lần 4 xác nhận toàn bộ chữ srt khớp `vo.json`.
- [ ] **Nhịp 2, 9,98–13,42 s.** Không lệch ASR. Nghe "chắc chắn không có" và "hoặc có thể có" tách rõ, vì đây là hai câu trả lời của cả tập.
- [ ] **Nhịp 3, 13,72–20,84 s. Ưu tiên.** "em bit" (m bit; ASR bản mới vẫn nghe "mảng em bit" thành "mả mp", lệch nhiều), "ca" (k; "ca lần", "ca bit", "ca bằng ba"), "mười sáu bit", "bình" (binh), "an". Nghe "một mảng em bit toàn không" và "ca bằng ba" có hiểu là m và k không; nếu không thì đổi `tts` trong `pronunciation.tsv` rồi tạo lại nhịp.
- [ ] **Nhịp 4, 21,14–27,78 s.** Không lệch ASR (bản mới). "dũng" (dung), "ca bit bằng một", "một bit bằng không". Nghe "chữ dũng" và "chữ an" phân biệt rõ (hai tên giả định).
- [ ] **Nhịp 5, 28,08–40,72 s. Ưu tiên.** **"false positive" đọc tiếng Anh** (đổi theo yêu cầu 2026-12-07; `tts_text` giữ nguyên chữ "false positive"; qa.md lần 4: VO nói cụm này khoảng 35,3–35,9 s, chip hình "= false positive" hiện trước ~1 s cùng phụ đề "ta nhận \"có thể có\" sai:" lúc 33,24 s, chấp nhận), "sai" (ASR "xai"), "sót" (ASR "sort"), "xoá" (ASR "gióa"). Nghe có ra đúng "false positive" không. Nghe **"nên không bị bỏ sót, miễn là không xoá bit"** rõ: "miễn là không xoá bit" là điều kiện của cả tập, không được nuốt. Nghe "có thể có" trong ngoặc kép là câu trả lời sai chứ không phải câu trả lời đúng.
- [ ] **Nhịp 6, 41,02–54,14 s. Ưu tiên.** "một nghìn phần tử", "mười lăm phần trăm" (15%), "hai phẩy ba phần trăm" (2.3%), "không phẩy không năm phần trăm" (0.05%), "xấp xỉ" (ASR lệch "sub c"), "sai" (ASR lệch "xa"). Nghe "khoảng" không bị nuốt ở cả ba tỉ lệ; nghe "vốn chỉ là xấp xỉ" rõ (hedge của công thức). Hình: bốn hàng đĩa; qa.md lần 4: khung 50 s phụ đề "16 bit khoảng 0.05%." khớp VO.
- [ ] **Nhịp 7, 54,44–60,28 s. Ưu tiên.** **"big table"** (Bigtable, đọc tiếng Anh theo yêu cầu 2026-12-07; ASR nghe "bigtable", đúng) và "ét ét tây-bồ" (SSTable; ASR nghe "ss table", lệch). Nghe có ra "Bigtable" và "SSTable" không; nếu không thì đổi `tts` (có thể giữ nguyên chữ) và tạo lại nhịp. Nghe "có thể dùng nó" và "có thể chứa dữ liệu" (hai chữ "có thể" là rào, không được nuốt). **Hình: hai thẻ nguồn hiện cùng lúc (qa.md lần 4: Bigtable đủ chữ từ ≤ 55,3 s, Cassandra đủ chữ khoảng 55,8 s, cả hai còn tới ~60,3 s; VO nhịp này không đọc thẻ Cassandra).**
- [ ] **Nhịp 8, 60,58–68,50 s. Ưu tiên.** "blum phin-tờ" (ASR "blumfinter"), "cao-ting blum phin-tờ" (counting Bloom filter; ASR nghe "tinh blumfinter"), "liệt kê" (ASR lệch "liệt" thành "được"), "không" (số 0 trong "đặt bit về không"). Nghe "không liệt kê được" và "cần counting Bloom filter" rõ; nghe "đặt bit về không" không bị đọc thành "đặt bit về" trơn. Hình: khung "phép đo riêng" với số 2 hiện đủ ở khung 65,6 s (qa.md lần 4).
- [ ] **Nhịp 9, 68,80–74,16 s.** Không lệch ASR. Nghe "Có thể có thì vẫn phải kiểm tra ở nguồn thật" rõ (không được cắt "vẫn phải"). qa.md lần 4: thẻ vàng "có thể có" lúc ~72 s có chữ muộn khoảng 0,5–1 s so với lời (chưa đo chính xác), minor chấp nhận.
- [ ] **Outro, 74,76–77,56 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro.
- [ ] **Ba khoảng lặng** (qa.md lần 4, silencedetect −45 dB, ≥ 0,25 s, đo trên mp4 mới; khớp báo cáo dựng 32,86–33,16 · 51,04–51,48 · 71,62–72,04 s): 32,906–33,160 · 51,095–51,477 · 71,677–72,040 s, dài 0,25–0,38 s. Theo `vo.json` ba mốc này nằm *giữa* nhịp 5, 6 và 9, không trùng khe 0,3 s giữa các nhịp (9,68–9,98 · 13,42–13,72 · 20,84–21,14 · 27,78–28,08 · 40,72–41,02 · 54,14–54,44 · 60,28–60,58 · 68,50–68,80 · 74,16–74,76), tức là chỗ ngắt giữa câu trong nhịp. Nghe có tự nhiên hay thành chỗ "treo" không.
- [ ] **Giọng ở "ca bằng ba"** (qa.md "cần người nghe") và các chữ cái đơn (em, ca): nghe có bị đọc nhanh hoặc lẫn không.
- [ ] **Nhạc/foley không lấn lời** (chỉ kiểm bằng số đo; chưa ai tách lớp nghe): nghe ở nhịp 1, nhịp 6 (nhiều số), nhịp 7. Tiếng glockenspiel/foley không chói (qa.md lần 4 ghi đây vẫn là điều kiện nghe cho người, không chặn gate).
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv` chưa nêu riêng ("1000", "16 bit", "database", "0", "1", "4", "8"): đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`. Mục `database` có trong từ điển nhưng VO hiện hành (`tts_text` bản 2026-12-07) không còn chữ "database" (chỉ có ở danh sách nhắc trong script).

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor và việc còn mở (không chặn, từ qa.md lần 4 và fact-check.md lần 3)

Chủ kênh quyết định có sửa hay chấp nhận. Sửa chữ trên hình thì phải dựng lại, QA lại các khung bị ảnh hưởng và (nếu đổi nghĩa) fact-check delta.

- [ ] **m10, nhịp 7, ~55,3–60,3 s (thẻ nguồn):** hai thẻ (tổng 111 ký tự) đủ chữ khoảng 4,5 s, ≈ 22–24 ký tự/s, trên mức tham chiếu 17 ký tự/s (nhanh ~1,3–1,4 lần). Mỗi thẻ riêng ≈ 10–13 ký tự/s; VO nhịp 7 lặp ý Bigtable; thẻ Cassandra không đọc thành lời. qa.md chấp nhận như minor. **Ngoại lệ (e) trong storyboard do agent dựng tự ghi; CHỦ KÊNH CHƯA DUYỆT ngoại lệ này (không có văn bản xác nhận ở đâu, kể cả `qa.md`, `storyboard.md`).** QA chỉ chấp nhận như minor; chủ kênh cần quyết. Nếu muốn sạch hẳn: kéo hai thẻ ở lại thêm ~1 s (VO nhịp 7 kết thúc 60,28 s theo `vo.json` bản mới; thẻ còn tới ~60,3 s theo qa.md lần 4).
- [ ] **m11, nhịp 7 (thẻ Cassandra):** "LCS" trên hình chưa được giải nghĩa. Caption YouTube bên dưới ghi LCS = LeveledCompactionStrategy. Nếu sửa hình: viết đủ hoặc thêm chú thích; cần delta fact-check nếu đổi chữ.
- [ ] **n9 (nit, fact-check lần 3, thẻ Bigtable):** thẻ "Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa" mất rào "ở một số ứng dụng". Đã đi cùng "tuỳ chọn" và VO dùng "có thể" nên không vượt nguồn. **Caption đã giữ rào "ở một số ứng dụng" và "theo locality group"** để bù.
- [ ] **n10 (nit, fact-check lần 3, thẻ Cassandra):** thẻ bỏ "prerelease" và câu "0.01 cần khoảng 3 lần bộ nhớ so với 0.1". Chi tiết đã đưa vào mô tả YouTube (mục Nguồn và ghi chú), kèm nhãn "số trong tài liệu, không phải quy luật chung".
- [ ] **Script lệch chữ trên hình (không chặn, cần scriptwriter đồng bộ):** `script.vi.md` dòng 28 (bảng nhịp 7) và dòng 79 đến 80 (ghi chú fact-check Cassandra) vẫn mô tả thẻ cũ (có "Google, OSDI 2006, locality group", "prerelease", "3 lần bộ nhớ"); ngoài ra tiêu đề file script, ghi chú chọn style (`security-xray`, thực tế `bauhaus-shapes`), ghi chú số liệu (dòng 76 còn "0.04%" trong khi VO và hình là 0.05% / 0.045%) và số từ 268 chưa cập nhật. Caption ở đây bám **chữ trên hình và `fact-check.md` lần 3**, không bám các đoạn script cũ này.
- [ ] **Ghi nhận khác từ qa.md:** chuyển cảnh lưỡi quét ngang 0,45 s ở các điểm ~10, 13,5, 16,5, 21, 41, 54,5, 65, 68,5–69,5, 74,5 s (bbox tạm lệch tâm, không phải lỗi tĩnh); qa.md lần 4 chưa xem từng khung 0,1 s quanh mọi điểm chuyển cảnh mới dịch −0,08…−0,24 s (chỉ 10,2; 39,5; 55,3; 60,3; 72,0 s ở khổ đủ lớn); lần 4 còn ghi một dải chữ mờ đang quét ở ~39,5 s (animation 1–2 khung, minor) và `check_layout` còn 1 mục tight (nhãn giả định hai dòng `as1`/`as2`, gap 12 px, 0–9,55 s, đúng ngưỡng, chấp nhận); chữ nhãn nhỏ (nhãn "Dữ liệu minh hoạ là giả định" cuối ~28–30 px theo lần 4; nhãn TTS) sát ngưỡng 30 px; thẻ phụ đề ngắn nhất 1,42 s; `assets/LICENSES.md` còn một dòng mẫu trống đầu bảng; bảng nhịp 6 căn trái trong khung đối xứng (ngoại lệ (a)); đĩa 16 bit ~6 px (ngoại lệ (d)).
- [ ] **30 fps** (khác ngoại lệ 24 fps của series Lemo; STYLE.md của `bauhaus-shapes` ghi 30; docs/04 ghi 24 fps của Lemo "chưa xác nhận từng nền tảng"): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ nhỏ nhất ~30 px và hai thẻ nguồn nhịp 7.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-18, tập 18/30 của series ALG (chặng 2). Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: Bloom filter = mảng m bit + k phép băm; chỉ có hai câu trả lời "chắc chắn không có" / "có thể có"; có false positive, **không có false negative khi không xoá bit**; đổi bộ nhớ lấy độ chính xác; xoá bằng cách đặt bit về 0 làm hỏng bộ lọc (counting Bloom filter là biến thể cho phép xoá). **Mọi tên (an, binh, chi, dung, user0…) và số liệu là ví dụ GIẢ ĐỊNH hoặc kết quả đo từ code chạy thật trên dữ liệu giả định** (n = 1000 phần tử `user0..user999`, 100000 truy vấn `guest0..guest99999`, SHA-256 có salt, Python 3.9.6) trong `research/code/bloom_demo.py` và `output.txt`; **không phải benchmark tốc độ hay đo trên hệ thống thật**.
- **File:** `exports/alg18-bloom-filter-tra-loi-nhanh-co-the-sai.vi.mp4` (tên theo qa.md; không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04, và còn chữ "nhanh" trong tên file, xem mục tiêu đề; publisher-prep chưa mở thư mục `exports/` để liệt kê và **chưa tính md5**). Số đo theo qa.md lần 4 (ffprobe + ebur128 trên mp4 render lại, mtime 2026-12-07 01:19): h264 yuv420p 1080×1920, **30 fps**, AAC, video **78,767 s** (audio 78,70 s; ≤ 100 s), loudness **−14,1 LUFS**, LRA **2,1 LU**, true peak **−2,3 dBTP** (≤ −1,5 đạt). AAC 48 kHz stereo theo qa.md lần 2 (chưa đo lại ở lần 4). Bitrate chưa có số trong qa.md; không suy từ tập khác.
- **SRT:** `exports/subtitles_vi.srt` (33 cụm kể cả câu outro; đã đọc và tính lại từ file: 33 cụm, mỗi cụm ≤ 2 dòng, ≤ 54 ký tự mỗi cụm, 1,42–3,40 s, cụm cuối 74,76–78,16 s; qa.md lần 4: 33 cụm = `video/out/cues.json`, chữ srt khớp từng từ với `vo.json`). Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số, **dùng dấu chấm thập phân như trên phụ đề** ("2.3%", "0.05%"); caption bên dưới giữ cùng cách viết để khớp hình.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Be Vietnam Pro, JetBrains Mono (OFL), sample CC0, foley tự tạo: `assets/LICENSES.md`, qa.md kết luận đạt.
- **Style:** Lemo-Opuscar `bauhaus-shapes` (đổi từ `security-xray`; storyboard và `video/TREATMENT.md` là nguồn chính thức, publisher-prep không đối chiếu lại).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có công cụ chạy lệnh nên **đếm tay** (± vài chục ký tự, đếm cả dấu cách và dòng trống): TikTok ≈ 1.000, Facebook ≈ 1.250, mô tả YouTube ≈ 3.300. **Chưa chạy bộ đếm tự động.** Mô tả YouTube dài hơn các tập ALG trước vì chứa bảng số đo và các chi tiết nguồn đã bỏ khỏi hình; nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog; publisher-prep chưa mở lại §9; tập ALG-20 cùng chuỗi ghi ALG đăng thứ 2) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn "ví dụ giả định" đã có trên hình, trong VO nhịp 1 và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (cách hoạt động, bảng 10 bit, đoạn Cassandra) và nguồn phụ (S3, rồi S2) trước; **không** cắt cụm "ví dụ giả định", "miễn là không xoá bit", "một cấu hình đo, không phải mọi trường hợp", "xấp xỉ", "khoảng", "không phải benchmark", "vẫn phải kiểm tra ở nguồn thật". Luôn giữ ít nhất **một link hạng A (S1)** và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#bloomfilter #thuattoan #laptrinh #cautrucdulieu #python` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập. (`#python` vì code trên hình và code chạy thật là Python.)
- **Số và tên:** số bằng chữ số, khớp phụ đề (m = 16, k = 3, 1000 phần tử, 100000 truy vấn, 4 / 8 / 10 / 16 bit mỗi phần tử, 15.08% / 14.69%, 2.27% / 2.16%, 0.80% / 0.82%, 0.045% / 0.046%, 45/100000, "khoảng 15%", "2.3%", "0.05%", số 2). Tên ngoài video không đưa thêm: chỉ **Bigtable (Google, OSDI 2006)** và **Cassandra (docs)** vì có trong VO/thẻ nguồn trên hình (S2, S3), cùng Python 3.9.6 (mô tả YouTube). **Không** nêu tên sản phẩm/thư viện khác (Redis, Chrome, CDN, Guava, DynamoDB…), không nêu bài gốc Bloom 1970, không benchmark tốc độ, không so byte với `set`.
- **Không dùng mã tập ALG-18 trong tiêu đề hay caption.**
- **Tiêu đề đăng — KHÔNG dùng chữ "nhanh":** `status.yaml` (`title: "Bloom Filter trả lời nhanh nhưng có thể sai?"`), slug thư mục, tên file mp4 và tiêu đề file script còn chữ "nhanh" (tên backlog). Nội dung không chứng minh "nhanh": không có benchmark tốc độ, S2 chỉ nói giảm số lần đọc đĩa (fact-check m5 và n7). **Chủ kênh quyết định có đổi `title` trong `status.yaml` (và slug/tên file) hay không**; publisher-prep không sửa. Tiêu đề đăng bên dưới bám tiêu đề trên hình: "Bloom Filter: trả lời nhỏ gọn, có thể sai?".
- **Ảnh bìa:** poster = **khung t = 6,0 s** (1080×1920, theo qa.md; qa.md lần 4 xem lại `exports/poster.jpg` 1:1: ĐẠT, khớp srt cụm 3). Theo qa.md lần 1 và lần 4: có tiêu đề, hộp hỏi `"an" đã có chưa?`, mảng 16 ô, chấm băm, chú giải, nhãn "Mọi tên và số liệu trong video là ví dụ giả định", **và phụ đề giữa câu** ("nhưng đôi khi trả lời sai, / và chỉ sai theo một hướng," theo srt 4,00–6,70 s) mà qa.md chấp nhận. Publisher-prep không mở lại ảnh; **đường dẫn file poster chưa kiểm** (chưa mở `exports/`). Không tự cắt/xuất poster ở bước này; người đăng xem lại poster trước khi chọn bìa.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, mọi nguồn đã được researcher mở ngày 2026-12-06 (S1 đọc toàn văn PDF); theo `fact-check.md`, fact-checker tự mở lại S1, S2, S3 và chạy lại code cùng ngày (S4 không dùng trong VO/hình nên không mở lại). Người đăng mở lại link trước khi dán (S3 là tài liệu "latest", trang ghi prerelease, có thể đã đổi).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Broder & Mitzenmacher, "Network Applications of Bloom Filters: A Survey", Internet Mathematics Vol. 1 No. 4, 485–509 (2005) — https://www.eecs.harvard.edu/~michaelm/postscripts/im2005b.pdf | §1 cấu trúc dữ liệu cho phép false positive; §2 mảng m bit, k phép băm, "clearly y is not a member" / "we assume that y is in S, although we are wrong with some probability"; công thức f = (1 − e^(−kn/m))^k là xấp xỉ (giả định hàm băm ngẫu nhiên hoàn hảo, kn < m); k tối ưu = ln2·(m/n); §2.5 đặt bit về 0 làm bộ lọc không còn phản ánh đúng, giải pháp counting Bloom filter. "Không false negative" là hệ quả suy ra từ cơ chế (không có câu nguyên văn) |
| S2 | A | Chang et al. (Google), "Bigtable: A Distributed Storage System for Structured Data", OSDI 2006, §6 Bloom filters — https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf | Clients chọn tạo Bloom filter cho SSTable của một locality group; "might contain any data for a specified row/column pair"; "For certain applications" giảm số lần đọc đĩa; phần lớn truy vấn hàng/cột không tồn tại không phải chạm đĩa. Nêu như hệ thống trong paper 2006, không nói "hiện nay" |
| S3 | A | Apache Cassandra Docs — Bloom Filters — https://cassandra.apache.org/doc/latest/cassandra/managing/operating/bloom_filters.html | Bloom filter tránh kiểm tra mọi SSTable cho một partition; `bloom_filter_fp_chance` mặc định 0.1 với LeveledCompactionStrategy, 0.01 cho các trường hợp khác; 0.01 cần "about three times as much memory" so với 0.1 cho cùng một bảng; "more accurate by allowing them to consume more RAM". Trang ghi "prerelease version" (bản chọn 5.0) |
| S4 | A | Python docs — hashlib — https://docs.python.org/3/library/hashlib.html | Giải thích code (SHA-256). **Không đưa vào caption** (VO và hình không nhắc hashlib) |
| E1 | A (tự chạy) | `research/code/bloom_demo.py` + `output.txt` (Python 3.9.6, `python3 -I`) | Mảng `0111001011100010` (m = 16, k = 3); bốn hàng đo/công thức (15.08/14.69, 2.27/2.16, 0.80/0.82, 0.045/0.046); false negative = 0 ở 4 cấu hình; xoá bit `user0` (m = 8000, k = 6, n = 1000) làm 2 phần tử thật khác bị báo "chắc chắn không có". Fact-checker chạy lại, khớp. Không có URL |

Caption dùng S1 (link hạng A bắt buộc) ở cả ba nền tảng; Facebook thêm S2; mô tả YouTube dùng S1, S2, S3. S4 không dùng. Không có nguồn cho việc sản phẩm nào khác (Chrome, Redis, CDN, Guava…) dùng Bloom filter (`sources.md` mục "Không tìm được nguồn"), nên caption không nói.

### Bám fact-check

- **Hai câu trả lời, một hướng sai:** luôn viết "chắc chắn không có" / "có thể có"; false positive có; không bỏ sót phần tử đã thêm **chỉ khi không xoá bit**. **KHÔNG viết** "không bao giờ sai", "luôn đúng", "chỉ sai theo một hướng" mà không kèm điều kiện "khi chỉ thêm phần tử / miễn là không xoá bit".
- **Không "nhanh hơn":** **KHÔNG viết** "Bloom filter luôn nhanh hơn", "nhanh hơn set/database", "thay thế được database", bất kỳ số tốc độ hay tỉ lệ bộ nhớ so với `set`. Video chỉ nói "mảng bit nhỏ" và (qua Bigtable) "giảm số lần đọc đĩa". **Không đưa chữ "nhanh" vào tiêu đề đăng.**
- **Số đo là một cấu hình:** 15.08% / 2.27% / 0.80% / 0.045% (và công thức 14.69% / 2.16% / 0.82% / 0.046%) chỉ đúng với n = 1000, 100000 truy vấn lạ, SHA-256 có salt, k = 3 / 6 / 7 / 11 (gần tối ưu theo S1). **KHÔNG viết** "Bloom filter 8 bit luôn sai 2.3%". Công thức chỉ là **xấp xỉ**. **Lệch làm tròn có chủ ý:** script/VO ghi 15.1% / 14.7% (một chữ số thập phân) và VO nói "khoảng 15%"; hình ghi 15.08% / 14.69% (đúng `output.txt`). Caption TikTok/Facebook dùng "khoảng 15%" (khớp VO); mô tả YouTube dùng 15.08% / 14.69% (khớp hình). Không trộn hai kiểu trong cùng một dòng.
- **"2 phần tử" là phép đo riêng:** xoá bit của `user0`, n = 1000, m = 8000, k = 6 làm 2 phần tử thật khác bị báo "chắc chắn không có". **KHÔNG viết** "xoá an làm hỏng 2 phần tử" hay gắn số 2 với ví dụ an/binh (m = 16): trong ví dụ nhỏ, xoá bit của `an` chỉ làm `binh` mất (dùng chung ô 2). Luôn kèm "phép đo riêng" khi nêu số 2.
- **Xoá:** Bloom filter thường không hỗ trợ xoá an toàn; đặt bit về 0 làm hỏng vì bit dùng chung (S1 §2.5). **Counting Bloom filter là biến thể cho phép xoá**; video chỉ nêu tên, **không** mô tả kích thước counter hay cách hoạt động chi tiết. **KHÔNG viết** "không bao giờ xoá được" tuyệt đối.
- **"Không liệt kê được"** là suy ra từ cấu trúc (S1), không phải câu trích nguyên văn; **"có thể có thì vẫn phải kiểm tra ở nguồn thật"** là suy ra từ ngữ nghĩa "có thể có".
- **Bigtable (S2):** Bloom filter là **tuỳ chọn, theo locality group**; giảm số lần đọc đĩa "cho một số ứng dụng" ("for certain applications"). **KHÔNG viết** "Bigtable luôn dùng Bloom filter", "hiện nay", "giảm gấp N lần", và không dùng "drastically" thành số. Đây là paper 2006.
- **Cassandra (S3):** chỉ là **số trong tài liệu**, không phải quy luật chung: `bloom_filter_fp_chance` mặc định 0.1 với LeveledCompactionStrategy (LCS), 0.01 cho các trường hợp khác; cùng một bảng, 0.01 cần khoảng 3 lần bộ nhớ so với 0.1; trang tài liệu là bản **prerelease** (5.0 trên bộ chọn) lúc đọc 2026-12-06. **KHÔNG viết** "Cassandra khuyến nghị 0.01", "Bloom filter luôn tốn 3 lần bộ nhớ", "3 lần cho mọi hệ thống".
- **LCS** = LeveledCompactionStrategy (chiến lược compaction của Cassandra). Chỉ giải nghĩa tên, không mở rộng sang compaction.
- **Bài gốc Bloom 1970 không đọc được** (ACM 403): **KHÔNG viết** "bài gốc Bloom nói…". S1 chỉ nhắc Bloom giới thiệu những năm 1970.
- **Dữ liệu minh hoạ là giả định:** tên đăng nhập `an` / `binh` / `chi` / `dung`, m = 16, k = 3, `user0..` / `guest0..` không nói về dịch vụ thật.
- **Hình ba SSTable (nhịp 7)** là minh hoạ (nhãn "hình minh hoạ"), tỉ lệ 2/3 ô không mang số liệu; caption không trích số từ hình này.
- **Phạm vi:** không chứng minh toán, không nêu tên hàm băm khác ngoài SHA-256 trong code, không double hashing, không bảo mật.
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Tên đăng nhập này có người dùng chưa? Bloom filter chỉ có hai câu trả lời: "chắc chắn không có" hoặc "có thể có". Nó có thể báo nhầm "có thể có" (false positive), nhưng không bỏ sót phần tử đã thêm, miễn là không xoá bit. Tên và số liệu trong video là ví dụ giả định.

Thử với 1000 phần tử giả định (một cấu hình đo, không phải mọi trường hợp): 4 bit mỗi phần tử sai khoảng 15%, 8 bit khoảng 2.3%, 16 bit khoảng 0.05%. Công thức chỉ là xấp xỉ. Đặt bit về 0 để xoá sẽ làm hỏng bộ lọc vì bit dùng chung; counting Bloom filter là biến thể cho phép xoá. "Có thể có" thì vẫn phải kiểm tra ở nguồn thật.

Nguồn hạng A: https://www.eecs.harvard.edu/~michaelm/postscripts/im2005b.pdf (Broder và Mitzenmacher, khảo sát về Bloom filter)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#bloomfilter #thuattoan #laptrinh #cautrucdulieu #python
```

Độ dài ước (đếm tay) ≈ 1.000 ký tự. Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Bloom Filter: trả lời nhỏ gọn, có thể sai?** (42 ký tự, đếm tay; khớp tiêu đề trên hình, không có chữ "nhanh")

Biến thể (< 100 ký tự):
- **Bloom Filter: chắc chắn không có, hoặc có thể có** (≈ 48 ký tự)
- **Bloom Filter: trả lời nhỏ gọn, có thể sai? (ví dụ giả định)** (≈ 59 ký tự)

Mô tả vi:

```text
Tên đăng nhập này có người dùng chưa? Bloom filter kiểm tra bằng một mảng bit nhỏ và chỉ có hai câu trả lời: "chắc chắn không có" hoặc "có thể có". Nó có thể báo nhầm "có thể có" (false positive), nhưng không bỏ sót phần tử đã thêm, miễn là không xoá bit. Tên và số liệu trong video là ví dụ giả định.

Cách hoạt động: một mảng m bit toàn 0; thêm phần tử thì băm k lần và đặt k bit thành 1. Kiểm tra: chỉ cần một bit bằng 0 là chắc chắn không có; cả k bit bằng 1 là có thể có. Ví dụ trong video: m = 16, k = 3, thêm an, binh, chi (dữ liệu giả định).

Số đo (code Python 3.9.6 chạy thật; 1000 phần tử giả định, 100000 truy vấn chưa từng thêm; một cấu hình đo, không phải mọi trường hợp):
- 4 bit mỗi phần tử (k = 3): đo 15.08%, công thức 14.69%
- 8 bit (k = 6): đo 2.27%, công thức 2.16%
- 10 bit (k = 7): đo 0.80%, công thức 0.82%
- 16 bit (k = 11): đo 0.045% (45/100000), công thức 0.046%
Công thức f = (1 - e^(-kn/m))^k chỉ là xấp xỉ. Không thấy phần tử đã thêm nào bị bỏ sót ở cả 4 cấu hình (khi không xoá bit).

Xoá phần tử: Bloom filter không lưu phần tử nên không liệt kê được. Đặt bit về 0 để xoá sẽ làm hỏng bộ lọc vì bit dùng chung. Một phép đo riêng (xoá bit của user0, 1000 phần tử, k = 6) làm 2 phần tử thật khác bị báo "chắc chắn không có"; số 2 chỉ đúng với cấu hình đó, không phải với ví dụ an/binh trong hình. Counting Bloom filter là biến thể cho phép xoá.

"Chắc chắn không có" thì bỏ qua việc tốn kém; "có thể có" thì vẫn phải kiểm tra ở nguồn thật.

Ví dụ dùng trong tài liệu:
- Bigtable (Google, OSDI 2006): Bloom filter là tuỳ chọn, tạo cho SSTable của một locality group; ở một số ứng dụng nó giảm số lần đọc đĩa, và phần lớn truy vấn hàng/cột không tồn tại không phải chạm đĩa.
- Cassandra docs (đọc 2026-12-06; trang ghi là bản prerelease, 5.0 trên bộ chọn): xác suất sai bloom_filter_fp_chance mặc định 0.1 với LeveledCompactionStrategy (LCS) và 0.01 cho các trường hợp khác; cùng một bảng, 0.01 cần khoảng 3 lần bộ nhớ so với 0.1. Đây là số trong tài liệu Cassandra, không phải quy luật chung.

Nguồn:
- Broder và Mitzenmacher, Network Applications of Bloom Filters: A Survey (Internet Mathematics, 2005): https://www.eecs.harvard.edu/~michaelm/postscripts/im2005b.pdf
- Chang và cộng sự (Google), Bigtable (OSDI 2006), mục Bloom filters: https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf
- Apache Cassandra Docs, Bloom Filters: https://cassandra.apache.org/doc/latest/cassandra/managing/operating/bloom_filters.html
Các số đo ở trên đến từ code Python 3.9.6 chạy thật trên dữ liệu giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#bloomfilter #thuattoan #laptrinh #cautrucdulieu #python #Shorts
```

Độ dài ước (đếm tay) ≈ 3.300 ký tự. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Tên đăng nhập này có người dùng chưa? Bloom filter chỉ có hai câu trả lời: "chắc chắn không có" hoặc "có thể có". Nó có thể báo nhầm "có thể có" (false positive), nhưng không bỏ sót phần tử đã thêm, miễn là không xoá bit. Tên và số liệu trong video là ví dụ giả định.

Thử với 1000 phần tử giả định (một cấu hình đo, không phải mọi trường hợp): 4 bit mỗi phần tử sai khoảng 15%, 8 bit khoảng 2.3%, 16 bit khoảng 0.05%. Công thức chỉ là xấp xỉ. Đặt bit về 0 để xoá sẽ làm hỏng bộ lọc vì bit dùng chung; counting Bloom filter là biến thể cho phép xoá.

Ví dụ: Bigtable (Google, OSDI 2006) cho phép bật Bloom filter theo locality group để giảm số lần đọc đĩa ở một số ứng dụng. "Có thể có" thì vẫn phải kiểm tra ở nguồn thật.

Nguồn hạng A:
- https://www.eecs.harvard.edu/~michaelm/postscripts/im2005b.pdf (Broder và Mitzenmacher, khảo sát về Bloom filter)
- https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf (Bigtable, mục Bloom filters)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#bloomfilter #thuattoan #laptrinh #cautrucdulieu #python
```

Độ dài ước (đếm tay) ≈ 1.250 ký tự. Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong dự án của bạn, bước kiểm tra nào đáng để chấp nhận "có thể có" (báo nhầm) đổi lấy ít bộ nhớ hơn, và bước nào thì không?** (Cố ý không hỏi về tốc độ hay benchmark, tránh kéo bình luận sang so sánh hiệu năng hoặc tên sản phẩm.)

Nội dung ghim:

> Tóm tắt: Bloom filter chỉ trả lời "chắc chắn không có" hoặc "có thể có". Nó có thể báo nhầm (false positive) nhưng không bỏ sót phần tử đã thêm, miễn là không xoá bit; đặt bit về 0 để xoá sẽ làm hỏng bộ lọc (counting Bloom filter là biến thể cho phép xoá). Các tên và số liệu trong video (an, binh, chi, 15%, 2.3%, 0.05%) là ví dụ giả định hoặc kết quả đo của một cấu hình trên dữ liệu giả định, không phải benchmark. "Có thể có" thì vẫn phải kiểm tra ở nguồn thật. Nguồn A: https://www.eecs.harvard.edu/~michaelm/postscripts/im2005b.pdf

Khi trả lời comment:
- Giữ đúng "ví dụ giả định" và "một cấu hình đo": 15.08% / 2.27% / 0.80% / 0.045% chỉ đúng với 1000 phần tử, 100000 truy vấn lạ, SHA-256 có salt, k = 3 / 6 / 7 / 11; công thức chỉ là xấp xỉ; không phải benchmark.
- Nếu có người hỏi "Bloom filter có nhanh hơn set/database không?": video không đo tốc độ, `sources.md` không có số để dẫn. Chỉ nói được: mảng bit nhỏ, và Bigtable (S2) ghi giảm số lần đọc đĩa ở một số ứng dụng. Không khẳng định "luôn nhanh hơn".
- Nếu có người hỏi "sao hình báo `2` mà an/binh chỉ làm hỏng 1?": số 2 là phép đo riêng (xoá bit của `user0`, 1000 phần tử, k = 6); ví dụ nhỏ m = 16 chỉ minh hoạ cơ chế (xoá bit của `an` làm `binh` mất vì dùng chung ô 2).
- Nếu có người hỏi "sao 4 bit ghi 15.08% mà VO nói khoảng 15%": hình ghi đúng `output.txt` (2 chữ số thập phân), VO làm tròn kèm "khoảng"; công thức 14.69% là xấp xỉ.
- Nếu có người hỏi "LCS là gì": LeveledCompactionStrategy, một chiến lược compaction của Cassandra; số 0.1 / 0.01 là mặc định trong tài liệu, không phải quy luật chung. Dẫn họ tới trang tài liệu (S3).
- Nếu có người hỏi "xoá thế nào": video chỉ nêu counting Bloom filter là biến thể cho phép xoá, không mô tả chi tiết counter; dẫn tới S1 §2.5.
- Nếu có người hỏi "chọn k, m thế nào": S1 nêu k tối ưu = ln2·(m/n); k trong bảng (3, 6, 7, 11) là số nguyên gần tối ưu cho từng tỉ lệ bit/phần tử. Không khẳng định "cấu hình chuẩn".
- Nếu có người hỏi "Redis/Chrome/CDN/thư viện X có dùng Bloom filter không?": video và `sources.md` không có nguồn; không khẳng định, dẫn tới tài liệu chính thức của sản phẩm đó.
- Nếu có người hỏi về "bài gốc 1970": chưa đọc được bài gốc; không trích.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Heap giúp lấy Top K nhanh như thế nào?"** (nội bộ: ALG-19, chặng 2; tên lấy từ `backlog/ke_hoach_210_video_cong_nghe.md`, ý chính "không cần sắp xếp toàn bộ dữ liệu"; thư mục `episodes/2026-086-alg19-heap-lay-top-k-nhanh` có tồn tại; publisher-prep chưa kiểm trạng thái gate của tập đó). Mạch nối: từ "đổi bộ nhớ lấy độ chính xác" sang "không cần sắp xếp toàn bộ". Lưu ý: tiêu đề backlog của tập đó cũng có chữ "nhanh"; áp lại kiểm "nhanh" có được chứng minh không khi đặt tiêu đề đăng.
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Publisher-prep chưa mở lại §9 nên không chỉ rõ tập SYS nào; thứ tự đăng do con người chọn.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 5 ("miễn là không xoá bit", "false positive" đọc tiếng Anh; 28,08–40,72 s), nhịp 6 (15%, 2.3%, 0.05%, "xấp xỉ"; 41,02–54,14 s), nhịp 3 (em bit, ca; 13,72–20,84 s), nhịp 1 (Bloom filter, "ví dụ giả định"; 0,00–9,68 s), nhịp 7 ("big table", SSTable; 54,44–60,28 s), nhịp 8 (counting Bloom filter, "không liệt kê được"; 60,58–68,50 s), ba khoảng lặng (32,906–33,160 · 51,095–51,477 · 71,677–72,040 s; nằm giữa nhịp, xem checklist), nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Chủ kênh quyết định m10 (tốc độ đọc hai thẻ nguồn nhịp 7, ~55,3–60,3 s; xác nhận ngoại lệ (e) bằng văn bản vào storyboard hoặc qa.md nếu chấp nhận, hoặc kéo thẻ thêm ~1 s) và m11 ("LCS" chưa giải nghĩa trên hình). Nếu sửa chữ trên hình thì dựng lại, QA lại, và fact-check delta nếu đổi nghĩa.
3. **Quyết định tiêu đề tập:** có đổi `title` trong `status.yaml`, slug thư mục và tên file mp4 (hiện còn chữ "nhanh") hay không. Tiêu đề đăng ở trên đã bỏ chữ "nhanh".
4. Xem bằng mắt: poster = khung t = 6,0 s (có phụ đề giữa câu, nhãn "ví dụ giả định" đủ); mảng `0111001011100010` ở nhịp 3 (19,4–20,9 s); hai thẻ nguồn nhịp 7 đủ chữ và không sát viền; khung "phép đo riêng" với số 2 ở nhịp 8 (~65–66 s); nhãn "Dữ liệu minh hoạ là giả định" ở nhịp 9; chuyển cảnh lưỡi quét ngang.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "luôn nhanh hơn", "không bao giờ sai" trơn, "2 phần tử" gắn với ví dụ an/binh, "Cassandra khuyến nghị", "3 lần bộ nhớ" như quy luật chung; hai kiểu làm tròn 15% / 15.08% không trộn trong một dòng.
6. Người điều phối: `status.yaml` đang `stage: qa`, hai gate passed; còn `languages: [vi, en]` trong khi bản en tạm dừng; `title` còn chữ "nhanh". Dòng đầu `qa.md` còn ghi "LẦN 2: FAILED" (lịch sử); script.vi.md dòng 28 và 79–80 còn mô tả thẻ nguồn cũ cần đồng bộ; `pronunciation.tsv` vẫn ghi "Chưa nghe thử". **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 7 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
7. Đăng bản nháp/riêng tư trên ba app để xem preview: 30 fps sau khi nền tảng mã hoá lại (chữ nhỏ nhất ~30 px còn đọc rõ không); hai thẻ nguồn nhịp 7; nút UI bên phải so với nhãn và phụ đề; thanh lăn chuyển cảnh.
8. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link hạng A trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh; số trong file này là đếm tay, mô tả YouTube ≈ 3.300 dài nhất); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
9. Mở lại các link S1, S2, S3 trước khi dán; publisher-prep chưa kiểm link. Trang Cassandra (S3) là tài liệu "latest" và đang là bản prerelease: nếu số mặc định hoặc "3 lần bộ nhớ" đã đổi thì sửa hoặc bỏ đoạn Cassandra trong mô tả YouTube.
10. Chọn bìa: poster khung t = 6,0 s hoặc khung khác ở 0–6 s; xem crop từng nền tảng. Kiểm đường dẫn file poster trong `exports/`.
11. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
12. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
