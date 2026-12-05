# QA — IT-01 · Gõ URL rồi Enter: chuyện gì xảy ra?

- Người kiểm: qa-reviewer (độc lập), 2026-11-30. Bản kiểm: `exports/it01-go-url-roi-enter-chuyen-gi-xay-ra.vi.mp4` (tạo 2026-11-30 10:56), `subtitles_vi.srt`, `poster.jpg`.
- Cách đo: trích khung 2 fps toàn phim, 5 fps cho 0–5 s, khung đầy đủ độ phân giải ở các mốc nghi ngờ; ffprobe/ebur128; ASR Whisper medium trên bản mix cuối.
- **Kết luận: FAILED** (0 blocker, 2 major, 9 minor). `status.yaml: gates.qa = failed`. Không sửa video; việc sửa thuộc motion-producer.

## Lỗi

| # | Mức | Timestamp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| Q1 | major | ≈ 76–89,5 s (khung tổng kết + outro) | Chồng hình tĩnh trong 10+ s: tuyến trang trí xanh nhạt (x≈318) cắt qua chữ "HIỂN THỊ" và vạch kẻ đen dưới nó; tuyến vàng (x≈805) chạm vào chữ "VẼ" của dòng `URL → … → VẼ`; tuyến tím chạm số "4" của "VÒNG 4"; "VÒNG 6" và "HIỂN THỊ" dính nhau (accent Ồ/Ể chạm dòng dưới) = M3 của fact-check, chưa sửa. Crop 2x xác nhận | Dời/cắt tuyến trang trí khỏi vùng chữ ở khung cuối, giãn dòng nhãn ga 6, nới nhãn ga 4 khỏi tuyến tím |
| Q2 | major | nhiều khung nghỉ: 12 s, 20–24 s, 32 s, 40–46 s, 50–58 s, 60–62 s, 70 s | Bố cục lệch trái, trái rule 10 và không được khai báo. Đo mực (tối hoặc bão hoà, loại đồng hồ và dải phụ đề, trừ tuyến chạy ra mép): tâm mực lõi −70…−370 px; ví dụ 12 s: chỉ có cụm ga ở x 156–303 (−310) vì thẻ chưa vào; 46 s: x 0–499; 70,5 s: bản đồ x 220–560 (≈ −150) với nửa phải trống. Cả khi tính gộp ga + thẻ vẫn ≈ −35…−130 (54 s ≈ −90). Chỉ khung 0–10 s (bbox 233–845, tâm −1) và vài khung nghỉ (88 s, 72,6 s ≈ −5) đạt | xem phán quyết bên dưới |
| Q3 | minor | 45,3–46,0 s | Vòng mực lớn ở ga 4 (xám, xanh, đỏ) cắt qua "TLS" và khoá che marker/chữ "O" của "VÒNG 4" khoảng 0,7 s; nhãn vẫn đọc được vì VO đã nói "Vòng 4: TLS" từ 41,8 s. Là khoảnh khắc đặc trưng của style, tôi xếp minor | Chấp nhận, hoặc đẩy nhãn lên khi vòng nở |
| Q4 | minor | 70–75 s | Màn giấy (veil) là hình chữ nhật cạnh cứng (x 248–525, y 770–1110) lộ rõ trên giấy; nhãn "CACHE" chạm mép trên thẻ "THỰC TẾ: NHANH HƠN"; ga 5 và đoạn navy chạm tấm phụ đề (y≈1277) | Làm mềm mép veil, dời nhãn CACHE lên ≥ 12 px |
| Q5 | minor | 70,5 s | Bản đồ trượt dưới tấm đồng hồ: tuyến xanh/đỏ bị đồng hồ che ở y 320–355 | Dời camera hoặc làm mờ tuyến gần đồng hồ |
| Q6 | minor | 44–47 s, 50–58 s, 33–38 s | Thẻ ghi chú tràn x>900 (đến ≈ 1050 khi ghi "bản mới: 1.3", ≈ 960 ở thẻ TCP); chữ trong thẻ vẫn ≤ 900. Tuyến xanh (nghĩa) chạy đến x≈22 | Chỉ ghi nhận, nên khai báo |
| Q7 | minor | 45,3–47 s | Thẻ TLS hiện nửa trống ("bản mới: 1.3" + khoảng trắng nửa giây) trước khi dòng 2 hiện | Thẩm mỹ |
| Q8 | minor | 0 s, 88 s | Chữ nhỏ nhất: "Sơ đồ minh hoạ", dòng URL/giao thức trong cartouche cuối phim cao ≈ 14–18 px chữ, khó đọc trên điện thoại; nhãn hook ("VÒNG n / DNS…") ≈ 30–34 px đạt | Chấp nhận (cartouche cuối là trang trí, nội dung nhắc lại trong khối kết lớn) |
| Q9 | minor (đã biết, M1) | 70–75 s | Tuyến tắt CACHE vẫn bỏ qua DNS+TCP+TLS cùng lúc; nhãn chưa đổi thành `CACHE / DÙNG LẠI KẾT NỐI` | Áp dụng đề xuất fact-check |
| Q10 | minor (đã biết, M2) | 72,6 s | Thẻ ghi "DNS và kết nối được dùng lại" (tuyệt đối) còn nguyên, VO là "hay được dùng lại" | Đổi "thường được dùng lại" |
| Q11 | minor | 80–89,5 s | Phần dưới khung trống (≈ y 1480–1920) và nền tối bàn ở khung cuối; không phải lỗi an toàn nhưng cân đối kém | Có thể nâng bố cục |

