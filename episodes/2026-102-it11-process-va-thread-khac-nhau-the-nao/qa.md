# QA — 2026-102-it11-process-va-thread-khac-nhau-the-nao (IT-11, iso-infographic)

- **Ngày:** 2026-12-08 · **Người kiểm:** qa-reviewer (độc lập, không sửa video/script)
- **File kiểm:** `exports/2026-102-it11-process-va-thread-khac-nhau-the-nao.vi.mp4`, `exports/poster.jpg`, `captions/subtitles_vi.srt` (giống byte với `exports/subtitles_vi.srt`)
- **Cách kiểm:** ffprobe/ffmpeg trên chính mp4; trích frame mỗi 1 s (78 frame) + mỗi 0,5 s ở 3,5–9 s + mỗi 0,2 s quanh 6 điểm chuyển cảnh; crop và xem ở độ phân giải đầy đủ; đo tâm x bằng bounding box mực trên frame đã xuất.
- **Kết quả: FAILED** (0 blocker, 2 major, 8 minor). Gate `qa: failed`. Không đặt `publish-ready`.

**Âm thanh: QA này KHÔNG nghe được audio.** Chỉ đo số (loudness/peak) và đối chiếu ASR/`vo.json`. Mọi nhận xét về giọng đọc, phát âm, nhịp ngắt, nhạc có lấn lời hay không đều chưa được nghe, phải do người nghe.

## Major

| # | Timestamp | Lỗi | Bằng chứng | Đề xuất |
|---|---|---|---|---|
| M1 | 5,5–8,3 s (nhịp 1, hook) | Hình chồng chữ/vật. (a) 5,5–7,3 s: vòng nét đứt "câu hỏi" quanh khối 51 (bán kính 150 px, film.js dòng 179) cắt xuyên dòng `counter = 50` (y≈916–946), gạch qua chữ "counter" và số "50". (b) 6,8–8,3 s: khung diamond nét đứt xanh (viền process) cắt ngang cả hai thread và vòng vàng quanh thread cắt qua que nhãn "Thread A/B: +1". Mọi frame ở 6,0 / 7,0 / 7,5 s đều thấy. | crop 6,0 s và 7,5 s ở 1080×1920 (xem mô tả trên). Treatment có ghi "vòng chấm quanh board rồi thread" nên là chủ ý, nhưng quy tắc QA: chồng chữ ngoài ý đồ đọc được = major, và storyboard không ghi chấp nhận chồng chữ. | Thu nhỏ/dịch vòng và khung để không chạm `counter = 50` và thân thread (hoặc đẩy nhãn ra ngoài), rồi render lại. |
| M2 | 40,4–50,5 s (nhịp 6) | Cờ "ví dụ giả định / minh hoạ theo OSTEP" mất suốt phần dựng lại ví dụ: cờ chỉ có ở nhịp 1 (0–8,3 s). Nhịp 6 dựng lại hai thread đọc 50, ghi 51, số nhấp 52/51 mà không có nhãn ví dụ cho đến khi chữ "ví dụ: 51, không phải 52" hiện ở 50,46 s (tồn tại đến 52,3 s). Khoảng 10 s sơ đồ trông như mô tả sự cố thật. Delta fact-check đã ghi nhận nhưng không nâng thành lỗi; theo bài học QA #2 thì cờ phải hiện suốt phần liên quan. | frame 41–50 s: không có cờ; sheet nhịp 6. | Giữ chip "Ví dụ minh hoạ theo OSTEP" (hoặc "ví dụ") hiện suốt nhịp 6. Chữ mới trên hình cần delta fact-check. |

## Minor

