# Publish — 2026-116-exp06-log-debug-lam-day-o-cung

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` (2026-12-09). Script v1: 0 blocker, 0 major, 5 minor, đã áp dụng (v1.1). Delta chữ trên hình bản ascii-crt: passed, 0 blocker, 0 major, 2 minor (xem mục "Việc con người làm", số 3).
- QA: **passed** theo `status.yaml` và `qa.md` **lần 2** (2026-12-09, bản dựng lại style ascii-crt): 0 major, 4 minor, **passed có điều kiện: người phải nghe VO**. Lần 1 (style dataviz) là FAILED và đã bị thay thế; số đo cũ trong lần 1 (VO 83,18 s / 86,58 s, phim 87,79 s, true peak −2,3 dBTP) **không dùng**. `qa.md` ghi rõ chưa nghe được giọng TTS và chưa đánh giá mô tả/nhãn TTS (lúc QA `publish.md` chưa tồn tại); tài liệu này là chỗ chứa phần đó, nhưng việc kiểm vẫn do con người.
- `stage` hiện là `production` theo `status.yaml`. **Không** chuyển sang `publish-ready` cho tới khi con người nghe hết danh sách dưới đây và quyết các minor. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng VO **86,26 s**; lời đọc không gồm outro kết thúc **82,86 s**, hơn mục tiêu 82 s 0,86 s, nằm trong trần nền tảng) và đối chiếu bảng nhịp trong `storyboard.md`. `vo.json` chỉ có mốc theo nhịp, không có mốc từng từ; mốc "~" dưới đây là điểm tương đối trong nhịp, đối chiếu với ASR của `qa.md` lần 2 (đo trên mp4). Phim dài 87,46 s nên có đuôi ~1,2 s sau VO. Cột "planned" của script là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Hết (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 6,24 | hook: tình huống giả định, bật log DEBUG ghi mọi request, ổ đầy |
| 2 | 6,54 | 10,62 | các mức log; DEBUG chi tiết cho lập trình viên chẩn đoán |
| 3 | 10,92 | 14,60 | logger gốc mặc định WARNING |
| 4 | 14,90 | 21,70 | mô phỏng: 10000 request ≈ 4 MB (DEBUG) so với 0,76 MB (INFO) |
| 5 | 22,00 | 29,12 | giả định 1.000.000 request/ngày, ổ 10 GB, khoảng 25 ngày |
| 6 | 29,42 | 33,42 | ghi lỗi **ENOSPC** (~31 s) |
| 7 | 33,72 | 41,40 | mặc định logging không sập, in lỗi ra stderr; 10000 request chạy xong |
| 8 | 41,70 | 48,50 | lần ghi khác trên cùng ổ cũng gặp **ENOSPC** (~46 s); dừng ra sao là giả định |
| 9 | 48,80 | 55,04 | gốc: DEBUG ở production + file không xoay vòng (docs) |
| 10 | 55,34 | 63,34 | bài học 1–2: level, RotatingFileHandler, maxBytes, backupCount |
| 11 | 63,64 | 67,64 | mô phỏng: ~0,6 MB thay vì 4 MB |
| 12 | 67,94 | 70,18 | "Ba: nên cảnh báo" (OPINION) |
| 13 | 70,48 | 78,24 | "Bốn: thường không nên ghi…" (~70,5 s), OWASP (~75 s) |
| 14 | 78,54 | 82,86 | log cần giới hạn (OPINION) |
| 15 (outro) | 83,46 | 86,26 | "Follow kênh…" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được giọng. Mọi mục trong `pronunciation.tsv` còn **`ear?`**; `asr_diffs` chỉ là ASR sơ bộ, không phải phán quyết. Nghe liền toàn bộ 0,00–86,26 s có tiếng, rồi xem lại một lượt tắt tiếng. Mỗi mục cần ghi "nghe ổn / lạ".

- [ ] **ƯU TIÊN, nhịp 6, ~31 s: "ENOSPC"** (tts `e no space`). Cần nghe ra "e no space"/"error no space", không lẫn "N-OXVC"/"NOS PC" như bản cũ. QA ASR nghe "Eno Space/InnoSpace" (đúng ý). En_check FAIL mọi biến thể (ASR rơi chữ E).
- [ ] **ƯU TIÊN, nhịp 8, ~46 s: "ENOSPC"** (cùng cách đọc, hạt giống khác). Nghe có nhất quán với nhịp 6 không. Đồng thời nghe "trên cùng ổ đó".
- [ ] **ƯU TIÊN, nhịp 12, 67,94–70,18 s (~68–70 s): "Ba: nên cảnh báo khi dung lượng sắp hết."** Phải nghe đúng "Ba… nên", **không bị nghe thành "Đừng cảnh báo"** (đảo nghĩa) và **không có "Bà" thừa**. QA ASR lần 2: "3, nên cảnh báo…" (đạt), nhưng bản cũ từng nghe "Đừng".
- [ ] **ƯU TIÊN, nhịp 13, từ 70,48 s: "Bốn:"** (~70,5 s). Nghe ra "bốn", không thành "ổn" (pronunciation.tsv ghi ASR có lần nghe "ổn"). Câu "thường không nên ghi thẳng mật khẩu, **token** hay dữ liệu cá nhân" đủ lời.
- [ ] **ƯU TIÊN, nhịp 13, ~75 s: "OWASP"** (tts `Oh wasp`). Nghe ra "Oh wasp"/"O-wasp", không thành "OWAS yếu"; câu "OWASP ưu tiên đặt log ở partition tách khỏi hệ điều hành" đủ lời. Nghe cả "**partition**".
- [ ] **Toàn phim: "log" / "logging" / "logger"** (tts giữ nguyên chữ theo quyết định 2026-10-26). ASR nghe "lock/locking/locker" ở nhịp 1, 2, 11, 14 (có thể chỉ do ASR). Nghe "log" có ra "lốc"/"lọg" chấp nhận được không, hay sai thành từ khác.
- [ ] **"DEBUG"** (tts `dee bug`): nhịp 1 (0–6,2 s), 2, 3, 4, 9. Nghe ra "đi-bắc/dee bug" rõ, không thành "D-Book".
- [ ] **"WARNING"** (tts `warning`, nhịp 3, ~12 s). Nghe ra "oa-ning", không lẫn "VKAP".
- [ ] **"stderr"** (tts `standard error`, nhịp 7, 33,72–41,40 s). Nghe ra "standard error".
- [ ] **Nhịp 10, 55,34–63,34 s: "RotatingFileHandler", "maxBytes", "backupCount"** (đọc nối tiếng Anh); "một trong hai bằng không là không xoay vòng" đủ lời.
- [ ] **Số đã chuyển chữ:** nhịp 4 "mười nghìn", "bốn megabyte", "không phẩy bảy mươi sáu megabyte" (ASR nghe "INFO" thành "innerapple"); nhịp 5 "một triệu request… mười gigabyte… hai mươi lăm ngày"; nhịp 11 "không phẩy sáu megabyte thay vì bốn megabyte". Nghe không lẫn "bốn/sáu", "mười/hai mươi".
- [ ] **Nhịp 14 (78,54–82,86 s):** "Log là công cụ chẩn đoán, không phải thùng rác vô hạn" ("rác" ASR nghe "giác").
- [ ] **Outro 83,46–86,26 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa; có đuôi lặng ~1,2 s đến hết phim 87,46 s.
- [ ] **Nhịp ngắt câu.** Không có chỗ dính chữ (nhất là nhịp 7, 8, 10, 13).
- [ ] **Xem tắt tiếng.** Hook (0,5–3 s): cờ "Tình huống giả định / mô phỏng", tiêu đề, `app.log`, "ghi mỗi request", "ổ 10 GB", thanh ổ, dòng log DEBUG đều đọc được. Xem **khung cắt điện nhịp 6 (~30 s)** có nháy gắt không.

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: sửa cột `tts` trong `pronunciation.tsv`, tạo lại nhịp, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai. Riêng nếu nghe "Đừng cảnh báo" thì đảo nghĩa: bắt buộc tạo lại nhịp 12.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập EXP-06, tập 6/30 của series EXP (kể sự cố), đồng thời là tập 116 trong thư mục `episodes/` (chuỗi 210 tập công nghệ). Pillar Kinh nghiệm làm việc thực tế, format incident-story, công cụ Lemo-Opuscar style `ascii-crt` (bản dựng lại 2026-12-09; bản dataviz cũ ở `exports-dataviz-v1/`, **không đăng**). Khái niệm: trong tình huống giả định, bật log DEBUG ghi mọi request vào một file không xoay vòng thì file phình; trong mô phỏng 10000 request cho ~4 MB (DEBUG) so với ~0,76 MB (INFO); với giả định 1.000.000 request/ngày, ổ 10 GB, chỉ tính log ứng dụng, đầy sau khoảng 25 ngày; ghi khi hết chỗ trả ENOSPC; `RotatingFileHandler` cần cả `maxBytes` lẫn `backupCount` khác 0; trong mô phỏng giữ log ở ~0,6 MB. Toàn bộ là **tình huống giả định/mô phỏng**, không sự cố có thật, không tên công ty.
- **File:** `exports/exp06-log-debug-lam-day-o-cung.vi.mp4`. Số đo theo `qa.md` **lần 2** (ffprobe/ebur128, bản render hiện hành): 1080×1920, 24 fps (ngoại lệ Lemo, docs/04 cho phép nhưng chưa xác nhận nền tảng), H.264, yuv420p, AAC 48 kHz, **87,46 s** (A/V cùng độ dài 87,458 s), 2099 frame, **−14,1 LUFS** integrated, LRA 1,9 LU, **true peak −2,0 dBTP** (đạt ≤ −1,5). Dung lượng và md5 chưa ghi (publisher-prep không có shell).
- **SRT:** `exports/subtitles_vi.srt` (trùng `captions/subtitles_vi.srt` theo qa.md). Mọi cue ≤ 2 dòng, ngắn nhất 1,20 s. Phụ đề đã burn vào hình. Viết số bằng chữ số.
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font VT323 (OFL 1.1), nhạc/foley tổng hợp bằng code, không ảnh/footage. **Lưu ý:** `assets/LICENSES.md` còn dòng placeholder rỗng ở đầu bảng (minor, qa.md); phần "Phim" bên dưới ghi đủ.
- **Ảnh bìa:** `exports/poster.jpg` (đã xem: 1080×1920). Nền đen, chữ hổ phách kiểu CRT: **cờ "Tình huống giả định / mô phỏng" có ngay trên tiêu đề**, tiêu đề "Một log debug làm đầy ổ cứng", `app.log`, "ghi mỗi request", các dòng log DEBUG/INFO, "ổ 10 GB" và thanh ổ gần đầy. Không số liệu nào cần hedge, không tiết lộ kết luận. Cờ giả định **có** trên bìa; bìa nào cũng phải giữ cờ này. Chữ nằm trong vùng giữa, kiểm crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo quy ước chuỗi, EXP đăng vào **Chủ nhật** (§9 backlog; chưa mở lại khi viết, người đăng đối chiếu). Nên tách lịch đăng EXP-04/EXP-05/EXP-06 vài tập khác nhau (QA từng nêu rủi ro giống nhau về style, nay đã khác nhưng vẫn nên giãn).
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng, theo thứ tự này (dòng EXP rồi dòng TTS). Không dùng dòng "làng hư cấu". Ngoài chân mô tả, **mọi tiêu đề/caption còn mang nhãn giả định/mô phỏng** (dòng cờ đầu caption; hậu tố "(tình huống giả định, mô phỏng)" ở tiêu đề YouTube), vì phần xem trước thường chỉ hiện những dòng đầu.

```text
Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **dòng cờ giả định ở đầu**, **ít nhất một link hạng A** (S2 hoặc S1) và **cả hai dòng chân mô tả**. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt; không dùng `#chuyenlangdinhsinh`. Không có thẻ mã tập. Bộ thẻ: `#python #logging #laptrinh #devops #baomat`, YouTube thêm `#Shorts`.
- **Số và tên:** số viết bằng chữ số, khớp phụ đề. Mọi số là của mô phỏng/giả định và chỉ viết kèm "trong mô phỏng"/"giả định": 10000 request, ~4 MB, ~0,76 MB, 1.000.000 request/ngày, ổ 10 GB, khoảng 25 ngày (chỉ tính log ứng dụng), ~0,6 MB. Viết "khoảng 25 ngày" thay vì "~25 ngày". Không thêm số hay phiên bản mà video không có (không số 28 của ENOSPC, không ngưỡng cảnh báo 80%/90%). Không tên sản phẩm/DB cụ thể. Không đưa mã tập (EXP-06) vào tiêu đề hay caption. Không CVE.
- **Tiêu đề:** lấy tiêu đề tập "Một log debug làm đầy ổ cứng" và thêm nhãn giả định/mô phỏng. Để trần thì nghe như sự cố có thật, nên nhãn bắt buộc có trong tiêu đề YouTube; ở TikTok/Facebook không có ô tiêu đề riêng nên nhãn đứng ở dòng đầu caption và trên bìa (đã có cờ).

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1–S5 truy cập 2026-12-09; fact-check ghi đã tự mở lại S1–S5 và chạy lại code khớp `output.txt`. Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python docs, logging — https://docs.python.org/3/library/logging.html | bảng level (DEBUG 10…); root logger mặc định WARNING; ví dụ WARNING "disk space low"; handleError xử lý lỗi logging |
| S2 | A | Python docs, logging.handlers — https://docs.python.org/3/library/logging.handlers.html | RotatingFileHandler: mặc định file lớn vô hạn; `maxBytes`/`backupCount` bằng 0 thì không xoay vòng |
| S3 | A | OWASP Logging Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | không nên ghi thẳng mật khẩu/token/dữ liệu cá nhân; ưu tiên partition tách khỏi hệ điều hành. **Không bàn về rotation** |
| S4 | A | Linux man-pages, errno(3) — https://man7.org/linux/man-pages/man3/errno.3.html | ENOSPC: "No space left on device" |
| S5 | A | Linux man-pages, write(2) — https://man7.org/linux/man-pages/man2/write.2.html | write lỗi ENOSPC khi thiết bị chứa file không còn chỗ |
| S6 | A (mô phỏng của tập) | `research/code/log_growth_sim.py` + `output.txt` (Python 3.9.6) | mọi số trên hình; không có URL |

