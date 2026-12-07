# QA — SEC-09 CORS có phải cơ chế bảo mật API? (render 2026-12-07, 77,50 s, 24 fps; bản đã sửa md1/md2 phụ đề)

- **Người kiểm:** qa-reviewer độc lập. Chỉ đo và xem trên `exports/sec09-cors-co-phai-co-che-bao-mat-api.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`; không sửa video/nội dung.
- **Phương pháp:** ffprobe/ffmpeg (ebur128, astats, silencedetect, signalstats), trích khung 2 fps (155 khung 1080×1920) + 24 fps quanh 8 điểm chuyển cảnh (6,2; 14,65; 24,55; 32,38; 41,95; 51,85; 61,03 giây) + 24 fps quanh nhịp 4 (27–29), nhịp 3b (20,8–22,8), nhịp 7b (58,5–61,5); đo mực bằng PIL/numpy (tâm x, bbox, độ tương phản WCAG); xem full-res các khung hook, B2c, B3a, B3b, B3c, B4a/b, B5, B6a/c, B7a/b, B8, outro, poster. Không nghe được audio: phần phát âm chỉ liệt kê danh sách người nghe (mục 6).

## KẾT LUẬN (vòng 1, đã được thay thế bởi mục "QA delta" cuối file): KHÔNG ĐẠT (0 blocker, 4 major, 9 minor)

Nội dung, số liệu, nhãn bắt buộc, phụ đề, âm lượng và phần lớn bố cục đạt. Bốn major là lỗi dựng/đóng gói, không phải lỗi nội dung kỹ thuật: (M1) moov ở cuối file; (M2, M3) hai nhãn bắt buộc hiện < 1,2 s; (M4) cụm biểu tượng nhịp 3c lệch tâm. Sửa 4 mục rồi chạy lại QA delta (M1 chỉ cần remux `-c copy -movflags +faststart`, không render lại).

---

## Lỗi

### MAJOR

| # | Thời điểm | Lỗi | Bằng chứng | Đề xuất |
|---|---|---|---|---|
| M1 | toàn file | **moov nằm cuối file**: thứ tự atom `ftyp(0) free(32) mdat(40, 6.83 MB) moov(6.832.643)`. Yêu cầu moov đầu file không đạt. `video/build.sh` của SEC-09 không có bước `-movflags +faststart` (SEC-05, SEC-07 có). | đọc atom bằng Python | Thêm `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4` vào cuối build.sh (như SEC-07 dòng 23). Không cần dựng lại hình/tiếng. |
| M2 | ≈ 28,0 – 28,5 s (B4a) | **`Không chặn việc gửi` (`cap_send`) hiện ≈ 0,5 s** (đo 24 fps: vùng chữ có mực từ 28,08 đến 28,50, ngay sau đó bị thay bằng `Trình duyệt chặn JS đọc phản hồi`). docs/04: ≥ 1,2 s/overlay, ≈ 0,3 s/từ (4 từ ≈ 1,2 s). Đây là một trong hai chữ chốt của nhịp 4 trong bảng chữ trên hình (`cap_send`, fact-check "script"). Giảm nhẹ: ý tương tự còn ở dòng trên `Yêu cầu đơn giản (vd. GET thường): vẫn tới máy chủ` và phụ đề, nên người xem không mất ý, nhưng vẫn là chữ bắt buộc bị nháy. | khung 24 fps 27,0–29,0; `/tmp/qa95/b4cap.png` (t=28,2) | Vào `cap_send` sớm ≥ 0,8 s (≈ 27,2, ngay khi mũi tên yêu cầu có tick) hoặc giữ đến ≥ 29,2 và đẩy `cap_block` muộn hơn (nhịp 4 còn dư thời gian đến 32,4). |
| M3 | ≈ 21,5 – 22,05 s (B3b) | **Nhãn bắt buộc `dữ liệu giả` hiện ≈ 0,4–0,5 s** (đủ sáng 21,68–22,05; vào bằng thu nhỏ từ ≈ 21,5) rồi biến mất khi chuyển B3c; B3c (22,5–24,6 s) có `b'{}'` ✓ nhưng không còn nhãn. Script/fact-check D5 yêu cầu nhãn "dữ liệu giả" ở nhịp 3. Giảm nhẹ: `b'{}'` là dict rỗng, nhãn có 6 s ở hook. | khung 24 fps 20,8–22,8; `/tmp/qa95/b3b.png` | Cho `lbl_fake` vào cùng `out_body` (≈ 21,3) và giữ qua B3c đến ≥ 23,2 (≥ 1,5 s), hoặc dời thêm cùng `out_body` ở B3c. |
| M4 | 22,0 – 24,6 s (B3c) | **Cụm biểu tượng chính lệch tâm x**: đĩa mặt trời tâm 539,5 (chuẩn), nhưng giấy-Python (x 316–483, tâm 399,5) + trình duyệt mờ bị gạch ✗ (x 590–809, tâm 699,5) tạo cụm bbox 316–809, **tâm 562,5** (trung điểm hai biểu tượng 549,5), lệch +10…+23 px so với trục 540. Trục lệch không ghi trong storyboard ("Chỗ lệch có chủ ý" không nhắc nhịp 3c). Mắt thấy: lề trái trong đĩa 35 px, ngoài đĩa bên phải 79 px. | khung 22,0; 22,5; 23,5; 24,0 (đo mực) | Dời cụm sang trái để bbox cụm (hoặc trung điểm hai tâm, theo cách căn đã dùng ở các beat khác) = 540 ± 1; hoặc ghi vào storyboard nếu muốn giữ. |

