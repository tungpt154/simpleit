# Fact-check — 2026-067-exp01-mot-dong-retry-sap-day-chuyen

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-28
- **Kết quả:** passed (0 blocker, 0 major, 7 minor)

## Cách kiểm
- Tự chạy lại `python3 -I research/code/retry_sim.py` và biến thể `graceful` (Python 3.9.6); `diff` với `output.txt` / `output_graceful.txt`: giống hệt.
- Tự mở lại S1, S2, S3 (WebFetch, hỏi nguyên văn từng câu) và S4 (tải PDF, `pdftotext`, grep). S1/S2/S3 qua bước tóm tắt nên đã hỏi riêng từng câu trích; S4 đối chiếu trực tiếp văn bản.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Giả sử một dịch vụ chỉ lỗi 5 giây" | b1 VO | ASSUMPTION | S5 | verified (OUT_START=10, OUT_END=15 → 5 giây) | — | |
| 2 | "tải vẫn lên tới 2340 req/s, gấp 23,4 lần bình thường" | b1 VO + hình | FACT (mô phỏng) | S5 | verified về số (A, giây 44 = 2340 = 23,4x); partially về cách nói: 2340 là ảnh chụp ở giây 44 của mô phỏng 45 giây, vẫn tăng +60/giây, không phải đỉnh hay trạng thái dừng; "lên tới" + không nêu thời điểm dễ đọc thành "mức tối đa" | minor | VO: "Vậy mà trong mô phỏng này, sau 44 giây tải đã lên 2340 req/s, gấp 23,4 lần bình thường, và vẫn đang tăng." Hình: "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)". |
| 3 | "100 client, mỗi client 1 request mỗi giây; bình thường 100 req/s" | b2 | ASSUMPTION | S5 | verified (N=100) | — | |
| 4 | "lỗi là thử lại ngay, không giới hạn… mỗi lần thử lại là thêm một request nữa đổ vào dịch vụ đang lỗi" | b3 | FACT | S1,S2,S3 | verified (S3 "frequent client retries can prevent the service from recovering"; S2 "retries can destabilize a system"; S4 "work amplification") | — | |
| 5 | Pseudo-code `lỗi -> thử lại ngay (không giới hạn)` | b3 hình | code | — | verified: khối code ghi "# pseudo-code, không chạy"; khớp chính sách A của mô phỏng. Cột on-screen chỉ ghi "Dòng code giả:" (mô tả cho storyboard) | minor | Bắt buộc hiện chữ "pseudo-code" trên hình cạnh dòng code (CLAUDE.md: code trên màn hình phải chạy được hoặc ghi rõ pseudo-code). |
| 6 | "Giây thứ 10, dịch vụ lỗi… tải đi từ 100 lên 600 req/s" ; chuỗi 100→200→…→600 | b4 | FACT (mô phỏng) | S5 | verified (giây 10..15 = 100,200,300,400,500,600) | — | |
| 7 | "Giây thứ 15, dịch vụ khoẻ lại. … tải cứ tăng tiếp" | b4 | FACT (mô phỏng) | S5 | verified (giây 15 = 600, 16 = 660, … +60/giây) | — | |
| 8 | "mô hình giả định: khi quá tải, nó chỉ xử lý được 40 req/s" | b4 VO + hình | ASSUMPTION | S5, S4 | verified là giả định tự chọn (OVERLOAD_GOODPUT=40; ngưỡng quá tải >150 req/s). Đã nêu rõ trên VO và hình. Thiếu ngưỡng 150 nên "quá tải" chưa có mốc | minor | Hình: "Giả định mô hình: khoẻ xử lý 150 req/s; quá tải (>150) chỉ còn 40 req/s". |
| 9 | "Request mới vẫn đến" (client không chờ, tải mới cố định 100/s) | b4 VO | ASSUMPTION | S5 | verified; đây là giả định thứ hai gây tăng không giới hạn ở A (mô hình mở), đã nói trong VO | — | |
| 10 | "Giới hạn thử lại tối đa 3 lần… tối đa 4 lần gọi nếu lần nào cũng lỗi" | b5 VO + hình | FACT (suy ra) | định nghĩa; S5 | verified: k=3 → ≤ k+1=4 lần/yêu cầu; mô phỏng B đỉnh 400 = 4,0x ở giây 13–15 đúng bằng 100 mới + 3 lớp retry. Đúng cho cả B/C/D/E (đều k=3). Có điều kiện "nếu mọi lần đều lỗi" và gắn "tối đa" nên không thành quy luật chung | — | |
| 11 | "tải đỉnh 400 req/s, và vẫn khoảng 335 sau khi dịch vụ đã khoẻ" | b5 | FACT (mô phỏng) | S5 | verified (B đỉnh 400; giây 17–44 dao động 325–346, giây 44 = 335) | — | |
| 12 | "Thêm backoff… và jitter… tải vẫn kẹt quanh 330" (C/D) | b6 | FACT (mô phỏng) | S5 | verified (C giây 25–44: 324–348, giây 44 = 328; D 319–357, giây 44 = 323). Đoạn giây 15–24 của C/D thấp hơn (259–336) nhưng "kẹt quanh 330" nói về trạng thái ổn định sau đó. Không gán hiệu ứng mô phỏng cho jitter (D đỉnh 357 > C 348 không được dùng) | — | |
| 13 | "backoff = giãn cách tăng dần", "jitter = độ ngẫu nhiên" | b6 | FACT | S1,S2,S3 | verified ("Jitter adds some amount of randomness to the backoff to spread the retries around in time"; S3 "Gradually increase the amount of time between attempts") | — | |
| 14 | "AWS… khi lỗi do quá tải, retry làm tăng tải có thể khiến tình hình tệ hơn đáng kể" | b7 VO + hình | FACT | S1 | verified nguyên văn: "When failures are caused by overload, retries that increase load can make matters significantly worse." | — | |
| 15 | "Google SRE nói retry có thể giữ backend ở trạng thái quá tải" | b7 | FACT | S2 | verified: "the retries themselves may be keeping the backend in an overloaded mode" (điều kiện trong nguồn: backend tốn tài nguyên cho request sẽ hỏng; VO giữ "có thể") | — | |
| 16 | "chỉ khi thêm ngân sách retry… hết ngân sách là thôi không thử lại, tải mới đỉnh 112 req/s rồi về 100" | b8 | FACT (mô phỏng) | S5; S2,S4 | verified số: E đỉnh 112, về 100 từ giây 16. "Chỉ khi" đúng trong 5 chính sách đã chạy (E = D + ngân sách; chưa chạy ngân sách đứng riêng) và có tiền tố "Trong mô phỏng". Tham số ngân sách (0,1 token, trần 10) tự chọn; chi phí 488 yêu cầu bị từ chối không được nhắc | minor | VO: "…tải mới đỉnh 112 req/s rồi về 100, đổi lại một số request bị từ chối sớm." Hoặc hình nhỏ: "Chi phí: một số request bị từ chối". |
| 17 | "Mức hồi phục còn tuỳ dịch vụ xử lý quá tải ra sao, đó là giả định của mô hình này" | b8 | ASSUMPTION | S5 graceful; S4 | verified, trung thực nhưng mơ hồ: biến thể graceful (quá tải vẫn xử lý 150) cho kết quả mọi chính sách đều hồi phục (A 10 s, B 4 s, C 12 s, D 10 s, E 1 s) mà script không nói. Kết luận chưa bị sai vì có hedge "chưa chắc" | minor | VO: "…Nếu dịch vụ quá tải mà vẫn xử lý được bình thường, trong mô phỏng mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này." |
| 18 | "ngân sách retry" là biện pháp được nguồn nêu | b8/b9 | FACT | S2,S4 | verified: S2 "Consider having a server-wide retry budget… if the retry budget is exceeded, don't retry; just fail the request."; S4 §5 "disable failover and retries or set a retry budget [4]" | — | |
| 19 | "Giới hạn số lần và giãn cách chưa chắc đủ. Hãy thêm ngân sách retry, để dịch vụ lỗi còn đường hồi phục." | b9 VO | OPINION | S2,S4,S5 | partially: nhãn OPINION chỉ có trong cột script; lời đọc là câu mệnh lệnh, không có dấu hiệu nghe được là khuyến nghị. Phạm vi đúng (hedge "chưa chắc", takeaway ghi "Trong mô phỏng này") | minor | VO: "Từ mô phỏng này, khuyến nghị của mình: giới hạn số lần và giãn cách chưa chắc đủ, hãy thêm ngân sách retry để dịch vụ lỗi còn đường hồi phục." |
| 20 | "Circuit breaker là chuyện của một tập khác." | b9 | teaser | — | verified: không có khẳng định kỹ thuật, không hứa số tập | — | |
| 21 | Cờ giả định ("Tình huống giả định — mô phỏng, không phải sự cố có thật" cố định từ frame 0) | cả tập | disclosure | publish-notes | verified: VO b1/b2/b4/b5/b8 nói giả sử/giả định/mô phỏng; không có công ty, sự cố, thời điểm thật. b4 (dòng 1–3), b6–b7 VO, b9 hình thiếu nhãn "(mô phỏng)" từng số, nhưng dòng cố định phủ cả tập | minor | Giữ dòng cố định; thêm "(mô phỏng)" vào hai dòng số của b4 cho đồng bộ với b2/b5. |

