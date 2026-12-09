# Publish — 2026-113-exp03-mot-cau-query-khien-database-qua-tai

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 8 minor, đã áp thành v1.1), rồi **Delta chữ trên hình** (2026-12-09, fact-checker độc lập): passed, 0 blocker, 0 major, 2 minor tuỳ chọn M1, M2 (xem "Việc con người làm").
- QA: **passed** theo `status.yaml`, dựa trên `qa.md` (2026-12-09): 0 blocker, 0 major, **5 minor**. `qa.md` ghi rõ còn nợ: **người nghe VO**; nhạc và foley chỉ xác nhận qua số đo (LRA 2,4 LU), **chưa ai nghe**.
- `stage` vẫn là `production` theo `status.yaml` (dù hai gate đã passed). **Không** chuyển sang `publish-ready` cho tới khi con người nghe hết danh sách dưới đây và quyết các minor. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng. Agent không sửa `status.yaml`.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng VO + outro 77,84 s) đối chiếu bảng cảnh `storyboard.md`. `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; người nghe tự canh trong nhịp. Cột "planned" trong script (0–90 s) là ước lượng cũ, không dùng. Video dài 79,333 s theo `qa.md` (đuôi sau outro).

| Nhịp | Bắt đầu (s) | Hết (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 8,32 | hook: trang đơn hàng, dữ liệu lớn dần, tình huống giả định, mô phỏng bằng SQLite 3.54 |
| 2 | 8,62 | 15,58 | query đếm số đơn và tổng tiền, lọc `customer_id`, chưa có index |
| 3 | 15,88 | 23,08 | 1.000 dòng ổn; bảng lớn gấp 10, số bước gần gấp 10; đơn vị là lệnh máy ảo, không phải số dòng |
| 4 | 23,38 | 28,90 | gọi liên tục, mỗi lần quét lại cả bảng, chi phí cộng dồn |
| 5 | 29,20 | 36,88 | `EXPLAIN QUERY PLAN` báo `SCAN` |
| 6 | 37,18 | 45,18 | thêm index, kế hoạch đổi thành `SEARCH`; 1 triệu dòng còn vài chục bước |
| 7 | 45,48 | 49,56 | bảng nhỏ quét hết cũng chấp nhận được |
| 8 | 49,86 | 55,78 | index không miễn phí: ghi phải cập nhật index, file to hơn |
| 9 | 56,08 | 65,52 | `lower` bọc cột quay lại `SCAN`; index trên `lower(email)` trở lại `SEARCH` |
| 10 | 65,82 | 71,34 | "Gợi ý của mình": chạy explain trước, rồi mới chọn index |
| 11 | 71,64 | 74,44 | câu hỏi bình luận |
| 12 (outro) | 75,04 | 77,84 | "Follow kênh…" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; theo `pronunciation.tsv` **mọi dòng đều `ear?`** (chưa ai nghe). Nghe liền toàn bộ 0,00–77,84 s có tiếng, rồi xem lại một lượt tắt tiếng. Không sửa phụ đề cho khớp một lời đọc sai; nếu sai thì tạo lại nhịp đó, chạy lại timing, render, QA.

- [ ] **0,00–8,32 s (nhịp 1).** "SQLite **ba chấm năm mươi bốn**" (cách đọc số phiên bản kiểu Việt) nghe tự nhiên và rõ là 3.54, không lẫn "3.5.4"; "database", "quá tải".
- [ ] **8,62–15,58 s (nhịp 2).** "query", "customer id" (tts đọc `customer_id` thành "customer id"), "index".
- [ ] **15,88–23,08 s (nhịp 3).** "một nghìn dòng", "gấp mười" (hai lần) nghe đủ chữ, không nuốt; "máy ảo của SQLite".
- [ ] **23,38–28,90 s (nhịp 4).** "query liên tục" (ASR lệch "trang" thành "chăng", cần nghe); "chi phí cộng dồn lại".
- [ ] **29,20–36,88 s (nhịp 5) — ưu tiên.** "**explain query plan**" (chữ thường; en_check nghe gần "Explained Query Plan", mục ưu tiên của `pronunciation.tsv`); "**SCAN**" (ASR nghe "scrn"/"bảo scrn").
- [ ] **37,18–45,18 s (nhịp 6).** "**search**" (chữ thường; viết hoa thì en_check FAIL), "customer id", "một triệu dòng", "vài chục bước".
- [ ] **45,48–49,56 s (nhịp 7).** "chấp nhận được", "dữ liệu lớn dần" (ASR "bàng" cho "bảng").
- [ ] **49,86–55,78 s (nhịp 8) — ưu tiên.** "**file** to hơn" (Whisper-vi nghe "phai tố"; cần nghe kỹ có ra "file" không); "mô phỏng của mình".
- [ ] **56,08–65,52 s (nhịp 9) — ưu tiên.** "hàm **lower**", "**lower email**" (tts bỏ ngoặc; nghe có hiểu là `lower(email)` không), "SCAN" (ASR "scrn"), "search".
- [ ] **65,82–71,34 s (nhịp 10).** "Gợi ý của mình" nghe rõ là quan điểm; "chạy **explain** trước" (ASR "trại"; chữ thường PASS, viết hoa FAIL).
- [ ] **71,64–74,44 s (nhịp 11) và 75,04–77,84 s (outro).** Câu hỏi đủ chữ; outro đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Từ 77,84 s tới hết video (79,333 s) là đuôi.
- [ ] **Nhạc và foley (chưa ai nghe).** Nhạc có lấn lời không, màn chắn "clack, lặng" ở nhịp 6 (khoảng 37–45 s) có chói hay giống lỗi mất tiếng không, foley có che từ không.
- [ ] **Xem tắt tiếng.** Hook 0–5 s đọc được cờ "Tình huống giả định / mô phỏng", "Đơn hàng của khách", "Bảng orders: 1.000 → 1.000.000 dòng", "Đồng hồ tải: hình minh hoạ" và thang màu "số bước VM, SQLite 3.54".

Các số trong VO (một nghìn, mười, một triệu) cũng chỉ ở trạng thái `ear?`; nghe cùng lượt trên.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập EXP-03, tập 3/30 của series EXP (kể sự cố), đồng thời là tập 113 trong thư mục `episodes/` (chuỗi 210 tập công nghệ). Pillar Kinh nghiệm làm việc thực tế, format incident-story, công cụ Lemo-Opuscar style `thermal-camera`. Khái niệm: query lọc theo cột chưa có index buộc SQLite quét cả bảng (`SCAN`); bảng lớn gấp 10 thì số bước VM gần gấp 10; `EXPLAIN QUERY PLAN` cho thấy kế hoạch; thêm index đúng cột đổi thành `SEARCH`; index tốn thêm việc khi ghi và thêm dung lượng; bọc cột trong `lower()` làm kế hoạch quay lại `SCAN` ở SQLite. Toàn bộ là **tình huống giả định/mô phỏng**, không sự cố có thật, không tên công ty.
- **File:** `exports/exp03-mot-cau-query-khien-database-qua-tai.vi.mp4` (tên theo `qa.md`; publisher-prep không có shell nên **chưa liệt kê thư mục `exports/`, chưa đo md5**). Số đo theo `qa.md` mục "Kỹ thuật" (ffprobe/ffmpeg của QA, lần kiểm 2026-12-09): 1080×1920, **30 fps** (theo STYLE.md của style thermal-camera, ngoại lệ so với 24 fps của các tập Lemo khác; lệch docs/04 đã ghi trong storyboard), H.264 High, yuv420p (tv), AAC-LC 48 kHz stereo, **79,333 s**, **−14,1 LUFS** integrated, LRA 2,4 LU, **true peak −2,0 dBTP**, khoảng 5,3 Mbps, **54 MB**. Video và audio cùng start 0, không lệch A/V.
- **SRT:** `exports/subtitles_vi.srt`, 33 cụm, giống byte với `captions/` (theo `qa.md`). Phụ đề burn-in; câu outro nằm trên thẻ trên, không phải phụ đề đáy (đúng thiết kế). Số viết bằng chữ số. Không có chip mã tập.
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép dựa trên xác nhận của người dùng ngày 2026-11-27 (theo `assets/LICENSES.md`). Font, nhạc, foley: `assets/LICENSES.md` (qa.md: đạt).
- **Ảnh bìa:** `exports/poster.jpg` (đã xem: 1080×1920). Khung hook, có cờ "Tình huống giả định / mô phỏng", thẻ "Đơn hàng của khách", lưới ô, "Bảng orders: 1.000 → 1.000.000 dòng", "Đồng hồ tải: hình minh hoạ", "Thang màu minh hoạ: số bước VM, SQLite 3.54". Không lộ kết luận. Bìa nào cũng phải giữ cờ giả định trong khung; xem crop từng nền tảng. Lưu ý cờ nằm y 262–314, vùng chữ chính x 178–902.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, vẫn giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), EXP đăng vào **Chủ nhật**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng, theo thứ tự này (dòng EXP rồi dòng TTS). Không dùng dòng "làng hư cấu". Ngoài chân mô tả, **mọi caption còn mở đầu bằng dòng cờ giả định** (khác câu chân mô tả) vì phần xem trước của nền tảng thường chỉ hiện những dòng đầu.

```text
Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **dòng cờ giả định ở đầu**, **câu "đơn vị là số bước VM, không phải benchmark"**, **ít nhất một link hạng A** (S1) và **cả hai dòng chân mô tả**. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt; không dùng `#chuyenlangdinhsinh`. Không có thẻ mã tập. Bộ thẻ: `#sql #sqlite #database #index #laptrinh`, YouTube thêm `#Shorts`.
- **Số và tên:** số viết bằng chữ số, khớp phụ đề (1.000 → 3.032; 10.000 → 30.041; 100.000 → 300.050; 1.000.000 → 3.000.044; 77 bước; file 3.324 → 4.472 KiB). Không có số ms, không °C, không CPU/QPS. Tên sản phẩm duy nhất: SQLite 3.54 (và PostgreSQL chỉ trong danh sách nguồn). Không đưa mã tập (EXP-03) vào tiêu đề hay caption.
- **Tiêu đề:** lấy tiêu đề backlog "Một câu query khiến database quá tải" (câu khẳng định) và thêm nhãn "(giả định)". "Quá tải" là giả định, không có số đo CPU hay tải (fact-check mục 2), nên cờ giả định đứng ngay trong tiêu đề YouTube và dòng đầu mọi caption.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (mở ngày 2026-12-09, fact-check đã mở lại S1–S3 cùng ngày). Publisher-prep không có công cụ web nên **chưa kiểm link**; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | SQLite — EXPLAIN QUERY PLAN — https://www.sqlite.org/eqp.html | `SCAN` là quét toàn bảng; `SEARCH` là chỉ một tập con dòng được duyệt; `SCAN ... USING INDEX` vẫn duyệt mọi dòng; định dạng output có thể đổi giữa bản phát hành |
| S2 | A | SQLite — The SQLite Query Optimizer Overview — https://www.sqlite.org/optoverview.html | dạng điều kiện dùng được index; "indexed expression"; planner chọn phương án ít việc nhất (chỉ hỗ trợ "indexed expression", không chứng minh hàm bọc cột chặn index) |
| S3 | A | PostgreSQL Docs — 11.1 Indexes: Introduction — https://www.postgresql.org/docs/current/indexes-intro.html | không index thì quét cả bảng từng dòng; index "adds overhead to data manipulation operations" |
| S4 | A | PostgreSQL Docs — 14.1 Using EXPLAIN — https://www.postgresql.org/docs/current/using-explain.html | `EXPLAIN` cho xem query plan; bảng nhỏ thì planner không đọc index (ý phụ) |
| S5 | A | PostgreSQL Docs — 11.7 Indexes on Expressions — https://www.postgresql.org/docs/current/indexes-expressional.html | index biểu thức `lower(col)` dùng được nếu định nghĩa trên biểu thức (ý phụ) |
| E1 | A (tự chạy) | `research/code/missing_index_demo.py`, `output.txt` (SQLite 3.54.0, Python 3.9.6) | mọi con số mô phỏng; không có URL |

