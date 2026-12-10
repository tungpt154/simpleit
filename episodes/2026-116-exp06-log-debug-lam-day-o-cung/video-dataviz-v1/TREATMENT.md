# TREATMENT — EXP-06 "Một log debug làm đầy ổ cứng" (Lemo-Opuscar, style `dataviz` = Data Storytelling, 1080×1920, 24 fps)

Viết TRƯỚC khi mở `DEMO.md` / mã demo của style. Lời lấy từ `assets/audio/vo.vi/vo.json` (Hải Đăng, 85,86 s kể cả outro; lời đọc kết thúc 82,46 s). Phim = 85,86 s + 1,2 s giữ khung cuối = 87,06 s. Đây là **tình huống giả định / mô phỏng**: cờ hiện suốt phim.

## 0. Chọn style và lý do đổi khỏi `data-physical`

Brief gợi ý `data-physical` (Data Physicalization). Đọc STYLE.md: **không hợp**, nên đổi.
1. Style là cảnh studio 3D (three.js, PBR, hàng nghìn tấm vật liệu instanced, HDRI, DOF, GTAO). Thư viện **không kèm mã demo** cho style này (chỉ có DEMO.md và `style.json`); phải viết cả bộ dựng 3D từ đầu, chi phí lớn và rủi ro cao so với mục tiêu là một chart nhỏ (hai cột, một đường, bốn file).
2. Quy tắc "mỗi con số có nguồn thống kê đã công bố hiển thị trong khung" và "một mảnh = một đơn vị đếm được": số của tập này là **mô phỏng tự chạy** (4.005.046 B, 758.890 B, 605.728 B) và **một phép tính giả định** (~25 ngày). Đặt chúng thành vật thể kim loại/acrylic dễ tạo ấn tượng "số đo thật"; bản chất giả định cần được nói to hơn chứ không giấu vào vật liệu đẹp.
3. Các đơn vị quá lệch: 4.005.046 B so với 758.890 B và 605.728 B. Mảnh "1 tấm = 100.000 B" cho 40 / 8 / 6 tấm, còn "1 request" thì không đếm được. Cột/đường thể hiện tỉ lệ trung thực hơn.

Chọn **`dataviz`**: "biểu đồ là cả bộ phim; mỗi dấu là một con số, mỗi chuyển động là một phép toán trên biểu đồ". Khớp nội dung: so cột (DEBUG và INFO), chuỗi theo ngày tới trần ổ 10 GB, trần của xoay vòng, **khung bị phá** ở ENOSPC, và "không bịa dữ liệu": dữ liệu là mô phỏng của chính mình, ghi nguồn ở khung. Chưa dùng trong EXP-01…05 hay SWE/IT-gần nhất (`dataviz` chỉ dùng ở ALG-02/15; các tập 097–115 dùng telestrator, living-screencast, circuit-board, iso-infographic, blueprint, hologram-hud, precise-mechanism, microgame, whiteboard, transit-map, game-show, ascii-crt, assembly-line-diagram, dark-keynote, oscilloscope-math, sketchnote, swiss-motion, pictogram-motion, security-xray, spreadsheet…).

Chỉnh cho hợp (không đụng STYLE.md): khổ dọc 1080×1920; 24 fps (STYLE: "on ones, 24 fps" cho nhịp nhạc 1/32 = 2 khung); phim một ngôn ngữ (tiếng Việt, không dòng tiếng Trung); font Newsreader / Caveat / IBM Plex Mono (OFL) có subset tiếng Việt, kiểm bằng fontTools trước khi dựng. Phụ đề là **chú thích hình** (serif, nền giấy), **đặt giữa** trục x=540 (STYLE: căn lề trái với biểu đồ; chuyển sang giữa vì luật căn giữa của chuỗi).

## 1. Ba cấu trúc ứng viên
1. **Một biểu đồ duy nhất biến hình** (cột → đường → cột…): đẹp về "morph", nhưng 14 nhịp có hai chuyện hoàn toàn khác nhau (kích thước log; mô hình điều khiển) nên một khung dễ rối nhãn.
2. **Hai trang giấy**: trang 1 "vấn đề" (mức log → hai cột → đường ngày → ENOSPC → mô phỏng chạy hết → ổ đầy → nguyên nhân), trang 2 "bài học" (code → bốn file → cảnh báo → không ghi nhạy cảm → chốt). Cắt (một lần duy nhất) giữa hai trang là chuyển cảnh có nghĩa: **bước ngoặt "Gốc vấn đề"**. Nhược: chuyển cảnh phải khoẻ.
3. **Chỉ một đường dung lượng chạy suốt phim** (đường dốc lên, rồi bị bẻ ngang bởi xoay vòng): rất sạch, nhưng các nhịp 2, 3, 7, 12, 13 không nằm trên đường đó.

