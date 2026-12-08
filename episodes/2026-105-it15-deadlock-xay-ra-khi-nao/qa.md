# QA — 2026-105-it15-deadlock-xay-ra-khi-nao (IT-15 "Deadlock xảy ra khi nào?")

- **Bản kiểm:** `exports/2026-105-it15-deadlock-xay-ra-khi-nao.vi.all.mp4` (+ `exports/subtitles_vi.srt`, `exports/poster.jpg`)
- **Người kiểm:** qa-reviewer (độc lập), 2026-12-08
- **Phương pháp:** ffprobe/ffmpeg (ebur128, astats, silencedetect); trích frame mỗi 1 s (81 frame), 0,5 s (h/ 2 fps), 24 fps quanh chuyển cảnh 54,4–55,4 s; xem nhiều frame ở độ phân giải đầy đủ/crop; đo tâm x bằng bounding box mực trên chính mp4; quét 1947 frame vùng cờ giả định.
- **KHÔNG nghe được âm thanh.** Mọi nhận xét về giọng đọc chỉ dựa vào `vo.json` (`tts_text`), `pronunciation.tsv` và số đo âm lượng. Phán quyết cuối về phát âm thuộc về người nghe.

## Kết quả: **PASSED** (0 blocker, 0 major, 7 minor). `gates.qa = passed`. Chưa đặt `publish-ready`: còn danh sách nghe của người.

## 1. Kỹ thuật (đo thật)
| Mục | Kết quả | Đánh giá |
|---|---|---|
| Độ phân giải | 1080×1920, yuv420p, tv range | đạt |
| FPS | 24 (r_frame_rate 24/1), 1947 frame | đạt theo docs/04 (Lemo = 24, chưa xác nhận với nền tảng) |
| Codec | H.264 High + AAC LC 48 kHz stereo | đạt |
| Thời lượng | 81,125 s (video), 81,10 s (audio) | trong 30–90 s, ≤ 88 s |
| Loudness | I = −14,1 LUFS, LRA 1,7 LU | đạt (mục tiêu −14) |
| True peak | −2,0 dBTP (≤ −1,5) ; sample peak −2,01 dB; flat factor 0 | đạt, không clip |
| Lặng thật | 32,01–32,32 · 47,82–48,12 · 54,52–54,82 s (digital zero ~0,30 s) | khớp cue map |
| VO riêng (`vo.vi.wav`) | −19,9 LUFS (mix −14,1 do chuẩn hoá) | chỉ để tham khảo. Nhạc có lấn lời hay không: **không đánh giá được khi không nghe** |
| Tên file | `.vi.all.mp4` khác quy ước `.vi.mp4` của các tập khác | minor M1 |

