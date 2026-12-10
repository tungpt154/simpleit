# TREATMENT — IT-23 "Reverse Proxy là gì?" (Lemo-Opuscar, `pictogram-motion`, 1080×1920, 24 fps)

## 0. Style cuối và lý do đổi khỏi `map-explainer`

Dự kiến ban đầu: `map-explainer`. **Đổi sang `pictogram-motion`.** Lý do:

1. `map-explainer` (STYLE §1–2, §9) là bản đồ 3D dựng từ **dữ liệu địa hình và ảnh vệ tinh thật** (DEM, mosaic, bóng đổ nướng sẵn, biển tô theo độ sâu thật), lớp phát sáng chỉ được đi theo **địa lý thật**, mọi con số cần nguồn địa lý. IT-23 là sơ đồ **trừu tượng** của một website giả định (client, proxy, hai backend `127.0.0.1`): không có nơi chốn thật, nên mọi mặt đất sẽ là bịa; style cấm điều đó ("Nothing on the ground is invented"). Phải nạp ~150 MB ô địa hình và license bản đồ chỉ để vẽ một sơ đồ ba nút.
2. Phần "bản đồ" duy nhất đúng nghĩa là một **sơ đồ đường đi**, loại style đã dùng ở IT-01 (`transit-map`); `map-explainer` về ngữ pháp "dòng chảy hội tụ / đường sáng lên" cũng thành một bản transit-map 3D, trùng ý.
3. `pictogram-motion` chưa dùng ở IT-11…IT-24 (đã dùng: iso-infographic, blueprint, hologram-hud, microgame, whiteboard, transit-map, game-show, ascii-crt, living-screencast, telestrator, assembly-line-diagram, circuit-board, dark-keynote, oscilloscope-math; đang dựng ở tập kế bên: sketchnote, teardown, briefing-board; dự kiến IT-24 security-xray). Ngữ pháp của nó khớp nội dung: **một vật chủ chốt (cổng = proxy) làm pictogram bằng thanh tròn đầu, đĩa, nửa đĩa**; client là hình người không mặt; backend là hộp xếp thanh; "yêu cầu" là một viên thuốc (capsule) chạy giữa các pictogram. Lưới hình vuông bị cắt hàng và trượt ngang là chuyển cảnh tự nhiên cho "đổi nơi nhận request".
4. Không phụ thuộc dữ liệu ngoài, không license bản đồ; font OFL (Inter Tight, JetBrains Mono) đã dùng ở các tập SEC.

Lệch có chủ ý so với STYLE: không dùng "tiêu đề huge 150–330 px trên mọi thẻ" (khung đối xứng 720 px của series, chữ tiêu đề tối đa ~140 px); chỉ một ngôn ngữ (tiếng Việt, hàng chữ thứ hai bỏ); HUD chỉ là thanh vạch tiến độ (không chữ "07 / N", vì quy tắc không chip mã tập và không thêm chữ mới); 24 fps theo STYLE.

## 1. Ba cấu trúc ứng viên

A. **Catalogue**: chín thẻ độc lập, mỗi nhịp một thẻ, đổi màu theo chương. Đúng ngữ pháp style nhưng rời rạc: hệ thống "một request đi xuyên" bị cắt thành chín slide.
B. **Hành trình của một request**: một viên "request" duy nhất làm anh hùng, đi qua cùng một sân khấu client → cổng → A/B; mỗi nhịp là một lần nó đi qua cổng theo một cách khác (cắt tiền tố, thêm header, bị chặn bởi backend tắt). Sân khấu giữ vị trí, chỉ nền (lưới) và chữ đổi.
C. **Trước / sau**: nửa trái không có proxy (client tự chọn server), nửa phải có. Hay nhưng script không nói tới "không có proxy".

**Chọn B** (có mượn "một thẻ một ý" của A cho nhịp 3 và 5, vốn là khái niệm chứ không phải hành trình). Lý do: script là một mạch (ví dụ → định nghĩa → so sánh → cắt tiền tố → công dụng → IP gốc → giả mạo → hỏng); cùng một sân khấu giúp người xem nhận ra "ô giữa" ở mọi nhịp.

## 2. Logline và hình dáng

Logline: một viên request đi từ người dùng tới một cái cổng không tên, và cái cổng đó quyết định nó rơi vào server nào.
- Setup (nhịp 1): cả bản đồ hiện sẵn từ frame 0; ô giữa mang dấu "?".
- Biến chuyển (nhịp 2): dấu "?" bị thanh thành cổng, gắn nhãn REVERSE PROXY.
- Cao trào (nhịp 7): chuỗi địa chỉ nối thêm; phần giả viền cảnh báo, phần proxy thêm viền xanh. **Pen-change tương đương**: hue chuyển sang tím, màu nhấn "cảnh báo" chỉ xuất hiện ở nhịp này và nhịp 8.
- Kết (nhịp 8–9): backend B tắt (xám), 502; rồi sân khấu gọn lại client → cổng → backend, cổng sáng; thẻ outro.

