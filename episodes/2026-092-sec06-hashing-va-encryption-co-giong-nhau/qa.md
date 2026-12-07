# QA — SEC-06 Hashing và Encryption có giống nhau? (render 2026-12-07, 85,83 s, 24 fps)

- **Người kiểm:** qa-reviewer độc lập. Chỉ đo và xem trên `exports/sec06-hashing-va-encryption-co-giong-nhau.vi.mp4`; không sửa video/nội dung.
- **Phương pháp:** ffprobe/ffmpeg (ebur128, astats), trích frame 2 fps (172 khung, 1080×1920) + 4 khung/s ở hook/outro + 24 khung/s ở B5e, đo bounding box mực bằng PIL, xem ≥ 1 khung mỗi nhịp con (B1, B2a/b/c, B3a/b/c/d, B4, B5a–e, B6a–d, B7a–d, outro) và các điểm cắt qua đen (5,95–6,25; 18,55; 33,1–33,3; 42,8–42,95; 56,45–56,6; 67,3–67,5), crop phóng to các chỗ nghi chồng. Whisper-en (medium) trên từng đoạn vo.
- **Lưu ý:** tôi có chạy lại `research/code/onscreen_sec06.py` để đối chiếu chuỗi; script giữ nguyên hai token đã lưu trong `video/onscreen.json` (cùng giá trị), nên file này không đổi nội dung.

## KẾT LUẬN (vòng 1, đã được thay thế bởi mục "QA delta" cuối file): FAILED (0 blocker, 4 major, 9 minor)

Bốn major đều là lỗi dựng/hiển thị (chồng hình, thời gian chữ trên hình), không phải lỗi nội dung kỹ thuật. Nội dung, số liệu, hedge, nhãn OPINION/ASSUMPTION và kỹ thuật âm thanh/video đạt. Sửa 4 major rồi chạy lại QA (xem mục "Cách sửa").

---

## Lỗi

### MAJOR

| # | Thời điểm | Lỗi | Bằng chứng | Cách sửa (nguyên văn đề xuất) |
|---|---|---|---|---|
| M1 | 18,7 – ≈ 23,7 s (B3a–B3b; sơ đồ dọc) | **Mũi tên chồng chữ.** (a) Đầu mũi tên xuống (làn trái) chạm/đè lên nét trên-trái của chữ "2" trong `2cf24dba5fb0...` (crop 3× tại t=20,8: đầu mũi tên nằm trên nét "2"). (b) Ống xanh của vật 3D chạy lên đè lên hai chữ "ll" của `"hello"` (crop t=20,8). (c) Ký hiệu `✗` ở làn ngược chạm mép phải của khối (x≈510 trong crop, mép khối ≈ 495). `check_layout` báo 0 chồng vì các phần tử này là 3D/đường vẽ. | `/tmp/qa92/z1.png`, `z6.png`, `z7.png` (t=20,8) | Rút làn mũi tên xuống để đầu mũi tên kết thúc cách đỉnh chữ digest ≥ 16 px (dừng ở y ≤ khoảng 725 thay vì 739); đẩy `"hello"` lên cao thêm ≥ 16 px hoặc cắt ống 3D phía trên khối để không vào hộp chữ `"hello"`; dời `✗` ra ngoài mép phải khối ≥ 12 px. |
| M2 | 49,3 – ≈ 53,0 s (B5c–B5d) | **Vật 3D chồng tấm code.** Chìa key (vòng + thân) đi lên đè mép dưới tấm code và dòng đang highlight `f.decrypt(t)  # b'hello'` (crop t=51,0: vòng chìa che cạnh dưới dòng và chạm cuối "(t)"). Ở t=49,5 chìa chạm viền dưới tấm; ở t=52 vòng chìa đè viền. Đồng thời `b'hello'` (chip kết quả, t=51,0) bị tua xoắn và thanh chéo của vật cắt qua, chữ mờ xám. | `/tmp/qa92/z2.png`, `z3.png` | Hạ cụm hộp+chìa xuống ≥ 40 px (tấm code đáy y≈681, vòng chìa phải bắt đầu ở y ≥ 725) hoặc thu chìa nhỏ lại; giữ `b'hello'` trên nền sạch (không để xoắn ốc/thanh chéo đi qua vùng chữ), tăng độ sáng chữ lên trắng như các nhãn khác. |
| M3 | 45,9 – 46,5 s (B5a) | **Chữ hiện quá ngắn:** `pip install cryptography` chỉ hiện ≈ 0,6 s (đo pixel 10 khung/s: xuất hiện 45,9, mất 46,5, rồi tấm code vào ở 46,8). docs/04: tối thiểu 1,2 s/overlay. Đây là lần duy nhất lệnh cài đặt xuất hiện; người xem tắt tiếng không đọc kịp. | pixel-diff vùng y 240–540 | Cho `pip install cryptography` vào từ ≈ 44,8 (cùng lúc `thư viện bên thứ ba`) hoặc giữ đến ≥ 47,1; hoặc chia: hiện cùng "thư viện bên thứ ba" 44,8–46,9 (≥ 2 s). |
| M4 | 31,3 – 33,2 s (B3d) và 55,4 – 56,4 s (B5e) | **Chữ bắt buộc hiện quá ngắn.** (a) `Phần giả mạo: suy ra từ định nghĩa` (nhãn ASSUMPTION bắt buộc theo storyboard/fact-check) chỉ hiện 32,17–33,05 ≈ **0,9 s** (6 từ, cần ≥ 1,8 s theo 0,3 s/từ), trong khi `OK` + `qua mặt được` đã hiện từ ≈ 31,3, tức ≈ 0,9 s `OK` không có nhãn suy luận. (b) Cặp hai token (m7) + `≠` + `encrypt 2 lần → 2 token khác nhau` + `token rút gọn` chỉ hiện 55,4–56,4 ≈ **1,0 s** (≈ 0,7 s ở đủ sáng): người xem không đọc/so được hai chuỗi 20 ký tự khác nhau. Đây chính là chỗ m7 yêu cầu làm cho "thấy được khác nhau". | đo pixel 12–24 khung/s | (a) Cho `forge_note` vào cùng lúc `OK` (≈ 31,3) và giữ ≥ 2 s (đến ≥ 33,3; B4 bắt đầu 33,23 nên dời `OK`/`forge_note` sớm hơn hoặc rút caption). (b) Vào hai token từ ≈ 53,6 (ngay khi hai hộp xuất hiện, trước câu "Cùng plaintext…") và giữ đến 56,5; hoặc để hai token ở lại qua điểm cắt đến ≥ 56,5, tổng ≥ 2,5 s. |

