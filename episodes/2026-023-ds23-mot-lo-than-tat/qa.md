# QA — 2026-023-ds23-mot-lo-than-tat

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor (#1-#5), 4 mục cần người nghe, 4 info (#6, A-C).**
File kiểm: exports/2026-023-ds23-mot-lo-than-tat.vi.all.mp4, captions/ds23.vi.srt (47 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, có re-check v2 + changelog v2.1), research/sources.md (S1-S3), assets/audio/vo.vi/vo.json (14 nhịp + outro), assets/LICENSES.md, exports/_build/{events.json,tail.json}, video/{story.js,mix.py}. Đã trích 86 khung (1 khung/giây, ghép 4 khung/ảnh, nhìn từng ảnh) phủ B1-B14 + hai lần lật + teaser + wash + đuôi; thêm khung 0.2s (240 khung, 34.0-82.0s) để đo khoảng trống bằng pixel (vùng y 440-1295, x 70-1010, "mực" = lum<120 hoặc đỏ); khung 1080x1920 xem lại ở 20.9/21.3 (vòng đỏ), 77.7-80.5 (teaser), 64.0/64.3 (fallback), 34.2-34.5 và 73.5 (lật). QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) trên bản mix làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128 peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **86.25s** (2070 frame; VO kể hết 80.78s, outro 81.38-83.70, đuôi hết 86.25), trong khung 30-90s; kể 80.78s trong bible §6 (70-90s).
- Loudness **-14.0 LUFS**, LRA 2.1, true peak **-1.6 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- Mõ: `events.json` có đúng **một** `"type":"mo"` ở **t=34.34** (grep đếm = 1); `mix.py` chỉ dùng `log_drum` qua `mo_times`; khớp LICENSES.md ("đúng 1 lần ở 34.34s", ghi "xấp xỉ") và storyboard. Nằm trong lật 34.16-34.66. LICENSES dòng 1 đúng ID `2026-023-ds23-mot-lo-than-tat`.
- Im lặng: chỉ 83.60-86.24 (đuôi sau outro), theo thiết kế.
- Nhạc lấn lời: không đo được riêng, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 14 nhịp trong vo.json = cột VO của script **từng ký tự** (đã bỏ `**` và "*(tiếng mõ)*"); `tts_text` = `text`; nhịp 15 (`kind: outro`) = `series/dinh-sinh/outro.vi.txt` nguyên văn. **Điểm (5)**: không nhịp nào chứa ký hiệu `* ` ` # _ < > [ ]` trong `tts_text` (regex kiểm = None cả 14 nhịp), nên TTS không đọc dấu `**`. Đạt.
- **SRT**: ghép 46 cue đầu = nối `text` vo.json, **khớp từng ký tự**; cue 46 outro nguyên văn, cue 47 disclaimer 2 dòng. Cue 43 (câu kết) có xuống dòng trong cue.
- **Chữ trên hình khớp script**: "MỘT LÒ THAN TẮT / cả làng đứng chờ"; "LÀNG ĐÌNH SINH / 7.000 người" (khớp script nhịp 2); chip `Than → Rèn → Sửa xe → Chợ`; "SÁNG / phường rèn chờ than", "TRƯA / phường sửa xe chờ rèn", "CHIỀU / chợ không có hàng"; "CẦU DAO / trễ 3 lần → ngừng đặt / báo "tạm hết" / bán dao rèn sẵn / thỉnh thoảng thử" (script: "trễ 3 lần → ngừng đặt → báo "tạm hết" / bán dao rèn sẵn → thỉnh thoảng thử"; đúng thứ tự, chia nhịp con); thẻ "TẠM HẾT"; `CASCADING FAILURE` + "lỗi dây chuyền"; "BỊ GIỮ KHI CHỜ" + `threads / connections / memory`; `circuit breaker`, `CLOSED / OPEN / HALF-OPEN`, "lỗi vượt ngưỡng", "hết giờ", "tạm hết"; `fail fast = "tạm hết"`, `fallback = dao rèn sẵn`; "KHÁC VỚI LÀNG" + "tự động theo ngưỡng / đặt sai thì ngắt oan"; cartouche kết; "TẬP SAU / Một phường giữ hết người khuân vác"; disclaimer. Không số/tên sản phẩm ngoài "7.000" và "3 lần" (có trong script). Thuật ngữ Closed/Open/Half-Open viết hoa kiểu mono, nhất quán với S2.
- **(1) Chính xác kỹ thuật** (đối chiếu sources.md + fact-check.md): cascading failure (S3), tài nguyên bị giữ luồng/kết nối/bộ nhớ (S2, S3), Closed đếm lỗi -> Open từ chối ngay -> Half-Open cho vài yêu cầu thử -> thành công về Closed / lỗi về Open (S1, S2), fail fast (S3 "fail early and cheaply") tách khỏi fallback (S2 "default value"; fact-check #9 đã sửa v2), ngưỡng/thời gian sai gây ngắt oan hoặc dao động (S2 Recoverability). **Hình khớp**: công tắc dao Closed = cần gạt nằm ngang nối hai cực (mạch kín), Open = cần nhấc lên (mạch hở) - đúng chiều với thuật ngữ; dải "Rèn -> cầu dao -> Than" bị cắt đường khi Open (đúng "không gọi bên chậm"); mũi tên ✓ về CLOSED, ✗ về OPEN đúng. Không phát hiện khẳng định sai/thiếu nguồn. Nhịp 10 "thành công thì đóng lại" là đơn giản hoá đã ghi ở fact-check #7.
- **(2) Hình có số script không nêu** (storyboard đã khai là minh hoạ, không phải ngưỡng khuyến nghị):
  - **Bộ đếm 5 ô**: B9 (46-52): CLOSED đếm 0 -> 3/5 ô đen rồi chuyển OPEN; B12: cờ ngưỡng chen sau ô 3 ("đúng") rồi sau ô 1 ("đặt sai, ngắt oan"). Không có chữ số nào trên hình; nhưng "3/5 rồi trip" kèm cờ sau ô 3 có thể bị đọc thành "ngưỡng mặc định = 3 trên 5". VO nói "ngưỡng đặt sẵn" (không số) và chip B12 "tự động theo ngưỡng". Xem lỗi #5 (minor). Không sai kiến thức (S2: ngưỡng cấu hình theo thời gian).
  - **3 yêu cầu thử** (▶▶▶ cạnh người cầm đèn ở HALF-OPEN): VO nói "vài", S2 "limited number"; đọc được là "vài". Đạt (info A).
  - **20 người khuân vác 4x5** ở teaser: số lấy từ outline tập 24, không có chữ số trên hình, plaque không ghi "20". Đạt.
  - **Cầu dao vẽ như công tắc dao (knife switch)**: là biểu tượng cầu dao điện đúng nghĩa, nhất quán B6/B9/B12; không ngụ ý có "công tắc vật lý" trong phần mềm vì chú thích chữ `circuit breaker` đi kèm. Đạt.
- **(3) Vòng đỏ B5**: khung 21.3 (1080x1920): vòng tròn đỏ quanh lò than **trọn vòng**, mép trái cách khung ngoài ~50px, không bị cắt; người đứng nối chuỗi dọc đường. Đạt (lỗi cũ đã hết). Khung 20.9 chưa có vòng (chưa hiện), vòng hiện ~21.0-21.3.
- **(4) Câu kết nhịp 13**: cartouche đỏ 3 dòng: "Biết dừng sớm là cách để" / "một chỗ hỏng không kéo" / "cả làng hỏng theo." -> ghép lại **khớp từng ký tự** với VO nhịp 13 và `story.js` `closing_line` ("Biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo."). Dòng 1 hiện ~73.8, dòng 2 ~74.9, dòng 3 ~75.8, đủ 3 dòng đến 77.3. Cartouche y ~1087-1312 (trên y 1470), x <= ~900; che phần chân người bên dưới tranh nhưng không che chữ nào. Đạt. Nhãn OPINION thể hiện theo thiết kế series (đỏ son + ấn góc).
- **Hook**: tắt tiếng vẫn hiểu (plaque "MỘT LÒ THAN TẮT / cả làng đứng chờ" từ ~0.4s; lò than nguội, hàng người mọc dần dọc lò -> lò rèn -> quầy chợ). Dựng khác mô tả script (script: hàng người nối dài tới cổng chợ; hình: người xuất hiện từ ~2s) nhưng được nhịp 3-5 chứng minh. Không clickbait.
- **Nhãn opinion/experience**: có OPINION ở câu kết (design series); không có EXPERIENCE; chuyện làng hư cấu.
- **Đuôi**: wash 80.78-81.38 -> giấy trắng + ấn; plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 82, 83 có cả hai; plaque y ~950-1120, phụ đề ~1306-1460, không chồng); `tail.json` t0=81.38; SRT cue 46-47 cùng bắt đầu 1:21.38. Đạt.
- **Mô tả**: **chưa có publish.md** (theo yêu cầu không tạo). Nháp trong storyboard có "chân mô tả bắt buộc (làng hư cấu + TTS), bật khai báo AI" (chưa là văn bản đầy đủ). QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở khung nào (không terminal, tab trình duyệt, tên công ty/khách).
- **Mặt trước không xuyên mặt sau**: khung 34.2 (mặt trước), 34.4/34.5 (lật, chỉ bóng mờ), mặt sau 35+ không còn chữ mặt trước. Đạt.
- **License**: LICENSES.md đủ (VCSL + VSCO CC0, mõ 1 lần ghi "xấp xỉ", SFX tổng hợp, font OFL gồm Noto Sans Mono, TTS Apache-2.0 + xác nhận người dùng). Khớp events.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| cascading failure (nhịp 7, ~35s) | "cascading failure" đúng | ok |
| circuit breaker (nhịp 9, ~45s) | đúng | ok |
| **cầu dao** (nhịp 6, 9, 12) | "cầu dao" đúng ở cả 3 chỗ (22.0, 45.2, 68.1) | ok (lần chạy trước của storyboard từng nghe "Tâu giao"; lần này ổn). Vẫn cần tai. |
| Closed (nhịp 9, ~47.5) | "Close" | ASR bỏ âm cuối /d/; **cần tai** nghe "Closed" |
| Open, Half-Open (nhịp 9, 10) | "open", "half open" đúng | ok |
| fail fast, fallback | "fail fast" đúng; "fall back" | ok / chấp nhận (cần tai) |
| **khuân vác** (nhịp 14, ~78s) | "người quân Vắc Chung", "đội" -> "người" | ASR nghe sai rõ; **cần tai** (từ mới, chưa có trong pronunciation.tsv). Cùng câu "phường than" -> "phường thản dữ hết" |
| **dao rèn sẵn** (nhịp 6, 11) | nhịp 6 "giao rèn sẵn", nhịp 11 "giao rèn sẵn" | ASR nghe "d/gi" nhập nhằng; **cần tai** nghe "dao" |
| **ngắt oan** (nhịp 12, ~72s) | "ngắt oan" đúng | ok |
| "Bên gọi" nhịp 8 (~38.3) | "Tuyên gọi" | nghi nhiễu ASR ở đầu nhịp sau lật; **cần tai** (nghe nhầm sẽ mất chủ ngữ) |
| "Biết dừng sớm" nhịp 13 | "Biết rừng sớm" | nhiễu ASR; cần tai |
| "Trong hệ thống" nhịp 7 | đúng | ok |
| "Làng" nhịp 1-2 | "lăng" (nhịp 1, 7), "Làng" nhịp 2 | nhiễu ASR kiểu các tập trước; cần tai |
| "Bác Thiết" | "bác kiết"/"bác thiết" | nhiễu ASR quen thuộc |
| Follow outro | "Follow kênh và ấn thích để không bỏ lỡ video mới" đúng | ok |
| Nhiễu khác ("lò dèn", "phương", "Điều" cho "Chiều", "ngụi") | ASR không dấu/âm d-r | không tính lỗi |

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px (x <= 900), trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~259-440; phụ đề y ~1306-1462; cartouche kết y ~1087-1312; plaque đuôi y ~950-1120.
- Mặt sau: xmax đo được **891** gần như mọi nhịp (<= 900). Ngoại lệ **904** ở 73.0-73.2 (vòng đồng hồ "mở lại quá vội", B12): vượt 4px, vẫn trong vùng an toàn thực tế; info (#6). Chữ mặt sau mono/serif ~44-50px.
- Phụ đề <= 2 dòng ở mọi khung; không chip chồng phụ đề.
- Màu: vàng chỉ dải đất + màu nhân vật; mặt sau không vàng; đỏ chỉ ở khung/vòng (khung trạng thái, ✗, vòng đỏ).
- Nhấp nháy: chỉ hai lần lật (34.16-34.66, 73.40-73.90) và wash/trượt 0.26-0.6s; không > 3 lần/giây.

## Khoảng trống mặt sau (đo pixel, bước 0.2s; "trống" = dưới nội dung cuối đến y 1295)
| Nhịp / thời điểm | Nội dung cuối ở y | Trống dưới | Nhận xét |
|---|---|---|---|
| B7 34.8-35.4 | 663 -> 1044 | 631 -> 251 | tiêu đề + ô đầu, bốn ô đủ ở 35.6 (< 1s). Đạt |
| B8 38.6-39.3 | 663-721 | 632-574 (~33%) | ~0.9s kể từ lúc lật, rồi hiện đồng hồ cát lớn |
| B8 39.4-43.5 | 960 -> 805 -> 915 -> 1025 | 335 -> 490 -> 270 | hai hàng đầu hiện dần; trống 270-490px (14-25%) trong ~4s. Người dựng báo đúng (38.4-40.8): **xác nhận** ở mức 335px (17%) |
| B9 45.6-47.0 | 1095 | 200 | một công tắc lớn giữa khung, hình có nội dung; ổn |
| B9 47.2-47.5 | 682 | 612 (32%) | ~0.4s trước khi vào đủ; ổn |
| **B11 58.4-62.6** | 553 -> 742 -> 801 -> 863 -> 909 | 742 -> 553 -> 494 -> 432 -> 386 | **xác nhận**: ~4.2s nửa dưới (20-39% chiều cao) trống; 58.4-61.2 (2.8s) trống >= 494px. Chỉ biển "TẠM HẾT" + chip fail fast + thanh ngắn ở nửa trên. Thanh dài/đồng hồ cát 61.8, dao 62.8 |
| B12 65.6-68.0 | 1133 | 162; khe 362 dưới tiêu đề | công tắc + người ở y 800-1133, khe giữa tiêu đề và hình 362px (19%); chấp nhận |
| B12 68.2-73.4 | 1134 | 161; khe 201 | ổn |
Tổng: các khoảng thưa rơi vào #1-#2; không khung nào gần như trống kéo dài > 1s ở **đầu** nhịp trừ B11.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 58.4-62.6 (B11) | Nửa dưới mặt sau trống ~4.2s (nội dung chỉ đến y 553-909, trống 386-742px; 58.4-61.2 trống >= 494px) trong khi VO nói "fail fast — lỗi sớm, rẻ, thay vì chờ hết giờ". Người xem tắt tiếng thấy một biển + một chip rồi chờ. Đề xuất: hiện thanh ngắn/thanh dài/đồng hồ cát sớm hơn (~59.5), phóng to khối, hoặc dời nội dung xuống y ~650. | minor |
| 2 | 38.6-43.5 (B8) | Sau lật, 38.6-39.3 chỉ có tiêu đề + hai ô (trống 574-632px); sau đó ba hàng tài nguyên hiện dần (39.4-43.6), nửa dưới trống 270-490px khoảng 4s. Không sai nội dung, nhưng thưa. Đề xuất: hiện hàng `threads` sớm hơn hoặc dời nhóm xuống. | minor |
| 3 | 77.7-80.1 (teaser) | Teaser thưa: 77.7-79.1 chỉ lò than + kho gạo (không người), 79.3 mới 2 người, ~79.7 khoảng 10, **đủ 20 người (4x5) chỉ từ ~80.1**, tức ~0.7s trước wash (80.78). VO nhịp 14 nói "đội khuân vác chung bị phường than giữ hết" từ ~78.5 khi chưa thấy người. Teaser vẫn nhận ra được ở 80.1+ nhưng sát. Đề xuất: bắt đầu thả người sớm ~1s. | minor |
| 4 | 78.5-80.6 (teaser) | Người khuân vác vẽ nón lá đen + cây gậy/giáo dài, đọc như lính canh hơn là phu khuân vác (chưa thấy đòn gánh/bao). Không sai kiến thức (ASSUMPTION). Đề xuất: thêm bao gạo hoặc đòn gánh để "khuân vác" đọc đúng. | minor |
| 5 | 46.0-52.0 (B9), 67-70 (B12) | Bộ đếm 5 ô: 3/5 đen rồi trip OPEN, cờ ngưỡng đặt sau ô 3 -> dễ đọc thành "ngưỡng mặc định = 3/5"; không có nhãn "minh hoạ" trên hình. Script/VO không nêu số; storyboard khai là ASSUMPTION. Đề xuất: giữ (VO nói "ngưỡng đặt sẵn"), hoặc đổi sang đếm không cụ thể (đầy dần bằng thanh). | minor |
| 6 | 73.0-73.2 (B12) | Vòng đồng hồ "mở lại quá vội" lấn tới x 904 (> 900 của quy ước storyboard, vẫn trong ~180px lề thật). | info |
| 7 | SRT cue 46-47 | Cue outro (1:21.38-1:23.80) và disclaimer (1:21.38-1:26.19) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT rời. Cue 43 có xuống dòng trong cue. Giữ như ds13-ds20. | info |
| A | B10 | ▶▶▶ ở HALF-OPEN = ba yêu cầu thử, VO "vài"; minh hoạ. Không phải lỗi. | info |
| B | B1 | Hook dựng khác mô tả script (người mọc dần thay vì hàng nối dài sẵn). Không thêm khẳng định mới. | info |
| C | `pronunciation.tsv` | Chưa có "khuân vác", "dao rèn sẵn", "ngắt oan"; nên thêm dòng (status ear?) sau khi nghe. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"khuân vác"** nhịp 14 (~78.5s): ASR "quân Vắc". Nếu nghe lạc thì tạo lại nhịp 14 (major, vì là từ then chốt của teaser).
2. **"dao rèn sẵn"** (nhịp 6 ~28.5s, nhịp 11 ~62.5s): ASR "giao rèn sẵn" - nghe là "dao" (d) chứ không phải "giao"/"gia"?
3. **"Bên gọi phải chờ bên chậm"** nhịp 8 (~38.3s, ASR "Tuyên gọi"), **"Closed"** nhịp 9 (~47.5s, ASR "Close"), "cầu dao" nhịp 6/9/12, "ngắt oan" nhịp 12, "Biết dừng sớm" nhịp 13, "Làng Đình Sinh", "Follow" (81.4), dấu "—" ở nhịp 5, 7, 11, 12 ngắt nhịp tự nhiên, tiếng mõ đúng một lần (34.34), nhạc có lấn lời.
4. Mốc con của hình/phụ đề đã căn bằng silencedetect/align.py, chưa kiểm bằng tai: B6 (ba ✗, gạt cầu dao, thẻ, dao, thử), B8 (ba hàng), B9 (đếm -> OPEN), B10 (✓/✗), B11 (fail fast / fallback), B12 (đặt sai / mở vội).
5. Xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Sửa #1, #2, #3, #4 trong một lần dựng lại nhỏ nếu người làm muốn; #5 tuỳ. Không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 hoặc 3 (nhịp 8 đầu câu).
