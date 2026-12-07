# TREATMENT — ALG-12 "Autocomplete tìm từ nhanh bằng cách nào?" (Lemo-Opuscar · blueprint · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` / mã demo của style (phần "So với demo" ở cuối viết sau khi đọc). Lời đọc: Hải Đăng (VieNeu, `vo.json` 76,52 s kể cả outro). Phim = lời đọc + 1,2 s giữ khung cuối.

## Chọn style
Giữ `blueprint` (ứng viên đề xuất). Lý do: nội dung là **một cấu trúc dữ liệu được thiết kế** (trie), có "bản vẽ" tự nhiên: hình cây có nút và cạnh, một đường đi `c → a → r` đo được bằng đường kích thước (dimension line), số bước đếm được, hai bản vẽ so sánh (cắt ngang bộ nhớ). STYLE.md có sẵn ngữ pháp cần dùng: thứ tự vẽ (đường tâm → viền → chi tiết → kích thước → bóng số → nhãn), "Fig. n" làm chuyển cảnh, đường kích thước sống (số đổi theo chuyển động), khối tiêu đề làm câu chuyện, một dấu đóng đỏ duy nhất mang phán quyết ("chưa gồm xếp hạng"). Không cần đổi style. Ba chỗ phải chỉnh cho hợp bài, không đụng STYLE.md:
1. Khổ dọc 1080×1920; nhiều "tờ" (Fig.) xếp **thành một dải ngang** trên cùng một cuộn giấy, máy lướt ngang giữa các Fig (đúng dòng "Lateral pan Fig. 1 → Fig. 2 → Fig. 3" của bảng camera).
2. Font: Architects Daughter / B612 của demo không có đủ tiếng Việt → **Patrick Hand** (chữ viết tay kỹ thuật, OFL, có đủ dấu tiếng Việt, đã kiểm bằng fontTools) cho nhãn, phụ đề và ghi chú; **JetBrains Mono** (OFL) cho code và trường khối tiêu đề. Chữ Allura (chữ ký) bỏ vì phim không có chữ ký.
3. Phụ đề: STYLE.md đặt "ghi chú" ở khoảng trời trống theo từng cảnh. Phim dọc phải căn trục x=540 và nằm trong vùng an toàn nên **thẻ ghi chú đặt cố định** ở đáy (y 1290–1440), đối xứng quanh 540, giữ kiểu thẻ (khung viền đôi + ô "NOTE n" + chữ viết ra trong ~0,35 s). Cột "GENERAL NOTES" không dùng (không đủ chỗ trên khổ dọc). Ghi vào storyboard.

## Ba cấu trúc ứng viên
1. **Một hành trình theo tuyến**: máy bám một lần gõ `car` đi từ ô gõ, xuống một con đường duy nhất trên cây, tới tập kết quả. Rõ cho "đi theo tiền tố" nhưng không đủ chỗ cho phần bộ nhớ và so sánh bisect. Loại.
2. **Các bản sửa đổi REV. A → B → C** (quét → trie → bisect), mỗi REV một bản vẽ, khối tiêu đề điền dần. Hợp "không phải cách duy nhất", nhưng người xem phải nhớ ba bản vẽ liền nhau và trie chỉ có 1/3 thời lượng trong khi là nhân vật chính. Loại.
3. **Một cuộn bản vẽ, một nhân vật (cây trie), máy lướt ngang qua các Fig.** (chọn). Fig. 1 = danh sách 8 từ và câu hỏi (mở bằng bản vẽ **đã hoàn chỉnh**, đủ chữ từ khung 0); Fig. 2 = phương án quét (từng từ được kiểm); Fig. 3 = cây trie, **vẽ từng từ một** khi nói "8 từ, 27 ký tự, 13 node", rồi ở nguyên một Fig. cho nhịp 4–6 (đường kích thước đo đường đi `c-a-r`, vùng cây con tô gạch chéo, cờ `is_word`); Fig. 4 = hai mặt cắt bộ nhớ cạnh nhau (30/104 và 8509/10000); Fig. 5 = danh sách đã sắp xếp + bisect; cuối là một khung gom lại, dấu đóng đỏ.

**Chọn #3.** Mở bằng hình đã đủ thông tin (quy tắc 1 của người dùng), kết bằng chính tờ giấy được đóng dấu.

## Logline và cung
Một cuộn bản vẽ: câu hỏi "autocomplete tìm từ nhanh bằng cách nào?" được trả lời bằng cách vẽ một cái cây, đo đường đi của ba ký tự, rồi tính giá của nó.
- Setup (0–10,8 s): Fig. 1 danh sách 8 từ + ô gõ; Fig. 2 quét từng từ; "trie đi thẳng tới nhánh".
- Giải thích (10,8–38,6 s): Fig. 3 vẽ cây (13 node), đường kích thước `3 bước`, cây con bên dưới `car`, cây con lớn hơn dưới `c`.
- Bước ngoặt (38,9–46 s): `ca` không phải từ nhưng có gợi ý; `car` vừa là từ vừa là tiền tố → cờ `is_word`.
- Cái giá (46,3–58 s): Fig. 4, hai mặt cắt bộ nhớ, **hai tỉ lệ node/ký tự**, không so thẳng 30 với 8509.
- Kết (58,3–73,1 s): bisect cho cùng kết quả trên 9 tiền tố; "không phải cách duy nhất"; dấu đóng đỏ "CHƯA GỒM XẾP HẠNG"; outro.

