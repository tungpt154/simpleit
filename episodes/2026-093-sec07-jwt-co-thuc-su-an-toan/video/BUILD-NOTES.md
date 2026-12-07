# BUILD-NOTES — SEC-07 JWT có thực sự an toàn? (security-xray)

Dựng lại bằng một lệnh: `sh video/build.sh` (lời đọc đã có; `ALIGN=1` để chạy lại Whisper). Render PNG 3 worker ≈ 140–207 s, mux ≈ 90 s.

## Thông số đo thật (mp4 xuất ra, `tools/measure.py`, ffprobe, ebur128)
- 1080×1920, **30 fps** (STYLE.md security-xray §5 ghi 30 fps; mux 30), H.264 yuv420p tv/bt709 + AAC, **70,50 s** (VO hết 66,24; outro 66,84–69,64), 40,8 MB, moov ở đầu file (faststart).
- Âm lượng **−14,0 LUFS** (LRA 2,8), true peak **−2,0 dBTP** trên AAC (loudnorm.py với `LOUDNORM_TP=-2.5`, sau mux có limiter −2,2).
- **Tâm mực x** (đo `(min+max+1)/2` trên khung mp4): chrome 540,0; chú giải 540,0; tấm soi + hộp 540,0; thẻ JSON 540,0; note 540,0; ba khối B2 540,0; caption/JWE 540,0; thẻ B3/B4/B5/B6/B7/B9 540,0; phụ đề (chữ) 540,0 (sau sửa; trước sửa là 542); tts_label 540,0.
- Ngoại lệ có chủ ý (ghi vì công cụ báo lệch): (1) B2 tên `phần đầu / phần nội dung / chữ ký` căn tâm theo từng khối nên cụm chữ lệch (526) trong khi ba khối đối xứng quanh 540; (2) B8 nhãn mốc `token phát / đăng xuất / hết hạn` căn tâm theo mốc x=270/540/810 (độ rộng chữ khác nhau nên mực lệch 528), trục và mốc đối xứng; (3) B9a đẩy camera 3% làm tấm token rộng 177–902 (cho phép trong storyboard).
- Cỡ chữ: phụ đề 40 px (≤ 2 dòng × 30 ký tự, đáy y=1440, tấm ≤ 720); code/token 34–38 px (B9a token thu nhỏ 30 px, ghi ở storyboard); nhãn ≥ 30 px.
- Tương phản chữ navy trên dải màu (đo trên frame): header 12,3:1; payload 9,5:1; signature 9,0:1 (tint sáng hơn "kim loại" của demo). Chữ đỏ ✗ của tem False (255,128,118) trên nền tối ≈ 7:1 theo tính toán, chưa đo trên frame.
- Nền: thiết kế `#080F1A` (8,15,26). Pipeline PNG → yuvj444p → yuv420p tv/bt709 (như SEC-05, `tools/video_png.mjs`) cho (4,13,25) khi giải mã lại (lệch ≤ 4 ở đầu tối); frame thật có thêm gradient/vignette/hạt nên (10,20,32) ở góc trên. Không có lỗi range kiểu yuvj420p.
- Phụ đề: 29 cụm, ngắn nhất 1,61 s (≥ 1,5 s). Số bằng chữ số (`3 phần`, `1 ký tự`); `JWT`, `OWASP` giữ nguyên Latin. `exports/subtitles_vi.srt` có cả outro.
- Poster: khung 31,2 s của mp4 (cả hai tem hiện), `exports/poster.jpg`.