## 2. Nội dung
- [x] **Chữ trên màn hình khớp script/storyboard** (kiểm trực quan toàn bộ 30 dòng bảng "Chữ trên màn hình"): tiêu đề, A/B/Khoá 1/2, giữ/chờ, 4 điều kiện (đúng chính tả Mutual exclusion / Hold and wait / No preemption / Circular wait), "Coffman và cộng sự (1971), qua OSTEP", code 6 dòng (`TIMEOUT = 1.0`, `def worker(name, first, second, log):`, `with first:`, `time.sleep(0.1)`, `if second.acquire(timeout=TIMEOUT):`, `...`), log thật không dấu (`LOI: A lay 1->2, B lay 2->1`, `A:/B: HET GIO khi cho khoa thu hai (van giu khoa thu nhat)` ngắt hàng ở ` (van`), chú thích riêng `HẾT GIỜ (do timeout của ví dụ)`, diff `- (lock_2, lock_1)` / `+ (lock_1, lock_2)`, log bản sửa, `Nguồn: OSTEP, chương 32`. Không phát hiện sai ký tự. (Log bản sửa chỉ thấy 3 dòng ở 61–62 s; dòng thứ 3 `B: lay duo...` đang gõ ở 61 s, đủ chữ ở frame sau; đối chiếu chuỗi với `research/code/run_output.txt` do `onscreen_iso.py` assert, không đọc lại ở QA.)
- [x] **Phụ đề khớp lời đọc:** SRT (32 cụm, gồm outro) khớp `vo.json` từng câu; số bằng chữ số (1971, 4 điều kiện, khoá 1/2, 0.1 giây, 1 giây) khi `tts_text` là chữ. Thuật ngữ đúng chính tả. Mọi dòng ≤ 30 ký tự (dòng dài nhất 30). `captions/subtitles_vi.srt` ≡ `exports/subtitles_vi.srt` (diff rỗng). Phụ đề burned-in xem trên frame khớp SRT.
- [x] **Cờ "Ví dụ giả định" suốt phần nội dung:** có ở mọi frame 0–76,9 s (tâm 539,5); tắt từ ~77 s sang outro (khớp storyboard, gate 0–77 s).
- [x] **Hedge/nhãn:** "Đây là tình huống giả định", "qua sách OSTEP", "có lẽ là…", "ai lờ nó thì vẫn có thể bị deadlock", `HẾT GIỜ (do timeout của ví dụ)` đều còn trong lời đọc/chữ. Không có OPINION/EXPERIENCE trong script nên không cần nhãn.
- [x] **Nhãn TTS** "Giọng đọc tạo bằng TTS (AI)" có ở 78,1–81 s (tâm 539,5). `LICENSES.md` có font + giọng.
- [ ] **Mô tả có dòng ghi chú TTS / "làng hư cấu":** chưa có `publish.md` ở bước này (thuộc publisher-prep). Series này không phải Đình Sinh nên không cần "làng hư cấu". Phải kiểm lại khi có `publish.md`.
- [x] **PII/nhạy cảm:** không có (không terminal thật, không tab, không đường dẫn, không tên người/công ty).
- [ ] **Giọng TTS / phát âm: CHƯA KIỂM (không nghe được).** Xem mục 6.

## 3. Căn giữa x=540 (đo bounding box mực trên mp4)
| Phần tử | Thời điểm đo | Bbox x | Tâm | Kết luận |
|---|---|---|---|---|
| Cờ "Ví dụ giả định" | 0–76 s (mọi giây) | 406–673 | **539,5** | đạt |
| Tiêu đề hook (2 dòng) | 0–3 s | 317–762 | **539,5** | đạt |
| Nền bảng hình thoi (hook) | 0–3,5 s (0,5 s/lần) | 214–865 → 205–875 | 539,5–540,0 | đạt |
| Thẻ 4 điều kiện / thẻ sửa | 12–33 s, 58–76 s | 189–890 | 539,5 | đạt |
| Thẻ code | 36–47 s | 159–920 | 539,5 | đạt (viền thẻ 159–920, ngoài 180–900 như storyboard đã ghi; chữ trong thẻ nằm trong) |
| Thẻ log + chú thích | 48–54 s | 159–920 / 220–859 | 539,5 | đạt |
| Chuỗi tuyến Luồng A/B → Khoá | 40–47 s | 224–855 | 539,5 | đạt |
| Phụ đề burned-in | mọi cụm | ví dụ 323–756, 224–855, 371–708, 221–858 | **539,5** | đạt |
| Outro (thẻ chữ, ổ khoá, tick, nhãn TTS) | 78–80 s | thẻ 189–890; nhãn TTS 331–748 | **539,5** | đạt (nhãn TTS 331–748) |
| **Cụm bảng khi camera chạy (beat 2)** | 4,0–4,5 s | tâm 555,5 → 570 (+16…+30) | lệch | minor M2 |
| | 6,0–7,0 s | tâm 518 → 509 → 525 (−15…−31) | lệch | minor M2 |
| Cụm chữ+tick quanh bảng sau khi sửa | 64–76 s | 187/193–884/882, tâm 535,5–537,5 | lệch 2,5–4,5 px | minor M3 (nền bảng ở 60 s: 240–840, tâm 540; chỉ vì dấu tick trái/phải khác khoảng cách) |

