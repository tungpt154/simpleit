# Storyboard — EXP-01 Một dòng retry khiến hệ thống sập dây chuyền (Lemo-Opuscar `oscilloscope-math`, 1080×1920, 24 fps)

> Trạng thái: **production** (đã dựng, đã qua QA lần 1 "passed with minors", đã sửa; bản sửa chưa kiểm độc lập lại). Bảng dưới đọc từ **khung thật** (`video/tools/dump_texts.mjs` → `window.TEXTS(t)`, bước 0,1 s, chỉ chữ có độ sáng > 0,35), không gõ lại từ script. Số trên hình đều tính từ `video/data.json` (= chạy lại `research/code/retry_sim.py`, kiểm bằng `video/tools/check_data.py`).

## Chữ trên màn hình

Khung cờ ở mọi cảnh (frame 0 tới hết): "Tình huống giả định —" / "mô phỏng, không phải sự cố có thật" (STIX 36 px, 2 dòng, khung viền x 180–900, y 250–340). Phụ đề burn-in từ frame 0, STIX 40 px, ≤ 2 dòng × 30 ký tự, tâm x=540, đáy ≤ 1440; cảnh S10 không burn phụ đề (câu outro đã nằm trên hình) nhưng có trong `.srt`.

| Cảnh | Mốc (s) | Chữ cố định trong cảnh | Chữ đổi theo thời gian | Phụ đề burn-in (= lời đọc) |
|---|---|---|---|---|
| S1 hook (đóng băng → tua) | 0.0–7.7 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>Dịch vụ lỗi 5 giây<br>5 giây<br>Giây N: V req/s ≈ k× (mô phỏng) với (N, V) chạy ngược từ (44, 2340) về (0, 100) khi tua; tại frame 0: "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)"<br>100 req/s (mốc nét đứt tải bình thường)<br>HUD: RUN · STOP · TIME/DIV 5 s · V/DIV 400<br>nhãn đường: A<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 400, 800, 1200, 1600, 2000 | — | Giả sử một dịch vụ / chỉ lỗi 5 giây.<br>Vậy mà trong mô phỏng / này, sau 44 giây<br>tải đã gấp 23,4 lần / bình thường, và vẫn đang tăng. |
| S2 mô hình 100 client | 7.7–12.2 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>100 client × 1 req/s = 100 req/s<br>(mô phỏng)<br>100 req/s (mốc nét đứt tải bình thường)<br>HUD: RUN · TIME/DIV 5 s · V/DIV 400<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 400, 800, 1200, 1600, 2000 | — | Tình huống giả định: / 100 client,<br>mỗi client gửi / 1 request mỗi giây. |
| S3 một dòng retry | 12.2–21.0 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>pseudo-code<br>lỗi -> thử lại ngay (không giới hạn)<br>L(t) = 100 + R(t)<br>L: tải vào · R: lượt thử lại đến<br>100 req/s (mốc nét đứt tải bình thường)<br>HUD: RUN · TIME/DIV 2 s · V/DIV 400 · TIME/DIV 5 s · V/DIV 400<br>nhãn lưới: 0, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 26, 30, 35, 40, 400, 800, 1200, 1600, 2000 | — | Mỗi client chỉ có / một dòng retry:<br>lỗi là thử lại ngay, / không giới hạn.<br>Nghe rất vô hại, / nhưng mỗi lần thử lại là<br>thêm một request nữa đổ / vào dịch vụ đang lỗi. |
| S4 lỗi giây 10, khoẻ lại giây 15 | 21.0–33.0 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>pseudo-code<br>lỗi -> thử lại ngay (không giới hạn)<br>L(t) = 100 + R(t)<br>Giây 10: dịch vụ lỗi (5 giây) (mô phỏng)<br>Giây 15: dịch vụ khoẻ lại — tải vẫn tăng<br>→ 600 req/s (mô phỏng)<br>Giả định mô hình:<br>khoẻ xử lý 150 req/s; quá tải (>150)<br>chỉ còn 40 req/s<br>150<br>100 req/s (mốc nét đứt tải bình thường)<br>HUD: RUN · TIME/DIV 2 s · V/DIV 400 · TIME/DIV 5 s · V/DIV 400<br>nhãn đường: A<br>nhãn lưới: 0, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 26, 30, 35, 40, 400, 800, 1200, 1600, 2000 | 100<br>100 → 200<br>100 → 200 → 300<br>100 → 200 → 300 → 400<br>100 → 200 → 300 → 400 → 500 | Giây thứ 10, dịch vụ lỗi.<br>Request mới vẫn đến, / retry chồng thêm.<br>Giây thứ 15, dịch vụ khoẻ lại.<br>Nhưng mô hình giả định: / khi quá tải, nó chỉ xử lý được<br>40 req/s, nên retry giữ nó / quá tải. Tải cứ tăng tiếp. |
| S5 giới hạn 3 lần | 33.0–42.9 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>150<br>Giả định mô hình:<br>khoẻ xử lý 150 req/s; quá tải (>150)<br>chỉ còn 40 req/s<br>5 giây<br>Tối đa 3 lần thử → tối đa 4 lần<br>gọi/request (nếu mọi lần đều lỗi)<br>suy ra từ định nghĩa<br>B: đỉnh 400 req/s (4×), vẫn ≈335 sau<br>khi dịch vụ khoẻ (mô phỏng)<br>100 req/s (mốc nét đứt tải bình thường)<br>HUD: RUN · TIME/DIV 5 s · V/DIV 100 · TIME/DIV 5 s · V/DIV 200 · TIME/DIV 5 s · V/DIV 400 · TIME/DIV 5 s · V/DIV 50<br>nhãn đường: A, B<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000, 1200, 1400, 1600, 1800, 2000 | — | Giới hạn thử lại / tối đa 3 lần thì sao?<br>Mỗi request vẫn có thể thành<br>tối đa 4 lần gọi nếu / lần nào cũng lỗi.<br>Trong mô phỏng, tải vẫn khoảng / 335 sau khi dịch vụ đã khoẻ. |
| S6 backoff + jitter | 42.9–48.4 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>suy ra từ định nghĩa<br>Tối đa 3 lần thử → tối đa 4 lần<br>gọi/request (nếu mọi lần đều lỗi)<br>C: backoff ·<br>D: backoff + jitter —<br>vẫn kẹt ≈330 (mô phỏng)<br>HUD: RUN · TIME/DIV 5 s · V/DIV 50<br>nhãn đường: B, C, D<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 100, 150, 200, 250, 300, 350, 400, 450 | — | Thêm backoff, giãn cách tăng / dần, và jitter, độ ngẫu nhiên,<br>tải vẫn kẹt quanh 330. |
| S7 trích dẫn AWS / Google SRE | 48.4–54.1 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>suy ra từ định nghĩa<br>Tối đa 3 lần thử → tối đa 4 lần<br>gọi/request (nếu mọi lần đều lỗi)<br>AWS Builders' Library:<br>khi lỗi do quá tải, retry làm tăng<br>tải có thể làm tệ hơn đáng kể<br>Google SRE:<br>retry có thể giữ backend<br>ở trạng thái quá tải<br>HUD: RUN · TIME/DIV 5 s · V/DIV 100 · TIME/DIV 5 s · V/DIV 50<br>nhãn đường: B, C, D<br>nhãn lưới: 5, 10, 15, 20, 25, 30, 35, 40, 50, 100, 150, 200, 250, 300, 350, 400, 450 | — | Tài liệu của AWS / cảnh báo: khi lỗi<br>do quá tải, / retry làm tăng tải có<br>thể khiến tình hình / tệ hơn đáng kể. |
| STOP (im lặng) | 54.1–55.3 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>AWS Builders' Library:<br>khi lỗi do quá tải, retry làm tăng<br>tải có thể làm tệ hơn đáng kể<br>Google SRE:<br>retry có thể giữ backend<br>ở trạng thái quá tải<br>HUD: STOP · TIME/DIV 5 s · V/DIV 100<br>nhãn đường: B, C, D<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 100, 200, 300, 400, 500 | — | — (im lặng) |
| S8 ngân sách retry | 55.3–71.7 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>E: backoff + jitter + ngân sách retry<br>Hết ngân sách = không thử lại<br>→ đỉnh 112 req/s → về 100 (mô phỏng)<br>Phụ thuộc cách dịch vụ xử lý<br>khi quá tải (giả định của mô hình)<br>HUD: RUN · TIME/DIV 2 s · V/DIV 10 · TIME/DIV 2 s · V/DIV 20 · TIME/DIV 2 s · V/DIV 5 · TIME/DIV 5 s · V/DIV 100 · TIME/DIV 5 s · V/DIV 20 · TIME/DIV 5 s · V/DIV 50<br>nhãn đường: B, C, D, E<br>nhãn lưới: 0, 5, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 26, 28, 30, 35, 40, 50, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 160, 170, 180, 190, 200, 220, 240, 250, 260, 280, 300, 350, 400, 450, 500 | — | Trong mô phỏng, chỉ khi / thêm ngân sách retry,<br>hết ngân sách là thôi / không thử lại, tải mới đỉnh<br>112 req/s rồi về 100,<br>đổi lại một số request / bị từ chối sớm.<br>Nếu dịch vụ quá tải / mà vẫn xử lý<br>bình thường, trong / mô phỏng mọi chính sách đều<br>hồi phục; kết quả phụ / thuộc giả định này. |
| S9 khuyến nghị + hai con trỏ đo | 71.7–82.3 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>Giây 44 (mô phỏng)<br>D = 323 · E = 100 · Δ = 223 req/s<br>Δ = 223<br>Khuyến nghị của mình<br>Giới hạn lần + giãn cách chưa<br>chắc đủ → thêm ngân sách retry<br>Tình huống giả định — số liệu từ mô phỏng<br>HUD: STOP · TIME/DIV 5 s · V/DIV 50<br>nhãn đường: D, E<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 100, 150, 200, 250, 300, 350, 400, 450 | — | Từ mô phỏng này, khuyến / nghị của mình: giới hạn<br>số lần và giãn cách / chưa chắc đủ, hãy thêm<br>ngân sách retry, để dịch vụ / lỗi còn đường hồi phục.<br>Circuit breaker là / chuyện của một tập khác. |
| S10 outro | 82.3–86.5 | Tình huống giả định — mô phỏng, không phải sự cố có thật (khung, suốt phim)<br>5 giây<br>Follow kênh và ấn thích để<br>không bỏ lỡ video mới!<br>Giây 44 (mô phỏng)<br>D = 323 · E = 100 · Δ = 223 req/s<br>Δ = 223<br>Giọng đọc tạo bằng TTS (AI)<br>HUD: STOP · TIME/DIV 5 s · V/DIV 50<br>nhãn đường: D, E<br>nhãn lưới: 0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 100, 150, 200, 250, 300, 350, 400, 450 | — | Follow kênh và ấn thích / để không bỏ lỡ video mới! |