## Phán quyết về bố cục trái (Q2)

Rule 10 nói "cụm hình chính" và không dùng tâm safe zone, nhưng cho phép lệch có chủ ý nếu ghi trong storyboard. Storyboard ghi "mọi khung nghỉ có tâm cụm = 540 ±2; không có chỗ lệch có chủ ý", nên phép đo cụm (hộp chữ + thẻ + thanh) của producer chỉ đúng khi cụm được chọn thuận lợi. Cách đo công bằng: tâm bbox của nội dung có nghĩa (ga + nhãn + thẻ + chữ), trừ tuyến chạy tới mép; có thể loại tuyến trang trí vì không mang nghĩa, nhưng tuyến xanh/đỏ/navy mang nghĩa nên không loại. Theo phép đo đó nhiều khung nghỉ lệch −90…−300 px, thực sự trông lệch (cột ga bám mép trái, nửa phải trống). Bố cục "ga bám cạnh trái" không phải là đặc trưng bắt buộc của bản đồ: các khung 0–10 s, 72,6 s, 88 s cho thấy camera hoàn toàn có thể nhắm đúng giữa. Vì vậy tôi xếp **major**: hoặc căn lại camera cho các khung nghỉ, hoặc khai báo lệch có chủ ý trong storyboard (và sau đó chủ kênh duyệt). Không được coi là "tính năng bản đồ" khi chưa khai báo. Khung nghỉ có thẻ vào sau (12 s, 20 s, 32 s) chỉ lệch tạm thời khi thẻ chưa hiện; cân nhắc khi sửa.

## Kết quả theo checklist

**Nội dung**
- Chữ trên hình khớp script/fact-check: đạt (đối chiếu 358 khung, không chữ ngoài bảng; IP `203.0.113.7` + nhãn "ví dụ"; không số ms, không "4 lần bắt tay"). Chưa chính xác tuyệt đối tại hai chỗ M1, M2 (xem Q9, Q10). 
- Phụ đề khớp VO: đạt (31 cue = 30 cue VO + 1 cue outro; khớp bản v1.2).
- Giọng TTS: ASR trên bản mix cuối nghe lại đúng gần như toàn bộ. Sai/nghi: "example.com" ASR ra "xsample.com" ở 0, 12, 25 s; "tách URL" ra "Thank you Aura" (11 s) và "Take UR" (78 s); "Trúng" ra "Chúng" (31 s); "Riêng" ra "Dìng" (17,6 s); "DOM" ra "kê đom" (60 s); "chào" ra "trào" (33 s); "Giờ" ra "Rất" (52 s). Đa phần là sai của Whisper trên tiếng Việt, nhưng cần người nghe (xem danh sách dưới). `pronunciation.tsv` mọi dòng còn `ear?`, chưa ai nghe.
- Mô tả có dòng TTS và (Đình Sinh) "làng hư cấu": chưa có `publish.md` ở bước này; không áp dụng cho series này (không phải Đình Sinh). Nhãn TTS "Giọng đọc tạo bằng TTS (AI)" có trên hình cuối (đạt).
- Nhãn opinion/experience: không có trong tập này (script ghi rõ). Đạt.
- PII: không thấy (chỉ example.com và 203.0.113.7). Đạt.

**Kỹ thuật**
- ffprobe: 1080×1920, 30 fps, H.264 yuv420p tv bt709, AAC 48 kHz stereo; video 89,533 s, audio 89,500 s. Đạt (so với mục tiêu 90 s: 89,5 s, đạt).
- Âm lượng: −14,1 LUFS, true peak −2,0 dBTP (≤ −1,5): đạt, LRA 2,2 LU. Nhạc −28,9 LUFS, lời −16,1 LUFS, nền ≈ 12,8 dB dưới lời (≥ 12 dB: đạt sát ngưỡng); foley −30,9.
- Im lặng: 69,12–69,66 s và 74,28–75,02 s im hoàn toàn (digital zero) đúng như nêu. Đoạn 44,32–44,84 s: nhạc và foley = 0, lời vẫn chạy (lời mức −21,5 dB), nên tổng mix không im; đây là "nghỉ nền" đúng như treatment (không phải im toàn mix). Khai báo "3 khoảng im digital" của producer cần hiểu là 2 im toàn bộ + 1 nghỉ nhạc/foley.

