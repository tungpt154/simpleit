# QA · SWE-05

- **Bản kiểm tra:** `exports/2026-100-swe05-function-200-dong-kho-bao-tri.vi.all.mp4`
- **Ngày:** 2026-12-07
- **Người kiểm:** QA độc lập
- **Kết quả:** passed. Không có blocker hay major. Ba khác biệt nhận dạng giọng đọc được ghi ở phần cuối.

## Hình và nội dung

- Khung đầu hiện đủ câu hỏi “Hàm 200 dòng, sửa ở đâu?”, việc cần sửa “Đổi cách trình bày” và nhãn “Ví dụ giả định”. Poster giữ cả ba thông tin. Khung code sau đó ghi “Bản rút gọn”. Hai đoạn lời khuyên giữ “Theo mình”. Các tên trong báo cáo thuộc dữ liệu minh họa.
- Hai hàm trên hình khớp mã nguồn và thụt lề trong `research/code/demo.py`. Chạy lại `verify.py` và đối chiếu `output.txt` cùng dữ liệu của timeline. Lệnh `count_items(orders)` trả về 5 ở ca được trình chiếu. Cả ba ca trong demo có đầu ra giống nhau trước và sau khi tách hàm. Chữ trên hình giới hạn kết luận bằng “Khớp trong các ca đã thử”.
- Hai bản SRT giống nhau và khớp lời đọc đã duyệt cùng timeline. Có 23 cue, ít nhất 1,80 giây mỗi cue, tối đa 2 dòng và 31 ký tự mỗi dòng. 22 cue chính được ghi trực tiếp lên hình. CTA cuối có thẻ chữ riêng và có trong SRT. Outro hiển thị “Giọng đọc tạo bằng TTS (AI)”. Giữ câu này trong mô tả đăng bài.
- Đã xem ảnh từ MP4 mỗi giây, khung 1080×1920 ở đủ tám cảnh và dải ảnh cách nhau 0,125 giây quanh bảy chuyển cảnh và bốn điểm nhấn. Kiểm bố cục cả 1.249 frame cho sai lệch tâm tối đa 0 px so với x=540. Chữ và khung nội dung nằm trong vùng an toàn nội bộ. Không phát hiện chồng hình ngoài chủ ý hoặc nhấp nháy mạnh.

## Kỹ thuật bản xuất

- MP4 1080×1920, dọc 9:16, 24 fps theo Lemo Opuscar, 1.249 frame, 52,04 giây. H.264 BT.709 yuv420p và AAC stereo 48 kHz. Đo được −14,2 LUFS tích hợp, LRA 2,1 LU và true peak −1,5 dBTP. Blackdetect không báo đoạn đen.
- Lời đọc cao hơn hiệu ứng ít nhất 26,7 dB RMS theo từng nhịp của mix trước master. Bốn điểm nhấn âm thanh bắt đầu tại mốc trong timeline. So PCM giải mã AAC với bản mix ở tám điểm vào nhịp cho độ trễ đo được 0 mẫu.

## Ghi chú phát âm

Whisper đối chiếu tám nhịp của bản xuất. ASR nhận đúng “200” và toàn bộ nội dung chính. Sáu nhịp khớp lời đọc sau khi chuẩn hóa dấu câu. Các khác biệt dưới đây xếp minor.

| Mốc | Cụm cần nghe | ASR |
|---|---|---|
| 00:01,04 | trình bày | Ghi “trình bay”. |
| 00:06,46 | giả định nhé | Ghi “giả định nghe”. |
| 00:25,58 | thứ tự cũ | Ghi “thử tự cũ”. |

Môi trường QA không có chế độ nghe trực tiếp. Các nhận xét về âm thanh dựa trên nhận dạng giọng nói, đo tín hiệu và đối chiếu phụ đề. Các mốc trên thuận tiện để nghe lại trước khi đăng.

---

# Bản assembly-line (v2, QA 2026-12-08)

