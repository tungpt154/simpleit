# Sources — 2026-115-exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | RFC 9111 — HTTP Caching (STD 98, 06/2022), §1 Introduction, §2 Overview (cache key) (mở lại bản .txt) | https://www.rfc-editor.org/rfc/rfc9111.txt | 2026-12-09 | Định nghĩa shared cache/private cache; "cache key" tối thiểu gồm method + target URI, nhiều cache chỉ GET nên chỉ dùng URI làm key; có thể thêm vật liệu khác vào key (dùng lại từ ds35 S3, sys21 S2) |
| S2 | A | RFC 9111 §4.1 Calculating Cache Keys with the Vary Header Field | https://www.rfc-editor.org/rfc/rfc9111.txt | 2026-12-09 | Cache MUST NOT dùng response đã lưu có Vary nếu các request header được Vary nêu không khớp request gốc (trừ khi revalidate); Vary chứa "*" luôn không khớp |
| S3 | A | RFC 9111 §5.2.2.5 no-store, §5.2.2.7 private, §5.2.2.4 no-cache, §5.2.2.9 public | https://www.rfc-editor.org/rfc/rfc9111.txt | 2026-12-09 | `private` không phải: shared cache MUST NOT lưu, private cache MAY lưu; `no-store`: không lưu request/response, nhưng "not a reliable or sufficient mechanism for ensuring privacy"; `no-cache` KHÔNG có nghĩa cấm lưu (phải validate trước khi dùng lại); `public` cho phép lưu |
| S4 | A | RFC 9111 §3.5 Storing Responses to Authenticated Requests | https://www.rfc-editor.org/rfc/rfc9111.txt | 2026-12-09 | Shared cache MUST NOT dùng response của request có Authorization để đáp request sau, trừ khi response có must-revalidate/public/s-maxage |
| S5 | A | RFC 9110 — HTTP Semantics, §12.5.5 Vary | https://www.rfc-editor.org/rfc/rfc9110.txt | 2026-12-09 | Vary liệt kê header "có thể ảnh hưởng việc chọn nội dung"; "Vary expands the cache key"; ví dụ Accept-Language; không cần Vary: Authorization vì reuse cho user khác đã bị cấm; origin "SHOULD" gửi Vary khi muốn reuse có chọn lọc |
| S6 | A | MDN — HTTP caching (Types of caches; Do not share with others; Common caching patterns) | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching | 2026-12-09 | Nội dung cá nhân hoá lưu ở cache không phải private có thể lộ cho người khác; dùng `private` để chỉ lưu ở client; cookie đơn lẻ không làm response thành private; mẫu `no-cache, private` cho nội dung theo người dùng; dùng `private` thay vì Vary: Cookie |
| S7 | A | MDN — Vary header | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Vary | 2026-12-09 | Vary mô tả phần request ảnh hưởng nội dung; "most often used to create a cache key when content negotiation is in use"; `Vary: *` = không cacheable |
| S8 | A (mô phỏng của tập) | `research/code/cache_key_demo.py` + `output.txt` (Python 3.9.6, 2026-12-09) | research/code/ | 2026-12-09 | Mọi số trên màn hình (1 mục cache vs 2, 1 vs 2 lần đọc DB, 2 lần sai vs 0, ba ca header) |

Ghi chú: MDN là nguồn tài liệu sống (truy cập 2026-12-09, bản en-US, trang không ghi số phiên bản). RFC 9111/9110 là chuẩn cố định.

## Không tìm được nguồn (phải bỏ khỏi script)
- Sự cố thật cụ thể (công ty/ngày/số người ảnh hưởng): không tìm/không dùng; tập là tình huống giả định theo brief.
- Con số "bao nhiêu % site mắc lỗi này" hoặc tần suất ngoài đời: không có nguồn, không nêu.
- "Cache key sai luôn là lỗ hổng bảo mật có CVE": không nêu CVE nào; chỉ nói "rủi ro riêng tư".
- "CDN nào đó mặc định cache/không cache trang có cookie": hành vi phụ thuộc cấu hình từng CDN, chưa đọc docs vendor, bỏ.
