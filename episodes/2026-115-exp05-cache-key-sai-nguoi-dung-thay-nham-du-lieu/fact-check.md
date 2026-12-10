# Fact-check — 2026-115-exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-09
- **Kết quả:** passed

Nguồn đã tự mở lại: RFC 9111 (.txt, §2, §4.1, §5.2.2.4/.5/.7), RFC 9110 §12.5.5, MDN HTTP caching. Code chạy lại bằng Python 3.9.6.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Alice mở /profile, Bob mở sau và thấy tên/email Alice | VO h1 | ASSUMPTION (gắn cờ "giả định" ngay câu đầu) | S8 | verified (là mô phỏng; mô phỏng chỉ in tên, email lấy từ dữ liệu giả) | — | — |
| 2 | 4 lần gọi, 2 lần sai, cả hai là của Bob | VO/on-screen h2 | FACT | S8 | verified (output.txt khớp) | — | — |
| 3 | Key chỉ có path nên Alice và Bob cùng key, cùng mục cache; 1 mục, 1 lần đọc DB | VO h3 | FACT | S8 | verified | — | — |
| 4 | Key tối thiểu gồm method + URL | VO/on-screen h4 | FACT | S1 | verified (RFC 9111 §2: "at a minimum, the request method and target URI") | minor | Script ghi "cache dùng chung"; RFC nói cho mọi cache. Chấp nhận được, nên nói "cache HTTP". |
| 5 | Vary mở rộng key; Vary: Accept-Language chỉ tách theo ngôn ngữ, hai người cùng ngôn ngữ chung mục | VO h4 | FACT | S2, S5, S8 | verified (RFC 9111 §4.1; ca B output: Bob vi nhận trang Alice) | — | — |
| 6 | private cấm cache dùng chung lưu, trình duyệt của người dùng vẫn có thể lưu | VO h5 | FACT | S3 | verified (§5.2.2.7: shared MUST NOT store, private MAY store) | — | — |
| 7 | no-cache không có nghĩa không cache, chỉ buộc kiểm tra lại với máy chủ trước khi dùng | VO h5 | FACT | S3 | verified (§5.2.2.4: không dùng nếu chưa validate) | — | — |
| 8 | no-store cấm lưu, nhưng RFC nói không đủ để bảo đảm riêng tư | VO h5 | FACT | S3 | verified (§5.2.2.5: "not a reliable or sufficient mechanism for ensuring privacy") | — | — |
| 9 | Sửa key (path, user_id): 2 mục, 2 lần đọc DB, 0 lần sai; cái giá là trúng cache ít hơn | VO h6 | FACT | S8 | verified (số khớp; "ít hơn" đúng trong mô phỏng và theo logic key) | — | — |
| 10 | Key phải gồm mọi đầu vào làm đổi kết quả (user id, ngôn ngữ, quyền) | VO h6 | FACT (nguyên tắc suy ra từ định nghĩa) | — | partially (không nguồn riêng, đã ghi rõ trong ghi chú; hợp lý) | — | Giữ; không gắn RFC. |
| 11 | Đừng đưa nội dung riêng vào cache dùng chung; chỉ cache phần chung | VO h7 | OPINION | — | verified về nhãn (VO có "theo quan điểm của mình") | — | — |
| 12 | MDN khuyên dùng private cho nội dung cá nhân hoá | VO h7 | FACT | S6 | verified (MDN: "you must specify a private directive"; "Do not share with others") | — | — |
| 13 | Kiểm thử 2 người dùng, cùng URL, cả khi cache ấm; nghi ngờ lộ thì xoá cache, rà key và header | VO h8 | OPINION | — | verified về nội dung; nhãn VO chưa rõ | minor | Thêm cụm "mình khuyên"/"theo kinh nghiệm" trong VO (on-screen mới có "khuyến nghị" ở dòng 2). |
| 14 | Ước lượng 75–82 s, ~263 từ | metadata | ước lượng | — | không phải khẳng định nội dung | — | Đo lại bằng TTS như đã ghi. |

Không có số liệu ngoài mô phỏng, không CVE, không tên công ty/sản phẩm thật, không "từng xảy ra ở...".