**Khả năng xem**
- Hook: khung 0 hiện trọn URL `https://example.com/index.html`, `DNS · TCP · TLS · HTTP`, `6 VÒNG`, 6 ga và đồng hồ 0/6; bbox mực 233–845 (tâm −1 px đến −8 px cho 0–10 s); camera đứng yên suốt 0–10 s (đo mỗi 0,2 s: bbox đổi ≤ 1 px), chỉ chuyển sau khi lời đã đọc xong hook (≈ 10,1 s). Đạt rule 1 của user.
- Không chip mã tập (EXP/IT-01…): đạt. Chữ số dùng chữ số (6, 3, 1, 200) trong phụ đề và trên hình: đạt.
- Safe zone: chữ phụ đề x 313–767, y 1277–1412, bóng ≈ 1431 (≤ 1440): đạt. Chữ chính trong 180–900 (trừ thẻ tràn, Q6; nhãn ga 6 bắt đầu ≈ 272: đạt). Cỡ nhãn hook ≈ 30–34 px: đạt.
- Thời gian đọc: phụ đề ≥ 1,5 s (0 cue ngắn hơn; min 1,64 s), ≤ 2 dòng, ≤ 30 ký tự/dòng: đạt; cue không trước giọng (cue1 0,109 s với từ đầu của Whisper 0,0 s: đạt do độ trễ giọng). `.srt` = cue + outro: đạt. (Bản dòng 3 phụ đề dùng ngắt dòng như "Trình duyệt thường" – "hỏi DNS, bắt tay": ngắt hơi gãy ở 2–10 s, minor, không nêu mục riêng.)
- Chồng hình: xem Q1, Q3, Q4, Q5. Nhấp nháy: không có (vòng trắng ở 45,3 s là một dạng vòng nở, không chớp toàn khung); không có khung đen (bàn tối ở cuối là nền, không phải khung đen).

## Đối chiếu DIRECTOR §11 / style
- So DEMO: TREATMENT §10 ghi 5/6 khác. Tôi tự đọc `DEMO.md`: cấu trúc mở/đóng, nhạc (108 BPM Fa trưởng với nhạc cụ khác 120 BPM Rê trưởng), đạo cụ/chữ, câu chuyện: khác thật; ống kính: khác một phần (có cú thả thấp ở ga 4 cùng họ với "lặn" của demo); bảng màu: đỏ #E3002B và navy #24346E trùng demo, nhưng STYLE.md ghi đây là vai trò accent/so sánh của style ("Example (our demo)"), nên coi là ngữ pháp style, không phải lấy lại nguyên cảnh. Kết luận ≥ 4/6 khác: đạt.
- Không LemoLab/Opus 5.5: `grep -rniE "lemo ?lab|opus 5\.5" video/` không có kết quả. Khung cuối không có thẻ ký tên: đạt.
- CREDITS đủ: Inter (OFL), VCSL (CC0), foley tự tổng hợp, giọng VieNeu-TTS Hải Đăng, engine; `assets/LICENSES.md` khớp.
- Camera 3D thật: `gl.js` tạo mặt phẳng giấy với camera phối cảnh bằng WebGL (tilt đổi thật 0°→~47° ở ga 4; thấy xiên rõ ở 45,5 s và mép giấy hình thang ở khung cuối): đạt. `build.sh` tồn tại, chạy được theo thứ tự (fonts, align, prepare, events, mix, srt, check_layout, render, mux, loudnorm, poster, đo) và mốc thời gian file `out/mix.wav` (10:55), `out/video.mp4`, exports (10:56) nhất quán: tái lập hợp lý, không chạy lại đầy đủ.
- Ba minor fact-check: M1 chưa sửa (Q9), M2 chưa sửa (Q10), M3 chưa sửa (Q1).

## Việc cần người nghe/kiểm
1. Nghe toàn bộ VO với bản mix cuối, đặc biệt: "DNS" (đi-en-ét), "TCP", "TLS", "HTTP", "HTTPS" (đọc cho "https" chữ thường ở 13,4 s và 17,9 s), "URL" (nhất là "tách URL" ở 11 s và 78 s), "IP", "HTML", "DOM" (60 s), "CSS", "200 OK", "example.com" (0, 12, 25 s), "Trúng!" (31 s). `pronunciation.tsv` còn toàn `ear?`.
2. Xem một lần ở tốc độ thật có tiếng, nhất là 44–47 s (ga 4 rơi), 69–75 s (hai im lặng + veil) và 76–89 s (chồng chữ ở Q1).
3. Chủ kênh quyết định hướng sửa Q2: căn lại camera hay khai báo bố cục lệch trái có chủ ý.

## Sửa sau QA (motion-producer, 2026-11-30) — CHƯA được QA độc lập kiểm lại

Đã sửa theo qa.md và fact-check delta; gate không đổi (`gates.qa` vẫn do qa-reviewer quyết định).
- Q2: camera nghỉ chỉnh để tâm mực có nghĩa = 540 ±1 px ở mọi khung nghỉ (bảng ở `storyboard.md`, "Sửa sau QA lần 1"; công cụ `video/tools/calibrate.py`). Còn lệch: khung chuyển cảnh và cú thả ga 4 (≈ 44–46 s, thẻ TLS tới x≈916).
- Q1: tuyến trang trí/tuyến cache dời khỏi vùng chữ, giãn dòng nhãn ga, cartouche không hiện ở phần tổng kết. `check_layout.mjs` từ 85 s: sạch; toàn phim còn 14 mẫu lỗi ở khung chuyển cảnh.
- Q4: veil mép mềm; thẻ nhịp 8 dời xuống dưới nhãn ga CACHE. Q6/Q7: thẻ có viền mực, ≤ 900 ở khung nghỉ; thẻ TLS hiện đủ hai dòng cùng lúc. Q8: bỏ cartouche ở khung cuối. Q9/Q10: nhãn `CACHE / DÙNG LẠI KẾT NỐI`, thẻ `DNS và kết nối thường được dùng lại`. Q11: khung cuối zoom 72 px/G, nâng nội dung lên. Poster lấy ở t=77,2 s (đủ tuyến, không phụ đề).
- Không sửa: Q3 (vòng mực ga 4), Q5 (tuyến trượt dưới đồng hồ khi camera chuyển).
- Phần nghe/ASR sau sửa: xem báo cáo của motion-producer.