## 3. Benchmark

- Học: ngữ pháp chuyển cảnh theo hàng của họ nhận diện thể thao phát sóng (hàng lưới trượt ngược chiều nhau, mỗi hàng trễ một nhịp), bộ pictogram hình học một độ dày nét (Otl Aicher 1972 làm gốc ngữ pháp), thanh vạch tiến độ làm HUD.
- Không lấy: pictogram, bảng màu, họa tiết, khẩu hiệu hay biểu trưng của bất kỳ sự kiện nào; không tên.
- Học thêm từ sơ đồ an toàn trên máy bay (thứ tự thị giác = thứ tự đọc: trên xuống dưới).

## 4. Danh sách cảnh (khung 1080×1920; tâm x=540; vùng chữ x 180–900, y 250–1470; phụ đề đáy ≤ 1440)

Thanh vạch tiến độ 9 vạch ở y 262–286 (cao = nhịp hiện tại). Cờ "Ví dụ giả định · minh hoạ, không phải production · Python 3.9.6" (hai dòng mono 30 px trong thẻ tối, y 304–396) hiện suốt phần ví dụ/demo: nhịp 1, 2, 3, 4, 6, 7, 8 (nhịp 3 bật sau QA lần 1); ẩn ở nhịp 5, 9 và thẻ outro (khái niệm chung; ghi trong storyboard).

| Nhịp | Giờ | Cảnh | Cỡ | Vì sao |
|---|---|---|---|---|
| 1 | 0–8,8 | Bản đồ đủ: người → ô "?" → hai hộp A, B; dưới mỗi hộp ba dòng request/đường dẫn | toàn | quy tắc 1: đủ thông tin từ frame đầu; A, B đối xứng quanh 540 |
| 2 | 9,1–16,5 | Dấu "?" thành cổng; REVERSE PROXY; ba bước sáng lần lượt | trung | định nghĩa; chữ lớn trước, sơ đồ nhỏ dưới |
| 3 | 16,8–24 | Hai bảng xếp dọc: FORWARD (cổng sát client, client chọn) / REVERSE (cổng sát server, backend mờ) | trung | so sánh; vị trí cổng là điều khác biệt |
| 4 | 24,3–32,1 | Hai viên request chạy hai đường, tiền tố bị gỡ tại cổng | toàn | cắt tiền tố là hành động nhìn thấy được |
| 5 | 32,4–40,3 | Lưới 2×2 bốn thẻ công dụng, sáng lần lượt | trung | một ý một thẻ |
| 6 | 40,5–47,9 | Cổng gắn thêm thẻ header vào viên request; thẻ backend liệt kê điều nó thấy | trung | chỉ ra "ai kết nối" và "IP gốc nằm đâu" |
| 7 | 48,2–55,9 | Thanh header: phần client gửi (viền cảnh báo) + phần cổng nối (viền xanh) | cận | đoạn quan trọng nhất; chữ lớn nhất của phim |
| 8 | 56,2–63,7 | B xám; mũi tên tới B dừng; 502 khổng lồ; thẻ "Theo mình" tách riêng | toàn | một lỗi nhìn thấy rõ; ý kiến không lẫn với sự thật |
| 9 | 64–68,5 | Gọn: người → cổng sáng → backend | trung | nhắc lại ô giữa |
| Outro | 69,1–73,4 | Thẻ tối, câu follow + nhãn "Giọng đọc tạo bằng TTS (AI)" | — | bắt buộc |

Camera (2D; style cấm camera 3D / DOF): (1) chuyển cảnh lưới theo hàng, hai chiều xen kẽ; (2) "đẩy" cổng khi nó được gọi tên (nhịp 2, 9: cổng phóng ×1,12 rồi về); (3) viên request đi theo đường cong (bám theo nhịp 4, 6); (4) cắt phần: nhịp 3 là split màn hình dọc theo hàng lưới; (5) thả cổng xuống sát tâm khi outro. Ghi chú: ≥ 4 chuyển động máy quay của DIRECTOR §8 được thực hiện bằng các phép trên trong phạm vi 2D phẳng của style.

## 5. Cue map (mốc hình lấy từ `timeline.json`; 96 BPM, lưới móc kép 0,156 s)