### MINOR

| # | Thời điểm | Lỗi | Cách sửa |
|---|---|---|---|
| m1 | 55,4 – 56,4 s | Tâm mực hai chuỗi token = **536,0 px** (ink 304–768; đo 24 khung ở nhiều ngưỡng, ổn định 536,0–536,5), lệch −3,5 đến −4 px so với 540; vượt mốc ≤ 1 px của docs/04 (producer đo 537,5; số đo của tôi là 536,0–536,5). Cùng nhịp: `≠` 539,5, caption 539,5, `token rút gọn` 539,5 (đạt). | Căn theo `actualBoundingBox` của cả dòng token (gồm "..."), không theo ô ký tự; cộng +4 px. |
| m2 | 55,4 – 56,3 s | Hai chuỗi token nằm sát đáy hai hộp 3D (khoảng hở ≈ 15–20 px; ở một số khung hộp trái gần chạm chữ). | Hạ cụm token ≥ 24 px hoặc thu hộp nhỏ lại. |
| m3 | 24,0 – 26,9 s (B3c) | Viên sáng ứng viên rơi qua nhãn `đoán thử` **khoảng 7 lượt**, mỗi lượt ≈ 0,2–0,25 s (đo pixel-diff vùng thẻ; không phải 1 lượt như BUILD-NOTES). Chữ vẫn đọc được. | Cho viên rơi vào mép trên thẻ, không đi qua giữa chữ; hoặc giảm còn 3–4 viên. |
| m4 | 6,06 – 14,3 s (B2a/b) | Bố cục lệch trọng tâm sang phải: khối hash ở x≈540 nhưng lưới 64 ô ở x 724–900 và bên trái chỉ có hai chấm nhỏ (viên "5 byte"/"1 triệu byte" ≈ 5 px, gần như không thấy). Hai ý "5 byte" và "1 triệu byte" không có hình đối ứng khác kích thước. | Làm viên và thanh to hơn (viên ≈ 40 px, thanh ≈ 300 px) để nhìn thấy khác kích thước và cân với lưới; hoặc ghi vào storyboard là lệch có chủ ý. |
| m5 | toàn phim | Chữ nhỏ nhất ≈ 28–30 px (`Nguồn: …`, `đã rút gọn`, `token rút gọn`, `Kết quả của ví dụ này…`), `✓`/`✗` ≈ 25 px (`✗` ở hook và `✗ không khớp` hiển thị như dấu `×` nhỏ). Dưới docs/04 (nội dung ≥ 44, code ≥ 36). **Mục mở đã biết** (khung đối xứng 720 px); ghi nhận, không tính vào failed. | Chủ kênh duyệt; nếu muốn khắc phục: tăng `✓/✗` lên ≥ 34 px. |
| m6 | 29,80–31,29; 39,47–40,94; 55,05–56,52; 63,63–64,96 | Cụm phụ đề ngắn hơn mục tiêu 1,5 s: 1,49 / 1,47 / 1,47 / **1,33 s**. Đọc kịp: "Giải lại không cần key." (23 ký tự, 17 cps) đọc được; "nhưng không chống giả mạo: ai sửa được" (38 ký tự/1,49 s = **25,5 cps**) khó đọc hết; ngoài ra ≈ 16 cụm > 17 cps (đến 22 cps ở 1,84–3,79 s), do bám nhịp đọc. | Gộp cụm 29,80 với cụm sau (31,32) và 39,47 với 40,97 (≥ 2,5 s mỗi cụm 2 dòng) nếu muốn đạt ≥ 1,5 s; nhịp đọc nhanh nên mục tiêu 1,8 s không khả thi ở mọi chỗ. |
| m7 | 66,0 – 67,3 s | `encoding ≠ encryption` (dòng chốt của B6) chỉ hiện ≈ 0,9 s trước khi chuyển cảnh. | Vào sớm ≥ 0,4 s (≈ 65,6). |
| m8 | 26,3 – 27,5 s | `Nguồn: OWASP (đoán thử)` hiện ≈ 1,17 s (< 1,2 s). | Giữ đến ≥ 27,6. |
| m9 | toàn phim | Hiện không có `publish.md`, nên chưa kiểm được dòng mô tả TTS. Nháp trong `storyboard.md` đã có câu "Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)". `pronunciation.tsv` toàn bộ `ear?`; chưa có người nghe. | `publisher-prep` bắt buộc đưa danh sách nghe (mục 6) vào `publish.md`. |