Caption TikTok/Facebook dùng S2 (bắt buộc, vì là nguồn của phần xoay vòng), thêm S3 hoặc S1 nếu còn chỗ. Mô tả YouTube liệt kê S1–S5. Docs Python hiển thị bản 3.15.x còn code mô phỏng chạy trên 3.9.6: không đưa số phiên bản vào caption.

### Bám fact-check

- **Không viết** rằng sự cố này "đã xảy ra" ở đâu, "từng xảy ra với một công ty" hay gợi ý đây là vụ có thật. Mọi chỗ là "tình huống giả định / mô phỏng".
- **Không viết** rằng OWASP khuyên rotation/xoay vòng log hay hoạch định dung lượng (S3 không bàn). OWASP chỉ gắn với hai ý: không ghi thẳng dữ liệu nhạy cảm, và ưu tiên partition tách khỏi hệ điều hành. Rotation là của docs Python (S2).
- **Không viết** "log đầy đĩa làm Python sập". Video nói: ghi khi hết chỗ trả ENOSPC; **mặc định** Python logging (handler chuẩn) không làm chương trình sập, lỗi chỉ in ra stderr (mô phỏng: 10000/10000 request chạy xong); dịch vụ có thể hỏng vì **các lần ghi khác trên cùng ổ** (file, dữ liệu) cũng gặp ENOSPC, và cách dịch vụ dừng là giả định. Không nói "mọi" ngoại lệ (RecursionError, handler tự viết, `raiseExceptions=False` khác).
- **Không viết** "25 ngày" như số đo hay như quy luật: đó là phép tính giả định (1.000.000 request/ngày, ổ 10 GB, chỉ log ứng dụng). Không viết "~0,6 MB" hay "4 MB" như số chung; là số của mô phỏng. Không suy ra tỉ lệ DEBUG/INFO ngoài đời.
- **Không viết** "By default, the file grows indefinitely" là thuộc tính của mọi handler: câu đó ở mục RotatingFileHandler (maxBytes/backupCount mặc định 0). "DEBUG ở production" là diễn giải trong tình huống giả định, không phải phát biểu của docs.
- **Không viết** docs Python "yêu cầu" cảnh báo khi sắp hết dung lượng: docs chỉ lấy "disk space low" làm **ví dụ** cho WARNING; "nên cảnh báo" là OPINION.
- **Không viết** "thường không nên ghi dữ liệu nhạy cảm" thành "tuyệt đối cấm" (OWASP: "should usually not be recorded directly").
- Không nêu hành vi của DB/logrotate cụ thể, không số 28, không ngưỡng cảnh báo (không có nguồn). Không hướng dẫn tấn công làm ngập log; nội dung ở mức phòng thủ.
- **Phần hư cấu/OPINION:** toàn bộ tập là tình huống giả định (hư cấu có gắn cờ), không có EXPERIENCE. OPINION: "chọn level hợp lý" (nhịp 10), "Ba: nên cảnh báo" (nhịp 12), "thường không nên" (nhịp 13), "log là công cụ chẩn đoán, không phải thùng rác vô hạn" (nhịp 14). Câu OPINION trong caption mở bằng "Theo mình". Các câu về docs Python, OWASP, errno/write là FACT.