Mọi mốc hình gắn vào **từ được nói** (`words.json`), làm tròn về lưới 1/16, khớp ±0,1 s. Chuyển cảnh lưới đặt quanh khoảng lặng 0,3 s giữa hai nhịp (từ −0,05 s tới +0,65 s so với cuối nhịp trước). Chữ nằm yên ≥ 1,5 s sau khi hiện. Không có chữ gõ dở khi chuyển cảnh: chữ hiện nguyên khối hoặc từng dòng bật, không chạy trong lúc đang trượt.

## 6. Bảng âm thanh

| Đoạn | Nền | Foley | Nhạc |
|---|---|---|---|
| 1 | phòng rất khẽ | tick nhỏ khi bản đồ hiện sẵn (không: hook đã hiện), một "tách" ở "?" | thưa: kalimba + claves |
| chuyển cảnh | — | quét + tick theo từng hàng trượt | frame drum đập đúng nhịp đầu chuyển |
| 2–3 | | pop khi cổng hiện, "thunk" khi gán nhãn | + shaker, hang drum giai điệu |
| 4 | | viên chạy: swish, tiền tố gỡ: "tách" | + cajon, log drum bass |
| 5 | | mỗi thẻ sáng một chuông marimba | đầy nhất |
| 6–7 | | thẻ header dán: "click" | rút còn kalimba + frame drum; **KHOẢNG LẶNG 1** (47,75–48,15, trước "Nhưng") |
| 8 | | B tắt: nốt tụt + "thụp"; 502 một nốt trầm | trầm dần, ngắt cả nhạc ở 502 |
| 9–outro | | cổng sáng chuông | giải quyết trên Mi; **KHOẢNG LẶNG 2** (68,55–69,0) trước outro |

Nhạc: sample CC0 của thư viện (VCSL: frame drum, marimba…), ~14 dB dưới lời; xem `mix.py`. Loudnorm chạy một lần trong `build.sh` (TP −2,5).

## 7. Phụ đề

Nhãn dải đặc màu đậm nhất của chương, chữ kem Inter Tight 600 40 px, ≤ 2 dòng × 30 ký tự, căn giữa x=540, đáy ≤ y 1440, mỗi cụm ≥ 1,5 s; chữ số bằng chữ số (502). Không hiện phụ đề ở thẻ outro (câu đã nằm trên thẻ). Chữ gốc: cache, forward proxy, X-Forwarded-For (không chữ đọc theo phát âm).

## 8. So với DEMO của style (đọc `DEMO.md` sau khi treatment xong; khác ≥ 4/6 mục DIRECTOR §11)

| Mục | Demo (`Left Behind`, một ngày của chiếc ô, 1920×1080) | IT-23 | Khác? |
|---|---|---|---|
| Cấu trúc | một vật trong một ngày, 18 cảnh, đếm 313, thẻ-theo-chương | một "viên request" đi qua cùng một sân khấu client → cổng → A/B, 9 nhịp theo lời; nhịp 3 và 5 là thẻ khái niệm | khác |
| Mở đầu | mưa, cái ô bật mở trên nhịp đầu | bản đồ đủ thông tin từ frame 0 (luật hook), ô "?" chưa tên | khác |
| Khoảnh khắc đặc trưng | "bức tường thành họa tiết" (313 ô mở cùng lúc) | "?" thành cổng; hai chip địa chỉ viền cảnh báo / viền xanh; 502 khổng lồ | khác |
| Camera | kéo ra 4,2×, theo đường ray, chia màn dọc đường lưới | chuyển cảnh lưới theo hàng, "đẩy" cổng khi nhắc tên, theo viên request (2D cố định, không kéo xa) | gần (cùng ngữ pháp lưới của style, không có zoom lớn) |
| Nhạc | 120 BPM Rê thứ → Fa, kick điện tử, vibraphone, bass điện, kèn | 96 BPM Mi thứ, toàn bộ nhạc cụ gõ tay/gảy (frame drum, cajon, claves, log drum, kalimba, marimba, hang); không kick điện tử; ngắt hẳn nhạc ở 502 | khác |
| Kết | phim lặp khung đầu (sáng hôm sau, ô khô) + thẻ cuối | tóm lược rồi khoảng lặng thật, thẻ follow + nhãn TTS | khác |

5/6 mục khác (camera gần demo vì style cấm camera 3D/DOF).

## 9. Chốt sau dựng

- Phụ đề: Inter Tight 600 40 px kem trên dải màu t0 của chương, căn x=540; cụm ngắn nhất 1,5 s (`prepare.py` kiểm); outro chỉ vào `.srt` (câu đã nằm trên thẻ).
- Chữ mới so với script: chỉ chữ cái A/B trên hộp và dấu "?" (xem storyboard).
- Khoảng lặng: 47,5–48,22 s (trước "Nhưng", chỉ còn lời) và hết nhịp 9–đầu outro; nhạc tắt hẳn từ khi 502 hiện tới "Theo mình".
