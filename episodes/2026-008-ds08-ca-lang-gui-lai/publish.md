# Publish — 2026-008-ds08-ca-lang-gui-lai

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-008-ds08-ca-lang-gui-lai.vi.all.mp4` (80.833s, 1940 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds08.vi.srt` (32 cue: cue 31 outro 76.28–79.20, cue 32 disclaimer 79.24–80.77; không chồng nhau)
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 31). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Các bản dưới giữ ngắn (tiêu đề YouTube < 100 ký tự; TikTok ngắn nhất). Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds07 (bản nháp trong storyboard có dấu, đã đổi cho thống nhất).
- Không nhắc địa danh thật nào (không "Hải Dương"). Không nêu tên công ty/nhà cung cấp trong caption ngoài nguồn "Google SRE Book" đã ghi trên hình.

### Nguồn (từ `research/sources.md`, không thêm nguồn ngoài)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | B | AWS Builders' Library — Timeouts, retries, and backoff with jitter (Marc Brooker) | pin comment |
| S2 | B | AWS Architecture Blog — Exponential Backoff And Jitter (Marc Brooker) | pin comment |
| S3 | **A** | Microsoft Azure Architecture Center — Retry Storm antipattern | caption (cả 3), pin comment |
| S4 | B | Google SRE Book, Ch. 22 Addressing Cascading Failures | caption (cả 3; nguồn của "64", đã ghi trên hình), pin comment |
| S5 | B | Stripe Engineering Blog — Designing robust and predictable APIs with idempotency | **chỉ pin comment, tuỳ người quyết** (URL có tên nhà cung cấp) |

- Chỉ có **S3 là hạng A**; không đủ 3 nguồn hạng A. Caption dẫn S3 (A) và S4 (B) vì S4 là nguồn của con số 64 và đã hiện trên video ("Nguồn: Google SRE Book"). Không nâng hạng nguồn.
- S1, S2, S4, S5 từng được trích qua WebFetch; fact-check (2026-10-26) đã mở lại và đối chiếu nguyên văn. Người đăng vẫn nên mở lại link trước khi dán.
- Bám nội dung đã fact-check, không thêm khẳng định mới:
  - retry storm: retry dồn dập làm dịch vụ đang hồi phục lại quá tải (S1, S3);
  - exponential backoff: chờ lâu gấp bội sau mỗi lần, **gấp đôi chỉ là ví dụ**, thường có mức trần (S1, S2);
  - jitter: thêm khoảng ngẫu nhiên để rải các lần thử; chỉ backoff thì vẫn dồn thành cụm (S1, S2); không nêu công thức hay biến thể có tên;
  - retry limit mỗi request + retry budget cả hệ thống, hết ngân sách thì báo lỗi, không thử nữa (S3, S4); không nêu phần trăm;
  - nhiều tầng cùng thử: mỗi tầng 4 lần (1 lần đầu + 3 lần thử lại), ba tầng **có thể** thành 64 lần (S4: "may create"); không viết "là 64", không nêu tên các tầng.
- "1.000 người", "tối đa năm lần", cầu, cụ Bá, bà Hai, thăm giấy, hạt gạo, dãy `1 → 2 → 4 → 8` là **minh hoạ/hư cấu** (ASSUMPTION); "năm lần" **không** phải con số khuyến nghị.
- Câu kết "Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng." là `OPINION` (câu kết series).

## TikTok
- **vi** — Caption:
  ```
  Cầu vừa sửa xong, cả làng ùa lên, cầu lại quá tải. Trong hệ thống, cảnh ấy là retry storm: retry dồn dập làm dịch vụ đang hồi phục lại quá tải. Cách chữa trong video: chờ lâu gấp bội sau mỗi lần (exponential backoff, thường có trần), thêm khoảng ngẫu nhiên (jitter), giới hạn số lần thử (retry limit, retry budget). Khác với làng: nhiều tầng cùng thử có thể thành 4 × 4 × 4 = 64 lần. Nguồn: Azure Architecture Center (Retry Storm antipattern); Google SRE Book.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #retrystorm #systemdesign #laptrinh #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #retrystorm #systemdesign #laptrinh #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈75 ký tự, dưới 100): `Cầu vừa sửa xong, cả làng ùa lên — retry storm | Chuyện làng Đình Sinh #8`
  - Ngắn hơn nếu cần: `Cả làng gửi lại cùng một lúc — retry storm`.
