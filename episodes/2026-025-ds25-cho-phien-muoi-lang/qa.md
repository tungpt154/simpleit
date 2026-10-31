# QA — 2026-025-ds25-cho-phien-muoi-lang

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor (#1-#6), 6 mục cần người nghe, 4 info (#7-#10).**
File kiểm: exports/2026-025-ds25-cho-phien-muoi-lang.vi.all.mp4, captions/ds25.vi.srt (44 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed, có re-check v2 và changelog v2.1), research/sources.md (S1-S5), assets/audio/vo.vi/vo.json (14 nhịp + outro), exports/_build/events.json, assets/LICENSES.md, series/dinh-sinh/pronunciation.tsv. Đã trích ~130 khung ffmpeg (đọc từng ảnh): lưới 1 khung/giây suốt 0-83s, cộng khung dày ở hook (0.3-1.3), vòng đỏ B4 (13.2-13.85), mở B6 (18.2-20.1), B6 giữa (20.5-29.6), hai lần lật (30.2-30.75, 72.8-73.4), cuối B7 (36.2-37.2), mũi tên thứ sáu B9 (46.6-47.6), B11 (61-64.6), teaser và đuôi (78.3-79.3). QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128=peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **84.000s**, 2016 frame (VO kể hết 78.54s, outro tới 81.46s, đuôi hết 84.0s); trong khung 30-90s.
- Loudness **-14.0 LUFS** (đạt), LRA 2.7 LU, **true peak thật -1.7 dBFS** (đo bằng `ebur128=peak=true` trên file mp4; đạt <= -1 dBTP, không clip). Số báo -14.0 của người dựng khớp.
- Im lặng: chỉ 81.59-84.00 (đuôi sau outro), theo thiết kế. Không quãng lặng nào khác ở ngưỡng -45 dB / 0.4s.
- **Mõ**: `events.json` có đúng **một** `mo` ở **30.42s** (v=1); khớp storyboard, LICENSES.md (dòng Mõ "đúng 1 lần ở 30.42s"), nằm trong gap lật 30.30-30.60. Không event `log_drum` nào khác.
- LICENSES.md dòng 1: "# Asset licenses — 2026-025-ds25-cho-phien-muoi-lang" đúng ID. Có VCSL + VSCO (CC0), mõ ghi "xấp xỉ", SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng. Đạt.
- Nhạc lấn lời: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 14/14 nhịp trong vo.json (`text`) khớp cột VO của script **từng ký tự** (đã bỏ "(tiếng mõ)", markdown). Nhịp 7 đúng "Trong hệ thống". `tts_text` = `text` ở mọi nhịp trừ nhịp 11 ("quô-ta" thay "quota", đúng pronunciation.tsv ear-ok). Nhịp 15 (`kind: outro`) = "Follow kênh và ấn thích để không bỏ lỡ video mới!".
- **SRT**: ghép cue theo nhịp = text vo.json cho cả 14 nhịp; cue 43 outro nguyên văn, cue 44 disclaimer 2 dòng. Cue 29 giữ dấu nháy kép "Too Many Requests". Không lệch chính tả.
- **Chữ trên hình khớp script đã fact-check** (đối chiếu từng nhịp, đã NHÌN khung): hook "CHỢ ĐÔNG NHẤT NĂM / không ai mua được gì"; "LÀNG ĐÌNH SINH / 8.000 người" -> "CHỢ PHIÊN / khách 10 làng"; "PHIÊN THƯỜNG / vào, mua, ra"; "PHIÊN CUỐI NĂM / đông gấp 10"; "MỘT NHÓM CHIẾM KÍN QUẦY"; plaque "ỐNG THẺ / mỗi khắc +5 / chứa tối đa 30 / hết thẻ thì chờ" + slip "mỗi làng cả phiên ≤ 10 thẻ"; "RATE LIMITING / giới hạn tần suất" + nhãn `API`; `token bucket` + nhãn `bucket` + chip "+ thẻ đều đặn"; `burst / ≤ sức chứa của ống`; `429` / `Too Many Requests` / `Retry-After`; `per-user bucket / mỗi người một ống`; `quota = hạn mức cả kỳ`; "KHÁC VỚI LÀNG / chỉ là con số đếm / nhiều máy thì phải đồng bộ"; cartouche đỏ "Mở cổng cho tất cả cùng lúc / thì không ai vào được."; "TẬP SAU / Hội làng không đủ cơm"; plaque đuôi. Không chữ nào ngoài cột on-screen của script.
  - **"Retry-After" và "per-user bucket" chỉ hiện chữ**: cả hai có trong on-screen nhịp 10 và 11 của script (và mục "Thuật ngữ trên màn hình"), không đọc thành tiếng. Đạt.
  - **Số trên hình**: 8.000, 10 (làng), +5, 30, ≤ 10 thẻ, đông gấp 10, 429 — toàn bộ có trong script; fact-check ghi 8.000/+5/30/≤10 là ASSUMPTION (minh hoạ), 429 là FACT [S2]. Không số/tên sản phẩm khác (không Stripe/AWS/Azure trên hình).
- **Đối chiếu kỹ thuật với nguồn** (S1-S5, fact-check re-check v2): tường có khe cho một số mũi tên qua = giới hạn tần suất [S1][S2]; ống = bucket, thẻ = token, mỗi yêu cầu lấy một thẻ, thêm đều, rỗng thì từ chối [S1][S3]; burst = sức chứa ống, 5 mũi tên lọt cùng lúc từ ống 5 hàng [S3][S4]; 429 + "Too Many Requests" kèm chip Retry-After (VO nói "có thể kèm", đúng MAY của RFC 6585) [S2]; mỗi người một ống [S1][S4] và quota = hạn mức cả kỳ [S5]; bộ đếm lệch giữa các máy [S4]. Hình không thêm khẳng định nào ngoài script (không leaky bucket, không giá trị Retry-After, không số yêu cầu/giây). Đạt.
  - **Mũi tên thứ sáu bị chặn X đỏ (B9, 47.0-48.7)**: hiện đúng (khung 47.1-47.6: mũi tên ngắn gãy đầu chạm `]` + X đỏ), nằm phía trên năm mũi tên lọt khe; kèm sub "≤ sức chứa của ống" và VO "tối đa bằng số thẻ trong ống". Đọc là "thứ sáu vượt sức chứa", khó bị hiểu thành số liệu; nhưng ống chỉ có 5 hàng nên người xem dễ đoán "burst = 5" (info #8; storyboard đã ghi minh hoạ).
  - **Số hàng thẻ / vạch (4/4/3 ở B12; 5 ở B9; 4 ở B11 ...)**: ba máy B12 vẽ 4, 4, 3 vạch, không kèm chữ số; vòng đỏ hoàn chỉnh quanh máy thứ ba (khung 72.1, 72.8). Không đọc thành số liệu thật; đạt.
- **Hook**: có nội dung chứng minh (nhịp 4-5: cổng tắc, nhóm chiếm quầy). Không clickbait. Tắt tiếng vẫn hiểu: plaque "CHỢ ĐÔNG NHẤT NĂM / không ai mua được gì" hiện từ ~0.3s, đám đông chen cổng, quầy bà Hai nghiêng, bao gạo rơi. Khung 0.1s là nét đen vẽ dở trên giấy (theo thiết kế).
- **Câu kết B13**: 2 dòng "Mở cổng cho tất cả cùng lúc" / "thì không ai vào được." ghép đúng VO và script; cartouche đỏ son, OPINION theo thiết kế series. Đạt.
- **Teaser (76-78.5)**: plaque "TẬP SAU / Hội làng không đủ cơm" đúng script/outline #26; sân đình, 6 mâm cỗ, nồi lớn bốc khói đặt trên lửa, nhận ra được (to, rõ). Xem #9 về "cạn".
- **Mặt trước không xuyên mặt sau**: khung lật 30.4-30.5 và 73.05 là nền olive/giấy, không chữ xuyên. Đạt.
- **Đuôi (79.14-84.0)**: giấy trắng + ấn + plaque disclaimer 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 79.3-81.x có cả hai; từ 82 chỉ còn plaque + ấn), không chồng nhau (plaque y ~790-910, phụ đề ~1305-1460 theo thang 1920). Đạt.
- **Ấn đỏ sót khi phụ đề B7 kết thúc**: soi 36.2/36.5/36.7/36.9/37.2: phụ đề B7 tắt cùng wash; không thấy ấn/icon đỏ sót lại (chỉ mảnh đỏ của tường trong wash 36.9, biến mất sau 0.2s). Đạt.
- **Mô tả (publish)**: chưa có publish.md (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả "làng hư cấu" + TTS, bật khai báo AI. QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào.

## Kiểm các bài học QA trước
- Hình/mũi tên quan trọng có THỰC SỰ hiện: có — 6 mũi tên yêu cầu + khe + 2 mũi tên lọt (B7, 32.1-36.7), mũi tên lấy thẻ (B8), 5 mũi tên + mũi tên thứ sáu + X (B9), mũi tên trả về + thẻ 429 (B10), mũi tên chặn X ở ống riêng (B11, 62.5-64.6), vòng đỏ B4 và B12. Không mất mũi tên kiểu ds19.
- **Vòng đỏ B4**: vẽ dần 13.4 -> hoàn chỉnh quanh cổ chai ~13.85 (khung 13.7: gần kín, 13.85: oval kín). Hoàn chỉnh, nhưng hoàn tất ngay lúc cảnh lật (13.80), chỉ thấy kín ~0.1-0.2s (#6).
- Bước hoạt hoạ chạy thật: B6 ống đầy lên (cờ đỏ ở 22.1), thẻ nộp (24.1), ống rỗng (25.1), đồng hồ cát, bảng đếm 3 hàng; B8 thẻ bay ra, thẻ rơi vào, ống rỗng + X.
- Khung gần trống > 1s đầu nhịp: **B6 18.14-~20.3** (#1). Các nhịp mặt sau khác có hình/nhãn ngay đầu nhịp (API 31.1, ống 37.1-38.1, ống đầy 43.9-44.1, máy 49.1, người dùng 56.6).
- Nội dung vượt x > 900: không (mép phải lớn nhất ~886 ở hộp API/ server/ biểu đồ quota; plaque 'ỐNG THẺ' và bảng đếm đo trong 860-890).

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| rate limiting (nhịp 7, ~32) | "rate limiting" đúng | ok |
| "Trong hệ thống" (nhịp 7, ~30.6) | "trong hệ thống" đúng | ok; vẫn cần tai (câu dẫn cố định) |
| token bucket (nhịp 8) | "token bucket" đúng | ok |
| burst (nhịp 9, ~48) | "burst" đúng | ok |
| **HTTP 429** (nhịp 10, ~50) | "ATP429" | ASR nhiễu; **cần tai** (cách đọc số + HTTP) |
| **"Too Many Requests"** (nhịp 10, ~53) | "to many requests" | bỏ -s/-Too; **cần tai** |
| **quota / "quô-ta"** (nhịp 11, ~62) | "cua ta" | ear-ok trong tsv nhưng ASR nghe "cua ta"; **cần tai** |
| "Làng Đình Sinh" (nhịp 2) | "tặng đường sinh" | nhiễu ASR sát nhịp 1; cần tai nghe "Làng" |
| "Mở cổng" (nhịp 13) | "Bởi cộng" | nhiễu ASR; cần tai |
| "ống tre" (nhịp 6, 8) | "ống che" | nhiễu ASR; cần tai nghe "tre" |
| "mỗi khắc" (nhịp 6) | "mỗi khách" | nhiễu ASR; cần tai |
| "ống rỗng" (nhịp 8) | "ống giống" | nhiễu ASR; cần tai |
| "Khác với làng ở chỗ" (nhịp 12) | "người chố" | nhiễu ASR; cần tai |
| Follow outro | đúng | ok |
Nhiễu ASR giống các tập trước nên không tính lỗi; các dòng "cần tai" là điều kiện của gate.

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~260-440 (>= 250); phụ đề y ~1306-1462 (<= 1470); cartouche kết y ~1100-1310; plaque đuôi y ~790-910. Chữ mặt sau serif/mono ~44-50px; nhãn `API`/`bucket` ~40-42px (#7).
- Phụ đề <= 2 dòng ở mọi khung. Không chữ tràn/đè safe zone.
- Chip chồng phụ đề: không chồng. Chip `quota = hạn mức cả kỳ` (B11) đáy y ~1291, đỉnh phụ đề y ~1310: hở ~19px, hẹp (#4).
- Màu: vàng chỉ dải đất hẹp + màu nhân vật/mũ; mặt sau mực chàm/xanh tre, điểm nhấn đỏ (khe, X, vòng, ấn). Không vàng phủ rộng. Đạt.
- Nhấp nháy: chỉ hai lần lật (30.24-30.74, 72.84-73.34; nền olive ~0.3s mỗi lần) và các wash 0.3-0.5s (36.9, 78.6-79.1); không > 3 lần/giây.
- Nhịp 5: bà Hai bị nhóm 5 người che gần hết (khung 15.1: chỉ lộ nón/đầu bên phải quầy) — đúng ý "bị chiếm kín quầy", người ngoài (một phụ nữ + bé) kiễng ở trái từ 16.1; chấp nhận. Nhịp 6: bảng đếm đè lên mái cổng và đỉnh ống từ ~26.2 (khung 26.5, 28-29.6), mái còn thấy phần trái, không mất ý. (#3)

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 18.14-~20.3 (B6) | Mở nhịp 6: 18.2 giấy trắng, 18.4 plaque "ỐNG THẺ" **thân plaque trống** + cổng; ông Cổng ~18.6; ống tre ~19.2; dòng "mỗi khắc +5" ~20.3. Khoảng ~2s người xem tắt tiếng thấy plaque rỗng trong khi VO đã nói "Ông Cổng đặt một ống tre… mỗi khắc bỏ thêm năm thẻ". Không phải khung trống hoàn toàn (có cổng + ông Cổng, từ 19.2 có ống). Đề xuất: in dòng "mỗi khắc +5" sớm ~1s, hoặc ống vào cùng ông Cổng. | minor |
| 2 | 26.2-30.3 (B6) | Bảng đếm 3 làng đè lên mái cổng và đỉnh ống; bên cạnh bụi tre che một phần người ngồi chờ, đồng hồ cát cũng bị bảng/mái che một phần. Hình vẫn đọc được "bảng ≤ 10 thẻ" nhưng đông, rối. Đề xuất: dời bảng sang phải/xuống, thu nhỏ ~0.85x. | minor |
| 3 | 15.1-17.8 (B5) | Bà Hai chỉ lộ nón sau nhóm 5 người; người xem lần đầu khó biết đó là "quầy bà Hai". Plaque + phụ đề có nêu tên. | minor |
| 4 | 61.5-64.7 (B11) | Chip `quota = hạn mức cả kỳ` cách phụ đề chỉ ~19px (hẹp, không đè). Đề xuất dời chip lên ~30px. | minor |
| 5 | 58.8-64.7 (B11) | "Mỗi người một ống" vẽ ba ống nhỏ xếp chồng thành một cột có đai: thoạt nhìn giống **một** ống dài ba ngăn, chưa rõ "mỗi người một ống riêng". X đỏ chỉ ở ngăn trên giúp hiểu phần nào. Đề xuất: tách ba ống với khoảng hở. | minor |
| 6 | 13.4-13.85 (B4) | Vòng đỏ ở cổ chai vẽ dần 13.4-13.8, kín ~13.85 ngay khi lật sang B5 (13.80-14.1): người xem chỉ thấy oval kín trong ~0.1-0.2s. Hoàn chỉnh, nhưng khó nhận ra. Đề xuất: bắt đầu vẽ sớm ~0.3s ("cổng tắc" nói xong 13.78). | minor |
| 7 | 36-42 (B8), 31-36 (B7) | Nhãn mono `bucket`, `API` cỡ ~40-42px (nhỏ hơn quy ước 44px); lúc thẻ rơi (39.5-41.5) thẻ/mũi tên che chữ `bucket` ("bucket" chồng mũi tên rơi ở 40.1-41.1). Chữ vẫn đọc ra. | info |
| 8 | 44-48 (B9) | Ống 5 hàng + 5 mũi tên + mũi tên thứ sáu bị chặn: có thể bị đọc "burst = 5"; script chỉ nói "tối đa bằng số thẻ trong ống". Sub "≤ sức chứa của ống" cứu nghĩa. Storyboard đã ghi minh hoạ. | info |
| 9 | 76-78.5 (teaser) | "Nồi cơm cạn": nồi đen lớn bốc khói đặt trên lửa, không thấy đáy/hạt; đọc như "nồi đang nấu" hơn là "cạn". VO "hội làng còn đông hơn… không thể từ chối mãi" vẫn khớp. | info |
| 10 | SRT cue 43-44 | Cue outro (1:19.14-1:21.56) và disclaimer (1:19.14-1:23.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Giống ds13/ds16/ds20. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"HTTP 429"** và **"Too Many Requests"** nhịp 10 (~50-54s): ASR "ATP429" / "to many requests". Nghe "HTTP" đọc rõ từng chữ cái, số 429 đọc đúng, cụm tiếng Anh nhận ra được. Nếu lạc: tạo lại nhịp 10 (major).
2. **"token bucket"** (nhịp 8), **"burst"** (nhịp 9, ~48), **"quota"/"quô-ta"** (nhịp 11, ~62; ASR "cua ta"), **"rate limiting"** (nhịp 7).
3. **"Trong hệ thống"** nhịp 7 (~30.6s, ngay sau tiếng mõ) — câu dẫn cố định bible §5.
4. "Làng Đình Sinh" nhịp 2, "Mở cổng" nhịp 13, "ống tre", "mỗi khắc", "ống rỗng", "Khác với làng ở chỗ" (ASR nhiễu), "Follow" (79.14); dấu "—" ở nhịp 6, 7, 9, 10, 12 ngắt nhịp tự nhiên; tiếng mõ đúng một lần (30.42); nhạc có lấn lời.
5. Mốc con của hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (ba dòng ống + bảng), B8 (ba bước), B9 (burst), B10 (429 / Retry-After), B11 (ống / quota), B12.
6. Xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Một lần dựng lại nhỏ cho #1, #2, #5 (và #4, #6 nếu tiện). Không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1 hoặc 3.
