# TREATMENT — ALG-14 "Two Pointers giúp giảm vòng lặp ra sao?" (Lemo-Opuscar · ascii-crt · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` của style. Lời đọc: Hải Đăng (VieNeu, `vo.json` 77,02 s kể cả outro). Phim = 77,02 s + 1,2 s giữ khung cuối = 78,22 s.

## Chọn style: đổi `neon-tubes` sang `ascii-crt`
Ứng viên `neon-tubes` không hợp, vì bốn lý do đọc từ STYLE.md:
1. **Chữ phải là ống thuỷ tinh** (§4 "Words are tubes"; chữ Latin là nét đơn, 15–20 % cỡ hanzi). Không có bộ glyph ống cho tiếng Việt có dấu (ệ, ữ, ặ…); vẽ tay từng glyph vi phạm "Hand-guessed hanzi" (§9) và làm chữ khó đọc, trong khi video này đọc chữ/số/code là chính.
2. **"No subtitle bar"** (§4) mâu thuẫn với phụ đề burned-in bắt buộc của series.
3. **Cả phim là một con phố mưa + nhân vật bằng ống** (§1, §8): ngữ pháp hợp truyện kể về nhân vật, không hợp phép so sánh hai con số và một thuật toán chạy từng bước. Không có chỗ tự nhiên cho code 11 dòng.
4. Thư viện không có `demo/` của neon-tubes trong bản checkout (engine GL: ống, đường ướt, vũng nước) nên phải viết mới cả renderer; rủi ro quá lớn so với giá trị.

`ascii-crt` hợp vì: (a) mọi thứ là **ký tự trên lưới ô** — mảng `[1, 3, 4, 6, 8, 11, 15]`, con trỏ `i` `j` (ký tự `^`), code Python, bảng tổng đều là chất liệu gốc của style; (b) lưới ô khiến **căn tâm và không chồng nhau đo được theo ô**; (c) STYLE cho phép **một màu thứ hai, dùng một việc, bật một lần**: dùng đúng cho cặp "4 và 8" bị bỏ sót ở nhịp 6 (không dùng màu cho đúng/sai); (d) phụ đề là "log" gõ từng từ theo giọng, khớp yêu cầu burned-in; (e) Việt hoá được: VT323 (SIL OFL) có đủ ký tự tiếng Việt (kiểm bằng fontTools: 0 ký tự thiếu); nó **không có** `→ ✓ ✗ █ ─`, nên mũi tên và dấu tick vẽ bằng nét, khối đặc dùng `#`.
Chỉnh cho dự án, không đụng STYLE.md: (1) khổ dọc 1080×1920, CRT cong nhẹ hơn (curv 0,03) để cạnh chữ không bị uốn lệch khỏi lưới; (2) phụ đề viết **chữ thường có dấu** thay vì IN HOA (dấu chồng của chữ hoa tiếng Việt quá dày ở bitmap font), cỡ 60 px (ô 24 px), ≤ 2 dòng × 30 ký tự, đúng khung đối xứng 720 px của series; (3) mỗi thẻ chữ có ô riêng (cw) thay vì một lưới cho cả màn, vì số/ nhãn/ code cần cỡ khác nhau.

## Ba cấu trúc ứng viên
1. **Một "phiên terminal"** từ trên xuống (lệnh → kết quả) theo thứ tự lời đọc: dễ làm, đúng style, nhưng nhịp đều và mọi nhịp trông giống nhau. Loại.
2. **Bức tường và hạt cát**: mở bằng một bức tường 500 ô `#` (499.500 cặp) bên cạnh **một ô duy nhất** (999 bước): 499.500 = 500 × 999 đúng bằng số học, nên "1 ô = 999" là tỉ lệ thật; sau đó cả phim là câu hỏi "ô duy nhất ấy làm được gì". Các nhịp sau là terminal thao tác trên một mảng, trước khi quay lại bức tường. **Chọn #2** (kết hợp một phiên terminal ở các nhịp 3–6).
3. **Hai con trỏ như hai con trỏ gõ phím** (hai block cursor chạy từ hai đầu vào giữa suốt phim): đẹp nhưng nhịp 1–2 (so sánh số đếm) và nhịp 7 (O(n log n)) không có con trỏ; ép cả phim vào một ẩn dụ. Loại, nhưng giữ ý "con trỏ = block cursor" cho nhịp 3–6.

## Logline và cung
Một bức tường 500 ô và một ô duy nhất: hai con trỏ làm được việc của cả bức tường vì mảng đã có thứ tự; bỏ thứ tự thì ô duy nhất ấy sai.
- Setup (0–11,5 s): tường 500 ô `#` (vòng lồng nhau 499.500 cặp) và một ô (999 bước), nhãn "ví dụ giả định".
- Giải thích (11,8–45,6 s): vòng lồng nhau là tam giác các cặp; hai con trỏ i, j với code; ví dụ 6 bước; vì sao bỏ một phần tử không mất đáp án.
- Bước ngoặt (45,9–55,1 s): mảng chưa sắp xếp, hai con trỏ gặp nhau mà không xét cặp 4 và 8 (màu thứ hai **bật một lần** ở đây); sắp xếp lại thì tìm ra.
- Chi phí + kết (55,4–73,6 s): sắp xếp O(n log n) + quét O(n); tóm lại; cuối cùng quay về tường/ô.
- Outro (74,2–78,2 s).

