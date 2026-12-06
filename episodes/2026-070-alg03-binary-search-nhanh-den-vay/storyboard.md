# Storyboard — 2026-070-alg03-binary-search-nhanh-den-vay

- **Công cụ chính:** lemo-opuscar, style **`spreadsheet`** (Spreadsheet Film). 1080×1920, 24 fps, trục x=540.
- **Lý do chọn style (theo STYLE.md):** (1) hình chủ đạo của tập là một dải ô đã sắp xếp bị cắt đôi mỗi bước; trong style này ô là điểm ảnh, ô được chọn (selected cell, viền mực + marching ants) là nhân vật chính và nhảy từng ô, đúng cách `mid` nhảy tới phần tử giữa. (2) Native move "hidden columns/rows" (ô bị gạch bỏ rồi gập về 0, số hàng nhảy cóc) biểu diễn đúng "bỏ một nửa phạm vi". (3) Thanh công thức là lời thoại: dòng `low=… high=… mid=…` mỗi bước được "gõ" vào đó. (4) "Một đếm vẽ bằng ô" khớp hàng 20 ô của nhịp 6. (5) Ô gộp (merged cell) làm sân khấu cho câu chốt và outro. Các ứng viên khác bị loại: `blueprint` (bản vẽ kỹ thuật, ô chỉ là trang trí), `telestrator` và `countdown` (cần footage thật), `instruction-manual` (không có "ô hero" nhảy). Chưa style nào trong danh sách đã dùng ở các tập trước.
- **Style khác các tập trước:** dark-keynote, dataviz, game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math (không trùng).
- **Block/component tái sử dụng:** không dùng Hyperframes. Engine của style (`index.html` Canvas 2D: `layout`, `camera`, `drawSheet`, `drawMerged`, `drawSelection`, `refBox`, `typedParts`, `addKeys`). **Lưu ý:** thư viện Lemo trên máy này là sparse clone, **không có `styles/spreadsheet/demo/`** (đã kiểm: `demo/index.html` không tồn tại). Lấy engine bằng `sh ~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh demo spreadsheet` (cần mạng) hoặc dựng theo bảng hàm trong STYLE.md §10 / DEMO.md.
- **Nhạc / SFX:** foley bảng tính (tiếng gõ phím từng ký tự, click + thump ở Enter, tick mỗi lần ô hero nhảy, blip nhỏ mỗi ô được tô, ratchet khi hàng/cột gập). Nhạc office-pop (marimba, bass điện, piano stab), tăng tốc bằng chia phách, không đổi tempo; nhạc ≈ 14 dB dưới lời, −14 LUFS, true peak ≤ −1,5 dBTP. Nhạc/foley chỉ dùng sample CC0 của thư viện; ghi license vào `assets/LICENSES.md` khi dựng. Một "cắt nhạc thật" ≈ 0,3 s ngay trước 47,40 (trước "Nhưng có điều kiện", bước ngoặt từ "nhanh" sang "điều kiện"); âm đầu sau lặng là tiếng gõ phím của thẻ `1. đã sắp xếp`.
- **Giọng đọc:** Hải Đăng (VieNeu, TTS). `assets/audio/vo.vi/vo.json`: **tổng 71,16 s** (outro 68,36–71,16). Phim dự kiến ≈ **72,3 s** (giữ khung cuối ≈ 1,1 s sau outro). Nhãn "Giọng đọc tạo bằng TTS (AI)" ở khung cuối.
- **Script:** `script.vi.md` v1 + mục "Delta sau gate" của `fact-check.md` (m1–m3 đã áp; nhịp 8b KHÔNG đưa vào). Nội dung kỹ thuật không đổi trong storyboard này.

## Nguồn mốc thời gian

Mốc **đầu/cuối nhịp là thật** (`vo.json`: `start`, `start + duration`). Mốc **trong nhịp** (câu/cụm) là **ước theo tỉ lệ số âm tiết**, sai số ±0,3 s; chốt bằng `video/tools/align.py` (Whisper → `words.json`) rồi `prepare.py`, như ALG-01/02. Khoảng thở 0,3 s giữa các nhịp (`gap` = 0,3): nhịp 1 kết thúc 6,16 → nhịp 2 bắt đầu 6,46, v.v.; nhịp 9 kết 67,76 → outro 68,36 (gap 0,6).

| Nhịp | Bắt đầu | Kết thúc | Dài |
|---|---|---|---|
| 1 | 0,00 | 6,16 | 6,16 |
| 2 | 6,46 | 10,62 | 4,16 |
| 3 | 10,92 | 19,96 | 9,04 |
| 4 | 20,26 | 25,94 | 5,68 |
| 5 | 26,24 | 36,00 | 9,76 |
| 6 | 36,30 | 47,10 | 10,80 |
| 7 | 47,40 | 56,20 | 8,80 |
| 8 | 56,50 | 60,90 | 4,40 |
| 9 | 61,20 | 67,76 | 6,56 |
| outro | 68,36 | 71,16 | 2,80 |

Ghi chú `asr_diffs` của `vo.json` (Whisper nghe lệch "high" → "hy", "vượt high" → "vừa thi", "bisect" → "bx", "lốc en" → "lokn"): lỗi nhận dạng, chưa kết luận lỗi phát âm; QA phải **nghe** lại ở nhịp 5 ("lô", "hai", "vượt"), 6 ("ô của lốc en") và 8 ("bai-sếch").

## Chữ trên màn hình (cần delta fact-check)

**A. Chữ nằm trong cột On-screen / VO của script (và Delta sau gate), giữ nguyên chữ, chỉ đổi cách trình bày:**