### MINOR

| # | Thời điểm | Lỗi | Đề xuất |
|---|---|---|---|
| m1 | 48,4 – 51,9 s (B6c) | **Hàng 2** (`token giả` + khoá, `/private`, `có token`, `→`, `dữ liệu giả` ✓): bbox 211–856, tâm **533,5** (lề trong tấm 31 trái / 44 phải), lệch −6,5 px; hàng 1 (`/private … 401 ✗`) 245–832, tâm 538,5 (−1,5). Quy ước "căn theo nhóm ✓/✗" thì cả nhóm phải = 540 ± 1. | Căn lại theo bbox cả nhóm (cộng ≈ +6,5 px hàng 2, +1,5 hàng 1). |
| m2 | 59,75 – 61,17 s (B7b) | `Chỉ cho origin cần thiết` + ✓ (`row_good`) đủ rõ ≈ **1,33 s** (59,75–61,08; 61,08–61,17 bắt đầu mảnh vỡ chuyển cảnh), 5 từ, dưới mục tiêu ≥ 1,5 s và ≈ 1,5 s theo 0,3 s/từ; cùng chữ đang ở phụ đề cùng lúc. Chốt phân loại: **minor** (đọc được vì 5 từ, trùng VO/phụ đề; không phải chữ duy nhất). | Vào sớm ≥ 0,3 s (≈ 59,4) khi bỏ bớt thời gian gate B7a. |
| m3 | 40,4 – 41,95 s (B5c) | `Yêu cầu thật: chỉ gửi nếu preflight qua` (`arr2`, 9 từ) hiện ≈ **1,5 s** (khung 40,0 là hộp rỗng; chữ đầy đủ từ ≈ 40,4). 0,3 s/từ cần ≈ 2,7 s; trùng với phụ đề cùng lúc. | Vào sớm ≥ 0,6 s (≈ 39,8, sau tick 39,75) nếu đủ chỗ. |
| m4 | 7,0 – 14,7 s (B2) và 15,0 – 24,6 s (B3) | **D18 `other.example` hai vai** (xem mục "Đánh giá D18"): rủi ro hiểu nhầm có thật nhưng không sai sự thật. | Đổi thẻ dưới B2 thành tên khác (vd. `api.example`) hoặc thêm nhãn "máy chủ dữ liệu" ở B2; ghi vào storyboard nếu giữ. |
| m5 | 52,5 – 60,5 s (B7) | Thẻ ID `đăng nhập` (x 188–256) cách mép tấm 6–8 px (tấm 180/182); các đĩa đi qua cổng chồng lên hai cột cổng và ở nhịp 7b một đĩa bị cột cắt thành nửa vòng (59,6 – 60,6 s, trông như lỗi vẽ). Là ý đồ "đi qua cổng" nhưng sát. | Lùi thẻ ID ≥ 16 px vào trong; cho đĩa rơi trước/sau cột thay vì giao nhau. |
| m6 | 28,5 – 32,4 s (B4b) và 40,5 – 42,0 s (B5c) | Đầu mũi tên + chấm vàng chạm thanh chốt chặn (B4b, mũi tên dừng tại chốt: ý đồ) và chấm vàng của mũi tên 2 sát đáy chip `Mô phỏng` (≈ 8 px; B5c 40,5). Chữ không bị đè. | Cách chip ≥ 16 px. |
| m7 | toàn phim | Chữ nhỏ: code 34 px (docs/04 ≥ 36), nhãn/chip/`trình duyệt`/`máy chủ`/`Nguồn: …` ≈ 28–32 px (docs/04 nội dung ≥ 44). **Mục mở đã biết** (khung 720 px, hết sức tận dụng; đã ghi ở storyboard). Không tính vào failed. | Chủ kênh duyệt. |
| m8 | toàn phim | **Poster** (`poster.jpg`, B6c t = 51,0): nền lục (83,166,94) trong poster so với (75,152,90) trong mp4 (thiết kế (79,154,95)); lệch +8/+14/+4 do chuyển đổi dải màu khác mp4. Cùng bố cục, chữ đúng. | Lấy poster từ cùng đường chuyển màu với mp4 (ffmpeg từ mp4) nếu muốn màu khớp. |
| m9 | toàn file | Khoảng cách keyframe lớn: chỉ 9 keyframe trong 77,5 s (≈ 8,6 s/GOP); seek/scrub kém. Chưa chặn nền tảng (re-encode khi đăng). | Thêm `-g 48` (2 s) khi render lại. |

