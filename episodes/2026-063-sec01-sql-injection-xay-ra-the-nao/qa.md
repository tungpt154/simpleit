# QA — 2026-063-sec01-sql-injection-xay-ra-the-nao

- **File kiểm:** exports/sec01-sql-injection-xay-ra-the-nao.vi.mp4, exports/subtitles_vi.srt, exports/poster.jpg
- **Ngày:** 2026-11-30
- **Người/agent kiểm:** qa-reviewer (độc lập; không sửa video/code)
- **Kết quả lần 1:** **failed** (lần 2 bên dưới: **passed**) — 0 blocker · **2 major** · 9 minor (căn giữa x=540, luật 10, ở hai cảnh giữ lâu)

## Spec (ffprobe / ebur128)
1080×1920 · 24/1 CFR (2066 frame; ascii-crt không đặt fps riêng, docs/04 cho phép 24 cho Lemo, nên đăng nháp thử) · H.264 yuv420p, tv, bt709 (cả primaries/transfer/space) / AAC 48 kHz stereo · 86,08 s (30–90 s) · −14,1 LUFS, LRA 1,9 LU, true peak −1,3 dBTP (≤ −1), max_volume −1,3 dB, không clip · poster 1080×1920.
Khoảng lặng thiết kế có thật: lặng 1 24,9–26,1 s chỉ còn tiếng phòng (mean −49,8 dB); lặng 2 42,84–44,14 s digital zero (−91 dB, silencedetect 1,299 s). Không frame đen (luma trung bình 9,0–19,5, std ≥ 28,8); bước nhảy luma lớn nhất 3,85/255 (38,67 s) → không nhấp nháy mạnh. Nhạc/foley dưới lời: hồi quy mix trên VO sạch cho phần dư (nhạc+foley) thấp hơn lời 7–13 dB ở hầu hết mọi cửa sổ 2 s; hook (0–3 s) thấp hơn ≈12 dB. Ngoại lệ: 44,15–44,65 s (degauss đầu S6) dư −16 dB so với lời −19,7 dB, tức foley lớn hơn lời ≈0,3–4 dB trong ≈0,4 s đầu "Trong Python".

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 58.0–61.9 (S7, bảng "cấu trúc │ giá trị") | **Cụm bảng lệch phải ≈ 28 px.** Ink tiêu đề cột 285–844, vạch ngang 230–907, hàng giá trị 233–903 → tâm **568**, vạch dọc đặt ở x=580 (không phải 540). Vạch ngang tới 907 và chữ `' OR '1'='1` tới 903 vượt biên phải 900 (vào vùng nút UI). Script ghi "hai bên trục x=540"; storyboard "Chỗ lệch có chủ ý" không khai lệch này. Cụm terminal phía trên (235–845) và ổ khoá (tâm 540) vẫn đúng 540 nên bảng lệch rõ so với chúng. Đề xuất: đặt vạch dọc ở x=540, hai cột đối xứng (mỗi cột ≤ 360 px, chữ trong 180–900). | khả năng xem (căn giữa, luật 10; safe zone) | **major** |
| 74.7–86.1 (S9, khung chốt, giữ ≈ 11 s) | **Khung `db.execute(q, (n, p))` lệch trái 24,5 px.** Cạnh khung 204–827 → tâm **515,5** ở mọi frame 75–85 s; khối chữ bên dưới ink 193–890 (tâm ≈541). Đây là cụm chính của cảnh chốt và là khung cuối giữ lâu (cũng là khung dễ làm thumbnail/loop). Storyboard ghi khối căn tâm theo dòng dài nhất nhưng khung không căn theo. Đề xuất: căn khung theo x=540 (hoặc kéo khung rộng đúng 180–900). | khả năng xem (căn giữa, luật 10) | **major** |
| 39.5–44.0 (S5) | Con trỏ khối cuối dòng `near "s": syntax error` ở x≈912 (> 900); chữ tới 888. Ink khối 186–911 (tâm 548) nếu tính con trỏ, 186–888 (tâm 537) nếu không. Chỉ con trỏ vượt. | safe zone | minor |
| 83.0–85.5 | Con trỏ sau "Giọng đọc tạo bằng TTS (AI)" tới x≈917 (> 900); chữ tới ≈890. Nhãn TTS căn trái trong khối (193–890, tâm ≈541). | safe zone | minor |
| 8.4–8.6; 46.0 | Con trỏ/chữ gõ thoáng qua x 941 (tiêu đề "SQL Injection" + con trỏ), 901–902 (S6). Chữ đủ của tiêu đề 192–888 (tâm 540). | safe zone | minor |
| 59.7–60.0 | Hạt chữ bay vào cột giá trị đè lên tiêu đề cột "giá trị" (`1`, `0` chồng "giá trị") khoảng 0,3 s. Đã khai trong storyboard (hiệu ứng chuyển động, không có chữ cần đọc bị che). | chồng hình (đã khai) | minor |
| 27.3–29.6 (S4) | Cận cảnh dấu nháy (mô tả "dấu `'` làm từ dấu `'` và `.`") ở các frame ×30 chỉ đọc như một lưới chấm hình chữ nhật, không thấy hình dấu nháy; tác dụng kể chuyện yếu (nhịp VO "Dấu nháy đóng chuỗi"). Không có chữ cần đọc; tràn safe zone đã khai. | khả năng xem / thẩm mỹ | minor |
| toàn phim (phụ đề LOG) | Phụ đề gõ theo từng từ, nên cụm chỉ hiện đủ vào cuối cụm: các cụm 12, 17, 28 đủ chữ chỉ ≈0,02–0,1 s trước khi bị thay; cụm 6, 16, 19, 23, 24 < 0,4 s (đo mật độ pixel dải LOG). Hiện chữ dở dang ("DỮ LI", "CH   MÌ", "QU") là thiết kế STYLE §4, nhưng người tắt tiếng không có thời gian đọc lại. STYLE §4 yêu cầu giữ ≥ max(1,8 s, lời + 0,6 s): các cụm 14, 15, 27 (1,66 s), 32 (1,75 s) dưới 1,8 s; đều ≥ 1,5 s (sàn series) và ≥ 1,2 s (docs/04). | khả năng xem / phụ đề | minor |
| 44.14–44.65 | Degauss đầu S6 ngang hoặc lớn hơn lời trong ≈0,4 s đầu ("Trong"). ASR trên mix vẫn nghe "Trong Python". Cần người nghe. | âm thanh | minor |
| 61.9–71.6 (S8) | Dấu ✗ trên hình hiện thành `×` nhỏ (✓ đúng): font JetBrains Mono không phủ U+2717 như LICENSES.md ghi ("đủ glyph ... ✓ ✗"). Nghĩa giữ (có dấu, không dựa vào màu). Đánh giá: **không cần sửa vì bug phủ glyph** — chỉ cần sửa dòng LICENSES.md; nếu muốn dấu rõ hơn thì dùng `x` hoặc `✘` có trong font/đo trước. | kỹ thuật (ghi chú tài liệu) | minor |
| 39.0–44.0 (S5) | SQL `... AND password = 'it` / `s'` ngắt 2 dòng, con trỏ giữa (D9 của fact-check): chấp nhận như một cách minh hoạ nhưng người xem có thể đọc thành chuỗi `'it'` + `s'`. | nội dung (minor đã ghi) | minor |