| # | Timestamp | Lỗi | Đề xuất |
|---|---|---|---|
| m1 | 31,3–40,4 s (nhịp 5) | Dòng `if __name__ == "__main__":` hiển thị `==` là một thanh đôi liền (hàng pixel 48 px liên tục, không khe), tức ligature chưa tắt. Quy tắc series: tắt ligature, nhất là `==`. Vẫn đọc ra "==", nhưng trái quy tắc. | Đặt `letterSpacing` ≠ 0 hoặc tắt `liga` cho mono. |
| m2 | 31,3–40,4 s | Cửa sổ code chỉ thấy ~10/18 dòng một lúc (cuộn). Frame đầu của nhịp thấy trọn hai mép cửa sổ nên đạt quy tắc "mở đầu", nhưng khối `ms = ...get_context(...)` và `p = ...` chỉ hiện sau khi cuộn. Chữ code 32 px (< 34 px chuẩn; ghi là mục mở chờ chủ kênh trong production-lemo). Nhãn tên file "share_demo.py" nhưng nội dung là bản rút gọn `share_demo_screen.py` (đã nêu ở delta fact-check, chưa sửa). | Ghi "(rút gọn)" hoặc chấp nhận; xin chủ kênh chốt cỡ code. |
| m3 | 44,7–52,2 s | Phụ đề trễ so với lời đọc theo `words.json`: cue 21–24 trễ +0,4 → +1,0 s (vd. "Đó là race condition, như số 51 lúc đầu." hiện 50,08 s, từ "Đó" nói 49,06 s). Nguyên nhân có vẻ do ép cụm ≥1,8 s. Trong khoảng 5–8 s đầu và nhịp khác lệch ≤0,5 s. | Căn lại mốc cue nhịp 6 theo `words.json`. |
| m4 | 56–62 s (nhịp 7) | Nhãn "Mặc định: kết thúc cả process" nằm sát đỉnh dưới của board (khe ≈3–5 px, chữ nằm trong bóng đổ). Không chồng nhưng rất sát. | Hạ nhãn ≥20 px. |
| m5 | 70–73,7 s (nhịp 8) | Nhãn "PROCESS: bộ nhớ riêng, cách ly" cách đỉnh dưới board ≈8 px; chữ "THREAD: chung bộ nhớ, dễ chia sẻ, dễ đụng nhau" cách phụ đề ≈35 px và lặp gần như nguyên văn phụ đề phía dưới. | Giãn nhãn; có thể chấp nhận phần lặp. |
| m6 | 37–40,4 s (nhịp 5) | Nhãn "Process con có vùng nhớ riêng" (34 px, y≈1250–1268) cách ghim phụ đề (y≈1283) ≈15 px, sát. Mọi nhịp: ghim nhỏ đặt đúng trên viền trên của hộp phụ đề (cả frame 0: ghim đè viền hộp "Hai thread cùng cộng 1…"). Đây là chi tiết thiết kế cố định, nhưng đọc như chạm hộp. | Nâng nhãn hoặc bỏ ghim. |
| m7 | storyboard / assets | `assets/LICENSES.md` và `video/CREDITS` liệt kê Jost + JetBrains Mono nhưng không có Inter, font chính của toàn bộ chữ (Inter.ttf do `fonts.sh` tải). Cần thêm dòng Inter (SIL OFL 1.1). | Bổ sung license. |
| m8 | storyboard | Treatment dự kiến khung hình tròn "khung trong khung" ở nhịp 6; bản cuối bỏ. Không ảnh hưởng nội dung; ghi chú để storyboard/treatment không còn mâu thuẫn (dòng 45 TREATMENT). | Cập nhật tài liệu. |

## Checklist