Hạng A: cả S1–S5 theo `sources.md`. Caption TikTok/Facebook dùng S1 (bắt buộc), thêm S3 nếu còn chỗ. Mô tả YouTube liệt kê S1–S5. Phần "hàm bọc cột làm mất index" chỉ có bằng chứng từ E1 ở SQLite.

### Bám fact-check

- **Đơn vị là số bước VM của SQLite 3.54 (progress handler, mô phỏng), không phải số dòng, không phải thời gian, không phải benchmark.** Phải nói rõ trong mọi caption. Không viết "nhanh gấp X lần", "mất X giây/ms", "tốn X% CPU". Số ms đã bỏ hẳn khỏi hình (insert ms không xác định); không đưa vào caption.
- **"Quá tải" là giả định.** Đồng hồ tải và "chi phí cộng dồn" là hình minh hoạ, không phải số đo. Không viết như sự cố có thật, không số QPS/CPU, không "database sập".
- **Không viết "O(N)" hay "O(log N)"** như trích docs; chỉ "bảng lớn gấp 10, số bước gần gấp 10" cho cột không index (tỉ lệ 9,9 / 10,0 / 10,0). Không trộn cột "có index" vào ý này. 77 bước ở 1 triệu dòng (và 53/71/89 ở các mức khác) chỉ là kết quả một lần chạy.
- **"Mỗi lần gọi quét lại cả bảng, chi phí cộng dồn"** là suy luận trong tình huống giả định; không nói "tải chồng lên nhau" như số đo.
- **Ghi dữ liệu và index:** viết "ghi dữ liệu thì index cũng phải cập nhật theo", không "mỗi lần ghi". File 3.324 → 4.472 KiB là một lần chạy (xác định), không nói "gấp đôi" hay quy luật; không nêu tỉ lệ hay % dung lượng.
- **`lower()`:** chỉ gắn **SQLite** ("Ở SQLite", "Ví dụ SQLite; engine khác có thể khác"). Không lan sang PostgreSQL, không nói "index thường luôn bị bỏ qua" ở engine khác. Index trên `lower(email)` là "một cách", không phải cách duy nhất (còn cách khác như collation NOCASE).
- **Không nêu cách tạo index an toàn trên production**, không nói B-tree (đã có ALG-17), không hứa "thêm index là hết chậm". Index có chi phí và có thể không được dùng.
- **"Gợi ý của mình" (chạy explain trước, rồi mới chọn index) là OPINION**, mở bằng "Theo mình" trong caption; không viết thành quy tắc chung.
- **Lưới ô là ẩn dụ.** Mỗi ô là một phần của bảng, không phải một dòng; màu là mức việc (số bước VM), không phải nhiệt độ. Không dùng từ "nhiệt độ", "°C" trong caption.
- **Phần hư cấu/OPINION:** toàn bộ tập là tình huống giả định (gắn cờ suốt phim), không có EXPERIENCE. OPINION duy nhất là câu "Gợi ý của mình" nhịp 10.

