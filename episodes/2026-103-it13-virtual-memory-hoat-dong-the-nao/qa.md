# QA GATE — 2026-103-it13-virtual-memory-hoat-dong-the-nao

- **Người kiểm:** qa-reviewer (độc lập). Ngày: 2026-12-08.
- **File:** `exports/it13-virtual-memory-hoat-dong-the-nao.vi.mp4` (+ `captions/subtitles_vi.srt`, `exports/poster.jpg`).
- **Kết quả: FAILED** — 1 major, 5 minor, 0 blocker. Mọi số đo dưới đây lấy từ chính file mp4 xuất ra, không dùng số của producer.
- **Âm thanh:** QA KHÔNG nghe được. Mọi nhận xét về giọng/phát âm/nhạc chỉ dựa trên `vo.json`, ASR diff và số đo. Chưa ai nghe, xem danh sách "Cần người nghe" cuối file.

## Lỗi

| ID | Mức | Timestamp | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | **major** | 73,3–74,2 s (FIG.6 -> FIG.7) | Câu chốt của nhịp 6 "thrashing: chậm rõ rệt" và đồng hồ cát được vẽ/gõ NGAY LÚC máy đã bắt đầu lướt sang FIG.7 (lướt bắt đầu ~73,9 s, sớm hơn cue map 74,2–74,8). Khung 73,6 s mới gõ "chậm"; 74,0 s nhãn đã trôi lên y≈20 (ngoài vùng an toàn, đang gõ dở "chậm rõ rệ"), đồng hồ cát trôi ra mép trên; 74,2 s đã trống. Không có khung nào hiện trọn nhãn và đồng hồ cát đứng yên. Thông điệp "chậm rõ rệt" chỉ còn ở phụ đề. Storyboard dòng 11 yêu cầu chữ này trên hình. | Dời lướt FIG.7 muộn hơn (~+0,8–1 s, vào khoảng nghỉ trước "Tóm lại"), hoặc gõ nhãn/đồng hồ cát sớm hơn để có >=1 s đứng yên. Cần dựng lại; vì đổi hình nên chạy lại QA. |
| m1 | minor | 59–62 s | Lệch tâm: đo bounding box mực vùng y250–1260 ở 59/60/61/62 s = x 204–892 -> tâm 548 (+8 px; 59 s: 204–900, 552). Nguyên nhân đúng như producer nói: đường vòng "chạy lại lệnh" x≈892. Cụm hộp/bước đối xứng (204–875, tâm 539,5). Storyboard hiện ghi "Không có lệch tâm có chủ ý" nên chưa hợp lệ theo luật 10. | Ghi lệch có chủ ý vào storyboard, hoặc thu đường vòng vào đối xứng (vd. thêm vòng đối xứng bên trái / đưa vào trong hộp). |
| m2 | minor | cue 7 (16,42 s), 20 (48,07 s), 23 (54,63 s) | Cụm phụ đề ngắn hơn 1,5 s: 1,38 s / 1,40 s / 1,40 s (producer báo 2, thực tế 3: cue 23 "Hệ điều hành tìm một khung trống," 1,40 s). Cụm ngắn (3–5 từ) vẫn đọc được. Cue 7 kết thúc bằng dấu phẩy trước câu mới "Thực ra…" (đúng ra là dấu chấm theo script). | Chấp nhận được; sửa dấu phẩy -> chấm nếu có dịp build lại. |
| m3 | minor | 0–10 s | Hook: nửa dưới khung (y≈830–1290) trống, hai thẻ nằm trên cao, phụ đề ở đáy. Đủ thông tin từ khung 0, không chip mã tập; "Sao không đè lên nhau?" lặp lại trên hình (7,5 s) và phụ đề cùng lúc. Con dấu "VÍ DỤ GIẢ ĐỊNH" (xuất hiện ~7,7 s) cách phụ đề ~50 px, không chạm. | Tuỳ chọn. |
| m4 | minor | 49,1–50,5 s | ~1,4 s gần như trống (FIG.5 chưa vẽ) ngoài ý đồ "lặng thật"; chỉ còn phụ đề + chấm mốc. Chấp nhận do có chủ ý (khoảng nghỉ trước page fault). | Không cần sửa. |
| m5 | minor | cả phim | Nếp gấp giấy dọc mép phải (x≈1020–1040) và các nếp ngang (y≈1690–1700 ở 41–55 s) nằm trong vùng UI nền tảng; chỉ là nền, không có chữ/nhãn; nhãn thấp nhất (NOTE box) kết thúc y≈1438 < 1470. Không gây chồng chữ. | Theo dõi khi xem thử trên app thật. |

