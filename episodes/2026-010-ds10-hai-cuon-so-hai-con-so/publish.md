# Publish — 2026-010-ds10-hai-cuon-so-hai-con-so

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-010-ds10-hai-cuon-so-hai-con-so.vi.all.mp4` (80.917s, 1942 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds10.vi.srt` (33 cue: cue 32 outro nguyên văn, cue 33 disclaimer 79.12–81.15; tuần tự, không chồng)
- Tập 10/30, "Hai cuốn sổ, hai con số" (khái niệm chính: replication lag; liên quan: leader–follower, eventual consistency, read-your-writes).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 32). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds09 (bản nháp trong storyboard đã khớp quy ước).
- **Không nêu con số thời gian** nào của máy (video cố ý bỏ "dưới một giây"); không nêu tên sản phẩm trong phần kể. Tên nhà xuất bản tài liệu chỉ xuất hiện ở dòng "Nguồn". Không dùng từ "đồng bộ / bất đồng bộ", không nói failover (tập 11).
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế; qa.md info C). Chọn bìa thủ công ở khoảng **1.5s**: plaque "SÁNG: ĐÃ TRẢ / Chiều: "còn nợ"", bà Hai giơ biên nhận có ấn đỏ, sổ ở đình (qa.md đã xem khung 1.0s và 2.2s đều đọc được).

### Nguồn (từ `research/sources.md`, ID đúng như script)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | PostgreSQL 18 Docs — Ch. 26 High Availability, Load Balancing, and Replication | caption (cả 3), pin comment |
| S2 | **A** | PostgreSQL 18 Docs — 26.2.5 Streaming Replication | YouTube, Facebook, pin comment |
| S3 | B | Werner Vogels — Eventually Consistent (Revisited), 2008 | YouTube, pin comment |
| S4 | **A** | MySQL 8.4 Reference Manual — Ch. 19 Replication | caption (cả 3), pin comment |
| S5 | **A** | MongoDB Manual — Read Preference | YouTube, pin comment |
| S6 | B | Unmesh Joshi (martinfowler.com) — Leader and Followers | YouTube, pin comment |
| S7 | B | Unmesh Joshi (martinfowler.com) — Follower Reads | YouTube, pin comment |
| S8 | **A** | MongoDB Manual — Read Isolation, Consistency, and Recency | YouTube, Facebook, pin comment |
| S9 | **A** | Eric Brewer — CAP Twelve Years Later, IEEE Computer 45(2), 2012 | YouTube, pin comment |

- Caption TikTok chỉ dẫn S1, S2, S4 (hạng A, ngắn); Facebook dẫn S1, S2, S4, S8; YouTube và pin comment dẫn đủ S1–S9 (S3, S6, S7 là hạng B, đã ghi rõ trong mô tả YouTube).
- Người đăng mở lại link trước khi dán (truy cập lần cuối 2026-10-26).
- Bám nội dung đã fact-check, không thêm khẳng định mới:
  - replication lag: khoảng chậm giữa bản chính và bản chép (S2, S1);
  - leader–follower: một máy chính nhận mọi lệnh ghi; các máy theo chép lại và trả lời câu hỏi đọc; leader = primary, follower = replica (S1, S4, S6, S7);
  - eventual consistency: đọc ở máy theo có thể ra số cũ; nếu thôi ghi mới thì sớm muộn mọi bản sẽ khớp (S5, S8, S3);
  - read-your-writes: ai vừa ghi thì thấy ngay điều mình ghi; **"cách đơn giản"** là đọc lại ở máy chính (suy luận có nguồn S9, S5; **không** viết "cách duy nhất");
  - cái giá: mọi lệnh ghi vẫn dồn vào một máy (S4, S7);
  - khác với làng: máy chép tự động, thường rất nhanh, nhưng không bằng 0, và máy theo yếu/quá tải thì có thể tụt xa (S2, S1).
