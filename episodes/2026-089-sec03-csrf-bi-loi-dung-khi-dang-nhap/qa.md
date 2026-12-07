# QA — SEC-03 CSRF: bị lợi dụng khi đang đăng nhập (2026-12-07)

Bản kiểm: `exports/sec03-csrf-bi-loi-dung-khi-dang-nhap.vi.mp4` (+ `subtitles_vi.srt`, `assets/audio/vo.vi/vo.json`). Script đối chiếu: `script.vi.md` v1.1, `storyboard.md` (bảng chữ trên màn hình + delta). Mọi số đo tự làm trên mp4 (ffmpeg/ffprobe, trích frame 2 fps + frame tại mốc, đo bbox bằng numpy). Không sửa video/nội dung.

**Kết luận: FAILED (gates.qa = failed)** vì 1 major chưa sửa (M1) và mục nghe phát âm (M2) chưa thể kết luận. Không có blocker nội dung/an toàn.

## Tóm tắt lỗi
| ID | Mức | Timestamp | Mô tả |
|---|---|---|---|
| M1 | major | 0,18–9,58 s (cue 1–4) | Thẻ bắt buộc "Ví dụ giả định" chạm mép trên dải phụ đề |
| M2 | major (chờ nghe) | 41,7–43 s; 54,3–66 s; toàn bộ | Phát âm tiếng Anh (OWASP, SameSite, GET, Lax, Referer, CSRF) chưa xác nhận; ASR đều lệch |
| m1 | minor | 0–83 s | Cỡ chữ dưới ngưỡng docs/04 (mục mở đã biết) |
| m2 | minor | 0–83 s | 24 fps (docs/04: 24 cho Lemo, chưa xác nhận từng nền tảng) |
| m3 | minor | 20,3–28,3 s; 28,6–36 s | Dòng chú thích code `# SAI: chi tin cookie` / `# DUNG: ...` xám nhạt, tương phản thấp |
| m4 | minor | 72,5–74,5 s | Thẻ S8 lệch tâm tạm thời 542,0 khi hiện (animation), ổn định 540,0 từ 75 s |
| m5 | minor | 8,0–8,5 s | Mảnh chữ "CSRF" đang ráp đè nhau (S/R chồng) trong lúc animation; hết ở 9,3 s |

## Chi tiết

### M1 — Thẻ "Ví dụ giả định" chạm dải phụ đề (major)
- Khung 2,0 s (và 0–9,58 s): đáy thẻ "Ví dụ giả định" ở y ≈ 1296–1298, mép trên dải phụ đề bắt đầu y ≈ 1300; khoảng hở 0–3 px (đo theo hàng điểm ảnh), nhìn bằng mắt là dính. Thẻ lại cách khối `bank.example` ~10 px (đáy khối y≈1230, thẻ y≈1240).
- Vì sao quan trọng: đây là nhãn bắt buộc đi kèm `bank.example`, đang đè sát phụ đề ngay 3 giây đầu.
- Cách sửa (nguyên văn đề xuất): dời cụm hình chính S1 lên ≥ 20 px (hoặc đưa thẻ lên sát đáy khối `bank.example` với hở ≤ 4 px để thẻ "dính" khối thật) để đáy thẻ cách mép trên phụ đề ≥ 24 px; build lại, chạy lại `check_layout.mjs` với ngưỡng "sát" ≥ 12 px cho cặp (thẻ nhãn, dải phụ đề). Các cảnh khác: khoảng cách cụm chính (đáy y ≤ 1279) tới phụ đề (y ≥ 1296) chỉ 17 px ở S2/S3/S6, chấp nhận nhưng nên giữ ≥ 20.

