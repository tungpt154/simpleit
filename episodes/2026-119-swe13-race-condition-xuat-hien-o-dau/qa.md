# QA — SWE-13 Race condition xuất hiện ở đâu (2026-12-10, QA độc lập)

Kết quả lần 1: **FAILED** (xem "QA delta lần 2" cuối file: PASSED) (0 blocker, 3 major, 9 minor). Cả ba major là lỗi bố cục sửa được bằng tham số (thu hẹp cụm Pip, tách bảng bước khỏi phụ đề, bỏ/giãn vòng mint). Nội dung, số liệu, mã, âm lượng, tâm x=540 đều đạt. Sau khi sửa hình phải chạy lại QA (ít nhất delta bố cục) vì đổi khung hình.

Khung đã xem: 72 khung 1 s ở 1080×1920 (khung fNN = giây NN-1), thêm dải 8 khung/s quanh các chỗ bay thẻ và khoá, crop 2× vùng nghi ngờ, poster. Đo bằng mực (PIL/numpy) trên mọi khung 1 s. Tôi không có công cụ kiểm bố cục tự động cho engine này; kết luận dựa vào đo mực và xem ảnh thật.

## Số đo kỹ thuật (đo trên mp4)
| Mục | Kết quả |
|---|---|
| Video | H.264 High, yuv420p, 1080×1920, 24/1 fps (24 là chuẩn Lemo, docs/04 đã ghi "chưa xác nhận với nền tảng") |
| Âm thanh | AAC LC 48 kHz stereo |
| Độ dài | 72,000 s cả video lẫn audio (khớp báo cáo 72,0); lời đọc 69,2 s, outro 66,4–69,2 |
| Âm lượng | −14,1 LUFS integrated, LRA 2,3, true peak −2,0 dBFS: khớp báo cáo, không clip, trong ngưỡng docs/04 (−14, ≤ −1 dBTP) |
| srt | `captions/` và `exports/` giống hệt nhau; 28 cue |
| Phụ đề | mọi cue ≤ 2 dòng, ≤ 30 ký tự/dòng (đếm ký tự, không phải byte), số bằng chữ số; cue 28 (outro) có trong srt nhưng không burn vì thẻ outro đã có câu đó (đúng storyboard) |
| Frame 0 | hook đủ: badge "Ví dụ giả định · mô phỏng", "2 luồng, mỗi luồng +1", "Kết quả: 1 hay 2?", bộ đếm 0, A, B đủ cả hai mép; poster (5,2 s) cũng đủ |
| Chip mã tập | không có |
| Badge giả định | có ở mọi khung từ 0 đến 61,9 s (nhịp 1–6), đổi "Chỉ là mô phỏng" từ nhịp 7 và giữ qua outro |
| Poster | 1080×1920, đúng frame hook, không phụ đề |

## Đo tâm x=540 (tâm nét mực / mép khối, mọi khung 1 s)
| Phần tử | Tâm đo được |
|---|---|
| Badge (cả hai trạng thái) | 539,5 |
| Tiêu đề / thẻ chữ (mọi nhịp) | 539,5 |
| Phụ đề (mọi cue) | 539,5 (đôi khi 539,0 do làm tròn mép) |
| Thẻ "Bộ đếm" (kể cả lúc phóng to/thu nhỏ) | 539,5 (một khung 540,0) |
| Thẻ outro: "Follow kênh…", dòng 2, nhãn TTS (AI) | 539,5 / 539,5 / 539,5 (khối 210–870) |
| Hai Pip (thân + vòng) | tâm hai Pip ≈ 540,5 khi nghỉ; ở 13 s A 107–267, B 816–975, trung điểm ≈ 541 (đối xứng ±1 px; không phải 538,5 như nhãn TTS: 538,5 của agent dựng không tái hiện, tôi đo 539,5) |

Hai Pip và thẻ bộ đếm đối xứng quanh 540 ngay cả khi mới có một thẻ (khung 0–8 s chỉ có bộ đếm). Không phần tử nào lệch trục. Xem M1 về độ rộng.

