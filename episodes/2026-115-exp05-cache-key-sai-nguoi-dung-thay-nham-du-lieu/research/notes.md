# Notes — cache key sai, người dùng thấy nhầm dữ liệu

## 0. Thư viện
`topic-map` có `cache-key` (◐, dùng lại ds17~); chưa có `topics/cache-key.md`. RFC 9111/9110 là tài liệu cố định (dùng lại nhưng đã mở và đối chiếu đoạn cần dùng 2026-12-09). MDN là tài liệu sống, đã mở lại.

## 1. Ví dụ mở đầu (GIẢ ĐỊNH, ghi rõ trên video và publish.md)
Trang hồ sơ `/profile`: Alice vào trước, vài giây sau Bob vào, thấy tên/email Alice. Không công ty/sự cố thật. Chi tiết là dữ liệu giả (Alice, Bob, example.com). Không có sự cố công khai nào được dùng; đừng nói "từng xảy ra ở...".

## 2. Khẳng định và nguồn
- Cache chọn response theo "cache key"; theo RFC tối thiểu là method + target URI, và nhiều cache chỉ lưu GET nên chỉ dùng URI làm key [S1]. Cache có thể thêm vật liệu khác vào key [S1]. => URI giống nhau, không có yếu tố người dùng ⇒ cùng mục.
- Cache tầng ứng dụng (dict/Redis) không thuộc RFC; phần "hai request cùng key nhận cùng giá trị" là định nghĩa khái niệm, minh hoạ bằng mô phỏng [S8], không gắn RFC cho dict.
- Shared cache = lưu cho nhiều người dùng; private cache = dành cho một người dùng [S1].
- `Cache-Control: private`: shared cache MUST NOT lưu; private cache (trình duyệt) MAY lưu [S3]. MDN: dùng cho nội dung cá nhân hoá [S6].
- `no-store`: không lưu ở cả private và shared cache [S3]. Nhưng RFC nói không phải cơ chế đáng tin hay đủ cho riêng tư (cache độc hại/bị xâm nhập có thể không tuân) [S3]. Đừng nói "no-store đảm bảo an toàn tuyệt đối".
- `Vary`: "mở rộng cache key" bằng các request header được liệt kê [S5][S2]. Dùng đúng cho thương lượng nội dung (Accept-Language, Accept-Encoding) [S5][S7].
- Request có `Authorization`: shared cache không được tái dùng response cho request khác, trừ khi response cho phép (must-revalidate/public/s-maxage) [S4]; nên không cần Vary: Authorization [S5].

## 3. Sắc thái / hiểu lầm (đừng đơn giản hoá sai)
1. `no-cache` KHÔNG có nghĩa "không cache": nó cho phép lưu nhưng phải validate với origin trước khi dùng lại [S3]. Cấm lưu là `no-store`/`private` (với shared). Vì vậy `no-cache` một mình không bảo vệ dữ liệu riêng ở shared cache chắc chắn; MDN khuyên `no-cache, private` cho nội dung theo user [S6]. Tránh nói "no-cache chặn cache".
2. `private` chỉ nói về shared cache không được lưu; trình duyệt của chính người dùng vẫn có thể lưu [S3]. Máy dùng chung vẫn cần `no-store` nếu không muốn lưu trên trình duyệt; RFC cảnh báo no-store cũng không tuyệt đối [S3].
3. `Vary` không thay `private`. Mô phỏng ca B: Vary: Accept-Language chỉ tách theo ngôn ngữ, hai người cùng ngôn ngữ vẫn chung một mục [S8]. Về mặt lý thuyết có thể `Vary: Cookie`, nhưng MDN khuyên `private` thay vì Vary theo cookie (hit rate tụt, dễ sai) [S6]. Không nói "Vary: Cookie sai"; nói "MDN khuyên dùng private".
4. Cookie đơn lẻ không làm response thành private; cần chỉ thị rõ [S6]. Hiểu lầm hay gặp: "có cookie/đăng nhập thì CDN tự không cache" — đừng khẳng định, phụ thuộc cấu hình (không có nguồn).
5. Key ở tầng ứng dụng cần mọi đầu vào làm đổi kết quả: user id, locale, quyền/vai trò, tham số truy vấn, phiên bản dữ liệu... Đây là best practice từ định nghĩa key + minh hoạ, không có nguồn riêng cho danh sách; trình bày như nguyên tắc suy ra, không trích RFC.
6. Key đúng làm giảm tỉ lệ hit: mô phỏng 1 → 2 mục, 1 → 2 lần đọc DB. Đó là đánh đổi, không phải lỗi. Số chỉ của mô phỏng [S8].
7. Cách sửa thay thế: không cache nội dung theo người dùng ở tầng chung; chỉ cache phần dùng chung (khung trang, tài nguyên tĩnh) và lấy phần cá nhân riêng. (Nguyên tắc thiết kế; dạng `[OPINION]`/lời khuyên, nguồn gần nhất: S6 mục "Do not share with others".)
8. Kiểm thử: dựng 2 người dùng, gọi lần lượt cùng URL, so kết quả (như `cache_key_demo.py`). Là đề xuất thực hành, không cần nguồn; cũng nên thử cả trước/sau khi cache ấm.

## 4. Số liệu mô phỏng chính [S8]
- Key chỉ path, thứ tự Alice, Bob, Alice, Bob: 1 mục cache, 1 lần đọc DB, 2/4 lần trả sai (cả hai lần của Bob).
- Key (path, user_id): 2 mục, 2 lần đọc DB, 0 lần sai.
- Cache chung giả lập: `public` không Vary → Bob nhận trang Alice, 1 lần tới origin/3 request; `Vary: Accept-Language` → Bob(en) đúng nhưng Bob(vi) nhận trang Alice, 2 lần origin; `private` → không lưu, 3 lần origin.
Phải ghi "mô phỏng" cạnh các số này. Phần 2 là mô hình tối giản, không phải CDN thật.

## 5. Phòng thủ / an toàn
Chỉ mô tả lỗi và cách sửa. Không hướng dẫn chủ động dò/khai thác cache người khác. Dữ liệu giả, `example.com`. Nên nhấn: nếu nghi ngờ lộ dữ liệu, xoá/purge cache và rà lại key/header (đề xuất vận hành, không nguồn riêng; ghi nhãn là khuyến nghị).

## 6. Đừng nói
- "Sự cố này từng xảy ra ở [công ty]" / số người bị ảnh hưởng.
- "no-cache = không cache", "private chặn mọi cache", "Vary thay thế private", "no-store tuyệt đối an toàn".
- Mọi số ngoài mục 4 nếu không phải của mô phỏng.
