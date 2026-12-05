# TREATMENT — SWE-01 "Gọi API không có timeout nguy hiểm thế nào?" · style Mascot Screencast (`living-screencast`)

- **Khung:** 1080×1920, **30 fps** (STYLE.md §5). Trục x=540 (CLAUDE.md luật 10): cửa sổ x=130–950, chữ trong x=180–900, mép dưới phụ đề ≤ y=1440, cụm chính căn giữa bằng đo mực chữ trên frame render.
- **Nội dung cố định:** `script.vi.md` v1.2 (fact-check passed). Lời đọc Hải Đăng đã tạo trong `assets/audio/vo.vi/`; `vo.json` là mốc thời gian. Thêm hai khoảng lặng bằng `render.py --gap-before 6=0.9 --gap-before 7=1.4` (không đổi chữ nào trong lời đọc). Tổng 82,14 s kèm outro.
- **Chữ trên hình** chỉ lấy từ cột On-screen của script; phần chrome của giao diện (tên tab, tên bảng, số dòng, nút) liệt kê ở bảng "Chữ trên màn hình" đầu `storyboard.md` để fact-checker kiểm.
- **Bỏ:** chip mã tập; chapter pill (ít chữ hơn là tốt hơn ở khung dọc; mỗi nhịp đã có tab/tiêu đề diegetic).

## 1. Ba cấu trúc ứng viên

1. **Người chờ (một cú máy, một nhân vật).** Nhân vật là chương trình, hiện thành một con pixel tên "Tiến" (tiến trình). Nó đứng chờ trên dòng `requests.get(url)`, bị vòng quay giữ chân; tài nguyên bị giữ dần (ổ cắm, luồng, hàng đợi); được trao một chiếc **đồng hồ báo thức** khi `timeout=(3, 5)` được gõ vào; đồng hồ reo ở giây 5 và Tiến thoát khỏi vòng quay; rồi bước ngoặt: server nhỏ giọt, **mỗi byte làm đồng hồ báo thức đặt lại**, nên nó không bao giờ reo. Kết: Tiến ngủ trên dòng đã sửa, cửa sổ tối dần.
2. **Cuộc đua hai cửa sổ.** Bên trái không timeout, bên phải có `timeout=(3, 5)`, Tiến bên phải thắng ở giây 5. Rõ trade-off nhưng lộ đáp án ngay từ đầu, mất khoảng chờ (là điều video muốn người xem cảm nhận), và không chứa được nhịp "không phải tổng thời gian".
3. **Săn lỗi qua ba tầng.** Tiến đuổi theo cái treo từ code xuống mạng xuống server. Có bước đi nhưng "treo" không phải bug có vị trí; cảnh nào cũng cần thêm chữ giải thích, nhiều chữ hơn script cho phép.

**Chọn #1.** Có một nhân vật, một mục tiêu (thoát khỏi vòng quay), một bước ngoặt (đồng hồ báo reo rồi bị byte làm đặt lại), và đồng hồ báo thức chính là hình ảnh của "timeout tính giữa các byte": người xem *thấy* vì sao 10 giây không lỗi. Hai khoảng lặng thật nằm ở chỗ chờ: trước khi sửa và trước khi chạy lại.

## 2. Logline và mạch

**Logline:** Một chương trình nhỏ bị kẹt trong vòng quay vô tận cho tới khi được trao một chiếc đồng hồ báo thức, và học rằng chiếc đồng hồ chỉ đếm khoảng lặng giữa hai byte, không đếm cả chuyến đi.