## 4. Khả năng xem
- **Hook 0–3 s (tắt tiếng):** thấy trọn tiêu đề "Deadlock xảy ra khi nào?", cờ giả định, hai luồng, hai khoá, hai cạnh "giữ"; hai cạnh "chờ" vẽ nối vòng ở 1,6–3 s; phụ đề "Hai luồng, hai khoá, và cả hai chờ nhau." Đoán được câu hỏi và tình huống mà không cần tiếng. Đạt quy tắc 1 (mọi thông tin hiện trọn từ frame 0); không có chip mã tập.
- **Safe zone:** chữ trong x 159–920 (thẻ code/log theo storyboard) và y 259–1436. Đáy phụ đề (viền thẻ) y ≈ 1436, không có chip/chữ ở y 1430–1465 sát đáy; nửa dưới y > 1440 trống toàn phim. Đạt.
- **Cỡ chữ:** phụ đề ~40 px, code ~30 px (dưới docs/04, ngoại lệ đã ghi trong storyboard, chờ chủ kênh). Chữ phụ xám nhạt ("Coffman và cộng sự (1971), qua OSTEP", "thứ tự khoá của B", "chỉ giúp thoát khỏi chờ vô hạn", "Python 3 (rút gọn)", "Kết quả bản lỗi", "Nguồn: OSTEP, chương 32", "Giọng đọc tạo bằng TTS (AI)") ước ~26–29 px (đo bề rộng chữ/ký tự), dưới ngưỡng 30 px của production-lemo, tương phản thấp. minor M4.
- **Thời gian đọc:** cụm phụ đề ngắn nhất 1,42 s (cụm 21 "Timeout không sửa deadlock,"), 1,48 s (cụm 2 và 15), dưới mục tiêu 1,5–1,8 s nhưng ≤ 4 từ nên đọc được. Cụm 2 (2,30–3,78 s, "Đây là tình huống giả định.") bắt đầu sớm ~0,2 s so với lời đọc theo `timeline` (beat 1 giả định ở 3,08 s). minor M5.
- **Chồng hình/chữ (xem frame đầy đủ + quét 24 fps vùng cờ):**
  - Frame tĩnh: không thấy chữ đè chữ. Nhãn "Khoá 2" đè mép trước bảng nhưng đọc rõ (ngữ pháp style). Vòng tracking ring ở 19,7–29 s phủ lên khoá/luồng có chủ ý.
  - **Chuyển cảnh:** cờ "Ví dụ giả định" bị nội dung đang trượt lên/đi (thẻ code, log, thẻ 4 điều kiện) cắt qua, ink tăng > 10 %: 34,83–34,96 s, 47,92–48,04 s, **54,62–54,71 s** (thẻ log "B: HET GIO…" và dòng "Timeout không sửa deadlock" chui qua cờ), 76,96 s. Mỗi lần ≤ 0,13 s (≤ 4 frame). minor M6.
  - Sau sửa (55–76 s): Luồng B đứng sát khối Khoá 1 (khe ~10–15 px) với mũi tên đứt đen rất ngắn ở giữa, đầu B và nhãn "Luồng B" gần nhau; không chạm nhưng chật. minor M7.
- **Chuyển bảng 11,9 s / 34 s / 55,3 s:** đã xem. 11,0 s: chữ "Deadloc" đang wipe (hiệu ứng), 11,5 s sạch. 34–35 s: bảng thu, thẻ code trượt vào, thẻ trống giữa chừng (≈0,5 s), không chồng chữ. 55,3 s: bảng quay lại, thẻ "Sửa…" gõ dần, chữ cắt giữa chừng do wipe (hiệu ứng). Không có nhấp nháy chói.
- **Nhấp nháy:** không thấy; không có chuyển sáng/tối mạnh. Cạnh "chờ" nhấp nháy san hô ở beat 9 (treatment) **không xuất hiện** trên mp4 (frame 64–72 s chỉ thấy bảng hở, không có cạnh chờ cũ). Khác treatment nhưng không ảnh hưởng nội dung; ghi nhận.
- **Poster:** frame ~8 s giữa chuyển động (hai cạnh "chờ"/"giữ" đang vẽ, chưa có tiêu đề "Deadlock xảy ra khi nào?"). Đủ thông tin nhưng nên dùng frame hook có tiêu đề. minor M8.
- **Nửa dưới thưa:** outro chỉ chiếm y 250–1050 (khoảng 45 % chiều cao trống phía dưới); nhịp 7 (48–54 s) dồn nửa trên, đúng như producer báo. Không lỗi, chỉ là bố cục.

