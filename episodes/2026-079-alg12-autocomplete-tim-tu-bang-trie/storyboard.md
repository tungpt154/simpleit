# Storyboard — ALG-12 "Autocomplete tìm từ nhanh bằng cách nào?"

Công cụ: Lemo-Opuscar, style `blueprint` (lý do và treatment: `video/TREATMENT.md`). 1080×1920, 24 fps (ngoại lệ Lemo, chưa xác nhận trên nền tảng thật: thử đăng một bản nháp trước khi đăng loạt), 77,72 s (lời đọc 76,52 s kể cả outro + 1,2 s giữ khung cuối). Mốc từng nhịp theo `assets/audio/vo.vi/vo.json`; mốc từng từ theo `video/timeline.json` (Whisper medium).

## Chữ trên màn hình (nguồn cho delta fact-check)

Cột "Nguồn": **S** = nguyên văn bảng "Kịch bản" của `script.vi.md` (sau delta); **C** = chạy từ `research/code/` bởi `video/tools/make_onscreen.py` (có assert); **MỚI** = chữ mới của phim, cần delta fact-check. Mũi tên (`→`), chấm phân cách ngăn dòng, dấu tick và vòng tròn là **nét vẽ**, không phải ký tự. Số bằng chữ số.

| Nhịp | Chữ | Nguồn |
|---|---|---|
| mọi tờ | `Mọi từ trong video là dữ liệu giả định` (dòng nhãn đầu tờ, hiện suốt phim) | S (nhãn ASSUMPTION) |
| 1 | `Autocomplete tìm từ` / `nhanh bằng cách nào?` (tiêu đề, 2 dòng) | S |
| 1 | ô gõ `car`; kết quả `car · card · care · cart`; lưới 8 từ `car card care cart cat do dog done` (bốn ô khớp bao nét đậm) | S + C |
| 1 | `chạy thử Python 3.9.6` | S (SourceTag) |
| mọi tờ | `FIG. 1` … `FIG. 7` (số bản vẽ, ngữ pháp blueprint; không mang nội dung kỹ thuật) | **MỚI** |
| 2 | `quét: kiểm từng từ` | S |
| 2 | khối code A (3 dòng sau xuống dòng) | C |
| 3 | `Sedgewick & Wayne, Algorithms 4th ed.` | S (SourceTag) |
| 3 | chữ cái trên cạnh cây (`c a r d e t t d o g n e`, lấy từ 8 từ) | C |
| 3 | `8 từ · 27 ký tự · 13 node (gồm gốc)` | S + C |
| 3 | `gốc` (nhãn node gốc, theo lời đọc "tính cả gốc") | **MỚI** |
| 3 | khối code B (8 dòng) | C |
| 4 | `c 1 · a 2 · r 3` → `node car`; ba vòng số `1` `2` `3` ở thước bên trái cây | S + C (số bước) |
| 4 | `cx` → `dừng sau 1 bước,` `[]`; nhãn `x` ở cạnh không tồn tại (nét đứt + dấu gạch chéo) | S + **MỚI** (`x`) |
| 4 | `số bước (số cạnh đi qua) = độ dài tiền tố;` / `bước không phải thời gian` (luôn hiện suốt nhịp 4) | S (delta m2) |
| 4 | khối code C (11 dòng, dòng docstring xuống dòng) | C |
| 5 | `autocomplete('car')` → `['car', 'card', 'care', 'cart']` (hai dòng) | S + C |
| 5 | `tìm node: tăng theo độ dài tiền tố` · `liệt kê: tăng theo số node cây con` | S (delta m3) |
| 5 | `suy luận từ thuật toán,` / `không phải kết luận của sách` | S (delta m3) |
| 5 | `trong ví dụ này, tiền tố c` / `→ cây con 7/13 node` | S (delta m4) + C |
| 5 | khối code D (15 dòng, một dòng xuống dòng) | C |
| 6 | `ca → ['car', 'card', 'care', 'cart', 'cat']` | S + C |
| 6 | `node ca: is_word = False` · `car: is_word = True và còn node con` | S + C |
| 6 | chấm đặc trong node = `is_word` True; `is_word = cờ kết thúc từ` (kèm chấm làm chú giải) | S |
| 7 | `26 từ` / `pre+a..z`; `1000 từ ngẫu nhiên` / `10 chữ cái`; `104 ký tự`; `10000 ký tự`; `30 node`; `8509 node` | S + C |
| 7 | `30 node / 104 ký tự` · `8509 node / 10000 ký tự` (hai tỉ lệ dưới mỗi cột; thanh gạch chéo vẽ theo tỉ lệ 30/104 và 8509/10000) | S (delta m6) + C |
| 7 | `hai tập khác cỡ, so theo tỉ lệ` | **MỚI** (diễn đạt delta m6: không so thẳng 30 với 8509) |
| 7 | `đếm node, không phải byte` · `demo dùng dict mỗi node; sách dùng mảng R link` | S (delta m5) |
| 7 | `Sedgewick & Wayne, slide 18:` / `"sublinear space possible if many` / `short strings share common prefixes"` | S (SourceTag S1 slide 18, nguyên văn tiếng Anh) |
| 8 | `danh sách sắp xếp` (nhãn dải ô) · `bisect_left` (tên hàm trong code, nhãn mũi tên) | **MỚI** (`danh sách sắp xếp` lấy từ lời đọc) / C |
| 8 | khối code E (8 dòng) | C |
| 8 | `cùng kết quả trên 9 tiền tố thử`; ba hàng `trie` · `quét` · `bisect` mỗi hàng 9 dấu tick (không ghi `==`) | S (delta m7) |
| 8 | `973 từ giả định (chỉ chữ a, b, c,` / `độ dài 1-8, seed 12)` | S (delta m7) + C |
| 8 | `thứ tự = chữ cái, không phải độ phổ biến` · `demo này chưa gồm xếp hạng` | S (delta m8) |
| 9 | `Đi theo tiền tố` ↓ `liệt kê cây con` · `đổi lại bằng node` | S |
| 9 | `Demo dùng ASCII · dữ liệu giả định` / `không nêu sản phẩm cụ thể` | S |
| 9 | dấu đóng đỏ `CHƯA GỒM XẾP HẠNG` (viết hoa lại câu `Demo này chưa gồm xếp hạng`; màu đỏ duy nhất của phim) | **MỚI** |
| 10 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |

