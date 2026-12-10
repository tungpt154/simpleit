# QA — IT-16 "Mutex và Semaphore khác nhau?" (QA độc lập, 2026-12-08)

Bản kiểm: `exports/it16-mutex-va-semaphore-khac-nhau.vi.mp4` (microgame, Lemo-Opuscar). Kiểm trên chính mp4: 70 frame mỗi 1 s (1080×1920), crop độ phân giải đầy đủ ở các beat, 30 frame quanh các chuyển cảnh, đo mực bằng mặt nạ màu.
**Kết quả: FAILED** (2 major, 7 minor, 0 blocker). Không sửa video/script; chỉ báo lỗi.
**Tôi không nghe được âm thanh.** Mọi kết luận về giọng đọc dựa trên `vo.json`/`words.json` (ASR) và đo kỹ thuật; cần người nghe (xem mục Âm thanh).

## Lỗi
| # | Mức | Thời điểm | Mô tả (số đo) |
|---|---|---|---|
| M1 | **major** | 9,0–16,4 s (nhịp 2, bản vẽ) | Cụm hình chính lệch trái: ink trắng (3 luồng + ô vùng găng) x=209–655, tâm **432,5** (cần 540 ±1; lệch −107 px). Luồng ngoài cùng cách mép trong màn hình (x≈204) khoảng **5 px**, gần như dính mép. Lúc luồng vào ô, tâm 467,5. Storyboard không ghi lệch có chủ ý. Chữ tiêu đề trong TV ("Mutex = loại trừ tương hỗ") thì đúng tâm 540, nên cụm hình lệch so với chữ ngay trên nó. |
| M2 | **major** | ~41,5–43,0 s (nhịp 6, kết quả) | Dòng `peak concurrent = 3` + dấu ✓ lệch phải: chữ x=333–745, ✓ x=772–848, cả cụm tâm **≈590** (+50 px). Cùng loại dòng ở nhịp 4 (`counter = 400000`) đo đúng **540,0**, nên nhịp 6 không nhất quán. Vòng ✓ cách viền trong dưới của TV chỉ ~10 px (gần dính). Kèm: hàng luồng chờ trôi sang phải khi các luồng vào máy in (nhóm 5 luồng ở 40 s có tâm ≈ 600–630, lệch +60…+90 px), không ghi trong storyboard. |
| m1 | minor | 9,0–16,4 s | Các khoảng hở thật: luồng cách mép TV ~5 px (gộp trong M1). |
| m2 | minor | 38–43 s | Luồng đang đi lên máy in cách đáy ô máy in ~10 px (producer báo 5 cặp hở <12 px ở nhịp 6; khớp). Không chồng. |
| m3 | minor | 3,0–7,3 s (hook) | Ba ô vàng "máy in" sát nhau (~10 px) và ô phải cách viền panel ~8 px. Không chồng, nhưng chật. |
| m4 | minor | 52–54,5 s (nhịp 8) | Thẻ phải chỉ ghi "thường không", chưa có chủ thể "Python Lock / semaphore:" (hiện từ ~55 s). Ngữ cảnh đủ hiểu nhờ VO "thường nó không có chủ sở hữu", nhưng chữ đứng một mình mơ hồ. Không có dấu "=" (đạt gate). |
| m5 | minor | phụ đề 11–12, 20–21 | Ngắt cụm giữa thuật ngữ/cụm nghĩa: "hành vi không xác / định, hoặc báo lỗi" (20,34–23,74) và "số luồng / dùng cùng lúc" (37,98–43,12). |
| m6 | minor | phụ đề 6, 11, 16, 18 | Cụm ngắn: 1,46 s (cụm 6), 1,48 s (11, 18), 1,52 s (16). Đủ đọc 3–5 từ nhưng dưới ngưỡng 1,6 s. Cụm 31 dài **31 ký tự** (>30, 62,94–66,16), vẫn vừa thẻ. Cụm bắt đầu sớm hơn giọng 0,12 s (nhịp 1–2), 0,30 s (cụm 5), 0,26 s (cụm 25). |
| m7 | minor | 7–43 s | Cờ "Ví dụ giả định" hiện ở 0–9 s và 24–43 s; tắt ở nhịp 2, 3, 7, 8, 9 (đúng treatment: đó là sự thật/tài liệu). Đã khớp gate nhưng bài học QA cũ yêu cầu hiện suốt phần ví dụ; nhịp 5 (bộ đếm 3 máy in) vẫn có cờ. Chỉ ghi nhận, không phải lỗi. |

