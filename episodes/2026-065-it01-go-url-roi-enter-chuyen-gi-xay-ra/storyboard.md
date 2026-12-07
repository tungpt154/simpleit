# Storyboard — IT-01 · Gõ URL rồi Enter: chuyện gì xảy ra?

- **Công cụ:** Lemo-Opuscar, style `transit-map` (tờ sơ đồ tàu điện in trên giấy; mạng tự dựng, ghi "Sơ đồ minh hoạ"). 1080×1920, 30 fps, MP4 H.264/AAC. Script `script.vi.md` v1.2 (fact-check passed). Treatment: `video/TREATMENT.md`.
- **Ghi chú đổi so với bảng script:** script ghi style `game-show` (thí sinh, cúp); phim dùng `transit-map` theo quyết định của series (mỗi tập một style Lemo). Mỗi vòng thi = một ga; "điểm" = đồng hồ cơ `0/6 … 6/6`. Không có thí sinh/cúp. Lời đọc giữ nguyên.
- **Căn giữa:** mọi khung nghỉ có tâm cụm (hộp chữ + thẻ + thanh cartouche) tại x=540 ±2 (đo bằng `video/tools/text_center.mjs`). Không có chỗ lệch có chủ ý, trừ đồng hồ điểm đặt giữa-trên (x=540) thay vì góc trái của style.

## Chữ trên màn hình (bảng để delta fact-check)