- **Bản kiểm tra:** `exports/2026-100-swe05-function-200-dong-kho-bao-tri.vi.all.mp4` (dựng lại bằng style assembly-line-diagram). Mục phía trên là của bản dark-keynote v1, giữ để đối chiếu.
- **Người kiểm:** QA độc lập. Tự ffprobe, đo LUFS/true peak, trích 1.249 frame từ MP4 và xem từng nhịp ở độ phân giải đầy đủ hoặc crop 1080 px. Không dùng ảnh trong `video/out/`.
- **Kết quả: FAILED.** 2 major (cả hai sửa nhanh), vài minor. Nội dung, code, số liệu, SRT, license đạt.

## Lỗi

| # | Mức | Mốc | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | major | 0–7,1 s (hook, cả poster); lặp lại 41–47,5 s và các lúc kiện hiện | Biển tiêu đề trên giàn ("Hàm 200 dòng, sửa ở đâu?", "Tách theo công việc", "Theo mình", "Chạy lại ca kiểm tra") lệch trái: giàn vàng x 229–640, tâm 434,5, lệch −105 px so với x=540. Toà nhà (tường hồng 213–867), phiếu phụ đề (179–901), khung V và khung code (182–898) đều đúng 540,0. Từ 41 s có thẻ `after()` bên phải làm cụm giàn+thẻ lệch khoảng 5,5 px, nhưng ở hook thì không có gì cân. Biển tiêu đề là "khung tiêu đề" theo luật 10 và `docs/04`. Storyboard không ghi lệch có chủ ý. | Đặt giàn và biển tiêu đề quanh x=540, hoặc ghi lý do lệch vào storyboard và chờ duyệt |
| M2 | major | 0–~7 s (frame 0 và poster) | Dấu "Ví dụ giả định" rộng hơn kiện (x ≈ 340–593 so với kiện ≈ 365–567), đè lên mép dưới kiện "Đổi cách trình bày" (nét 'y' của "bày" chạm mép trên dấu) và đè lên tay người đọc. Chữ vẫn đọc được. Cùng cặp dấu/kiện này còn dính nhau ở 10–21 s và 28 s, dấu đè băng tải. Quy ước QA coi nhãn dính hộp và chồng hình là major, nhất là ở frame đầu và poster. | Thu nhỏ hoặc dịch dấu vào trong kiện, hoặc tách dấu ra khỏi người đọc |
| m1 | minor | ~19,6–21 s | Ba khung màu "trộn" (vàng, xanh két, đỏ) cắt qua đáy nhãn "Làm sạch tên" và vạch trên nhãn "Tính số món" khoảng 1 s. Chữ vẫn đọc được, nhưng đúng loại chồng hình nên báo. | Cho khung màu lùi ra ngoài vùng nhãn |
| m2 | minor | 21,6–22,5; ~27; ~31 s; ~43,9; ~46,3; ~7 s | Đã xem các điểm chuyển cảnh `check-layout` cảnh báo. Kiện "Đổi cách trình bày / Ví dụ giả định" bị V cắt ở mép trái (còn "dụ giả định", "ih") khoảng 0,5 s khi xe đẩy rời phòng 1. Bảng tên chạm mép V khi máy đi sang phòng 2/3. Biển rơi và đẩy máy ~7 s (cận người đọc, chữ "V" bị cắt) cũng vậy. Chữ đã đọc xong trước đó, không mất thông tin cần đọc. Storyboard có ghi các mốc này. | Chấp nhận, ghi nhận |
| m3 | minor | 20 lần chuyển cue (vd 2,04; 7,08; 21,0; 42,0) | Phiếu phụ đề tắt 2 frame (~0,08 s) giữa hai cue, tạo nháy nhẹ lặp lại. Không phải nhấp nháy mạnh. | Giữ phiếu, chỉ đổi chữ |
| m4 | minor | 39,9–40,5 s | Khoảng ~0,5 s gần trống: hai nhà cũ mờ dần, chưa có code, đúng lúc VO đang nói "tách có đổi hành vi không". | Rút ngắn chuyển cảnh hoặc giữ phiếu kết quả |
| m5 | minor | 33,0–34,1 s | Khung "Cùng dữ liệu thử" chỉ có hai ô trống Trước/Sau khoảng 1 s trước khi hiện kết quả. | Chấp nhận |
| m6 | minor | toàn phim | Chữ phụ đề căn giữa phần phiếu bên phải cuống (tâm ink ≈ 577, lệch +37 px); phiếu thì tâm 540. Đây là thiết kế của style. | Ghi vào storyboard |
| m7 | minor, cần người nghe | toàn phim | Bộ giới hạn thêm vào `build.sh` đang làm việc nhiều. Gain trước giới hạn hơn 4 dB ở đỉnh giọng (~2.700 mẫu quá 0,72, 84 cụm), ví dụ 1,5–2 s, 18,25 s, 44,5 s, 46,75 s. Peak giọng sau gain ≈ +1,2 (4,5 dB trên ngưỡng). Chưa thấy clip, nhưng attack 3 ms có thể làm méo/pumping nhẹ ở âm sắc. | Người nghe tai nghe ở các mốc trên |