## Nội dung
- [x] Chữ/code/số khớp script/fact-check: tiêu đề, `Python 3`, code nhịp 4 (10 dòng, khớp `lock_counter.py`), 3 dòng `semaphore_limit.py`, `counter = 400000`, `peak concurrent = 3` (không còn "ky vong"/"toi da").
- [x] Gate: chỉ "5 ô" (không `Semaphore(5)`); thẻ "Python Lock / semaphore: thường không" không có "="; không "NORMAL = lỗi"; chỉ "Python 3".
- [x] Cờ giả định phòng họp/3 máy in: có ở hook, nhịp 4–6 (xem m7); VO nói "giả định".
- [x] Hedge ("thường", "tuỳ loại", "tuỳ thư viện") còn trên hình và lời.
- [x] Phụ đề khớp văn bản VO (32 cụm; `captions/` = `exports/` giống hệt). Số bằng chữ số. Thuật ngữ đúng chính tả. SRT cụm 32 (outro) không hiện trên hình (thẻ outro thay thế), chấp nhận.
- [x] Không PII/credential ở frame nào (nền hoạt hoạ, không terminal thật).
- [ ] Mô tả: dòng TTS và "làng hư cấu" chưa kiểm được (chưa có `publish.md`; không áp dụng "làng hư cấu" cho tech-shorts). Việc của bước publish-prep.
- Nhãn opinion/experience: tập không có OPINION/EXPERIENCE (đúng script).

## Âm thanh (chỉ đo, không nghe)
- Loudness: **−14,1 LUFS** integrated, LRA 2,1 LU, true peak **−2,3 dBTP** (đạt ≤ −1,5), max_volume −2,3 dB, không clip.
- Nhạc lấn lời: không xác định được nếu không nghe; ghi cho người nghe.
- **Người nghe cần xác nhận** (ASR chỉ sơ bộ): "mutex" (ASR nhịp 3 nghe "mô tích"/"mưu text"), "POSIX" (ASR nghe "failxex"/"failsex" ở 17,3–18,2 s, đây là rủi ro lớn nhất), "with lock" (ASR nghe "QuickLog"/"quiz log", 26 s), "a-quire" (nghe "acquire"? ASR ra "Acquire", ổn), "N" (nhịp 9, ASR "nờ"; cần nghe là chữ cái "en"), "Python", "database server", "semaphore", "release", "lock"; số đọc chữ ("bốn trăm nghìn", "ba máy in", "tám luồng"); ngắt nhịp ở ba chỗ lặng 26,41–26,90, 48,92–49,46, 58,32–58,80. `pronunciation.tsv` mọi dòng còn `ear?`. Producer chưa chạy lại align sau cùng: các lệch cue 0,12–0,3 s ở m6 chưa được hiệu chỉnh.

## Kỹ thuật (ffprobe/ffmpeg)
- 1080×1920, yuv420p, H.264 + AAC 48 kHz stereo, **24 fps** (đúng quy ước Lemo trong docs/04; chưa xác nhận từng nền tảng), 70,167 s video / 70,2 s audio (đúng 70,2 s producer báo; VO 69,0 s, mục tiêu tổng ≤ 88 s đạt).
- Nhấp nháy: chênh độ sáng trung bình giữa hai frame liền nhau tối đa 12/255; không flash mạnh.
- Poster 1080×1920 đúng frame hook.

