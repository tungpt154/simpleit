# Publish — 2026-011-ds11-so-chinh-ngap-nuoc

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-011-ds11-so-chinh-ngap-nuoc.vi.all.mp4` (82.500s, 1980 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds11.vi.srt` (35 cue: cue 34 outro nguyên văn, cue 35 hai dòng disclaimer; xem mục "Việc con người cần làm" #5)
- Tập 11/30, "Sổ chính ngập nước" (khái niệm chính: failover; liên quan: heartbeat/timeout, asynchronous replication, synchronous replication và cái giá của nó).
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
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds10.
- **Không nêu con số thời gian** của máy (video cố ý bỏ; "ba buổi" chỉ là minh hoạ của làng). Không nêu tên sản phẩm trong phần kể; tên nhà xuất bản tài liệu chỉ xuất hiện ở dòng "Nguồn". Không nói witness, quorum, STONITH hay cách chọn máy chính (thuộc tập 12).
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế). Chọn bìa thủ công ở khoảng **2.0s**: plaque "CÓ SỔ DỰ PHÒNG / vẫn bị đòi nợ lần nữa", bác Thiết giơ hai tay trắng, sổ "Bác Thiết — còn nợ" khoanh đỏ.

### Nguồn (từ `research/sources.md`, ID đúng như script; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | PostgreSQL 18 Docs — 26.3 Failover | caption (cả 3), pin comment |
| S2 | **A** | PostgreSQL 18 Docs — 26.2.8 Synchronous Replication | caption (cả 3), pin comment |
| S3 | **A** | PostgreSQL 18 Docs — Ch. 26 High Availability, Load Balancing, and Replication | caption (cả 3), pin comment |
| S4 | **A** | Microsoft Azure Well-Architected Framework — Using Availability Zones and Regions | YouTube, pin comment |
| S5 | B | Unmesh Joshi (martinfowler.com) — Patterns of Distributed Systems: HeartBeat | YouTube, pin comment |
| S6 | **A** | MySQL 8.4 Reference Manual — Ch. 19 Replication | YouTube, Facebook, pin comment |
| S7 | **A** | Microsoft Azure Architecture Center — Make all things redundant | YouTube, pin comment |

- Caption TikTok chỉ dẫn S1, S2, S3 (hạng A, ngắn); Facebook dẫn S1, S2, S3, S6; YouTube và pin comment dẫn đủ S1–S7 (S5 là hạng B, đã ghi rõ trong mô tả YouTube).
- Người đăng mở lại link trước khi dán.
- Bám nội dung đã fact-check (passed, re-check v2.1), không thêm khẳng định mới:
  - failover: chuyển sang bản dự phòng khi bản chính hỏng; "chuyển đổi dự phòng" (S1, S7);
  - heartbeat: các máy gửi tín hiệu đều đặn để biết máy chính còn sống; quá hạn không thấy thì coi như hỏng (suy luận có căn cứ S5, S1);
  - asynchronous replication: báo "đã ghi" trước, chép sau; lúc failover những dòng chưa kịp chép **có thể** mất, chép càng trễ mất càng nhiều (S2, S3, S4);
  - synchronous replication: chờ ít nhất một máy chép xác nhận rồi mới báo; khi chuyển sang đúng máy ấy, dòng đã báo không mất **chỉ vì máy chính hỏng** (S2, S4, S6) — không viết "không bao giờ mất";
  - cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về; bản chép hỏng thì việc ghi có thể treo (S2);
  - khác với làng: máy không thấy nước lụt, chỉ thấy heartbeat im lặng; im lặng có khi chỉ là chậm (S1, S5).
- "Hai nghìn người" (dân số làng), "ba ngày", "ba buổi", lụt, bác Thiết, ông Lành, cụ Bá, Cam là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Trong máy, ngưỡng quá hạn không phải "ba buổi".
- Câu kết "Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó." là `OPINION` (câu kết series).

