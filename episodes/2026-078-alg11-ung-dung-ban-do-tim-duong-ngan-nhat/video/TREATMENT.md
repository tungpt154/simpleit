# TREATMENT — ALG-11 "Ứng dụng bản đồ tìm đường ngắn nhất thế nào?" (Lemo-Opuscar · risograph · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` / mã demo cảnh của style (đã đọc STYLE.md và engine `riso.js`/`draw.js`). Lời đọc: Hải Đăng (VieNeu, `vo.json` 73,56 s kể cả outro). Phim = 73,56 s + 1,2 s giữ khung cuối = 74,76 s.

## Chọn style: không dùng `map-explainer`, dùng `risograph`
`map-explainer` (STYLE.md §1–2) là bản đồ 3D dựng từ **dữ liệu thật**: địa hình/độ sâu từ tile công khai, ảnh vệ tinh, đường bờ biển và địa danh đúng chỗ; "nothing on the ground is invented". Tập này chỉ có **đồ thị 5 nút và lưới 10×10 giả định** (script: "mọi số là ví dụ giả định") và tuyệt đối không dùng bản đồ thật, địa danh hay tên sản phẩm bản đồ. Dựng bằng `map-explainer` thì hoặc phải bịa một bản đồ (trái §1) hoặc bỏ hết nền đất và mất style. Các style bản đồ khác (`transit-map`, `circuit-board`, `satellite-briefing`) hoặc cần dữ liệu thật, hoặc bắt buộc font nét đơn tự vẽ không có tiếng Việt. Loại.

`risograph` hợp vì: (1) hai mực chồng nhau cho ra màu thứ ba = đúng nội dung "Dijkstra mở 55 ô, A* mở 10 ô, 10 ô trùng nhau": mực xanh = Dijkstra, mực hồng = A*, ô cả hai mở có màu tím; (2) tấm in có mặt khi nội dung có mặt: tấm hồng chỉ vào phim lúc nói "A*" (plates as narrative); (3) hình phẳng, đơn giản, in từng màu — đồ thị và lưới đọc được ngay, không cần minh hoạ phụ. Chỉnh cho hợp bài, không đụng STYLE.md: khổ dọc 1080×1920 (demo 1920×1080), bỏ nhân vật (phim không có người), font Be Vietnam Pro + JetBrains Mono (OFL; Jost/Bricolage của demo không đảm bảo tiếng Việt).

## Ba cấu trúc ứng viên
1. **Một hành trình theo một tuyến** (máy cuộn theo đường đi từ A tới E): hợp Dijkstra trên đồ thị nhỏ, mất chỗ cho hai lưới so sánh. Loại.
2. **Hai mực đối thoại** (chọn). Mực xanh = Dijkstra (đồ thị, mã, lưới); tấm hồng vào lúc "A*"; mực vàng chỉ đường tìm được; cuối phim các tấm rút lần lượt, còn một mực ("one ink left"). Mỗi nhịp một "tờ in", hai tờ so sánh (lưới không tường, lưới có tường) dùng chung khuôn lưới để so được.
3. **Zine** (mỗi nhịp một trang, mỗi trang một cặp mực khác nhau): vi phạm "mỗi hue một nghĩa" (hồng/xanh đổi nghĩa theo trang). Loại.

**Chọn #2.** Mở bằng hình đã hoàn chỉnh (quy tắc 1 của người dùng): tiêu đề, đồ thị 5 nút với đủ trọng số, hai dòng so sánh `A-B = 4` và `A-C-B = 1 + 2 = 3`, nhãn "giả định" ngay từ khung 0.

## Logline và cung
Hai đường từ A sang B: đi thẳng mất 4, vòng qua C chỉ mất 3. Máy chọn đường thế nào? Dijkstra mở từng nút theo chi phí; A* thêm một ước lượng để mở ít nút hơn; có tường thì lợi giảm; h đoán quá cao thì A* có thể sai.
- Setup (0–7,4 s): đồ thị, hai đường, nhãn giả định.
- Giải thích (7,4–30,9 s): bản đồ = đồ thị; Dijkstra mở A, C, B, D, E; heapq và lazy deletion.
- Bước ngoặt (31–49,3 s): lưới không tường 55 ô mực xanh; tấm hồng vào, A* mở 10 ô, 10 ô tím nằm trong vùng xanh.
- Lưu ý (49,3–58,7 s): có tường 92 so với 82; S-A-G, h quá cao thì A* trả 10 thay vì 2.
- Mở rộng + kết (58,7–74,8 s): OSRM/Valhalla (hai engine mã nguồn mở); tóm tắt ba dòng; tấm hồng và tấm vàng rút, còn mực xanh.

