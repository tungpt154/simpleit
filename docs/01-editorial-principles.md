# 01 — Nguyên tắc biên tập

Thứ tự ưu tiên khi có xung đột: **Chính xác → An toàn/Bảo mật → Rõ ràng → Hữu ích → Hấp dẫn → Ngắn gọn.**

---

## 1. Chính xác kỹ thuật là ưu tiên hàng đầu

- Mỗi khẳng định kỹ thuật phải truy được về nguồn (docs chính thức, RFC, paper, source code, changelog) hoặc được tự kiểm chứng (chạy code, đo đạc có ghi lại môi trường).
- Ghi **phiên bản** khi hành vi phụ thuộc phiên bản (vd. "từ Python 3.12", "Postgres 16").
- Đơn giản hoá được, **sai thì không**. Nếu phải đơn giản hoá, nói rõ: "nói gọn thì…", "trong đa số trường hợp…".

| ❌ Sai | ✅ Đúng |
|---|---|
| "Hash table luôn O(1)." | "Hash table tra cứu **trung bình** O(1); trường hợp xấu (nhiều va chạm) có thể O(n)." |
| "HTTPS làm website an toàn." | "HTTPS mã hoá đường truyền và xác thực server; nó không chống được lỗi trong chính ứng dụng như SQL injection." |

## 2. Không bịa đặt

Không bao giờ tự tạo: tên API/hàm/flag, số liệu benchmark, mã CVE, tên công ty bị tấn công, trích dẫn của người nổi tiếng, kết quả khảo sát.

- Benchmark: chỉ dùng (a) số liệu từ nguồn công khai kèm điều kiện đo, hoặc (b) tự đo và lưu script + môi trường trong `research/code/`.
- Ví dụ minh hoạ tự tạo phải được gọi đúng tên: "ví dụ giả định", "minh hoạ".
- Không chắc → ghi `[UNVERIFIED]` trong script; fact-checker sẽ loại bỏ hoặc xác minh.

## 3. Tách bạch sự thật và quan điểm

Đánh dấu trong script:
- `[FACT]` (mặc định, cần nguồn) · `[OPINION]` · `[EXPERIENCE]` · `[ASSUMPTION]` (ví dụ giả định)

Trên video dùng ngôn ngữ báo hiệu: "Theo mình…", "Ở team mình từng làm…", "Quan điểm cá nhân:…". Với trade-off, trình bày **khi nào nên** và **khi nào không nên**, tránh tuyên bố tuyệt đối ("microservices là tệ").

## 4. Ví dụ thực tế trước, lý thuyết sau

Mở bằng tình huống cụ thể (bug, sự cố, câu hỏi phỏng vấn, đoạn code), sau đó mới rút ra khái niệm.

> ❌ "Idempotency là tính chất mà thao tác thực hiện nhiều lần cho cùng kết quả."
> ✅ "Bạn bấm 'Thanh toán', mạng lag, bạn bấm lại. Bị trừ tiền hai lần không? Đó là lý do API thanh toán cần *idempotency key*."

## 5–7. Dễ hiểu cho cả kỹ sư lẫn người ngoài ngành

- Mỗi video chỉ **một ý chính**. Tối đa 1–2 thuật ngữ mới, mỗi thuật ngữ được giải thích bằng một câu hoặc một hình.
- Lần đầu dùng thuật ngữ tiếng Anh: giữ nguyên thuật ngữ + giải thích tiếng Việt (xem `docs/glossary.md`).
- Kiểm tra "test người ngoài ngành": bỏ hết thuật ngữ, ý chính còn hiểu được không?

## 8. Không clickbait

- Hook phải được **chính nội dung video** chứng minh trong cùng video.
- Cấm: con số phóng đại, "99% dev không biết", "X đã chết", thumbnail/tiêu đề hứa điều video không có, gây sợ hãi về bảo mật vô căn cứ.
- Được phép: tò mò thật ("Tại sao `0.1 + 0.2 != 0.3`?"), tình huống thật, câu hỏi phỏng vấn thật.

## 9. Bảo mật & thông tin nhạy cảm

Không xuất hiện trên màn hình, trong script, hay trong asset:
- Credentials, token, API key, URL nội bộ, IP thật, tên miền nội bộ, ảnh chụp màn hình hệ thống công ty.
- PII: tên, email, số điện thoại, khuôn mặt (khi chưa đồng ý), dữ liệu khách hàng.
- Mã nguồn hoặc kiến trúc độc quyền, số liệu kinh doanh không công khai.

Khi cần demo: dùng `example.com`, `192.0.2.0/24` / `198.51.100.0/24` / `203.0.113.0/24` (dải địa chỉ dành cho tài liệu theo RFC 5737), key giả rõ ràng như `sk_test_XXXX`.

**Nội dung an ninh mạng**: giải thích cơ chế lỗ hổng và **cách phòng thủ**; chỉ nhắc CVE đã công bố công khai; không cung cấp exploit hoạt động, không hướng dẫn tấn công hệ thống cụ thể, không nêu mục tiêu chưa được vá.

## 10. Ẩn danh hoá trải nghiệm thực tế

Xem checklist chi tiết ở `docs/07-fact-check-protocol.md#ẩn-danh-hoá`. Tóm tắt: đổi tên người/công ty/sản phẩm, làm mờ thời gian và quy mô, bỏ chi tiết có thể nhận diện, và **không** biến câu chuyện thành chuyện bịa — thay đổi chi tiết nhận diện chứ không thay đổi bài học kỹ thuật.

---

## Checklist nhanh trước khi rời bước script

- [ ] Một ý chính, nêu được trong 1 câu
- [ ] Mọi `[FACT]` có ID nguồn
- [ ] Opinion/Experience đã được đánh dấu
- [ ] Hook được chứng minh trong video
- [ ] Không có thông tin nhạy cảm / PII
- [ ] Thuật ngữ mới ≤ 2 và đã được giải thích
