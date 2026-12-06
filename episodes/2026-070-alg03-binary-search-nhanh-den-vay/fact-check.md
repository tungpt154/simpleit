# Fact-check — 2026-070-alg03-binary-search-nhanh-den-vay

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 3 minor, 3 nit). Các minor nên sửa trước storyboard nhưng không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (Bloch, Google Research Blog), S2 (algs4 mục 3.1), S3 (docs.python.org bisect), S4 (OpenJDK `Arrays.java`, tải raw và grep). S5 (CPython `bisect.py`) và S6 (MIT 6.006 lec2) không mở lại: chỉ dùng cho "Python không bị" (đã đối chiếu bằng E1) và "list Python là mảng" (khẳng định phụ, S6 là bài giảng MIT cơ bản). Trích dẫn trong `research/sources.md` khớp nguyên văn với những gì đã mở lại.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Tìm một số trong một triệu số đã sắp xếp. Tìm lần lượt, tối đa một triệu lần so sánh. Chia đôi, tối đa 20 lần." | VO + on-screen nhịp 1 | FACT (hook) | S2 Prop. B, E1 | V | — | Tự chạy lại: n = 1.000.000, tuần tự tối đa 1.000.000 (x ở cuối hoặc không có), chia đôi tối đa 20 (quét mọi x kể cả không có). "Tối đa" có ở cả hai vế. Hook được nội dung chứng minh (nhịp 3–6). |
| 2 | "Một lần so sánh là đọc một phần tử rồi đối chiếu với số cần tìm, cho cả hai cách." / `bằng · nhỏ hơn · lớn hơn` | nhịp 2 | FACT (định nghĩa) | E1, S2 | V | nit (n1) | Định nghĩa nhất quán với code đếm của E1 và với Proposition B (compare 3 chiều). Xem n1 về hai `if` trong code. |
| 3 | 16 số `2 5 8 … 47`, tìm 38; bước 1 `lo=0 hi=15 mid=7 a[mid]=23 <` | nhịp 3 | FACT | E1 | V | — | Khớp từng dòng `output.txt`. |
| 4 | "Phần tử ở giữa nhỏ hơn 38. Vì đã sắp xếp, mọi phần tử bên trái nó cũng nhỏ hơn, nên bỏ cả nửa đó." | VO nhịp 3 | FACT (suy luận) | E1 mục A | V | nit (n2) | Logic từ định nghĩa sắp xếp. Chi tiết: "bên trái nó" không gồm mid, còn `lo = mid + 1` bỏ cả mid (8 phần tử = đúng một nửa của 16). Đúng cho n = 16; không chặn. |
| 5 | "Mỗi lần so sánh, khoảng cần xét co lại khoảng một nửa." đi kèm hình `16 → 8 → 4 → 1` | VO + on-screen nhịp 4 | FACT (đơn giản hoá) | S2 (mô tả phương pháp), E1 (`[16, 8, 4, 1]`) | **P** | **minor (m1)** | Bước 4 → 1 thu còn một phần tư, không phải "khoảng một nửa"; hình ngay sau câu nói tự mâu thuẫn với chữ. Chính xác là: mỗi lần so sánh bỏ ít nhất khoảng một nửa (còn lại nhiều nhất ⌊len/2⌋). Xem m1. |
| 6 | Bước 2–4: `lo=8 hi=15 mid=11 · 35 < 38`; `lo=12 hi=15 mid=13 · 41 > 38`; `lo=12 hi=12 mid=12 · 38 = 38 → thấy` | on-screen nhịp 4 | FACT | E1 | V | — | Khớp `output.txt`. |
| 7 | "Chỉ bốn lần là thấy. Tìm lần lượt mất 13 lần." / chip `chia đôi: 4 lần` · `tuần tự: 13 lần` | nhịp 4 | FACT | E1 (`c == 4`, `sc == 13`) | V | — | Là trường hợp cụ thể x = 38, không phải tối đa; VO không gọi là tối đa. |
| 8 | Hai chỉ số `lo`/`hi` giữ bất biến "x nếu có thì nằm trong a[lo..hi]"; mid nhỏ hơn thì dời lo, lớn hơn thì kéo hi; "Lo vượt hi nghĩa là không có." | nhịp 5 | FACT | S2 (phương pháp), S1 ("carefully consider the invariants"), E1 (code chạy, assert) | V | — | Bất biến đúng cho vòng `while lo <= hi` với khoảng đóng. Code trên hình = đúng chuỗi exec trong E1. |
| 9 | Code `find` 11 dòng, ASCII, ≤ 27 ký tự/dòng | on-screen nhịp 1, 5 | code | E1 | V | — | Tự chạy lại `onscreen_alg03.py` (`python3 -I`, 3.9.6): rc = 0, `ALL ASSERTS PASSED`, output **giống hệt** `output.txt` (diff rỗng). `exec` đúng SNIPPET; assert độ dài dòng đạt. |
| 10 | "Cứ gấp đôi danh sách, chỉ thêm một lần so sánh tối đa." | VO nhịp 6 | FACT (suy từ công thức) | S2 (⌊lg N⌋+1 là cận; E1 chứng thực bằng đếm) | V | — | Rủi ro người viết nêu (n lẻ): **không có vấn đề**. Với f(n) = ⌊log₂ n⌋ + 1 thì f(2n) = f(n) + 1 đúng với mọi n nguyên dương (tự kiểm n = 1…999.999: `n.bit_length()`). Cũng đúng khi n lẻ (n = 3 → 2, 6 → 3). Vì "gấp đôi" áp lên chính n nên không cần "n chẵn". Chú ý nhỏ: f chỉ là giá trị tối đa; còn số lần của một lần tìm cụ thể có thể không đổi khi n đổi. VO đã có "tối đa". |
| 11 | "Gấp đôi từ 1, phải 20 lần mới vượt một triệu, nên tối đa là 20." / `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576` | VO + on-screen nhịp 6 | FACT (trực giác) | E1 (`assert 2**19 < N < 2**20`) | V | — | Trực giác đúng: số lần gấp đôi nhỏ nhất k để 2^k > n chính là ⌊log₂ n⌋ + 1 (n = 16 → 5, n = 1000 → 10, n = 10^6 → 20). Dùng chữ "vượt" (strict) là đúng; nếu đổi thành "đạt" thì sai với n = 16. **Cảnh báo cho storyboard/lời đọc:** giữ "vượt", đừng đổi "đạt/bằng". Đây là trực giác chứ không phải chứng minh; công thức chính là S2 (script đã khai). |
| 12 | Bảng tối đa: `16: 16 · 5`, `1.000: 1.000 · 10`, `1.000.000: 1.000.000 · 20`, `10^9: 10^9 · 30 (theo công thức)` | on-screen nhịp 6 | FACT | E1 mục C, S2 | V | — | 16, 1000, 10^6 do code đếm/assert; 10^9 → 30 đúng (2^29 = 536.870.912 < 10^9 < 2^30 = 1.073.741.824; `bit_length` = 30) và đã gắn "theo công thức". Nhớ giữ nhãn khi dựng. |
| 13 | "Đó là O(log n); tìm lần lượt là O(n)." | VO nhịp 6 | FACT | S2 (lg N + 1), E1 | V | — | Số phép so sánh tối đa Θ(log n) / Θ(n); O(...) đúng. Chỉ nhắc, không giải thích lại. Không gán cho docs Python (S3 không ghi) ✓. |
| 14 | Chú thích "20 là trường hợp xấu nhất; tìm 38 chỉ cần 4" | nhịp 6 | FACT | E1 | V | — | Không câu nào ngụ ý 20 là số lần thường gặp (grep "tối đa" ở nhịp 1, 6, 9 ✓). |
| 15 | "Danh sách phải sắp xếp, và phải truy cập được phần tử giữa ngay, như mảng hay list Python." | VO nhịp 7 | FACT | S4 (Javadoc), S6 (mảng get_at O(1), "Python list is a dynamic array") | V | — | Không nêu kết luận về linked list (đúng như script cam kết). |
| 16 | "Nếu chưa sắp xếp, kết quả sai chứ không chỉ chậm." + ví dụ `[8, 2, 14, 5, 11, 17, 20, 23]` → "find bỏ sót: 8 và 14" | nhịp 7 | FACT | E1 mục E; S4 | V | — | Tự lần thủ công: tìm 8 → mid=3 (5) → lo=4, mid=5 (17) → hi=4, mid=4 (11) → hi=3 → trả -1 dù 8 có trong mảng. Output E1 `[8, 14]`. Chỉ ví dụ cụ thể, không nói "luôn sai" ✓. |
| 17 | SourceTag: Java `Arrays.binarySearch`: "If it is not sorted, the results are undefined." | on-screen nhịp 7 | FACT (trích) | S4 | V | — | Tự mở `Arrays.java` (master): dòng 1560 "... is not sorted, the results are undefined." và dòng 1558 "The array must be sorted (as ...". Nguyên văn trích đúng. Lưu ý: trích bắt đầu "If it is not sorted" — cụm đứng cuối câu xuống dòng ở nguồn nhưng nghĩa nguyên vẹn. |
| 18 | "Python có sẵn module bisect, nhưng nó trả vị trí chèn, không phải có hay không." | VO nhịp 8 | FACT | S3 | V | — | S3: "Locate the insertion point for x in a to maintain sorted order." |
| 19 | `bisect_left(a, 38)` → vị trí chèn (12) | on-screen nhịp 8 | FACT | S3, E1 mục D | V | — | Với a16, `bisect_left(a16, 38) = 12` (tự chạy). |
| 20 | Chú thích "có hay không: kiểm a[i] == x" | on-screen nhịp 8 | FACT (mẫu) | S3 mục Searching Sorted Lists | **P** | **minor (m2)** | Thiếu điều kiện `i != len(a)`: `bisect_left(a16, 100)` trả 16 và `a16[16]` → `IndexError` (tự chạy). S3 viết đúng `if i != len(a) and a[i] == x`. Xem m2. |
| 21 | "Tóm lại: dữ liệu đã sắp xếp, mỗi lần so sánh bỏ khoảng một nửa, nên một triệu phần tử chỉ cần tối đa 20 lần." | VO nhịp 9 | FACT | như #5, #10 | P | minor (m1) | "bỏ khoảng một nửa" như m1. "Tối đa 20" ✓. |
| 22 | Subline nhịp 9 "tuần tự: tối đa 1.000.000 · chia đôi: tối đa 20" | on-screen nhịp 9 | FACT | E1 | V | — | — |
| 23 | Nhịp 8b: "Năm 2006, Joshua Bloch chỉ ra một lỗi: dòng tính điểm giữa … trong thư viện Java có thể tràn số ở mảng cỡ một tỷ phần tử." | VO nhịp 8b (tuỳ chọn) | FACT | S1 | V | — | Tự mở S1: ngày 2 June 2006; dòng `int mid =(low + high) / 2;`; "The sum overflows to a negative value, and the value stays negative when divided by two."; "arrays whose length … is 2^30 or greater (roughly a billion elements)"; "The version of binary search that I wrote for the JDK contained the same bug" ✓. |
| 24 | 8b: "Python không bị." / "Python int không giới hạn kích thước (kết quả chạy thử)" | nhịp 8b | FACT (dựa E1) | E1 mục F, S5 | P | nit (n3) | Đúng về việc không tràn khi tính `(lo+hi)//2` (E1: 1073741829). S1 không nhắc Python (đã đúng ràng buộc "không gán theo tài liệu Python"). "Không giới hạn kích thước" hơi tuyệt đối (giới hạn bởi bộ nhớ); nên "không tràn như int 32 bit". |
| 25 | 8b: số `lo = 2^30 = 1.073.741.824`, `hi = 1.073.741.834`, `lo + hi = 2.147.483.658 > 2^31 − 1 = 2.147.483.647`, → số âm (−2.147.483.638), sửa `lo + (hi − lo)/2 = 1.073.741.829` | nhịp 8b | FACT | E1 mục F, S1 | V | — | Tính lại: 2^31 + 10 = 2.147.483.658 ✓; trừ 2^32 → −2.147.483.638 ✓; 2^30 + 5 = 1.073.741.829 ✓. Cách sửa của Bloch: `low + ((high - low) / 2)` ✓. Trên hình đang dùng `//` (Python) cạnh `/` (Java): xem n3. |
| 26 | 8b: "Lỗi nằm ở cách viết dòng đó, không phải ở thuật toán." | VO nhịp 8b | FACT/diễn giải | S1 ("carefully consider the invariants") | P | nit (n3) | Hợp lý với S1 (sửa chỉ đổi cách tính mid) nhưng S1 không dùng đúng ý này; coi là diễn giải. Nếu lo nghiêm, đổi "…chỉ cần đổi cách tính điểm giữa". |
| 27 | Không có OPINION/EXPERIENCE, không PII, không nội dung an ninh mạng khai thác | toàn script | — | — | V | — | Ví dụ tràn số mô phỏng giáo dục, không có exploit. |

