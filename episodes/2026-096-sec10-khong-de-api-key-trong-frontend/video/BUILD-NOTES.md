# BUILD-NOTES — SEC-10 (instruction-manual, 1080×1920, 30 fps, 63,50 s)
Dựng lại: `sh video/build.sh` (~3 phút; lời đọc không render lại; Whisper chỉ khi ALIGN=1). Ra `exports/sec10-khong-de-api-key-trong-frontend.vi.mp4`, `subtitles_vi.srt` (26 cụm, có outro), `poster.jpg` (khung mp4 t = 4,5 s). Sau build: `LOUDNORM_TP=-2.5 scripts/loudnorm.py` + remux faststart.

## Số đo thật (trên mp4 xuất ra)
- H.264 yuv420p, tv range, bt709, 1080×1920, **30/1 fps**, 63,500 s; AAC 48 kHz 189 kb/s; moov ở đầu file (faststart).
- Âm lượng: **−14,1 LUFS**, LRA 2,0 LU, true peak **−2,6 dBTP** (trên AAC; build 2 sau QA: thêm `alimiter` 0,63 sau loudnorm.py, LUFS −14,4). Lời hơn nhạc 14,0 dB, hơn foley 12,0 dB. Nhạc/foley bị cắt cứng 0,9 s trước ✗ B3 (16,5 s) và 0,75 s trước 429 B5b (34,2 s); kết im dần, chuông 61,0 s.
- **Nền**: thiết kế `#F4F1EA` (244,241,234); đo mp4 (vùng 40×40, có sợi giấy) ≈ (240–242, 239–242, 232–234): lệch ≤ 4 mức do mux.sh (`LEMO_COLOR=bt709`: scale pc→tv). Đã sửa lỗi gốc: `video_png.mjs` ghi yuv444p không gắn range làm mux nén đôi (nền ra 222,221,211); nay ghi `yuvj444p` full range, gắn bt709 trước khi mux. Tương phản mực `#1E1D1B`/nền ≈ 16:1.
- **Tâm mực x (đo trên khung mp4, ngưỡng luma < 120)**: tiêu đề tấm nhãn B1 539,5 · dòng giải thích B1 539,5 · vòng kính lúp B1 539,5 · vòng B2b 539,5 · chip B2b 539,5 · ô trích B3 539,5 · ô suy luận 539,5 · cụm hộp build + key + ✗ 539,0 · vòng B4a 539,5 · hàng ba khối B4b 540,5 · cụm cổng + máy chủ B5a 540,0 · cụm có người lạ B5b 539,5 · hai thẻ B6 539,5 · cụm B7a 541,5 / B7b 539,5 · hàng tóm tắt B8a 540,5 · ô ý kiến B8b 539,5 · key outro 540,5 · nhãn TTS 539,5 · stamp 539,5 · phụ đề 539,5 (mọi cụm đo: 345–734, 262–817…). `check_center.mjs` (mã vẽ): lệch 0,00 px cho chữ khai ctr=540.
- Khoảng hở: vòng B1 đáy 1302 (sau push 2,8 %) → nền phụ đề 1333: 31 px (đã thu bán kính 325 → 315, tâm y 980). Phụ đề đáy ≤ 1440, ≤ 2 dòng × 30 ký tự, chữ 40 px; code 34 px; nhãn ≥ 30 px; chữ trong vòng cách mép ≥ 20 px.
- `check_layout.mjs` (bước 0,1 s, 635 khung, bỏ 30 khung đang tilt): chồng 0, hở < 12 px 0, ngoài vùng 0 — kiểm hộp bao CHỮ và hộp bao VẬT VẼ (do film.js ghi lúc vẽ). `check_hold.mjs`: 0/52 mảnh chữ giữ < 1,5 s (sau khi dời mốc vào sớm). Cụm phụ đề ngắn nhất 1,57 s. `res_regex` hiện 11,7 → 13,35 s (1,65 s), `chip_fake_prefix` cùng mốc.
- Kiểm bằng mắt (khung mp4 full-res + sheet): 0, 3,5, 7,0 · 7,6, 9,3, 11,0 · 11,9, 12,9 · 13,5 (tilt) · 14,0, 16,0, 16,9, 19,0, 21,4 · 21,7 (tilt) · 22,4, 23,6, 25,5 · 26,4, 28,7 · 29,8, 31,5 · 33,0, 34,2, 35,5 · 37,0, 39,0, 40,5, 42,8 · 44,4, 46,0, 48,0 · 49,0, 50,4 · 51,5, 54,0 · 56,0, 58,5 · 59,5, 60,6, 62,5 s.

