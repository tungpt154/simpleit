# QA — IT-23 Reverse Proxy là gì? (2026-111-it23-reverse-proxy-la-gi)

- **Ngày QA:** 2026-12-08 · **Bản QA:** `exports/it23-reverse-proxy-la-gi.vi.mp4` (QA độc lập, tự đo trên mp4; không dùng số của producer)
- **Kết luận:** **FAILED** — 0 blocker, **3 major**, 6 minor, và nhiều mục chưa nghe (người phải nghe). `gates.qa = failed`.
- Phương pháp: trích 147 frame (mỗi 0,5 s) + frame 8 fps cho 48–56,5 s, đo hộp mực (ink bbox) bằng numpy trong vùng tấm (x195–885, y430–1230), vùng phụ đề, vùng cờ; xem frame đầy đủ/crop phóng to; ffprobe/loudnorm/astats; so với `video/words.json`, `events.json`, `vo.json`. Tôi không nghe được audio: mọi mục phát âm ghi "chưa nghe".

## 1. Kỹ thuật

| Mục | Đo | Kết quả |
|---|---|---|
| Kích thước / codec | 1080×1920, H.264 yuv420p + AAC 48 kHz stereo | đạt |
| FPS | 24 (chuẩn Lemo, `docs/04` dòng 12: chưa xác nhận với từng nền tảng) | chấp nhận có ghi chú |
| Thời lượng | video 73,375 s, audio 73,43 s (mục tiêu ~73,4) | đạt |
| Loudness | −14,1 LUFS, LRA 2,0 LU | đạt (−14 ±1) |
| True peak | −2,2 dBTP (loudnorm), sample peak −2,2 dB (astats, oversample 192 kHz) | đạt (≤ −1,5) |
| Nhạc vs lời | stem nhạc ≈ −38 dB, VO ≈ −22 dB (≈16 dB dưới lời) | đạt |
| Khoảng lặng 47,5–48,22 s | RMS −52,7 dB tại 47,75–48,0 s; lời "Nhưng" vào ~48,2 s | đạt, đúng thiết kế |
| Nhạc tắt từ 502 → "Theo mình" | stem nhạc −180 dB (tắt hẳn) khoảng 57,9–59,9 s; vào lại nhẹ ~60,0 s (lời "theo" 60,3 s) | đạt |
| Cuối | 72,0–73,4 s yên lặng (−52 dB) | đạt |
| `exports/subtitles_vi.srt` = `captions/subtitles_vi.srt` | `cmp` giống nhau | đạt |
| `exports/poster.jpg` | 1080×1920; khớp frame t=5,0 s (sai khác trung bình 2,7/255 do JPEG); có cờ, người → cổng → A/B, phụ đề | đạt |

## 2. Căn giữa x=540 (đo ink bbox)

Phụ đề (chữ trắng) 147/147 mẫu: tâm 539,0–540,0 (đạt ±1). Cờ giả định: 539,5 ở mọi nhịp có cờ. Tiêu đề "REVERSE PROXY", "CÔNG DỤNG THƯỜNG GẶP", thẻ outro (chữ 210–870 → 540): đạt.