## Soi các rủi ro tác giả nêu

- **"Gấp đôi danh sách chỉ thêm một lần so sánh" với n lẻ:** đúng (xem #10). Công thức f(2n) = f(n) + 1 với mọi n ≥ 1, kể cả n lẻ; đã kiểm bằng `bit_length` cho n < 10^6.
- **Trực giác 2^19 < 10^6 < 2^20:** đúng số học; đúng cách nói nếu giữ "vượt" (strict). Không phải chứng minh, nhưng không dẫn tới kết luận sai.
- **"Bỏ cả nửa" (nhịp 3):** đúng cho bước 1 của n = 16 (8 phần tử gồm mid). Không rơi vào sai; chỉ nit n2.
- **"Khoảng một nửa" (nhịp 4, 9):** có điểm yếu ở bước 4 → 1 (m1).
- **Nhịp 8b:** số liệu và trích dẫn đúng; không nêu bug ID, ngày sửa, phiên bản JDK ✓. Điều kiện kèm theo ở nit n3.

## Đơn giản hoá

- "Chia đôi" thay "binary search", "số lần so sánh" thay "compares", "tối đa" = trường hợp xấu nhất (cả tìm thấy và không thấy): chấp nhận, không thành sai.
- Bỏ lower/upper bound, bỏ khoảng nửa mở của `bisect_left`: chấp nhận.
- "Mỗi lần bỏ khoảng một nửa": thành hơi sai ở bước 4 → 1 (m1).
- Một vòng của `find` có hai `if` nhưng được tính là một "lần so sánh": đã định nghĩa ở nhịp 2 (n1).

## Code

- File: `research/code/onscreen_alg03.py`, `output.txt`, `README.md` · Môi trường: Python 3.9.6, chạy `python3 -I`, macOS arm64 · chạy lại 2026-12-06 (thời gian < 1 phút).
- Kết quả: rc = 0, `ALL ASSERTS PASSED`, `diff` với `output.txt` rỗng. Khớp lời nói: nhịp 3–4 (`[16, 8, 4, 1]`, 4 lần so với 13 lần), nhịp 6 (5 / 10 / 20 / 30 theo công thức), nhịp 7 (`[8, 14]`), nhịp 8 (`12`), nhịp 8b (số int32).
- Kiểm thêm (tự viết, không lưu): f(2n) = f(n) + 1 với n = 1…999.999; `bisect_left(a16, 100) = 16 = len(a16)` (→ `a16[16]` ra lỗi chỉ số).
- ASCII, ≤ 27 ký tự/dòng: assert trong file đạt.
- Mọi số trên màn hình có nguồn trong `output.txt` hoặc ghi "theo công thức"; ID `[S#]` có trong `sources.md`.

## Hook & tiêu đề

Hook #1 ("tối đa một triệu … tối đa 20") được chứng minh ở nhịp 3–6 và quét mọi x ở E1. "Tối đa" chặn hiểu nhầm "luôn 20". Không clickbait. Tiêu đề "Vì sao Binary Search nhanh đến vậy?" được trả lời bằng "mỗi lần bỏ phần lớn danh sách".

## Bảo mật, PII, ẩn danh

- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật: không có exploit/payload; nhịp 8b là lỗi tràn số đã công khai từ 2006, mức giáo dục.

## Lỗi và đề xuất (nguyên văn thay thế)

### Minor
- **m1 — "co lại khoảng một nửa" so với hình 16 → 8 → 4 → 1 (nhịp 4, 9, "Ý chính").** Đề xuất VO nhịp 4: "Mỗi lần so sánh, khoảng cần xét co lại còn nhiều nhất một nửa. Chỉ bốn lần là thấy. Tìm lần lượt mất 13 lần." Nhịp 9: "…mỗi lần so sánh bỏ ít nhất khoảng một nửa danh sách, nên một triệu phần tử chỉ cần tối đa 20 lần." Giữ chữ "khoảng" cho trường hợp n lẻ. Cập nhật "Không cắt" ở mục thứ tự cắt cho khớp. Nếu muốn giữ "khoảng một nửa", ít nhất hình nên thêm chú thích "bước cuối: 4 → 1 (may mắn, x nằm bên trái)"; nhưng cách sửa ở VO gọn hơn.
- **m2 — Nhịp 8: chú thích thiếu điều kiện biên.** Hiện: "có hay không: kiểm a[i] == x". Đề xuất: "có hay không: kiểm i < len(a) và a[i] == x" (khớp mẫu trong S3: `if i != len(a) and a[i] == x`). Nếu chỉ còn chỗ cho ngắn: "có hay không: kiểm i và a[i] == x" là chưa đủ, nên giữ `len(a)`.
- **m3 — Nhịp 6 "chỉ thêm một lần so sánh tối đa": đảo vị trí "tối đa" cho rõ.** Đúng về nghĩa nhưng "tối đa" đứng cuối dễ nghe thành "thêm nhiều nhất một lần" (cũng đúng, nhưng yếu hơn thực tế: chính xác là thêm đúng một lần cho số lần tối đa). Đề xuất: "Cứ gấp đôi danh sách, số lần so sánh tối đa chỉ tăng thêm một." Tránh vô tình ngụ ý mọi lần tìm đều tăng.

### Nit (không chặn)
- **n1 — Hai `if` trong `find` mỗi vòng.** Người xem đếm toán tử so sánh Python sẽ ra gần 40, không phải 20. Định nghĩa nhịp 2 đã chặn; nên giữ định nghĩa ở nhịp 2 lên hình đủ lâu (hoặc chú thích "== và <: tính một lần so sánh ba chiều") khi dựng.
- **n2 — Nhịp 3 "mọi phần tử bên trái nó … nên bỏ cả nửa đó".** Cân nhắc "bỏ nó và mọi phần tử bên trái" cho chính xác (mid cũng bị bỏ). Không đổi kết luận.
- **n3 — Nhịp 8b (nếu thêm).** (a) Ghi "int 32 bit không tràn thì không dùng `//`": trên hình dòng Java dùng `/` và dòng sửa dùng `//` (lẫn cú pháp Python); đồng nhất dùng `/` (Java) hoặc ghi chú "Java: `/` là chia nguyên". (b) "Python int không giới hạn kích thước" nên đổi thành "Python int không tràn như int 32 bit". (c) Câu "không phải ở thuật toán" là diễn giải, nên mềm hoá như #26. Nếu 8b không dùng thì bỏ qua.

## Ghi chú ngoài phạm vi fact-check (cho production)
- Độ dài VO ước lượng 78–88 s chưa đo (script đã khai). Cần đo `vo.json`; nếu > 82 s làm theo "Thứ tự cắt". Khi cắt nhịp 6 bỏ câu "Gấp đôi từ 1…" thì nhịp 9 vẫn phải có "tối đa 20" (đã có).
- `pronunciation.tsv` toàn `ear?`: cần nghe "lốc en", "lô/hai". Nếu TTS đọc "hi" thành số, cần xử lý.
- Dòng n = 10^9 phải còn nhãn "theo công thức" trên hình render.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3 (m1–m3) · Nit: 3 (n1–n3).
- Gate: **passed** → `status.yaml: gates.fact_check: passed`. Scriptwriter nên áp m1–m3 trước khi storyboard; nếu áp thì chỉ cần kiểm lại đúng các câu đã đổi (nhịp 4, 6, 8, 9).


## Delta sau gate (2026-12-06, áp dụng đề xuất m1–m3 của chính fact-checker; chỉ làm chặt hơn, không thêm khẳng định)
- m1: nhịp 4 VO 'co lại còn nhiều nhất một nửa'; nhịp 9 VO + on-screen 'bỏ ít nhất khoảng một nửa'.
- m2: nhịp 8 chú thích 'kiểm i < len(a) và a[i] == x'.
- m3: nhịp 6 VO 'số lần so sánh tối đa chỉ tăng thêm một'.
- Nhịp 8b (lỗi tràn) KHÔNG đưa vào video.

## Delta chữ trên hình (2026-12-06, fact-checker độc lập)
Phạm vi: storyboard bảng B (N1–N13), D1–D10; đối chiếu `video/onscreen.json`, `video/film.js`, `video/timeline.json` (mốc K), `video/words.json`, `exports/subtitles_vi.srt`, `research/code/output.txt`. Đã chạy lại `research/code/onscreen_alg03.py` (`python3 -I`): output **trùng từng dòng** `output.txt`, ALL ASSERTS PASSED. Chưa xem lại khung mp4 từng khung (kiểm bằng mã nguồn dựng + mốc thời gian).

| Mục | Chữ/hình trên màn hình | Đối chiếu | Verdict |
|---|---|---|---|
| Hàng 13 ô tuần tự (N4), film.js 172–180 | ô q+1 = 1…13, tô indigo dần từ 24,68 đến 25,86 s | E1 mục A: tìm tuần tự x=38 → 13 lần, chỉ số 12. Ô k = "lần so sánh thứ k", ô 13 là lần thấy. Không có `a[i]` trong ô nên không đọc thành mảng 13 phần tử; chip "tuần tự: 13 lần" hiện 25,90 s, ngay sau "mất 13 lần" (25,30–25,58 s) | Đúng. Nit n4 |
| Hàng 20 ô (N8), film.js 360–370 | ô 1…20 nhạt; 1–19 lime nhạt, ô 20 amber, tô dần 39,80 → 41,50 s | Ô k = lần gấp đôi thứ k (2^k): 2^19 = 524.288 < 1.000.000 (lime), 2^20 = 1.048.576 > 1.000.000 (amber) đúng nghĩa "vượt" (strict). Ô 20 sáng amber tại 41,50 s = từ "vượt" (41,50–41,74 s). Nếu người xem đọc là "lần so sánh thứ k" thì 20 vẫn là mức tối đa (E1 [B]: 20), không mâu thuẫn; chỉ riêng "amber = vượt" gắn với nghĩa gấp đôi | Đúng. Nit n5 |
| Nhãn O(n) / O(log n), film.js 338–345 | `O(log n)` dưới `chia đôi` (44,50 s), `O(n)` dưới `tuần tự` (46,28 s) | VO 44,50 "đó là O(log n)" và 46,28 "tìm lần lượt là O(n)" khớp từng mốc. Cột đúng: tuần tự = tuyến tính, chia đôi = log | Đúng |
| Ô "bỏ sót" nhịp 7 (N10), film.js 389–396 | mảng `8 2 14 5 11 17 20 23`; ô q=0 (8) và q=2 (14) tô đỏ từ 55,20 s; ô chữ "find bỏ sót: 8 và 14" | E1 [E]: `[8, 14]`, chỉ số 0 và 2 đúng. Đỏ lên đúng lúc "sai" (55,20 s). Không ô nào khác bị đỏ | Đúng |
| Hàng chỉ số 0–15 + ô 12 nhịp 8 (N11), film.js 412–422 | chỉ số 0…15 trên dải a16; ô index 12 (giá trị 38) amber; ô "vị trí chèn" = `12`; call `bisect_left(a, 38)` | E1 [D]: bisect_left(a16, 38) = 12; a16[12] = 38 ✓. Dải đúng mảng E1 [A]. Ghi `a` thay `a16` là biến đại diện, không sai | Đúng |
| Ghi chú nhịp 8 | "có hay không: kiểm i < len(a) và a[i] == x" | Khớp m2 đã áp, mẫu S3 | Đúng |
| Dòng n = 10^9, film.js 355 | ô `30` + nhãn `(theo công thức)` ở hàng thứ 4; `1.000.000.000` ở cột `n` và `tuần tự` | E1 [C]: dòng 10^9 chỉ theo công thức, không quét; floor(log2 10^9)+1 = 30 ✓. Nhãn nằm trong ô chia đôi của đúng hàng này, 3 hàng còn lại không có nhãn (đúng, đã quét/đối chiếu) | Đúng |
| Công thức `⌊log₂ n⌋ + 1`, film.js 533 | gõ 38,86 → 39,70 s trên thanh công thức, VO "tăng thêm 1" (38,86–39,12 s) | E1 [C]: đối chiếu đếm thật n = 1,2,3,4,7,8,15,16,17,100,1000,10^6; 16 → 5, 1.000 → 10, 10^6 → 20 ✓ | Đúng |
| Ô giới hạn `2^19 = 524.288 < 1.000.000 < 2^20 = 1.048.576` | gõ từ 41,74 s | 2^19 = 524288, 2^20 = 1048576 (tính lại) ✓; dấu chấm ngăn nghìn kiểu VN; E1 [B] log2 = 19,9316 | Đúng |
| "đúng một nửa" | không có chuỗi nào trong `film.js`, `onscreen.json`, `.srt` | Chữ trên hình/phụ đề: "khoảng một nửa", "nhiều nhất một nửa", đều là cách nói đã qua m1 (16 → 8 → 4 → 1 không bị mâu thuẫn) | Đúng |
| Chữ "vượt" | VO nhịp 5 "Lo vượt hi" (lo > hi) và nhịp 6 "mới vượt 1 triệu" (2^k > n, strict); không có "đạt" | Nghĩa đúng ở cả hai chỗ; không dùng "đạt/bằng" cho 2^k | Đúng |
| Chuỗi khoảng `16 → 8 → 4 → 1`, bước 1–4 (N3, N6, D2, D3) | `lo=0 hi=15 mid=7`, `a[mid]=23 < 38 → lo = mid + 1`, `lo=8 hi=15 mid=11 · 35 < 38`, `lo=12 hi=15 mid=13 · 41 > 38`, `lo=12 hi=12 mid=12 · 38 = 38 → thấy`, chain, chip 4 / 13 | Trùng E1 [A] từng số; `onscreen.json` steps khớp | Đúng |
| D1–D10 | Thẻ nhịp 9 bỏ dòng "lần so sánh", cột/vỏ bảng tính, SourceTag Java/Python, outro 3 dòng | D1: đơn vị vẫn có ở nhãn B1 "số lần so sánh do code đếm", VO và phụ đề. Java quote khớp S4. Vỏ bảng tính không khẳng định kỹ thuật. Outro khớp câu cố định | Đúng |
| Phụ đề `.srt` so với VO (`words.json`) | 30 cụm | Khớp VO từng cụm (số viết bằng chữ số: "1 triệu", "20", "4 lần", "thêm 1"); đã áp m1–m3 ("còn nhiều nhất một nửa", "bỏ ít nhất khoảng một nửa", "tối đa chỉ tăng thêm 1"). Không cụm nào thêm/bớt ý. Cụm outro có trong srt (video không vẽ phụ đề phần outro vì đã có chữ trên ô, theo BUILD-NOTES) | Đúng |

### Lỗi và đề xuất (delta)
- **Blocker / Major: 0.**
- **Minor: 0.**
- **n4 (nit).** Hàng 13 ô chưa có nhãn riêng; chỉ chip "tuần tự: 13 lần" (film.js dòng 185, 25,90 s) giải nghĩa, trễ ≈ 0,3 s sau khi hàng quét xong (25,86 s). Tuỳ chọn: lùi `chipS` về ≈ 25,60 s (ngay sau "13") hoặc đặt nhãn nhỏ "lần so sánh" cạnh hàng. Không bắt buộc.
- **n5 (nit).** Hàng 20 ô không có chú thích nghĩa của số trong ô (lần gấp đôi, không phải lần so sánh). VO "Gấp đôi từ 1, phải 20 lần…" đã giải thích và mốc khớp. Tuỳ chọn: nhãn `2^k` nhỏ cạnh hàng (film.js quanh dòng 359–370) nếu còn chỗ; nếu không thì giữ nguyên, không sai.
- **n6 (nit).** "Tìm lần lượt mất 13 lần": quét 1→13 kết thúc 25,86 s, sau "13" (25,58 s) khoảng 0,3 s. Không ảnh hưởng độ đúng.

### Kết luận delta
Không có blocker/major/minor. Gate giữ **passed**. `status.yaml: gates.fact_check: passed` (không đổi). Giới hạn: kiểm bằng mã dựng, `timeline.json` và `words.json`, chưa soi frame mp4 từng khung; việc xem frame và nghe VO thuộc QA.


## Thay đổi sau gate (2026-12-06): đổi tên biến `lo`→`low`, `hi`→`high`
- Theo yêu cầu của chủ kênh: đổi ở lời đọc (nhịp 5), chữ trên hình (code `find`, thẻ, dải mini, nhãn bất biến `a[low..high]`, thanh công thức) và phụ đề. `research/code/onscreen_alg03.py` + `output.txt` được tính lại (assert vẫn đạt, số liệu không đổi); dòng code ≤ 27 ký tự.
- Chỉ là đổi tên biến, không đổi khẳng định nào; chưa chạy lại QA/ASR độc lập trên mp4 mới. Lời đọc nhịp 5 tổng hợp lại (hạt giống 8, đệm đuôi 0,08 s để giữ nguyên mốc các nhịp sau, tổng 71,16 s). Hộp code và thẻ `low`/`high` được nới rộng cho vừa chữ dài hơn. Cần người nghe lại nhịp 5 ('low', 'high' đọc tiếng Anh).

- (2026-12-06, sau đó) Đồng bộ cách đọc "high" ở nhịp 5 theo yêu cầu của chủ kênh: lấy mẫu "high" ở câu "nó nằm trong khoảng từ low đến high" (4,385–4,60 s trong beat_05.wav, crossfade 6 ms) ghép vào 3 chỗ còn lại ("low và high", "kéo high xuống", "Low vượt high"). Tổng nhịp 5 vẫn 9,76 s (bớt khoảng lặng đuôi), tổng 71,16 s. Whisper căn mốc nghe đủ 4 chỗ là "high". Chưa QA nghe độc lập.