Minor của delta fact-check (D8 ✗ hiển thị ×, D9 SQL ngắt dòng, D10 hạt chữ cụt/nhấp nháy) đã ghi lại ở trên. Hạt chữ: luma toàn khung không đổi quá 3,85/255, không strobe (đo 12 fps 58,4–60,5 s: số pixel sáng tăng đơn điệu 13,0k → 20,2k).

## Checklist

### Quy tắc người dùng
- [x] **1. Mở đầu đủ thông tin:** frame 0–5 s (26 frame, 0,2 s/frame, xem full-res frame 0 và 3,0 s): thanh `Demo · dữ liệu giả`, `$ python3 demo.py`, `login_vulnerable`, `- password="' OR '1'='1"`, `-> True`, ổ khoá, dải LOG đều nằm trọn trong khung từ frame 0 (khối x 235–845, thanh 194–884, y 258–1232); camera tĩnh, không cận cảnh cắt chữ. Tiêu đề "SQL Injection" gõ từ 7,2 s (như storyboard). Hook rõ cả khi tắt tiếng. **Đạt.**
- [x] **2. Không chip mã tập:** không thấy "SEC · 01" ở frame nào (172 frame 2 fps + đoạn mở). "SEC-01" chỉ trong comment `film.js` và `<title>` của `index.html`.
- [x] **3. Chữ số:** `python3`, `1`, `s3cret`… giữ ký hiệu; phụ đề không có số viết chữ nào cần đổi (phụ đề IN HOA, `TRUE/FALSE`, `F-STRING`, `SQL`).