### Nội dung
- [x] Chữ/số/code trên màn hình khớp bảng "Chữ trên màn hình" của storyboard và script đã pass: tiêu đề từng nhịp, nhãn, "Kỳ vọng: 52 / Có thể ra: 51", "ví dụ: 51, không phải 52", `sau thread : 1`, `sau process: 1`, chú giải nhịp 8. Mọi số bằng chữ số. Code hiển thị khớp bản đã kiểm (chỉ lệch `==` ligature, m1).
- [~] Phụ đề: 34 cue (gồm outro). Khớp lời đọc/script, đúng chính tả thuật ngữ, NFC, ≤2 dòng, ≤30 ký tự/dòng, mọi cụm ≥1,65 s (≥1,4 s). Lệch thời gian ở nhịp 6 (m3). Không có cue phủ đè nhau (gap ≤0,15 s ở ranh giới nhịp).
- [~] Giọng TTS: **chưa nghe được**. `vo.json`: `tts_text` không còn chữ số (một→, năm mươi, năm mươi hai, năm mươi mốt). `asr_diffs` còn ở: `fork`→"forb" (nhịp 3; Whisper-vi nghe "Linux South Forb"), `cha`→"chà", `con`→"còn", `chung`→"trung", `sinh tín`→"xinh tiến", `thử`→"thứ". **Danh sách người nghe phải kiểm:** fork, heap, stack, data, shared memory, race condition, Linux, Python, process, thread; "process cha và con"; "chung bộ nhớ"; "sinh tín hiệu lỗi"; số "năm mươi mốt / năm mươi hai"; nhịp ngắt giữa "Vì sao?" và "Hãy so sánh". `pronunciation.tsv` đang ở trạng thái `ear?` cho mọi dòng, `fork`/`heap` có ghi en_check FAIL.
- [ ] Mô tả có dòng TTS (và "làng hư cấu" với Đình Sinh): **chưa có `publish.md`** (chưa tới bước publish). Tập tech-shorts, không cần dòng "làng hư cấu". Nhãn "Giọng đọc tạo bằng TTS (AI)" có trên cảnh outro.
- [x] Nhãn opinion/experience: không có `[OPINION]`/`[EXPERIENCE]` trong script; không cần. Hedge còn giữ: "có thể ra 51", "có thể dùng shared memory", "thường không kéo", "mặc định". Nhãn ví dụ: xem M2.
- [x] Không PII/thông tin nhạy cảm ở bất kỳ frame nào (nền kem, hình iso vẽ bằng code, không terminal/tab).

### Kỹ thuật (đo thật)
- [x] H.264 High, yuv420p tv bt709, **1080×1920**, **24 fps** (r=avg=24/1; docs/04 cho phép 24 fps với Lemo, chưa xác nhận trên nền tảng), AAC-LC 48 kHz stereo. Video 77,542 s / audio 77,500 s (lệch 0,04 s). Độ dài 77,54 s (≤ 88 s mục tiêu; kết thúc lời đọc 73,74 s, outro 73,74–76,54 s). Bitrate video 527 kbps (đồ hoạ phẳng, crop không thấy artifact).
- [x] Loudness (ebur128): **−14,1 LUFS** integrated, LRA 1,7 LU, **true peak −2,3 dBTP** (≤ −1,5), volumedetect max −2,3 dB, không clip. Nhạc có lấn lời hay không: **chưa nghe**; số liệu mix (nhạc ≈14 dB dưới lời theo production-lemo) chưa kiểm bằng tai.
- Poster `exports/poster.jpg` (3,4 s): đủ thông tin chính, không phải khung chuyển động; đạt.

