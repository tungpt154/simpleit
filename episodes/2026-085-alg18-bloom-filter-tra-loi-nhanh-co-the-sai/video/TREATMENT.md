# TREATMENT — ALG-18 "Bloom Filter: trả lời nhỏ gọn, có thể sai?" (Lemo-Opuscar · bauhaus-shapes · 1080×1920 · 30 fps)

Viết TRƯỚC khi mở `DEMO.md` của style. Lời đọc: Hải Đăng (VieNeu, `vo.json` 77,64 s kể cả outro). Phim = 77,64 s + 1,2 s giữ khung cuối = 78,84 s.

## Chọn style: đổi từ `security-xray` sang `bauhaus-shapes`
Brief gợi ý `security-xray`; STYLE.md của nó **không hợp** đề tài, nên đổi. Lý do:
1. Cả ngữ pháp của style là **soi hành lý**: băng chuyền, tia X, màu "hữu cơ/kim loại", phán quyết của người soi. Người dùng đã dặn đề tài là cấu trúc dữ liệu, không dùng hình ảnh gợi tấn công hay quét hành lý thật; làm đúng style này thì không thể tránh.
2. Style cần pipeline 3D (three.js, hai lượt trong suốt, bộ tô màu hai mức năng lượng) và lời hai thứ tiếng CJK/Anh; đề tài này là một mảng 16 bit và vài phép tính, không có vật thể để "nhìn xuyên".
3. `bauhaus-shapes` khớp nội dung gần như từng mục: "hình là lượng" (diện tích = số lượng) → tỉ lệ sai 15% … 0.045% vẽ bằng diện tích hình tròn đúng tỉ lệ; "hình vuông = cái ở yên" → ô bit; "hình tròn = cái chuyển động" → phép băm rơi vào ô; lưới dựng hình hiện trước, hình rơi lên lưới; chữ chỉ gọi tên. Không có đồ vật cụ thể, ít chữ, hợp tập có nhiều nhãn "giả định".
4. Chưa dùng ở tập nào của chuỗi (đã dùng: dark-keynote, game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math, dataviz, spreadsheet, brick-toy, blueprint, pen-plotter, paper-popup, hologram-hud, swiss-motion, sketchnote, assembly-line-diagram, iso-infographic, risograph).
Chỉnh cho hợp bài (không đụng STYLE.md): khổ dọc 1080×1920; **30 fps** theo STYLE.md (đồng thời là mức docs/04); font Jost của demo không có tiếng Việt (kiểm bằng fontTools) → Be Vietnam Pro (hình học, OFL) cho chữ và JetBrains Mono (OFL) cho code/số, giữ nguyên vai trò đậm/nhạt; **không dùng dòng tiếng Trung** (phim một ngôn ngữ: dòng chính ở chỗ dòng trên); phụ đề: khối giấy đặt **giữa** khung (không góc dưới phải) vì luật căn giữa x=540 của dự án; hình vẽ **không có góc bo** (style cấm hình chữ nhật bo góc), thẻ là hình chữ nhật sắc cạnh.

## Ba cấu trúc ứng viên
1. **Một mảng, một câu hỏi lặp lại** (mảng 16 ô đứng yên; mỗi nhịp một chữ mới đi qua nó: an, dung, chuỗi lạ, đã thêm, user): người xem thấy cùng một vật cho mọi kết luận. Hợp "bit dùng chung". Nhược: nhịp 6 (số đo) và 7 (nguồn) không nằm trên mảng.
2. **Điểm → đường → mặt phẳng** (spine của style): một chấm = một phép băm, mũi tên = đường tới ô, mảng đầy dần thành mặt phẳng xanh. Đẹp nhưng phần lỗi ("có thể có" nhưng sai) khó thấy trong một mặt phẳng.
3. **Hai cánh cửa** (hai phán quyết lớn "chắc chắn không có"/"có thể có" làm khung cho mọi nhịp): rõ nghĩa nhưng phẳng, không cho thấy cơ chế.

