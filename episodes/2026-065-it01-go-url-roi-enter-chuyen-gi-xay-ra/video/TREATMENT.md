# TREATMENT — IT-01 · Gõ URL rồi Enter: chuyện gì xảy ra? (style `transit-map`, 1080×1920, 30 fps)

> Viết **trước** khi mở `DEMO.md` và mã demo. Mọi thời điểm tuyệt đối lấy từ `timeline.json` (sinh từ `vo.json` + `words.json`); bảng dưới ghi theo nhịp lời đọc và từ neo.
> Style gốc: `~/lemo-opuscar/styles/transit-map/STYLE.md` (bất biến). Script: `script.vi.md` v1.2, fact-check passed. Chữ trên hình chỉ lấy từ cột On-screen (+ các nhãn phim đã liệt kê ở `storyboard.md` mục "Chữ trên màn hình").

## 1. Ba cấu trúc ứng viên

**A. Một hành trình, có đường về.** Một đầu bút đỏ (chính là *yêu cầu* của trình duyệt) đi qua 6 ga theo thứ tự: 1 tách URL, 2 DNS, 3 TCP, 4 TLS, 5 HTTP, 6 hiển thị. Đường thứ hai chỉ xuất hiện khi thật sự có thứ thứ hai tới: tuyến "https" (xanh lá) xuất phát từ ga 1 và *đến* ga 4 làm ga 4 thành điểm đổi tuyến rơi xuống; tuyến "phản hồi" (xanh navy) rời ga 5 chạy về ga 6. Cuối phim thêm một tuyến tắt (cache) bỏ qua ga 2–4. Kết bằng toàn mạng, cuối cùng in một khối chữ ở lề tờ giấy.
**B. Hai mạng so sánh: http và https.** Hai tuyến cạnh nhau, chỉ khác ga TLS, rồi bảng so sánh. Đẹp về hình, nhưng script không so sánh hai giao thức; sẽ phải thêm nội dung (vi phạm "chỉ xoá/rút").
**C. Bàn cờ vòng thi.** 6 "quận" như ô cờ, bảng điểm lớn. Bám script game-show nhất nhưng bỏ ngôn ngữ bản đồ (là kiểu "bảng điểm" mà brief bảo chỉ giữ khi hợp).

**Chọn A.** Lý do: (1) đúng nghĩa đen của câu chuyện ("chuỗi 6 bước, tuyến nào tới mới đổi tuyến"); (2) mỗi vòng = một ga, điểm = đồng hồ đếm cơ học (đúng ngôn ngữ style); (3) "https thêm ga TLS" và "cache = tuyến tắt" thể hiện trực tiếp bằng điểm đổi tuyến và tuyến mới, không cần chữ giải thích thêm; (4) giữ nguyên toàn bộ lời đọc và chữ trên hình của script.

**Mở đầu:** tờ bản đồ in sẵn nằm trọn trong khung từ frame 0: khối tiêu đề (cartouche) in URL `https://example.com/index.html`, dòng `DNS · TCP · TLS · HTTP`, huy hiệu `6 VÒNG`; 6 ga đã in tên (xám, chưa sáng), đường đi dự kiến là hàng chấm mực; đồng hồ đếm `0/6`. **Kết:** vòng ga cuối rơi xuống, camera nâng lên thấy cả mạng + mép giấy + mặt bàn, khối chữ kết `6 VÒNG: URL → DNS → TCP → TLS → HTTP → VẼ` in ở lề; câu outro in trong cùng khối.

**Logline.** Một cú Enter là một đầu bút chạy qua 6 ga; chỉ khi có tuyến thứ hai tới thì ga mới thành điểm đổi tuyến.
**Vòng cung:** setup (cả lộ trình in sẵn, bút chờ ở ga 1) → các ga lần lượt sáng, ga 4 "rơi" khi tuyến https đến (bước ngoặt ở bản đồ) → ga 5 có đường về, ga 6 hiện chữ đầu tiên → tuyến tắt cache phủ mờ ga 2–4 → toàn mạng, 6/6.

