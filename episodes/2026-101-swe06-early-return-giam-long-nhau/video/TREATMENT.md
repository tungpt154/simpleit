# SWE-06 · Mạch rẽ nhánh và cổng chặn sớm — Treatment (circuit-board, v2)

Dựng lại hình của tập, đổi từ dark-keynote sang **circuit-board** (Lemo-Opuscar). Giữ nguyên script, lời đọc Hải Đăng (`assets/audio/vo.vi/`), nội dung kỹ thuật, outro, nhãn TTS và cờ "Ví dụ giả định". Bản cũ: `../video-dark-keynote-v1/`, `../exports-dark-keynote-v1/`. Khung 1080×1920, trục x=540, **30 fps** (STYLE.md của style).

## 1. Ba cấu trúc ứng viên

1. **Một xung đi qua hai bo mạch cạnh nhau (trước/sau).** Cùng một lệnh gọi (xung hổ phách) chạy qua mạch rẽ nhánh bậc thang rồi qua mạch có cổng chặn ở đầu. Ưu điểm: so sánh trực tiếp. Nhược: mỗi bo chỉ được nửa khung dọc, nhãn sẽ nhỏ.
2. **Đếm "số bậc phải đi qua" như cuộc đua hai tuyến.** Hai xung đua song song, đồng hồ đo số cổng đã qua. Nhược: phải thêm số liệu mới (số bậc, thời gian) mà fact-check chưa kiểm, dễ bị hiểu là hiệu năng.
3. **Một bo, một dòng chảy, hai trang nối bằng trục dẫn (CHỌN).** Mỗi bo là một "trang" xếp dọc trên cùng tấm mạch; camera chạy dọc theo đường dẫn từ trang này sang trang kế. Trang 1 là bản `nested`: đường chính rẽ phải từng bậc (thụt lề = bậc thang đồng, mỗi cổng `if` đẩy đường chính sang phải). Trang 2 là bản `guarded`: đường chính **thẳng đứng trên trục x=540**, mỗi điều kiện dừng là một cổng chặn với lối thoát ngắn sang bên (CLOSED trái, FULL phải), `OK` ở cuối trục. Hai trang dùng chung cùng bộ chân (IN, CLOSED, FULL, OK) nên cùng kết quả là điều nhìn thấy được.

**Chọn cấu trúc 3** vì: (a) hình dạng mạch chính là câu trả lời, đường thẳng và nông đối lập đường bậc thang; (b) mỗi trang đủ chỗ cho khung mã 38 px bên dưới; (c) không cần số liệu mới. Mở đầu, kết và nhịp điểm không lấy từ "cú rẽ" quen thuộc (xung chạy một lần rồi xong): mở bằng **hai đầu vào** đã sáng sẵn dồn về một chip dấu hỏi, kết bằng **đèn nguồn (LED) ở cuối trục thẳng sáng lên và giữ sáng** dưới bảng CTA, không kéo ra toàn bo (demo thư viện kết bằng pull-out).

Phần mã: STYLE.md chỉ có chữ khắc lụa kiểu nét đồng (không có chữ Việt có dấu, không có chữ thường đủ bộ), nên **mã Python và chữ tiếng Việt nằm trên các tấm "bảng in lụa"** dán trên bo (nền laminate tối, viền trắng ngà, chữ JetBrains Mono / Inter), neo theo toạ độ bo và di chuyển cùng camera. Chữ khắc lụa nét đồng chỉ dùng cho nhãn chân/designator viết hoa (IN, OPENED, SEATS, CLOSED, FULL, OK). Đây là điều chỉnh có chủ ý so với STYLE §4, ghi vào báo cáo.

## 2. Logline và vòng cung

Một xung điện đi vào hàm đăng ký lớp: ở bản lồng nhau nó phải rẽ qua hai bậc trước khi tới `OK`, ở bản có cổng chặn sớm nó thoát ngay ở cổng đầu và trục chính còn lại thẳng.

- **Thiết lập (0–11 s):** hai đầu vào "Còn chỗ" và "Đã đóng đăng ký" sáng sẵn → chip "?" → câu hỏi. Trang bậc thang.
- **Bước ngoặt (11–30 s):** trang cổng chặn; xung CLOSED thoát ngay, tiếp đến FULL và OK; bảng so kết quả.
- **Kết (30–85 s):** cùng ca vừa đóng vừa hết chỗ vẫn ra CLOSED; ba lợi ích, khi nào dùng, khi nào cần cân nhắc; kết bằng đèn nguồn sáng ở cuối trục.

## 3. Benchmark

