# QA — 2026-005-ds05-cho-den-bao-gio

- **File kiểm:** exports/2026-005-ds05-cho-den-bao-gio.vi.all.mp4 · captions/ds05.vi.srt · so với script.vi.md (v2 + v3, fact_check passed), storyboard.md, assets/audio/vo.vi/vo.json (trùng byte với video/vo.json), research/sources.md, assets/LICENSES.md, series/dinh-sinh/{bible,publish-notes,outro.vi.txt,pronunciation.tsv}
- **Ngày:** 2026-10-26 · **Vòng 1**
- **Kết quả: passed** — 0 blocker, 0 major, 4 minor, 2 info. Phần chỉ người kiểm được: xem cuối file.

## Spec (ffprobe / ebur128 / volumedetect)
- 1080x1920, yuv420p, **24 fps** (ngoại lệ Lemo theo docs/04, chưa xác nhận với nền tảng), H.264 High + AAC LC 48 kHz stereo.
- Độ dài 81.000s, 1944 frame (đúng storyboard), audio 81.000s. Trong 30–90s.
- Loudness **-14.0 LUFS**, LRA 2.4 LU, true peak **-1.7 dBTP** (đạt ≤ -1), max sample -1.7 dB. Không clip. Im lặng chỉ ở đuôi từ 79.24s (đàn tranh tắt dần theo storyboard).
- Chớp sáng: quét độ sáng trung bình từng frame. Chỉ có 3 chỗ nhảy mạnh, đều là wash chuyển cảnh theo thiết kế, kéo dài 3–4 frame: 19.08–19.17 (ngày sang đêm, 194 -> 126), 24.67–24.75 (đêm sang ngày, 135 -> 194), 33.75–33.79 (lật sang mặt sau, 192 -> 223). Không có nhấp nháy lặp. Chấp nhận được (xem minor #4).

## Lỗi

| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 76.44–76.80 | Plaque `disclaimer_fiction` + `disclaimer_tts` hiện trễ khoảng 0.3–0.35s so với lúc outro bắt đầu đọc: ở 76.60 và 76.70 đã có ấn đỏ và phụ đề outro nhưng chưa có plaque; ở 76.80 plaque đã đủ. Khớp storyboard (reveal 76.60–76.90) nhưng "cùng lúc" chỉ đúng theo nghĩa trong cùng 0.4s đầu của câu. Plaque hiện đủ từ 76.8 tới 81.0 = **4.2s** (≥3s), nên đủ thời gian đọc | Nội dung | minor |
| 2 | Toàn SRT | `ds05.vi.srt` chứa câu outro nguyên văn (cue 31, 76.44–79.36) nhưng **không** chứa hai dòng disclaimer. Disclaimer chỉ là plaque cháy trên hình + chân mô tả. Nếu yêu cầu là "disclaimer cũng nằm trong SRT" thì chưa đạt; nếu yêu cầu là "câu outro trong SRT" thì đạt | Nội dung | minor (cần người xác nhận ý định) |
| 3 | 59.0–60.6 (B10) | Chồng 4 khối chữ cùng lúc (nhãn trục, chú thích `p99.9`, "ví dụ: chấp nhận 0,1%...", "Nguồn: AWS Builders' Library") cộng phụ đề. Ở 59.2 và 60.3 (phụ đề 1 dòng) có khe hở; khối "Nguồn" kết thúc khoảng y≈1322, sát đỉnh cartouche phụ đề (y≈1307) nên với phụ đề 2 dòng thì chạm/gần chạm. Mọi chữ vẫn đọc được, nằm trong safe zone, nhưng dày | Khả năng xem | minor |
| 4 | 19.08, 24.67 | Wash đêm/ngày đổi độ sáng trung bình ~70 đơn vị trong ~0.1s. Không lặp lại, nhưng với người nhạy sáng là hai lần chuyển sáng-tối nhanh trong 6s | Khả năng xem | minor |

Info: (a) phụ đề ngắn: cue 3 "Khách hỏi mua dao," 1.10s, cue 9 1.42s (21 ký tự/s), cue 19 1.16s; đều là mẩu 3–6 từ, đọc kịp, nhưng dưới ngưỡng 1.8s trong storyboard (đã liệt kê ở "Điểm chưa chắc" #6 của storyboard). (b) "Follow" không có trong `pronunciation.tsv` (chỉ có `follower`); `timeout`, `request` có (ok).

## Checklist

**Nội dung**
- [x] Chữ trên màn hình khớp script: tiêu đề plaque (BÀ HAI CHỜ THƯ / khách chờ bà; LÀNG ĐÌNH SINH / 1.000 người; MỘT KHẮC / bình thường; NỬA BUỔI / khách bỏ đi; TRỜI TỐI / không tin tức; LỆ / quá giờ Ngọ thì thôi; ĐẶT SỚM QUÁ / bỏ cuộc oan; TIMEOUT / giờ hẹn; no timeout -> tài nguyên bị giữ; quá dài = ít tác dụng; quá ngắn = báo lỗi oan; ví dụ: chấp nhận 0,1% cắt oan -> timeout ≈ p99.9; Khác với làng: hết giờ ≠ huỷ việc — chỉ là thôi chờ; TẬP SAU: Thư lạc hay chỉ đến chậm?; cartouche đỏ "Không có giờ hẹn, chờ đợi có thể không có hồi kết.") đều đúng nguyên văn, dấu tiếng Việt không bị cắt. Dải lộ trình "Bà Hai -> Cam -> lò rèn xóm Bến" đúng script.
- [x] SRT ghép lại == văn bản 14 nhịp của vo.json từng ký tự (kiểm bằng script). 31 cue, không chồng nhau, thứ tự đúng. Cue 16 "Trong hệ thống, giờ Ngọ ấy là timeout:" đúng. Phụ đề cháy trên hình cũng khớp (đối chiếu khung từng nhịp; nhịp 12 dùng cartouche đỏ thay phụ đề, cùng chữ).
- [x] Thuật ngữ `timeout`, `request`, `p99.9` đúng chính tả, Noto Sans Mono cho thuật ngữ mặt sau.
- [x] Số liệu: 1.000 người, một khắc, nửa buổi là minh hoạ (ASSUMPTION trong script). 0,1% và p99.9 chỉ xuất hiện ở B10 và đều ghi "ví dụ", kèm "Nguồn: AWS Builders' Library" (khớp S1 trong research/sources.md: "such as 0.1%", "p99.9 in this example") và chú thích p99.9 = mốc mà 99,9% request xong trước đó. Biểu đồ không có trục số. Không có số/tên sản phẩm nào khác.
- [x] Không thêm khẳng định kỹ thuật mới so với script đã fact-check. Các sơ đồ B7–B11 (đồng hồ trên mũi tên request, thanh tài nguyên cạn, thanh trượt quá ngắn/quá dài, bên kia vẫn chạy lò) chỉ minh hoạ đúng các câu trong script. Nhãn opinion: nhịp 12 là câu kết đã được ghi OPINION trong script và vẫn dùng "có thể".
- [x] Đuôi: ấn đỏ + `disclaimer_fiction` ("Làng Đình Sinh là làng hư cấu.") + `disclaimer_tts` ("Giọng đọc được tạo bằng TTS.") + phụ đề outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" (khớp outro.vi.txt và vo.json nhịp 14 kind outro). Cartouche phụ đề giữ 76.44–79.36; plaque giữ đến hết 81.00, sau khi VO xong (78.76) còn 2.24s. Xem minor #1, #2.
- [x] assets/LICENSES.md: đàn tranh, woodblock, gong (VCSL CC0), sáo và mõ (VSCO 2 CE CC0, mõ ghi rõ là xấp xỉ), SFX tổng hợp bằng mã, nhạc nền, hình vẽ bằng mã, font Alfa Slab One / Noto Serif / Noto Sans Mono (OFL, tự lưu kèm văn bản OFL), TTS VieNeu v3 Turbo (Apache-2.0 theo trang mô hình, xác nhận người dùng 2026-10-26). Đầy đủ cho mọi asset thấy trong video.
- [ ] Mô tả bài đăng (disclaimer + dòng TTS + khai báo AI): **chưa có** (publish.md thuộc `publisher-prep`, chưa chạy). Không thuộc phạm vi QA bản render; cần kiểm lại ở publish-ready theo series/dinh-sinh/publish-notes.md.
- [x] PII/thông tin nhạy cảm: toàn bộ hình vẽ bằng mã, không có terminal, tab, ảnh thật. Không thấy gì.
- [ ] Giọng TTS, nhịp ngắt, phát âm "timeout", "request", "Follow": **không kiểm được** (không nghe được âm thanh). Cần người nghe.

**Khả năng xem**
- [x] Safe zone: phụ đề cartouche y≈1307–1462 (<1470), rộng ≤ ~800, chữ 44px; plaque tiêu đề y≈260–420; không chữ nào ở x>900 hay dưới y=1470. Khoảng trống trên 250px chỉ có viền hoạ tiết (trang trí).
- [x] Tương phản: chữ mực đen trên cartouche kem, plaque tiêu đề kem; mặt sau giấy dó rõ. Chữ không tràn khung.
- [x] Vàng: dải đất + mặt trời + lửa + đèn, tỉ lệ nhỏ ở mọi khung đã xem, không lấn.
- [x] Cam: rõ ở B2 (ngõ phải, nền giấy), B3, B4 (bóng suy nghĩ, ~160px, khăn đỏ trên nền trắng), B5 (quầng trắng tròn, khăn đỏ nổi trên nền teal, cao >300px), B6 (cuối). Bến đò B5: cầu ván, đò nghiêng thân đỏ, mái chèo gãy, đèn lồng đỏ đều có.
- [x] Hook: khung 1.2s đã có plaque "BÀ HAI CHỜ THƯ / khách chờ bà", bà Hai che nắng nhìn ngõ, hai khách sau lưng. Hiểu được khi tắt tiếng. Khung 0.1s mới có nét đen (đúng thiết kế, khối màu vào 0–0.7s).
- [x] Đủ thời gian đọc: ngoài các cue ngắn ở info (a); phụ đề từ 1.1s trở lên, hầu hết ≥1.8s.

## Không kiểm được (cần người)
1. **Nghe toàn bộ VO**: phát âm "timeout", "request", "Follow" (không có trong pronunciation.tsv), nhịp ngắt, đặc biệt nhịp 6 và nhịp 11 có dấu gạch ngang "—".
2. **Nghe mix**: tiếng mõ một lần ở 33.84s (storyboard, LICENSES), nhạc không lấn lời; số đo chỉ cho thấy -14.0 LUFS / TP -1.7 dBTP.
3. **Xem chạy liền trên điện thoại**: nhịp chuyển động (8/12/24 fps), lật 33.6–34.3, reveal chữ, khối chữ B10 khi hiện tuần tự, UI thật của TikTok/Reels/Shorts đè lên safe zone. QA chỉ xem khung tĩnh ở ~40 mốc (đầu và cuối mỗi nhịp và đuôi).
4. Khai báo AI và mô tả khi đăng (publisher-prep, con người).
5. 24 fps chưa xác nhận trên từng nền tảng (chung với ds01–04).

---

# Vòng 2 — 2026-10-26 (bản dựng lại: VO TTS mới, 78.44s, video 80.667s)

- **File kiểm:** exports/2026-005-ds05-cho-den-bao-gio.vi.all.mp4 (mtime 23:26) · captions/ds05.vi.srt (33 cue) · assets/audio/vo.vi/vo.json (trùng byte với video/vo.json) · video/words.json · script.vi.md · fact-check.md **v4 = passed** (chỉ đổi "bán việc khác" -> "bán thứ khác", chờ xong).
- **Kết quả: passed** — 0 blocker, 0 major, 4 minor, 2 info. Vòng 1 #1 (plaque trễ) và #2 (disclaimer không có trong SRT) **đã xử lý**; #3, #4 còn nguyên dưới dạng minor. Phần chỉ người kiểm được: cuối file.

## Spec
- 1080x1920, yuv420p, **24 fps** (ngoại lệ Lemo theo docs/04), H.264 High + AAC LC 48 kHz stereo. 1936 frame = **80.667s** (audio 80.652s). Trong 30–90s.
- Loudness **-14.0 LUFS integrated**, LRA 2.3 LU, true peak **-1.6 dBTP** (đạt <= -1), max sample -1.6 dB, không clip. Im lặng thực sự chỉ từ 78.31s tới hết (đàn tranh tắt, sau khi outro đọc xong 78.44). Các khoảng lặng giữa chừng 32.1, 48.45, 49.8, 56.3, 62.8, 66.7 trùng chỗ ngắt câu của VO.
- Chớp sáng (độ sáng trung bình 16x16 từng frame, 1936 frame): chỉ có 2 lần nhảy > 12 đơn vị/frame trong cả video: **20.04–20.17** ngày sang đêm (190 -> 122, 4 frame) và **25.62–25.75** đêm sang ngày (129 -> 192, 4 frame); thêm 1 bước nhỏ 69.29 (192 -> 179). Cách nhau 5.6s, không lặp, dưới ngưỡng 3 lần chớp/giây. Khung 19.9/20.0 (ngày), 20.1/20.2 (hai ô teal trống, chưa có chữ), 25.5/25.65/25.8 xem trực tiếp: là wash, không có chữ nháy. Chấp nhận (minor #4 giữ nguyên).

## Khớp chữ / phụ đề / VO
- SRT (trừ 2 cue disclaimer) ghép lại == văn bản 14 nhịp trong vo.json **từng ký tự (True)**; chuỗi "bán việc" không còn trong SRT; nhịp 6 là "bán thứ khác, mai tính." Hình cũng đúng ("bán thứ khác, mai tính." khung 29.0). Script.vi.md nhịp 6 đã đúng "bán thứ khác".
- **SRT có thêm 2 cue disclaimer** (32: "Làng Đình Sinh là làng hư cấu.", 33: "Giọng đọc được tạo bằng TTS.", 76.12–80.607). Cue 31 (outro) 76.12–79.04, nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" (cũng đúng trên hình ở 76.5–79.0). **Info (a):** 3 cue cùng bắt đầu 76.12 và chồng nhau; trình phát SRT thường xếp chồng được, nhưng một số nền tảng (nhất là khi tải SRT lên) báo lỗi/ghi đè cue chồng. Nên thử khi upload (người).
- Chữ trên hình khớp từng ký tự với bảng TXT/script: plaque (BÀ HAI CHỜ THƯ/khách chờ bà; LÀNG ĐÌNH SINH/1.000 người; MỘT KHẮC/bình thường; NỬA BUỔI/khách bỏ đi; TRỜI TỐI/không tin tức; LỆ/quá giờ Ngọ thì thôi; ĐẶT SỚM QUÁ/bỏ cuộc oan; TIMEOUT/giờ hẹn; TẬP SAU: Thư lạc hay chỉ đến chậm?), nhãn mặt sau (bên gọi, request, no timeout -> tài nguyên bị giữ, quá ngắn, quá dài, quá dài = ít tác dụng, quá ngắn = báo lỗi oan, thời gian phản hồi, ví dụ: chấp nhận 0,1% cắt oan -> timeout ≈ p99.9, "p99.9 = mốc mà 99,9% request xong trước đó", Nguồn: AWS Builders' Library, Khác với làng: hết giờ ≠ huỷ việc — chỉ là thôi chờ), cartouche đỏ "Không có giờ hẹn, chờ đợi có thể không có hồi kết." Không thấy số/tên lạ. Nhãn OPINION/ASSUMPTION giữ ("có thể", "ví dụ").
- Slide khe giữa hai tờ ~19s/~24.7s: khung 19.8–20.2 và 25.5–25.8 không còn khe/lệch giấy thấy được ở độ phân giải xem (360x640). Cần người xem chạy liền để chắc.

## Plaque disclaimer / outro
- Quét crop theo frame: vùng plaque bắt đầu tối ở **76.125** (frame 1827, outro bắt đầu 76.12), đã đủ độ tối ở 76.167; vùng phụ đề outro bắt đầu ở 76.208 và đủ ở 76.25. Plaque hiện **<= 0.05s** sau lúc outro bắt đầu (đạt <= 0.1s); phụ đề outro trễ ~0.09s (đạt). Ấn đỏ hiện từ ~76.04 (sớm 0.08s, vô hại). Khung 76.0 chỉ có giấy; 76.12–80.5 plaque + ấn ổn định, plaque còn 4.5s, đủ thời gian đọc. Không còn trễ 0.3s của vòng 1.
- Chữ outro trên hình nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" (xem khung 76.5–79.0). Mô tả bài đăng chưa có (publisher-prep), không thuộc QA bản render.

## Đồng bộ hình–lời (mốc từ trong video/words.json vs lúc hình xuất hiện)
Mốc hình là mốc VO cũ ánh xạ tuyến tính theo nhịp (story.js W()), tôi tính lại và so với onset từ trong words.json (từ đầu nhịp không dùng vì Whisper lệch tới ~0.5s). 62 mốc, sai số đa số trong ±0.25s. Các chỗ > ~0.4s:
| Mốc hình | Lúc hình | Lúc lời | Lệch | Đánh giá |
|---|---|---|---|---|
| "ví dụ: chấp nhận 0,1% cắt oan" (ex1) | 57.89 | "ví dụ" 59.08 (lời "request bị cắt oan" 57.66–58.38) | hình sớm ~1.2s | do thiết kế (chữ ra trước), nhưng số 0,1% hiện trước lời đọc 1.2s |
| "timeout ≈ p99.9" (ex2) | 58.27 | "ví dụ 0,1%" 59.08–60 | sớm ~0.8s | như trên |
| chú thích "p99.9 = mốc ..." | 58.55 | 59.08 | sớm ~0.5s | như trên; VO không đọc "p99.9" |
| xử lý "mai tính" (gập tờ) | 30.02 | "mái tính" 29.60 | trễ 0.42s | nhẹ |
| gạch chéo (crossA) | 28.22 | "thì thôi" 28.16 / "chưa" 27.80 | trễ 0.0–0.4s | chấp nhận |
| lửa lò "vẫn đang làm" (fireOn) | 66.91 | "vẫn" 67.30 | sớm 0.39s | biên |
| bong bóng Cam chạy, tắt "Gạo không bán..." | 19.51–19.85 | "dọn" 19.64 | ổn |
Các mốc đúng yêu cầu nêu: **timeout (B7, quạt đỏ/đồng hồ)** hình 36.99 vs "tham ao" 36.76 (trễ 0.23s); **timeout (B8 "no timeout")** hình 40.52 vs 40.54 (0.0s); **"request" tag** hình 39.36 vs 39.30; **p99.9**: không có lời, xem bảng; **mõ**: 35.04s nằm trong khoảng lặng 34.94–35.24 (giữa "oan" và "Trong"), lật tờ bắt đầu 34.82 khi "oan" còn đang đọc (34.60–34.94) — hợp lý; **câu kết nhịp 12**: cartouche đỏ hiện 69.58 (nhịp bắt đầu 69.46, "giờ hẹn" 69.76), ấn đỏ 71.60 vs "hồi kết" 71.70. Không chỗ nào lệch > 0.4s theo hướng lời đọc đến trước hình quá lâu.
- Phụ đề cháy: biên cue lấy theo khoảng lặng thật; không lệch đáng kể (kiểm 33 cue với words.json).

## words.json: 'heard' khác 'text' (ASR Whisper nghe, không phải lỗi chữ; cần người nghe xác nhận từng chỗ)
- Nhịp 2: "dao" -> "rào" (asr_diffs), "Bến" -> "biến"/"bên", "một nghìn" -> "1 .000" (chuẩn hoá số).
- Nhịp 4: "dọn" -> "giọt"; "Cam" -> "cam" (viết thường).
- Nhịp 5: "bến" -> "bên"; "Không ai báo về" -> "không ai **bảo vệ**" (đồng âm gần, nghi nghe "báo về" thành "bảo vệ").
- Nhịp 6: "Ngọ" -> "**ngọt**" (cả nhịp 6 và nhịp 7); "mai" -> "mái"; "oan" -> "oàn". Từ "ngọt" là điểm cần nghe nhất (từ chủ chốt của cả tập).
- Nhịp 7: "timeout" -> "tham au"; nhịp 8: "tham ảo" (x1), "tài nguyên" -> "tại nguyên" (x2), "treo" -> "trao" (x2); nhịp 9: "tham ao" (đúng cách đọc đã chọn), "lỗi" -> "lối". Khớp quyết định "timeout" đọc như "tham ao"; cần người nghe xem cách đọc ổn định giữa các lần (ASR nghe 3 biến thể: au/ảo/ao).
- Nhịp 11: "Khác" -> "Các"; "bà Hai" -> "bà hai"; "huỷ" -> "hủy"; nhịp 13/14: chỉ khác dấu câu (… — ! -> , .). Nhịp 1, 3 khác dấu câu.
- Nhịp 8, 10, 11 "request" -> "Request" (viết hoa): nhận ra đúng từ.

## Lỗi (vòng 2)
| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 57.89–60.5 (B10) | Các khối chữ "ví dụ: chấp nhận 0,1%...", "timeout ≈ p99.9" và chú thích p99.9 hiện sớm 0.5–1.2s so với lời "ví dụ 0,1%" (59.08). Chữ rõ ràng, nhưng người xem thấy 0,1% trước khi nghe | Đồng bộ | minor |
| 2 | 58.5–60.4 (B10) | Vẫn chồng 4 khối chữ + phụ đề (nhãn trục, chú thích p99.9, ví dụ, Nguồn); khối "Nguồn" gần phụ đề. Ở khung 59.5 không chạm, đọc được, nằm trong safe zone, nhưng dày (vòng 1 #3) | Khả năng xem | minor |
| 3 | 20.04–20.17, 25.62–25.75 | Hai lần wash đổi sáng/tối ~65 đơn vị trong 4 frame (vòng 1 #4) | Khả năng xem | minor |
| 4 | 76.12–80.6 (SRT 31–33) | Ba cue SRT bắt đầu cùng lúc và chồng nhau; có thể bị trình phát/nền tảng xử lý lạ | Kỹ thuật | minor |
Info: (a) cue ngắn 1.04–1.4s (cue 3 "Khách hỏi mua dao," 1.04s; cue 9 1.48s; cue 25 "ví dụ 0,1%." 1.76s), mẩu 3–6 từ. (b) "Follow" vẫn không có trong pronunciation.tsv (chỉ `follower`); `timeout` ghi "tham-ao, ear?" nghĩa là chưa ai nghe xác nhận.

## Checklist (vòng 2)
- [x] Chữ trên màn hình khớp script đã pass (fact-check v4 passed), "bán thứ khác".
- [x] Phụ đề == vo.json từng ký tự; thuật ngữ đúng chính tả.
- [ ] Giọng TTS: **không nghe được**. Cần người nghe (xem dưới).
- [ ] Mô tả bài đăng: chưa có (publisher-prep), không thuộc render.
- [x] Nhãn opinion/experience còn; không PII (hình vẽ bằng mã, không terminal/tab).
- [x] Spec kỹ thuật, loudness, safe zone, hook (khung 1.2s có plaque "BÀ HAI CHỜ THƯ / khách chờ bà", hiểu được khi tắt tiếng).

## Cần người (không kiểm được bằng khung tĩnh/số đo)
1. **Nghe toàn bộ VO**: "Ngọ" (ASR nghe là "ngọt" ở nhịp 6, 7), "timeout" đọc như "tham ao" (ASR nghe ba biến thể), "request", "Follow", "báo về" (ASR "bảo vệ"), "dao" (ASR "rào"), "bến", "dọn", "mai tính"; nhịp ngắt ở dấu "—" nhịp 6 và 11; hạt giống mỗi nhịp khác nhau nên kiểm giọng/tốc độ giữa các nhịp có đều không.
2. **Nghe mix**: mõ một lần ~35.04s, nhạc không lấn lời.
3. **Xem chạy liền trên điện thoại**: hai lần wash ngày/đêm (20s, 25.7s), lật 34.8–35.3 và 69.6–70.3, khối chữ B10 khi hiện tuần tự và độ lệch hình–lời đã nêu, slide khe giữa hai tờ, UI app che safe zone, SRT chồng cue khi upload.
4. Khai báo AI và mô tả khi đăng; 24 fps trên từng nền tảng.
