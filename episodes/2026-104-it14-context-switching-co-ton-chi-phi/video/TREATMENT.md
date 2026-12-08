# IT-14 · Context switching có tốn chi phí? — treatment (hologram-hud, 1080×1920, 30 fps)

**Style:** Sci-fi Hologram HUD của Lemo-Opuscar (`styles/hologram-hud`). Giữ theo brief vì nội dung khớp: một **vật thể có bộ phận** (CPU) bị quét thành khung dây ánh sáng, các hộp khoá mục tiêu vào từng bộ phận (thanh ghi, cache, TLB), mỗi bộ phận mở ra "local explode", và nhãn kết luận **lăn từ ký tự rác thành chữ thật**. Không phải gõ code, không phải thao tác công cụ, nên không dùng living-screencast. Khác neighbours: dark-keynote (ALG), telestrator (SWE-02), circuit-board (SWE-06), precise-mechanism (IT-15), microgame (IT-16), iso (IT-11), blueprint (IT-13).
**Điều chỉnh cho dọc 1080×1920 và nội dung:** (1) Thư viện chỉ có STYLE.md + DEMO.md, **không kèm engine** (`demo/engine/holo.js`): tự viết engine wireframe nhỏ (chiếu phối cảnh, sương mù theo độ sâu, quét, khoá mục tiêu, chữ lăn, bảng tối) trong `film.js`. (2) Rajdhani không có tiếng Việt: dùng **Chakra Petch** (OFL, có subset vietnamese) cho chữ; số/nhãn mono dùng JetBrains Mono. (3) Không đưa chữ số "telemetry" giả lên HUD (mọi số trên màn hình phải có nguồn): chỉ có thước kẻ, góc khung, thanh "giọng nói" không số. (4) Chữ nhãn giữ đúng chữ hoa/thường của bảng "Chữ trên màn hình" (không ép in hoa toàn bộ) để khớp script đã gate.
**Màu:** một hue lạnh **bạc hà `#55F0C8`** + một màu nhấn **cam `#FF9F2E`**. Cam chỉ dành cho *giá trị vừa khoá*: các nhãn kết luận (KHÔNG TỰ ĐỘNG…) ở lúc chúng khoá, và dấu PC. Trắng gần-hue = nhiệt (cạnh nóng, tia flash). Còn lại là bạc hà ở vài mức alpha.

## Ý tưởng
CPU là vật thể. Luồng là những **chấm sáng** (40 chấm) xếp hàng quanh bệ chiếu, lõi là 4 khối trên mặt chip. "Đổi luồng" là chấm này bị rút khỏi lõi và chấm khác vào thay, và mỗi lần như vậy phải **mở lõi ra** xem: bên trong có gì bị lưu, bên cạnh có gì nguội đi. Mỗi tầng mở sâu thêm một lớp (thanh ghi → cache → TLB), cuối cùng khoé lại ở chính hình ban đầu nhưng nghĩa đã khác.

## Ba cấu trúc ứng viên
1. **Teardown từng lớp một (đã chọn).** Mở bằng góc nhìn từ trên xuống: 4 lõi + 40 chấm, hỏi ngay (frame đầu đủ thông tin). Mỗi nhịp sau khoá vào một bộ phận và mở một lớp sâu hơn: lõi → thanh ghi (lưu/nạp) → thanh thời gian (chi phí trực tiếp) → cache (chi phí gián tiếp, hai trạng thái working set) → TLB/page table (hai nhánh tiến trình) → kéo ra, trở lại góc nhìn 4 lõi/40 chấm với kết luận. Chọn vì mỗi nhịp của script là đúng một "bộ phận để mở", và vòng khép kín hình ban đầu.
2. **Upgrade (cũ → mới).** Hai phiên bản "4 luồng" và "40 luồng" cùng đứng trên bệ, mọi con số lăn từ cũ sang mới. Loại: script cố ý không có số đo (không µs, không bội số), cuộc so sánh sẽ đòi con số.
3. **Loop screen.** Năm cảm biến lặp, không lời. Loại: phim có lời đọc 69 s dài, nội dung là nhân quả chứ không phải liệt kê thông số.