Hình không chữ cần xét: (a) cây 13 node là hình đúng của `trie_demo.py` (bố cục: lá theo thứ tự `sorted`, node cha ở trung bình vị trí con; không có ý nghĩa số liệu); (b) dải 24 ô ở nhịp 8 chỉ **minh hoạ** "danh sách đã sắp xếp, các từ có tiền tố nằm liền nhau" (số ô và độ dài đoạn khớp không phải 973 hay số kết quả thật; không có chữ trên ô); (c) 3 hàng × 9 dấu tick = 9 tiền tố thử khớp nhau (E1: assert); (d) hai thanh nhịp 7 có độ dài theo **tỉ lệ** node/ký tự (28,8 % và 85,1 %), thanh trên luôn là 100 % ký tự; (e) hình vẽ vùng gạch chéo = cây con (nhịp 5: dưới `car` 4 node, dưới `c` 7 node, nhịp 6 dưới `ca` 6 node); (f) khối code: khoảng trắng đầu dòng chung (4 ô cho khối B, C, D) **chỉ bị cắt khi hiển thị**, thụt tương đối giữ nguyên; dòng dài hơn 48 ký tự xuống dòng, dòng tiếp thụt thêm 4 ô; nội dung từng ký tự không đổi; cỡ chữ code **24 px** (xem "Điểm mở").

## Bảng nhịp (thời gian theo `vo.json`)

| # | Giờ | Cảnh (Fig.) | Chuyển động chính |
|---|---|---|---|
| 1 | 0–6,08 | Fig. 1: tiêu đề, ô gõ, kết quả, lưới 8 từ; mọi chữ có từ khung 0 | đứng yên, đẩy vào ×1,02; viền sáng nhấp theo lời "car, card, care, cart" |
| 2 | 6,38–10,54 | Fig. 2: khối code A, lưới 8 từ được quét lần lượt | lướt ngang 0,5 s trong lúc lời đọc nghỉ; khung quét chạy từng ô |
| 3 | 10,84–19,64 | Fig. 3: cây vẽ từng từ, đếm `8 từ · 27 ký tự · 13 node (gồm gốc)`, khối code B | nét vẽ + node từng cái; thân `c-a-r` sáng khi nói "dùng chung đường đi" |
| 4 | 19,94–27,14 | cùng Fig. 3: đường `c → a → r` với thước 1 2 3, nhánh `cx` đứt, khối code C | máy dịch xuống 12 px dọc theo đường đi |
| 5 | 27,44–38,64 | cùng Fig. 3: vùng cây con dưới `car` rồi dưới `c`, khối code D → nhãn | push-in ×1,05 vào cây con (5b) |
| 6 | 38,94–45,98 | cùng Fig. 3: `ca` (không đánh dấu) và `car` (vòng đôi, chấm `is_word`) | chấm `is_word` hiện lần lượt ở 8 node từ |
| 7 | 46,28–58,04 | Fig. 4: hai cột thanh tỉ lệ node/ký tự | lướt ngang (lúc lặng) ; hai cột đối xứng quanh 540 |
| 8 | 58,34–67,14 | Fig. 5: dải sắp xếp + `bisect_left`, khối code E, ba hàng tick | lướt ngang; đoạn liền nhau sáng lên |
| 9 | 67,44–73,12 | Fig. 6: dòng chốt + dấu đóng đỏ | pull-out ×0,93; dấu đóng rơi (rung giấy 5 px) ngay sau khoảng lặng 71,42–71,78 s, lúc lời đọc bắt đầu câu "Demo này chưa gồm xếp hạng" (71,80 s; sửa sau QA để dấu hiện trọn ≥ 1,5 s trước cú lướt) |
| 10 | 73,72–76,52 (+1,2 s) | Fig. 7: khung outro | lướt ngang (73,34–73,74 s, rút còn 0,4 s); tĩnh |

