# Publish — 2026-024-ds24-mot-phuong-giu-het-nguoi

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, re-check v2 + changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 5 minor, 6 mục cần người nghe tai). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **QUAN TRỌNG NHẤT: "sáu người cho phường rèn"** nhịp 6 (≈29.6s). ASR nghe lần 2 thành "phường **than**". Phải nghe ra "**rèn**" rõ. Nếu tai nghe là "than": **major** (sai nghĩa với hình áo đen/lò rèn), không đăng, tạo lại nhịp 6.
- [ ] **"Chú Tào"** nhịp 5 (≈21.6s, ASR "chú tàu"), **"phường"** (ASR lẫn "phương"), **"khuân vác"** (ASR lẫn "khuân phác"; ASR nghe đúng ở cả 3 chỗ nhưng storyboard lo ngại).
- [ ] Các chỗ ASR lệch, cần phân biệt nhiễu ASR với lỗi TTS thật: "Làng Đình Sinh" nhịp 2 và "Làng chia lại" nhịp 6 (ASR "Lạng"; phải nghe ra "Làng"), "Như vách ngăn" nhịp 6 (ASR "Nhiều"), "Ngày thường" nhịp 3 (ASR "Ai thưởng"), "Khác với làng" nhịp 11 (ASR "Gấp với lãng"), "Dùng chung" nhịp 12 (ASR "Tùng chung"), "thì chỉ cạn" nhịp 9 (ASR "khi chỉ cạn"), "Nhưng rồi…" nhịp 13 (ASR "Xin rồi").
- [ ] Thuật ngữ đã nghe ra đúng ở ASR (bulkhead nhịp 7/9/10, connection pool, pool, circuit breaker, container, "Trong hệ thống" nhịp 7): vẫn nên nghe tai một lượt.
- [ ] Ngắt nhịp ở dấu "—" (nhịp 6, 7, 9, 11) tự nhiên; **nhạc không lấn lời**; **đúng một tiếng mõ** ở 37.86s (lúc lật sang mặt sau); "Follow" đúng câu outro (nhịp 14, 78.92-81.24s).
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B8 (ô kéo dần 46.8-48.7), B9 (Pool A cạn 54.3-55.8), B10 (chip), B11 (bốn vách).

## Thông tin chung
- File đăng: `exports/2026-024-ds24-mot-phuong-giu-het-nguoi.vi.all.mp4` (83.75s, 2010 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.7 dBFS) · phụ đề: `captions/ds24.vi.srt` (45 cue: cue 44 outro nguyên văn và cue 45 disclaimer cùng bắt đầu 1:18.92; xem "Việc con người làm trước khi đăng" #8).
- Tập 24/30, "Một phường giữ hết người khuân vác" (Chương III; khái niệm chính: bulkhead; liên quan: resource isolation, connection/thread pool).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 44). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds21. Nháp storyboard gồm 8 thẻ (#ChuyenLangDinhSinh #SystemDesign #Bulkhead #ConnectionPool #KienTrucPhanMem #LapTrinh #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên "Microsoft Azure Architecture Center" chỉ xuất hiện như tên nguồn. Không nêu số liệu kỹ thuật (không mili-giây, không tỉ lệ lỗi, không kích thước pool); video chỉ có "7.500 người", "20 người khuân vác", chia "6 · 8 · 6", "mười làng" (đều minh hoạ).
- **Ảnh bìa / thumbnail:** chọn thủ công trong khung hook B1 (0-2.4s: nửa trái lò than + 20 người ngồi chờ, nửa phải kho gạo chất bao, chú Tào gãi đầu, plaque "20 NGƯỜI KHUÂN VÁC / kho gạo không còn ai" có từ khung đầu). Nên xem bìa trong khung UI nền tảng và chọn khung có plaque đủ chữ, không bị mờ chuyển cảnh.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "Bulkhead pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) | caption (cả 3), pin comment |
| S2 | **A** | Microsoft Azure Architecture Center, "Circuit Breaker pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) | YouTube, pin comment (hình cầu dao ở nhịp 5; nhịp 10 "dùng cùng circuit breaker" bám S1) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này** (S1, S2 đều hạng A); không chép ID từ ds20/ds21.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - bulkhead (vách ngăn): cô lập các thành phần vào các pool riêng để một thành phần hỏng thì các thành phần khác vẫn chạy; tên lấy từ vách ngăn thân tàu (S1);
  - bên gọi giữ tài nguyên (vd. kết nối trong connection pool) trong lúc chờ một dịch vụ chậm; kết nối cạn dần thì đến dịch vụ khác cũng không gọi được (S1);
  - mỗi dịch vụ một pool; dịch vụ nào hỏng thì chỉ cạn pool của nó (S1);
  - cái giá: dùng tài nguyên kém hiệu quả hơn, thêm việc quản lý; nên dùng cùng circuit breaker (S1 "consider combining");
  - vách có nhiều cỡ (nhóm luồng riêng, tiến trình, container, máy riêng); cách ly càng chắc thì **thường** càng tốn kém (S1; giữ chữ "thường", không viết thành quy luật tuyệt đối);
  - **không** nói bulkhead luôn cần dùng, không nói circuit breaker "luôn đi cùng"; **không** nêu cơ chế circuit breaker (video chỉ dùng biểu tượng);
  - câu kết "Dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
- Bảy nghìn rưỡi người (7.500), đội 20 người khuân vác, chia 6 · 8 · 6, mười cờ/mười làng, chú Tào, bà Hai là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Đội 20 người khuân vác dùng chung: lò than chậm thì cả 20 người đứng chờ ở đó, kho gạo hết người. Làng chia đội riêng cho từng nơi, như vách ngăn khoang thuyền. Trong hệ thống, đó là bulkhead: mỗi dịch vụ một pool, dịch vụ chậm chỉ làm cạn pool của nó. Cái giá: dùng tài nguyên kém hiệu quả hơn, thêm việc quản lý; nên dùng cùng circuit breaker. Theo mình, dùng chung thì tiết kiệm, nhưng khi hỏng thì cũng hỏng chung. Nguồn: Microsoft Azure Architecture Center (Bulkhead pattern).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #bulkhead #connectionpool #kientrucphanmem #backend
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #bulkhead #connectionpool #kientrucphanmem #backend
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈61 ký tự, dưới 100): `Một phường giữ hết người khuân vác — bulkhead là gì?`
  - Có nhãn series nếu muốn: `Bulkhead là gì? Một phường giữ hết người khuân vác (Đình Sinh #24)` (≈66 ký tự).