## Checklist

**Nội dung**
- [x] Chữ/số trên hình khớp script đã pass và bảng "Chữ trên màn hình" của storyboard (xem tất cả FIG.1–8 ở ~1 khung/s + các khung chuyển cảnh): "Ví dụ giả định", 0x1000, "xin chào", "42", "present = 0/1", "x86-64: trang thường là 4 KiB", "mô hình đơn giản hoá: thực tế bảng trang nhiều tầng", "Trang chưa cần dùng -> swap". Ngoại lệ: dòng "chậm rõ rệt" không hiện trọn (M1).
- [x] Cờ "ví dụ giả định": VO nhịp 1 ("Đây là ví dụ giả định, còn cơ chế phía sau thì có thật" — khớp vo.json) + thẻ "Ví dụ giả định" từ khung 0 + con dấu đỏ ~7,7 s; thẻ nhỏ giữ suốt FIG.3 (22,7–39,4 s). FIG.2 (11–22 s) không có cờ nhưng không dùng 0x1000, đúng storyboard.
- [x] "thường" cho 4 KiB (VO, phụ đề, hình), "mô hình đơn giản hoá" ở FIG.3: có. Không code trên hình: đúng.
- [x] Phụ đề: 35 cue, đối chiếu `vo.json` `text` — khớp từng cụm; số bằng chữ số (0x1000, x86-64, 4 KiB); ghi chú: phụ đề không phản ánh biến thể `tts_text` (đúng ý). `exports/subtitles_vi.srt` = `captions/subtitles_vi.srt` (diff rỗng).
- [ ] Giọng TTS: KHÔNG nghe được. `tts_text` đã đổi 0x1000 -> "zero x one zero zero zero", x86-64 -> "x eight six, sixty-four", 4 KiB -> "bốn kibibyte", RAM -> "R.A.M.". `asr_diffs` còn lệch ở: "page fault" (ASR nghe "pastefall", 2 lần ở nhịp 5), "RAM" (nghe "giờ am"/"giờ a m" ở nhịp 3, 5), nhịp 2 "in"->"yên", nhịp 3, 6, 7 một số từ. `pronunciation.tsv`: mọi dòng `ear?`. Cần người nghe.
- [x] Nhãn OPINION/EXPERIENCE: không có trong script, không cần. Cờ ví dụ giả định: xem trên.
- [ ] Mô tả bài đăng (dòng ghi chú TTS): chưa có `publish.md` (chưa tới bước publish-prep); trên video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở FIG.8 (82,7–86,7 s). Không phải series Đình Sinh nên không cần "làng hư cấu". Việc để bước publish-prep.
- [x] PII/nhạy cảm: không thấy ở bất kỳ khung nào (nền blueprint thuần, không terminal/tab).

**Kỹ thuật** (ffprobe/ffmpeg)
- [x] 1080x1920, H.264 High yuv420p tv bt709, AAC-LC 48 kHz stereo. **24 fps** (docs/04 cho phép với tập Lemo: "24 — chuẩn của thư viện"; chưa xác nhận từng nền tảng). Độ dài 86,708 s (video) / 86,60 s (audio); trong 30–90 s, VO kết thúc 82,11 s, outro tới 85,51 s + 1,2 s giữ khung cuối.
- [x] Âm lượng (ebur128): integrated **-14,1 LUFS**, LRA 1,6 LU, true peak **-2,2 dBFS** (ebur128 peak=true và volumedetect/astats đều -2,2; <= -1,5 yêu cầu). astats: flat factor 0, peak count 2 mẫu -> không clip. Nhạc không lấn lời: không nghe được, chỉ kiểm theo tài liệu mix (nhạc duck); cần người nghe.
- [x] Chuẩn hoá chồng: không thể chứng minh từ file; không có dấu hiệu (I trong 0,1 LU của -14, flat factor 0, không clip, LRA 1,6 hơi thấp nhưng hợp lý với nhạc nền duck). `build.sh` ghi `loudnorm` một lần; producer báo build lại -> chấp nhận, nhưng cần người nghe xác nhận không "bơm" (pumping).