### Nội dung
- [x] **Chữ/code/số khớp storyboard và fact-check delta:** đối chiếu frame mọi cảnh (S1 0–8,9; S2 10–18; S3 20–24; S4 27–35; S5 36–44; S6 45–52; S7 54–61; S8 62–71; S9 73–85): khớp bảng "Chữ trên màn hình". Nhãn `Demo · dữ liệu giả` có trên **mọi** frame (đo vùng thanh y 260–330: luma 153–168, không frame nào mất). `s3cret` luôn cạnh nhãn "dữ liệu giả".
- [x] **Phụ đề khớp lời đọc:** `.srt` 35 cụm = `timeline.json` 35 cụm (t0/t1 và chữ, bỏ NBSP); burned khớp theo frame cuối cụm đã xem.
- [~] **Giọng TTS:** QA không nghe được. Whisper medium chạy trên **audio của file export**, từng nhịp theo vo.json, không thiếu/thừa câu; các chỗ ASR nghe khác xem danh sách nghe bên dưới.
- [x] Ghi chú TTS trên hình: "Giọng đọc tạo bằng TTS (AI)" (82,0–86 s). Không áp dụng dòng "làng hư cấu". Mô tả/publish.md thuộc bước sau.
- [x] **Nhãn opinion:** "Theo mình: tập thói quen từ truy vấn đầu tiên" có trên hình (73–85 s) và trong lời đọc.
- [x] **PII/nhạy cảm:** không có. Terminal dựng bằng glyph; chỉ `alice | s3cret` giả có nhãn.
- [x] **Rule 9 (bảo mật):** chỉ DB SQLite trong bộ nhớ đồ chơi ("SQLite trong bộ nhớ" 19–25 s), chuỗi sách giáo khoa duy nhất `' OR '1'='1` và `it's`; không UNION/blind/tên công ty/CVE; có phần phòng thủ (tham số hoá, escape chưa đủ, nguồn MITRE CWE-89). Đạt.

### Kỹ thuật
- [x] 1080×1920, H.264/AAC, yuv420p tv bt709, 86,08 s. [~] 24 fps theo style/docs/04.
- [x] −14,1 LUFS, TP −1,3 dBTP, không clip.
- [x] Hai khoảng lặng thiết kế có thật (xem Spec). Nhạc duck dưới lời (7–13 dB), trừ 0,4 s degauss (minor).

### Khả năng xem
- [ ] **Căn giữa x=540** (đo trên 172 frame 2 fps + frame chuyển cảnh, ngưỡng luma 70/90, ink bounding box; cong CRT làm lệch ≤ 1–2 px):
  - Đạt: thanh `Demo · dữ liệu giả` 194–884 (tâm 539); khối terminal S1 235–845 (540,0); ổ khoá tâm 540 ở S3/S7; S4 chuỗi SQL 208–871 (539,5); S6 code 209–871 (540,0); S8 223–855 (539); tiêu đề "SQL Injection" gõ xong 192–888 (540); dải LOG căn giữa theo cụm chữ.
  - **Không đạt:** bảng S7 (tâm 568, major) và khung S9 (tâm 515,5, major). Chỗ code căn trái trong khối đã được storyboard khai (khối căn theo dòng dài nhất): chấp nhận.
