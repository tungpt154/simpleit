# Publish — 2026-009-ds09-mot-cuon-so

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-009-ds09-mot-cuon-so.vi.all.mp4` (83.208s, 1997 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds09.vi.srt` (33 cue: cue 32 outro 78.64–81.56, cue 33 disclaimer 81.60–83.15; không chồng nhau)
- Tập 9/30, "Một cuốn sổ, một ngọn đèn dầu" (khái niệm chính: single point of failure; liên quan: redundancy, replication, availability).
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
- Hashtag viết không dấu, theo quy ước ds05–ds08 (bản nháp trong storyboard có dấu, đã đổi cho thống nhất).
- Không nhắc địa danh thật nào, không dùng câu ca dao, không nêu bối cảnh vùng miền. Không nêu tên công ty/sản phẩm trong phần kể; tên nhà xuất bản tài liệu chỉ xuất hiện ở dòng "Nguồn" (xem dưới).
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (khối màu vào dần, theo thiết kế; qa.md info C). Chọn bìa thủ công ở khoảng **1.5s**: plaque "MỘT NGỌN ĐÈN ĐỔ / cả chợ ngừng bán chịu", ô dưới đèn đổ + lửa liếm mép sổ, ô trên quầy bà Hai (qa.md đã xem khung 1.0s và 2.0s đều đọc được; biển "Không bán chịu" đã hạ hẳn ở 2.0s). Nếu khung 1.5s biển đang hạ dở, lấy khoảng 1.8–2.0s.

### Nguồn (từ `research/sources.md`, không thêm nguồn ngoài)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center — Make all things redundant | caption (cả 3), pin comment |
| S2 | **A** | Microsoft Azure Well-Architected Framework — Architecture strategies for designing for redundancy (RE:05) | caption (cả 3), pin comment |
| S3 | **A** | PostgreSQL 18 Docs — Ch. 26 High Availability, Load Balancing, and Replication | YouTube, pin comment |
| S4 | **A** | AWS Well-Architected, Reliability Pillar — REL10-BP01 Deploy the workload to multiple locations | YouTube, pin comment |
| S5 | **A** | MySQL 8.4 Reference Manual — Ch. 19 Replication | caption (cả 3), pin comment |
| S6 | **A** | PostgreSQL 18 Docs — 26.2 Log-Shipping Standby Servers (Streaming Replication) | YouTube, Facebook, pin comment |

- Cả sáu nguồn hạng A. TikTok chỉ dẫn S1, S2, S5 (ngắn); YouTube và pin comment dẫn đủ S1–S6; Facebook dẫn S1, S2, S5, S6.
- Người đăng mở lại link trước khi dán (truy cập lần cuối 2026-10-26).
- Bám nội dung đã fact-check, không thêm khẳng định mới:
  - single point of failure: một chỗ mà hỏng thì cả hệ thống dừng (diễn giải, S1/S4 hỗ trợ theo ngữ cảnh; không có định nghĩa nguyên văn một câu từ nguồn, xem `research/sources.md`). Ví dụ một database chạy trên đúng một máy là **ví dụ**, không phải định nghĩa duy nhất;
  - redundancy: nhiều bản giống nhau của cùng một thành phần (S2);
  - replication: sao chép dữ liệu sang bản khác; mỗi bản trên máy khác là một replica (S1, S5);
  - availability: một máy hỏng mà hệ thống vẫn phục vụ được (S2, S3);
  - cái giá: thêm máy, thêm tiền, phải giữ các bản khớp nhau (S1, S2);
  - sao chép thường tự động nhưng mặc định bất đồng bộ nên có độ trễ nhỏ giữa bản chính và bản sao (S5, S6). Trong caption diễn đạt "thường vẫn trễ một chút"; **không** viết "bất đồng bộ" hay đơn vị thời gian, **không** nói replica tự thành Primary / failover (tập 11).
- "1.000 người", "50 người", "500 người", "ba bản sổ", sổ bốc cháy, ông Lành, cụ Bá, Cam, bà Hai là **minh hoạ/hư cấu** (ASSUMPTION). Không phải số liệu thật.
- Câu kết "Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại." là `OPINION` (câu kết series).

