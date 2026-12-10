# TREATMENT — IT-15 "Deadlock xảy ra khi nào?" (Lemo-Opuscar · iso-infographic · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` của style. Lời đọc: Hải Đăng (VieNeu, `vo.json` 79,62 s kể cả outro (2026-12-08, đổi cách đọc mutual exclusion; trước 79,94 s)). Phim = 79,94 s + 1,2 s giữ khung cuối = 80,82 s.

## Chọn style (và vì sao không dùng `precise-mechanism`)
Tập giao cho `precise-mechanism`. Đã đọc STYLE.md và **đổi sang `iso-infographic`**, lý do:
1. `precise-mechanism` là 3D WebGL (bánh răng thân khai thật, pass viền theo pháp tuyến + độ sâu, mặt cắt gạch chéo trong không gian thế giới). Thư mục `styles/precise-mechanism/` trong thư viện **chỉ có DEMO.md/STYLE.md, không có `demo/` (gears.js, film.js, film-outline.js)**: toàn bộ engine phải viết lại từ đầu, rủi ro cao và khó kiểm chữ/mã Python đọc được trên khổ dọc.
2. Nội dung tập là **đồ thị chờ khoá** (hai luồng, hai khoá, vòng tròn chờ) + bốn điều kiện + một đoạn code ngắn. Đó là sơ đồ hệ thống, không phải một cơ cấu quay. `iso-infographic` có sẵn đúng ngữ pháp: đường chỉ dẫn vẽ trước vật thể, tracking ring, focus + context (xám đi mọi thứ trừ thứ đang nói), Isotype, bảng nổi có phần tầng. Engine 2D Canvas `demo/engine.js` có sẵn (đã chỉnh dọc ở ALG-17, chép nguyên).
3. Không trùng láng giềng: SWE-05 assembly-line-diagram, SWE-06 circuit-board, SWE-04 living-screencast, SWE-02 telestrator, SEC-04 briefing-board, SEC-07 security-xray. Iso-infographic chỉ dùng ở ALG-17 (cách 20 tập).
4. Hai chỗ chỉnh (không đụng STYLE.md): khổ dọc 1080×1920, 24 fps; font Be Vietnam Pro + JetBrains Mono (Jost thiếu tiếng Việt). Phụ đề là thẻ "nhãn bản đồ" ở giữa đáy (đúng STYLE §4, canh giữa x=540).

## Ba cấu trúc ứng viên
1. **Một hành trình theo tuyến**: máy chạy theo một luồng qua hai khoá, từng trạm một. Ưu: đúng "route". Nhược: deadlock là quan hệ giữa **hai** luồng; đi theo một luồng thì người xem không thấy vòng tròn. Loại.
2. **Hai bảng so sánh lỗi và sửa** (switch boards): bảng bên trái thứ tự ngược, bảng bên phải thứ tự đúng. Ưu: so sánh trực tiếp. Nhược: khổ dọc chỉ cho mỗi bảng ~½ chiều cao, nhãn co dưới 30 px; hai bảng đứng cạnh nhau làm mất cảm giác "vòng tròn" của đồ thị. Loại.
3. **Một bảng, một vòng, rồi mở vòng (CHỌN)**. Một bảng nổi hình thoi: bốn nút ở bốn đỉnh (Khoá 1 trên, Luồng A trái, Luồng B phải, Khoá 2 dưới); bốn cạnh nối thành **một vòng khép kín** trên mặt bảng: cạnh liền = "giữ", cạnh đứt = "chờ". Vòng đó chính là hình của deadlock và cũng chính là bốn điều kiện (khoá, vừa giữ vừa chờ, không giật được, vòng tròn). Bảng rời đi để nhường cho thẻ code và kết quả (bảng trượt lên), rồi **trở lại đúng bảng cũ**: cạnh "giữ" của B biến mất, hai luồng xếp hàng lấy khoá 1 trước khoá 2, vòng bị mở. Bookend: bảng mở đầu = bảng kết, vòng khép → vòng hở.

**Chọn #3** vì: hình học trả lời câu hỏi (vòng khép = deadlock; thiếu một cạnh = hết); khung dọc đủ chỗ cho bảng ở nửa trên và thẻ chữ/ code ở nửa dưới; mọi con số/chuỗi trên hình lấy từ code chạy được.