## Benchmark
- Phần mở đầu **Iron Man (2008) end credits** (Prologue): bản vẽ kỹ thuật tự vẽ, nét vẽ có đầu bút sáng, kích thước chạy theo chuyển động. Học: nhịp vẽ theo thứ tự, mỗi lớp bắt đầu đúng một nhịp. Không lấy: bất kỳ chi tiết Marvel, màu, nhạc.
- **Bản vẽ sáng chế thế kỷ 19 (Fig. 1 / Fig. 2, bóng số)**: ngữ pháp "Fig. n" kể chuyện theo từng tờ. Học: một ý một Fig; bóng số + đường dẫn thay cho chú thích dài. Không lấy: bản vẽ sáng chế cụ thể nào.
- Cấu trúc tham chiếu về nội dung: slide Sedgewick & Wayne 5.2 (cây tries, đường đi theo ký tự). Học: vẽ cạnh = ký tự. Không sao chép hình.

## Bảng màu (xanh–trắng; một màu ngoài xanh dùng đúng một lần)
Giấy cyanotype xanh Prussian không đều, nét trắng xanh nhạt (STYLE.md §3). **Phân cấp bằng độ đậm và độ sáng của nét trắng**, không bằng hue: nét sáng + dày + đầu bút phát sáng = đường/phần "đang xét"; gạch chéo mảnh = cây con; nét mờ (v≈0.45) = phần ngoài đề (nhánh `d`). **Đỏ (tem cao su) chỉ dùng cho dấu đóng ở nhịp 9** ("CHƯA GỒM XẾP HẠNG"); không có chỗ nào khác dùng đỏ hay màu nhấn nào khác. Mọi nhãn mô hình/giả định ("dữ liệu giả định", "tính cả gốc", "suy luận từ thuật toán…") là chữ trắng thường trên hình.

## Danh sách cảnh (mốc từng từ lấy từ `timeline.json`)
| # | Khoảng (nhịp) | Cảnh | Khung / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–6,4 | Fig. 1: tiêu đề (2 dòng) trên đầu tờ; ô gõ `car` → kết quả; danh sách 8 từ, bốn từ khớp bao khung | Trung cảnh đứng yên; đẩy vào ×1,03 trong 6 s | Quy tắc 1 của người dùng: mọi chữ đã hiện từ khung 0. Bốn từ khớp được "ôm" bằng nét đậm theo lời "car, card, care, cart" |
| 2 | 6,4–10,8 | Fig. 2: khối code A, 8 từ chạy thử lần lượt (nhãn "quét: kiểm từng từ") | Lướt ngang sang phải ~0,5 s rồi giữ; đầu bút chạy từng từ | Chuyển Fig. 1 → 2 bằng chính cuộn giấy; 8 lần kiểm là hình của "từng từ" |
| 3 | 10,8–19,9 | Fig. 3: cây trie vẽ từng từ (nét + node), khối code B, dòng số `8 từ · 27 ký tự · 13 node (gồm gốc)` | Lướt ngang; cận vừa vào cây, vẽ chậm từ gốc | Signature: cây mọc từ chữ cái, nhánh `c-a-r` dùng chung bốn từ; node đếm lên 13 |
| 4 | 19,9–27,4 | Cùng Fig. 3: đường kích thước đo `c → a → r`, bộ đếm bước 1·2·3; `cx` dừng sau 1 bước; khối code C; dòng phụ "số bước … bước không phải thời gian" luôn hiện | Máy dịch xuống nhẹ theo đường đi; đầu bút sáng chạy trên cạnh | Đường kích thước sống: số đổi theo chuyển động đúng tinh thần STYLE.md §8 |
| 5 | 27,4–38,9 | Cùng Fig. 3: cây con dưới `car` tô gạch chéo → rồi cây con dưới `c` lớn hơn; khối code D; hai nhãn "tìm node / liệt kê"; nhãn "suy luận từ thuật toán…" | Cú push-in ×1,0 → ×1,06 vào cây con; quay ra ở cuối | Đúng nghĩa "liệt kê tăng theo số node cây con": thấy vùng gạch chéo lớn lên |
| 6 | 38,9–46,3 | Cùng Fig. 3: node `ca` (không đánh dấu), node `car` (vòng đôi `is_word`, vẫn còn node con) | Máy giữ, một chuyển động chính: vòng đôi hiện ở `car` | Bước ngoặt nhỏ: "ca" có gợi ý dù không phải từ |
| 7 | 46,3–58,3 | Fig. 4: hai mặt cắt cạnh nhau, 30 node / 104 ký tự và 8509 node / 10000 ký tự, nhãn "đếm node, không phải byte" · "demo dùng dict mỗi node; sách dùng mảng R link" | Lướt ngang; hai cột đối xứng quanh 540 | "Cái giá": thấy hai tỉ lệ cạnh nhau, không so thẳng hai số lớn |
| 8 | 58,3–67,4 | Fig. 5: danh sách đã sắp xếp, khối code E, ba dòng "trie, quét, bisect: cùng kết quả…", nhãn dữ liệu 973 từ (a, b, c) | Lướt ngang; giữ | "Không phải cách duy nhất" |
| 9 | 67,4–73,1 | Tờ gom lại: dòng chốt, nhãn "Demo dùng ASCII…"; dấu đóng đỏ "CHƯA GỒM XẾP HẠNG" rơi xuống | Kéo ra (pull-out) ×0,9; dấu đóng + rung giấy nhỏ | Một dấu đóng duy nhất, đúng chỗ mang phán quyết |
| 10 | 73,7–76,5 + 1,2 s | Outro: khung tiêu đề "Follow kênh…" + "Giọng đọc tạo bằng TTS (AI)" | Tĩnh | Câu outro cố định |

