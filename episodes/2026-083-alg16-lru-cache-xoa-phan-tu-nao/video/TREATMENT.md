# TREATMENT — ALG-16 "LRU Cache biết xóa phần tử nào?" (Lemo-Opuscar · assembly-line-diagram · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` của style. Lời lấy từ `vo.json` (Hải Đăng, 73,48 s kể cả outro). Phim = 73,48 s + 1,2 s giữ khung cuối = 74,68 s.

## Chọn style: giữ `assembly-line-diagram` (có chỉnh)
Lý do giữ: LRU là một **dòng đi theo một hướng**: phần tử vào ở đầu "mới dùng", trôi dần về đầu "lâu chưa dùng", rồi rơi khỏi băng. Đúng ngữ pháp của style (một băng chuyền chạy một chiều, mỗi cảnh là một trạm, màu = chú giải, thợ nhỏ không mặt làm việc, nhịp "trạm bắt đầu khi hàng tới"). Vì sao không đổi: `iso-infographic` đã dùng cho ALG-17 (hai tháp), `dark-keynote` đã dùng ở ALG-01; style này cho hình băng chuyền 3 ô, thứ mà `hash map + danh sách đôi` cần.
Ba chỗ phải chỉnh, không đụng STYLE.md:
1. **Ngôn ngữ**: phim chỉ một thứ tiếng (DIRECTOR §1) → bảng tên chỉ có tiếng Việt, bỏ dòng chữ Hán. Font: Big Shoulders Display (OFL, đủ tiếng Việt, đã kiểm bằng fontTools) cho biển/bảng/tiêu đề; Be Vietnam Pro cho nhãn nhỏ và phụ đề (thay Archivo/Noto Sans SC); JetBrains Mono cho code. Chữ "①" không có trong font → số trạm vẽ bằng nét (vòng + số).
2. **Khổ dọc 1080×1920**: nhà máy cắt lớp đứng; mỗi cảnh là một "phòng" (khung body color, tường kem) trong lòng tối; máy **nghiêng xuống** giữa các phòng (tilt down, sàn trượt qua). Tường ngoài hai bên là hai dải 56 px ở x 28–84 và 996–1052, cuộn theo máy.
3. **Engine**: dựng bằng canvas 2D (như ALG-17) thay vì SVG của demo, để đo hộp chữ bằng nét mực và kiểm căn giữa/chồng lấn bằng máy. Vẫn là vector vẽ bằng code: viền mực, tô phẳng, bóng Holmes lệch xuống phải, tô màu bị lệch bản in 1–1,6 px.

## Ba cấu trúc ứng viên
1. **Một băng chuyền, mỗi nhịp một trạm** (chọn): hook = băng 3 ô đã đầy, D đứng chờ; sau đó tilt xuống từng trạm: luật (2), chạy thử (3), cơ chế map + danh sách (4), code (5), `lru_cache` thật (6), Redis xấp xỉ (7), lưu ý (8), chốt (9).
2. **Hai nhà máy so sánh** (LRU thật và LRU của Redis song song): hay cho nhịp 7 nhưng bỏ rơi nhịp 3–5 là phần chính. Loại; ý "mẫu" vẫn có ở nhịp 7.
3. **Một đơn hàng bị trả về** (D bị từ chối ở cửa, phải xin lại): hợp kể chuyện hơn nhưng dễ sai nghĩa (D không bị "từ chối": nó vào, B mới bị bỏ). Loại.

**Chọn #1.** Mở bằng hình hoàn chỉnh (quy tắc 1 của người dùng): tiêu đề trên biển, băng 3 ô A B C đầy, D chờ, dấu `?`, nhãn "giả định", mọi chữ có từ khung 0. Kết bằng chính băng chuyền đó sau khi "đọc xong" (C, A, D, các con trỏ sáng).

## Logline và cung
Cache chỉ có 3 ô, đã đầy, D tới: bỏ ai? Băng chuyền trả lời: kẻ lâu nhất chưa được dùng, và chính cái băng đó cho ta thấy vì sao việc tìm và việc sắp thứ tự đều nhanh.
- Setup (0–5,8 s): băng đầy, D chờ, hỏi.
- Giải thích (5,8–39,5 s): luật; chạy thử A B C, đọc A, thêm D, B rơi; map + danh sách đôi; code.
- Bước ngoặt (12,8–22,2 s): A vào đầu tiên mà sống, vì đọc cũng là dùng (B rơi chứ không phải A).
- Mở rộng và lưu ý (39,5–63,1 s): `lru_cache` thật (1 hit, 5 miss); Redis chỉ xấp xỉ; O(1) trung bình, bản tự cài chưa an toàn đa luồng.
- Kết (63,4–70,1 s): băng + map sáng, dòng chốt.

