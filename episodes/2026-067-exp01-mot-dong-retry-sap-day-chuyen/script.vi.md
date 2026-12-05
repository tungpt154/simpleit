# Script (vi) — Một dòng retry khiến hệ thống sập dây chuyền

- **ID:** 2026-067-exp01-mot-dong-retry-sap-day-chuyen
- **Phiên bản:** v1.2 — rút gọn VO sau khi đo TTS: 94,65 s → ≈ 80 s; chỉ xoá/rút ngắn (xem `fact-check.md` mục "Theo dõi sau gate — rút gọn"). v1.1 — áp dụng 7 đề xuất minor của fact-check (2026-11-28).
- **Số từ (VO):** 300 âm tiết (đếm theo từ cách nhau bởi dấu cách, chữ số tính 1 từ; chưa gồm outro cố định; v1.1 là 334). **Ước lượng sau rút gọn:** VO kết thúc ≈ 79–80 s (đo TTS v1.1: 94,65 s; đã bỏ ≈ 14 s lời đọc, trong đó 4 con số phải đọc thành chữ). Cần đo lại sau khi tổng hợp giọng; mục tiêu ≤ 82 s.
- **Ghi chú cho publish (sau này):** tiêu đề "sập dây chuyền" là cách nói mạnh so với mô hình một tầng (thực chất là kẹt quá tải trong mô hình). Cờ "tình huống giả định / mô phỏng" phải nổi bật ở mô tả khi publish.
- **Ý chính:** Giới hạn số lần thử và giãn cách (backoff, jitter) chưa chắc đủ để dịch vụ hồi phục; cần thêm ngân sách retry. Toàn bộ là tình huống giả định, số liệu do mô phỏng.
- **Style dự kiến:** Lemo `dark-keynote`, UI sinh ra (thẻ request chồng lên theo giây, bộ đếm tải, đóng băng, dòng ngân sách là phần tử nhấn duy nhất).
- **Dòng cố định trên hình suốt tập (từ frame 0):** "Tình huống giả định — mô phỏng, không phải sự cố có thật"