**Chọn #2, mượn #3.** Một tờ giấy, camera 2D khoá (đẩy nhẹ 1,0 → 1,04), biểu đồ biến hình bằng phép toán biểu đồ (rescale, morph, phá khung); **không cắt cứng** (STYLE: cắt là hiếm và có nghĩa): bước ngoặt ở nhịp 9 là một **cú lật bút chì sang đầu đỏ → xanh** (đỏ = ghi/ cảnh báo, xanh = ghi nhớ/bài học) + giấy trượt lên một tờ mới (frame within frame). Đường dung lượng của #3 là xương sống của trang 1 (nhịp 1, 5, 6, 8) và quay lại thành đường **bị chặn** ở nhịp 11.

## 2. Logline và cung
Một đường dung lượng đi lên với tốc độ không đổi cho tới trần 10 GB; giấy rách ở trần, ENOSPC. Bút chì lật sang đầu xanh, rút trần xuống bằng bốn file và một đường cảnh báo trước khi chạm.
- Mở (0–6,5 s): câu hỏi + trục đã có ngay khung 0 + cờ giả định.
- Trang 1 — vấn đề (6,5–49,6 s): mức log; mặc định WARNING và setLevel(DEBUG); hai cột 4 MB / 0,76 MB; đường theo ngày; ENOSPC; chương trình vẫn chạy; ổ đầy ảnh hưởng ghi khác.
- Bước ngoặt (49,6 s): gốc vấn đề, hai nguyên nhân gộp.
- Trang 2 — bài học (56,1–82,5 s): code RotatingFileHandler; bốn file bị chặn ở 800.000 B; cảnh báo trước khi đầy; không ghi nhạy cảm + partition riêng; chốt.
- Outro 83,06–85,86 s + giữ 1,2 s.

## 3. Benchmark
- Các bài data-journalism dạng "một ý một biểu đồ" (kiểu trực quan hoá cuộn trang): học "trục mọc ra khi lời nói tên đơn vị lần đầu"; không lấy bố cục, màu hay chữ của bài nào.
- Bảng giám sát dung lượng ổ (đường dốc tới trần): học "trần là một đường ngang, hình nhìn là hiểu"; không dùng giao diện sản phẩm thật nào.
- Sổ tay vẽ biểu đồ bằng bút chì: học "dấu chấm có vòng mực mảnh để giá trị nhạt vẫn thấy rõ".

## 4. Bảng màu và vai trò (STYLE §3; mỗi màu một nghĩa)
giấy kem · mực nâu đen (trục, chữ, đường chính) · **bút chì xanh = ghi chú giả định, ghi nhớ, bài học** · **bút chì đỏ = bản ghi nguy hiểm: ENOSPC, "Logging error", cảnh báo** (chỉ có ở trang 1 và ở dòng WARNING) · một màu nhấn duy nhất (cam gạch) cho **cột DEBUG** (mức đang gây hại); INFO và bản bị giới hạn dùng mực nhạt. Không thang màu cầu vồng; dữ liệu không có giá trị trung tâm nên không dùng ramp phân kỳ.