## Vùng an toàn và cỡ chữ
- Thẻ chữ, bảng bước, phụ đề, thẻ outro đều nằm trong x 195–885, y 262–1436 (phụ đề đáy 1436 ≤ 1440, đỉnh 2 dòng 1298). Đạt.
- **Cụm Pip + nhãn A/B + thẻ giá trị vượt x 180–900** (M1).
- Cỡ chữ: phụ đề 40 px, dòng nhỏ outro 34 px, "CWE-362: …" 34 px, badge 34 px: ≥ 30 px. Nhãn "Bộ đếm" dựng bằng decal 56 px nhưng cao chữ hoa đo được chỉ ~20 px ở 1080 (tương đương ≈ 28–29 px), hơi dưới ngưỡng 30 px (m1).

## Nội dung
- [x] Chữ trên hình khớp từng ký tự với script đã pass và bảng delta của storyboard: `tmp = shared["counter"]`, `tmp = tmp + 1`, `shared["counter"] = tmp`, `A read 0 / B read 0 / A write 1 / B write 1`, `Kết quả: 1 (cần 2)`, `Race condition`, `CWE-362: khoảng thời gian bị chen vào`, `with lock:`, `B chờ → kết quả 2 (cùng lịch)`, `Giảm dùng chung dữ liệu`, `Theo mình: một lệnh UPDATE (PostgreSQL, Read Committed)`, `Khó bắt khi khung thời gian hẹp`, outro. Không có `+=`, `dis`, mã tập. Chữ mới (nhãn "Bộ đếm", A/B, "3 bước…", badge, outro, TTS) đã có delta D1–D11 trong `fact-check.md`.
- [x] Phụ đề khớp VO (so với `vo.json` và `script.vi.md`). Không sai chính tả thuật ngữ. `i = i + 1` hiện đúng dạng mã; VO đọc "i bằng i cộng 1".
- [x] Nhãn opinion giữ nguyên: VO "Theo mình, nếu làm được, hãy gộp…" (58–61 s) và thẻ vàng "Theo mình: một lệnh UPDATE" cùng lúc. Ví dụ giả định: badge suốt nhịp 1–6, "Chỉ là mô phỏng" nhịp 7, VO nói "Đây là ví dụ giả định, mô phỏng…" và "Video này chỉ mô phỏng".
- [x] Khớp hình–lời: tiêu đề "Race condition" hiện đúng lúc VO nói "race" (28,74 s, đã soi 28,0–30,1 s); thẻ giá trị bay theo từng "đọc/ghi"; bộ đếm 1 giữ nguyên khi B ghi 1 (ghi đè không đổi số) khớp "B cộng 1 vào giá trị 0 đã đọc, rồi cũng ghi 1"; khoá bay sang A rồi B, bộ đếm ra 2 ở 47,8 s khớp "kết quả là 2"; thẻ opinion hiện lúc 58,6 s khớp VO. Không thấy lệch hình–lời > 0,5 s.
- [x] Outro: câu cố định + "Giọng đọc tạo bằng TTS (AI)", giữ yên ≥ 2,5 s (từ ~67 s đến 72 s).
- [x] PII/thông tin nhạy cảm: không có (nền giấy, hoạt hình, không terminal, không tên người/công ty).
- [x] LICENSES/CREDITS: `assets/LICENSES.md` và `video/CREDITS` đủ font (Inter, JetBrains Mono, Fredoka, OFL), three.js (MIT), mẫu nhạc cụ (CC0 theo thư viện), foley tự tổng hợp, TTS Hải Đăng. Ghi chú: mục "Engine pip-simulation: giấy phép dự án" ổn. Chưa có link riêng cho từng gói mẫu (FreePats, VSCO2 CE, VCSL) trong LICENSES.md, chỉ nêu trong CREDITS (m9).
- [ ] Mô tả có dòng ghi chú TTS: chưa kiểm được vì chưa có `publish.md`. Việc cho bước publisher-prep.
- Giọng TTS: tôi không nghe được audio. ASR trong `vo.json` ghi lại vài chỗ cần người nghe (danh sách cuối).