Mở đầu/kết không theo hướng quen của style (route chạy một lần xong): mở bằng **bảng đã hoàn chỉnh** (bốn nút + hai cạnh "giữ" đã nằm đó), hai cạnh "chờ" vẽ nối thành vòng ngay trong 3,5 s đầu; kết bằng **bảng với vòng hở** (mint, hai dấu tick) + câu chốt + thẻ outro, không kéo ra toàn cảnh.

## Logline và vòng cung
Hai luồng, hai khoá, mỗi luồng giữ một khoá và chờ khoá kia: cạnh nối thành vòng; thiếu một cạnh của vòng thì không còn deadlock.
- Setup (0–11,3 s): hook (vòng khép dần), A/B giữ-chờ, từ "deadlock" vòng chuyển san hô.
- Giải thích (11,3–34,7 s): bốn điều kiện, mỗi cái gắn với một phần của bảng; thiếu một thì vòng đứt.
- Bước ngoặt (35–54,8 s): bảng trượt đi nhường code (khoá chờ có timeout, `sleep` ép xen kẽ) và kết quả log thật (hết giờ); timeout không sửa deadlock.
- Kết (54,8–81 s): bảng trở lại; B lấy khoá 1 trước, vòng hở; "chỉ là quy ước"; câu chốt; outro.

## Màu: mỗi hue một nghĩa
Giấy xám ấm; ink `#2B2D33`. **Xanh dương = Luồng A**, **hổ phách = Luồng B** (mỗi luồng một hue, chỉ dùng cho luồng và hàng/cạnh thuộc luồng đó khi nhấn). Khoá = khối đá xám (nhận biết bằng quai khoá + số). **San hô = deadlock** (vòng khép, từ "Deadlock"), không dùng cho gì khác. **Bạc hà = đã sửa / lấy được** (vòng hở, tick, thứ tự đúng). Cờ "Ví dụ giả định" = thẻ giấy viền đứt ink (không màu, đúng "pale plate với viền đứt"): không chiếm hue nào.

## Benchmark
- Học: sơ đồ phân bổ tài nguyên (resource-allocation graph) trong giáo trình hệ điều hành: đồ thị hai loại cạnh, vòng = deadlock. Học cách để **hình học** nói thay lời. Không lấy: ký hiệu hay hình của sách nào.
- Học: Monument Valley (khối phẳng ba sắc độ, máy chỉ trượt/đổi tỉ lệ), Kurzgesagt (mỗi bước một ẩn dụ hình, không thêm chữ). Không lấy: nhân vật, màu, nhạc.

