# Publish — 2026-007-ds07-hai-con-dao-mot-don

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-007-ds07-hai-con-dao-mot-don.vi.all.mp4` (83.708s, 2009 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds07.vi.srt` (36 cue)
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS) — chi tiết từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 34). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Các bản dưới giữ ngắn (tiêu đề YouTube < 100 ký tự; TikTok ngắn nhất). Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05/ds06.
- **Không nêu tên sản phẩm/nhà cung cấp trong caption** (không "Stripe", không "24 giờ"). Caption chỉ nói "mã ngẫu nhiên đủ dài, ví dụ UUID". Đã rà: không có chuỗi "Stripe" trong ba caption dưới đây.

### Nguồn (từ `research/sources.md`, không thêm nguồn ngoài)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | RFC 9110 — HTTP Semantics, §9.2.2 Idempotent Methods | caption (cả 3), pin comment |
| S2 | **A** | Stripe API Reference — Idempotent requests | **chỉ pin comment, tuỳ người quyết** (URL có tên nhà cung cấp) |
| S3 | B | Stripe Engineering Blog — Designing robust and predictable APIs with idempotency | **chỉ pin comment, tuỳ người quyết** |
| S4 | **A** | Microsoft Azure Architecture Center — Idempotent Consumer pattern | caption (cả 3), pin comment |
| S5 | **A** | Microsoft Azure Architecture Center — Retry pattern | pin comment |

- Caption chỉ dẫn S1 và S4 (hạng A). S2/S3 là nguồn của ý "client tạo khoá duy nhất, retry dùng cùng khoá, server trả kết quả đã lưu" và của ý "khoá có thể bị xoá sau một thời gian"; vì không được nêu tên sản phẩm trong caption, hai nguồn này chỉ để pin comment nếu người đăng đồng ý, hoặc bỏ. Không nâng hạng nguồn.
- Lưu ý đánh số: script.vi.md và fact-check ghi nhãn S1–S4; S5 (Azure Retry pattern) có trong `sources.md` nhưng script không gắn nhãn `[S5]` ở nhịp nào. Ở đây S5 chỉ là đọc thêm ở pin comment, không dùng để bảo chứng khẳng định nào trong caption.
- S1 và S3 được trích qua WebFetch (có bước tóm tắt); người đăng mở lại link trước khi dán.
- "1.000 người", bà Hai, bác Thiết, chú Tào, cụ Bá, số hiệu "Hai-73", hai lá thư, "mười bao gạo" đều là **minh hoạ/hư cấu** (ASSUMPTION), không trình bày như số liệu thật. `Idempotency-Key: 7f3a9c…` trong video là minh hoạ và có nhãn trên màn hình.
- Bám nội dung đã fact-check, không thêm khẳng định mới:
  - idempotency = làm một lần hay nhiều lần, **tác dụng** như nhau (S1 nói về "intended effect on the server"; không nói "kết quả trả về như nhau");
  - idempotency key: bên gửi tạo mã duy nhất, gửi lại dùng đúng mã cũ, bên nhận thấy mã đã gặp thì trả lại kết quả lần trước (không khẳng định mọi API đều làm vậy);
  - deduplication = lọc bản trùng; nên ghi số hiệu cùng lúc với làm việc (S4, một thao tác nguyên tử);
  - "đúng một lần" không miễn phí: at-least-once + bỏ qua bản trùng = effectively-once (S4); **không** hứa exactly-once;
  - số hiệu chỉ được nhớ một thời gian; không nêu con số.
- Không nhắc địa danh thật nào (không "Hải Dương", không "Gia Lộc").

## TikTok
- **vi** — Caption:
  ```
  Bà Hai đặt một con dao, thư gửi lại khiến bác Thiết rèn hai. Trong hệ thống, việc này gọi là idempotency: làm một lần hay nhiều lần, tác dụng như nhau. Cách làng xử lý: mỗi đơn một số hiệu (idempotency key), thấy số cũ thì chỉ gửi lại biên nhận. Không có "đúng một lần" miễn phí: message vẫn có thể tới nhiều lần, bỏ qua bản trùng thì kết quả như một lần (effectively-once). Nguồn: RFC 9110 §9.2.2; Azure Architecture Center, Idempotent Consumer pattern.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #idempotency #systemdesign #laptrinh #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #idempotency #systemdesign #laptrinh #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈71 ký tự, dưới 100): `Hai con dao cho một đơn hàng — idempotency | Chuyện làng Đình Sinh #7`
  - Ngắn hơn nếu cần: `Hai con dao cho một đơn hàng — idempotency`.
