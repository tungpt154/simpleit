# TREATMENT — IT-19 "Garbage Collection hoạt động thế nào?" (Lemo-Opuscar, style `whiteboard`, 1080×1920, 24 fps)

> Viết **trước** khi mở `DEMO.md` của style (DIRECTOR §4). Mốc giây lấy từ `assets/audio/vo.vi/vo.json` (lời đọc kết thúc 72,84 s, kể cả outro 75,64 s) và `words.json` (Whisper); mốc chính xác theo từ nằm ở `timeline.json` do `tools/prepare.py` sinh. Phim = 75,64 s + đuôi 1,5 s ≈ 77,1 s.

## 0. Chọn style và lý do đổi

Brief gợi ý `data-physical`; **đổi** sang `whiteboard`, vì:
1. `data-physical` dựng *số liệu thống kê* thành vật thể (mỗi đĩa/khối = một đơn vị, mọi số có nguồn thống kê, camera ảnh tĩnh PBR). Tập này **không có chuỗi số liệu** để xếp; chỉ có một đồ thị đối tượng, hai đoạn code và một vài số đếm. Ép vào style đó thì phải bịa "đơn vị" hoặc nhồi cột số vô nghĩa.
2. Code và nhãn phải đọc được ở 1080×1920 (chữ ≥ 30 px); style kia chỉ cho chữ in trên tấm giấy bán trong suốt, cỡ 20–46 px, và **không có mã engine demo** trong thư viện (thư mục `demo/` không tồn tại, chỉ `DEMO.md`), phải dựng PBR 3D từ đầu — rủi ro lớn khi nhiều agent dựng song song.
3. `whiteboard` khớp nội dung thật sự: **cục tẩy chính là bộ thu rác** (native move "the eraser" của style: xoá cái không còn nối được), nam châm là *nhãn tên* biến (gỡ nhãn mà khối vẫn còn), mũi tên bút là tham chiếu. Engine đã dùng cho AI-01 (dọc 1080×1920, 24 fps, phông nét đơn có dấu tiếng Việt) nên đã qua QA ở khổ này.
4. Không trùng láng giềng: IT-11 iso-infographic, IT-13 blueprint, IT-14 hologram-hud, IT-15 precise-mechanism, IT-16 microgame; `whiteboard` mới chỉ dùng cho AI-01 (cách xa 40 tập). Không nằm trong danh sách cấm của brief.

| Mục | Giá trị |
|---|---|
| Khung / fps | 1080×1920, **24 fps** (chuẩn thư viện; STYLE.md `whiteboard` không đặt fps riêng) |
| Giọng | Hải Đăng (TTS, VieNeu); nhãn "Giọng đọc tạo bằng TTS (AI)" viết lên bảng ở cảnh cuối |
| Mực (3 màu, nghĩa giữ suốt phim) | **đen** `#23262c` = vật, chữ, cấu trúc · **xanh** `#2a5cb3` = tín hiệu (mũi tên truy vết, số đếm, vòng đánh dấu) · **cam** `#d97757` = *điều quan trọng ở màn hình đó* |
| Khoảng lặng thật | 2: S1 53,25–53,90 s (giữa "vẫn còn," và "Gọi gc.collect()"), S2 72,25–72,83 s (trước outro) |
| Chữ số trên hình | 2, 1, 0 (bộ đếm), 1960, 3.9.6, True/False (lấy từ `onscreen.json`) |

## 1. Ba cấu trúc ứng viên

**A. Một đường thẳng, mỗi ý một vùng.** Câu hỏi → quy tắc → cách 1 → cách 2 → điểm yếu → ví dụ → rò rỉ → kết, mỗi vùng viết xong rồi đi tiếp. Rõ, nhưng mặc định của style và để người xem *đọc* hơn là *thấy* cơ chế.

**B. Hai bút đối đầu: "đếm" vs "truy vết".** Nửa trái đếm tham chiếu, nửa phải truy vết, cùng một đồ thị, hai bút chạy song song tới khi gặp chu trình. Hợp so sánh, nhưng bảng dọc 9:16 chỉ cho cột 720 px; mỗi bên 360 px, chữ nhỏ dưới mức đọc.