## Căn tâm và vùng an toàn
Mọi tiêu đề, nhãn, khung, thẻ phụ đề, dòng gộp và cụm hình chính căn tâm **x=540** (đo nét mực, `video/tools/check_center.mjs`, và đo lại trên frame của mp4). Không có lệch có chủ ý. Cụm hai cột nhịp 7 đối xứng quanh 540 (thanh rộng bằng nhau 320 px); cây 13 node có các **dấu tâm** nhạt hiện sẵn ở mọi vị trí node từ đầu Fig. 3 nên bbox cụm không đổi khi nút được vẽ dần (nút ở 240 và 840, đối xứng quanh 540). Phụ đề là thẻ "NOTE n" cố định ở đáy (khác STYLE.md vốn đặt thẻ ở khoảng trời trống theo từng cảnh; lý do: khổ dọc, trục 540 và vùng an toàn), y 1292–1438 (≤ 1440). Cận cảnh/lướt ngang ngoài vùng an toàn chỉ có trong 6 lần lướt (0,5–0,6 s mỗi lần, đều rơi vào chỗ lời đọc nghỉ).

## Sửa sau QA (2026-12-06) và ngoại lệ đã biết
- M1 (Fig. 4): khung giữ chỗ (hai thanh rỗng) của cột phải hiện cùng lúc cột trái bắt đầu vẽ, nên cụm hai cột đối xứng quanh 540 mọi lúc; các dòng chữ dài (`demo dùng dict…`, `hai tập khác cỡ…`, ba dòng trích) viết **từ giữa ra hai bên** thay vì từ trái sang phải để bbox không lệch. Điểm sáng của bút (pen nib) ở góc khung đang vẽ có thể làm bbox lệch 1 khung ≤ 6 px; coi là ánh bút, không phải hình.
- M2 (Fig. 4): SourceTag trích slide 18 viết sớm (55,15–56,35 s, từ lúc lời đọc nói "8509") để đủ chữ ≥ 1,5 s trước cú lướt (57,80 s); nội dung nguyên văn không đổi. `hai tập khác cỡ, so theo tỉ lệ` cũng dời sớm (54,98 s). Hình hiện trước lời "vì ít chia sẻ" khoảng 1,5–2 s (cố ý).
- M3 (Fig. 6): dấu đóng đỏ dời lên 71,80 s (sau khoảng lặng, lúc bắt đầu câu), cú lướt sang Fig. 7 dời muộn 73,34 s: dấu hiện trọn 1,5 s. Nốt kết (cadence) của nhạc rơi theo dấu; hợp âm chờ A (71,78–72,75 s) không còn.
- m1: dấu tâm của 13 node sáng hơn và rộng ±15 px (che bởi nút khi vẽ xong) nên bbox cây không lệch quá ~4,5 px khi nút vẽ dần; nhãn `e` (cạnh `n→e`) chuyển sang bên trái cạnh dọc để bbox khi xong cân 540.
- m2: nhãn cạnh trong vùng gạch chéo có quầng nền giấy 14 px nên nét đứt và gạch không chạm chữ.
- m3: nhóm 3 hàng tick (Fig. 5) dịch +4,5 px về tâm 540. m5: nhãn `g` nâng 4 px, hở tới `ndog` ≥ 12 px.
- Ngoại lệ không sửa: m4 (cỡ chữ code 24 px, mono 26 px, nhãn 28–30 px: giữ nội dung, chủ kênh quyết); m6 (khung gần trống ~0,5 s quanh mỗi cú lướt: chấp nhận). Vài khung ngắn (≤ 0,4 s) khi dấu tâm cây đang vẽ vào (10,9–11,4 s) lệch tới ~7 px do nét vẽ dần.

## Điểm mở
- Cỡ chữ code 24 px (dòng ≤ 48 ký tự trong khung 720 px), nhỏ hơn mức 32–34 px của series: chọn giảm cỡ thay vì cắt nội dung (lệnh của người dùng). Chờ chủ kênh.
- Cỡ nhãn nhỏ nhất 26 px (mono trong `autocomplete('car')`, `is_word = ...`) và 30 px (chữ tay): dưới 30 px chỉ là mono.
- 24 fps chưa thử trên nền tảng thật.