| Nhịp / khoảng thời gian | Cụm chính (ink) | Tâm | Đánh giá |
|---|---|---|---|
| 1 (0–8,8 s) | 211–868 | 539,5 | đạt; hai cột chữ dưới A/B: "GET /app/home?x=1" 210–521, "GET /api/users" 614–870, mép ngoài đối xứng như storyboard đã ghi (cột chữ A lệch ~13 px sang phải so với hộp A, B ~14 px: ghi nhận, có chủ ý) |
| 2 (9,5–16,5 s) | 247–832 | 539,5 | đạt |
| **3 (17,0–24,0 s, ~7 s)** | 262–843 | **552,5 (+12,5 px)** | **lệch, xem M3** |
| 4 (24,5–32 s) | 242–837 | 539,5 | đạt |
| 5 (33–40 s) | 241–838 | 539,5 (tạm 525/522 tại 33,5 và 37,0 s do ô công dụng đang sáng/phóng, ≤0,5 s) | đạt, minor transient |
| 6 (41–47,9 s) | 351–728 → 282–797 | 539,5 | đạt |
| 7 (48,4–51,1 s) | person+gate: 357–734 (ink); vòng tròn nền 315–765 đối xứng 540 | 545,5 (ink), tâm vòng 540 | minor (icon không đối xứng ink) |
| 7 (51,75–52,6 s, ~0,9 s) | chip 203 một mình 272–540 + cổng | 535,0 | minor (đang dựng, chip 127 chưa hiện) |
| 7 (52,75–52,9 s) | pop chip 127 | 543,5–545,5 (overshoot ≤0,25 s) | minor transient |
| 7 (53,1–55,9 s) | chip 272–808, panel đủ | 539,0 (chip 203 + 127: 272–808 = 540,0) | đạt |
| 8 (56,5–63,7 s) | 247–832 → 201–878 | 539,5 | đạt |
| 9 (64,5–68,5 s) | 247–832 | 539,5 | đạt (nhưng xem M2 chồng hình) |
| Outro (69–73 s) | thẻ 180–900; chữ 210–870 | 540 | đạt (số 545,5 do hình nền, không phải cụm) |

Số producer: 531,5 px (49 s) và 543 px (53 s) cho nhịp 7 không tái hiện: 49 s thực đo 545,5 (ink person+gate, tâm vòng đúng 540); 53 s thực đo 539–540,5. Cụm cuối nhịp 7 (53,1–55,9 s) căn giữa tốt. Hai trạng thái dựng (51,75–52,6 s và 52,75–52,9 s) lệch 4–5 px; xếp minor.

Chuyển cảnh lưới (0,7 s tại 8,8 / 16,5 / 23,9 / 32,1 / 40,2 / 47,9 / 55,9 / 63,7 / 68,5 s): hàng trượt ngang, chữ/pictogram tạm ra ngoài vùng an toàn và chồng nhau giữa hai cảnh; storyboard cho phép, không có chữ gõ dở, không flicker mạnh (xem frame 16,9 s và 48,0 s). Chấp nhận. Thẻ phụ đề bị che/ẩn một phần ở 24,0 / 48,0 / 56,0 s (trong chuyển cảnh), chấp nhận.

## 3. Lỗi hình / bố cục

### MAJOR
- **M1. Nhịp 8, thẻ "Theo mình" (~60,2–63,7 s, ~3,5 s):** viền đứt vàng của thẻ chạm cạnh dưới của tấm (khe < 5 px, nằm trong góc bo của tấm) và dòng chữ cuối "= điểm đơn lẻ có thể hỏng" chạm viền đứt dưới (dấu "ể", "ỏ", chân "g" sát/đè đường viền). Crop 63,2 s xác nhận. Chồng/chạm rõ giữa chữ–khung–tấm. Đề xuất: nâng thẻ lên/bớt khoảng giữa "502:" và thẻ, hoặc cho thẻ padding dưới ≥ 24 px và khoảng đệm ≥ 16 px tới mép tấm.
- **M2. Nhịp 9 (64,5–68,5 s, ~4 s):** chân người bị vòng cổng (hình tròn) đè lên, đầu mũi tên nằm đè lên đỉnh vòm cổng, thanh nối ngang cắt qua đáy vòng tròn cổng; viên request vàng chồng lên thanh nối (67,5–68,3 s). Crop 66,0 và 68,3 s xác nhận. Đề xuất: tăng khoảng cách người–cổng–thanh nối ≥ 24 px, mũi tên dừng trước mép vòng.
- **M3. Nhịp 3 (17,0–24,0 s, ~7 s):** hai sơ đồ nhỏ (FORWARD/REVERSE) lệch phải 12,5 px (ink 262–843, tâm 552,5; lề trái từ ô trong 57 px so với lề phải 32 px). Không ghi trong storyboard. Vi phạm luật 10 (±1 px, trường hợp lệch phải ghi). Đề xuất: dịch cụm sơ đồ −12,5 px (hoặc co lại để tâm ink = 540).