## TikTok

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai.

Giả sử một dịch vụ bật log DEBUG và ghi mọi request vào một file không xoay vòng. Trong mô phỏng, 10000 request cho khoảng 4 MB log DEBUG so với 0,76 MB ở INFO. Với giả định 1.000.000 request/ngày, ổ 10 GB, chỉ tính log ứng dụng, ổ đầy sau khoảng 25 ngày. Khi hết chỗ, ghi file trả ENOSPC. Với RotatingFileHandler đặt cả maxBytes lẫn backupCount, mô phỏng giữ log ở khoảng 0,6 MB.

Theo mình: log nên có giới hạn và nên cảnh báo khi dung lượng sắp hết.

Nguồn hạng A: docs Python, logging.handlers https://docs.python.org/3/library/logging.handlers.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #logging #laptrinh #devops #baomat
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Một log debug làm đầy ổ cứng (tình huống giả định, mô phỏng)** (khoảng 64 ký tự, dưới 100; người đăng đếm lại trong Studio)

Biến thể ngắn: **Một log debug làm đầy ổ cứng (giả định)** (khoảng 44 ký tự)

Mô tả vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai. Mọi con số do một mô phỏng tự chạy (Python, chỉ thư viện chuẩn) hoặc là giả định, không phải số đo ngoài đời.