- Học: bản vẽ lắp ráp PCB (designator, callout, thứ tự lớp) và ảnh macro bo mạch (độ sâu trường ảnh nhẹ, ánh vàng ENIG); sơ đồ one-line (một ký hiệu = một chức năng). Học cách biến "bậc thụt lề" thành "bậc đi dây".
- Không lấy: bố cục bo thật, logo, ký hiệu linh kiện có thương hiệu; không lấy câu chuyện hay hình ảnh của demo thư viện.

## 4. Danh sách cảnh (shot list), toạ độ ở độ phóng z=1, tâm khung (540, 960)

Mỗi trang cao 1100 đơn vị bo; camera nhảy trang bằng whip dọc theo trục dẫn trong khoảng lặng giữa hai nhịp lời (≈ 0,4 s, mờ bảng chữ trước khi di chuyển).

| # | Giây | Khung | Chuyển động | Vì sao |
|---|---:|---|---|---|
| 1 | 0,00–4,71 | Trang HOOK: hai bảng đầu vào "Còn chỗ" (hổ phách) và "Đã đóng đăng ký" (bạc-lục) dồn về chip "?" rồi bảng "Kết quả nào?"; nhãn "Ví dụ giả định" ở khối tiêu đề | Khoá cố định, đẩy vào rất nhẹ (z 1,00 → 1,03) | Frame đầu đủ thông tin, không cận cảnh cắt |
| 2 | 4,71–11,08 | Trang NESTED: IN → OPENED → SEATS → OK theo bậc thang, khung mã `nested` bên dưới | Whip xuống đường dẫn, rồi cưỡi xung: máy trượt nhẹ sang phải theo bậc thang | Bậc thang đồng = thụt lề |
| 3 | 11,08–17,79 | Trang GUARD: trục thẳng x=540, cổng NOT OPENED, lối thoát CLOSED, khung mã `guarded` | Whip qua trang, rồi hạ nhẹ theo xung đến pad CLOSED (nhấn pad) | Cổng chặn sớm |
| 4 | 17,79–24,25 | Cùng trang GUARD, cổng SEATS, lối FULL rồi xuống OK | Trượt xuống theo trục, ghim ở OK | Hai đường còn lại |
| 5 | 24,25–29,92 | Trang BENCH: hai hàng ca đang mở, cột "Trước/Sau" (pad có nhãn) | Whip, rồi giữ macro đọc kết quả ≥ 1,2 s | Giữ để đọc |
| 6 | 29,92–36,83 | BENCH: hai hàng ca đã đóng, cả hai hàng ra CLOSED | Trượt xuống một hàng, giữ | Chốt câu hỏi hook |
| 7 | 36,83–44,58 | Trang GUARD thứ hai (cùng bố cục) với 3 thẻ lợi ích | Matched cut trục thẳng, rồi chậm lại | Cùng ký hiệu lặp lại |
| 8 | 44,58–52,96 | Trang BUS: ba thẻ "Giảm độ phức tạp…", "Dễ bảo trì…", "Giữ thứ tự…" ở ba chân trên một thanh dẫn | Whip, đẩy nhẹ | Danh sách = thanh dẫn có chân |
| 9 | 52,96–59,25 | Trang SKIP: trục thẳng, xung dừng ở cổng đầu, phần phía sau tối | Khoá | "Không chạy" = không có ánh sáng |
| 10 | 59,25–66,29 | Trang INPUTS: ba đầu vào dồn vào một cổng | Whip, khoá | Khi nào nên dùng |
| 11 | 66,29–73,29 | Trang EDGE: hai xung đến cùng một cổng | Whip, khoá | Nhiều lý do cùng đúng |
| 12 | 73,29–81,17 | Trang GROUND: các lối thoát cùng nối về một đường tiếp đất | Whip, khoá | Dọn tài nguyên trên mọi lối thoát |
| 13 | 81,17–85,00 | Trang END: trục thẳng, pad OK cuối nối LED nguồn; bảng CTA ở giữa, nhãn TTS | Whip xuống rồi khoá, đẩy rất nhẹ; LED sáng và giữ | Kết bằng "đèn còn sáng" |

## 5. Bảng nhịp (second by second)

Theo `timeline.json` (cuts từ `vo.json`, các mốc `hits` từ Whisper): nestedCheck 6,00 (cổng SEATS sáng), nestedOK 8,21 (OK sáng), closedExit 13,04, fullExit 19,00, normalExit 20,33, both 32,71, benefitOutcome 39,42, benefitMain 41,00, maintain 46,83, priority 51,29, permission 61,79, state 62,75, manyGuards 68,88, overlapCheck 71,13, resources 76,58, cleanup 78,42. Bảng chữ trên màn hình và cột N nằm trong `storyboard.md`.

