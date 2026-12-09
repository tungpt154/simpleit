# SWE-12 · Hai đồng hồ đếm ngược — Treatment (Live Countdown Split-screen, điều chỉnh)

Style Lemo-Opuscar: **countdown** (`~/lemo-opuscar/styles/countdown/`). Khung 1080×1920, trục x=540, **30 fps** (STYLE.md đặt 30). Lời đọc Hải Đăng (`assets/audio/vo.vi/`) đã tạo trước; mốc từ ở `words.json`.

## 0. Vì sao countdown, và những chỗ phải điều chỉnh (ghi cho báo cáo)

- Lý do chọn: brief chốt countdown, và nội dung vốn là hai **đồng hồ đếm ngược** (debounce: chờ yên lặng 500 mili giây, mỗi event mới đếm lại từ đầu; throttle: nhịp 500 mili giây cố định). Style khác SWE-02..06 (telestrator, game-show, living-screencast, assembly-line, circuit-board), khác SWE-11/13/14/15 đang làm song song (oscilloscope-math, pip-simulation, pen-plotter, brick-toy). Countdown chưa dùng ở các tập gần nhất.
- **Điều chỉnh bắt buộc**: STYLE.md là cho phim tư liệu thật có "giờ không" thật (thời gian màn hình = thời gian sự kiện, không cắt, không tua). Tập này là **mô phỏng giả định**, không có tư liệu thật. Vì vậy: (1) không có ô video, chỉ có các ô vẽ bằng mã (ô dữ liệu "Data drawn by us"); (2) giờ trong ô là **giờ mô phỏng** theo mili giây, chạy chậm lại và có đoạn tua qua khoảng nghỉ để khớp lời đọc; mỗi ô mang **huy hiệu đồng bộ trung thực** `○ MÔ PHỎNG · KHÔNG PHẢI GIỜ THẬT` (theo "Sync badge": sự trung thực là một phần của phong cách); (3) đồng hồ không tích tắc từng giây thật mà tích theo từng **event** của mô phỏng. Không bịa tư liệu, không dùng ảnh/phim thật.
- Số trên hình (13 event, 100, 500, 1200, 1700, 3000, 3100, 3600, danh sách chạy) lấy từ `research/code/onscreen.json` do `onscreen_sim.py` sinh và assert; `prepare.py` đọc nó, không gõ tay.

## 1. Ba cấu trúc ứng viên

1. **Một đồng hồ lớn, hai chế độ.** Một đồng hồ giữa khung; chế độ debounce reset khi có event, chế độ throttle chạy nhịp cố định, bật tắt qua lại. Ưu: đơn giản. Nhược: phải nhớ chế độ nào, hai kết quả không đặt cạnh nhau; hook "2 lần và 4 lần" không hiện đủ trong một khung.
2. **Lưới ô tăng dần tới số 0** (đúng demo: 1 → 2 → ... → nhiều ô → gộp một). Nhược: giống demo cả về hình dạng, và nội dung không có "nhiều camera".
3. **Hai đồng hồ song song, xếp chồng, gặp nhau ở kết quả (CHỌN).** Hai ô nằm trên nhau, cùng một trục thời gian mô phỏng 0 đến 3600 mili giây và cùng chuỗi 15 event: ô trên DEBOUNCE (đồng hồ bị reset), ô dưới THROTTLE (nhịp cố định). Ô được nhắc tới thì **mở rộng**, ô còn lại thu về dải mỏng nhưng vẫn giữ làn thời gian và các vạch chạy (re-layout 0,34 s). Mỗi lần chạy, khối đồng hồ lật màu (clock inversion: nền cam, chữ tối) trong 0,6 s; cuối phim hai ô gộp thành một bảng tóm tắt (many into one).

**Chọn cấu trúc 3**: (a) hook hiện đủ ngay frame đầu: hai ô, hai làn, hai con số "2 lần" "4 lần"; (b) so sánh trực tiếp, cùng trục thời gian; (c) đúng "Two parallel countdowns side by side" của STYLE §11.

- Mở đầu: **hai ô đã mở sẵn, đầy đủ** (không có màn đen, không đồng hồ một mình) với kết quả đã in trên làn mờ; tới nhịp 2 các vạch chạy mờ đi và làn được "chơi lại" từ 0.
- Kết: **hai ô gộp thành một bảng**, hai đồng hồ đảo màu sang T+ rồi bảng CTA cố định; không kết bằng tiêu đề to.

## 2. Logline và vòng cung

Cùng một chuỗi 15 event, hai đồng hồ đếm khác nhau: một cái bị event làm reset nên chỉ nổ hai lần, cái kia đi nhịp đều nên nổ bốn lần.

- **Thiết lập (0–~16 s):** hook hai ô + đặt đề bài (13 event, nghỉ, thêm 2 event, wait = 500).
- **Bước ngoặt (~16–~47 s):** debounce reset từng event rồi nổ ở 1700 và 3600; throttle nổ tại 0, 500, 1000, 3000 và bỏ các event giữa nhịp.
- **Kết (~47–85 s):** hai thẻ ví dụ (ô tìm kiếm, scroll), cảnh báo mô hình đơn giản (tài liệu), tóm tắt, gộp ô, CTA.

## 3. Benchmark

