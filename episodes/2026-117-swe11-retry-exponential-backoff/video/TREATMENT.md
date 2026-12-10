# TREATMENT — SWE-11 "Retry đúng cách: exponential backoff" (Lemo-Opuscar, style `oscilloscope-math`, 1080×1920, 24 fps)

> Viết trước khi mở DEMO.md; mục "So với demo" (§9) viết sau khi đã đọc. Khổ dọc, trục x=540, vùng chữ x 180–900 / y 250–1470, phụ đề ≤ y 1440, −14 LUFS, yuv420p tv bt709.
> Toàn bộ là **ví dụ giả định**: huy hiệu "Ví dụ giả định" hiện ở nhịp 1 và nhịp 4–8 (các nhịp 2, 3, 9 là khái niệm chung/ý kiến, huy hiệu ẩn như IT-23; ghi trong storyboard).

## 0. Style và lý do

Style do người điều phối chỉ định (`oscilloscope-math`), đã kiểm: **chưa dùng ở 5 tập gần nhất** (IT-24 security-xray, EXP-03 thermal-camera, EXP-04 dataviz, EXP-05, EXP-06 ascii-crt). Style này đã dùng ở EXP-01 (retry, tập 067), ALG-02, ALG-18, IT-22 và IT-23 (ngoài 5 tập gần nhất); nên treatment **phải khác EXP-01 rõ ràng** (xem §9): EXP-01 là đồ thị tải-theo-thời-gian, STOP/RUN và tua ngược; SWE-11 là **máy hiện sóng nhiều kênh**: mỗi client một kênh, mỗi lần gọi là một **xung**; câu chuyện là *xung trùng nhau hay tản ra*. Không có đồ thị tải liên tục, không STOP/RUN, không tua, không tắt nguồn. Khác SWE-02..06 và SWE-12..15 (countdown, pip-simulation, pen-plotter, brick-toy…).

Lý do hợp nội dung: backoff là chuyện **thời điểm của các xung** trên trục thời gian; "đồng loạt vs tản ra" đọc được ngay trên một dải scope, và cộng các kênh lại thành một kênh "tải" cho thấy cụm xung. Mọi vị trí xung đều từ `research/code` (`onscreen_backoff.py`, có assert) qua `tools/make_data.py` → `data.json`.

## 1. Ba cấu trúc ứng viên

A. **Tuần tự theo script, mỗi nhịp một thẻ chữ** trên nền scope. Đúng ngữ pháp nhưng rời rạc, hình không có nhân vật xuyên suốt.
B. **Một đồ thị tải theo thời gian** (như EXP-01). Trùng EXP-01, bỏ.
C. **Ba kênh, một trục thời gian xuyên suốt**: ba client là ba kênh scope; hình thay đổi theo ý của từng nhịp trên **cùng một khung** (các kênh trượt về bố cục khác, cửa sổ thời gian lặn/kéo bằng "vặn núm"). Hook = cả ba kênh đã có đủ xung trùng nhau + kênh tải có cột cao 3 (đủ thông tin từ frame 0).

**Chọn C.** Vòng cung: *đồng loạt* (nhịp 1) → phân loại lỗi và idempotent trên 2 kênh lớn (2–3) → đồ thị cột mức chờ 1…30 (4, cú đổi khung duy nhất) → **trở lại ba kênh: xung trùng ở giây 1, 3, 7, 15, cột tải cao 3** (5, "chưa đủ") → **vặn núm TIME/DIV 2 s → 1 s, xung trượt ra các vị trí jitter, cột tải thấp 1** (6, cú ngoặt) → một kênh thu về: Retry-After kéo xung ra giây 120 (7) → năm xung rồi dấu chéo hổ phách (8) → họ đường trần không số, con trỏ hổ phách trượt qua (9) → thẻ outro.

**Cú ngoặt = *Knob zoom* nhịp 6**: cùng lúc cửa sổ thu từ 16.5 s về 6.5 s, các xung trượt từ vị trí đồng bộ sang vị trí jitter, cụm cột tải 3 tách thành cột 1, các vạch hổ phách (đánh dấu trùng) biến mất. Âm thanh: 3 nốt cùng lúc thành hợp âm (nhịp 5) rồi rải thành mưa nốt (nhịp 6).

## 2. Benchmark (ngữ pháp, không chép hình)