## Nội dung (đạt)

- Chữ, code, số trên hình khớp từng ký tự `video/onscreen.json` và `research/code/demo.py`. Chạy lại `verify.py`: "An, Bình | Tổng: 5" trước và sau, `count_items(orders)` → 5, khớp ở ba ca (rỗng, một đơn, nhiều đơn).
- Nhãn "Theo mình" xuất hiện ở khung code 16–20 s và ở biển 41–44 s, có trong lời đọc. "Ví dụ giả định", "Bản rút gọn", "Khớp trong các ca đã thử" đủ. Nhãn Trước/Sau, "Sửa câu chữ ở đâu?", "Làm sạch tên / Tính số món / Trình bày" đã liệt kê cần delta (T4, T6, T10) trong storyboard.
- SRT: 22 cue, khớp lời đọc trong script. Cue 22 là câu CTA, khớp biển outro. Không mã tập. Số viết bằng chữ số ("200", "5").
- Outro (46,8 s và 50,5 s đã xem ở độ phân giải đầy đủ): biển CTA đúng 540,0 (x 199–880), có "Giọng đọc tạo bằng TTS (AI)". Biển "Chạy lại ca kiểm tra" ở 46,8 s không chồng chữ. Nền toà nhà mờ nhẹ sau biển, chấp nhận.
- Poster = frame 0 không phụ đề, 1080×1920, đủ ba thông tin hook; có lỗi M1, M2 như frame 0.
- `publish.md` có dòng ghi chú TTS (series tech, không có dòng "làng hư cấu" vì không thuộc Đình Sinh).
- License: `assets/LICENSES.md` và `video/CREDITS` khớp nhau: Big Shoulders Display, Archivo, JetBrains Mono (OFL, tắt ligature); VSCO 2 CE và VCSL (CC0); foley tự tổng hợp; VieNeu-TTS Hải Đăng; ghi "chưa có xác nhận từ LemoLab", không ghi là được LemoLab duyệt.

## Kỹ thuật (tự đo)

