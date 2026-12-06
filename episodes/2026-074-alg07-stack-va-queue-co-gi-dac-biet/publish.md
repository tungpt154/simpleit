# Publish — 2026-074-alg07-stack-va-queue-co-gi-dac-biet

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: chờ chủ kênh nghe giọng đọc và duyệt các mục mở. Chưa `publish-ready`.**

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng đầu (script v1, 2026-12-06): 0 blocker, 0 major, 4 minor (m1 nhịp 7 "kiểu bộ nhớ", m2 nhịp 5 mất chữ "mô hình", m3 bản docs, m4 deque đọc "đếch"), 3 nit. Lead đã áp m1, m2, m4 vào `script.vi.md` và `pronunciation.tsv` (deque → "đéc"). m3 chỉ ghi chú (xem mục Nguồn). Delta chữ trên màn hình: 0 blocker, 0 major, 1 minor (d1: takeaway thiếu "với hàng dài"; storyboard và QA delta ghi đã thêm), 1 nit (d2: storyboard B2–B3 ghi nguồn queue là "docs time complexity", hình thực là `docs collections.deque`; chỉ là lỗi tài liệu storyboard, chưa thấy được sửa).
- QA: **passed CÓ ĐIỀU KIỆN** theo `status.yaml`. Bản đầu của `qa.md` failed (4 major: thẻ số chồng nhau nhịp 5, thẻ undo dính mép nhịp 6, thẻ list chỉ hiện nửa nhịp 5, phát âm chưa nghe). QA delta (2026-12-06) đóng hết lỗi hình (#1, #2, #3, #5, #6, #8); còn lại #4 (phát âm, cần chủ kênh nghe) và vài minor/nit. **Verdict hiện hành là dòng "QA delta" ở đầu `qa.md`; bảng "Lỗi" bên dưới là lịch sử bản trước** (tiêu đề bảng chưa ghi rõ "lịch sử", dễ đọc nhầm).
- `stage` trong `status.yaml` hiện là `production`, **không đổi sang `publish-ready`**. Chỉ chuyển khi chủ kênh đã nghe checklist dưới đây, quyết các mục mở, và (nếu nghe sai) đã sửa `pronunciation.tsv`, render lại nhịp liên quan, QA lại.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` (8 nhịp + outro, `gap` 0,3 s, lời đọc tới 72,86 s; phim 73,96 s theo qa.md). Cột "planned" trong script là ước lượng, không dùng.
- Caption/mô tả dưới đây chỉ dùng câu chữ, số của script, của hình đã qua fact-check và `output.txt` (E1). Dù vậy chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; các điểm dưới đây lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json` và `qa.md` (#4). Toàn bộ mục trong `pronunciation.tsv` (tệp ở gốc tập) đang là `ear?` trừ các số (`ok` nhưng cũng chưa ai nghe): LIFO, FIFO, BFS, DFS, chuỗi chữ cái A B C D E / A B D C E, collections.deque, deque, popleft, pop(0), pop, append, stack, queue, list, Python, undo. Nghe liền toàn bộ lời đọc 0,00–72,86 s, rồi xem lại một lượt tắt tiếng.

**Ưu tiên cao (qa.md #4): hook, nhịp 2, nhịp 7, nhịp 8.**

- [ ] **Hook (0,00–5,92 s) — "queue" đọc "kiu".** Whisper nghe "kill" ở từ cuối ("Đó là stack và queue"). Đây là từ khoá của tiêu đề; nghe có ra "kiu" rõ, không thành "kill". Nghe thêm dãy "ba, hai, một" / "một, hai, ba".
- [ ] **Nhịp 2 (6,22–17,18 s).** (a) "chồng đĩa": Whisper nghe "trồng"; (b) "LIFO" đọc "lai-phô": Whisper nghe "life o". Nghe thêm "pop không chỉ số".
- [ ] **Nhịp 7 (59,64–63,40 s) — "Stack và queue là quy tắc lấy ra…".** Whisper nghe "kill". Câu chốt của tập.
- [ ] **Nhịp 8 (63,70–69,46 s) — "đéc cho queue".** Whisper nghe "deque" thành "đặt" ("Dùng list cho stack, **deque** cho queue"); đây là lần duy nhất ASR nghe sai deque (nhịp 3–5 ASR nghe "deck", tức gần đúng). Nghe "đéc" có ra "deck" hay thành "đặt", và "queue" lần hai. Từ cũ "đếch" đã bỏ (fact-check m4).
- [ ] **Nhịp 3 (17,48–26,36 s).** "FIFO" đọc "phai-phô"; "collections đéc"; "pop left" (Whisper nghe "queue" đúng, "deck").
- [ ] **Nhịp 4 (26,66–39,14 s).** "pop không", "một nghìn", "gần nửa triệu", "Còn đéc" (Whisper nghe "con deck").
- [ ] **Nhịp 5 (39,44–47,84 s).** "năm tỷ", "một trăm nghìn", "mô hình đếm" (đã khôi phục theo m2); "phần" ASR nghe "phân".
- [ ] **Nhịp 6 (48,14–59,34 s).** "bê ép ét", "đê ép ét", "a bê xê đê e" / "a bê đê xê e" (thứ tự chữ cái phải đúng), "tường minh" (Whisper: "thường mình"), "an-đu" (undo). Whisper nghe BFS/DFS và "abdce" đúng.
- [ ] **Hai khoảng lặng thiết kế 39,14–39,44 s và 63,40–63,70 s** (silencedetect, theo qa.md): nghe có ngắt tự nhiên không.
- [ ] **Outro 70,06–72,86 s.** Đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Đuôi hình tới 73,96 s có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Nhạc không lấn lời** (qa.md chỉ đo LRA, chưa nghe trực tiếp).

**Nếu nghe sai** (đặc biệt "queue", "deque", "chồng", "lai-phô"): sửa cách đọc trong `pronunciation.tsv` (qa.md gợi ý thử `queue` → "kiu-u"/"kyu", `deque` → "đéc-kiu"/"dê-kiu", `chồng` thử dấu phẩy), tạo lại nhịp liên quan, chạy lại timing, render rồi QA lại; sau đó đổi `ear?` thành `ok`. **Không sửa phụ đề cho khớp một lời đọc sai.** Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay qa.md.

### Các mục mở chờ chủ kênh quyết

- [ ] **Cỡ chữ dưới docs/04:** phụ đề **40 px**, nhãn nhỏ nhất **30 px**, code ≈ **34 px** (khung đối xứng 720 px), mọi chữ nhìn thấy ≥ 30 px. qa.md nit #11; mục mở đã biết ở các tập trước. Chủ kênh duyệt ngoại lệ hoặc yêu cầu sửa. (Tiêu đề: chưa có số đo riêng trong qa.md.)
- [ ] **Style `paper-popup` có chỗ lệch so với `STYLE.md` của thư viện** (theo `video/TREATMENT.md` mục 0 và 8; `BUILD-NOTES.md` không nêu thêm): (a) 24 fps thay vì 60 fps của style (quy ước chuỗi, chuyển động giấy cứng nên chịu được); (b) trang sách dựng **dọc** thay trang ngang của demo; (c) toàn bộ chữ và code là **lớp phủ 2D tự vẽ**, máy quay 3D chỉ làm nền và cơ chế; (d) thư viện Lemo chỉ còn bản sparse, và TREATMENT ghi trung thực rằng tác giả đã liếc phần mở đầu của `DEMO.md` (nhân vật Pip) trước khi viết treatment, rồi cố ý đi hướng khác (5/6 mục khác demo). TREATMENT không ghi rõ phần nào của engine là code tự viết; chủ kênh hỏi producer nếu cần. Chủ kênh quyết chấp nhận độ lệch và mức giống demo.
- [ ] **Chú thích thứ tự DFS chỉ hiện ≈ 2,8 s** (52,9–55,7 s; qa.md minor): ≈ 22 từ, 3 dòng, "vừa đủ, hơi sát"; người đọc chậm có thể không đọc xong dòng 3 ("phụ thuộc thứ tự đẩy"). Chú thích còn nguyên trên hình lúc VO nói "ra A B D C E" (54,26–55,76 s), nên hedge không mất. Đề xuất của QA (nếu sửa): kéo dài thêm ≈ 0,8–1 s hoặc rút còn 2 dòng, đồng thời tăng khoảng cách tới thẻ DFS (hiện ≈ 10–12 px) lên ≥ 24 px. Không chặn.
- [ ] **Nit — nhãn sát đáy thẻ ≈ 10 px (30–44 s):** `list: cuối nhanh, đầu chậm` / `deque: hai đầu nhanh` sát đáy thẻ bảng và sát phụ đề (qa.md #7, còn tồn tại sau delta). BUILD-NOTES ghi `check_layout` 0 cặp sát sau sửa, trong khi qa.md đo ≈ 10 px: hai số đo khác định nghĩa "sát"; xem bằng mắt.
- [ ] **Nit — viền outro 168–912 px vượt vùng 180–900** (viền trắng ngoài 168/912, viền tối 180–900; chữ 212–868 nằm trong). qa.md nit #10; QA chấp nhận. Chủ kênh quyết.
- [ ] **24 fps chưa thử trên nền tảng thật** (sau khi TikTok, YouTube, Facebook mã hoá lại; UI nền tảng so với thẻ đáy và phụ đề y ≈ 1335–1440). Xem banding trên điện thoại.
- [ ] **Nit khác (xem bằng mắt):** thẻ tóm tắt `tk2` cách tag 3D ≈ 19 px (hơi sát); qa.md không đo tâm từng pixel bằng script ở lượt delta (đo 15 khung ở bản đầu vẫn áp dụng).

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-07, tập 7/30 của series ALG (chuỗi 210 tập). Pillar ALG (Thuật toán & Lập trình), format explainer, level beginner. Khái niệm: stack lấy ra phần tử vào sau cùng (LIFO), queue lấy ra phần tử vào đầu tiên (FIFO); trong Python, list làm stack (`append`/`pop()`), `collections.deque` làm queue (`popleft()`); `list.pop(0)` vẫn đúng thứ tự nhưng phải dịch mọi phần tử còn lại, nên **với hàng dài** thì chậm. Số "lần dịch" là **mô hình đếm, không phải giây**.
- **File:** `exports/alg07-stack-va-queue-co-gi-dac-biet.vi.mp4`. Theo qa.md (delta 2026-12-06): H.264, 1080×1920, 24 fps, yuv420p, AAC 48 kHz stereo, **73,96 s**; −14,1 LUFS, LRA 1,7 LU; true peak **−1,8 dBFS** (QA delta tự đo bằng ffmpeg ebur128; bản đầu ghi −2,3, BUILD-NOTES cũng ghi −2,3: số của bản đầu, không dùng). Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt`, 31 cụm gồm cả câu outro (theo qa.md; không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng; cụm outro có trong srt nhưng không burned-in vì outro dùng thẻ, qa nit #12). Phụ đề đã burn vào hình.
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local; giấy phép theo xác nhận 2026-11-27 (`assets/LICENSES.md`).
- **Ghi chú TTS / nhãn AI** (theo `series/tech-shorts/publish-notes.md`, docs/04): video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối và dòng chân mô tả bên dưới trên cả ba nền tảng.
  - **Facebook Reels: bật** công cụ khai báo AI.
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định.
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`): mẫu nhạc cụ pizzicato, clarinet, kalimba, glockenspiel (VCSL, VSCO, FreePats, thư viện Lemo) **CC0**, hộp nhạc/foley tổng hợp bằng mã; HDRI, gỗ óc chó, đèn bàn, bộ trà (Poly Haven) **CC0**; font Baloo 2 (Ek Type) và IBM Plex Mono **SIL OFL 1.1**; giọng Hải Đăng chạy local, đã chốt 2026-11-27. Không có asset bên thứ ba nào cần ghi công trong caption. Lưu ý: bảng LICENSES chưa liệt kê riêng font phụ nếu có; chỉ ghi các dòng trên.
- **Ảnh bìa — đề xuất giữ `exports/poster.jpg` (khung t = 4,0 s).** Đã mở ảnh xác nhận: có tiêu đề "Stack và Queue có gì đặc biệt?", đủ 14 dòng code (dòng `from collections import deque` trọn dòng), nhãn "kết quả do code chạy ra", hai thẻ `stack ra: 3, 2, 1` và `queue ra: 1, 2, 3`; tức đủ thông tin hook. Khung này **không có phụ đề burn**, nên crop từng nền tảng ít rủi ro. Lưu ý: tiêu đề nằm ở y ≈ 240–410, trên safe zone trên của TikTok (≥ 250 theo qa.md) hơi sát; khi chọn bìa 3:4 hay lưới hồ sơ, xem crop. Nếu cần khung khác: khung 0 s (qa.md xác nhận đủ tiêu đề, code, hai kết quả). Agent không đổi file.
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG đăng vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP (các ví dụ giả định ở video được gắn nhãn ngay trong caption, xem dưới). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập. Bộ thẻ: `#stack #queue #cautrucdulieu #laptrinh #python`, YouTube thêm `#Shorts`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề: 1, 2, 3, 3, 2, 1, 10, 45, 1.000, 499.500, 100.000, 4.999.950.000.
  - **Mọi chỗ nhắc "lần dịch" (45 / 499.500 / 4.999.950.000, "gần nửa triệu", "gần 5 tỷ") phải đi kèm "mô hình đếm, không phải giây"**.
  - Chồng đĩa, hàng chờ, hoàn tác (undo) luôn ghi là **ví dụ giả định**. Không nêu sản phẩm, công ty hay phần mềm cụ thể.
  - Khuyến nghị "list làm stack, deque làm queue" luôn kèm **"(với hàng dài)"**; không viết như quy tắc tuyệt đối.
  - Thứ tự duyệt DFS `A B D C E` kèm "phụ thuộc cách đẩy".
  - Không thêm benchmark giây, phiên bản, số cache line, cơ chế call stack/stack overflow (để ALG-08).
  - Tên chỉ dùng như trong video: `collections.deque`, `append`, `pop()`, `popleft()`, `pop(0)`, `IndexError`, BFS, DFS.
- **Không dùng mã tập ALG-07 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả ghi "truy cập 2026-12-06", theo sources.md đã mở bằng webfetch). Publisher-prep không có công cụ web nên **chưa kiểm link lại**. **Lưu ý fact-check m3:** docs Python đọc ở bản **3.15.2** (trang time-complexity ở bản 3.15), còn code ví dụ chạy **Python 3.9.6**; trang time-complexity bản 3.9 chưa đối chiếu. Hành vi `append/pop/popleft` ổn định từ lâu nên không ảnh hưởng kết luận, nhưng đừng viết "theo docs 3.9". Người đăng mở lại link trước khi dán. Fact-check chỉ mở lại S1, S2, S3, S5, S6; S4 không mở lại (chỉ hỗ trợ ý phụ). Link `/3/` là docs hiện hành, nội dung có thể đổi.

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | The Python Tutorial, mục 5.1.1 "Using Lists as Stacks" và 5.1.2 "Using Lists as Queues" — https://docs.python.org/3/tutorial/datastructures.html | LIFO với `append()`/`pop()`; FIFO; list kém hiệu quả làm queue vì pop/insert ở đầu phải dịch phần tử; "use collections.deque" | **Có (hạng A chính)** |
| S2 | A | Python docs, `collections` (deque) — https://docs.python.org/3/library/collections.html | deque: ~O(1) hai đầu, chậm dần ở giữa (O(n)); rỗng thì `IndexError` | Chỉ mô tả YouTube/comment ghim |
| S3 | A | Python docs, Time complexity of built-in types — https://docs.python.org/3/builtins/time-complexity.html | `pop(k)` O(n-k), worst case k = 0 dịch cả phần còn lại (chú thích [2]); `append` O(1) amortized; cơ sở của mô hình đếm | Chỉ mô tả YouTube/comment ghim |
| S4 | A | Python FAQ, "How are lists implemented in CPython?" — https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython | list là mảng, truy cập theo chỉ số không phụ thuộc kích thước | Không đưa vào caption |
| S5 | A | Sedgewick & Wayne, *Algorithms* 4th ed., 1.3 "Bags, Queues, and Stacks" — https://algs4.cs.princeton.edu/13stacks/ | Định nghĩa LIFO/FIFO ("policy"); undo chỉ là **câu hỏi bài tập** | Mô tả YouTube/comment ghim |
| S6 | A | Sedgewick & Wayne, 4.1 "Undirected Graphs" — https://algs4.cs.princeton.edu/41graph/ | BFS dùng queue; DFS dùng stack tường minh thay cho function call stack | Mô tả YouTube/comment ghim |
| E1 | A (tự chạy) | `research/code/onscreen_alg07.py` + `output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số trên hình: 3 2 1 / 1 2 3; 45 / 499.500 / 4.999.950.000; BFS `A B C D E`, DFS `A B D C E`; undo; `IndexError` | Chỉ nhắc "do code Python tính/đếm" |

### Bám fact-check (điều KHÔNG được viết)

- **"Lần dịch" là mô hình đếm, không phải giây.** Không viết "nhanh hơn N lần", "chậm bao nhiêu giây", "pop(0) mất 5 tỷ giây/phép". 499.500 và 4.999.950.000 là số theo công thức n(n-1)/2 cho việc rút hết hàng n phần tử bằng `pop(0)`, không phải số đo trên máy.
- **Không viết "list sai/không nên dùng làm queue".** Video nói đúng: `pop(0)` **vẫn ra đúng thứ tự**, chỉ chậm khi hàng dài. Hàng 10 phần tử chỉ 45 lần dịch (mô hình).
- **deque:** chỉ "thiết kế để thêm/lấy ở hai đầu nhanh" (S1), "~O(1) hai đầu" (S2, "approximately"), chậm dần ở giữa. Không viết "luôn O(1)", "deque là linked list", "deque nhanh hơn list ở mọi thứ". Truy cập giữa deque chậm hơn list (S2).
- **Khuyến nghị "list cho stack, deque cho queue" luôn kèm "với hàng dài"** (fact-check d1, n3).
- **Ví dụ giả định:** chồng đĩa, hàng chờ, undo là minh hoạ. Không viết "trình soạn thảo X dùng stack cho undo", "hàng đợi in dùng queue", hay "app nào đó dùng". S5 chỉ nêu undo như bài tập, không phải bằng chứng.
- **BFS dùng queue, DFS dùng stack tường minh (S6); DFS còn viết được bằng đệ quy.** Thứ tự `A B D C E` **phụ thuộc cách đẩy hàng xóm** (video đẩy ngược để B trước C). Không viết "DFS luôn ra A B D C E". Không giải thích call stack, stack overflow, frame (để tập về đệ quy).
- **"Stack và queue là quy tắc lấy ra, không phải một cấu trúc lưu trữ riêng"** (fact-check m1). Không viết "kiểu bộ nhớ" (dễ nhầm "stack memory").
- **Lấy từ rỗng:** `pop()` trên list rỗng và `popleft()` trên deque rỗng đều `IndexError` (E1, S2).
- Script không có OPINION hay EXPERIENCE. Caption không thêm ý kiến; nếu buộc thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Đẩy 1, 2, 3 vào hai chỗ: stack lấy ra 3, 2, 1 (vào sau, ra trước), queue lấy ra 1, 2, 3 (vào trước, ra trước). Kết quả do code Python chạy ra.

Trong Python: list làm stack (append, pop), deque làm queue (popleft), với hàng dài. Dùng list làm queue vẫn ra đúng thứ tự, nhưng pop(0) phải dịch mọi phần tử còn lại: rút hết hàng 1.000 phần tử, mô hình đếm ra 499.500 lần dịch (mô hình đếm, không phải giây). Chồng đĩa, hàng chờ, undo trong video là ví dụ giả định.

Nguồn hạng A: Python Tutorial https://docs.python.org/3/tutorial/datastructures.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#stack #queue #cautrucdulieu #laptrinh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Stack và Queue có gì đặc biệt?**

Biến thể (< 100 ký tự):
- **Stack và Queue: cùng đẩy 1, 2, 3 vào, vì sao lấy ra khác nhau?**
- **Python: dùng list hay deque cho queue? Stack và Queue khác nhau thế nào?**

Mô tả vi:

```text
Đẩy 1, 2, 3 vào hai chỗ: stack lấy ra 3, 2, 1 (vào sau, ra trước, LIFO), queue lấy ra 1, 2, 3 (vào trước, ra trước, FIFO). Kết quả do code Python chạy ra.

Trong Python, list làm stack: append để đẩy vào, pop() để lấy ra. Queue nên dùng collections.deque với popleft(). Dùng list làm queue vẫn ra đúng thứ tự, nhưng lấy ở đầu list thì mọi phần tử còn lại phải dịch một ô. Rút hết hàng đợi n phần tử bằng pop(0), mô hình đếm ra n(n-1)/2 lần dịch: n = 10 là 45, n = 1.000 là 499.500, n = 100.000 là 4.999.950.000. Đây là mô hình đếm, không phải giây. Đổi lại, deque truy cập phần tử ở giữa chậm hơn list. Vì vậy: list cho stack, deque cho queue (với hàng dài).

BFS (duyệt theo chiều rộng) dùng queue; DFS (duyệt theo chiều sâu) dùng stack tường minh, và còn viết được bằng đệ quy. Thứ tự DFS A B D C E phụ thuộc cách đẩy hàng xóm vào stack.

Stack và queue là quy tắc lấy ra, không phải một cấu trúc lưu trữ riêng. Chồng đĩa, hàng chờ và hoàn tác (undo) trong video là ví dụ giả định.

Nguồn:
S1 — Python Tutorial, 5.1.1 và 5.1.2: https://docs.python.org/3/tutorial/datastructures.html
S2 — Python docs, collections (deque): https://docs.python.org/3/library/collections.html
S3 — Python docs, time complexity của kiểu dựng sẵn: https://docs.python.org/3/builtins/time-complexity.html
S6 — Sedgewick & Wayne, 4.1: https://algs4.cs.princeton.edu/41graph/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#stack #queue #cautrucdulieu #laptrinh #python #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (srt có cụm outro không burn-in). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cùng đẩy 1, 2, 3 vào, stack lấy ra 3, 2, 1 (vào sau, ra trước), queue lấy ra 1, 2, 3 (vào trước, ra trước). Kết quả do code Python chạy ra.

Trong Python: list làm stack, deque làm queue (với hàng dài). Dùng list làm queue vẫn ra đúng thứ tự, nhưng pop(0) phải dịch mọi phần tử còn lại: rút hết hàng 1.000 phần tử là 499.500 lần dịch theo mô hình đếm (không phải giây). Chồng đĩa, hàng chờ, undo trong video là ví dụ giả định.

Nguồn hạng A: https://docs.python.org/3/tutorial/datastructures.html
Đọc thêm: https://docs.python.org/3/library/collections.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#stack #queue #cautrucdulieu #laptrinh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong code của bạn, chỗ nào bạn đang dùng list làm queue? Nếu hàng dài ra thì bạn đổi sang deque, hay giữ nguyên vì hàng luôn ngắn?**

Nội dung ghim:

> Tóm tắt: stack lấy ra phần tử vào sau cùng (LIFO), queue lấy ra phần tử vào đầu tiên (FIFO). Cùng đẩy 1, 2, 3: stack ra 3, 2, 1; queue ra 1, 2, 3 (kết quả do code chạy ra). Trong Python, list làm stack (append/pop()), deque làm queue (popleft()) với hàng dài; list làm queue vẫn đúng thứ tự nhưng pop(0) dịch các phần tử còn lại: rút hết hàng 1.000 phần tử là 499.500 lần dịch, 100.000 phần tử là 4.999.950.000 lần dịch (mô hình đếm n(n-1)/2, không phải giây). deque truy cập ở giữa chậm hơn list. BFS dùng queue, DFS dùng stack tường minh; thứ tự DFS phụ thuộc cách đẩy. Chồng đĩa, hàng chờ, undo là ví dụ giả định. Nguồn A: S1 https://docs.python.org/3/tutorial/datastructures.html ; S2 https://docs.python.org/3/library/collections.html ; S6 https://algs4.cs.princeton.edu/41graph/

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "mô hình đếm, không phải giây", "với hàng dài", "ví dụ giả định". Không đưa số giây hay "nhanh hơn N lần".
- Nếu hỏi "vậy list làm queue là sai?": không. Vẫn ra đúng thứ tự; chỉ chậm khi hàng dài vì `pop(0)` dịch phần tử (S1, S3). Hàng 10 phần tử chỉ 45 lần dịch (mô hình).
- Nếu hỏi về `deque`: nói theo S1, S2 (~O(1) hai đầu, chậm dần ở giữa). Không nói deque là linked list, không nói chi tiết cài đặt nội bộ (video không đề cập).
- Nếu hỏi "phần mềm X có dùng stack/queue cho undo/hàng đợi không": video không khẳng định; đó là ví dụ giả định, không có nguồn cho sản phẩm cụ thể. Không suy đoán.
- Nếu hỏi về call stack, stack overflow, đệ quy sâu: ngoài phạm vi tập này (có tập riêng về đệ quy sau). Không trả lời chi tiết khi chưa có nguồn.
- Nếu hỏi DFS ra thứ tự khác: đúng, phụ thuộc cách đẩy hàng xóm vào stack (video đẩy ngược để B trước C).
- Nếu hỏi priority queue, heap, message queue: video không nói tới.
- Nếu có người kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Recursion có thể làm chương trình crash?"** (nội bộ: ALG-08; tên lấy từ `episodes/2026-075-alg08-recursion-co-the-lam-crash/brief.md`, chưa đối chiếu lại với `backlog/ke_hoach_210_video_cong_nghe.md` ở lượt này), dự kiến thứ 2 tuần sau theo lịch xoay vòng. Nối mạch từ "DFS dùng stack tường minh, hoặc đệ quy" sang đệ quy và giới hạn gọi hàm. Không hứa ngày phát hành trong caption; không nói trước nội dung chưa qua fact-check.
- Thứ tự đăng giữa các series do con người chọn; agent không tự chọn.

## Việc con người làm trước khi đăng

1. **Nghe checklist ở trên, ưu tiên hook ("queue"), nhịp 2 ("chồng", "lai-phô"), nhịp 7 và nhịp 8 ("queue", "đéc").** Nếu sai: sửa `pronunciation.tsv`, tạo lại nhịp, render lại, QA lại; sau đó đổi `ear?` thành `ok`.
2. **Chủ kênh quyết mục mở:** (a) cỡ chữ dưới docs/04 (phụ đề 40 px, nhãn ≥ 30 px, code ≈ 34 px); (b) độ lệch style `paper-popup` (24 fps, trang dọc, chữ 2D tự vẽ, thư viện sparse, đã liếc DEMO.md); (c) chú thích DFS chỉ ≈ 2,8 s (52,9–55,7 s); (d) hai nit: nhãn sát đáy thẻ ≈ 10 px (30–44 s), viền outro 168–912 vượt 180–900; (e) 24 fps trên nền tảng thật, xem preview ba app, chú ý banding.
3. **Chọn bìa:** đề xuất giữ `exports/poster.jpg` (t = 4,0 s) vì đã có tiêu đề, code và hai kết quả; xem crop từng nền tảng. Agent không đổi file.
4. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không có "lần dịch" thiếu "mô hình đếm, không phải giây", không có "list/deque" thiếu "với hàng dài", không có "undo/hàng chờ/chồng đĩa" thiếu "ví dụ giả định", không có "luôn", số giây, "deque là linked list", sản phẩm thật.
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
6. Mở lại S1, S2, S3, S6 trước khi dán (publisher-prep chưa kiểm link); ghi nhớ docs đọc bản 3.15, code chạy 3.9.6 (m3).
7. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27).
8. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–4 xong.** Agent không publish.