- Máy hiện sóng nhiều kênh (kênh xếp dọc, con trỏ hổ phách đo trùng): học cách đọc "cùng thời điểm" bằng một vạch dọc xuyên các kênh. Không lấy bố cục panel, logo.
- Biểu đồ "mưa xung / raster plot" của khoa học thần kinh (các hàng xung theo thời gian, đồng bộ vs không đồng bộ): học cách thấy **đồng bộ** bằng cột thẳng hàng. Không lấy hình cụ thể.
- 3Blue1Brown: con số nhảy theo vật đang vẽ; đẩy/kéo cửa sổ để thấy chi tiết.

## 3. Bố cục cố định (trục x=540)

| Vùng | y | Nội dung |
|---|---|---|
| Huy hiệu | 250–320 | khung viền 720 px, "Ví dụ giả định" (STIX 38 px); nhịp 1 và 4–8 |
| Tiêu đề | 380–480 | 1–2 dòng STIX 36–42 px, căn giữa; nhịp 1 là 503 viết bằng tia (đã viết sẵn từ frame 0) |
| Scope | 556–1150, x 180–900 | kênh client 1–3 (hoặc 2 / 1 kênh lớn), kênh "tải" (tổng số xung trùng), lưới chấm, TIME/DIV |
| Mốc giây | 1182 | 1, 3, 7, 15 (nhịp 5) |
| Dải đọc | 1228–1316 | JetBrains Mono 30 px (STIX 34 px cho câu chú thích dài), căn giữa 540 |
| Phụ đề | 1338–1440 | STIX 40 px, ≤ 2 dòng × 30 ký tự, hộp tối, căn 540 |

Nhãn kênh (client 1/2/3, tải, Tạm thời, Vĩnh viễn, Idempotent, Không idempotent) 30 px; nhãn đặt **trên** từng kênh, không bên cạnh xung. Bố cục kênh **trượt** giữa các nhịp (3 kênh nhỏ ↔ 2 kênh lớn ↔ 1 kênh lớn) bằng nội suy toạ độ, không cắt cảnh.

## 4. Danh sách cảnh (mốc thật ở `timeline.json`; bảng cập nhật sau khi có lời đọc ở storyboard)

| # | Nhịp | Cảnh | Máy quay (cửa sổ thời gian) | Vì sao |
|---|---|---|---|---|
| 1 | 1 | 3 kênh, 6 xung trùng, kênh tải cột 3; 503 đã viết; chùm quét chạy qua và mỗi cột chớp | khoá, 0.5 s/ô | luật hook: đủ thông tin từ frame 0 |
| 2 | 2 | 2 kênh lớn: "Tạm thời" (xung ngắn, ngắn, rồi cao = thành công) / "Vĩnh viễn" (một xung rồi dấu chéo hổ phách) | trượt bố cục | phân loại lỗi nhìn thấy được |
| 3 | 3 | "Idempotent": 3 xung, trạng thái đứng ở 1 bậc; "Không idempotent": mỗi xung một bậc | khoá | định nghĩa bằng hình, không cần số |
| 4 | 4 | Cột 1, 2, 4, 8, 16, 30 mọc từng cột, đường đứt "trần" | đổi sang đồ thị cột | mức chờ giãn theo cấp số nhân rồi chạm trần |
| 5 | 5 | Về 3 kênh: xung ở 1, 3, 7, 15 trùng hàng, vạch hổ phách xuyên qua, cột tải cao 3, mốc giây dưới | cửa sổ 16.5 s (2 s/ô) | "vẫn đồng loạt" |
| 6 | 6 | **Vặn núm** 16.5 → 6.5 s: xung trượt tới vị trí jitter; cột tải cao 1; 3 dòng giá trị | knob zoom (1 s/ô) | cú ngoặt |
| 7 | 7 | 1 kênh lớn: một xung, con trỏ hổ phách 0 → 120 s; xung "ý của mình" rơi ở 120 | kéo ra 6.5 → 130 s (20 s/ô) | Retry-After đẩy lần thử tới giây 120 |
| 8 | 8 | 5 xung (0, 1, 3, 7, 15) rồi dấu chéo hổ phách; đèn chuyển hổ phách | kéo vào 130 → 16.5 s | giới hạn lần gọi |
| 9 | 9 | Họ ba đường trần (tham số khác nhau, không số), con trỏ hổ phách trượt qua | khoá | "không có con số chuẩn" |
| 10 | outro | họ đường mờ, thẻ follow + nhãn TTS | khoá | bắt buộc |