- Mô tả:
  ```
  Bà Hai đặt một con dao, nhưng thư gửi lại khiến bác Thiết rèn hai. Kho lương cũng xuất gạo hai lần. Gửi lại là chuyện thường; làm lại mới nguy hiểm.

  Video nói về: trong hệ thống, việc này gọi là idempotency: làm một lần hay nhiều lần, tác dụng như nhau. Cách làng xử lý là mỗi đơn một số hiệu, kèm tên người gửi, không trùng đơn nào; số đã có thì chỉ gửi lại biên nhận. Trong hệ thống, số hiệu đơn là idempotency key: bên gửi tạo một mã duy nhất (thực tế dùng mã ngẫu nhiên đủ dài, ví dụ UUID), gửi lại dùng đúng mã cũ; bên nhận thấy mã đã gặp thì trả lại kết quả lần trước. Lật sổ để bỏ bản trùng là deduplication, và nên ghi số hiệu cùng lúc với làm việc. Có việc tự nó idempotent (đặt giá trị là 10), có việc thì không (cộng thêm 10). Không có "đúng một lần" miễn phí: message vẫn có thể tới nhiều lần, nhưng nếu bên nhận bỏ qua bản trùng thì kết quả như một lần (effectively-once). Khác với làng, máy thường chỉ nhớ số hiệu một thời gian.

  Lưu ý: số dân (1.000 người), số hiệu đơn và câu chuyện trong phim là minh hoạ. Mã Idempotency-Key trong hình chỉ là ví dụ rút gọn.

  Nguồn tham khảo:
  - RFC 9110, HTTP Semantics, mục 9.2.2 Idempotent Methods: https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2
  - Azure Architecture Center, Idempotent Consumer pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer

  Chuyện làng Đình Sinh, tập 7/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #idempotency #systemdesign #laptrinh #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #idempotency #systemdesign #laptrinh #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds07.vi.srt` (phụ đề cháy đã có). Xem việc còn mở #3 (cue 34–36 chồng nhau).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Bà Hai đặt một con dao, nhưng thư gửi lại khiến bác Thiết rèn hai. Kho lương cũng xuất gạo hai lần. Gửi lại là chuyện thường; làm lại mới nguy hiểm.

  Trong hệ thống, việc này gọi là idempotency: làm một lần hay nhiều lần, tác dụng như nhau. Số hiệu đơn là idempotency key: bên gửi tạo một mã duy nhất (thực tế dùng mã ngẫu nhiên đủ dài, ví dụ UUID), gửi lại dùng đúng mã cũ; bên nhận thấy mã đã gặp thì trả lại kết quả lần trước. Lật sổ để bỏ bản trùng là deduplication, và nên ghi số hiệu cùng lúc với làm việc.

  Không có "đúng một lần" miễn phí: message vẫn có thể tới nhiều lần, nhưng nếu bên nhận bỏ qua bản trùng thì kết quả như một lần (effectively-once). Khác với làng, máy thường chỉ nhớ số hiệu một thời gian.

  Tập 7/30 "Chuyện làng Đình Sinh". Số dân (1.000 người), số hiệu đơn và câu chuyện trong làng là minh hoạ.

  Nguồn: RFC 9110 §9.2.2 https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2 · Azure Architecture Center, Idempotent Consumer pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #idempotency #systemdesign #laptrinh #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #idempotency #systemdesign #laptrinh #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn làm, nếu một request bị gửi lại hai lần thì chuyện gì xảy ra: có idempotency key, có bảng ghi các khoá đã xử lý, hay đang trông vào may mắn? Bạn từng gặp trường hợp "làm hai lần" nào chưa?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: RFC 9110 §9.2.2 https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2 (S1); Azure Idempotent Consumer pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer (S4); Azure Retry pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/retry (S5). Số người, số hiệu đơn và câu chuyện trong phim chỉ là minh hoạ.