---

# Lần 2 (qa-reviewer độc lập, 2026-11-30) — bản export 12:06

- **Kết luận lần 2: FAILED** (0 blocker, 1 major, 7 minor). `status.yaml: gates.qa = failed` (giữ nguyên). Q1 (chồng hình tĩnh) đã sửa đủ; Q2 (lệch trái) còn một khung nghỉ sai so với bảng của producer.
- Cách đo: giải mã khung 2 fps toàn phim (179 khung) + 4 fps cho 40–48 s từ chính file `.mp4` đã export (có phụ đề, nên chỉ lấy y 362–1268, loại tấm đồng hồ và phụ đề); "mực có nghĩa" = điểm ảnh có độ sáng < 160 (chữ, ga, viền thẻ, tuyến đỏ/xanh lá/navy/tím), loại thành phần chạm mép trái/phải khung; tuyến trang trí (xanh nhạt, vàng nhạt, độ sáng > 170) tự bị loại. Xem tay các khung 5, 12, 15,5, 25, 28, 38, 41, 43, 45,25, 45,5, 49,5, 56,5, 66, 70,5, 72,5, 73, 76, 80, 88 s và poster ở độ phân giải đầy đủ, crop 4x quanh "VÒNG 6 / HIỂN THỊ".

## Tâm mực có nghĩa (lệch so với x=540, px)

| Khung nghỉ | t (s) | bbox x | lệch | Đạt ±10 |
|---|---|---|---|---|
| hook 0–5 (mỗi 0,5 s) và đến 10 | 0–10 | 234–847 / 234–845 | +0,5 … −0,5 | đạt |
| ga 1 trước thẻ / có thẻ | 12,0–12,5 / 13,5–18,5 | 390–691 / 200–877 (180–196 do chữ "https" nhấp nháy ≤ 11 px) | +0,5 / −1,5 … −11,5 | đạt (khung 18,5 s −11,5: chữ vào/ra, chuyển tiếp) |
| ga 2 trước thẻ / có thẻ | 21,5–24,5 / 25,5–31,0 | 390–691 / 194–887 | +0,5 / +0,5 | đạt |
| ga 3 | 33–39,5 | 196–885 | +0,5 | đạt |
| **ga 4 trước thả: chỉ bản đồ** | **40,25–42,5** | **60–481 (camera trôi 40,25–42,25)** | **−230 … −270** | **không đạt** |
| **ga 4 có thẻ TLS, trước thả** | **42,75–44,25** | **60–883/885** | **−68 / −67** | **không đạt** |
| ga 4 thả (tilt ~47°) | 44,5–46 | 62–921 … 88–1013 … 182–913 | −58 … +14,5 … +9,5 | chuyển tiếp ≈ 1,5 s |
| ga 4 sau thả | 46,25–48 | 190–895 / 194–887 | +2,5 … +0,5 (48 s: +3,5) | đạt |
| ga 5 trước thẻ / có thẻ | 50,5–51,5 / 52,5–58,5 | 330–751 / 198–883 | +0,5 / +0,5 … +1,5 | đạt |
| ga 6 trước khối / có khối | 60,0 (61,0–63,5) / 64–68,5 | 318–765 / 202–881 … 879 | +1,5 / +0,5 | đạt |
| thực tế nhanh hơn: trước thẻ / có thẻ | 70,0 / 71,5–74,0 | 398–683 / 200–881 | +0,5 / +0,5 | đạt |
| tổng kết | 76–84 | 328–753 | +0,5 | đạt |
| khung cuối (khối kết, outro) | 85,5–89 | 198–885 / 198–883 | +1,5 / +0,5 | đạt |

Các giá trị ngoài bảng (10,5–11,5; 13,0; 19–20,5; 25,0; 31,5–32,5; 48,5–49,5; 52,0; 59–60,5; 69,5; 74,5–75,5; 84,5–85) là camera di chuyển hoặc thẻ đang trượt vào/ra (< 0,5–1 s mỗi lần), chấp nhận như chuyển cảnh.

**Phán quyết rule 10:** 12 trong 13 nhóm khung nghỉ đạt ±10 (phần lớn ±1,5), tốt hơn hẳn lần 1. **Ga 4 trước khi thả (40,25–44,4 s, khoảng 4 s) vẫn lệch trái**: bản đồ chỉ chiếm x 60–481 (tâm −270) trong ≈ 2,2 s rồi −68 khi thẻ TLS vào; tuyến xanh lá bám x=60, nửa phải trống cho tới khi thẻ vào ở 42,75 s. Bảng của producer ghi khung 43,0 s "197–883, lệch 0": file export cho 60–883 (−68). Tức là số liệu của producer cho khung này không đúng (có thể đã loại tuyến xanh lá hoặc đo trên bản dựng cũ). Không có khai báo lệch có chủ ý. Xếp **major** (Q2b) vì rule 10 là luật bất biến, độ lệch gấp ~7 lần ngưỡng tự đặt, kéo dài ≈ 4 s, và số trong storyboard sai.

