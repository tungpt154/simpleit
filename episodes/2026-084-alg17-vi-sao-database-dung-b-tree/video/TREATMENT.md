# TREATMENT — ALG-17 "Vì sao nhiều database dùng B-Tree cho index?" (Lemo-Opuscar · iso-infographic · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` / mã demo của style. Lời đọc: Hải Đăng (VieNeu, `vo.json` 75,26 s kể cả outro). Phim = 75,26 s + 1,2 s giữ khung cuối = 76,46 s.

## Chọn style
Giữ `iso-infographic`. Lý do: nội dung là "một hệ thống, nhiều tầng, đếm được". STYLE.md có sẵn đúng ngữ pháp cần dùng (Isotype: đếm bằng khối giống nhau; strata/tầng; focus + context tô riêng chủ thể; hai bảng so sánh "switch boards"; mũi tên/leader/pin là một phần của hình). Không cần đổi sang style khác. Hai chỗ phải chỉnh cho hợp bài, không đụng STYLE.md: (1) khổ dọc 1080×1920 (tháp đứng hợp khổ dọc hơn khổ ngang); (2) font: Jost của demo không có tiếng Việt (thiếu ư, ơ, ả, ị… kiểm bằng fontTools) nên dùng Be Vietnam Pro (SIL OFL, sans hình học, cùng kiểu với Jost) cho chữ và JetBrains Mono cho code, giữ nguyên cỡ/vị trí/cách chữ vào theo mục 4 của STYLE.md.

## Ba cấu trúc ứng viên
1. **Một hành trình theo tuyến** (máy chạy dọc một tuyến, mỗi trạm một bước; như cách demo của style kể): hợp quy trình, kém hợp "so sánh hai thiết kế" vì người xem không thấy hai cây cạnh nhau. Loại.
2. **Hai bảng so sánh, "tháp trang"** (chọn). Một trang (page) = một khối phẳng. Số tầng = số khối chồng nhau trên đường từ gốc đến lá. Mở bằng hai tháp cạnh nhau (20 khối và 3 khối), rồi "mở nắp" để cho thấy vì sao tháp thứ hai thấp: một trang chứa nhiều khoá. Cuối phim quay lại đúng hai tháp (làm mờ tháp nhị phân, giữ màu tháp B-tree: focus + context) để chốt.
3. **Một vòng lặp N tăng dần** (1.000 → 1 triệu → 1 tỉ, mỗi vòng thêm một khối): rõ cho phần 3→4 tầng, nhưng không đủ chỗ cho phần database dùng B-tree và phần tìm khoảng. Loại; ý "thêm tầng" vẫn dùng ở nhịp 5 (tách gốc).

**Chọn #2.** Mở bằng hình đã hoàn chỉnh (quy tắc 1 của người dùng: mọi chữ, số hiện trọn từ khung 0), kết bằng chính hình đó đã "đọc xong" (khung chú giải).

## Logline và cung
Hai cái tháp bằng khối trang đứng cạnh nhau: một tháp 20 tầng, một tháp 3 tầng. Vì sao tháp thứ hai thấp, và nó mua thêm được gì?
- Setup (0–7,3 s): hai tháp, đếm khối sáng dần từ gốc xuống lá.
- Giải thích (7,6–38,7 s): database nào dùng; một nút = một trang chứa nhiều khoá; phép tính 100^3 và 2^20.
- Bước ngoặt (38,96–47,4 s): 1 tỉ khoá vẫn 4 tầng; gốc đầy thì tách, thêm đúng một tầng.
- Lưu ý + mở rộng (47,7–66,4 s): số là cây đầy và giả định; thật có thể cao hơn; khoá được giữ theo thứ tự nên tìm khoảng được, hash thì không.
- Kết (66,7–76,5 s): hai tháp lần cuối; tháp B-tree giữ màu, tháp nhị phân xám đi.

## Benchmark
- Kurzgesagt (một câu hỏi, một ẩn dụ hình cho mỗi bước, đổi tỉ lệ khi số quá lớn). Học: mỗi nhịp một ý, một hình; con số "thấy" được trước khi nghe. Không lấy: nhân vật, màu, nhạc.
- *Monument Valley* (khối phẳng ba sắc độ, máy chỉ trượt/đổi tỉ lệ, không bao giờ xoay). Học: dựng tháp bằng chuyển động, không bằng alpha. Không lấy: kiến trúc, bảng màu.
- Isotype (Neurath/Arntz): đếm bằng khối giống nhau. Học: 20 khối so với 3 khối, nhìn là biết.