## Logline và vòng cung
Bốn lõi, bốn mươi luồng: người xem hỏi "có nhanh hơn không?". Khung dây CPU mở từng lớp, cho thấy mỗi lần đổi luồng đều có một khoản phải trả (lưu/nạp thanh ghi, cache nguội, TLB), nên câu trả lời quay về hình ban đầu nhưng là "chưa chắc".
setup (hook, hỏi) → turn (nhịp 3–6: mở lớp, nhìn thấy cái giá) → ending (hình đầu, nhãn "Chưa chắc nhanh hơn" khoá cam, CFS làm chứng).

## Khác demo (e-bike spec walkthrough) ≥ 4/6 — đã đối chiếu sau khi mở DEMO.md
| Mục | Demo | Tập này | Khác? |
|---|---|---|---|
| Cấu trúc | scan-in → tiêu đề → 3 × (khoá → máy quay → local explode → leader → giá trị) → regroup → hologram đặc → bảng spec → end card; chip thông số dock bên trái | teardown sâu dần (lõi → thanh ghi → thanh thời gian → cache → TLB/page table), không có chip dock, không hologram đặc | khác |
| Mở đầu | quét vật thể mọc từ bệ, tiêu đề lăn sau khi quét | khung 0 đã đủ vật thể + chữ (góc nhìn trên xuống), sóng quét chỉ chạy qua sau đó, tiêu đề đứng yên | khác |
| Khoảnh khắc đặc trưng | phần 1 làm một cú: khoá, đẩy máy, nắp trượt, ô sáng, leader, "80 km" lăn cam | nắp lõi trượt theo trục z để lộ hàng thanh ghi lưu/nạp (+ hai ô cache cạnh nhau); nhãn lăn cam ở đây là kết luận, không phải thông số | khác một phần |
| Máy quay | orbit/crane, whip có motion blur, turntable | camera nghiêng tĩnh trượt chậm, trên xuống ở các cảnh sơ đồ, không whip, không turntable | khác |
| Nhạc | 120 BPM, một lớp thêm cho mỗi bộ phận, lặng, drop lúc bật sáng | 92 BPM Am–F–C–G, vibraphone/glockenspiel/harp + bass xung, ba lặng thật, không drop | khác |
| Kết | scan-erase từ trên xuống, bảng lockup, end card | quay lại hình đầu thu nhỏ với kết luận, rồi outro với bệ tắt dần (power-down) | khác |
Kết quả: 5/6 mục khác (mục "khoảnh khắc đặc trưng" giữ chung ngữ pháp khoá/nắp trượt/chữ lăn vì đó là ngôn ngữ của style).

## Benchmark
Học: ngữ pháp HUD của giao diện phim *Oblivion* (một màu, đường chỉ, nhiều khoảng trống) cho bố cục; CAD exploded view để hiểu "vỏ trượt theo trục, ruột nằm yên và sáng lên". Không lấy: bố cục, icon, font, màu của phim; hình dạng chip của hãng nào.