## Lỗi lần 2

| # | Mức | Timestamp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| Q2b | major | 40,25–44,4 s | Khung nghỉ `v4a`/trước thả lệch trái −270 (chỉ bản đồ) rồi −68 (có thẻ TLS); tuyến xanh lá bám x=60 | Đặt lại `v4a` (giảm zoom như `v4b` 140, dịch camera) để tâm 540 ±10 cả lúc chưa có thẻ; hoặc khai báo lệch có chủ ý và sửa bảng storyboard |
| Q1b | minor | 59–89,5 s (mọi khung có ga 6), ga 1 | Dòng nhãn đã tách khỏi tuyến, tuyến trang trí không còn cắt chữ (Q1 đã sửa, kể cả "VÒNG 4", "VẼ"). Nhưng dấu hỏi của "Ể" (HIỂN THỊ) cách đáy "VÒNG 6" chỉ 1–2 px (đáy 1037, dấu từ 1039; ở 80 s 1188 → 1190), đáy "VÒNG 6" tới đỉnh chữ cái 7–8 px; "TÁCH URL" (dấu Á) cách "VÒNG 1" 5 px. Producer ghi 14 px ở khung cuối; tôi đo ≤ 8 px tới chữ cái, 2 px tới dấu. Các cặp ga 2–5 cách 12 px. Không chồng, vẫn đọc được, nhưng chưa đạt ngưỡng ≥ 12 px và còn trông dính ở cỡ điện thoại | Tăng khoảng cách dòng thêm ≥ 6 px cho ga 1 và 6 |
| Q3 | minor (giữ) | 44,75–46,0 s | Vòng mực lớn ở ga 4 cắt "VÒNG 4 / TLS" và vòng nằm đè lên thẻ trong ≈ 0,75 s (45,25 và 45,5 s); khoá che marker | Chấp nhận như chuyển tiếp đặc trưng |
| Q4b | minor | 70–75 s | Marker ga 6 bị tấm phụ đề che một phần (70,5 s) hoặc chạm góc tấm (71,5–73 s); nhãn "VÒNG 6 HIỂN THỊ" nằm dưới tấm phụ đề. Veil mép mềm đã sửa (không còn hình chữ nhật cạnh cứng); nhãn CACHE cách thẻ 43 px: đạt | Nâng bản đồ ≥ 40 px ở nhịp 8 hoặc chấp nhận |
| Q5 | minor (giữ) | 52–58,5 s, 64–68 s | Tuyến xanh lá/đỏ chui dưới tấm đồng hồ (y 310–358) ở khung nghỉ có thẻ ga 5 và 6 (56,5 s; 66 s): tuyến bị đồng hồ che, không đè chữ | Chấp nhận, hoặc mờ dần tuyến gần đồng hồ |
| Q6 | minor | 44,5–46,25 s | Thẻ TLS khi tilt ~47°: chữ "server" tới x≈965 (45,25 s) và viền thẻ tới 1022 (45,25–45,5 s), ra ngoài 900 (biên nội bộ) khoảng 1,5 s, lệch phải đúng như producer ghi (≈ 916 là số thấp hơn: thực đo chữ 935–965, viền 1013–1029). Chuyển tiếp, chấp nhận | Chỉ ghi nhận |
| Q8b | minor | 38–40 s | Chữ nhỏ nhất: "SYN / SYN-ACK / ACK" trong thẻ TCP ≈ 20 px chữ (cao chữ hoa ≈ 14 px), đọc được nhưng nhỏ trên điện thoại; chữ thẻ khác ≥ 26–28 px ("DNS và kết nối thường / được dùng lại", "bản mới: 1.3") đạt ở cỡ điện thoại (≈ 9–10 pt); nhãn ga ≥ 30 px đạt. ACK mờ dần cuối thẻ | Chấp nhận (chú thích phụ đã khai báo trong script) |
| Q9b | minor | 72–74 s | Thẻ nửa chữ mờ khi vào (71,5 s: "THỰC TẾ: NHANH HƠN" xuất hiện trước dòng DNS) là animation, chấp nhận | Không cần sửa |

Đã hết lỗi: Q1 (chồng hình tĩnh khung tổng kết/outro; cartouche bỏ), Q4 veil, Q7 (thẻ TLS hiện đủ hai dòng), Q9 (nhãn tuyến tắt), Q10 (thẻ "thường được dùng lại"), Q11 (khung cuối nâng lên, nội dung từ y ≈ 570 đến 1460).

## Kiểm lại các mục khác