- Nhịp 1: tiêu đề `Vì sao Binary Search nhanh đến vậy?`; `Tìm lần lượt: tối đa 1.000.000 lần so sánh`; `Chia đôi: tối đa 20 lần so sánh`; "n = 1.000.000 phần tử đã sắp xếp · số lần so sánh do code đếm"; code `find` 11 dòng đúng chuỗi `research/code/onscreen_alg03.py`.
- Nhịp 2: `1 lần so sánh = đọc a[i], đối chiếu với x`; "bằng · nhỏ hơn · lớn hơn" (trình bày thành 3 ô cạnh nhau, dấu "·" bỏ vì ranh giới ô thay thế).
- Nhịp 3: 16 số `2 5 8 11 14 17 20 23 26 29 32 35 38 41 44 47`; `low=0 high=15 mid=7`; `a[mid]=23 < 38 → low = mid + 1`; "tìm x = 38".
- Nhịp 4: "Khoảng cần xét trước mỗi bước: 16 → 8 → 4 → 1"; `low=8 high=15 mid=11 · 35 < 38`; `low=12 high=15 mid=13 · 41 > 38`; `low=12 high=12 mid=12 · 38 = 38 → thấy`; "chia đôi: 4 lần" · "tuần tự: 13 lần".
- Nhịp 5: code `find` highlight (4 dòng theo script); "bất biến: x nếu có thì nằm trong a[low..high]".
- Nhịp 6: "Bảng tối đa (số lần so sánh)"; hàng `16 · 16 · 5`, `1.000 · 1.000 · 10`, `1.000.000 · 1.000.000 · 20`, `1.000.000.000 · 1.000.000.000 · 30 (theo công thức)`; tiêu đề cột `tuần tự`, `chia đôi`; `⌊log₂ n⌋ + 1`; `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576`; "20 là trường hợp xấu nhất; tìm 38 chỉ cần 4"; `O(log n)`, `O(n)` (VO nhịp 6).
- Nhịp 7: `1. đã sắp xếp`; `2. truy cập theo chỉ số nhanh (mảng, list Python)`; "Ví dụ chưa sắp xếp:" `[8, 2, 14, 5, 11, 17, 20, 23]`; "find bỏ sót: 8 và 14"; SourceTag `Java Arrays.binarySearch`: "If it is not sorted, the results are undefined."
- Nhịp 8: `bisect_left(a, 38)` → "vị trí chèn" `12`; "có hay không: kiểm i < len(a) và a[i] == x" (theo Delta m2); SourceTag "Python docs `bisect`".
- Nhịp 9: `Đã sắp xếp + mỗi lần bỏ ít nhất khoảng một nửa = tối đa 20 lần với 1.000.000 phần tử` (theo Delta m1; tách thành 3 ô và 2 toán tử `+`, `=`); "tuần tự: tối đa 1.000.000 · chia đôi: tối đa 20".
- Outro: "Follow kênh và ấn thích để không bỏ lỡ video mới!"; nhãn "Giọng đọc tạo bằng TTS (AI)".

**B. Chữ/hình MỚI (không có trong cột On-screen của script), cần fact-checker soát:**

| # | Nhịp / mốc | Chữ hoặc hình mới | Loại | Nguồn kiểm / ghi chú |
|---|---|---|---|---|
| N1 | mọi nhịp | Vỏ bảng tính: chữ cái cột `A B C D E…`, số hàng, địa chỉ trong ô tên (name box, vd. `C9` theo vị trí ô hero), ký hiệu `fx`, tên thẻ sheet generic (`Sheet 1`) | vỏ giao diện | Không khẳng định kỹ thuật; không nhãn thương hiệu. Địa chỉ ô chỉ là trạng thái của vỏ |
| N2 | 3, 4, 8 | Tiêu đề cột của dải: `i` (chỉ số) và `a[i]` | nhãn | `a[i]` có trong script nhịp 2; `i` là chỉ số của `a[i]` (script nhịp 8 cũng dùng `i`) |
| N3 | 3, 4, 5 | Thẻ `low`, `mid`, `high` đặt cạnh hàng tương ứng | nhãn | Đủ biến trong code; vị trí trùng `output.txt` [E1] mục A (bước 1–4) |
| N4 | 4 | Hàng 13 ô tuần tự: mỗi ô giữ giá trị nhạt `1…13` (đếm lần so sánh) | hình + số | 13 [E1]; chữ số 1–13 chỉ là đếm. Cần xác nhận không gây hiểu "mảng có 13 phần tử" (ô không có `a[i]`) |
| N5 | 4 | Ô bị bỏ chuyển xám + gạch ngang, rồi gập hàng về 0 (hidden rows) | hình, không chữ | Biểu diễn `low = mid + 1` / `high = mid - 1`; số hàng giữ đúng thứ tự (phần còn lại 16 → 8 → 4 → 1) |
| N6 | 5 | Dải 16 ô thu nhỏ (giá trị `2…47` như nhịp 3) có khoảng `low…high` tô lime; low di chuyển 0 → 8 → 12, high 15 → 12 (đúng bước của ví dụ 38) | hình | E1 mục A. **Không** vẽ trạng thái `low > high` (không có trong E1 với x = 38) |
| N7 | 5 | Thanh công thức lặp lại đúng dòng code đang highlight | chữ lặp | Trùng code đã kiểm |
| N8 | 6 | Hàng 20 ô, mỗi ô giữ giá trị nhạt `1…20` (đếm lần gấp đôi), ô 1–19 tô lime nhạt (còn nhỏ hơn 1.000.000), ô 20 tô amber (vượt) | hình + số | VO nhịp 6 ("20 lần mới vượt một triệu"); `2^19 < 1.000.000 < 2^20` [E1]; giữ nghĩa "vượt" (strict), không dùng "đạt" |
| N9 | 6 | Ô nhãn độ phức tạp trên tiêu đề cột: `O(n)` trên `tuần tự`, `O(log n)` trên `chia đôi` | nhãn | VO nhịp 6 ("Đó là O(log n); tìm lần lượt là O(n)") |
| N10 | 7 | Ô đánh dấu "bỏ sót" (đỏ) trên hai ô `8` và `14` của mảng chưa sắp xếp | nhãn | "bỏ sót" có trong script nhịp 7; E1 mục E |
| N11 | 8 | Dải 16 ô có hàng chỉ số `0…15` phía trên; ô `12` (giá trị 38) sáng | hình + số | E1 mục D (`bisect_left(a16, 38) = 12`); giá trị mảng cùng nhịp 3 |
| N12 | 9 | Dải ô thu nhỏ 16 ô, ô cuối (47) mờ, ô 38 sáng | hình | Trang trí lặp N6, không chữ mới |
| N13 | 2 | Mũi tên vẽ từ ô `a[i]` tới ô `x` | hình | Script nhịp 2 ("ô a[i] sáng lên, mũi tên tới x") |

