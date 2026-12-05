# TREATMENT — SYS-01 "Khi nào KHÔNG nên dùng Microservices?" · style Rhythm Game Show (`game-show`)

- **Khung:** 1080×1920, 24 fps (STYLE.md không đặt fps khác ⇒ mặc định 24; ngoại lệ Lemo đã ghi ở `docs/04`). Trục x=540 (CLAUDE.md luật 10). Chữ nằm trong x=180–900, y=250–1470; phụ đề đáy ≤ 1440. Nền (sọc, chấm, tia) tràn kín khung: là nền, không phải chữ.
- **Nội dung cố định:** `script.vi.md` v2 (fact-check passed), lời đọc `assets/audio/vo.vi/` (Hải Đăng), mốc thời gian `vo.json` + `words.json`. Phim không thêm khẳng định nào; mọi chữ trên hình nằm trong cột On-screen của script, trừ vài nhãn trung tính ghi riêng ở bảng "Chữ trên màn hình" (`storyboard.md`).
- **Quy tắc người dùng:** hook hiện đủ thông tin từ frame 0 (nhãn "Ví dụ giả định" + 12 service + "Lỗi ở đâu?" đều trọn khung); không chip mã tập; số bằng chữ số.
- **Quy tắc nội dung từ fact-check:** mọi phán quyết là ý của người viết ⇒ từ phán quyết luôn có dấu "Ý MÌNH" (hoặc "Ý KIẾN" ở vòng 3, vì đó là lời khuyên của Fowler, đúng cột On-screen) và nhãn "Phán quyết: ý mình" xuất hiện từ nhịp 3. Không tên công ty trong lời. Nguồn nhỏ "Nguồn: Azure Architecture Center".

## 1. Ba cấu trúc ứng viên

1. **Quiz bốn vòng tuần tự (cấu trúc quen của style).** Thẻ vòng → chơi → từ phán quyết → vòng sau, cuối cùng là bảng điểm. Dễ làm, đúng lời đọc, nhưng đều đều: bốn vòng cùng một nhịp, không có bước ngoặt, mở bằng màn dẫn chương trình như mọi game show.
2. **Một ván bập bênh (một vòng dài).** Một cây bập bênh, Monolith bên trái, Microservices bên phải; mỗi lý do rơi một "quả cân" lên đĩa, tốc độ rơi tăng dần từ nốt đen sang móc kép. Nhẹ và đẹp, nhưng phán quyết "Chưa nên / Nên cân nhắc" không tách được từng tình huống, và cân nghiêng ngầm khẳng định một đáp án chung (trái tinh thần "ý mình").
3. **Hỗn loạn rồi trật tự: "12 ô nhốn nháo → bốn vòng → một tấm phiếu".** Hook là một sân khấu hỗn loạn (12 ô service nối dây, dấu "?" nhấp nháy) mà chương trình sẽ "chấm điểm". Phim đi qua bốn vòng, mỗi vòng có **một động từ lặp được trên nhịp** (đỡ, đẩy, nở, đồng bộ) và kết bằng từ phán quyết. Thẻ vòng nhỏ lại thành ô trên **bảng phiếu** chạy dọc đầu khung (kiểu Remix board). Bước ngoặt là vòng 4: lần đầu tiên "Nên cân nhắc!" xanh thay cho "Chưa nên!" hồng; vòng thưởng "Chưa chắc?" chuyển sang nhịp chậm (half-time); kết bằng tấm màn hạ xuống từng ô nhịp.

**Chọn #3.** Giữ được ba điều game show cần (thẻ vòng, động từ lặp, từ phán quyết) mà vẫn có bước ngoặt (vòng 4), một nhịp thở (vòng thưởng nhịp chậm) và một đoạn im lặng thật trước câu chốt. Hook là hình của tình huống giả định, không phải màn chào. Khung dọc dùng tốt "sân khấu hai nửa" (trên/dưới) ở vòng 2 và trục thẳng đứng cho bảng phiếu.

## 2. Logline và mạch

**Logline:** Một sân khấu 12 ô dây nhợ rối bời được đưa vào chương trình chấm điểm; qua bốn vòng và một vòng thưởng, hai thí sinh đồ chơi "Monolith" và "Microservices" cho thấy: đúng chỗ thì tốt, sai chỗ thì đắt.