## Khả năng xem / bố cục (đo mực trên mp4, tâm kỳ vọng 540 ±1)
| Phần tử | Kết quả |
|---|---|
| Tiêu đề (2 dòng, y 254–369) | 539–540 ở mọi frame đo (x 244–835) |
| Phụ đề (thẻ kem, đáy y=1433 ≤1440) | 540,0 ở 15 frame đo; x 220–859 trong 180–900 |
| Cờ "Ví dụ giả định" | 540,0 (x 432–647) |
| Từ lệnh (burst) | tâm 540 (đo cạnh trắng/burst; mặt nạ đỏ trượt vài frame nhịp 2–3 do sắc độ, kiểm bằng mắt crop: đúng tâm) |
| Khung TV (viền ngoài x 176–902) | 539,5; màn hình trong 204–875 = 539,5. Phần tô tím đo 536,5 (lệch 3,5 px do bóng cứng đúng như producer báo): chấp nhận, minor về style |
| Hook (0–9 s): hai panel 204–875, nhãn 1 chỗ/3 chỗ | 540,0; đủ thông tin từ frame 0, đoán được khi tắt tiếng |
| Nhịp 4 code + `counter = 400000` | 540,0 (code 322–733, 528 vì thụt lề tự nhiên) |
| Nhịp 5 | đối xứng; thẻ vàng/số đếm ở giữa |
| Nhịp 7, 8, 9 (thẻ) | 540,0 (thẻ 227–852; 223–856) |
| Outro: thẻ "Follow kênh…" và nhãn "Giọng đọc tạo bằng TTS (AI)" | 540,0 / 540,0; nhãn y 1249–1284 (dưới 1440, nằm trên vùng UI nền tảng ≥1470, OK) |
| Nhịp 2 (cụm hình) | **432,5: lỗi M1** |
| Nhịp 6 (dòng kết quả, hàng chờ) | **≈590, trôi phải: lỗi M2** |

- Chữ trong safe zone x 180–900, y 250–1470: đạt (viền ngoài TV lấn 4 px ở x=176; nét viền, không chữ). Không chip/nhãn nào ở y 1430–1465 ngoài thẻ phụ đề (đáy 1433).
- Cỡ chữ: phụ đề 40 px, code 30 px (thấp hơn 34–36 px của docs/04; mục mở chờ chủ kênh, treatment đã ghi), nhãn nhỏ nhất 30 px; nội dung đọc được ở crop 1:1, nhưng mã 30 px nhỏ trên điện thoại.
- Chồng nhau: không thấy chữ/hình đè nhau ở các frame 1 s và 0,5 s đã xem (nhịp 6 xem từng 0,5 s); chỉ có các khoảng hở hẹp ở m1–m3.
- Hook 3 s đầu: đạt (tiêu đề, cờ, từ lệnh, hai vế 1 chỗ → mutex / 3 chỗ → semaphore hiện trọn).

## Quyết định
`gates.qa: failed`. Cần sửa M1 (căn cụm hình nhịp 2 về tâm 540, cách mép ≥ ~20 px) và M2 (căn cụm `peak concurrent = 3` + ✓ về 540, lùi ✓ khỏi viền; neo hàng chờ nhịp 6 đối xứng hoặc ghi lệch có chủ ý trong storyboard), rồi dựng lại và QA delta (đo lại nhịp 2 và 6, xem lại nhịp 9). Sau đó cần người nghe danh sách thuật ngữ ở trên (đặc biệt POSIX và with lock) trước publish-ready. Không đặt stage publish-ready.

