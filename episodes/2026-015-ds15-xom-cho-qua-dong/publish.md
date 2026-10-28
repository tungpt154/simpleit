# Publish — 2026-015-ds15-xom-cho-qua-dong

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. `status.yaml` chưa chuyển sang `publish-ready` (để lead quyết).

## ĐIỀU KIỆN CÒN TREO TRƯỚC KHI ĐĂNG (từ `qa.md`, QA vòng 1, 2026-10-28)
QA = PASSED **có điều kiện nghe tai**. QA không nghe được audio, chưa chạy Whisper proxy. **Người làm phải nghe VO** (bản `exports/2026-015-ds15-xom-cho-qua-dong.vi.all.mp4`) và xác nhận:
1. Phát âm thuật ngữ: "shard", "hot partition", "data skew" (tts_text "data skiu"), "shard key", "range/hash partitioning", "mod": đọc ổn định, không méo.
2. Nhịp 7 "Trong hệ thống" (27.16s) sau đúng một tiếng mõ (26.98s): không lấn lời; "Follow" (80.18s) và tên "Làng Đình Sinh" (nhịp 2).
3. Ngắt câu ở nhịp 4, 9 (dài 11.2s), 10, 11; không lắp/lặp từ; nhạc không lấn lời.
4. Xem thử trong UI từng nền tảng (mốc con quả nặng B11, mũi tên B12; safe zone, phụ đề không bị che).

Việc nhỏ khác:
- QA lỗi #3: trong SRT, cue 39 (outro) và cue 40 (disclaimer) cùng bắt đầu 01:20,180. **Chỉ ảnh hưởng nếu tải SRT lên làm phụ đề rời** (chưa cần: phụ đề đã cháy vào hình). Nếu tải SRT, sửa lại thời gian trước.
- `qa.md` ghi "Mô tả (publish)... cần QA lại khi publisher-prep tạo file": **QA cần kiểm lại `publish.md` này** (dòng làng hư cấu + TTS + nhãn AI) trước khi giao người đăng.
- Storyboard (lỗi thời, QA lỗi #4) còn bản nháp mô tả ghi "Trong phần mềm". Bản trong file này đã sửa thành "Trong hệ thống", khớp VO/SRT/video và script v2.2.
- Thông số nền tảng (độ dài tối đa, giới hạn ký tự, safe zone) vẫn **chưa xác minh** (`docs/04`). Video 85.0s, 24 fps (ngoại lệ Lemo, chưa xác nhận từng nền tảng); thử đăng nháp / xem preview trước.

## Thông tin chung
- Ngôn ngữ: chỉ **vi** (bản EN tạm dừng).
- File video: `exports/2026-015-ds15-xom-cho-qua-dong.vi.all.mp4` (1080x1920, 85.0s, -14 LUFS).
- **Nhãn nội dung AI** (giọng TTS; theo `series/dinh-sinh/publish-notes.md` + `docs/04`):

| Nền tảng | Bật nhãn AI? | Ghi chú |
|---|---|---|
| Facebook Reels | **CÓ, bật** công cụ khai báo AI khi đăng | Meta yêu cầu với "realistic-sounding audio that was digitally created or altered"; giọng TTS thuộc diện này |
| TikTok | **CÓ, bật** nhãn AI-generated | Điều kiện bắt buộc **chưa xác minh**; bật là lựa chọn an toàn |
| YouTube Shorts | **Không bắt buộc** theo tiêu chí hiện tại (phim hoạt hình, không có người/cảnh thật bị làm giả) | Vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp, trả lời trung thực |

- **Chân mô tả bắt buộc (đã chèn ở mọi caption/mô tả bên dưới, cả ba nền tảng):**
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Nguồn chính đưa vào mô tả: **S1** (Azure Architecture Center, Sharding pattern), **S2** (Azure Well-Architected, Data partitioning), **S3** (MongoDB Manual, Hashed Sharding) — đều hạng A, đã fact-check passed. Chi tiết `research/sources.md`.
  - Điểm "cùng một khoá luôn ra cùng một số, nên một khoá quá nóng vẫn dồn vào một shard" (nhịp 11) là **suy luận** từ S4/S6, không có câu nguyên văn trong nguồn. Mô tả không gán câu này cho nguồn nào; S4, S6 chỉ nêu trong bình luận ghim nếu muốn.
  - Dòng nguồn có tên nhà cung cấp tài liệu (Microsoft, MongoDB). Nếu kênh không muốn nêu, xoá dòng "Nguồn" mà không ảnh hưởng nội dung khác.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế). **Chọn bìa thủ công ở khoảng 1,5–2,0s** (theo QA/storyboard): plaque "5 CUỐN SỔ / 1 người ngập việc", ông Lành bị vây giữa đám đông, bốn người ngồi quạt dưới gốc đa. Giữ chữ trong safe zone (trên >= ~250px, dưới <= y 1470).