## TikTok

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai.

Một trang đơn hàng chạy nhanh, rồi dữ liệu lớn dần. Query lọc theo cột chưa có index nên SQLite quét cả bảng (SCAN). Trong mô phỏng bằng SQLite 3.54, bảng lớn gấp 10 thì số bước gần gấp 10: 3.032 → 30.041 → 300.050 → 3.000.044. Đơn vị là số bước máy ảo (VM) của SQLite, không phải thời gian và không phải benchmark. Thêm index đúng cột, kế hoạch đổi thành SEARCH, chỉ còn 77 bước ở 1 triệu dòng. Nhưng index tốn thêm việc khi ghi và thêm dung lượng, và bọc cột trong lower() ở SQLite thì kế hoạch quay lại SCAN.

Theo mình, query chậm dần theo dữ liệu thì chạy EXPLAIN trước, rồi mới chọn index.

Nguồn hạng A: https://www.sqlite.org/eqp.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sql #sqlite #database #index #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Một câu query khiến database quá tải (giả định)** (46 ký tự)

Biến thể: **Một câu query khiến database quá tải (tình huống giả định, mô phỏng)** (69 ký tự)

Mô tả vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai.

Một trang đơn hàng chạy rất nhanh, rồi dữ liệu lớn dần. Trang chỉ chạy một query: đếm số đơn và tổng tiền của một khách, lọc theo cột customer_id chưa có index.
- Không có index, EXPLAIN QUERY PLAN báo SCAN: SQLite phải đi qua toàn bộ bảng.
- Trong mô phỏng bằng SQLite 3.54, bảng lớn gấp 10 thì số bước gần gấp 10: 1.000 dòng → 3.032 bước, 10.000 → 30.041, 100.000 → 300.050, 1.000.000 → 3.000.044.
- Đơn vị là số bước máy ảo (VM) của SQLite, không phải số dòng, không phải thời gian, không phải benchmark. Mỗi con số là một lần chạy mô phỏng.
- Thêm index trên customer_id, kế hoạch đổi thành SEARCH (chỉ duyệt một tập con các dòng): ở 1 triệu dòng còn 77 bước, kết quả vẫn y hệt.
- Index không miễn phí: ghi dữ liệu thì index cũng phải cập nhật theo, và trong lần chạy này file to hơn (3.324 → 4.472 KiB ở 100.000 dòng).
- Có index chưa chắc được dùng: ở SQLite, bọc cột trong lower() thì kế hoạch quay lại SCAN; một cách là tạo index trên chính lower(email). Ví dụ SQLite, engine khác có thể khác.
Hình lưới ô và đồng hồ tải chỉ là ẩn dụ minh hoạ: mỗi ô là một phần của bảng (không phải một dòng), màu là mức việc theo số bước VM (không phải nhiệt độ), "quá tải" là giả định chứ không phải số đo.