- Mô tả:
  ```
  Cầu sang xóm Chợ gãy, ai cũng gửi lại thư. Khi cầu sửa xong, cả đám đông cùng dồn lên một lúc và cầu lại quá tải. Cụ Bá đặt lệ mới: mỗi lần gửi lại, chờ lâu gấp đôi lần trước; cộng thêm một khoảng bốc thăm để không ai trùng giờ ai; quá năm lần thì thôi, báo lại cho người gửi. Cái giá: thư đến chậm hơn.

  Video nói về: trong hệ thống, cảnh ấy là retry storm: retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa. Chờ lâu gấp bội sau mỗi lần (ví dụ gấp đôi) là exponential backoff, thường có một mức trần. Nhưng nếu ai cũng chờ đúng bằng nhau thì họ lại cùng tới một lúc, nên thêm một khoảng ngẫu nhiên (jitter) để rải các lần thử ra. Mỗi request chỉ thử lại vài lần; cả hệ thống cũng nên có retry budget, hết ngân sách thì báo lỗi, không thử nữa. Khác với làng: trong hệ thống, một yêu cầu có thể được thử lại ở nhiều tầng. Mỗi tầng thử bốn lần, ba tầng chồng lên nhau có thể thành 64 lần (4 × 4 × 4).

  Lưu ý: số dân (1.000 người), "năm lần", dãy 1 → 2 → 4 → 8 và câu chuyện trong phim là minh hoạ, không phải con số khuyến nghị. Con số 64 là mức tối đa khi cả ba tầng đều thử hết lượt.

  Nguồn tham khảo:
  - Azure Architecture Center, Retry Storm antipattern: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/
  - Google SRE Book, chương 22 Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/

  Chuyện làng Đình Sinh, tập 8/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #retrystorm #systemdesign #laptrinh #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #retrystorm #systemdesign #laptrinh #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds08.vi.srt` (phụ đề cháy đã có; 32 cue tuần tự, không chồng).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Cầu sang xóm Chợ gãy, ai cũng gửi lại thư. Khi cầu sửa xong, cả đám đông cùng dồn lên một lúc và cầu lại quá tải.

  Trong hệ thống, cảnh ấy là retry storm: retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa. Cách chữa trong video: chờ lâu gấp bội sau mỗi lần (exponential backoff, ví dụ gấp đôi, thường có mức trần); thêm một khoảng ngẫu nhiên (jitter) để rải các lần thử ra; giới hạn mỗi request chỉ thử lại vài lần, và cả hệ thống có retry budget, hết ngân sách thì báo lỗi, không thử nữa.

  Khác với làng: một yêu cầu có thể được thử lại ở nhiều tầng. Mỗi tầng thử bốn lần, ba tầng chồng lên nhau có thể thành 64 lần (4 × 4 × 4).

  Tập 8/30 "Chuyện làng Đình Sinh". Số dân (1.000 người), "năm lần" và câu chuyện trong làng là minh hoạ, không phải con số khuyến nghị.

  Nguồn: Azure Architecture Center, Retry Storm antipattern https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/ · Google SRE Book, chương 22 https://sre.google/sre-book/addressing-cascading-failures/

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #retrystorm #systemdesign #laptrinh #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #retrystorm #systemdesign #laptrinh #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Khi một dịch vụ bạn làm bị lỗi, client của bạn thử lại thế nào: ngay lập tức, có backoff, có jitter, có giới hạn số lần? Bạn đã từng thấy retry làm tình hình tệ hơn chưa?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Azure Retry Storm antipattern https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/ (S3); Google SRE Book, chương 22 https://sre.google/sre-book/addressing-cascading-failures/ (S4); AWS Builders' Library, Timeouts, retries, and backoff with jitter https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ (S1); AWS Architecture Blog, Exponential Backoff And Jitter https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ (S2). Số người, "năm lần" và câu chuyện trong phim chỉ là minh hoạ.