## 2. Benchmark
- **Học:** (a) dải sơ đồ tuyến trong toa tàu điện ngầm: ga đã qua tối, ga kế tiếp sáng, bạn luôn thấy cả tuyến mà vẫn biết đang ở đâu; thời gian dừng ở mỗi ga; (b) ảnh chụp macro / máy quét phẳng của tờ bản đồ in nằm trên bàn: nghiêng nhẹ, nét nông, mép giấy, ánh sáng xiên. Về nhịp: mỗi ga một "nhịp thở" (đến, đọc, đi).
- **Không lấy:** bố cục, màu, kiểu số hiệu tuyến của bất kỳ mạng thật nào; không nhắc tên chúng trong phim.

## 3. Mạng (dữ liệu, đơn vị G; mạng tự dựng vì chủ đề là ẩn dụ, ghi trên hình "Sơ đồ minh hoạ")
| Tuyến | Màu / dạng | Đi từ → tới | Ý nghĩa |
|---|---|---|---|
| Yêu cầu | đỏ (accent), 0.15 G | ga 1 → 2 → 3 → 4 → 5 | đầu bút = yêu cầu của trình duyệt |
| https | xanh lá, 0.15 G | ga 1 → ga 4 (đường riêng, không dừng ở ga 2–3) | "https báo hiệu có thêm bước mã hoá" → điểm đổi tuyến ga 4 |
| Phản hồi | navy, 0.15 G | ga 5 → ga 6 | máy chủ trả lời: `200 OK + HTML`, ga 5 thành điểm đổi tuyến khi bút rời đi |
| Cache | tím xám, đoạn tắt | ga 1 → ga 5 (qua ga CACHE) | "DNS và kết nối được dùng lại": đi tắt |
Đoạn ga 4 → 5 vẽ **dạng đường hầm** (nét đứt + hai viền): HTTP đi bên trong kết nối đã mã hoá. Hàng chấm mực = đường dự kiến in sẵn. Chỉ 8 hướng, mọi góc bo một bán kính.
Mạng nhỏ hơn sàn "≥ 5 tuyến / ≥ 40 ga" của style vì nội dung chỉ có 6 bước; **không bịa thêm tuyến có nghĩa**. Để tờ giấy không trống ở cảnh rộng, thêm 2 tuyến **trang trí** mảnh, màu nhạt, không tên, không chạm ga nào (hai tuyến chỉ đi ngang qua, ghi trong storyboard là "trang trí, không mang nghĩa").

## 4. Danh sách cảnh / ống kính (chi tiết thời gian: `timeline.json`)
Camera: kim lỗ 32°, chỉ nghiêng (tilt) và quay (heading); **mọi nghỉ (rest) có tâm ngắm x = 540**: đo bằng bbox mực trên khung render.