## Lệch so với storyboard và lý do
1. Ngắt token thành 7 dòng [21,20,22,22,21,22,21] ký tự (storyboard đoán 20/20/22/22/20/22/21; máy chia đều theo `split_even`). Payload thẻ A/B: 22/21/21. Hết `assert` trong `onscreen_sec07.py`.
2. **Tem False** đặt tại 30,51 s (khe lặng thật 30,47–30,56 của lời đọc, đo bằng RMS), không phải 30,3; thump khô đặt đúng khe đó, không đè giọng. Hiển thị tem giữ đến hết quét (31,95): **≈ 1,4 s, dưới mục tiêu 1,5 s** vì VO nhịp 4 kết thúc 31,54 và quét sang nhịp 5 bắt đầu 31,54. Tem True hạ ở 27,2 (khe lặng 27,11–27,29).
3. Im lặng thật: nhạc và foley = 0 từ 30,2 đến 31,6 chỉ còn thump; phần "hum rất khẽ" lấy 2% mức.
4. B8b: `still_valid` **tắt hẳn** (không chỉ "mờ") lúc 55,7 để thẻ ghi rơi từ mốc `đăng xuất` xuống ô thu hồi không đè lên chữ.
5. Hộp khoanh B1 hơi rộng hơn dải token (±12 px) và cách dải header/signature 8 px; thẻ B4 cao 292 px (tem nằm dưới 3 dòng, không đè) và thẻ B ở y 830–1122, `real_demo` baseline 1160 (storyboard 1115–1150).
6. B3a: tấm "zoom" là thẻ JSON nở từ khối payload (0,3 → 1 trong 0,8 s) thay vì zoom ảnh thật; không có nhóm máy đẩy.
7. Quét chuyển cảnh: dùng hai nửa (cũ đóng băng bên phải, mới bên trái), đường quét chạy phải → trái 0,34–0,64 s đúng bảng storyboard. Re-scan B1 là đường mảnh 2 px, quét 1,2–2,0 s.
8. Nhạc: pizzicato Karplus–Strong 84 BPM thưa + hum + tone console, **100% tự tổng hợp** (không sample). Không có "score căng" như demo.
9. Cỡ phụ đề 40 px, tấm ≤ 720 (đã lệch STYLE vì luật 10). Không dùng IBM Plex Mono cho ✓ ✗ (dùng Inter Tight).

## Thời gian đọc nhãn (quy tắc ký tự ÷ 4,5 + 1,5 s của STYLE §4) — KHÔNG đạt cho các dòng dài
Nhịp lời đọc chỉ 3–6 s nên: `owasp_rule` (52 ký tự cần ≈ 13 s, có 3,5 s), `still_valid` (56 ký tự, có ≈ 3,1 s), `sum_sig` (56, 4,6 s), `opt_std`/`app_decides` (≈ 3,8/2,3 s), `deny_note` (45, ≈ 3,7 s). Các dòng này lặp lại đúng điều đang được đọc và có phụ đề. Mọi mảnh chữ giữ ≥ 1,5 s trừ tem False (≈ 1,4 s). Phương án nếu QA không chấp nhận: thêm `--gap-before` ở nhịp 5, 7, 8 và dựng lại TTS (storyboard "Giữ hình để đọc").

## Khác demo (DIRECTOR §11), đối chiếu sau khi viết TREATMENT
Vật (token vs hành lý/cua) khác; nội thất (màn soi toàn khung vs buồng + cửa kính) khác; cấu trúc (một vật + rescan + ba phán xét vs ca đêm) khác; mở đầu (token đã soi sẵn, khoanh và đọc vs tự-kiểm + rèm quét) khác; kết (STANDBY không bảng vs bảng tổng kết + end card) khác; camera (khung khoá + đẩy ≤ 3% vs booth/CT); nhạc (pizz 84 BPM tổng hợp vs 120 BPM D dorian mẫu). ≥ 5/6 khác. Cùng họ: chrome + legend + quét chuyển cảnh + STANDBY (bắt buộc theo STYLE).

## Việc còn mở
- Xem lại bằng mắt mọi nhịp ở mức đầu–giữa–cuối và mọi quét chuyển cảnh trên điện thoại thật (đã xem ≈ 30 khung + tấm tổng hợp, chưa xem hết); công cụ layout riêng của producer không có cho tập này, kiểm chồng chéo bằng mắt + đo bbox.
- Nghe: OWASP ("oh wasp"), JWT ("jay double-u tee") theo `pronunciation.tsv` (ASR chưa PASS).
- Lời đọc cắt cụm phụ đề bắt đầu sớm ≤ 0,8 s so với từ (ví dụ cụm "Đổi 1 ký tự thôi là..." hiện từ 28,68 trong khi "Đổi" nói ở 29,44): do quy tắc ≥ 1,5 s/cụm; QA xem có chấp nhận không.
- Giấy phép gốc của mô hình VieNeu: chưa có trong repo (đã ghi ở `assets/LICENSES.md`).

