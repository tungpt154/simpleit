# Fact-check — 2026-117-swe11-retry-exponential-backoff

- **Script đã kiểm:** script.vi.md (v1, 9 beat, ~271 từ viết)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-10
- **Kết quả:** v1 failed (1 major); v2 PASSED (xem "Kiểm lại v2")

## Nguồn đã tự mở lại (2026-12-10)
- S1/S4: RFC 9110 bản .txt tải về và đọc: §9.2.2 (dòng ~3863-3890), §10.2.3 (dòng ~4799-4822), §15.6.4 (dòng ~7886). Khớp sources.md.
- S5: RFC 6585 §4. Khớp: 429 = rate limiting, "MAY include a Retry-After".
- S2: bài AWS. Đọc được: "capped exponential backoff means that clients multiply their backoff by a constant after each attempt, up to some maximum value" và "there are still clusters of calls". Bối cảnh OCC đúng. Công thức là hình, không đọc được, đúng như researcher ghi; script không trích công thức.
- S3: Google Cloud Storage (URL nay chuyển sang docs.cloud.google.com, nội dung còn nguyên). Khớp: 408/429/5xx là lỗi tạm thời; lỗi xác thực/yêu cầu không hợp lệ là lỗi vĩnh viễn, retry "might result in ... an infinite loop"; "Retrying requests immediately or with very short delays can lead to cascading failures"; nên dùng exponential backoff with jitter. Lưu ý S3 là docs của một sản phẩm (Cloud Storage), script khái quát ra mọi dịch vụ.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Dịch vụ đang quá tải và trả về lỗi 503." | B1 VO + hình | ASSUMPTION | S4 | verified (503 = quá tải tạm thời/bảo trì); đã cờ "giả định" | — | Giữ |
| 2 | "Nếu nhiều client cùng thử lại ngay, dịch vụ đã chật lại bị dội thêm." / hình "Thử lại ngay → quá tải thêm" | B1 | FACT | S3 | partially: S3 nói retry ngay/trễ rất ngắn "can lead to cascading failures" (có thể), hình viết như chắc chắn | minor | Hình: "Thử lại ngay → có thể quá tải thêm" |
| 3 | "Lỗi tạm thời như 408, 429 hay 5xx thì đáng thử." | B2 | FACT | S3 | verified theo S3; khái quát "5xx" là mọi 5xx (vd 501) chưa có nguồn riêng | minor | Thêm "thường" ("thường đáng thử") |
| 4 | "Lỗi vĩnh viễn, như sai quyền hoặc yêu cầu không hợp lệ, thử lại vẫn thất bại." | B2 | FACT | S3 | verified (không nêu 404, tốt) | — | Giữ |
| 5 | "Thao tác cũng cần idempotent: gửi nhiều lần cho cùng tác dụng như gửi một lần." | B3 | FACT | S1 | verified (RFC: "intended effect"; log vẫn có thể ghi riêng) | minor | Nên nói "tác dụng dự kiến" nếu còn chỗ; không bắt buộc |
| 6 | "Với thao tác không idempotent, đừng tự động thử lại nếu chưa chắc an toàn." | B3 | FACT | S1, S3 | verified: RFC "SHOULD NOT ... unless" + S3. "đừng" mạnh hơn SHOULD NOT một chút | minor | "nên tránh tự động thử lại" |
| 7 | "Exponential backoff nghĩa là mỗi lần lỗi, chờ lâu hơn theo cấp số nhân, tới một mức trần." | B4 | FACT | S2, S3 | verified (S2: nhân hằng số, tới tối đa) | — | Giữ |
| 8 | "Giả định bắt đầu 1 giây, nhân đôi, trần 30 giây." | B4 | ASSUMPTION | — | verified là giả định, đã cờ trong lời và hình | — | Giữ |
| 9 | "Mức chờ tối đa là 1, 2, 4, 8, 16, 30." | B4 | FACT (code) | D1 | verified: `backoff_ceiling` cho [1,2,4,8,16,30,30] | minor | Xem #20: với giới hạn 5 lần chỉ có 4 lần chờ (1,2,4,8), mức 16 và 30 không bao giờ xảy ra trong ví dụ. Không sai, nhưng hơi lệch ví dụ; cân nhắc nâng giới hạn lên 7 lần hoặc nói rõ "mức trần có thể tới 30" |
| 10 | "Nếu ba client lỗi cùng lúc, cả ba vẫn thử lại cùng lúc ở giây 1, 3, 7, 15." | B5 | FACT (code) | D1, S2 | verified: output `[1,3,7,15]` x3 (lần chờ cộng dồn, giả định phản hồi tức thì) | minor | Hình ghi "tại giây 1, 3, 7, 15" (cộng dồn) để không nhầm với dãy 1,2,4,8 ở B4; thêm nhãn "giả định" trên hình B5 (brief yêu cầu cờ suốt thời gian hiển thị) |
| 11 | "Bài của AWS gọi hiện tượng này là các cụm lần gọi." | B5 | FACT | S2 | verified ("clusters of calls"). Lưu ý bài AWS là mô phỏng OCC, không phải HTTP retry; script không nói ngược lại | — | Giữ; không thêm "thundering herd" |
| 12 | "Thêm jitter, tức là chút ngẫu nhiên vào khoảng chờ." | B6 | FACT | S2, S3 | partially: jitter = ngẫu nhiên đúng (S2, S3). Nhưng code là biến thể tự viết, ngẫu nhiên đều trong [0, trần], không phải "chút"; script không nói rõ là biến thể minh hoạ, không phải công thức AWS | minor | Đổi "chút ngẫu nhiên" thành "một khoảng ngẫu nhiên"; trên hình ghi "giả định" và/hoặc "minh hoạ, một cách làm jitter" |
| 13 | "Chạy thử với ba client, lần thử lại đầu rơi vào giây 0.3, 0.5 và 0.0." / hình "0.3 s · 0.5 s · 0.0 s" | B6 | FACT (code) | D1 | partially: output seed 7 đúng là [0.3, 0.5, 0.0] (giá trị thật 0.3238, 0.5359, 0.0375). Nhưng "0.0" là làm tròn của 0.037 s và đọc ra thành "thử lại ngay lập tức", mâu thuẫn với B1 (thử lại ngay là xấu) và dễ dạy sai rằng jitter có thể = 0. Cả ba đều trong 0.5 s nên "tản ra" yếu | **major** | Chọn seed/mẫu khác không ra ~0 (hoặc hiển thị 2 chữ số: 0.32 / 0.54 / 0.04 và nói "gần 0"). Tốt hơn: hiển thị nhiều lần thử (ví dụ seed 7: 0.3, 0.6, 3.2, 3.8 / 0.5, 1.3, 1.5, 5.6 / 0.0, 0.9, 1.2, 1.9) hoặc chọn seed cho khoảng cách rõ. Cập nhật `onscreen_backoff.py` + assert tương ứng. Không dùng 0.0 |
| 14 | "Các lần gọi tản ra." | B6 | FACT | S2 | verified (S2: jitter spreads calls) | — | Giữ |
| 15 | "Nếu server gửi header Retry-After, hãy tôn trọng nó." | B7 | OPINION (gắn nhãn FACT) | S4, S5 | partially: RFC chỉ nói server MAY gửi và dùng để "suggest" thời gian chờ; không có yêu cầu client phải theo. "hãy tôn trọng" là khuyến nghị của tác giả nhưng nhãn bảng ghi FACT | minor | Đổi nhãn thành [OPINION] hoặc đổi lời: "RFC cho phép server gửi header Retry-After để gợi ý thời gian chờ; nên cân nhắc dùng nó"; không nói như thể RFC bắt buộc |
| 16 | "Giá trị là số giây hoặc một mốc ngày giờ." / hình "Retry-After: 120" | B7 | FACT | S4 | verified (HTTP-date / delay-seconds; ví dụ 120 có trong RFC) | — | Giữ |
| 17 | "Cuối cùng, đặt giới hạn. Ở ví dụ này, thử tối đa 5 lần rồi báo lỗi." | B8 | ASSUMPTION | S3, D1 | verified: 5 là giả định đã cờ; code: 5 lần gọi tổng (gồm lần đầu) → 4 lần chờ | minor | Nói rõ "5 lần gọi, gồm lần đầu" |
| 18 | "Thử mãi có thể thành vòng lặp vô tận." | B8 | FACT | S3 | verified (S3 nói về retry lỗi vĩnh viễn → infinite loop; với lỗi tạm thời kéo dài cũng hợp lý nhưng S3 nêu cho lỗi vĩnh viễn) | minor | Giữ được; nếu muốn chặt: "Thử mãi không có giới hạn có thể thành vòng lặp vô tận" |
| 19 | "Theo mình, không có con số chuẩn cho mức bắt đầu, trần hay số lần. Hãy chỉnh theo dịch vụ của bạn." / hình "Không có con số chuẩn" | B9 | OPINION | — (S3 có cấu hình khác nhau giữa các thư viện: ví dụ C++ 1 s, trần 1 phút, hệ số 3; Go 2 s, 60 s, hệ số 3) | verified là OPINION, VO có "Theo mình" và nhãn bảng đúng | minor | Hình thiếu dấu hiệu opinion: thêm "Theo mình:" trước dòng hình. Thêm [OPINION] đã đủ trong script |
| 20 | Hình/lời: mọi con số 1 s, trần 30 s, 5 lần | B4, B8 | ASSUMPTION | — | verified: có cờ "giả định" trong lời (B1, B4, B8) và hình (B1, B4, B8). Thiếu cờ trên hình B5, B6 | minor | Thêm huy hiệu "giả định" bền vững suốt B4-B8 (brief yêu cầu) |