Không có chữ nào khác ngoài A và B. **Đã kiểm theo yêu cầu:** giữ chữ "vượt" (không đổi thành "đạt"/"bằng"); giữ "tối đa" ở nhịp 1, 6 (bảng + chú thích), 9; giữ "nhiều nhất một nửa" (VO nhịp 4, không lên hình) và "ít nhất khoảng một nửa" (nhịp 9 hình + phụ đề); nhãn "theo công thức" trên hàng n = 1.000.000.000 (bắt buộc còn trên frame render); **không** có chữ "đúng một nửa" ở bất kỳ đâu (kể cả phụ đề, địa chỉ ô, ghi chú); **không** có nhịp 8b; không chip mã tập (không "ALG · 03"); số bằng chữ số trên hình và phụ đề; không có `→` vẽ bằng nét nếu font thiếu glyph (xem rủi ro 2).

## Phân bố phần tử trên màn hình (kích thước, không chồng nhau)

Khổ 1080×1920. Vỏ bảng tính **cố định, không zoom**; chỉ các ô (sheet) cuộn/zoom. Vùng chữ: x 180–900, y 250–1470; phụ đề đáy ≤ y 1440. Đơn vị ô: 140×48 px (≈ 2,9 : 1). Mọi "cụm chính" có tâm bbox tại x=540.

- Vỏ (shell): thanh tiêu đề y 0–56; thanh công cụ y 56–230 (khối xám, **không chữ**); ô tên + thanh công thức y 250–306 (ô tên x 180–290, `fx`, ô công thức x 300–900, chữ mono 30 px); hàng chữ cột y 312–346; thẻ sheet + thanh trạng thái y 1800–1920 (không chữ ngoài "Sheet 1"). Dải số hàng x 0–60 chỉ ở **bên trái** (vỏ giao diện); trục bố cục vẫn là x=540, không phải tâm vùng ô (570). Ghi vào mục "lệch có chủ ý".
- Vùng ô (sheet): y 350–1330; phụ đề (ô ghi chú vàng nhạt, 2 dòng × ≤ 30 ký tự, Inter 40) y 1336–1436, **căn giữa x=540**.
- Cột của dải (nhịp 3, 4): `low` x 190–330 · `i` 330–470 · `a[i]` 470–610 · `mid` 610–750 · `high` 750–890 (5 cột × 140, tâm cụm = 540, tâm cột `a[i]` = 540).
- Cỡ chữ: tiêu đề 60 px (2 dòng; thấp hơn 64 px của docs/04, ghi mục lệch); số trong thẻ hook 64 px; chữ nhãn ≥ 30 px; code 34 px mono (≤ 24 ký tự ≈ 490 px, ô code 560 px x 260–820, lề 35 px hai bên để bbox chữ dài nhất có tâm 540); số/đếm trong ô nhạt 26 px (giá trị ô, không phải chữ cần đọc lúc nói).

## Beats

Chú thích cột "Chuyển động": **camera** = cuộn/zoom của sheet (vỏ đứng yên). Mọi `t` trong cột Thời gian là **mốc thật** (đầu/cuối nhịp) hoặc **≈ ước** (trong nhịp).

