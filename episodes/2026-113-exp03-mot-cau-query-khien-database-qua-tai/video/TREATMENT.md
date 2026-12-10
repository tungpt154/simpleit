# TREATMENT — EXP-03 "Một câu query khiến database quá tải" (Lemo-Opuscar, style `thermal-camera`, 1080×1920, 30 fps)

> Viết TRƯỚC khi mở `DEMO.md` của style (DIRECTOR §4); mục "So với demo" ở cuối viết sau khi đã đọc. Lời đọc: Hải Đăng (VieNeu), `vo.json` ≈ 79 s kể cả outro. Mốc hình lấy từ `timeline.json` (Whisper theo từ), không gõ tay.

## 0. Chọn style và lý do

`thermal-camera` hợp: nội dung là "cái gì nóng, cái gì nguội" khi một query chạy. Quét toàn bảng = cả lưới ô sáng lên; tìm bằng index = chỉ vài ô ấm. Hai động tác bản địa của style khớp thẳng: **vạch quét** (= `SCAN`) và **bộ theo dõi điểm nóng nhảy tới một ô** (= `SEARCH`). Đã đối chiếu `TREATMENT.md` của 097–112: không tập nào dùng style này (telestrator, screencast, circuit-board, iso-infographic, blueprint, hologram-hud, whiteboard, sketchnote, security-xray, …); 114–116 chưa có video khi dựng tập này, cần kiểm lại khi chúng xong.

**Điều chỉnh trung thực (quan trọng).** Máy ảnh nhiệt thật đo °C. Ở đây không có nhiệt độ nào được đo: E1 chỉ đếm số bước máy ảo SQLite. Nên:
- "Nhiệt" = **mức việc**. Thang màu ghi rõ "số bước VM của SQLite 3.54 · minh hoạ", đầu thang "ít" – "nhiều"; **không có số °C ở đâu cả**.
- Mỗi ô của lưới là "một phần của bảng", không phải một dòng thật. Không ghi "1 ô = N dòng". Lưới cố định 30×15 ô ở mọi quy mô; quy mô bảng nói bằng nhãn số.
- Đồng hồ "tải" (hook, nhịp 4) là hình minh hoạ, có nhãn "hình minh hoạ" (fact-check mục 2).
- Số bước (3.032 … 3.000.044, 77) là số thật từ E1, hiện bằng chữ số; màu của hàng bảng số chỉ là mã hoá thang log, có ghi "thang log".
- Cờ "Tình huống giả định / mô phỏng" hiện suốt phim (khung 0 đến hết).

## 1. Ba cấu trúc ứng viên

A. **Một khung khoá + vạch quét lặp**: máy ảnh đứng yên nhìn lưới `orders`; mỗi lần "gọi" là một vạch quét; cuối cùng ô sáng gom về một điểm. Gọn, nhưng nhịp 3 (bảng số 4 mức) và nhịp 8–9 (so sánh) bị ép vào cùng một khung, đơn điệu.
B. **Hai khung song song cùng thang** ("same scale, two times"): trái SCAN, phải SEARCH, đọc, phán. Rõ nhưng đặt phán quyết ngay đầu, mất bước ngoặt "tải cộng dồn → lộ ra".
C. **Điều tra: lưới nguội → nóng dần → dò điểm nóng → hạ nhiệt → hai bẫy**: máy ảnh một cửa sổ đo cố định ở giữa; phía trên là "thông tin màn hình" đổi theo nhịp (thẻ trang, SQL, bảng số, plan); phía dưới là chú thích. Các bước: (1) trang chạy nhanh, lưới nguội mà dày dần; (2) SQL; (3) bảng số lên theo thang log, mỗi mức một vạch quét; (4) quét lặp, nhiệt cộng dồn, đồng hồ tải đỏ lên; (5) vạch quét chậm, `SCAN` + hộp "toàn bảng"; (6) tạo index → lưới nguội về tối, còn vài ô ấm, bộ theo dõi nhảy tới ô đó, **máy ảnh đẩy vào ô** (77 bước); (7) bảng nhỏ chỉ ấm nhẹ; (8) hai cột tập tin (3.324 / 4.472 KiB); (9) hai khung plan: `SCAN` (nóng) vs `SEARCH` (nguội); (10) thẻ gợi ý; (11) câu hỏi + outro.

