# Publish — 2026-078-alg11-ung-dung-ban-do-tim-duong-ngan-nhat

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` và `fact-check.md`. Lần 1 failed (1 major #17 "không phải lúc nào cũng nhanh hơn", 3 minor #3, #11, #15); delta lần 2 (2026-12-06) passed, #17 và #3, #11, #15 đã đóng. Delta chữ trên hình (video đã dựng): passed, 0 blocker, 0 major, 0 minor mới; không có tên sản phẩm hay địa danh thật trên hình.
- QA: **passed** theo `status.yaml` và `qa.md` lần 2 (delta, 2026-12-06): 0 blocker, 0 major, 5 minor còn mở (m2, m5, m6, m7, m8, xem bên dưới). Lần 1 failed (3 major M1 đến M3, đã sửa). **Chưa ai nghe toàn bộ âm thanh**: QA chỉ kiểm âm thanh bằng số đo; mọi mục `pronunciation.tsv` vẫn `ear?` (file ghi "Chưa nghe thử").
- `stage` trong `status.yaml` hiện là `qa`. `languages: [vi, en]` trong khi bản en tạm dừng. Publisher-prep không sửa `status.yaml`. **Giữ `stage` ở `qa` (chưa chuyển `publish-ready`) cho tới khi con người (1) nghe xong danh sách `ear?` dưới đây và (2) xem bản nháp trên nền tảng thật** (24 fps, bitrate sẽ bị nền tảng nén lại).
- Caption/mô tả/ghim dưới đây **chưa được fact-checker đọc với tư cách văn bản đăng bài**. Chúng chỉ dùng lại câu chữ của script v2 đã qua fact-check (kèm delta) và `research/code/output.txt`, không thêm khẳng định mới. Nên cho fact-checker đọc nhanh ba mục nền tảng trước khi đăng.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (9 nhịp + outro; `total` 73,56 s; `gap` 0,3 s). Cột "planned" và ước lượng ≈ 80 s của script không dùng (đo thật 73,56 s nên không phải áp "Thứ tự cắt").

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. `pronunciation.tsv` có 23 mục, **tất cả `ear?`** (theo file: 14 mục gốc và 9 số trần thêm tự động). Cột ASR lấy từ `asr_diffs` trong `vo.json` (Whisper chạy trên lời đọc riêng): chỉ là gợi ý nơi dễ sai, không thay cho nghe thật. Nghe liền 0,00 đến 73,56 s (phim dài 74,75 s theo qa.md lần 2), rồi xem lại một lượt tắt tiếng. Lưu ý: `vo.json` ghi `text` đã bỏ dấu "*" (hiện "A" thay cho "A*"); chữ trên hình và phụ đề vẫn là "A*", `tts` đọc "ây sao".

Mốc nhịp (`vo.json`, start đến start + duration): 1 = 0,00–7,12 · 2 = 7,42–13,90 · 3 = 14,20–23,64 · 4 = 23,94–30,66 · 5 = 30,96–38,56 · 6 = 38,86–49,02 · 7 = 49,32–58,36 · 8 = 58,66–63,94 · 9 = 64,24–70,16 · outro = 70,76–73,56. Khớp mốc cụm phụ đề trong `subtitles_vi.srt` (cụm 4 bắt đầu 7,42; cụm 7 bắt đầu 14,20; cụm 11 bắt đầu 23,94; cụm 14 bắt đầu 30,96; cụm 17 bắt đầu 38,86; cụm 22 bắt đầu 49,32; cụm 26 bắt đầu 58,66; cụm 28 bắt đầu 64,24; cụm 31 bắt đầu 70,76).

- [ ] **Nhịp 1, 0,00–7,12 s: hook. Ưu tiên.** "Từ a sang bê" (ASR nghe "x b", lệch), "xê" (C; ASR nghe "c"), "bốn", "ba". Nghe "A sang B" và "qua C" có nhận ra là các nút A, B, C không; nếu nghe thành "x b" hoặc khó hiểu thì đổi `tts` trong `pronunciation.tsv` rồi tạo lại nhịp. Câu cuối "Mọi số trong video là ví dụ giả định." (cụm 3, 5,50–7,38 s) là nhãn giả định của cả tập, phải nghe rõ.
- [ ] **Nhịp 2, 7,42–13,90 s.** Không lệch ASR. Nghe "giao lộ là nút, đoạn đường là cạnh" rõ; "như độ dài hay thời gian" không bị nuốt.
- [ ] **Nhịp 3, 14,20–23,64 s. Ưu tiên cao.** "Dijkstra" = "Đây-xờ-tra" (ASR nghe "sở trà", lệch), "một nghìn chín trăm năm mươi chín" (1959), "a, xê, bê, đê, e" (ASR "c b d"), "bảy". Nghe có ra "Dijkstra" không (`pronunciation.tsv` ghi có thể đổi thành "Dai-kờ-xtra"); nghe thứ tự "A, C, B, D, E" tách rõ từng chữ và "đường tới E tốn bảy". Phụ đề cụm 7 đến 10 (14,20–23,90 s) khớp lời.
- [ ] **Nhịp 4, 23,94–30,66 s. Ưu tiên.** "híp-kiu" (heapq; ASR nghe "hipkill", lệch), "Python". Nghe có ra "heapq" không; nếu không thì đổi `tts` (có thể giữ nguyên chữ) và tạo lại nhịp. "Nó không đổi mục tại chỗ, nên ta đẩy mục mới vào và bỏ mục cũ khi lấy ra" không bị nuốt (đây là ý lazy deletion).
- [ ] **Nhịp 5, 30,96–38,56 s. Ưu tiên.** "Đây-xờ-tra" (ASR "sờ cha"), "giả định trọng số không âm" (chữ "không âm" phải rõ), "mười nhân mười" (10x10), "chín bước", "năm mươi lăm" (55), "trên lưới này" (không được nuốt, đây là hedge sửa theo fact-check #11). Phụ đề cụm 14 đến 16 (30,96–38,82 s).
- [ ] **Nhịp 6, 38,86–49,02 s. Ưu tiên cao nhất.** "A*" = "ây sao", "hát" (h; ASR không lệch ở nhịp này), "gờ cộng hát" (g + h; ASR nghe "gờ" thành "gởi"), "Manhattan", "không đánh giá quá cao", "mười nút". Nghe có ra "A*", "h", "g cộng h" không; "hát" có bị nghe thành "hát" (bài hát) gây khó hiểu không (nếu có thì đổi `tts` thành "hắt" hoặc "hát" kèm chữ cái và tạo lại nhịp 6, 7). Câu "trên lưới này h là khoảng cách Manhattan" (cụm 18, 40,88–43,00 s) và "Nếu h không đánh giá quá cao, đường vẫn tối ưu" (cụm 20, 45,06–47,70 s) là hai hedge, không được nuốt. "Cùng lưới đó, A* mở 10 nút" (cụm 21, 47,74–49,28 s).
- [ ] **Nhịp 7, 49,32–58,36 s. Ưu tiên cao.** "chín mươi hai", "tám mươi hai", "con số phụ thuộc cách phá hoà" (không được cắt hay nuốt: đây là hedge của cả tập), "hát đánh giá quá cao" (ASR nghe "hát" thành "h", tức ra đúng), "A* có thể trả đường tốn mười thay vì hai". Nghe "có thể" không bị nuốt. Phụ đề cụm 22 đến 25 (49,32–58,62 s).
- [ ] **Nhịp 8, 58,66–63,94 s. Ưu tiên.** "ô ét a em" (OSRM; ASR nghe "os am", lệch nhiều), "Van-ha-la" (Valhalla; ASR nghe "vanhala", gần đúng), "Engine mã nguồn mở" (ASR nghe "mã" thành "mãng"). Nghe có ra "OSRM" và "Valhalla" không; "mã nguồn mở" rõ (chữ này quyết định nghĩa "chỉ hai engine mã nguồn mở"). "dựa trên A*, gồm cả A* hai chiều" không bị nuốt.
- [ ] **Nhịp 9, 64,24–70,16 s.** "Đây-xờ-tra" (ASR "sở cha"), "A* thêm ước lượng không quá cao" ("có" ASR nghe "cỏ": nghe "để đi có hướng" không thành "cỏ hướng"). Phụ đề cụm 28 đến 30 (64,24–70,72 s).
- [ ] **Outro, 70,76–73,56 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện ở outro.
- [ ] **Khoảng lặng giữa nhịp** (đo theo `vo.json`, gap 0,3 s): 7,12–7,42 · 13,90–14,20 · 23,64–23,94 · 30,66–30,96 · 38,56–38,86 · 49,02–49,32 · 58,36–58,66 · 63,94–64,24 s. Nghe có tự nhiên hay thành chỗ "treo" không. **Lệch với qa.md:** qa.md lần 2 ghi "ba khoảng lặng 13,78–14,28 / 44,52–45,03 / 48,92–49,36 s". Hai khoảng (13,78–14,28 và 48,92–49,36) khớp khe giữa nhịp 2/3 và 6/7; khoảng 44,52–45,03 s nằm **giữa nhịp 6** (khe giữa cụm 19 và cụm 20 của phụ đề, chỗ chuyển ý "g cộng h nhỏ nhất" sang "Nếu h không đánh giá quá cao"), không phải khe giữa nhịp. Nghe cả ba chỗ.
- [ ] **Ngắt nhịp ở cụm ngắn:** cụm 5 "giao lộ là nút, đoạn đường là cạnh," (2,02 s), cụm 13 "và bỏ mục cũ khi lấy ra." (1,90 s), cụm 21 "Cùng lưới đó, A* mở 10 nút." (1,54 s) và cụm 25 "tốn 10 thay vì 2." (1,44 s, cụm ngắn nhất): nghe có bị dồn không.
- [ ] **Nhạc/foley không lấn lời** (chỉ kiểm bằng số đo; chưa ai tách lớp nghe): nghe ở nhịp 1, nhịp 6 (nhiều ký hiệu), nhịp 7 (nhiều số) và lúc tấm hồng quét vào ~38,9 s và ~48,6–49,3 s ("ka-chunk" khi tấm vào).
- [ ] Các mục `ear?` còn lại trong `pronunciation.tsv` chưa nêu riêng (số trần 2, 3, 4, 7, 9, 10, 55, 82, 92; "g"; "Python"): đã nằm trong các nhịp trên; khi nghe, đánh dấu từng mục `ok` hoặc ghi cách đọc mới vào `pronunciation.tsv`.

Nếu nghe thấy thiếu hoặc sai chữ hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA lại. Không sửa phụ đề cho khớp một lời đọc sai.

### Minor và việc còn mở (không chặn, từ qa.md lần 2)

Chủ kênh quyết định có sửa hay chấp nhận. Sửa chữ hay bố cục trên hình thì phải dựng lại và QA lại các khung bị ảnh hưởng; đổi nghĩa chữ thì cần fact-check delta.

- [ ] **Câu hỏi mở cho chủ kênh, trùng vỏ với ALG-20 (qa.md: mức trùng còn lại trung bình ở vỏ):** đã đổi giấy lạnh hơn, chữ in từ giữa ra, thêm khung lưới, hai nhãn cùng hiện; **vẫn trùng** engine riso, Be Vietnam Pro + JetBrains Mono, khuôn phụ đề, mực vàng, 104 BPM + "ka-chunk", kết một mực, outro. Hình/bảng màu chính thấp đến trung bình (cyan + hồng + tím so với navy + san hô). qa.md: người xem khó phân biệt giấy chỉ khác vài đơn vị màu. Nếu muốn tách thật: đổi tempo/khoá, đổi khuôn phụ đề, hoặc giãn lịch phát hành ALG-11 và ALG-20 (không chặn gate; chủ kênh quyết).
- [ ] **m5, code nhịp 4 (23,94–30,66 s):** chữ code 28 px (< 34 px docs/04, mục mở của series), chỉ hiện dòng 1–14 của `snippet.py` (khai báo đồ thị, `print`, `assert` không hiện; fact-check delta chữ trên hình đã chấp nhận). Câu hỏi cho chủ kênh: chấp nhận cỡ 28 px hay dựng lại với cỡ chữ lớn hơn / tách cảnh? Đã ghi ngoại lệ trong storyboard.
- [ ] **m2, nhịp 3, 21,4–22,25 s (còn sót):** dòng thứ tự "A 0 → C 1 → B 3 → D 4 → E 7" đang gõ cùng nhãn số "4", "7" trên nút khiến tâm ink cả khung ≈ 545–549 (lệch 5–9 px, ≈ 0,9 s); từ 22,33 s dòng đủ chữ, tâm 539,5. Nên ghi ngoại lệ vào storyboard hoặc chấp nhận.
- [ ] **m6, giật tấm hồng 48,6–49,3 s:** hiệu ứng riso có chủ ý (qa.md: không thấy chồng hình ngoài ý đồ); khung 49,21–49,29 s cụm đang chuyển tâm 537,5–538,5 (2–3 khung).
- [ ] **m7, highlight code nhịp 4:** dòng sáng x 198–881, hở trái 12 px, hở phải 11–12 px (đo 1:1, sát ngưỡng 12 px, không chạm mép); dòng dài nhất `if d + w < dist.get(v, 1e9):` hở ≈ 22 px. Chấp nhận theo qa.md.
- [ ] **m8, nhịp 7, từ 51,12 s:** cụm nhãn "Dijkstra"/"A*" x 189–887 (tâm 538, lệch 2 px), từ 52,9 s x 189–889 (tâm 539). Khung 51,08 s chỉ có "Di" (tâm 521, khung chuyển). Nhãn "A* 82 nút" tới ~52,4–52,8 s theo lời. Chấp nhận theo qa.md.
- [ ] **Ghi nhận khác từ qa.md:** poster có dòng so sánh thứ hai (vạch vàng + chữ) tâm 542 (lệch 2 px); nhãn "đích cách 9 bước" và "Python 3.9.6" in từ giữa ra nhưng đủ chữ ngay đầu nhịp; chữ nhỏ nhất ≈ 28–30 px (nhãn).
- [ ] **24 fps** (ngoại lệ series Lemo, docs/04 ghi chưa xác nhận từng nền tảng): chưa thử trên nền tảng thật. Xem preview sau khi nền tảng mã hoá lại, nhất là chữ code 28 px và nhãn nhỏ nhất ~28–30 px.
- [ ] **Chuyển cảnh có chủ ý** (tấm/thanh quét, hiệu ứng riso): quanh 38,86 s (tấm hồng vào), 48,6–49,3 s và các ranh giới nhịp. Xem bằng mắt trên máy thật; qa.md không thấy nhấp nháy mạnh.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-11, tập 11/30 của series ALG (chặng 2). Pillar Thuật toán & Lập trình, hình thức explainer. Khái niệm: bản đồ coi như đồ thị có trọng số; Dijkstra (1959) mở nút theo tổng chi phí từ điểm xuất phát nhỏ nhất, giả định trọng số không âm; A* thêm ước lượng h (f = g + h), nếu h không đánh giá quá cao thì đường vẫn tối ưu; số nút mở phụ thuộc lưới và cách phá hoà; hai engine mã nguồn mở: OSRM (tiền xử lý Contraction Hierarchies và Multi-Level Dijkstra) và Valhalla (dựa trên A*, gồm A* hai chiều). **Mọi đồ thị, lưới và số (đồ thị 5 nút A–E, lưới 10x10, 55 so với 10 nút, tường 8 ô: 92 so với 82, chi phí 9 và 25, S-A-G với h(A) = 100) là VÍ DỤ GIẢ ĐỊNH do code đếm** (`research/code/shortest_path_demo.py`, `snippet.py`, `output.txt`; Python 3.9.6, `python3 -I`), **không phải benchmark, không đo thời gian chạy**, và phụ thuộc cách phá hoà.
- **File:** `exports/` (tên file mp4 **chưa xác định**: publisher-prep không liệt kê được thư mục `exports/` và qa.md không ghi tên; người đăng kiểm tra tên thật; **chưa tính md5**). Số đo theo qa.md lần 2 (đo lại thật): h264 yuv420p 1080×1920, **24 fps** (1794 khung), AAC 48 kHz stereo, **74,75 s** (≤ 100 s), loudness **−14,0 LUFS**, LRA 1,7 LU, true peak **−2,0 dBTP** (≤ −1,5 đạt). Bitrate chưa có số trong qa.md; không suy từ tập khác.
- **SRT:** `exports/subtitles_vi.srt` (31 cụm kể cả câu outro; qa.md ghi ≤ 2 dòng × 30 ký tự; đã đọc trực tiếp file: 31 cụm, mỗi cụm ≤ 2 dòng; **không tự đếm lại từng ký tự**). Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số. Cụm cuối 70,76–74,16 s theo srt. Cụm 23 kết bằng "," và cụm 24 mở bằng "Còn" viết hoa (chỉ là dấu câu, qa.md đã ghi, không đổi nghĩa).
- **Giọng:** VieNeu-TTS, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Be Vietnam Pro, JetBrains Mono (OFL), sample CC0, foley, engine riso: `assets/LICENSES.md`, qa.md lần 1 kết luận đạt.
- **Style:** Lemo-Opuscar `risograph` (storyboard ghi: không dùng `map-explainer` vì cần dữ liệu bản đồ thật; tập này chỉ có đồ thị/lưới giả định). Mực: xanh = đồ thị/Dijkstra, hồng = A*, vàng = đường tìm được, tím = ô cả hai cùng mở.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định (docs/04: chưa xác minh điều kiện bắt buộc). YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Trên video đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. Publisher-prep không xác minh lại chính sách nền tảng; người đăng kiểm giao diện lúc đăng.
- **Giới hạn ký tự từng nền tảng:** `docs/04` ghi **chưa xác minh**. Publisher-prep không có công cụ chạy lệnh (không có Bash) nên **đếm tay** (± vài chục ký tự, đếm cả dấu cách và dòng trống): TikTok ≈ 900, Facebook ≈ 1.200, mô tả YouTube ≈ 2.300. **Chưa chạy bộ đếm tự động.** Nếu nền tảng báo vượt, áp quy tắc cắt bên dưới.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 backlog; publisher-prep chưa mở lại §9) ALG đăng **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên **không** thêm dòng "tình huống giả định" của EXP (nhãn "ví dụ giả định" đã có trên hình và trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự:** cắt đoạn diễn giải (OSRM/Valhalla, S-A-G, mô tả heapq) và nguồn phụ (S2, S4, S5, S6) trước; **không** cắt cụm "ví dụ giả định", "không phải benchmark", "phụ thuộc cách phá hoà", "trên lưới này", "không đánh giá quá cao", "mã nguồn mở". Luôn giữ ít nhất **một link hạng A (S1 hoặc S3)** và dòng chân mô tả.
- **Hashtag:** 5–6 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Bộ thẻ dùng: `#dijkstra #astar #thuattoan #laptrinh #python` (5 thẻ), YouTube thêm `#Shorts` (6 thẻ). Không dùng thẻ mã tập.
- **Số và tên:** số bằng chữ số, khớp phụ đề (4, 3, 1959, 10x10, 9 bước, 55, 10, 92, 82, 25, 2). Tên ngoài video không đưa thêm: chỉ Dijkstra, A*, Python/heapq, OSRM và Valhalla (đều có trong VO nhịp 8, nguồn S5, S6) và thuật ngữ "khoảng cách Manhattan" (tên của một phép đo trên lưới, có trong VO nhịp 6; không phải địa danh). **Không** nêu ứng dụng bản đồ thương mại nào, không nêu địa danh thật, không nêu "ứng dụng X dùng thuật toán Y". Không thêm benchmark, thời gian chạy, độ phức tạp Big-O, quy mô đồ thị đường thật.
- **Không dùng mã tập ALG-11 trong tiêu đề hay caption.**
- **Ảnh bìa:** `exports/poster.jpg` = **khung hook t = 4,5 s** (qa.md lần 2 M1 đã sửa: 1080×1920; tiêu đề tâm 539; hai dòng so sánh "A-B = 4" và "A-C-B = 1 + 2 = 3"; đồ thị 5 nút đủ trọng số, tâm 540; nhãn "Đồ thị và số là ví dụ giả định"; phụ đề "Vậy máy tìm đường ngắn nhất thế nào?" tâm 539,5). Dòng so sánh thứ hai lệch 2 px (minor). Publisher-prep không mở lại ảnh; số lấy từ qa.md. Không tự cắt/xuất poster ở bước này; người đăng xem lại poster trước khi chọn bìa.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, mọi nguồn đã được researcher mở ngày 2026-12-06; theo `fact-check.md`, fact-checker tự mở lại S1 (toàn văn 3 trang), S3, S2, S4, S5, S6 cùng ngày. Người đăng mở lại link trước khi dán (S5, S6 là trang sống, có thể đã đổi).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | E. W. Dijkstra, "A Note on Two Problems in Connexion with Graphs", Numerische Mathematik 1, 1959 — https://ir.cwi.nl/pub/9256/9256D.pdf | Năm 1959; "the minimal paths from P to the other nodes are constructed in order of increasing length until Q is reached". Hỗ trợ nhịp 3. Bài **không** nêu điều kiện trọng số không âm; không gán điều đó cho bài 1959 |
| S2 | B | Sedgewick, Wayne, *Algorithms*, 4th ed., mục 4.4 Shortest Paths — https://algs4.cs.princeton.edu/44sp/ | Dijkstra giải bài toán "in edge-weighted digraphs with nonnegative weights" (nhịp 5, nguồn hiện trên hình). Hạng B, **không** tính vào "nguồn hạng A". Cài đặt của sách vẫn đúng với trọng số âm (không chu trình âm) nhưng chậm mũ: không viết "sai với trọng số âm" |
| S3 | A | Hart, Nilsson, Raphael, "A Formal Basis for the Heuristic Determination of Minimum Cost Paths", IEEE Trans. SSC-4(2), 1968 — https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf | A* chọn nút có f(n) = g + h nhỏ nhất; **Theorem 1**: nếu ước lượng h không vượt chi phí thật thì A* tối ưu (admissible); ví dụ khoảng cách đường chim bay là cận dưới cho đường bộ. Hỗ trợ nhịp 6, 7 |
| S4 | A | Python docs, `heapq` — https://docs.python.org/3/library/heapq.html | `heappush`, `heappop` lấy phần tử nhỏ nhất; đổi ưu tiên phá cấu trúc heap, cách xử lý là thêm entry mới và bỏ entry cũ (lazy deletion). Hỗ trợ nhịp 4. Chỉ dùng ở mô tả YouTube (không bắt buộc) |
| S5 | A | OSRM (Project-OSRM/osrm-backend) README — https://github.com/Project-OSRM/osrm-backend/blob/master/README.md | "High performance routing engine ... designed to run on OpenStreetMap data"; hai pipeline Contraction Hierarchies (CH) và Multi-Level Dijkstra (MLD). README không giải thích cách CH/MLD hoạt động nên caption không mô tả. Hỗ trợ nhịp 8 |
| S6 | A | Valhalla docs, Thor (Pathfinding) — https://valhalla.github.io/valhalla/contributing/architecture/thor/ | Các thuật toán Thor đều dựa trên A*: `AStar`, `BidirectionalAStar`, `TimeDep*`, `MultiModal`. Hỗ trợ nhịp 8 |
| E1 | A (tự chạy) | `research/code/shortest_path_demo.py` + `output.txt`; `snippet.py` + `snippet_output.txt` (Python 3.9.6, `python3 -I`) | Thứ tự mở A0, C1, B3, D4, E7; đường A-C-B-D-E = 7 (A-B trực tiếp 4 dài hơn A-C-B = 3); lưới 10x10, 4 hướng, không tường: Dijkstra 55, A* Manhattan 10, cùng chi phí 9; tường 8 ô: 92 và 82, cùng chi phí 25; S-A-G h(A) = 100 → 10 thay vì 2. Fact-checker tự chạy lại, khớp. Không có URL |