### M2 — Phát âm tiếng Anh (cần người nghe)
ASR Whisper tiếng Anh (medium.en, cắt đoạn vo.vi.wav theo `video/words.json`) và `asr_diffs` trong vo.json. ASR trên đoạn ngắn không ổn định nên KHÔNG dùng để kết luận đúng; chỉ dùng để xếp thứ tự nghe.
| Thuật ngữ | Mốc (s) | Kết quả ASR en | Ghi chú |
|---|---|---|---|
| bank example | 1,6–2,4 | "bank example." | khớp |
| CSRF | 8,5–9,2; 29,7–30,4; 68,8–69,7 | "csc-f", "CSER token", "CSV app" | NGHE: đọc từng chữ cái "xi-ét-ar-ép" hay lẫn? |
| cookie | 11,3; 16,6; 23,6; 63,6 | "copy" / "a cookie" / "one cookie" | lẫn lộn; nghe |
| token | 30,4; 31,8; 34,0; 35,0 | "token", "show token" (Việt ASR: "so"→"show") | nghe |
| session | 31,2–31,5 | "session" | khớp |
| Origin | 44,2; 46,2; 53,1 | "Origin." | khớp |
| Referer | 45,2–45,8 | "refer a new" | NGHE: đọc "ri-fơ-rơ"/"ri-fơ"? |
| OWASP | 41,7–43,1 | "OVCAB ISV" (vo.json "OV cap ISV") | ƯU TIÊN NGHE; pronunciation.tsv đã ghi mọi biến thể FAIL |
| SameSite | 54,3–54,9; 59,7–60,2 | "same cycle", "same size" (Việt ASR: "Same size") | ƯU TIÊN NGHE (3 lần, có thể đọc "same-sai(z)"?) |
| lax | 63,0–63,2 | "Laughs" | nghe |
| GET | 61,5–61,9; 65,5–66,0 | không nhận ra ("GST" ở ASR Việt) | ƯU TIÊN NGHE (2 lần) |
| XSS | 67,1–67,9 | "Go EKSS" | nghe |
| site (đích) | 11,8–12,1 | ASR Việt "-dick"/"sai" | nghe |
Nhịp ngắt: 2 khoảng lặng thật 19,95–20,27 s và 71,91–72,25 s (nhạc + foley = 0). Sau khi nghe, cập nhật cột `status` của `pronunciation.tsv` từ `ear?`. Nếu người nghe thấy sai, sửa cột `tts` và render lại beat liên quan (không sửa bằng cách cắt thuật ngữ khỏi lời).