| # | Nhịp VO | Khung | Chuyển động và lý do |
|---|---|---|---|
| S1 | 1 (0–10,2 s) | **Rộng, tilt ~8°**, ~135 px/G, ngắm giữa cụm | Phải thấy đủ URL + 6 ga ngay frame 0 (quy tắc 1). Rất chậm trôi nghiêng 8°→16° để lộ chiều sâu và mép giấy. Mỗi từ DNS / TCP / TLS / HTTP, nhãn ga tương ứng (2,3,4,5) nháy vòng mực. "Cùng chơi 6 vòng": đồng hồ lăn rồi dừng ở 0/6; bút đỏ ở ga 1 đập nhịp (chấm "bạn ở đây") |
| S2 | 2 (vòng 1) | **Gần, tilt 20°**, ~230 px/G, ngắm ga 1 | Sau khi đã thấy cả tuyến, mới lại gần. Khung có chú thích `scheme / host / path` in trên giấy; ô `https` nháy, ổ khoá mờ; tuyến xanh lá bắt đầu rời ga 1 (ga 1 thành capsule, rơi nhẹ). Đồng hồ 1/6 |
| S3 | 3 (vòng 2) | **Bám đầu bút**, tilt 25°, ~190 px/G | Bút chạy lên ga 2: bong bóng hỏi `"example.com ở đâu?"` → trả lời `Địa chỉ IP đây!` + `203.0.113.7` + nhãn `ví dụ`; dấu `TRÚNG`. Đồng hồ 2/6 |
| S4 | 4 (vòng 3) | Giữ, tilt 12°, ~210 px/G | Ba mũi tên 1 Chào · 2 Đáp · 3 Xác nhận (SYN, SYN-ACK, ACK nhỏ) giữa hai đầu; ghi chú HTTP/3 in ở lề dưới. Đồng hồ 3/6 |
| S5 | 5 (vòng 4) | **Thả thấp, tilt ~58°**, ~185 px/G, ngắm ga 4 (khẩu độ lớn) | Ngưỡng/đường hầm: tuyến https *đến*, ga 4 **rơi xuống** thành capsule (khoảnh khắc đặc trưng, nhịp mạnh nhất), khoá đóng, đoạn 4→5 chuyển nét đứt. Thẻ `bản mới: 1.3`, `Mã hoá + xác thực server`. Đồng hồ 4/6 |
| S6 | 6 (vòng 5) | Bám bút, tilt 22°, ~170 px/G | Request `GET /index.html` bay theo bút trong hầm; ga 5 thành capsule khi tuyến navy rời đi; thẻ `200 OK + HTML` quay lại. Đồng hồ 5/6 |
| S7 | 7 (vòng 6) | Tilt 10° → 0°, ~200 px/G, ngắm ga 6 | Dịch qua tờ giấy (glide): HTML → cây DOM nhỏ, ghép khối CSS, lưới bố cục, khung trang hiện thanh chữ đầu tiên; vòng terminus rơi xuống. Đồng hồ 6/6 |
| S8 | 8 (thực tế nhanh hơn) | **Lặng khoảng 0,6 s (khoảng nghỉ của lời)**, rồi kéo lùi tilt 12° → 0°, ~110 px/G | Phủ màn giấy (veil 60%) lên ga 2–4 còn ~20%; tuyến tắt tím xám vẽ từ ga 1 qua ga `CACHE` tới ga 5 |
| S9 | 9 (tổng kết) + outro | Khoảng nghỉ 0,8 s, rồi **nâng lên**: tilt 0° → ~30°, ~58 px/G, thấy mép giấy và mặt bàn; cuối nghiêng về nhìn từ trên | Cả mạng, 6 ga sáng đủ, `6/6`; khối kết `6 VÒNG: URL → DNS → TCP → TLS → HTTP → VẼ` in ở lề giấy; outro + nhãn TTS in trong cùng khối. Kết thúc ở toàn mạng (quy tắc "kết bằng toàn mạng") |
Chuyển cảnh: glide / trượt trên cùng tờ giấy; không fade, không lật trang.
Bốn kiểu máy khác nhau: nghỉ rộng nghiêng nhẹ, bám đầu bút, thả thấp ngưỡng/hầm, glide, kéo lùi/nâng lên mép giấy (≥ 4).

## 5. Cue map
- **Nhịp:** 108 BPM, mỗi phách ≈ 0,556 s, vi phách (móc kép) ≈ 0,139 s; giọng Fa trưởng. Hình khoá theo lưới móc kép gần nhất với *từ neo của lời đọc* (`tools/prepare.py`, bảng `A`); lệch ≤ 70 ms.
- **Mô-típ:** hai nốt chuông ga (Do5 → Fa5, glockenspiel) trở lại ở: khi bút rời ga 1 (mở), khi ga 4 rơi, khi 6/6 và ở nốt cuối.
- **Cộng dần theo tuyến:** đỏ = marimba móc đơn (ostinato 8 nốt); xanh lá = sáo (flute) ngắt nhịp; navy = hạc (harp) rải; tuyến tắt = xylophone staccato. Tăng tốc bằng thêm giọng, không đổi tempo.
- Từ neo (xem bảng `A` trong `prepare.py`): URL xuất hiện ở "example.com"; mỗi nhãn ga nháy ở từ DNS/TCP/TLS/HTTP của hook; `Vòng N` → bút tới ga N; `https` → ô https nháy; `Trúng` → dấu TRÚNG; `bắt tay thêm 1 lần nữa` → ga 4 rơi; `200 OK` → thẻ phản hồi; `chữ đầu tiên` → thanh chữ trên khung trang; `cache` → tuyến tắt đạt ga CACHE; `bạn thắng` → vòng kết + 6/6.