**Chọn #1, mượn #2.** Mảng 16 ô là nhân vật chính, mỗi nhịp một chữ đi qua; các phép băm là chấm tròn xanh rơi từ chữ xuống ô. Nhịp 6 chuyển sang "diện tích = tỉ lệ" (hình tròn đo vs vòng công thức, đúng thế "the ghost"), nhịp 7–9 mượn lại hai màu phán quyết.

## Logline và cung
Một dãy 16 ô nhỏ trả lời "có chưa?" bằng ba chấm tròn: gặp ô trống thì chắc chắn không có, gặp toàn ô xanh thì chỉ "có thể có". Cái giá của sự nhỏ gọn đo được bằng diện tích.
- Setup (0–13,7 s): câu hỏi + mảng đầy đủ ngay khung 0; hai loại phán quyết.
- Giải thích (13,7–28 s): thêm = đặt ba bit; kiểm tra = ba chấm đi dò (dung dừng ở ô trống, an qua cả ba).
- Bước ngoặt (28–41 s): chuỗi lạ rơi trúng ba ô xanh của người khác = false positive; chữ đã thêm thì luôn đủ ba ô.
- Cái giá (41–61 s): diện tích tỉ lệ sai co từ 15% xuống 0.045%; nguồn Bigtable/Cassandra.
- Giới hạn + kết (61–74 s): xoá bằng cách tắt bit làm hỏng người khác; kết bằng hai phán quyết.

## Benchmark
- Kurzgesagt (một ý, một hình mỗi bước, diện tích để so lượng). Học: mỗi nhịp một chuyển động chính, đổi tỉ lệ khi lượng quá nhỏ (chấm 0.045%). Không lấy: nhân vật, màu, nhạc.
- Bài tập "Vorkurs" (Itten/Albers) về điểm–đường–mặt và so lượng bằng diện tích. Học: lưới dựng trước rồi hình rơi lên lưới. Không lấy: bảng màu đỏ–vàng–xanh–đen thời đó.
- Sách trẻ em đếm bằng khối (Isotype). Học: ô bật/tắt nhìn là đếm được.

## Bảng màu (sáu màu, mỗi màu một nghĩa; không thêm màu thứ bảy)
giấy `#F8F7F3` (nền) · mực `#161C3A` (chữ, nét, không bao giờ là mảng lớn) · **xanh đậm `#2138C8` = bit 1 (ô đã bật)** · **xanh nhạt `#D5DCEE` = bit 0 (ô trống) và phán quyết "chắc chắn không có"** (cùng nghĩa "không có gì ở đó") · **xanh lục `#0E9F7A` = chấm dò (một kết quả băm)** · **vàng `#F4E04D` = phán quyết "có thể có" (và hình tròn "đo")**. Màu vàng chỉ có một nghĩa "có thể có / đo được"; "sai" không có màu riêng: được nói bằng chữ `false positive` và dấu gạch chéo bằng hai thanh mực, vì bài học QA ALG-17 (màu nhấn không hai nghĩa).

