# TREATMENT — EXP-01 "Một dòng retry khiến hệ thống sập dây chuyền" (Lemo-Opuscar, style `oscilloscope-math`)

> Viết TRƯỚC khi mở DEMO.md / mã demo. Phần "So với demo" ở cuối viết sau khi đã đọc.
> Khổ 1080×1920 dọc, 24 fps (STYLE.md không đặt tốc độ khác), −14 LUFS, yuv420p tv bt709.
> Toàn bộ là **tình huống giả định**: cờ nổi "Tình huống giả định — mô phỏng, không phải sự cố có thật" có trên hình **từ frame 0 tới hết**; mọi số gắn "(mô phỏng)".

## 1. Ba cấu trúc ứng viên

1. **Dựng theo thời gian (đường thẳng).** Mở bằng màn hình tắt, bật nguồn (chấm → đường → lưới), rồi lần lượt: 100 client, một dòng retry, đồ thị A leo, B, C, D, E, kết. Dễ kể nhưng **vi phạm luật mở đầu hiện đủ thông tin** (kết quả 23,4× tới giây 20+ mới thấy) và là "cliché" của style (power-on).
2. **Hai kênh so sánh (CH1 tải vào, CH2 tải xử lý được) cả phim.** Đẹp đúng chất oscilloscope nhưng 5 chính sách × 2 kênh làm khung dọc 720 px quá chật, và người xem phải đọc hai đường cùng lúc trong khi lời đọc chỉ nói về tải.
3. **Màn hình "đóng băng" rồi tua lại (kết quả trước, tua, phát lại, vặn núm).** Frame 0 là một ảnh đã DỪNG (STOP) của đồ thị đủ: đường A tới giây 44, con trỏ tại 44, ô đọc "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)". Hết nhịp 1, **RUN**: con trỏ chạy ngược về 0 (tua), chùm tia xoá đường, rồi phát lại từ đầu cùng lời đọc: 100 client → dòng retry → đường A leo thật → các chính sách khác lần lượt thêm vào. Bước ngoặt = STOP thật (nhạc tắt, im lặng 1,3 s) rồi RUN: đường E về 100. Kết = khung khoá, hai con trỏ hổ phách đo khoảng cách B–E.

**Chọn: số 3.** Lý do: (a) đúng luật người dùng: frame 0 đã có đủ số, đủ cờ; (b) STOP/RUN là *native move* của style và là nghĩa đen của cả câu chuyện ("tải vẫn tăng khi dịch vụ đã khoẻ" = đường không hạ); (c) tua lại cho phép giải thích mô hình sau khi người xem đã thấy kết quả, đúng cấu trúc hook của script (kết quả trước, nội dung chứng minh); (d) hai khoảng im lặng đặt đúng chỗ ngoặt.

**Logline.** Một dịch vụ lỗi 5 giây; mô phỏng cho thấy dòng retry vô hạn đẩy tải lên 23,4 lần và giới hạn lần hay giãn cách cũng chưa đủ, chỉ ngân sách retry mới đưa đường tải về 100.
**Vòng cung.** Dựng sẵn (kết quả đã dừng) → tua (mô hình, dòng retry, A leo) → kẹt (B, C, D phẳng ≈330 sau khi đã khoẻ; trích dẫn AWS) → STOP, im lặng → RUN: E về 100 → khung khoá, hai con trỏ đo B–E, khuyến nghị.
**Cú ngoặt = *Knob zoom* + STOP.** Vặn V/DIV từ 400 xuống 80 để B, C, D, E hiện ra (đường A bay khỏi mép trên); lần vặn thứ hai vào mỏm E (112 → 100).

## 2. Benchmark (cái học / cái không lấy)