---

## Checklist

### Nội dung
- [x] **Mở đầu (1)** Từ frame 0 (và 0,5/1,5/3 s): kicker `Demo · Python 3`, tiêu đề 2 dòng, hai thẻ `hash`/`encryption` trọn hai mép (x 179–901), `"hello"`, `2cf24dba5fb0...`, `gAAAA...`, `đã rút gọn` đều có từ frame 0; không chip mã tập; không cận cảnh cắt chữ. Phụ đề ở frame 0 đang fade-in (chấp nhận). `✗ không có phép giải ngược` hiện ≈ 4,3 s (đúng m5), `✓ giải mã bằng key`. Frame đầu hiểu được khi tắt tiếng.
- [x] **Chữ trên hình khớp bảng đã fact-check** (đối chiếu từng frame với bảng + mục Δ): `✗ không có phép giải ngược` (m5); `✗ không khớp` (m6; hiển thị dạng "× không khớp"); hai chuỗi token thật `gAAAAABrFdKo4Ya6hLSk...` / `gAAAAABrFdKoNdqbEFbj...` (khác từ ký tự thứ 13, có gạch chân phần khác, hai dòng ngăn bởi `≠`, caption `encrypt 2 lần → 2 token khác nhau`, `token rút gọn`; xác nhận nhìn thấy hai chuỗi khác nhau, **nhưng chỉ ≈ 1 s: M4b**); Fernet chia dòng đúng nguyên văn 7 dòng (`from cryptography import (` / `    fernet)` …); `Không khả thi về mặt tính toán (NIST)` hiện ≈ 21,9–24,4 s (hedge có ở B3b); không có token/key đầy đủ (chìa key là vật 3D, không chữ); `aGVsbG8=` đúng; `63/64 ký tự khác` + `Kết quả của ví dụ này, không phải quy luật`; `Cách thường gặp`; `Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt`; `Nên cất key tách khỏi dữ liệu`; `Theo mình: có cần lấy lại bản gốc không?` trong khung viền đứt. Chạy lại `onscreen_sec06.py`: assert đạt (63/64, ô 45, Fernet chạy ra `b'hello'` và `InvalidToken`).
- [x] **Hình ẩn dụ:** khối đặc kín không cửa (hash), hộp mờ có khe key (encryption), tấm kính trong (Base64). Không có chữ/hình "an toàn tuyệt đối", "không bao giờ giải được", không khoá ở làn Base64/hash. Đạt.
- [x] **ASSUMPTION:** `OK` + `qua mặt được` luôn đi với `Phần giả mạo: suy ra từ định nghĩa` (nội dung đúng, nhưng thời gian hiện lệch: **M4a**).
- [x] **OPINION:** "Theo mình" có trong VO (≈ 77,2–78,9 s) và trong khung đứt nét trên hình. Không còn hedge nào bị mất so với script v1.1: `Theo NIST`, `không khả thi về mặt tính toán`, `Cách thường gặp là đoán thử`, `Hash thuần`, `ở ví dụ này`, `nên cất key`, `như trong tập về lưu mật khẩu` có trong cả `vo.json` và SRT.
- [x] **Phụ đề khớp lời đọc:** toàn bộ SRT (36 cụm) ghép lại = đúng văn bản 8 nhịp của `vo.json` (so khớp NFC từng từ: True); VO của 7 nhịp = cột VO của script v1.1 từng ký tự (True). Số bằng chữ số (SHA-256, 5 byte, 1 triệu byte, 64, 63 trên 64, RFC 4648). Thuật ngữ chính tả đúng. Mỗi dòng ≤ 30 ký tự, ≤ 2 dòng.
- [~] **Giọng TTS:** *tôi không nghe được*; chỉ có kết quả ASR (mục 6). Chưa kết luận đọc đúng.
- [~] **Mô tả TTS/"làng hư cấu":** chưa có `publish.md`; nháp storyboard có câu TTS; không áp dụng "làng hư cấu" (không phải series Đình Sinh).
- [x] **PII/nhạy cảm:** không có PII, key, token đầy đủ, tên công ty/khách hàng, terminal/tab trình duyệt nào ở bất kỳ khung nào đã xem. Hai token là token demo của khoá tạm (20 ký tự đầu).