---

## Số đo (đo lại, không dùng số của producer)

| Mục | Kết quả | Đạt? |
|---|---|---|
| Độ phân giải / fps | 1080×1920, 24/1 CFR (nb_frames 1860), avg=r_frame_rate | đạt (24 fps theo series; docs/04 nêu 30 fps, chưa xác nhận từng nền tảng) |
| Codec | H.264 High level 5.0, `yuv420p`, range tv, bt709/bt709/bt709; AAC-LC 48 kHz stereo 195 kb/s; video 511 kb/s | đạt |
| Thời lượng | video 77,500 s; audio 77,400 s; VO kết thúc 72,82; outro 73,72–76,52 (khớp vo.json). VO ≤ 82, tổng ≤ 88 | đạt |
| Atom | `ftyp, free, mdat, moov` (moov cuối) | **không đạt (M1)** |
| Loudness (AAC xuất ra) | −14,1 LUFS, LRA 1,9 LU, true peak −2,2 dBTP (≤ −1,5), Peak sample −2,16 dB | đạt |
| Khoảng lặng | không có khe < −45 dB dài ≥ 0,25 s trừ đuôi 77,12–77,40 (≤ 0,4 s sau outro) | đạt |
| Lời bị cắt? | tương quan bao năng lượng giữa mix và `vo.vi.wav` từng nhịp 0,75–0,91 (nhịp 8 thấp nhất 0,75 vì nhạc); lời còn có mặt đến 0,15–0,3 s cuối mỗi nhịp, không cắt | đạt |
| Nhạc so với lời | trong khe lặng giữa các nhịp (0,3 s) mix = −19…−20 dB RMS (nhạc "nở" lên ngang mức lời trung bình trong mix ≈ −18 dB); trong khe lời mức nhạc+foley trung vị −24,6 dB (≈ 7 dB dưới lời). Không đo được riêng nhạc trong lúc lời đang nói (ước lượng 3 dB là sai số hồi quy, không tin). Chưa nghe | cần người nghe (mục 6) |
| Màu nền thật trên mp4 | đất nung (214,100,53) (thiết kế 217,102,58); lục (75,152,90) (79,154,95); mực chương B8 (26,35,45); kem chữ (238,235,216) (thiết kế 242,236,222). Sai lệch ≤ 5 mức mỗi kênh (làm tròn bt709 tv) | đạt |
| Chuyển cảnh | 8 cú quét ô: bước nhảy Y trung bình lớn nhất 21,7/255 (8,5 %) tại 42,12 và 61,21; không có hai bước > 20 liên tiếp, không có chớp > 3 lần/giây | đạt (không nguy cơ nhấp nháy) |
| Tương phản (WCAG, đo mp4) | phụ đề B1/B3 8,9; B2/B4/B7 10,6; B6 8,7; B8/outro 16,8; nhãn TTS 15,5; code 13,0; hàng 401 12,5; chip `Mô phỏng` 13,5; chip tag 15,4; opinion 15,3. Tất cả ≥ 7 | đạt |
| Safe zone | mọi chữ/tấm trong x 180–900 và y 250–1470 (phụ đề pill y 1315–1440, nhãn TTS y 1253–1298, tag y 296–336); chỉ vệt quét chuyển cảnh và nền ngoài vùng (không chữ cần đọc) | đạt |
| Phụ đề SRT | 31 cụm; ≤ 2 dòng, dòng dài nhất 30 ký tự; mọi cụm ≥ 1,5 s (ngắn nhất 1,60 s); đọc 20–22 cps ở 5 cụm 41–51 ký tự/2 s; khớp từng chữ với 8 nhịp của `vo.json` (NFC, so token: True) + câu outro; khớp từng chữ cột VO của `script.vi.md` v1.1 (True); "401" viết số; chấm câu sau sửa md1 (cụm 18 `…trả 401,` / cụm 19 `dù origin được phép. Có token thì được dữ liệu.`) và md2 (cụm 27 kết `hay không.`) đúng | đạt |
| Tâm mực x (đo trên mp4, 155 khung) | phụ đề pill 539,0–540,0 (mọi khung ≤ 1 px; đa số 539,5); tag chương 539,5; `API`/badge/nhãn curl/res_body/cond_token/`dữ liệu giả` ở hook 539,0–540,0; nhóm `✓ đọc được` 539 (cả nhóm); tấm B1/B2/B4–B7 180–899 hoặc 182–897 (539,5); tấm code B3a 257–822 và B3b 237–842 (539,5); `Python, không phải trình duyệt` 539,5; tấm B8 x180–900; nhãn TTS 539,5; câu outro 539,5; đĩa B3c 539,5; mũi tên B1 470/610, B4 450/630, B5 300/780 (đối xứng 540) | đạt, trừ M4 (B3c, +10…+23), m1 (B6c hàng 2, −6,5) |