- 1080×1920, 24 fps (chuẩn Lemo, `docs/04`), 1.249 frame, 52,04 s, H.264 High yuv420p BT.709, AAC LC stereo 48 kHz (audio 52,00 s). Độ dài trong 30–90 s.
- Âm lượng: −14,2 LUFS tích hợp, LRA 1,6 LU, true peak −2,6 dBTP (đạt ≤ −1). Mẫu đỉnh 0,74 (−2,6 dBFS), không clip, flat factor 0.
- Bộ giới hạn: xem m7. Chưa nghe nên chưa kết luận về méo.
- Tâm x=540 đo bằng ink trên MP4 xuất, 209 frame (mỗi 6 frame, cộng các frame chuyển cảnh): phiếu phụ đề 179–901 (540,0); khung V 540,0; khung code 182–898 (540,0), 224–856 ở 31,5–33 s (540,0); tường toà nhà 213–867 (540,0); nhịp đối chiếu 36,9 s: hai nhà 207–872 (539,5), nhãn Trước 280–439 (359,5) và Sau 657–782 (719,5), cụm đối xứng quanh 539,5–540. Không tái hiện được lệch 5 px ở V mà producer nhận thấy. Ngoại lệ: biển trên giàn (M1). Không có ink nào ngoài V và phiếu phụ đề (y < 240 và y > 1450: 0 px).
- Chữ trong x 180–900 khi đứng yên; phiếu phụ đề y 1318–1434; đáy V/code ≤ 1290. Code đo ≈ 36 px (JetBrains Mono, mỗi ký tự ≈ 21,4 px), đủ ngưỡng, sát giới hạn.
- Kết quả "5" đứng yên từ ~31,4 đến 33,0 s (≥ 1,4 s); phiếu "An, Bình | Tổng: 5" và "Khớp trong các ca đã thử" đứng 34,1–39,9 s.

## Nhịp và độ hấp dẫn so với v1

Hơn hẳn v1. Hook có hình động và nhịp 4 (ba phòng, mỗi phòng một màu, bảng tên tên hàm) kể được đúng điều VO nói, nhịp 6 (hai nhà Trước/Sau) rõ ràng, nhịp 7 kéo lùi toàn cảnh hợp với phần kết. Hạn chế: ở nhịp 4 mình không thấy "vách và sàn rơi" thành một khoảnh khắc rõ: ở 21,3–21,7 s các frame mô tả chuyển cảnh chỉ thấy xe đẩy rời và phòng hiện dần, chưa thấy cú rơi; khoảng lặng ≈ 0,25 s trước đó không kiểm được vì không nghe. Khoảng trống phía trên (y < 250) và dưới (y > 1440) khá rộng nhưng là vùng UI.

## Không nghe/xem được

- Không nghe được âm thanh: chưa xác nhận phát âm Hải Đăng, nhịp ngắt câu, khoảng lặng trước vách rơi, nhạc có lấn lời hay không, méo do bộ giới hạn. Cần người nghe, ưu tiên m7 và các mốc "trình bày", "giả định nhé", "thứ tự cũ" (ASR bản cũ ghi lệch).
- Không chạy lại ASR trên bản mới. Lời đọc dùng lại từ v1, chỉ nhạc và foley đổi.
- Không xem trên app thật (safe zone UI) và không xem được cảnh vách rơi ở từng frame trung gian dưới 1/24 s.
- Không có `production-lemo.md` trong thư mục tập (đã dùng `video/TREATMENT.md` và `storyboard.md`).

---

# Lượt 2 (assembly-line) — QA 2026-12-08

- **Bản kiểm tra:** `exports/2026-100-swe05-function-200-dong-kho-bao-tri.vi.all.mp4` dựng lại sau sửa M1, M2 và các minor của v2 (chip "Ví dụ giả định" cố định 16,2–47,8 s).
- **Người kiểm:** QA độc lập. Tự ffprobe, đo LUFS/true peak, trích toàn bộ 1.248 frame từ MP4 (không dùng `video/out/`), mở xem ≥ 35 frame cỡ gốc 1080×1920 hoặc crop, và đo ink bbox trên cả 1.248 frame.
- **Kết quả: PASSED** (không blocker, không major). 2 major cũ đã đóng. Còn minor, và cần người nghe VO/foley + xem preview trên app trước khi đăng.

## Bảng cũ → mới