### Kỹ thuật (đo trên mp4)
- [x] 1080×1920, H.264 High yuv420p, **24 fps** CFR (r=avg=24/1; chưa xác nhận với từng nền tảng, như docs/04), AAC-LC 48 kHz stereo, thời lượng video 85,833 s / audio 85,80 s (≤ 100 s; trong 30–90 s). Bitrate video 476 kb/s (nền tối, đồ hoạ phẳng; không thấy block ở các khung xem).
- [x] **Âm lượng** (ebur128 trên AAC xuất ra): **−14,0 LUFS** integrated, LRA 2,0 LU, **true peak −2,3 dBTP** (≤ −1,5).
- [x] **Hai khoảng lặng:** (1) 19,9–20,3 s: RMS −47…−81 dB; phần 19,45–19,85 s trong mix có đúng mức lời (nhạc/foley không có), lời kết thúc ≈ 19,85 nên khoảng lặng hiệu dụng ≈ 0,4 s; (2) 48,7–49,0 s: −51…−59 dB (ngang nền TTS ở chính vo.vi.wav −55 dB, không phải digital zero tuyệt đối nhưng không nghe được). Lời đọc không bị cắt (RMS mix = RMS lời ở 19,5–19,8 và 48,0–48,4).
- [~] **Nhạc không át lời:** lời hơn nhạc 14 dB theo `mix.py`; đo mix tại các khe lặng giữa câu cho thấy nhạc/foley "nở" lên mức −17…−24 dB RMS (≈ mức lời trung bình −18,6) khi duck nhả (ví dụ 5,7–6,0; 13,6; 56,1–56,5; 68,5): cần nghe xem có quá "pumping" không. Không chồng lên lời (lời có mặt ở mọi chỗ nhạc nở = 0).
- [x] **SRT:** khớp `vo.json` (xem trên); mốc cụm khớp `words.json` (cụm đầu 0,00–1,81 …; outro 81,85–85,25). Chỉ ngắn hơn mục tiêu ở 4 cụm (m6).

### Khả năng xem
- [~] **Safe zone:** chữ nằm trong x 180–900 (title 196–883, kicker 397–682, code panel 180–899, thẻ hook 179–901) và y 262–1440 (không chữ trên y 1440; đáy phụ đề 1440 = giới hạn). Ngoại lệ: tấm Base64 3D (x 168–925) và các cú quét ở điểm cắt, không chữ. Đạt.
- [x] **Phụ đề:** ≤ 2 dòng × 30 ký tự, đáy y = 1440, pill căn tâm (đo biên pill 204–876 ở t=45,5 → 540; mọi khung khác ≤ 1 px).
- [ ] **Không chồng nhau ngoài ý đồ:** **KHÔNG ĐẠT** — M1, M2 (và m2, m3). Còn lại đã xem: B1, B2, B3c/d, B4, B5a–b, B5e (trừ tight), B6, B7, outro không chồng; chữ `Nguồn: …` không dính vật 3D; nhãn `TTS (AI)` (y 1275–1306) cách pill phụ đề (y 1330) 24 px.
- [~] **Căn giữa x=540 (đo mực, nhiều thời điểm):** title 539,5 (19 khung 0–4,5 s), kicker 539,5, thẻ hook 179–901 (539,5–540), code panel B2c/B5 180–899 (539,5), chuỗi 3 thẻ B3c 180–899 (539,5), thẻ file/hash B3d 190–889 (539,5), `no_reverse`/`infeasible` 539,5, `pw_rule`/`opinion` 180–899 (539,5), phụ đề pill 540 (≤ 1 px ở 169/170 khung), nhãn TTS 539,5 (307–772) và câu outro 539,5; `≠`, caption 539,5. **Ngoại lệ: hai token 536,0–536,5 (m1: vượt mốc 1 px).** Cụm 3D: hộp/khối hash B2a ở x 356–724 (tâm 540) nhưng lưới 64 ô lệch phải (m4); B7a hai vật (216–886, tâm ≈ 551 theo bounding glow, khối thật gần 540 ± 6; chữ hai cột đối xứng theo thiết kế) — xem bằng mắt thấy cân; chưa vi phạm rõ nhưng nên đo lại sau khi sửa.
- [x] **Hook:** 3 s đầu đã có `hello`, hai kết quả, "hash" vs "encryption", `✗`/`✓` (4,3 s: ngay sau 3 s, nhưng khung 0–3 s đã đủ ý khi tắt tiếng).
- [x] **Không nhấp nháy:** độ sáng trung bình 12–22/255 (nền tối), biến đổi mạnh nhất giữa hai khung liền kề = 4,6 mức xám ở 5,96 s (cú quét qua đen, 1 khung); không có đảo chiều > 3 mức trong 1 s. Không có nguy cơ nhấp nháy.
- [~] **Thời gian đọc chữ:** nhiều nhãn ≥ 2 s, nhưng M3, M4, m7, m8 dưới 1,2 s.

