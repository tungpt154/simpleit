# Publish — 2026-071-alg04-array-va-linked-list-chon-sai

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: chờ chủ kênh nghe giọng đọc và duyệt các mục mở. Chưa `publish-ready`.**

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng đầu (script v1, 2026-12-06) failed vì 1 major (M1: chú thích "chèn / xoá ở đầu: 1 bước") và 4 minor (m1–m4); script v2 đã sửa hết. Delta script v2: passed, 0 blocker, 0 major, 0 minor. Delta chữ trên màn hình (phim dựng): passed, 1 minor (m-D1, hai thanh 24 ô cần chú "hình minh hoạ", QA delta xác nhận đã thêm), 1 nit. Delta chỉ kiểm bằng mã dựng và `onscreen.json`, chưa soi frame (phần đó do QA làm).
- QA: **passed** theo `status.yaml`, nhưng là **passed CÓ ĐIỀU KIỆN**: lần đầu của `qa.md` ghi failed (có điều kiện) vì 1 major là phát âm chưa ai nghe (lỗi #1); delta sau sửa (2026-12-06) đóng hết lỗi hình và chuyển passed **với điều kiện chủ kênh nghe giọng đọc**. Lưu ý: dòng "Verdict hiện hành: FAILED (có điều kiện)" ở đầu `qa.md` là của lần đầu, còn dòng VERDICT delta ngay trên nó mới là hiện hành. Hai dòng đó nằm cạnh nhau dễ gây hiểu nhầm.
- `stage` trong `status.yaml` hiện là `production` và **không đổi sang `publish-ready`**. Chỉ chuyển khi chủ kênh đã nghe checklist dưới đây, quyết các mục mở, và (nếu nghe sai) đã render lại nhịp và QA lại. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` (10 nhịp + outro, `gap` 0,3 s, lời đọc tới 72,98 s; phim 74,125 s theo qa.md). Cột "planned" trong script là ước lượng, không dùng.
- Caption/mô tả dưới đây chỉ dùng câu chữ và số của script v2, của hình đã qua fact-check và của `output.txt` (E1), không thêm khẳng định mới. Dù vậy chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; các điểm dưới đây lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json` và `qa.md` (lỗi #1). Các mục ghi `ear?` trong `pronunciation.tsv` (tệp ở gốc tập, không nằm trong `assets/audio/vo.vi/`) là: O(1), O(n), n, i, next, deque ("đéc"), Array/array, Linked list, Python, list, code, Binary search; các số và cụm "một bước/hai phép gán/hai đầu" ghi `ok` nhưng cũng chưa ai nghe. Nghe liền toàn bộ lời đọc 0,00–72,98 s, rồi xem lại một lượt tắt tiếng. Mốc nhịp theo `vo.json`.

**Ưu tiên cao: nhịp 2, 4, 7, 9** (Whisper nghe sai các từ then chốt; có thể chỉ là hạn chế của Whisper, nhưng chỉ tai người mới xác nhận).

- [ ] **Nhịp 4 (20,58–26,02 s) — "chèn".** Whisper nghe "trend" / "Chén" cả hai lần ("Chèn vào giữa array…", "Chèn tại vị trí…"). "Chèn" là động từ trung tâm của tập; nghe thanh huyền và phụ âm đầu có rõ không. Nghe luôn "năm trăm nghìn" (500.000) hai lần.
- [ ] **Nhịp 9 (54,88–62,88 s) — "đéc" (deque).** Whisper nghe "nex" (qa.md đặt ≈ 58,9 s). `pronunciation.tsv` đang để deque → "đéc", ghi "cần nghe". Có ra "đéc/deck" rõ không, hay thành âm lạ. Nghe thêm "hai đầu", "Binary search … truy cập theo chỉ số nhanh".
- [ ] **Nhịp 2 (6,06–12,94 s) — "giây".** Whisper nghe "dây". Câu then chốt "không phải giây" (cuối nhịp): nếu nghe thành "dây" thì ý "đơn vị là bước, không phải giây" mất. Nghe thêm "code" (Whisper: "cốt") và "con trỏ" (Whisper: "trò").
- [ ] **Nhịp 7 (39,40–45,64 s) — "nhưng đừng" và "giây".** Whisper nghe "những đường" và "dây". Câu "…nhưng đừng suy ra bằng nhau về giây" phải nghe ra "nhưng đừng" (khuyên không suy ra) và "giây", không thành "những đường". Nghe "con trỏ".
- [ ] **Nhịp 5 (26,32–31,84 s) — "sẵn", "ô của một", "en".** Whisper nghe "sẵn" thành "xã" ("nếu đã có sẵn nút đứng trước"). Điều kiện "đã có sẵn nút" là then chốt của tập; nếu nghe thành "xã" thì ý đổi. Nghe "ô của một" (O(1)) và "không phụ thuộc en" (n).
- [ ] **Nhịp 1, 3, 6, 8, 10.** Nhịp 1 (0,00–5,76 s): "một triệu", "chín trăm nghìn" hai lần. Nhịp 3 (13,24–20,28 s): "ô thứ i" và "con trỏ next". Nhịp 6 (32,14–39,10 s) và nhịp 8 (45,94–54,58 s): hai số đọc dài "bốn trăm chín mươi chín nghìn chín trăm chín mươi chín" và "chín trăm chín mươi chín nghìn chín trăm chín mươi chín" (Whisper nghe đúng, nhưng dài, nghe nhịp ngắt không dính), "ô của một tính trung bình". Nhịp 10 (63,18–69,58 s): Whisper nghe "cái" thành "cây" ("Mỗi cái hợp với một kiểu việc").
- [ ] **Hai khoảng lặng thiết kế 31,84–32,14 s và 45,64–45,94 s** (trước nhịp 6 và nhịp 8, silencedetect đúng hai khoảng này): nghe có ngắt tự nhiên không.
- [ ] **Outro 70,18–72,98 s.** Đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Đuôi hình tới 74,125 s có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Nhạc không lấn lời** (qa.md chỉ đo LRA hẹp, chưa nghe trực tiếp).

**Nếu nghe sai (đặc biệt "chèn", "giây", "đéc", "sẵn", "nhưng đừng"):** sửa cách đọc trong `pronunciation.tsv` (hoặc đổi seed của nhịp trong `vo.json`), tạo lại nhịp liên quan, chạy lại timing, render rồi QA lại. Sau khi nghe ổn, đổi các mục `ear?` thành `ok`. **Không sửa phụ đề cho khớp một lời đọc sai.** Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay qa.md.

### Các mục mở cần chủ kênh quyết (không phải blocker kỹ thuật)

- [ ] **Cỡ chữ dưới docs/04:** tiêu đề **52 px**, phụ đề **40 px**, code **34 px** (do khung thẻ đối xứng rộng 720 px), mọi nhãn ≥ 30 px (nhãn TTS ≈ 31,7 px sau khi kéo ra). Mục mở đã biết ở các tập trước; qa.md ghi nit #5. Chủ kênh duyệt ngoại lệ hoặc yêu cầu sửa.
- [ ] **Bản `brick-toy` dựng 2D plan view, không có demo 3D** (`video/TREATMENT.md` mục 1; qa.md minor #4): thư mục `styles/brick-toy/` ở máy này thiếu `demo/` (engine, `bricks.js`, `set.js`), nên không có AO/DOF/vật lý. Nội dung đúng, hình vẫn đọc rõ, nhưng kém "đồ chơi thật". Chủ kênh quyết chấp nhận 2D hay đợi thư viện có bản 3D.
- [ ] **24 fps chưa thử trên nền tảng thật** (sau khi TikTok, YouTube, Facebook mã hoá lại; cả UI nền tảng so với thẻ đáy và phụ đề y 1308–1436). Bitrate video thấp (≈ 737 KiB / 74 s theo qa.md), nên xem banding trên điện thoại.
- [ ] **Nit còn mở (không chặn, xem bằng mắt):** khoảng trống 54,9–60 s giữa thẻ 2 và thẻ 3 ở nhịp 9; `check_center` đo 0,00 px lệch theo nét mực khai báo trong code (không phải pixel mp4), qa.md đối chiếu pixel bằng mắt ở các khung 0, 40, 62, 69,2, 74,05; chưa xem hết mọi khung chuyển cảnh.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-04, tập 4/30 của series ALG (chuỗi 210 tập). Pillar ALG (Thuật toán & Lập trình), format explainer, level beginner. Khái niệm: array lấy phần tử thứ i trong 1 bước nhưng chèn/xoá ở đầu hoặc giữa phải dịch các phần tử sau; linked list (đơn, chỉ giữ đầu) nối lại rẻ **khi đã có nút**, nhưng lấy phần tử thứ i và tìm vị trí chèn phải đi từng nút. Chọn theo thao tác chính, không có cấu trúc nào hơn trong mọi trường hợp. Mọi số là **số bước do code Python đếm** (E1), không phải giây.
- **File:** `exports/alg04-array-va-linked-list-chon-sai.vi.mp4`. Theo qa.md (delta 2026-12-06): H.264, 1080×1920, 24 fps, yuv420p, AAC 48 kHz stereo, **74,125 s** (audio 74,10 s); −14,1 LUFS, LRA 1,7 LU, true peak −2,1 dBTP. Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng. 24 fps là cố định của style Lemo.
- **SRT:** `exports/subtitles_vi.srt` gồm 29 cụm phụ đề cộng câu outro (theo qa.md: không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, số bằng chữ số). Phụ đề đã burn vào hình.
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local. Giấy phép dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án).
- **Ghi chú TTS / nhãn AI:** video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở đuôi hình và dòng chân mô tả bên dưới trên cả ba nền tảng. Khai báo nội dung tổng hợp theo từng nền tảng (theo `series/tech-shorts/publish-notes.md`, docs/04):
  - **Facebook Reels: bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio").
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định.
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`): font Fredoka, IBM Plex Mono, Noto Sans Math, Inter đều SIL OFL 1.1; mẫu nhạc ukulele, kalimba (FreePats), upright bass (VSCO Community Edition), glockenspiel, woodblock (VCSL) đều CC0 1.0; foley gạch tổng hợp bằng code (tự tạo); gạch, tấm nền, bàn gỗ, bút chì, cốc vẽ bằng code (tự tạo, không dùng tên/logo/hình người nhỏ của hãng đồ chơi); giọng Hải Đăng VieNeu-TTS v3 Turbo chạy local, đã xác nhận được dùng (2026-11-27). Không có asset bên thứ ba nào cần ghi công trong caption. `LICENSES.md` còn một dòng mẫu trống ở đầu bảng (không ảnh hưởng).
- **Ảnh bìa — đề xuất, chưa đổi file.** `exports/poster.jpg` hiện là khung nhịp 6 (nhịp 6 nằm trong 32,14–39,10 s; mốc chính xác chưa đo): có `n = 1.000.000, k = 500.000`, `Array: dịch 500.000`, `Linked list: tìm 499.999 + nối 2 phép gán`, chú "hình minh hoạ, không đúng tỉ lệ", thẻ "Rẻ ở chỗ nối, đắt ở chỗ tìm"; **không có tiêu đề hay câu hỏi của video** và không có hai số hook. Đề xuất **khung 0 s** làm bìa: khung đầu đã hiện đủ tiêu đề "Array và Linked List: chọn sai sẽ thế nào?", `n = 1.000.000 · lấy phần tử thứ i = 900.000`, `Array: 1 bước`, `Linked list: 900.000 bước`, nhãn "số bước do code đếm, không phải giây" và "linked list đơn, chỉ giữ đầu" (theo qa.md khung 0 đủ các mục này). Khung 0 có phụ đề burn, nên xem crop từng nền tảng trước khi dùng. Không tự cắt/xuất poster mới; chủ kênh chọn rồi xuất khung (hoặc dùng công cụ chọn bìa).
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG đăng vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định". Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S3)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập. Bộ thẻ: `#linkedlist #array #cautrucdulieu #laptrinh #python`, YouTube thêm `#Shorts`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề: 1.000.000, 900.000, 500.000, 499.999, 999.999, 1 bước, 2 phép gán.
  - **Mọi chỗ nhắc "1.000.000" và "900.000" phải đi kèm điều kiện "số bước do code đếm, không phải giây"**, và phải nói rõ **"linked list đơn, chỉ giữ đầu"** ở chỗ nhắc 900.000 bước (Java `LinkedList` hai chiều chỉ tốn cỡ 100.000 bước cho chỉ số 900.000 trong 1.000.000, theo fact-check m1).
  - **"O(1)" của linked list luôn đi kèm "khi đã có nút"** (hoặc "nếu đã có sẵn nút đứng trước").
  - Không thêm benchmark, số giây, phiên bản, số cache line. Tên chỉ dùng như trong video: `deque` (`collections.deque`), `Python list`, `l.insert(k, x)`.
- **Không dùng mã tập ALG-04 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả ghi "truy cập 2026-12-06"). Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo fact-check.md, S3, S4, S5, S6, S8 đã được mở lại; S1 (MIT) và S2, S7 không mở lại trong fact-check (S1 đã dùng ở tập 070; S2 đã đối chiếu qua S5; S7 khớp với `node(index)` của S6). Người đăng mở lại link trước khi dán. S3 và S4 trỏ docs hiện hành (`/3/`, nội dung có thể đổi); S5 và S6 là nhánh main/master.

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | MIT 6.006 (Spring 2020) Lecture 2, Data Structures — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf | Bảng worst case: Array `get_at` = 1; linked list `get_at` = n, `insert_first`/`delete_first` = 1, `insert_at` = n; dynamic array append 1 (amortized); "Python 'list' is a dynamic array"; nền của thẻ 3 nhịp 9 (suy luận) | **Có (hạng A chính cho "lấy phần tử thứ i")** |
| S2 | A | Python docs FAQ, "How are lists implemented in CPython?" — https://docs.python.org/3/faq/design.html | Python list là mảng con trỏ, `a[i]` chi phí không phụ thuộc kích thước | Chỉ mô tả YouTube/comment ghim |
| S3 | A | Python docs, Time complexity of built-in types — https://docs.python.org/3/library/time-complexity.html | `l.insert(k, x)` O(n - k), `del l[k]` O(n - k), `append` O(1) amortized; "consider using a collections.deque" | **Có (bắt buộc, hạng A chính cho "chèn vào giữa array")** |
| S4 | A | Python docs, `collections.deque` — https://docs.python.org/3/library/collections.html | deque O(1) hai đầu, chậm dần ở giữa | Chỉ mô tả YouTube/comment ghim |
| S5 | A | CPython `Objects/listobject.c` (main) — https://raw.githubusercontent.com/python/cpython/main/Objects/listobject.c | Công thức cấp phát (`list_resize`, "4, 8, 16, 24, 32, 40, 52…") cho chú thích "~86 lần cấp phát lại"; `memmove` khi chèn | Không đưa vào caption (chi tiết quá sâu, phụ thuộc phiên bản) |
| S6 | A | OpenJDK `LinkedList.java` (master) — https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/LinkedList.java | SourceTag nhịp 5: `LinkedList` Java là danh sách hai chiều, video dựng danh sách đơn; `linkBefore` hằng số | Không đưa vào caption; dùng khi trả lời comment về Java |
| S7 | A | Oracle Javadoc 21, `LinkedList` — https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html | Chú thích nhịp 3: Java đi từ đầu hoặc cuối, bên gần hơn | Không đưa vào caption; dùng khi trả lời comment |
| S8 | A | Rust std `LinkedList` — https://doc.rust-lang.org/std/collections/struct.LinkedList.html | **Không dùng trong video** (dòng Rust đã bỏ ở script v2) | **Không đưa vào caption** |
| E1 | A (tự chạy) | `research/code/onscreen_alg04.py` + `output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số: 1 · 7, 1 · 900, 1 · 900.000; dịch 500.000; tìm 499.999 + 2 phép gán; xoá đầu 999.999 · 1; ~86 lần cấp phát lại (mô phỏng công thức) | Chỉ nhắc "do code Python đếm" |

### Bám fact-check (điều KHÔNG được viết)

- **"Số bước", không phải giây.** Không viết "nhanh hơn N lần", "nhanh/chậm bao nhiêu giây", "bằng nhau về giây", "linked list chậm hơn". Hai bên "gần bằng nhau về số bước" (500.000 và 499.999 + 2); video nói rõ 1 bước dịch và 1 bước nhảy con trỏ **không cùng giá thật**.
- **"900.000 bước" chỉ cho linked list đơn, chỉ giữ đầu, đi từ đầu**, theo code của video. Không viết thành "mọi linked list mất 900.000 bước" (Java `LinkedList` hai chiều ít hơn nhiều: S6, S7).
- **"O(1) khi đã có nút":** luôn kèm điều kiện. Không viết "chèn linked list là O(1)" trần. Chưa có nút thì phải đi tìm, "rẻ ở chỗ nối, đắt ở chỗ tìm" (tìm 499.999 + nối 2 phép gán).
- **Chèn vào giữa array "dịch 500.000 phần tử"** là số theo công thức `n - k` với n = 1.000.000, k = 500.000 (S3 xác nhận O(n - k)); không viết như số đo bên trong CPython. **Không viết "chèn ở đầu: 1 bước"** (lỗi M1 đã sửa): chỉ có **xoá ở đầu: 1 bước** (linked list) so với array dịch 999.999.
- **Không viết "chèn array luôn O(n)":** thêm vào **cuối** array là O(1) trung bình (amortized). **"~86 lần cấp phát lại"** chỉ là mô phỏng công thức CPython trên Python 3.9.6, phụ thuộc phiên bản; không viết "luôn 86".
- **Python list là mảng con trỏ** ("array of references", S2, S5). **Không viết "dữ liệu nằm liền nhau trong RAM", "thân thiện cache", hay trích Rust (S8).** Không viết "deque là linked list"; deque chỉ "O(1) hai đầu, chậm dần ở giữa" (S4). VO nói "thì nên dùng deque" (mức "consider" của S3), không viết "luôn dùng deque".
- **Thẻ 3 nhịp 9 (binary search trên linked list) là suy luận từ S1** (`get_at` linked list = n). Nếu nêu trong caption, ghi "suy luận từ MIT 6.006", không viết như trích dẫn Python docs.
- **Kết luận chỉ là "chọn theo thao tác chính":** lấy theo chỉ số hợp array; xoá ở đầu hoặc khi đã có nút hợp linked list. Không viết "luôn", "không bao giờ", "array thắng", "linked list vô dụng".
- **Không có xoá nút giữa linked list** (đã bỏ khỏi video, đơn lẻ cần nút trước, không có nguồn).
- Script không có OPINION hay EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
1.000.000 phần tử, lấy phần tử thứ 900.000: array mất 1 bước, linked list đơn (chỉ giữ đầu) mất 900.000 bước. Đây là số bước do code Python đếm, không phải giây.

Chèn vào giữa array (n = 1.000.000, vị trí 500.000) phải dịch 500.000 phần tử. Linked list nối lại chỉ 2 phép gán, O(1) khi đã có nút, nhưng chưa có nút thì phải đi tìm 499.999 bước. Rẻ ở chỗ nối, đắt ở chỗ tìm. Chọn theo thao tác chính của bạn.

Nguồn hạng A: Python docs, độ phức tạp của list https://docs.python.org/3/library/time-complexity.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#linkedlist #array #cautrucdulieu #laptrinh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Array và Linked List: chọn sai sẽ thế nào?**

Biến thể (< 100 ký tự):
- **Lấy phần tử thứ 900.000: Array mất 1 bước, Linked list mất 900.000 bước?**
- **Array vs Linked List: chèn, xoá, lấy theo chỉ số khác nhau thế nào?**

Mô tả vi:

```text
1.000.000 phần tử, lấy phần tử thứ 900.000: array mất 1 bước, linked list đơn (chỉ giữ đầu, code đi từ đầu) mất 900.000 bước. Mọi số trong video là số bước do code Python đếm, không phải giây. 1 bước là đọc, dịch hay nhảy qua một phần tử, hoặc một phép gán con trỏ; một bước dịch và một bước nhảy con trỏ không cùng giá thật.

Chèn vào giữa array: với n = 1.000.000, vị trí 500.000, phải dịch 500.000 phần tử (Python docs ghi l.insert(k, x) là O(n - k)).

Linked list nối lại chỉ 2 phép gán, O(1) khi đã có nút, không phụ thuộc n. Chưa có nút thì phải đi tìm 499.999 bước nhảy, rồi mới nối. Rẻ ở chỗ nối, đắt ở chỗ tìm. Số bước của hai bên gần bằng nhau, nhưng đừng suy ra bằng nhau về giây.

Xoá phần tử đầu thì khác: array dịch 999.999 phần tử, linked list chỉ 1 bước. Thêm vào cuối array là O(1) trung bình (amortized).

Python list là array (mảng con trỏ), không phải linked list. Cần thêm bớt ở 2 đầu thì nên dùng collections.deque. Binary search cũng cần lấy phần tử thứ i nhanh; trên linked list, mỗi lần tới phần tử giữa là O(n) (suy luận từ MIT 6.006).

Chọn theo thao tác chính: lấy theo chỉ số hợp array; xoá ở đầu hoặc khi đã có nút hợp linked list.

Nguồn:
S3 — Python docs, độ phức tạp của list: https://docs.python.org/3/library/time-complexity.html
S1 — MIT 6.006 (Spring 2020), Lecture 2: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf
S4 — Python docs, collections.deque: https://docs.python.org/3/library/collections.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#linkedlist #array #cautrucdulieu #laptrinh #python #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Lấy phần tử thứ 900.000 trong 1.000.000 phần tử: array mất 1 bước, linked list đơn (chỉ giữ đầu) mất 900.000 bước. Số bước do code Python đếm, không phải giây.

Chèn vào giữa array phải dịch 500.000 phần tử; linked list nối lại chỉ 2 phép gán, O(1) khi đã có nút, còn chưa có nút thì phải tìm 499.999 bước. Rẻ ở chỗ nối, đắt ở chỗ tìm. Chọn theo thao tác chính: lấy theo chỉ số hợp array, xoá ở đầu hoặc khi đã có nút hợp linked list.

Nguồn hạng A: https://docs.python.org/3/library/time-complexity.html
Đọc thêm: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#linkedlist #array #cautrucdulieu #laptrinh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong việc bạn làm, thao tác nào xảy ra nhiều nhất trên danh sách: lấy theo chỉ số, thêm/xoá ở đầu, hay chèn khi đã có sẵn nút? Bạn chọn cấu trúc nào?**

Nội dung ghim:

> Tóm tắt: với n = 1.000.000, lấy phần tử thứ 900.000 mất 1 bước ở array và 900.000 bước ở linked list đơn chỉ giữ đầu (số bước do code Python đếm, không phải giây; một bước dịch và một bước nhảy con trỏ không cùng giá thật). Chèn vào giữa array dịch 500.000 phần tử; linked list nối lại 2 phép gán, O(1) khi đã có nút, nhưng chưa có nút thì phải tìm 499.999 bước. Xoá phần tử đầu: array dịch 999.999, linked list 1 bước. Python list là mảng con trỏ, không phải linked list; cần thêm bớt ở 2 đầu thì có collections.deque. Nguồn A: S3 https://docs.python.org/3/library/time-complexity.html ; S1 https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf ; S4 https://docs.python.org/3/library/collections.html

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "số bước do code đếm, không phải giây", "linked list đơn, chỉ giữ đầu", "O(1) khi đã có nút". Không đưa số giây hay "nhanh hơn N lần".
- Nếu hỏi về Java `LinkedList`: đó là danh sách hai chiều, đi từ đầu hoặc cuối bên gần hơn (S6, S7), nên chỉ số 900.000 trong 1.000.000 tốn ít bước hơn nhiều so với 900.000; video dựng danh sách đơn nên đã nêu nhãn. Không khẳng định số bước chính xác của Java.
- Nếu hỏi "vì sao array vẫn thường được khuyên dùng/cache": video không nói tới. Chỉ nói được điều có nguồn trong video; không trích Rust (S8) hay số cache line như khẳng định chung; không nói "array luôn nhanh hơn".
- Nếu hỏi về xoá nút giữa linked list: video không nói tới (danh sách đơn cần nút đứng trước, chưa có nguồn trong tập).
- Nếu hỏi về `deque`: chỉ nói theo S4 (O(1) hai đầu, chậm dần ở giữa); không nói deque là linked list.
- Nếu hỏi thêm vào cuối array: O(1) trung bình (amortized, S1, S3); thỉnh thoảng một lần thêm là O(n) khi cấp phát lại. "~86 lần" là mô phỏng công thức CPython trên Python 3.9.6, phụ thuộc phiên bản.
- Nếu hỏi binary search trên linked list: thẻ trong video là suy luận từ S1 (`get_at` linked list = n); không trích như câu của tài liệu.
- Nếu có người kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Hash Map tìm dữ liệu O(1) bằng cách nào?"** (nội bộ: ALG-05, tên lấy từ `episodes/2026-072-alg05-hash-map-tim-o-1-bang-cach-nao/brief.md`; chưa đối chiếu lại với `backlog/ke_hoach_210_video_cong_nghe.md` ở lượt này), dự kiến thứ 2 tuần sau theo lịch xoay vòng. Nối mạch từ "lấy theo chỉ số nhanh" của array sang tìm theo khoá. Không hứa ngày phát hành trong caption.
- Thứ tự đăng giữa các series do con người chọn; agent không tự chọn.

## Việc con người làm trước khi đăng

1. **Nghe checklist ở trên, ưu tiên nhịp 4 ("chèn"), nhịp 9 ("đéc"), nhịp 2 và nhịp 7 ("giây", "nhưng đừng"), nhịp 5 ("sẵn").** Nếu sai: sửa `pronunciation.tsv`, tạo lại nhịp, render lại, QA lại; sau đó đổi `ear?` thành `ok`.
2. **Chủ kênh quyết mục mở:** (a) cỡ chữ dưới docs/04 (tiêu đề 52 px, phụ đề 40 px, code 34 px); (b) chấp nhận bản `brick-toy` 2D, không có demo 3D; (c) 24 fps trên nền tảng thật (xem preview trên ba app, chú ý banding).
3. **Chọn bìa:** đề xuất khung 0 s thay cho `poster.jpg` hiện tại (khung nhịp 6 thiếu tiêu đề và hook); xem crop từng nền tảng. Agent không đổi file.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không có "900.000 bước" thiếu "linked list đơn" và "số bước, không phải giây", không có "O(1)" của linked list thiếu "khi đã có nút", không có "chèn ở đầu: 1 bước", "liền trong RAM", cache, Rust, "luôn", số giây.
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S3 trên mỗi caption.
6. Mở lại S3 và S1 (và S4 nếu dùng) trước khi dán; publisher-prep chưa kiểm link.
7. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27).
8. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–4 xong.** Agent không publish.