**Chọn C.** Lý do: đi theo VO từng nhịp, có một bước ngoặt rõ (nhịp 5→6: nóng → nguội), có hai khoảng lặng thật, và camera đổi khung được (khoá → đẩy vào → mở ra). Kết thúc quay về đầu: lưới nguội yên, chỉ còn một ô ấm (ô được tìm bằng index) và thẻ gợi ý; cùng cảm giác với mở đầu "mọi thứ trông yên" nhưng người xem đã biết vì sao.

## 2. Logline và arc

Một lưới ô nguội bỗng nóng rực mỗi lần trang gọi query; thêm đúng một index thì cả lưới nguội về tối, chỉ còn một ô ấm.
- Setup (nhịp 1–4): trang chạy nhanh → bảng lớn dần → mỗi lần gọi là quét cả bảng, nhiệt cộng dồn.
- Bước ngoặt (nhịp 5→6): `SCAN` rồi `SEARCH`; vạch quét đổi thành bộ theo dõi điểm nóng.
- Kết (nhịp 7–11): chi phí của index, bẫy `lower()`, gợi ý "EXPLAIN trước".

## 3. Benchmark

- Học: báo cáo ảnh nhiệt công trình (cùng thang trước/sau, hộp vùng + điểm đo); ảnh nhiệt đêm của động vật (một vệt sáng giữa nền lạnh); nhịp "máy ảnh khoá rồi đẩy vào một số đọc".
- Không lấy: giao diện của hãng máy ảnh nhiệt nào, bảng màu riêng, hình mèo/mặt tiền trong demo, nhịp nhạc của demo.

## 4. Danh sách cảnh (shot list)

Khung cố định: cờ giả định y 262–314; vùng thông tin trên y 345–585; **cửa sổ đo (hộp vùng)** x 180–900, y 600–984 (lưới 30×15 ô, cạnh ô 24 px); vùng chú thích dưới y 1005–1180; chú thích thang y 1190, thanh thang y 1222–1244 (dưới là phụ đề, đáy ≤ 1440). Mọi chữ căn tâm x=540 (đo bằng nét mực).

| # | Nhịp | Khung | Máy quay | Vì sao |
|---|---|---|---|---|
| 1 | 1 | Trung cảnh cố định: thẻ "Đơn hàng của khách" (ảnh thường, nền sáng) trên, lưới `orders` nguội ở giữa mọc dày dần, đồng hồ tải dưới; **vạch quét** đi qua toàn khung → thẻ vẫn thường, lưới chuyển sang ảnh nhiệt | khoá, vạch quét 2 s | hook hiện đủ thông tin từ khung 1; "hai con mắt, một chỗ": ảnh thường vs ảnh nhiệt |
| 2 | 2 | Như 1, thẻ thành khối SQL 3 dòng; `customer_id` được khoanh hộp trắng; nhãn "customer_id: chưa có index" | khoá | giữ nguyên bố cục để mắt đọc code |
| 3 | 3 | Bảng 4 hàng (N · thanh log · số bước) thay thẻ trên; mỗi hàng hiện kèm một vạch quét nhanh hơn trên lưới (nhiệt lên một nấc) | khoá, nhịp đập 4 lần | mỗi nấc ×10 là một nhịp đọc |
| 4 | 4 | Quét lặp 5 lần liên tiếp, nhiệt cộng dồn lên vàng/trắng; đồng hồ tải đỏ lên (minh hoạ) | khoá, rung nhẹ khi nóng nhất | "chi phí cộng dồn" |
| 5 | 5 | Hộp plan: `EXPLAIN QUERY PLAN ...` → `SCAN orders`; vạch quét chậm 3 s cả lưới; hộp vùng đánh dấu "toàn bảng" | **đẩy chậm** ×1,0 → ×1,12 | điều tra, nghi ngờ |
| 6 | 6 | `CREATE INDEX ...` → lưới **hạ nhiệt về tối** (cấp thang đổi tức thì: tiếng "clack" của màn chắn), còn 4 ô ấm; bộ theo dõi nhảy tới một ô; số 3.000.044 → 77 bước | **đẩy vào ô ×1,6** rồi giữ | bước ngoặt + cú máy đặc trưng; số đọc nằm ngoài cửa sổ đo |
| 7 | 7 | Bảng "nhỏ": chỉ 24 ô ở góc trái-trên, ấm nhẹ; nhãn "N = 1.000: 3.032 bước · chấp nhận được" | kéo ra ×1,0 | đối lập tỉ lệ |
| 8 | 8 | Hai cột ô: không index / có index, cột phải cao hơn; "100.000 dòng: file 3.324 → 4.472 KiB" | khoá, **tách đôi** | hai khung cùng thang |
| 9 | 9 | Khung trái: index thường `idx_email` + `lower(email)` → `SCAN` nóng; khung phải: `idx_email_lower` → `SEARCH` nguội. "Ví dụ SQLite; engine khác có thể khác" | khoá, **tách đôi** (cùng thang) | "twin frame" |
| 10 | 10 | Thẻ "Gợi ý của mình" giữa khung, viền xanh nhạt (màu phán quyết duy nhất) | đẩy nhẹ vào | kết luận |
| 11 | 11–12 | Lưới nguội, một ô ấm có bộ theo dõi; câu hỏi; nhãn TTS; câu outro | khoá | kết: bộ theo dõi dừng ở ô ấm cuối cùng (không quét ngược về ảnh thường, khác demo) |

