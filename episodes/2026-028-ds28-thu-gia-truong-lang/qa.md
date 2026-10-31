# QA — 2026-028-ds28-thu-gia-truong-lang

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor (#1-#6), 6 mục cần người nghe, 4 info (#7-#10).**
File kiểm: exports/2026-028-ds28-thu-gia-truong-lang.vi.all.mp4, captions/ds28.vi.srt (52 cue), script.vi.md v2.1, storyboard.md, fact-check.md (passed; re-check v2 + changelog v2.1), research/sources.md (S1-S4), assets/audio/vo.vi/vo.json (14 nhịp + outro), exports/_build/events.json, assets/LICENSES.md, series/dinh-sinh/pronunciation.tsv, outline.md (#28, #29). Đã trích khung ffmpeg: lưới 1 khung/giây suốt 0-83s (đọc từng sheet), cộng khung dày ở hook (0.04-0.9), lật 1 (27.7-28.4), lật 2 (70.0-70.6), kiểm khớp B9 (46.6-47.4), dải đỏ B12 (69.0-69.8), teaser/đuôi (74.6-75.3, 78.4-79.5). Quét điểm ảnh 12 khung/giây cho x>900 cả hai mặt và đo độ thưa mặt sau. QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) làm proxy, không thay cho tai.

## Kỹ thuật (ffprobe + ebur128=peak=true)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **84.000s**, 2016 frame (VO kể hết 78.62s, outro tới 81.54s, đuôi hết 84.0s); trong khung 30-90s.
- Loudness **-14.1 LUFS** (đạt), LRA 2.2 LU, **true peak thật -1.4 dBFS** (`ebur128=peak=true` trên mp4; đạt <= -1 dBTP, không clip).
- Im lặng: chỉ 81.40-84.00 (đuôi sau outro), theo thiết kế. Không quãng lặng nào khác ở -45 dB / 0.4s.
- **Mõ**: `events.json` có đúng **một** `mo` ở **28.02s** (v=1), khớp storyboard, LICENSES.md ("đúng 1 lần ở 28.02s"), nằm giữa lật (27.84-28.34) và gap nhịp 6->7. Không event `log_drum` nào khác.
- LICENSES.md dòng 1: "# Asset licenses — 2026-028-ds28-thu-gia-truong-lang" đúng ID. VCSL + VSCO (CC0), mõ ghi "xấp xỉ", SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng. Đạt.
- Nhạc lấn lời: không đo riêng được, cần tai.

## Nội dung
- **VO khớp script v2.1**: so bằng mã, 14/14 nhịp `text` trong vo.json khớp cột VO của script **từng ký tự** (bỏ "(tiếng mõ)", markdown). Nhịp 7 đúng "Trong hệ thống". `tts_text` = `text` ở cả 14 nhịp. Nhịp 15 outro = "Follow kênh và ấn thích để không bỏ lỡ video mới!".
- **SRT**: ghép cue theo nhịp = text vo.json cho 14/14 nhịp; cue 51 outro nguyên văn, cue 52 disclaimer 2 dòng. Không lệch chính tả (khoá/mã hoá đúng dấu, "digital signature", "integrity", "authenticity" đúng).
- **Chữ trên hình khớp script đã fact-check** (đã NHÌN khung): hook "CÙNG NÉT CHỮ / một lá là giả"; "LÀNG ĐÌNH SINH / 9.000 người"; "Cụ Bá lệnh xuất 50 bao gạo."; "50 BAO GẠO / ra khỏi làng"; "NHÌN CHỮ / không phân biệt được"; "CON DẤU / chỉ cụ giữ"; "MẪU DẤU / treo ở đình"; "DIGITAL SIGNATURE / chữ ký số"; `private key → ký`, `public key → kiểm`, "phải lấy từ nơi tin cậy"; `hash(thư) → ký`, `integrity`, `authenticity`; "được thiết kế để / không giả được", "không phải tuyệt đối", "khoá lộ = mất hết"; "KÝ ≠ MÃ HOÁ / ký không giấu nội dung"; "KHÁC VỚI LÀNG / dấu không gắn với chữ / chữ ký số thì có"; cartouche kết; "TẬP SAU / Làng ốm mà không ai biết"; plaque đuôi. Không chữ nào ngoài cột on-screen (trừ nhãn ngắn `ký` / `mã hoá`, xem dưới).
  - **Số trên hình**: 9.000, 50 (bao gạo) — đúng script (ASSUMPTION, hư cấu). Số hàng chữ trong thư, số vạch hash, 3 người dùng, 3 tờ là minh hoạ, không đi kèm chữ số.
- **(1) Chính xác kỹ thuật (đối chiếu S1-S4, fact-check re-check v2)**: khoá bí mật = ký, khoá công khai = kiểm, khoá công khai phải lấy từ nơi tin cậy (bảng có mái = đình làng; khoá lạ bị X, gạch chéo) [S1 §3]; chữ ký tính từ nội dung qua bản tóm tắt, "thường" [S1]; integrity + authenticity (đúng người giữ khoá) [S1][S3]; "được thiết kế để không giả được", khoá lộ = ký như thật [S1][S4]; ký ≠ mã hoá [S2][S3]; con dấu không gắn nội dung vs chữ ký số, sửa một chữ -> không khớp [S1][S4]. Hình không thêm khẳng định ngoài script; không nói chữ ký "mã hoá thư"; không tên thuật toán, không PKI/certificate, không số bit.
  - **Hình "kiểm khớp" B9 (46.6-50.5)**: thư (kèm dải) -> khoá công khai (khoá rỗng, đối với khoá bí mật tô xanh) -> dấu tích đỏ. Là minh hoạ kết quả "kiểm khớp"; không vẽ bước tính/giải mã nào, không ngụ ý "giải mã dải bằng khoá công khai". Không mô tả sai thuật toán kiểm. Đạt. Hàng thứ ba (người + khoá bí mật xanh -> tích, `authenticity`) dùng đúng hình khoá bí mật của người ký; người xem có thể hiểu "khoá bí mật dùng trong lúc kiểm" (info #8).
  - **Nhãn `ký` / `mã hoá` thêm dưới hai lá thư B11 (59-62.6)**: thư có chữ ký + mắt + tích với nhãn `ký`; thư bị phủ mực + ổ khoá + mắt gạch chéo với nhãn `mã hoá`. Đúng, không gây hiểu ký = mã hoá; plaque "KÝ ≠ MÃ HOÁ / ký không giấu nội dung" giữ suốt nhịp. Hai nhãn lấy từ chính lời đọc (storyboard ghi rõ). Thư mã hoá vẫn mang dải xanh (vừa ký vừa mã hoá) — chấp nhận, không sai (info #8).
  - **Bảo mật (luật 9)**: chỉ phòng thủ. Không cảnh nào vẽ cách giả nét chữ/khắc dấu/giả chữ ký; "dấu thật bị khắc giả" chỉ là hai dấu y hệt cạnh nhau (26.9, khung 26-27); người lạ không mặt, không gắn vùng miền. Không exploit/payload. Đạt.
- **(2) "phần mềm" ở script.vi.md dòng 49**: là ghi chú cho fact-checker ("chỗ phần mềm làm tốt hơn", trích outline), không phải lời đọc, không có trong vo.json/SRT/hình. Chỉ báo; không ảnh hưởng.
- **(3) Câu kết cartouche 3 dòng**: "Nét chữ thì bắt chước được." / "Thứ cần là bằng chứng mà không" / "giữ khoá thì không làm giả nổi." ghép **từng ký tự** = VO nhịp 13 = script (đã so bằng mã `closing_1..3` và khung 72.0-74.0). Dòng 1 hiện 70.56, dòng 2-3 từ 72.23 (trong 70.56-72.23 hộp đỏ có dòng 1 và chừa chỗ hai dòng, khớp VO). Đạt. Lệch outline ("kẻ gian không làm giả được" -> "không giữ khoá thì không làm giả nổi") là có chủ ý, đã ghi và fact-check chấp thuận.
- **(4) Tên tập sau**: plaque "TẬP SAU / Làng ốm mà không ai biết" (75.3-78.6) = outline #29 "Làng ốm mà không ai biết". VO nhịp 14 khớp teaser cột outline #28 ("Làng đông, chuyện lạ xảy ra mà không ai biết từ đâu"). Đạt. Teaser nhận ra được: quầy chợ, đồng hồ cát to, ba người ngơ ngác với dấu hỏi; "ốm" chưa thấy trực tiếp nhưng đúng ý "chợ chậm" (info #10).
- **Hook**: nội dung chứng minh (nhịp 3-9). Không clickbait. Tắt tiếng vẫn hiểu: plaque "CÙNG NÉT CHỮ / một lá là giả" từ ~0.3s, hai lá thư mở ~0.6s, dấu hỏi giữa hai lá ~1.8s. Khung 0.04s là nét vẽ dở trên giấy (theo thiết kế).
- **Nhãn opinion/experience**: câu kết là OPINION kiểu cartouche đỏ son theo thiết kế series; không có EXPERIENCE. Đạt.
- **Mặt trước không xuyên mặt sau**: khung lật 27.9-28.4 chỉ có bóng đình mờ ~15% dưới plaque/phụ đề mặt sau trong ~0.2s (không chữ mặt trước xuyên); lật về 70.0-70.6 sạch. Đạt.
- **Đuôi (79.22-84.0)**: giấy trắng + ấn + plaque disclaimer 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro (khung 79.5-81.x có cả hai; từ ~82 chỉ còn plaque + ấn), không chồng nhau (plaque y ~950-1120, phụ đề ~1305-1460). Đạt. Wash 78.66-79.16: khung 78.9-79.1 giấy trắng, ấn mờ dần 79.25.
- **Mô tả (publish)**: chưa có publish.md (theo yêu cầu không tạo). Nháp trong storyboard có chân mô tả "làng hư cấu" + TTS, bật khai báo AI; QA kiểm lại khi publisher-prep tạo file.
- **PII / nhạy cảm**: không có ở bất kỳ khung nào.

## Kiểm các bài học QA trước
- Hình/mũi tên quan trọng có THỰC SỰ hiện: có — mũi tên con dấu -> dải (B7, 28.99), 3 mũi tên khoá công khai -> 3 người (B8), thư -> nén -> khoá -> dải (B9), thư+dải -> khoá -> tích đỏ (46.9-50), mũi tên bị chặn + X (B10, 52.0-55.4), khoá rơi + cảnh báo + mũi tên ra dải thật (55.5-57.5), thư sửa một chữ -> dải đỏ (69.0-70.1). Không mất mũi tên kiểu ds19.
- Bước hoạt hoạ chạy thật: dải vẽ dần (28.6), khoá thứ hai hiện (32.35), ổ khoá đóng (34.0), hash từ ô rỗng -> thanh băm (43.9-44.5), tích đỏ vẽ ra (47.05), dải chuyển đỏ (69.40).
- **Khung gần trống / thưa >1s đầu nhịp mặt sau (đo ink px mức xám <130, vùng y 120-1296)**:
  - B8 32.1-33.5: chỉ hai khoá (y 462-597, ~22-29k px), nửa dưới trống ~1.4s -> #2.
  - **B9 42.56-44.0**: chỉ một lá thư nhỏ + mũi tên (ink ~5-8k px, y 401-657), thưa nhất phim, ~1.45s -> #1.
  - B10 52.0-55.4: chỉ người + mũi tên bị chặn + X + hộp nét đứt, nội dung dồn y 329-713 (ink ~25-32k px), nửa dưới trống ~3.4s -> #3.
  - B11 57.68-58.95: chỉ plaque (y 255-441, ~32-40k px), thân trống ~1.3s -> #4.
  - B12 63.0-64.1: chỉ plaque (y 255-381), ~1.1s -> #4.
  - B7 28.3-29: có plaque + thư + dải ngay (28.40). Người dựng báo B8, B9 "vẫn thưa nửa dưới": đo xác nhận — B8 nội dung kết thúc y ~1143 từ 34.0 (tới 41.5 chip y 1267), B9 chỉ xuống y ~1042-1273 sau 46.2/48.5. Tức nửa dưới chỉ đầy ở nửa sau mỗi nhịp.
- **Nội dung vượt x>900**: **mặt sau** (28.5-70.1): lớn nhất **903** ở B7 (28.58-31.83, mép phải con dấu), còn lại <= 898 (B8-B12). Mặt trước: chữ/plaque/phụ đề đều < 900; chỉ cảnh vật vượt: mái kho lương tới ~945-975 (3.5-11.1, B2-B3), bàn/mái bàn thư 913-937 (hook 0.75-2.9; B5 17.5-19.1; B6a 21.2-22), đình/quầy 902-910 (70.75-74.8; 76.9-78.8). Không chữ hay biểu tượng ý nghĩa nào vượt -> #5 (info/minor).
- Đúng MỘT mõ (28.02s) khớp events.json/LICENSES.md: đạt. Plaque disclaimer cùng outro 79.22: đạt. Teaser nhận ra: đạt. Biểu tượng đọc nhầm: xem #8.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| digital signature (nhịp 7, ~30) | "Digital Signature" đúng | ok |
| "Trong hệ thống" (nhịp 7, 28.2) | "Trong hệ thống" đúng | ok; vẫn cần tai (câu dẫn cố định) |
| integrity / authenticity (nhịp 9) | "Integrity" / "Authenticity" đúng | ok |
| **khoá bí mật / khoá công khai** (nhịp 8) | "khóa bí mật / khóa công khai" đúng | ok, cần tai dấu thanh |
| **mã hoá** (nhịp 11) | "mã hóa" đúng | ok; cần tai |
| "Muốn giấu, phải mã hoá" (62.0) | "Muốn dấu phải mã hóa" | ASR nhiễu giấu/dấu; **cần tai** (giấu vs dấu) |
| "bản tóm tắt" (nhịp 9, ~45) | "bảng tóm tắt" | **cần tai** |
| "Thuật toán" (nhịp 10, ~51) | "Tổ toán" | nhiễu ASR; cần tai |
| "Hai lá thư" (nhịp 1) | "Đây là thư" | nhiễu ASR sát đầu; cần tai |
| "Làng Đình Sinh" (nhịp 2) | "tàng đình sinh" | nhiễu; cần tai nghe "Làng" |
| "Khác với làng ở chỗ" (nhịp 12) | "Các với làng ở chỗ" | nhiễu; cần tai |
| "Cụ Bá lệnh", "Nhưng rồi" | "lảnh", "Thương rồi" | nhiễu ASR; cần tai |
| Follow outro | đúng | ok |
Nhiễu ASR giống các tập trước nên không tính lỗi; các dòng "cần tai" là điều kiện của gate.

## Nhịp phụ đề/hình theo kịp VO (nhịp 8 dài 10.16s, nhịp 9 dài 8.56s)
- Nhịp 8 (32.1-42.26): cặp khoá 32.12/32.35 theo "cặp khoá"; `private key` 33.55 + con dấu/ổ khoá ~34.6 theo "Khoá bí mật để ký — chỉ người ấy giữ, như con dấu"; `public key` 36.98 theo "Khoá công khai để kiểm"; ba người 38.2 theo "ai cũng có"; bảng có mái ~40.75 + chip "phải lấy từ nơi tin cậy" 41.0 theo "như mẫu dấu treo ở chính đình làng"; khoá lạ bị X 41.55/41.9. Cue ngắt 2 dòng theo cụm; không cue nào >2s mà đứng yên. Theo kịp.
- Nhịp 9 (42.56-51.12): hash/nén 44.0-44.85 theo "thường qua một bản tóm tắt"; kiểm khớp 46.2 (thư+dải), tích 47.05 + `integrity` 47.38 theo "Kiểm khớp là thư không bị sửa — integrity"; hàng authenticity 50.36 theo "authenticity" (cue 34 50.30). Theo kịp, nhưng `authenticity` chip hiện chậm ~0.0-0.1s so với từ; ok.

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px, trái ~60px, dưới ~450px (y > 1470). Plaque tiêu đề y ~259-440 (>= 250); phụ đề y ~1306-1463 (<= 1470); cartouche kết y ~1080-1305; plaque đuôi y ~950-1120. Chữ mặt sau serif/mono ~44-50px; chip mono `private key` ~42px (info #9).
- Phụ đề <= 2 dòng ở mọi khung. Không chữ tràn/đè safe zone. Chip "phải lấy từ nơi tin cậy" (y ~1190-1265) cách phụ đề (1306) ~40px, không chồng.
- Màu: vàng chỉ dải đất hẹp + màu nhân vật/mũ; mặt sau mực chàm/xanh, điểm nhấn đỏ (ấn, tích, X, dải không khớp, cảnh báo). Không vàng phủ rộng. Đạt.
- Nhấp nháy: chỉ hai lần lật (27.84-28.34, 70.12-70.62) và wash 78.66-79.16; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 42.56-44.0 (B9) | Đầu nhịp 9 chỉ có một lá thư nhỏ + mũi tên trên nền trống (ink ~5-8k px, thưa nhất phim) ~1.45s trong khi VO đã nói "Chữ ký tính từ chính nội dung thư, thường qua một bản tóm tắt". Tắt tiếng thấy gần như khung trống. Đề xuất: vào thư + hộp nén (nét đứt) + khoá ngay từ 42.6, hoặc dịch hoạt hoạ hash sớm ~0.8s. | minor |
| 2 | 32.1-33.5 (B8) | Hai khoá nằm một dải mỏng (y 462-597), nửa dưới trống ~1.4s; sau đó nội dung vẫn dồn trên-trái (nửa phải trống tới 36.98). Đề xuất: đặt cặp khoá giữa khung lớn hơn, hoặc chip `private key` vào sớm. | minor |
| 3 | 52.0-55.4 (B10) | ~3.4s chỉ có người + mũi tên bị chặn + hộp nét đứt trong dải y 329-713; nửa dưới trống cho đến khi khoá rơi 55.5. Nhẹ hơn các ca "nhịp trống" trước vì có chip và hình động, nhưng thưa. Đề xuất: phóng to cảnh, hoặc hạ xuống giữa khung. | minor |
| 4 | 57.68-58.95 (B11), 63.0-64.1 (B12) | Đầu hai nhịp mặt sau chỉ có plaque, thân trống 1.1-1.3s. Giống ds25 #1. Đề xuất: đưa lá thư/ba tờ vào sớm ~0.5s. | minor |
| 5 | 28.58-31.83 (B7) | Mép phải con dấu tới x=903 (vượt 900 ~3px, trong sai số, nội dung không phải chữ). Mặt trước: cảnh vật (mái kho 945-975 ở 3.5-11.1; bàn/đình 902-937 ở các đoạn khác) vượt x>900 nhưng không có chữ/ý nghĩa chính. | minor |
| 6 | 70.56-72.23 (B13) | Hộp đỏ cartouche hiện sẵn khung ba dòng nhưng chỉ có dòng 1 trong ~1.7s (hai dòng còn lại trống) — khớp VO nhưng nhìn như hộp thiếu chữ. Cùng thiết kế ds25. Đề xuất: co hộp theo số dòng hoặc hiện mờ dòng 2-3. | minor |
| 7 | 28.0-28.3 | Lật 1: bóng đình mặt trước còn ~15% dưới plaque `DIGITAL SIGNATURE` (không chữ xuyên). Chấp nhận. | info |
| 8 | 50.3-51.4 (B9), 61.1-62.6 (B11) | Hàng `authenticity` vẽ khoá bí mật (xanh đặc) trên đường kiểm -> tích: có thể bị hiểu "kiểm bằng khoá bí mật"; thư mã hoá còn mang dải chữ ký xanh (hiểu "vừa ký vừa mã hoá"). Lời đọc không sai; chỉ là minh hoạ. Đề xuất (không bắt buộc): vẽ hàng authenticity bằng khoá công khai + người ký ở bên cạnh. | info |
| 9 | 33.5-41.5 (B8) | Chip mono `private key`/`public key` ~42px (nhỏ hơn quy ước 44px), vẫn đọc rõ. | info |
| 10 | 75.3-78.6 (teaser) | "Làng ốm" chưa thấy trực tiếp (chỉ quầy chậm + đồng hồ cát + người ngơ ngác); đọc được "chờ lâu/không ổn" nhưng không nói "ốm". Plaque + VO bù. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"khoá bí mật" / "khoá công khai" / "mã hoá"** (nhịp 8, 11): dấu thanh "khoá" (không phải "khóa" sai giọng) và "mã hoá" không đọc thành "mã hóa/mả hóa"; **"Muốn giấu, phải mã hoá"** (~62.0): ASR nghe "dấu" — cần tai là "giấu".
2. **"digital signature"** (nhịp 7, ~30), **"integrity"** (~48.2), **"authenticity"** (~50.3): đọc đúng tiếng Anh/kiểu Việt hoá chấp nhận được; nếu lạc: tạo lại nhịp 7/9 (major).
3. **"Trong hệ thống"** nhịp 7 (28.2-28.85, ngay sau tiếng mõ 28.02) — câu dẫn cố định bible §5.
4. **"Thuật toán được thiết kế"** (nhịp 10, ~51.5; ASR "Tổ toán"), **"bản tóm tắt"** (~45.3; ASR "bảng"), **"ký như thật"**, "Làng Đình Sinh" (nhịp 2), "Khác với làng ở chỗ" (nhịp 12), "Cụ Bá lệnh", "Nhưng rồi…", "Follow" (79.22).
5. **Nhịp 8 (10.2s) và nhịp 9 (8.6s)**: ngắt câu và dấu "—" có tự nhiên, không nuốt chữ; tiếng mõ đúng một lần (28.02); nhạc có lấn lời.
6. Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm tai: B6 (4 câu), B8 (ba bước), B9 (hash/kiểm/authenticity), B10, B11, B12. Xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Một lần dựng lại nhỏ cho #1-#4 (nội dung đầu nhịp mặt sau), tiện thì #6. Không cần tạo lại VO trừ khi tai phát hiện lỗi ở mục 1-3. Không đổi nội dung kỹ thuật.