### Chữ mới của phim, không có nguyên văn trong script (cần delta fact-check)

| Chữ / số | Ở đâu | Cơ sở | Rủi ro |
|---|---|---|---|
| `STOP` / `RUN`, `TIME/DIV n s · V/DIV m` | nhãn oscilloscope (HUD) suốt phim | ngữ pháp giao diện của style; n, m là thang đang hiển thị | không mang khẳng định kỹ thuật |
| `A B C D E` ở lề phải đồ thị | nhãn 5 chính sách | khớp ký hiệu A–E của `retry_sim.py` | **chính sách nào là gì chỉ nói ở S5/S6/S8**; A = retry vô hạn (S3–S4), B = tối đa 3 lần, C/D = backoff + jitter, E = + ngân sách retry. QA kiểm có hiểu được không |
| `5 giây` (nhãn băng vàng giây 10–15) | trên đồ thị | script "lỗi 5 giây", giây 10–14 | khớp `OUT_START=10, OUT_END=15` |
| `150` (đường nét đứt) | S4–S5 | mô hình: sức chứa khoẻ 150 req/s | có trong khối giả định mô hình |
| `Giây N: V req/s ≈ k× (mô phỏng)` chạy 44 → 0 khi tua | S1 | cùng công thức với dòng hook | mỗi cặp (N, V) lấy từ `data.json`; k = V/100 |
| `L: tải vào · R: lượt thử lại đến` và công thức `L(t) = 100 + R(t)` | S3 | mô tả mô hình: tải = 100 client mới + lượt retry; **không có trong script** | cần fact-checker xác nhận phát biểu này đúng với `retry_sim.py` (tải vào = request mới + retry) |
| `pseudo-code`, `suy ra từ định nghĩa`, `Khuyến nghị của mình` | thẻ nhỏ phía trên | nhãn phân loại (script ghi sẵn "pseudo-code"; "suy ra từ định nghĩa" theo ghi chú beat 5; "Khuyến nghị của mình" = OPINION) | nhãn nhận định đúng luật 3 |
| ~~`giây 44: B = 335 · C = 328 · D = 323`~~ | S6 | **đã bỏ sau QA lần 1** (I2: bị cắt khi chuyển cảnh; lời đọc chỉ nói "quanh 330") | thay bằng nhãn từng đường ở dòng dưới |
| `C: backoff ·` / `D: backoff + jitter —` / `vẫn kẹt ≈330 (mô phỏng)` | S6 (mới, sau QA lần 1) | I1a: văn bản đã được hai người duyệt độc lập; C = backoff không jitter, D = backoff + jitter (khớp `POLICIES`); B vẫn được mô tả bằng khối "Tối đa 3 lần thử…" đang hiện | thay cho nhãn gộp "Thêm backoff + jitter: vẫn kẹt ≈330" |
| `100 req/s` (nhãn mốc nét đứt) | S1–S5 (từ frame 0 tới trước vặn núm ≈33,3 s) | "100 req/s" là tải bình thường, có trong script; QA minor 5 | không thêm chữ mới ngoài "100 req/s" |
| `Giây 44 (mô phỏng)`, `D = 323 · E = 100 · Δ = 223 req/s`, nhãn `Δ = 223` | S9–S10 | Δ = D[44] − E[44] = 323 − 100, tính từ `data.json` (sau QA lần 1: đổi B → D, khớp "giãn cách + giới hạn lần chưa chắc đủ" vì D = backoff + jitter + giới hạn lần) | Δ là số suy ra, không có trong script; mô tả "khoảng cách tải giữa chính sách D và E tại giây 44" |
| `Giọng đọc tạo bằng TTS (AI)` | S10 | nhãn bắt buộc của chuỗi | — |

