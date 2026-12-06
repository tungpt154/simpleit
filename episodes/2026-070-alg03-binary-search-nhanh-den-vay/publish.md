# Publish — 2026-070-alg03-binary-search-nhanh-den-vay

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng đầu (script v1, 2026-12-06): passed, 0 blocker, 0 major, 3 minor (m1–m3, đã áp vào script/VO), 3 nit. Delta chữ trên hình (N1–N13, D1–D10): passed, 0 minor, 3 nit (n4–n6, không bắt buộc). Delta chỉ kiểm bằng mã dựng, `timeline.json` và `words.json`, chưa soi frame mp4 (phần đó do QA làm).
- QA: **passed** theo `status.yaml`, dựa trên **Lần 1** (bản Lemo `spreadsheet`, `qa.md`, 2026-12-06): passed kèm ghi chú, 0 blocker, 0 major, minor và nit còn mở (xem dưới). Chưa có QA lần 2. Không có minor nào đã được sửa sau QA.
- `stage` trong `status.yaml` hiện là `production` và **không đổi sang `publish-ready`**. Chỉ chuyển khi con người đã nghe hết danh sách dưới đây và xem các minor còn mở. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` (9 nhịp + outro, `gap` 0,3 s, tổng lời đọc 71,16 s) và `qa.md` Lần 1. Cột thời gian "planned" trong script là ước lượng, không dùng.
- Caption/mô tả dưới đây chỉ dùng lại câu chữ và số của script v1 (đã áp m1–m3) và của hình đã qua fact-check, không thêm khẳng định mới. Dù vậy chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài**. Nên cho fact-checker đọc nhanh mục TikTok/YouTube/Facebook trước khi đăng.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được; các điểm dưới đây lấy từ ASR (Whisper medium) trên audio của mp4 export (`qa.md` Lần 1), mốc theo `vo.json`. `pronunciation.tsv` của tập có 8 mục đọc đặc biệt đều ghi `ear?` (chưa ai nghe): O(log n), O(n), n, low, high, bisect, Python, list, module; các số ghi `ok`. Nghe liền toàn bộ lời đọc (0,00–71,16 s; phần đuôi hình tới 72,29 s có nhãn TTS), rồi xem lại một lượt tắt tiếng.

- [ ] **"bisect" (nhịp 8, 56,50–60,90 s) — ưu tiên.** ASR nghe ra "BX" ở 57,6–58,0 s (chỉ 0,36 s), có thể là đọc nuốt âm. Nghe có ra "bai-sếch/bi-sếch" rõ không, kèm "mô-đun". Nếu nuốt âm thì thêm cách đọc vào `pronunciation.tsv` rồi tạo lại nhịp 8 (qa.md khuyến nghị 1); QA nâng thành major nếu nghe sai.
- [ ] **"chèn" (nhịp 8, ≈ 59,2–59,6 s).** ASR nghe "trèn". Nghe phụ âm đầu.
- [ ] **"ô của lốc en" (nhịp 6, 36,30–47,10 s; mục tiêu 44,8–45,3 s).** ASR nghe "LOKN / LOC N" (cả `words.json`). Nghe "lốc" và "en" có tách rõ hay dính thành một âm. Ngoài ra nghe "ô của en" ở ≈ 46,3 s và chữ "n" đọc "en" ở 38–47 s.
- [ ] **"giữa" (nhịp 7, 47,40–56,20 s; mục tiêu 51,3–51,5 s).** ASR nghe "dẫn" ("phần tử giữa ngay"). Nghĩa câu phụ thuộc từ này. Nghe cả "list" (không đọc "lít") và "Python".
- [ ] **"low" và "high" (nhịp 5, 26,24–36,00 s).** Đổi từ lo/hi ngày 2026-12-06; `tts_text` viết "low … high", TTS đọc tiếng Anh. ASR trước nghe "high" ra "hay/hy" (≈ /hai/). Chưa QA lại sau đổi; cần người nghe, nhất là câu cuối nhịp 5.
- [ ] **"vượt".** Ở nhịp 5 ("low vượt high nghĩa là không có", cuối nhịp, trước 36,00 s; ASR nghe "Lô vượt Hy", `asr_diffs` ghi "vừa thi") và ở nhịp 6 ("phải hai mươi lần mới vượt một triệu", ô 20 sáng ở 41,50 s). Phải nghe ra "vượt", không thành "vừa", "được".
- [ ] **Khoảng lặng thiết kế 47,10–47,40 s** (giữa nhịp 6 và 7) **và 60,90–61,20 s** (giữa nhịp 8 và 9). silencedetect đúng hai khoảng này. Nghe có ngắt tự nhiên không. Hình quanh hai mốc: hop cuộn ≈ 0,46 s, xem ở mục minor bên dưới.
- [ ] **Nhịp 1, 0,00–6,16 s.** "một triệu" và "hai mươi" (câu "Chia đôi, tối đa hai mươi lần") nghe rõ, đúng thứ tự "tối đa" ở cả hai vế.
- [ ] **Nhịp 2–4 (âm đầu).** ASR nghe "Hử" ("Thử", ≈ 10,92 s), "Bỗi" ("Mỗi", ≈ 20,26 s), "cân" ("cần"). Nghe thanh điệu và phụ âm đầu; "mười sáu", "ba mươi tám", "mười ba", "bốn" nghe đúng.
- [ ] **Nhịp 9 và outro, 61,20–71,16 s.** "tối đa hai mươi lần" và đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!" (68,36–71,16 s), không có tiếng thừa. Từ 71,16 s tới 72,29 s là đuôi hình có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Nhạc không lấn lời** (qa.md không nghe được).

### Minor và nit của qa.md cần người xem bằng mắt (không chặn, đều còn mở)

- [ ] **Khung gần trống sau hop cuộn:** ≈ 0,5–0,75 s ở 6,0–6,9 · 47,4–47,9 · 61,5–62,0 s. Ở 61,2–62,0 s phụ đề "Tóm lại" đã chạy khi hình chưa có gì (qa.md khuyến nghị 4: đưa ô "Đã sắp xếp" lên sớm 0,3 s). Xem trên app thật rồi quyết.
- [ ] **25,6 s:** cặp chip "chia đôi: 4 lần" / "tuần tự: 13 lần", lúc mới có chip trái thì cụm không đối xứng quanh x=540 (đủ cặp thì đối xứng). Khung chọn ô hero (gạch vàng) của ô "1" đè mép ô "2" (nit).
- [ ] **44,5–47,1 s:** thẻ `O(n)` / `O(log n)` chỉ hiện ≈ 1,1 s (BUILD-NOTES: chưa chạy `readcheck`); qa.md đề nghị ≥ 1,5 s nếu còn chỗ. Xem có đủ thời gian đọc không.
- [ ] **Cỡ chữ dưới docs/04 (mục mở chờ chủ kênh):** tiêu đề 56 px, phụ đề 40 px, code 34 px, nhãn ≥ 30 px, số trong ô đếm/dải mini 24 px (dải `2 5 8…` ở 61 s). Trên điện thoại các chữ chính vẫn đọc được theo qa.md; số trong dải mini không phải chữ cần đọc theo lời. Chủ kênh quyết chấp nhận hay sửa.
- [ ] **Nit:** 22,0 s chuỗi `16 → 8 → 4` đang gõ nên lệch trái 26 px (đủ chuỗi thì tâm 540), outro 70,3 s tương tự; 56,0 s zoom ×1,06 làm viền hộp SourceTag/"find bỏ sót" ra x 165–915 (chữ vẫn trong vùng); 68,4–72,3 s chữ outro lệch lên ≈ 25 px trong hộp; `check_layout` ghi 1 chỗ sát (`tk3a | tk3b`, hở 12 px, 66,85–68,15 s, không chạm).
- [ ] **Preview trên app thật:** 24 fps sau khi nền tảng mã hoá lại; UI nền tảng so với thanh trạng thái/thẻ sheet ở y ≥ 1800 và phụ đề đáy y 1336–1436.

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó (`render.py`, nhịp độc lập), chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-03, tập 3/30 của series ALG. Pillar ALG (Thuật toán & Lập trình), format explainer, level beginner. Khái niệm: binary search (trong video gọi "chia đôi") nhanh vì mỗi lần so sánh với phần tử giữa của danh sách đã sắp xếp bỏ ít nhất khoảng một nửa phần còn lại, nên số lần so sánh tối đa tăng theo ⌊log₂ n⌋ + 1 (1 triệu phần tử: tối đa 20; tìm lần lượt: tối đa 1 triệu). Điều kiện: đã sắp xếp và truy cập phần tử giữa theo chỉ số nhanh. Số lần so sánh do code Python đếm (E1), không đo giây. Không có nhịp 8b (lỗi tràn số của Bloch): **không** đưa Java/overflow vào caption.
- **File:** `exports/alg03-binary-search-nhanh-den-vay.vi.mp4`. Theo qa.md Lần 1: 1080×1920, 24/1 fps CFR (1735 khung), H.264 High yuv420p, tv, bt709, AAC 48 kHz stereo, **72,292 s**, −14,1 LUFS, LRA 1,5 LU, true peak −1,8 dBTP. Chưa tính md5 và chưa đo lại độc lập sau QA (publisher-prep không có shell ở lượt này).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng. 24 fps là cố định của style Lemo (docs/04 cho phép theo qa.md).
- **SRT:** `exports/subtitles_vi.srt`, 30 cụm (≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s), có cả câu outro. Phụ đề đã burn vào hình. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local. Giấy phép dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font (Inter, IBM Plex Mono, Noto Sans Math, OFL), nhạc (VCSL/VSCO CC0), foley tự tạo: `assets/LICENSES.md`.
- **Ảnh bìa — đề xuất, chưa đổi file.** `exports/poster.jpg` hiện là khung **bảng** (đủ 4 hàng, `O(log n)`/`O(n)`, "theo công thức"), không có tiêu đề hay câu hỏi của video nên đứng riêng thiếu ngữ cảnh (qa.md, minor). QA đề nghị dùng **khung 0 s** (tiêu đề "Vì sao Binary Search nhanh đến vậy?", nhãn n, hai thẻ "tối đa 1.000.000" và "tối đa 20", code `find`), vì khung đầu đã hiện đủ thông tin. Khung này có phụ đề đã burn, nên xem crop từng nền tảng (phụ đề đáy y 1336–1436, UI phải/dưới) trước khi dùng. Ghi chú lệch: qa.md ghi poster hiện lấy ở **44 s**, yêu cầu của người điều phối nhắc khung bảng ở **46,6 s**; cần đối chiếu lại mốc thực của `poster.jpg` trước khi báo cáo cho chủ kênh. Không tự cắt/xuất poster mới ở bước này; chủ kênh chọn, rồi xuất khung (hoặc dùng công cụ chọn bìa của nền tảng).
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI vì giọng TTS thuộc diện "realistic-sounding audio". TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), ALG đăng vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định". Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S2)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập. Bộ thẻ dùng: `#binarysearch #thuattoan #laptrinh #hoclaptrinh #python`, YouTube thêm `#Shorts`.
- **Số và tên:** viết số bằng chữ số, khớp phụ đề (1 triệu, 20, 16, 38, 13, 4). Không thêm benchmark, số giây, phiên bản Python/Java, hay tên module ngoài `bisect` như trong video. **Mọi chỗ nhắc "20 lần" phải đi kèm "tối đa"**, và "1 triệu lần" của tìm lần lượt cũng là "tối đa".
- **Không dùng mã tập ALG-03 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo fact-check.md, S1–S4 đã được mở lại ngày 2026-12-06; S5 và S6 không mở lại (chỉ dùng cho "Python không bị" và "list Python là mảng"). Người đăng mở lại link trước khi dán. S3 (docs Python, đường dẫn `/3/`) luôn trỏ phiên bản hiện hành (đọc ở 3.15.2; code chạy trên 3.9.6); S4 là nhánh master nên nội dung có thể đổi.

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S2 | A | Sedgewick & Wayne, *Algorithms* 4th ed., mục 3.1 (Princeton) — https://algs4.cs.princeton.edu/31elementary/ | Proposition B: "no more than lg N + 1 compares"; phương pháp so với phần tử giữa; mảng phải được giữ theo thứ tự | **Có (bắt buộc, hạng A chính)** |
| S3 | A | Python docs, `bisect` — https://docs.python.org/3/library/bisect.html | `bisect_left` trả vị trí chèn; mẫu kiểm `i != len(a) and a[i] == x` | Có (TikTok/Facebook nếu còn chỗ, YouTube) |
| S4 | A | OpenJDK `Arrays.java` — https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/Arrays.java | Trích trên hình: "If it is not sorted, the results are undefined." | Chỉ mô tả YouTube/comment ghim |
| S6 | A | MIT 6.006 (Spring 2020) Lecture 2 — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf | "mảng hay list Python": mảng `get_at(i)` O(1), "Python list is a dynamic array". Notes không nhắc binary search | Không đưa vào caption (fact-check chưa mở lại); chỉ để comment khi có người hỏi |
| E1 | A (tự chạy) | `research/code/onscreen_alg03.py` + `output.txt` (Python 3.9.6) | Mọi số: 16 phần tử tìm 38 (4 lần so với 13 lần), bảng 5/10/20, n = 1.000.000 quét mọi x, mảng chưa sắp xếp bỏ sót 8 và 14, `bisect_left(a16, 38) = 12`; không có URL | Chỉ nhắc "do code Python đếm" |