## Lỗi

| # | Mức | Thời điểm | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | **Major** | gần như toàn phim; tệ nhất 11–15 s (camera hạ) | Cụm Pip vượt vùng an toàn x 180–900 và storyboard không ghi lệch có chủ ý (chỉ ghi "đối xứng ±2,4 đơn vị"). Khi nghỉ: thân A 140–292, B 794–942, vòng nét đứt 85–335 và 745–995, nhãn "A" 140–250, "B" 830–940. Khi camera hạ (11–15 s): thân A 105–268, B 816–975, vòng 48–1032, glyph "A" ≈ 130–200 và glyph "B" ≈ 884–945. Thẻ giá trị bay lên đầu B (23–25 s, 46–47 s) tới x 980 với chữ số 886–938. Chữ nhãn A/B và chữ số thẻ nằm trong dải 900–1080 là vùng nút bên phải của nền tảng. | Thu hẹp khoảng cách hai Pip (từ ±2,4 xuống khoảng ±1,9 đơn vị, ước lượng) và/hoặc giảm độ phóng của camera ở 11–15 s sao cho vòng ngoài ≤ 180–900; hoặc ghi lệch có chủ ý vào storyboard và để chủ kênh duyệt. Kiểm lại tâm 540 sau khi đổi. |
| M2 | **Major** | ≈ 22–40 s (nhịp 3 và 4; thấy ở 23, 29, 33, 37 s) | Bảng bước (đáy 1290) và tấm phụ đề (đỉnh 1298) cách nhau 8 px, nhìn như hai khối dính nhau; dòng "Kết quả: 1 (cần 2)" nằm sát đáy bảng (đáy chữ ≈ 1275, đáy bảng 1290). Đã soi crop 2×. Vi phạm "khung chạm mép nhau" của checklist. | Nâng bảng bước lên (có chỗ trống y 950–1010 giữa nhãn A/B và bảng) hoặc rút bảng 4 dòng gọn lại để chừa ≥ 24 px với tấm phụ đề. |
| M3 | **Major** | ≈ 36–40 s (thấy ở 37 s, nhịp 4, "khoảng thời gian bị chen vào") | Vòng mint quanh bộ đếm cắt qua vòng nét đứt của cả hai Pip (A bên phải, B bên trái, khoảng 25 px), và đỉnh vòng (y ≈ 565) chạm đáy thẻ tiêu đề "Race condition / CWE-362" (đáy ≈ 566). Storyboard chỉ khai báo chồng có chủ ý cho thẻ giá trị và khoá, không khai báo vòng này. Màu vòng nhạt nên không che chữ, nhưng vẫn là hình đè nhau ngoài danh sách. | Thu nhỏ vòng (bán kính ≤ ~210 px ở 1080) để nằm giữa hai vòng Pip và cách thẻ tiêu đề ≥ 20 px; hoặc khai báo chồng có chủ ý. |
| m1 | Minor | 11,1–11,8 s; 20–21 s; 23–25 s; 48,2 s | Thẻ giá trị bay vào bộ đếm che chữ "Bộ" của nhãn và nửa trái chữ số (ở 11 s chữ số "1" bị cắt đôi, ở 48,2 s thẻ "2" che góc phải chữ số "2"). Storyboard đã ghi chồng có chủ ý, mỗi lần ~0,7 s, hình vẫn đọc được vì số mới hiện ngay sau đó. Nhãn "Bộ đếm" nhỏ (≈ 28–29 px quy đổi) và nằm dưới ngưỡng 30 px. | Có thể để nguyên. Nếu sửa: cho thẻ dừng trên mép trên của bộ đếm thay vì đè lên chữ số; tăng nhãn "Bộ đếm" lên ≥ 30 px. |
| m2 | Minor | 42,8–48,5 s (nhịp 5) | Bảng mã chỉ có `with lock:` trên nền trống 3/4 chiều cao trong ~5 s; dòng "B chờ → kết quả 2 (cùng lịch)" chỉ hiện từ 47,2 s tới hết nhịp (~1,3 s) rồi biến mất ở 48,5 s, nên người xem hầu như không kịp đọc. | Cho dòng giải thích hiện sớm hơn (khi VO nói "B chờ", ~46,5 s) hoặc giữ qua đầu nhịp 6. |
| m3 | Minor | 43–48 s | Khoá xanh nằm đè góc dưới phải của thẻ bộ đếm khoảng 2 s (45,5–48 s) và ở 48,2 s đáy khoá cách đỉnh bảng mã chỉ ~11 px. Storyboard cho phép khoá bay phía trước bộ đếm, nhưng nằm yên 2 s trên mép thẻ thì không còn là "đang bay". Hình "B buồn ngủ" khá kín đáo (mắt hơi híp), khó nhận ra chờ khi tắt tiếng. | Đặt vị trí nghỉ của khoá ở khoảng trống giữa bộ đếm và A/B tag; tăng biểu cảm "chờ" của B. |
| m4 | Minor | 22–40 s | Bảng bước và bảng mã căn trái trong khung giữa (dòng chữ chiếm x 218–412 trong khung 180–900, trọng tâm chữ ≈ x 315, ~225 px lệch trái), nên nhịp 3–4 nhìn lệch về trái dù khung ở 540. Mã Python căn trái là chuẩn, nhưng bảng "A read 0…" thì không bắt buộc. | Căn giữa khối 4 dòng (nhóm chấm + chữ) trong khung, hoặc để hai cột A (trái) và B (phải). |
| m5 | Minor | 28–40 s, 52–61 s | Phụ đề ngắt giữa cụm: "độc / quyền" (cue 14–15), "UPDATE thứ / hai" (22–23), "hãy gộp / đọc và ghi" (24–25), "PostgreSQL ở / mức Read Committed" (21–22). Tốc độ đọc 22 ký tự/s ở cue 13, 15, 23 (cao hơn 17–20 ký tự/s của các cue còn lại). Vẫn ≤ 2 dòng × 30 ký tự và khớp VO. | Ngắt cue theo cụm từ; gộp hai cue ngắn liên tiếp. |
| m6 | Minor | 27,8–28,7 s | Nhạc rút: đo stem `music.wav` cho thấy nhạc ở mức −28 đến −29 dBFS tại 27,75–28,0 s (khoảng lặng của VO 27,78–28,26), rồi mới tụt xuống −37 (28,25) và −58 dBFS (28,5), lên lại −36 ở 28,75. Foley tắt hẳn 27,25–28,4 s. Storyboard ghi "rút ≈ 0,85 s trước 'race condition' (không phải im lặng thật)": thực tế vùng rút sâu chỉ ~0,45 s (28,25–28,7) và gần như im ở 28,5 s (−58 dBFS ~ chỉ còn tiếng phòng −56 dBFS), tức gần "im lặng thật", không phải 0,85 s liên tục. Mix toàn bộ ở 28,0–28,25 s vẫn −23 dBFS. | Cần người nghe quyết định. Nếu muốn khoảng im đúng như ghi, kéo cửa sổ rút sớm hơn ~0,3 s; hoặc sửa mô tả trong storyboard cho đúng với kết quả. |
| m7 | Minor | 0–8 s, 49–72 s | Cụm hình nằm y 620–950 rồi trống 350 px tới phụ đề 1298 (nhịp 1, 6, 7). Ở outro thẻ nằm y 1010–1280 nên nửa dưới còn trống y 1280–1440. Không lỗi, nhưng hơi "nhẹ đáy" trên màn hình. Đối xứng trái–phải thì tốt; không có bất cân xứng ngang. | Không bắt buộc. Có thể hạ cụm Pip/bộ đếm ~80 px để đỡ trống. |
| m8 | Minor | 13 s, 23–25 s | Mặt Pip nhìn nghiêng/liếc ngang: mắt lệch một bên, lông mày chéo làm cả hai Pip trông "cau có". Không làm hỏng đọc hình (số, thẻ, nhãn không bị che), nhưng mặt A ở 13 s và B ở 24 s hơi lạ so với các nhịp mặt nhìn thẳng. | Có thể để nguyên; xem trên điện thoại để chủ kênh quyết. |
| m9 | Minor | tài sản | LICENSES.md không có link và version cho từng gói mẫu nhạc cụ (FreePats, VSCO2 CE, VCSL, Karoryfer); chỉ nằm ở `video/CREDITS`. | Thêm vào LICENSES.md cho đủ checklist asset. |