### Kiểm theo yêu cầu
**(1) Hook / chữ trên hình.** Frame 0: thấy đủ `trang khác` (khối + silhouette), mũi tên đứt nét nhãn `request chuyển tiền`, khối `bank.example` + thẻ `đã đăng nhập`, thẻ `Ví dụ giả định`. Không chip mã tập; không form/URL/mã tấn công; `bank.example` luôn đi kèm `Ví dụ giả định` (S1 và lúc lặp lại ở 78 s thấy cả hai). `CSRF` ráp xong ở ≈ 9,0 s, đúng lúc VO "Lỗi này tên là CSRF". Số `100`, `40` bằng chữ số (phụ đề "số dư từ 100 còn 40", hình `balance: 100 → 40`). Toàn bộ chữ trên các frame đã xem khớp bảng storyboard: S2 (`Trình duyệt`, `Server`, `?`, `Trình duyệt tự gửi cookie`, `từ trang khác`, `Nếu server chỉ tin cookie → không phân biệt được`, `request thật/giả`), S3 (code, `real: 200`, `forged: 200`, `balance: 100 → 40`, chú thích mô hình), S4 (code 10 dòng, `forged: 403`, `wrong: 403`, `real: 200`), S5 (thang 3 hàng, `Nguồn: OWASP`, code Origin, `forged: 403`, `no hdr: 403`), S6 (3 thẻ), S7 (`XSS ≠ CSRF`), S8 (`Theo mình: ...` nhãn ý kiến có trên hình), outro (`Giọng đọc tạo bằng TTS (AI)`). Không thấy chữ lạ.
**(2) Căn giữa x=540** (bbox mực/mép thẻ, 2 fps, 166 mốc; nền tối dùng ngưỡng cao để bỏ nhiễu hạt):
- Cụm chính: S1 541,0 (bbox gồm bóng); S2 540,0–539,0; S3 539,5; S4 539,5–540,0; S5 540,0–540,5 (thang) ; S6 540,0; S7 539,5; S8 540,0 (từ 75 s); outro (`CSRF`, TTS) 539,5.
- Dải phụ đề: 538,5–541,5 ở trạng thái ổn định (sai số ≤ 1,5 px do mép cắt xiên; nghiêng ≤ 0,6° có chủ ý), vài mốc trượt vào (0,18 s) lệch tạm thời.
- Thẻ S4/S5/S8: S4 539,5; S5 540,0–540,5; S8 540,0 (ổn định). S8 đo 542,0 trong 72,5–74,5 s là lúc thẻ đang hiện (m4), không phải trạng thái nghỉ. Không phát hiện lệch ≥ 2,5 px ở trạng thái nghỉ.
**(3) Vùng an toàn / chữ.** Cụm chính y 250–1279, phụ đề y 1296–1438 (≤ 1440). Có lúc cụm chạm y=250 ở S4 (lia dọc) và tràn khi đẩy máy S3 (27,5–28 s), đúng như producer ghi. Phụ đề ≤ 2 dòng × 30 ký tự (dài nhất 30). Cỡ chữ: phụ đề 40–44 px (< 44 px docs/04), nhãn nhỏ 30 px, code 34 px (< 36 px docs/04) (m1, mục mở đã biết cho chủ kênh duyệt).
**(4) Kỹ thuật.** 1080×1920, H.264 + AAC 48 kHz stereo, **24 fps** (m2), 83,00 s (≤ 100 s). Loudness trên AAC: −14,10 LUFS, LRA 1,6, true peak −2,18 dBTP (đạt −14±1 và ≤ −1,5). Hai khoảng lặng đúng như trên; im lặng thêm 82,69–83,0 s ở cuối. Nhạc không át lời: chưa thể kết luận bằng số, cần nghe. Phụ đề SRT 33 cue khớp vo.json (mốc bắt đầu từng nhịp 0 / 9,58 / 20,28 / 28,58 / 41,44 / 54,3 / 66,44 / 72,26 / 79,26) và khớp lời đọc, không lệch chữ. Nhấp nháy: 7 điểm đổi cảnh ≥ ngưỡng scene 0,35 trong 83 s, không có chớp tần số cao.
**(5) Khớp v1.1.** Lời đọc/phụ đề nhịp 4: "Cách phòng phổ biến nhất là CSRF token" đúng; nhịp 5: "Không có header nào xác nhận được nguồn thì cũng từ chối, vì thiếu header không chứng minh là cùng origin" đúng. Nhãn "Theo OWASP" và "Theo mình" còn trong lời đọc và trên hình. Không số liệu/vụ việc thật.
**(7) License.** `assets/LICENSES.md` và `video/CREDITS` liệt kê font (OFL), opentype.js (MIT), mẫu nhạc CC0, foley tự tạo, VieNeu-TTS; nhãn TTS có ở outro. Chưa thấy asset CC BY. Việc còn lại: ô "License" của VieNeu-TTS ghi "xem scripts/tts/" (đã chốt 2026-11-27 theo memory dự án) nên điền cụ thể.
**Nhạy cảm/PII.** Không có tên thật, URL thật, terminal, tab trình duyệt trên mọi frame đã xem.
**Mô tả đăng (dòng ghi chú TTS):** chưa có `publish.md` ở thời điểm QA; chuyển cho publisher-prep kiểm.

## Việc cần làm để chuyển `passed`
1. Sửa M1 và render lại (kiểm lại hook 0–9,6 s).
2. Người nghe toàn bộ VO + nhạc, xác nhận bảng M2, cập nhật `pronunciation.tsv`.
3. (Tùy chủ kênh) quyết định m1, m2, m3.