Theo mình, query chậm dần theo dữ liệu thì chạy EXPLAIN trước, rồi mới chọn index. Đây là gợi ý của mình, không phải quy tắc chung.

Nguồn:
S1 (hạng A) — SQLite, EXPLAIN QUERY PLAN: https://www.sqlite.org/eqp.html
S2 (hạng A) — SQLite, Query Optimizer Overview: https://www.sqlite.org/optoverview.html
S3 (hạng A) — PostgreSQL Docs, Indexes: Introduction: https://www.postgresql.org/docs/current/indexes-intro.html
S4 (hạng A) — PostgreSQL Docs, Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
S5 (hạng A) — PostgreSQL Docs, Indexes on Expressions: https://www.postgresql.org/docs/current/indexes-expressional.html
Mọi con số trong video do mô phỏng tự chạy (Python 3.9, SQLite 3.54.0, dữ liệu giả), gắn "mô phỏng" trên hình.

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sql #sqlite #database #index #laptrinh #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai.

Một trang đơn hàng chạy nhanh, rồi dữ liệu lớn dần. Query lọc theo cột chưa có index nên SQLite quét cả bảng (SCAN). Trong mô phỏng bằng SQLite 3.54, bảng lớn gấp 10 thì số bước gần gấp 10: 3.032 → 30.041 → 300.050 → 3.000.044. Đơn vị là số bước máy ảo (VM) của SQLite, không phải thời gian và không phải benchmark. Thêm index đúng cột, kế hoạch đổi thành SEARCH, còn 77 bước ở 1 triệu dòng. Nhưng index tốn thêm việc khi ghi và thêm dung lượng, và bọc cột trong lower() ở SQLite thì kế hoạch quay lại SCAN.