- **Mở (B1, 0–6 s):** màn hình đã đầy: ô "Ví dụ giả định" ở trên, lưới 12 ô service (mỗi ô một nhân vật nhỏ) nối bằng dây, dấu "?" khổng lồ nhấp nháy ở giữa, dòng "Lỗi ở đâu?" và "12 service". Xung dòng chạy trên dây theo móc kép; nhân vật nhảy lệch nhau.
- **Dẫn (B2–B3, 6–27 s):** hai thí sinh bước vào (thả từ trên xuống đúng nhịp), tên "Monolith" (một khối to) và "Microservices" (đàn nhỏ). Bảng điểm bốn dòng "Cái giá phải trả" hiện theo lời; cuối nhịp chuông, bốn ô "Vòng 1–4" sáng, nhãn "Phán quyết: ý mình".
- **Vòng 1–3 (B4–B6, 27–54 s):** mỗi vòng: cắt cứng + loé trắng, thẻ vòng bay vào, trò chơi lặp theo nhịp, từ phán quyết đóng dấu ở cú cuối. Hai vòng đầu hồng "Chưa nên!"; vòng 3 là tím "Theo Fowler: monolith trước" với dấu "Ý KIẾN".
- **Ngoặt (B7, vòng 4):** nền đổi sang san hô, nhạc chuyển trưởng sáng, Microservices cả đàn nhảy đồng bộ, từ xanh "Nên cân nhắc!".
- **Nhịp thở (B8, vòng thưởng):** half-time, nền xanh navy tia vàng; một khối Monolith chia ngăn gọn gàng; ô "tách sau = dễ?" bị gạch chéo.
- **Kết (B9 + outro):** bảng phiếu bốn ô; **im lặng thật** trước câu chốt; câu "Đúng chỗ thì tốt, sai chỗ thì đắt" + "Ý MÌNH"; câu hỏi chỉ hiện chữ; tấm màn hạ xuống từng ô nhịp trên câu outro.

## 3. Benchmark

- **Học từ:** (a) game nhịp kiểu "cue → answer" (thẻ vòng, từ phán quyết cuối vòng, nhân vật nhảy trên phách); (b) chữ trang trí trong chương trình tạp kỹ Nhật (viền dày, chữ đậm, bảng điểm có bóng cứng); (c) thẻ giai đoạn của game microgame (chuyển cảnh cắt cứng + loé). Học: nhịp vào–ra của thẻ vòng, độ to của từ phán quyết, cách tiếng chuông báo trước chữ.
- **Không lấy:** tên, nhân vật, giao diện, âm nhạc của bất kỳ game nào; hai thí sinh là đồ chơi gốc, không có logo hay tên thật.

## 4. Danh sách cảnh (khung · máy · thời lượng · lý do)

Mốc thật tính từ `timeline.json` (đọc từ `vo.json`/`words.json`); số giây dưới đây là ước lượng theo kế hoạch VO.

| # | Nhịp | Khung | Máy | Lý do |
|---|---|---|---|---|
| S1 | B1 0–6 | toàn cảnh khoá: lưới 12 ô + "?" + nhãn | khoá + punch 2% mỗi ô nhịp | hook: đủ thông tin ngay frame 0 |
| S2 | B2 6–14 | sân khấu hai thí sinh (cân đối), thẻ tên | khoá; thả thí sinh từng phách | giới thiệu cặp đối thủ; cân xứng quanh x=540 |
| S3 | B3 14–27 | bảng điểm 4 dòng, cuối nhịp 4 ô vòng sáng | khoá; chùm punch ở chuông | liệt kê chi phí rồi mở trò chơi |
| S4 | B4 27–37 | **vòng 1**: một đội bé nhìn màn hình giám sát + gói triển khai, xung dây tăng tốc | khoá → punch tại phán quyết | động từ "đỡ nhịp tăng dần" |
| S5 | B5 37–46 | **vòng 2**: sân khấu chia hai nửa trên/dưới (Microservices kẹt tường, Monolith kéo 1 mũi tên) | **split stage** (đã bỏ snap zoom vì cận cảnh sẽ đẩy thẻ vòng và phán quyết ra ngoài vùng an toàn) | tương phản "khó hơn nhiều so với monolith" |
| S6 | B6 47–54 | **vòng 3**: quả trứng "sản phẩm mới", ghế khán giả trống, trọng tài đồ chơi chỉ vào Monolith | khoá; nâng trứng lên chậm | hy vọng chưa chắc; nhịp mềm |
| S7 | B7 55–63 | **vòng 4**: đàn Microservices nhảy đồng bộ, ba biểu tượng nâng lên | cắt + loé + punch to nhất phim | **bước ngoặt**: xanh lần đầu |
| S8 | B8 64–72 | **vòng thưởng**: khối Monolith chia ngăn; ô gạch chéo | half-time, kéo lùi (pull) nhẹ | nhịp thở |
| S9 | B9 73–83 | **bảng phiếu**: 4 ô kết quả, câu chốt, câu hỏi cuối | cuộn dọc nền ("vertical scroll of the set") trong khoảng im lặng, rồi khoá | tóm tắt và đóng |
| S10 | outro | **tấm màn** hạ ba nấc mỗi móc đơn, câu outro + nhãn TTS | khoá | kết có nhịp |