- **Chồng hình 70–89,5 s:** `check_layout`-tương đương bằng mắt + crop: tuyến trang trí (xanh nhạt x≈165–210, vàng x≈905–960) cách chữ ≥ 70 px ở khung tổng kết và khung cuối; tuyến tím cách "VÒNG 4" 23 px; dòng `URL → DNS → TCP → TLS → HTTP → VẼ` (x 197–885) cách tuyến vàng 20 px; vạch kẻ cách chữ ≥ 12 px; không còn chữ bị cắt. Phụ đề: tấm 1277–1412, bóng tới ≈ 1432 (≤ 1440) ở 5, 56,5, 80 s; không đè đồng hồ (y 268–357). **Đạt**, trừ Q1b (dấu Ể).
- **45–47 s:** Q3, Q6 như trên (chuyển tiếp ≈ 1,5 s); từ 46,25 s sạch. Thẻ TLS luôn đủ hai dòng "bản mới: 1.3" + "Mã hoá + xác thực server". **14 mẫu ở 40,2; 40,4–46,4; 45,0–46,0 s: chấp nhận là tạm thời** (mỗi lần ≤ 1,5 s, chỉ vượt biên 900 hoặc vòng mực, chữ vẫn đọc được), với điều kiện Q2b được sửa riêng (40,25–44,4 s là khung nghỉ, không phải chuyển tiếp).
- **Chuỗi mới trên hình** (đã đọc ở 72,5, 73, 143 và 70,5 s): nhãn ga tuyến tắt = `CACHE /` + `DÙNG LẠI KẾT NỐI` đúng chuỗi duyệt; thẻ = `THỰC TẾ:` + `NHANH HƠN` + `DNS và kết nối thường được dùng lại` đúng chuỗi duyệt. Mọi chữ khác khớp bảng storyboard (đọc ≥ 1 khung mỗi cảnh: hook 5 s, vòng 1 15,5 s, vòng 2 28 s, vòng 3 38 s, vòng 4 43/45,5 s, vòng 5 56,5 s, vòng 6 66 s, thực tế nhanh hơn 70,5/73 s, tổng kết 80 s, outro 88 s). Không có chữ/số mới, không số ms, không PII (chỉ `example.com`, `203.0.113.7` + "ví dụ" ở vòng 2). Khối kết "6 VÒNG:" + chuỗi + "Follow kênh và ấn thích / để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" khớp.
- **Phụ đề:** `subtitles_vi.srt` không đổi về nội dung: 31 cue = 30 cue VO + 1 cue outro (85,334–88,64 s), cue ngắn nhất 1,642 s (≥ 1,5), ≤ 2 dòng, ≤ 30 ký tự/dòng. **Đạt.**
- **Kỹ thuật (ffprobe/ebur128 trên file export):** H.264 1080×1920, 30/1 fps, yuv420p tv bt709, AAC 48 kHz stereo; video 89,533 s, audio 89,500 s. −14,1 LUFS (đạt), true peak −2,2 dBTP (≤ −1,5: đạt), LRA 2,2 LU. **Đạt.**
- **Im lặng:** `silencedetect` (−60 dB, 0,3 s) xác nhận 2 khoảng im toàn bộ: 69,123–69,660 s và 74,28–75,02 s; khoảng thứ ba 44,32–44,84 s không phải im toàn mix (lời vẫn chạy; nhạc/foley nghỉ) — cách diễn đạt đã sửa của producer đúng. Không khung đen (độ sáng trung bình khung nhỏ nhất ≈ 184); không nhấp nháy toàn khung.
- **Poster (`exports/poster.jpg`, t = 77,2 s):** đủ 6 ga + 3 tuyến (xanh lá, đỏ, navy, tím) + nhãn, đồng hồ 6/6, không phụ đề, không chồng hình (trừ Q1b); bbox 328–753 (tâm 540,5). **Đạt.**
- **Hook:** không đổi so với lần 1 (khung 0 hiện trọn URL, 4 giao thức, 6 VÒNG, 6 ga; camera đứng yên 0–10 s, bbox 234–847): đạt.

## Phải sửa để đạt

1. Q2b (major): căn lại khung `v4a` (40,25–44,4 s).
2. Khuyến nghị: Q1b (giãn dòng nhãn ga 1 và 6), rồi chạy lại đo tâm trên file export (số của producer ở khung 43 s không khớp).

## Danh sách người nghe (chưa ai nghe, `pronunciation.tsv` vẫn `ear?`)

"DNS" (đi-en-ét), "TCP", "TLS", "HTTP", "HTTPS" (nhất là "https" chữ thường ở ≈ 13,4 và 17,9 s), "URL" (đặc biệt "tách URL" ở ≈ 11 s và 78 s), "IP", "HTML", "DOM" (≈ 60 s), "example.com" (0, 12, 25 s), "Hết 6 vòng, bạn thắng!" (≈ 83–85 s), "Trúng" (≈ 31 s), "chào" (≈ 33 s). Ngoài ra xem một lần có tiếng ở 40–46 s (rơi ga 4), 69–75 s (hai im lặng + veil) và khung cuối.