| # cũ | Kết quả | Bằng chứng trên MP4 mới |
|---|---|---|
| M1 giàn/biển lệch −105 px | **Đã sửa** | Xà giàn vàng x 334–746 (tâm 540,0), biển tiêu đề x 364–715 (tâm 539,5), giữ nguyên ở hook (0–6,6 s), poster và đoạn giàn hạ 40,7–47,9 s. Chỉ lệch trong lúc di chuyển 40,1–40,67 s (xem m4). |
| M2 dấu dính kiện/người đọc | **Đã sửa** | Crop frame 0 ×3: dấu nằm trong thân xe, hở 12 px dưới nhãn "Đổi cách trình bày" (chữ 'y' của "bày" không chạm), tay người đọc cách mép xe ~20 px, hai bánh xe và băng tải không bị đè. Dấu đặt sát sàn xe (~1 px), đúng kiểu "đặt trên xe", chấp nhận. |
| m1 khung màu cắt nhãn | Còn, nhẹ hơn | 19,9–21,2 s (đã xem 20,0/20,5/21,0): các khung vàng/xanh/đỏ chạy phía sau ba nhãn, nhãn nằm trên, chữ đọc nguyên vẹn; mép khung chạm mép nhãn ~1 s. Giữ minor. |
| m2 kiện bị V cắt khi xe rời | Còn (đã ghi storyboard) | 21,67–22,5 s kiện bị cắt còn "ối cách / hh bày"; ~43,9 s và ~46,3 s biển đang trượt vào/ra mép trên V (chữ "công việc", "ca kiểm tra" bị cắt). Chữ đã đọc xong trước hoặc là chữ lặp. Chấp nhận. |
| m3 phiếu phụ đề tắt 2 frame giữa cue | **Đã sửa** | Phiếu có mặt liên tục 0–48,0 s (1.152/1.152 frame), chỉ đổi chữ. |
| m4 40,1 s gần trống | Cải thiện, còn ~0,4 s | 40,0–40,5 s: Trước/Sau mờ đi, nhà "after" trượt từ phải về giữa, nửa trái trống và khung code đã biến mất, chưa có chữ trong khung; tâm nhà lệch tới +28 px lúc 40,5 s, về 540 lúc ~40,7 s. VO đang nói "tách có đổi hành vi không" và phiếu phụ đề vẫn hiện nên không mất thông tin. Minor, rủi ro nhịp chứ không phải lỗi bố cục. |
| m5 33,0–34,1 s hai ô Trước/Sau trống | Còn | ~1 s khung "Cùng dữ liệu thử" chỉ có hai ô viền; VO đang đọc "Mình chạy bản trước và sau…". Chấp nhận. |
| m6 chữ phụ đề lệch +37 px | **Đã sửa** | Ink chữ phụ đề x-tâm 538–540 trên mọi frame (đo vùng phải cuống số); phiếu 179–901, tâm 539,5–540. |
| m7 bộ giới hạn thêm nhiều gain | Đã đổi cách giới hạn, cần nghe | Xem mục Âm thanh. |

## Lỗi/ghi chú mới (mức minor trở xuống)