- **3Blue1Brown, các tập về Fourier và phương trình vi phân** — học: máy quay *ở trong* thế giới toán, con số nhảy theo điểm đang vẽ, zoom vào chi tiết rồi lùi ra để thấy kết quả. Không lấy: giọng/màu/phông, các cảnh cụ thể.
- **Giao diện con trỏ đo của oscilloscope để bàn (kiểu Tektronix/Rigol, chỉ ngữ pháp):** hai vạch ngang/dọc, ô đọc ΔV/Δt, nút STOP/RUN. Không lấy: bố cục panel, logo, nhãn model.
- **Đồ thị "load vs time" trong tài liệu kỹ thuật về retry (ngữ pháp biểu đồ, không chép hình):** vùng lỗi tô, đường tải so với "tải bình thường". Không lấy: hình vẽ của AWS/Google.

## 3. Cấu trúc hình (cố định cả phim)

Khung dọc, trục x=540. Vùng chữ x 180–900, y 250–1470 (chữ phụ đề đáy ≤ 1440).

| Vùng | y | Nội dung |
|---|---|---|
| Cờ giả định | 250–338 | khung viền sáng 720 px, hai dòng STIX 34 px; **có từ frame 0 tới hết** |
| Tiêu đề / công thức | 360–500 | tiêu đề serif (nhịp 1: "Dịch vụ lỗi 5 giây", "5 giây" nghiêng) → công thức TeX (L = 100 + R) → pseudo-code, thay nhau bằng "chữ thành hình" |
| Màn hình scope | 560–1160 (cao 600), x 180–900 | lưới chấm + trục đặc, đường tải, vùng lỗi, con trỏ, nhãn A–E. Tiêu điểm chính căn giữa 540 |
| Ô đọc | 1190–1340 | JetBrains Mono 28–30 px, dấu `=` thẳng cột, giá trị tại con trỏ |
| Phụ đề | 1350–1440 | STIX Two Text 40 px, ≤ 2 dòng × 30 ký tự, căn giữa 540, nền tối mờ, vạch sáng ngang mảnh phía trên |

Dữ liệu: `video/data.json` do `research/code/export_scope_data.py` chạy **chính `retry_sim.py`** (không sửa), đối chiếu từng giây với `output.txt` bằng `assert`; phim chỉ đọc mảng này. Mọi con số trên hình (đỉnh, giá trị tại con trỏ, tỉ lệ ×, Δ) tính trong `film.js` từ mảng, rồi assert lại với `onscreen_exp01.py`.

## 4. Danh sách cảnh (shot list) — mốc thật từ `timeline.json`

| # | Mốc (s) | Khung / máy quay | Chuyển động máy | Vì sao |
|---|---|---|---|---|
| S1 hook | 0–7.4 | **Toàn cảnh** (chart đủ, x 180–900), khoá | Không dời; con trỏ chớp, STOP sáng. 0.0–5.6 giữ khung; 5.6–7.4 RUN, tua con trỏ về 0 | luật 1: mọi số trọn trong khung từ frame 0 |
| S2 | 7.7–11.9 | Toàn cảnh | Chùm tia vẽ đường 100 phẳng, lưới 100 chấm client nhấp theo giây | mô hình trước khi có lỗi |
| S3 | 12.2–20.7 | Trung cảnh → **đẩy vào** trục thời gian quanh giây 10–15 (TIME/DIV nhỏ) | push in ×2,5 theo trục t | "một dòng retry": chữ pseudo-code, công thức hiện từng ký tự |
| S4 | 21–32.7 | **Theo đầu vẽ** (pan t) rồi **kéo ra** toàn đồ thị | follow → pull back ×2,5 → 1 | đường A leo qua giây 10, 15, rồi tới 44; lời đọc "tải cứ tăng tiếp" |
| S5 | 33–42.6 | **Vặn núm** (V/DIV 400 → 80, lưới mịn ×5) | dive trục V | B hiện ra (đỉnh 400, kẹt ≈335); A bay khỏi mép trên |
| S6 | 42.9–48.1 | Cận trung | giữ khung (khoá), thêm C và D | "vẫn kẹt ≈330" |
| S7 | 48.4–54 | Hai thẻ trích dẫn đối xứng quanh 540, đồ thị mờ phía sau | kéo ra nhẹ | nguồn: AWS (đọc), Google SRE (chỉ hình, nhẹ hơn) |
| S8 | 54.3 (+1.3 s im lặng) – 69.6 | Trung cảnh → **lặn** vào mỏm E (t 8–20, V 90–120) → kéo ra | STOP → RUN; dive ×; pull back | bước ngoặt: E về 100 |
| S9 | 70.9–80 (sau 1.1 s im lặng) | **Khung khoá + con trỏ đo** | không dời | kết luận = đo, không là lời |
| S10 | 80.5–84.7 | Khung khoá, thẻ outro | tĩnh | câu outro cố định + nhãn TTS |