Giả sử một dịch vụ bật log DEBUG, ghi mọi request vào một file. Trong mô phỏng, 10000 request cho khoảng 4 MB log DEBUG so với 0,76 MB ở INFO. Với giả định 1.000.000 request/ngày, ổ 10 GB, chỉ tính log ứng dụng, ổ đầy sau khoảng 25 ngày.

Những gì video nói:
- Docs Python: root logger mặc định ở WARNING; DEBUG là mức chi tiết cho lập trình viên chẩn đoán lỗi, nên phải có người bật.
- Khi ổ hết chỗ, thao tác ghi trả lỗi ENOSPC ("No space left on device").
- Mặc định, Python logging không làm chương trình sập: lỗi ghi log chỉ được in ra stderr; trong mô phỏng, 10000 request vẫn chạy xong. Dịch vụ có thể hỏng vì các lần ghi khác trên cùng ổ (file, dữ liệu) cũng gặp ENOSPC; cách dịch vụ dừng ra sao là giả định.
- Docs RotatingFileHandler: mặc định file lớn vô hạn; nếu maxBytes hoặc backupCount bằng 0 thì không xoay vòng. Đặt cả hai (ví dụ maxBytes=200_000, backupCount=3) thì trong mô phỏng log giữ ở khoảng 0,6 MB thay vì 4 MB.
- OWASP: thường không nên ghi thẳng mật khẩu, token hay dữ liệu cá nhân vào log; ưu tiên đặt log ở partition tách khỏi hệ điều hành.

