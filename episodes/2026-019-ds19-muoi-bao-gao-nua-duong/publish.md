# Publish — 2026-019-ds19-muoi-bao-gao-nua-duong

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (v2, changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1 failed vì B8, vòng 2 2026-10-29: 0 blocker, 0 major, 2 minor còn lại + SRT chồng cue, các mục cần nghe tai). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **Chú Tào hô "ghi"** nhịp 7 (≈34.3-35.2s): ASR nghe ra "hobby"/"chú tạo". Nghe ra "ghi" rõ không? Bong bóng "Ghi!" hiện 34.55-35.0s, phải khớp tiếng. Nghe nhầm thì mất ý "hô ghi rồi mới tô mực".
- [ ] **"two-phase commit"** nhịp 11 (≈62-64s): ASR nghe "Two-Face Commit"; pronunciation.tsv ghi ear-ok (cách 1). Xác nhận "phase" không nghe thành "face".
- [ ] **"distributed transaction"** nhịp 8 (≈39-42s) và câu dẫn cố định **"Trong hệ thống, đây là..."** (ASR nghe "Tông hệ thống"): nghe ra "Trong" rõ không?
- [ ] **"Khác với làng"** nhịp 12 (≈70s, ASR "Các vây làng"), **"xe gãy trục"** nhịp 4 (≈16s, ASR "xe gãi chục"), **"Xóm Đoài"**, **"bút chì"**, **"lò rèn bác Thiết"**: nghe lướt, không nhầm nghĩa.
- [ ] Ngắt nhịp ở dấu "—" (nhịp 7, 8, 12) tự nhiên; **nhạc không lấn lời**; **đúng một tiếng mõ** ở 39.04s (lúc lật sang mặt sau); "Follow" ≈85.8s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B4 (xe gãy trục 16.7), B6 (chặng đá 25.2-26.45), B7 (hô "ghi" 34.3, tô mực 34.95, chú Tào đi 37.15), B9 (hai dấu ✓ 47.6/48.0, khoá vỡ 50.85/51.5), B10 (ba ô, mũi tên ngược).