## Benchmark
- Tranh riso/zine hai mực (chồng mực ra màu thứ ba, lệch tấm). Học: màu thứ ba chính là thông tin. Không lấy: nhân vật, bảng màu, chuyện.
- Bảng "Dijkstra/A* visualizer" thường thấy trong bài giảng (lưới ô loang dần): học cách đếm ô; không lấy giao diện, màu hay tên của sản phẩm nào.
- Poster khoa học dạng đồ thị Fruchterman/graph drawing: nút tròn, cạnh thẳng, nhãn trọng số trên cạnh. Học: nhãn nằm trên cạnh, không đè nút.

## Bảng màu (mỗi mực một nghĩa)
Giấy ấm `#F6F1E6`. **Xanh `#0078BF`** = đồ thị, chữ, code và Dijkstra (mọi thứ "mặc định"). **Hồng huỳnh quang `#FF48B0`** = A* (ô A* mở, h, đường A* trả) — chỉ xuất hiện từ nhịp 6. **Vàng hướng dương `#FFB511`** = đường tìm được / đích (đường A-C-B, A-C-B-D-E, đường qua lưới, đường tối ưu S-A-G). Màu thứ ba = chồng mực: xanh + hồng = tím = ô cả hai thuật toán đều mở (nghĩa duy nhất). Không dùng màu đỏ cho "sai": đường A* sai (tốn 10) in hồng đúng vì đó là A*; đường tối ưu (tốn 2) vàng.

## Danh sách cảnh (mốc từ `timeline.json`)
| # | Khoảng | Cảnh | Máy / chuyển | Vì sao |
|---|---|---|---|---|
| 1 | 0–7,4 | Hook: đồ thị 5 nút đủ trọng số, đường A-C-B vàng vẽ ra theo "vòng qua C" | Tĩnh, tấm tách tự nhiên | Mọi chữ/số hiện từ khung 0 |
| 2 | 7,4–14,2 | Đồ thị thu nhỏ lên trên, ba hàng "giao lộ = nút…" sáng theo lời | Cuộn lên (máy trượt), giật tấm nhẹ | Ánh xạ bản đồ → đồ thị |
| 3 | 14,2–23,9 | Dijkstra: nút lần lượt đặc lại A, C, B, D, E; thẻ B đổi 4 → 3; đường A-C-B-D-E vàng | Đẩy vào ×1,1 | Thứ tự mở nút thấy đúng lúc nghe |
| 4 | 23,9–30,9 | Thẻ code (dòng 1–14 của `snippet.py`), ba dòng sáng ngược màu theo lời | Tĩnh | heappop / lazy deletion / heappush |
| 5 | 30,9–38,9 | Lưới 10×10: ô mực xanh loang từng vòng, đếm 1…55 | Tĩnh, tick tăng tốc | "Mở theo mọi hướng" |
| 6 | 38,9–49,3 | Tấm hồng vào (quét từ trái); `f = g + h`; nhãn Manhattan; 10 ô hồng trên hàng đầu, 10 ô tím | Quét tấm + giật tấm lớn | Bước ngoặt: A* đi có hướng |
| 7 | 49,3–58,7 | Lưới có tường (92 xanh, 82 hồng) trên; đồ thị S-A-G (h quá cao) dưới | Giật tấm, tờ mới | Lưu ý: lợi giảm; h quá cao thì sai |
| 8 | 58,7–64,2 | Hai thẻ engine OSRM, Valhalla (không logo) | Thẻ rơi vào, "ka-chunk" | Đúng như script |
| 9 | 64,2–70,7 | Ba dòng tóm tắt, vạch màu xanh/xanh/hồng | Tĩnh | Takeaway |
| 10 | 70,8–74,8 | Tấm hồng và vàng rút (quét ngược), còn mực xanh; outro + nhãn TTS | Rút tấm | Kết "còn một mực" |

