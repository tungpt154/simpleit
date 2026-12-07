# TREATMENT — SEC-02 XSS (halftone-dossier, 1080×1920, 30 fps, ≈ 85,4 s)

Viết TRƯỚC khi đọc `DEMO.md` / mã demo của style (DIRECTOR §4). Chỉ đã đọc `STYLE.md`, `DIRECTOR.md`, storyboard.

## Kiểm trùng style
`grep -rl halftone-dossier episodes/*/video/TREATMENT.md` trước khi dựng: không có tập nào khác dùng (chỉ tập này). Giữ `halftone-dossier`.

## Ba cấu trúc ứng viên
1. **Hồ sơ từng vật chứng (exhibit file).** Mở bằng con dấu đỏ `XSS` giáng xuống một dòng terminal; sau đó mỗi nhịp là một "thẻ hồ sơ" có tab chương (Định nghĩa → Code sai → Cách sửa → Đúng ngữ cảnh → Công cụ → Lọc input → Lớp dự phòng → Phán quyết); con dấu xanh `TEXT` đóng ở cuối; hồ sơ được xếp vào ngăn kéo. Hợp với lời đọc tuần tự, mỗi nhịp một ý.
2. **Báo cáo giải mật (redaction).** Cả phim là một trang bị bôi đen; mỗi nhịp một thanh đen được gỡ để lộ phần giải thích, thanh cuối gỡ ra thấy câu "chỉ là text". Đẹp, nhưng chữ bị che nhiều làm khó đọc code và ép người xem chờ thanh gỡ trước khi đọc được.
3. **Đơn khiếu nại bảo hiểm.** Mỗi vật chứng mâu thuẫn với lời khai ("đó chỉ là chữ"). Gợi chuyện điều tra/tranh cãi, trùng hướng "điều tra" của SEC-05 mà storyboard đã yêu cầu tránh.

**Chọn #1**, với hai điều chỉnh để tránh thành "bản demo kể lại": (a) kết bằng **ngăn kéo hồ sơ** (thẻ giấy trượt vào ngăn đầy thẻ giống hệt, "còn nhiều hồ sơ khác") thay cho phán quyết có người; (b) hai con dấu cách nhau 69 s, đỏ ở hook và xanh ở cuối, là vòng cung của tập (vấn đề có tên → cách xử lý).

Mở đầu: **một dòng terminal đã in sẵn** trên thẻ giấy trắng (thông tin đủ ngay frame 0, hai mép thẻ thấy trọn), tô vàng "thẻ" lúc 3,3 s, rồi con dấu. Không có chip mã tập, không số hồ sơ bịa.

## Logline và vòng cung
Một bình luận chỉ là chữ, nhưng khi ghép thẳng vào HTML nó bị in ra thành thẻ; cách xử lý là coi mọi chuỗi từ người dùng là text và escape đúng chỗ.
- Setup (0–8,6): chuỗi `<b>hi</b>` vào, `<p><b>hi</b></p>` ra, con dấu XSS.
- Turn (8,9–28,7): định nghĩa, code sai, chuỗi giả định chỉ in ra.
- Giải (28,9–74,2): escape, đúng ngữ cảnh, công cụ, lọc chưa đủ, hai lớp.
- Kết (74,5–85,4): con dấu TEXT, `html.escape(c)`, ý kiến, hồ sơ vào ngăn kéo.

## Benchmark
- **Papers, Please** (giao diện kiểm giấy tờ, 2013): học cách một con dấu là cú đánh nhấn của cả phân đoạn, thẻ giấy đặt trên mặt bàn, nhịp "đọc rồi mới đóng dấu". Không lấy: chữ/nhãn, bố cục quầy, nhạc.
- **In offset / Ben-Day dot trên poster pop-art**: học mật độ chấm làm "độ căng" (dày ở mép khi vấn đề, thưa dần khi lời giải). Không lấy: hình/nhân vật cụ thể.

## Danh sách cảnh (khung)
Cả phim là camera chính diện khoá, nhịp đập 0,6 %. Bốn kiểu chuyển động camera/khung: (1) khoá + nhịp đập; (2) rung giảm bậc hai ở hai con dấu; (3) **snap zoom** ×1,6 vào `&lt;b&gt;` (S4, sau khi thông tin đã hiện trọn); (4) **lật trang** B3→B4; (5) pull back nhẹ ở outro để lộ ngăn kéo (đóng).