| # | Mức | Mốc | Mô tả | Đề xuất |
|---|---|---|---|---|
| n1 | minor | 6,9–7,6 s | Chuyển cảnh hook → khung code: dấu rời xe lúc máy zoom (~6,9 s) nhưng thẻ góc khung code chỉ hiện lại ~7,6 s. Khoảng ~0,7 s không có chữ "Ví dụ giả định" trên hình, đúng lúc VO vừa nói xong "Ví dụ giả định nhé" (7,1 s). Chip không cần có ở đây vì từ 0 đến 6,9 s và từ 7,6 s trở đi đều có nhãn. | Chấp nhận, hoặc cho thẻ góc hiện sớm 0,5 s |
| n2 | minor | cả phim | Chip "Ví dụ giả định" cao 35 px (y 1430–1465), chữ 30 px, nhỏ hơn ngưỡng 44 px chữ nội dung của `docs/04`. Đáy chip cách mốc UI đáy 1470 (450 px) chỉ 5 px; nằm trong biên nội bộ nhưng sát. Chip không chồng phiếu phụ đề (cách 14 px, cách bóng đổ 8 px), không chồng khung code. Chip ở y > 1440 nên không phải "toast phụ đề" của `series/tech-shorts/style.md` (quy tắc 1440 áp cho phụ đề; chip là nhãn, vùng cấm chữ quan trọng bắt đầu ở 1470). Không coi là lệch. | Xem preview Reels/TikTok/Shorts. Nếu UI che chip, phương án an toàn là bỏ chip và giữ nhãn ở thẻ góc khung code + sơ đồ (nhưng sẽ mất nhãn ở nhịp 6, 7) |
| n3 | minor | cả phim | Phụ đề chữ 34–40 px (code tự co xuống 34 khi dòng ~29–30 ký tự: cue 5, 6, 10, 13, 21). `series/tech-shorts/style.md` ghi 40 px, `docs/04` ghi chữ nội dung ≥ 44 px. Phiếu đã hạ còn 104 px cao để nhường chỗ cho chip. Đọc được trên frame 1080 px nhưng sát ngưỡng. | Chấp nhận có điều kiện; nếu muốn đủ 40 px, rút ngắn dòng dài ở cue 6, 10 |
| n4 | minor | 36,88–37,04 s | Thẻ "Khớp trong các ca đã thử" nhảy overshoot rộng hơn khung code ±12 px (x 178–912) khoảng 5 frame, rồi về đúng. Tâm lệch +6 px trong lúc nhảy. Không che chữ. | Chấp nhận |
| n5 | minor | 16,1–16,35 s | Hai nhãn "Ví dụ giả định" (thẻ góc và chip) cùng hiện ~0,1 s trong lúc thẻ đổi sang "Theo mình"; số huy hiệu bên cuống phiếu chậm ~0,2 s so với chữ cue ("3" còn trong lúc chữ "Theo mình…" đã hiện). Không chồng hình. | Chấp nhận |
| n6 | trivial | — | Cue 6 hiện 1,62 s (7 từ), ngắn hơn quy ước 1,8 s trong lượt trước; cue cùng một câu với cue 7 và theo đúng nhịp VO. Audio dài 52,10 s so với video 52,00 s. | Chấp nhận |

## Phán xử các điểm đặt riêng

1. **Chip và phụ đề ở đáy.** Chip y 1430–1465, phiếu phụ đề y 1312–1416 (tâm ink 539,5–540, cách khung code 22 px), đều ≤ 1470 và nằm trong biên nội bộ `docs/04` (tránh ~450 px đáy). Chip tâm 539,5 trên 760/760 frame có chip (16,2–47,8 s). Quy tắc 1440 thuộc phụ đề (`series/tech-shorts/style.md` dòng 36); phụ đề đáy 1416 đạt. Không phải lệch. Rủi ro còn lại là biên 5 px với vùng UI, chưa xác minh bằng app thật. Chữ phụ đề 34–40 px: xem n3. **Kết luận: đạt, kèm điều kiện xem preview app.**
2. **Cờ "Ví dụ giả định" có suốt nội dung: đạt.** Có mặt trên xe (0–6,9 s), thẻ góc khung code (7,6–16,1 s), chip (16,2–47,8 s), chỉ hở ~0,7 s ở n1. Outro không còn chip và không cần (không có nội dung ví dụ).
3. **Vùng trống khi VO đang nói.** Còn hai chỗ: 33,0–34,1 s (hai ô Trước/Sau, VO đang nói tương ứng) và 40,0–40,5 s (nhà trượt về giữa, xem m4). Không có khung nào hết thông tin, không nhấp nháy.
4. **`check-layout.mjs` bị sửa quy tắc.** Đọc mã: cờ chỉ được miễn quy tắc "chữ ngoài khung dưới y 1290" và thêm quy tắc cờ ≤ 1470; vẫn kiểm cỡ ≥ 30 px cho cờ, chồng chữ với mọi chữ khác, x 180–900, phụ đề ≥ 34 px và ≤ 1440. Không che lỗi thật. Hạn chế: không kiểm hộp chip với hộp phiếu phụ đề (tôi đo tay: cách 14 px) và `build.sh` chỉ in cảnh báo (`|| echo`), không dừng build. Tôi đã tự kiểm lại bằng ink trên MP4 thay vì tin kết quả script.
5. **Âm thanh** (chỉ số đo, chưa nghe): xem mục Âm thanh bên dưới.
6. **Minor còn lại** như bảng trên; rủi ro nhịp 40,1 s: nửa trái trống ~0,4 s khi nhà trượt về giữa, VO vẫn có phụ đề, không có chữ cần đọc bị mất. Chấp nhận.