## 5. Lỗi và mức độ
| ID | Mức | Thời điểm | Mô tả | Đề xuất (không sửa) |
|---|---|---|---|---|
| M1 | minor | file | Tên `.vi.all.mp4` khác quy ước | đổi về `<slug>.vi.mp4` khi publish-prep |
| M2 | minor | 4,0–4,5 s; 6,0–7,5 s | Camera truck làm cụm bảng lệch tâm tới +30/−31 px; storyboard không ghi "lệch có chủ ý" cho chuyển động camera | ghi vào mục "Lệch có chủ ý" của storyboard, hoặc giảm biên truck |
| M3 | minor | 64–76 s | Cụm bảng + nhãn + tick lệch tâm 2,5–4,5 px (tick A/B không đối xứng) | cân lại vị trí tick/nhãn quanh x=540 |
| M4 | minor | nhiều | Chữ phụ ~26–29 px, xám nhạt, dưới 30 px | tăng cỡ/độ đậm các nhãn phụ (hoặc ghi vào mục lệch) |
| M5 | minor | 2,30–3,78 s; 1,42–1,48 s | Cụm phụ đề 2 sớm ~0,2 s; ba cụm < 1,5 s | chấp nhận được (≥ 1,4 s); cân nhắc trễ cụm 2 |
| M6 | minor | 34,83–34,96; 47,92–48,04; 54,62–54,71; 76,96 s | Cờ "Ví dụ giả định" bị nội dung trượt cắt qua ≤ 4 frame | hạ lớp cờ lên trên cùng hoặc tắt nội dung trượt trước vùng cờ |
| M7 | minor | 55–76 s | Luồng B sát khối Khoá 1, mũi tên ngắn chật | dời B ra xa 20–30 px |
| M8 | minor | poster | Poster không có tiêu đề, giữa chuyển động | chọn frame ~3 s hoặc ~11 s |

Không blocker, không major.

## 6. Danh sách người phải nghe (QA không nghe được)
`pronunciation.tsv` toàn bộ `ear?`. `tts_text` trong `vo.json` đã kiểm bằng mắt: không còn chữ số, đúng số chữ (một nghìn chín trăm bảy mươi mốt, bốn điều kiện, khoá một/hai, không phẩy một giây).
1. **OSTEP** → TTS đọc "O step" (3 lần: 16–17 s, 66 s, và phụ đề). en_check cho biến thể khác FAIL; kiểm người nghe: phải nghe ra "ô-step"/"ốt-step" chấp nhận được.
2. **Coffman** (13,8 s), có nghe đúng /ˈkɒfmən/ không.
3. **circular wait** (29,5 s và 64,7 s): ASR từng nghe thành "web/wave", ưu tiên nghe.
4. **time out** (tách 2 từ; 37,9 s, 49 s, 51 s): đọc "time out" hay bị ngắt.
5. **mutual exclu sion** (tách để TTS), **hold, and wait** (thêm dấu phẩy: nghe có ngắt lạ không), **no preemption**.
6. **deadlock, sleep, lock, Python** (nguyên chữ).
7. Chữ cái "A", "B" ở 39–42 s ("A lấy khoá một…", "B lấy khoá hai…") đọc "ây/bi" hay "a/bê".
8. Nhịp ngắt: ranh giới câu (đặc biệt 77,14 s outro), ba khoảng lặng; nhạc có lấn lời ở đoạn code (35–48 s) không.
Hai nhãn người: số "không phẩy một giây" và "một nghìn chín trăm bảy mươi mốt" nghe tự nhiên không.

## 7. Còn phải làm trước publish-ready
- Người nghe xong mục 6 (ghi vào `publish.md`).
- `publish.md` phải có dòng ghi chú TTS (và kiểm lại mục 2 "mô tả").
- Quyết định chủ kênh cho các lệch cỡ chữ (30/40 px) và fps 24.
- Con người xác nhận nền tảng nhận 24 fps.

