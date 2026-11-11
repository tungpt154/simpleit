# QA — tập 57 «Lời hứa với xóm bên»

## QA lần 1 (2026-11-11) — bản MD5 `de535c97b61232684c8528d5939e3b73`

**Kết quả: FAILED.** Hình và kỹ thuật: **0 blocker, 2 major, 11 minor**. Ngoài ra còn mục **cần người nghe** (liệt kê cuối file), chưa ai nghe, nên dù sửa xong 2 major thì gate vẫn chỉ `passed` sau khi có người nghe VO và mix.

Người kiểm độc lập, chỉ đọc và đo, không sửa video, script hay storyboard. Kết quả chỉ áp dụng cho hash trên. Không tin báo cáo người dựng: đã tự trích frame bằng ffmpeg (toàn tập mỗi 1 s ở 720 px, cộng khoảng 60 khung full-res 1080×1920 ở các điểm nhịp, và chuỗi 12 khung/giây quanh các chuyển cảnh ~37,2 s, ~52,3 s, ~73,7 s), đo tâm bằng PIL trên pixel.

## Major (phải sửa, cần dựng lại)

**MJ1 — Nhịp 11 (61,8–66,6 s): sơ đồ lệch trái so với trục x=540 (vi phạm luật bất biến #10).**
- Đo trên pixel (vùng y 490–770): hai thanh `SLO` + nhãn «100% → không còn error budget» + nhãn «số trong truyện: ví dụ» + hai biểu tượng người đều nằm ở x 185–720, **tâm 452,5 px, lệch −88 px** trong suốt 61,8–64,3 s (khi chưa có bánh răng). Khi bánh răng «chi phí» hiện (từ ~64,3 s) bbox thành 185–880, tâm **526–533 px (lệch −7…−14 px)**, vẫn quá xa ngưỡng ≤1 px. Trong khi đó tiêu đề, nhãn «đắt · khó đạt», «khách ít phân biệt» và phụ đề nằm đúng tâm 540 nên lệch nhìn rõ (cụm hình dồn bên trái, nhãn giữa).
- Storyboard ghi «Không nhịp nào lệch có chủ ý» nên đây không phải ngoại lệ được duyệt. `layout-check.json` báo 0 lỗi vì không bắt lỗi này (kiểm bbox từng phần tử chứ không kiểm cụm).
- Các nhịp mặt sau khác đạt: nhịp 8, 9, 10, 12 bbox cụm 181–898 / 137–942, tâm 539,5.
- Đề xuất: căn cụm nhịp 11 (kể cả bánh răng, người) sao cho bbox đối xứng quanh 540, rồi đo lại ở từng trạng thái (chưa có / đang hiện bánh răng).

**MJ2 — Nhịp 14 (teaser, ~79,8–82,5 s): hình chồng nhau và tràn vùng art.** Xem full-res ở 80,5 s và 82,0 s:
- Mũi tên vàng bên phải **đè lên thân và tay anh Tuần** (và đèn lồng); bà áo đen đứng ngay trước trống **che chân/chỗ ngồi của anh Tuần** bằng mũ.
- Mũ nón lá của dân **chồng lên viền dưới khung art xanh** (người nhô lên khung); mũ người ngoài cùng bên trái chồng lên thuyền và bệ gói hàng; mũi tên trái đè lên chồng gói.
- Hai nhân vật được nhân đôi y hệt (cùng dáng, cùng trang phục) nên cụm trông thừa.
- Storyboard đã quy ước «mỗi người một ô x riêng», «không để thân người chồng lên thân người». Nội dung teaser vẫn đúng nghĩa (không ai bị đổ lỗi), chỉ lỗi bố cục.
- Đề xuất: đặt dân dưới khung art (không chồng viền), dời mũi tên khỏi thân người, không đặt người chồng lên anh Tuần.

## Kỹ thuật (đo trên chính file mp4)
- MD5 khớp `exports/render-log.json`. `ffprobe`: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04` + `docs/06`; chưa xác nhận từng nền tảng, nên đăng nháp trước), AAC LC 48 kHz stereo; video 85,333 s, audio 85,329 s. **≤ 90 s đạt** (lề ~4,7 s).
- `ebur128` tự chạy lại: **−14,0 LUFS** tích hợp, LRA 3,6 LU, **true peak −1,7 dBFS**; `volumedetect` max −1,7 dB (không clip). Khớp render-log.
- `layout-check.json` (người dựng chạy, chỉ tham khảo): 34 cue = 34 cue trong SRT, 0 cue > 2 dòng, 0 cue < 1,2 s, 0 chồng cue, 14 plaque không tràn. Như MJ1, công cụ này **bỏ sót** lỗi tâm nhịp 11.
- `tools/check-sync.py` chạy lại: 0 cue bị cờ, lệch tối đa 0,12 s ở cue neo chính xác. Nhưng các cue có «anchor tok» cho thấy phụ đề hiện **sớm hơn lời** (xem m5).
- Tâm x=540 (tự đo bằng PIL, sai số ≤1 px): khung tiêu đề (100–979, tâm 539,5), plaque phụ đề (138–942), mọi nhịp mặt trước 1–7, 13 (cụm 181–898 / 138–942), mặt sau nhịp 8, 9, 10, 12, outro (hình con ấn, hai khung disclaimer). **Chỉ nhịp 11 lệch (MJ1).** Frame mid-dissolve nhịp 2 (5,5 s: 536,5) là cross-fade, không tính.
- Safe zone: tiêu đề bắt đầu y ~275 (≥250), plaque kết thúc y ≤ ~1450 (< 1470), hình trong x 181–898; plaque x 138–942 (cách mép phải 138 px < 180 px tham khảo) nhưng đối xứng quanh 540 như các tập trước, theo quy tắc «không dịch tâm bố cục» của docs/04. Chữ nhỏ nhất khai báo 36 px (nhãn), nhãn khe 44 px, tiêu đề 50–64 px: đạt.

## Nội dung
- **Chữ trên hình ↔ script v1.2**: đủ và khớp từng ký tự: biển «Mọi đơn giao trong ngày», cartouche «Đình Sinh · năm xóm», tiêu đề nhịp 3–7 và nhãn khe, nhịp 8 (`error budget`, `SLI`, `SLO`, `SLA`), nhịp 9 (⚠ SLA ≠ SLO, «số đo», «mục tiêu cho SLI, trong một kỳ», «cam kết, có hậu quả», «một mình, không kèm cam kết», «đền», «Không có hậu quả rõ → thường chỉ là SLO», «hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại»), nhịp 10 (có «thường», «theo luật định từ trước», «có ngoại lệ», «số trong truyện: ví dụ»), nhịp 11 (⚠ «100% gần như luôn là mục tiêu sai», «100% → không còn error budget»), nhịp 12 (cả hai dòng nhỏ và ba thẻ), nhịp 13 (cartouche đỏ son), nhịp 14 («Tập sau: Đêm ai cũng chạy đi sửa»). **Số cho phép**: chỉ 98, 99, 100, «1 trên 100», «100%». Không số/chữ ngoài script, không chữ «thị trấn», không số dân, không tên hãng, không số SLA thật.
- **Phụ đề ↔ script**: ghép 34 cue, khớp từng chữ lời đọc của 14 nhịp + câu outro «Follow kênh và ấn thích để không bỏ lỡ video mới!» (bỏ «(tiếng mõ)» đúng ý). Thuật ngữ SLI/SLO/SLA/error budget viết đúng.
- **Hình ↔ fact-check (⚠)**: SLA ≠ SLO đạt (dưới `SLO` chỉ «một mình, không kèm cam kết», chữ «đền» + thúng gạo chỉ dưới `SLA`; không chữ «nội bộ», không «vi phạm SLA»). Khoảng error budget đỏ gắn vào thanh `SLO`, không gắn `SLA`; thanh `SLA` ngắn hơn một nấc, không ghi số chuẩn. 100% có «gần như luôn». Cổng/vải đỏ: quả cân và công tắc đều phủ vải đỏ ở 6d (31,6–32,1 s), nhịp 7 chỉ còn quả cân phủ vải đúng script. Khối `SLI` dùng bảng đếm ở cả nhịp 4, 8, 9, sổ trực chỉ là nơi chép (nhịp 7).
- **Đỏ mặt sau chỉ là điểm nhấn**: nhịp 8 ô `error budget`; nhịp 9 dấu đỏ nhỏ trên tờ `SLA`; nhịp 10–11 khoảng đỏ của thanh `SLO` (và nền đen khi hết); nhịp 12 gạch đỏ dưới «trễ». Không đỏ nào khác. Đạt.
- **Cast/màu khăn**: chị Lái xuất hiện một mình (nhịp 2c, 13b), không chung khung với Dừa; bà Tơ chỉ ở 2b và 13a, không có Mít. Ông Sành (tạp dề đen viền đỏ) mở đầu nối đúng teaser ds56 nhịp 12 (ông Sành, bà Thơm nón lá, ông Kình nón chàm lưới vắt vai). Đạt.
- **Nối ds58**: ds58 nhịp 1–2 (đêm, trống dồn anh Tuần gõ, biển «mọi đơn giao trong ngày» ở cổng chợ ban ngày, hàng ùn ở bến đò) khớp nhịp 14 ds57 (đêm, biển còn treo, gói chồng, trống dồn, dân chạy ra). VO nhịp 14 «một đêm, đơn trễ hàng loạt. Cả làng chạy ra, mỗi người sửa một kiểu» nối đúng «Đêm ấy, ai cũng chạy đi sửa». Không vẽ ai bị đổ lỗi. Đạt (trừ lỗi bố cục MJ2).
- **Outro**: có «Làng Đình Sinh là làng hư cấu» và «Giọng đọc được tạo bằng TTS», con ấn đỏ giữa, lời kêu gọi nguyên văn đúng `series/dinh-sinh/outro.vi.txt`, tâm 540. Đạt.
- **Nhãn opinion**: câu kết nhịp 13 giữ dạng trích dẫn trong cartouche (OPINION kiểu câu kết series). Có «thường», «gần như luôn», «theo luật định từ trước».
- **AI/disclaimer theo bible**: đạt như trên.
- **PII/nhạy cảm**: không có (hình vẽ bằng mã, không terminal/tab/tên thật/số dân).
- **Licence**: `assets/LICENSES.md` + `CREDITS.md` khớp (VieNeu-TTS Apache-2.0 có xác nhận chủ series 2026-10-26; engine Lemo MIT; font OFL; VCSL, VSCO CC0; SFX tổng hợp bằng mã). Không asset ngoài danh sách.
- **Mô tả video (dòng TTS + dòng «làng hư cấu»)**: chưa có `publish.md` ở bước này (thuộc `publisher-prep`); không chặn QA hình.

## Khả năng xem
Đã xem full-res hoặc crop lớn: nhịp 1 (0,5 s), 2 (2,0 / 3,5 / 5,5 / 6,5), 3 (13,0), 4 (15,5 / 17,5), 5 (20,5 / 22,5 / **24,0 = nhịp 5c**), 6 (26 / 28,5 / 31,5 / **32,3 = 6d** / 32,8), 7 (34 / 36,5), 8 (37–41), 9 (43,5 / 45 / 47 / 51), 10 (55 / 60), **11 (63,8 / 64,5 / 65,5 / 66,5)**, 12 (68 / 70 / 72), 13 (75 / 77), 14 (79 / 80,5 / 82), outro (83,5 / 84,5), cộng chuỗi 12 khung/giây quanh chuyển cảnh mặt trước→sau (36,9–37,9 s), nhịp 9→10 (52,1–53,3 s), mặt sau→trước (73,4–74,3 s). Hook nhịp 1 đọc được khi tắt tiếng (tiêu đề «Đơn nằm lại bến» + biển «Mọi đơn giao trong ngày» + bến đò có gói hàng + ông Sành đứng ngoài cổng). Không có nhấp nháy mạnh: chuyển cảnh là cross-fade qua giấy trắng ~0,25 s, độ tương phản thấp.
Nét hở do `carve()`: không thấy nét hở ở cổng chợ (4 lần in: chiều tà, sáng, mưa không in lại, đêm), biển, thanh gỗ, tờ lời hứa, khối `SLI/SLO/SLA`, các khung. Cổng và biển giống từng nét ở các lần in.
Nhịp 12 (người dựng đã nêu lệch storyboard): biểu tượng người (`userI`) thay dân, khung trái 245 px / phải 415 px, vạch chia ở x~453 — **chấp nhận** (xem m9): bbox cụm 181–898 đối xứng quanh 540, nghĩa «cãi nhau về mốc trễ» vẫn đọc được qua ↔ và biểu tượng mưa/đèn, không đụng nội dung kỹ thuật.

Lỗi hình khác (tất cả **minor**):
- **m1 (nhịp 9, ~44,5–52,3 s)**: nhãn dưới `SLO` ngắt «mục / tiêu cho SLI, / trong một kỳ» — tách giữa từ «mục tiêu», đọc vấp. Nên mở rộng bề ngang nhãn hoặc xuống dòng sau «mục tiêu».
- **m2 (nhiều nhịp)**: khe giữa nhãn khe và plaque phụ đề chỉ ~20–25 px (nhịp 2c, 4, 9, 10, 12, ví dụ nhịp 9 dòng «bồi thường mọi thiệt hại» cách plaque ~25 px; nhịp 12 dòng «của khách có thể không tính» ~22 px). Không chạm, nhưng dưới 40 px storyboard đã đặt.
- **m3 (nhịp 5, 19–24,5 s)**: tiêu đề «Lời hứa: 98 trên 100 / đơn» mồ côi chữ «đơn» ở dòng 2.
- **m4 (nhịp 13, ~74–77 s)**: cartouche 15 từ hiển thị ~3,1 s (≈0,21 s/từ, dưới 0,3 s/từ). Giảm nhẹ vì trùng lời đọc và phụ đề; các nhãn khác ≥0,3 s/từ.
- **m5 (phụ đề sớm hơn lời)**: dòng đầu nhịp 11 hiện **0,60 s trước** khi giọng đọc (61,79 vs 62,39); nhịp 5 cue 2 sớm 0,40 s, nhịp 6 cue 2 sớm 0,34 s, nhịp 13 sớm 0,26 s (do khoảng lặng đầu nhịp). Dưới 1 s nhưng vượt dung sai 0,25 s ở 4 cue; `check-sync` không cờ vì cue có neo.
- **m6 (chuyển cảnh)**: ~52,3–52,5 s thân hình trống ~0,25 s và dải hoa văn dưới khung vỡ nửa chừng 1–2 khung (dissolve); ~37,2–37,35 s gần như giấy trắng chỉ còn plaque. Ngắn, không gây khó chịu.
- **m7 (nhịp 5c, 24,0 s)**: dấu đỏ vuông chồng lên đường kẻ thứ ba trên tờ lời hứa. Bốn biểu tượng xóm dưới tờ không có chữ (không trái script).
- **m8 (nhịp 13, 74–77 s)**: tờ lời hứa trên giá kẹp giữa bà Thơm và ông Kình, nón/lưới ông Kình chồng góc phải tờ, rổ bà Thơm sát mép trái. Tờ vẫn đọc được (người trước đồ vật nền, cho phép).
- **m9 (nhịp 12)**: lệch storyboard đã nêu; phần trái nhiều khoảng trống, biểu tượng nhỏ (~60 px); hình «dân cãi nhau» của script thành biểu tượng trừu tượng. Chấp nhận vì không ảnh hưởng nghĩa và bố cục đối xứng.
- **m10 (nhịp 14)**: nhân bản hai người y hệt (xem MJ2).
- **m11 (tài liệu)**: `storyboard.md` vẫn ghi «Chưa có VO … mọi mốc là ước lượng»; bản render đã dựng theo `vo.json` thật (85,33 s). Nên đồng bộ lại; không ảnh hưởng video.

## Cần người nghe (không thể kiểm bằng công cụ; chưa đánh dấu passed)
Nghe hết VO trên bản mix, đối chiếu `pronunciation.tsv` của tập (SLI/SLO/SLA/error budget đang `ear?`) và của series. Nhận dạng tự động (`video/words.json`, ASR trong `content.json`) cho thấy nhiều chỗ nghe lệch; không kết luận được là lỗi TTS hay nhiễu ASR, **cần tai người**:
- **«trễ» nghe thành «chẽ/chế»** ở nhịp 5, 6 (hai lần), 14. Nếu tai người cũng nghe «chẽ» thì là lỗi nặng về nghĩa (blocker), vì «trễ» là từ trung tâm.
- Nhịp 6: «Mục tiêu» nghe thành «Búc tiêu/lúc tiêu»; «thanh gỗ» → «thành gỗ».
- Nhịp 4: «Cụ Bá» nghe «Cô bà/của bà»; nhịp 5 «Lời hứa» → «Đợi hứa»; nhịp 13 «Hứa điều» → «tựa điều», «chừa chỗ» → «trừ/chưa chỗ»; nhịp 3 «Rồi chẳng» → «dù chẳng», «đò chậm» → «đỏ chậm»; nhịp 1 «giao» → «sao», «bến» → «bên»; nhịp 5 «đền» → «nền»; nhịp 10 «lo sửa» → «lau sửa»; nhịp 12 «làng» → «làm»; nhịp 14 «sửa» → «xửa».
- **Cách đọc SLI/SLO/SLA** (đọc bằng «ét-eo-ai / ét-eo-ô / ét-eo-ây» theo quy ước API) có phân biệt rõ, đủ tự nhiên chưa; **error budget** đọc tiếng Anh có tự nhiên không; «Một trăm phần trăm»; «chín mươi tám / chín mươi chín».
- **Log drum thay mõ** (~36,9 s, trước chuyển sang mặt sau) có lấn lời nhịp 7–8 không, có hợp tai không.
- Nhịp ngắt câu ở nhịp 3, 6 (dài ~8 s), 9, 10; nhạc nền đàn tranh/sáo, tiếng chợ/mưa nhịp 1, 3, 5 có che VO không; ngắt nhạc nhịp 14 (trống dồn).
Nếu có từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp liên quan, dựng lại và chạy lại QA.

## Kết luận
Nội dung, chữ trên màn hình, phụ đề, kỹ thuật, licence, outro, nối ds56/ds58: đạt. **Không qua cổng vì 2 major hình học**: MJ1 (nhịp 11 lệch tâm 88 px / 7–14 px, vi phạm luật #10) và MJ2 (nhịp 14 chồng mũi tên/nhân vật/viền khung). Sau khi sửa và dựng lại, chạy lại QA hình cho nhịp 11 và 14 (và đo lại tâm cả tập), rồi người nghe VO + mix (đặc biệt «trễ», «Mục tiêu», «Cụ Bá», «chừa», SLI/SLO/SLA/error budget, log drum). 11 minor có thể sửa cùng đợt (ưu tiên m1, m5), không chặn.

---

## QA lần 2 (2026-11-11) — bản MD5 `d4a1efd152dafff67d8700493a688b9e` (86,75 s)

**Kết quả hình/kỹ thuật: ĐẠT vòng 2 (0 blocker, 0 major, 13 minor còn lại hoặc mới).** MJ1 và MJ2 của vòng 1 đã được sửa (tự đo và tự xem lại, không dựa báo cáo người dựng). Gate **chưa `passed`**: còn mục cần người nghe VO + mix (cuối phần này). `status.yaml: gates.qa` giữ `pending` kèm chú thích, theo cách đã dùng ở ds56.

Phương pháp: trích 347 khung full-res 1080×1920 (4 khung/giây, toàn tập), đo bbox bằng PIL trên pixel (mặt nạ: tối hoặc bão hòa cao; bỏ viền khung tiêu đề/phụ đề/dải hoa văn; hai cách đo: gồm đường đất và đã "bào" bỏ nét mảnh để chỉ còn hình), thêm khung 10/giây quanh nhịp 11 (61,5–67 s), tách từng phần tử nhịp 11 theo dải hàng; xem full-res hoặc crop 2–4× nhịp 14 (79,5 / 80,5 / 82,0), 5c (23,8), 9 (45), 10 (53), 13a/13b (74,6 / 76), outro (85), bảng 8 khung nhịp 2–5 và 13, độ chói quanh hai chuyển cảnh (36,8–37,8 s và 51,9–52,9 s).

### Kiểm lại hai major
- **MJ1 (nhịp 11, 61,8–66,6 s): ĐÃ SỬA.** Nhịp 11 nay chỉ còn hai thanh `SLO` (thanh trên có khoảng đỏ), nhãn «100% → không còn error budget», bánh răng (từ ~64,3 s), «số trong truyện: ví dụ», «đắt · khó đạt»; biểu tượng người đã bỏ. Đo từng phần tử ở 62,5 / 63,5 / 64,5 / 66,0 s: thanh 265–813 (539,0), 265–814 (539,5), nhãn 540,5 / 540,0, bánh răng 482–597 (539,5), «số trong truyện» 349–730 (539,5), «đắt · khó đạt» 407–673 (540,0); bbox cả cụm ở khung 0,1 s: 265–814 (**539,5**) suốt 62,0–66,6 s, không đổi khi bánh răng hiện. Khung duy nhất lệch (61,9 s, 414–556) là một khung cross-fade lúc thanh hiện ra. **Đạt ≤1 px.** Không chồng hình, khe giữa các phần tử ≥ 12 px (nhãn cách plaque ~58 px).
- **MJ2 (nhịp 14, ~79–83,5 s): ĐÃ SỬA.** Khung art xanh (182–897, tâm 539,5) chỉ còn cổng, biển, đèn lồng, gói chồng, trống + anh Tuần, mũi tên vàng trong khung đặt cạnh trụ trái (cách ≥ ~25 px, không đè người hay đèn). Dân đã tách ra **hàng riêng dưới khung art** (y ~1145–1287), mỗi người một ô x, hai mũi tên giữa các người, không còn mũ nhô lên viền khung, không còn mũi tên đè thân người, không còn bà áo đen che anh Tuần. Trống nằm trước anh Tuần (đồ vật nền, cho phép). Đạt về chồng hình. Còn hai điểm nhỏ ở m12 dưới đây.

### Tâm x=540 (đo lại toàn tập)
- Khung tiêu đề: 137/138–941/942, tâm 539,0–540,0 ở mọi khung. Plaque phụ đề: tâm 539,0–540,0. Outro: con ấn 457–623 (540), hai khung disclaimer, khung kêu gọi đúng trục.
- **Cụm chính (gồm đường đất/khung art, đo như vòng 1): tâm 539,0–540,5 ở mọi nhịp ổn định** (nhịp 1–2: 540,0 / 539,5; 3: 539,0; 4: 539,5/540,5; 5a–7: 539,5; 5c: 540,0 (280–800); 8: 539,5; 9: 539,0; 10: 539,5; **11: 539,5**; 12: 539,5; 13: 539,5; 14: 539,5; outro 540). Ngoại lệ đo được chỉ ở khung cross-fade/đang vẽ (3,0 s; 20,25 s; 78,75 s) và ở nhịp 2b (4,5–5,5 s: bbox 184–889 = 536,5; lệch −3,5 px; xem m14).
- **Điểm cần quyết định (m14):** nếu bỏ cả đường đất (chỉ đo hình) thì một số nhịp một người + đồ vật lệch khối lượng so với trục: nhịp 4 (16,75–18,5 s: hình 253–897, +35 px; bảng đếm ở trái, anh Tuần ở phải, đường đất giữ tâm), nhịp 10 đầu (52,5–54,75 s: −35,5 px do thanh `SLA` ngắn hơn và canh trái), nhịp 3 (10–16 s: −8…−14 px; 11,25–12 s: −51 px một khoảnh khắc). Vòng 1 đã chấp nhận cách đo theo bbox cả cụm gồm đường đất cho các nhịp này, vòng 2 giữ nguyên chuẩn, nên **không tính là lỗi mới hay major**, nhưng nếu chủ series muốn chuẩn chặt hơn thì các nhịp này cần canh lại.

### Kỹ thuật
- MD5 khớp `exports/render-log.json`. `ffprobe`: H.264, **1080×1920, 24 fps** (ngoại lệ Lemo như vòng 1), AAC 48 kHz; video 86,750 s, audio 86,737 s. **≤ 90 s đạt** (lề 3,25 s).
- `ebur128` chạy lại: **−14,0 LUFS** tích hợp, LRA 4,4 LU, **true peak −1,7 dBFS**. Khớp render-log. Không clip.
- `layout-check.json`: 34 cue = 34 cue SRT, 0 cue > 2 dòng, 0 cue < 1,2 s, 0 chồng, 14 plaque không tràn, 15 nhịp (tính cả outro).
- Chuyển cảnh: chói chỉ dịch từ ~203 lên ~235 rồi về ~192 trong ~0,5 s (36,9–37,5 s), và 191 → 209 → 191 (52,2–52,6 s). Không nhấp nháy mạnh.

### Nội dung (đối chiếu script đã pass)
- Chữ trên hình khớp từng ký tự các mục đã đối chiếu: nhịp 5c «trễ quá mức → đền»; nhịp 9 nhãn «số đo / mục tiêu cho SLI, trong một kỳ / một mình, không kèm cam kết / Không có hậu quả rõ → thường chỉ là SLO»; nhịp 10 «SLO chặt hơn SLA (thường)», «số trong truyện: ví dụ»; nhịp 11 «⚠ 100% gần như luôn là mục tiêu sai», «đắt · khó đạt», «100% → không còn error budget»; cartouche nhịp 13 «Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý.»; nhịp 14 «Đêm ai cũng chạy đi sửa»; outro «Làng Đình Sinh là làng hư cấu / Giọng đọc được tạo bằng TTS / Follow kênh và ấn thích để không bỏ lỡ video mới!». Số trên hình chỉ 98, 99, 100, «1 trên 100», «100%» (không số lạ).
- Phụ đề (34 cue) khớp lời đọc; thuật ngữ SLI/SLO/SLA/error budget viết đúng. `check-sync`: 0 cue cờ, lệch tối đa 0,12 s ở cue neo chính xác.
- Nhãn kinh nghiệm/ý kiến, «thường», «gần như luôn», «theo luật định từ trước» còn nguyên. PII: không có. Hook 3 s đầu đọc được khi tắt tiếng (tiêu đề «Đơn nằm lại bến» + biển + bến đò + ông Sành). Mô tả đăng (dòng TTS + «làng hư cấu»): chưa có `publish.md` (thuộc `publisher-prep`), không chặn.

### Minor đã sửa (xác nhận bằng đo/xem)
- **m1** nhãn nhịp 9 nay ngắt «mục tiêu cho / SLI, trong một kỳ» (không ngắt giữa từ): đã sửa.
- **m2** khe nhãn–plaque: nhịp 9 còn ~58 px, nhịp 11 ~58 px, nhịp 10 > 200 px: đã sửa ở các nhịp xem lại.
- **m3** tiêu đề nhịp 5 nay «Lời hứa: / 98 trên 100 đơn» (hai dòng cân): đã sửa.
- **m4** cartouche nhịp 13 hiện ~74,0–78,6 s (≥ 4,1 s cho 15 từ ≈ 0,27–0,3 s/từ): đạt, coi như đã sửa.
- **m7** dấu đỏ nhịp 5c: không còn đè lên đường kẻ, nhưng cạnh trên của dấu chạm đúng đường kẻ thứ ba, đầu đường kẻ nhô ra ~8 px bên phải dấu (xem crop 4×). Chấp nhận (dấu đóng lên giấy tự nhiên), vẫn **minor**, có thể hạ dấu 4–6 px.

### Minor còn lại / mới
- **m5 (phụ đề sớm hơn lời, chưa sửa):** nhịp 11 sớm **0,60 s** (61,79 vs 62,39), nhịp 5 cue 2 sớm 0,40 s, nhịp 6 cue 2 sớm 0,34 s, nhịp 13 sớm 0,26 s; còn lại ≤ 0,22 s. Giữ minor (< 1 s, trùng hình), ưu tiên nếu dựng lại.
- **m6 (chuyển cảnh, chưa sửa, giữ minor):** ~52,3–52,5 s dải hoa văn dưới khung vỡ nửa chừng, ~37,2 s gần như giấy trắng. Ngắn (~0,25 s), không chói, đã xem chuỗi chói ở trên; không đổi mức.
- **m8 (nhịp 13a, 74–75,3 s, chưa sửa, giữ minor):** tờ lời hứa trên giá kẹp giữa bà Thơm và ông Kình; mũ bà Thơm và nón ông Kình chồng góc tờ (người trước đồ vật, được phép), rổ bà Thơm sát mép trái tờ; vẫn đọc được. Không đổi mức vì không che chữ/số nào.
- **m9 (nhịp 12, chưa sửa, giữ minor):** biểu tượng thay người, nhiều khoảng trống bên trái; nghĩa vẫn rõ, bố cục đối xứng. Không đổi mức.
- **m11 (tài liệu, chưa sửa, giữ minor):** `storyboard.md` còn ghi «Chưa có VO … mọi mốc là ước lượng»; không ảnh hưởng video, sửa trước khi lưu trữ.
- **m10 (nhịp 14, hạ mức):** vẫn dùng hai kiểu nhân vật lặp lại (hai người nón lá, hai bà áo đen) nhưng nay khác tư thế (một người giang tay, một người chỉ tay), tách trong hàng có mũi tên; coi như "đám đông" theo ngoại lệ storyboard, hạ xuống minor ghi chú, không cần sửa.
- **m12 (nhịp 14, 82,0–83,5 s, mới):** (a) hàng dân chỉ bbox 187–882 → **tâm 534,5 (−5,5 px)** do tay giang trái và đĩa/phải khác độ rộng; cụm "khung art + hàng dân" vẫn 539,5 nhưng hàng dân tự nó vượt ngưỡng 1 px; (b) khe từ chân dân (y ~1287) đến plaque phụ đề (y 1298) chỉ **~11 px** (< 12 px yêu cầu). Không chồng, không chạm. Khuyến nghị: dịch hàng dân +5 px và nâng ~10 px khi dựng lại. Tôi giữ minor vì không có chồng hình; nếu chủ series áp ngưỡng 1 px cho từng hàng thì nâng thành major.
- **m13 (nhịp 13b, 75,3–78,6 s, mới hoặc chưa ai ghi):** đường đất (y ~1100, x 185–895) chạy ngang eo/dây gánh của chị Lái, chị đứng thấp hơn đường ~110 px nên nét kẻ xuyên sau thân. Đọc như đường chân trời; nhưng nhìn gần như nét đè lên người. Khuyến nghị hạ đường xuống chân nhân vật hoặc bỏ đường ở 13b.
- **m14 (khối lượng hình lệch trục ở vài nhịp, xem phần Tâm):** nhịp 2b bbox −3,5 px (4,5–5,5 s), nhịp 4 +35 px, nhịp 10 đầu −35 px nếu bỏ đường đất. Theo chuẩn vòng 1 thì không phải lỗi; nêu để chủ series quyết định.

### Cần NGƯỜI nghe (không thể kiểm bằng công cụ; chưa đánh dấu passed)
Chưa ai nghe bản mix; ASR (`video/words.json`) vẫn nghe lệch ở các chỗ dưới, không kết luận được là lỗi TTS hay nhiễu ASR:
1. **«trễ» nghe «chẽ/chế»** ở nhịp 5, 6, 14 (nếu tai người cũng nghe «chẽ» thì là lỗi nghĩa nặng, tính blocker; «trễ» là từ trung tâm).
2. «**Mục tiêu**» (nhịp 6, ASR nghe «Búc/lúc tiêu»), «thanh gỗ».
3. «**Cụ Bá**» (nhịp 4, ASR nghe «Cô bà/của bà»).
4. «**chừa** chỗ» (nhịp 13, ASR «trừ/chưa chỗ»), «Hứa điều» (ASR «tựa điều»).
5. «**đền**» (nhịp 5, ASR «nền»), nhịp 3 «đò chậm» (ASR «đỏ chậm»), «Rồi chẳng» (ASR «dù chẳng»), nhịp 1 «giao»/«bến» (ASR «sao»/«bên»), nhịp 10 «lo sửa», nhịp 12 «làng», nhịp 14 «sửa».
6. **Cách đọc SLI / SLO / SLA / error budget** (ét-eo-ai / ét-eo-ô / ét-eo-ây, `pronunciation.tsv` đang `ear?`): có phân biệt rõ, tự nhiên chưa; «một trăm phần trăm», «chín mươi tám / chín mươi chín».
7. **Log drum thay mõ** (~36,9 s, trước mặt sau): có lấn lời nhịp 7–8, có hợp tai không.
8. **Nhịp ngắt câu** nhịp 3, 6 (dài ~8 s), 9, 10; nhạc/tiếng chợ/mưa nhịp 1, 3, 5 có che VO không; ngắt nhạc + trống dồn nhịp 14 có lấn câu «Cả làng chạy ra…» không.
Nếu có từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp, dựng lại, chạy lại QA cho nhịp liên quan.

### Kết luận vòng 2
Hình và kỹ thuật **đạt**: không blocker, không major (MJ1, MJ2 đã sửa, tâm 539–540,5 mọi nhịp theo chuẩn cụm, nhịp 11 từng phần tử ≤1 px). Gate giữ **`pending`**: chờ người nghe VO + mix (mục trên). Khuyến nghị sửa cùng đợt nếu dựng lại vì việc nhỏ: m12 (dịch hàng dân +5 px, nâng 10 px), m13 (đường đất 13b), m5 (nhịp 11 sớm 0,6 s). Chủ series quyết định m14 (chuẩn đo khối lượng hình) và m12 (ngưỡng từng hàng).
