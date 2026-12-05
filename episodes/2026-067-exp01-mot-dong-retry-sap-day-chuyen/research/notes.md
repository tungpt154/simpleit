# Notes — EXP-01 Một dòng retry khiến hệ thống sập dây chuyền

Mọi số "mô phỏng" lấy từ `research/code/output.txt` ([S5]). Câu chuyện là TÌNH HUỐNG GIẢ ĐỊNH, không phải sự cố có thật.

## Tình huống giả định (đề xuất nguyên văn trên video)
- Hiện từ frame mở hoặc ngay sau hook: **"Tình huống giả định — mô phỏng, không phải sự cố có thật."**
- Dòng chân (caption/publish): "Đây là tình huống giả định tổng hợp để minh hoạ; mọi con số do mô phỏng đơn giản hoá, không phải số đo thực của hệ thống nào."
- Thông số mô phỏng nên hiện: 100 client x 1 req/s, dịch vụ lỗi 5 giây, sức chứa 150 req/s.

## Cơ chế (khẳng định -> nguồn)
1. Khi lỗi do quá tải, retry tăng tải có thể làm tệ hơn đáng kể [S1]; retry có thể giữ dịch vụ ở trạng thái quá tải [S2]; "frequent client retries can prevent the service from recovering" [S3].
2. Nhân tải: thử lại tối đa k lần, nếu mọi lần đều lỗi thì mỗi yêu cầu gây tối đa (k+1) lần gọi. Suy ra từ định nghĩa; mô phỏng B (k=3): đỉnh 400 req/s = 4,0x [S5]. Nhân nhiều tầng: 3 retry ở 3 tầng -> 4^3 = 64 lần [S2]; ví dụ 243x của AWS [S1].
3. Dai dẳng sau khi lỗi hết: paper metastable failure mô tả đúng hiện tượng (trigger biến mất, hệ thống vẫn kẹt do retry khuếch đại công việc) [S4]. Google SRE: "retries themselves may be keeping the backend in an overloaded mode" [S2].
4. Biện pháp: giới hạn số lần/thời lượng [S2][S3]; backoff mũ ngẫu nhiên [S1][S2][S3]; jitter trải retry theo thời gian [S1]; retry budget (hết ngân sách thì không retry) [S2][S4], token bucket cục bộ [S1]; không retry lỗi do yêu cầu sai (400) [S1][S3]; timeout = thời gian tối đa client chờ [S1]; tránh retry ở nhiều tầng [S1][S2]; tôn trọng `retry-after` [S3]; circuit breaker [S3] (ngoài phạm vi, chỉ nhắc nếu cần).

## Số liệu mô phỏng (seed 42, Python 3.9.6) — [S5]
Cấu hình: 100 client, lỗi giây 10..14, sức chứa khoẻ 150, quá tải chỉ còn 40 req/s thành công (giả định).
- A retry ngay, vô hạn: tải vào giây 9..15 = 100, 100, 200, 300, 400, 500, 600; giây 16: 660, rồi +60/giây; giây 44: 2340 (23,4x). Không giảm trong 45 s.
- B retry ngay, tối đa 3: đỉnh 400 (4,0x); khi dịch vụ đã khoẻ vẫn kẹt ~330 (3,3x); giây 44: 335.
- C backoff không jitter: đỉnh 348; kẹt ~330. D backoff + jitter: đỉnh 357; kẹt ~330.
- E D + ngân sách retry: đỉnh 112 (1,1x), về 100 từ giây 16 (1 giây sau khi dịch vụ khoẻ).
- Biến thể graceful (quá tải không sụp goodput, `output_graceful.txt`): mọi chính sách về 100 req/s; A đỉnh 600 (6,0x) mất 10 s; B đỉnh 400 mất 4 s; D đỉnh 316 mất 10 s; E đỉnh 112 mất 1 s.

### Số có thể lên màn hình (gắn nhãn "mô phỏng")
- "100 client x 1 req/s = 100 req/s bình thường; dịch vụ lỗi 5 giây."
- Chuỗi tải chính sách A: 100 → 200 → 300 → 400 → 500 → 600; dịch vụ khoẻ lại ở giây 15 nhưng tải vẫn tăng, giây 44 = 2340 req/s (23,4x).
- Chính sách B: đỉnh 400 req/s (4x) và vẫn ~335 req/s (3,3x) sau khi dịch vụ đã khoẻ.
- Chính sách E: đỉnh 112 req/s, về 100 req/s.
- Không hiện hệ số trung bình (vd 10,36x) vì phụ thuộc độ dài mô phỏng.

## Sắc thái / hiểu lầm
- KHÔNG nói "giới hạn lần + backoff + jitter là đủ". Với giả định sụp goodput, B/C/D đều kẹt ~3,3x; chỉ ngân sách retry (E) phá vòng lặp. Nguồn: [S2] retry budget, [S4] "set a retry budget"; [S4]: thoát metastable cần giảm tải mạnh hoặc đổi retry policy.
- Mô phỏng không chứng minh lợi ích của jitter (D đỉnh 357 > C đỉnh 348). Nói jitter chỉ trích [S1]/[S2] (retry đồng bộ "can amplify themselves"), không dùng số mô phỏng.
- Mô hình sụp goodput khi quá tải là GIẢ ĐỊNH (tương tự ví dụ [S4]); biến thể graceful thì mọi chính sách hồi phục. Nói đúng: "có thể kéo dài sự cố nếu dịch vụ quá tải xử lý kém đi", không "luôn".
- Retry ở một tầng; "(k+1)^tầng" chỉ đúng khi mọi lần thử ở mọi tầng đều lỗi [S1][S2].
- Retry chỉ an toàn với thao tác idempotent (ds06) — ngoài phạm vi.

## Câu chữ cần viết lại
- "Retry luôn làm sập hệ thống" -> "retry không giới hạn có thể khuếch đại tải lên dịch vụ đang lỗi".
- "Chỉ vài giây lỗi mà sập hàng phút" như chuyện thật -> "trong mô phỏng, lỗi 5 giây khiến tải còn cao sau khi dịch vụ đã khoẻ lại".
- "Tải tăng đúng k+1 lần" -> "tối đa k+1 lần nếu mọi lần thử đều lỗi".

## Không tìm được nguồn
Xem cuối `sources.md`: sự cố thật; % retry budget chuẩn; quy tắc chung (k+1); jitter giảm đỉnh trong mô phỏng; "backoff+jitter đủ để hồi phục".