**Khả năng xem**
- [x] Chữ trong safe zone: ink chính x 182–897 (con dấu FIG.1 183–896; đúng, trong 180–900), phụ đề đáy y<=1438. Cỡ chữ nhãn >= ~30 px, phụ đề 40 px (mục "cỡ dưới docs/04" đã ghi mở trong production-lemo).
- [ ] Không chồng chữ ngoài ý đồ: xem ~87 khung 1/s + khung chuyển cảnh (7,75/7,9/10,8/22,6/49,3/61,0/73,3–74,4/75,0/75,4). Không có chữ/nhãn/khung chồng nhau; hộp phụ đề và con dấu cách >= 50 px; mũi tên FIG.3 tới đúng khung RAM khác nhau. Ngoại lệ: M1 (chữ trượt ra mép trên khi gõ).
- [ ] Căn giữa x=540 (đo bounding box mực trên mp4, 87 khung/s): phụ đề (vùng y1280–1470) tâm **539,5** ở mọi khung (±0,5 px); hook 0–10 s tâm 539,5; tiêu đề "FIG. n" 539,5; FIG.2 (16–22 s) 539,5; FIG.3 (23–39 s) 539,5; FIG.4 (44–49 s) 539,5; FIG.5 (52–58 s) 539,5; FIG.6 (65–74 s) 539,5; FIG.7 (79–82 s) 539,5; outro (84–87 s) 539,5, hộp 189–890, dòng "Follow…" và nhãn TTS đối xứng (đo trên khung: tâm ~540). **Ngoại lệ:** 59–62 s tâm 548–552 (m1). Các giá trị khác ở khung vẽ dở (12–15, 24, 26, 41–43, 50–51, 63–64, 76) là vẽ dở/chuyển cảnh, không tính.
- [x] Hook rõ 3 s đầu, tắt tiếng đoán được: thấy hai process cùng "0x1000" nhưng "xin chào" vs "42" + "Ví dụ giả định". Poster 9 s: có thông tin chính (không kiểm sâu).
- [x] Nhấp nháy: không thấy nhấp nháy mạnh; chỉ có chuyển cảnh lướt 0,6 s và con dấu đóng.

## Quy tắc người dùng (tech-shorts)
- Mở đầu đủ thông tin: đạt. Không chip mã tập: đạt ("FIG. n" là quy ước blueprint, đã khai ở storyboard D4). Số bằng chữ số trong phụ đề: đạt.
- Thuật ngữ tiếng Anh đọc đúng tiếng Anh: chưa kiểm được (không nghe); `en_check` ghi page fault/paging FAIL ở mọi biến thể.

## Cần người nghe (trước publish-ready)
1. "0x1000" đọc "zero x one zero zero zero" nghe tự nhiên không (nhịp 1, nhịp 3).
2. "x eight six, sixty-four" và "bốn kibibyte" (nhịp 3, 4).
3. "R.A.M." (nhịp 2, 3, 5, 6, 7) — ASR nghe "giờ am".
4. "page fault" (nhịp 5, 7) và "paging" (nhịp 6) — en_check FAIL; ASR nghe "pastefall".
5. "thrashing", "swap", "virtual memory", "TLB", "CPU", "process".
6. Nhịp ngắt: câu "Đây là ví dụ giả định, còn cơ chế phía sau thì có thật"; khoảng lặng 49,08–49,50 s và 67,40–67,95 s; nhạc không lấn lời; loudness không bơm.

## Ghi chú
- Chưa sửa gì trong video/script. Sau khi sửa M1 (đổi hình) cần chạy lại QA hoặc delta. `status.yaml`: gates.qa = failed; stage giữ nguyên `production`.

## Sửa sau QA lần 1 (motion-producer, 2026-12-08)

Trạng thái: **chưa qua QA độc lập** (đổi hình) — `status.yaml: gates.qa = failed`, cần qa-reviewer chạy lại. Số đo lấy từ mp4 xuất ra sau build cuối + loudnorm một lần (`LOUDNORM_TP=-2.5`).