## Danh sách cảnh (mốc thật trong `timeline.json`; chuyển cảnh = lưỡi quét ngang trong 0,45 s đặt đúng khe lặng 0,3 s giữa hai nhịp)
| # | Khoảng | Cảnh | Khung / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–9,7 | Tiêu đề + hộp hỏi `"an" đã có chưa?` + mảng 16 ô đã có bit + nhãn giả định | Toàn cảnh khoá; ba chấm rơi từ hộp hỏi vào 3 ô ở "kiểm tra" | Quy tắc 1: mọi chữ/số hiện trọn từ khung 0; chấm tròn là "nhân vật" của style |
| 2 | 9,7–13,7 | Hai thẻ phán quyết: xanh nhạt `chắc chắn không có`, vàng `có thể có` + thẻ nguồn khảo sát | Khoá; hai thẻ trượt ra từ dưới mép | Giới thiệu hai màu phán quyết trước khi dùng |
| 3 | 13,7–21,1 | Mảng trống `m = 16 bit`; chip an rồi binh, chi; mỗi chip ba đường xuống ba ô, ô bật xanh; dòng bits; code `add` | Đẩy vào nhẹ (×1,0→1,04 quanh x=540) sau khi mọi thứ đã hiện | "Thêm = đặt ba bit"; ô trùng (ô số 2) thấy rõ |
| 4 | 21,1–28,1 | `dung`: ba chấm, chạm ô trống → thẻ nhạt; `an`: ba chấm đều xanh → thẻ vàng; code `might_contain` | Khoá; chip đổi tại chỗ | Hai kết luận cạnh nhau cùng một mảng |
| 5 | 28,1–41,3 | Ba chip nhỏ nhắc "bit do phần tử khác đặt"; chuỗi lạ rơi trúng 3 ô xanh = false positive (vàng + chữ); chữ đã thêm luôn đủ 3 ô | Khoá, một chuyển động chính mỗi nửa nhịp | Bước ngoặt của bài |
| 6 | 41,3–54,7 | Bốn hàng: nhãn cấu hình, đĩa vàng đo, vòng mực công thức (đồng tâm; diện tích tỉ lệ); công thức xấp xỉ; nhãn "một cấu hình đo" | Khoá từng hàng một | "The ghost": đo vs công thức là hai hình đồng tâm |
| 7 | 54,7–60,7 | Ba ô SSTable (một vàng, hai nhạt) + thẻ nguồn Bigtable + thẻ nguồn Cassandra | Khoá | Trang nguồn; chữ dài, đã báo mục mở |
| 8 | 60,7–68,9 | Hai chip an/binh dùng chung ô 2; tắt ba bit của an → binh bị tắt theo; số `2` trong đĩa nhạt; `counting Bloom filter` | Khoá | Cái hỏng thấy được trên chính mảng đã quen |
| 9 | 68,9–74,2 | Hai thẻ: nhạt "Chắc chắn không có → bỏ qua", vàng "Có thể có → vẫn phải kiểm tra ở nguồn thật" | Đẩy lùi rất nhẹ | Kết quay lại hai màu phán quyết của cảnh 2 |
| 10 | 74,2–78,8 | Outro + nhãn TTS | Khoá | Cố định theo series |

Máy dùng bốn kiểu: khoá (hầu hết), đẩy vào nhẹ (3), đẩy lùi nhẹ (9), lưỡi quét ngang giữa các cảnh; không có góc nhìn 3D. Chủ thể (mảng + chip) ≥ 1/3 chiều rộng khung ở mọi cảnh có mảng; mọi cụm hình căn tâm x=540 (có đường kẻ mảnh trải x 180–900 ở mỗi nhóm để tâm nét mực luôn đúng kể cả khi mới có một nửa).

## Nhịp theo từng giây (mốc từ Whisper, `tools/prepare.py`)
Hook: khung 0 đủ tiêu đề, hộp hỏi, mảng 16 ô, nhãn giả định; ba chấm rơi tại "kiểm tra" (2,4 s), nghiêng vào ô có bit 1. Cảnh 2: thẻ nhạt ở "chắc chắn không có" (11,7 s), thẻ vàng ở "có thể có" (12,8 s). Cảnh 3: mảng trống ở "mảng" (14,0 s), chip an ở "băm" (15,7 s), ô bật ở "đặt" (16,7 s), binh/chi ở tên (20,1/20,4 s). Cảnh 4: chip dung ở "một bit bằng 0" (22,3 s), chấm chạm ô trống ở "0" (22,6 s); chip an ở "Cả k bit" (25,1 s), thẻ vàng ở "có thể có" (26,2 s). Cảnh 5: ba chip nhắc ở "Bit có thể do" (29,2 s); chuỗi lạ ở "chuỗi" (31,7 s); thẻ vàng + chữ ở "có thể có sai" (33,8 s); chữ đã thêm ở "đã thêm" (36,5 s); nhãn false negative = 0 ở "miễn là" (39,8 s). Cảnh 6: hàng 4 bit ở "4 bit" (45,0 s), 8 bit ở "8 bit" (47,3 s), 10 bit (48,6 s), 16 bit (49,3 s); vòng công thức ở "công thức" (52,6 s). Cảnh 8: tắt bit ở "xoá" (64,5 s), số 2 ở "hỏng" (65,1 s), counting ở "cần" (67,0 s).