| Beat | Thời gian (s) | Visual (ô, vị trí) | Chuyển động | Text overlay (biến) | Âm thanh |
|---|---|---|---|---|---|
| **B1 hook** | 0,00–6,16 | **Frame 0 hiện đủ.** Từ trên xuống, tâm 540: tiêu đề ô gộp A..E y 350–486 (60 px, 2 dòng); nhãn n y 496–566 (30 px, 2 dòng); **hai thẻ cạnh nhau** y 580–800: trái x 190–530 (indigo, chữ trắng) "Tìm lần lượt: tối đa / 1.000.000 / lần so sánh", phải x 550–890 (lime, chữ mực) "Chia đôi: tối đa / 20 / lần so sánh" (số 64 px, đủ cả hai mép); khối code `find` 11 dòng y 816–1290 (ô 260–820, thấy đủ hai mép). Thanh công thức trống, con trỏ nháy 4 Hz | **Camera khoá (zoom 1,0), không cận cảnh.** ≈ 2,1: thẻ trái nhấp trắng 0,12 s ("một triệu lần"); ≈ 4,4: thẻ phải nhấp trắng ("hai mươi"). Ô hero (viền mực) nằm ở ô `20`. Hết nhịp: ô hero hop sang A1 | `title`, `hook_card_seq`, `hook_card_bin`, `hook_label_n`, `code_find` | Tick nhẹ lúc nhấp; nhạc vào ở 0,00 |
| **B2** | 6,46–10,62 | Sheet **cuộn xuống** tới vùng định nghĩa (sheet hop một nhịp, không dissolve). Ô gộp lớn `1 lần so sánh = đọc a[i], đối chiếu với x` (y 400–520, 2 dòng, 40 px); dưới: ô `a[i]` (x 470–610, y 580–640) và ô `x` (x 470–610, y 740–800) nối bằng mũi tên đứng vẽ nét giữa (N13); hàng 3 ô (y 860–920): `bằng` · `nhỏ hơn` · `lớn hơn` (3 ô × 180 px, x 270–810, đối xứng quanh 540) | Cuộn (6,46–6,9 ≈). ≈ 7,6 ("đọc"): ô `a[i]` sáng; ≈ 8,8 ("đối chiếu"): mũi tên chạy tới `x`; ≈ 9,6–10,4: 3 ô dưới lần lượt nhấp | `compare_def`, `cmp_eq`, `cmp_lt`, `cmp_gt` | Tick khi hero nhảy; blip nhỏ mỗi ô nhấp |
| **B3** | 10,92–19,96 | Sheet cuộn tới vùng dải. Hàng đầu y 350–406 ô gộp `tìm x = 38` (tâm 540); tiêu đề cột `i` · `a[i]` y 410–458 (hai tiêu đề cột `low`/`mid`/`high` trống); dải 16 hàng y 460–1228 (48 px/hàng): cột `i` 0–15, cột `a[i]` `2 5 8 … 47`. Ô kết quả y 1240–1296: `a[mid]=23 < 38 → low = mid + 1` (tâm 540, ≈ 450 px). Thanh công thức: `low=0 high=15 mid=7` | **Camera khoá.** 10,92–12,0: dải được **tô theo vòng/quét** từ trên xuống (blip tăng cao độ). ≈ 12,3 ("tìm 38"): `tìm x = 38` gõ vào ô gộp. ≈ 13,9 ("Phần tử ở giữa"): thẻ `low` ở hàng 0, `high` ở hàng 15 hiện; ô hero nhảy 0 → 15 rồi về hàng 7 (`mid`), thanh công thức gõ `low=0 high=15 mid=7`; ô `a[mid]=23 < 38` hiện. ≈ 16,2 ("mọi phần tử bên trái"): hàng 0–7 xám dần; ≈ 18,3 ("bỏ cả nửa đó"): gạch ngang hàng 0–7 (kể cả `mid`) + `→ low = mid + 1` gõ vào cuối ô kết quả; thẻ `low` hop từ hàng 0 xuống hàng 8 | `x_target`, `strip_values`, `step_bar`, `step_result` | Phím gõ từng ký tự; tick từng hop; ratchet nhỏ khi gạch |
| **B4** | 20,26–25,94 | Cùng vùng dải, **không cuộn**. Dưới dải thêm hàng (neo vào sheet) `Khoảng cần xét trước mỗi bước: 16 → 8 → 4 → 1` (30 px, 2 dòng, y ≈ 1240–1310 trước khi gập). Sau mỗi lần gập hàng, mọi ô bên dưới **đi lên** (ô đệm nối bám theo sheet). Trạng thái cuối nhịp: dải còn 1 hàng sáng (`12 / 38`, hero amber, thẻ `low` `mid·high`), dưới nó theo thứ tự: hàng khoảng, hàng 13 ô tuần tự (ô 40 px, N4), hai ô chip (x 190–530 lime "chia đôi: 4 lần", x 550–890 indigo "tuần tự: 13 lần", y trên 1336 nhường phụ đề) | **Hidden rows (native move).** ≈ 20,3: hàng 0–7 gập về 0 trong 0,5 s (double rule ở lề số hàng), phần còn 8 hàng, thanh công thức gõ bước 2 `low=8 high=15 mid=11 · 35 < 38` (hero → hàng 11). ≈ 21,3: hàng 8–11 xám→gập (còn 4), bước 3 `low=12 high=15 mid=13 · 41 > 38`. ≈ 22,3: hàng 13–15 gập (còn 1), bước 4 `low=12 high=12 mid=12 · 38 = 38 → thấy`; ô `38` tô amber, nhấp trắng. Các số 16 → 8 → 4 → 1 gõ dần vào ô khoảng cùng mỗi lần gập (không gõ trước). ≈ 23,3 ("Chỉ bốn lần"): chip `chia đôi: 4 lần` hiện. ≈ 24,7 ("Tìm lần lượt mất 13 lần"): 13 ô tuần tự được tô **quét 1→13** (blip lên cao độ), đúng nhịp 1 ô ≈ 0,09 s, rồi chip `tuần tự: 13 lần` | `range_chain`, `step2..4_bar`, `chip_bin_4`, `chip_seq_13` | Ratchet mỗi lần gập (3 lần, tăng cao độ), ding nhỏ ở `38 = 38`; blip từng ô tuần tự |
| **B5** | 26,24–36,00 | Sheet cuộn tới vùng code: ô code `find` y 380–850 (cùng ô như B1, 11 dòng, hero viền mực chạy theo dòng được highlight, nền dòng highlight amber nhạt); dải ô thu nhỏ ngang y 900–960 (16 ô × 44 = 704, x 188–892), tâm 540, hàng thẻ `low`/`high` dưới dải y 970–1020; ô gộp subline y 1060–1150 (2 dòng, 30 px): `bất biến: x nếu có thì nằm trong a[low..high]` | **Camera khoá.** Highlight theo VO (mốc ≈): 26,3 dòng 2 `low, high = 0, len(a) - 1` (thanh công thức lặp dòng đó; khoảng `low…high` = cả 16 ô tô lime); ≈ 28,6 ("nếu số cần tìm có trong mảng") subline gõ vào; ≈ 32,2 `mid = (low + high) // 2`; ≈ 33,0 ("dời low lên") `low = mid + 1` và thẻ `low` 0 → 8 → 12; ≈ 33,9 ("kéo high xuống") `high = mid - 1` và thẻ `high` 15 → 12; ≈ 34,8 ("Low vượt high") `while low <= high` được highlight (**chỉ dòng code, không vẽ trạng thái low > high**). Không có dòng nào khác được highlight | `code_find`, `strip_mini`, `tag_lo`, `tag_hi`, `invariant_note` | Tick theo dòng; phím gõ ở subline |
| **B6** | 36,30–47,10 | Sheet cuộn tới vùng bảng. Từ trên: ô gộp "Bảng tối đa (số lần so sánh)" y 360–420; hàng tiêu đề cột (hai dòng) y 430–520: `n` · `tuần tự` / `O(n)` · `chia đôi` / `O(log n)` (cột 240 × 3 = 720, x 180–900); 4 hàng bảng y 520–830 (hàng 4 cao 100 vì có nhãn `(theo công thức)` 28 px ở ô chia đôi); ô `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576` y 850–900 (1 dòng, 28 px, ≈ 650 px); hàng 20 ô đếm (N8) y 920–970 (20 × 36 = 720); chú thích "20 là trường hợp xấu nhất; tìm 38 chỉ cần 4" y 1000–1090 (2 dòng, 30 px). Thanh công thức: `⌊log₂ n⌋ + 1` | **Camera khoá.** ≈ 36,5–40,2 ("Cứ gấp đôi danh sách…"): bảng điền từng hàng (ô cột `chia đôi` nhích 5 → 10 → 20 → 30, ô `tuần tự` tăng vọt, mỗi hàng nhấp trắng 0,12 s); thanh công thức gõ `⌊log₂ n⌋ + 1` lúc ≈ 38,6 ("tăng thêm một"). ≈ 40,4 ("Gấp đôi từ 1"): hero nhảy vào hàng `1.000.000`, hàng này tô amber nhạt (chỉ hàng này); 40,6–43,1: 20 ô đếm được tô **từng ô** (1–19 lime nhạt), ô `2^19…2^20` gõ ở ≈ 42,0; ≈ 43,2 ("vượt"): ô 20 tô amber + nhấp trắng; ≈ 43,6–44,4 ("nên tối đa là 20"): ô `20` của bảng nhấp; chú thích hiện ≈ 44,0. ≈ 44,8 `O(log n)` hiện trên `chia đôi`; ≈ 46,2 `O(n)` hiện trên `tuần tự` | `table_max`, `formula_bar_log`, `bound_pow2`, `count_row_20`, `note_worst`, `tag_big_o` | Blip mỗi ô đếm tăng cao độ (20 ô), ding ở ô 20 |
| **B7** | 47,40–56,20 | **7a (47,40–53,20)** sheet cuộn tới vùng điều kiện: thẻ 1 ô gộp `1. đã sắp xếp` y 380–470 (x 190–890); thẻ 2 `2. truy cập theo chỉ số nhanh (mảng, list Python)` y 490–620 (2 dòng, 30 px). **7b (53,20–56,20)**: cuộn lên ≈ 420 px: thẻ 1 còn ở y 350–430 (phóng nhẹ ×1,15 quanh x=540); ô nhãn "Ví dụ chưa sắp xếp:" y 450–500; mảng 8 ô `[8, 2, 14, 5, 11, 17, 20, 23]` y 510–590 (8 × 80 = 640, x 220–860); ô "find bỏ sót: 8 và 14" y 610–670; SourceTag y 700–830 (3 dòng, 28 px) | 7a: ≈ 47,9 thẻ 1 gõ vào, hero nhảy sang thẻ 2 ≈ 50,0 ("truy cập được phần tử giữa ngay"). 7b: ≈ 53,3 ("Nếu chưa sắp xếp") mảng gõ vào, ≈ 54,6 ("sai") hai ô `8` và `14` tô đỏ + nhãn "bỏ sót" (màu đỏ chỉ ở nhịp này); SourceTag hiện ≈ 55,0 và còn trong khung ≥ 1,2 s | `cond_1`, `cond_2`, `unsorted_label`, `unsorted_array`, `missed_note`, `source_java` | **Cắt nhạc ≈ 0,3 s trước 47,40**; phím gõ mở nhịp; click đỏ nhỏ ở "bỏ sót" |
| **B8** | 56,50–60,90 | Sheet cuộn tới vùng bisect. Ô `bisect_left(a, 38)` y 380–450 (mono 40, ≈ 430 px, tâm 540); ô `vị trí chèn` y 520–580 (x 330–540) và ô `12` y 520–580 (x 540–750), tâm cụm 540; hàng chỉ số `0…15` y 640–680 (26 px, nhạt), dải giá trị 16 ô y 680–730 (44 × 16 = 704, x 188–892); chú thích "có hay không: kiểm i < len(a) và a[i] == x" y 770–860 (2 dòng, 30 px); SourceTag y 890–940 | ≈ 56,6: công thức gõ vào ô (phím gõ); ≈ 58,4 ("vị trí chèn"): `12` hiện, ô số 12 trên dải sáng amber (hero nhảy tới đó); ≈ 59,8 ("không phải có hay không"): chú thích hiện, SourceTag hiện ≈ 60,2 | `bisect_call`, `insert_label`, `insert_idx_12`, `bisect_note`, `source_bisect` | Phím gõ, tick hero, ding nhỏ ở 12 |
| **B9** | 61,20–67,76 | Sheet cuộn về gần đầu. **Ô gộp làm sân khấu**: ba ô xếp dọc, tâm 540: ô 1 `Đã sắp xếp` y 400–470 (x 330–750); toán tử `+` y 470–510; ô 2 `mỗi lần bỏ ít nhất khoảng một nửa` y 510–620 (2 dòng, 36 px, x 230–850); `=` y 620–660; ô 3 `tối đa 20 lần với 1.000.000 phần tử` y 660–780 (2 dòng, 44 px, lime). Dưới: hai thẻ hook quay lại y 830–1040: trái "tuần tự: tối đa 1.000.000" (indigo), phải "chia đôi: tối đa 20" (lime), cùng vị trí/đối xứng như B1. Dải ô thu nhỏ y 1080–1140 (16 ô × 44, tâm 540, ô `38` sáng) | **Camera khoá.** 61,3–63,2: ô 1 gõ vào; 63,3–65,3: `+`, ô 2 gõ vào; 65,5–67,2: `=`, ô 3 gõ vào (số `20`, `1.000.000` pop 30%). ≈ 66,6: hai thẻ hook hiện lần lượt (indigo trước, lime sau) | `takeaway_1..3`, `op_plus`, `op_eq`, `final_card_seq`, `final_card_bin` | Phím gõ từng ô; ding ở ô 3; không nhạc cao trào |
| **B10 outro** | 68,36–71,16 (+ giữ ≈ 1,1 s) | Ba ô của B9 **gộp thành một ô gộp lớn** (merged cell expands) y 560–900 (x 190–890); câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" 3 dòng, 52 px, tâm 540; nhãn "Giọng đọc tạo bằng TTS (AI)" 30 px y ≈ 1000 (tâm 540). Hai thẻ hook thu nhỏ về hàng 2 ô gập (không che chữ) | Ô gộp mở ra 68,36–68,8; chữ outro **gõ theo mốc từng từ** (Follow ≈ 68,4 … mới ≈ 70,9; lấy từ `words.json`); nhãn TTS hiện ≈ 71,0; giữ khung đến ≈ 72,3; nhạc tan còn một nốt | `outro_text`, `tts_label` | Phím gõ theo từng từ; nốt cuối |