## Sửa sau QA (motion-producer, 2026-12-07) — chưa qua QA độc lập; QA chạy delta
- **M1:** cụm S1 dời lên 34 px (`OY[0] = -34`), thẻ `Ví dụ giả định` hạ 4 px so với khối ngân hàng. Đo trên mp4 (t = 0,5 s): đáy thẻ y≈1262, đỉnh dải phụ đề y≈1301, hở ≈ 37 px (yêu cầu ≥ 24). `check_layout` (nocam=1): chồng 0, sát 0, ngoài vùng 0; `check_center`: 0 px. Đã xem hook ở độ phân giải đầy đủ.
- **m3:** comment code tăng tương phản: S3 `# SAI…` alpha 0,7 → 1,0; S4 các dòng mờ 0,5 → 0,78; S5 comment 0,6 → 0,85.
- **m4:** thẻ chốt S8 đo lại bằng thân thẻ tối (không tính bóng đổ lệch +3 px): 168–912, tâm 540,0 ở t = 73,0 s; số 542,0 trước đó là do bóng giấy trong phép đo viền, không phải lệch thật (trục máy luôn x = 540).
- **m5:** 3 dải thừa (4–6) không còn hội tụ về cùng một chỗ lúc ráp; chỉ 4 dải tương ứng 4 chữ `CSRF` về khe chữ, 3 dải còn lại bay lên và mờ trước 8,5 s. Xem khung 8,1 · 8,3 · 8,45 s.
- Không đổi chữ trên hình, giọng đọc, phụ đề. m1/m2 (cỡ chữ dưới docs/04, 24 fps) và M2 (phát âm, cần người nghe) để nguyên.
- Dựng lại: mp4/srt/poster mới; `scripts/loudnorm.py` với `LOUDNORM_TP=-2.5` → −14,1 LUFS, đỉnh −2,2 dB.

## QA delta (qa-reviewer độc lập, 2026-12-07, sau "Sửa sau QA")
Bản kiểm: `exports/sec03-csrf-bi-loi-dung-khi-dang-nhap.vi.mp4` (mới). Tự đo lại trên mp4 (ffmpeg trích frame + đo điểm ảnh, xem crop phóng to); không dùng số của producer.

**Kết luận delta: PASSED (gates.qa = passed)** với điều kiện còn 2 mục ngoài gate: M2 (bắt buộc người nghe trước publish-ready) và m1/m2 (chủ kênh duyệt). Không còn blocker/major nào khác.

| ID | Kết quả | Số đo / quan sát |
|---|---|---|
| M1 | ĐÃ SỬA | Thẻ `Ví dụ giả định`: mực đáy y=1268, mép trên dải phụ đề y=1298 (min) / 1301 (median) → hở 30 px (≥24), hằng số suốt 0,18–9,58 s (đo 0,18; 0,5; 2; 5; 9). Thẻ cách đáy khối `bank.example` ~12 px (khối đáy ~1196, thẻ từ 1208), đọc rõ là nhãn của khối. Hook frame 0,2 s: đủ `trang khác`, silhouette, `request chuyển tiền`, `bank.example`, `đã đăng nhập`, `Ví dụ giả định`, phụ đề; không chồng. |
| m3 | ĐÃ SỬA | Tương phản đo (WCAG): S3 `# SAI…` 12,1:1 (chữ tối trên giấy); S4 `# DUNG…` 8,4:1 (ngang dòng code thường 8,4:1); S5 `# Lop bo sung: Origin` ≥ 8:1 (đo 12,7:1 trên vùng chữ). Đều đạt ≥ 4,5:1. |
| m4 | ĐÓNG (producer đúng) | Thân thẻ tối S8 đo độc lập ở 72,6 / 73 / 73,5 / 74 / 74,5 / 75 / 77 s: tâm 539,5 / 540,0 / 540,0 / 540,0 / 539,5 / 539,5 / 540,0; ngang 166–913 → 181–899 (co dần do animation, đối xứng quanh 540). Bbox mực chữ trong thẻ: 539,5 (73 s và 75 s). Không có lệch 542: số cũ do bóng giấy lệch +3 px lọt vào phép đo viền. Sai số ≤ 0,5 px. |
| m5 | ĐÃ SỬA | Xem 8,0 / 8,1 / 8,2 / 8,3 / 8,4 / 8,45 / 8,5 / 8,6 / 8,7 / 8,8 / 9,0 s: 7 mảnh bay xuống; 3 mảnh thừa mờ dần và rời khỏi vùng ráp trước ~8,5 s; 4 mảnh còn lại về đúng 4 khe `CSRF`; hết 9,0 s chỉ còn chữ. Không còn dải thừa chồng lên chữ đang ráp. Hai mảnh liền kề nghiêng chạm mép nhau ở 8,0–8,2 s là mảnh giấy đang bay, có chủ ý, không che chữ nào. |