- [~] **Safe zone chữ x 180–900, y 250–1470, phụ đề ≤ 1440:** chữ y 258–1232, dải LOG y 1264–1428 (≤ 1440). Vi phạm: bảng S7 (903–907) cùng các con trỏ (minor ở trên). Không chữ nào bị cắt; dấu tiếng Việt (ệ, ữ, ậ, ỗ, ẫ, Ĩ) đọc rõ ở full-res.
- [x] **Không chồng hình ngoài ý đồ** (xem frame 0,2 s 0–5 s, 26 frame; 2 fps toàn phim; 5 fps 7–9,6 s; 4 fps 26,6–30 s; 12 fps 58,4–60,5 s): trừ hạt chữ S7 (đã khai) và chuyển cảnh S4 (mờ dần), không có chữ/nhãn đè nhau; tiêu đề `SQL Injection` cách ổ khoá và dải LOG.
- [x] `==` không có trên hình; `->`, `'='`, `=` rời rõ ràng (đã xem full-res frame 0, 41, 59, 60,5 s).
- [x] Cỡ chữ: code ≈ 34–40 px, tiêu đề lớn ≈ 64 px, phụ đề 40 px (STYLE) — dưới docs/04 (44/36) như các tập tech-shorts trước (mục mở của series).
- [x] **Không nhấp nháy mạnh / không frame đen.**
- [x] **Hook 3 s tắt tiếng:** thấy ngay `-> True` cạnh mật khẩu sai + nhãn dữ liệu giả.

### Phụ đề
- [x] ≤ 2 dòng × ≤ 30 ký tự (dài nhất 30); cụm ngắn nhất 1,66 s (≥ 1,5 s); `.srt` = burned cues + câu outro (cụm 35: 81,8–85,2 s). Đồng bộ: cụm đổi đúng mốc beat (vd. cue 12 bắt đầu 26,14 s = đầu nhịp 4). Minor: thời gian chia theo số âm tiết, không theo từng từ.

### DIRECTOR §11 / bàn giao
- [x] **Khác demo ≥ 4/6:** cấu trúc (phát lại phiên chạy + màu = niềm tin, không phải chat/phim demo), cảnh mở (màn hình sau khi chạy, frame 0 đủ thông tin), cảnh chữ ký (push vào dấu nháy), camera, nhạc 88 BPM A thứ, kết (khung còn một dòng, con trỏ dừng): 6/6 khác trên frame.
- [x] Không chữ ký LemoLab: `grep -rniE "lemo ?lab|opus 5\.5" video/` (bỏ fonts/out/__pycache__) không ra kết quả; `LIB=` chỉ là đường dẫn thư viện.
- [x] CREDITS đủ (JetBrains Mono OFL + link, nhạc/foley tổng hợp, VieNeu-TTS, faster-whisper, engine); LICENSES.md đủ ngoài dòng ✗ (xem minor). Giọng TTS dựa trên xác nhận của người dùng 2026-11-27 (QA không kiểm lại).

## Người phải tự nghe / kiểm
ASR (Whisper medium) trên mix; "ASR nghe" có thể do nhận dạng, chỉ người nghe chốt:

| Thời điểm | Chữ đúng | ASR nghe | Cần nghe |
|---|---|---|---|
| 8,9–9,5 (nhịp 2) | "Bảng users giả" | "Bảng Giu Giờ Giả" | **ưu tiên**: "users" có đọc ra rõ không |
| 16,4–18,2 | "True", "False" | "Chu", "Phôn Sơ" | cách đọc True / "phôn-xờ" (pronunciation) |
| 22,7–24 | "True" | "tru" | |
| 26,4–27 | "Dấu nháy đóng chuỗi" | "Rồi nhé, đóng chuỗi" | **ưu tiên**: "Dấu nháy" bị mất ở đầu nhịp 4? (đổi nghĩa nếu nghe thành "rồi nhé") |
| 29–30 | "một vế OR luôn đúng" | "một vé o giờ luôn đúng" | "OR" đọc "o rờ", "vế" |
| 35,5–43 | "it's" | "ít sờ" | cách đọc it's |
| 44,1–44,6 | "Trong Python" | "Trong Python" | degauss có che "Trong" không |
| 55–57 | "một ký tự trong mật khẩu" | "một ký tự trong một khẩu" | **ưu tiên**: "mật" bị nuốt? |
| 62–64 | "escape" | "ad kép" | cách đọc escape |
| 72–80 | "placeholder" | "PLAGER HONDER" | "plây sờ hôn đơ" |
| 80,5 | "thói quen" | "khói quen" | thanh/phụ âm đầu |
| 0–2 | "Mật khẩu sai, nhưng vẫn đăng nhập được" | "…vẫn đang nhập được" | "đăng" |