## Benchmark
- Fritz Kahn, *Der Mensch als Industriepalast* (ngữ pháp: phòng có số, ống màu, thợ nhỏ trong phòng cắt lớp). Học: chú giải bằng màu, bảng số trạm. Không lấy: tấm khắc, chữ cổ.
- Nigel Holmes (TIME): nét viền dày, tô phẳng, bóng lệch, trò đùa nói thẳng. Học: một nhãn lớn, đường dẫn góc vuông, một chủ thể mỗi khung.
- Mini Metro (nhịp "tàu tới ga thì ga làm việc"). Học: hàng tới → phản ứng tức thì, màu = nghĩa. Không lấy: bản đồ, bảng màu.

## Bảng màu: mỗi hue một nghĩa duy nhất
Giấy `#F2ECE0`, mực `#1D2030`, lòng tối `#24345A`, tường kem `#FBF7EE`, thân/sàn `#EE9F87` (cấu trúc, không mang nghĩa).
- **Bạc hà/teal `#2E8D87` = mới dùng** (cờ trên thùng mới nhất, `hit`, đoạn code làm mới).
- **Son/đỏ `#E04A2F` = bị bỏ** (thùng rơi khỏi băng, thùng bị bỏ ở nhịp 7). Chỉ dùng cho nghĩa này; `miss` KHÔNG dùng đỏ (viền mực rỗng).
- **Vàng/ochre `#F3B23A` = con trỏ / được chọn** (mũi tên map → node, khoanh mẫu của Redis, vòng số trạm).
Không có hue thứ tư; cảnh báo ở nhịp 8 chỉ dùng mực và thân (ổ khóa thân màu).

## Danh sách cảnh (mốc từ `timeline.json`)
| # | Khoảng | Cảnh | Khung / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–5,8 | Biển tiêu đề treo xích; biển `?`; băng 3 ô A B C; D chờ trên bậc; thợ giơ tay | Toàn cảnh đứng yên (không đẩy vào: giữ hộp chữ đo được); băng chạy, D nhấp nhô, thợ cử động | Hook: mọi chữ có từ khung 0; câu hỏi vẽ ra |
| 2 | 5,8–12,8 | Hai thẻ chú giải trên hai đầu băng: "mới dùng" (teal), "lâu chưa dùng" (đỏ); câu luật lớn | Tilt xuống vào trạm ①; thợ chỉ đầu "lâu chưa dùng" | Luật nói thẳng, một ý |
| 3 | 12,8–22,2 | Chạy thử từng bước: A, B, C vào; A được nhấc về đầu mới; D vào, B rơi qua máng ra thùng đỏ | Giữ cố định (băng ngang); A nhấc theo cung trên đầu B, C | Cú "ký hiệu" của phim: A vào đầu mà sống (đoạn bước ngoặt) |
| 4 | 22,2–32,2 | Cột map (A, C, D) với mũi tên vàng tới `head ⇄ C ⇄ A ⇄ D ⇄ tail`; tháo A ra, hai con trỏ nối lại | Cận vừa; A nhấc lên ngay sau khoảng lặng thật | Giải thích "vì sao nhanh": map trỏ thẳng nút; tháo nút = sửa hai con trỏ |
| 5 | 32,2–39,5 | Thẻ code `_unlink` + `get`; dòng `_unlink(n); _push(n)` nền teal; nhãn "trích từ lớp LRU tự cài" | Phẳng | Code nguyên văn (dòng dài ngắt dòng, không đổi chữ) |
| 6 | 39,5–48,7 | 6 lời gọi `lru_cache(maxsize=2)`: thẻ số kèm `hit`/`miss` hiện theo lời; băng 2 ô chạy theo | Phẳng; băng nhỏ ở dưới | Con số 1 hit 5 miss do code tính |
| 7 | 48,7–57,9 | Lưới 12 thùng có thanh "lâu chưa truy cập"; 4 thùng khoanh vàng (mẫu), một trong mẫu rơi; thùng lâu nhất toàn bộ vẫn ở lại | Phẳng | Cho thấy "xấp xỉ": không chọn được thùng lâu nhất toàn cục |
| 8 | 57,9–63,4 | Hai thợ cùng giật một thùng; ổ khóa; hai biển cảnh báo | Tĩnh | Hai cảnh báo, mỗi cái một hình |
| 9 | 63,4–70,7 | Băng C A D + map + chú giải; dòng chốt; ánh sáng chạy dọc băng | Kéo lùi nhẹ (art) | Kết quay lại hình mở |
| 10 | 70,7–74,7 | Thẻ outro + nhãn TTS | Tĩnh | Cố định series |