## 5. Danh sách cảnh (mốc thật lấy từ `timeline.json`)
| # | Khoảng (≈) | Cảnh / phép toán biểu đồ | Máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–6,5 | Tiêu đề; trục ngày × dung lượng (trục trống), thanh ổ 10 GB, `app.log`; cờ giả định; đường dốc bắt đầu vẽ | khoá | Quy tắc 1: đủ thông tin từ khung 0 |
| 2 | 6,5–10,9 | Bốn cột mức log 10/20/30/40, DEBUG đậm | khoá | "Có các mức" |
| 3 | 10,9–14,9 | Đường ngưỡng "Mặc định: WARNING" ở 30; `setLevel(DEBUG)` hạ ngưỡng xuống 10 (rescale từng bước) | khoá | "DEBUG phải có người bật" |
| 4 | 14,9–22 | Morph bốn cột → hai cột: DEBUG 4.005.046 B, INFO 758.890 B; nhãn "Mô phỏng: 10000 request" | khoá | Số đo của mô phỏng |
| 5 | 22–29,4 | Chuyển sang trục ngày: đường dốc lên tới 10 GB ở ~25 ngày; ghi chú bút xanh giả định | đẩy nhẹ | Scale switch + nhãn giả định |
| 6 | 29,4–34,1 | Đường chạm trần, **giấy rách**, bút lật đỏ: `ENOSPC` / "No space left on device" | punch-in 2 khung + rung tắt dần | Khung bị phá (native move) |
| 7 | 34,1–42,1 | 100 chấm × 100 request lấp đầy hàng; bộ đếm 10000/10000; dải stderr "Logging error → stderr" | khoá | "Vẫn chạy xong" |
| 8 | 42,1–49,6 | Ba mũi tên ghi (file, dữ liệu khác) đổ vào ổ đầy → ENOSPC; nhãn giả định | khoá | Lan sang việc ghi khác |
| 9 | 49,6–56,1 | **Bước ngoặt**: hai thẻ nguyên nhân gộp thành một file phình; câu trích docs; bút lật sang xanh; giấy trượt sang tờ mới | đẩy lùi nhẹ | "Gốc vấn đề" |
| 10 | 56,1–64,2 | Thẻ code `RotatingFileHandler(...)` highlight `maxBytes`, `backupCount`; quy tắc "= 0 → không xoay vòng" | khoá | Bài học 1–2 |
| 11 | 64,2–68,5 | Bốn file app.log…3 là bốn ô; đường dung lượng bị chặn; 605.728 B ≤ 800.000 B so với cột 4.005.046 B | khoá | "0,6 MB thay vì 4 MB" |
| 12 | 68,5–71 | Đường cảnh báo hiện **trước** khi chạm trần; nhãn WARNING disk space low | khoá | Bài học 3 |
| 13 | 71–78,1 | Ba dòng "Không ghi thẳng" bị gạch bằng bút; hai ổ: hệ điều hành / log (partition tách) | khoá | Bài học 4 |
| 14 | 78,1–82,5 | Tiêu đề cũ bị gạch, bút viết lại "Log cần giới hạn"; thẻ nguồn S1–S3; nhãn giả định | đẩy nhẹ | "Kết: tiêu đề được viết lại" |
| 15 | 82,5–87,1 | Outro + nhãn TTS | khoá | Cố định theo series |

Máy: khoá là chính; đẩy vào ×1,0 → 1,04 ở cảnh 5 và 14; punch-in 2 khung + rung tắt dần ở cảnh 6; không có góc Dutch (giữ chữ đọc được). Mọi cụm hình căn tâm x=540; vùng an toàn x 180–900, y 250–1470, phụ đề ≤ y 1440.

## 6. Cue map (nhạc)
90 BPM (nhịp = 0,667 s; 1/32 = 2 khung ở 24 fps). Sonification: mỗi dấu dữ liệu = một "plonk" (sin + FM), cao độ theo giá trị; khớp thang ngũ cung ở giá trị thấp, nửa cung ở giữa; đường dung lượng lên là cung đi lên; ENOSPC: trần bị phá = tắt nhạc 0,4 s trước, rồi một cú va + giấy rách; trang 2 sáng hơn (hợp âm trưởng, nốt dịu); đường bị chặn = nốt lặp ở cùng cao độ (không leo nữa). Lặng thật (nhạc + foley = 0): ngay trước ENOSPC (≈ 29,0–29,45 s) và ngay trước câu chốt (≈ 77,8–78,2 s). Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB. Mọi âm thanh tổng hợp bằng code (không dùng sample ngoài).

## 7. Bảng âm thanh
| Cảnh | Nền | Foley | Nhạc |
|---|---|---|---|
| 1–5 | giấy, im | bút chì chạm, nét bút, trục "ruler hiss" | plonk theo giá trị, nền pad rất nhẹ |
| 6 | cắt nền | giấy rách + cú va | im 0,4 s rồi nốt thấp |
| 7–8 | nền mỏng | tick đều (10000 chấm), tiếng in chữ đỏ | nhịp 1/16 đều, không tăng |
| 9 | — | cú lật bút gỗ, giấy trượt | chuyển sang trưởng |
| 10–14 | nền sáng | gõ code, đường bị chặn "cạch" | nốt dịu, lặp |
| 15 | — | — | kết một nốt |

## So với demo (viết sau khi đọc DEMO.md/engine)
Dùng engine.js của demo (giấy, bút chì, inkShape, handText, drawPencil, ringPath), đổi khổ 1080×1920 và đổi font chữ tay. Khác demo ≥ 4/6: dữ liệu (log mô phỏng, không phải nhiệt độ), biểu đồ (cột, đường tới trần, lưới chấm, thẻ code, không dải sọc), cấu trúc (tờ giấy xếp trang dọc, máy trượt giữa các nhịp thay cho một chuyến máy liên tục), mở đầu (thanh ổ + tập tin, không cận cảnh một điểm), kết (tiêu đề bị gạch rồi viết lại), nhạc (tổng hợp 90 BPM Rê thứ → Rê trưởng, không dùng score.py). Chỗ lệch STYLE.md có chủ ý: phụ đề căn giữa; chữ tay Patrick Hand; không có camera zoom/Dutch (chữ phải nằm trong 180–900); cờ giả định và dòng nguồn cố định trên màn hình.