Tuỳ chọn, **người đăng quyết định** (có tên nhà cung cấp trong link, nên không đưa vào caption): tài liệu API và bài blog kỹ thuật của một nhà cung cấp thanh toán mô tả cùng ý "client tạo khoá duy nhất, retry dùng cùng khoá" (S2 https://docs.stripe.com/api/idempotent_requests hạng A; S3 https://stripe.com/blog/idempotency hạng B). Chỉ là ví dụ của một nhà cung cấp, không phải mọi API đều như vậy. Bỏ qua dòng này nếu muốn giữ kênh không nêu tên sản phẩm.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 8 — "Cả làng gửi lại cùng một lúc"** (exponential backoff và jitter; đúng dòng teaser cuối video và `outline.md`). Chỉ nhắc đúng tên tập, không tiết lộ cách chữa vì chưa có nội dung đã fact-check. Có thể thêm cuối pin comment: "Tập sau: Cả làng gửi lại cùng một lúc". Đối chiếu tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.

## Điều kiện còn mở trước khi đăng (việc của con người)
1. **Nghe toàn bộ VO và mix một lượt** (qa.md "Cần người" #1–2; QA chưa nghe được). Trọng điểm: "Trong hệ thống" (31.64s); idempotency / idempotency key / idempotent / deduplication / message / at-least-once (nhịp 7–11); "rèn" (nhịp 3); "Khác với làng" (63.6s); nhịp ngắt ở dấu "—" và ":"; "Follow" (79.14s; không có trong `pronunciation.tsv`, cũng như "effectively-once" và "UUID"); giọng/tốc độ đều giữa các nhịp; mõ đúng một tiếng ~31.49s; nhạc không lấn lời; im lặng cuối. Nếu thuật ngữ bị đọc lệch rõ rệt thì không đăng, báo lại để TTS lại.
2. **Xem chạy liền trên điện thoại thật** (qa.md #3): lật 31.4–31.8s và 70.9–71.2s, wash 78.8s, reveal plaque outro, UI app che safe zone, Cam đọc ra ở teaser (76–78s), hook 1.6s đầu hiểu được khi tắt tiếng.
3. **Năm lỗi minor trong qa.md** (người quyết định chấp nhận hay yêu cầu sửa):
   - #1 plaque disclaimer hiện trễ ~0.15–0.26s so với lúc outro bắt đầu đọc (79.14s); đủ ~4.3s để đọc.
   - #2 SRT cue 34–36 cùng bắt đầu 79.140 và chồng nhau: khi upload SRT, kiểm tra nền tảng có báo lỗi/ghi đè cue không. Nếu lỗi, có thể bỏ cue 35–36 (disclaimer vẫn có trên hình và trong chân mô tả) nhưng phải báo QA xác nhận lại.
   - #3 thẻ "Hai-73" trượt vào bị cắt chữ "H" sát mép khung (~27.0s) và tay/cuộn của bác Thiết đè lên "Hai-73"/"Hai-74" trong sổ (27.0–27.8s): xem trên điện thoại, quyết định có chấp nhận không.
   - #4 **"Hai-74" quyết định giữ hay bỏ.** "Hai-74" xuất hiện trên hình (24–28s) nhưng không có trong script; storyboard ghi là minh hoạ (ASSUMPTION), không phải phát biểu kỹ thuật, và caption **không** nhắc. Phương án A: **giữ** (ví dụ giả định đã gắn nhãn, giúp thấy nhánh "số mới"; không cần render lại). Phương án B: **bỏ** (đổi bằng nét gạch giữa thay số theo storyboard #5; cần render lại, rồi QA lại, và cập nhật lại mốc/SRT nếu đổi). Người ghi quyết định vào đây: ______ (giữ / bỏ). Caption đúng với cả hai phương án.
   - #5 chip "số đã có → chỉ gửi lại biên nhận" hiện mờ (đang in) chồng dải đất, gần phụ đề, thoáng qua ~27.0s, đọc hết ở 27.8s: xem trên điện thoại, chấp nhận hoặc yêu cầu sửa.
4. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. True peak hiện -1.3 dBTP (đạt <= -1), dư địa nhỏ cho re-encode.
5. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
6. **Ảnh bìa:** khung 0 chỉ có nét đen chưa tô (khối màu vào dần). Chọn bìa thủ công ở khoảng 0:01–0:02 (plaque "1 ĐƠN HÀNG / 2 con dao", tờ đơn, hai con dao).
7. **Khai báo AI:** làm theo mục "Thông tin chung"; kiểm tra lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
8. Mở lại các link nguồn trước khi dán (S1 trích qua WebFetch).
9. Kiểm tra caption sau khi dán còn đủ chân mô tả bắt buộc (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng, và **không có tên sản phẩm** (Stripe) trong caption. qa.md yêu cầu kiểm lại mục mô tả ở bước này.
10. Quyết định có đưa dòng tuỳ chọn S2/S3 vào pin comment không.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