| ID | Đã làm | Số đo trên mp4 |
|---|---|---|
| M1 | `film.js`: nhãn "chậm rõ rệt" + đồng hồ cát gõ/vẽ sớm (72,70–73,20 s, trong lúc lời đọc "thrashing…", sớm hơn từ "chậm" 73,25 s ~0,5 s); lướt FIG.6→7 dời từ 73,78 → **74,75 s** (hạ cánh 75,35 s, trước "mỗi" 75,23 s chỉ ~0,1 s trễ); zoom-out cùng dời; tiêu đề "FIG. 7" gõ sau khi hạ cánh (75,30 s). VO/thời lượng không đổi (86,708 s). | Khung 73,25–74,75 s (mỗi 0,25 s): nhãn + đồng hồ cát hiện trọn, đứng yên (chỉ cát nhấp nhô) trong y≈600–1250 → **1,5 s**. 72,75 s mới gõ dở (đúng). 75,0–76,0 s: không còn chữ trôi ra y<250 khi đang gõ; "FIG. 7" gõ ở y≈320 sau khi lướt xong. Tâm mực 73,5/74,0/74,5 s: x 199–880 → 539,5. `check_layout`: overlap 0, tight 0, outside 0 (1651 khung). Các chuyển FIG khác (10,45; 22,30; 39,28; 49,02; 61,98; 81,95): không đổi, kiểm khung 10,8/22,6/49,3/61,0 ở lần QA 1 không có chữ gõ dở ngoài vùng, và `check_layout` sạch. |
| m1 | Thêm nhánh đối xứng bên trái của đường vòng "chạy lại lệnh" (x=188, mũi tên vào ô present từ trái). Storyboard ghi chú. | 59/60/61/62 s: x 180–900 / 187–892 / 187–892 / 187–892 → tâm **540,0 / 539,5 / 539,5 / 539,5** (trước 548–552). |
| m2 | `prepare.py`: HARD_MIN 1,375 → 1,5; tham số "hiện sớm" ≤ 0,14 s cho cue 7 (+0,13), 20 (+0,12), 23 (+0,14). Cue 7 đổi dấu phẩy → chấm. | Ngắn nhất 1,51 s (cue 7 = 1,51, cue 20 = 1,52, cue 23 = 1,54). `exports/subtitles_vi.srt` = `captions/subtitles_vi.srt` (diff rỗng), 35 cue. |
| m3 | Bỏ dòng "Sao không đè lên nhau?" trên hình (chỉ còn phụ đề); storyboard dòng 3 gạch bỏ. Nửa dưới hook trống hơn trước (phụ đề + con dấu vẫn đủ ý). Dễ hoàn lại nếu QA thấy khung hook quá trống. | — |
| m4, m5 | giữ nguyên | — |

Âm thanh (sau loudnorm một lần): integrated **-14,1 LUFS**, LRA 1,7 LU, true peak **-2,2 dBTP** (<= -1,5). 24 fps, 1080x1920, 86,708 s.

Ngoài: `script.vi.md` cột on-screen nhịp 6 "Trang ít dùng → swap" → "Trang chưa cần dùng → swap" (khớp hình, delta fact-check N1). Lưu ý: khung 65–66 s đo lệch tâm −4,5/+3,5 là khung vẽ dở (thanh swap đang vẽ), giống lần QA 1; không đổi.
Còn cần: QA độc lập chạy lại; người nghe (danh sách "Cần người nghe" ở trên, giọng/loudness chưa ai nghe).

---

# QA lần 2 (qa-reviewer độc lập, 2026-12-08) — sau sửa

**Kết quả: PASSED** — 0 blocker, 0 major, 2 minor mới (m6, m7) + minor cũ giữ nguyên (m3 giảm nhẹ, m4, m5). Đo lại trên chính mp4 (347 khung, 4 khung/s, PNG nguyên độ phân giải 1080x1920; ink bbox ngưỡng sáng > 140 trên kênh L). Âm thanh QA KHÔNG nghe được.