- Hashtag viết không dấu (theo ds05-ds13). Tên series và tên làng **hư cấu**; không nêu công ty/sản phẩm trong caption.
- Câu chốt kênh "Follow kênh và ấn thích..." đã có trong lời đọc; **không lặp lại trong caption**.
- Lịch đăng dự kiến: _do người đăng chọn_ (YYYY-MM-DD HH:MM giờ VN).

## TikTok
- **vi** — Caption (ngắn; giới hạn ký tự chưa xác minh, nếu bị cắt thì giữ hai dòng đầu + chân bắt buộc):
  ```
  Chia đều số cuốn sổ chưa chắc chia đều công việc. Hot partition là gì, hash có cứu được không? (Chuyện làng Đình Sinh, tập 15/30)

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Hashtag: `#chuyenlangdinhsinh #sharding #systemdesign #kysuphanmem #hocit`
- Nhãn AI: **bật** (xem trên).
- Không dán URL nguồn vào caption TikTok (không bấm được); nếu cần, đưa vào bình luận ghim.

## YouTube Shorts
- **vi** — Tiêu đề (≈84 ký tự):
  `Sharding: vì sao chia đều số sổ vẫn có một shard quá tải (Chuyện làng Đình Sinh #15)`
  - Phương án ngắn: `Hot partition là gì? Chia sổ theo hash có đủ không?`
- Mô tả:
  ```
  Làng Đình Sinh có hơn năm nghìn người, sổ chia theo xóm, mỗi xóm một người giữ. Xóm Thượng chỉ dăm người, xóm Bến vài chục, xóm Chợ hàng trăm — đông gấp mười các xóm khác. Năm cuốn sổ, nhưng một người ngập việc, bốn người ngồi chơi. Ông Lành đổi cách chia: lấy tên chủ hộ, tính theo một quy tắc cố định ra một số từ một đến năm, số nào vào sổ ấy. Cái giá: muốn tra "cả xóm Chợ" phải lật đủ năm cuốn.

  Trong hệ thống, một shard bị dồn việc hơn hẳn các shard khác gọi là hot partition (mảnh nóng). Gốc rễ là phân bố lệch (data skew) vì shard key chia không đều. Chia theo xóm là chia theo một danh sách giá trị; range partitioning chia theo khoảng khoá liền nhau, hỏi theo khoảng thì nhanh; cả hai đều dễ lệch. Hash partitioning tính một con số từ khoá rồi chia theo số đó, tải rải đều hơn, nhưng hỏi theo nhóm hay khoảng phải hỏi mọi shard. Hash không cứu được một khoá quá nóng: cùng một khoá luôn ra cùng một số. Khác với làng ở chỗ máy tính hash trong nháy mắt; nhưng nếu chỉ chia lấy dư (hash(key) mod N, ký hiệu minh hoạ), thêm shard là phần lớn khoá đổi chỗ.

  Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc.

  Chuyện làng Đình Sinh, tập 15/30. Tập sau: Ai cũng hỏi giá gạo.

  Nguồn:
  - Sharding pattern, Azure Architecture Center: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
  - Data partitioning recommendations for reliability, Azure Well-Architected Framework: https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data
  - Hashed Sharding, MongoDB Manual: https://www.mongodb.com/docs/manual/core/hashed-sharding/

  Các con số trong làng (số người, "gấp mười", "cả trăm dòng mỗi ngày") chỉ là ví dụ minh hoạ. hash(key) → shard và hash(key) mod N là ký hiệu minh hoạ (pseudo-code).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #sharding #hashpartitioning #systemdesign #kysuphanmem #hocit
  ```