## Sửa sau QA lần 1 (producer, 2026-12-08) — chưa qua QA độc lập; `gates.qa` giữ `failed` chờ QA chạy lại
Dựng lại bằng `sh video/build.sh` (không đổi lời đọc, không render lại giọng, không chạy lại Whisper). `loudnorm.py` chạy một lần ở cuối build (`LOUDNORM_TP` −2,5): −14,1 LUFS, LRA 2,1 LU, true peak **−2,3 dBTP** (≤ −1,5). mp4 1080×1920, H.264/AAC, 24 fps, 70,167 s; `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (cmp giống hệt). Số đo dưới đây lấy **trên mp4 xuất ra** (ffmpeg → PNG 1080×1920, mặt nạ màu), không từ mã vẽ.

| # | Cách sửa | Số đo trên mp4 sau sửa |
|---|---|---|
| M1 | Nhịp 2: B chờ bên trái cửa, C chờ bên phải phòng (đối xứng quanh phòng; tổng x hai luồng bù lệch mực của mũ). Phòng + A ở giữa trục | Cụm hình (ink trắng, y 760–925), 9,5–16,0 s mỗi 0,5 s: x 239–840, **tâm 539,0–539,5** (trước 432,5). Luồng ngoài cùng cách mép trong màn hình (204/875) **35 px** (trước ~5). Khi các luồng tiến vào: 282–797 … 291–787, tâm 539,0–539,5. Chữ tiêu đề trong TV 315–764, tâm 539,5 |
| M2 | Nhịp 6: dòng `peak concurrent = 3` đứng giữa, **hai dấu ✓ hai bên** (đối xứng), thu nhỏ 0,8×, nâng lên; hàng chờ tính vị trí theo số luồng còn lại để luôn quanh x=540 (không trôi phải) | Dòng + 2 ✓ (42,25–42,75 s): x 248–831, **tâm 539,5** (trước ≈590). ✓ cao 1128–1179, đáy màn hình trong 1206 → cách **~27 px** (trước ~10). Hàng chờ (y 1020–1100, mỗi 0,25 s): 539,0–539,5 ở trạng thái đứng; **ngoại lệ ngắn**: khi một luồng vừa rời hàng, các luồng còn lại dồn về giữa trong ~0,3 s và lúc đó lệch tạm +11…+34 px (đo thấy ở 39,25; 39,75; 40,25; 41,25; 42,0 s) |
| tương tự (nhịp 4) | `counter = 400000` có một ✓ bên phải (cụm lệch, ✓ chạm đáy màn hình) → hai ✓ hai bên, 0,8× | Chữ 346–733 tâm 539,5; hai ✓ (29,7 s) x 256–817 (tâm ≈537, mặt nạ màu trên nền tối nên ±3). Đáy ✓ ~1195 so với đáy màn hình 1206 (cách ~11–13 px: ghi nhận) |
| m4 | Nhịp 8: nhãn chủ thể "Python Lock / semaphore:" hiện cùng nhịp với "thường không" (t0 = mốc "thường" − 0,15 s), không đứng lẻ | Mẫu mỗi 0,1 s: ba dòng của thẻ phải hiện trọn trong 53,0–53,2 s (~0,2 s), từ 53,2 s đủ 3 dòng; không có "=". Hai thẻ x 227–852, tâm 539,5 |
| m5 | Phụ đề ngắt theo cụm: "hành vi không xác định," / "hoặc báo lỗi, tuỳ loại."; "số luồng dùng cùng lúc" nguyên cụm; GLUE thêm "xác định", "số luồng", "dùng cùng lúc", "thư viện", "hoặc báo lỗi" | SRT mới 33 cụm (có outro) |
| m6 | Cụm 31 tách đôi ("Chủ sở hữu có hay không thì / đọc tài liệu" + "thư viện bạn dùng.") nên mọi dòng ≤ 30 ký tự; ngưỡng ≥ 1,5 s; cụm đầu nhịp không còn hiện sớm hơn lời quá 0,12 s (trước 0,30 s ở nhịp 2, 0,26 s ở nhịp 8); vài cụm đổi lead để cụm trước đủ ≥ 1,5 s | `prepare.py`: cụm ngắn nhất **1,52 s**; dòng dài nhất ≤ 30. Mốc theo Whisper medium cũ (chưa chạy lại align; mốc Whisper có nhiễu, ví dụ nhịp 9 "Tóm" 58,22 trước khi giọng nói 58,80) |
| m1, m2, m3 | m1 gộp trong M1. m2: `check_layout` vẫn 6 cặp gần 9–12 px, đều thoáng qua (≤ 0,1 s, luồng đi ngang); m3: ô hook chật chưa đổi | `check_layout`: **0 chồng, 0 ra ngoài**; `check_center`: mọi nhóm lệch 0,00 px |
| m7 | Chỉ ghi nhận (đã nêu ở trên) | — |

Frame đã xem ở độ phân giải đủ lớn (crop 1:1): nhịp 2 ở 12,5; 15,5 s; nhịp 4 ở 29,3 và 29,9 s; nhịp 6 ở 40,0; 42,5 s; nhịp 8 ở 53,0; 55,0 s. Chưa xem lại: hook, nhịp 1, 3, 5, 7, 9, 10 (không đổi mã), poster dựng lại từ cùng khung hook. Chữ mới trên hình cần delta fact-check: **không có chữ mới** (chỉ đổi vị trí/thời điểm hiện; dấu ✓ thêm một bản đối xứng, chữ ở thẻ nhịp 8 giữ nguyên chuỗi).
Rủi ro còn lại: (1) hàng chờ nhịp 6 lệch tạm khi luồng rời hàng; (2) hai ✓ đối xứng là lựa chọn thiết kế, QA/chủ kênh cân nhắc; (3) ✓ nhịp 4 cách đáy màn hình ~12 px; (4) cột nghe (POSIX, with lock...) vẫn chờ người nghe; (5) mốc phụ đề chưa chạy lại Whisper.

## QA lần 2 (kiểm lại sau sửa, QA độc lập, 2026-12-08)
Bản kiểm: cùng mp4 đã dựng lại (1080×1920, H.264/AAC 48 kHz, 24 fps, 70,167 s video / 70,2 s audio). Đo trên chính mp4: 281 frame mỗi 0,25 s toàn phim, 96 frame mỗi 1/24 s ở 39–43 s, frame 8–10 fps ở nhịp 4 và nhịp 8, crop độ phân giải đầy đủ. **Kết quả: PASSED** (0 major, 0 blocker, 3 minor mới). **Tôi không nghe được âm thanh**; giọng đọc vẫn cần người nghe.

### Kiểm lại hai lỗi major
| # | Kết quả | Số đo |
|---|---|---|
| M1 nhịp 2 | **Đã sửa** | Ink trắng cụm hình (3 luồng + ô vùng găng + nhãn "Vùng găng (critical section)") 9,25–16,0 s mỗi 0,25 s: tâm **539,5** ở mọi mẫu (x 239–840 lúc đứng, 269–810 → 280–799 lúc vào ô, nhãn gõ xong 280–799). Luồng ngoài cách mép trong màn hình (204/875) **35 px**. B trái cửa, C phải phòng, đối xứng. |
| M2 nhịp 6 | **Đã sửa** | Dòng `peak concurrent = 3` + 2 ✓ (42,25–42,75 s): x 248–830, tâm **539–539,5**; đáy vòng ✓ y 1184, đáy màn hình trong ~1206 → cách ~**22 px** (trước ~10). 3 máy in (slot x 339–741) tâm 540; hàng 3 luồng cuối 451–625. |

Hàng luồng chờ nhịp 6 (mẫu 1/24 s, mặt nạ thân màu xanh, trạng thái đứng đo 538, tức tâm 540 trừ lệch mặt nạ ~2 px): 5 lần một luồng rời hàng (39,12; 39,67; 40,21; 41,17; 41,92 s), mỗi lần các luồng còn lại dịch về giữa bằng easing, lệch cực đại **+35 px ở frame đầu** (573 so 538), giảm +32, +24, +11, +3 rồi về 0 trong ≈0,2 s (5 frame). Trạng thái đứng luôn đối xứng quanh 540, không trôi phải. **Quyết định: minor (m8), không phải major**: đây là chuyển động ngắn có chủ ý (luồng đi lên máy in, hàng khép lại), đã hội tụ về tâm 540 trong 0,2 s, không chồng/chạm hình nào, khác hẳn lỗi lần 1 (bố cục đứng yên lệch +50…+90 px suốt ~2 s). Đề xuất (không bắt buộc): ghi một dòng "hàng chờ tự khép về giữa khi một luồng rời hàng" vào storyboard nhịp 6 để khớp luật 10 (lệch có chủ ý phải được ghi).

### Các mục producer nêu
- Nhịp 4 (29,5–29,9 s): hai ✓ đối xứng, tâm **539,5** (x 271–808 lúc pop 262–817), `counter = 400000` tâm 540, ✓ cao tối đa y 1192 lúc pop overshoot, về 1175–1184; màn hình trong đáy ~1195. Hai ✓ cùng nghĩa "đúng", không dễ hiểu nhầm (không có ✗ đối lập). Ghi **m9 (minor, style)**: ✓ đôi hơi thừa/đọc như "hai kết quả"; chỉ là lựa chọn thiết kế.
- Nhịp 8 (52–55 s): nhãn "Python Lock / semaphore:" hiện cùng nhịp với "thường không" (lúc gõ chữ 53,1 s hiện "thườr" rồi đủ 3 dòng từ ~53,2 s), không có "=". Đạt. Thẻ trái "Mutex POSIX: có chủ sở hữu" gõ chậm hơn thẻ phải ~0,1 s (tạm thời), không ảnh hưởng. Hai thẻ tâm 539,5.
- Phụ đề: 33 cụm, ngắn nhất **1,52 s**, mọi dòng ≤ **30** ký tự, văn bản ghép từ SRT **giống hệt** `video/words.json` (so từng từ, True); `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt`. Không còn ngắt giữa "xác định"/"số luồng dùng cùng lúc" (m5 đã sửa). Cụm bắt đầu sớm hơn từ đầu tiên ≤ 0,12 s (m6 đã sửa); mốc từ lấy từ Whisper cũ, chưa chạy lại.
- Loudness mp4: **−14,1 LUFS**, LRA 2,1 LU, true peak **−2,3 dBTP** (≤ −1,5), max_volume −2,3 dB, không chồng loudnorm; audio 70,2 s.

### Hồi quy toàn phim (đo 281 frame)
- Tiêu đề (y 245–380): tâm 539,5 ở **mọi** frame. Cờ "Ví dụ giả định": tâm 539,5; hiện **0–8,75 s và 23,75–43,0 s** (giữ nguyên lần 1, xem m7). Thẻ phụ đề: tâm 539–540 (lệch tối đa 1 px), đáy y **1433**, x 206–873 (trong 180–900); vắng ở 66,25–70 s (outro dùng thẻ riêng). Outro: thẻ "Follow kênh…" và nhãn "Giọng đọc tạo bằng TTS (AI)" tâm 540 ở 66,5/68/69,75 s; kết thúc bằng hiệu ứng tắt CRT có vạch trắng chạy ngang thẻ (có chủ ý, thoáng qua). Hook 0–3,5 s: tiêu đề, cờ, "CHỌN CÔNG CỤ!", hai khối 1 chỗ → mutex / 3 chỗ → semaphore hiện trọn từ frame 0, hiểu được khi tắt tiếng.
- Chữ trên hình: "5 ô" (nhịp 7) không có `Semaphore(5)`; không "NORMAL = lỗi"; "Python 3"; `counter = 400000`; `peak concurrent = 3`; không "ky vong"/"toi da"; code nhịp 6 đúng `sem = threading.Semaphore(3)`, `def use_printer(i):`, `with sem:`. Nhịp 9 có "Chủ sở hữu: xem tài liệu thư viện" (hedge giữ nguyên).
- Nhịp 1, 3, 5, 7, 9, 10 xem lại ở 0,5–3 s/mốc, không thấy chữ/hình chồng nhau; frame đang gõ chữ (typewriter) hiện chữ dở ở 12 s ("section)"), 34,5 s ("Đếm ="), 46 s ("giới hạ"), 53,1 s ("thườr"): chuyển động có chủ ý, không phải lỗi. Chữ nhỏ nhất vẫn ≥ 30 px (như lần 1). Nhấp nháy: không flash mạnh (nền tia xoay chậm).
- Độ dài 70,17 s (≤ 88 s). Không PII/credential ở frame nào.

### Lỗi minor mới / còn lại
| # | Mức | Thời điểm | Mô tả |
|---|---|---|---|
| m8 | minor | 39,1–42,2 s | Hàng chờ nhịp 6 lệch tạm +35 px (≈0,2 s, 5 lần) khi một luồng rời hàng; xem phân tích trên. Nên ghi vào storyboard. |
| m9 | minor | 29,5–29,9 s | Hai ✓ đối xứng ở nhịp 4 hơi thừa; chỉ là lựa chọn thiết kế. |
| m10 | minor | 57–58 s (nhịp 9 đầu) | Hai thẻ dồn lên trên, nửa dưới TV trống (đọc ở frame 57 s); không ảnh hưởng nội dung. |
| còn lại | minor | — | m3 (ô máy in hook chật), m7 (cờ giả định tắt ở nhịp 2, 3, 7, 8, 9 theo treatment) và 6 cặp hở ~9–12 px thoáng qua ở nhịp 6: không đổi. |

### Cần người nghe trước publish-ready (QA không nghe được)
POSIX (ASR nghe "failxex"/"failsex" ở ~17,3–18,2 s, rủi ro lớn nhất), "with lock" (ASR "QuickLog"/"quiz log" ~26 s), "a-quire"/acquire, "mutex", "semaphore", "N" (chữ cái "en"), "Python", "database server", "release", "lock", số đọc chữ ("bốn trăm nghìn", "ba máy in", "tám luồng"), ba chỗ ngắt nhịp ~26,4–26,9 s, ~48,9–49,5 s, ~58,3–58,8 s; nhạc nền có lấn lời không. `pronunciation.tsv` mọi dòng còn `ear?`. Mô tả (dòng TTS) chờ publish-prep.

### Quyết định lần 2
`gates.qa: passed` (không còn major; M1, M2 đã sửa, đo trên mp4). Điều kiện kèm theo: người nghe duyệt danh sách thuật ngữ trên; cân nhắc ghi m8 vào storyboard. Không đặt stage publish-ready.