## 6. Bảng âm thanh
| Đoạn | Nền | Foley chính | Nhạc |
|---|---|---|---|
| S1 hook | phòng yên + hơi giấy | tiếng bút nỉ khi vòng nháy, kim đồng hồ ratchet lăn | pad mỏng + chuông ga; vi phách thưa |
| S2–S4 | như trên | bút nỉ trượt, "pop" mallet mỗi ga, vòng mực lan; mũi tên 1-2-3 là 3 cú nhẹ | + marimba ostinato (tuyến đỏ); thêm sáo khi tuyến xanh lá rời ga 1 |
| S5 ga 4 rơi | **tắt gần hết** 0,5 s trước nhát rơi (nghỉ thật) | huýt giảm dần + thịch trầm khi capsule rơi, nhẫn mực hai màu | im → hợp âm chuông ga + thịch; sau đó nền "chìm" lọc thấp suốt hầm |
| S6 | lọc thấp (trong hầm) | clack ray theo cặp; "thịch" request/response | + harp (navy) |
| S7 | trở lại rõ | ratchet đồng hồ chốt 6/6, gõ chữ nhẹ | chuông ga lên cao |
| S8 | nghỉ 0,6 s (im thật trước câu "Thực tế…") | whoosh mềm khi veil phủ | xylophone staccato vào |
| S9 | hơi thở phòng | chuông ga cuối | bớt dần còn pad + chuông; nốt cuối; **nghỉ 0,8 s** trước "Nhớ nhé" |
Khoảng im: 2 im toàn mix (giữa nhịp 7–8 và 8–9) + 1 nghỉ nhạc/foley chỉ còn lời trước ga 4 rơi (0,5 s); trước S8–S9 (lời có `--gap-before 8=0.6 9=0.8`, nhạc/foley = 0 trong khoảng đó). Ít nhất hai chuyển J/L-cut: tiếng ga 4 (thịch) đến trước ~0,3 s, nền hầm kéo qua sang S6.
Mix: lời −0 dBFS ref; nhạc ≈ 14 dB dưới lời, duck −10 dB, foley −6 dB; −14 LUFS; true peak ≤ −1,5 dBTP (style gốc nói −3 dBTP, giữ ≤ −3 nếu đạt).

## 7. Phụ đề và tiêu đề
- Tiêu đề phim = cartouche in trên tờ giấy (URL + dòng giao thức + huy hiệu 6 VÒNG), không phải thẻ nổi.
- Phụ đề đốt vào hình: tấm men tối đáy (cùng chất liệu đồng hồ), chữ kem Inter 500 ~40 px, ≤ 2 dòng × 30 ký tự, giữ ≥ 1,5 s, y ≤ 1440, căn tâm 540. Một ngôn ngữ (tiếng Việt). Số bằng chữ số.
- Đồng hồ: tấm men tối ở giữa-trên (x = 540, thay vì góc trái của style, để giữ trục giữa; ghi là lệch có chủ ý), nhãn `ĐIỂM`, trống lăn, đơn vị `/ 6`.

## 8. (đã chuyển xuống §10)

## 9. Ghi chú thực hiện, lệch so với kế hoạch ở trên
- **Camera là 3D thật** (WebGL, kim lỗ 32°) như engine của style; không dùng giả lập 2D. Không có lệch ở điểm này. Chỉ nghiêng (tilt), không quay (heading): mọi khung nghỉ heading 0 để giữ trục x=540. Không có cú quét thấp xoay hướng kiểu "quét qua nút dày" (style nêu, treatment không dùng).
- **fps = 30** theo STYLE.md của transit-map (không phải 24 như dark-keynote).
- Điều chỉnh bố cục sau khi đo (`tools/check_layout.mjs`, `tools/text_center.mjs`): thẻ TLS đặt dưới nhãn ga 4 (không đè), thẻ vòng 5 và khối vòng 6 dời xuống; cartouche rộng thanh mực ±3,63 G đối xứng quanh x=0 và camera nghỉ ngắm x đã chỉnh từng khung để tâm cụm (hộp chữ + thẻ + thanh) = 540 ±1,2 px; nhãn ga mờ dần khi chạm vùng đồng hồ (y<414) hoặc dải phụ đề (y>1230); phụ đề đáy 1412 (kể cả bóng ≈ 1431); cartouche chỉ hiện ở đầu phim và ở phần tổng kết (không hiện ở nhịp 8).
- Tâm cụm đo theo hộp chữ + thẻ + thanh cartouche, không tính các tuyến chạy ra khỏi khung (tuyến xanh lá/đỏ kéo dài về phía trên-trái ở vài khung nghỉ; chúng là đường, không phải nội dung đọc).
- Phụ đề không hiện sớm hơn giọng: mốc đầu nhịp cộng độ trễ thật của giọng (0,06–0,11 s, đo trên `vo.vi.wav`).
- Mạng có 4 tuyến mang nghĩa + 2 tuyến trang trí (dưới sàn "≥ 5 tuyến / ≥ 40 ga" của style, có chủ ý: nội dung chỉ có 6 bước).