Ngoài ra: xem một lượt đủ tốc độ có tiếng (nhịp gõ phím/foley, hai khoảng lặng 24,9–26,1 s và 42,84–44,14 s có tự nhiên không, thump đầu S6); xem preview trên app thật để kiểm 24 fps, nút UI phải và độ đọc phụ đề gõ từng từ; bật nhãn AI khi đăng (giọng TTS, docs/04).

## Sửa tối thiểu để pass
1. S7: căn bảng "cấu trúc │ giá trị" theo x=540 (vạch dọc 540, mọi chữ ≤ 900).
2. S9: căn khung `db.execute(q, (n, p))` theo x=540 (hoặc khai trong storyboard nếu cố ý).
3. Tuỳ chọn: sửa LICENSES.md (✗), nghe các chỗ "ưu tiên".


---

# Lần 2 (2026-11-30, export dựng lại 10:33)

**Kết quả lần 2: passed** — 0 blocker · 0 major · 9 minor (còn lại/mới). Hai major lần 1 đã sửa và đo lại bằng ink bounding box trên frame render (không dùng số ước lượng của producer). Phần nghe bằng tai vẫn do người chốt (QA không nghe được).

## Đo lại hai major
- **S7 bảng (58–62 s, 50 frame ở 12 fps):** vạch dọc ở x=538–540 (cột sáng nhất 538/539/540, cao 220 px); vạch ngang 189–890 (tâm 539,5); tiêu đề cột 244–811; hàng giá trị + nhãn 192–863; ink cả bảng (y 657–879) **189–890 trên mọi frame**, kể cả đoạn hạt chữ bay (59,5–60 s). Không còn glyph > 900. **Đạt** (trước: tâm 568, tới 907).
- **S9 khung `db.execute(q, (n, p))` (74,7–86,1 s, 23 frame):** cạnh khung **227–851 (ngưỡng 40) / 228–851 (ngưỡng 70) → tâm 539,0–539,5** ở mọi frame (trước: 515,5). Khối chữ bên dưới: 193–862 (dòng dài nhất "Nguồn: …") rồi 193–890 khi hiện nhãn TTS (tâm ≈541); con trỏ sau nhãn TTS tới x=899 (≤ 900). **Đạt.**

## Quét toàn phim (172 frame 2 fps + 0–5 s mỗi 0,5 s + xem full-res ≥ 1 frame/cảnh)
- Mọi frame: ink y 250–1450 nằm trong x 180–900, chỉ 1 điểm ảnh ở x=179 (frame 39,25 s, cong CRT; bỏ qua). Con trỏ khối kẹp ≤ 899 (S5 "syntax error▌" 899, nhãn TTS 899). Không còn con trỏ 912/917 như lần 1.
- Tâm khối chính khi nghỉ: thanh `Demo · dữ liệu giả` 195–884 (539,5) mọi frame; S1 234–845 (539,5–540); S2 code 194–885 (539,5); S4 chuỗi SQL 207–871 (539); S5 185–899 (542 nếu tính con trỏ; chữ ≈186–888); S6 208–871 (539,5); S7 189–890 (539,5); S8 223–855 (539); S9 xem trên; dải LOG đầy cụm 539–539,5. Tiêu đề "SQL Injection" gõ xong 192–888 (540) + con trỏ 899.
- Minor còn: S3 (22,25–25,75 s, đẩy vào ×1,06) khối terminal 198–877 tâm 537–537,5 (lệch ≈2,5 px so với 540, ở mép dung sai ±1–2 px; chấp nhận, nhỏ hơn 1 ô lưới).
- Chữ trên hình: đã xem full-res S1, S2, S3, S4 (đủ cận cảnh), S5, S6, S7, S8 (cả 2 trạng thái ×/✓), S9–S10 và poster: **không có chữ mới** so với bảng "Chữ trên màn hình" của storyboard.
- Không frame đen (blackdetect không báo; luma TB 8,9–19,4); bước nhảy luma lớn nhất 3,87/255 tại 38,67 s → không nhấp nháy.
- Poster 1080×1920 (8,6 s): đúng nội dung, nhưng vạch `═` dưới tiêu đề mới gõ nửa chừng (188–625, không cân giữa) — minor (thumbnail).