**C. Một cặp khối trỏ vòng, và cục tẩy là bộ thu (chọn).** Cả phim xoay quanh **một hình lặp lại**: hai khối trỏ vào nhau. Mở bằng hình đó với hai nhãn tên (nam châm) *bị gỡ ra mà khối vẫn còn*; rồi nó thành "cụm bị cô lập" (quy tắc), thành hai nút bị **cục tẩy quét đi** khi truy vết (cách 1), thành cặp bộ đếm = 1 mà tẩy không xoá nổi (điểm yếu), thành kết quả chạy thật trong "màn hình" (`True True` → `False False`), thành khối bị `list` giữ (không xoá được), và cuối cùng thành cặp "còn nối" / "bị cô lập" khi chốt. Bản đồ lập luận là 9 vùng bảng đi theo rắn (3 × 3).

**Chọn C**, vì: (1) mô hình tinh thần "thu hồi = cái không nối được thì mất" thành *hành động thấy được* (tẩy), không cần giải thích bằng lời; (2) cùng một hình tái xuất ở 6 vùng tạo vòng lặp trí nhớ cho khái niệm chu trình, và hook (khối còn sống sau `del`) được **trả lời** ở nhịp 5–6 bằng chính hình đó; (3) mọi nhịp đọc được ở bố cục dọc, chữ lớn, mỗi vùng ≤ 1 chuyển động chính.

**Logline.** Hai khối trỏ vào nhau vẫn còn trên bảng dù tên của chúng đã bị gỡ; cục tẩy chỉ xoá được thứ không còn nối tới đâu, và ta xem vì sao tẩy thất bại với vòng khép kín cho tới khi bộ thu chu trình quét ra.
**Cung.** Mở (0–6 s hình hook, hiện đủ code, nhãn Python 3.9.6, `gc.disable()`, kết quả) → Thiết lập (6–38 s: quy tắc, truy vết, đếm) → **Bước ngoặt** (38–56 s: chu trình → bộ thu chu trình → chạy thật; im lặng 0,65 s trước "Gọi gc.collect()") → Hệ quả (56–67 s: list giữ; tắt được) → Kết (67–75 s: kéo ra toàn bảng, vào vùng cuối, tẩy cái bị cô lập, nhãn TTS).

## 2. Benchmark (học ngữ pháp, không chép hình)

- **RSA Animate / Cognitive Media** — một tấm bảng liên tục, máy quay đi *theo nét bút*, có lúc kéo ra toàn bảng. Học: máy quay là người dẫn; vùng đứng yên để đọc. Không chép: tay, hình minh hoạ, nhạc.
- **Giáo trình mô phỏng "visualgo"-kiểu duyệt đồ thị (mark/sweep trên đồ thị nút–cạnh)** — mỗi bước đánh dấu một nút theo thứ tự đi từ gốc; học: thứ tự đánh dấu bám đúng cạnh, rồi mới "quét". Không chép: giao diện, màu, nút điều khiển.
- Âm nhạc: **Steve Reich** (vòng lặp chồng pha) chỉ để học *một hình nhạc lặp khép kín không giải quyết được* = chu trình; không chép nốt.

## 3. Bảng, phông chữ, nét

- Bảng dựng đứng 3800 × 6300, **9 vùng xếp lưới 3 × 3 theo rắn** (mỗi vùng = một khung 1080×1920 ở zoom 1; tâm vùng x ∈ {600, 1900, 3200}, y ∈ {1050, 3150, 5250}): A B C / F E D / G H I = nhịp 1..9. **Lệch STYLE (bảng thật nằm ngang) có chủ ý** vì khung dọc 9:16; ghi ở §9.
- Phông: **Itim** (SIL OFL) viết nét đơn, dữ liệu nét `fonts/itim-strokes.json` chép từ AI-01 (đủ chữ có dấu tiếng Việt); phụ đề **Pangolin** (OFL). Font nét đơn không có `·`, `[`, `]`, `⇄`: không dùng (xem §9).
- Cỡ chữ: nhãn nhỏ nhất em 44 (cao chữ ≥ 30 px), mã/tiêu đề 52–96.