## Phụ đề (mốc ước, chốt bằng `words.json`)

Ô ghi chú vàng nhạt, viền mực, tam giác đỏ ở góc; **căn giữa x=540**; 2 dòng × ≤ 30 ký tự; Inter 40 px; đáy ≤ 1440; mỗi cụm ≥ 1,5 s; số viết bằng **chữ số**; không phụ đề trong outro (chữ đã trên bảng; `.srt` vẫn có cả câu outro). Một dòng tiếng Việt (không có dòng tiếng Anh thứ hai trong bản vi; bản en là biến).

| Nhịp | Mốc (s) | Dòng 1 / Dòng 2 |
|---|---|---|
| 1 | 0,00–2,10 | Tìm một số trong 1 triệu / số đã sắp xếp. |
| 1 | 2,10–4,30 | Tìm lần lượt, tối đa / 1 triệu lần so sánh. |
| 1 | 4,30–6,16 | Chia đôi, tối đa / 20 lần. |
| 2 | 6,46–8,70 | Một lần so sánh là đọc / một phần tử rồi đối chiếu |
| 2 | 8,70–10,62 | với số cần tìm, / cho cả hai cách. |
| 3 | 10,92–13,70 | Thử với 16 số đã sắp xếp, / tìm 38. |
| 3 | 13,70–16,00 | Phần tử ở giữa / nhỏ hơn 38. |
| 3 | 16,00–18,30 | Vì đã sắp xếp, mọi phần tử / bên trái nó cũng nhỏ hơn, |
| 3 | 18,30–19,96 | nên bỏ cả nửa đó. |
| 4 | 20,26–21,70 | Mỗi lần so sánh, khoảng / cần xét co lại |
| 4 | 21,70–23,20 | còn nhiều nhất một nửa. |
| 4 | 23,20–25,94 | Chỉ 4 lần là thấy. / Tìm lần lượt mất 13 lần. |
| 5 | 26,24–28,50 | Hai chỉ số low và high / giữ một điều: |
| 5 | 28,50–30,20 | nếu số cần tìm có trong mảng, |
| 5 | 30,20–32,00 | nó nằm trong khoảng / từ low đến high. |
| 5 | 32,00–34,00 | Phần tử giữa nhỏ hơn thì / dời low lên, |
| 5 | 34,00–36,00 | lớn hơn thì kéo high xuống. / Low vượt high nghĩa là không có. |
| 6 | 36,30–38,50 | Cứ gấp đôi danh sách, / số lần so sánh tối đa |
| 6 | 38,50–40,40 | chỉ tăng thêm 1. |
| 6 | 40,40–43,00 | Gấp đôi từ 1, phải 20 lần / mới vượt 1 triệu, |
| 6 | 43,00–45,40 | nên tối đa là 20. / Đó là O(log n); |
| 6 | 45,40–47,10 | tìm lần lượt là O(n). |
| 7 | 47,40–48,90 | Nhưng có điều kiện. |
| 7 | 48,90–50,80 | Danh sách phải sắp xếp, / và phải truy cập được |
| 7 | 50,80–53,20 | phần tử giữa ngay, như / mảng hay list Python. |
| 7 | 53,20–56,20 | Nếu chưa sắp xếp, kết quả / sai chứ không chỉ chậm. |
| 8 | 56,50–58,30 | Python có sẵn module bisect, |
| 8 | 58,30–60,90 | nhưng nó trả vị trí chèn, / không phải có hay không. |
| 9 | 61,20–63,20 | Tóm lại: dữ liệu đã sắp xếp, |
| 9 | 63,20–65,40 | mỗi lần so sánh bỏ ít nhất / khoảng một nửa, |
| 9 | 65,40–67,76 | nên 1 triệu phần tử chỉ cần / tối đa 20 lần. |