## Thông tin chung
- File đăng: `exports/2026-019-ds19-muoi-bao-gao-nua-duong.vi.all.mp4` (**89.500s**, 2148 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.4 dBFS; sát trần 90s của docs/04, không được dựng thêm cho dài hơn) · phụ đề: `captions/ds19.vi.srt` (41 cue: cue 40 outro nguyên văn, cue 41 disclaimer; hai cue chồng thời gian, xem "Việc con người làm trước khi đăng" #8).
- Tập 19/30, "Mười bao gạo đi nửa đường" (Chương II; khái niệm chính: distributed transaction; liên quan: atomicity, saga & compensating action, two-phase commit).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 40). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds20. Nháp storyboard gồm 8 thẻ (#systemdesign #distributedsystems #saga #twophasecommit #database #laptrinh #congnghe #chuyenlangDinhSinh); rút còn 5-6 thẻ cho gọn, đưa #chuyenlangdinhsinh lên đầu cho thống nhất cả series. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Không nêu số liệu kỹ thuật; video chỉ có "5.000 người" và "mười bao" (minh hoạ).
- **Ảnh bìa / thumbnail:** khung đầu có plaque "10 BAO GẠO / biến mất trên giấy", hai sổ ("Xóm Đông −10" / "Xóm Đoài —") và xe bò gãy trục với 10 bao còn nguyên (qa.md: khung 0.3s mới đang vẽ khung viền/tiêu đề, phụ đề chưa hiện). Nên chọn bìa thủ công ở khoảng **1.0-2.0s**, khi plaque và hai sổ đã đầy đủ. Xem bìa trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "Saga design pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) | caption (cả 3), pin comment |
| S3 | **A** | Microsoft Azure Architecture Center, "Compensating Transaction pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) | caption (YouTube, Facebook), pin comment |
| S4 | **A** | Jim Gray & Leslie Lamport, "Consensus on Transaction Commit" (arXiv cs/0408036) (https://arxiv.org/abs/cs/0408036) | caption (cả 3, nguồn của câu "2PC chặn khi coordinator hỏng"), pin comment |
| S5 | **A** | PostgreSQL 18 Documentation, "PREPARE TRANSACTION" (https://www.postgresql.org/docs/current/sql-prepare-transaction.html) | YouTube, pin comment |
| S2 | B | Chris Richardson, microservices.io, "Pattern: Saga" (https://microservices.io/patterns/data/saga.html) | YouTube, pin comment |

- Bốn nguồn hạng A (S1, S3, S4, S5), một nguồn hạng B (S2). Caption TikTok dẫn S1 và S4; Facebook dẫn S1, S3, S4; YouTube liệt kê đủ.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - distributed transaction: một lần ghi trải qua nhiều database (S1);
  - atomicity: trong một database, hoặc mọi thao tác thành công hoặc không gì cả; qua nhiều database điều đó không tự có (S1);
  - saga: chuỗi giao dịch nhỏ, mỗi bước có compensating action để gỡ; gỡ là **ghi thêm**, không phải xoá sạch; lúc đang dở người khác vẫn thấy trạng thái dở dang, tức không có cô lập như một transaction thường (S1, S2, S3);
  - two-phase commit: các bên chuẩn bị, giữ khoá, chờ lệnh điều phối; **điều phối hỏng lúc các bên đang giữ chỗ thì cả nhóm bị treo** (S4, S5). **Không** viết 2PC "luôn treo", "không bao giờ dùng", hay "an toàn tuyệt đối"; không nhắc biến thể chống treo; không nói saga/2PC cái nào tốt hơn;
  - "khác với làng": trên mạng thường không biết bước kia hỏng hay chỉ chậm, nên mỗi bước phải làm lại được mà không trùng (S3);
  - câu kết "Trong một cuốn sổ, ghi là xong. Giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường." là `OPINION` (câu kết series, đúng về kỹ thuật).
- Năm nghìn người, mười bao gạo, chú Tào, bà Hai, xe gãy trục, hai xóm Đông/Đoài là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Trong truyện gạo **không mất**, xe chỉ gãy trục và quay về.

## TikTok
- **vi** — Caption:
  ```
  Sổ xóm Đông đã trừ mười bao, xe gãy trục giữa đường, sổ xóm Đoài chưa cộng: mười bao "biến mất" trên giấy, dù gạo không mất. Trong hệ thống, đó là distributed transaction: một lần ghi trải qua nhiều database. Hai cách xử lý: saga (từng bước, mỗi bước có cách gỡ, nhưng trạng thái dở dang bị người khác nhìn thấy) và two-phase commit (các bên cùng giữ chỗ, chờ bên điều phối; điều phối hỏng lúc đang giữ chỗ thì cả nhóm bị treo). Nguồn: Microsoft Azure Architecture Center, Saga pattern; Gray & Lamport, "Consensus on Transaction Commit".

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #distributedsystems #saga #twophasecommit #database
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #distributedsystems #saga #twophasecommit #database
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈55 ký tự, dưới 100): `Mười bao gạo đi nửa đường: một lần ghi qua hai cuốn sổ`
  - Có nhãn series nếu muốn: `Saga và two-phase commit: Mười bao gạo đi nửa đường (Đình Sinh #19)` (≈68 ký tự).
- Mô tả:
  ```
  Sổ xóm Đông đã trừ mười bao, xe giữa đường gãy trục phải quay về, sổ xóm Đoài chưa cộng: mười bao "biến mất" trên giấy. Gạo không mất, sổ chỉ đang ghi dở. Hồi chỉ có một cuốn sổ thì trừ bên này, cộng bên kia trên cùng một trang là xong; giờ có hai cuốn sổ thì phải tính cả lúc đang đi nửa đường. Làng có hai cách. Cách một: chia từng bước, bước nào cũng có cách gỡ (xóm Đông ghi thêm dòng hoàn mười bao). Cách hai: hai sổ cùng viết bút chì giữ chỗ, chờ chú Tào hô "ghi" thì cùng tô mực; chậm, và chú Tào vắng thì cả hai sổ treo.

  Trong hệ thống, đây là distributed transaction: một lần ghi trải qua nhiều database. Trong một database, transaction có atomicity: hoặc mọi thao tác thành công, hoặc không gì cả; qua nhiều database, điều đó không tự có. Cách một là saga: chuỗi giao dịch nhỏ, mỗi bước có compensating action để gỡ. Nhưng gỡ là ghi thêm, không phải xoá sạch, và lúc đang dở, người khác vẫn thấy trạng thái dở dang. Cách hai là two-phase commit: các bên chuẩn bị, giữ khoá, chờ lệnh điều phối (coordinator); điều phối hỏng lúc các bên đang giữ chỗ thì cả nhóm bị treo. Khác với làng: xe gãy thì ai cũng thấy, còn trên mạng thường không biết bước kia hỏng hay chỉ chậm, nên mỗi bước phải làm lại được mà không trùng.

  Theo mình, trong một cuốn sổ, ghi là xong. Giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường.

  Lưu ý: số dân (năm nghìn người), mười bao gạo, chú Tào, bà Hai và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không phải hướng dẫn chọn cách xử lý cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: Microsoft Azure Architecture Center, Saga design pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
  - S3: Microsoft Azure Architecture Center, Compensating Transaction pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction
  - S4: Gray & Lamport, "Consensus on Transaction Commit": https://arxiv.org/abs/cs/0408036
  - S5: PostgreSQL 18 Documentation, PREPARE TRANSACTION: https://www.postgresql.org/docs/current/sql-prepare-transaction.html
  - S2: Chris Richardson, microservices.io, Pattern: Saga: https://microservices.io/patterns/data/saga.html

  Chuyện làng Đình Sinh, tập 19/30. Tập sau: Lò rèn làm đủ thứ.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #distributedsystems #saga #twophasecommit #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #distributedsystems #saga #twophasecommit #Shorts
- Phụ đề: tải `captions/ds19.vi.srt` (phụ đề cháy đã có). Cue 40 (outro, 1:25.78-1:28.20) và cue 41 (disclaimer, 1:25.72-1:29.44) chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 41 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Sổ xóm Đông đã trừ mười bao, xe gãy trục giữa đường, sổ xóm Đoài chưa cộng: mười bao "biến mất" trên giấy. Gạo không mất, sổ chỉ đang ghi dở. Hồi một cuốn sổ thì ghi là xong; giờ hai cuốn sổ thì phải tính cả lúc đang đi nửa đường.

  Trong hệ thống, đây là distributed transaction: một lần ghi trải qua nhiều database, nên atomicity (hoặc mọi thao tác thành công, hoặc không gì cả) không tự có. Cách một là saga: chuỗi giao dịch nhỏ, mỗi bước có compensating action để gỡ; gỡ là ghi thêm chứ không xoá sạch, và lúc đang dở người khác vẫn thấy trạng thái dở dang. Cách hai là two-phase commit: các bên chuẩn bị, giữ khoá, chờ lệnh điều phối; điều phối hỏng lúc các bên đang giữ chỗ thì cả nhóm bị treo. Khác với làng, trên mạng thường không biết bước kia hỏng hay chỉ chậm, nên mỗi bước phải làm lại được mà không trùng.

  Theo mình, trong một cuốn sổ, ghi là xong. Giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường.

  Tập 19/30 "Chuyện làng Đình Sinh". Số dân (năm nghìn người), mười bao gạo và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Lò rèn làm đủ thứ.

  Nguồn: Microsoft Azure Architecture Center, Saga design pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/saga · Microsoft Azure Architecture Center, Compensating Transaction pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction · Gray & Lamport, "Consensus on Transaction Commit" https://arxiv.org/abs/cs/0408036

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #distributedsystems #saga #twophasecommit
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #distributedsystems #saga #twophasecommit
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm có việc nào ghi vào nhiều nơi cùng lúc không? Bạn xử lý lúc "đang đi nửa đường" bằng cách nào: từng bước có bước gỡ, hay chờ một bên điều phối?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Saga design pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/saga (S1, hạng A) và Compensating Transaction pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction (S3, hạng A); Gray & Lamport, "Consensus on Transaction Commit" https://arxiv.org/abs/cs/0408036 (S4, hạng A); PostgreSQL 18, PREPARE TRANSACTION https://www.postgresql.org/docs/current/sql-prepare-transaction.html (S5, hạng A); Chris Richardson, Pattern: Saga https://microservices.io/patterns/data/saga.html (S2, hạng B). Số người, mười bao gạo và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 20** — "Lò rèn làm đủ thứ" (khớp `series/dinh-sinh/outline.md` dòng tập 20, khái niệm monolith; khớp teaser trong video "TẬP SAU / Lò rèn làm đủ thứ"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; biên phải x ≤ 900 (hình bò ở hook tới ≈895; **khung sổ xóm Đoài ở B13 (81.0-82.0s) sát biên x ≈ 895-900**, kiểm tra nút like/share có che không); hai lần lật (≈39.0s và ≈77.6s).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - **M1** (69.7-70.1s, đầu B12): giấy trống ≈0.4-0.5s trước tiêu đề "KHÁC VỚI LÀNG", VO đang nói.
   - **M2** (84.5-85.2s, teaser): đạo cụ dao/cuốc ở mép trái vẫn dạng khối, chỉ gợi chung "đồ sắt"; bản lề và nồi nhận ra được.
   - **SRT cue 40/41 chồng thời gian** (outro 1:25.78-1:28.20, disclaimer 1:25.72-1:29.44); một vài cue đọc nhanh ≈20-24 ký tự/giây (khớp nhịp VO).
   - **Thời lượng 89.5s**, sát trần 90s: không được dựng lại cho dài hơn; nếu nền tảng đo khác một chút, kiểm tra không bị coi là quá 90s.
   - **Khung sổ xóm Đoài sát biên x 900** ở B13 (đã đưa từ 915 về ≈895-900, xem mục 3).
   - Mục tai còn mở (xem checklist đầu file).
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 41 cue. Cue 40 (outro) và cue 41 (disclaimer) chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 41.
9. **Ảnh bìa:** chọn thủ công khoảng 1.0-2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S5) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