## Kỹ thuật (tự đo trên MP4 mới)

- 1080×1920, 24 fps (chuẩn Lemo, `docs/04`), H.264 High yuv420p BT.709, 1.248 frame = 52,00 s; AAC LC stereo 48 kHz. Độ dài trong 30–90 s. Blackdetect không chạy lại (không có khung đen khi xem từng frame).
- **Âm lượng:** −14,0 LUFS tích hợp, LRA 1,4 LU, true peak −2,0 dBTP (đạt ≤ −1). Mẫu đỉnh 0,795 (−1,99 dBFS), `astats` Flat factor 0, không mẫu nào > 0,80 (0 mẫu clip).
- **Giới hạn:** nhân tuyến tính bản mix trước master (`video/out/mix.wav`, peak −0,45 dBFS) với gain −1,64 dB (hệ số 0,828) cho đỉnh 0,786, thấp hơn ngưỡng 0,80 của `alimiter`. Nghĩa là `alimiter 0,80` cuối đã thực tế không cắt mẫu nào; cắt đỉnh nằm ở khâu `mix.py` (giọng: `compress` + `limit` 0,32, chuẩn hoá 0,9; foley: `limit` 0,5). Crest factor của giọng 12–17 dB mỗi giây, 78 chỗ có ≥ 3 mẫu liên tiếp trong 3% đỉnh (bão hoà nhẹ). Vì vậy không có pumping do bộ giới hạn cuối; còn méo do nén/giới hạn ở `mix.py` thì chỉ tai nghe mới biết.
- **Cân bằng (RMS stem sau gain):** giọng −15,3 dBFS, foley −30,0, nhạc −29,0; giọng hơn nhạc ~14 dB và hơn foley ~15 dB. Nhạc không lấn lời theo số đo.
- **Foley "sàn rơi":** 21,25 s, cửa sổ 0,4 s: foley RMS −17,6 dBFS, đỉnh −7,7 dBFS, giọng RMS −15,1 (foley chỉ thấp hơn giọng ~2,5 dB RMS ở khoảnh khắc này, đỉnh ~5 dB dưới đỉnh giọng). 21,6 và 21,75 s (cửa chớp): foley đỉnh −12,8 dBFS. Đỉnh foley bị hạ từ `FLM .5`, nên cú rơi nhẹ hơn bản trước; có đủ "thịt" hay không chỉ nghe mới đánh giá được.
- SRT (`exports/` và `captions/` giống nhau): 22 cue, ≤ 2 dòng, ≤ 30 ký tự/dòng, khớp từng chữ với cột VO của `script.vi.md`. Biên cue trùng khoảng nghỉ của giọng (đối chiếu năng lượng `stem_voice.wav`, 20 khối giọng; biên cue rơi vào các khoảng nghỉ, lệch ≤ 0,7 s, lớn nhất là cue 22 giữ thêm ~0,7 s sau lời); tốc độ 0,19–0,31 s/từ.
- License: `assets/LICENSES.md` và `video/CREDITS` khớp (Big Shoulders Display, Archivo, JetBrains Mono OFL; VSCO 2 CE và VCSL CC0; foley tự tổng hợp; VieNeu-TTS Hải Đăng; dòng "chưa có xác nhận từ LemoLab"). `publish.md` có dòng ghi chú TTS.

## Tâm x=540 đo ink trên MP4 xuất (1.248 frame)