Theo mình: nên chọn level hợp lý, nên cảnh báo khi dung lượng sắp hết, và log là công cụ chẩn đoán, không phải thùng rác vô hạn: hãy cho nó giới hạn.

Nguồn:
S2 (hạng A) — Python docs, logging.handlers: https://docs.python.org/3/library/logging.handlers.html
S1 (hạng A) — Python docs, logging: https://docs.python.org/3/library/logging.html
S3 (hạng A) — OWASP Logging Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
S4 (hạng A) — errno(3): https://man7.org/linux/man-pages/man3/errno.3.html
S5 (hạng A) — write(2): https://man7.org/linux/man-pages/man2/write.2.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #logging #laptrinh #devops #baomat #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai.

Giả sử một dịch vụ bật log DEBUG và ghi mọi request vào một file không xoay vòng. Trong mô phỏng, 10000 request cho khoảng 4 MB log DEBUG so với 0,76 MB ở INFO. Với giả định 1.000.000 request/ngày, ổ 10 GB, chỉ tính log ứng dụng, ổ đầy sau khoảng 25 ngày. Khi hết chỗ, ghi file trả ENOSPC. Mặc định Python logging không làm chương trình sập, lỗi chỉ in ra stderr; dịch vụ có thể hỏng vì các lần ghi khác trên cùng ổ. Đặt cả maxBytes lẫn backupCount cho RotatingFileHandler thì trong mô phỏng log giữ ở khoảng 0,6 MB.