## Danh sách cảnh (mốc từ `timeline.json`)
| # | Khoảng (s) | Cảnh | Khung / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–3,82 | HOOK: tiêu đề 2 dòng, cờ "Ví dụ giả định", bảng với 4 nút có nhãn, hai cạnh "giữ"; hai cạnh "chờ" vẽ nối vòng ở "chờ nhau" (1,56) | Toàn cảnh, đẩy rất nhẹ (×1,03) | Mọi chữ hiện trọn từ khung 0 (quy tắc 1); vòng khép dần = câu hỏi |
| 2 | 3,82–11,32 | Cùng bảng. Máy lướt dọc vòng: A→chờ Khoá 2→B→chờ Khoá 1→A; hai dòng "A giữ khoá 1, chờ khoá 2" / "B giữ khoá 2, chờ khoá 1" hiện đúng lúc; ở "deadlock" vòng đổi san hô, nhãn "Deadlock" giữa bảng | Truck nhẹ theo từng nút (follow route) | Ngữ pháp "route vẽ trước vật thể": đường chỉ dẫn chạy trước, nhãn theo sau |
| 3 | 11,32–19,70 | Bảng kéo lùi và dịch lên (tâm 800→640); dưới bảng thẻ "Cần đủ 4 điều kiện", dòng nguồn "Coffman và cộng sự (1971), qua OSTEP", 4 ô trống hiện dần | Pan lên + pull-back (k 38→34) | Chừa nửa dưới cho danh sách; nguồn hiện đúng khi lời nhắc tên |
| 4 | 19,70–32,32 | Bốn hàng lần lượt sáng, mỗi hàng kéo một phần bảng vào focus: (1) hai khoá, (2) hai luồng và cạnh giữ+chờ, (3) hai cạnh "giữ", (4) cả vòng | Khoá cố định, tracking ring nhảy giữa các phần | Mỗi điều kiện có đúng một chỗ trên bảng |
| 5 | 32,32–35,02 | Hàng 4 tắt, cạnh "chờ" của A đứt, vòng chuyển từ san hô sang xám; header "Thiếu 1 điều kiện, không deadlock" | Khoá cố định | Một cạnh mất là hết vòng |
| 6 | 35,02–48,12 | Bảng trượt lên khỏi khung; thẻ code (6 dòng, `(rút gọn)`), highlight `acquire(timeout=TIMEOUT)` rồi `time.sleep(0.1)`; hai hàng tuyến "Luồng A → Khoá 1 → Khoá 2", "Luồng B → Khoá 2 → Khoá 1" | Tilt xuống qua tầng (bảng mới trượt lên từ dưới) | Chuyển từ khái niệm sang thực nghiệm bằng chuyển động của bảng |
| 7 | 48,12–54,82 | Thẻ log thật (đúng chuỗi của `deadlock_demo.py buggy`), tấm chú thích "HẾT GIỜ (do timeout của ví dụ)", dòng "Timeout không sửa deadlock" + "chỉ giúp thoát khỏi chờ vô hạn" | Khoá cố định, giữ ≥ 1,8 s mỗi tấm | Log thật không dấu, chú thích riêng, không sửa log |
| 8 | 54,82–63,60 | Bảng trở lại. Cạnh "giữ" của B (B–Khoá 2) rút đi; B xếp hàng ở Khoá 1; vòng hở (mint); dưới bảng: "Sửa: A và B đều lấy khoá 1 rồi khoá 2", diff `(lock_2, lock_1)` → `(lock_1, lock_2)`, log thật bản sửa; hai tick trên A và B | Đẩy vào nhẹ rồi giữ | Bookend: bảng đầu phim, vòng đã hở |
| 9 | 63,60–72,54 | Thẻ bốn điều kiện trở lại: hàng 4 tắt ("Phá circular wait"), rồi header "Thứ tự khoá chỉ là quy ước"; cạnh "chờ" cũ nhấp nháy san hô đứt nét (ai lờ thì vẫn có thể) | Pull-back chậm | Hedge của script thành hình |
| 10 | 72,54–77,14 | "Đủ 4 điều kiện mới deadlock", "Phá 1 điều kiện: tránh được", "Nguồn: OSTEP, chương 32" | Tĩnh | Câu chốt |
| 11 | 77,14–81,14 | Thẻ outro + "Giọng đọc tạo bằng TTS (AI)"; cờ giả định lui đi; hai khoá xếp cạnh nhau | Tĩnh | Cố định theo series |

Máy dùng 5 kiểu: đẩy nhẹ (1), truck theo vòng (2), pan + pull-back (3), tilt xuống qua bảng (6, 7, trở lại 8), pull-back chậm (9). Chủ thể (bảng) ≥ 1/3 chiều cao khung ở 1, 2, 8.

## Nhịp theo từng giây (mốc Whisper, xem `tools/prepare.py`)
Hook: cạnh chờ A→Khoá 2 vẽ 1,56–2,3 s, B→Khoá 1 2,3–3,0 s. Nhịp 2: cạnh được máy "lướt" qua theo `giữ khoá 1` 4,4 · `chờ khoá 2` 5,0 · `B giữ khoá 2` 6,3 · `chờ khoá 1` 7,1 · `Không ai nhả khoá` 8,0 · `deadlock` 10,5 (vòng san hô, tiếng glock). Nhịp 3: `Coffman` 13,8 hiện dòng nguồn; `4 điều kiện` 18,4 ô trống đủ 4. Nhịp 4: 19,76 / 23,1 / 25,9 / 29,1 là bốn hàng. Nhịp 5: `deadlock không thể xảy ra` 33,5: vòng xám. Nhịp 6: `time out 1 giây` 37,9; `A lấy` 39,5; `B lấy` 41,0; `sleep` 43,1. Nhịp 7: `hết giờ` 49,3; `Timeout không sửa` 51,2. Nhịp 8: `B cũng lấy khoá một trước` 55,5; `vòng tròn chờ biến mất` 60,1; `cả hai lấy được` 61,9. Nhịp 9: `quy ước` 69,8. Nhịp 10: `tránh được` 76,1.