## 4. Danh sách vùng (toạ độ màn hình trong vùng: x 180–900, y 250–1270, phụ đề đáy ≤ 1440)

| Vùng | Nhịp | Nội dung |
|---|---|---|
| A | 1 | thẻ nhãn "Ví dụ minh hoạ, Python 3.9.6 / đã gc.disable()"; 2 dòng code (`x.other, y.other = y, x` / `del x, y`); hai khối trỏ nhau + 2 nhãn nam châm `x`, `y` (bị gỡ khi nói "delete"); `còn sống: True True` |
| B | 2 | "GARBAGE COLLECTION"; ô "chương trình" → một khối (còn nối); cặp khối cô lập trong vòng nét đứt cam; "không còn truy cập được" / "→ có thể bị thu hồi" |
| C | 3 | "CÁCH 1: TRUY VẾT"; ô "gốc" + chú thích "gốc: cách hiểu chung"; đồ thị 5 nút (3 nối tới được, 2 cô lập); vòng xanh đánh dấu; **cục tẩy** quét hai nút cô lập; "mark-and-sweep (McCarthy, 1960)" |
| D | 4 | "CÁCH 2: ĐẾM THAM CHIẾU"; khối có số đếm 2 → 1 → 0 (gỡ từng mũi tên bằng tẩy nhỏ); khối bị tẩy; "về 0 → giải phóng"; thẻ "CPython" |
| E | 5 | "ĐIỂM YẾU: CHU TRÌNH"; hai khối A, B trỏ nhau, mỗi bên đếm 1; "mỗi bên đếm = 1"; vòng nét đứt cam "quét" + "+ bộ phát hiện chu trình (CPython)" |
| F | 6 | "màn hình" nét đen: `gc.disable()`, `sau del: True True`, `gc.collect() → 4` + nhãn xanh "Python 3.9.6", `sau collect: False False`; "đã tắt GC tự động để minh hoạ" |
| G | 7 | ô `keep` → mũi tên → khối `z`; `keep.append(z); del z` / `gc.collect()` / `còn sống: True` / `keep.clear()` / `còn sống: False`; tẩy mũi tên + khối ở cuối |
| H | 8 | "TẮT ĐƯỢC BỘ THU CHU TRÌNH"; công tắc `gc` (nam châm núm trượt sang tắt); `gc.disable()`; "chỉ khi chắc không có chu trình" |
| I | 9 | "GC thu cái KHÔNG CÒN TRUY CẬP ĐƯỢC"; khối còn nối (có mũi tên từ `keep`) / khối cô lập bị tẩy; "còn giữ tham chiếu → còn sống"; nhãn TTS ở outro |

## 5. Shot list

| Giờ (s) | Khung | Máy quay | Việc | Vì sao |
|---|---|---|---|---|
| 0–6,2 | A, trung cảnh, zoom 1,0 → 1,03 | giữ, trôi nhẹ | viết nhãn + code + hai khối + kết quả; nhãn tên nam châm rơi rồi bị nhấc ra ở "delete" | quy tắc 1: thông tin trọn khung từ đầu |
| 6,0–7,1 | A → B | **whip** ngang (mờ chuyển động) | — | "Đây là chuyện của GC": sang khái niệm |
| 7,3–14,2 | B | giữ | tiêu đề, ô chương trình, khối nối, cặp cô lập trong vòng cam | định nghĩa "không còn truy cập được" |
| 14,2–14,9 | B → C | **trượt** ngang | — | cùng hàng, đi tiếp |
| 14,9–26,7 | C | giữ, đẩy nhẹ 1,0 → 1,06 khi tẩy | vòng xanh lần lượt, **tẩy quét** hai nút | native move: tẩy = thu hồi |
| 26,5–27,3 | C → D | trượt xuống | — | |
| 27,3–37,9 | D | **đẩy vào** số đếm (1,0 → 1,22 ở 31,9–33,9) rồi thả | gỡ mũi tên, số 2 → 1 → 0, khối bị tẩy | "số đếm về 0" là điểm mấu chốt |
| 37,8–38,6 | D → E | trượt trái | | |
| 38,6–46,7 | E | giữ | A, B trỏ nhau, mỗi bên 1; vòng cam | điểm yếu |
| 46,5–47,3 | E → F | trượt trái | | |
| 47,3–56,0 | F | giữ | "màn hình" chạy ví dụ thật | trả lời hook |
| 55,8–56,6 | F → G | **whip** xuống | | "Nhưng" |
| 56,6–63,3 | G | giữ | list giữ khối; tẩy gỡ mũi tên, khối mất | rò rỉ logic |
| 63,2–64,0 | G → H | trượt phải | | |
| 64,0–67,0 | H | đẩy nhẹ vào công tắc | núm trượt sang tắt | |
| 66,95–68,2 | H → toàn bảng → I | **kéo ra** toàn bảng (zoom 0,27) rồi **thả** xuống I | cả bài hiện một lúc như một bản đồ | native: full-board view |
| 68,5–72,3 | I | giữ | tổng kết; tẩy khối cô lập | kết |
| 72,8–77,1 | I | giữ | nhãn TTS; outro | |