## TikTok
- **vi** — Caption:
  ```
  Có sẵn sổ dự phòng, bác Thiết vẫn bị đòi nợ lần nữa: lụt về, làng đổi sang bản đình làm sổ chính, nhưng bản đình thiếu dòng bác trả nợ. Trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng gọi là failover (chuyển đổi dự phòng). Máy dùng heartbeat để biết máy chính còn sống; quá hạn không thấy thì coi như hỏng. Chép sau khi báo "đã ghi" (asynchronous replication): lúc failover những dòng chưa kịp chép có thể mất. Chờ máy chép xác nhận rồi mới báo (synchronous replication): dòng đã báo không mất chỉ vì máy chính hỏng, đổi lại mỗi lần ghi chờ thêm ít nhất một vòng đi về và bản chép hỏng thì việc ghi có thể treo. Nguồn: PostgreSQL 18 Docs (Failover); PostgreSQL 18 Docs (Synchronous Replication); PostgreSQL 18 Docs (High Availability).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈82 ký tự, dưới 100): `Có sổ dự phòng mà bác Thiết vẫn bị đòi nợ — failover (Chuyện làng Đình Sinh #11)`
  - Ngắn hơn nếu cần: `Sổ dự phòng thiếu dòng bác Thiết trả nợ — failover`.
- Mô tả:
  ```
  Làng Đình Sinh có hai nghìn người. Sổ chính ở nhà ông Lành, bản đình chép theo. Lụt về, ngập ngõ nhà ông Lành. Ngày đầu chợ chờ, ngày thứ hai không ai ghi được, ngày thứ ba cụ Bá cho lấy bản đình làm sổ chính. Nhưng bản đình thiếu vài dòng chưa kịp chép, trong đó có dòng bác Thiết trả nợ hôm trước lũ. Làng đặt luật mới: ba buổi không có tin sổ chính thì coi như hỏng, chỉ cụ Bá được quyết đổi; từ nay ghi dòng nào vào sổ chính, Cam chép ngay sang một bản khác, có biên nhận mới báo "đã ghi". Cái giá: ghi chậm hơn.

  Video nói về: trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng gọi là failover (chuyển đổi dự phòng). Để biết máy chính còn sống, các máy gửi tín hiệu đều đặn (heartbeat); quá hạn không thấy thì coi như hỏng. Nếu máy chính báo "đã ghi" trước, chép sau (asynchronous replication) thì lúc failover những dòng chưa kịp chép có thể mất; chép càng trễ, mất càng nhiều. Nếu chờ ít nhất một máy chép xác nhận rồi mới báo (synchronous replication), thì khi chuyển sang đúng máy ấy, dòng đã báo không mất chỉ vì máy chính hỏng. Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về, và bản chép hỏng thì việc ghi có thể treo. Khác với làng ở chỗ: máy không thấy nước lụt, chỉ thấy heartbeat im lặng, mà im lặng có khi chỉ là chậm.

  Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó.

  Lưu ý: số dân (hai nghìn người), "ba ngày", "ba buổi" và câu chuyện trong phim là minh hoạ, không phải số liệu thật; trong máy, ngưỡng quá hạn không phải "ba buổi". Video chỉ giới thiệu khái niệm, không phải hướng dẫn cấu hình hay chọn sản phẩm.

  Nguồn tham khảo (S5 là nguồn hạng B):
  - PostgreSQL 18 Docs, 26.3 Failover: https://www.postgresql.org/docs/current/warm-standby-failover.html
  - PostgreSQL 18 Docs, 26.2.8 Synchronous Replication: https://www.postgresql.org/docs/current/warm-standby.html
  - PostgreSQL 18 Docs, High Availability, Load Balancing, and Replication: https://www.postgresql.org/docs/current/high-availability.html
  - Microsoft Azure Well-Architected Framework, Using Availability Zones and Regions: https://learn.microsoft.com/en-us/azure/well-architected/design-guides/regions-availability-zones
  - Unmesh Joshi, Patterns of Distributed Systems: HeartBeat: https://martinfowler.com/articles/patterns-of-distributed-systems/heartbeat.html
  - MySQL 8.4 Reference Manual, Replication: https://dev.mysql.com/doc/refman/8.4/en/replication.html
  - Microsoft Azure Architecture Center, Make all things redundant: https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/redundancy

  Chuyện làng Đình Sinh, tập 11/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds11.vi.srt` (phụ đề cháy đã có). Lưu ý cue 35 (disclaimer) cùng mốc bắt đầu 77.94s với cue 34 (outro), hai cue chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 35 khỏi file tải lên (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Có sẵn sổ dự phòng, vậy mà bác Thiết vẫn bị đòi nợ lần nữa. Lụt về, ngập ngõ nhà ông Lành; ngày thứ ba cụ Bá cho lấy bản đình làm sổ chính, nhưng bản đình thiếu vài dòng chưa kịp chép, trong đó có dòng bác Thiết trả nợ hôm trước lũ. Làng đặt luật mới: ghi dòng nào vào sổ chính, Cam chép ngay sang một bản khác, có biên nhận mới báo "đã ghi". Cái giá: ghi chậm hơn.

  Trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng gọi là failover (chuyển đổi dự phòng). Để biết máy chính còn sống, các máy gửi tín hiệu đều đặn (heartbeat); quá hạn không thấy thì coi như hỏng. Nếu báo "đã ghi" trước, chép sau (asynchronous replication) thì lúc failover những dòng chưa kịp chép có thể mất. Nếu chờ ít nhất một máy chép xác nhận rồi mới báo (synchronous replication), thì khi chuyển sang đúng máy ấy, dòng đã báo không mất chỉ vì máy chính hỏng.

  Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về, và bản chép hỏng thì việc ghi có thể treo. Khác với làng: máy không thấy nước lụt, chỉ thấy heartbeat im lặng, mà im lặng có khi chỉ là chậm.

  Tập 11/30 "Chuyện làng Đình Sinh". Số dân (hai nghìn người), "ba ngày", "ba buổi" và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: PostgreSQL 18 Docs, 26.3 Failover https://www.postgresql.org/docs/current/warm-standby-failover.html · PostgreSQL 18 Docs, 26.2.8 Synchronous Replication https://www.postgresql.org/docs/current/warm-standby.html · PostgreSQL 18 Docs, High Availability https://www.postgresql.org/docs/current/high-availability.html · MySQL 8.4 Reference Manual, Replication https://dev.mysql.com/doc/refman/8.4/en/replication.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm có bản dự phòng không? Khi bản chính hỏng, bạn chọn báo "đã ghi" ngay (có thể mất vài dòng) hay chờ bản chép xác nhận (chậm hơn, và có thể treo khi bản chép hỏng)? Vì sao?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: PostgreSQL, 26.3 Failover https://www.postgresql.org/docs/current/warm-standby-failover.html (S1); PostgreSQL, 26.2.8 Synchronous Replication https://www.postgresql.org/docs/current/warm-standby.html (S2); PostgreSQL, High Availability https://www.postgresql.org/docs/current/high-availability.html (S3); Microsoft Azure, Using Availability Zones and Regions https://learn.microsoft.com/en-us/azure/well-architected/design-guides/regions-availability-zones (S4); Joshi, HeartBeat https://martinfowler.com/articles/patterns-of-distributed-systems/heartbeat.html (S5, hạng B); MySQL 8.4, Replication https://dev.mysql.com/doc/refman/8.4/en/replication.html (S6); Microsoft Azure, Make all things redundant https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/redundancy (S7). Số người, "ba ngày", "ba buổi" và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 12 — "Hai cuốn sổ cùng làm chủ"** (đúng dòng teaser cuối video "Tập sau: Hai cuốn sổ cùng làm chủ"). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check. Có thể thêm cuối pin comment: "Tập sau: Hai cuốn sổ cùng làm chủ". Đối chiếu tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.

## Việc con người cần làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai trước khi đăng** (qa.md vòng 2 "Chưa kiểm được"; QA không nghe được audio, chỉ có ASR không ổn định):
   - **"Lụt về"** (nhịp 3, ≈8.2–10.0s): ASR vòng 1 không nhận ra 4/4 lần. Nếu nghe sai: đổi `tts_text` (vd. "Nước lụt về") / `pronunciation.tsv` và tạo lại nhịp 3, dựng lại, QA lại phần đó.
   - **"heartbeat"** (nhịp 8 ≈38–40s và nhịp 12 ≈66–69s): ASR nghe ra "hạt/hát beat". Nếu lạ tai: thêm dòng vào `pronunciation.tsv` (`ear?`), tạo lại nhịp.
   - Nghe thêm: "failover" (nhịp 7, 9), "asynchronous / synchronous replication", "dự phòng", "Follow" (outro 77.94s); nhịp ngắt câu; một tiếng mõ quanh 31.06s; nhạc không lấn lời; SFX không gắt.
   - Nếu thuật ngữ bị đọc lệch rõ rệt thì **không đăng**, báo lại để TTS lại.
2. **Bật nhãn AI** khi đăng theo mục "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật** (khung UI TikTok/Reels/Shorts): lật mặt sau ≈30.9–31.4s và lật về ≈69.2–69.7s; safe zone; hook 3s đầu hiểu được khi tắt tiếng; teaser Cam rõ ở 74–77s.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - R2-1 (≈58.5–58.7s): khoảng 0.15s khung gần trống ở chuyển cảnh B10→B11.
   - R2-2 (≈68–69s): nét gạch chéo đè chữ "Primary" ở cột trái B12 (chủ đích, vẫn đọc được).
   - Chữ "hoặc" trên hình B12 là từ nối ngoài danh sách chữ trong storyboard; QA và fact-check đã chấp nhận (nit: thêm vào danh sách chữ được phép cho đồng bộ).
5. **Phụ đề SRT:** 35 cue. Cue 34 (outro, 77.94–80.36) và cue 35 (disclaimer, 77.94–82.44) bắt đầu cùng mốc, nên **chồng thời gian** (khác ds10 vốn tuần tự; qa.md ghi "tuần tự" chưa nói rõ điểm này). Cue 32 hai dòng. Sau khi upload, xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 35.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.1 LUFS, true peak -1.6 dBFS (đạt).
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Ảnh bìa:** chọn thủ công khoảng 2.0s (xem "Thông tin chung").
9. Mở lại các link nguồn trước khi dán. Dòng "Nguồn" có tên nhà xuất bản tài liệu (PostgreSQL, MySQL, Microsoft...); nếu muốn kênh không nêu tên sản phẩm thì bỏ dòng nguồn khỏi caption và chỉ giữ ở pin comment.
10. Kiểm caption sau khi dán còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả ở bước này.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
12. (Nit, không ảnh hưởng video) `fact-check.md` header vẫn ghi "script v1" (các mục re-check v2, v2.1 đã có bên dưới).