## Cue map (nhạc)
Tempo 88 BPM (nhịp 0,682 s), Rê thứ → Si♭ → Fa → La (căng, vòng khép), đổi sang Đô trưởng ở bảng sửa (nhịp 8) rồi Rê trưởng ở câu chốt. Khí cụ (sample CC0 của thư viện): kalimba (nốt nút/cạnh), marimba (tick từng cạnh vẽ, hàng điều kiện), glockenspiel (mốc: vòng khép "deadlock", vòng hở), pizzicato cello (nền), vibraphone kéo dây (đoạn code/kết quả), harp (chốt). Tick cạnh vẽ ở 1/8 trong hook. Ba lặng thật (nhạc + foley = 0) ở ba khoảng lời đọc nghỉ: 32,02–32,32 (trước "Thiếu một điều kiện"), 47,82–48,12 (trước kết quả log), 54,52–54,82 (trước bảng sửa). Âm đầu tiên sau lặng là âm quan trọng nhất của đoạn.

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1–2 | phòng khô nhỏ | tick marimba mỗi đoạn cạnh vẽ; "land" nhẹ khi nút hiện; glock khi vòng đổi san hô | kalimba thưa → đầy, Rê thứ |
| 3–5 | như trên | plink mỗi hàng; tick khi tracking ring nhảy; "pop" khi cạnh đứt | marimba, Si♭–Fa |
| 6–7 | như trên | click gõ từng dòng code; plink khi highlight; thud khi tấm chú thích hạ xuống | vibraphone kéo dây, bỏ bass |
| 8 | như trên | whoosh bảng trở lại; land khi B vào hàng; glock + tick hai dấu tick | Đô trưởng, harp |
| 9–10 | như trên | pop khi hàng tắt | kalimba, Rê trưởng |
| 11 | như trên | glock chốt | harp + vibraphone, cello pizz thấp |

## Phụ đề và chữ
Phụ đề burned-in: thẻ giấy bo góc, viền ink, đáy dày, canh giữa x=540, đáy ≤ y 1436, 40 px, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,4 s; số bằng chữ số. Nhãn ≥ 30 px, code 30 px (dòng dài nhất 39 ký tự = 702 px, vừa khung 720; thụt lề đổi 4 → 2 ô/bậc và ghi "(rút gọn)").
Không chip mã tập.

## So với DEMO.md của style
Đọc DEMO.md SAU khi treatment xong. Demo "From Bean to Cup": một hành trình Z qua tấm bảng vuông, mở bằng cận cảnh bàn tay, một vật theo dõi, dìm qua ba lớp cutaway, im lặng + snap-out ×470, kết bằng echo cận cảnh rồi pull-back. So 6 mục:
1. Cấu trúc: demo = một chuyến đi một-take; tập này = một vòng khép trên một bảng, rời bảng sang thẻ code rồi trở lại bảng với vòng hở. **Khác.**
2. Mở đầu: demo = cận cảnh tay k≈600; tập này = bảng đã hoàn chỉnh, đủ chữ từ khung 0. **Khác.**
3. Cảnh đặc trưng: demo = dìm qua cutaway lồng nhau; tập này = vòng đổi san hô khi "deadlock" và vòng mở sang mint. **Khác.**
4. Đường máy: demo = log zoom 3,75 → 8000; tập này = đẩy nhẹ, truck theo vòng, pan + pull-back, tilt xuống qua bảng, không zoom cực đoan. **Khác.**
5. Hình nhạc: demo = kalimba/marimba 96 BPM Sol trưởng, ba lặng; tập này = 88 BPM Rê thứ → Đô → Rê trưởng, ba lặng ở khoảng nghỉ lời đọc. **Gần giống một phần** (cùng họ nhạc cụ do STYLE §7).
6. Kết: demo = echo cận cảnh cùng khung rồi pull-back toàn bảng; tập này = bảng vòng hở + câu chốt + thẻ outro, không kéo toàn cảnh. **Khác.**
→ 5/6 khác (≥ 4/6). Dùng lại từ demo: engine.js (chép nguyên), pin/tracking ring/focus+context, thẻ phụ đề dạng nhãn bản đồ.