---

## Checklist

### Nội dung
- [x] **Chữ trên hình khớp bảng đã fact-check** (đối chiếu từng khung với bảng storyboard + "Delta chữ trên hình" D1–D18): `curl 8.7.1, chạy thật trên máy local` (B1), 3 dòng curl (dòng dài nhất 33 ký tự, đo ink 200–878 = **678 px**, trong tấm 180–900, lề phải 22 px), `đọc được` ✓, `{"data": "du lieu gia"}`, `khi API không đòi token`, `dữ liệu giả` (B1), `Thông thường: JS origin khác không được đọc` (B2b), header ACAO 2 dòng, `CORS: máy chủ cho origin nào đọc`, `Nguồn: MDN`, `Demo · Python 3` **chỉ ở B3a** (15,0–18,3), code (a) 4 dòng và code (b) 7 dòng đúng văn bản `onscreen_sec09.py`, `b'{}'` ✓ `origin lạ vẫn đọc được`, `Python, không phải trình duyệt`, `Yêu cầu đơn giản (vd. GET thường): vẫn tới máy chủ`, `Mô phỏng` (B4 và B5, gắn ngay chốt chặn/khối trình duyệt), `Kèm Authorization → preflight`, `OPTIONS: hỏi trước`, `/private … 401 ✗`, `Origin: http://app.example` (chip), `token giả`, `Kiểm quyền ở từng endpoint (OWASP)`, `Nguồn: OWASP REST Security`, `Quá rộng: phản chiếu mọi origin + đăng nhập` ✗, `CORS ≠ chống CSRF`, `Nguồn: MDN, PortSwigger`, `Chỉ cho origin cần thiết` ✓, takeaway hai hàng, `Theo mình: …` trong khung viền đứt. Không có chữ ngoài bảng; không có "xem tập CSRF"; không chip mã tập. Chữ ngắn: M2, M3, m2, m3.
- [x] **Nhãn bắt buộc:** curl chạy thật (có), `Demo · Python 3` chỉ nhịp 3 (có, B3a), `Mô phỏng` (có, B4b 28,7–32,4 và B5 34,4–42,0), `Thông thường` (có, trên hình và VO), `vd. GET thường` (có), `Theo mình` (VO nhịp 8, 68,9–69,4 s, và khung đứt nét trên hình), nhãn TTS-AI cuối (74,0–77,4 s, 3,4 s), outro cố định `Follow kênh và ấn thích để không bỏ lỡ video mới!`.
- [x] **Phụ đề khớp lời đọc** (xem bảng số đo). Đúng chính tả thuật ngữ (CORS, API, curl, GET, preflight, Authorization, origin, token, JavaScript).
- [x] **ASSUMPTION/OPINION:** `Theo mình` còn trong VO và hình; "không có bước kiểm CORS" (suy ra từ định nghĩa) không bị đẩy thành khẳng định trên hình. Hedge `nếu máy chủ không cho origin đó`, `Thông thường`, `vd.` còn.
- [~] **Giọng TTS:** không nghe được; xem mục 6 (không chặn gate).
- [~] **Mô tả TTS:** chưa có `publish.md`; nháp metadata trong `storyboard.md` có câu TTS ("Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)"). Không áp dụng "làng hư cấu" (không phải Đình Sinh). `publisher-prep` phải đưa danh sách nghe (mục 6) vào `publish.md`.
- [x] **PII/nhạy cảm:** không có PII, key, token đầy đủ, tên khách hàng/công ty; chỉ `*.example`, `127.0.0.1:PORT`, token giả không hiện chuỗi. Không terminal/tab trình duyệt thật.
- [x] **Bảo mật giáo dục/phòng thủ:** không payload/exploit; B7a chỉ biểu tượng cổng/đĩa vô danh.

### Kỹ thuật
Xem bảng số đo. Không đạt duy nhất: M1 (moov cuối).