Theo mình, query chậm dần theo dữ liệu thì chạy EXPLAIN trước, rồi mới chọn index.

Nguồn hạng A: https://www.sqlite.org/eqp.html
Đọc thêm: https://www.postgresql.org/docs/current/indexes-intro.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sql #sqlite #database #index #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn từng gặp một query chậm dần theo dữ liệu chưa, và bạn kiểm tra nó bằng cách nào? (Không cần nêu tên công ty hay dịch vụ.)**

Nội dung ghim:

> Nhắc lại: đây là tình huống giả định, số liệu từ mô phỏng bằng SQLite 3.54 (một lần chạy, dữ liệu giả), không phải sự cố có thật. Đơn vị là số bước máy ảo (VM) của SQLite, không phải thời gian và không phải benchmark. Hình lưới ô và đồng hồ tải chỉ là ẩn dụ minh hoạ. Phần `lower()` chỉ nói về SQLite; engine khác có thể khác. Câu "chạy EXPLAIN trước" là gợi ý của mình. Nguồn: S1 (A) https://www.sqlite.org/eqp.html ; S2 (A) https://www.sqlite.org/optoverview.html ; S3 (A) https://www.postgresql.org/docs/current/indexes-intro.html ; S4 (A) https://www.postgresql.org/docs/current/using-explain.html ; S5 (A) https://www.postgresql.org/docs/current/indexes-expressional.html