## Câu hỏi riêng của yêu cầu
1. **Số liệu:** mọi số trong script/hình khớp output (100→600; 2340 = 23,4x ở giây 44; B 400 rồi ≈335; C/D ≈330; E 112→100; lỗi giây 10–14; 150 khoẻ / 40 quá tải). Hệ số "3,4x" của B trong output là làm tròn 3,35; script không dùng.
2. **Giả định then chốt (goodput 40 khi quá tải):** được nêu trung thực ở b4 (VO + hình) và nhắc lại ở b8. Hai giả định khác cũng đã lộ ra: client mới luôn đến (mô hình mở), lỗi hoàn toàn 5 giây. Đáng lưu ý: 40 < 100 (tải bình thường) chính là điều làm vòng lặp tự duy trì; khi goodput không sụp thì mọi chính sách hồi phục (graceful). Đề xuất #8, #17 để người xem thấy rõ điều này.
3. **Phạm vi kết luận:** "chưa chắc đủ; cần ngân sách retry" được giới hạn đúng ("Trong mô phỏng này", hedge "chưa chắc", dòng "giả định của mô hình"), không phát biểu như quy luật chung. Nguồn S2/S4 hỗ trợ retry budget là biện pháp có thật; S4 cũng nêu biện pháp khác (giữ goodput cao khi quá tải, shed load) không nhắc trong tập, chấp nhận được vì tập có phạm vi hẹp.
4. **Jitter:** không bị gán hiệu ứng mô phỏng; chỉ định nghĩa theo S1. Đạt.
5. **Trích nguồn:** các câu S1/S2 trong b7 khớp nguyên văn. Câu "delay recovery" của S1 tồn tại ("They can even delay recovery by keeping the load high long after the original issue is resolved.") nhưng script không dùng. Không dùng 243x / 64 attempts. S3 (thundering herd, circuit breaker) chỉ làm nền. S4 xác nhận "sustaining effect", "work amplification" và "retry budget"; lưu ý ví dụ của S4 là goodput bằng 0, còn mô phỏng dùng 40 ("cùng ý tưởng", không phải cùng số), script không gán số 40 cho S4 trong lời đọc.
6. **Code:** chạy lại bằng `python3 -I`, output giống hệt, deterministic (seed 42), chỉ thư viện chuẩn. Khớp lời nói: có.
7. **Footer EXP** trong `series/tech-shorts/publish-notes.md` ("Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến…") nhất quán với script (giả định tổng hợp); publisher-prep phải chèn nguyên văn.
8. **pronunciation.tsv:** mọi số/thuật ngữ trong VO (2340, 23,4, req/s, 100, 600, 400, 335, 330, 112, 40, 15, 10, 5, 4, 3, 1, client, request, backend, AWS, SRE, Google, circuit breaker, retry/backoff/jitter) đều có dòng; trạng thái `ear?` cần nghe thử sau TTS. Không thiếu mục. Ghi chú: "23,4" đọc "hai mươi ba phẩy bốn" đúng.