## Soi chuyển cảnh ở khung lớn và dải 8 khung/s
- Mở nhịp 3 (19,6–21 s): bộ đếm lùi về 0, thẻ "0" bay lên A. Bảng bước chưa hiện, không chồng.
- 21 s, 24 s: thẻ giá trị chồng bộ đếm (m1).
- 28,7–30 s: thẻ "Race condition" hiện mờ dần, đúng lúc VO nói "race", rồi dòng "CWE-362…" mở rộng thẻ xuống 565; không đè bộ đếm.
- 35–40 s: vòng mint (M3). Ngoặc mint bên phải bảng bước ở x 838–865, trong khung, không chạm chữ.
- 40,4–41,5 s: bảng bước và tiêu đề chuyển sang `with lock:`: có 1–2 khung tiêu đề đã tắt, bảng cũ còn mờ; không chồng chữ.
- 42,5–48 s: khoá bay (m3).
- 48,5–49,5 s: bộ đếm 2 giữ yên, tiêu đề "Giảm dùng chung dữ liệu" hiện ở ~49,5 s; thẻ phụ đề cũ mờ dần cùng lúc với thẻ mới (khung 52 s) nhưng không chữ nào đè chữ khác.
- 62–63 s: badge đổi sang "Chỉ là mô phỏng", tiêu đề "Khó bắt…" hiện, không trùng nhau.
- 66,4–67,5 s: crossfade phụ đề cuối và tiêu đề nhịp 7 → thẻ outro; 1–2 khung (khung 67 s) thấy tiêu đề và phụ đề mờ cùng lúc ở hai vùng khác nhau, không chồng.
- Nhấp nháy: không có chớp trắng hay đổi nền mạnh; foley/nhạc không có đột biến lớn.

