# Script (vi) — Thiết kế URL Shortener trong 90 giây

- **ID:** 2026-069-sys21-thiet-ke-url-shortener
- **Phiên bản:** v1
- **Số từ viết (VO):** ≈ 268 từ (đếm tay từng beat: 24 + 22 + 29 + 31 + 29 + 27 + 43 + 16 + 33 + 14; số tính 1 từ). **Ước lượng:** ≈ 80–85s lời đọc (nhiều số/từ viết tắt, ~3,3 từ/s), chưa gồm outro tự thêm. Cần đo lại bằng TTS (`render.py --verify 3`); mục tiêu lời đọc ≤ 82s.
- **Ý chính:** Rút gọn link là bài toán đọc nhiều hơn ghi (giả định): mỗi link cần một mã ngắn không trùng, lưu cặp mã → URL gốc, mở link thì tra mã rồi trả redirect. Chỗ khó là cách sinh mã và cách đọc nhanh.
- **Style Lemo (dự kiến):** `dark-keynote` (luồng "điều gì xảy ra bên trong"); quyết chính thức ở treatment.
- **Tên miền ví dụ:** `example.com` (dành riêng, RFC 2606 [S10]). Không nêu tên công ty/dịch vụ nào.

## Phương án hook
1. **Ví dụ cụ thể (chọn):** "Một link dài thành example.com/aB3dE9x… bên trong chỉ có hai việc: tạo mã và tra mã để chuyển hướng." Nội dung chứng minh: B1 (hai thao tác [S4]), B2–B7 đi hết đúng hai việc đó.
2. **Câu hỏi:** "Link rút gọn ngắn 7 ký tự, vậy sao không trùng nhau?" Nội dung chứng minh: B3–B6 (62^7, ba cách sinh mã, mô phỏng trùng).
3. **Con số:** "10 triệu URL giả, mã 7 ký tự, vẫn có 15 URL trùng mã." Nội dung chứng minh: B5 (mô phỏng seed 2026, [S11]); phải ghi "mô phỏng" ngay trên hình.