Camera: ≥ 4 kiểu — khoá (S1, S9), đẩy vào (S3), theo đầu vẽ (S4), kéo ra (S4, S7, S8), vặn núm/lặn (S5, S8).

## 5. Cue map (nhạc: 108 BPM, A Dorian; phách = 0,5556 s)

| Mốc | Sự kiện hình | Âm |
|---|---|---|
| 0.0 | frame 0: cảnh đã dừng | drone A1 + hum điện nền; 1 nốt chuông (glockenspiel VCSL) khi con trỏ chớp ở 0.0 |
| 5.6 | RUN, tua ngược | tiếng "relay" RUN + quét noise lùi |
| 7.7 | đường 100 bắt đầu vẽ | ostinato 2 nốt (vibraphone) + blip mỗi giây mô phỏng; tone tín hiệu bám giá trị tải |
| 12.2 | công thức hiện từng ký tự | tick mỗi ký tự; nhạc thêm nốt thứ 3 |
| ~21 → 32 | A leo | ostinato dịch lên theo từng bậc 100 → 600 → …; tone tín hiệu tăng cao dần |
| 33 | vặn núm | knob detent click ×5 + sweep noise; nhạc dừng ở một nốt "kẹt" lặp lại (B, C, D phẳng = lặp một nhịp, không phát triển) |
| 48.4 | thẻ AWS | nốt giữ (vibraphone bowed), thưa |
| ~54.0 | **STOP** | nhạc, foley, hum **tắt cứng**; im lặng 1.3 s |
| 55.3 | **RUN** | tiếng đầu tiên sau im lặng = relay + chuông sạch; E hạ về 100: tone tín hiệu hạ về 110 Hz, hợp âm mở |
| ~69.6 | lặng thứ hai (1.1 s) | nhạc cắt, chỉ còn hum; con trỏ khoá |
| 70.9 | con trỏ hổ phách khoá | ding cursor + 1 hợp âm giữ |
| 80.5 | outro | còn một nốt, tan |

Các mốc hình đều bám từ trong `words.json` và làm tròn về lưới 1/4 phách (`prepare.py`).

## 6. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| S1 | hum điện + drone A1 | chớp con trỏ (blip), RUN relay, quét lùi | 1 chuông, rồi lặng |
| S2–S3 | hum | blip từng giây, tick từng glyph, nháy pseudo-code | ostinato vibraphone 2→3 nốt |
| S4 | hum | blip tăng nhịp theo bậc tải | ostinato lên bậc, tone tín hiệu tăng |
| S5–S6 | hum | knob click ×5, sweep noise, ding khi B/C/D chạm 330 | một nốt kẹt lặp (dừng phát triển) |
| S7 | hum thấp | tick từng glyph thẻ trích | nốt giữ thưa |
| STOP | **không có gì** (digital zero) | – | – |
| S8 | hum quay lại | RUN relay, E: tone tín hiệu rơi về 110 Hz, dive sweep | hợp âm mở, bass mềm có hài 2–3 |
| lặng 2 | chỉ hum rất nhỏ | – | – |
| S9–S10 | hum | ding con trỏ khoá, ding thẻ outro | một hợp âm giữ, tan còn một nốt |

Nhạc: mẫu VCSL (CC0): glockenspiel, vibraphone, vibraphone_bowed, marimba; bass và tone tín hiệu là tổng hợp sine/hài; foley tổng hợp bằng numpy. Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB.