### MINOR
- m1. Nhịp 4 (24,5–32 s): đầu mũi tên người → cổng và thanh nối chạm mép vòng tròn cổng (tiếp xúc, không đè chữ).
- m2. Nhịp 7 (51,75–52,6 s ≈ 0,9 s): chip 203.0.113.9 đứng một mình ở trái, ink lệch −5 px (535); các trạng thái dựng 48,4–51,1 s ink 545,5 (do icon). Chấp nhận nếu coi là beat dựng.
- m3. Nhịp 2 (khoảng 15 s): mũi tên người → cổng lệch trái so với trục (x≈516 so với 540) khi viên response chạy; xem lại nếu có sửa m1/M3.
- m4. Nhịp 5 (33–40 s): ô được chọn phóng/sáng hơi tràn ô thường (199–530 so với 205–525); lệch tâm tạm 525/522 tại 33,5 và 37,0 s.
- m5. Phụ đề ngắt giữa từ ghép: "giao / diện" (4,7 s), "kết / nối" (40,6 s); nên ngắt trước cụm từ.
- m6. Nhịp 1, 0–8,8 s: viên request vàng đè lên viền trên ô "?" lúc ~1,5 s (frame 0004): thấy cả ở t≈1,5 s dù lời chưa nói tới (có thể là animation idle): kiểm tra ý đồ.

## 4. Đối chiếu nội dung

- **Chữ trên hình khớp bảng storyboard và fact-check:** đạt. Chuỗi gốc `cache`, `forward proxy`, `X-Forwarded-For` (không "cash"); 502 bằng chữ số; `GET /app/home?x=1`, `/home?x=1`, `GET /api/users`, `/users`, `203.0.113.9`, `127.0.0.1` đúng `research/code/output.txt` dòng 1–3, 5. Chuỗi output (`XFF gia`, `backend B tat`) không hiện nguyên văn (storyboard chỉ dùng dạng nhãn có dấu "backend B tắt → demo trả"), chấp nhận.
- **Nhịp 7:** `127.0.0.1` viền xanh = "phần proxy nối"; `203.0.113.9` viền cảnh báo = phần client gửi; hình không vẽ 127.0.0.1 là "địa chỉ của chính proxy" (mũi tên xanh từ cổng lên chip: có thể bị hiểu là proxy tự thêm địa chỉ của nó; fact-check C11 nói đó là bên vừa kết nối tới proxy, ở demo là localhost). Đề xuất (minor, nội dung): thêm nhãn nhỏ "bên vừa kết nối" hoặc nối mũi tên xanh từ icon người. Không chặn gate. Nhịp 6 "127.0.0.1 (proxy)" + "địa chỉ trong demo: localhost" khớp script đã pass.
- **Nhãn OPINION:** "Theo mình" (chip vàng, viền đứt) tách khỏi FACT, lời đọc "theo mình" ở 60,3 s; đạt. Không có "nhanh hơn", không tên sản phẩm. "có thể" giữ nguyên ở nhịp 3.
- **Ví dụ giả định:** VO câu đầu nói "Ví dụ giả định". Cờ "Ví dụ giả định · minh hoạ, không phải production · Python 3.9.6" hiện ở nhịp 1, 2, 4, 6, 7, 8; ẩn ở 3, 5, 9 và outro. **Đánh giá:** chấp nhận, vì 3/5/9 là nội dung khái niệm chung (forward vs reverse, công dụng thường gặp, tóm tắt), sơ đồ A/B ở nhịp 3 chỉ minh hoạ; nhưng nhịp 3 còn dùng hộp A/B giống demo nên có thể bật cờ ở 3 để an toàn (đề xuất, không bắt buộc).
- **Hook 3 s đầu:** frame 0 đủ thông tin (người → "?" → A/B, ba dòng dưới mỗi hộp, cờ, phụ đề); tắt tiếng vẫn hiểu. Đạt.
- **Không có chip mã tập;** nhãn TTS "Giọng đọc tạo bằng TTS (AI)" hiện ở thẻ outro. Đạt.
- **assets/LICENSES.md:** font Inter Tight + JetBrains Mono (OFL), sample CC0 (VCSL/VSCO/FreePats), foley tổng hợp, hình tự vẽ, giọng Hải Đăng. Đủ. Chưa đối chiếu độc lập `CREDITS`.
- **PII/nhạy cảm:** không có chữ ngoài nội dung, không terminal/tab/PII; IP tài liệu 203.0.113.9 và 127.0.0.1. Đạt.