Cấm ngắt dòng giữa: "1 triệu", "20 lần", "O(log n)", "a[low..high]", "tối đa 20". Chuẩn hoá NFC, tách bằng `split(' ')`. Phụ đề này **thay đổi nhẹ** "một triệu" → "1 triệu", "bốn" → "4", "một" → "1" (quy tắc chữ số của người dùng); `.srt` nên cùng.

## Sơ đồ kỹ thuật cần dựng (cho motion-producer)

Bố cục khung B1 (frame 0, y theo thế giới = màn hình, camera khoá):

```
x:  0   180            540            900  1080
y=0  [ title bar ]                        (vỏ, không chữ)
 56  [ toolbar: khối xám, không chữ ]
250  [Name box][fx][ thanh công thức: trống, con trỏ nháy ]
312  [   | A | B | C | D | E |  hàng chữ cột ]
350       Vì sao Binary Search        (ô gộp A..E, 60 px)
          nhanh đến vậy?
496       n = 1.000.000 phần tử đã sắp xếp ·
          số lần so sánh do code đếm
580  ┌──────────────┐ ┌──────────────┐
     │ Tìm lần lượt:│ │ Chia đôi:    │
     │ tối đa       │ │ tối đa       │
     │ 1.000.000    │ │ 20           │
     │ lần so sánh  │ │ lần so sánh  │
800  └─indigo 190-530┘ └─lime 550-890┘     (tâm 540)
816  ┌ def find(a, x): ... return -1 ┐      (ô 260-820, 11 dòng)
1290 └────────────────────────────────┘
1336  [ phụ đề: ô ghi chú, tâm 540 ]  ≤ 1440
```

Dải B3/B4 (5 cột × 140, tâm cụm 540, cột `a[i]` tâm 540):

```
      low(190-330) | i(330-470) | a[i](470-610) | mid(610-750) | high(750-890)
 y460                  0           2
 ...                   7          23   <- mid        (hero = ô a[i] hàng 7)
 ...                  12          38
 y1228                15          47                    high
 y1240  [ ô kết quả: a[mid]=23 < 38 → low = mid + 1 ]   (tâm 540)
```

Luồng cảnh (camera cuộn là chuyển cảnh, không dissolve):