Camera (cửa sổ + bố cục): khoá (1, 3, 9), trượt bố cục (2, 7), đổi chế độ (4), knob zoom (6), kéo ra (7), kéo vào (8).

## 5. Âm thanh (84 BPM, D Mixolydian — khác EXP-01 108 BPM A Dorian và demo 96 BPM A thứ)

**Tín hiệu nghe được = xung.** Mỗi xung là một nốt pluck cao độ theo kênh (client 1 = D5, 2 = F#5, 3 = A5); ba xung trùng nhau thành **hợp âm D trưởng** (nhịp 1, 5), xung tản ra thành **mưa nốt** (nhịp 6). Nền: drone D2 + hum điện. Nhạc: mẫu VCSL CC0 (vibraphone, marimba, glockenspiel), thưa; nhịp 4 mỗi cột một nốt đi lên (D, E, G, A, B, D' trần = nốt lặp). Dấu chéo hổ phách (nhịp 2, 8) = relay + nhạc tắt cứng; nhịp 8 hết lượt: **khoảng lặng thật** (digital zero) tới đầu nhịp 9, rồi hợp âm mở. Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB. Foley: tick từng ký tự, knob click ×5 + quét noise ở nhịp 6, blip mỗi xung, ding con trỏ.

## 6. Phụ đề, chữ

Phụ đề burn-in STIX 40 px, căn giữa, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s; số bằng chữ số; từ tiếng Anh giữ nguyên chữ Latin (retry, backoff, jitter, idempotent, client, header). Chữ trên hình: bảng "Chữ trên màn hình" ở `storyboard.md`.

## 7. Phong cách chữ/ánh sáng (STYLE.md)

Chùm tia xanh `#4DFF88`, chữ `#8DFFB0`, lõi nóng `#E6FFEC`, hổ phách `#FFB547` chỉ cho: vạch đánh dấu trùng, con trỏ đo (0 → 120), dấu chéo dừng, "Tham số giả định", "Theo mình". Bloom nhiều lớp, mờ dần xung theo `fl`, chữ không bị lóa.

## 8. Tuân thủ luật người dùng

Đủ thông tin từ frame 0 (503, ba kênh, cột tải, huy hiệu); không chip mã tập; số bằng chữ số; chữ nhỏ ≥ 30 px; không logo AWS/Google (chỉ chữ "AWS: …" như script); code không hiện trên hình nên không cần Python trên màn; mọi toạ độ xung/cột từ `data.json`.

## 9. So với demo (`DEMO.md`, *The Gibbs Phenomenon*) — viết sau khi đã đọc

| # | Hạng mục | Demo | SWE-11 | Kết luận |
|---|---|---|---|---|
| 1 | Cấu trúc | một câu hỏi → vòng tròn → chuỗi vòng → STOP lặn góc → ∞ → đặt tên | ba kênh xuyên suốt, mỗi nhịp một ý trên cùng khung; không có chuỗi xấp xỉ, không đặt tên cuối | khác |
| 2 | Mở đầu | chấm sáng, chùm tia viết sóng vuông, tiêu đề sau | khung đầy đủ ngay frame 0 (503, ba kênh trùng xung, cột tải 3, huy hiệu), chùm quét chỉ chớp xung | khác |
| 3 | Cảnh đặc trưng | STOP → lặn vào một góc → con trỏ đo độ vọt Δ | xung trùng nhau (hợp âm, cột tải 3) → vặn núm: xung tản ra, cột tải 1 | khác (chỉ chung "vặn núm") |
| 4 | Đường đi máy | theo điểm vẽ, kéo ra, đẩy vào, lặn 14×, kéo ra 0.55× | cửa sổ ngang 16.5 → 6.5 → 130 → 16.5 s, bố cục kênh trượt; không lặn sâu | khác |
| 5 | Nhạc | 96 BPM A thứ → A trưởng; nhạc bám vòng tròn | 84 BPM D Mixolydian; mỗi xung là một nốt, trùng = hợp âm, tản = mưa nốt; khoảng lặng ở nhịp 8–9 | khác |
| 6 | Kết | ∞, kéo ra, tên hiện tượng, tắt nguồn CRT | họ đường trần không số + con trỏ hổ phách, thẻ outro, không tắt nguồn | khác |

Kết quả: 6/6 khác (hạng mục 3 chỉ chung cử chỉ "vặn núm", vốn là *native move* của style).