## Code
- File: `research/code/cache_key_demo.py` · Môi trường: Python 3.9.6, chỉ thư viện chuẩn · Kết quả chạy lại: diff với `output.txt` giống hệt (SAME) · Khớp lời nói: có (1/1/2 sai; 2/2/0; ca A/B/C khớp ghi chú).
- Đơn giản hoá: phần 2 là mô hình tối giản của shared cache, không phải CDN thật; script đã nói rõ, không nhắc CDN cụ thể. Không biến thành sai.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 là tình huống giả định, cờ nằm ngay câu đầu, được mô phỏng chứng minh (2/4 lần sai). Tiêu đề không khẳng định sự cố thật.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (Alice, Bob, example.com là dữ liệu giả).
- [x] Ẩn danh: không có EXPERIENCE; không công ty/khách hàng/ngày thật.
- [x] Bảo mật: mức phòng thủ, có phần khắc phục (key đúng, private, tách phần cá nhân, xoá cache); không exploit, không hướng dẫn dò cache người khác; không CVE.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 2 (#4 cách gọi "cache dùng chung"; #13 nhãn OPINION trong VO hàng 8)

## Cập nhật sau gate (2026-12-09)
Áp dụng hai đề xuất minor M1 (hàng 4: "cache dùng chung" → "cache HTTP") và M2 (hàng 8: thêm cụm "mình khuyên"). Chỉ đổi từ, không thêm khẳng định.

## Ghi chú production (2026-12-09, motion-producer)
- Lời đọc đo thật (Hải Đăng, `--outro --verify 3`): lời đọc kết thúc 73,52 s, outro 76,12–78,92 s, tổng 78,92 s (mục tiêu ≤ 82 / ≤ 88 s). **Không cắt chữ nào** của VO; không phải xoá/rút ngắn.
- Chỉ đổi định dạng `script.vi.md`: ô số thứ tự hàng outro `9` thành `outro` để `render.py` không đọc nhầm hàng ghi chú outro thành một nhịp lời đọc. Nội dung không đổi.
- Chữ mới trên hình cần delta fact-check: xem bảng "Chữ trên màn hình" ở `storyboard.md` (các dòng Δ = MỚI: T02 tiêu đề tập, T10 thẻ nguồn `RFC 9111`, T20 hai nhãn vùng `dùng chung` / `cá nhân`). Chip `mô phỏng` riêng từng nhịp trong script được thay bằng chip cờ `Tình huống giả định / mô phỏng` hiện suốt phim.

## Delta chữ trên hình (2026-12-09, fact-checker độc lập)

Đã trích frame từ `exports/exp05-...vi.mp4` (t = 1, 5, 9, 17, 27, 33, 40, 43, 52, 57, 63, 70, 77 s), đối chiếu `storyboard.md`, `video/onscreen.json`, `research/code/output.txt`, RFC 9111.

| ID | Kiểm | Verdict | Mức |
|---|---|---|---|
| T02 | Frame 1 s: tiêu đề đúng chữ, ngắt 3 dòng ("Một cache key sai khiến / người dùng thấy / nhầm dữ liệu"). Không khẳng định sự cố thật; chip cờ ngay phía trên. | verified | minor: storyboard ghi "2 dòng", phim ngắt 3 dòng (chỉ là ngắt dòng, không đổi chữ) |
| T10 | Thẻ `RFC 9111` hiện ở nhịp 4 (cạnh `key tối thiểu = method + URL`, đúng §2; `Vary` đúng §4.1) và nhịp 5 (private §5.2.2.7, no-cache §5.2.2.4, no-store §5.2.2.5, đều thuộc RFC 9111). Không kèm số điều khoản nên không sai điều khoản. | verified | minor: ở nhịp 4 thẻ chỉ ghi RFC 9111; ví dụ `Accept-Language` thực ra từ RFC 9110 §12.5.5 (S5), còn RFC 9111 §4.1 nói về Vary nói chung. Chấp nhận được vì `Vary` mở rộng key do §4.1 quy định |
| T20 | Frame 63 s: nhãn `dùng chung` (ô gạch) và `cá nhân` (ô nét đứt đỏ) nằm dưới thẻ "Theo quan điểm của mình:". Là minh hoạ của OPINION, không thêm khẳng định. | verified | — |
| T01 | Chip `Tình huống giả định / mô phỏng` có ở mọi frame đã xem (1 → 77 s, gồm outro), căn x≈540. | verified | — |
| T03–T04 | Hook: `alice request /profile -> Alice`, `bob request /profile -> Alice`, `alice@example.com` khớp output.txt (dữ liệu giả). | verified | — |
| T05–T07, T14–T16 | `onscreen.json` khớp output.txt: 4 dòng log (OK/SAI/OK/SAI), `4 lần gọi: 2 lần SAI`, `1 mục cache`, `1 lần đọc DB`, `2 mục · 2 lần đọc DB · 0 lần sai`, code 2 lambda. Frame 52 s: `key = (path, user_id)`, `alice -> Alice OK`, `bob -> Bob OK`. | verified | — |
| T11–T13 | Frame 33/40/43 s: `private → cache dùng chung: không lưu`; `no-cache ≠ không cache (phải kiểm tra lại)`; `no-store → không lưu, nhưng không đủ để bảo đảm riêng tư`. Khớp S3. | verified | — |
| T18, T19 | Frame 57 s: chip "Theo quan điểm của mình:" có, OPINION được đánh dấu cả trên hình lẫn VO. | verified | — |
| T23 | Frame 77 s: `Giọng đọc tạo bằng TTS (AI)` + câu outro cố định. | verified | — |

Phụ đề: các cue đã xem khớp lời đọc (không thêm khẳng định). Layout các frame đã xem: không tràn, cụm chính căn giữa.

**Kết luận: passed.** Blocker 0 · Major 0 · Minor 2 (T02 ngắt dòng khác storyboard; T10 ở nhịp 4 thẻ chỉ ghi tên RFC). Không có chuỗi nào bắt buộc sửa. `gates.fact_check` giữ nguyên `passed`.

Gợi ý tuỳ chọn: cập nhật storyboard T02 thành "3 dòng".

## Sửa theo phản hồi người nghe 2026-12-09

Nguồn: chủ kênh nghe bản render. Đây là đổi chữ VO và chữ trên hình, không đổi nghĩa kỹ thuật. **Delta VO + chữ: cần fact-check lại** (gate không đổi trong `status.yaml`).

| # | Hàng | Cụm cũ | Cụm mới | Nghĩa | Nhãn / nguồn |
|---|------|--------|---------|-------|--------------|
| a | 8 (VO, script, phụ đề, storyboard T21, film.js) | "…cùng một URL, cả khi cache đã ấm." | "…cùng một URL, kể cả khi đã là warm cache." | không đổi: cache đã có sẵn dữ liệu | OPINION/khuyến nghị cùng hàng 8 như cũ; "warm cache" là thuật ngữ phổ biến, **không gán nguồn** |
| b | 8 (chữ trên hình T21) | `Test: 2 người dùng · cùng URL · cả khi cache đã ấm` | `Test: 2 người dùng · cùng URL · kể cả khi warm cache` | không đổi | như (a) |
| c | 4, 8 (chỉ cách đọc, không đổi chữ) | "URL" đọc liền (ASR nghe "ugl/UDL") | TTS đọc từng chữ cái tiếng Anh "U R L" (cột tts của `pronunciation.tsv`); chữ viết vẫn "URL" | không đổi | — |

Hàng 13 (bảng Khẳng định) đọc theo cụm mới: "cả khi cache ấm" = "kể cả khi đã là warm cache". Số liệu, nguồn S1–S8, code không đổi.

## Delta phản hồi người nghe (2026-12-09, fact-checker độc lập)

Kiểm: `script.vi.md` vs `assets/audio/vo.json` `text` (8/8 nhịp lời đọc khớp từng chữ; chỉ nhịp 8 khác bản trước), `exports/subtitles_vi.srt`, `video/film.js`, `storyboard.md` T21, frame t = 70/72/74/76/77/78 s.

| Hạng mục | Verdict | Mức |
|---|---|---|
| Nhịp 8 chữ mới "kể cả khi đã là warm cache": nghĩa không đổi, dùng đúng nghĩa (cache đã chứa sẵn dữ liệu). Là thuật ngữ phổ biến, nằm trong câu "mình khuyên" nhãn OPINION; không khẳng định có thể sai, không cần nguồn. | verified | — |
| Chữ trên hình T21 `Test: 2 người dùng · cùng URL · kể cả khi warm cache`: khớp script, storyboard, film.js; frame 74/76 s đúng, không tràn, căn giữa. Chip `khuyến nghị` có. | verified | — |
| Phụ đề SRT nhịp 8 "gọi lần lượt cùng một URL, / kể cả khi đã là warm cache." khớp VO. | verified | — |
| Nhịp 1-7: text trong vo.json = script, không đổi chữ. | verified | — |
| URL đọc "Ju Ar El": chỉ ảnh hưởng cách đọc, chữ viết vẫn URL. ASR nghe lại "url" (asr_diffs nhịp 4). Người nghe vẫn là phán quyết cuối. | verified (ear?) | minor |
| **Outro: `vo.json` nhịp 9 `tts_text` = "warm cache kênh và ấn thích…"; ASR nghe "whamcast kênh". Nguyên nhân: `pronunciation.tsv` có dòng hỏng, dòng `Follow` bị chèn nhầm nội dung dòng `warm cache` (`Follow<TAB>warm cache<TAB>warm cache<TAB>ear?...`), nên TTS đọc "Follow" thành "warm cache". Chữ phụ đề/hình vẫn "Follow kênh…" nên lệch tiếng/chữ, và câu outro cố định bị sai.** | **sai** | **major** |

**Kết luận: cần sửa (failed).** Blocker 0 · Major 1 · Minor 1. Đề xuất (không tự sửa): khôi phục dòng `Follow<TAB>Follow<TAB>ear?<TAB>outro cố định; nghe thử` trong `pronunciation.tsv`, tạo lại nhịp 9 (và mix/render lại), rồi kiểm lại bằng ASR/nghe: outro phải là "Follow kênh và ấn thích để không bỏ lỡ video mới!". Phần warm cache/URL: không cần sửa.

## Kiểm lại sau sự cố outro (2026-12-09, fact-checker độc lập)

Bối cảnh: delta trước đặt `failed` vì outro bị đọc "warm cache kênh…" (dòng `Follow` trong `pronunciation.tsv` bị dán chồng nội dung dòng `warm cache`). Agent sửa dừng giữa chừng nên kiểm lại toàn bộ chuỗi, không tin ghi chép.

| # | Hạng mục | Cách kiểm | Kết quả |
|---|---|---|---|
| 1 | `pronunciation.tsv` | Đọc từng dòng (32 dòng, 4 cột TSV) | Sạch. Dòng 30 `warm cache` và dòng 31 `Follow<TAB>Follow<TAB>ear?<TAB>outro cố định; nghe thử` đúng; không còn chồng nội dung, không dòng cụt. |
| 2 | `vo.json` vs script/outro | So `text` 9 nhịp với `script.vi.md` (bảng VO) và `series/dinh-sinh/outro.vi.txt`; xem `tts_text` | Nhịp 1-8 `text` khớp script từng chữ; `tts_text` chỉ khác ở số -> chữ, tên (alice/bob), `/profile` -> profile, URL -> "Ju Ar El" (đúng theo tsv). Nhịp 9: `text` = `tts_text` = "Follow kênh và ấn thích để không bỏ lỡ video mới!" = outro.vi.txt. |
| 3 | Mốc thời gian | mtime: beat_09.wav 17:06:40 = vo.json = vo.vi.wav 17:06:40; mix.wav 17:07:12; cues/srt 17:07:15; mp4 17:07:56 | mp4 dựng SAU khi sửa nhịp outro. (beat_01-08 cũ hơn, 16:49-16:56, không đổi nội dung.) |
| 4 | ASR (faster-whisper medium, vi) trên audio của mp4 | Chạy trên toàn bộ track mp4 và riêng beat_09.wav | mp4 [76.3-79.7 s]: "Follow kênh và ấn thích để không bỏ lỡ video mới." beat_09.wav: giống hệt. Không còn "warm cache kênh". Nhịp 4: "URL" (nghe ra đúng); nhịp 8 [66.7-76.3]: "…cùng một URL, kể cả khi đã là worm cache…" (ASR vi nghe warm ra worm, chấp nhận sơ bộ; người nghe là phán quyết cuối). |
| 5 | Phụ đề | `exports/subtitles_vi.srt` cuối: "Follow kênh và ấn thích / để không bỏ lỡ video mới!" | Khớp tiếng. Thời lượng mp4 80.1 s. |

Lỗi major của delta trước (outro đọc sai) **đã được khắc phục trong bản mp4 hiện tại**. Còn lại: minor ear? (Alice/Bob/URL/Vary/warm cache/Follow) cần người nghe xác nhận khi duyệt cuối, đã ghi sẵn trong tsv; không chặn gate.

**Kết luận: passed.** Blocker 0 · Major 0 · Minor 1 (nghe xác nhận các từ `ear?`).