## Cảnh, máy quay, ghi chú bố cục

| Cảnh | Mốc (s) | Hình / chuyển động máy | Ghi chú |
|---|---|---|---|
| S1 | 0–7.7 | Toàn cảnh khoá: đồ thị A đủ 0–44 s, con trỏ ở giây 44, đèn STOP; từ ≈5.9 RUN, con trỏ tua về 0, đường bị xoá | frame 0 đã có đủ cờ, số 2340, 23,4×; "5 giây" của tiêu đề bay thành nhãn băng lỗi |
| S2 | 7.7–12.2 | Toàn cảnh; đường 100 phẳng, lưới 100 chấm client nhấp | |
| S3 | 12.2–21.0 | Đẩy vào trục thời gian (TIME/DIV 2 s); pseudo-code gõ, công thức hiện từng ký tự | |
| S4 | 21.0–33.0 | Theo đầu vẽ rồi kéo ra toàn cảnh; đường A tới 2340 | khối "Giả định mô hình" nằm ở vùng tiêu đề (thay pseudo-code + công thức) để không đè lên đồ thị |
| S5 | 33.0–42.9 | Vặn V/DIV 400 → 50 (lặn trục V); B hiện, đỉnh 400, kẹt ≈335 | A bay khỏi mép trên và mờ dần |
| S6 | 42.9–48.4 | Giữ khung; thêm C (nét đứt dài), D (nét chấm) | |
| S7 | 48.4–54.1 | Hai thẻ trích đối xứng quanh x=540, đồ thị mờ và bị khoét dưới thẻ | thẻ Google SRE nhẹ hơn (chỉ hình) |
| STOP | 54.1–55.3 | STOP thật: nhạc, foley, hum = 0 (digital zero), hình đứng | |
| S8 | 55.3–71.7 | RUN; E hiện; lặn vào mỏm E (V/DIV 5, TIME/DIV 2 s) rồi kéo ra | lặng thứ hai 70.6–71.7 s |
| S9 | 71.7–82.3 | Khung khoá, hai con trỏ đo D–E, Δ | khuyến nghị là OPINION, có nhãn |
| S10 | 82.3–86.5 | Khung khoá, thẻ outro cố định + nhãn TTS | |