## TikTok
- **vi** — Caption:
  ```
  Làng có một cuốn sổ duy nhất ghi mọi chuyện nợ nần. Đèn dầu đổ, sổ cháy sém, người giữ sổ ốm: chợ ngừng bán chịu. Trong hệ thống, đó là single point of failure (điểm lỗi duy nhất): một chỗ mà hỏng thì cả hệ thống dừng. Cách chữa trong video: nhiều bản giống nhau (redundancy), sao chép dữ liệu (replication) sang bản sao (replica) để hệ thống còn phục vụ được (availability). Cái giá: thêm máy, thêm tiền, giữ các bản khớp nhau; máy chép tự động nhưng thường vẫn trễ một chút. Nguồn: Azure Architecture Center (Make all things redundant); Azure Well-Architected (RE:05); MySQL 8.4 Reference Manual (Replication).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #singlepointoffailure #replication #systemdesign #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #singlepointoffailure #replication #systemdesign #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈90 ký tự, dưới 100): `Cả chợ ngừng bán chịu vì một cuốn sổ — single point of failure | Chuyện làng Đình Sinh #9`
  - Ngắn hơn nếu cần: `Một cuốn sổ cháy, cả chợ ngừng bán chịu — single point of failure`.
- Mô tả:
  ```
  Làng Đình Sinh có một nghìn người, mọi chuyện ai nợ ai nằm trong một cuốn sổ của ông Lành, thủ bạ. Một đêm đèn dầu đổ, sổ cháy sém, ông Lành lại ốm: ba ngày liền không ai tra được, chợ ngừng bán chịu. Cụ Bá cho chép thêm hai bản, một ở đình, một ở nhà cụ; tối nào Cam cũng chép trang mới sang. Tốn công hơn, và ba bản phải luôn giống nhau.

  Video nói về: trong hệ thống, cuốn sổ duy nhất ấy là single point of failure (điểm lỗi duy nhất): một chỗ mà hỏng thì cả hệ thống dừng, ví dụ một database chỉ chạy trên đúng một máy. Có nhiều bản giống nhau của cùng một thành phần là redundancy (dự phòng). Với dữ liệu, đó là sao chép (replication); mỗi bản trên máy khác là một bản sao (replica). Một máy hỏng, vẫn còn bản khác để tra và có thể thay thế, hệ thống vẫn có thể phục vụ: gọi là availability (độ sẵn sàng). Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau. Khác với làng: máy chép tự động, gần như liên tục, nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp.

  Lưu ý: số dân (1.000 người), các mốc 50 và 500 người, "ba bản" và câu chuyện trong phim là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không phải hướng dẫn cấu hình hay chọn sản phẩm.

  Nguồn tham khảo:
  - Azure Architecture Center, Make all things redundant: https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/redundancy
  - Azure Well-Architected Framework, designing for redundancy (RE:05): https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy
  - PostgreSQL 18 Docs, High Availability, Load Balancing, and Replication: https://www.postgresql.org/docs/current/high-availability.html
  - AWS Well-Architected Reliability Pillar, REL10-BP01: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_fault_isolation_multiaz_region_system.html
  - MySQL 8.4 Reference Manual, Replication: https://dev.mysql.com/doc/refman/8.4/en/replication.html
  - PostgreSQL 18 Docs, Log-Shipping Standby Servers (Streaming Replication): https://www.postgresql.org/docs/current/warm-standby.html

  Chuyện làng Đình Sinh, tập 9/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #singlepointoffailure #replication #systemdesign #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #singlepointoffailure #replication #systemdesign #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds09.vi.srt` (phụ đề cháy đã có; 33 cue tuần tự, không chồng).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Làng Đình Sinh có một cuốn sổ duy nhất ghi ai nợ ai. Một đêm đèn dầu đổ, sổ cháy sém, người giữ sổ lại ốm: ba ngày liền không ai tra được, chợ ngừng bán chịu. Làng cho chép thêm hai bản, nhưng tốn công và ba bản phải luôn giống nhau.

  Trong hệ thống, cuốn sổ duy nhất ấy là single point of failure (điểm lỗi duy nhất): một chỗ mà hỏng thì cả hệ thống dừng, ví dụ một database chỉ chạy trên đúng một máy. Cách chữa trong video: có nhiều bản giống nhau của cùng một thành phần (redundancy); với dữ liệu thì sao chép (replication), mỗi bản trên máy khác là một bản sao (replica). Một máy hỏng mà hệ thống vẫn phục vụ được gọi là availability (độ sẵn sàng).

  Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau. Khác với làng: máy chép tự động, gần như liên tục, nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp.

  Tập 9/30 "Chuyện làng Đình Sinh". Số dân (1.000 người), các mốc 50 và 500 người, "ba bản" và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: Azure Architecture Center, Make all things redundant https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/redundancy · Azure Well-Architected Framework, RE:05 https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy · MySQL 8.4 Reference Manual, Replication https://dev.mysql.com/doc/refman/8.4/en/replication.html · PostgreSQL 18 Docs, Streaming Replication https://www.postgresql.org/docs/current/warm-standby.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #singlepointoffailure #replication #systemdesign #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #singlepointoffailure #replication #systemdesign #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, đâu là "cuốn sổ duy nhất" (một database, một máy, một người nắm một việc)? Nếu nó hỏng vào đúng đêm nay, điều gì dừng lại và mất bao lâu để làm lại?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Azure, Make all things redundant https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/redundancy (S1); Azure Well-Architected, RE:05 https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy (S2); PostgreSQL, High Availability https://www.postgresql.org/docs/current/high-availability.html (S3); AWS Well-Architected REL10-BP01 https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_fault_isolation_multiaz_region_system.html (S4); MySQL 8.4, Replication https://dev.mysql.com/doc/refman/8.4/en/replication.html (S5); PostgreSQL, Streaming Replication https://www.postgresql.org/docs/current/warm-standby.html (S6). Số người, "ba bản" và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 10 — "Hai cuốn sổ, hai con số"** (replication lag; đúng dòng teaser cuối video "Tập sau: Hai cuốn sổ, hai con số" và `series/dinh-sinh/outline.md`). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check. Có thể thêm cuối pin comment: "Tập sau: Hai cuốn sổ, hai con số". Đối chiếu tên/số tập với outline trước khi nhắc.