Máy dùng 4 kiểu: (a) tĩnh với tấm lệch nhẹ (b) cuộn đồ thị lên (c) đẩy vào ×1,1 (d) quét tấm. Chủ thể (đồ thị/lưới) ≥ 1/3 chiều cao khung ở cảnh 1, 3, 5, 6.

## Cue map (nhạc)
Tempo 104 BPM (nhịp 0,577 s), Rê trưởng → Si thứ → Sol → La. Khí cụ: vibraphone (hợp âm, nốt chạm), marimba (tick, bass đi), kalimba (nốt đi nút), glockenspiel (mốc: 55, 10), harp (kết), cello pizzicato (đáy). Nhịp "ka-chunk" (tiếng tấm vào) tại 38,86 và 2,0. Ba lặng thật (nhạc + foley = 0) theo `timeline.json: sil`.

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | phòng khô nhỏ | tick giấy mỗi nút/đường vẽ | kalimba thưa |
| 2 | như 1 | tick "ghim" mỗi hàng | kalimba + pizz |
| 3 | như 1 | tick + nốt mỗi nút đặc lại (5 lần) | vibraphone vào |
| 4 | như 1 | click mỗi dòng sáng | marimba |
| 5 | như 1 | tick mỗi ô, tăng tốc theo vòng, "ding" ở 55 | marimba nhịp đôi |
| 6 | như 1 | "ka-chunk" tấm hồng; tick hồng 10 lần; ding ở 10 | vibraphone + glockenspiel |
| 7 | như 1 | tick, "thud" đường sai | vibraphone kéo dây |
| 8 | như 1 | thẻ rơi (thud giấy) ×2 | marimba |
| 9 | như 1 | tick ba dòng | harp |
| 10 | giảm dần | "shhk" tấm rút ×2 | nốt chốt |
Lời hơn nhạc ≈ 10 dB (RMS); chuẩn cuối −14 LUFS, true peak ≤ −1,5 dBTP (`LOUDNORM_TP=-2.5`).

## Chữ, phụ đề, tiêu đề
Be Vietnam Pro 700/600 cho chữ; JetBrains Mono cho code và số; chữ in một tấm (xanh), không viền sáng. Phụ đề = dải giấy trắng (ink 0, bo nhỏ), chữ 40 px, tối đa 2 dòng × 30 ký tự, đáy ≤ y 1440, giữ ≥ lời đọc + 0,04 s. Không hiện mã tập. Số bằng chữ số.

## Ngoài ý đồ
Bảng "Chữ trên màn hình" nằm đầu `storyboard.md` (nguồn cho delta fact-check). Mã code hiện dòng 1–14 của `snippet.py`; khai báo đồ thị (dòng 16–18) **không** hiện vì không có chỗ: ghi lại ở BUILD-NOTES.

## So với DEMO.md (đọc sau treatment): khác 5/6 mục
Cấu trúc (giải thích bằng sơ đồ và lưới, không truyện, không nhân vật; demo là một chuyến đạp xe) · mở đầu (khung hoàn chỉnh từ frame 0; demo cuộn mực xanh vào) · cú signature (mực = dữ liệu: ô hai thuật toán cùng mở ra tím; tấm hồng vào đúng lúc nói A*; demo: mỗi nơi một tấm) · đường máy (tĩnh/cuộn đồ thị lên/đẩy nhẹ; không tracking ngang) · nhạc (vibraphone/marimba/kalimba 104 BPM Rê trưởng, không bossa nova guitar). Giống: họ màu, bán sắc, giật tấm tại nhịp, tiếng máy in lúc tấm vào, kết bằng một mực.

## Đã đổi để tách vỏ khỏi ALG-20 (sau QA, 2026-12-06)
- Giấy lạnh hơn: `[240,243,234]` (trước `[246,241,230]`) trong `riso.js`; chữ canh giữa in ra từ giữa ra hai phía (ALG-20: quét trái→phải); lưới có khung mảnh; hai nhãn so sánh nhịp 7 hiện cùng lúc.
- KHÔNG đổi (để khỏi đụng lời đọc/loudness/nội dung đã qua fact-check): nhạc/tempo 104 BPM, font, khuôn phụ đề, mực vàng, outro, kết một mực. Mức trùng vỏ còn trung bình; quyết định cuối thuộc chủ kênh (gợi ý nếu muốn tách hẳn: đổi tempo/khoá khi mix lại, đổi khuôn phụ đề, giãn lịch phát hành).