## Kiểm lại lỗi lần 1
| ID | Kết quả | Số đo |
|---|---|---|
| M1 | **Đã sửa (đóng)** | 72,0–77,0 s mỗi 0,25 s: 72,75 s mới gõ dở nhãn/đồng hồ cát (còn ở vị trí cũ, trong vùng); từ 73,25 s nhãn "Nhu cầu vượt RAM -> thrashing: chậm rõ rệt" hiện trọn + đồng hồ cát; đứng yên 73,25–74,50 s (>= 1,25 s; cộng 73,0 s gõ xong ~1,5 s) trong y ~980–1250, trong 250–1470. Lướt FIG.6->7 bắt đầu 74,75 s (khung 74,75 s dịch ~-15 px), 75,0 s nhãn đã trôi lên y 19–110 (đã gõ trọn, đang lướt, không gõ dở), 75,25 s trống, "FIG" gõ ở y~320 từ 75,5 s sau khi hạ cánh. Tâm mực 72,0–74,5 s = 539,5 (x 199–880); 75,5–77,0 s = 539,5–540. Phụ đề "NOTE 31 và chậm rõ rệt." trùng nhịp. |
| m1 | **Đã sửa (đóng)** | 58,0–62,0 s (y250–1260): 59,0–61,75 s x 187–892, tâm **539,5** mọi khung; 58,25 s 539,0; 58,50 539,5; 58,75 540,0 (đường vòng đang vẽ). Không còn lệch +8 px. |
| m2 | **Đã sửa (đóng)** | 35 cue, `captions` = `exports` (diff rỗng); script kiểm: không cue nào < 1,5 s, không cue > 2 dòng, không dòng > 30 ký tự. (Khớp số producer: ngắn nhất 1,51 s.) Phụ đề khớp `vo.json` từ lần 1, text không đổi trừ dấu cue 7. |
| m3 | Giữ minor | Đã bỏ "Sao không đè lên nhau?" trên hình ở khung 0–5 s; khung 0 và 5 s vẫn thấy hai thẻ A/B "0x1000" "xin chào" vs "42" + "Ví dụ giả định" + FIG.1 -> hook đủ thông tin, không mất thông tin. Nhưng khung 0–10 s có ~y 830–1290 trống hơn lần 1, chỉ có phụ đề đáy (và ở 7,5–10 s con dấu đỏ). Ở khung ~7,5 s phụ đề vẫn là câu hỏi "Sao không đè lên nhau?" (NOTE 3) nên thông điệp còn. Chấp nhận. |

## Hồi quy toàn phim
- **Chuyển FIG** (khung 0,25 s quanh 10,45 / 22,30 / 39,28 / 49,02 / 61,98 / 74,75 / 81,95 s, xem ở 360x640 mỗi ô + ink bbox full res): không có chữ gõ dở ở ngoài vùng, không chồng chữ/nhãn/khung. Mọi chữ trượt ra ngoài chỉ là chữ đã hoàn chỉnh đang lướt (0,6 s). Tiêu đề FIG.n gõ sau khi hạ cánh. 62,25–63,0 s: tiêu đề FIG.6 và NOTE 27 đang gõ ở khung trống (bình thường). Không chuyển cảnh nào thay đổi so với lần 1.
- **Căn giữa:** phụ đề (y1275–1480) trong cả 347 khung: **không khung nào lệch > 1 px so với 539,5** (list lệch rỗng). Hook 0–10 s tâm 539,0–539,5 (cụm 182–897 co dần nhẹ do zoom). Outro 84,0–86,5 s: hộp 189–890 tâm **539,5** ở mọi khung; dòng "Follow kênh…" và "Giọng đọc tạo bằng TTS (AI)" nhìn đối xứng trong hộp. FIG.1–7 các khoảng ổn định tâm 539,5 (khoảng 58–62 s và 72–74,5 s đo ở trên).
- **Cờ "ví dụ giả định":** thẻ nhỏ "Ví dụ giả định" trên FIG.1 từ khung 0; con dấu đỏ 7,7–10,5 s; thẻ nhỏ còn suốt FIG.3 (xem khung 22,75–39,25 s). FIG.2 không dùng 0x1000, theo storyboard. Đạt.
- **Âm lượng (ebur128, peak=true):** integrated **-14,1 LUFS**, LRA **1,7 LU** (lần 1: 1,6), true peak **-2,2 dBFS** (<= -1,5). Giống lần 1 trong 0,1 LU; khác LRA 0,1 do build lại. Không có dấu hiệu loudnorm chồng (I vẫn -14,1, không tụt/tăng, peak không đổi); `build.sh` chỉ ghi một lần `loudnorm`. Không thể chứng minh số lần chạy từ file mp4; nếu cần chắc chắn, người sản xuất cung cấp log lệnh. 1080x1920 H.264 + AAC 48 kHz, 24 fps, **86,708 s** (video) / 86,600 s (audio) — đúng 86,71 s.
- Khung hook không nhấp nháy; không có khung nào mới lộ PII.