## Sửa sau QA lần 2 (motion-producer, 2026-11-30) — CHƯA được QA độc lập kiểm lại
- Q2b: khung nghỉ vòng 4 đã căn lại (zoom 136, camera tới nơi trước 40,25 s, thẻ TLS vào sớm bằng chéo mờ với thẻ TCP). Đo trên file export mỗi 0,25 s: 40,25–44,25 s tâm 540,0–541,0. Bảng mới thay bảng cũ trong `storyboard.md` (bảng cũ sai vì ngưỡng loại thành phần mực; đã sửa công cụ).
- Q1b: tăng khoảng hở dòng nhãn, dời ga 6; Q5: dải phủ giấy trên đồng hồ; Q4b: nâng camera nhịp 8. Phụ đề không đổi (31 cue). Export: −14,1 LUFS, true peak −2,2 dBTP, 1080×1920, 30 fps, 89,53 s.
- Không sửa: Q3, Q6 (chuyển tiếp 44,5–46,25 s, lệch tối đa +14 px), Q8b, Q9b.

---

# Lần 3 (delta) — 2026-11-30

**Kết luận: PASSED** (không còn blocker/major). Còn minor, trong đó Q12 mới phát sinh (nhãn ga 6 biến mất ở khung tổng kết/poster) nên sửa trước khi đăng.

## Q2b — đã sửa (đo độc lập trên file export)
Định nghĩa của người kiểm: độ sáng < 160, y 362–1268 (1470 sau 85 s), loại đồng hồ/phụ đề/tuyến trang trí sáng/thành phần chạm mép trái-phải; không giới hạn kích thước thành phần.
- 38–39,5 s: bbox 196–884/887, lệch 0…+1,5.
- **40,25–44,25 s (mỗi 0,25 s): bbox 197–883/884, lệch 0…+1,0** (trước: −270/−68). Đạt.
- Ngoại lệ chuyển tiếp đã khai báo: chéo mờ 39,75 s (+40,5) và 40,0 s (+27,5), hai thẻ TCP/TLS chồng mờ trong ≈ 0,7 s; 44,5–46,25 s ga 4 thả (+2, +8, +10, +12,5, **+14 tại 45,5 s**, ink tới x=1030, +7,5, +10, +7,5), từ 46,5 s +1,5 → 0. Đều ≤ 1 s riêng lẻ (cả cụm ≈ 1,75 s), chữ vẫn đọc được: **chấp nhận là tạm thời**.
- Các khung nghỉ còn lại: 0–10 s −0,5…−1,0; ga 1 trước thẻ (12–12,5) 0; ga 1 có thẻ 15,5–17,5 −1,5…−2,5 (13,5 +9,5; 14,5 −13 và 18,5 −8 do chữ "https" nhấp nháy/thẻ vào-ra, như lần 2); ga 2 trước thẻ 21,5–24,5 −1,5…0, có thẻ 26,5–31,5 0; ga 3 33–37 0; ga 4 sau thả 47–48 0…+0,5; ga 5 trước thẻ 50,5–51,5 +0,5, có thẻ 53–58,5 0; ga 6 61,5–68,5 0…+0,5; thực tế nhanh hơn 70,5 0 / 71,5–74 0…+0,5; tổng kết 76–84,5 0…−0,5 (đo −6 ở 80 s do nhãn nhấp nháy); khung cuối 86–89,5 0. Các mẫu ngoài ±10 còn lại (10,5–11, 13, 19,5–20,5, 25,5, 32,5, 48,5–50, 52,5, 59–61, 70, 71, 74,5–75,5, 85–85,5) là camera chạy/thẻ trượt, < 1 s mỗi lần, như lần 2.
- **Phán quyết rule 10: đạt** (mọi khung nghỉ ±10, hầu hết ±1,5). Số của producer cho 40,25–44,25 s (0…+1,0) khớp số tôi đo.

## Đánh đổi nội dung: thẻ TLS vào sớm
Thẻ TLS ("bản mới: 1.3", "Mã hoá + xác thực server") hiện từ ≈ 39,7–40,4 s, trong khi lời nói "Vòng 4: TLS" ở 41,76 s (sớm ≈ 1,6 s) và thẻ TCP biến mất ≈ 0,5 s trước "Qua vòng 3!" (cue 13 hiển thị 38,3–41,84 s). Trong 40,4–41,8 s phụ đề vẫn là "Xong, hai bên mới nói chuyện được. Qua vòng 3!", nhãn "VÒNG 4 TLS" đang mờ, đầu tàu đi tới ga 4. Nội dung thẻ đúng sự thật (đã qua fact-check), thứ tự DNS → TCP → TLS giữ nguyên, thẻ TCP đã được xem đủ ≈ 4 s (34,8–39,7 s) và các bước SYN/SYN-ACK/ACK đã đọc xong ("chào, đáp lại, rồi xác nhận" kết thúc ≈ 38,3 s). Không ảnh hưởng độ chính xác, và hầu như không ảnh hưởng hiểu (thẻ TLS đứng một mình, không lẫn nghĩa với vòng 3). Xếp **minor (Q13)**: chấp nhận; nếu muốn chặt chẽ hơn, dời chéo mờ sang ≈ 40,7–41,4 s nhưng cần đo lại tâm. Khung chéo mờ 39,75–40,0 s có chữ hai thẻ chồng mờ nhau ≈ 0,5 s, là chuyển cảnh chấp nhận được.