### Khả năng xem
- [~] **Căn giữa x=540 (đo trên mp4, bbox mực, kỳ vọng 540 ±1):** hook cờ OSTEP 299–780 → 539,5; platform nhịp 1 190–889 → 539,5; nhãn Thread A/B (283–798) → 540,5; hai thẻ Kỳ vọng/Có thể ra 179–900 → 539,5; phụ đề (hộp) nhịp 1–8: 539,5–540,0 ở mọi cue ổn định (đo 70 frame; giá trị 549 chỉ ở frame đang gõ chữ, hộp không lệch); tiêu đề nhịp 2 `PROCESS` 334–746 → 540,0, dòng phụ 307–772 → 539,5, "Không gian địa chỉ riêng" 325–754 → 539,5; tiêu đề nhịp 3 214–865, 4 210–869, 6 247–832, 7 210–869, đầu nhịp 8 `PROCESS` 380–699: tất cả 539,5; khung code 179–900 → 539,5; tên file 370–709 → 539,5; platform nhịp 3/4/5/6/7/8: 539,5 (hàng pixel rộng nhất); nhãn nhịp 8 PROCESS 239–840, THREAD 307–772 → 539,5; **outro (75,5 s, producer chưa đo): khung 179–900 → 539,5; nhãn "Giọng đọc tạo bằng TTS (AI)" 328–751 → 539,5; board 440–639 → 539,5; chữ dòng 2 232–848 → 540**. Vật lệch trong board nhịp 2 (tệp trái, process phải) và cặp process nhịp 3 là có chủ ý, được ghi ở storyboard dòng 3; platform vẫn giữ 539,5. Đạt, trừ ghi chú "cụm vật nhịp 2 hợp lực tâm ≈578" đã được storyboard chấp nhận.
- [~] Safe zone: chữ nằm trong x 179–900; phụ đề y 1290–1437 (≤1440); không có chip/nhãn ở y≈1430–1465 (khác bài học #3). Nhãn nhỏ nhất đo bằng mắt/film.js: 34 px; phụ đề 42 px; code 32 px (m2). Vùng trống lớn y<290 và y>1440 là chủ ý (UI nền tảng).
- [ ] **Chồng hình/chữ:** M1 (major). Các chuyển cảnh 13,4 / 22,1 / 31,3 / 40,4 / 52,3 / 62,3 / 73,7 s (mỗi 0,2 s) xem ở độ phân giải đủ: board cũ mờ rồi trượt, không đè chữ lên nhau. Khe sát: m4, m5, m6.
- [x] Hook 3 s đầu: frame 0 hiện trọn bảng 50, Thread A/B +1, "Kỳ vọng: 52", "Có thể ra: 51", cờ OSTEP; đoán được ý khi tắt tiếng. Không chip mã tập; số bằng chữ số (quy tắc người dùng 1, 2, 3). (Chip +1 rơi vào ở 0,4–2 s và ghim nhỏ chạm viền hộp phụ đề: m6.)
- [x] Nhấp nháy: nhịp 6 đổi 52/51 (xanh/đỏ) ≈4 lần/1,7 s (≈1,2 Hz), dưới ngưỡng gây khó chịu; không có flash toàn khung (scene-cut >0,25: 0 lần).

## Mục producer tự báo, đã kiểm chứng
- 24 fps, 77,54 s: **đúng** (24/1; 77,542 s).
- Font Inter, chữ nhỏ nhất 34 px, code 32 px: **đúng** theo film.js (không đo lại từng glyph); Inter thiếu license (m7).
- Khung outro 75,5 s: đã đo, **căn giữa 539,5**.
- Outro không có phụ đề vì câu nằm trên thẻ: đúng; SRT vẫn có cue outro 73,74–76,79 s.
- Vật lệch có chủ ý nhịp 2: **có ghi trong storyboard** (dòng 3).
- Khung "vòng tròn" nhịp 6 đã bỏ so với treatment: đúng, treatment dòng 45 chưa cập nhật (m8). Đồng thời vòng ở nhịp 1 vẫn còn và gây M1.
- "Đã sửa" các lỗi cũ: delta fact-check ghi "ví dụ: 51, không phải 52" và "có thể dùng shared memory"; cả hai đã có trên mp4/srt (đã thấy).

## Sửa rồi cần gì
Sau khi sửa M1/M2 (đổi hình), tập chưa qua QA độc lập cho phần đã sửa: cần chạy lại delta QA (frame 5–9 s, 40–53 s, đo lại tâm, ebur128). Gate `qa` đang `failed`. Không đặt stage publish-ready; `publish.md` + danh sách người nghe vẫn là bước sau.

## Sửa sau QA lần 1 (motion-producer, 2026-12-08)

Build lại bằng `video/build.sh` (check-layout: 776 khung, 0 lỗi, maxCenterError 0), `loudnorm.py` chạy một lần trên bản mux cuối (LOUDNORM_TP −2,5). Số đo dưới đây lấy **trên mp4 xuất ra** (ffmpeg trích khung, bbox mực), không phải trên canvas. `status.yaml: gates.qa` giữ `failed`; QA độc lập cần chạy lại delta.

| # | Trạng thái | Cách sửa | Đo trên mp4 |
|---|---|---|---|
| M1 | đã sửa | (a) Vòng "câu hỏi" thành elip dẹt (124×100 px) bao khối, nét đứt bỏ hai khe ở chỗ que nối thread. (b) Khung xanh process vẽ trên rìa board nhưng dừng cách mỗi thread ≈3,2 đơn vị (không cắt thread), mờ dần trước khi vòng thread xuất hiện (6,79–7,2 s). (c) Vòng vàng quanh thread (elip 56×66 px, hiện dần bằng alpha) chừa khe ở đỉnh (que nhãn) và phía que nối. | Khung 5–9 s mỗi 0,25 s xem ở độ phân giải đầy đủ: không còn nét nào cắt `counter = 50`, nhãn Thread A/B hay thân thread. Đáy elip y=896, chữ `counter = 50` bắt đầu y=916 (khe 20 px). Cờ 292–360, tâm 539,5; nhãn thread 282–796 (tâm 539,0); thẻ Kỳ vọng/Có thể ra 180–900 (540,0); hộp phụ đề 539,5. |
| M2 | đã sửa | Cờ "Ví dụ minh hoạ theo OSTEP" (cùng plate, cùng chữ) hiện suốt nhịp 6, đặt y=392–460, dưới tiêu đề "Chia sẻ dễ, dễ đụng nhau" (khe ≥ 40 px), ra vào cùng cảnh. "ví dụ: 51, không phải 52" giữ nguyên. | Khung 40–53 s mỗi 0,25 s: cờ có từ 40,5 s đến hết cảnh (≈52 s); x 300–779, tâm 539,5; tiêu đề 248–831 (539,5); thẻ "ví dụ: 51…" 286–793 (539,5); không đè thẻ 51/50, tiêu đề, race condition. |
| m1 | đã sửa | Code vẽ từng ký tự theo bước mono: `==` thành hai dấu `=` rời. | Khung 31,9 s (mp4): `__name__ == "__main__"` thấy hai dấu rời. |
| m2 | một phần | Nhãn thành `share_demo.py (rút gọn)` (plate 266–814, tâm 540,0). Cỡ code 32 px vẫn là mục mở chờ chủ kênh. | |
| m3 | đã sửa | `prepare.py`: nhịp 6 dùng sàn cue 1,42 s thay 1,8 s (`MIN_CUE`). Mốc cue 21–24: 44,30 / 45,78 / 47,76 / 49,18 s (trước 44,68 / 46,48 / 48,28 / 50,08); lệch so với `words.json` còn ≤ 0,12 s. Mọi cue ≥ 1,4 s; hits và cuts không đổi (so sánh timeline cũ/mới). | SRT khớp bản trong exports. |
| m4 | đã sửa | "Mặc định: kết thúc cả process" hạ từ y=815 xuống 840. | Khe trên 16 px, dưới 18 px (trước 3–5 px). |
| m5 | đã sửa | "PROCESS: bộ nhớ riêng, cách ly" hạ từ 735 xuống 766. | Khe trên 22 px, dưới 23 px (trước 8 px). Phần lặp với phụ đề giữ nguyên (chấp nhận). |
| m6 | đã sửa | Diorama nhịp 5 nâng 20 px và thu nền 5,4→4,9; nhãn "Process con có vùng nhớ riêng" y=1260. Ghim nhỏ trên viền hộp phụ đề là chi tiết thiết kế cố định, giữ. | Khe trên 15 px (đáy board 1221 → nhãn 1236), khe dưới 17 px (nhãn 1265 → ghim 1283); đỉnh phòng cách dải output ≥ 15 px. |
| m7 | đã sửa | Thêm Inter (SIL OFL 1.1, The Inter Project Authors; kiểm `OFL.txt` tại commit google/fonts ghim trong `fonts.sh`) vào `assets/LICENSES.md` và `video/CREDITS`. | |
| m8 | đã sửa | `TREATMENT.md` dòng 45 (và dòng beat 5,5–7,9 s) cập nhật: không có khung tròn nhịp 6. | |

Âm thanh/kỹ thuật bản mới: H.264 yuv420p 1080×1920 24 fps, 77,54 s; −14,1 LUFS, LRA 1,7 LU, true peak −2,3 dBTP (≤ −1,5). Vẫn **chưa nghe** (danh sách người nghe ở trên không đổi).

Chữ mới trên hình cần delta fact-check: `share_demo.py (rút gọn)`; cờ "Ví dụ minh hoạ theo OSTEP" xuất hiện thêm ở nhịp 6 (cùng chuỗi chữ đã pass).

## QA lần 2 (qa-reviewer độc lập, 2026-12-08)

**Kết quả: PASSED** (0 blocker, 0 major, 3 minor mới). Gate `qa: passed`. Không đặt `publish-ready`. File kiểm: mp4 hiện tại (1080×1920, 24 fps, 1861 frame, 77,54 s), `captions/subtitles_vi.srt` (giống byte `exports/subtitles_vi.srt`), `exports/poster.jpg`. Cách kiểm: trích frame mỗi 0,25 s ở 5–9 s và 40–53 s (crop 780×420 và frame cả khung), mỗi 0,5 s toàn phim, bbox mực trên frame mp4. **Không nghe được audio**: mọi nhận xét giọng/nhạc chưa nghe.

### Kiểm lại lỗi lần 1
| # | Kết quả | Bằng chứng |
|---|---|---|
| M1 | **Đã sửa** | 5–9 s: elip nét đứt (5,5–7,3 s) kết thúc trên chữ `counter = 50`, không chạm; khung xanh process (8,0–8,5 s) chỉ chạy quanh rìa board, không cắt thread/chữ; vòng vàng quanh thread (8,5–9,5 s) có khe đỉnh, que nhãn "Thread A/B: +1" đọc trọn, không bị cắt. Đã xem 16 frame ở độ phân giải đủ. |
| M2 | **Đã sửa** | Cờ "Ví dụ minh hoạ theo OSTEP" có ở mọi frame 40,5–51,5 s (đo bbox 299–780 × y 391–460, tâm 539,5, không đổi); biến mất ở 51,75 s cùng cảnh. Khe cờ–tiêu đề (đáy 351 → đỉnh 391) = 40 px; không đè thẻ 51/51 (y 551–616). "ví dụ: 51, không phải 52" hiện ~50,5–51,5 s, khe với hộp phụ đề 21 px. |
| m1 | Đã sửa | `==` hiện hai dấu `=` rời (frame 32 s). |
| m2 | Một phần | Nhãn `share_demo.py (rút gọn)` có; cỡ code 32 px vẫn chờ chủ kênh; cửa sổ code vẫn cuộn (chấp nhận). |
| m3 | Đã sửa | SRT cue 21–24 mốc 44,30 / 45,78 / 47,76 / 49,18 s khớp `words.json` ("Hai" 44,30; "thì" 45,78). 34 cue, mọi cue ≥ 1,42 s, ≤ 2 dòng × ≤ 30 ký tự, không chồng. |
| m4/m5/m6 | Đã sửa | Nhìn frame 58, 67, 72, 38 s: nhãn hết dính đáy board (khe ≥ 15 px). |
| m7 | Đã sửa | Inter có trong `assets/LICENSES.md` và `video/CREDITS`. |
| m8 | Producer báo đã sửa treatment (không kiểm sâu). |

### Căn giữa (bbox mực trên mp4, kỳ vọng 540 ±1 -> 539,5 hoặc 540)
Cờ 299–780 (539,5, toàn nhịp 6); tiêu đề nhịp 6 247–832 (539,5); thẻ 51/51 328–751 (539,5); "race condition" 330–749 (539,5); thẻ "ví dụ: 51…" 286–793 (539,5); hộp phụ đề ở mọi cue ổn định 539,5 (các giá trị 547–549 chỉ ở frame đang gõ chữ); tiêu đề các nhịp 1–8: 539,0–539,5 (khung code nhịp 5: 191–887 = 539,0); hook: cờ 539,5. **Outro 75,5 s (đo lần này):** khung 179–900 = 539,5; nhãn TTS 328–751 = 539,5; board (không bóng) 332–747 = 539,5. Board kể cả bóng đổ nghiêng sang phải (ngưỡng thấp) = 544,5: do bóng đổ đặt chủ ý, thân board đúng tâm; không tính lỗi.

### Hồi quy toàn phim
- Hook: frame 0 có đủ bảng 50, Thread A/B +1, "Kỳ vọng: 52", "Có thể ra: 51", cờ OSTEP. Poster xem: đủ thông tin. Đạt.
- Cờ "ví dụ" nhịp 1 và nhịp 6: có. Nhịp 3 "có thể dùng shared memory" (SRT cue 10 + hộp phụ đề): có. Nhịp 6 "ví dụ: 51, không phải 52": có.
- Chuyển cảnh: các frame ở 8,0 / 13,0 / 21,5 / 31 / 40 / 52 / 58 / 62 / 69 s: cảnh cũ mờ trước khi cảnh mới vào, không chồng chữ.
- Chữ nhỏ nhất: nhãn ≥ 34 px, phụ đề 42 px, code 32 px (mục chờ chủ kênh); chữ nằm trong x 179–900; không chip y≈1430–1465 (hộp phụ đề kết thúc y 1438).
- Phụ đề khớp `words.json`/script; chính tả thuật ngữ đúng (fork, shared memory, heap, stack, race condition).
- Kỹ thuật: H.264 yuv420p, 1080×1920, 24/1 fps, 1861 frame, AAC 48 kHz; video 77,542 s / audio 77,500 s. ebur128 đo lại: **−14,1 LUFS**, LRA 1,7 LU, **true peak −2,3 dBTP** (≤ −1,5). loudnorm chạy một lần (không thấy dấu hiệu nén/chồng: LRA thấp bình thường với VO). Nhấp nháy: không flash toàn khung, nhịp đổi 52/51 ≈1,2 Hz.
- PII: không có.

### Minor mới (không chặn)
- n1: 32,0 s (nhịp 5): "mái" xanh trong suốt của process con pop-in có overshoot, đỉnh mái tới sát cạnh dưới thanh terminal (khoảng 0,2–0,3 s, rồi hạ về chỗ). Thoáng qua, không che chữ.
- n2: thanh terminal đen ở nhịp 5 trống ~3,3 s (31,3–34,6 s) trước khi hiện `sau thread : 1`; có thể điền hoặc chấp nhận.
- n3: cỡ chữ code 32 px < 34 px chuẩn vẫn chờ chủ kênh chốt.

### Âm thanh/phát âm: PHẢI do người nghe (chưa nghe)
fork (Whisper nghe "forb"), heap, stack, data, shared memory, race condition, Linux, SIGSEGV, Python, process, thread; "process cha và con" (cha/chà); "chung bộ nhớ" (chung/trung); "sinh tín hiệu lỗi"; "năm mươi mốt / năm mươi hai"; nhịp ngắt "Vì sao?" – "Hãy so sánh"; nhạc có lấn lời không. Cần điền `pronunciation.tsv` (đang `ear?`). `publish.md` (dòng TTS) chưa có, là bước sau.