## Phụ đề gõ, `.srt`
- Thời gian chữ đã đủ trước khi bị thay (đo mật độ pixel dải LOG, 97 % mức bão hoà): **cụm 12 = 1,31 s, cụm 17 = 1,26 s, cụm 28 = 1,23 s** (≥ 1,0 s). **Đạt.**
- Vẫn ngắn (chữ đủ < 0,4 s, thiết kế gõ từng từ): cụm 6 (0,26 s), 16 (0,36), 19 (0,20), 23 (0,34), 24 (0,31); cụm 1, 4 ≈ 0,5–0,6 s. Ghi minor, như lần 1 (người tắt tiếng đọc không kịp, nội dung vẫn có trong lời).
- `.srt` 35 cụm = 34 cụm burned + câu outro (81,8–85,2); mọi cụm ≤ 2 dòng, dòng dài nhất 30 ký tự. **Đạt.**

## Âm thanh / kỹ thuật (đo trên file export)
- ffprobe: 1080×1920, 24/1 CFR (2066 frame), h264 yuv420p tv bt709 (primaries/transfer/space), AAC 48 kHz stereo, 86,083 s.
- ebur128: **−14,1 LUFS**, LRA 1,9 LU, **true peak −1,3 dBTP** (max_volume −1,3 dB, không clip). Đạt docs/04 (≤ −1 dBTP) nhưng **cao hơn ngưỡng −1,5 dBTP yêu cầu lần này 0,2 dB** → minor, không đổi so với lần 1 (vấn đề chưa sửa).
- Lặng 2 vẫn là digital zero: samples = 0 từ 42,85 đến 44,10 s (silencedetect −60 dB: 42,84–44,14, 1,300 s). Lặng 1 (24,9–26,1) không đổi (mix không đổi ở đây).
- Degauss: trong cửa sổ digital zero (43,89 s) **không có thump nào**; âm degauss chỉ bắt đầu ≈44,12 s, trước khi lời vào (≈44,20 s). Đo phần dư (mix − VO sạch, cửa sổ 20 ms): 44,14–44,20 −19 dB (trước lời), 44,24–44,36 −19…−27 dB so với lời −17…−11 dB, từ 44,26 s lời hơn ≥ 8 dB. Còn 1 cửa sổ 20 ms (44,24) dư −18,7 dB ≈ lời −16,8 dB. Lần 1: dư ngang/lớn hơn lời ≈0,4 s. → **cải thiện rõ, không che "Trong" (minor còn lại: người nghe xác nhận).**
- Ghi nhận: sự kiện degauss trong `events.json` vẫn ở 44,14 s (hình), âm tới 44,12–44,14 s — đồng bộ hình/âm tốt.

## Ruling ✗ (U+2717)
Font không có glyph; trên hình dấu hiện `×` (đã xem 66,75 và 70,3 s), `✓` đúng. `assets/LICENSES.md` đã sửa đúng sự thật ("font KHÔNG có U+2717 … hiển thị như ×"). **Phán quyết: chấp nhận** — nghĩa giữ nguyên nhờ dấu + chữ "chỉ escape", không dựa vào màu. Tài liệu đã đúng; không bắt buộc đổi hình. (Storyboard bảng chữ vẫn ghi `✗`: chỉ là ký hiệu thiết kế, nên ghi "hiển thị ×" nếu muốn khớp từng ký tự.)