## 10. Đối chiếu DEMO (đã đọc `~/lemo-opuscar/styles/transit-map/DEMO.md` sau khi viết treatment)
| # | Mục | DEMO "6 Kilometres" | IT-01 | Khác? |
|---|---|---|---|---|
| 1 | Câu chuyện, vòng cung | mạng lớn dần theo năm 1993→2026, so London/Thượng Hải, không lời | quy trình 6 bước của một yêu cầu web, có lời đọc và phụ đề, không có trục năm | Khác |
| 2 | Cấu trúc mở/đóng | mở bằng đường hầm loé trắng → chấm đỏ; đóng bằng thẻ cuối ở góc tờ giấy | mở bằng tờ giấy in sẵn đủ thông tin từ frame 0; đóng bằng toàn mạng + khối chữ kết + outro trong lề giấy | Khác |
| 3 | Ống kính, chuyển động camera | rush hầm, rê theo bút, lặn dưới sông, lùi qua mức chi tiết, quét thấp xoay hướng, panel dòng thời gian | rộng nghỉ, bám bút, một cú thả thấp ~47° ở ga 4, glide, lùi/nâng lên mép giấy; không có hầm mở đầu, không quét xoay | Khác một phần (có cú thả thấp ở ga rơi, cùng họ với "lặn" của demo) |
| 4 | Bảng màu, mạng | màu tuyến công bố của mạng thật, ~150 ga, 21 tuyến | mạng tự dựng 6 ga + CACHE; **dùng lại đúng đỏ #E3002B và navy #24346E của demo**, thêm xanh lá #1F9D57 và tím #7A5FA8; giấy/mực cùng bảng của style | Không khác (đỏ, navy, giấy) |
| 5 | Nhạc | 120 BPM Rê trưởng, hợp âm D–Bm–G–A, chuông vibraphone A5→F♯5 | 108 BPM Fa trưởng, chuông glockenspiel Do5→Fa5, cộng dần theo tuyến (marimba, sáo, hạc, xylophone), không có đội kèn/dây | Khác (cùng cách "chuông ga" làm mô-típ) |
| 6 | Đạo cụ, chữ | cartouche tên mạng, callout, panel dòng thời gian, biển tên cạnh ống kính, đồng hồ năm/km/lượt khách | cartouche = URL + giao thức, thẻ chú thích mỗi vòng, đồng hồ điểm 0–6 ở giữa-trên, cây DOM, hầm HTTP nét đứt; không có panel dòng thời gian, biển tên | Khác |
Kết quả: 5/6 mục khác (1, 2, 3 một phần, 5, 6); mục 4 không khác. Đạt ≥ 4/6, ghi rõ mục 3 chỉ khác một phần.

## 11. Sửa sau QA lần 1 (2026-11-30)
Camera nghỉ hiệu chỉnh bằng đo mực (`tools/calibrate.py`, `aim.json`), mỗi cảnh có khung nghỉ `a`/`b` (trước/sau khi thẻ vào); tuyến trang trí và tuyến cache dời khỏi vùng chữ; cartouche chỉ hiện ở đầu phim; nhãn ga tuyến tắt đổi thành `CACHE / DÙNG LẠI KẾT NỐI`, thẻ nhịp 8 `DNS và kết nối thường được dùng lại`; khối kết bắt đầu sau khi phụ đề nhịp 9 hết (85,04 s). Chi tiết và bảng tâm ở `storyboard.md`. Ghi chú: đỏ #E3002B và navy #24346E trùng demo là vai trò accent của style, không phải lấy lại cảnh.