| Thành phần | Frame đo | Kết quả |
|---|---|---|
| Phiếu phụ đề (viền) | 1.152 (0–48,0 s) | x 179–901, tâm 539,5–540,0, sai số ≤ 0,5 px |
| Chữ phụ đề (vùng phải cuống) | 1.152 | tâm 538–540 |
| Chip "Ví dụ giả định" | 760 (16,2–47,8 s) | x 430–649, tâm 539,5; y 1430–1465, đủ mọi frame |
| Khung V (viền trên) | 1.248 | 539,5 |
| Xà giàn vàng | hook 0–6,6 s và 40,7–47,9 s | 334–746, tâm 540,0 |
| Biển tiêu đề | cùng các đoạn trên | 364–715, tâm 539,5 |
| Khung code (navy) | ~1.100 frame | 182–897 (539,5); ngoại lệ chuyển cảnh 6,7–7,7 s, 36,9 s (n4), 40,2–40,7 s |
| Outro (biển CTA) | 48,3–51,9 s | viền 192–887 (đo ink) = 539,5; ba dòng chữ 539–543 (dòng 1 "Follow kênh…" 543,0 do dấu/chữ cái) |
| Hai nhà Trước/Sau (36,9 s) | đối chiếu | 205–875, tâm 540,0 |

Chữ/nhãn trong x 180–900: không có ink ngoài x 174–908 ngoài 5 frame overshoot ở 36,88–37,04 s; y < 240 và y > 1475: 0 px ở mọi frame (ngoài vùng UI).

## Nội dung (đạt)

- Chữ trên hình khớp `video/onscreen.json` / `research/code/demo.py` (đã chạy lại ở lượt 1; không đổi). "→ 5" hiện trọn vẹn 31,8–33,1 s (1,3 s ≥ 1,2 s), "Khớp trong các ca đã thử" 36,7–40,1 s. Nhãn "Theo mình" ở thẻ 16,1–20,9 s và biển 40,7–44 s, có trong lời đọc. Dữ liệu là ví dụ giả định ("An, Bình"), không PII.
- Hook: 3 giây đầu có đủ câu hỏi "Hàm 200 dòng, sửa ở đâu?", việc "Đổi cách trình bày" và nhãn "Ví dụ giả định", đọc được khi tắt tiếng. Poster 1080×1920 = frame 0 không phụ đề, đủ ba thông tin.
- Outro (48,5–50,5 s xem cỡ gốc): "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)", không đè chữ, nền nhà mờ.

## Nhịp và độ hấp dẫn so với bản dark-keynote

Hơn bản cũ rõ: hook có hình động và một câu hỏi, nhịp ba phòng màu kể được đúng lời đọc, nhịp 4 thấy tách dần ba tầng thành ba phòng (21,3–22,2 s, vách/sàn tách rõ hơn lượt 1, khung màu hiện sau), nhịp 6 hai nhà đặt cạnh nhau + thẻ Khớp đọc ngay, nhịp 7 giàn hạ và biển "Theo mình/Tách theo công việc/Chạy lại ca kiểm tra" hợp phần kết. Chip và phụ đề cao hơn làm đáy khung dày đặc hơn (hai phiếu liên tiếp), nhưng hình chính không bị ép.

## Không nghe/xem được

- Không nghe âm thanh. Cần người nghe: phát âm Hải Đăng và nhịp ngắt (ưu tiên "trình bày", "giả định nhé", "thứ tự cũ", "format_report", "count_items"), méo/bão hoà nhẹ ở đỉnh giọng sau `compress`+`limit` (ví dụ 1,5–2 s, 18,25 s, 44,5 s, 46,75 s), cú "sàn rơi" 21,25–21,75 s có đủ lực không, nhạc có lấn lời không.
- Không chạy lại ASR tiếng Việt (chỉ có model whisper tiếng Anh trong máy). VO dùng lại từ bản trước; đã đối chiếu biên cue với năng lượng giọng.
- Không xem trên app thật (Reels/TikTok/Shorts): rủi ro duy nhất là chip sát mốc UI đáy 1470 (n2) và phụ đề 34–40 px (n3).
- Không xét lại được cú rung máy ở từng khung giữa 1/24 s (24 fps); tại 21,25–21,6 s thấy khung nhà dịch chuyển nhẹ giữa các frame nhưng không đủ để đo biên độ.