## Benchmark
- Phim của minh hoạ thuật toán "VisuAlgo" kiểu từng bước (một biến đổi trạng thái một lần, ô được tô là ô đang xét). Học: một chuyển động chính mỗi nhịp, tổng/so sánh hiện ngay cạnh ô. Không lấy: giao diện, màu.
- Tạp chí in kỹ thuật cũ (listing có số dòng, bảng tracing tay `i  j  s`). Học: bảng theo dõi giá trị từng bước. Không lấy: dàn trang.
- Isotype (đếm bằng ô giống nhau) cho tường 500 ô so với 1 ô. Không lấy: biểu tượng.

## Bảng màu
Một phosphor hổ phách (độ sáng thường / mờ / đậm / đảo màu) mang mọi thứ. **Màu thứ hai (xanh băng) chỉ có một nghĩa: "cặp 4 và 8 bị bỏ sót / tìm lại được", chỉ từ nhịp 6, không dùng ở chỗ khác.** Đúng/sai không dùng màu: ✗ và ✓ là nét vẽ, thêm chữ. Con trỏ `i` và `j` phân biệt bằng nhãn chữ, cả hai cùng độ sáng.

## Danh sách cảnh (mốc lấy từ `vo.json` + `timeline.json`)
| # | Khoảng | Cảnh | Khung / máy | Vì sao |
|---|---|---|---|---|
| 1 | 0–11,5 | Tiêu đề; tường 500 ô `#` và 1 ô (block cursor); hai nhãn số; dòng phụ + nhãn giả định | Toàn khung, đứng yên; ô duy nhất nhấp nháy (cursor) | Mọi chữ/số hiện từ khung 0; quét sáng qua tường theo "499.500 cặp"; ô duy nhất sáng theo "999 bước" |
| 2 | 11,8–17,4 | Hai dòng `for i ...:` / `for j ...:`; tam giác các cặp (i, j) sáng dần; công thức + nguồn S2 | Đẩy vào (cỡ ô tăng) ở phần công thức | Chuyển từ "tường" sang "vì sao tường lớn": tam giác chính là số cặp |
| 3 | 17,7–26,3 | Mảng 7 ô, `i` `j` ở hai đầu; code 11 dòng của `snippet.py`; ba chú thích; nhãn "cách gọi phổ biến" | Tĩnh; dòng `i += 1`, `j -= 1` đảo màu theo lời | Lời nói nhắc code dòng nào, dòng đó sáng |
| 4 | 26,6–34,2 | Cùng mảng; 6 lần cộng hiện thành log, i/j chạy vào; `(2, 3)`; so 6 bước và 12 cặp | Tĩnh, con trỏ nhảy ô theo nhịp | Cảnh "đếm được" cốt lõi của phim |
| 5 | 34,5–45,6 | Bước 3: i=1, j=8; ô giữa i và j tô sáng + nhãn; ô `1` mờ đi; dòng suy luận | Đẩy vào nhẹ vào mảng | Giải thích vì sao bỏ được: ô bị loại mờ (không đổi màu) |
| 6 | 45,9–55,1 | Mảng `[1, 3, 4, 8, 6]`, target 12; i bỏ qua 1, 3, 4; j lùi; hai con trỏ gặp nhau; `4` và `8` (xanh băng) không bao giờ được xét; ✗ `None`; sắp xếp lại → ✓ | Tĩnh; một khoảng lặng thật trước "báo không có" | Bước ngoặt, màu thứ hai bật đúng một lần |
| 7 | 55,4–64,6 | Hai thanh `#`: sắp xếp (dài), quét (ngắn), cộng thành `O(n log n)`; `so với O(n^2) khi n lớn`; nguồn | Kéo lùi nhẹ (cỡ ô giảm) | Phép "cộng chi phí" nhìn được bằng độ dài |
| 8 | 64,9–73,6 | Dòng chốt 3 dòng; nhãn "Ví dụ giả định · số đếm, không phải benchmark"; một khoảng lặng thật trước "Không có thứ tự" | Tĩnh | Kết |
| 9 | 74,2–78,2 | Thẻ outro + "Giọng đọc tạo bằng TTS (AI)"; tường và ô mờ ở nền | Tĩnh, con trỏ ngừng nhấp nháy ở cuối | Cố định theo series |

Máy dùng 3 kiểu (style chỉ có một máy: cỡ ô): đẩy vào (nhịp 2, 5), kéo ra (nhịp 7), chuyển cảnh xoá màn (clear/redraw giữa các nhịp, không crossfade). Chủ thể ≥ 1/3 chiều cao khung ở nhịp 1, 3, 4, 6.