### Khả năng xem
- [x] **Hook 0–3 s (tắt tiếng):** khung 0 đã có đủ `ngoài trình duyệt`, `API` + `CORS bật cho app.example`, `curl 8.7.1, chạy thật trên máy local`, lệnh curl 3 dòng, `✓ đọc được`, `{"data": "du lieu gia"}`, `khi API không đòi token`, `dữ liệu giả`; hai mũi tên đối xứng (470/610) đi ↑/↓ trong 1,8–3,2 s; badge nhấp nháy ở 5,1–5,3 giữ nguyên chữ. Người xem hiểu "gọi API bằng curl vẫn đọc được dù CORS bật" từ frame đầu.
- [~] **Chồng hình:** không thấy chữ nào chồng chữ; không có nét/mũi tên đè lên chữ. Chạm/sát: m5, m6 (ý đồ nhưng sát), B3c đĩa lồng biểu tượng trình duyệt (ý đồ: đĩa trong suốt lớp dưới; ✗ vẽ đè lên biểu tượng đã mờ, không đè chữ). Chấm nền decor sát mép tấm ở vài khung (ví dụ chấm tại y 760 sát đỉnh tấm curl, 6 px; chấm dưới tấm code B3a): trang trí nền, không có chữ → không tính. Chuyển cảnh: xem 8 điểm cắt ở 24 fps (6,2; 14,65; 24,55; 32,38; 41,95; 51,85; 61,03; 72,8): mảnh ô quét kiểu hàng trượt, không có chữ cần đọc bị chồng lên chữ khác trong ≤ 0,3 s; không có chồng chữ-chữ ở mảnh giữa chừng.
- [~] **Căn giữa x=540:** xem bảng số đo: **M4 (B3c +10…+23 px)** và m1 (B6c hàng 2 −6,5 px). Còn lại đạt (≤ 1 px).
- [x] **Không nhấp nháy** (xem bảng). 
- [~] **Thời gian đọc chữ:** M2, M3, m2, m3 ngắn; còn lại ≥ 1,5 s (đã đo/xem 2 fps: B2 ≥ 2,3 s mỗi mảnh; B3a ≥ 3 s; B3b code ≥ 2,2; B3c ≥ 2,0; B4 `cap_block` 3,9; B5 `OPTIONS: hỏi trước` 4,6; B6 hàng 8,5; `cap_authz` 2,9; `src_owasp` 1,7; B7 `plate_csrf` 4,2; B8 ≥ 6 s).
- [x] **Tương phản ≥ 7:1** (xem bảng).

### Đánh giá D18 (`other.example` hai vai)
- Ở B2 (7,0–14,7 s) `http://other.example` là **thẻ máy chủ** (biểu tượng ba capsule) chủ dữ liệu, dưới thẻ trình duyệt `http://app.example`, và header ACAO ghi `app.example` ngay dưới. Ở B1 (0–6,2 s) và B3 (18,6–24,6 s) `other.example` là **origin client tự khai** (`-H "Origin: http://other.example"`, `headers={"Origin": B}`).
- Người xem có thể hiểu nhầm: sau B2 họ vừa thấy other.example = máy chủ, rồi B3 "máy chủ chỉ cho origin app.example" + "Python gửi origin other.example" làm vai bị đảo. Giảm nhẹ: VO nhịp 3 nói rõ "gửi origin other.example"; B3b có `(b) client Python gửi origin B`; pictogram B2 khác B3b (máy chủ vs giấy-Python); B3a/B3b dùng `A`/`B`.
- Phân loại **minor** (m4): không sai sự thật; nhưng đề xuất đổi thẻ dưới B2 sang tên khác. Nếu sửa script/hình để đổi tên thì phải qua delta fact-check.

### 6. Phát âm tiếng Anh — danh sách người nghe (không chặn gate; ASR-en không tin, chỉ để ưu tiên)
Mốc theo `video/words.json` (căn Whisper, sai số ≈ ±0,4 s; cộng với mốc nhịp từ `vo.json` để mở đúng đoạn). `pronunciation.tsv` toàn `ear?`; chưa có người nghe.