```mermaid
flowchart LR
  B1[hook: 2 thẻ + code] -->|cuộn| B2[định nghĩa 1 lần so sánh]
  B2 -->|cuộn| B3[dải 16 ô, bỏ nửa trái]
  B3 --> B4[gập hàng 16-8-4-1, so với 13]
  B4 -->|cuộn| B5[code + dải low/high]
  B5 -->|cuộn| B6[bảng 5-10-20-30, 20 ô đếm]
  B6 -->|cắt nhạc, cuộn| B7[2 điều kiện, ví dụ bỏ sót]
  B7 -->|cuộn| B8[bisect_left, vị trí chèn 12]
  B8 -->|cuộn| B9[câu chốt trong ô gộp]
  B9 -->|ô gộp mở rộng| B10[outro + nhãn TTS]
```

## Chỗ lệch tâm / tràn có chủ ý (ghi để QA)

1. **Dải số hàng trái (x 0–60) và vỏ giao diện** là của bảng tính (không đối xứng bên phải). Trục bố cục chung vẫn x=540; tâm vùng ô (570) **không** dùng làm trục. Chữ chỉ nằm trong x 180–900.
2. **Thanh công cụ y 56–230 và thanh trạng thái y ≥ 1800** có thể bị UI nền tảng che; không có chữ quan trọng ở đó (thanh công thức y 250–306 nằm trong vùng an toàn).
3. **Phụ đề căn giữa x=540** (style gốc: ô ghi chú đặt trái dưới, hai dòng cn/en), một dòng ngôn ngữ; ghi chú nằm trong ô vàng nhạt, đáy ≤ 1440.
4. **Cuộn sheet giữa các nhịp**: hạt mờ chuyển động dọc, không chữ cần đọc lúc cuộn (hop ≤ 0,45 s); phụ đề giữ yên.
5. **B7b phóng thẻ ×1,15** quanh x=540 (thông tin đã hiện trọn ở 7a trước đó).
6. **Cỡ chữ thấp hơn docs/04:** tiêu đề 60 px (docs 64), phụ đề 40, code 34 (docs 44/36), vì khung đối xứng 720 px; mục mở chờ chủ kênh như các tập trước. Chữ nhãn ≥ 30 px; riêng số trong ô đếm nhạt 26 px (giá trị ô, không phải chữ đọc theo lời).
7. **Thanh công thức dùng chữ Python/giá trị bước**, không dùng cú pháp công thức bảng tính (`=AVERAGE(…)`), để khớp luật "code ví dụ là Python 3" và để không thêm khẳng định. Ngoại lệ có chủ ý: `⌊log₂ n⌋ + 1` ở nhịp 6.
8. **Ô giá trị 140×48** (≈ 2,9 : 1, đúng tỉ lệ style); các ô gộp có tỉ lệ khác.
9. **Hàng gập (hidden rows)** làm các ô bên dưới đi lên trong B4: đây là reflow thật của sheet, không phải lệch bố cục; kiểm tâm sau mỗi lần gập.
10. **Màu:** indigo = tuần tự, lime = chia đôi/phần còn lại, amber = hero/`mid`/kết quả thắng, đỏ = chỉ "bỏ sót" ở nhịp 7 (không có nghĩa "lỗi" ở chỗ khác), xám = ô đã bị bỏ. Không hai phần tử cùng màu nhấn trong cùng khung ngoài cặp thẻ hook.

## Rủi ro phải soát trên frame (cho producer và QA)

1. Tâm bbox của: tiêu đề, hai thẻ hook (190–530, 550–890), ô code (bbox chữ dài nhất), cụm 5 cột (190–890), bảng 3 cột (180–900), mảng 8 ô nhịp 7 (220–860), dải 16 ô thu nhỏ (188–892), ô gộp B9/B10 = 540 ± 1 (đo `actualBoundingBox`).
2. **Glyph:** Inter và IBM Plex Mono phải có `→`, `⌊ ⌋`, `₂`, dấu tiếng Việt; nếu thiếu thì dùng font OFL khác chỉ cho ký tự đó, **không đổi chữ** (không viết lại thành "floor(log2 n)" hay "->" nếu chữ mới chưa qua delta). Tắt ligature của mono (`letterSpacing` ≠ 0) để `<=`, `==`, `//` không bị ghép.
3. 11 dòng code ≤ 24 ký tự ở 34 px: kiểm không xuống dòng.
4. Hàng 4 của bảng (`1.000.000.000`) vừa cột 240 px; nhãn `(theo công thức)` còn trong khung ở **mọi** frame của hàng đó.
5. Hold các chữ chứa số mà lời đọc dùng ≥ 1,2 s (nhịp 6: `20`, `2^19…2^20`; nhịp 4: `4`, `13`).
6. B4 chuỗi `16 → 8 → 4 → 1` chỉ hiện đủ **sau** lần gập thứ ba; không hiện số chưa tới.
7. B5 không vẽ `low > high`; B8 chú thích đủ `i < len(a)`.
8. Nghe lại: "lô/hai", "vượt", "ô của lốc en", "bai-sếch" (xem `asr_diffs`).
9. Phụ đề ngắn dưới 1,8 s (≥ sàn 1,5 s): 38,50–40,40 (1,9 ok); 47,40–48,90 (1,5, sát sàn); cần kiểm sau khi có `words.json`.

## Thiết kế để tái sử dụng giữa các ngôn ngữ

Mọi chữ là biến (cột "Text overlay (biến)": `title`, `hook_card_seq`, `step_result`, …). Số, code và công thức cố định, không biến. Chữ không bake vào hình; nhãn thương hiệu không có. Bản en: đổi chữ trong vỏ (name box giữ nguyên địa chỉ ô), phụ đề một dòng en; layout giữ nguyên, chỉ cần kiểm các ô nhãn (`1. đã sắp xếp`…) vừa độ rộng.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Vì sao Binary Search nhanh đến vậy?
- **Mô tả:** Với danh sách đã sắp xếp, mỗi lần so sánh với phần tử giữa bỏ ít nhất khoảng một nửa phần còn lại. Nên với 1.000.000 phần tử, tìm kiếm chia đôi (binary search) cần tối đa 20 lần so sánh, còn tìm lần lượt cần tối đa 1.000.000 lần (số liệu do code đếm). Điều kiện: danh sách phải sắp xếp và truy cập phần tử theo chỉ số nhanh; nếu chưa sắp xếp, kết quả có thể sai chứ không chỉ chậm. Video còn nhắc `bisect` trong Python: nó trả vị trí chèn, không phải có hay không. Nguồn: Sedgewick và Wayne, Algorithms 4th ed. (mục 3.1), tài liệu Python (`bisect`), OpenJDK `Arrays.binarySearch`, MIT 6.006. Giọng đọc được tạo bằng TTS.
- **Hashtag:** #binarysearch #thuattoan #laptrinh #python #algorithms #hoclaptrinh #alg03 #Shorts
- **Ghi chú cho publisher-prep:** không viết "luôn 20 lần" hay "nhanh hơn một triệu lần" (số "50.000 lần" đã bị loại khỏi script); giữ "tối đa". Chân mô tả series (nếu `series/tech-shorts` định) chưa có file riêng; hỏi lại. Mô tả trên chưa qua fact-check như văn bản đăng bài (cần delta khi chốt). Nhãn nội dung AI/TTS theo `docs/04-platform-specs.md`.