## Khớp mục tiêu storyboard
- 72,0 s, 24 fps, 1080×1920: khớp.
- Căn x=540 mọi phần tử chính: khớp (đo 539,5).
- "Không chồng ngoài ý đồ": không khớp ở M3 (vòng mint) và m3 (khoá đè nằm yên); M2 là sát mép.
- "Pip đối xứng ±2,4 đơn vị": khớp về đối xứng, nhưng vượt vùng an toàn (M1).
- "Nhạc rút ≈ 0,85 s": xem m6.

## Cần người nghe / xem điện thoại (QA không làm được)
1. **Nghe cả VO**, ưu tiên theo `pronunciation.tsv` (status `ear?`) và ASR trong `vo.json`:
   - **CWE-362** ("C W E ba sáu hai") ở nhịp 4 và "CWE khuyên" ở nhịp 6: ASR nghe ra "CV CapE362", "cvcap"; mọi biến thể đều FAIL. Đầu danh sách nghe.
   - `threading.Lock` ("thread ing Lock", 43 s): ASR "threading"; nghe có ra "thread-ing lock" tự nhiên không.
   - "Postgres Q L" (ASR nghe ra "postersquiller"), "read committed" (chữ thường), "update" (nhịp 6, ~53–61 s).
   - "G I L" (16 s), "bytecode" (19 s), "race condition" (28,7 s), "race" riêng ở nhịp 7 (ASR ổn nhưng chưa kiểm riêng).
   - "i bằng i cộng 1" (13,5 s): ASR nghe ra "y cộng 1"; kiểm "i" đọc "ai" hay "i".
   - Tên luồng "ây" / "bi" (A, B) ở nhịp 3 và 5: ASR đôi chỗ nghe "a"/"ấy". Nghe có phân biệt rõ A và B không.
   - "xen kẽ" (20 s, 29 s): ASR nghe "xem kẽ"/"sen kẽ".
   - Số: "một/không/hai" trong nhịp 1 và 3; ngắt câu ở nhịp 4 (câu dài ~12 s).