### 6. Phát âm tiếng Anh (Whisper-en `language=en`, medium, trên đoạn `vo.vi.wav` quanh từng từ; **chỉ là kiểm sơ bộ, KHÔNG kết luận đúng**)

Whisper-en cả đoạn dài dịch thẳng tiếng Việt sang tiếng Anh nên vô dụng cho phát âm; tôi chạy trên đoạn ngắn ±0,25 s quanh từng từ (tên từ theo mốc `words.json`). Kết quả nhiễu ở đoạn ngắn (dính từ tiếng Việt liền kề).

| Thuật ngữ (cột tts) | Mốc (s) | Nhận ra | Nhận định |
|---|---|---|---|
| hello | 0,54; 5,24; 14,02; 47,55; 50,27 | "hello" (0,54; 5,24; 14,02; 50,27) | ASR đạt; vẫn nghe |
| hash | 1,44; 18,60; 25,66; 74,23 | "Hashtag" (1,44; 25,66), "Has come" (18,60), **"he has" (74,23, "thì hash." cuối câu)** | **Cần người nghe** (có thể đuôi "sh" yếu cuối câu / dính "tag") |
| encryption/encrypt/decrypt | 1,84; 66,43; 70,11; 53,91 | "encryption" ×3, "encrypt" ✓ (một đoạn ghép sai "Hilux") | ASR đạt; nghe |
| SHA-256 ("S H A hai trăm năm mươi sáu") | 7,38–8,58; 33,81–34,15 | "SH-A256" (7,5); "S5R"/"SH-A256 here" (33,8) | **Cần người nghe**: ASR không nghe ra từng chữ cái S–H–A; ở 33,8 nghe "S5R" |
| hellp ("H E L L P") | 14,4–15,6 | "H-E-L-L-P" (cửa sổ rộng); đoạn ngắn 14,74 nghe "H-E-L-F-E" | Đạt ở cửa sổ rộng; **nghe kỹ chữ P cuối** |
| NIST | 20,46 | "Tell no EST" / "No, no, no, no" | **Cần người nghe** (ASR không nhận ra "N-I-S-T"/"nist") |
| salt ("sault") | 40,2–41,0 | "go south" / "was shocked" | **Cần người nghe** (không nhận ra "salt") |
| plaintext ("plain text") | 53,35 | "complain text and" / "gameplay in text" | **Cần người nghe** (có thể "Cùng" dính "plain") |
| ciphertext ("cipher text") | 48,05 | "as ciphertext." | ASR đạt; nghe |
| key | 46,79; 49,27; 51,23; 64,23; 70,x | "can key" (64,2); "Don't give it" (49,3); "Saiki tiba" (51,2); `vo.json` đã ghi `key→ký` ở B7 | **Cần người nghe** (âm "ki" kiểu Việt?) |
| token / InvalidToken | 52,29; 55,25 | "valid token", "token" | Nghe "In" đầu của InvalidToken |
| Fernet ("fur net") | 42,85–43,9 | "FUR NET", "Fernet is in" | ASR đạt; nghe |
| cryptography | 43,5–44,7 | "in cryptography." | ASR đạt; nghe |
| Base64 | 56,8; 60,9 | "B64", "ConBase64" | Nghe |
| pip | 45,95 | "I'm Pete" | **Cần người nghe** (nghe là "pít"?) |
| OWASP ("oh wasp") | 75,2–76,3 | (không nhận ra) | **Ưu tiên nghe** (đã `ear?` trong tsv) |
| RFC (bốn sáu bốn tám), byte, hex | 59–60; 9,16; 11,72 | "FC4648" (ASR cả câu); "wanna buy" (byte); "hex" ✓ | Nghe "RFC" (ASR nghe "FC") và "byte" (ASR nghe "buy") |