## 7. Phụ đề và tiêu đề

Phụ đề burn-in từ frame 0 (hook cũng có phụ đề): STIX Two Text 40 px, căn giữa 540, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s), nền tối mờ để đường tải không chạy xuyên chữ, vạch sáng ngang mảnh trên đầu khối (thay vạch dọc bên trái của style vì khối phải đối xứng quanh x=540). Số viết bằng chữ số. Tiêu đề: STIX Two Text 64 px, từ khoá nghiêng, **do chùm tia vẽ** (nét viền → tô → chớp trắng) rồi chữ thành hình. Công thức: STIX Two Math/Text dựng tay trên canvas (chỉ số trên/dưới, chữ nghiêng), từng glyph sáng lên một.

## 10. So với demo (`~/lemo-opuscar/styles/oscilloscope-math/DEMO.md`, *Hiện tượng Gibbs*) — viết sau khi đã đọc

Đọc DEMO.md sau khi làm xong bản dựng; so trung thực, 6 hạng mục (sau QA lần 1, cập nhật cả S6/S9):

| # | Hạng mục | Demo (Gibbs) | EXP-01 | Kết luận |
|---|---|---|---|---|
| 1 | Cấu trúc | dựng tuần tự: sóng vuông → câu hỏi → một vòng tròn → chuỗi vòng → STOP lặn vào góc → ∞ → đặt tên ở cuối | kết quả đã dừng ngay frame 0 → tua → mô hình → A leo → B/C/D kẹt → trích dẫn → STOP → E về 100 → khung đo + khuyến nghị | **khác** |
| 2 | Mở đầu | chấm sáng, chùm tia vẽ sóng vuông (4,6 s), tiêu đề sau | khung đã DỪNG đủ số (2340, 23,4×), tiêu đề + cờ giả định có sẵn, không có cảnh bật nguồn | **khác** |
| 3 | Cảnh đặc trưng (signature) | STOP → vặn núm lặn vào một góc → con trỏ hổ phách đo độ vọt (Δ) | STOP → vặn núm lặn vào mỏm E (112 → 100) → hai con trỏ hổ phách đo Δ (nay là D–E = 223) | **giống** (cùng bộ ba STOP + knob zoom + cursor measurement; chỉ khác nội dung đo) |
| 4 | Đường đi máy | theo điểm vẽ 1,7× → kéo ra → đẩy vào → theo đầu → kéo ra → lặn 14× → khoá → kéo ra 0,55× | khoá → đẩy vào → theo đầu vẽ → kéo ra → lặn trục V → khoá → lặn → kéo ra → khoá | **gần giống** (cùng mẫu lặn rồi kéo ra, khoá khi đo) |
| 5 | Hình dạng nhạc | 96 BPM A thứ → A trưởng; nhạc bám vòng tròn; hợp âm "vô cực" | 108 BPM A Dorian; một nốt "kẹt" lặp khi B/C/D phẳng; im lặng số hoàn toàn khi STOP; hợp âm mở khi E về 100 | **khác** (chung cử chỉ "nhạc cắt cứng ở STOP") |
| 6 | Kết | Σ → ∞, kéo ra, đặt tên hiện tượng, tắt nguồn CRT | khoá khung, hai con trỏ đo D–E, khuyến nghị (OPINION có nhãn), thẻ outro cố định, không tắt nguồn | **khác** |

Kết quả: **4/6 khác** (cấu trúc, mở đầu, nhạc, kết); **giống: cảnh đặc trưng, đường đi máy** (hai mục này chịu ảnh hưởng của chính ngữ pháp style: STOP + knob zoom + con trỏ đo là các "native move" của oscilloscope-math). Đã cân nhắc đổi một trong hai (vd. vẽ đường ngân sách như một ngưỡng "cắt" đường tải) nhưng không làm: phải thêm hình/nhãn mới sau khi QA và fact-check đã duyệt chữ, và không có lượt kiểm độc lập lại; để nguyên và ghi rõ là sát ngưỡng 4/6.