## Cue map (nhạc)
104 BPM (nhịp 0,577 s). Nốt chỉ dùng mẫu CC0 của thư viện: kalimba, marimba, vibraphone, glockenspiel, harp, cello pizzicato. Mỗi lần một ô bật = một nốt marimba (thang lên theo chỉ số ô); mỗi chấm dò rơi = nốt kalimba ngắn; phán quyết vàng = glockenspiel, phán quyết nhạt = nốt thấp pizzicato. Hợp âm: Am → F → C → G theo cảnh (khác ALG-17). Ba lặng thật (nhạc + foley = 0): 32,96–33,50 (trước "Ta nhận có thể có sai": bước ngoặt), 51,26–51,71 (trước "Số đo khớp gần công thức"), 71,70–72,10 (trước "Có thể có thì vẫn phải kiểm tra").

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | phòng khô rất nhỏ | thud mảnh cho mỗi chấm rơi | kalimba thưa |
| 2 | như 1 | "clack" gỗ khi thẻ khoá vị trí | kalimba + pizz |
| 3 | như 1 | tick gỗ mỗi đường kẻ; clack mỗi ô bật; click gõ code | marimba |
| 4 | như 1 | thud chấm; clack ô trống chạm; glockenspiel khi thẻ vàng | marimba + pizz |
| 5 | như 1 | tick lưới; thud ba chấm trúng; thẻ vàng; im ở 32,96–33,50 | vibraphone kéo dây vào sau lặng |
| 6 | như 1 | "thunk" mỗi đĩa lớn lên (thấp dần khi đĩa nhỏ lại: ngược với quy tắc cổ điển, vì đĩa nhỏ dần) | marimba 8 nốt; lặng 51,26–51,71 |
| 7 | như 1 | clack hai thẻ nguồn | kalimba |
| 8 | như 1 | tắt bit: tiếng "tách" khô; "2" khoá | vibraphone kéo dây, bỏ bass |
| 9 | giảm dần | hai thẻ khoá; im 71,70–72,10 rồi nốt chốt | harp + glockenspiel |
Lời hơn nhạc ≈ 10 dB (RMS), nhạc hạ thêm khi lời đọc; chuẩn −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP=-2.5`).

## Chữ, phụ đề, tiêu đề
Be Vietnam Pro (chữ), JetBrains Mono (code/số), cả hai SIL OFL. Tiêu đề 2 dòng, đậm (700) + nhạt (500); nhãn nhỏ ≥ 30 px; code 32 px; phụ đề 40 px, khối giấy giữa khung, hai đường kẻ mực mảnh trên/dưới (không bo), tối đa 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s nếu lời đọc cho phép. Chữ "đo/công thức" ở bảng viết đúng chuỗi trong `script.vi.md`. Không hiện mã tập. Số bằng chữ số.

## Ngoài ý đồ ban đầu / mục mở
- Thẻ nguồn Bigtable và Cassandra (cảnh 7) rất dài so với 6 s của nhịp 7; không rút chữ để giữ nguyên văn đã qua gate, nên thời gian đọc ngắn hơn quy tắc (ghi vào báo cáo).
- Code `might_contain` dòng 57 ký tự được **xuống dòng ở chỗ hợp lệ trong ngoặc** (không đổi chữ nào), cỡ 32 px.