## Đổi cách đọc 2026-12-08 (theo yêu cầu chủ kênh)
Lý do: "mutual exclusion" bị đọc tách "exclu" + "sion". Cột tts của `pronunciation.tsv`: `mutual exclu sion` -> `mutual exclusion,` (nguyên chữ + dấu phẩy; status vẫn `ear?`). en_check (carrier "Điều kiện thứ nhất là {}, loại trừ lẫn nhau."): `mutual exclusion,` và `mutual exclusion.` PASS ("Mutual Exclusion"); nguyên chữ không dấu ("Motro Exclusion"), `ex-clusion` ("Excludes Ion"), `ex clusion`, `eks cloo zhun` đều FAIL. Whisper trên bản render mới nghe ra "Mutual Exclusion." liền. Đây chỉ là ASR, vẫn cần người nghe. `tts_text` nhịp 4 thành "Một, mutual exclusion,: mỗi khoá…" (dấu ",:" có thể ngắt hơi hơi dài).

Số đo mới (không sửa kết luận QA ở trên; đây là kết quả dựng lại, chưa qua QA độc lập):
- VO 79,62 s (trước 79,94 s), phim 80,82 s; mp4 80,83 s, 1080×1920, 24 fps, H.264/AAC. Nhịp 4 bắt đầu 19,70 s, kết 31,70 s (trước dài tương đương); mốc từ: 1. 19,76 / Mutual 20,16 / 2. 23,20 / 3. 25,86 / 4. 28,88 / Circular 29,34. Ba khoảng lặng mới: 31,70–32,00; 47,50–47,80; 54,20–54,50 s (nhạc/foley = 0).
- `prepare.py` cập nhật: tổng 79,62, DUR 80,82, chữ Whisper của "2./3./4."; words.json dựng lại (ALIGN).
- Loudnorm đúng một lần (trong build.sh, TP đích −2,5): đo mp4 I −14,1 LUFS, true peak −1,50 dBTP (sát ngưỡng ≤ −1,5; bản cũ −2,0).
- check_center.mjs: lệch 0,00 px mọi nhóm (1617 khung); check_layout: overlap 0, tight 0, outside 0. Đo trên mp4 (khung 0,5/3/20,5/22/24/26,5/29,8/31,5 s): khung phụ đề 324–755 … 189–890, tâm 539,5; thẻ "Cần đủ 4 điều kiện" 189–890, tâm 539,5; phụ đề y ≤ 1440. Khung đầu đủ tiêu đề, cờ, bảng. Đã xem 0,5 s, 22 s (ô 1 sáng, 2–4 trống), 29,8 s (4 ô đủ, ô 4 sáng) — sạch chồng/lệch. Các lệch M2–M8 cũ không đổi.
- `subtitles_vi.srt` ở exports và captions giống hệt (32 cụm). Poster dựng lại ở 9,8 s như cũ.
- Cần QA delta: audio và mốc đã đổi; người nghe phải nghe lại "exclusion" (liền một từ?), dấu ",:" nhịp 4, và các mục 6 ở trên (mục 5 nay là `mutual exclusion,`).

## QA delta sau đổi VO 2026-12-08
Người kiểm: qa-reviewer độc lập, đo lại trên `exports/2026-105-it15-deadlock-xay-ra-khi-nao.vi.all.mp4` (frame 24 fps trích toàn phim, 1940 khung). **Chưa nghe audio**: không phán đúng/sai phát âm "mutual exclusion,".