| Ưu tiên | Từ | Mốc nghe (s) | Nhận xét |
|---|---|---|---|
| 1 | **CORS** ("cors" vần "doors") | nhịp 1: 0,4–0,6; 5,3–5,5 · nhịp 2: 12,2–12,5 · nhịp 3: 24,0–24,4 ("bước kiểm CORS") · nhịp 7: 52,2–52,6 · nhịp 8: 62,2–62,3; 69,8–70,1 | Whisper nghe: "cost", "COS", "cause", "Cores" (không có kết quả đúng "CORS" ở lần nào). Quan trọng nhất: từ khoá của cả tập, 7 lần. Nếu người nghe thấy "cos/cost" → cân nhắc thử `C O R S`/`course` (đã FAIL theo ASR, ghi trong tsv) hoặc "kors". |
| 2 | **curl** ("curl", vần "girl") | nhịp 1: 2,1–2,3 | ASR nghe "curve"; dễ thành "cờ-uôn/kiu". Chỉ 1 lần nhưng ở hook. |
| 3 | **GET** ("get") | nhịp 4: 26,4–26,5 | Rất ngắn (0,16 s); ASR nghe "get", nhưng "GET" đứng riêng từng bị nghe "git/gat". |
| 4 | **preflight** | nhịp 5: 36,8–37,2; 41,0–41,4 | ASR "pre fly" ×2; kiểm "PREE-flyt", không "pre-flit". |
| 5 | **API** ("a p i") | nhịp 1: 0,8–1,2; 3,4–3,9 · nhịp 6: 51,3–51,6 · nhịp 8: 66,6–67,0; 72,1–72,5 | ASR nghe đúng "API" trừ nhịp 6 ("AFI"). Phải đọc 3 chữ cái rõ, không ra "ây-pi-ai" kiểu Việt. |
| 6 | **401** → "bốn trăm linh một" | nhịp 6: 44,5–45,0 | ASR nhận "401". Kiểm không đọc "bốn không một". |
| 7 | **origin** ("OR-ih-jin") | nhịp 2: 9,1–9,5; 10,8–11,2; 13,9–14,3 · nhịp 3: 16,5–17,0; 19,6–20,0 · nhịp 4: 31,7–32,0 · nhịp 6: 45,8–46,2 · nhịp 7: 55,2–55,6; 60,1–60,5 · nhịp 8: 63,7–64,1 | Xuất hiện 11 lần; ASR "Origin" đều đúng, nghe 2–3 lần là đủ. Không đọc "ô-ri-gin". |
| 8 | **token** ("TOH-kun") | 4,3–4,7; 43,7–44,0; 47,0–47,4; 48,5–48,9; 67,5–67,8 | ASR đúng. |
| 9 | **app example / other example** | nhịp 3: 16,9–18,3; 20,0–21,0 | "app example" (chấm đọc thành khoảng trắng); kiểm có ngắt kỳ lạ ("App, Example." trong ASR) giữa 17,36 và 17,62. |
| 10 | Ngắt nhịp | 5,9–6,2 (cuối hook); 14,6–15,0; 24,4–24,9; 32,3–32,7; 41,8–42,3; 51,7–52,2; 60,9–61,4; 72,5–73,7 | Khe 0,3 s giữa nhịp, 0,9 s trước outro; nhịp 8 dài 11,4 s liền hơi, nhịp 3 9,6 s: nghe có hụt hơi/vội không. |
| 11 | Nhạc lấn lời | các khe 6,24–6,54; 14,70–15,00; 61,10–61,40; 2,9–3,0 | Trong khe lặng nhạc "nở" lên ngang mức lời (−19 dB vs −18 dB); khi lời nói nhạc ≈ 7 dB dưới lời (ước lượng). Nghe xem "pumping" có khó chịu không. |

---

## Việc cần làm trước QA delta
1. M1: remux `+faststart` (và ghi vào `video/build.sh`).
2. M2, M3: kéo dài `cap_send` và `lbl_fake` (xem cột đề xuất).
3. M4: căn lại cụm B3c theo trục 540.
4. Nên làm cùng lượt: m1, m2, m3, m4 (D18), m5.
5. Sau sửa, chạy lại QA delta: đo moov, tâm B3c/B6c, thời lượng `cap_send`/`lbl_fake`; xem lại khung 21,3–22,5 và 27,2–29,2; kiểm không phát sinh chồng hình.

**Gate `qa` vòng 1: `failed` (xem QA delta bên dưới: `passed`).**


---

## QA delta (2026-12-07, sau khi producer sửa M1–M4, m1, m2, m3, m5, m6, m8, m9)

**Kết luận delta: ĐẠT (0 blocker, 0 major, minor còn lại: m4 D18, m5 phần đĩa chạm cột, m7 chữ nhỏ đã biết).** Đo lại trên mp4 mới, trích 1860 khung 24 fps; xem full-res B3c (22,0; 23,5), B4a (28,2), B7b (60,3) và 8 điểm chuyển cảnh (6,1; 14,6; 24,5; 32,35; 41,9; 51,8; 61,0; 72,75; mỗi điểm 8 khung 24 fps, sheet 270 px/khung, đủ để thấy mảnh ô và chữ).