**Không phát sinh lỗi mới**
- Kỹ thuật: 1080×1920, H.264 + AAC, 24 fps (m2), 83,00 s. Loudness trên AAC: −14,1 LUFS, LRA 1,6, true peak −2,2 dBTP (đạt −14±1, ≤ −1,5). Không clip.
- Căn giữa x=540 (17 mốc: 3, 12, 18, 22, 27, 31, 36, 45, 49, 57, 61, 64, 69, 70, 76, 79, 81,5 s): cụm chính 539,0–540,5; dải phụ đề 539,0–540,0 (≤ 1 px). Cảnh nền tối đo bằng ngưỡng sáng (S2 ở 12/18 s, SameSite 57/61 s, outro 81,5 s).
- SRT: 33 cue, mốc đầu 0 / 9,58 / 22,94 / 79,26 như bản trước; chữ trên hình (hook, S3, S4, S5, S7, S8, outro) xem lại ở các mốc trên, khớp bản trước; giọng đọc không đổi (chỉ mix lại, `mix.wav` rebuilt, không dựng lại VO).
- Nhạy cảm/PII: không có ở mọi frame đã xem.

**Mục còn mở, KHÔNG chặn gate**
1. **M2 — BẮT BUỘC NGƯỜI NGHE trước publish-ready.** ASR không đáng tin ở từ viết tắt/thuật ngữ trong dự án này (kể cả OWASP) nên không kết luận bằng máy. Người nghe nghe toàn bộ VO + nhạc, ghi kết quả vào cột `status` của `pronunciation.tsv` (thay `ear?`). Thứ tự ưu tiên:
   | Ưu tiên | Thuật ngữ | Mốc (s) |
   |---|---|---|
   | 1 | OWASP | 41,7–43,1 |
   | 2 | SameSite (3 lần) | 54,3–54,9; 59,7–60,2; một lần nữa nhịp 6 |
   | 3 | GET (2 lần) | 61,5–61,9; 65,5–66,0 |
   | 4 | Referer | 45,2–45,8 |
   | 5 | CSRF (đọc chữ cái hay lẫn) | 8,5–9,2; 29,7–30,4; 68,8–69,7 |
   | 6 | lax; bank.example; XSS; cookie/token/session/site | 63,0; 1,6–2,4; 67,1–67,9; các mốc trong bảng M2 |
   Cũng nghe: nhạc có át lời không, 2 khoảng lặng 19,95–20,27 s và 71,91–72,25 s tự nhiên. Nếu sai: sửa cột `tts` và render lại nhịp liên quan, không cắt thuật ngữ khỏi lời.
2. **m1/m2** (cỡ chữ dưới docs/04: phụ đề 40–44 px, code 34 px; 24 fps): chờ chủ kênh quyết định.
3. License VieNeu-TTS trong `assets/LICENSES.md` ghi chung "xem scripts/tts/": nên điền cụ thể. Mô tả đăng: publisher-prep phải có dòng ghi chú TTS (chưa có `publish.md`).
