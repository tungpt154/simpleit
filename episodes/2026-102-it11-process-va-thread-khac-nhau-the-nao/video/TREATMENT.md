# IT-11 · Process và Thread khác nhau thế nào? — Treatment (iso-infographic)

Style: **Isometric Infographic** (Lemo-Opuscar `iso-infographic`), khổ dọc 1080×1920, **24 fps** (chuẩn thư viện cho Lemo; chưa xác nhận trên nền tảng thật). Lời đọc Hải Đăng (`assets/audio/vo.vi/`, 76,54 s gồm outro) không render lại; mốc từ lấy từ `words.json` qua `tools/prepare.py`.

## 0. Vì sao giữ iso-infographic

- Nội dung là "bên trong một hệ thống": process, thread, vùng nhớ, tín hiệu lỗi. Đây đúng là việc cutaway/diorama làm tốt (mở vỏ ra thấy ruột, mỗi vai một màu, số cộng được bằng icon).
- Các tập láng giềng đang dùng: dark-keynote, living-screencast, game-show, telestrator, assembly-line-diagram, circuit-board, briefing-board, security-xray, precise-mechanism (IT-15), microgame (IT-16). Iso-infographic không trùng tập nào trong số đó.
- Dọc 1080×1920 hợp với iso: hình thoi của một board cao hơn rộng, và các board xếp chồng theo trục dọc (tầng) rất tự nhiên. Code đọc được: cửa sổ code là bảng phẳng trong lớp infographic (màn hình), mono 32 px, ≤ 36 ký tự/dòng, không phải chữ iso.
- Điều chỉnh so với STYLE.md: (a) ngôn ngữ trên hình là tiếng Việt, một dòng thay cho cặp Hán–Anh của demo; (b) code dùng JetBrains Mono (SIL OFL) vì STYLE.md chỉ nêu một sans cho nhãn; (c) phụ đề là thẻ "nhãn bản đồ" đặt giữa x=540 chứ không ở giữa-đáy kiểu 16:9.

## 1. Ba cấu trúc ứng viên

1. **Hai board đối chiếu (trước/sau).** Một board "Process" (xanh dương) và một board "Thread" (vàng mù tạt), lần lượt rồi đặt cạnh nhau. Gọn, nhưng dọc chỉ có chỗ cho hai khối nhỏ, nhãn bị ép nhỏ; hook (số 51) không có chỗ sống.
2. **Một chuyến leo cầu thang số: con số theo dõi.** Con số "50" ở hook đi xuyên suốt như đối tượng được theo dõi (vòng "bạn ở đây"), mỗi nhịp là một cái nhìn mới vào chính nó. Hấp dẫn, nhưng nhịp 2–4 (định nghĩa process, fork, thread) không có con số để theo; ép vào thì giả.
3. **Giếng tầng: câu hỏi ở trên, bảy tầng trả lời đi xuống, rồi kéo ra thành bảng chú giải (CHỌN).** Hook là một infographic hoàn chỉnh (bảng đếm + hai thread + hai ô kết quả 52/51). Sau đó mỗi nhịp là một board nổi riêng, trượt vào từ dưới lên như đi xuống một tầng nữa của giếng (cuộn dọc có thị sai, nền chấm iso). Tầng cuối kéo ra thành chú giải hai khối. Hook được "trả lời" ở tầng 6 bằng cách dựng lại đúng bảng đếm ấy (đóng vòng).

**Chọn #3.** Lý do: hợp trục dọc; mỗi nhịp có một board riêng với vai trò màu cố định nên nhìn thumbnail cũng đọc được; hook và nhịp 6 đóng vòng; tận dụng được ba "native move": cutaway (mở process), focus + context (stack/thanh ghi riêng, process hợp hơn), scale reveal (chú giải cuối).

## 2. Logline và vòng cung

Hai thread cùng cộng 1 vào một biến đếm, và số 51 xuất hiện thay vì 52: để hiểu vì sao, ta mở từng tầng của một process rồi nhìn thread chung nhà.

- **Mở:** câu hỏi (bảng đếm 50, hai thread, kỳ vọng 52 / có thể ra 51). **Giữa:** process (bộ nhớ riêng) → fork (hai vùng riêng) → thread (chung data+heap, riêng stack+thanh ghi) → thử bằng Python. **Ngoặt:** race condition, đúng bảng đếm đầu phim (cả hai thread cùng đọc 50, cùng ghi 51). **Hệ quả:** lỗi bộ nhớ trong thread kéo cả process, process cách ly. **Kết:** chú giải hai khối, rồi thẻ outro.

Màu theo nghĩa (không dùng một màu cho hai nghĩa): **xanh dương = process**, **vàng mù tạt = thread**, **xanh lá = bộ nhớ** (vùng địa chỉ, data, heap, biến đếm), **tím nhạt = riêng của từng thread** (stack, thanh ghi), **đỏ = chỉ lỗi** (race, SIGSEGV), đá/kem = trung tính. Nền kem; mực 2 px cho đường dẫn, nhãn, vòng, nét cắt.