Tuỳ chọn, **người đăng quyết định** (link có tên nhà cung cấp): S5 https://stripe.com/blog/idempotency (hạng B) cũng nhắc backoff theo `2^n` và jitter. Chỉ là ví dụ của một nhà cung cấp. Bỏ qua nếu muốn giữ kênh không nêu tên sản phẩm.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 9 — "Một cuốn sổ, một ngọn đèn dầu"** (single point of failure; đúng dòng teaser cuối video và `series/dinh-sinh/outline.md`). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check. Có thể thêm cuối pin comment: "Tập sau: Một cuốn sổ, một ngọn đèn dầu". Đối chiếu tên/số tập với outline trước khi nhắc.

## Điều kiện còn mở trước khi đăng (việc của con người)
1. **Nghe toàn bộ VO và mix một lượt** (qa.md "Vòng 2 > Không nghe được"; QA không nghe được). Trọng điểm: "Trong hệ thống" (nhịp 7 ~31.96s, nhịp 11 ~60.1s); retry storm, exponential backoff, jitter, "request" (~53.3s), **"retry budget" (56.5–57.3s)**, "sáu mươi tư" (~67.4s); "Follow" (76.3s) và "TTS"; nhịp ngắt ở "—" và ":"; tốc độ đều giữa các nhịp, nhất là nhịp 10 và 11 sau khi TTS lại; mõ đúng một tiếng ~31.78s; nhạc không lấn lời; im lặng cuối. **Lưu ý "retry budget":** TTS đọc bằng cách viết riêng của tập này (`retry  budget`, hai dấu cách, trong `pronunciation.tsv` của tập; bạn đã nghe chọn); chữ trên hình/phụ đề vẫn là "retry budget". Cần nghe lại ngay trong video thật. Nếu thuật ngữ bị đọc lệch rõ rệt thì không đăng, báo lại để TTS lại.
2. **Xem chạy liền trên điện thoại thật** (qa.md Vòng 2): lật 31.7–32.0s và ~68.2s/71.7s, UI nền tảng che safe zone, hook 1.5s đầu hiểu được khi tắt tiếng.
3. **Phụ đề SRT:** 32 cue tuần tự (outro cue 31 từ 76.28; disclaimer cue 32 từ 79.24, trong khi trên hình disclaimer đã có từ 76.28; sidecar chỉ để upload). Sau khi upload, xem nền tảng có hiển thị đúng không.
4. **Lỗi minor còn lại trong qa.md Vòng 2** (người quyết định chấp nhận hay yêu cầu sửa): chú thích "Nguồn: Google SRE Book" hiện đặc ~1.4s (66.79–68.17s), thấp hơn mục tiêu 1.5s một chút; caption đã ghi nguồn bằng chữ. Ba minor còn lại của vòng 1 (disclaimer trễ, SRT chồng cue, plaque tắt giữa nhịp) đã xử lý.
5. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. True peak hiện -1.6 dBTP (đạt <= -1).
6. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
7. **Ảnh bìa:** khung 0 chỉ có nét đen chưa tô (khối màu vào dần). Chọn bìa thủ công ở khoảng 0:01–0:02 (plaque "Cầu vừa sửa xong / cả làng ùa lên", cầu, đám đông).
8. **Khai báo AI:** làm theo mục "Thông tin chung"; kiểm tra lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
9. Mở lại các link nguồn trước khi dán.
10. Kiểm tra caption sau khi dán còn đủ chân mô tả bắt buộc (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu kiểm lại mục mô tả ở bước này.
11. Quyết định có đưa dòng tuỳ chọn S5 vào pin comment không.
12. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