Ít nhất 4 kiểu máy: khoá, punch theo phách, split stage, snap zoom, half-time pull, cuộn dọc nền, shrink thành ô bảng. **Cảnh chữ ký:** S5 (sân khấu hai nửa).

## 5. Beat sheet và cue map

- **Tempo 120 BPM** (phách 0,5 s, móc đơn 0,25 s), 4/4 (ô nhịp 2 s). **Lưới cố định cho cả phim.** Lời đọc không nằm trên lưới nên mỗi cảnh bắt đầu ở một **ô nhịp mới**: `prepare.py` chọn phách gần nhất không muộn hơn lời quá 0,1 s và không cắt vào lời đang nói; ô nhịp cuối của đoạn có thể ngắn hoặc dài hơn 4 phách (nhịp 3/4 hoặc 5/4: ô "fill") để đồng bộ lại. Đã ghi là điều chỉnh ở §9.
- Mọi pop, thả, đóng dấu, punch nằm trên phách hoặc móc đơn; từ phán quyết nảy ở móc đơn gần nhất tới chữ cuối của lời.
- **Hòa âm:** một hợp âm mỗi ô nhịp. Mở và dẫn: C – Am – F – G. Vòng 1: funk (bass slap). Vòng 2: quiz (marimba, xylophone). Vòng 3: mơ (hang, glockenspiel, pad tam giác). Vòng 4: chuyển lên cao nửa cung rồi một cung, đồng thanh (brass tổng hợp). Vòng thưởng: half-time. Kết: một nốt kết cho màn.
- **Mỗi vòng có jingle:** crash + brass đi lên + snare roll ở ô nhịp trước thẻ (J-cut: âm vào trước hình 0,25 s).

## 6. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| S1 hook | quạt nhỏ, ù mờ | "bíp" cao mỗi xung trên dây, "?" nhấp nháy bằng pip hỏi | drums + bass; sau 3 s thêm marimba |
| S2–S3 | vỗ tay nền (sampler claps) rất nhỏ | thả thí sinh (plop + boing), bảng điểm gõ chữ (click), chuông game (hand_chimes) | trưởng sáng, tambourine |
| S4 vòng 1 | – | xung dây tăng tốc (pip tăng cao), nhân vật hoảng ("boing" nhỏ), buzzer đồ chơi ở "Chưa nên!" | funk: slap bass tổng hợp, clav, hihat móc kép |
| S5 vòng 2 | – | va tường (thump + boing) × 3, "ting" khi Monolith kéo xong | marimba + xylophone, quiz |
| S6 vòng 3 | – | trứng rung (kalimba), tiếng hỏi (pip lên) | hang, glock, pad; thưa |
| S7 vòng 4 | – | nhảy đồng bộ (stomp), chuông "ding" sáng ở "Nên cân nhắc!" | chuyển điệu +2, brass tổng hợp |
| S8 vòng thưởng | – | ngăn lắp vào (click gỗ), gạch chéo (swipe + buzz nhẹ) | half-time, drums nhẹ |
| S9 | **im lặng thật 0,9 s** trước câu chốt | – | nốt đầu tiên sau im lặng: một hợp âm vibraphone C maj9 |
| outro | im lặng 0,6 s trước câu outro | tấm màn hạ (whoosh + thump mỗi ô nhịp) | một nốt cuối |