## 3. Benchmark

- *Kurzgesagt* (explainer vòng cung hỏi → đáp): học nhịp "một hình ẩn dụ mỗi bước", đổi tỉ lệ khi con số quá lớn; không lấy nhân vật, bảng màu, nhạc.
- *Monument Valley* (isometric phẳng, ba tông mỗi mặt, camera không phá phép chiếu): học độ phẳng và độ sạch của khối; không lấy kiến trúc, nhân vật.
- *Isotype* (Neurath/Arntz): icon lặp thay số; ở đây dùng cho các chip "+1" và bảng đếm cộng được.

## 4. Danh sách cảnh (shot list)

Toạ độ trục dọc: tâm bố cục x=540; cụm chính trong x=180–900; chữ ≥ 30 px; thẻ phụ đề y 1295–1437; nội dung ≤ y 1280.

| # | Giây | Khung | Máy | Vì sao |
|---|---:|---|---|---|
| 1 | 0–8,3 | Toàn cảnh board bảng đếm, hai thread hai bên, hai thẻ kết quả bên dưới | Khoá, đẩy vào 3 % | Mở đủ thông tin; đẩy rất nhẹ để có sống |
| 2 | 8,3–13,4 | Trung cảnh: tệp chương trình → một process (tầng 2) | Trượt vào từ dưới (cuộn dọc), đẩy vào khi cutaway mở | Nhấn "bên trong" |
| 3 | 13,4–22,1 | Trung cảnh: một process tách đôi cha/con, ô shared memory phía dưới | Khoá, rồi kéo ra nhẹ khi shared memory sáng | Hai vùng riêng thấy cùng lúc |
| 4 | 22,1–31,3 | Trung cảnh cao: process lớn mở mái, hai thread bên trong | Đẩy vào 6 % khi stack và thanh ghi sáng (focus + context) | Thấy chung và riêng |
| 5 | 31,3–40,4 | Cận (khung code) + diorama hai process nhỏ bên dưới | Khoá; code cuộn như terminal | Chữ code đọc được |
| 6 | 40,4–52,3 | Trở lại board bảng đếm, thẻ 50/51 trên từng thread | Khoá (không có khung tròn "khung trong khung" ở bản dựng; cờ "Ví dụ minh hoạ theo OSTEP" giữ suốt nhịp) | Đóng vòng với hook |
| 7 | 52,3–62,3 | Hai nửa dọc: process có hai thread (trên) / hai process riêng (dưới) | Khoá; mờ màu cả khối khi bị kết thúc | Đối chiếu lỗi lan / không lan |
| 8 | 62,3–73,7 | Hai khối chú giải | Kéo ra nhanh (scale reveal) | Kết bằng chú giải |
| 9 | 73,7–76,5 | Thẻ outro trên board nhỏ | Khoá | Câu cố định |

Camera dùng: cuộn dọc giữa các tầng, đẩy vào (nhịp 2, 4), kéo ra nhanh (nhịp 8), cuộn code (nhịp 5), khoá khi vật tích tụ (nhịp 1, 6).

## 5. Beat sheet (giây; mốc từ `timeline.json`)

| Giây | Hình |
|---:|---|
| 0,00 | Frame đầu đủ: board, khối "counter = 50", Thread A và B hai bên (nhãn "+1"), hai thẻ "Kỳ vọng: 52" / "Có thể ra: 51", cờ "Ví dụ minh hoạ theo OSTEP" |
| 0,46–1,6 | Hai chip "+1" rơi từ thread xuống khối (nhún khi chạm) |
| 2,62 | Thẻ "Kỳ vọng: 52" sáng (vòng) |
| 4,0–4,5 | Khối lật 50 → 51, đỏ; thẻ "Có thể ra: 51" sáng |
| 5,5–7,9 | Vòng nét đứt dẹt quanh khối (câu hỏi, chừa khe cho que nối), khung xanh quanh rìa board (process, dừng trước hai thread), rồi vòng quanh từng thread (chừa khe ở que nhãn); whip xuống tầng 2 |
| 8,4–13,3 | Tệp chương trình → mũi tên → process; mái trượt ra (cutaway), ô nhớ xanh lá nhô lên, viền địa chỉ nét đứt, nhãn |
| 13,4–22,1 | Process tách đôi (fork), hai vùng nhớ; ghi vào bên cha, bên con không đổi; ô shared memory bắc cầu sáng ở câu cuối |
| 22,1–31,3 | Mái trượt ra; hai thread nhảy vào; ô data+heap chung sáng; mọi thứ ngả xám trừ tím (stack, thanh ghi) |
| 31,3–40,4 | Cửa sổ code, nhấn t.start() rồi p.start(); output hiện; hai process nhỏ minh hoạ |
| 40,4–52,3 | Bảng đếm dựng lại: hai thread cùng đọc 50, cùng ghi 51; nhãn "race condition" đỏ; "ví dụ: 51, không phải 52" |
| 52,3–62,3 | Tia lỗi (SIGSEGV) trong thread; cả khối process tắt; hai process riêng: một khối đỏ, khối kia vẫn sáng |
| 62,3–73,7 | Hai khối; process hợp hơn (focus); kéo ra; hai dòng chú giải |
| 73,7–77,5 | Thẻ outro; nhãn "Giọng đọc tạo bằng TTS (AI)" |