## Lỗi mới
| ID | Mức | Timestamp | Mô tả | Đề xuất |
|---|---|---|---|---|
| m6 | minor | 59–62 s (FIG.5) | Nhánh trái mới của đường vòng "chạy lại lệnh": **hai** đường (x=187 và x=892) cùng đi từ ô bước 4 ngược lên mũi tên vào ô `present = 1` từ hai phía. Xem khung 60,0 s phóng to: nhìn như một vòng đối xứng, hai đầu mũi tên chỉ vào ô present; không có chữ/nhãn chồng, không thêm số bước. Không gây hiểu sai thông tin (cả hai = "quay về present"), nhưng có thể hơi gợi hai luồng thay vì một. Lời đọc "chạy lại lệnh" khớp. Storyboard ghi rõ hai nhánh đối xứng. Không phải major. | Tuỳ chọn: ghi một nhãn nhỏ hoặc giữ như hiện tại. |
| m7 | minor (tài liệu) | `script.vi.md` dòng 44 | Cột on-screen nhịp 6 (dòng 25) đã là "Trang chưa cần dùng -> swap" (đạt, đúng yêu cầu sửa 1 chữ). Còn dòng 44 (ghi chú fact-check) nhắc `"Trang ít dùng được đẩy ra swap"` — chỉ là ghi chú, không lên hình. | Chấp nhận; tuỳ chọn đồng bộ chữ nếu tiện. |

## Cần người nghe (không đổi so với lần 1; QA không nghe được)
1. "0x1000" đọc "zero x one zero zero zero" (nhịp 1, 3). 2. "x eight six, sixty-four", "bốn kibibyte". 3. "R.A.M." (ASR từng nghe "giờ am"). 4. "page fault" (ASR nghe "pastefall"; en_check FAIL), "paging". 5. "thrashing", "swap", "virtual memory", "TLB", "CPU", "process". 6. Nhịp ngắt câu "Đây là ví dụ giả định, còn cơ chế phía sau thì có thật", khoảng lặng 49,08–49,50 s và 67,40–67,95 s; nhạc không lấn lời; loudness không bơm; đối chiếu tác dụng khi nhấc lướt FIG.6->7 sát lời "Tóm lại".
- Còn việc cho publish-prep: dòng ghi chú TTS trong mô tả (chưa có `publish.md`). Theo CLAUDE.md không agent nào publish.


---

# Đổi cách đọc 2026-12-08 (producer, theo yêu cầu chủ kênh; chưa qua QA độc lập)

Các kết luận QA ở trên **không sửa**; chúng áp dụng cho bản render cũ (86,71 s). Bản này đổi audio và mọi mốc, nên `status.yaml: gates.qa` đặt lại `pending` (cần QA delta).

**Đổi `pronunciation.tsv` (cột tts):** 0x1000 -> `zero x one thousand`; RAM -> `ram`; x86-64 -> `x tám sáu sáu tư`; KiB -> `kibi byte`; 4 KiB -> `bốn kibi byte`. Status giữ `ear?`. Không đổi script.vi.md, chữ trên hình, phụ đề (vẫn 0x1000, RAM, x86-64, 4 KiB).

**VO mới:** `vo.json` total **75,36 s** gồm outro (lời đọc hết 71,96 s; outro 72,56–75,36 s) -> trong mục tiêu <= 82 s (trước 82,11 s). Phim **76,56 s** (mp4 video 76,54 s / audio 76,53 s), 1080x1920, 24 fps, H.264 + AAC.

**Dựng lại:** `align.py` (Whisper) chạy lại; `prepare.py` sửa bảng A (chỉ số từ đổi), lại ngắt cụm phụ đề (beat 3, 4, 6, 7; 33 cụm, ngắn nhất 1,52 s), khoảng lặng thật dò lại: 6,93–7,19 / 42,68–43,18 / 59,94–60,55 s; `film.js`: các mốc lướt FIG và zoom (trước đây số giây cố định) nay tính từ `K` (cuối nhịp, `b3_khung`, `b3_non`, `b5_pf`, `b5_he`, `b5_tim`, `sil3_a`, `b6_cham`), lướt FIG.6->7 = đầu nhịp 7 + 0,6 s để nhãn "chậm rõ rệt" đứng yên đủ 1,25 s. Phụ đề: `exports/subtitles_vi.srt` = `captions/subtitles_vi.srt` (diff rỗng).