## Phương án hook
1. "Giả sử một dịch vụ chỉ lỗi 5 giây. Vậy mà trong mô phỏng này, tải vẫn lên tới 2340 req/s, gấp 23,4 lần bình thường." (kết quả trước, nội dung chứng minh bằng chính mô phỏng chính sách A)
2. "Giả sử bạn thêm một dòng retry vào mọi client. Dịch vụ lỗi 5 giây, và 44 giây sau tải vẫn chưa giảm." (đời thường hơn, ít số, nhưng mở đầu kém đủ thông tin)
3. "Lỗi 5 giây, mà tải cao gấp 23,4 lần bình thường. Chuyện gì xảy ra nếu retry không giới hạn?" (câu hỏi; nguy cơ nghe như chuyện thật, phải đi kèm dòng "giả định")
**Chọn:** #1 — lý do: nêu đủ điều kiện (giả sử, 5 giây, mô phỏng) và số kết quả ngay từ frame 0; mọi vế đều được output của chính sách A chứng minh (tải 2340 req/s = 23,4x ở giây 44).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Giả sử một dịch vụ chỉ lỗi 5 giây. Vậy mà trong mô phỏng này, sau 44 giây tải đã gấp 23,4 lần bình thường, và vẫn đang tăng. | "Tình huống giả định — mô phỏng, không phải sự cố có thật" · "Dịch vụ lỗi 5 giây" · "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)" | Từ frame 0: khung bộ đếm tải căn giữa x=540 hiện trọn cả hai mép, đã có sẵn đủ dòng chữ và số cuối; thẻ request xếp thành khối đầy phía dưới. Không cận cảnh cắt chữ. | FACT [S5] |
| 2 | 8–12s | Tình huống giả định: 100 client, mỗi client gửi 1 request mỗi giây. | "100 client × 1 req/s = 100 req/s (mô phỏng)" | Bộ đếm tải về 100; lưới 100 chấm client phát sáng đều, mỗi chấm bắn một thẻ nhỏ mỗi giây vào hộp "Dịch vụ". | ASSUMPTION [S5] |
| 3 | 12–20s | Mỗi client chỉ có một dòng retry: lỗi là thử lại ngay, không giới hạn. Nghe rất vô hại, nhưng mỗi lần thử lại là thêm một request nữa đổ vào dịch vụ đang lỗi. | "pseudo-code" · `lỗi -> thử lại ngay (không giới hạn)` | Một dòng pseudo-code căn giữa; khi đọc "thêm một request nữa", thẻ lỗi (đỏ nhạt) bật ngược lại thành 2 thẻ. | FACT [S1][S2][S3] (retry khuếch đại tải lên dịch vụ lỗi) |
| 4 | 20–32s | Giây thứ 10, dịch vụ lỗi. Request mới vẫn đến, retry chồng thêm. Giây thứ 15, dịch vụ khoẻ lại. Nhưng mô hình giả định: khi quá tải, nó chỉ xử lý được 40 req/s, nên retry giữ nó quá tải. Tải cứ tăng tiếp. | "Giây 10: dịch vụ lỗi (5 giây) (mô phỏng)" · "100 → 200 → 300 → 400 → 500 → 600 req/s (mô phỏng)" · "Giây 15: dịch vụ khoẻ lại — tải vẫn tăng" · "Giả định mô hình:<br>khoẻ xử lý 150 req/s;<br>quá tải (>150) chỉ còn<br>40 req/s" | Chồng thẻ request cao lên theo từng giây, bộ đếm chạy 100→600; mốc "khoẻ lại" xanh nhạt nhưng chồng thẻ vẫn lên; nhãn giả định ghi nhỏ ở góc khối. | FACT [S5]; ASSUMPTION (goodput 40 req/s, mô hình theo [S4]); FACT [S2] "retries … may be keeping the backend in an overloaded mode" |
| 5 | 32–42s | Giới hạn thử lại tối đa 3 lần thì sao? Mỗi request vẫn có thể thành tối đa 4 lần gọi nếu lần nào cũng lỗi. Trong mô phỏng, tải vẫn khoảng 335 sau khi dịch vụ đã khoẻ. | "Tối đa 3 lần thử → tối đa 4 lần gọi/request (nếu mọi lần đều lỗi)" · "B: đỉnh 400 req/s (4×), vẫn ≈335 sau khi dịch vụ khoẻ (mô phỏng)" | Cột tải B dừng ở 400 rồi đi ngang ≈335, đường "dịch vụ khoẻ" cắt qua mà cột không hạ. | FACT [S5]; suy ra từ định nghĩa (k+1) — không có nguồn nguyên văn |
| 6 | 42–47s | Thêm backoff, giãn cách tăng dần, và jitter, độ ngẫu nhiên, tải vẫn kẹt quanh 330. | "Thêm backoff + jitter: vẫn kẹt ≈330 (mô phỏng)" | Hai cột C và D hiện cạnh B, cùng đi ngang ≈330; đóng băng khung hình một nhịp. | FACT [S5] (kết quả mô phỏng); định nghĩa backoff/jitter theo [S1] |
| 7 | 47–53s | Tài liệu của AWS cảnh báo: khi lỗi do quá tải, retry làm tăng tải có thể khiến tình hình tệ hơn đáng kể. | "AWS Builders' Library: khi lỗi do quá tải, retry làm tăng tải có thể làm tệ hơn đáng kể" · "Google SRE: retry có thể giữ backend ở trạng thái quá tải" | Hai thẻ trích dẫn đối xứng quanh x=540, mỗi thẻ ghi tên nguồn nhỏ; đồ thị mờ phía sau. | FACT [S1][S2] |
| 8 | 53–69s | Trong mô phỏng, chỉ khi thêm ngân sách retry, hết ngân sách là thôi không thử lại, tải mới đỉnh 112 req/s rồi về 100, đổi lại một số request bị từ chối sớm. Nếu dịch vụ quá tải mà vẫn xử lý bình thường, trong mô phỏng mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này. | "E: backoff + jitter + ngân sách retry → đỉnh 112 req/s → về 100 (mô phỏng)" · "Hết ngân sách = không thử lại" | Dòng ngân sách là phần tử nhấn duy nhất (màu nhấn); đường tải E hạ về 100 trong khi B/C/D vẫn phẳng ≈330. Dòng nhỏ: "Phụ thuộc cách dịch vụ xử lý khi quá tải (giả định của mô hình)". | FACT [S5]; FACT [S2][S4] (retry budget); ASSUMPTION (goodput khi quá tải) |
| 9 | 69–80s | Từ mô phỏng này, khuyến nghị của mình: giới hạn số lần và giãn cách chưa chắc đủ, hãy thêm ngân sách retry, để dịch vụ lỗi còn đường hồi phục. Circuit breaker là chuyện của một tập khác. | "Giới hạn lần + giãn cách chưa chắc đủ → thêm ngân sách retry" · "Tình huống giả định — số liệu từ mô phỏng" | Đóng băng khung cuối: dòng bài học trên nền biểu đồ E; chip ngân sách vẫn là điểm nhấn. Sau đó outro tự nối. | OPINION (khuyến nghị) dựa trên FACT [S2][S4][S5] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Không có khẳng định `[UNVERIFIED]`. Không có `EXPERIENCE` (không dùng trải nghiệm cá nhân).