S1 (Bloch, Google Research Blog) và S5 (CPython `bisect.py`) **không dùng trong video** (nhịp 8b đã bỏ), nên không đưa vào caption. CLRS/Knuth không mở được toàn văn nên không trích.

### Bám fact-check

- **"Tối đa" luôn đi kèm.** Hook của video là "tìm lần lượt, tối đa 1 triệu lần so sánh; chia đôi, tối đa 20 lần". Không viết "chỉ 20 lần", "20 bước" hay "20 lần so sánh" thiếu "tối đa". Ví dụ cụ thể 16 số tìm 38 là "4 lần" (chia đôi) và "13 lần" (tuần tự), đó là trường hợp cụ thể, **không phải tối đa**; không để câu "4 lần" trôi thành "binary search chỉ cần 4 lần".
- **Định nghĩa "lần so sánh":** đọc một phần tử a[i] rồi đối chiếu với số cần tìm = 1 lần, cho cả hai cách. Luôn nói "số lần so sánh", không nói "số giây", "thời gian chạy", "nhanh gấp N lần" (không có tỉ lệ giây; script đã bỏ tỉ lệ "50.000 lần").
- **"Bỏ ít nhất khoảng một nửa"**, hoặc "co lại còn nhiều nhất một nửa". **Không viết "đúng một nửa"** (hình 16 → 8 → 4 → 1, bước cuối 4 → 1). Tránh "loại bỏ một nửa" không kèm "khoảng/ít nhất" ở mô tả dài (brief dùng cách nói đó nhưng m1 đã siết).
- **"Cứ gấp đôi danh sách, số lần so sánh tối đa chỉ tăng thêm 1"** là nói về giá trị tối đa theo công thức ⌊log₂ n⌋ + 1, không nói mọi lần tìm đều tăng.
- **Dòng 1.000.000.000 → 30 chỉ "theo công thức"** (E1 không quét). Nếu nêu thì ghi nhãn đó. Bảng 16 → 5 · 1.000 → 10 · 1.000.000 → 20 là số do code đếm hoặc đối chiếu bằng assert.
- **O(log n) và O(n):** chỉ nhắc, không giải thích lại. **Không gán "O(log n)" cho docs Python** của `bisect` (S3 không ghi). Không nói "bisect dùng binary search" như trích từ S3.
- **Điều kiện:** đã sắp xếp + truy cập phần tử giữa nhanh ("mảng hay list Python"). **Không viết kết luận về linked list** ("chia đôi mất lợi thế trên linked list" là suy luận, không có trong video; để ALG-04). Không viết "luôn sai" khi chưa sắp xếp: chỉ nói "kết quả sai chứ không chỉ chậm" và ví dụ cụ thể (8 và 14 bị bỏ sót).
- **`bisect`:** "trả vị trí chèn, không phải có hay không". Không nói "trả -1", không nêu tham số `key` (3.10+), không đưa `bisect_left` vào code caption như code chạy được.
- **Không nêu:** Java/tràn số/Bloch (nhịp 8b không có), bug ID, chi phí sắp xếp trước (ASSUMPTION, chưa nguồn), "10% lập trình viên viết đúng", số giây, benchmark, sản phẩm thương mại dùng binary search.
- Script không có OPINION hay EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Tìm một số trong 1 triệu số đã sắp xếp: tìm lần lượt cần tối đa 1 triệu lần so sánh, chia đôi (binary search) chỉ cần tối đa 20 lần. Vì sao? Vì danh sách đã sắp xếp, mỗi lần so sánh với phần tử giữa cho phép bỏ ít nhất khoảng một nửa phần còn lại. (Số lần so sánh do code Python đếm, không phải số giây.)