Danh sách nghe ưu tiên cho `publish.md`: **OWASP, salt, NIST, hash (cuối câu 74,2 s và đầu 1,44/25,66 s), SHA-256 (letters), plaintext, key, pip, RFC, byte, hellp (chữ P), Fernet**, và nhịp ngắt giữa "Theo mình," ↔ "hãy hỏi trước" (đang cắt cụm ở 78,94 s).

### 7. License
- [x] `assets/LICENSES.md`: Inter Tight (SIL OFL 1.1, có `OFL-intertight.txt`), JetBrains Mono (SIL OFL 1.1, có `OFL-jetbrainsmono.txt`), three.js r170 (MIT) + engine glass-product, nhạc và foley tự tổng hợp bằng numpy (không sample), giọng Hải Đăng VieNeu (xem `series/tech-shorts/voice.md`), `video/CREDITS` khớp. Không có asset bên thứ ba khác.
- [~] LICENSES.md nói font "không commit" nhưng `video/fonts/*.ttf` nằm trong thư mục tập (git status chưa commit): `publisher-prep`/người commit kiểm `.gitignore`. Storyboard còn ghi "sample CC0", thực tế là tự tổng hợp (LICENSES đúng, storyboard cũ).

---

## Cách sửa tóm tắt (để motion-producer làm; QA sẽ chạy lại delta)
1. **M1** B3a–b: hạ đầu mũi tên xuống ≥ 16 px cách digest; `"hello"` không bị ống 3D đè; `✗` ra khỏi mép khối.
2. **M2** B5c–d: hạ vật + chìa ≥ 40 px dưới tấm code; không để xoắn/thanh chéo cắt chip `b'hello'`.
3. **M3** B5a: giữ `pip install cryptography` ≥ 1,5 s.
4. **M4** `forge_note` vào cùng `OK` và ≥ 2 s; hai token ở B5e ≥ 2,5 s.
5. Sau đó đo lại tâm token (m1) và xử lý m2–m8 nếu muốn; thực hiện danh sách nghe (mục 6) trước publish.

Delta cần QA lại sau sửa: B3a–b (18,7–24 s), B5a (44–47 s), B5c–e (49–57 s), B3d (30–33,3 s).

---

## Sửa sau QA (motion-producer, 2026-12-07) — gates.qa giữ nguyên `pending`
- **M1** B3a–b: khối hash 205 px, đầu mũi tên xuống dừng ở y 740 (digest y≈785, cách ≥16 px), `"hello"` ở y 330 (ống 3D bắt đầu y≈385, không chạm), `✗` ở (720, 575) ngoài mép khối. Đã xem crop phóng to trên mp4 (≈19,3 s và 22 s).
- **M2** B5c–d: nhóm hộp+chìa hạ (hộp cy 990), chìa cách đáy tấm code ≥90 px; chip `b'hello'` / `InvalidToken ✗` ở y 1222 trên nền sạch, cách đáy hộp ≥30 px. Đã xem 50,8 s và 52,4 s.
- **M3** B5a: `pip install cryptography` vào từ ≈44,8 s (K.b5_thu+.2) đến K.b5_tao (≈46,6 s) ≥1,5 s.
- **M4** `forge_note` vào cùng `OK` (e2+0,1) và giữ đến hết cảnh (≥1,8 s); cặp token B5e + ≠ + chú thích vào từ K.b5_cung+.35 (≈53,5 s), giữ ≥2,5 s.
- Minor: tâm mực token đo trên mp4 = 539,5 (trước 536,5; đã bù +3,5 px); token cách đáy hộp ≥40 px; quỹ đạo viên "đoán thử" dời sang trái nhãn; B2a thanh 1 000 000 byte to hơn rõ so với viên 5 byte + khay đầu vào; `encoding ≠ encryption` vào K.b6_no+.55; nguồn OWASP (đoán thử) vào sớm hơn; `video/fonts/` thêm vào .gitignore; storyboard/TREATMENT sửa "sample CC0" thành nhạc tự tổng hợp.
- Chưa đổi: chữ, giọng đọc, cỡ chữ dưới docs/04 ở nhãn phụ, ✓/✗ nhỏ (~25 px). Chưa nghe lại phát âm.
- Số đo mp4 mới: -14,0 LUFS, LRA 2,0, peak -2,3 dBFS, 85,83 s; check_layout overlap/tight/outside = 0.


---

## QA delta (2026-12-07, qa-reviewer độc lập, trên mp4 mới 85,83 s / 24 fps)

**KẾT LUẬN: PASSED** (0 blocker, 0 major; 5 minor còn lại; mục NGƯỜI NGHE và CHỦ KÊNH bên dưới chưa đóng). `status.yaml: gates.qa = passed`.
Phương pháp: trích frame 24 fps ở độ phân giải đầy đủ quanh từng nhịp con, crop phóng to, đo mực/pixel bằng PIL/numpy trên chính mp4; không dùng số của producer.