## Bảng màu (mỗi hue một nghĩa, không dùng hai nghĩa)
Nền giấy xám ấm; ink `#2B2D33`. Xanh dương = trang của cây nhiều nhánh (chủ thể, hue riêng, khi cần "chỉ cái này" thì mọi thứ khác xám đi). Xám than = trang của cây nhị phân. Hổ phách = khoá (key). Bạc hà = đường tìm (vòng + khối đã đi qua). San hô = chỉ dùng cho nhãn "giả định/cảnh báo" (nhịp 6), không bao giờ cho thứ khác.

## Danh sách cảnh (từ `vo.json`; mốc từng từ lấy trong `timeline.json`)
| # | Khoảng | Cảnh | Khung / góc / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–7,3 | Hook: hai tháp trên một tấm bảng nổi; số đếm dưới mỗi tháp | Toàn cảnh, đứng yên, đẩy vào rất nhẹ (×1,03); tâm hai tháp đối xứng quanh x=540 | Mọi chữ/số hiện trọn từ khung 0. Vòng bạc hà đi xuống từng khối theo lời "20 tầng", rồi "3 tầng" |
| 2 | 7,6–18,6 | Ba thẻ database, mỗi thẻ một biểu tượng xi-lanh đĩa | Hai bảng "chìm xuống", ba thẻ nổi lên từng cái theo tên engine | Bảng cũ rời đi bằng chuyển động (không mờ dần); thẻ đến sau tên được đọc |
| 3 | 18,6–29,6 | Mở một trang: hàng khoá hổ phách trên một khối, K+1 trụ con trỏ xuống K+1 trang con | Cận vừa (×1,0 trên bảng mới), mắt đi từ khối trên xuống các trang dưới | Trả lời "Vì sao cây thấp?": một trang chứa được nhiều khoá. Ghi "Giải thích: mỗi nút ~ một trang" |
| 4 | 29,6–39 | Thẻ code (đúng `btree_levels.py` dòng 4–12) + hai dòng tính + bảng đầu ra (hàng 1000000) | Khung phẳng của "sổ cái"; hàng bảng sáng, cột F=100 nhấn | Phép tính 100^3 và 2^20 do code, không gõ tay |
| 5 | 39–47,7 | Bảng thêm hàng 1000000000; bên dưới một khối gốc đầy tách đôi, một khối mới hạ xuống làm gốc | Tĩnh, một chuyển động chính: khối gốc mới rơi xuống (squash 18%) | "Chỉ thêm tầng khi nút gốc đầy": thấy bằng mắt, đúng ở chỗ lời đọc nói |
| 6 | 47,7–59,3 | Cây đầy là giả định: thanh trang đầy dao động 1/2 → 15/16; khoá dài thì ít ô hơn, tháp cao thêm một khối bóng | Hai nhịp: thanh trang đầy, rồi khoá dài | Hai cảnh báo của script, mỗi cái một hình |
| 7 | 59,3–66,7 | Hai bảng xếp dọc: B-tree (khoá xếp thứ tự, một khoảng được khoanh) và hash (khối rải, chỉ một cái khoanh) | Hai hàng, mỗi hàng một bảng nhỏ | `=  <  >  BETWEEN  ORDER BY` so với `chỉ =` |
| 8 | 66,7–72,5 | Hai tháp lần cuối, tháp nhị phân xám, tháp B-tree xanh; dòng chốt | Đẩy lùi chậm (log pull-out nhỏ) | Cuối cùng quay về hình mở: kết có tiếng vọng |
| 9 | 72,5–76,5 | Thẻ outro + nhãn "Giọng đọc tạo bằng TTS (AI)"; khung chú giải mờ ở sau | Tĩnh | Cố định theo series |

Máy dùng 4 kiểu: (a) đẩy rất nhẹ trên hai tháp, (b) bảng chìm/nổi (chuyển bảng), (c) trượt dọc theo trụ con trỏ ở cảnh 3, (d) kéo lùi chậm ở cảnh 8. Chủ thể ≥ 1/3 chiều cao khung ở cảnh 1, 3, 8.