| Mục | Kết quả đo | Đạt? |
|---|---|---|
| M1 moov | atom: `ftyp(0) moov(32) free(54978) mdat(54986)`: moov trước mdat | đạt |
| m9 keyframe | 39 keyframe, mỗi 2,0 s | đạt |
| Kỹ thuật | 1080×1920, 24/1 CFR, 1860 khung, H.264 yuv420p tv, AAC; −14,1 LUFS, LRA 1,9, TP −2,2 dBFS; video 77,50 s, audio 77,40 s; chỉ có đuôi lặng 77,12–77,40 | đạt |
| Màu nền mp4 | đất nung (214,100,53); lục (75,152,90) | đạt (không đổi) |
| M2 `Không chặn việc gửi` | hiện 27,33 → 28,96 = **1,6 s**, rồi `Trình duyệt chặn JS đọc phản hồi` từ 29,08 (khoảng trống 0,1 s); nhìn khung 28,2: sạch, không chồng | đạt (≥ 1,5 s) |
| M3 `dữ liệu giả` | hiện 21,38 → 24,75 (liên tục qua B3c, hết khi chuyển cảnh) ≈ **3,3 s**; B3c khung 23,5 nhãn nằm dưới `b'{}' ✓`, không chồng | đạt |
| M4 tâm cụm B3c | giấy-Python 298–464 + trình duyệt mờ/✗ đến 781–782: bbox cụm tâm **539,0–540,0** (22,2 → 24,4 s); đĩa tâm 539,5 | đạt |
| m1 hàng B6c | hàng 1 246–833 tâm 539,5; hàng 2 218–862 tâm **540,0**; câu `Kiểm quyền…` 539,5; `Nguồn:…` 539,5 | đạt |
| m2 `row_good` | chữ đủ sáng 59,38 → 61,21 (kể cả 0,13 s mảnh chuyển cảnh) ≥ **1,7 s**; ✓ có từ trước 61,0 | đạt |
| m3 `arr2` | `Yêu cầu thật: chỉ gửi nếu preflight qua` hiện 39,96 → 42,17 ≈ **2,0 s** (đủ chữ từ 40,0) | đạt |
| m5 thẻ ID B7 | x 206–329 (gồm cột đầu) → thẻ cách mép tấm ≈ 26 px (trước 6–8 px); đĩa mờ dần giữa hai cột | đạt phần thẻ ID. Còn: ở 60,3 s đĩa nhỏ trong B7b vẫn nằm sát/chạm cột trái (nửa vòng cạnh cột); nhẹ hơn trước, giữ minor |
| m6 chip `Mô phỏng` | nâng 12 px; xem sheet B4/B5: không chạm chấm vàng | đạt |
| m8 poster | nền (76,152,90) so mp4 (75,152,90) | đạt |
| SRT | 31 cụm, khớp từng chữ với vo.json + outro (True), dòng ≤ 30 ký tự, ≤ 2 dòng, "401" viết số; không đổi | đạt |
| Chuyển cảnh | 8 điểm cắt đều là quét ô 0,3 s như trước; không chồng chữ-chữ; không mất nhãn bắt buộc (`Mô phỏng` B4/B5 còn; `dữ liệu giả` còn đến cắt; `Theo mình` và nhãn TTS còn ở nhịp 8/outro); B7→B8 không còn chữ nháy lạ | đạt |

Không phát sinh lỗi mới: không chồng chữ/nét trên các khung đã sửa; tâm phụ đề/tag không đổi (539–540).

Danh sách người nghe phát âm (mục 6) giữ nguyên, mốc không đổi vì VO không đổi. Vẫn chưa có người nghe nên `pronunciation.tsv` còn `ear?`; `publisher-prep` phải đưa danh sách vào `publish.md`.

**Gate `qa`: `passed`.**


---

## QA delta (sửa phát âm API/curl, 2026-12-07)

**Kết luận: ĐẠT (0 blocker, 0 major). Gate `qa` giữ `passed`, stage không đổi.** Đo độc lập trên `exports/sec09-cors-co-phai-co-che-bao-mat-api.vi.mp4`: trích 1868 khung 24 fps, xem full-res các khung 22,5 và 28,0, sheet các khung hook/B4/B5/B8/outro, đo pixel; Whisper-vi (faster-whisper medium) chạy lại trên âm thanh mp4 (chỉ là gợi ý).