Caption dùng S3 (link hạng A bắt buộc, vế A* và điều kiện h) ở TikTok; S1 và S3 ở Facebook; S1, S3, S5, S6 (hạng A) cùng S2 (hạng B, ghi rõ) ở mô tả YouTube. S4 chỉ ở mô tả YouTube nếu còn chỗ. Không có nguồn cho việc ứng dụng bản đồ thương mại dùng thuật toán gì (`sources.md` mục "Không tìm được nguồn"), nên caption không nói.

### Bám fact-check

- **Đồ thị và số là ví dụ giả định:** 55 so với 10 (lưới 10x10 không tường, đích cách 9 bước), 92 so với 82 (tường 8 ô), cùng chi phí 25, S-A-G chỉ đúng với ví dụ và cách phá hoà của code. Luôn kèm "ví dụ giả định" và "phụ thuộc cách phá hoà". **KHÔNG viết** "benchmark", "đo thời gian", "nhanh gấp 5 lần", "A* nhanh hơn Dijkstra" không điều kiện, "A* luôn nhanh hơn / mở ít nút hơn", cũng **không viết** "A* không phải lúc nào cũng nhanh hơn" (lỗi #17 đã loại: fact-check xác nhận 82 < 92, A* vẫn mở ít hơn, chỉ lợi giảm). Nói đúng: "Có tường thì lợi giảm: 92 so với 82; số nút phụ thuộc lưới và cách phá hoà".
- **h = Manhattan (lưới 4 hướng):** "h" trên lưới này là khoảng cách Manhattan. **KHÔNG viết** "h là đường chim bay" cho lưới (đường chim bay chỉ là ví dụ h của S3 cho đường bộ; lỗi #15 đã đóng). Nếu nhắc chim bay: gắn với S3 và "cho đường bộ", không gắn với lưới.
- **"h không đánh giá quá cao thì đường vẫn tối ưu":** S3 Theorem 1, là điều kiện đủ; viết "có thể" cho vế h quá cao (S-A-G: h(A) = 100 → A* trả 10, tối ưu 2). **KHÔNG viết** "A* luôn tối ưu" hay "A* luôn trả đường sai nếu h quá cao".
- **"Dijkstra giả định trọng số không âm":** gắn S2 (hạng B), **không** gắn bài 1959 (S1). **KHÔNG viết** "Dijkstra sai với trọng số âm", "Dijkstra không chạy được với trọng số âm".
- **Phạm vi hệ thống thực:** chỉ **OSRM** và **Valhalla** (mã nguồn mở), đúng S5, S6: OSRM có tiền xử lý (CH, MLD); Valhalla dựa trên A*, gồm A* hai chiều. **KHÔNG viết** Google Maps, Apple Maps, Waze, Grab hay bất kỳ ứng dụng thương mại nào; **KHÔNG viết** "ứng dụng bản đồ chạy Dijkstra/A* thuần trên cả bản đồ"; **KHÔNG viết** OSRM/Valhalla "không dùng Dijkstra/A* thuần" hay mô tả cách CH/MLD hoạt động. **Không** nêu địa danh thật.
- **Nhịp 2 (mô hình hoá):** "giao lộ là nút, đoạn đường là cạnh, trọng số là chi phí" là cách mô hình hoá phổ biến (diễn giải), không có câu nguồn riêng; không trích như bằng chứng, không gán cho sản phẩm.
- **Dijkstra "mở theo mọi hướng":** diễn đạt minh hoạ cho thứ tự tăng dần (S1); "mở nút" = lấy khỏi hàng đợi và duyệt láng giềng (E1). Không viết độ phức tạp thời gian, Fibonacci heap, Big-O.
- Script không có OPINION/EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Từ A sang B, đi thẳng mất 4, vòng qua C chỉ mất 3: máy tìm đường ngắn nhất thế nào? Bản đồ được coi là đồ thị có trọng số. Dijkstra mở nút theo tổng chi phí nhỏ nhất, A* thêm ước lượng h để đi có hướng. Mọi đồ thị và số trong video là ví dụ giả định.

Trên lưới 10x10 giả định, không tường, đích cách 9 bước: Dijkstra mở 55 nút, A* (h là khoảng cách Manhattan) mở 10. Có tường 8 ô thì lợi giảm (92 so với 82); số nút phụ thuộc lưới và cách phá hoà, không phải benchmark. Nếu h không đánh giá quá cao thì đường vẫn tối ưu.

Nguồn hạng A: https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf (Hart, Nilsson, Raphael, A*)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#dijkstra #astar #thuattoan #laptrinh #python
```

Độ dài ước (đếm tay) ≈ 900 ký tự. Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Ứng dụng bản đồ tìm đường ngắn nhất thế nào?** (44 ký tự, đếm tay)

Biến thể (< 100 ký tự):
- **Ứng dụng bản đồ tìm đường ngắn nhất thế nào? (ví dụ giả định)** (≈ 61 ký tự)
- **Dijkstra và A*: tìm đường ngắn nhất trên đồ thị (ví dụ giả định)** (≈ 64 ký tự)

Mô tả vi:

```text
Từ A sang B, đi thẳng mất 4, vòng qua C chỉ mất 3: máy tìm đường ngắn nhất thế nào? Video giải thích Dijkstra và A* bằng đồ thị và lưới giả định; mọi đồ thị và số trong video là ví dụ giả định.

Bản đồ được coi là đồ thị có trọng số: giao lộ là nút, đoạn đường là cạnh, trọng số là chi phí như độ dài hay thời gian (cách mô hình hoá phổ biến, diễn giải). Dijkstra (công bố năm 1959) mở lần lượt nút có tổng chi phí từ điểm xuất phát nhỏ nhất, giả định trọng số không âm. Trong Python, heapq giữ nút nhỏ nhất ở đầu; vì không đổi mục tại chỗ nên ta đẩy mục mới vào và bỏ mục cũ khi lấy ra.

Ví dụ đếm bằng code Python 3.9.6 chạy thật, trên lưới 10x10 giả định, 4 hướng: không tường, đích cách 9 bước, Dijkstra mở 55 nút, A* (h là khoảng cách Manhattan) mở 10, cùng chi phí 9. Có tường 8 ô: Dijkstra mở 92 nút, A* mở 82, cùng chi phí 25, nên lợi giảm; con số phụ thuộc lưới và cách phá hoà. Đây không phải benchmark.

A* chọn nút có g cộng h nhỏ nhất (g là chi phí đã đi, h là ước lượng phần còn lại). Nếu h không đánh giá quá cao thì đường vẫn tối ưu. Nếu h đánh giá quá cao thì A* có thể trả đường sai: trong một đồ thị giả định, h = 100 làm A* trả đường tốn 10 thay vì 2.

Về engine mã nguồn mở (video không nói về ứng dụng thương mại): OSRM còn thêm bước tiền xử lý (Contraction Hierarchies, Multi-Level Dijkstra); Valhalla dựa trên A*, gồm cả A* hai chiều.

Nguồn:
- Dijkstra, A Note on Two Problems in Connexion with Graphs (1959): https://ir.cwi.nl/pub/9256/9256D.pdf
- Hart, Nilsson, Raphael, A Formal Basis for the Heuristic Determination of Minimum Cost Paths (1968): https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf
- Sedgewick và Wayne, Algorithms, mục 4.4 (hạng B, điều kiện trọng số không âm): https://algs4.cs.princeton.edu/44sp/
- OSRM: https://github.com/Project-OSRM/osrm-backend/blob/master/README.md
- Valhalla, Thor: https://valhalla.github.io/valhalla/contributing/architecture/thor/
Các số 55, 10, 92, 82, 25 đến từ code Python 3.9.6 chạy thật trên lưới giả định.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#dijkstra #astar #thuattoan #laptrinh #python #Shorts
```

Độ dài ước (đếm tay) ≈ 2.300 ký tự. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Từ A sang B, đi thẳng mất 4, vòng qua C chỉ mất 3: máy tìm đường ngắn nhất thế nào? Bản đồ được coi là đồ thị có trọng số. Dijkstra mở nút theo tổng chi phí nhỏ nhất (giả định trọng số không âm), A* thêm ước lượng h để đi có hướng. Mọi đồ thị và số trong video là ví dụ giả định.

Trên lưới 10x10 giả định, không tường, đích cách 9 bước: Dijkstra mở 55 nút, A* (h là khoảng cách Manhattan) mở 10. Có tường 8 ô thì lợi giảm (92 so với 82); số nút phụ thuộc lưới và cách phá hoà, không phải benchmark. Nếu h không đánh giá quá cao thì đường vẫn tối ưu; nếu h quá cao, A* có thể trả đường sai (ví dụ giả định: tốn 10 thay vì 2).

Về engine mã nguồn mở: OSRM còn thêm tiền xử lý, Valhalla dựa trên A*, gồm cả A* hai chiều. Video không nói về ứng dụng thương mại.

Nguồn hạng A:
- https://ir.cwi.nl/pub/9256/9256D.pdf (Dijkstra, 1959)
- https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf (Hart, Nilsson, Raphael, A*)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#dijkstra #astar #thuattoan #laptrinh #python
```

Độ dài ước (đếm tay) ≈ 1.200 ký tự. Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khi cần tìm đường đi ngắn nhất trong một bài toán của bạn (lưới, đồ thị, bản đồ nhỏ), bạn đã chọn Dijkstra, A* hay cách khác, và vì sao?** (Cố ý không hỏi "app nào tìm đường tốt nhất" hay về tốc độ, tránh kéo bình luận sang tên ứng dụng thương mại hoặc benchmark.)

Nội dung ghim:

> Tóm tắt: bản đồ có thể coi là đồ thị có trọng số; Dijkstra mở nút theo tổng chi phí nhỏ nhất (giả định trọng số không âm), A* thêm ước lượng h, và nếu h không đánh giá quá cao thì đường vẫn tối ưu. Các số trong video (55 so với 10 nút trên lưới 10x10 không tường, 92 so với 82 khi có tường 8 ô) là ví dụ giả định do code đếm, phụ thuộc lưới và cách phá hoà, không phải benchmark. Nguồn A: https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf

Khi trả lời comment:
- Giữ đúng "ví dụ giả định": 55/10 và 92/82 chỉ đúng với lưới 10x10 trong video (4 hướng, h = Manhattan) và cách phá hoà của code; không phải benchmark, không phải đo thời gian.
- Nếu có người hỏi "A* có luôn nhanh hơn Dijkstra không?": video không khẳng định; chỉ nói trên lưới này 55 so với 10, có tường thì lợi giảm (92 so với 82) và con số phụ thuộc cách phá hoà. Không trả lời "luôn" hay "không luôn", không đưa số ngoài video.
- Nếu có người hỏi "Google Maps / ứng dụng X dùng thuật toán gì?": video và `sources.md` không có nguồn cho việc này; không khẳng định, dẫn họ tới tài liệu chính thức của sản phẩm đó. Chỉ nói OSRM và Valhalla như trong video (S5, S6).
- Nếu có người hỏi "trọng số âm thì sao?": video chỉ nói Dijkstra "giả định trọng số không âm" (S2). Không nói "sai" hay "không chạy được"; S2 chỉ nói cài đặt của sách vẫn đúng nhưng có thể chậm mũ trong trường hợp xấu.
- Nếu có người hỏi "h là gì / Manhattan là gì?": h là ước lượng phần đường còn lại; trên lưới 4 hướng của video, h là khoảng cách Manhattan (đi theo hàng và cột). Đường chim bay chỉ là ví dụ h cho đường bộ theo S3, không phải h của lưới trong video.
- Nếu có người hỏi "tại sao có tường mà A* vẫn mở 82?": đúng như video, có tường thì lợi giảm; con số phụ thuộc cách phá hoà. Không suy rộng ra "A* mở bao nhiêu nút" cho trường hợp khác.
- Nếu có người hỏi về độ phức tạp thời gian, Fibonacci heap, quy mô bản đồ thật, hay cách CH/MLD hoạt động: video không đề cập, `sources.md` không có nguồn đủ để trả lời; không trả lời bằng số.
- Nếu có người kể sự cố hay tên công ty: không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Autocomplete tìm từ nhanh bằng cách nào?"** (nội bộ: ALG-12, chặng 2; tên và ý chính "Trie hỗ trợ tìm kiếm theo tiền tố" lấy từ `backlog/ke_hoach_210_video_cong_nghe.md`; thư mục tập `episodes/2026-079-alg12-autocomplete-tim-tu-bang-trie/` có trong git status, publisher-prep chưa mở). Mạch nối: từ tìm đường trên đồ thị sang tìm theo tiền tố trên cây.
- **Lịch xoay vòng (§9 backlog):** ALG đăng thứ 2 nên video kế tiếp theo vòng là SYS ngày thứ 3. Publisher-prep chưa mở lại §9 nên không chỉ rõ tập SYS nào; thứ tự đăng do con người chọn. Nếu muốn giãn lịch cho vấn đề trùng vỏ với ALG-20: tập này đứng trước ALG-20 trong thứ tự số tập, nhưng thứ tự đăng là việc của chủ kênh.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 6 ("A*", "h", "g cộng h", "trên lưới này h là khoảng cách Manhattan", "không đánh giá quá cao"; 38,86–49,02 s), nhịp 3 ("Dijkstra", 1959, thứ tự A, C, B, D, E; 14,20–23,64 s), nhịp 7 ("phụ thuộc cách phá hoà", 92, 82, "có thể"; 49,32–58,36 s), nhịp 5 ("giả định trọng số không âm", "10x10", 55, "trên lưới này"; 30,96–38,56 s), nhịp 8 ("OSRM", "Valhalla", "mã nguồn mở"; 58,66–63,94 s), nhịp 4 ("heapq"; 23,94–30,66 s), nhịp 1 (A, B, C; "ví dụ giả định"; 0,00–7,12 s), các khoảng lặng (kể cả 44,52–45,03 s giữa nhịp 6), ngắt nhịp và nhạc có lấn lời không. Đánh dấu từng mục `ear?` trong `pronunciation.tsv` thành `ok` hoặc sửa. Nếu có lỗi: tạo lại nhịp đó, render và QA lại.
2. Chủ kênh quyết các **câu hỏi mở**: (a) trùng vỏ risograph với ALG-20 (mức trung bình ở vỏ theo qa.md): chấp nhận, hay đổi tempo/khoá, khuôn phụ đề, hoặc giãn lịch phát hành; (b) code nhịp 4 cỡ 28 px (< 34 px, chỉ dòng 1–14): giữ hay dựng lại; (c) m2 (21,4–22,25 s), m6 (48,6–49,3 s), m7 (highlight hở 11–12 px), m8 (tâm 538 từ 51,12 s ở nhịp 7): chấp nhận và ghi ngoại lệ vào storyboard, hay sửa.
3. Xem bằng mắt: poster = khung t = 4,5 s (tiêu đề, đồ thị đủ trọng số, hai dòng so sánh, nhãn "Đồ thị và số là ví dụ giả định"); nhãn "Lưới 10x10 giả định, không tường", "số nút phụ thuộc cách phá hoà", "h = Manhattan (lưới 4 hướng)", "Có tường: lợi giảm (92 so với 82)", "Chỉ nói về hai engine mã nguồn mở, không nói về ứng dụng thương mại" có đủ trước khi chuyển cảnh; không có tên ứng dụng hay địa danh thật nào trên hình.
4. Nếu sửa bất kỳ chữ trên hình hay lời đọc: chạy lại build, QA lại các frame bị ảnh hưởng; đổi chữ có nghĩa thì cần fact-check delta.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (chưa được đọc làm văn bản đăng bài). Đối chiếu mục "Bám fact-check": không có "A* luôn nhanh hơn", "nhanh gấp N lần", "benchmark", tên ứng dụng thương mại, địa danh thật, "h là đường chim bay" cho lưới.
6. Người điều phối: `status.yaml` đang `stage: qa`, hai gate passed; còn `languages: [vi, en]` trong khi bản en tạm dừng. Script v2 còn ghi "chưa chạy TTS, gate chưa đặt passed", ước ≈ 80 s so với đo thật 73,56 s (VO) / 74,75 s (phim); `pronunciation.tsv` vẫn ghi "Chưa nghe thử". **Giữ `stage` ở `qa`, chưa chuyển `publish-ready`, cho tới khi bước 1 (nghe `ear?`) và bước 7 (xem bản nháp trên nền tảng) xong.** Không tự điền `published`.
7. Đăng bản nháp/riêng tư trên ba app để xem preview: 24 fps sau khi nền tảng mã hoá lại (chữ code 28 px và nhãn nhỏ nhất ~28–30 px còn đọc rõ không); nút UI bên phải so với nhãn và phụ đề; tấm hồng quét vào ~38,9 s và 48,6–49,3 s.
8. Bật nhãn AI: Facebook Reels bật khai báo AI, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (TTS) và link hạng A trên mỗi caption. Kiểm giới hạn ký tự từng nền tảng (docs/04 ghi chưa xác minh; số trong file này là đếm tay, chưa có bộ đếm tự động); nếu vượt thì cắt theo quy tắc ở "Thông tin chung".
9. Mở lại các link S1, S3 (và S2, S5, S6 nếu dán vào mô tả YouTube) trước khi dán; publisher-prep chưa kiểm link.
10. Chọn bìa: `poster.jpg` (khung t = 4,5 s) hoặc khung khác ở 0–7 s; xem crop từng nền tảng. Kiểm tên file mp4 thật trong `exports/` và tính md5 nếu cần lưu.
11. Xác nhận giấy phép VieNeu-TTS (mục mở của dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
12. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