**Hai khoảng lặng thật** (digital zero, kể cả nhạc và foley): (1) trước câu chốt B9 (`--gap-before 9=0.9`); (2) 0,6 s trước câu outro (khoảng đã có của `render.py`). Chuyển cảnh bằng âm: L-cut và J-cut ở thẻ vòng (jingle vào sớm), tiếng buzzer của vòng 2 còn vang sang vòng 3.

## 7. Chữ trên hình

- **Font:** Baloo 2 ExtraBold (OFL, chữ tròn nét dày, **có đủ dấu tiếng Việt**). Fredoka của style gốc không có chữ Việt (đã kiểm cmap: thiếu ă, đ, ơ, ư và mọi dấu), nên thay bằng Baloo 2: cùng họ "chữ tròn đậm". Viền mực ≈ 16% cỡ chữ vẽ **dưới** nét chữ. Từ phán quyết 92–118 px; thẻ vòng 64 px; telop 38–44 px; nhãn nhỏ ≥ 30 px; phụ đề 40 px.
- **Phụ đề = tấm telop ở đáy:** nền kem, viền mực dày, bóng cứng; chữ mực. ≤ 2 dòng × 30 ký tự, ≥ 1,5 s, y ≤ 1440, căn trục x=540. Chữ số hiển thị là chữ số.
- Từ phán quyết luôn kèm con dấu tròn "Ý MÌNH" (hoặc "Ý KIẾN" ở vòng 3), nghiêng, đóng sau từ 1 phách.

## 8. Rủi ro đã nghĩ trước

- Căn giữa: mọi cụm đo bằng hộp mực trên khung render; cụm hai thẻ đối xứng quanh 540 ngay cả khi mới có một thẻ.
- Chồng hình: mỗi vòng chia vùng cố định (tracker 250–325, thẻ 345–545, telop/phán quyết 570–760, sân khấu 790–1250, nguồn 1262–1296, phụ đề 1310–1440). Chỗ chồng có chủ ý (con dấu lên từ phán quyết, nhân vật đứng trên sàn) ghi trong `storyboard.md`.

## 9. Điều chỉnh so với style (ghi để QA biết)

1. Khung dọc: engine demo vẽ bằng SVG 1920×1080; phim này dựng lại bằng canvas 2D (đường vẽ vector, không gradient, không blur, không texture), `render(t)` thuần theo t, đúng điều khoản "SVG or canvas paths" của STYLE.md.
2. "Cắt cứng trên ô nhịp": lời đọc không nằm trên lưới tempo, nên ô nhịp cuối mỗi đoạn dài/ngắn khác 4 phách (5/4, 3/4) để cảnh sau luôn bắt đầu ở đầu ô nhịp.
3. Không có tiếng hô: phim không dùng giọng khác ngoài Hải Đăng; "tiếng hô" của style được thay bằng chuông, pip, buzzer đồ chơi.

## 10. Cue map thật (đọc từ `timeline.json`, 120 BPM)

| Cảnh | Bắt đầu (s) | Độ dài | Ô nhịp | Hợp âm / nhạc | Mốc chính trên lưới |
|---|---|---|---|---|---|
| S1 hook | 0,0 | 6,5 | 3 ô + nửa | C Am F, trống nhẹ + bass; marimba vào ở 3 s | xung dây mỗi móc đơn, ô lỗi nhảy mỗi móc đơn; "?" nhấp nháy |
| S2 dẫn | 6,5 | 8,0 | 4 ô | C Am F G, đủ trống + marimba | thả Monolith ở 7,0, từng bean mỗi phách 7,5–9,0 |
| S3 bảng điểm | 14,5 | 12,75 | 6 ô + 1,25 s | như S2 + vibraphone | bốn dòng theo lời; bốn nốt chuông C–E–G–C ở "bốn vòng" (24,25–25,75) |
| S4 vòng 1 | 27,25 | 10,25 | 5 ô + nửa | **funk**: bass slap, hat móc kép | phán quyết 36,75 (+ dấu ở 37,0) |
| S5 vòng 2 | 37,5 | 9,0 | 4 ô + 1 s | **quiz**: marimba + xylophone | ba lần va tường 39,0 / 39,5 / 40,0 rồi kẹt 40,5; phán quyết ≈ 46,0 |
| S6 vòng 3 | 46,5 | 8,0 | 4 ô | **mơ**: vibraphone, glockenspiel, không trống | phán quyết ≈ 52,0 |
| S7 vòng 4 | 54,5 | 9,0 | 4 ô + 1 s | **+2 cung** (D Bm G A), kèn tổng hợp, đủ trống | phán quyết 62,75, punch 0,045 |
| S8 thưởng | 63,5 | 9,0 | **half-time** | vibraphone dài, kick ở ô đầu, snare ở nửa ô | khối màu vào ngăn từ 66,5 mỗi móc đơn; gạch chéo ≈ 69,75 |
| (lặng) | 72,31–73,14 | 0,83 | – | **digital zero** | S9 bắt đầu ở 72,5 trong im lặng (bảng cuộn lên) |
| S9 kết | 72,5 | 12,0 | 6 ô | **âm đầu tiên sau lặng:** hợp âm vibraphone C maj9 ở 73,16 | bốn ô bảng vào mỗi phách từ 73,125; câu chốt ở 81,75 |
| (lặng) | 83,85–84,38 | 0,53 | – | **digital zero** | – |
| S10 màn | 84,5 | 3,8 | – | hợp âm vibraphone C cuối, thump mỗi nấc màn | thẻ outro ở 85,25; mờ về mực 87,8–88,3 |