| Mục | Đo được | Đạt? |
|---|---|---|
| Container | atom `ftyp(0) moov(32) free mdat(55174)`: moov trước mdat | đạt |
| Hình/âm | 1080×1920, h264 yuv420p, 24/1 CFR, 1868 khung; AAC 48 kHz stereo; video 77,83 s, audio 77,80 s (VO hết 73,14; outro 74,04–76,84; đuôi nhạc đến hết) | đạt |
| Âm lượng | −14,1 LUFS, LRA 1,9 LU, peak −2,1 dBFS (astats và ebur128 khớp) ≤ −1,5 | đạt |
| Mối nối nhịp | 8 mối (6,16/6,46; 14,62/14,92; 24,52/24,82; 32,34/32,64; 41,92/42,22; 51,98/52,28; 61,16/61,46; 73,14/74,04): không click (bước mẫu ≤ 0,064 tại điểm vào lời), không rơi về im lặng số (nền nhạc −22…−30 dB trước điểm vào, lời vào −7…−9 dB cửa sổ 50 ms). Các bước biên độ lớn ở 1,9; 3,1; 56,57… là SFX có chủ ý, không đổi | đạt |
| Nhãn "Ví dụ giả định" | **Chuỗi này không tồn tại trên hình** (cũng không trong strings.json/storyboard/script). Nhãn tương đương là `Mô phỏng` (B4/B5) và `Demo · Python 3`, `dữ liệu giả`. `Mô phỏng`: 29,04–32,46 và 33,21–42,04 (gián đoạn 0,75 s chỉ do quét chuyển cảnh B4→B5) | đạt (đề nghị producer/caller xác nhận không cần chuỗi mới) |
| `dữ liệu giả` | hook: 0,00–6,33 s (đo pixel pill, xem khung 0,1/2,0/3,5/5,5); B3b: 21,33–24,62 = **3,29 s**, không chồng `b'{}' ✓` | đạt |
| `Không chặn việc gửi` | hiện 27,17 → 28,88 = **1,71 s** (đo pixel + xem khung 27,3 / 28,0 / 28,8), thay bằng `Trình duyệt chặn JS đọc phản hồi` từ 28,92; không chồng | đạt (≥ 1,5 s; số của producer 27,22–28,86 khớp trong ±0,05) |
| Phụ đề | 31 cụm, không chồng, ≤ 2 dòng, ≤ 30 ký tự/dòng, y chữ nằm 1310–1440 (≤ 1440); chữ SRT = chữ cues (không đổi); khe giữa cụm ≤ 0,3 s trừ khe nhịp và 73,42→74,04 | đạt |
| Cụm `Vậy CORS làm gì?` | 5,01–6,43 = **1,42 s** (4 từ). `docs/04` quy định tối thiểu 1,2 s và ~0,3 s/từ (= 1,2 s) → **không vi phạm quy tắc**; chỉ thấp hơn mục tiêu nội bộ 1,5 s của producer. Cụm hiện sớm ≈0,3 s so với chữ "Vậy" (Whisper 5,32) nên người xem có đủ thời gian đọc. Phân loại **minor (nhận biết, không cần sửa)**. Các cụm khác 1,51–3,4 s; cụm thứ hai ngắn nhất 1,51 s (`Chỉ cho origin cần thiết.`), cụm 10 là 1,59 s; mọi cụm ≥ 1,3 s | đạt |
| Đồng bộ hình–VO (Whisper trên mp4) | **Nhịp 1:** xung `b1_req` 1,9 ("một dòng curl" bắt đầu 1,86); `b1_resp` 3,1 ("nó" 3,06); `b1_ok` 3,3; `b1_cors2` 5,48 (COS 5,48); `b1_vay` 5,36 (Vậy 5,32). **Nhịp 6:** `b6_khong` 43,18 (43,18); `b6_401` 44,26 (44,22); `b6_origin` 45,56 (45,52); `b6_co` 46,88 (46,92); `b6_giu` 47,68 (47,70); `b6_token` 48,72 (48,70); `b6_kiem` 49,12 (49,12). **Nhịp 8:** `b8_cors` 62,34 (62,34); `b8_bao` 66,3 (66,26); `b8_theo` 68,92 (68,96); outro hiện 74,04, "Follow" 74,22. Lệch ≤ 0,05 s (trừ chủ ý xung dẫn 0,1 s) | đạt |
| Tâm mực x=540 | phụ đề (chữ kem) tâm 539,0–539,5 tại 0,5/4,0/5,6/12,0/22,5/30,0/44,6/50,0/58,0/63,0/75,5; bbox panel tối 182–897 hoặc 180–899 → tâm 539,5 tại 0,5/4,0/5,6/12,0/22,5/30,0/38,0/44,6/50,0/58,0; B8 (63,0; 66,5; 69,0; 74,5) xem sheet: thẻ 629–991 trên ô 540 px → tâm trục; icon cluster B3c giấy 297–464 + trình duyệt đến 783 → tâm 540,0 | đạt (sai số ≤ 0,5 px) |
| Hồi quy | moov trước mdat không quay lại lỗi; nhãn bắt buộc (`Mô phỏng`, `dữ liệu giả`, `Theo mình…` 69,0–73, `Giọng đọc tạo bằng TTS (AI)` ở outro) còn đủ; B3c không lệch; không chồng chữ/nét ở các khung đã xem (B1 xung, B4 chốt chặn, B5 preflight, B6 401, B8, outro); 24 fps không rớt/trùng khung (1868 = 77,83×24) | đạt |

### Phát âm sau sửa (ASR chỉ gợi ý, không chặn gate)
- **API**: Whisper nghe "API" ở nhịp 1 (0,9; 3,72), nhịp 6 (51,22, "API." — trước đây "AFI/IPI"), nhịp 8 (66,56; 72,5). Cải thiện so với lần trước.
- **curl** (2,2–2,7 s): Whisper nghe "cơ lở" (2 âm tiết rời); có thể đúng ý "cur l", nhưng cần **người nghe xác nhận** không thành "cờ-lờ" kiểu Việt. Ưu tiên nghe 1.
- **CORS**: vẫn nghe "COS" ở mọi lần (0,44; 5,48; 52,42; 62,34; 70,0) như trước; chưa có người nghe. Việc nghe: nhịp 1 (0–3), nhịp 6 (50–52,5), nhịp 8 (61–73) và nhịp 7 (52,3).
- `pronunciation.tsv` vẫn cần người nghe cập nhật; `publisher-prep` đưa danh sách nghe vào `publish.md` như đã ghi.

**Gate `qa`: `passed` (giữ nguyên).**