Khi trả lời comment:
- Ai hỏi "chuyện này có thật không / của công ty nào": tình huống giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể. Không gợi ý, không đoán tên.
- Ai hỏi "3.000.044 là bao nhiêu giây / có nhanh hơn không": đó là số bước VM của SQLite trong một lần chạy mô phỏng, không phải thời gian, không phải benchmark; video không đo ms.
- Ai hỏi "PostgreSQL/MySQL có bị y như vậy không": video chỉ chạy SQLite. Phần `lower()` chỉ có bằng chứng ở SQLite; không khẳng định cho engine khác. PostgreSQL docs (S5) chỉ nói index trên biểu thức dùng được.
- Ai hỏi "cứ thêm index cho mọi cột được không": không. Video nêu index tốn thêm việc khi ghi và thêm dung lượng (S3), và có index chưa chắc được dùng; không có ngưỡng chung.
- Ai hỏi cách tạo index an toàn trên production hoặc B-tree: video không nói; B-tree thuộc tập khác, không hứa ngày.
- Ai hỏi "mỗi ô là một dòng à / màu là nhiệt độ à": không; mỗi ô là một phần của bảng, màu là mức việc theo số bước VM, chỉ là ẩn dụ.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series EXP:** EXP-04 **"Deploy thứ Sáu và mất cả cuối tuần"** (thiếu rollback và kiểm thử trước triển khai), dự kiến Chủ nhật tuần sau; thư mục tập đã có trong repo (chưa có kết quả gate được đọc ở đây). Video này chưa hứa tập đó, không nêu ngày.
- **Lên lịch xoay vòng (§9 của backlog):** video kế tiếp theo vòng ALG là **Thứ 2: ALG-04 "Array và Linked List: chọn sai sẽ thế nào?"** (suy theo nhịp mỗi tuần một tập mỗi series, như EXP-01 rồi ALG-02; người điều phối kiểm lại thứ tự thực tế). Liên quan nội dung: ALG-17 "Vì sao nhiều database dùng B-Tree cho index?" (chưa làm hoặc chưa kiểm), chỉ nhắc nội bộ, không hứa trong video.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, ưu tiên: "SQLite ba chấm năm mươi bốn" (0–8,3 s), "explain query plan" và "SCAN" (nhịp 5), "search" (nhịp 6), "file" (nhịp 8), "lower email" (nhịp 9), "customer id", "query". Nghe nhạc và foley chưa ai nghe (đặc biệt màn chắn "clack, lặng" nhịp 6). Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại. **Chưa chuyển `stage` sang `publish-ready` cho tới khi nghe xong.**
2. **Người duyệt xác nhận ẩn dụ nhiệt/màu chấp nhận được:** hình lưới ô kiểu ảnh nhiệt với thang "ít → nhiều" (số bước VM), đồng hồ tải đỏ dần ("hình minh hoạ"). Fact-check đánh giá không gây hiểu sai nghiêm trọng vì có cờ giả định suốt phim và không có °C; vẫn cần mắt người quyết có giữ ẩn dụ này không.
3. Quyết hai minor còn mở của delta fact-check (tuỳ chọn, không chặn):
   - **M1:** trên hình không có chữ "mỗi ô ≠ một dòng"; "Bảng orders: 1.000 → 1.000.000 dòng" nằm ngay dưới lưới 30x15 nên có thể bị hiểu mỗi ô là một dòng thật. Đề xuất chú thích nhỏ "Mỗi ô: một phần bảng, không phải một dòng". Nếu không sửa hình, caption/mô tả YouTube/comment ghim đã có câu nói rõ.
   - **M2:** thang màu "ít/nhiều" không nói tuyến tính hay log (thanh nhịp 3 theo log); khung khoảng 43 s có ô cam ở nhịp SEARCH (77 bước) dễ gợi ý vẫn "ấm" (thực ra là bộ theo dõi). Đề xuất ghi "màu tương đối theo từng cảnh" hoặc đổi màu ô được theo dõi.