2. **Nghe nhạc quanh 27,5–29 s**: có "rút" rõ và tự nhiên không, nhạc có lấn lời ở 0–8 s không, nhạc nền ~14 dB dưới lời đủ không (m6).
3. **Xem trên điện thoại thật** (TikTok/Reels/Shorts, giao diện app bật): B và "B" tag có bị nút bên phải che không (M1); phụ đề có bị thanh đáy che không; nhãn "Bộ đếm" đọc được không (m1); mặt Pip nhìn nghiêng có "lạ" không (m8); bảng bước nhịp 3–4 có nhìn dính vào phụ đề không (M2).
4. Chủ kênh xác nhận 24 fps với từng nền tảng (docs/04 ghi chưa xác nhận).

## Chưa kiểm
- Dòng mô tả TTS: chưa có `publish.md` (publisher-prep sẽ làm). Series này không phải Đình Sinh nên không cần dòng "làng hư cấu".
- Không nghe audio; không chạy công cụ kiểm bố cục tự động (không có cho engine này).

## Kết luận
`gates.qa: failed`. Sửa M1–M3 (và nên sửa m2, m3, m4), render lại, rồi chạy lại QA delta cho các khung 11–15 s, 22–40 s, 40–49 s. Không đổi `stage`.

---

# QA delta lần 2 (2026-12-10, đo lại trên mp4 mới)

Kết quả: **PASSED** (0 blocker, 0 major, 3 minor còn lại/mới). `gates.qa: passed`, không đổi `stage`. Mục "Kết luận" ở trên là của lần 1.

Phương pháp: dựng khung 2 fps (144 khung 1080×1920), đo màu mực (Pip xanh/đỏ, thẻ giá trị) trên mọi khung, 10 khung/s cho 40–50 s, xem khung đầy đủ và crop 1:1 tại 23 s và 48 s. Không có công cụ kiểm bố cục tự động cho engine này.

## Không hồi quy
- 1080×1920, H.264/AAC, 24 fps, 72,000 s. Loudness đo lại: −14,1 LUFS, LRA 2,3, true peak −2,1 dBFS.
- Tâm mực: badge 539,5 (143 khung); phụ đề 539–540 (127 khung); outro 539,5. Badge giả định có ở mọi khung 0–61,9 s, đổi "Chỉ là mô phỏng" từ 62 s. Khung 0 đủ hook. Hình khớp lời ở các khung đã xem.