| Chữ | Nguồn | Ghi chú |
|---|---|---|
| `https://example.com/index.html` · `DNS · TCP · TLS · HTTP` · `6 BƯỚC` | script nhịp 1 | cartouche, từ frame 0 |
| `Sơ đồ minh hoạ` | chữ phim (mới) | chú thích mạng tự dựng |
| `ĐIỂM` · `0 / 6` … `6 / 6` | chữ phim (mới) | đồng hồ; "điểm" là thủ pháp, không khẳng định kỹ thuật |
| `BƯỚC 1 TÁCH URL` · `BƯỚC 2 DNS` · `BƯỚC 3 TCP` · `BƯỚC 4 TLS` · `BƯỚC 5 HTTP` · `BƯỚC 6 HIỂN THỊ` | script cột On-screen | nhãn ga |
| `scheme: https` · `host: example.com` · `path: /index.html` | script nhịp 2 | thẻ bước 1 |
| `Trình duyệt` · `"example.com ở đâu?"` · `Máy chủ DNS` · `"Địa chỉ IP đây!"` · `203.0.113.7` · `ví dụ` · `TRÚNG` | script nhịp 3 | IP minh hoạ dải RFC 5737, có nhãn "ví dụ" |
| `Trình duyệt` · `Máy chủ` · `1 Chào` · `2 Đáp` · `3 Xác nhận` · `SYN` · `SYN-ACK` · `ACK` · `(HTTP/3 dùng QUIC, không TCP)` | script nhịp 4 | SYN/SYN-ACK/ACK là chú thích nhỏ đã nêu ở cột Visual |
| `bản mới: 1.3` · `Mã hoá + xác thực server` | script nhịp 5 (thẻ TLS đã adapt theo fact-check) | không ghi "mọi kết nối đều 1.3" |
| `GET /index.html` · `200 OK + HTML` | script nhịp 6 | |
| `HTML → DOM` · `+ CSS → bố cục → vẽ` | script nhịp 7 | |
| `CACHE /` + `DÙNG LẠI KẾT NỐI` (nhãn ga của tuyến tắt) · `THỰC TẾ:` · `NHANH HƠN` · `DNS và kết nối thường được dùng lại` | script nhịp 8; **đổi sau QA lần 1** theo fact-check M1/M2 (nhãn cũ `CACHE`, thẻ cũ `... được dùng lại`) | tuyến tắt = DNS cache và tái dùng kết nối, không phải lúc nào cũng cả hai |
| `6 BƯỚC:` · `URL → DNS → TCP → TLS → HTTP → VẼ` | script nhịp 9 | khối kết in ở lề giấy |
| `Follow kênh và ấn thích để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định, nhãn TTS | |
| phụ đề đốt vào hình | `timeline.json` (từ `vo.json` + `words.json`) | ≤ 2 dòng × 30 ký tự, số bằng chữ số |

Không có số ms, không có "4 lần bắt tay", không khẳng định QUIC tích hợp TLS 1.3, không bảng điểm kỹ thuật.

## Nhịp (thời điểm tuyệt đối: `video/timeline.json`)

| # | VO (s) | Cảnh | Nội dung hình | Camera |
|---|---|---|---|---|
| 1 | 0–10,2 | Hook | Tờ giấy trọn khung: cartouche (URL, 4 giao thức, 6 BƯỚC), 6 ga in sẵn, đồng hồ 0/6; DNS/TCP/TLS/HTTP nháy theo lời, 6 ga nháy ở "6 bước" | rộng, tilt 6°→10° |
| 2 | 10,5–20,6 | Bước 1 | thẻ scheme/host/path, ổ khoá mờ, tuyến xanh lá rời ga 1 | gần, tilt 18° |
| 3 | 20,9–31,6 | Bước 2 | hỏi–đáp DNS, `203.0.113.7` + "ví dụ", dấu TRÚNG | bám đầu bút |
| 4 | 31,9–41,5 | Bước 3 | bắt tay 3 bước, ghi chú HTTP/3 | tilt 12° |
| 5 | 41,8–49,4 | Bước 4 | tuyến https đến, ga 4 rơi, khoá đóng, đoạn 4→5 thành đường hầm | thả thấp, tilt ~47° |
| 6 | 49,7–59,1 | Bước 5 | request/response, tuyến navy rời ga 5 | bám bút |
| 7 | 59,4–69,1 | Bước 6 | HTML → DOM → + CSS → bố cục → vẽ, thanh chữ đầu tiên | glide, tilt 10°→4° |
| 8 | 69,7–74,2 | Thực tế nhanh hơn | màn giấy phủ ga 2–4, tuyến tắt qua CACHE | lùi |
| 9 | 75,0–84,6 + outro | Tổng kết | 6 ga nháy theo lời, toàn mạng, khối kết, outro, nhãn TTS | nâng lên, thấy mép giấy và mặt bàn |

Khoảng lặng thật (nhạc/foley/nền = 0): 0,5 s trước nhát ga 4 rơi; 0,6 s (giữa nhịp 7–8); 0,8 s (giữa nhịp 8–9).

## Sửa sau QA lần 1 (2026-11-30; chưa được QA độc lập kiểm lại)

- **Bố cục trái (Q2):** camera nghỉ được chỉnh theo `tools/calibrate.py` (tự đo rồi chỉnh x trong `video/aim.json`). Mỗi cảnh có hai khung nghỉ: `a` = trước khi thẻ vào, `b` = thẻ đã vào, camera trôi nhẹ ~0,8 s khi thẻ vào để tâm không đổi. Thẻ có viền mực nên mực của thẻ ổn định ngay khi thẻ vào. Zoom của vài khung nghỉ giảm (v2b 132, v3 117, v4b 140 px/G) để tổng bề rộng ≤ 720 px; cỡ chữ thẻ nhỏ nhất khoảng 26–28 px thật.
- **Bảng tâm đo TRÊN FILE EXPORT** (giải mã bằng ffmpeg, `video/tools/measure_export.py`; định nghĩa của người kiểm: độ sáng < 160 trong y 362–1268 (kết 1470), loại đồng hồ, phụ đề, tuyến trang trí, thành phần chạm mép trái/phải ảnh; mục tiêu 540 ±10). Bảng cũ (đo ảnh tĩnh, hàng 43 s) đã bị thay vì sai lệch: ngưỡng loại thành phần lớn làm mất tuyến xanh lá khỏi phép đo.

| Khung nghỉ | t (s) | bbox x | tâm | lệch |
|---|---|---|---|---|
| hook, mỗi 0,5 s | 0–5 | 233–846 | 539,5 | −0,5 (−1,0 ở 5 s) |
| bước 1, trước thẻ / có thẻ | 12,4 / 15,5 | 389–691 / 201–876 | 540,0 / 538,5 | 0 / −1,5 |
| bước 2, trước thẻ / có thẻ | 22,5 / 28,0 | 389–691 / 194–886 | 540,0 / 540,0 | 0 / 0 |
| bước 3 (38,0–39,5, mỗi 0,25 s) | 38–39,5 | 196–884 | 540,0 | 0 (+1,5 ở 39,5 s) |
| **bước 4 trước thả, nghỉ liên tục (mỗi 0,25 s)** | **40,25–44,25** | **197–884** | **540,0–541,0** | **0 đến +1,0** |
| bước 4 sau thả | 46,5–48,0 | 188–895 → 194–886 | 541,5 → 540,0 | +1,5 → 0 |
| bước 5, trước thẻ / có thẻ | 51,5 / 56,5 (58,5) | 330–751 / 197–883 | 540,5 / 540,0 | +0,5 / 0 |
| bước 6, trước khối / có khối | 60,4 / 62,0 / 66,0 | 316–764 / 201–880 / 201–879 | 540,0 / 540,5 / 540,0 | 0 / +0,5 / 0 |
| nhịp 8, trước thẻ / có thẻ | 70,4 / 73,0 | 398–682 / 200–880 | 540,0 / 540,0 | 0 / 0 |
| tổng kết, chỉ mạng | 76 / 79 / 84 | 372–707 | 539,5–540,0 | −0,5 / 0 |
| khối kết | 87 / 89,3 | 198–882 | 540,0 | 0 |

  Không đạt ±10 (chuyển cảnh/chuyển tiếp, ghi rõ): 39,75–40,0 s (camera dời từ bước 3 sang bước 4 và thẻ TCP/TLS chéo mờ: +40 → +28; từ 40,25 s đo lại trên file cuối: 540,0, khung nghỉ bước 4 bắt đầu từ đây); 44,5–46,25 s (ga 4 rơi, tilt ~47°: +2 → +14 ở 45,5 s, bbox rộng 952 vì vòng mực và thẻ nghiêng). 
  Bảng đầy đủ do build ghi ở `video/out/centering.txt` và `centering_hook.txt`. Phép đo bỏ các thành phần mực chạm cạnh khung (mép bàn). Các đoạn camera di chuyển khác (10,2–12,0; 18,6–21,6; 31,6–32,7; 49,4–50,4; 58,7–60,2; 69,4–70,2; 71,4–72,0; 75,1–76; 84,3–85,8 s) là chuyển cảnh, không phải khung nghỉ, và tâm đi qua các giá trị trung gian. Trong lúc ga 4 rơi (≈ 44,5–46,25 s, tilt ~47°) không đạt ±10: độ lệch còn lại +14 px lớn nhất, thẻ TLS và vòng mực tràn tới x≈1030 trong khoảng 1 s.
- **Chồng hình tĩnh ở khung tổng kết (Q1):** tuyến trang trí dời ra ngoài vùng chữ (x = −5,3…−4,7 và 5,2…5,9 G); tuyến CACHE dời từ x=1,0 sang 1,5 G; khoảng cách dòng nhãn ga tăng (3 → 8 đơn vị) để tách "BƯỚC 6" và "HIỂN THỊ"; khung cuối zoom 72 px/G; cartouche không còn hiện ở phần tổng kết (chữ nhỏ 14–18 px, Q8). `check_layout.mjs` từ 85 s đến hết: sạch.
- **Chưa sửa / còn lại:** `check_layout.mjs` còn 14 mẫu lỗi, đều ở khung chuyển cảnh/thả ga 4 (t≈40,2; 40,4–46,4; 45,0–46,0: nhãn hoặc chữ thẻ lệch vài px ra ngoài x 180–900 khi camera đang chạy). Q5 (tuyến trượt dưới đồng hồ khi camera chuyển) không xử lý. Q3 (vòng mực ga 4) giữ nguyên.
- **Khoảng lặng:** 2 khoảng im toàn bộ mix (69,12–69,66 s và 74,28–75,02 s, lời cũng lặng) + 1 khoảng nghỉ nhạc/foley/nền còn lời (44,32–44,84 s).

## Sửa sau QA lần 2 (2026-11-30; chưa được QA độc lập kiểm lại)
- **Q2b:** thẻ TLS vào ngay khi thẻ TCP rời (chéo mờ 39,7–40,4 s), camera tới khung `v4a` (zoom 136 px/G, giảm từ 166 vì bbox có tuyến xanh lá rộng 835 px) trước 40,25 s; nghỉ ổn định tới 44,25 s (bảng trên, đo trên export). Nguyên nhân bảng cũ sai: công cụ đo loại thành phần mực > 30 000 px, nên tuyến xanh lá nối với tuyến đỏ bị loại ở một số khung; ngưỡng đã nâng lên 150 000 và `calibrate.py` đo lại. Thẻ TLS xuất hiện sớm hơn lời khoảng 1,6 s ("Bước 4: TLS" nói ở 41,76 s); thẻ TCP biến mất sớm hơn lời "Qua bước 3!" (40,7 s) khoảng 0,5 s.
- **Q1b:** khoảng hở dòng nhãn ga = 6 + 800 / (px thật mỗi G) đơn vị thế giới (≈ 12–17 px thật + dòng đệm của font), ga 6 dời xuống 0,2 G (6,55) để nhãn ga 5 và 6 cách ≥ 14 px ở khung cuối. `check_layout.mjs` không còn mẫu lỗi "gap" nào; chưa đo khoảng hở nét chữ bằng pixel trên export cho từng cặp nhãn (chỉ hộp chữ).
- **Q5:** dải giấy mờ phủ trên y≈396 (chỉ khi camera ở bản đồ: 10,9–75 s); khối kết dời xuống 0,35 G và camera cuối nâng 0,45 G để dòng kẻ không đè nhãn ga 6 (đáy chữ kết y=1450 ≤ 1470) để tuyến không trượt dưới đồng hồ. **Q4b:** camera nhịp 8 nâng lên 0,75 G; marker ga 6 cách tấm phụ đề ≥ 30 px. Phát sinh: đồng hồ + dải phủ làm tuyến mờ dần ở mép trên.
- Còn lại: 15 mẫu `check_layout` ở khung chuyển tiếp (39,8–39,9 thẻ TCP x≈907; 44,9–46,0 thẻ TLS x≈906; 46,4 nhãn ga 5 x=179).