## 6. Bản đồ nhịp (cue map)

- **Nhạc**: 96 BPM, La thứ (Am–F–C–G); lưới móc kép = 60/96/4 = 0,156 s; mốc hình snap vào lưới đó (`prepare.py`).
- Cấu trúc: (a) 0–6 s marimba thưa + kalimba đáp; (b) 6–27 s vòng arp marimba, thêm woodblock; (c) 27–38 s thêm harp, pizz bass; ba nốt đi xuống (E–D–C) trùng ba lần số đếm 2→1→0; (d) 38–47 s **hình lặp khép kín**: hai marimba lặp cùng một hình 4 nốt, không bao giờ giải quyết (chu trình); vòng cam quét thì thêm glockenspiel; (e) 47–56 s: hạ nhạc, **im lặng thật S1** 53,25–53,90, rồi arp đi xuống ở "gc.collect()" và glockenspiel ở "biến mất"; (f) 56–63 s: bass kéo dài + harp giữ nốt (tham chiếu giữ), một nốt rơi khi tẩy; (g) 63–67 s: thưa; tiếng gạt công tắc; (h) 67–72 s: bớt lớp, kết trên nốt La; (i) **im lặng thật S2** 72,25–72,83; outro: một nốt glockenspiel + marimba.
- Mọi hành động có tiếng: nét bút (xì + tick, rít với nét dài), nam châm (cạch + thịch), cục tẩy (nền xoa), whip, nắp bút, đồng hồ treo tường.

## 7. Bảng âm thanh

| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 0–6 | phòng + đồng hồ | nét đen, nam châm rơi/nhấc | marimba thưa + kalimba |
| 6–27 | phòng | nét đen/xanh, **tẩy** ở C | arp marimba + woodblock |
| 27–38 | phòng | nét, **tẩy nhỏ ×3**, số đếm | + harp, pizz bass, glockenspiel đi xuống |
| 38–47 | phòng | nét, vòng cam | hình lặp khép kín (2 marimba) |
| 47–56 | phòng; **S1 chỉ phòng** | nét "màn hình" | hạ nhạc, arp đi xuống, glockenspiel |
| 56–63 | phòng | nét, tẩy gỡ mũi tên | bass kéo dài, harp giữ nốt |
| 63–67 | phòng | gạt công tắc (cạch) | thưa |
| 67–72 | phòng, kéo ra: vang tăng | tẩy khối cô lập | bớt lớp |
| 72,25–72,83 | **S2 chỉ phòng** | không | im |
| 72,83–77 | phòng | nét nhãn TTS | một nốt glockenspiel |

Mẫu VCSL (CC0): marimba, harp, glockenspiel; còn lại tổng hợp (kalimba, pizz bass, woodblock, mọi foley). Mix: nhạc ≥ 12 dB dưới lời ở mọi chỗ có lời, −14 LUFS, `scripts/loudnorm.py` (`LOUDNORM_TP` −2,5…−3,0).

## 8. Chữ và phụ đề