| Cảnh | Giây (vo.json) | Khung | Camera | Lý do |
|---|---|---|---|---|
| S1 hook | 0–8,79 | trung cảnh, thẻ terminal giữa | khoá, rung ở con dấu 7,3 s | một chuỗi vào, một chuỗi ra, rồi tên lỗi |
| S2 Định nghĩa | 8,79–15,09 | hai thẻ dọc + mũi tên | khoá | khái niệm một chiều: dữ liệu → code |
| S3 Code sai | 15,09–28,81 | thẻ code trên, terminal dưới; lật trang tại 23,38 | khoá, lật trang | thấy nguyên nhân (f-string) rồi kết quả |
| S4 Cách sửa | 28,81–37,83 | code + terminal | snap zoom 34,0–35,1 | "nhìn kỹ" `&lt;` `&gt;` |
| S5 Ngữ cảnh | 37,83–48,21 | băng ✗ + lưới 2×2 + nguồn | khoá | bốn ô, mỗi ô nảy theo lời |
| S6 Công cụ | 48,21–56,99 | hai thẻ chồng dọc | khoá | Jinja2 và JavaScript |
| S7 Lọc input | 56,99–63,37 | tiêu đề lớn serif + băng ✗ | khoá | nhịp thở: ít phần tử |
| S8 Hai lớp | 63,37–74,31 | hai tấm giấy xếp chồng | khoá | lớp đầu rạn, lớp dự phòng đỡ |
| S9 Phán quyết | 74,31–82,28 | câu kết + con dấu xanh + khung + giấy ghi chú | khoá, rung ở dấu | giải quyết |
| S10 outro | 82,28–85,40 | ngăn kéo | pull back | "đã đóng hồ sơ, còn nhiều hồ sơ khác" |

## Beat sheet
Theo bảng "Beats" của storyboard (mốc từng từ lấy từ `words.json` qua `prepare.py`, bảng `K`). Nhịp có chủ ý: hai khoảng trống nhạc 0,25 s trước hai con dấu (7,3 s và ≈76,6 s), một lần thở ở S7 (ít phần tử, nhạc hạ), tăng tốc ở S5 (bốn ô nảy liên tiếp), chậm lại ở S8 (hai lớp xếp chậm).

## Cue map (nhạc/hình/chữ)
Tempo 96 BPM (1 phách = 0,625 s, 1 ô nhịp = 2,5 s), điệu Rê thứ → Fa → Sol thứ → Rê → Si giáng → La → Rê → Fa/Sol → Rê. Hình khoá theo lời đọc chứ không theo phách, trừ hai con dấu canh vào phách gần nhất và tick gõ máy ở code.
- 0,0–7,0 bass 8 nốt + marimba (sample); 7,0–7,3 nhạc về 0 (digital zero) → boom; 7,3 con dấu; nhạc vào lại 7,9.
- Wipe cuối mỗi cảnh vào tiếng whoosh, tâm tại điểm giữa khoảng lặng giữa hai nhịp VO.
- 76,3–76,9 nhạc về 0 → con dấu xanh 76,6; nhạc quay lại 77,2; kết bằng chuông 82,9 và nhạc giảm đến 0 lúc 85,4.

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| S1 | giấy, quạt rất nhỏ | click gõ phím, ting tô vàng, boom + click con dấu, màn trập | bass + marimba, **lặng thật 7,0–7,35** |
| S2 | – | pop từng ký tự, thud thẻ B | giữ |
| S3 | – | gõ máy 3 dòng, in ký tự, giấy lật tại 23,38 | giữ, hạ nhẹ ở B4 |
| S4 | – | click, pluck vàng, whoosh snap zoom | giữ |
| S5 | – | 4 pluck bậc lên, xoẹt gạch ngang | thêm pad |
| S6 | – | click gõ, stamp nhỏ, pop ✓, gạch | giữ |
| S7 | – | thud tiêu đề | hạ −4 dB |
| S8 | – | crack nhẹ, pluck xuống/lên | giữ |
| S9 | – | boom + click (con dấu xanh), giấy trượt | **lặng thật ≈76,3–76,9** rồi vào lại |
| S10 | giấy | foley ngăn kéo, chuông | giảm đến 0 |