Điều kiện: danh sách phải sắp xếp và truy cập được phần tử giữa ngay, như mảng hay list Python. Nếu chưa sắp xếp, kết quả sai chứ không chỉ chậm.

Nguồn hạng A: Sedgewick & Wayne, Algorithms 4th ed., mục 3.1 https://algs4.cs.princeton.edu/31elementary/

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#binarysearch #thuattoan #laptrinh #hoclaptrinh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao Binary Search nhanh đến vậy?**

Biến thể (< 100 ký tự):
- **Tìm trong 1 triệu số đã sắp xếp: tối đa 20 lần so sánh, vì sao?**
- **Binary Search: 1 triệu phần tử, tối đa 20 lần so sánh**

Mô tả vi:

```text
Tìm một số trong 1 triệu số đã sắp xếp: tìm lần lượt cần tối đa 1 triệu lần so sánh, chia đôi (binary search) chỉ cần tối đa 20 lần. Số lần so sánh do code Python đếm, không phải số giây. Một lần so sánh là đọc một phần tử rồi đối chiếu với số cần tìm, cho cả hai cách.

Vì sao? Ví dụ 16 số đã sắp xếp, tìm 38. Phần tử ở giữa nhỏ hơn 38, và vì đã sắp xếp nên mọi phần tử bên trái nó cũng nhỏ hơn, nên bỏ cả nửa đó. Mỗi lần so sánh, khoảng cần xét co lại còn nhiều nhất một nửa: 16 → 8 → 4 → 1. Chia đôi thấy 38 sau 4 lần so sánh, tìm lần lượt mất 13 lần (đây là trường hợp cụ thể, không phải mức tối đa).

Hai chỉ số low và high giữ một điều: nếu số cần tìm có trong mảng thì nó nằm trong khoảng từ low đến high. Phần tử giữa nhỏ hơn thì dời low lên, lớn hơn thì kéo high xuống, low vượt high nghĩa là không có.

Cứ gấp đôi danh sách, số lần so sánh tối đa chỉ tăng thêm 1, theo công thức ⌊log₂ n⌋ + 1: n = 16 tối đa 5, n = 1.000 tối đa 10, n = 1.000.000 tối đa 20 (n = 1.000.000.000 tối đa 30, theo công thức). Đó là O(log n); tìm lần lượt là O(n).

Điều kiện: danh sách phải sắp xếp, và phải truy cập được phần tử giữa ngay, như mảng hay list Python. Nếu chưa sắp xếp, kết quả sai chứ không chỉ chậm (trong ví dụ của video, hàm bỏ sót 8 và 14 dù hai số này có trong mảng).

Python có sẵn module bisect, nhưng nó trả vị trí chèn, không phải có hay không.

Tóm lại: dữ liệu đã sắp xếp, mỗi lần so sánh bỏ ít nhất khoảng một nửa, nên 1 triệu phần tử chỉ cần tối đa 20 lần so sánh.

Nguồn:
S2 — Sedgewick & Wayne, Algorithms 4th ed., mục 3.1 (Princeton): https://algs4.cs.princeton.edu/31elementary/
S3 — Python docs, bisect: https://docs.python.org/3/library/bisect.html
S4 — OpenJDK, Arrays.java (binarySearch: "If it is not sorted, the results are undefined."): https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/Arrays.java

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#binarysearch #thuattoan #laptrinh #hoclaptrinh #python #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Tìm một số trong 1 triệu số đã sắp xếp: tìm lần lượt cần tối đa 1 triệu lần so sánh, chia đôi (binary search) chỉ cần tối đa 20 lần. Vì danh sách đã sắp xếp, mỗi lần so sánh với phần tử giữa bỏ ít nhất khoảng một nửa phần còn lại. Đó là O(log n); tìm lần lượt là O(n). (Đếm số lần so sánh bằng code Python, không đo giây.)

Điều kiện: phải sắp xếp, và truy cập được phần tử giữa ngay, như mảng hay list Python. Nếu chưa sắp xếp, kết quả sai chứ không chỉ chậm.

Nguồn hạng A: https://algs4.cs.princeton.edu/31elementary/
Đọc thêm: https://docs.python.org/3/library/bisect.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#binarysearch #thuattoan #laptrinh #hoclaptrinh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khi cần tìm trong dữ liệu đã sắp xếp, bạn thường tự viết vòng lặp low/high hay gọi bisect có sẵn? Vì sao?**

Nội dung ghim:

> Tóm tắt: với 1 triệu số đã sắp xếp, tìm lần lượt cần tối đa 1 triệu lần so sánh, chia đôi cần tối đa 20 lần (số lần so sánh do code Python đếm, không phải số giây). Mỗi lần so sánh với phần tử giữa bỏ ít nhất khoảng một nửa danh sách, nên cứ gấp đôi danh sách thì số lần so sánh tối đa chỉ tăng thêm 1. Điều kiện: đã sắp xếp và truy cập phần tử giữa ngay (mảng, list Python); nếu chưa sắp xếp thì kết quả sai. Python có bisect, trả vị trí chèn chứ không trả có hay không. Nguồn A: S2 https://algs4.cs.princeton.edu/31elementary/ ; S3 https://docs.python.org/3/library/bisect.html ; S4 https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/Arrays.java

Khi trả lời comment:
- Luôn giữ "tối đa" khi nói 20 hoặc 1 triệu. Ví dụ "4 lần" và "13 lần" chỉ là trường hợp tìm 38 trong 16 số, không phải mức tối đa.
- Nếu hỏi "vì sao gấp đôi chỉ thêm 1": số lần so sánh tối đa theo công thức ⌊log₂ n⌋ + 1 (S2, đã đối chiếu bằng đếm). Trực giác: gấp đôi từ 1, phải 20 lần mới vượt 1 triệu (2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576). Đây là trực giác, công thức nằm ở S2.
- Nếu hỏi về linked list: video không nói tới. Chỉ nói được điều có nguồn (S6): mảng truy cập theo chỉ số O(1), linked list O(n); chi tiết để tập về Array và Linked List. Không khẳng định thêm.
- Nếu hỏi về lỗi tràn số ở `mid = (lo + hi) / 2` (Java, Bloch 2006): video không nói tới. Có thể dẫn bài của Bloch (S1, https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/) và nói lỗi ở cách viết dòng tính điểm giữa với int 32 bit; Python int không tràn như int 32 bit (kết quả chạy thử E1, không phải câu của tài liệu Python). Không nêu bug ID, ngày hay phiên bản JDK sửa.
- Nếu hỏi về chi phí sắp xếp trước, lower/upper bound, tìm trên đáp án, cây tìm kiếm nhị phân: video không nói tới (chi phí sắp xếp chưa có nguồn, không khẳng định); trả lời "để dành cho tập sau".
- Nếu hỏi O(log n) của `bisect`: docs Python (S3) không ghi O(log n) cho `bisect_left`; không trích như thể tài liệu nói vậy.
- Nếu hỏi "nhanh hơn bao nhiêu giây": video đếm số lần so sánh, không đo giây; không đưa số giây.
- Nếu có người kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng series ALG:** **"Array và Linked List: chọn sai sẽ thế nào?"** (nội bộ: ALG-04), dự kiến thứ 2 tuần sau theo lịch xoay vòng. Nối mạch từ điều kiện "truy cập phần tử giữa nhanh" ở tập này. Không hứa ngày phát hành trong caption.
- **Video kế tiếp trong vòng §9** sau một video ALG (thứ 2) là SYS ngày thứ 3. Theo kế hoạch gốc, SYS-02 **"Monolith có thực sự lỗi thời?"**; lưu ý repo hiện có `2026-069-sys21-thiet-ke-url-shortener` (SYS-21) đã làm trước. Thứ tự đăng do con người chọn, agent không tự chọn.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: "bisect" (nghe ra "BX", 57,6–58,0 s), "ô của lốc en" (44,8–45,3 s), "giữa" (51,3–51,5 s), "chèn" (59,2–59,6 s), "low/high" và "vượt" (nhịp 5, 26,24–36,00 s; nhịp 6, ≈ 41,5 s), hai khoảng lặng 47,10–47,40 s và 60,90–61,20 s. Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Xem bằng mắt các minor mở của qa.md Lần 1: khung gần trống sau hop (6,0–6,9 · 47,4–47,9 · 61,5–62,0 s), chip 25,6 s, thẻ `O(n)`/`O(log n)` hiện ngắn (44,5–47,1 s). Quyết có sửa (khuyến nghị 1–4 của qa.md) hay chấp nhận.
3. **Chủ kênh quyết mục mở cỡ chữ dưới docs/04** (phụ đề 40, code 34, nhãn ≥ 30, số ô/dải 24 px).
4. **Chọn bìa:** đề xuất khung 0 s thay cho khung bảng hiện tại (poster hiện thiếu tiêu đề); xem crop từng nền tảng; đối chiếu lại mốc thật của poster hiện tại (44 s theo qa.md hay 46,6 s). Agent không đổi file.
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng. Đối chiếu với mục "Bám fact-check": không có "20 lần" thiếu "tối đa", "đúng một nửa", "luôn sai", kết luận về linked list, "O(log n) theo docs Python", số giây.
6. Xem preview trên ba app (24 fps, UI nền tảng so với thẻ sheet đáy và phụ đề).
7. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S2 trên mỗi caption.
8. Mở lại S2, S3 (và S4 nếu dùng) trước khi dán; publisher-prep chưa kiểm link.
9. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận ngày 2026-11-27).
10. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–5 xong.** Agent không publish.