OWASP: thường không nên ghi thẳng mật khẩu, token, dữ liệu cá nhân vào log; ưu tiên đặt log ở partition tách khỏi hệ điều hành.

Theo mình: log nên có giới hạn và nên cảnh báo khi dung lượng sắp hết.

Nguồn hạng A: docs Python, logging.handlers https://docs.python.org/3/library/logging.handlers.html
Đọc thêm: OWASP Logging Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
errno(3) https://man7.org/linux/man-pages/man3/errno.3.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #logging #laptrinh #devops #baomat
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Dịch vụ của bạn đặt giới hạn cho log thế nào (xoay vòng, dung lượng tối đa, cảnh báo khi sắp đầy), và bạn có từng nghĩ "chắc log không đầy ổ đâu" trước khi kiểm lại không? (Không cần nêu tên công ty hay dịch vụ.)**

Nội dung ghim:

> Nhắc lại: đây là tình huống giả định, số liệu từ một mô phỏng nhỏ hoặc là giả định (1.000.000 request/ngày, ổ 10 GB, chỉ tính log ứng dụng, nên "khoảng 25 ngày" là phép tính chứ không phải số đo), không phải sự cố có thật. Trong mô phỏng, 10000 request cho khoảng 4 MB log DEBUG so với 0,76 MB ở INFO; đặt RotatingFileHandler với maxBytes và backupCount thì log giữ ở khoảng 0,6 MB. Về nguồn: docs Python nói mặc định file của RotatingFileHandler lớn vô hạn và maxBytes/backupCount bằng 0 thì không xoay vòng; OWASP chỉ nói thường không nên ghi thẳng dữ liệu nhạy cảm và ưu tiên partition tách khỏi hệ điều hành (OWASP không bàn về rotation). "Nên cảnh báo khi sắp hết dung lượng" và "log cần giới hạn" là ý kiến của mình. Nguồn: S2 (A) https://docs.python.org/3/library/logging.handlers.html ; S1 (A) https://docs.python.org/3/library/logging.html ; S3 (A) https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