## 6. Cue map và nhịp

Không có lưới nhạc cố định theo nhịp; phim bám lời đọc (hits ở `timeline.json`). Nhạc: ~92 BPM (nhịp 0,652 s), khoảng 4 hợp âm lặp (Dm9 – Bb – F – C), vào từ nhịp 2. Mỗi hit hình có một tiếng: icon/chip rơi = kalimba; nhún khi chạm = marimba/gỗ; whip tầng = quét hơi + nốt bass dài. Hai khoảng lặng thật (nhạc và foley về số 0, chỉ còn lời): trước "ra 51" (3,75–4,0) và trước câu "Đó là race condition" (49,1–49,4). Tiếng đầu tiên sau lặng: nốt kalimba cao + va chạm (51 đỏ).

## 7. Bảng âm thanh

| Đoạn | Ambience | Foley chính | Nhạc |
|---|---|---|---|
| 1 hook | quạt phòng máy rất nhẹ | chip rơi, khối nhún, lật số | chỉ kalimba thưa |
| 2–4 | như trên | mái trượt (giấy/gỗ), ô nhớ nhô lên (thud mềm), tách đôi (xé giấy mềm) | thêm bass và shaker |
| 5 | như trên | gõ phím nhẹ cho từng dòng nhấn | rút còn bass |
| 6 | như trên | hai chip đọc/ghi, tiếng đập "đụng" | lặng thật, rồi kalimba cao |
| 7 | rút còn ù thấp | tia lỗi (rè ngắn), khối tắt (low-pass đóng) | bass dừng ở câu kết thúc process |
| 8–9 | quạt trở lại | nốt cho mỗi khối chú giải | giai điệu chính một lần rồi dừng |

## 8. Phụ đề và tiêu đề

Phụ đề là thẻ nhãn bản đồ: giấy kem, viền mực 2 px (vẽ trước, chữ lau vào sau), một khối iso nhỏ làm chú giải nằm giữa mép trên thẻ, Jost 42 px, tối đa 2 dòng × 30 ký tự, giữ ≥ 1,5 s (mục tiêu 1,8 s), số bằng chữ số. Tiêu đề từng tầng: Jost 600 chữ hoa, giãn chữ ~0,12 em, quầng 7 px màu nền. Nhãn nhỏ nhất 30 px. Không chip mã tập.

## 9. So với demo "From Bean to Cup" (kiểm sau khi đọc DEMO.md)

Xem mục cuối tệp này.

### So với DEMO.md (đọc sau treatment)

| Mục | Demo "From Bean to Cup" | IT-11 | Khác? |
|---|---|---|---|
| Cấu trúc | một board, một cú máy theo tuyến Z, một vật được theo dõi | chuỗi board nổi riêng xếp thành giếng tầng, mỗi nhịp một board, đóng vòng bằng bảng đếm | khác |
| Mở đầu | cận cảnh bàn tay nhận hạt, nhãn 0 km | infographic hoàn chỉnh: bảng đếm 50, hai thread, hai thẻ 52/51, cờ OSTEP | khác |
| Cú máy đặc trưng | lặn qua ba lớp cutaway lồng nhau, im lặng, bật ra ×470 | lật số 50 → 51 (lỗi cập nhật mất) và dựng lại đúng bảng đó ở nhịp 6; tách đôi fork | khác |
| Đường máy | zoom log liên tục, theo tuyến | khoá khung; cuộn dọc giữa tầng; đẩy nhẹ; cuộn dòng code | khác |
| Nhạc | acoustic world groove ~100 BPM, guitar nylon D–A–Bm–G, cajon, conga | kalimba + bass điện + marimba + hi-hat tổng hợp, ~92 BPM, Dm9–Bb–F–C | khác (có chung kalimba) |
| Kết | echo cận cảnh, kéo ra toàn board, thẻ cuối ở góc | hai khối chú giải, thẻ outro cố định | khác |

6/6 mục khác (nhạc chỉ chung một nhạc cụ). Thay đổi so với treatment ban đầu: nhịp 6 không có khung trong khung hình tròn (thay bằng thẻ "50"/"51" gắn trên từng thread); nhịp 5 là cuộn code 10 dòng; nhịp 8 là hai board xếp dọc chứ không kéo ra nhanh; hai khoảng lặng thật ở 3,72–4,02 s và 49,1–49,4 s (nhạc và foley về 0, còn nền phòng rất nhỏ và lời đọc; vì lời vẫn chạy nên đây là lặng của nhạc/foley, không phải lặng tuyệt đối của cả mix).