## Lệch / rủi ro (QA xem)
1. **Chữ ngoài số/đếm** (nhãn, nguồn, code): lệch STYLE.md có chủ ý, theo storyboard. Chữ mới so với bảng Δ: số bước 1–7 (cỡ 96 px), `lbl_srv`/`lbl_pc`, `chain_*` (cắt từ chuỗi script). Nhãn "Ví dụ giả định · key giả" thêm lặp ở chân trang B2–B7 (chữ có sẵn ở script, chỉ thêm vị trí/thời gian) và "Ví dụ giả định, key giả" ở B8/outro.
2. **fps 30** (style) thay vì 24 (docs/04 cho Lemo); chưa thử đăng thật.
3. **Chữ ngắn**: không còn mảnh chữ < 1,5 s; `lbl_net`/`src_mdn` (B2a) hiện 9,4–11,15 s ≈ 1,6 s cho 2 dòng dài — đọc nhanh; storyboard rủi ro 2 chấp nhận. Cụm phụ đề `nên trình duyệt phải tải / nó về.` 1,57 s.
4. **Máy quay**: tilt 9 lần giữa các hàng (0,3–0,35 s, mờ chuyển động 12 mẫu); push hook ≤ 2,8 %. B8a→B8b làm một hàng riêng (tilt) thay vì cuộn trong hàng.
5. **Cụm B4b**: nhãn chia thành ba cột quanh 290/540/790; tâm các khối vật 540,5 nhưng tâm riêng của ba nhãn không đối xứng (độ dài khác nhau). Chữ `Dịch vụ ngoài` đáy phải ≤ 900.
6. **Người không mặt B5b** vẽ đơn giản (hai chân gần như một cột tối); không đối mặt thẳng; chỉ bấm nút, bốn phong bì, thanh chắn hạ ở lần 4 + ✗ — không có chi tiết tấn công. `res_codes` hiện dần `[200`, `, 200`, `, 200`, `, 429]` theo lần bấm.
7. **Vàng**: một key vàng một lúc (kiểm trên khung 23,6→26,4, 40,5, 48,0→50,4); highlight dòng key trong vòng B1/B2b dùng vàng nhạt (cùng khái niệm key). B6 hai ô cùng kích thước; hàng rào hở một đoạn ở 41,6 s; không có chữ "dễ vượt".
8. **Giá trị còn mở**: `pronunciation.tsv` vẫn `ear?` (A P I key, OWASP, ASVS, key, file) — cần người nghe toàn phim; chưa nghe toàn phim ở bước này. Nhạc dùng sample CC0 (VCSL, VSCO 2 CE), chưa nghe phối bằng tai người.
9. Glyph: Inter có → ≠ · × (fontTools); ✓ ✗ vẽ bằng nét.
10. Tập 094 (SEC-08) có ghi chú rủi ro "giống SEC-10 về thể loại bản vẽ" — đã grep: chưa tập nào khác dùng instruction-manual.

## Bản sửa sau QA (build 2, không đổi chữ)
- m1 B4b: laptop thu 111→102 đơn vị, khối dịch vụ ngoài dời, cột X4=310/540/798; tâm mực vật 540,5 (đo mp4 27,5 s).
- m2 B6a: ô phải luôn có khung mờ (cùng alpha ô trái) nên cụm 180–900 tâm 539,5 ở mọi trạng thái; B7a khung nét đứt hiện từ đầu hàng, cụm 212–868 tâm 540,0 (44,0–46,4 s).
- m3: `lbl_net`/`src_mdn` hiện từ 8,75 s đến 11,15 s = 2,4 s (sớm 0,65 s so với mốc cũ); `res_regex`/`chip_fake_prefix` giữ nguyên. check_hold: 0/52 mảnh < 1,5 s.
- m5: nguồn OWASP B5b lên 14 px (hở nhãn "Ví dụ giả định" ≥ 24 px); m6: hàng B4 dời lên 20 px, đáy kính B4a cách con dấu ≥ 20 px; m8: mũi tên B2a mờ dần khi file bắt đầu trượt (hết mảnh trắng), ✗ B5b dời lên cách đỉnh cột chắn ≥ 30 px.
- Âm: fade-out nhạc/foley trước điểm dừng cứng 100 ms (16,5 s và 34,2 s); chuông 61,0 s hạ còn .22 (≈ −7 dB) để không che "ấn thích để"; giới hạn đỉnh mềm trong mix + alimiter cuối. Poster = khung mp4 6,4 s.
- Còn lại: trạng thái đang chuyển (file trượt ở B2a, 8,5 s) hở với nhãn "Server" ~13 px — chuyển động, check_layout bỏ qua.

## Sửa phát âm API 2026-12-07
- Lý do: người nghe yêu cầu "API" đọc kiểu Anh (ây-pi-ai); `pronunciation.tsv` "API key" -> "ay pee eye key". Chỉ nhịp 1 tổng hợp lại (seed 0); wav các nhịp khác giữ nguyên. Nhịp 1 7,20 -> 7,30 s (cắt đuôi), khoảng lặng sau nhịp 1 0,20 s nên mốc nhịp 2..outro và tổng 62,06 s không đổi.
- `align.py 1` chỉ căn lại nhịp 1 (Whisper nghe "API key" một từ, mất 1 chỉ số so với trước) -> `tools/prepare.py`: key_say (1,9), user_read (1,22), cụm phụ đề (1,12,'trong'), (1,21,'nh'); `key_say` 2,22 -> 2,48 s, `user_read` 5,76 -> 6,10 s; ba cụm phụ đề nhịp 1 đổi mốc (t1 2,95->3,27; 2,98->3,30; 5,58->5,94). Chữ SRT không đổi.
- Build lại `sh video/build.sh`: check_hold 0/52 mảnh chữ < 1,5 s; cụm phụ đề ngắn nhất 1,53 s; mp4 63,50 s, 30 fps, moov ở đầu (atom offset 36), −14,4 LUFS, true peak −3,4 dBFS (giữ alimiter). Đã xem khung 3,0 s (hook). Chưa nghe bằng tai.