- Mô tả:
  ```
  Làng Đình Sinh có một đội 20 người khuân vác dùng chung. Hôm ấy lò than chậm: người sang khiêng than cứ đứng chờ, đến trưa cả 20 người kẹt ở lò than, chú Tào cần chuyển gạo ra chợ thì không còn ai. Kho chẳng hỏng gì, chỉ là hết người. Làng chia lại đội: sáu người cho phường than, tám người cho kho gạo, sáu người cho phường rèn, như vách ngăn khoang thuyền: một khoang thủng, các khoang khác vẫn nổi. Cái giá: lúc rảnh, nhóm này ngồi chơi, nhóm kia vẫn không mượn được.

  Trong hệ thống, cách chia này gọi là bulkhead (vách ngăn). Khi bên gọi chờ một dịch vụ chậm, nó giữ tài nguyên trong lúc chờ, ví dụ các kết nối trong connection pool; dịch vụ không trả lời, kết nối cạn dần, đến dịch vụ khác cũng không gọi được. Bulkhead chia tài nguyên thành từng pool riêng, mỗi dịch vụ một pool, nên dịch vụ nào hỏng thì chỉ cạn pool của nó. Cái giá: dùng tài nguyên kém hiệu quả hơn, và thêm việc phải quản lý. Bulkhead nên dùng cùng circuit breaker. Khác với làng: vách ngăn trong phần mềm có nhiều cỡ (nhóm luồng riêng, tiến trình, container, hay cả máy riêng); cách ly càng chắc thì thường càng tốn kém.

  Theo mình, dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung.

  Lưu ý: số dân (7.500 người), đội 20 người khuân vác, cách chia 6 · 8 · 6, "mười làng" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng và cái giá của bulkhead, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: Microsoft Azure Architecture Center, Bulkhead pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead
  - S2: Microsoft Azure Architecture Center, Circuit Breaker pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker

  Chuyện làng Đình Sinh, tập 24/30. Tập sau: Chợ phiên mười làng.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #bulkhead #connectionpool #kientrucphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #bulkhead #connectionpool #kientrucphanmem #Shorts
- Phụ đề: tải `captions/ds24.vi.srt` (phụ đề cháy đã có). Cue 44 (outro) và cue 45 (disclaimer) cùng bắt đầu 1:18.92, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 45 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Đội 20 người khuân vác dùng chung: lò than chậm thì cả 20 người đứng chờ ở đó, đến trưa chú Tào cần chuyển gạo ra chợ thì không còn ai. Làng chia lại đội (sáu người cho phường than, tám cho kho gạo, sáu cho phường rèn), như vách ngăn khoang thuyền. Cái giá: lúc rảnh, nhóm này ngồi chơi, nhóm kia vẫn không mượn được.

  Trong hệ thống, cách chia này gọi là bulkhead (vách ngăn): bên gọi chờ một dịch vụ chậm thì giữ tài nguyên (vd. kết nối trong connection pool), cạn dần thì đến dịch vụ khác cũng không gọi được. Chia mỗi dịch vụ một pool riêng thì dịch vụ nào hỏng chỉ cạn pool của nó. Cái giá: dùng tài nguyên kém hiệu quả hơn, thêm việc quản lý; nên dùng cùng circuit breaker.

  Theo mình, dùng chung thì tiết kiệm. Nhưng khi hỏng thì cũng hỏng chung.

  Tập 24/30 "Chuyện làng Đình Sinh". Số dân (7.500 người), đội 20 người, cách chia 6 · 8 · 6 và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Chợ phiên mười làng.

  Nguồn: Microsoft Azure Architecture Center, Bulkhead pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #bulkhead #connectionpool #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #bulkhead #connectionpool #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, các lời gọi tới những dịch vụ khác nhau có dùng chung một pool kết nối/luồng không? Nếu một dịch vụ chậm, phần còn lại có bị kéo theo không, và bạn đã thử chia pool riêng hay dùng thêm circuit breaker chưa? Cái giá nào bạn thấy rõ nhất: tài nguyên rảnh mà không mượn được, hay thêm việc quản lý?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Bulkhead pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead (S1, hạng A) và Circuit Breaker pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker (S2, hạng A). Số người, số nhóm và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 25** — "Chợ phiên mười làng" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 25: tên tập đúng, khái niệm rate limiting; khớp teaser trong video "TẬP SAU / Chợ phiên mười làng" và nhịp 13 "chợ phiên cuối năm, khách mười làng kéo đến"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file, trước hết "sáu người cho phường **rèn**" ≈29.6s. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B11, ≈38-72s); lật mặt sau ≈37.9s và lật về ≈72.2s (chỉ hai lần lật, không nhấp nháy > 3 lần/giây); safe zone phụ đề (y ≈1305-1460).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ):
   - **#1 (B11, 62.92-64.1s):** plaque "KHÁC VỚI LÀNG" không có hình ≈1.1s ở đầu nhịp; vách đầu tiên hiện ≈64.1. Đề xuất QA: đặt vách/khung trống ≈63.2.
   - **#2 (B11, 64-70s):** bốn vách dày dần là cột hẹp ở giữa (rộng 40-90px), bên phải trống tới 70.1, tương phản "dày dần" nhẹ với người xem tắt tiếng. Đề xuất: phóng to ≈1.5x hoặc xếp ngang.
   - **#3 (B10, 56.6-62.6s):** mũi tên nét đứt B→A + X đỏ rất nhỏ (≈60px, sát đỉnh Pool A), chip chồng sát nhau (hở < 10px); khó hiểu X là "pool B không giúp được pool A". Đề xuất: phóng to hoặc đặt giữa Pool A và B.
   - **#4 (VO nhịp 11, ≈64.1s): chủ series quyết.** VO còn "vách ngăn **trong phần mềm** có nhiều cỡ" (đúng script v2.1). Bible §5 cấm "Trong phần mềm" ở câu dẫn; cụm này là bổ ngữ giữa câu nên không vi phạm theo chữ, nhưng chứa đúng chuỗi bị cấm và nằm cùng video với "Trong hệ thống" nhịp 7. Chấp nhận hay đổi thành "trong hệ thống"? **Nếu đổi: phải tạo lại VO nhịp 11, cập nhật script, ghi changelog fact-check, dựng/mix lại.** Mô tả YouTube/Facebook ở trên đang chép theo VO hiện tại ("trong phần mềm"); nếu đổi VO thì sửa theo.
   - **#5 (B12, 72.4-75.3s, sheet K):** hình nhỏ/trống: cảnh chỉ chiếm y ≈620-1000, hai nhóm người ≈25px/người, áo đỏ/xanh khó phân biệt chú Tào và nhóm kho; chưa thể hiện rõ "nhóm kho gạo khiêng gạo ra chợ". Đề xuất: phóng to nhóm kho hoặc thêm bao gạo ra chợ.
   - **Info:** `porter24` (người khuân vác nón lá, đòn gánh, áo theo đội) **chưa có trong `series/dinh-sinh/cast.md`**, nên bổ sung để nhất quán các tập sau; cầu dao tập 23 vẽ lại **không chữ** "TẠM HẾT" (thẻ đỏ ≈45px), nên liên kết với tập 23 yếu, không sai; B9 biểu tượng dịch vụ C (nhà đen) khác lò rèn xanh ở B6/B7, có thể đọc nhầm; B1/B5 dựng hơi khác mô tả script (20 người chồng hàng trước lò; cầu dao đặt ở khung chợ), không thêm khẳng định.
   - **Info (tài liệu):** header `script.vi.md` còn ghi "~325 âm tiết, ước lượng 85-90s" và cột thời điểm tới 91s, trong khi VO thật kết ở 78.32s (outro hết 81.24s, hình hết 83.75s); fact-check header còn "(v1)". Chỉ là tài liệu lịch sử, không dùng con số 91s trong caption.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (mép phải nội dung mặt sau ≈900-902px, sát giới hạn).
8. **Phụ đề SRT:** 45 cue. Cue 44 (outro) và cue 45 (disclaimer) cùng bắt đầu 1:18.92 nên chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 45.
9. **Ảnh bìa:** chọn thủ công trong khung hook (xem "Thông tin chung").
10. Mở lại các link nguồn (S1, S2) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