## Code
- File: `research/code/retry_sim.py` · Môi trường: Python 3.9.6, chỉ `math/random/sys`, `-I` · Kết quả: giống `output.txt`, `output_graceful.txt` · Khớp lời nói: có

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook nêu đủ điều kiện (giả sử, 5 giây, mô phỏng), số khớp output. Chỉ cần thêm mốc "sau 44 giây, vẫn đang tăng" để số không bị đọc là đỉnh (#2). Tiêu đề "Một dòng retry khiến hệ thống sập dây chuyền" chấp nhận được vì là câu chuyện giả định đã gắn cờ; hệ thống "sập dây chuyền" ở đây thực chất là kẹt quá tải trong mô hình một tầng, nên giữ cờ giả định rõ ở mô tả.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh: không áp dụng (không EXPERIENCE; không tên công ty/sự cố thật)
- [x] Checklist bảo mật: không áp dụng (không phải SEC)

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 7 (#2, #5, #8, #16, #17, #19, #21)
- Gate: **passed**. Các minor nên được scriptwriter xử lý trước storyboard nhưng không chặn.

## Theo dõi sau gate (2026-11-28)
Scriptwriter đã áp dụng 7 đề xuất minor vào `script.vi.md` (v1 → v1.1), không đổi nội dung nào khác:
- #2 (b1): VO "…sau 44 giây tải đã lên 2340 req/s, gấp 23,4 lần bình thường, và vẫn đang tăng."; hình "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)".
- #5 (b3): hình hiện chữ "pseudo-code" cạnh dòng code (cột On-screen).
- #8 (b4): hình thêm "Giả định mô hình: khoẻ xử lý 150 req/s; quá tải (>150) chỉ còn 40 req/s" (4 dòng ≤ 27 ký tự, thay dòng giả định cũ trùng ý).
- #21 (b4): thêm "(mô phỏng)" vào hai dòng số (dòng "Giây 10…" và dòng "100 → … → 600 req/s").
- #16 (b8): VO "…rồi về 100, đổi lại một số request bị từ chối sớm."
- #17 (b8): VO thay câu mơ hồ bằng "Nếu dịch vụ quá tải mà vẫn xử lý được bình thường, trong mô phỏng mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này."
- #19 (b9): VO "Từ mô phỏng này, khuyến nghị của mình: giới hạn số lần và giãn cách chưa chắc đủ, hãy thêm ngân sách retry, để dịch vụ lỗi còn đường hồi phục." (giữ nhãn OPINION).
- Đồng bộ `pronunciation.tsv`: thêm 44, 150 (`ear?`). Số âm tiết VO 306 → 334.
- Ghi chú publish: cờ "tình huống giả định" phải nổi bật ở mô tả (tiêu đề "sập dây chuyền" mạnh so với mô hình một tầng).

## Theo dõi sau gate — rút gọn (2026-11-28)
`script.vi.md` v1.1 → v1.2 sau khi đo TTS (VO kết thúc 94,65 s, mục tiêu ≤ 82 s). Chỉ xoá/rút ngắn lời đọc; không thêm khẳng định hay số mới; cột On-screen không đổi (số vẫn hiện trên hình kèm "(mô phỏng)"). Số âm tiết VO 334 → 300; ước lượng VO kết thúc ≈ 79–80 s. Mọi cụm bị xoá/rút:
- b1: xoá "lên 2340 req/s," → còn "…sau 44 giây tải đã gấp 23,4 lần bình thường, và vẫn đang tăng." (giữ "Giả sử", "trong mô phỏng này", mốc "sau 44 giây", "vẫn đang tăng").
- b2: xoá câu "Bình thường dịch vụ nhận 100 req/s." (giữ "Tình huống giả định"; 100 req/s còn trên hình).
- b3: không đổi.
- b4: xoá "tải đi từ 100 lên 600 req/s" (chuỗi 100→600 còn trên hình, có "(mô phỏng)"). Giữ nguyên "Nhưng mô hình giả định: khi quá tải, nó chỉ xử lý được 40 req/s" và "Request mới vẫn đến".
- b5: xoá "đỉnh 400 req/s, và" → "Trong mô phỏng, tải vẫn khoảng 335 sau khi dịch vụ đã khoẻ." (đỉnh 400 còn trên hình). Giữ "tối đa 3 lần / tối đa 4 lần gọi nếu lần nào cũng lỗi".
- b6: không đổi.
- b7: xoá câu Google SRE ("Google SRE nói retry có thể giữ backend ở trạng thái quá tải."); giữ một trích dẫn AWS kèm nguồn, nguyên văn như v1.1. Thẻ Google SRE vẫn nằm ở cột On-screen (đã kiểm ở gate, không đọc thành lời nữa).
- b8: xoá từ "được" trong "xử lý được bình thường" → "xử lý bình thường". Giữ nguyên: "Trong mô phỏng", "chỉ khi thêm ngân sách retry", "đổi lại một số request bị từ chối sớm", "trong mô phỏng mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này".
- b9: không đổi (giữ "khuyến nghị của mình", "chưa chắc đủ", "Từ mô phỏng này").
- `pronunciation.tsv`: bỏ các dòng 2340, 600, 400, backend, SRE, Google (không còn trong VO).
Cần xác nhận lại: không mất hedge/flag nào (giả sử/giả định/mô phỏng, giả định 40 req/s, chi phí ngân sách, phụ thuộc giả định, OPINION).

## Delta rút gọn (2026-11-28, fact-checker độc lập)
Đối chiếu danh sách cắt với `script.vi.md` v1.2 và `assets/audio/vo.vi/vo.json` (83,02 s gồm outro).
- Phần chữ (`text`) khớp từng chữ với script v1.2; chỉ có các cắt trong danh sách, không có câu mới.
- Hedge/cờ còn đủ: "Giả sử" + "trong mô phỏng này" (nhịp 1); "Tình huống giả định" (nhịp 2); "mô hình giả định: khi quá tải, nó chỉ xử lý được 40 req/s" (nhịp 4); "Trong mô phỏng" (nhịp 5, 8); "chỉ khi thêm ngân sách retry" và chi phí "một số request bị từ chối sớm" (nhịp 8); "mọi chính sách đều hồi phục; kết quả phụ thuộc giả định này" (nhịp 8); "Từ mô phỏng này, khuyến nghị của mình ... chưa chắc đủ" (nhịp 9, OPINION).
- AWS còn nguyên văn v1.1 trong VO. Thẻ Google SRE chỉ còn trên hình (không đọc), đã kiểm ở gate. Hình vẫn mang "(mô phỏng)" cho các số 2340, 100 → 600, đỉnh 400/≈335, ≈330, 112 theo cột On-screen của script; dòng cố định "Tình huống giả định — mô phỏng, không phải sự cố có thật" giữ suốt tập.

### Lỗi mới
1. **MAJOR (render, hook nhịp 1):** `vo.json` ghi `tts_text`: "tải đã gấp \u0001mười lăm\u0002 lần bình thường". Số "23,4" KHÔNG được đổi thành "hai mươi ba phẩy bốn". Nguyên nhân: `apply_lexicon` (`scripts/tts/lib.py`) dùng khoá giữ chỗ `\u0001{i}\u0002`; khoá của "23,4" có chỉ số 15, nên dòng từ điển "15 → mười lăm" khớp luôn vào chữ số trong khoá và thay nó. Kết quả là giọng đọc "gấp mười lăm lần" (sai so với 23,4× trên hình, và là hook). Không do script; do pipeline TTS. Đề xuất: sửa `apply_lexicon` (khoá giữ chỗ không chứa chữ số thuần, ví dụ `\u0001a{i}b\u0002` hoặc dùng chữ cái) rồi tổng hợp lại nhịp 1 (và kiểm toàn bộ `tts_text` cho lỗi tương tự); tạm thời có thể đổi dòng từ điển hoặc viết thẳng "hai mươi ba phẩy bốn" vào VO để né. Sau khi render lại, nghe/ASR xác nhận "hai mươi ba phẩy bốn".
2. MINOR: nhịp 7 chỉ còn 1 câu đọc nhưng hình có 2 thẻ trích (AWS, Google SRE); thẻ Google không có lời đọc. Đề xuất: giữ thẻ nhưng làm nhẹ hơn thẻ AWS, hoặc bỏ thẻ Google khỏi hình để khỏi có trích dẫn mà không được đọc/nhấn.
3. MINOR: nhịp 5 nói "tải vẫn khoảng 335" không có đơn vị; số liệu "(mô phỏng)" ở hình. Đề xuất "tải vẫn khoảng 335 req/s".

- Kết luận: có 1 lỗi major (số sai trong giọng đọc hook). `status.yaml: gates.fact_check` đặt `failed` cho tới khi render lại và xác nhận lời đọc.

## Xác nhận sau sửa lỗi render (2026-11-28)
- Lỗi MAJOR (khoá giữ chỗ trong `apply_lexicon`) đã sửa ở `scripts/tts/lib.py`; đã render lại.
- `vo.json` nhịp 1: `tts_text` = "sau bốn mươi bốn giây tải đã gấp hai mươi ba phẩy bốn lần bình thường". ASR nhịp 1: "sau 44 giây tải đã gấp 23,4 lần bình thường" (khớp).
- Mọi nhịp 1-10: số trong `text` khớp `tts_text` (5 giây, 100 client, 1 request/giây, 10/15 giây, 40 req/s, 3 lần/4 lần gọi, 335, 330, 112, 100). Không còn 2340/600/400 trong lời đọc.
- Các lỗi MINOR 2, 3 giữ nguyên (không ảnh hưởng gate).
- Kết luận: không còn blocker/major. `gates.fact_check` = `passed`.

## Delta chữ trên hình (bản oscilloscope-math) — 2026-11-30
Phạm vi: chữ trên hình của `exports/exp01-mot-dong-retry-sap-day-chuyen.vi.mp4`; không kiểm lại nguồn. Đã chạy `python3 -I research/code/retry_sim.py` (khớp `output.txt` từng dòng) và `video/tools/check_data.py` ("check_data OK"). Đã trích 19 khung (0, 5, 9, 16, 24, 28, 30, 38, 41, 45, 46–48,2, 51, 55, 62, 66, 76, 85 s) và đọc chữ.

### 1. Số và định nghĩa chính sách (đối chiếu `POLICIES`, `output.txt`)
| Khẳng định trên hình | Kết quả |
|---|---|
| A = retry ngay, vô hạn; B = retry ngay, tối đa 3 lần; C = tối đa 3 + backoff mũ KHÔNG jitter; D = C + jitter; E = D + ngân sách retry (0,1 token/req, trần 10) | ĐÚNG, khớp `POLICIES`. Producer suy đúng (riêng "C/D = backoff ± jitter" đúng: C không jitter, D có jitter) |
| Giây 44: A 2340 (23,4x); B 335; C 328; D 323; E 100 | ĐÚNG |
| B đỉnh 400 (4,0x); E đỉnh 112 rồi 100 (về <= 1,1x từ giây 16) | ĐÚNG (khung giây 14 thấy đỉnh ~111–112 trên thang 5/DIV, hợp lý) |
| Lỗi giây 10–14 ("5 giây"), khoẻ lại giây 15; sức chứa 150, quá tải 40 req/s; 100 client x 1 req/s | ĐÚNG |
| A: 100→…→600 tại giây 15 | ĐÚNG |

### 2. `L(t) = 100 + R(t)` và `Δ = 235`
- `L(t) = 100 + R(t)`: ĐÚNG với mô hình. Trong `run()`: `batch = [0]*N + retries_in`, `offered = len(batch)`; cột "tải vào" = N + số retry đến (cột `retries_in`). Đúng cho cả A–E (E: request bị chặn bởi ngân sách không vào `pending`). Chú thích "L: tải vào · R: lượt thử lại đến" đúng. Lưu ý nhỏ: "100" là hằng số N của mô hình, hợp với dòng "100 client × 1 req/s" ở cảnh trước. Chấp nhận.
- `Δ = 235` = 335 − 100: số học đúng, có khung "Giây 44 (mô phỏng)". Chấp nhận được, kèm lưu ý ở mục I1 (Δ lấy B, không phải D).

### 3. Hàng `giây 44: B = 335 · C = 328 · D = 323` và nhãn "(mô phỏng)"
- Số đúng. Về nhãn: hàng nằm ngay dưới dòng "≈330 (mô phỏng)" cùng khối chữ, cùng nhịp gõ; người xem đọc là một khối nên tôi KHÔNG coi là thiếu nhãn (minor nếu muốn chặt: thêm "(mô phỏng)" cuối hàng, như hàng S9 đã có "Giây 44 (mô phỏng)").
- Phát hiện khác (I2): hàng này KHÔNG bao giờ hiện đủ trong bản render. Gõ từng ký tự bắt đầu ≈47,8 s, tới "B = 335 · C =" tại 48,12 s rồi bị xoá ở 48,16–48,2 s khi chuyển cảnh S7 (kiểm 48,04 / 48,08 / 48,12 / 48,16). Người xem chỉ thấy một mảnh dở dang trong ~0,3 s.

### 4. Đọc khung hình
- Cờ "Tình huống giả định — mô phỏng, không phải sự cố có thật": có từ frame 0 và ở mọi khung đã trích, kể cả khung STOP và outro. ĐẠT.
- Giả định mô hình (150 req/s, quá tải >150 còn 40 req/s): hiện ở S4 (khung 28 s, đang gõ) và S5; đường nét đứt "150" thấy ở khung 28. ĐẠT.
- AWS: thẻ "AWS Builders' Library: khi lỗi do quá tải, retry làm tăng tải có thể làm tệ hơn đáng kể" khớp script. Thẻ Google SRE chỉ có chữ, không có lời đọc (đã chấp nhận ở delta trước). ĐẠT.
- Khuyến nghị: nhãn "Khuyến nghị của mình" ngay trên dòng "Giới hạn lần + giãn cách chưa chắc đủ → thêm ngân sách retry" (S9). ĐẠT (OPINION được đánh dấu). Cờ giả định vẫn còn.
- Không có tên công ty/sự cố thật, không PII. Nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro. ĐẠT.
- Chữ ngoài bảng "Chữ mới": không phát hiện gì ngoài bảng (đã gồm `5 giây`, `150`, `suy ra từ định nghĩa`, `pseudo-code`, HUD, nhãn A–E).
- Số trong khung lệch cờ? Khung 9 s: dòng "(mô phỏng)" dưới "100 client × 1 req/s = 100 req/s" đang gõ, đủ ở khung sau; không phải lỗi.

### 5. `exports/subtitles_vi.srt` so với lời đọc
Nối toàn bộ dòng chữ của .srt (bỏ số thứ tự, mốc giờ) so với `text` các nhịp trong `assets/audio/vo.vi/vo.json`: giống từng ký tự (1427 = 1427 ký tự, chuẩn hoá khoảng trắng). ĐẠT. Phụ đề burn-in trên khung trùng .srt (đọc ở các khung đã trích).

### Lỗi / đề xuất
1. **MINOR (I1, rõ ràng của nhãn A–E, S9):** tên chính sách A, B, E có chữ đi kèm ở cảnh của chúng, nhưng C (backoff, KHÔNG jitter) không được định nghĩa ở đâu, kể cả lời đọc; S6 chỉ ghi "Thêm backoff + jitter" trong khi hiện ba đường B, C, D (C không có jitter). Không sai sự thật, nhưng người xem không biết C/D là gì; nhãn không có chú giải có thể gây hiểu nhầm là cả C và D đều "backoff + jitter". Đề xuất sửa chữ S6: "C: backoff · D: backoff + jitter — vẫn kẹt ≈330 (mô phỏng)" (hoặc hàng chú giải nhỏ "B: ngay · C: giãn · D: giãn + ngẫu nhiên"). Ở S9, hai con trỏ so B với E, trong khi lời khuyến nghị nói "giới hạn lần + giãn cách" (B chỉ có giới hạn lần, không có giãn cách): đề xuất đổi con trỏ sang D (Δ = 323 − 100 = 223) hoặc ghi "B (chỉ giới hạn lần)". Số hiện tại (235) vẫn đúng, chỉ là so sánh chưa khớp với câu khuyến nghị.
2. **MINOR (I2, lỗi dựng):** hàng `giây 44: B = 335 · C = 328 · D = 323` bị cắt giữa chừng khi chuyển cảnh (không bao giờ hiện đủ). Đề xuất: gõ sớm hơn ≥ 0,6 s hoặc kéo dài cảnh S6; nếu không kịp thì bỏ hàng đó (không mất thông tin vì lời đọc chỉ nói "quanh 330"). Thêm "(mô phỏng)" cuối hàng nếu giữ.
3. **MINOR:** nhãn hàng "Giây 44: …" ở S1 ≈ "23,4×" giữ nguyên là đúng (output ghi 23,4x).

### Kết luận delta
Không có blocker/major: mọi số và mô tả chính sách khớp mã và output; `L(t) = 100 + R(t)` và `Δ = 235` đúng; cờ giả định, AWS, nhãn OPINION, SRT đều đạt. 2 minor (chú giải C/D và so sánh B–E; hàng số S6 bị cắt). `status.yaml: gates.fact_check` giữ `passed`.

## Delta chữ sau sửa (2026-11-30)

Phạm vi: chữ mới/đổi sau "Sửa sau QA lần 1" (S6, S9–S10, hàng bị bỏ, nhãn `100 req/s`). Không kiểm lại nguồn. Chạy lại `python3 -I research/code/retry_sim.py` và `python3 -I video/tools/check_data.py` (check_data OK: A 2340@44 · B peak 400 / 335@44 · C 328 / D 323 · E peak 112 -> 100).

| Chữ trên hình | Đối chiếu | Verdict |
|---|---|---|
| `D = 323 · E = 100 · Δ = 223 req/s`, nhãn `Δ = 223` (S9–S10) | D giây 44 = 323, E = 100 (output sim), 323 − 100 = 223; có khung "Giây 44 (mô phỏng)" | ĐÚNG |
| S9 so D với E vs lời "giới hạn số lần và giãn cách chưa chắc đủ… ngân sách retry" | D = tối đa 3 lần + backoff + jitter, E = D + ngân sách; so D–E đúng đúng cặp "đã giới hạn + giãn cách" vs "thêm ngân sách" | KHỚP (sửa I1 đạt) |
| `C: backoff ·` / `D: backoff + jitter —` / `vẫn kẹt ≈330 (mô phỏng)` (S6) | C = 328, D = 323, B = 335 (khối bên trên); C = backoff không jitter, D = + jitter khớp `POLICIES`; không câu nào gán tác dụng cho jitter | ĐÚNG, không thổi phồng jitter |
| Hàng `giây 44: B = 335 · C = 328 · D = 323` | Không còn trong khung 46 s, 47,2 s, 48,2 s; không bị cắt dở | ĐÃ BỎ (I2 đạt) |
| `100 req/s` nét đứt ở S1–S5 | Thấy ở khung 3 s và 32 s; = N của mô hình, có trong script | ĐÚNG |

Đọc khung (đã xem 0, 3, 6, 12, 30, 32, 42, 44, 46, 47,2, 48, 48,2, 72, 76, 80, 84 s): cờ "Tình huống giả định — mô phỏng, không phải sự cố có thật" có ở mọi khung; S6 có đủ ba dòng sau ~47 s, biến mất sạch khi sang S7; S9 nhãn "Khuyến nghị của mình" còn, B và C mờ, D và E sáng; S10 có "Giọng đọc tạo bằng TTS (AI)". Không thấy chữ nào ngoài bảng storyboard. `exports/subtitles_vi.srt` = `vo.json` (1116 = 1116 ký tự, chuẩn hoá khoảng trắng): ĐẠT. Không PII, không tên công ty, không nội dung tấn công.

### Lỗi
1. **MINOR (I3):** hai ký hiệu cuối dòng "·" (sau C) và "—" (sau D) trông như chú giải kiểu nét, nhưng đảo ngược với hình: C là nét đứt dài, D là nét chấm; "·" gợi chấm (D), "—" gợi liền/đứt dài (C). Nếu chỉ là trang trí thì vô hại; nếu người xem đọc như ký hiệu, sẽ gán nhầm đường. Đề xuất: bỏ hai ký hiệu ("C: backoff" / "D: backoff + jitter"), hoặc đổi cho khớp (C: "– –", D: "· · ·"). Không ảnh hưởng số liệu.
2. **MINOR (ghi nhận):** dòng "vẫn kẹt ≈330" đứng dưới D, có thể đọc là chỉ nói về D; thực tế đúng cho cả B, C, D (335/328/323). Nếu muốn chặt: "B, C, D: vẫn kẹt ≈330 (mô phỏng)".

### Kết luận delta
Không có blocker/major. Số liệu, so sánh D–E và nhãn chính sách đúng với mô phỏng; I1 và I2 đã được xử lý. 2 minor (I3, ghi nhận). `status.yaml: gates.fact_check` giữ `passed`.