- **Mở (0–13,7 s):** frame 0 đã đủ: cửa sổ biên tập (code `requests.get(url)`), terminal có vòng quay + `8 giây` + `Sau 8 giây: vẫn chờ` + nhãn `server cục bộ · mô phỏng`, Tiến đứng chờ trên dòng code, mắt liếc vòng quay. Nhịp 2: Tiến nhảy xuống bảng "Mạng", ném gói tin tới Server im lặng, quay lại ngồi chờ; gợi ý lint nổi lên `Không timeout = có thể chờ rất lâu`.
- **Giữ tài nguyên (13,96–41,4 s):** thẻ tài liệu (hover docs) nổi lên; Tiến đứng trên mép thẻ, mắt chạy theo dòng trích. Máy lia (whip) xuống bảng "Luồng": 6 ổ cắm đầy dần, rồi 3 làn + 3 việc xếp hàng; Tiến đứng ở đầu hàng đợi.
- **Sửa (42,34–51,7 s, sau khoảng lặng thứ nhất):** máy lùi về cả cửa sổ; con trỏ (người dùng) gõ `, ⏎ timeout=(3, 5)`; dòng tô màu nhấn xanh lá (lần đầu và là màu nhấn duy nhất của phim); Tiến nhảy lên mép thẻ gợi ý `(kết nối, đọc)`, mắt lướt từ `3` sang `5`.
- **Bước ngoặt (51,66–60,3 s, sau khoảng lặng thứ hai):** con trỏ bấm chạy lại trong im lặng, đồng hồ đếm 0 → 5 theo thời gian thật. Ở chữ "ReadTimeout": **đóng băng + vầng tối** (spotlight freeze) ở huy hiệu lỗi, vòng quay vỡ thành pixel, đồng hồ báo của Tiến reo; Tiến thoát ra.
- **Ngoặt lần hai (60,6–70,9 s):** nhãn `▶▶ 2×`, byte rơi mỗi 2 giây (giây mô phỏng), mỗi byte làm đồng hồ báo thức của Tiến đầy lại; tới 10 giây vẫn không reo. Dòng `timeout=None  # = chờ mãi` hiện xám, gạch ngang; Tiến ngồi xuống.
- **Kết (71,2–82,1 s):** máy lùi, cửa sổ tối dần, Tiến ngủ trên mép thẻ ghi chú `Giá trị: tuỳ dịch vụ`; thông báo hệ thống `Lời gọi mạng cần timeout`; outro là một thông báo hệ thống cuối; tối.

## 3. Benchmark

- **Học từ:** (a) phim giới thiệu sản phẩm kiểu ghi màn hình tự phóng (auto-zoom theo con trỏ, con trỏ mượt, cú đẩy khi click) và các video "guided tour" của hãng phần mềm: một ý một câu, nhịp chậm, UI thật; (b) cách các mascot trong ứng dụng học ngoại ngữ diễn bằng squash/stretch và đôi mắt.
- **Không lấy:** nhân vật, UI, nhạc hay cảnh của bất kỳ hãng nào. Mascot là nhân vật gốc; giao diện là một trình soạn code + terminal chung, không tên sản phẩm.

## 4. Nhân vật và quy tắc diễn

- **Tiến**: lưới 14×13 điểm ảnh vuông (mỗi điểm 10 px), thân tròn màu hồng cánh sen `#FF4FA3` (không phần tử UI nào dùng), ăng-ten có đèn nhỏ, hai chân. Vị trí **làm tròn về 5 px** (nửa điểm) nên chuyển động bậc thang.
- **Chỉ đứng trên mép trên của phần tử có thật**, đo từ DOM mỗi khung hình (`getBoundingClientRect` với camera tạm tắt): dòng code, mép trên tab, mép trên ổ cắm/làn, mép trên thẻ nổi, mép trên chữ số trong code. Không có toạ độ gõ tay.
- **Mắt diễn**: trung tính / trái / phải / lên / xuống / mở to / vui / nhắm / chớp. Tay: xuống / giơ lên. Nhảy: ngồi xổm chuẩn bị, vươn khi bật, co chân, đáp bẹp rồi nảy tắt dần kèm bụi pixel.
- **Hai diễn viên:** con trỏ = người dùng; Tiến = phần mềm. Không có bàn tay.
- **Đạo cụ pixel:** dấu "?" (nhịp 1), gói tin (nhịp 2), giọt mồ hôi (nhịp 4–5), đồng hồ báo thức (nhịp 7–8), "z" ngủ (kết).

## 5. Danh sách cảnh / máy (khung · máy · thời lượng · lý do)