---
## Vòng sửa sau QA (2026-12-07, dựng lại bằng `sh video/build.sh`)
Đo lại trên mp4 mới: 70,50 s, 30 fps; **−14,0 LUFS, true peak −2,3 dBTP**, LRA 2,8; tâm mực phụ đề 539,5 (= 540,0 theo quy ước `(min+max+1)/2`), chrome/thẻ/ô/tấm soi/B3/B4/B6/B8 giữ 540,0; hai ngoại lệ cũ (tên dưới khối B2, nhãn mốc B8) vẫn có chủ ý.

| QA | Đã sửa |
|---|---|
| **M1 / d1** | `Ví dụ của kênh: mật khẩu` vào **cùng lúc** `✗ password` (22,55 s), nằm **sát ngay dưới** ô password (nền riêng), giữ đến lúc quét 24,36 (đặc ≈ 1,8 s; thấy trên khung đến ≈ 24,7 s). `Nguồn: OWASP JWT Cheat Sheet` tách riêng, nằm dưới `owasp_rule` ở y 782, cách ô password ≈ 30 px và không cạnh nhãn ví dụ. |
| m1 | `still_valid` giữ 52,6 → 56,1 s (≈ 3,5 s, qua hết câu VO 55,94); `deny_box` vào lúc 56,15 để không chồng. |
| m2, m3 | `owasp_rule` vào 20,5 (giữ ≈ 3,9 s); `payload_read` vào 18,85 cùng lúc thẻ JSON nở, giữ ≈ 1,7 s, ngắt "… đọc được / payload" cân hơn (không còn dòng 2 chỉ một chữ). |
| m4 | Quét B4→B5 dời sang 31,62–31,96 (VO nhịp 5 vẫn bắt đầu 31,84; không đè chữ cần đọc). Tem False đặc 30,51 → 31,62 ≈ **1,1 s** (khe lặng 30,47–30,56 bắt buộc để không đè giọng); `Kết quả thật từ demo` hiện từ 29,64 (≈ 2 s). Tem False vẫn **chưa đạt 1,5 s đặc**: giới hạn do VO. |
| m5 | B6: mũi tên và `✗` hiện cùng lúc từ 40,6/40,85 s; `✗` là **gạch chéo đè lên mũi tên**; hiện đến 43,1 (≈ 2,3 s); `no_pick` 41,2 → 43,1 (1,9 s). |
| m6 | Phụ đề đồng bộ lại theo từ: `Đổi 1 ký tự…` từ 29,34 (trước 28,68), cụm trước giữ đến 29,34 (đã qua "sửa"); `Có loại mã hoá…` từ 15,5; `khi đó phiên…` từ 58,7. Tất cả ≥ 1,5 s. |
| m7 | B4 giãn: `sig_role` → thẻ A cách 36 px; thẻ A 540–852, thẻ B 872–1184, `Kết quả thật từ demo` baseline 1236 (cách đáy thẻ ≈ 30 px); khung ký tự sửa chỉ còn nền tối + gạch đứt trên/dưới trong ô của chính ký tự, không chạm `d`/`I`. |
| m8 | Tương phản đo trên frame: chữ tem False 11,1:1 (trước 5,7); thẻ JWE chữ `#D5E2F5` trên nền tối (≈ 13:1); khối "mờ" ở B2 đổi thành nền tối + viền/chữ màu vật liệu: 15,3:1, tên dưới khối luôn đủ độ sáng (16,9:1). `STANDBY` 3,1:1 lúc tắt dần giữ nguyên (cố ý, hiệu ứng tắt máy, ≤ 1 s). |
| m11 / d2 | Thêm chú giải **`bị từ chối`** trên đoạn thanh nét đứt (B8b, từ 57,8 s); thẻ ghi thả to hơn (48×32) và chậm hơn (57,0 → 57,7). **CHỮ MỚI cần delta fact-check:** `bị từ chối` (key `dash_note`). Nếu fact-checker thấy ngụ ý hơn VO ("thêm danh sách thu hồi cũng được") thì xoá key này, thanh đứt vẫn còn. |
| Âm thanh | Tiếng quét hạ ≈ 8 dB (whoosh .55 → .12, chirp .12 → .05). RMS 9 khe nối ≈ −34 dBFS so với lời trung vị −20,5 dBFS ⇒ thấp hơn lời ≈ 13 dB (trước cao hơn 2–3 dB). Thump ✗ password chuyển tới 22,65. |
| Không đổi | m9 (đường quét cắt chữ), m10 (dấu chấm B2). |

Chữ mới duy nhất ở vòng này: `bị từ chối` (B8b). Các chữ khác không đổi.