## Các mục khác
- **Q1b (khoảng hở nhãn) — cải thiện, vẫn dưới ngưỡng ở một cặp.** Đo trên export (bề ngang cột chữ, ngưỡng < 130): "VÒNG 1"/"TÁCH URL" đáy→đỉnh dấu Á: 12–14 px (80 s: 12; 88 s: 11; 43,5 s: 14), tới đỉnh chữ cái ≈ 17–19 px (trước: 5 px). "VÒNG 6"/"HIỂN THỊ": 66 s dấu hỏi 9 px, tới chữ cái 24 px; 88 s dấu hỏi 5 px, tới chữ cái ≈ 13 px (trước 1–2). Không chồng; còn minor ở khung cuối (dấu hỏi gần dòng trên).
- **Q12 (MỚI, minor — nên sửa): nhãn ga 6 "VÒNG 6 / HIỂN THỊ" biến mất từ ≈ 70,25 s đến ≈ 84,7 s** (rồi hiện lại ở khung cuối 85,5 s). Khung 70,0 s còn nhãn, 70,25 s mất. Hệ quả: các khung nghỉ 70,5–84,5 s và **poster (77,2 s)** có đủ 6 ga nhưng ga 6 không nhãn (5 nhãn); lần 2 nhãn còn ở 80 s. Producer không ghi nhận thay đổi này; storyboard dòng 14 vẫn ghi `VÒNG 6 HIỂN THỊ` là nhãn ga. Không sai chữ, không chồng; lời nói vẫn nêu ga 6 và đồng hồ 6/6, nên không phải major, nhưng poster/khung tổng kết thiếu nhãn là suy giảm so với lần 2. Đề xuất: bật lại nhãn ga 6 ở 70,25–84,7 s (ga cách tấm phụ đề ≥ 36 px nên đủ chỗ) hoặc chọn poster ở khung có nhãn (vd. t ≥ 86 s nếu phù hợp) và ghi vào storyboard.
- **Q4b — đạt.** Marker ga 6 ở 70,5–75 s nằm y ≈ 1225 (đáy ≈ 1241) so với đỉnh tấm phụ đề 1277: cách ≈ 36 px (≥ 30).
- **Q5 — còn một phần (minor).** 52–58,5 s: tuyến mờ dần trước khi chạm đồng hồ, đạt. 64–68 s (66 s): tuyến xanh lá/đỏ vẫn chui ra từ dưới tấm đồng hồ (đầu mút đỏ hở ở y ≈ 358, sát mép tấm), chưa mờ như khung 56,5 s. Chỉ trang trí, không đè chữ.
- **Chuỗi trên hình:** `CACHE /` + `DÙNG LẠI KẾT NỐI` và `DNS và kết nối thường / được dùng lại` còn đúng chuỗi đã duyệt (đọc ở 72,5 và 74 s); không có chữ/số mới nào, ngoài việc nhãn ga 6 bị ẩn (Q12). Khối kết, outro, "Giọng đọc tạo bằng TTS (AI)" khớp.
- **Phụ đề:** 31 cue (30 VO + outro), ngắn nhất 1,642 s, ≤ 2 dòng, ≤ 30 ký tự/dòng; cue 14 "Vòng 4: TLS…" bắt đầu 41,837 s so với lời 41,76 s (chậm 0,08 s): đạt.
- **Kỹ thuật (file export):** H.264 1080×1920, 30/1 fps, yuv420p tv bt709, AAC 48 kHz stereo, 89,533 s. −14,1 LUFS, true peak −2,2 dBTP (≤ −1,5), LRA 2,1 LU. Im lặng: 69,123–69,660 và 74,28–75,02 s (đã biết). Không khung đen. **Đạt.**
- **Poster (t = 77,2 s):** căn giữa 373–707 (0), không phụ đề, không chồng; thiếu nhãn ga 6 (Q12).
- **Vẫn chưa ai nghe VO** (`pronunciation.tsv` còn `ear?`).

## Danh sách lỗi lần 3
| # | Mức | Timestamp | Vấn đề |
|---|---|---|---|
| Q2b | đã sửa | 40,25–44,25 s | lệch 0…+1,0 |
| Q12 | minor | 70,25–84,7 s, poster | nhãn ga 6 bị ẩn, thay đổi không khai báo |
| Q13 | minor | 39,7–41,76 s | thẻ TLS vào sớm ≈ 1,6 s so với lời, thẻ TCP rời sớm ≈ 0,5 s; chấp nhận |
| Q1b | minor | 88 s (ga 6), 80 s (ga 1) | dấu của "HIỂN THỊ" cách dòng trên 5 px (khung cuối), "TÁCH URL" 11–12 px |
| Q5 | minor | 64–68 s | tuyến vẫn chui dưới đồng hồ |
| Q3, Q6, Q8b, Q9b | minor (giữ) | như lần 2 | chấp nhận |

## Danh sách người nghe (con người)
"DNS" (đi-en-ét), "TCP", "TLS", "HTTP", "HTTPS" (nhất là "https" chữ thường), "tách URL", "IP", "HTML", "DOM", "example.com", "Hết 6 vòng, bạn thắng!", "Trúng", "chào". Xem một lần có tiếng ở 38–46 s (chéo mờ thẻ TCP→TLS khớp lời), 69–75 s, khung cuối.