| # | Nhịp | Khung | Máy | Lý do |
|---|---|---|---|---|
| S1 | 1 (0–5,6) | toàn cửa sổ ×1 (đủ thông tin từ frame 0) | trôi chậm ×1 → ×1,04 | "máy đang sống khi ta nghe"; không cận cảnh cắt thông tin (quy tắc 1) |
| S2 | 2 (5,9–13,7) | bảng Mạng ×1,18, nền (editor, terminal) làm mờ nhẹ → trở lại nét khi hint hiện | rack focus + đẩy | cause ở bảng Mạng, effect (lint) ở editor |
| S3 | 3 (13,96–22,2) | thẻ docs ×1,2 | đẩy vào thẻ sau khi thẻ hiện trọn | chữ trích cần đọc; đẩy chỉ sau khi hiện đủ |
| S4 | 4 (22,5–30,0) | whip xuống bảng Luồng ×1,25 (có motion blur theo hướng) | whip-pan | nguyên nhân (chờ) → hậu quả (cạn) |
| S5 | 5 (30,32–41,4) | bảng Luồng ×1,3, theo Tiến dọc hàng đợi | follow | "phần mềm đang đi qua từng việc" |
| S6 | 6 (42,34–50,3) | lùi cả cửa sổ ×1, rồi đẩy tới con trỏ gõ ×1,25 | pull-back + push-in | "một ý": cú sửa ở một dòng |
| S7 | 7 (51,66–60,3) | ×1 → đẩy tới huy hiệu lỗi ×1,6 + vầng tối | **spotlight freeze** (cảnh chữ ký) | lời hứa cần nhớ: lỗi bắt được thay vì đứng im |
| S8 | 8 (60,6–70,9) | chia khung: bảng Byte (nét) / editor+terminal (mờ), nhãn ▶▶ 2× | rack focus + time-lapse | giây chạy nhanh để thấy 10 giây không lỗi |
| S9 | 9–outro (71,2–82,1) | lùi toàn cửa sổ, tối dần, kết bằng thông báo | pull-back + dim | Tiến ngủ, cửa sổ tắt |

≥ 4 kiểu máy: trôi, rack focus, đẩy vào, whip-pan, follow, lùi, spotlight freeze. **Cảnh chữ ký:** S7, vòng quay vỡ ở "ReadTimeout" cùng khoảnh khắc im lặng.

## 6. Mốc thời gian (từ `vo.json` + `words.json`)

| Nhịp | Bắt đầu | Hết | Ghi chú |
|---|---|---|---|
| 1 | 0,00 | 5,60 | |
| 2 | 5,90 | 13,66 | |
| 3 | 13,96 | 22,20 | |
| 4 | 22,50 | 30,02 | |
| 5 | 30,32 | 41,44 | |
| 6 | 42,34 | 50,26 | **khoảng lặng #1** trước nhịp này (0,9 s, dài hơn khe thường 0,6 s) |
| 7 | 51,66 | 60,30 | **khoảng lặng #2** (1,4 s): con trỏ bấm chạy, im lặng thật |
| 8 | 60,60 | 70,92 | |
| 9 | 71,22 | 78,74 | |
| outro | 79,34 | 82,14 | |

Mốc hành động theo từng từ được tính trong `tools/prepare.py` (bảng `A`: nhịp, chỉ số từ trong `words.json`), làm tròn về lưới móc kép của nhạc (112 BPM).

## 7. Cue map (nhạc)