## Code
- Files: `research/code/backoff.py`, `verify.py`, `onscreen_backoff.py`, `output.txt` · Môi trường: Python 3.9.6 macOS, chạy bằng `python3 -B` từ thư mục code (chạy với `-I` lỗi import do `-I` bỏ thư mục script khỏi sys.path; không phải lỗi code).
- Kết quả chạy lại: `verify ok`, `onscreen ok`; output trùng `output.txt` (ceilings [1,2,4,8,16,30,30]; no_jitter [1,3,7,15] x3; jitter [[0.3,0.6,3.2,3.8],[0.5,1.3,1.5,5.6],[0.0,0.9,1.2,1.9]]).
- Khớp lời nói: có, về số (0.3/0.5/0.0 đúng). Vấn đề là cách trình bày 0.0 (#13), không phải sai số.
- Jitter trong code là biến thể tự viết (`rng.uniform(0, ceiling)`), không phải công thức AWS. Script không gán nó cho AWS (tốt); chưa nói rõ là biến thể minh hoạ (#12).
- Code trong `call_with_retry` dùng `max(wait, retry_after)`: hành vi tự chọn của ví dụ, không phải yêu cầu RFC; script chỉ nói "hãy tôn trọng" (#15). Code không hiện trên màn hình ở script này (chỉ chữ/số).

## Hook & tiêu đề
- Hook (B1): được nội dung chứng minh: có. Không clickbait; "ví dụ giả định" nêu ngay. Phương án B/C cũng được chứng minh (S3, S2).
- Tiêu đề SWE-11 "Retry đúng cách: exponential backoff": phù hợp.

## Độ dài VO
- Đếm lại: 271 từ viết (B1 31, B2 35, B3 31, B4 40, B5 36, B6 31, B7 19, B8 26, B9 22).
- Có ~20 token số (503, 408, 429, 5xx, 1, 30, 1,2,4,8,16,30, 1,3,7,15, 0.3, 0.5, 0.0, 5) khi đọc thành chữ sẽ thêm khoảng 30-45 âm tiết, nên thực tế ~300-315 âm tiết; ở tốc độ 3,3 từ/s sẽ ~90-95 s, vượt mục tiêu 82 s (tuyệt đối 100 s). Nguy cơ cao, chưa đo TTS thật.
- Mức độ: minor (vấn đề sản xuất, không sai sự thật). Đề xuất chỉ xoá/rút ngắn, ưu tiên: (a) B2: bỏ "hay 5xx"→ giữ nhưng bỏ "như sai quyền hoặc yêu cầu không hợp lệ" nếu hình đã có; (b) B3: rút câu 2 còn "Không idempotent thì đừng tự thử lại nếu chưa chắc."; (c) B5: bỏ "Bài của AWS gọi hiện tượng này là các cụm lần gọi." chỉ nếu cần (giữ nguồn trên hình nếu thích); (d) B8: bỏ "Thử mãi có thể thành vòng lặp vô tận." (hoặc rút "Thử mãi có thể thành vòng lặp vô tận" thay "Hết lượt thì báo lỗi"); (e) B6: không liệt kê ba số trong lời mà để trên hình. Đo lại bằng TTS sau khi sửa.
- Phát âm (chỉ ghi nhận): `pronunciation.tsv` còn nhiều dòng `ear?`; cần en_check và người nghe duyệt.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII; không có tên công ty/khách hàng; ví dụ giả định, không có EXPERIENCE.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không phải SEC; không có exploit, CVE).
- Nguồn bên thứ ba: Google/AWS chỉ dẫn nguồn bằng tên, không dùng logo/ảnh; nếu storyboard dùng logo cần ghi license.

## Tổng kết
- Blocker: 0 · Major: 1 (#13, "0.0 giây") · Minor: 11 (#2, 3, 5, 6, 9, 10, 12, 15, 17, 18/19/20 gộp xem bảng; độ dài VO)
- Cần sửa để pass: #13 (bắt buộc). Nên sửa cùng lượt: #12, #15 (nhãn OPINION cho "hãy tôn trọng"), cờ "giả định" B5/B6, cắt độ dài.
- Sau khi scriptwriter sửa, cần fact-check lại các beat đã đổi (B5, B6, B7 và số mới từ `onscreen_backoff.py`).

## Sửa sau lần fact-check 1 (scriptwriter, 2026-12-10)
Chỉ thu hẹp/làm rõ/xoá; không thêm khẳng định. Gate không đổi.
- #13 (major): B6 VO bỏ đọc ba số ("lần thử lại đầu rơi vào giây 0.3, 0.5 và 0.0" bị cắt). Hình nay hiện 3 dòng x 4 lần thử (cộng dồn): 0.3·0.6·3.2·3.8 / 0.5·1.3·1.5·5.6 / <0.1·0.9·1.2·1.9. Không còn "0.0"; 0.0375 hiện "<0.1" (hàm `show()`). `onscreen_backoff.py` thêm assert giá trị 2 chữ số [0.32, 0.54, 0.04] cho lần đầu và assert chuỗi hiển thị. Seed 7 giữ nguyên. CHƯA CHẠY LẠI: môi trường agent sửa không có shell; cần chạy `python3 -B onscreen_backoff.py` và cập nhật `output.txt`.
- #12: B6 "chút ngẫu nhiên" -> "một khoảng ngẫu nhiên"; hình thêm "(minh hoạ, giả định)".
- #15: B7 "hãy tôn trọng nó" -> "RFC cho phép server gửi header Retry-After để gợi ý thời gian chờ. Nên cân nhắc dùng nó."; hình "Theo mình: nên cân nhắc dùng"; nhãn thêm OPINION.
- #3: B2 "5xx thì đáng thử" -> "5xx thường đáng thử" (VO + hình).
- #6: B3 câu 2 "Với thao tác không idempotent, đừng tự động thử lại nếu chưa chắc an toàn." -> "Không idempotent thì nên tránh tự thử lại nếu chưa chắc." (cắt "an toàn", "tự động").
- #2: B1 "dịch vụ đã chật lại bị dội thêm" -> "dịch vụ đã chật có thể bị dội thêm"; hình "Thử lại ngay → có thể quá tải thêm".
- #10/#20: B5 hình "tại giây 1, 3, 7, 15" + nhãn "Giả định"; B5 cắt câu "Bài của AWS gọi hiện tượng này là các cụm lần gọi." khỏi VO (giữ "AWS: clusters of calls" trên hình). Ghi chú storyboard: huy hiệu "Ví dụ giả định" bền suốt B4-B8.
- #9/#17: B4 VO cắt "Mức chờ tối đa là 1, 2, 4, 8, 16, 30." (dãy chỉ còn trên hình, ghi chú chỉ dùng 4 mức đầu). B8 "thử tối đa 5 lần rồi báo lỗi" -> "tối đa 5 lần gọi, gồm lần đầu, rồi báo lỗi".
- #18: B8 cắt câu "Thử mãi có thể thành vòng lặp vô tận."
- #19: B9 hình thêm "Theo mình:".
- Độ dài: VO 271 -> khoảng 236 từ viết, giảm thêm các token số đọc to. Chưa đo TTS.

## Kiểm lại v2 (fact-checker độc lập, 2026-12-10)
**Kết quả: PASSED** (0 blocker, 0 major, 0 minor chặn).
- Chạy lại `python3 -B verify.py` -> `verify ok`; `python3 -B onscreen_backoff.py` -> `onscreen ok`. Output khớp `onscreen_output.txt`: jitter [[0.3,0.6,3.2,3.8],[0.5,1.3,1.5,5.6],[0.0,0.9,1.2,1.9]], hiển thị [[0.3,0.6,3.2,3.8],[0.5,1.3,1.5,5.6],[<0.1,0.9,1.2,1.9]]; no_jitter [1,3,7,15] x3; ceilings [1,2,4,8,16,30,30]. Chuỗi trên hình B6 và B5 khớp từng số. (`output.txt` cũ chưa có khóa "onscreen"; không ảnh hưởng, chỉ nên cập nhật cho sạch.)
- Major #13 đã hết: VO B6 không còn đọc số; hình không còn "0.0", giá trị 0.0375 hiện "<0.1" (đúng, <0.1). Không có số ≈0 gây hiểu "thử lại ngay". Dòng 3 vẫn tản (0.04 -> 0.9 -> 1.2 -> 1.9).
- Minor đã áp đúng: #2 (B1 "có thể"), #3 ("thường"), #6 (B3 "nên tránh"), #9/#17 (B4 bỏ dãy đọc to; B8 "5 lần gọi, gồm lần đầu"), #10/#20 (B5 giây 1,3,7,15 + "Giả định"; ghi chú huy hiệu bền B4-B8), #12 ("một khoảng ngẫu nhiên", "minh hoạ, giả định"), #15 (B7 "RFC cho phép ... gợi ý", [OPINION] "Theo mình"), #18 (cắt), #19 ("Theo mình:" trên hình B9).
- Không có khẳng định mới; các cụm bị cắt chỉ làm gọn, không mất hedge/cờ giả định (B1, B4, B8 vẫn nói "giả định/ví dụ này"; B5, B6 có cờ trên hình + huy hiệu bền).
- Nhất quán 5 lần gọi vs dãy chờ: 5 lần gọi = 4 lần chờ (1,2,4,8), cộng dồn 1,3,7,15; hình B6 có 4 mốc/client khớp; 16 và 30 là trần chỉ trên hình, ghi chú storyboard đã nói rõ.
- [OPINION] đúng chỗ: B7 và B9 (VO "Theo mình" + hình "Theo mình:"; B7 VO nói "Nên cân nhắc dùng nó" không có "Theo mình" trong VO, chỉ trên hình; lưu ý nhỏ, chấp nhận vì nhãn bảng OPINION và đã đánh dấu hình).
- Đếm từ VO thực tế: 239 (B1 32, B2 35, B3 27, B4 29, B5 24, B6 22, B7 28, B8 20, B9 22); script ghi ~236, sai lệch không đáng kể. Chưa đo TTS (mục tiêu <=82 s); việc của production; số đọc to còn 503, 408, 429, 5xx, 1 giây, 30 giây, 5, giây 1,3,7,15.
- Bảo mật/PII/ẩn danh: không đổi, không áp dụng.

## Ghi chú production (2026-12-10, motion-producer; không đổi nội dung kỹ thuật)
- TTS Hải Đăng đo được: VO kết thúc 64,9 s, tổng cả outro 67,6 s (mục tiêu <= 82 s). **Không cắt chữ nào** của script.
- `output.txt` đã cập nhật (có khoá "onscreen"). `pronunciation.tsv`: "idempotent" đọc `idem potent`, "Retry-After" đọc `retry, after`, "exponential backoff" đọc `exponential back off`, "5xx" đọc `five x x`, "RFC" đọc `R F C`, "3" -> `ba` (sót ở lần render đầu, đã sửa và render lại). Chỉ là cách phát âm, không phải nội dung.
- Chữ/hình mới trên màn hình cần delta fact-check: xem bảng "Chữ trên màn hình" (cột N) và mục "Hình (không chữ)" trong `storyboard.md`. Đáng chú ý: nhãn `client 1/2/3`, `tải`, `Không idempotent`, `TIME/DIV x s`; xung thêm ở giây 0 (lần gọi đầu) ở nhịp 5-6; cột "tải" có cột cao 4 ở giây ~0 ở nhịp 6 (3 lần gọi đầu + lần thử lại 0.04 s của client 3); xung giây 120 ở nhịp 7; họ ba đường trần tham số khác (không số) ở nhịp 9.

## Delta fact-check chữ/hình trên màn hình (fact-checker độc lập, 2026-12-10)
**Kết quả: PASSED** (0 blocker, 0 major; 4 minor/ghi chú, không bắt buộc sửa). `gates.fact_check` giữ `passed`.

Cách kiểm: đọc chữ thật trong `video/film.js` (các lệnh `txt/ttl/row/chLabel/beamWrite`), đối chiếu storyboard cột N; chạy lại `python3 -B verify.py` -> `verify ok`, `python3 -B onscreen_backoff.py` -> `onscreen ok`, output trùng `onscreen_output.txt` (diff rỗng); trích frame từ `exports/swe11-retry-exponential-backoff.vi.mp4` tại 2 s, 24,5 s, 44,9 s, 52 s, 62 s; mở lại RFC 9110 .txt (§9.2.2 dòng ~3883, §10.2.3 dòng ~4799-4822).

| # | Chữ/hình | Đối chiếu | Verdict | Mức | Ghi chú / đề xuất |
|---|---|---|---|---|---|
| 1 | `client 1/2/3`, `tải` (nhịp 1, 5, 6; `client 1` ở 7, 8) | film.js `CLI`, `chLabel`; frame 2 s, 44,9 s | verified: nhãn mô tả, không chứa số liệu | — | Giữ |
| 2 | `Tạm thời` / `Vĩnh viễn` (nhãn kênh, nhịp 2) | Lặp từ khoá hai dòng tiêu đề (S3: 408/429/5xx tạm thời; lỗi quyền/yêu cầu sai vĩnh viễn); tiêu đề có "thường đáng thử" | verified | — | Giữ. Hình "Tạm thời" lỗi-lỗi-thành công là minh hoạ, không có số |
| 3 | `Không idempotent` (nhãn kênh nhịp 3) + bậc thang tăng mỗi xung | VO "Không idempotent thì nên tránh tự thử lại nếu chưa chắc" và tiêu đề hình "Không chắc → nên tránh tự thử lại" (hedge có). RFC 9110 §9.2.2: "A client SHOULD NOT automatically retry a request with a non-idempotent method unless it has some means to know that the request semantics are actually idempotent ... or ... the original request was never applied" | verified; hedge đúng mức (nhãn không nói "cấm", tiêu đề có "nên", "không chắc") | minor (ghi chú) | Bậc thang "mỗi xung một bậc" là minh hoạ trường hợp xấu nhất (vd. trừ tiền hai lần), không phải thao tác không idempotent nào cũng đổi trạng thái mỗi lần. Không sửa; nếu muốn chặt hơn, thêm chữ "ví dụ" vào tiêu đề nhịp 3 |
| 4 | `TIME/DIV 0.5 / 2 / 1 / 20 s` | `labLevel(wb)`: lấy mức lưới lớn nhất sao cho >= 5 ô trong cửa sổ; = bước lưới vẽ thật (cửa sổ 4 s -> 0.5; 16.5 -> 2; 6.5 -> 1; 130 -> 20); ẩn ở nhịp 4 và 9 (không có trục thời gian) | verified: số khớp lưới; không phải tham số retry | minor (rủi ro đọc nhầm) | Nhịp 6 "TIME/DIV 1 s" trùng số base=1 s, nhịp 7 "TIME/DIV 20 s" đứng cạnh "Retry-After: 120". Người xem có thể tưởng là tham số. Giảm nhẹ: nhãn kiểu thiết bị, chữ nhỏ góc phải, huy hiệu "Ví dụ giả định" bền. Đề xuất (không bắt buộc): đổi nhãn thành "ô lưới 1 s" hoặc làm mờ hơn |
| 5 | Nhịp 1: ba kênh gọi lại 6 lần cách đều ~0,7 s (0.3, 1.0 ... 3.8), cùng trùng; tải cao 3 mỗi xung | film.js `P1`; frame 2 s; không có số trên hình ngoài lưới 0.5 s/ô; chữ "có thể quá tải thêm" (hedge S3) | verified: minh hoạ "thử lại ngay"; khoảng 0,7 s không phải khuyến nghị; có huy hiệu giả định | — | Giữ |
| 6 | Nhịp 5-6: xung thêm ở giây 0 (lần gọi đầu) | `pos(i,0)=0`; VO nhịp 5 "ba client lỗi cùng lúc"; mốc 1,3,7,15 = cộng dồn 1, 1+2, 1+2+4, 1+2+4+8 khớp `PLAIN` | verified | — | Giữ. Giả định phản hồi tức thì đã có ở ghi chú; huy hiệu bền |
| 7 | Nhịp 6: cột "tải" cao 4 ở giây ~0 | `data.json` jit[2][0]=0.04; thuật toán cộng xung trong ±0,05 s -> 3 lần gọi đầu + lần thử lại 0,04 s của client 3 = 4 (frame 44,9 s: cột tải thứ nhất cao nhất, các cột còn lại cao 1). Khớp `onscreen_backoff.py` (RAW[2][0]=0.04, hiển thị `<0.1`). Số đúng, nhưng 2 điều lệch: (a) `storyboard.md` bảng nhịp 6 ghi "cột tải còn cao 1" nhưng thực tế cột đầu cao 4; (b) hình có thể làm người xem hiểu "jitter vẫn cho client 3 thử lại gần như ngay, tải lại 4" ngược với lời "tản ra" | verified số; hiểu sai có thể | minor | Hành vi này đúng với "full jitter" `uniform(0, trần)` (có thể ra gần 0), nên không sai kỹ thuật, và dòng chữ `<0.1` cho thấy rõ. Đề xuất: (1) sửa storyboard cho khớp ("cột tải 4 ở giây ~0, còn lại 1"); (2) nếu muốn tránh hiểu nhầm, đổi seed hoặc nói rõ trong VO/hình rằng jitter chỉ giảm chứ không loại hẳn trùng; không bắt buộc cho gate này |
| 8 | Nhịp 7: con trỏ 0 -> 120 s, xung ở 120, xung mờ 1 s bị thay | `call_with_retry`: `wait=max(wait, retry_after)` (backoff.py); RFC 9110 §10.2.3 ví dụ `Retry-After: 120` (dòng 4822) và nội dung "indicate how long the user agent ought to wait" (khớp "gợi ý"); VO "gợi ý", hình "Theo mình: nên cân nhắc dùng" | verified | — | Hình cho thấy client tuân thủ 120 s, đó là lựa chọn của demo (S2/D1), không phải bắt buộc của RFC; VO đã nói "gợi ý" và "Theo mình". Chấp nhận. "Giá trị là số giây hoặc ngày giờ" khớp §10.2.3 |
| 9 | Nhịp 9: ba đường trần (0.5,8), (1,30), (2,120), trục log, không số | `data.json` fan: [.5,1,2,4,8,8,8], [1,2,4,8,16,30,30], [2,4,8,16,32,64,120] = `min(cap, base*2^n)`; frame 62 s: không có nhãn số/tên nhà cung cấp; tiêu đề "Theo mình: không có con số chuẩn"; huy hiệu ẩn (chủ ý, nêu ở storyboard) | verified: tham số tự đặt, không bị gắn là mặc định của thư viện/nhà cung cấp | — | Giữ. Chỉ khẳng định "không có chuẩn", đúng tinh thần |
| 10 | Huy hiệu "Ví dụ giả định" nhịp 4-8 | `flagA = iv(0,beat2) ∪ iv(beat4,beat9)`; frame 44,9 s, 52 s đều thấy huy hiệu | verified: bền suốt nhịp 4-8 và nhịp 1 | — | Giữ. Ẩn ở nhịp 2, 3, 9 là chủ ý, có ghi trong storyboard |
| 11 | "Theo mình:" nhịp 7 và 9 | film.js dòng `r7b` 'Theo mình: nên cân nhắc dùng', `t9` 'Theo mình: không có con số chuẩn'; frame 52 s, 62 s (màu hổ phách) | verified | — | Giữ. (Ghi nhận như lần kiểm v2: VO nhịp 7 không có "Theo mình", nhãn nằm ở hình) |
| 12 | Logo AWS/Google; chữ nguồn | film.js chỉ có chữ `AWS: "clusters of calls"` (S2: "there are still clusters of calls"), không ảnh/logo; canvas thuần | verified | — | Giữ |
| 13 | Chữ khác: "Giây thử lại (cộng dồn), mỗi dòng một client:", `<0.1 · 0.9 · 1.2 · 1.9`, `trần`, `Hết lượt → báo lỗi`, outro, TTS | Chuỗi hiển thị lấy từ `jit_show` = `ONSCREEN` của script (assert qua); các chữ còn lại đã có ở bảng v2 | verified | — | Giữ |

### Kết luận delta
- Không có chữ hoặc hình sai sự thật. Mọi số trên hình truy được về D1 (đã chạy lại) hoặc RFC 9110. Không PII/logo/exploit.
- Việc nên làm (đều minor, scriptwriter/motion-producer quyết định): (a) sửa mô tả nhịp 6 trong `storyboard.md` ("cột tải cao 4 ở giây ~0"); (b) cân nhắc làm rõ hoặc đổi seed để cột tải 4 không đối nghịch với "tản ra"; (c) cân nhắc làm nhãn `TIME/DIV` bớt giống tham số (nhịp 6 và 7); (d) tuỳ chọn thêm "ví dụ" cho tiêu đề nhịp 3.
- Việc nghe/xem frame vẫn thuộc QA gate.

## Delta fact-check nhãn "1 ô = x s" (fact-checker độc lập, 2026-12-10)
**Kết quả: PASSED** (0 blocker, 0 major; 1 minor đáng sửa ở nhịp 5 và 8, 1 minor nhẹ ở nhịp 7, 5 minor phụ đề). `gates.fact_check` giữ `passed`.

Cách kiểm: đọc `video/film.js` (`LVT`, `LV_ALL`, `lvA`, `labLevel`, `winKF`, `frame`), storyboard (bảng "Chữ trên màn hình" dòng nhãn thang, mục "Sửa sau QA lần 1"). Mốc nhịp lấy từ `video/timeline.json` (beat5 33,84 s; beat6 39,66; beat7 45,32; beat8 53,38). Trích khung từ `exports/swe11-retry-exponential-backoff.vi.mp4` ở 3 s, 38,5 s, 43 s, 48 s, 55 s, xem cắt vùng scope, rồi đo cường độ cột lưới theo trục x (trung bình các hàng, bằng ffmpeg + numpy).

Cơ chế (film.js): `labLevel(wb)` = mức lớn nhất trong {50,20,10,5,2,1,.5,.2,.1} có ít nhất 5 ô trong cửa sổ; nhưng `frame()` vẽ MỌI mức trong `LV_ALL` cùng lúc, độ sáng theo `lvA(wb/st)`. Mức nhỏ hơn nhãn không bị tắt, chỉ mờ hơn.

| Nhịp (giây) | Cửa sổ wb | Nhãn | Bước cột đo được (px/s trên hình) | Cột sáng hơn? | Verdict |
|---|---|---|---|---|---|
| 1, 2, 3 (3 s) | 4 s (167 px/s) | 0.5 s | Cột 0.5 s (cách 83,7 px) cường độ ~36-50; lưới 0.1 s (cách 16,7 px) ~25-29 | Có, hơn ~1,5 lần | Đúng, ô 0.5 s đọc được; lưới 0.1 s mịn mờ hơn |
| 5 (38,5 s) | 16,5 s (40,6 px/s) | 2 s | Cột 2 s (cách 81 px: x 291, 372, 454) ~48-49; cột 1 s xen kẽ (x 251, 332, 413) ~35-37 | Hơn ~1,4 lần, chỉ chút ít | Nhãn đúng nhưng mơ hồ: người xem thấy hai mức gần ngang nhau |
| 6 (43 s) | 6,5 s (103 px/s) | 1 s | Cột 1 s (cách 103 px) ~55; cột 0.5 s ~36; 0.2 s ~20 | Rõ | Đúng |
| 7 (48 s) | 130 s (5,15 px/s) | 20 s | Cột 20 s (cách 103 px) ~55; cột 10 s xen kẽ (cách 51,5 px) ~42-44; mức 5 s trở xuống nhỏ hơn nhiều | Hơn ~1,3 lần | Nhãn đúng, hơi mơ hồ (10 s cũng thấy rõ) |
| 8 (55 s) | 16,5 s | 2 s | Giống nhịp 5 (cột 2 s ~48-49, cột 1 s ~35) | Hơn ~1,4 lần | Như nhịp 5 |
| 4, 9, outro | không có trục thời gian | không nhãn | — | — | Đúng: nhãn ẩn khi `tl` ≈ 0 |

### Câu hỏi 1: nhãn có đúng với lưới ở mọi nhịp có nhãn?
Có về giá trị: 0.5 / 2 / 1 / 20 s đều bằng đúng bước của mức lưới sáng nhất tương ứng (đã đo), và đúng với storyboard dòng 32. Nhãn không sai số. Điểm yếu là độ tương phản giữa các mức, không phải con số.

### Câu hỏi 2: có bị đọc thành tham số retry (base/trần) không?
Rủi ro thấp: chữ nhỏ ở góc phải khung scope, màu xanh phosphor (không dùng hổ phách của tham số), dạng "1 ô = x s", kèm huy hiệu "Ví dụ giả định" bền suốt nhịp 4-8. Hai chỗ trùng số với tham số trong cùng nhịp, gây rủi ro đọc nhầm nhẹ: "1 ô = 1 s" (nhịp 6) trùng base = 1 s; "1 ô = 2 s" (nhịp 5) trùng bước chờ thứ hai (1 → 2 → 4). Không phải lỗi sai sự thật; nhãn kèm chữ "ô" nên đọc là thang đo.

### Câu hỏi 3: nhịp 5 có mơ hồ không?
Có, mức minor. Ở nhịp 5 và 8 cột 1 s (cách ~40,6 px) chỉ mờ hơn cột 2 s ~30%. Hơn nữa, xung của nhịp 5 rơi vào đúng giây 0, 1, 3 (cột 1 s ở x 210, 251, 332), nên người đếm theo cột nhìn thấy "xung thứ hai cách xung đầu một ô" và có thể hiểu 1 ô = 1 s, mâu thuẫn với nhãn 2 s. Giảm nhẹ: nhãn số 1, 3, 7, 15 hiện ngay dưới các xung (nhịp 5) nên người xem đọc được giây thật. Vì vậy không phải hàm ý sai, chỉ là nhãn dễ gây ngờ vực.

### Đề xuất (không bắt buộc cho gate; theo thứ tự nên chọn)
1. Chỉ vẽ lưới ở mức nhãn và một mức mịn hơn rất mờ (đơn giản nhất, sửa trong `frame()`): chỉ vẽ `st` thoả `st >= labLevel(wb)` ở độ sáng đầy đủ, các mức nhỏ hơn giảm alpha còn ≤ 25% (hiện ~70%). Nhịp 5, 8: chỉ còn cột 2 s sáng, cột 1 s gần như tắt. Làm vậy giữ nhãn `1 ô = x s` nguyên văn.
2. Hoặc đổi nhãn nhịp 5 và 8 sang "ô lớn = 2 s" (hoặc "vạch sáng = 2 s"), giữ "1 ô = x s" ở nhịp 1-3, 6, 7. Cách này đồng nhất hơn nếu muốn dùng một cụm: đổi toàn bộ sang "vạch sáng = x s".
3. Nhịp 7: cùng sửa (mức 10 s mờ đi) hoặc dùng "vạch sáng = 20 s".
Không cần đổi script hay lời đọc.

### Phụ đề (5 chỗ ngắt dòng còn lại, QA nêu ở mục "QA delta lần 2", dòng 5)
Chỉ minor, tuỳ chọn, không liên quan đúng/sai kỹ thuật (chữ khớp `words.json` và script): "mọi / lỗi" (cue 4); "gửi nhiều / lần" (cue 8 sang 9); "cùng tác / dụng" (cue 9); "con / số chuẩn" (cue 23); "chờ lâu / hơn" (cue 11 sang 12). Đề xuất: thêm cụm giữ chung (GLUE) trong `film_sub.js` cho "mọi lỗi", "nhiều lần", "tác dụng", "số chuẩn", "lâu hơn". Ghi nhận, không bắt buộc.

### Kết luận
Nhãn "1 ô = x s" đúng về giá trị ở mọi nhịp có nhãn, không bị đọc thành tham số retry một cách đáng kể, không có hàm ý sai. Nhịp 5 (và 8) mơ hồ vì lưới 1 s vẫn rõ; ghi minor kèm đề xuất 1 hoặc 2 ở trên. `gates.fact_check` = `passed` (không đổi).