## Danh sách cảnh (khung dọc; cụm chính x 180–900, tâm 540)
Bố cục dọc cố định: tiêu đề y 262–318 · nhãn giả định (nhịp 1, 7) y 332–372 · **sân khấu** (khung dây) y 390–980 · **bảng thông tin** y 1000–1290 · phụ đề y ≤ 1440.
| # | Giờ | Cảnh | Khung / máy | Lý do |
|---|---|---|---|---|
| 1 | 0–9,3 | CPU nhìn từ trên: 4 lõi, 40 chấm luồng thành vòng; nhãn "4 lõi · 40 luồng", hộp hỏi, "Không tự động" lăn khoá cam | toàn cảnh, pitch 62°, đẩy nhẹ | hook đủ thông tin khung 0; "không tự động" là giá trị đầu tiên khoá |
| 2 | 9,3–15,9 | chấm được mượn vào lõi rồi bị rút, chấm khác vào; mũi tên đổi; "CONTEXT SWITCH" lăn | đẩy vào một lõi | cho thấy đổi luồng |
| 3 | 15,9–22,2 | khoá vào lõi, vỏ trượt lên theo trục z, lộ khối thanh ghi: khối cũ (vạch liền) cất vào hộp, khối mới (vạch đứt) nạp vào; hàng PC nóng, nhãn PC cam | cận cảnh, nghiêng 40° | "lưu/nạp" thành hành động có thể thấy |
| 4 | 22,2–28,6 | thanh thời gian: "code của bạn" – khoảng "hệ điều hành" – "code của bạn"; khoảng giữa nhấp nháy; không số, không thang | nhìn trên xuống, trượt ngang | chi phí trực tiếp, đúng "không có thang đo" |
| 5 | 28,6–45,5 | ô cache lấp bằng khối luồng cũ; luồng mới tra, trượt, mũi tên đến "bộ nhớ" rồi về; sau đó hai ô cache cạnh nhau (working set vượt mép / còn dư) | nghiêng 35°, rồi trên xuống đối xứng | chi phí gián tiếp, hai trạng thái so sánh |
| 6 | 45,5–59,2 | hai cột: cùng tiến trình giữ nguyên page table, TLB sáng; khác tiến trình thay page table, TLB mờ rồi hoặc xoá hoặc giữ nhãn ASID | trên xuống, đối xứng | hai nhánh |
| 7 | 59,2–69,1 | quay lại 4 lõi + 40 chấm (thu nhỏ); "Chưa chắc nhanh hơn" lăn khoá cam; bảng CFS + nguồn kernel.org; dòng phạm vi | kéo ra | kết vòng |
| 8 | 69,1–72 | outro: thẻ câu cố định + nhãn TTS; bệ tắt dần (power-down), chỉ còn vòng bệ | tĩnh | kết đúng ngữ pháp style |

Chuyển cảnh: **mặt phẳng quét** ngang (từ trên xuống) với đường sáng cạnh nóng; không cắt, không fade. Một glitch 3 khung đúng một lần, ở lúc "CONTEXT SWITCH" lần đầu.

## Cue map và âm thanh
Nhạc 92 BPM, hợp âm tối (Am – F – C – G), synth lạnh (saw/FM từ sample thư viện hoặc synth numpy), pulse thấp; foley: khoá mục tiêu = thump + clack + bíp hai âm; chữ lăn = tick theo khung; vỏ trượt = servo; chiếu = hum 40/80/120 Hz. Ba **lặng thật** (digital zero): trước "Chưa chắc nhanh hơn" (nhịp 7), và hai chỗ lời đọc nghỉ ở nhịp 5 và 6 (ghi trong `prepare.py`). Mọi khoảng lặng không có blip UI. Giọng đọc −14 LUFS, nhạc ≈ 14 dB dưới lời, duck có giữ, tiếng khoá thoát khỏi duck.

| Phần | Bed | Foley chính | Nhạc |
|---|---|---|---|
| 1 hook | hum bệ | tick khi chữ lăn, quét đầu | pulse thưa |
| 2 | hum | glitch + servo ở CONTEXT SWITCH | thêm lớp bass |
| 3 | hum | vỏ trượt, "đóng hộp", bíp PC | lớp arp |
| 4 | hum | một tiếng thấp kéo dài ở khoảng HĐH | thả bớt |
| 5 | hum | tra cache (tick), miss (thud) | arp chậm dần |
| 6 | hum | page table đổi (clack), TLB tắt (snap) | giữ |
| 7 | hum | khoá cam (thump + bíp), quét | lặng → hợp âm mở |
| 8 outro | hum tắt dần | power-down | nốt kéo dài |

## Phụ đề và tiêu đề
Phụ đề kiểu HUD: bảng tối viền 1 px kèm ngoặc góc và các vạch "voiceprint" chạy theo giọng (không có số); ≤ 2 dòng × 30 ký tự, ≥ 1,5 s mỗi cụm, tâm x=540, đáy ≤ y 1440. Tiêu đề (tên tập) là một phần của cảnh, lăn vào ở đầu như một giá trị, rồi ở yên trên bảng viền. Không chip mã tập. Số viết bằng chữ số.