Máy quay dùng ≥ 4 kiểu: khoá + vạch quét, đẩy chậm (5), đẩy vào ô (6), kéo ra (7), tách đôi cùng thang (8, 9), (kết: bộ theo dõi giữ ô ấm).

## 5. Bảng nhịp (giây theo `vo.json`, chốt trong `timeline.json`)

Nhịp 1 0,0–8,3 · 2 8,6–15,6 · 3 15,9–23,7 · 4 24,0–29,5 · 5 29,8–37,5 · 6 37,8–46,3 · 7 46,6–50,7 · 8 51,0–56,9 · 9 57,2–66,6 · 10 66,9–72,5 · 11 72,8–75,6 · outro 76,2–79,0 (+1,5 s đuôi). Mọi hành động hình gắn vào từ trong lời (bảng `A` của `tools/prepare.py`), làm tròn về lưới 16 nốt của 96 BPM.

## 6. Cue map (nhạc)

96 BPM, thưa và lạnh (STYLE §7): vibraphone, celesta/glockenspiel, harp, dây trầm. Hơi quạt máy ảnh liên tục dưới cùng. Xung (xung nhịp tim kiểu 1 nốt trầm) chỉ mở khi lưới nóng.

| Đoạn | Giây | Nhạc | Hành động rơi đúng nhịp |
|---|---|---|---|
| A | 0–8,3 | quạt + một nốt vibraphone mỗi 2 ô nhịp; không giai điệu | vạch quét (sweep + hum), bíp khoá khi hiện nhãn mô phỏng |
| B | 8,6–23,7 | thêm celesta 8 nốt thưa; mỗi hàng bảng số: một nốt cao hơn | 4 vạch quét nhanh (tiếng gió lọc), ticks khi số "lăn" |
| C | 24,0–29,5 | xung trầm tăng, dây trầm kéo dài | 5 vạch quét lặp, cảnh báo hai âm khi đồng hồ chạm đỏ |
| D | 29,8–37,5 | dây trầm giữ, vibraphone thưa | vạch quét chậm + hum điện; hộp "toàn bảng" |
| **Lặng 1** | ngay trước "SEARCH" (≈ 0,45 s) | tắt hết trừ quạt | màn chắn "clack" mở đầu khoảng lặng |
| E | 37,8–46,3 | hợp âm ấm duy nhất (một lần) khi bộ theo dõi nhảy tới ô; harp rải | bíp khoá + chuỗi tick; "clack" đổi thang |
| F | 46,6–56,9 | marimba/vibraphone thưa | chạm nhẹ khi hai cột hiện |
| **Lặng 2** | trước "chưa chắc được dùng" (≈ 0,4 s) | tắt nhạc | |
| G | 57,2–66,6 | hai khung: dây thấp; ở khung phải, glockenspiel | tick, bíp, clack |
| H | 66,9–79 | một hợp âm lên khi thẻ gợi ý hiện; rút bớt | tiếng quạt tắt dần ở cuối (standby) |