## Điều kiện còn mở trước khi đăng (việc của con người)
1. **Nghe toàn bộ VO và mix một lượt** (qa.md "Cần người"; QA không nghe được). Trọng điểm: "Trong hệ thống" (33.8s); "single point of failure", "database" (chưa có dòng trong `pronunciation.tsv`), "redundancy", "replication", "replica" (đủ ba âm tiết, không nhầm "replication"), "availability", "Follow" (78.6s); nhịp ngắt ở "—" và ":"; tốc độ đều; mõ đúng một tiếng ~33.62s; nhạc không lấn lời. Nếu thuật ngữ bị đọc lệch rõ rệt thì không đăng, báo lại để TTS lại.
2. **Xem chạy liền trên điện thoại thật:** lật 33.5–33.9s và 71.8–72.0s, UI nền tảng che safe zone, hook 2.24s hiểu được khi tắt tiếng.
3. **Nét đứt Replica -> Primary ở B11 (57.4–61.6s)** — qa.md lỗi #1 (minor): chưa thấy fact-check xác nhận riêng nét này; có thể bị đọc là failover tự động. Caption đã tránh nói failover. Người quyết định chấp nhận hay yêu cầu fact-checker xem/bỏ nét đứt trước khi đăng.
4. **Minor còn lại trong qa.md** (người quyết định chấp nhận hay sửa): #2 chữ "tốn công · phải giữ cho khớp" bị ngược xuyên giấy ở mặt sau; #3 phụ đề cue 29 (nhịp 13b) 3 dòng; #4 teaser B15 mái nhà nhỏ khó nhận; #5 chỗ lệch Primary/Replica ở B13 khó thấy; #6 ba phụ đề ngắn.
5. **Phụ đề SRT:** 33 cue tuần tự (outro cue 32 từ 78.64; disclaimer cue 33 từ 81.60, trong khi trên hình disclaimer đã có từ 78.64; SRT chỉ để upload). Sau khi upload, xem nền tảng hiển thị đúng chưa.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. True peak -1.7 dBTP, -14.0 LUFS (đạt).
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Ảnh bìa:** chọn thủ công khoảng 1.5s (xem "Thông tin chung").
9. **Khai báo AI:** làm theo mục "Thông tin chung"; kiểm tra lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
10. Mở lại các link nguồn trước khi dán. Dòng "Nguồn" có tên nhà xuất bản tài liệu (Azure, AWS, PostgreSQL, MySQL); nếu muốn kênh không nêu tên sản phẩm thì bỏ dòng nguồn khỏi caption và chỉ giữ ở pin comment.
11. Kiểm tra caption sau khi dán còn đủ chân mô tả bắt buộc (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu kiểm lại mục mô tả ở bước này.
12. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