Khi trả lời comment:
- Ai hỏi "chuyện này có thật không / của công ty nào": trả lời thẳng là tình huống giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể. Không gợi ý, không đoán tên.
- Ai hỏi "log đầy đĩa có làm Python sập không": video chỉ nói mặc định, với handler chuẩn, lỗi ghi log được in ra stderr và chương trình không sập (trong mô phỏng); nhưng các lần ghi khác trên cùng ổ vẫn gặp ENOSPC nên dịch vụ có thể hỏng. Handler tự viết hay cấu hình `raiseExceptions` khác có thể khác; đọc docs S1.
- Ai hỏi "OWASP có khuyên xoay vòng log không": không có trong trang đã dùng; OWASP chỉ nêu không ghi dữ liệu nhạy cảm và partition tách riêng. Xoay vòng là từ docs Python.
- Ai hỏi "25 ngày là số thật à": không, đó là phép tính giả định (1.000.000 request/ngày, ổ 10 GB, chỉ log ứng dụng). Số thật tuỳ lưu lượng, cấu hình và độ dài từng dòng log; phải tự đo.
- Ai hỏi về logrotate/DB cụ thể: video không nói; cần đọc tài liệu của chính công cụ đó. Không khẳng định hộ.
- Ai hỏi cách làm ngập log để tấn công: không hướng dẫn; video chỉ ở mức phòng thủ.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series EXP:** EXP-07 (nếu đã làm; chưa mở thư mục và backlog nên **chưa xác nhận tên hiện hành hay trạng thái gate**). Không hứa ngày hay số tập trong caption.
- **Theo lịch xoay vòng (§9 của backlog):** EXP đăng Chủ nhật; video đăng kế tiếp là tập thuộc series đứng sau EXP trong vòng xoay. Chưa mở §9 nên chưa xác nhận; người điều phối đối chiếu §9 và trạng thái thư mục tập.
- Liên quan nội dung (chưa cam kết): tập về an ninh log/dữ liệu nhạy cảm trong log, hoặc giám sát dung lượng, nếu có trong backlog.

## Việc con người làm trước khi đăng

1. **Nghe hết checklist ở trên**, ưu tiên theo thứ tự: ENOSPC (~31 s và ~46 s, "e no space"); "Ba: nên cảnh báo" (~68–70 s, không thành "Đừng", không có "Bà" thừa); "Bốn" (~70,5 s); OWASP (~75 s, "Oh wasp"); "log/logging" (ASR nghe "lock"); rồi DEBUG, WARNING, token, stderr, RotatingFileHandler, maxBytes, backupCount. Nếu có lỗi thì sửa `pronunciation.tsv`, tạo lại nhịp, render lại và QA lại. **Chỉ sau khi nghe xong và quyết các minor mới đổi `stage`;** hiện stage là `production`, không phải `publish-ready`.
2. **Minor còn mở từ `qa.md` lần 2 (cần quyết, không bắt buộc sửa):**
   - #1, chữ nhỏ hơn mức docs/04 (nội dung ≥ 44, code ≥ 36): dòng log trang trí nhịp 1 (~24 px, có chủ ý), dòng nguồn nhịp 14 (~26 px), "ENOSPC"/"cùng ổ"/"ghi file" (~30 px), "Chỉ tính log ứng dụng". Chủ kênh quyết.
   - #2, bố cục thưa: nhịp 7 (34–41 s), 12 (68–70 s) và 13 (71–78 s) trong vùng y ~450–1250 gần trống, "Cảnh báo…" và thanh nằm riêng lẻ; 28% đáy trống (vùng cấm UI, chấp nhận).
   - #3, khung cắt điện nhịp 6 (~30 s): xem bằng mắt có nháy gắt không (chưa đo tần số).
   - #4, nhịp 8 (42,5–49,5 s): nhãn "khác" cách mũi tên `------>` ~20 px, hơi sát nhưng không chạm.
   - **Nhãn TTS "Giọng đọc tạo bằng TTS (AI)" ở outro lệch +13 px khỏi x=540** (tâm 552,5–553; dòng 2 outro 535); chưa đạt "≤ 1 px" của luật bố cục. Khoá căn giữa theo ink nếu dựng lại, hoặc ghi ngoại lệ.
   - **`assets/LICENSES.md` còn dòng placeholder rỗng** ở đầu bảng; xoá dòng đó (thư mục `video/fonts/` còn thừa file Caveat-VF.ttf của lần 1, đừng đóng gói nếu có).