## Kết quả từng mục
| Mục | Kết quả |
|---|---|
| M1 vùng an toàn | ĐẠT. Trên mọi khung: nhóm xanh (Pip A, vòng, thẻ A) bắt đầu x >= 182; nhóm đỏ (Pip B, vòng, thẻ B) kết thúc x <= 891. Không khung nào ngoài 180–900 (kể cả camera hạ 10–16 s và thẻ giá trị 40–49 s). Nhãn A 212–324, B 757–867. Pip trái 188 / phải 891, tâm 539,5; đối xứng cả khi mới có bộ đếm. Storyboard đã ghi +-1,9 đơn vị và "chỉ nét trang trí tràn". |
| M2 bảng bước | ĐẠT. Đáy bảng ~1253, đỉnh tấm phụ đề 1296–1298: cách ~43 px suốt 22–40 s. Đỉnh bảng 978, đáy nhãn A/B ~945: cách ~33 px. |
| M3 vòng mint | ĐẠT. Khung viền vuông ôm bộ đếm cách vòng nét đứt Pip ~26 px mỗi bên, không cắt Pip; cách đáy thẻ tiêu đề (566) ~60 px. Màu nhạt, không che chữ. |
| m1 | ĐẠT. Cao chữ hoa "Bộ đếm" ~26 px (cỡ quy đổi ~36 px). Thẻ giá trị không còn cắt đôi chữ số (đã xem 11, 23, 48 s). |
| m2 | ĐẠT. Dòng "B chờ → kết quả 2 (cùng lịch)" hiện 46,4–49,4 s = 3,0 s. |
| m3 | ĐẠT. Khoá bay phía trên bộ đếm, không đè góc thẻ ở 46–48 s. |
| m4 | ĐẠT. Khối "A read 0…" căn giữa trục 540. |
| m5 | MỘT PHẦN. Hết ngắt giữa từ ("độc quyền", "UPDATE thứ hai" nguyên cụm); mọi dòng <= 30 ký tự, <= 2 dòng, khớp VO. Còn ngắt giữa cụm ở cue 14–16 và 21–22 (m5b). |
| m6 | ĐO ĐƯỢC. Nhạc −27 dBFS (27,88) rồi −52, −70 … −92 dBFS (28,0–28,7), lên lại −34 ở 28,75; foley tắt 27,13–28,6; VO im 27,75–28,25. Mix −51/−58 dBFS ở 28,0–28,25 rồi VO vào ở 28,38: ~0,3–0,5 s gần im (tiếng phòng). Cửa sổ trùng 27,94–28,69 s của storyboard nhưng sâu hơn "−40 dB" đã ghi (m6b). Hiệu ứng nghe do người quyết định. |
| m8 | ĐẠT trên khung đã xem (mắt nhìn thẳng). Điện thoại vẫn nên liếc. |
| m9 | ĐẠT. LICENSES.md có link FreePats, VSCO2 CE, VCSL, font, three.js. |

## Lỗi còn lại / mới (đều minor, không chặn)
| # | Thời điểm | Mô tả |
|---|---|---|
| m5b | 33,6–40,6 s; 51,7–54,5 s | Ngắt cue giữa cụm ("truy cập độc quyền / vào dữ liệu dùng chung", "nhưng có khoảng thời gian / đoạn mã khác chạy cùng lúc", "PostgreSQL" đứng một mình ~2,8 s). Không sai chữ. |
| m10 (mới) | 22,5–25,5 s; 47,5–48,5 s | Thẻ giá trị nghỉ dưới bộ đếm: đáy ~983–985 chạm/đè ~3–5 px lên mép trên bảng bước (978); thấy ở crop 1:1 tại 23 s và 48 s. Thoáng qua, đọc được; storyboard chưa khai vị trí nghỉ này. Nên nâng ~10 px hoặc ghi vào storyboard. |
| m6b | storyboard | Mô tả "hạ −40 dB" thấp hơn thực đo (nhạc −70…−92 dBFS); sửa một dòng cho khớp. |

## m7 (khoảng trống ~350 px)
Chấp nhận được. Đã xem 0, 3, 66, 70 s: cụm hình đối xứng quanh 540, hook rõ trong 3 s đầu, outro yên. Chỉ hơi nhẹ ở đáy, không tràn/che. Chủ kênh xem trên điện thoại.

## Cần người nghe / xem điện thoại
1. Nghe VO theo `pronunciation.tsv`: CWE-362 (nhịp 4, 6; đầu danh sách), threading.Lock, PostgreSQL, Read Committed, UPDATE, GIL, bytecode, "i bằng i cộng 1", "ây/bi", "xen kẽ", nhịp câu dài nhịp 4.
2. Nghe nhạc quanh 27,5–29 s (khoảng im ~0,4 s trước "race condition"), nhạc không lấn lời 0–8 s.
3. Điện thoại có giao diện app: nút phải so với B/thẻ giá trị (<= 891 nên ít rủi ro), phụ đề so với thanh dưới, mặt Pip.
4. Chủ kênh xác nhận 24 fps. `publish.md` (dòng TTS) thuộc publisher-prep.