- Học: bản tin trực tiếp có đồng hồ (chữ số chia ô cố định không rung), tiêu đề "chip camera" nhỏ, bảng tick danh sách kế hoạch/đã nghe; chuỗi re-layout sắc nét, không trang trí.
- Không lấy: bố cục lưới nhiều camera của demo thư viện, phim phóng tên lửa, logo, âm thanh thật của bất kỳ chương trình nào.

## 4. Danh sách cảnh (khung đối xứng 720 px x=180–900; phụ đề ≤ y1440)

Chữ nhỏ ≥ 30 px. Mọi bảng/ô căn đối xứng quanh x=540. Không dùng zoom camera; "máy quay" ở đây là re-layout (mở rộng/thu ô) và punch-in cứng của làn thời gian (làn được vẽ lại lớn hơn trong ô mở rộng, không phóng ảnh).

| # | Cảnh | Bố cục | Hành động |
|---|---|---|---|
| 1 | Hook | Hai ô bằng nhau | Tiêu đề "Debounce: 2 lần · Throttle: 4 lần"; huy hiệu cố định "VÍ DỤ GIẢ ĐỊNH"; hai làn 15 vạch event + vạch chạy in sẵn; đồng hồ 500 chờ. |
| 2 | Đề bài | Hai ô bằng nhau | Vạch chạy mờ đi, làn trống; 15 vạch event hiện lần lượt trên làn của cả hai; khung "wait = 500 ms" vẽ thành thanh rộng 500 ms; nhãn "13 event · mỗi 100 ms", "nghỉ", "thêm 2 event". |
| 3 | Debounce | A mở rộng, B thu mỏng | Giờ mô phỏng chạy chậm 0→1200: mỗi vạch event, đồng hồ A snap về 500 (flash viền cam 0,2 s, tiếng snap), "event mới = đếm lại". |
| 4 | Debounce nổ | A mở rộng | Tua qua khoảng nghỉ; đồng hồ A về 0 tại 1700: vạch chạy sáng, nhãn "1700"; đợt hai nổ ở 3600. "Chạy ở: 1700, 3600". |
| 5 | Throttle | B mở rộng, A thu mỏng | Nhịp 500 cố định; event giữa nhịp có dấu bỏ (nhỏ, xám). "tối đa 1 lần mỗi 500 ms". |
| 6 | Throttle nổ | B mở rộng | Nổ 0, 500, 1000; tua; nổ 3000; 3100 bị bỏ. "Chạy ở: 0, 500, 1000, 3000". |
| 7 | Ô tìm kiếm | Hai ô bằng nhau; thẻ trong ô A | Thẻ "Ô tìm kiếm → debounce · MDN". |
| 8 | Scroll | Hai ô bằng nhau; thẻ trong ô B | Thẻ "Scroll → throttle · MDN". |
| 9 | Lưu ý | Tài liệu (giấy) thay hai ô | "Mô hình đơn giản, không phải lodash"; hai hàng leading, trailing; hàng 3 "lodash: throttle mặc định chạy cả đầu và cuối"; highlight quét từng hàng. |
| 10 | Tóm lại | Hai ô trở lại rồi gộp một | Hai dòng chốt; hai đồng hồ lật T+ khi nói câu chốt. |
| 11 | Outro | Bảng CTA cố định | Câu outro + "Giọng đọc tạo bằng TTS (AI)". |

## 5. Cue map (nhạc và hình bám lời, không bám nhạc)

Nhạc: timpani, marimba, kalimba, bass điện, tubular bell, glockenspiel (mẫu CC0 của thư viện). Tempo **72 BPM** (1 nhịp = 0,833 s): trầm (timpani nhẹ) mỗi 4 nhịp, glockenspiel/marimba chỉ nổi lên ở các lần "chạy" của mô phỏng. Phần hook và đề bài chỉ có nền trầm + tick. Từng đợt reset có tiếng snap kim loại. Mọi mốc hình lấy từ từ trong `words.json` (bảng `ACTIONS` trong `prepare.py`).

## 6. Bảng âm thanh

| Đoạn | Nền | Foley | Nhạc |
|---|---|---|---|
| 1–2 | Hum phòng điều khiển rất nhỏ | tick mỗi vạch event; whoosh re-layout | drone thấp + timpani thưa (VSCO CC0) |
| 3–4 | như trên | snap kim loại ở mỗi reset; tiếng "nổ" glockenspiel khi chạy | thêm marimba 8 nốt thưa |
| 5–6 | như trên | tick đều theo nhịp throttle; thả nhẹ ở event bị bỏ | bass finger + tick hat |
| 7–8 | | thẻ trượt vào | giữ |
| 9 | | giấy lật nhẹ, highlight quét | rút còn drone |
| 10 | | hai ô gộp một: chuông | hợp âm tubular bell + crash + trống lớn (CC0, không dùng kèn) |
| 11 | | | nốt cuối |

Hai khoảng lặng thật (digital zero, chỉ còn lời đọc): (a) trước khi nói "chạy ở 1700"/bước ngoặt debounce; (b) ngay trước câu "Lưu ý, đây là mô hình đơn giản".

## 7. Chữ và phụ đề

Chữ trên hình: Inter (Việt có dấu), JetBrains Mono cho nhãn mã (tắt ligature bằng letterSpacing ≠ 0). Chữ số đồng hồ vẽ **từng chữ số vào ô cố định** để không rung. Phụ đề cố định, đáy y ≤ 1440, ≤ 2 dòng × 30 ký tự, số bằng chữ số, người dẫn (narrator) đánh dấu bằng đèn cam. Nhãn nhỏ ≥ 30 px.