## Cue map
Nhạc 88 BPM (1 phách = 0,682 s), Rê thứ → Fa trưởng → Sol thứ → La (nửa cadence) → Rê. Hình khoá vào mốc từ của lời đọc (Whisper), không khoá cứng vào lưới nhạc; nhạc dựng từ các sự kiện hình (bước vẽ, bước đếm, đóng dấu). Cú cắt/lướt lớn rơi ở đầu từng nhịp lời đọc (đúng downbeat vì nhạc được viết theo `K.beat n`).

## Bảng âm thanh
| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 Fig. 1 | phòng nhỏ, giấy | bút kỹ thuật (nét), gõ phím nhẹ 3 lần | harpsichord, motif hai nốt (như một "bước") |
| 2 Fig. 2 | giấy | lướt giấy (pan), tick mỗi từ được kiểm | harpsichord + bassoon staccato |
| 3 Fig. 3 | giấy | bút vẽ cạnh/node, click mỗi node (13 lần) | motif lặp thành canon (violins spiccato vào sau 1 phách) |
| 4 | giấy | tick bước 1-2-3, lặng ngắn trước `cx` | canon tiếp, harp arpeggio ở bước 3 |
| 5 | giấy | quét gạch chéo (nét mảnh, dài theo độ dài) | thêm bassoon giữ nốt |
| 6 | giấy | click đôi tại `car` | lặng thật 0,4 s trước "ca không phải từ…" (nhạc + foley = 0) |
| 7 | giấy | hai cột vẽ, tick đếm | glockenspiel (celesta) + cello pizz |
| 8 | giấy | bút vẽ | canon quay lại, bisect thành đường đi ngắn |
| 9 | giấy | **dấu cao su đóng + thump** | cadence đầy đủ trên dấu; lặng thật 0,5 s ngay trước dấu |
| 10 | giấy | — | hợp âm giữ, tắt dần |
Hai lặng thật: trước dấu đóng (nhịp 9) và trước nhịp 6 (xác định bằng ffmpeg silencedetect trên `vo.json`, nơi lời đọc nghỉ).

## Phụ đề và tiêu đề
Tiêu đề = đầu tờ (nhịp 1), 2 dòng Patrick Hand ~58 px, căn tâm 540. Phụ đề = thẻ "NOTE n" (khung viền đôi, ô số, chữ Patrick Hand 40 px viết ra trong ~0,35 s), ≤ 2 dòng × 30 ký tự, ≥ 1,5 s, căn tâm 540 ở y 1290–1440. Số bằng chữ số. Không chip mã tập. Outro: câu cố định trong khung.

## So với demo (viết sau khi đọc `DEMO.md`)
Đã đọc DEMO.md sau khi viết TREATMENT. Khác demo ở 5/6 mục: (1) cấu trúc: một cuộn giấy, một nhân vật chính (trie) và các Fig. nối bằng lướt ngang; (2) mở đầu: toàn bộ thông tin (tiêu đề, ô gõ, kết quả, lưới 8 từ) có ngay khung 0; (3) cảnh đặc trưng: cây 13 node mọc từng từ và vùng cây con gạch chéo; (4) đường máy: lướt ngang trong lúc lời đọc nghỉ + đẩy vào cây con; (5) kết: dấu đóng đỏ "CHƯA GỒM XẾP HẠNG" đúng chữ "hạng." cùng cadence đầy đủ. Giống demo: ngữ pháp blueprint (thứ tự vẽ, Fig., một dấu đóng đỏ) và nhạc baroque harpsichord/bassoon.