## Code trên màn hình
```text
# pseudo-code, không chạy (beat 3)
lỗi -> thử lại ngay (không giới hạn)
```
Mô phỏng chạy được: `research/code/retry_sim.py` (kết quả: `output.txt`, `output_graceful.txt`). Số liệu trên hình lấy từ `output.txt`, không gõ tay.

## Takeaway (1 câu)
Trong mô phỏng này, giới hạn số lần thử và giãn cách chưa đủ để dịch vụ hồi phục; ngân sách retry mới phá được vòng lặp.

## Ghi chú cho fact-checker
- **Toàn bộ là tình huống giả định**: VO nói "Giả sử" / "Tình huống giả định"; dòng cố định trên hình ghi "mô phỏng, không phải sự cố có thật". Không tên công ty, không sự cố thật. Publish: chân mô tả EXP trong `series/tech-shorts/publish-notes.md`.
- Số trên hình (đều gắn "mô phỏng", nguồn [S5] `output.txt`): 100 client × 1 req/s = 100 req/s; lỗi 5 giây (giây 10–14); A: 100→200→300→400→500→600, giây 44 = 2340 req/s = 23,4×; B: đỉnh 400 (4×), giây 44 = 335 (output ghi 3,4× do làm tròn 3,35; script chỉ dùng "≈335", không ghi hệ số); C/D: ≈330 (giây 44: C 328, D 323; đỉnh C 348, D 357, không nêu đỉnh); E: đỉnh 112, về 100. 40 req/s = giả định goodput khi quá tải (mô hình theo ví dụ [S4]). Sức chứa khoẻ 150 req/s chỉ nằm trong mô hình, không lên VO.
- "Tối đa k+1 lần gọi nếu mọi lần đều lỗi" (beat 5): suy ra từ định nghĩa, không có nguồn nguyên văn; đã ghi điều kiện. B tối đa 3 lần thử (k=3) khớp đỉnh 4,0×.
- Quote chỉ dùng những câu đã liệt kê: AWS [S1] "When failures are caused by overload, retries that increase load can make matters significantly worse" (VO diễn giải, có "khi lỗi do quá tải"); Google SRE [S2] "the retries themselves may be keeping the backend in an overloaded mode" (VO: "có thể giữ", giữ mức độ điều kiện). Câu "delay recovery" của S1 KHÔNG dùng.
- Ngân sách retry: [S2] "retry budget", [S4] "set a retry budget". Không nêu % chuẩn; tham số 0,1 token/request của mô phỏng không đưa lên hình.
- Không dùng số mô phỏng để chứng minh lợi ích của jitter (D đỉnh 357 > C 348); VO beat 6 chỉ nói kết quả "vẫn kẹt quanh 330". Định nghĩa "backoff = giãn cách tăng dần" theo [S1][S2][S3]; "jitter = độ ngẫu nhiên" theo [S1].
- Biến thể graceful (`output_graceful.txt`): mọi chính sách hồi phục. Chỉ một câu ở beat 8, nói hồi phục phụ thuộc cách dịch vụ xử lý quá tải, và đó là giả định của mô hình. Không dùng số của biến thể này.
- Câu "Hãy thêm ngân sách retry, để dịch vụ lỗi còn đường hồi phục" là OPINION/khuyến nghị dựa trên kết quả mô phỏng và [S2][S4]; không nói "đủ" hay "luôn".
- Circuit breaker chỉ là một câu teaser, không khẳng định gì về cơ chế; không hứa số tập.
- Chỗ đã đơn giản hoá: mô hình một tầng, lỗi hoàn toàn trong 5 giây, mọi client giống nhau; không phản ánh hệ thống thật.
- Chỗ chưa chắc: số âm tiết nghe thực tế sau TTS (xem header); cách đọc "req/s", "backoff", "jitter" cần nghe (xem `pronunciation.tsv`).