## 6. Cue map (nhạc, lưới, hành động)

Nhịp 100 BPM (một bar = 2,4 s, 16th = 0,15 s), hum mạng điện 50 Hz ≈ G1 (49 Hz) làm nền; mọi nhịp chuyển cảnh rơi vào 16th gần nhất, cú nhấn hành động rơi đúng mốc `hits` (ưu tiên khớp lời hơn khớp lưới).

## 7. Bảng âm thanh (tổng hợp bằng mã, không sample ngoài)

| Phần | Nền | Foley chính | Nhạc |
|---|---|---|---|
| Hook (0–4,7) | hum G1 rất nhẹ | hai nốt gần: hổ phách (sine), bạc-lục (sine cao hơn); chip: rơ-le hai tiếng tách | chưa có nhạc, chỉ hum |
| Nested (4,7–11) | hum | tách khi vào mỗi cổng; chuông FM nhỏ khi tới OK | pad G1 + 16th tick thưa |
| Guard (11–24) | hum | rơ-le tách thấp (CLOSED), cao hơn (FULL), sáng (OK) | thêm kick nhẹ, 16th |
| Bench (24–37) | hum | nốt gõ mỗi pad sáng | giảm nhịp, còn drone dài |
| Lợi ích (37–53) | hum | tách nhẹ mỗi lần đổi thẻ | nhạc trở lại ở G |
| **Im lặng #1** | tắt nhịp trước "Ngay cả khi lớp cũng hết chỗ" (≈ 32,4–32,9) | chỉ hum | — |
| **Nhạc rút #2** (không phải im lặng thật) | cuối nhịp 9, ≈ 58,15–58,88 s; lời đọc còn nói tới 58,74 s | chỉ hum, nhạc/foley rút | — |
| Danh sách (59–81) | hum | tách theo thẻ | nhạc mỏng |
| Outro | hum + chuông FM dài | — | nốt dài kết, đèn nguồn "sáng" |

Nhạc ở 14–18 dB dưới lời đọc, duck ≈ −10 dB khi có lời.

## 8. Chữ và phụ đề

- Phụ đề: Inter 40 px, 2 dòng tối đa, tấm mờ tối (kiểu STYLE) tâm x=540, đáy ≤ y 1436, đỉnh ≥ 1316. Cửa sổ mã kết thúc ≤ 1290.
- Bảng in lụa: viền trắng ngà 2 px, nền laminate tối, chữ Inter 600 (tiêu đề 58–60 px, thẻ 38–44 px); mã JetBrains Mono 38 px, tắt ligature (`letterSpacing`).
- Chữ khắc lụa nét đồng viết hoa (cao ≥ 30 px) cho nhãn chân; ghi trong storyboard cột N.
- Ánh sáng hổ phách là dòng điện; bạc-lục chỉ cho tín hiệu "Đã đóng đăng ký" ở hook. Không dùng đỏ.

## 9. Khác với demo thư viện 
## 9. Khác với demo thư viện (so sau khi đọc DEMO.md)

Demo (*Seven Milliseconds*): một hành trình xuyên bản đồ và các bo lồng nhau, mở bằng macro trên máy phát, cú đặc trưng là chuỗi matched cut giảm áp và lặn qua lỗ, camera cưỡi xung, nhạc trống/bass/arpeggio chạy theo cảnh, kết bằng kéo ra toàn bo trên bàn với khối tên bo.

| Mục | Demo | Tập này | Khác? |
|---|---|---|---|
| Cấu trúc | một hành trình, nhiều thang bo | hai "trang" so sánh trên cùng bo (bậc thang vs trục thẳng) + danh sách | khác |
| Mở đầu | macro máy phát, kéo ra ×10 | khung rộng cố định, hai đầu vào sáng sẵn dồn về chip "?" | khác |
| Cú đặc trưng | matched cut giảm áp, lặn qua lỗ | thụt lề thành bậc đi dây vs trục thẳng; xung thoát ở cổng đầu, phần sau tối | khác |
| Đường camera | cưỡi xung, kéo lên, crash zoom | whip dọc trục dẫn giữa các trang, khoá cố định khi đọc | khác (một phần dùng whip) |
| Hình dạng nhạc | trống/bass/arpeggio, gate AC mượt thành DC | hum 50 Hz, tick thưa, rơ-le, một khoảng lặng thật (32,0–32,65 s) và một đoạn nhạc rút | khác |
| Kết | pull-out ra toàn bo + khối tên bo | đèn nguồn ở cuối trục sáng và giữ, bảng CTA | khác |

6/6 khác (camera khác một phần). Không dùng chữ Hán, bản đồ, nested boards hay khối "LemoLab × …".