## 5. Phụ đề (SRT, 30 cue)

- ≤ 2 dòng, ≤ 30 ký tự/dòng: đạt (dòng dài nhất 27–30); mỗi cụm ≥ 1,5 s: đạt (ngắn nhất 1,50 s ở cue 19 "hoặc X-Forwarded-For," và cue 23). Chữ gốc cache/forward proxy/X-Forwarded-For; chữ số 502: đạt. Phụ đề trên hình khớp SRT (xem frame mỗi nhịp). Vùng phụ đề y1327–1417 (≤1440): đạt.
- Chữ ≥ 30 px: đạt (font nhỏ nhất 30 px, `film.js`). Vùng an toàn: tấm x180–900, chữ 195–885; chấm tiến độ y≈275, cờ y 304–394 (≥ 250): đạt. Nhãn quan trọng đứng yên ≥ 1,5 s: đạt (mẫu 0,5 s cho thấy nhãn ổn định).

## 6. Sự kiện hình vs mốc lời (words.json / events.json)

Chấp nhận ±0,1 s trên các mốc đo được: `warn` 51,19 s (lời "Client gửi" 50,96–51,5), chip 203 đầy đủ khoảng 52,0 s ("IP giả" 51,5–52,12), `click` 52,56 và chip 127 pop ~52,75–52,9 s ("Proxy chỉ nối thêm" 52,34–52,96): chậm ~0,3–0,4 s so với chữ "Proxy" nhưng khớp "nối thêm" (52,66–52,96); dòng xanh "chỉ tin IP do proxy tin cậy thêm" hiện ≤53,9 s ("Chỉ tin" 53,74); `thud`/502 tại 57,92–57,97 s (lời "502" 57,96 s); thẻ "Theo mình" pop 60,16 s (lời "theo" 60,3 s). Khớp.

## 7. Mục NGƯỜI PHẢI NGHE (QA chưa nghe)