1. **Kỹ thuật.** ffprobe: H.264 1080×1920 24 fps, AAC 48 kHz stereo, video 80,83 s / audio 80,80 s (đạt, như QA cũ về fps 24). ebur128: I = −14,0 LUFS, LRA 1,7 LU (đạt mục tiêu ≈ −14). True peak: ebur128 −1,5 dBFS; astats sau oversample 192 kHz và 384 kHz = **−1,496 dBTP** (sample peak 48 kHz −1,505). Kết luận: **đạt ngưỡng của docs/04 (≤ −1 dBTP), biên 0,50 dB; nếu dùng ngưỡng nội bộ ≤ −1,5 thì trượt 0,004 dB (−1,496 > −1,5), tức nằm ngay ngưỡng, không có biên.** Không clip. Ghi nhận: BUILD-NOTES.md vẫn ghi "−14,1 LUFS, true peak −2,0 dBTP" (số cũ, lỗi thời, nên cập nhật).
2. **Tâm 540±1 (ink bbox trên frame mp4).** Khung phụ đề tâm 539,5 ở 0,5/3/10/19,7/20,2/22/24/26/29,8/31,5/31,9/40/56/60/70 s (khác 539,0 một mẫu 29,8 s, vẫn ≤ 1 px); thẻ "Cần đủ 4 điều kiện" x 189–890, tâm 539,5 từ 19,7 đến 31,9 s; cụm bàn 248–831, tâm 539,5 suốt nhịp 4; khung đầu tâm 539,5. Đạt. Lệch cũ không đổi: 70 s cụm tâm 537,0 (M3).
3. **Khung đầu / chồng chữ / phụ đề.** Frame 0: đủ cờ "Ví dụ giả định", tiêu đề 2 dòng, hai luồng, hai khoá, hai cạnh, phụ đề; không chồng/lệch. Phụ đề: dòng dưới cùng của viền y = 1436 ≤ 1440, không gì ở y > 1440. Phụ đề hiển thị chữ ("Một, mutual exclusion: mỗi khoá…"), không có chữ số, khớp srt. Xem đầy đủ frame 19,5/19,6/20/29,8/31,8/32,0/32,7 s: sạch chồng. Duy nhất ở 32,3 s (ô tiêu đề thẻ chuyển "Cần đủ 4 điều kiện" sang "Thiếu 1 điều kiện, không deadlock") hai dòng chữ cross-fade chồng nhau ~0,2–0,3 s: là hiệu ứng chuyển có chủ ý, minor M9 (ghi nhận, không phải do đổi VO).
4. **Mốc hình so với lời.** Hàng 1–4 của thẻ hiện chữ lần đầu tại 19,75 / 23,17 / 25,83 / 28,83 s; so với words.json "1." 19,76, "2." 23,20, "3." 25,86, "4." 28,88: sớm 0,01–0,05 s (≤ 1,2 frame), đạt. Chữ "Mutual exclusion" hiện cùng số "1." (19,75) chứ không đợi từ "Mutual" (20,16): ý đồ thiết kế, không lệch với VO. Beat 4 theo timeline 19,70–31,70 s, sự kiện âm (plink) tại 19,71/23,15/25,81/28,83 khớp. Cue srt 9 = 19,70–23,16, 10 = 23,20–25,82, 11 = 25,86–28,84, 12 = 28,88–31,96: khớp mốc từ (±0,05 s).
5. **SRT.** `exports/subtitles_vi.srt` và `captions/subtitles_vi.srt` giống hệt (`cmp` không khác).
6. **Ảnh hưởng đến kết luận cũ.** Chữ/hình chỉ đổi thời gian trong nhịp 4 (vài chục ms), nên M1–M8 không đổi (M2 camera, M3 tâm 537 ở 70 s, M4 cỡ chữ phụ, M5 cụm ngắn, M6 cờ bị cắt, M7 Luồng B sát, M8 poster, M1 tên file) và không thêm lỗi mới ngoài M9. Mục 6 cũ (người nghe): mục "mutual exclu sion" nay là `mutual exclusion,`; người nghe cần xác nhận "exclusion" liền một từ, dấu ",:" nhịp 4 không ngắt dài lạ, và mọi mục còn lại. Âm lượng/true peak bản mới sát hơn bản cũ (−1,50 so với −2,0).
Không blocker, không major. Còn nợ: người nghe toàn bộ VO (chưa nghe); chủ kênh quyết các lệch cũ (cỡ chữ, 24 fps).
**gates.qa = passed** (điều kiện: nghe người ở mục 6 trước publish-ready; không ghi publish-ready).

## Hạ true peak 2026-12-08
Chạy lại đúng một lần `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py` trên mp4 (video copy, md5 luồng hình không đổi; lời đọc, hình, mốc không đổi). Đo lại: I = −14,0 LUFS, LRA 1,7 LU; true peak astats sau oversample 192 kHz = −2,273 dBTP, 384 kHz = −2,268 dBTP (ebur128 −2,3), đạt ≤ −1,5 với biên ≈ 0,77 dB. Video 80,83 s, 24 fps H.264, AAC 48 kHz. `subtitles_vi.srt` (exports và captions) và `poster.jpg` giữ nguyên (md5 trùng). gates.qa vẫn passed; còn nợ người nghe VO.