## Nhịp theo từng giây (mốc từ Whisper, xem `tools/prepare.py`)
Hook: khung 0 đủ chữ và số; vòng bạc hà đi 20 khối trong 2,3–3,5 s (vừa "cây nhị phân cân bằng cần 20 tầng"), 3 khối trong 6,3–7,0 s. Cảnh 2: ba thẻ vào ở tên engine (PostgreSQL, InnoDB, SQLite). Cảnh 3: hàng khoá vào ở "trang", trụ con trỏ mọc xuống ở "nhiều nhánh". Cảnh 4: code gõ theo lời "100 nhánh mỗi nút", hàng 1000000 sáng ở "1 triệu". Cảnh 5: hàng 1000000000 ở "1 tỉ", khối gốc mới rơi sau lặng (44,3–44,8 s). Cảnh 6: thanh trang đầy ở "một nửa đến 15/16", lặng thứ ba trước "Khoá dài". Cảnh 7: ô khoanh khoảng ở "tìm khoảng", ô hash ở "HAT index". Cảnh 8: tháp nhị phân xám đi ở "mỗi nút một trang".

## Cue map (nhạc)
Tempo 96 BPM (nhịp 0,625 s), Sol trưởng → Mi thứ → Đô → Rê (đổi hợp âm theo cảnh). Khí cụ: kalimba (nốt khoá/vòng đi xuống), marimba (tick từng khối, thang lên theo tầng), glockenspiel (mốc quan trọng: 3 tầng, 4 tầng, tóm lại), contrabass/cello pizzicato (nền), vibraphone kéo dây (phần lưu ý), harp (chốt). Tick từng khối ở nhịp 1/8: gia tốc khi 20 khối lướt qua ("tích luỹ = tăng tốc"). Hai lặng thật nhạc+foley = 0 ở chỗ lời đọc nghỉ: 10,06–10,55 (trước thẻ PostgreSQL), 44,28–44,77 (trước khối gốc rơi), 55,63–56,13 (trước "Khoá dài…").

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | phòng khô rất nhỏ | tick marimba mỗi khối sáng; thud nhẹ khi vòng chạm đáy | kalimba thưa → đầy |
| 2 | như 1 | "plink" gốm cho mỗi thẻ vào; whoosh chuyển bảng | kalimba + pizz |
| 3 | như 1 | thud khi mỗi trụ chạm trang con (6 lần, 1/8) | marimba |
| 4 | như 1 | click gõ code (bước 1/16), tick hàng bảng sáng | pizz + marimba |
| 5 | như 1 | thud lớn khối gốc mới (sau lặng), tiếng "ding" glockenspiel tầng thứ 4 | vibraphone vào |
| 6 | như 1 | tick thanh trang đầy dao động | vibraphone kéo dây, bỏ bass |
| 7 | như 1 | tick từng ô khoảng; một "pop" cho ô hash | marimba |
| 8 | như 1 | whoosh pull-out chậm | harp + glockenspiel |
| 9 | giảm dần | — | nốt chốt, tắt dần |
Lời hơn nhạc ≈ 10 dB (RMS), nhạc hạ thêm khi lời đọc; chuẩn cuối −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP=-2.5`).

## Chữ, phụ đề, tiêu đề
Be Vietnam Pro (hình học, đủ tiếng Việt, SIL OFL), tiêu đề 600, số lớn 400, đơn vị nửa cỡ; mọi chữ có viền sáng 7 px màu nền. Phụ đề = "nhãn bản đồ": thẻ giấy, viền ink 2 px, bo nhỏ, chữ 40 px, tối đa 2 dòng × 30 ký tự, đáy ≤ y 1440, giữ ≥ 1,8 s (≥ lời đọc + 0,6 s). Không hiện mã tập. Số bằng chữ số. Đáy ≥ 1,8 s mỗi cụm.

## Ngoài ý đồ ban đầu
Giữ nguyên các bảng "Chữ trên màn hình" ở `storyboard.md` làm nguồn cho delta fact-check.

## So với DEMO.md (đọc sau treatment): khác 5/6 mục
Cấu trúc (hai bảng so sánh + bảng trượt, không phải một bản đồ một tuyến) · mở đầu (khung hoàn chỉnh hai tháp, không cận cảnh bàn tay) · cú signature (gốc đầy tách đôi, khối gốc mới rơi sau lặng, không phải cú lặn rồi bật ra) · đường máy (tịnh tiến các bảng dọc khung, không một take) · nhạc (mallet/pluck 96 BPM, không phải guitar groove). Giống: ngữ pháp khối ba sắc độ, nhãn ghim, kết quay lại hình mở.