Máy: tilt xuống qua các phòng (0,6 s, tường ngoài cuộn theo); trong phòng máy đứng yên, vật chuyển động (cung nhấc của thùng A, thùng rơi vào máng). Không có đẩy vào/kéo lùi bằng máy (khác dự kiến ban đầu, để đo hộp chữ chính xác); ý "kéo lùi" ở kết thay bằng vòng bạc hà chạy dọc băng C → A → D.

## Cue map (nhạc)
Hành khúc nhỏ 120 BPM (nhịp 0,5 s), Đô → La thứ → Pha → Sol → Rê thứ → Sol; nhạc cụ vào theo trạm: bassoon staccato (bass đi bộ), clarinet staccato (điệp khúc) từ trạm 2, flute staccato từ trạm 3, woodblock trên mỗi lần thùng chạm băng, glockenspiel/celesta khi số trạm sáng. **Dừng chết** (nhạc + foley = 0, digital zero) ở ba chỗ lời nghỉ thật: 12,34–12,80 (trước "Thêm A, B, C"), 27,85–28,32 (trước "Có node trong tay, tháo ra", rồi A nhấc lên), 57,40–57,94 (trước "Lưu ý"). Sau mỗi lặng, âm thanh đầu tiên là âm quan trọng (nhấc A, tháo con trỏ, ổ khóa).

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | phòng khô nhỏ | xích kêu khi biển lắc, tiếng băng chạy | bassoon vào |
| 2 | như 1 | "plink" thẻ chú giải | + clarinet |
| 3 | như 1 | thud mỗi thùng chạm băng, whoosh khi A nhấc, rơi vào máng khi B bỏ | + flute |
| 4 | như 1 | tick mỗi mũi tên map, click khi con trỏ nối lại | marimba nhẹ |
| 5 | như 1 | click gõ code | bassoon + woodblock |
| 6 | như 1 | tick mỗi thẻ hit/miss (hit có chuông) | như 3 |
| 7 | như 1 | tick vòng khoanh mẫu, rơi một thùng | clarinet thưa |
| 8 | như 1 | cạch ổ khóa | nhạc rút còn bassoon |
| 9 | giảm dần | chuông chạy dọc băng | hợp âm chốt |

Lời hơn nhạc ≈ 10 dB RMS; chuẩn −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP=-2.5`).

## Chữ, phụ đề, tiêu đề
- Biển tiêu đề treo trên băng (đối tượng trong hình, canh giữa x=540 vì phim đối xứng theo khung — ghi chú: style mặc định để biển lệch/không canh giữa; ta canh giữa theo luật 10 của dự án).
- Bảng tên trạm: tem kem viền mực 2,6 px, bóng 6 px; số trạm bằng vòng vàng + chữ số.
- Phụ đề = "phiếu việc": thẻ kem, viền mực, chữ 40 px ≤ 2 dòng × 30 ký tự, đáy ≤ y 1436, ≥ 1,5 s mỗi cụm (mục tiêu 1,8), canh giữa (không để trái như STYLE: ghi chú vì luật 10), có ô số trạm nhỏ ở mép trên. Không mã tập. Số bằng chữ số.
- Chữ nhỏ ≥ 30 px.

## Ghi chú các điều bắt buộc của tập
- Đoạn code ghi "trích từ lớp LRU tự cài", bỏ 4 dấu cách thụt chung, dòng dài ngắt trước `n.next, n.prev` (không đổi ký tự).
- Sơ đồ nhịp 4: `head ⇄ C ⇄ A ⇄ D ⇄ tail` (sentinel), khớp `research/code/snippet.py`.
- Redis: "xấp xỉ", "trong mẫu"; không nêu số mẫu.
- Nhịp 8 subline: "Bản Python thuần của lru_cache dùng khóa (RLock) khi cập nhật danh sách" (không nói CPython).
- Nhịp 6: SourceTag `Lib/functools.py (bản Python thuần), Python docs 3.15.2` + "kết quả chạy trên Python 3.9.6".

## So với DEMO.md (đọc sau treatment): khác 4/6 mục
Cấu trúc (các phòng xếp dọc, máy nghiêng xuống, hook là hình hoàn chỉnh có câu hỏi; demo là một chuyến theo một món hàng qua cơ thể) · mở đầu (biển tiêu đề + băng đã đầy + dấu hỏi, không phải dây chuyền lắp ráp ngược) · cú signature (nhấc một thùng theo cung qua đầu hai thùng khác; tháo node sau khoảng lặng; demo: tách món hàng thành ba màu, cổng gác STOP) · đường máy (tilt rời rạc giữa phòng, không một lần truck/pan liên tục, không porthole, không chạy người). Giống: bảng màu "Night Shift", bảng tên có số, thợ nhỏ không mặt, hành khúc 120 BPM với bassoon/clarinet/woodblock (nhạc là mục gần demo nhất), nhãn bóng lệch, in lệch bản màu. Kết quay lại hình ở hook (băng với C A D).