## Lệch so với TREATMENT.md (đã quyết khi dựng)

- Khối "Giả định mô hình" chuyển từ trong đồ thị lên vùng tiêu đề, gộp thành 3 dòng (cùng chữ: 150 req/s, >150, 40 req/s) vì bản trong đồ thị đè lên băng lỗi và có đường A cắt ở cuối cảnh.
- Thẻ trích dẫn S7: đường tải, lưới, băng lỗi bị khoét dưới thẻ (không đè chữ).
- Hạt nhiễu: đổi 4 lần/giây, độ sáng 1% để bản xuất 55 MB thay vì 187 MB.

## Căn giữa (đo)

Tâm nét mực của cờ, tiêu đề, ô đọc, thẻ trích, phụ đề đều = 540 (`tools/check_center.mjs`: lệch 0,00 px trên 1732 khung; đo pixel trên khung render: cờ −0,5, tiêu đề ±0,5, ô đọc −0,5 px). Khung scope x 180–900 đối xứng quanh 540. Không có lệch có chủ ý.

## Sửa sau QA lần 1 (2026-11-30)

Sửa theo `qa.md` (9 minor) và `fact-check.md` (I1, I2); lời đọc và mốc thời gian (`vo.json`) không đổi.
- **I1a (S6):** nhãn gộp "Thêm backoff + jitter: vẫn kẹt ≈330" thành ba dòng theo từng đường: `C: backoff ·` / `D: backoff + jitter —` / `vẫn kẹt ≈330 (mô phỏng)` (≤ 23 ký tự/dòng). B vẫn được mô tả bằng khối "Tối đa 3 lần thử → tối đa 4 lần gọi/request" đang hiện ở S5–S6.
- **I1b (S9–S10):** hai con trỏ đo D (323) và E (100): `D = 323 · E = 100 · Δ = 223 req/s`, nhãn `Δ = 223` (tính từ `data.json`: `S.D[44] − S.E[44]`). Nhãn đường ở S9: D và E; B, C mờ.
- **I2:** bỏ hàng `giây 44: B = 335 · C = 328 · D = 323` (không có chỗ hiện đủ ≥ 1,5 s mà không đụng mốc âm thanh).
- **Bố cục:** khối ô đọc dời lên (dòng 3 cách khung phụ đề ≥ 17 px; nhãn trục thời gian cách ô đọc ≥ 12 px); khung phụ đề nền kết thúc đúng y = 1440; thẻ nhỏ ("pseudo-code", "suy ra từ định nghĩa", "Khuyến nghị của mình") dời xuống ≥ 14 px dưới khung cờ; dòng khuyến nghị S9 dời xuống tương ứng; nhãn "5 giây" có nền trống (đường tải/con trỏ không cắt chữ).
- **Mốc 100:** nét đứt mờ + nhãn "100 req/s" ở S1–S5 (chữ có trong script).
- **Phụ đề:** cue 2 ngắt "Vậy mà trong mô phỏng này," / "sau 44 giây" (giữ nguyên cụm "mô phỏng này"); cue 31 giữ "mô phỏng này," cùng dòng; thời gian cue không đổi.
- **Âm thanh:** foley hạ thêm 4 dB quanh 15,7 · 21,4 · 26,5 s; trần limiter khi mux −1,9 dBFS (bản xuất −1,8 dBTP).
- **TREATMENT.md §10 "So với demo":** đã bổ sung (4/6 khác, giữ nguyên cảnh đặc trưng và đường đi máy; nêu rõ).