## Nhịp theo từng giây
Từ mốc từng từ (Whisper) trong `tools/prepare.py`: tường quét sáng ở "xét hết" của nhịp 1, ô duy nhất ở "999 bước"; code dòng `i += 1` sáng ở "i tiến", `j -= 1` ở "j lùi"; sáu dòng log nhịp 4 ra cách đều trong khoảng "Chỉ 6 lần cộng"→"12 cặp"; nhịp 5 ô giữa sáng ở "giữa i và j"; nhịp 6 con trỏ i nhảy ba lần, j lùi, gặp nhau ở "báo không có"; nhịp 7 hai thanh ở "sắp xếp trước" và "phần quét".

## Cue map (nhạc)
Tempo 100 BPM (nhịp 0,6 s), La thứ → Fa → Đô → Sol; tổng hợp analog trong code (numpy): arpeggio sóng răng cưa có lọc, drone sub, pad hộp; tick hoặc relay cho mỗi bước của con trỏ (cao độ tăng theo bước ở nhịp 4); "cạnh ô" kêu theo bàn phím cơ khi gõ phụ đề (rất nhỏ). Hai lặng thật (nhạc + foley = 0): trước "báo không có" (nhịp 6) và trước "Không có thứ tự" (nhịp 8), đúng chỗ lời đọc nghỉ. Nốt đầu sau lặng là nốt quan trọng nhất của đoạn (nốt hợp âm đổi, màu xanh băng bật cùng lúc).

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | tiếng quạt + hum 50 Hz rất nhỏ | click quét tường, ping khi ô duy nhất sáng | pad + arpeggio thưa |
| 2 | như 1 | tick từng ô tam giác (nhanh dần) | arpeggio |
| 3 | như 1 | key click khi dòng sáng, relay khi con trỏ nhảy | arpeggio + bass |
| 4 | như 1 | tick cao độ tăng theo bước, ping khi tìm ra | arpeggio dày |
| 5 | như 1 | tick nhẹ khi ô mờ | bớt bass |
| 6 | như 1 | relay mỗi bước i; buzz ngắn khi ✗; lặng; ping khi ✓ | pad, chuyển hợp âm tại màu xanh băng |
| 7 | như 1 | tick hai thanh dài ra | arpeggio |
| 8 | như 1 | lặng, rồi key click dòng chốt | harmony đầy rồi tắt dần |
| 9 | giảm dần | — | nốt chốt, tắt dần |
Lời hơn nhạc ≈ 10 dB (RMS); chuẩn cuối −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP=-2.5`).

## Chữ, phụ đề, tiêu đề
VT323 cho mọi chữ (SIL OFL; đủ tiếng Việt), thẻ chữ cỡ ô 14–28 px (cỡ chữ 35–70 px; tối thiểu 35 px, nhãn nhỏ nhất 35 px). Phụ đề = dòng "log" ở đáy: dải ngăn mờ, tối đa 2 dòng × 30 ký tự, ô 24 px (cỡ 60 px), gõ **từng từ** theo mốc Whisper, giữ ≥ 1,5 s; không IN HOA (lý do trên). Không hiện mã tập; số bằng chữ số.

## So với DEMO.md (đọc sau treatment)
Đã đọc DEMO.md (TRANQUILITY.LOG: máy trên Mặt Trăng, chữ rơi thành hình Trái Đất). Khác 5/6 mục: (1) cấu trúc: so sánh số đếm rồi thao tác thuật toán từng bước, không phải truyện một nhân vật; (2) mở đầu: màn đã bật, hiện đủ chữ/số từ khung 0, không bật nguồn chấm-vạch-khung; (3) cú signature: tường 500 ô so với một ô duy nhất + màu thứ hai bật một lần ở cặp 4–8 bị bỏ sót, không phải "chữ thành ảnh"; (4) đường máy: đẩy nhẹ/kéo nhẹ cỡ ô cộng vệt quét xoá màn, không push vào một glyph, không cảnh ra ngoài màn; (5) kết: thẻ outro tĩnh. Giống: phosphor hổ phách, một màu thứ hai, phụ đề gõ như log, nhạc analog-synth (nhưng khác tonality La thứ/100 BPM arpeggio, không drone Carpenter, không "digital zero 5 s").

## Sửa so với kế hoạch lúc đầu
- Hai khoảng lặng thật nằm ở chỗ lời đọc nghỉ thật: 53,37–53,80 (ngay sau "báo không có.") và 71,02–71,44 (sau "mất đáp án."), không phải "trước" cụm như dự kiến; ✗ + màu xanh băng hiện ở 53,2, nốt/hợp âm đầu tiên sau lặng là lúc mảng được sắp xếp lại.
- Nhạc, foley: tổng hợp hoàn toàn bằng numpy (không dùng score.py của demo vì cần numba).