### Xác nhận các major
| # | Kết quả | Đo/xem trên mp4 |
|---|---|---|
| M1 | **ĐẠT** | t=19,3/20,8/22,0/23,3: đầu mũi tên xuống y≈740, digest y≈785 (cách ≈45 px); `"hello"` đáy y≈335, ống 3D bắt đầu y≈385 (cách ≈50 px, ống không vào hộp chữ); `✗` x 705–735, mép khối ≈665 (cách ≈40 px). |
| M2 | **ĐẠT** | t=49,4/50,8/52,4/52,9: tấm code đáy y≈653, vòng chìa y≈755 (cách ≈100 px); chip `b'hello'` (y≈1208) và `InvalidToken ✗` trên nền sạch, cách đáy hộp 3D ≥ 90 px; không xoắn/thanh chéo qua chữ. |
| M3 | **ĐẠT** | `pip install cryptography`: hiện 44,96 → ≈46,7 s (≈1,7 s, chip trọn 45,0–46,5 s). |
| M4a | **ĐẠT có lưu ý (minor m11)** | `OK`, `qua mặt được` và `Phần giả mạo: suy ra từ định nghĩa` cùng vào 31,44 s (đồng thời; không còn khoảng `OK` trần). Cả ba giữ đến ≈33,1 s: ≈1,66 s, thấp hơn mục tiêu 1,8 s của producer khoảng 0,14 s, trên mức 1,2 s của docs/04. |
| M4b | **ĐẠT** | Cặp hai token + `≠` + caption B5e: token đủ sáng 53,72 → 56,34 s (≈2,6 s ≥ 2,5 s); `≠` từ 54,0 s. Nhìn rõ hai chuỗi khác nhau (gạch chân ở ký tự thứ 13: `4Ya6hLSk` vs `NdqbEFbj`). |

### Xác nhận minor đã sửa
- Tâm mực hai token: **539,5–540,0 px** (ngưỡng 60/90/130; 4 thời điểm 54,5–56,0 s), `≠`/caption cùng trục. Đạt (≤ 1 px). Token cách đáy hộp 3D ≈ 50 px. Đạt.
- B2a (8,2/9,3/10,4/11,6 s): khay đầu vào trái và lưới 64 ô phải đối xứng quanh x=540 (lưới không còn lệch); viên 5 byte (vài chấm nhỏ) khác rõ thanh 1.000.000 byte (vệt sáng dài). Đạt.
- `encoding ≠ encryption` hiện 65,67 → 67,21 s (≈1,5 s). Đạt. `Nguồn: OWASP (đoán thử)` hiện 25,42 → 27,46 s (≈2,0 s). Đạt.
- `.gitignore:4: episodes/*/video/fonts/` có hiệu lực (kiểm bằng `git check-ignore`). Đạt.

### Minor còn lại (không chặn gate)
| # | Thời điểm | Lỗi | Cách sửa đề xuất |
|---|---|---|---|
| m3' | 25,3–26,6 s (B3c); cũng 1,8 s (hook) | Viên sáng 3D ~16 px vẫn **chạm** nét đầu chữ `đ` của `đoán thử` (25,7; 26,1; 26,5 s, mỗi lần ≈0,2 s): đã không còn cắt giữa nhãn như trước nhưng chưa "sang trái nhãn" hoàn toàn. Ở hook t≈1,8 s viên che dấu `"` mở của `"hello"` ở thẻ encryption (sát ở thẻ hash). Chữ vẫn đọc được. | Dời quỹ đạo thêm ≥ 25 px sang trái/lên trên thẻ; ở hook tránh vùng x≥430 y≈600/1000. |
| m10 | ≈73,4–81 s (B7a) | Nét đáy mờ của khối hash 3D (bên phải) **chạm** đỉnh chữ `Chỉ cần kiểm tra khớp → hash` (crop 74,5/76,0/78,0 s: cách ≈0–6 px, chạm dấu hỏi của `kiểm`). Nhãn dính hộp theo checklist, nhưng rất mờ và kéo dài ≈ 7 s; công cụ kiểm bố cục không bắt (vật 3D). Nên sửa trước publish nếu còn dựng lại. | Hạ nhãn hai cột xuống ≥ 16 px (hoặc thu khối), giữ cả hai cột cùng độ cao. |
| m11 | 31,44–33,1 s | `forge_note` ≈1,66 s (6 từ, ≈0,28 s/từ) < 1,8 s. | Rút còn 4–5 từ hoặc vào sớm ≈0,15 s. |
| m12 | 81,85–85,25 s (outro) | Nhãn `Giọng đọc tạo bằng TTS (AI)` (mực y≈1275–1302) cách mép trên pill phụ đề 2 dòng (y 1316) ≈ 14 px (không chồng). | Dời nhãn lên ≥ 10 px. |
| m13 | toàn phim | Poster `exports/poster.jpg` (t=14,7) nền đen (0,0,0) còn mp4 cùng khung có nền (11,13,13) (gần như đồng nhất mọi pixel). Không phải lỗi range (mp4 gắn tv/bt709 đúng, `scale pc→tv` đúng, đen không bị kẹp 16/0); nguồn `index.html`/`film.js` đặt nền #000 nên chênh lệch xuất hiện ở bước video_png/mux. Không thấy banding. | Motion-producer xác nhận có chủ ý không; nếu muốn đồng nhất thì xuất poster từ khung mp4. |