- Khai báo nội dung AI trong Studio: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu được hỏi (giọng TTS).
- Hashtag: `#chuyenlangdinhsinh #sharding #hashpartitioning #systemdesign #kysuphanmem #hocit` (3 hashtag đầu hiện trên tiêu đề; có thể rút còn 3-4 nếu YouTube cắt).

## Facebook Reels
- **vi** — Caption:
  ```
  Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc.

  Năm cuốn sổ, một người ngập việc, bốn người ngồi chơi. Trong hệ thống, một shard bị dồn việc hơn hẳn các shard khác gọi là hot partition (mảnh nóng). Video này đi qua: vì sao shard key chia lệch, chia theo danh sách giá trị khác range partitioning thế nào, hash partitioning rải đều hơn nhưng hỏi theo nhóm phải hỏi mọi shard, vì sao hash không cứu được một khoá quá nóng, và vì sao hash(key) mod N (ký hiệu minh hoạ) khiến thêm shard là phần lớn khoá đổi chỗ.

  Chuyện làng Đình Sinh, tập 15/30. Tập sau: Ai cũng hỏi giá gạo.

  Nguồn: Sharding pattern (Azure Architecture Center) https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding · Hashed Sharding (MongoDB Manual) https://www.mongodb.com/docs/manual/core/hashed-sharding/
  Số người, "gấp mười", "cả trăm dòng" trong làng chỉ là ví dụ minh hoạ.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #sharding #systemdesign #kysuphanmem #hocit
  ```
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.

## Câu hỏi gợi thảo luận (pin comment)
Chọn một (nội dung tự đăng bởi người; không nêu kinh nghiệm cá nhân giả):
- "Nếu là ông Lành, bạn sẽ chọn gì làm khoá chia sổ: tên xóm, tên chủ hộ, hay thứ khác? Hỏi theo nhóm và tải đều, bạn ưu tiên cái nào?"
- Phương án kỹ thuật hơn: "Hash giúp tải đều nhưng làm câu hỏi theo khoảng/nhóm đắt hơn. Hệ thống của bạn hay hỏi theo khoá đơn lẻ hay theo khoảng?"

Bình luận ghim kèm (tuỳ chọn): link nguồn S1-S3, và S4/S6 (MongoDB "Choose a Shard Key", AWS DynamoDB write sharding) cho phần khoá quá nóng, ghi rõ đây là phần suy luận từ tài liệu.

## Tập tiếp theo (đề xuất)
ds16 "Ai cũng hỏi giá gạo" (đúng teaser cuối video: cả chợ ngày nào cũng hỏi kho "Giá gạo hôm nay bao nhiêu?"). Theo `series/dinh-sinh/outline.md`; lead xác nhận.

## Checklist cho người đăng
- [ ] Đã nghe VO xong, 4 mục "điều kiện treo" ở đầu file được xác nhận
- [ ] QA kiểm lại `publish.md` này (mục "Mô tả" trong qa.md)
- [ ] Bìa chọn ở 1,5-2,0s
- [ ] Chân mô tả bắt buộc có trong cả 3 nền tảng
- [ ] FB: bật khai báo AI · TikTok: bật AI-generated · YT: không bắt buộc, giữ dòng TTS
- [ ] Xem preview UI từng nền tảng (phụ đề, safe zone)
- [ ] Sau khi đăng: ghi URL vào `status.yaml` > `published` (việc của người)
