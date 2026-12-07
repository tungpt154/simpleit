Tóm tắt: mọi ý gắn ID nguồn trong `sources.md`. **FACT** = nguồn mô tả/spec; **ASSUMPTION** = giả định thiết kế (không phải số đo); **OPINION** = cách thiết kế của một tác giả. Số liệu on-screen chỉ lấy từ `code/output.txt` ([S11]) hoặc spec.

## Khẳng định (brief 1–7)
| # | Khẳng định | Loại | Nguồn | Kết quả |
|---|---|---|---|---|
| 1 | Hai thao tác: tạo (URL dài → mã), redirect (mã → URL dài) | FACT (mô tả thiết kế) | S4 | verified ở mức bài mẫu thiết kế. "Đọc ≫ ghi" là **ASSUMPTION**: S4 chỉ nói "Assuming ratio of read operation to write operation is 10:1". Không nguồn nào đo tỉ lệ thật. Script nói "thường giả định đọc nhiều hơn ghi"; không nêu 10:1 như thống kê. |
| 2 | Ba hướng sinh mã: ID tăng + base62; hash cắt; chuỗi ngẫu nhiên + kiểm trùng | FACT/OPINION | S4 (hash + 7 ký tự → va chạm; base62 + unique ID → "Collision is not possible because ID is unique"; ID generator phân tán "challenging"), S5/S9 (khóa tuần tự vs ngẫu nhiên) | partially. S4 trình bày 2 hướng (hash, ID + base62). Hướng (c) "ngẫu nhiên rồi kiểm trùng" **không thấy trong đoạn S4 đã đọc**; S9 (hạng C) chỉ nói key có thể "random, hashed, or user-chosen". Trade-off đoán được: ID tăng dần => mã kế tiếp đoán được (suy luận, xem bảng #6); random => không đoán được nhưng phải kiểm trùng (suy luận từ toán, S11). Gắn "một cách thiết kế phổ biến", không "chuẩn". |
| 3 | 62^7 = 3.521.614.606.208 | FACT (toán) | S11, S4 ("~3.5 trillion") | verified bằng code (assert). `62^6 = 56.800.235.584`, `62^8 = 218.340.105.584.896`. Base62 dùng được trong URL không cần escape: S3 (a–z, A–Z, 0–9 đều unreserved). 7 ký tự chỉ là lựa chọn của S4, không phải quy định. Ví dụ `aB3dE9x` giải mã (alphabet 0-9a-zA-Z) = 601.946.852.247 < 62^7. |
| 4 | 301 vs 302 (RFC 9110) | FACT | S1, S2, S4 | verified. 301 "permanent", "heuristically cacheable" (cache có thể tái dùng mà không cần header); 302 "temporarily", "client ought to continue to use the target URI"; 302 không nằm trong danh sách heuristically cacheable, nhưng vẫn cache được nếu có `Cache-Control`/`Expires` tường minh (S1: "unless otherwise indicated by... explicit cache controls"; cũng RFC 9111 — chỉ xác nhận ở mức tham chiếu). 307/308 = bản "không đổi phương thức" của 302/301 ("MUST NOT change the request method"). Hệ quả đếm lượt bấm: 301 có thể khiến lần bấm sau không tới server (trình duyệt/cache dùng lại) => thống kê thiếu; S4 nói 301 giảm tải server. Đây là hệ quả suy ra từ cache semantics; phần "trình duyệt cụ thể có cache 301 vĩnh viễn hay không" **không có trong spec** (triển khai khác nhau), đừng khẳng định hành vi cụ thể của Chrome/Firefox. |
| 5 | Lưu: khoá chính là mã; tra khoá đơn giản; cache cho mã nóng | FACT/OPINION | S4 (mapping <shortURL, longURL> lưu cache "to improve performance"), S8 | partially. Cache-aside (S8): miss → đọc kho → nạp cache; "works best for relatively static data or data read frequently"; cảnh báo không đảm bảo nhất quán (đổi/xoá link phải vô hiệu hoá cache). Không có nguồn chọn SQL hay KV cụ thể: nói "bảng hoặc key-value" như lựa chọn, không phải quy tắc. "Mã nóng" là diễn đạt của researcher, S8 nói "frequently read". |
| 6 | Bảo mật: mã đoán được → dò link riêng tư; link rút gọn che đích lừa đảo | FACT (khái niệm) | S5, S6, S7, S9 (hướng) | verified ở mức khái niệm. S5: token 5–6 ký tự "can be scanned using brute-force search"; link tưởng riêng tư thành "effectively public". S6: ID ngẫu nhiên chỉ là lớp phụ, vẫn cần kiểm soát truy cập. S7: redirect không kiểm tra → phishing; phòng thủ: allow-list, trang cảnh báo. S7 **không nhắc** URL shortener; phần "link rút gọn che đích" là suy luận từ cơ chế redirect + S9 (C). Phòng thủ nên nêu: kiểm tra/quét URL đích khi tạo, trang cảnh báo, cho xem trước đích, token đủ dài + kiểm soát truy cập với link riêng. Không có exploit/quy trình quét. |
| 7 | Không nêu tên dịch vụ; tên miền giả định | quy ước | S10 | Tuân thủ. Dùng `example.com` (RFC 2606). `sho.rt` trong brief không phải tên miền dành riêng; nếu giữ thì ghi "tên miền giả định" trên hình. Khuyến nghị đổi thành `example.com/aB3dE9x`. |

## Số từ code (S11) — chuỗi có thể lên màn hình
Chạy `python3 -I url_shortener_math.py` (Python 3.9.6, macOS arm64, 2026-12-06, seed 2026). Output thật:
```
== 1. Base62 (alphabet: 0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ)
  0 -> 0
  61 -> Z
  62 -> 10
  125 -> 21
  3844 -> 100
  2009215674938 -> zn9edcu
  3521614606207 -> ZZZZZZZ
  decode('aB3dE9x') = 601946852247  (<62^7 = True)
== 2. Bang 62^n
  62^1 = 62
  62^2 = 3.844
  62^3 = 238.328
  62^4 = 14.776.336
  62^5 = 916.132.832
  62^6 = 56.800.235.584
  62^7 = 3.521.614.606.208
  62^8 = 218.340.105.584.896
  GIA DINH 100.000.000 ma moi/ngay, cap lan luot: 62^7 / 100.000.000 = 35216 ngay = 96.5 nam
== 3. Mo phong va cham (SHA-256, lay du mod 62^n, URL = https://example.com/p/<salt>/<k>)
  tham so: seed=2026, so lan chay={4: 200, 5: 100, 6: 20}, Python 3.9.6
  n=4 (N=14.776.336): trung vi URL den khi trung dau tien = 4307, trung binh = 4719, ly thuyet ~ 4818
  n=5 (N=916.132.832): trung vi URL den khi trung dau tien = 32289, trung binh = 35964, ly thuyet ~ 37934
  n=6 (N=56.800.235.584): trung vi URL den khi trung dau tien = 252548, trung binh = 299359, ly thuyet ~ 298696
  n=7, 100.000 URL khac nhau: 0 URL bi trung ma voi URL truoc (ky vong ~ 0.00)
  n=7, 1.000.000 URL khac nhau: 0 URL bi trung ma voi URL truoc (ky vong ~ 0.14)
  n=7, 10.000.000 URL khac nhau: 15 URL bi trung ma voi URL truoc (ky vong ~ 14.20)
OK: tat ca assert deu qua
```
Ý đọc được: 62^7 ≈ 3,5 nghìn tỉ mã, nhưng hash cắt gặp trùng **sớm hơn nhiều so với số mã tối đa** (nghịch lý ngày sinh; ~1,25·√N, kiểm chứng ở n=4..6). Ở n=7 với 10 triệu URL, mô phỏng gặp 15 trùng (kỳ vọng ~14,2). Gợi ý hình: "mô phỏng, seed 2026", dùng cặp `n=7, 10.000.000 URL → 15 trùng`; số "trung vi" chỉ là minh hoạ. Số "100 triệu mã/ngày → 96,5 năm" là **ASSUMPTION thuần số học**, không phải số thật của ai; không khuyến nghị đưa lên hình nếu không cần.
- Lưu ý: "mod 62^n" của SHA-256 là mô hình "hash cắt" đều; cắt n ký tự đầu của chuỗi hex/base64 có phân bố khác chút nhưng cùng bậc độ lớn (không đo).

## Ví dụ mở đầu
Brief: link dài có tham số theo dõi → `sho.rt/aB3dE9x`. Đây là **ví dụ giả định**; ghi "ví dụ minh hoạ" trên hình. Không tìm được postmortem công khai hạng A/B gắn trực tiếp với nhu cầu mở bài. Có thể mở bằng ví dụ có nguồn: S5 (nghiên cứu 2016: token 5–6 ký tự quét được, link riêng tư lộ ra) làm hook "sự cố có thật" mà không nêu tên dịch vụ, nhưng chỉ ở mức "một nghiên cứu học thuật".

## Sắc thái / hiểu lầm
1. Base62 là **cách biểu diễn**, không phải mã hoá/bảo mật. Mã tăng dần trông ngẫu nhiên nhưng đoán được số kế tiếp nếu biết thuật toán (encode là hàm đơn ánh trên ID).
2. Hash cắt không "an toàn hơn": va chạm vẫn xảy ra (S4 ghi rõ); phải xử lý (kiểm trùng + băm lại/cộng salt, ý này là cách xử lý phổ biến nhưng S4 đoạn đã đọc không chép chi tiết). Hash tất định: cùng URL cùng mã (có lợi dedupe, có hại nếu muốn mã riêng/người dùng).
3. Counter đơn giản một máy là điểm nghẽn/điểm chết duy nhất; ID phân tán là bài toán riêng (S4 "challenging") — ngoài phạm vi tập (không đi vào Snowflake/sharding).
4. 301 vs 302 không phải "301 luôn nhanh hơn": 301 hợp khi đích không đổi và không cần đếm; 302 (hoặc 307) khi cần mỗi lần bấm qua server (đếm, đổi đích, hết hạn). S1: không có câu "302 không được cache" — chỉ là không heuristically cacheable. Đừng nói "302 không bao giờ cache".
5. 307/308 khác 302/301 ở chỗ giữ nguyên method (đáng kể khi redirect POST); với link bấm (GET) hai loại gần như tương đương về hiệu ứng.
6. Tỉ lệ đọc/ghi 10:1 của S4 là giả định cho bài phỏng vấn, đừng trình bày như số thực tế.
7. Cache: xoá/sửa/hết hạn link phải vô hiệu cache (S8), nếu không người dùng vẫn bị chuyển tới đích cũ.
8. Mã ngẫu nhiên khó đoán (S6) **vẫn không thay kiểm soát truy cập** cho link riêng tư.
9. Link rút gọn che đích: phòng thủ phía dịch vụ là quét/kiểm tra đích + trang cảnh báo (S7); phía người dùng là xem trước đích. Không viết hướng dẫn tạo link lừa đảo.

## Không được nói
- "X/Y dùng cách Z" cho bất kỳ dịch vụ/công ty nào; không nêu tên dịch vụ trong S5.
- "Đọc nhiều gấp 10 lần ghi" như số thật; "mỗi ngày có N link" như số thật.
- "Trình duyệt luôn cache 301 mãi mãi" / "302 không bao giờ được cache" (spec nói "heuristically cacheable" / "ought to", không bắt buộc).
- "Base62 là mã hoá" / "mã tăng dần là an toàn".
- "62^7 đủ cho mọi trường hợp" (chỉ là số học; phụ thuộc tốc độ tạo link & giả định).
- Con số va chạm như thống kê thực tế: đó là mô phỏng seed 2026 trên URL giả.
- Kết luận "hash cắt là sai" hay "ID tăng dần là tốt nhất": mỗi hướng có trade-off; không có nguồn A xếp hạng.

## Không tìm được nguồn
- Nguồn hạng A/B nói thẳng về hướng (c) "chuỗi ngẫu nhiên + kiểm trùng" cho URL shortener: không tìm thấy trong phần đã đọc (S4 đọc qua trích đoạn; lần mở thứ hai bị từ chối). Phần tự suy từ toán (S11). Đề xuất fact-checker/người đọc sách gốc xác nhận bảng so sánh.
- Nguồn A cho "đọc ≫ ghi" đo thực tế: không có (chỉ giả định S4).
- Nguồn A/B nói rõ URL shortener cụ thể dùng 301 hay 302 và vì sao: không dùng (cấm nêu tên dịch vụ); S4 chỉ là bài mẫu.
- Hành vi cache 301 trong từng trình duyệt: không tìm nguồn hạng A trong phiên này => không khẳng định.
- Postmortem công khai về mất mát thông qua phishing qua shortener gắn với phòng thủ cụ thể: không tìm (CISA trả 403; CMU không có nội dung về URL rút gọn).
- Venue peer-review của S5: chưa xác minh (chỉ đọc arXiv abs).