## ASR trên mix cuối (faster-whisper medium, theo từng nhịp) — chỉ để chỉ chỗ cần nghe
| Nhịp | Chữ đúng | ASR nghe | Ghi chú |
|---|---|---|---|
| 1 | "Mật khẩu sai … SQL Injection" | đúng (kể cả "đăng") | ổn |
| 2 | "Bảng users giả", "alice", "f-string", True/False | "Bảng riu dơ giả", "alit", "fstring", "chua / phôn sờ" | **nghe "users" và True/False** |
| 3 | "True" | "Chu" | nghe True |
| 4 | "Dấu nháy đóng chuỗi", "vế OR" | "**Rồi nhé**, đóng chuối", "một V.O. giờ" | **ưu tiên:** "Dấu nháy" có bị nghe thành "rồi nhé"? OR "o rờ"? |
| 5 | "dấu nháy đơn … it's" | "dấu nhái đơn … ít sờ" | cách đọc it's |
| 6 | "Trong Python, … viết dấu hỏi chấm" | "Trong Python …" (đúng); "biết dấu hỏi" | "Trong" nghe rõ; "viết" |
| 7 | "một ký tự trong mật khẩu" | "một ký tự trong **một** khẩu" | **ưu tiên:** "mật" bị nuốt? |
| 8 | "escape", "tham số hoá" | "ad kép", "tham số hóa" | cách đọc escape |
| 9 | "placeholder", "thói quen" | "PLACER HONDER", "**khói** quen" | placeholder; "thói" |
| 10 | outro | đúng | |
Không thiếu/thừa câu. Lời đọc không đổi so với lần 1 nên các cờ nghe cũ vẫn còn.

## Lỗi (lần 2)
| Timestamp | Mô tả | Mức |
|---|---|---|
| 22,25–25,75 (S3) | Khối terminal tâm 537–537,5 (lệch ≈2,5 px khi đẩy vào ×1,06) | minor |
| 6, 16, 19, 23, 24 (cue) | Chữ phụ đề đủ chỉ 0,2–0,36 s trước khi bị thay (thiết kế gõ từng từ) | minor |
| toàn phim | True peak −1,3 dBTP > −1,5 dBTP (đạt docs/04 ≤ −1) | minor |
| 8,6 s (poster) | Vạch `═` dưới tiêu đề gõ dở, lệch trái, ở poster | minor |
| 27,3–29,6 (S4) | Cận cảnh dấu nháy đọc như lưới chấm (đã khai), hạt chữ S7 59,7–60,0 đè tiêu đề cột (đã khai) | minor |
| 39–44 (S5) | SQL `'it` / `s'` ngắt 2 dòng (D9, đã ghi) | minor |
| 44,14–44,36 | Degauss còn ngang lời ở 1 cửa sổ 20 ms — cần nghe | minor |
| nhịp 4, 7 | "Dấu nháy" / "mật" ASR nghe sai — cần nghe | minor (chờ người) |
| 61,9–71,6 | ✗ hiển thị × (đã phán quyết chấp nhận) | minor |
Không còn blocker/major.

## Người phải tự nghe / kiểm
1. Nghe "Dấu nháy đóng chuỗi" (26,4–27) — có nghe "Dấu nháy"? (ASR vẫn "Rồi nhé").
2. "một ký tự trong mật khẩu" (55–57) — có nghe "mật"?
3. "Bảng users giả" (8,9–9,5), "vế OR" (29–30), "it's" (≈37), "escape" (62–64), "placeholder" (≈77), "thói quen" (80,5), True/False (16–18, 22–24).
4. 43,9–44,6 s: khoảng lặng 1,3 s tự nhiên không; "Trong" còn nghe rõ sau degauss.
5. Xem preview trên app thật: 24 fps, nút UI phải, đọc phụ đề gõ từng từ khi tắt tiếng; bật nhãn AI khi đăng (giọng TTS).