Cắt cảnh ở phách gần nhất không muộn hơn lời quá 0,1 s và không chen vào lời nhịp trước ⇒ ô nhịp cuối mỗi đoạn dài hoặc ngắn (điều chỉnh 2 ở §9). Jingle (snare roll + kèn đi lên) vào sớm 0,5 s trước thẻ vòng 1–4 và vòng thưởng (J-cut).

## 11. So với DEMO của style (đọc `DEMO.md` sau khi viết treatment)

| Mục | Demo (AI 1997 → 2026, 148,8 s) | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | 7 level đều 9 ô (thẻ + 8 ô), remix 16 ô, kết trứng nở + bảng thành tích + credit; không lời đọc | 4 vòng + vòng thưởng độ dài theo lời đọc, có lời đọc, **một bước ngoặt** (vòng 4 xanh), nhịp half-time, bảng phiếu 4 ô | **Khác** |
| Mở đầu | cold open: cả dàn thả xuống theo "One! Two! Three! Four!" và chữ tên phim | hook là **lưới 12 ô dây nhợ quanh dấu "?"** với nhãn "Ví dụ giả định", không có màn chào | **Khác** |
| Cảnh chữ ký | remix: thumbnail thu nhỏ vào ô ở đáy | **sân khấu hai nửa** (vòng 2) và ô tracker tô màu theo phán quyết | **Khác** |
| Đường máy | khoá, punch; không đi máy | khoá + punch, split stage, half-time, cuộn dọc nền trong im lặng, màn hạ | **Khác** (cùng ngữ pháp punch) |
| Nhạc | 150 BPM, F–G–Em–Am, mỗi level một mode, tiếng hô Kokoro | 120 BPM, C–Am–F–G, vòng 4 chuyển +2 cung, **hai khoảng lặng thật**, không có tiếng hô, sample marimba/xylophone/vibraphone | **Khác** |
| Kết | trứng nở, bảng thành tích gõ chữ, thẻ credit | **tấm màn đỏ hạ từng nấc** trên câu outro | **Khác** |

Giữ chung với style (bất biến, không phải trùng demo): thẻ vòng, từ phán quyết nghiêng, tia nổ, sọc/chấm/tia nền, nhân vật hạt đậu. Khác 6/6 mục.


## Ghi chú sau QA lần 1 (2026-11-30)

- **Lời đọc nhịp 1** (`hàm giờ`) được tạo bằng `--verify` (nhiều hạt giống, chọn bản ASR khớp nhất; xem `build.sh`). Whisper vẫn nghe "hamster" ở 2,9–3,3 s: **cần người nghe xác nhận**, chưa xử lý.
- Quy tắc bố cục: hở ≥ 12 px giữa hộp chữ/hình, ≥ 14 px khi tính viền + bóng cứng của tấm telop/phụ đề (layout.mjs, kind `shadow`). Tracker vẽ ngoài lớp punch để không vượt y=250. Nhãn nguồn S4 y=1234, S9 ở đầu khung (y=296). Con dấu vào 1,12× (không vượt cỡ).
- `build.sh` kết thúc bằng `scripts/loudnorm.py` với `LOUDNORM_TP=-2.0` để true peak sau AAC ≤ −1,5 dBTP (đo −1,68).