**Chọn:** #1 (mở bằng tình huống cụ thể, hình hiện trọn link dài + link ngắn từ frame đầu, theo quy tắc chuỗi). #2 và #3 giữ làm tiêu đề/caption thay thế.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Một link dài thành example.com/aB3dE9x. Ví dụ minh hoạ thôi. Bên trong có hai việc chính: tạo mã, và tra mã để chuyển hướng. | "Ví dụ minh hoạ" / `https://example.com/blog/bai-viet?utm_source=...&utm_medium=...` (link dài, có tham số theo dõi) → `example.com/aB3dE9x` / "1. Tạo mã" / "2. Tra mã → chuyển hướng" | Mở trọn khung ngay frame đầu: thẻ link dài ở trên, mũi tên xuống thẻ link ngắn, dưới là hai nhãn "Tạo" và "Tra". Không cận cảnh cắt chữ. | ASSUMPTION (ví dụ minh hoạ); FACT [S4] (hai thao tác); FACT [S10] (example.com) |
| 2 | 7–14s | Giả định link được mở nhiều hơn được tạo. Ta lưu cặp mã và URL gốc, lấy mã làm khoá. | "Giả định: mở > tạo" / bảng 2 cột `mã` / `URL gốc`, hàng `aB3dE9x` → `https://example.com/...` / "Khoá = mã" | Thẻ bảng/khối key-value, cột mã tô sáng "khoá". Nhãn "Giả định thiết kế" ở góc, không số đo. | ASSUMPTION [S4] (đọc nhiều hơn ghi chỉ là giả định của bài mẫu, không phải số đo); FACT [S4] (lưu mapping short → long); OPINION (chọn mã làm khoá, bảng hay key-value đều được) |
| 3 | 14–23s | Mã dùng 62 ký tự: chữ thường, chữ hoa, chữ số, đều dùng thẳng trong URL. Với 7 ký tự có 62 mũ 7, khoảng 3,5 nghìn tỉ mã. | "a–z A–Z 0–9 = 62 ký tự" / `62^7 = 3.521.614.606.208` / "≈ 3,5 nghìn tỉ" / "7 ký tự: lựa chọn của bài mẫu" | Dải 62 ô ký tự chạy ngang; 7 ô sáng; bên dưới con số lớn do code in ra (chuỗi lấy từ `output.txt`). | FACT [S3] (a–z, A–Z, 0–9 là unreserved, không cần mã hoá %); FACT [S11] (62^7 tự tính, assert), [S4] ("~3.5 trillion"); ASSUMPTION (7 ký tự là lựa chọn, không phải quy định) |
| 4 | 23–32s | Sinh mã có ba cách. Cách một: lấy ID tăng dần rồi đổi sang base62. Không trùng vì ID duy nhất, nhưng mã kế tiếp có thể đoán được, và nhiều server thì phát ID khó. | "Cách 1: ID tăng dần → base62" / `601946852247 → aB3dE9x` / "✓ không trùng" / "✗ đoán được mã kế" / "✗ nhiều server: phát ID khó" | Thẻ cách 1: ô số ID → ô mã; hai dấu ✓/✗. Cột ID tăng 1 làm ví dụ mã kế. Số lấy từ `output.txt` (`decode('aB3dE9x') = 601946852247`). | FACT [S4] ("Collision is not possible because ID is unique"; phát ID phân tán "challenging"); FACT [S11] (số base62); OPINION (suy luận: mã kế tiếp có thể đoán được nếu biết cách mã hoá; base62 chỉ là cách biểu diễn, không phải mã hoá bảo mật) |
| 5 | 32–41s | Cách hai: băm URL rồi cắt lấy 7 ký tự. Dễ làm, nhưng có thể trùng. Mô phỏng của mình với 10 triệu URL giả ra 15 URL trùng mã. | "Cách 2: băm URL → cắt 7 ký tự" / "Mô phỏng (seed 2026, URL giả)" / "10.000.000 URL → 15 trùng mã" / dòng nhỏ: "SHA-256, lấy dư mod 62^7; không phải số liệu thật" | Thẻ cách 2: URL → hàm băm → 7 ký tự; cạnh phải bảng kết quả mô phỏng với dòng "15". Nhãn "Mô phỏng" nổi bật. | FACT [S4] (hash lấy 7 ký tự đầu "can lead to hash collisions"); FACT [S11] (tự đo: n=7, 10.000.000 URL → 15 trùng, kỳ vọng ~14,2; seed 2026, Python 3.9.6); ASSUMPTION (mô hình hash cắt đều, không phải đo ngoài đời) |
| 6 | 41–49s | Cách ba, theo mình: sinh chuỗi ngẫu nhiên rồi kiểm tra trùng. Khó đoán hơn, nhưng mỗi lần tạo phải tra thêm một lần. | "Cách 3: chuỗi ngẫu nhiên + kiểm tra trùng" / "✓ khó đoán hơn" / "✗ thêm 1 lần tra mỗi lần tạo" / nhãn nhỏ "Ý mình" | Thẻ cách 3: ô ngẫu nhiên → hỏi "đã có chưa?" → vòng lại nếu trùng. Dấu "Ý MÌNH" (khác dấu FACT). | OPINION (cách ba không có trong đoạn S4 đã đọc; ghi "theo mình", không trình bày như dữ kiện có nguồn); FACT [S6] (định danh ngẫu nhiên khó đoán hơn số tuần tự) |
| 7 | 49–62s | Khi mở link, server tra mã rồi trả redirect HTTP. 301 là chuyển vĩnh viễn, 302 là tạm thời. Với 301, cache có thể dùng lại mà không hỏi server, nên lượt bấm có thể bị đếm thiếu. Cần đếm thì chọn 302. | "Mở link → tra mã → redirect" / "301: vĩnh viễn (cache được dùng lại)" / "302: tạm thời" / "301 → lượt bấm có thể thiếu" / "Cần đếm → 302" (kèm "Ý MÌNH") | Luồng 3 khối: Trình duyệt → Server (tra mã) → Trình duyệt tới trang gốc. Hai thẻ 301/302 hiện lần lượt. Không nêu tên trình duyệt. | FACT [S1] (301 "permanent", heuristically cacheable; 302 "temporarily", ought to continue to use target URI; 302 không nằm trong danh sách heuristically cacheable); FACT [S2] (tham chiếu cache); FACT [S4] (301 vs 302 và analytics); OPINION (chọn 302 khi cần đếm); không khẳng định hành vi cache của trình duyệt cụ thể |
| 8 | 62–67s | Mã hay được mở thì để trong cache; sửa hoặc xoá link phải xoá cả cache. | "Mã hay mở → cache" / "Sửa/xoá link → xoá cache" | Thẻ cache nằm trước kho dữ liệu; mũi tên "miss → đọc kho → nạp cache"; cảnh báo nhỏ "cache cũ = đích cũ". | FACT [S8] (cache-aside: miss → đọc store → nạp cache; hợp dữ liệu đọc thường xuyên; không đảm bảo nhất quán, phải vô hiệu hoá khi đổi); FACT [S4] (cache cho mapping vì đọc nhiều) |
| 9 | 67–77s | Mặt trái: một nghiên cứu năm 2016 cho thấy token 5 đến 6 ký tự quét được bằng brute-force. Link riêng tư vẫn cần kiểm soát truy cập, và nên kiểm tra đích. | "Mặt trái" / "Nghiên cứu 2016: token 5–6 ký tự quét được bằng brute-force" / "Link riêng tư: cần kiểm soát truy cập" / "Kiểm tra đích / cảnh báo" | Thẻ khoá + ô mã ngắn; thẻ phòng thủ 2 gạch đầu dòng. Chỉ ở mức khái niệm, không có quy trình quét. Dòng nguồn: "Georgiev & Shmatikov, arXiv 2016". Không nêu tên dịch vụ trong nghiên cứu. | FACT [S5] (token 5–6 ký tự quét được; link tưởng riêng tư thành "effectively public"); FACT [S6] (ID ngẫu nhiên chỉ là lớp phụ, vẫn cần kiểm soát truy cập); FACT [S7] (redirect không kiểm tra → phishing; phòng thủ: allow-list, trang cảnh báo); OPINION (áp dụng S7 vào link rút gọn: suy luận từ cơ chế redirect) |
| 10 | 77–81s | Tóm lại, rút gọn link là chuyện sinh mã không trùng và tra nhanh. | "Sinh mã không trùng" / "Tra nhanh" / nguồn nhỏ "RFC 9110 · Alex Xu · OWASP" | Hai khối "Sinh mã" và "Tra mã" ở giữa; nối thẳng vào outro tự thêm. | OPINION (tóm tắt ý chính, tổng hợp B1–B9) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`.

Tất cả số trên hình lấy từ `research/code/output.txt` ([S11]) hoặc spec; không có số "thật" nào của dịch vụ nào.

## Code trên màn hình
Không bắt buộc. Nếu hiện, chỉ chuỗi do `research/code/url_shortener_math.py` in ra (Python 3.9.6, seed 2026): `62^7 = 3.521.614.606.208`, `decode('aB3dE9x') = 601946852247`, `n=7, 10.000.000 URL khác nhau: 15 URL bị trùng mã (kỳ vọng ~14.20)`.

## Takeaway (1 câu)
Rút gọn link là chuyện sinh mã không trùng và tra nhanh: ba cách sinh mã đều có đánh đổi, và redirect 301/302 quyết định chuyện cache và đếm lượt bấm.

## Ghi chú cho fact-checker
- **[UNVERIFIED] / không nguồn:** hướng (c) "chuỗi ngẫu nhiên rồi kiểm tra trùng" (B6) không có trong đoạn S4 đã đọc; VO ghi "theo mình", nhãn OPINION. Nếu fact-checker không chấp nhận, đề xuất bỏ B6 và đổi "ba cách" thành "hai cách" (B4 "Sinh mã có ba cách" → "hai cách"; hình B4–B6 sửa theo).
- **"Mã kế tiếp có thể đoán được" (B4):** suy luận (OPINION), không nguồn nói thẳng về base62 của URL shortener; nhận ra base62 là cách biểu diễn (không phải bảo mật) theo notes mục Sắc thái 1.
- **"Giả định link được mở nhiều hơn được tạo" (B2):** S4 chỉ giả định tỉ lệ 10:1 cho bài phỏng vấn; VO không nêu 10:1, không coi là số đo.
- **7 ký tự:** là lựa chọn của bài mẫu S4, không phải quy định; hình ghi rõ.
- **Mô phỏng 15 trùng (B5):** mô hình hash cắt đều (SHA-256 lấy dư mod 62^7), URL giả, seed 2026. Không ngoại suy ra dịch vụ thật.
- **B7:** không khẳng định hành vi cache của trình duyệt cụ thể; "có thể" bám đúng "heuristically cacheable" (S1). Không nói "302 không bao giờ cache". "Cần đếm thì chọn 302" là ý mình (OPINION); 307 cũng dùng được, không đưa vào.
- **B9:** S5 không đọc phần mitigation; nghiên cứu chỉ nêu "token 5–6 ký tự quét được". Venue chưa xác minh (S5, ghi trong sources). Không nêu tên dịch vụ trong abstract. Phòng thủ chỉ ở mức khái niệm.
- **Cố ý không nói:** tên công ty/dịch vụ, "X dùng cách Y", 10:1 như số thật, "100 triệu mã/ngày → 96,5 năm", hành vi cache từng trình duyệt, sharding/consistent hashing/CDN/rate limiting.
- **Rút gọn so với brief:** bỏ so sánh chi tiết 307/308 và SQL vs KV (ngoài giới hạn thời lượng).