## 7. Bảng âm thanh

| Đoạn | Nền | Foley chính | Trạng thái nhạc |
|---|---|---|---|
| mọi | quạt máy ảnh nhỏ + tiếng phòng | | |
| quét | | hum điện + nhiễu quét lọc | theo cue map |
| theo dõi điểm nóng | | bíp khoá + chuỗi tick | hợp âm ấm |
| đổi thang | | clack màn chắn | lặng |
| cảnh báo | | hai âm | |

## 8. Phụ đề và thiết kế chữ

- Chữ: Be Vietnam Pro (nhãn, phụ đề) + JetBrains Mono (số, code, SQL). OFL; tải bằng `tools/fonts.sh`. Mono tắt ligature (`letterSpacing` ≠ 0).
- Mọi chữ trắng, có quầng tối (STYLE §3, §4); màu xanh nhạt `#7DFFA0` chỉ dùng cho thẻ gợi ý (phán quyết). Không dùng hai màu nhấn cùng lúc.
- Phụ đề: đĩa tối cố định ở đáy (đáy ≤ y 1440), ≤ 2 dòng × 30 ký tự, 40 px, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s); số bằng chữ số. Khung đối xứng 720 px (x 180–900) nên cỡ 40 px dưới `docs/04` — mục mở đã ghi trong `production-lemo.md`.
- Nhãn nhỏ ≥ 30 px. Mọi chữ phải giữ ≥ max(1,5 s, ký tự ÷ 15 + 1,5 s).
- Hook hiện đủ thông tin từ khung đầu: thẻ trang, lưới, đồng hồ, cờ giả định, "SQLite 3.54" đều có mặt, không cận cảnh cắt ngang.
- Không chip mã tập.

## 9. So với demo

Đã đọc `DEMO.md`. So sánh 6 mục:
1. Cấu trúc: demo = một chuyến đi vòng toà nhà + so sánh trước/sau; phim này = điều tra một query trên một cửa sổ đo cố định, đổi nội dung theo nhịp. **Khác.**
2. Mở đầu: demo mở bằng vạch quét biến đường phố thành nhiệt; phim này mở bằng ảnh thường (thẻ trang) + lưới mọc dày, vạch quét chỉ biến lưới. **Khác một phần** (cùng chiêu vạch quét).
3. Cú máy đặc trưng: demo = tách đôi chạy theo toà nhà + bộ theo dõi ở mắt mèo; phim này = đẩy vào một ô khi `SEARCH` + bộ theo dõi ghim. **Khác** (cùng công cụ theo dõi).
4. Đường máy quay: demo 3D (cẩu, đẩy, lia); phim này 2D, cửa sổ đo cố định, đẩy chậm → đẩy vào ô → kéo ra. **Khác.**
5. Hình nhạc: demo Rê thứ 72 BPM, kết Rê trưởng; phim này La thứ 96 BPM, hai khoảng lặng thật, một hợp âm La trưởng ở `SEARCH` và ở "Gợi ý". **Khác.**
6. Kết: demo quét ngược về ảnh thường; phim này giữ bộ theo dõi ở ô ấm cuối cùng. **Khác.**
Khác ≥ 4/6 (thực tế 5 khác rõ + 1 khác một phần).

Khác biệt so với STYLE.md: không có nhiệt độ thật; thang màu và mọi số đọc là số bước VM (minh hoạ). Không có °C, không có tên hãng máy ảnh. 30 fps theo STYLE.md (không phải 24 fps của các Lemo khác).