**Số đo trên mp4 xuất ra:**
- check_layout (0,05 s): overlap 0, tight 0, outside 0. check_center: lệch 0,00 px mọi id.
- Ink bbox từ khung mp4 (4 khung/s, 306 khung): phụ đề (y1275–1480) tâm **539,5** ở cả 290 khung có phụ đề (không khung nào lệch > 1 px). Cụm chính ở các khung đứng yên (0, 2, 5, 8, 19, 26, 28, 31, 33, 41, 48, 52, 55, 58,5, 62, 64,75, 70, 71,75 s): tâm **539,5–540,0**. Các khung lệch còn lại (38/305) đều là khung bút đang vẽ dở / chữ đang gõ (đã xem).
- Âm thanh: loudnorm đúng một lần (trong mux.sh), integrated **-14,1 LUFS**, LRA 2,0 LU, true peak **-1,7 dBTP** (<= -1,5).
- Khung đầu (0 s): đủ FIG.1, hai thẻ A/B với 0x1000, "xin chào" / "42", "Ví dụ giả định", phụ đề; phụ đề <= y1440 và dùng chữ số.
- Đã xem khung lớn: 2,0 / 19,25 / 27,0 / 30,0 / 44,75 / 57,5 / 62,0 / 70,5 / 74,5 s (+ lưới 12–72,5 s). Poster tại 9,0 s đã tạo lại.

**Cần người nghe (thay danh sách cũ cho 4 từ):** "zero x one thousand" (nhịp 1), "ram" (đọc như tiếng Việt; ASR nghe "jam/giam" nên nghe thật), "x tám sáu sáu tư" (nhịp 3, 4), "bốn kibi byte". Khoảng lặng và nhịp ngắt câu ở các mốc mới cũng cần nghe lại; chưa ai nghe bản này.


---

# QA delta sau đổi VO 2026-12-08 (qa-reviewer độc lập)

**Kết quả: PASSED (có điều kiện nghe)** — 0 blocker, 0 major, 2 minor mới (m8, m9). QA KHÔNG nghe được audio: **chưa nghe**, không phán đúng/sai phát âm. Số đo tự lấy từ `exports/it13-virtual-memory-hoat-dong-the-nao.vi.mp4` (306 khung 4 fps nguyên độ phân giải + khung 24 fps quanh FIG.6->7; ink bbox L>140; xem thêm bảng khung các lần lướt 8,8 / 19,85 / 33,55 / 42,6 / 55,4 / 65,9 / 71,75 s).