## Phụ đề và tiêu đề
Phụ đề: pill mực navy, chữ giấy, từ khoá tô vàng; 40 px sans đậm (Be Vietnam Pro); tối đa 2 dòng × 30 ký tự; tâm x=540. Tiêu đề: serif đen (font OFL có glyph tiếng Việt, kiểm bằng fontTools), 100–150 px, **căn giữa** (lệch có chủ ý so với STYLE căn trái, theo luật 10), bóng lệch màu +8/+8 px. Code: JetBrains Mono 800, 36 px, `letterSpacing` ≠ 0 để tắt ligature.

## Khác demo (kiểm sau khi đọc DEMO.md, xem bảng ở cuối file)
Đã đọc `DEMO.md` (demo "Case File: Chubby", mèo béo bị xét xử) sau khi viết các mục trên. So sánh sáu mục (DIRECTOR §11):

| Mục | Demo | Tập này | Khác? |
|---|---|---|---|
| Cấu trúc | tiêu đề → cáo trạng → ảnh nghi phạm → Tội 01/02/03 → "tổng kết" → phán quyết → khép hồ sơ; truyện hài về một con mèo | giải thích kỹ thuật theo chương (Định nghĩa → Code sai → Cách sửa → Đúng ngữ cảnh → Công cụ → Lọc input → Hai lớp → Phán quyết), không nghi phạm, không đếm "tội" | khác |
| Mở đầu | thẻ tiêu đề nền xanh, chữ CHUBBY rơi từng chữ, mèo ló ra | khung terminal đã đủ thông tin ngay frame 0, không thẻ tiêu đề, không rơi chữ | khác |
| Cú đặc trưng | con dấu phán quyết + tia + confetti; ảnh nghi phạm có đèn flash | chuỗi chữ bị tô vàng thành "thẻ", con dấu đỏ XSS lên một dòng terminal; snap zoom vào chấm bán sắc ở `&lt;b&gt;`; lật trang sang ví dụ giả định (con dấu có ở cả hai) | khác một phần (dùng cú đóng dấu) |
| Máy quay | đẩy vào chậm, flash hai lần, rung ở mọi cú đáp, kết thúc mờ sang navy | khoá chính diện + nhịp đập; rung chỉ ở hai con dấu; snap zoom 1 lần; lật trang; kéo ra nhẹ ở outro; không flash ảnh | khác một phần |
| Nhạc | 120 BPM synth pop tổng hợp, build + drop ở phán quyết, chuông cuối | 96 BPM bằng sample CC0 (marimba, vibraphone, bass ngón, kalimba, glockenspiel), hai lặng thật trước hai con dấu, không build/drop | khác |
| Kết | hồ sơ + mèo ngủ + con dấu "结案" + lời đùa, mờ dần | hồ sơ trượt vào ngăn kéo đầy hồ sơ giống nhau, ngăn đóng, chuông, nhãn TTS | khác |

4 mục khác hẳn (cấu trúc, mở đầu, nhạc, kết) và 2 khác một phần: đạt ≥ 4/6. Giữ chung với demo có chủ ý: giấy, chấm bán sắc, con dấu, dot wipe, caption bar, quy ước màu mực.

## Thay đổi so với STYLE.md và storyboard
- Tiêu đề căn giữa (STYLE căn trái), theo luật 10 của dự án; bóng lệch màu +8/+8 px.
- Font tiêu đề: Noto Serif (OFL, có glyph tiếng Việt) thay Noto Serif SC của demo (không có glyph Việt). ✓ ✗ ↪ vẽ bằng nét vì ba font không có glyph này.
- Con dấu có mặt đúng hai lần (đỏ XSS lúc 7,78 s, xanh ngọc TEXT lúc ≈76,3 s) theo vòng cung "vấn đề có tên → cách xử lý".
- Không HUD số hồ sơ, không chip mã tập (quy tắc 2 của người dùng).