- Chữ trên bảng: viết tay từng nét (Itim); nhãn nhỏ nhất em 44. Số bằng chữ số (2, 1, 0, 1960, 3.9.6).
- Phụ đề: nhãn bo tròn trắng ngà, Pangolin 40 px, **≤ 2 dòng × 30 ký tự**, đáy ≤ y 1440, mỗi cụm ≥ 1,5 s (mục tiêu 1,8 s); số viết chữ số ("0", "1960"); outro chỉ vào `.srt`.
- Căn giữa: tâm **nét mực** của nội dung ở mọi điểm nghỉ đo trên frame render (`tools/measure.py`), x = 540; cụm chính trong x 180–900; kết quả đo trong báo cáo.

## 9. Chỗ lệch khỏi STYLE (có chủ ý)

1. Bảng dựng đứng 3800×6300 (khung dọc 9:16).
2. Phông nét đơn sinh từ Itim (font nét đơn gốc không có tiếng Việt).
3. Không dùng `·`, `⇄`, `[`, `]` (không có trong phông nét): tiêu đề "CÁCH 1: TRUY VẾT" thay "CÁCH 1 · TRUY VẾT"; cặp khối trỏ nhau thể hiện bằng hai mũi tên thay cho `A ⇄ B`.
4. Hook hiện **hai dòng code** lấy nguyên từ `onscreen_demo.py` (`x.other, y.other = y, x` / `del x, y`) thay cho ba dòng ghi trong bảng script (`x.other = y` / `y.other = x` / `del x, y`): bản trong script không có trong tệp đã chạy; xem mục "chữ cần delta fact-check".
5. Ba màu mực; "sai"/"mất" thể hiện bằng cam + hành động tẩy, không dùng đỏ.

## 10. So với DEMO (điền sau khi đọc `DEMO.md`)

Đối chiếu với `styles/whiteboard/DEMO.md` (đọc sau khi viết §0–§9):

| # | Khía cạnh | Demo làm | Phim này làm | Kết luận |
|---|---|---|---|---|
| 1 | Cấu trúc | hook ghim → scale reveal → tiêu đề → cơ chế 3 bước → im lặng + "But" → ngoặt → trò đùa → tẩy tua ngược → sửa → kéo ra tường | một hình lặp (cặp khối trỏ nhau) đi qua 9 vùng; không có "ngoặt rồi sửa"; im lặng đặt *giữa câu* trước `gc.collect()`; kết là tổng kết, không kéo ra tường | khác |
| 2 | Mở đầu | ghim bản đồ rơi lên bảng trống | bảng đã có code, hai khối, hai nhãn tên nam châm bị nhấc ra mà khối vẫn ở lại | khác |
| 3 | Vật chủ đạo | ghim nam châm di chuyển giữa các điểm | **cục tẩy là bộ thu**: chỉ xoá cái không còn nối; nam châm chỉ là nhãn tên và núm công tắc | khác |
| 4 | Đường máy | một bảng ngang, đi theo ghim, cuối kéo ra tường | lưới 3×3 theo rắn, trượt/whip giữa các vùng, đẩy vào số đếm, kéo ra toàn bảng *giữa phim* rồi thả xuống vùng cuối | khác |
| 5 | Nhạc | D trưởng 120 BPM, arp marimba + pizz + woodblock + glock, phasing hai nhịp rồi unison | La thứ 96 BPM, vòng lặp khép kín không giải quyết ở đoạn chu trình, nốt rơi khi tẩy, harp giữ nốt; cùng thư viện mẫu nên âm sắc gần | khác một phần |
| 6 | Kết | kéo ra tường có khung nhôm, quay về tiêu đề, thẻ cuối viết dưới tiêu đề | tẩy khối cô lập, chốt hai dòng, nhãn TTS viết dưới cụm (bắt buộc của loạt); khung nhôm chỉ thoáng hiện ở cú kéo ra giữa phim | khác phần lớn |

**Tổng: 5/6 khác (1, 2, 3, 4, 6), mục 5 khác một phần.** Đạt ≥ 4/6. Rủi ro: nhãn TTS viết dưới cụm cuối giống "thẻ cuối dưới tiêu đề" của demo (chi tiết bắt buộc).