- "Một nghìn người", "nửa ngày", "cả ngày", "ba bản sổ", việc người khác ghi thẳng vào sổ đình, ông Lành, cụ Bá, Cam, bà Hai là **minh hoạ/hư cấu** (ASSUMPTION). Không phải số liệu thật; độ trễ trong máy ngắn hơn nhiều so với "nửa ngày".
- Câu kết "Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó." là `OPINION` (câu kết series).

## TikTok
- **vi** — Caption:
  ```
  Bà Hai trả nợ sáng nay, chiều ra đình tra sổ vẫn thấy còn nợ: bản sổ ở đình chép chậm. Trong hệ thống, khoảng chậm đó là replication lag (độ trễ sao chép). Cách làng xoay xở trong video: chỉ một máy chính nhận mọi lệnh ghi, các máy theo chép lại (leader–follower); đọc ở máy theo có thể ra số cũ, nhưng thôi ghi mới thì sớm muộn các bản sẽ khớp (eventual consistency); ai vừa ghi thì đọc lại ở máy chính (read-your-writes). Cái giá: mọi lệnh ghi dồn vào một máy. Máy chép thường rất nhanh nhưng không bằng 0. Nguồn: PostgreSQL 18 Docs (High Availability); PostgreSQL 18 Docs (Streaming Replication); MySQL 8.4 Reference Manual (Replication).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈84 ký tự, dưới 100): `Bà Hai trả nợ rồi, sổ vẫn bảo còn nợ — replication lag (Chuyện làng Đình Sinh #10)`
  - Ngắn hơn nếu cần: `Trả nợ rồi mà sổ vẫn bảo còn nợ — replication lag`.
- Mô tả:
  ```
  Bà Hai trả nợ ở nhà ông Lành. Chiều ra đình tra sổ: vẫn còn nợ. Làng Đình Sinh có một nghìn người, sổ nợ có ba bản (nhà ông Lành, ở đình, nhà cụ Bá). Lúc ít việc, tối nào Cam cũng chép kịp. Lúc đông việc, trang mới chất thành chồng, bản ở đình chậm nửa ngày, có hôm cả ngày. Rồi có người ghi thẳng vào bản ở đình, và ba cuốn lệch nhau thật. Ông Lành ra luật: chỉ sổ chính nhà ông được ghi, hai bản kia chép theo, chỉ để tra. Cái giá: hàng người trước nhà ông Lành dài ra.

  Video nói về: trong hệ thống, khoảng chậm của bản chép gọi là replication lag (độ trễ sao chép). Luật của ông Lành gọi là leader–follower: leader (= primary) nhận mọi lệnh ghi; follower (= replica) chép lại và trả lời câu hỏi đọc. Đọc ở máy theo có thể ra số cũ; nhưng nếu thôi ghi mới, sớm muộn mọi bản sẽ khớp: nhất quán sau cùng (eventual consistency). Còn ai vừa ghi thì phải thấy ngay điều mình ghi: read-your-writes; cách đơn giản là đọc lại ở máy chính. Cái giá: mọi lệnh ghi vẫn dồn vào một máy. Khác với làng: máy chép tự động, thường rất nhanh, nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa, và nhanh đến mấy cũng chưa phải ngay lập tức.

  Lưu ý: số dân (một nghìn người), "nửa ngày", "cả ngày", "ba bản" và câu chuyện trong phim là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không phải hướng dẫn cấu hình hay chọn sản phẩm.

  Nguồn tham khảo (S3, S6, S7 là nguồn hạng B):
  - PostgreSQL 18 Docs, High Availability, Load Balancing, and Replication: https://www.postgresql.org/docs/current/high-availability.html
  - PostgreSQL 18 Docs, Streaming Replication: https://www.postgresql.org/docs/current/warm-standby.html
  - Werner Vogels, Eventually Consistent (Revisited): https://www.allthingsdistributed.com/2008/12/eventually_consistent.html
  - MySQL 8.4 Reference Manual, Replication: https://dev.mysql.com/doc/refman/8.4/en/replication.html
  - MongoDB Manual, Read Preference: https://www.mongodb.com/docs/manual/core/read-preference/
  - Unmesh Joshi, Patterns of Distributed Systems: Leader and Followers: https://martinfowler.com/articles/patterns-of-distributed-systems/leader-follower.html
  - Unmesh Joshi, Patterns of Distributed Systems: Follower Reads: https://martinfowler.com/articles/patterns-of-distributed-systems/follower-reads.html
  - MongoDB Manual, Read Isolation, Consistency, and Recency: https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/
  - Eric Brewer, CAP Twelve Years Later, IEEE Computer 2012: https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf

  Chuyện làng Đình Sinh, tập 10/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds10.vi.srt` (phụ đề cháy đã có). Lưu ý cue 30 (câu kết) là một dòng 65 ký tự trong SRT (qa.md info A); nếu nền tảng hiển thị xấu thì ngắt dòng trước khi tải.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Sáng bà Hai trả nợ ở nhà ông Lành. Chiều ra đình tra sổ: vẫn còn nợ. Sổ nợ của làng có ba bản; khi đông việc, bản ở đình chép chậm hơn, và khi có người ghi thẳng vào đó thì ba cuốn lệch nhau thật. Ông Lành ra luật: chỉ sổ chính được ghi, hai bản kia chép theo, chỉ để tra. Cái giá: hàng người trước nhà ông dài ra.

  Trong hệ thống, khoảng chậm của bản chép gọi là replication lag (độ trễ sao chép). Luật của ông Lành gọi là leader–follower: leader (= primary) nhận mọi lệnh ghi; follower (= replica) chép lại và trả lời câu hỏi đọc. Đọc ở máy theo có thể ra số cũ, nhưng nếu thôi ghi mới thì sớm muộn mọi bản sẽ khớp (eventual consistency). Ai vừa ghi thì phải thấy ngay điều mình ghi (read-your-writes); cách đơn giản là đọc lại ở máy chính.

  Cái giá: mọi lệnh ghi vẫn dồn vào một máy. Khác với làng: máy chép tự động, thường rất nhanh, nhưng không bằng 0, và máy theo yếu hay quá tải thì có thể tụt xa.

  Tập 10/30 "Chuyện làng Đình Sinh". Số dân (một nghìn người), "nửa ngày", "cả ngày", "ba bản" và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: PostgreSQL 18 Docs, High Availability https://www.postgresql.org/docs/current/high-availability.html · PostgreSQL 18 Docs, Streaming Replication https://www.postgresql.org/docs/current/warm-standby.html · MySQL 8.4 Reference Manual, Replication https://dev.mysql.com/doc/refman/8.4/en/replication.html · MongoDB Manual, Read Isolation, Consistency, and Recency https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, có chỗ nào người dùng vừa ghi xong mà đọc lại ra dữ liệu cũ không? Bạn xử lý thế nào: đọc lại ở máy chính, hay chấp nhận chờ bản sao khớp?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: PostgreSQL, High Availability https://www.postgresql.org/docs/current/high-availability.html (S1); PostgreSQL, Streaming Replication https://www.postgresql.org/docs/current/warm-standby.html (S2); Vogels, Eventually Consistent (Revisited) https://www.allthingsdistributed.com/2008/12/eventually_consistent.html (S3, hạng B); MySQL 8.4, Replication https://dev.mysql.com/doc/refman/8.4/en/replication.html (S4); MongoDB, Read Preference https://www.mongodb.com/docs/manual/core/read-preference/ (S5); Joshi, Leader and Followers https://martinfowler.com/articles/patterns-of-distributed-systems/leader-follower.html (S6, hạng B); Joshi, Follower Reads https://martinfowler.com/articles/patterns-of-distributed-systems/follower-reads.html (S7, hạng B); MongoDB, Read Isolation, Consistency, and Recency https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/ (S8); Brewer, CAP Twelve Years Later https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf (S9). Số người, "nửa ngày" và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 11 — "Sổ chính ngập nước"** (failover; đúng dòng teaser cuối video "Tập sau: Sổ chính ngập nước" và `series/dinh-sinh/outline.md`). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check. Có thể thêm cuối pin comment: "Tập sau: Sổ chính ngập nước". Đối chiếu tên/số tập với outline trước khi nhắc.

## Việc con người cần làm trước khi đăng
1. **Nghe toàn bộ VO và mix một lượt** (qa.md "Mục QA KHÔNG kiểm được"; QA không nghe được audio). Trọng điểm:
   - **replication lag** (≈34.8–38.8s), **leader–follower** (≈39.3s, chỗ gạch ngang), **eventual consistency** (≈52–53.7s), **read-your-writes** (≈56–59s), "**Follow**" (outro 76.66s). `pronunciation.tsv` đã có `replication lag`, `leader–follower`, `eventual consistency`, `read-your-writes`, `replica` ghi "ok", nhưng **không có dòng** cho "Follow". "Primary"/"Replica" chỉ xuất hiện trên hình, VO không đọc.
   - Nhịp ngắt ở "—" và ":" (vd. "replication lag — độ trễ sao chép", "khớp:", "ghi:"); tốc độ đều.
   - Mõ đúng **một** tiếng quanh 33.62s (events.json xác nhận một lần, chưa nghe); nhạc không lấn lời; SFX (tách gỗ, ấn đóng) không gắt.
   - Nếu thuật ngữ bị đọc lệch rõ rệt thì không đăng, báo lại để TTS lại.
2. **Bật nhãn AI** khi đăng theo mục "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật** (khung UI TikTok/Reels/Shorts): lật mặt sau 33.8–34.3s và lật về 69.7–70.2s; safe zone; hook 3s đầu hiểu được khi tắt tiếng. Ô `Follower` trái ở mặt sau sát lề trái ~60px (đúng biên, qa.md).
4. **Minor còn mở trong qa.md** (người quyết định chấp nhận hay yêu cầu sửa; không chặn đăng theo kết quả QA `passed`):
   - #1 B2 (≈2.8–6.2s): hơn 3s đầu nhịp 2 thưa, ba mái + sổ hiện muộn so với lời; dải `farRoofs` trông như nét nguệch ngoạc.
   - #2 B7 (36–38.5s): hình mờ xuyên giấy của mặt trước còn rõ tới ~37.5s, hơi rối (không có chữ xuyên).
   - #3 B9 (46.9–48.1s): vòng đỏ cắt ngang chữ "Follower"; chỗ "ít vạch hơn" nhỏ trên điện thoại.
   - #4 B8–B9: `penIcon` giống một mũi tên xiên, nhìn như hai mũi tên vào Leader (ý "ghi" vẫn rõ nhờ lời và phụ đề).
   - #5 B7: Cam trên mũi tên nhỏ (~75px), `miniRoof` không nhận ra là nhà ông Lành/đình; vòng đỏ đồng hồ cát đang vẽ dở.
   - #6 B12: đồng hồ cát nhỏ bên Follower trái (~50px), "một hạt cát" không thấy được trên điện thoại; khác biệt trái/phải chủ yếu nhờ chip chữ.
   - #7 B14 teaser: "nước" là mảng giấy trắng có nét gợn, độ nhận biết thấp; hiểu là lụt nhờ phụ đề/plaque.
5. **Phụ đề SRT:** 33 cue. Cue 33 disclaimer bắt đầu 78.80s trong SRT, trong khi trên hình đã có từ ~76.34s (qa.md info B; SRT chỉ để upload). Cue 30 một dòng 65 ký tự (info A). Sau khi upload, xem nền tảng hiển thị đúng chưa.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.0 LUFS, true peak -1.7 dBTP (đạt).
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Ảnh bìa:** chọn thủ công khoảng 1.5s (xem "Thông tin chung").
9. Mở lại các link nguồn trước khi dán. Dòng "Nguồn" có tên nhà xuất bản tài liệu (PostgreSQL, MySQL, MongoDB...); nếu muốn kênh không nêu tên sản phẩm thì bỏ dòng nguồn khỏi caption và chỉ giữ ở pin comment.
10. Kiểm caption sau khi dán còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu kiểm lại mô tả ở bước này.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
12. (Nit, không ảnh hưởng video) `script.vi.md` tiêu đề vẫn ghi "Phiên bản: v2" trong khi lịch sử là v2.1; nên đồng bộ.