## Ghi chú cho motion-producer

- **Việc trước film:** `status.yaml` đã chuyển `stage: storyboard`, `tool: lemo-opuscar`. Chép cấu trúc từ `episodes/2026-061-alg01-0-1-cong-0-2/video/` (không chép nội dung); viết `video/TREATMENT.md` **trước** khi đọc DEMO.md của style; treatment và film phải khác demo `spreadsheet` ≥ 4/6 mục (cấu trúc, mở đầu, bước ngoặt, cao trào, kết, máy). Gợi ý khác demo: mở bằng hook 2 thẻ + code (demo mở bằng kéo xa từ một ô công thức), bước ngoặt là gập hàng, kết là ô gộp mở rộng (demo kết bằng thang màu tràn ngập rồi ô gộp).
- Viết `tools/fonts.sh` (Inter, IBM Plex Mono; pin một commit google/fonts, không commit font; license OFL vào `assets/LICENSES.md`), `research/code/onscreen_alg03.py` đã có (code chạy được); chuỗi số trên hình lấy từ `research/code/output.txt` qua `check_data.py` (assert), không gõ tay (các mục A/B/C/D/E của output).
- `align.py` → `words.json` (kiểm lại chỉ số từ theo từng nhịp), `prepare.py` → `timeline.json` (mốc hình + phụ đề, GLUE các cụm cấm ngắt), `mix.py`, `build.sh` (mux `LEMO_COLOR=bt709`), xuất `exports/2026-070-alg03-binary-search-nhanh-den-vay.vi.mp4`, `subtitles_vi.srt` (có outro), `poster.jpg` (khung B1 hoặc B6, có thông tin chính).
- Khung cuối "kết lặp đầu": B10 dùng lại ô gộp nơi tiêu đề; tiêu đề câu hỏi không còn trên khung cuối, câu trả lời nằm trong ô gộp (chấp nhận, ghi mục lệch nếu đổi).
- Nếu fact-checker thấy rủi ro với N4, N8: bỏ giá trị `1…13`/`1…20` trong ô (giữ tô màu) hoặc bỏ hàng 13 ô; nhịp 4 vẫn đủ nghĩa nhờ chip.
- Phát hiện cho script: không có điều gì cần quay lại fact-check ngoài bảng B (chữ mới) ở trên.


## Chữ mới khi dựng (delta cho fact-check; thêm 2026-12-06 bởi motion-producer)

So với bảng A/B ở đầu file, bản dựng thêm hoặc đổi các mục sau (không đổi nội dung kỹ thuật; chỉ nhãn/giá trị trình bày):

| # | Nhịp | Chữ/hình | Ghi chú |
|---|---|---|---|
| D1 | 1 | Dòng "lần so sánh" trong thẻ chia đôi và tuần tự (như storyboard) và hai thẻ ở nhịp 9 đổi thành "tuần tự: / tối đa / 1.000.000" và "chia đôi: / tối đa / 20" (không có dòng "lần so sánh") | trùng chữ đã có |
| D2 | 3 | Ô kết quả gõ làm hai phần: `a[mid]=23 < 38` rồi ` → low = mid + 1` (cùng chuỗi `output.txt`) | trùng |
| D3 | 4 | Ô khoảng cần xét 2 dòng: "Khoảng cần xét trước mỗi bước:" / "16 → 8 → 4 → 1" (gõ dần từng số) | trùng chữ của storyboard, chỉ tách dòng |
| D4 | 7 | Không cuộn/phóng ×1,15 ở 7b: mọi phần tử (thẻ 1, thẻ 2, ví dụ chưa sắp xếp, SourceTag) nằm trong một khung, đẩy ×1,06 nhẹ | hình, không chữ mới |
| D5 | 7 | Mảng 8 ô hiện các số `8 2 14 5 11 17 20 23` trong ô, không vẽ dấu ngoặc `[ ]` | giá trị trùng E1 |
| D6 | 7 | SourceTag Java: dòng 1 `Java Arrays.binarySearch` (mono), dòng 2–3 trích dẫn trong dấu “ ” | trùng nguồn S đã kiểm |
| D7 | 8 | SourceTag "Python docs bisect" (một dòng, `bisect` mono) | trùng |
| D8 | 9, 10 | Ô gộp B9 giữ ba ô xếp dọc; B10 gộp thành một ô lớn, câu outro 3 dòng "Follow kênh và ấn" / "thích để không bỏ lỡ" / "video mới!" | trùng câu cố định |
| D9 | mọi nhịp | Vỏ bảng tính: địa chỉ ô (`D6`, `C130`…), `fx`, chữ cột `A…H`, số hàng, thẻ `Sheet 1` và `+`, phần trăm thu phóng (`100%`, `106%`, `94%`); thanh công cụ không chữ | như N1; số hàng/địa chỉ chỉ là trạng thái vỏ, không khẳng định kỹ thuật |
| D10 | 6 | Chữ `n`, `tuần tự`, `chia đôi` trong tiêu đề cột; `O(n)`, `O(log n)` ở dòng 2 tiêu đề (theo N9) | trùng |

Không có chữ "đúng một nửa", không có nhịp 8b, không chip mã tập.