3. **Hai minor delta fact-check** (chữ trên hình; không phải lỗi sự thật): (a) dòng "-> ~25 ngày" (~27 s): font điểm ảnh vẽ "~" trông như chữ "N" ("N25 ngày"), người xem có thể không hiểu là "xấp xỉ"; nên đổi thành "khoảng 25 ngày" nếu dựng lại; (b) thanh 0,6 MB ở nhịp 11 (~66 s) vẽ 4/16 ô so với 16 ô cho 4 MB, tỉ lệ thật 0,15 (~2,4 ô), vẽ hơi lớn hơn. Cả hai chấp nhận được nếu không dựng lại, nhưng caption của tài liệu này đã viết "khoảng 25 ngày".
4. **Lệch tài liệu cần ghi nhận:** (a) `qa.md` lần 1 còn nằm cùng file, ghi FAILED và số đo bản dataviz cũ; chỉ lần 2 là hiện hành, nên đánh dấu lần 1 là lịch sử; (b) `qa.md` lần 2 chỉ ghi phim 87,46 s; số VO 86,26 s và lời đọc 82,86 s ở đây lấy từ `vo.json`, còn lần 1 ghi 83,18/86,58 s (bản cũ): không dùng; (c) `status.yaml` ghi `stage: production` dù cả hai gate đã passed: giữ nguyên tới khi nghe xong; (d) `fact-check.md` delta bản ascii-crt ghi video 87,46 s, khớp qa.md lần 2.
5. **Kiểm mô tả/nhãn TTS** (phần `qa.md` chưa kiểm vì `publish.md` chưa tồn tại): mỗi caption/mô tả có dòng cờ giả định ở đầu, đủ **hai** dòng chân mô tả (EXP + TTS), và ít nhất link S2 (hạng A). Nhãn "Giọng đọc tạo bằng TTS (AI)" đã có ở cảnh cuối video.
6. Chọn bìa (`exports/poster.jpg`, đã có cờ giả định) và xem crop từng nền tảng. Xem preview trên ba app: **24 fps cần thử đăng nháp** (chưa xác nhận nền tảng sẽ giữ nguyên hay mã hoá lại); nút UI bên phải; phụ đề không bị che. Nếu nền tảng cho chữ trên bìa, giữ cờ "Tình huống giả định / mô phỏng".
7. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi.
8. Mở lại link S1–S5 trước khi dán (publisher-prep chưa kiểm link; docs Python là tài liệu sống). Đối chiếu caption với mục "Bám fact-check": không gán rotation cho OWASP, không "log đầy đĩa làm Python sập", số chỉ thuộc mô phỏng/giả định, khuyến nghị gọi là ý kiến, không tên công ty hay sự cố thật.
9. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
10. Chọn lịch đăng (EXP vào Chủ nhật, đối chiếu §9). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