| Mục | Kết quả | Số đo / ghi chú |
|---|---|---|
| (1) Kỹ thuật | Đạt | 1080x1920, H.264 + AAC 48 kHz, **24 fps** (như các lần trước), video **76,542 s** / audio 76,530 s (~76,5 s). ebur128: **-14,1 LUFS**, LRA 2,0 LU, true peak **-1,7 dBFS** (<= -1,5; biên chỉ 0,2 dB). |
| (2) Tâm 540±1 | Đạt | Phụ đề: 290 khung có phụ đề, **không khung nào lệch > 1 px** so với 539,5. Cụm chính ở khung đứng yên: 539,5-540. Mọi khung cụm chính lệch (~38/306) đều là bút vẽ dở / chữ đang gõ (đã xem: 11,25-12,5 s gõ "Địa chỉ in ra = địa chỉ ảo" từ trái, 35-35,75 s CPU + nhãn "truy cập" đang dựng, 24,5 / 66,25 / 69 / 58,25 s thanh/ô đang vẽ) — cùng loại với lần 1/2. Đường vòng "chạy lại lệnh" FIG.5 59-62 s không còn lệch (không khung nào trong danh sách lệch). Khung lướt FIG (8 khung/s cho 6 lần lướt + 24 khung/s cho FIG.6->7): chữ/khung trượt nguyên vẹn, tiêu đề FIG.n gõ sau khi hạ cánh, không gõ dở ngoài vùng, không chồng chữ. |
| (3) Khung đầu / phụ đề | Đạt | Khung 0: FIG.1, thẻ "Ví dụ giả định", Process A/B với 0x1000, "xin chào" / "42", phụ đề "Hai chương trình cùng in ra địa chỉ 0x1000," — đủ thông tin, không chồng chữ, không chip mã tập. Phụ đề: đáy hộp **y=1438** (đo trừ vạch tâm x540 cao tới ~1456, là tick trang trí) <= ngưỡng 1440 của style.md; sát ngưỡng 2 px nhưng không vượt. Producer thấy "y1275-1480" là do vạch tâm + thẻ NOTE (hộp 1292-1438). 33 cue, ngắn nhất 1,52 s, <= 2 dòng, <= 30 ký tự/dòng, số bằng chữ số (0x1000, x86-64, 4 KiB, RAM giữ nguyên chữ). |
| (4) M1 tái kiểm | Đạt (biên) | Nhãn "Nhu cầu vượt RAM -> thrashing: chậm rõ rệt" gõ xong **~64,75 s**, đồng hồ cát dựng xong ~64,83 s; từ đó chỉ có cát nhấp nhô tới **65,92 s**; lướt FIG.6->7 bắt đầu 65,96 s (events 65,95). Đứng yên trọn nhãn **~1,1-1,15 s** (producer báo 1,25 s: số của producer cao hơn đo thực ~0,1 s). Không gõ dở khi lướt (khung 66,04 / 66,17 / 66,33: nhãn nguyên vẹn đang trượt lên, FIG.7 gõ từ ~66,6 s sau khi hạ cánh). Lời "chậm rõ rệt" 64,44-65,02 s trùng lúc nhãn hiện; phụ đề giữ tới 65,28 s. Đạt (>= 1 s như lần 2), nhưng là mức tối thiểu. |
| (5) Nhịp 1 | Đạt | Thẻ "Ví dụ giả định" từ khung 0; con dấu đỏ hạ ~7,23 s ngay sau lời "giả định" (b1_gd 6,68-7,2 s); phụ đề cue "Đây là ví dụ giả định," 4,70-7,26 s rồi "còn cơ chế phía sau thì có thật." 7,30-9,22 s. Cờ giữ ở thẻ nhỏ suốt FIG.3. |
| (6) Sự kiện hình khớp lời mới | Đạt | `timeline.json` K / `events.json` / `words.json`: 0x1000 khoanh 1,45 s (b1_addr 1,4); lướt tại 8,88 / 19,93 / 33,64 / 42,66 / 55,46 / 65,95 / 71,83 s đều rơi vào cuối nhịp (beat_end 8,96 / 19,98 / 33,72 / 42,82 / 55,6 / 65,02 / 71,96, riêng lướt 6->7 chủ ý +0,6 s sau đầu nhịp 7); nhãn FIG.3 x86-64 / 4 KiB (b3_x86 25,74, b3_4kib 27,84) khớp phụ đề cue "Trên x86-64, trang thường là 4 KiB." Đối chiếu từng cue với words.json: đầu cue lệch từ <= 0,3 s, cuối cue sau từ cuối <= 0,42 s (Whisper). `exports/subtitles_vi.srt` = `captions/subtitles_vi.srt` (diff rỗng), 33 cue, nội dung chữ khớp script. Chữ trên hình không đổi (kiểm FIG.1-7 trên khung). |
| (7) Minor cũ | Không ảnh hưởng | m3 (nửa dưới hook trống): vẫn đúng, chấp nhận. m4 (khoảng nghỉ trước page fault): nay khoảng lặng thật 42,68-43,18 s, chỉ là nghỉ ngắn, chấp nhận. m5 (nếp giấy mép phải): giữ nguyên, chỉ là nền. m6 (hai nhánh đường vòng FIG.5): film.js phần đó không đổi, không chồng chữ. m7 (script dòng 44 còn "Trang ít dùng", chỉ ghi chú): không đổi. |

## Lỗi mới
| ID | Mức | Timestamp | Mô tả | Đề xuất |
|---|---|---|---|---|
| m8 | minor | 64,75-65,92 s | Nhãn "chậm rõ rệt" đứng yên đủ đọc nhưng chỉ ~1,1 s (không phải 1,25 s như báo), sát ranh giới. Thông điệp còn ở phụ đề tới 65,28 s. | Chấp nhận; nếu dựng lại, dời lướt FIG.7 +0,2-0,3 s. |
| m9 | minor | cả phim | True peak -1,7 dBTP chỉ cách ngưỡng -1,5 là 0,2 dB (lần trước -2,2). LRA tăng 1,7 -> 2,0. | Chấp nhận; nếu muốn dư địa, dùng LOUDNORM_TP=-2,5 như lần trước. |

## Cần người nghe (CHƯA NGHE, bắt buộc trước publish-ready)
1. "zero x one thousand" (nhịp 1, 3); 2. "ram" đọc như tiếng Việt (ASR từng nghe "jam/giam"); 3. "x tám sáu sáu tư" (nhịp 3, 4); 4. "bốn kibi byte"; 5. "page fault" / "paging" (en_check FAIL), "thrashing", "swap", "TLB"; 6. nhịp ngắt câu ở khoảng lặng mới 6,93-7,19 / 42,68-43,18 / 59,94-60,55 s; nhạc không lấn lời, loudness không bơm. Mọi dòng `pronunciation.tsv` vẫn `ear?`.

`status.yaml: gates.qa` = passed (phần hình/kỹ thuật). Chưa ghi publish-ready; còn việc nghe và `publish.md`.