4. Năm minor còn mở trong `qa.md` (người dựng/chủ kênh quyết, chưa kiểm lại):
   - Minor 1 (13–15 s): hộp trắng khoanh `customer_id` ăn vào ký tự "E" của "WHERE", "id" sát mép.
   - Minor 2 (16–18,5 s; 45,5–49 s; 50–54,5 s): bảng số và hai cột nhãn lệch tâm mực vài chục px (khối vẫn tâm ~539); chấp nhận hoặc ghi chú storyboard.
   - Minor 3 (43,5 s): dòng "3.000.044 →" đang gõ dở lệch tâm tạm thời (−103 px) trước khi "77 bước" hiện.
   - Minor 4 (64,4–65,5 s): cửa sổ đo nháy tối ~0,15 s; nửa SEARCH hiện chậm ~0,7 s sau khi VO nói "SEARCH" (63,66 s), chỉ ở được ~1 s, khó đọc. Đề xuất dời hoặc kéo dài nhịp 9 khoảng 0,5 s.
   - Minor 5 (toàn phim): cỡ chữ phụ đề 40 px, code 34 px, nhãn nhỏ 28–30 px thấp hơn docs/04 (nội dung ≥ 44, code ≥ 36); là mục mở của series. Hook khung 0 chưa có nhãn "SQLite 3.54" (thang màu mờ dần hiện sau ~1 s; câu nói ở 5–8,6 s).
5. Kiểm lại style 114, 115 so với thermal-camera khi hai tập đó có TREATMENT (theo `qa.md`).
6. Xem preview trên ba app: **30 fps** sau khi nền tảng mã hoá lại; nút UI bên phải (khung đo x 178–901); phụ đề không bị che; chọn crop bìa `exports/poster.jpg` cho từng nền tảng.
7. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng cờ giả định ở đầu, câu "đơn vị là số bước VM, không phải benchmark" và **hai** dòng chân mô tả (EXP + TTS) trên mỗi caption/mô tả, cùng ít nhất link S1 (hạng A).
8. Mở lại S1–S5 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với "Bám fact-check": không có ms/benchmark/CPU, không O(N), `lower()` chỉ SQLite, khuyến nghị gọi là ý kiến, không tên công ty hay sự cố thật.
9. Xác nhận giấy phép VieNeu-TTS (theo xác nhận 2026-11-27).
10. Chọn lịch đăng (EXP vào Chủ nhật). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