### Kiểm không phát sinh lỗi mới
- Chữ trên hình khớp bảng fact-check: `✗ không có phép giải ngược` (hiện 18,7+ s, m5); `× không khớp` (m6, thấy ở 30,4 s); hedge `Theo NIST…`/`Không khả thi về mặt tính toán (NIST)` có ở B3b (20,8 s); `suy ra từ định nghĩa` có; `Theo mình` có ở phụ đề 78,0 s (`đảo ngược được. Theo mình,`) và khung đứt nét ở B7; `Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt`, `Nguồn: OWASP`, `Nguồn: RFC 4648 §12`, `Nguồn: Python hashlib docs`, `aGVsbG8=` đúng. Fernet 7 dòng đúng, không có token/key đầy đủ (hai token chỉ 20 ký tự đầu, chìa là vật 3D không chữ). Không PII.
- Căn giữa (mực, x=540): kicker 397–682 (539,5), tiêu đề 2 dòng 196–883 và 306–774 (539,5/540,0), phụ đề pill 540 (539,5 ở 7 thời điểm khác nhau), nhãn TTS 307–772 (539,5), pill outro 250–828 (539,0), hai vật outro 213–868 (≈540,5), hai token 539,5–540. Đạt.
- Safe zone, phụ đề: SRT 36 cụm, mỗi dòng ≤ 30 ký tự, ≤ 2 dòng; SRT không đổi so với bản đã QA; 4 cụm ngắn (1,33–1,49 s) như m6 đã ghi.
- Kỹ thuật: H.264 High yuv420p 1080×1920, 24 fps CFR, AAC-LC 48 kHz stereo; video 85,833 s / audio 85,80 s (≤ 100 s); ebur128 trên AAC: **−14,0 LUFS**, LRA 2,0, **true peak −2,3 dBTP**. Khoảng lặng thật: 19,99–20,29 s (silencedetect −45 dB) và 48,6–49,1 s (đo trước đó −51…−59 dB); lời không bị cắt. Giọng đọc không đổi (vo.vi.wav giữ nguyên), nhạc/foley theo `mix.py`.
- Hook 0–3 s: đủ ý khi tắt tiếng (kicker, tiêu đề, hai thẻ hash/encryption, `"hello"`, `2cf24dba5fb0...`, `gAAAA...`, `đã rút gọn`).
- Nhấp nháy: không có (nền tối, đã đo vòng 1; frame mới không thay đổi hoạt cảnh nhanh hơn).

### BẮT BUỘC NGƯỜI NGHE trước publish-ready (không chặn gate; ASR không đáng tin cho tiếng Anh)
Tôi không nghe được audio. Ưu tiên nghe theo thứ tự:
1. **OWASP** ("oh wasp") ≈75,2–76,3 s; 2. **salt** ("sault") ≈40,2–41,0 s; 3. **NIST** ≈20,46 s; 4. **hash** (cuối câu ≈74,2 s "thì hash." và 1,44/18,6/25,7 s); 5. **SHA-256** (đọc "S H A hai trăm năm mươi sáu") ≈7,4 và 33,8 s; 6. **plaintext** ("plain text") ≈53,35 s; 7. **key** (46,8; 49,3; 51,2; 64,2 s); 8. **pip** ≈45,95 s; 9. **RFC** ≈59,45 s; 10. **byte** ≈9,2/11,7 s; 11. **hellp** ("H E L L P", nghe chữ P) ≈14,4–15,6 s; 12. **Fernet** ("fur net") ≈42,9–43,9 s; 13. nhịp ngắt **"Theo mình, hãy hỏi trước"** ≈78,94 s (cụm cắt giữa "Theo mình," và "hãy hỏi trước"); 14. nhạc "nở" trong khe lặng giữa câu (5,7–6,0; 13,6; 56,1–56,5; 68,5 s) có "pumping" khó chịu không.
`pronunciation.tsv` vẫn toàn `ear?`. `publish.md` phải có dòng mô tả TTS ("Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)"); series này không phải Đình Sinh nên không cần dòng "làng hư cấu".

### Mục chờ chủ kênh (không tính vào gate)
- Cỡ chữ nhãn phụ dưới docs/04 (≈28–30 px), `✓`/`✗` ≈25 px (khung đối xứng 720 px).
- 24 fps (chưa xác nhận từng nền tảng).