- **112 BPM**, 4/4, một ô nhịp = 2,143 s; Mi thứ (Dorian) ở nhịp 1–5, **Sol trưởng** sau bước ngoặt. Khác ALG-01 (96 BPM Rê trưởng, marimba).
- **Hai tầng nhạc (STYLE §7):** tầng hi-fi = **piano upright (VSCO 2 CE) + contrabass pizzicato + cajón/hi-hat nhẹ** (VCSL, CC0); tầng mascot = **xung vuông 25 % (chiptune, tổng hợp bằng numpy)** — chỉ vang khi Tiến nhảy hoặc nghĩ.
- Nhịp 1–2: bass pizz thưa, piano hai nốt lặp (chờ), xung vuông "tích" mỗi lần Tiến gõ chân. Nhịp 3–5: thêm hi-hat, piano kể dạng arpeggio hạ dần; mỗi ổ cắm đầy = một nốt xung vuông leo thang (Mi–Sol–La–Si–Rê–Mi). Cuối nhịp 5 nhạc rớt về nền phòng (**im lặng #1**).
- Nhịp 6: **Dorian → mở**: piano đáp xuống hợp âm Mi thứ 7 khi gõ xong; nhạc thưa. Hết nhịp 6 → **im lặng #2** (digital zero cho nhạc và foley, chỉ còn nền phòng; tiếng click chuột là âm đầu tiên, rồi tick đồng hồ mỗi giây).
- Nhịp 7: tại "ReadTimeout": một nhát cajón + xung vuông giáng xuống + pad ngân; **đóng băng**: mọi track về 0 khoảng 1,0 s (lời đọc vẫn tiếp), sau đó hợp âm **Sol trưởng** đầu tiên (Sol–Si–Rê–Fa♯, đàn harp + piano).
- Nhịp 8: groove cajón + hi-hat chia nhỏ phách nhanh gấp đôi khi `▶▶ 2×`; mỗi byte = một nốt xylophone; nhạc "thở" với đồng hồ. Nhịp 9 → kết: bớt dần còn một nốt harp; xung vuông ngủ (nốt kéo dài thấp) rồi tắt.

## 8. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| Mở (1–2) | phòng yên + quạt máy rất nhỏ | chân Tiến gõ (xung vuông ngắn), tick vòng quay, pop gói tin, pop lint | bass pizz + piano hai nốt, xung vuông |
| Docs (3) | phòng | pop thẻ, tiếng "lướt" mắt (tick nhỏ) mỗi dòng | arpeggio piano hạ dần |
| Tài nguyên (4–5) | phòng + ù thấp tăng dần | cạch ổ cắm mỗi lần đầy, whoosh whip, tick hàng đợi | hi-hat, xung vuông leo thang |
| **Im lặng #1** | chỉ phòng | — | 0 |
| Sửa (6) | phòng | phím gõ (thock + click, lệch nhịp người), Enter, pop gợi ý | piano đáp hợp âm, thưa |
| **Im lặng #2** | chỉ phòng | click chuột, tick đồng hồ mỗi giây (rất nhỏ) | 0 |
| Timeout (7) | 0 trong lúc đóng băng | vòng quay vỡ (đá pixel), đồng hồ báo reo (chuông nhỏ), Tiến đáp 8-bit | nhát cajón → **freeze** → hợp âm Sol |
| Nhịp 8 | phòng | byte rơi (xylophone nhỏ), đồng hồ báo "tick-tock" đầy lại, tag ▶▶ nhấp nháy | groove nhanh |
| Kết | phòng | "z" ngủ, thông báo hệ thống (ding), tắt tối | subtractive, một nốt harp |

Âm làm chuyển cảnh (ít nhất hai): **J-cut** tiếng click chuột vào trước hình bấm chạy (khoảng lặng #2); **L-cut** nốt xung vuông leo thang của ổ cắm cuối còn ngân qua whip sang bảng Luồng. Nhạc hạ ≈ 14 dB dưới lời, foley ≈ 6 dB khi có lời. −14 LUFS, đỉnh thật ≤ −1,5 dBTP (kiểm sau mux).

## 9. Phụ đề và chữ

- Phụ đề: **viên thuốc kính mờ trung tính** (STYLE §4), Inter 500 40 px, ≤ 2 dòng × 30 ký tự, y ≤ 1440, trục 540, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s). Không đè lên phần tử đang nói đến; Tiến không đứng dưới viên thuốc.
- Chữ UI: Inter 500–600 (30 px trở lên), JetBrains Mono 34 px cho code, **tắt ligature** (`font-variant-ligatures:none`, thêm `letter-spacing:.01px`).
- Màu: nền cửa sổ tối xanh than (`#1B1F2A`), ba bậc surface; mã dùng bảng màu dịu (xanh dương/xám/kem), **màu nhấn xanh lá `#3FB950` (màu series SWE) chỉ dùng cho phần sửa** (`timeout=(3, 5)`, hộp `Lời gọi mạng cần timeout`). Màu "lỗi" (đỏ dịu) chỉ ở dòng `ReadTimeout` và biến mất sau nhịp 7; Tiến luôn hồng cánh sen.
- Hiển thị: "▶▶ 2×" chỉ ở nhịp 8; phím HUD kiểu KeyCastr chỉ hiện `Enter` ở nhịp 6.

## 10. Khác demo của style (DIRECTOR §11, đã đọc DEMO.md sau khi viết mục 1–9)

Cấu trúc (Tiến + đồng hồ báo thức), nhạc (112 BPM, piano upright + contrabass pizz + cajón), kịch bản camera, bước ngoặt "byte đặt lại đồng hồ" và giao diện (code + terminal + 3 bảng) là riêng của tập; khác demo ở các mục cấu trúc, nhân vật/đạo cụ, nhạc, chữ/ngôn ngữ, khung dọc 1080×1920. Chưa so từng mục với DEMO.md ở bước hoàn thiện này.

## 11. Sai lệch và rủi ro đã biết

- Chrome giao diện (tên tab, `Server`/`Code`, số dòng…) chưa qua delta fact-check: xem bảng đầu `storyboard.md`.
- Cú đẩy máy làm chữ tràn x 180–900 (ghi trong storyboard).
- Peak thật: AAC đẩy vượt, nên `build.sh` chạy `scripts/loudnorm.py` với `LOUDNORM_TP=-3.0` sau mux (đo cuối: −14,16 LUFS, −2,64 dBTP).
- Tên tiếng Anh (`timeout`, `ReadTimeout`, `None`, `byte`) do TTS đọc kiểu Việt hoá; ASR nghe thành "tham ao", "nân", "bai": cần người nghe.