Ghi `pronunciation.tsv`: mọi dòng `ear?`. Whisper (`words.json` "heard") nhận khác chữ gốc ở nhiều chỗ then chốt; đây là cảnh báo cần nghe kỹ, không phải kết luận:
- **backend B** nhịp 8: "heard" = "**Bài can bê** tắt thì demo **chả** 502" (backend B tắt; trả). Nghi đọc "B" hoặc "trả" sai.
- **app** nhịp 4: "heard" = "vào **add** tới backend A" (vào app).
- **cắt tiền tố** nhịp 4: "heard" = "**các tiên tố**".
- **IP do proxy** nhịp 7: "heard" = "**IPs of Proxy**".
- **forward proxy** nhịp 3: "heard" = "**Khắp** forward, proxy" (có dấu phẩy trong tts); nghe xem có đứt lạ.
- **cache** (tts "cash", cần nghe thành "cát-sờ"//kæʃ/ đúng), **X-Forwarded-For**, **client**, **backend A/B**, **502** ("năm không hai"), HTTPS/TLS, nhịp ngắt câu.

Phải có người nghe toàn bộ VO trước publish; nếu sai thì sửa `pronunciation.tsv` và render lại VO (có thể thành blocker).

## 8. Danh sách lỗi và đề xuất

| ID | Mức | Thời điểm | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | major | 60,2–63,7 s | Thẻ "Theo mình" chạm đáy tấm; chữ dòng cuối chạm viền | Tăng padding/đẩy thẻ lên |
| M2 | major | 64,5–68,5 s | Nhịp 9: người/cổng/mũi tên/thanh nối chồng | Tách khoảng cách, mũi tên dừng trước vòng |
| M3 | major | 17,0–24,0 s | Nhịp 3 cụm sơ đồ lệch +12,5 px (tâm 552,5), chưa ghi storyboard | Dịch −12,5 px |
| U1 | cần nghe | toàn phim | Chưa nghe VO, Whisper nghe sai nhiều từ (xem §7) | Người nghe |
| m1–m6 | minor | xem §3 | | Sửa kèm vòng sau |

Sau khi sửa M1–M3 và nghe VO, QA lại các nhịp 3, 8, 9 (đo tâm + xem frame đầy đủ) trước khi chuyển `passed`. Không sửa video/script trong lượt QA này.

---

# Sửa sau QA lần 1 (2026-12-08) — CHƯA qua QA độc lập lần 2

> Phần này do producer ghi sau khi sửa; **không phải kết luận QA**. `gates.qa` chuyển `failed → pending`, cần qa-reviewer độc lập kiểm lại và người nghe VO. Lời đọc không đổi (không chạy lại TTS; mọi mốc `K` trong `timeline.json` và thời lượng 73,375 s giữ nguyên, đã so sánh với bản trước). Build: `video/build.sh` (loudnorm chạy đúng một lần, `LOUDNORM_TP=-2.5`).

## Đã sửa
| ID | Sửa | Đo trên MP4 xuất ra |
|---|---|---|
| M1 nhịp 8 | Tấm kéo xuống y 1246 → 1284; thẻ "Theo mình" cao 146 → 166 px | chân chữ dòng cuối (y 1234) cách mép trong viền đứt (y ~1255) 21 px; viền đứt (y 1260) cách đáy tấm (y 1284) 24 px; tấm cách hộp phụ đề 2 dòng (y 1306) 22 px; thẻ vẫn tách khỏi phần FACT |
| M2 nhịp 9 | Dàn lại: người 776/hc 80, cổng yg 1000/hg 88, backend ys 1190; `ROUTES(..., dk)` cho mũi tên và thanh nối dừng ngoài vòng sáng (kể cả lúc phóng ×1,12) | peak phóng (64,9 s): đầu mũi tên y 916 → mép vòng y 928 = 12 px; đáy vòng y 1082 → thanh nối y 1094 = 12 px; không chạm chân người; đối xứng quanh 540 (A/B 247–833 → 540,0) |
| M3 nhịp 3 | Dời cụm sơ đồ −12,75 px (người, cổng, mũi tên, backend); thu gọn thẻ (cao 372) để bật cờ giả định ở nhịp 3 | 17,5–23,5 s (8 mẫu): ink 250–831 → **540,5** ở cả thẻ F và R (trước 552,5) |
| m1 nhịp 4 | Dàn lại (người 430, cổng 656/hg 96, A/B 854); mũi tên/thanh nối cách vòng sáng ≥ 12 px | 28,5 s: đầu mũi tên y 574 → vòng y 586 = 12 px; đáy vòng y 735 → thanh nối y 748 = 13 px; cụm 242–838 → 540,0 |
| m3 nhịp 2 | Hai làn vào/ra (x 516/564) vẽ mờ sẵn từ đầu cảnh | 10–16 s: 247–833 → 540,0 mọi mẫu (trước lệch khi chỉ có làn trái) |
| m4 nhịp 5 | Bỏ phóng ô được chọn (k=1) | 33,5–39,5 s: viền ô 204–876 → 540,0, không tràn |
| m5 phụ đề | `GLUE` thêm giao diện, kết nối, dữ liệu, địa chỉ, chứng chỉ, phù hợp, phổ biến; SRT mới; mọi cụm ≥ 1,50 s, ≤ 2 dòng × 30 | "giao diện," "kết nối" nằm trọn một dòng; mốc thời gian các cụm không đổi; `captions` = `exports` SRT; chữ phụ đề y ≤ 1418, tâm 539,5–540,0 |
| m6 nhịp 1 | Viên request ra từ đáy ô "?" (fade in), không còn đè viền ô | 1,5–2,5 s: không chồng |
| Nhịp 3 cờ | Bật cờ "Ví dụ giả định · minh hoạ, / không phải production · Python 3.9.6" ở nhịp 3 (chữ cũ) | cờ y 304–394, tấm bắt đầu y 412 |
| Nhịp 7 chú thích | Thêm "127.0.0.1: bên vừa kết nối tới proxy" / "(demo: localhost)" (chữ MỚI, ghi ở bảng storyboard); dời dòng 203.0.113.9 lên y 984, "chỉ tin IP…" y 1166; 127.0.0.1 màu xanh = viền chip 127 | 53–55 s: ink 271–810 → 540,0–540,5; hiện từ ~53,1 s (≥ 2,7 s); cách nhau ≥ 12 px |

## Kỹ thuật (đo lại sau build cuối)
- 1080×1920, H.264 + AAC, 24 fps, video 73,375 s / audio 73,43 s. Loudnorm đo lại: **−14,11 LUFS**, LRA 2,0, **true peak −2,21 dBTP** (≤ −1,5).
- `node video/tools/check-layout.mjs 0.1` (đã đăng ký thêm hộp vòng sáng của cổng ở nhịp 4 và 9): 668 khung, **0 lỗi**. Công cụ bỏ qua cặp "line ↔ pictogram" nên khe mũi tên/vòng được đo riêng bằng điểm ảnh (bảng trên).
- Frame đã xem to: nhịp 8 (63,0 s, crop thẻ), nhịp 9 (65,0 và 66,0 s), nhịp 4 (28,0 s), nhịp 7 (54,5 s), nhịp 3 (21,0 s, đầy đủ), nhịp 2 (14,0 s), nhịp 1 (1,5; 1,75; 2,0; 2,5 s), cộng đo ink bbox mọi nhịp ở 4 fps.

## Còn lại (không sửa)
- m2 nhịp 7: trạng thái dựng 48,4–51,1 s ink 546 (icon người hẹp hơn icon cổng; đĩa nền đối xứng 540) và 52–52,6 s chip 203 đứng một mình ink 536: giữ như QA đã xếp minor.
- Chuyển cảnh lưới: giữ như cũ.
- Phát âm chưa nghe (mục 7 phía trên) và chữ MỚI ở nhịp 7 chưa qua delta fact-check độc lập.

---

# QA lần 2 (2026-12-08, độc lập) — **PASSED về hình/kỹ thuật; còn mục người phải nghe**

- **Kết luận:** 0 blocker, **0 major**, 2 minor mới/còn lại. `gates.qa = passed` (giới hạn: chưa nghe audio, xem "Người phải nghe" bên dưới; không phải publish-ready). Bản QA: `exports/it23-reverse-proxy-la-gi.vi.mp4` (mtime 16:53), tự đo trên mp4 (147 frame mỗi 0,5 s + 72 frame 8 fps cho 47,5–56,5 s; ink bbox bằng numpy), không dùng số producer.

## Kỹ thuật (đo lại)
- 1080×1920, H.264, 24 fps (chuẩn Lemo như lần 1), AAC 48 kHz stereo; video 73,375 s, audio 73,43 s.
- loudnorm: **−14,1 LUFS**, LRA 2,0; true peak **−2,2 dBTP** (astats oversample 192 kHz: −2,21 dB) đạt (≤ −1,5).
- `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (`cmp` giống nhau).

## Các lỗi lần 1: kết quả
| ID | Kết quả đo/xem |
|---|---|
| M1 nhịp 8 | Đạt. Tấm xuống đáy y 1284, viền đứt y 1260 (khe 24 px), chân chữ cuối y ~1234 cách viền ~21 px; crop 63,0 s: không chạm. Tâm 539,5, thẻ 205–874. |
| M2 nhịp 9 | Đạt. 8 crop 64,4–68,6 s (4 fps): mũi tên, vòng cổng, thanh nối, chân người tách rõ, không đè; viên request đi trên thanh nối không đè vòng. Cụm 247–832 → 539,5; tiêu đề ở y 360–580, dòng "đứng trước backend," cách đầu người ~35 px. |
| M3 nhịp 3 | Đạt. 17,5–23,5 s (13 mẫu): hai sơ đồ 249–831 / 250–830 → **540,0** (±0,5); tiêu đề 325–754 và dòng chữ 339–739 → 539,5/539,0. Cờ giả định hiện đúng chữ ("Ví dụ giả định · minh hoạ, / không phải production · Python 3.9.6"), y 304–394, tấm bắt đầu y 412 (khe 18 px), không chồng. |
| m1 nhịp 4 | Đạt (crop 28,5 s): khe mũi tên–vòng và thanh nối–vòng thấy rõ, không chạm. Cụm 540 ±1 mọi mẫu 24,5–31,5 s. |
| m3 nhịp 2 | Đạt tâm (540 ±1 mọi mẫu 9,5–16 s). Xem m7. |
| m4 nhịp 5 | Đạt: 33–40 s tâm 540 ±1, không phóng/tràn ô. |
| m5 phụ đề | Đạt: cue 2 "Đường dẫn app là giao diện," và cue 17 "Backend thấy kết nối" nằm trọn một dòng. |
| m6 nhịp 1 | Đạt (frame 1,5 s): viên request ở đáy ô "?", không đè viền ô. |
| m2 nhịp 7 | Giữ như lần 1 (trạng thái dựng 48,4–52,6 s, icon không đối xứng ink ±5 px): minor chấp nhận, đã ghi. |

## Nhịp 7 chú thích mới
- Hiện dần từ ~53,1 s; đã ổn định (không dịch) từ ~53,5 s đến hết nhịp ~55,9 s: **≥ 2,4 s** đứng yên (yêu cầu ≥ 1,5 s). Trước đó 53,25 s dòng "(demo: localhost)" còn trượt ~10 px (đang hiện).
- Ba dòng ink: "203.0.113.9: địa chỉ dùng cho tài liệu" 280–800, "127.0.0.1: bên vừa kết nối tới proxy" 292–787, "(demo: localhost)" 428–651 → tâm 540,0 / 539,5 / 539,5; dòng "chỉ tin IP do proxy tin cậy thêm" 287–792 → 539,5. Khe giữa dòng: 19, 13 và 57 px; không chồng. Cỡ chữ 30 px (film.js dòng 232–233). Cụm chip 272–808 → 540.
- Nội dung khớp đề xuất delta fact-check (fact-check.md dòng 118): "127.0.0.1: bên vừa kết nối tới proxy (demo: localhost)", không còn ý "địa chỉ của chính proxy"; chữ mới này khớp C11c. Delta fact-check độc lập cho chữ mới vẫn do fact-checker xác nhận (QA không thay).

## Tâm 540 toàn phim (đề phòng hồi quy)
- Phụ đề: 133/133 mẫu có chữ trắng → tâm 540 ±1; vùng phụ đề dưới y 1418 (≤ 1440). Nhịp 1, 2, 4, 5, 6: mọi mẫu 0,5 s trong tấm tâm 540 ±1 (không mẫu lệch). Nhịp 8: 539,5; nhịp 9: 539,5; outro như lần 1 (540).
- SRT: 30 cue, ≤ 2 dòng × ≤ 30 ký tự, cue ngắn nhất 1,50 s (cue 23); không ngắt giữa từ ghép.

## Minor còn lại / mới
- **m7 (mới, minor)** nhịp 2 (~13–16 s): đầu mũi tên người→cổng (lane x=516) và mũi tên response mờ (lane 564) cắm vào vòng tròn cổng (đi vào cổng, có chủ ý) nhưng trông đè lên mép trên vòng; có thể giữ nếu coi là "đi vào cổng", hoặc dừng trước vòng như nhịp 4/9 cho đồng nhất.
- m2 nhịp 7 (xem trên); chuyển cảnh lưới như lần 1.
- Nhịp 8: chip "Theo mình" căn trái trong thẻ (thẻ căn 540): chủ ý.

## Người PHẢI NGHE (QA chưa nghe audio)
Lời đọc không đổi, `pronunciation.tsv` vẫn `ear?`. Whisper nghe lệch: backend B ("Bài can bê" / "chả"), app ("add"), cắt tiền tố ("các tiên tố"), IP do proxy ("IPs of Proxy"), forward proxy, cache ("cash" → /kæʃ/), X-Forwarded-For, client, backend A/B, 502, HTTPS/TLS, nhịp ngắt câu. Phải nghe toàn bộ VO trước publish; nếu sai thì sửa và render lại VO (có thể thành blocker, QA lại).
