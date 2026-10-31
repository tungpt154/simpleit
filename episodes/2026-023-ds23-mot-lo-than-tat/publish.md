# Publish — 2026-023-ds23-mot-lo-than-tat

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 5 minor, 4 mục cần người nghe tai, 4 info). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **QUAN TRỌNG: "khuân vác"** nhịp 14 (≈78.5s, câu "đội khuân vác chung bị phường than giữ hết"): ASR nghe ra "quân Vắc". Từ then chốt của teaser. **Nếu tai nghe lạc: major, phải tạo lại nhịp 14, không đăng.**
- [ ] **"dao rèn sẵn"** nhịp 6 (≈28.5s) và nhịp 11 (≈62.5s): ASR nghe "giao rèn sẵn". Phải nghe ra "dao" (d), không phải "giao"/"gia".
- [ ] **"Bên gọi phải chờ bên chậm"** đầu nhịp 8 (≈38.3s, ngay sau lật mặt sau): ASR nghe "Tuyên gọi". Nghe lạc là mất chủ ngữ của câu; nếu lạc thì tạo lại nhịp 8.
- [ ] **"Closed"** nhịp 9 (≈47.5s): ASR bỏ âm cuối, nghe "Close". Phải nghe ra "Closed".
- [ ] **"cầu dao"** nhịp 6, 9, 12 (≈22.0, 45.2, 68.1s) và **"ngắt oan"** nhịp 12 (≈72s): phải nghe rõ "cầu dao", "ngắt oan".
- [ ] **"Open", "Half-Open", "fail fast", "fallback", "cascading failure", "circuit breaker"**: ASR nghe đúng, vẫn cần tai.
- [ ] **"Trong hệ thống"** nhịp 7 (≈35s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5).
- [ ] **"Làng Đình Sinh"** nhịp 1-2 (ASR "lăng" ở nhịp 1), **"Biết dừng sớm"** nhịp 13 (ASR "Biết rừng sớm"), "bác Thiết" (ASR "bác kiết"): nhiễu ASR quen thuộc, vẫn nghe lại.
- [ ] Ngắt nhịp ở dấu "—" (nhịp 5, 7, 11, 12) tự nhiên; **nhạc không lấn lời**; **đúng một tiếng mõ** ở 34.34s (lúc lật sang mặt sau); "Follow" ≈81.4s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B6 (ba dấu ✗, gạt cầu dao, thẻ, dao, thử), B8 (ba hàng tài nguyên), B9 (đếm lỗi -> OPEN), B10 (✓/✗), B11 (fail fast / fallback), B12 (đặt sai / mở vội).

## Thông tin chung
- File đăng: `exports/2026-023-ds23-mot-lo-than-tat.vi.all.mp4` (86.25s, 2070 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.6 dBFS; VO kể hết 80.78s, outro 81.38-83.70s) · phụ đề: `captions/ds23.vi.srt` (47 cue: cue 46 outro nguyên văn, cue 47 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 23/30, "Một lò than tắt, cả làng đứng chờ" (Chương III; khái niệm chính: cascading failure; liên quan: circuit breaker, fail fast, fallback).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 46). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds25. Nháp storyboard gồm 8 thẻ (#ChuyenLangDinhSinh #SystemDesign #CircuitBreaker #CascadingFailure #FailFast #Backend #KienTrucPhanMem #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên Microsoft Azure / Google / Martin Fowler chỉ xuất hiện trong tiêu đề nguồn S1-S3 ở mô tả/pin comment. **Không nêu ngưỡng hay thời gian cụ thể của circuit breaker** (không số lỗi, không "3 lần", không thời gian chờ, không số yêu cầu thử, không tỷ lệ lỗi). Video chỉ có "7.000 người" và "trễ 3 lần" (đều minh hoạ trong chuyện làng); caption không lặp lại các số ấy.
- **Ảnh bìa / thumbnail:** khung hook (plaque "MỘT LÒ THAN TẮT / cả làng đứng chờ" hiện từ ≈0.4s; lò than nguội, hàng người mọc dần từ ≈2s). Nên chọn bìa thủ công ở khoảng **3-5s** (khi đã có nhiều người đứng dọc chuỗi), hoặc khung ≈21.3s (vòng đỏ quanh lò than nguội, người đứng nối chuỗi). Xem trong khung UI nền tảng; chưa xem bằng mắt khung bìa cụ thể, người đăng chọn.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S2 | **A** | Microsoft Azure Architecture Center, "Circuit Breaker pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) | caption (cả 3), pin comment |
| S3 | B | Google SRE Book, Ch. 22 "Addressing Cascading Failures" (https://sre.google/sre-book/addressing-cascading-failures/) | caption (Facebook), YouTube, pin comment |
| S1 | B | Martin Fowler, bliki "CircuitBreaker" (https://martinfowler.com/bliki/CircuitBreaker.html) | YouTube, pin comment |

- **Lưu ý:** tập này chỉ có **một** nguồn hạng A (S2); S1, S3 hạng B (đều là nguồn uy tín, đã fact-check). Không nâng hạng khi viết caption. ID nguồn theo `research/sources.md` của tập này; không chép ID từ tập khác (ds25 dùng S1-S5 khác nghĩa).
- Caption dẫn S2 cho ba trạng thái, fail fast/fallback, ngắt oan/mở vội; S3 cho cascading failure và fail early.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - cascading failure (lỗi dây chuyền): một phần hệ thống hỏng làm tăng khả năng các phần khác hỏng theo (S3);
  - bên gọi chờ bên chậm vẫn giữ tài nguyên: luồng, kết nối, bộ nhớ; cạn thì cả phần không liên quan cũng hỏng theo (S2, S3);
  - circuit breaker: Closed gọi bình thường và đếm lỗi; lỗi quá ngưỡng thì Open, từ chối ngay, không gọi nữa; hết thời gian chờ thì Half-Open, cho vài yêu cầu đi thử; thành công thì đóng lại, còn lỗi thì mở tiếp (S1, S2; "thành công thì đóng lại" là đơn giản hoá đã ghi ở fact-check #7);
  - fail fast: báo lỗi sớm, rẻ, thay vì chờ hết giờ (S3); fallback: trả câu trả lời thay thế thay cho lỗi (S2). Hai thứ khác nhau;
  - khác với làng: cầu dao tự đếm, tự đổi trạng thái theo ngưỡng đặt sẵn; đặt sai thì ngắt oan hoặc mở lại quá vội (S2, mục Recoverability);
  - câu kết "Biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết rằng circuit breaker "luôn" cứu được hệ thống, **không** nêu thuật toán/thư viện cụ thể, **không** nêu ngưỡng mặc định.
- 7.000 người, bác Thiết, bà Hai, "trễ ba lần", "qua một buổi", 20 người khuân vác là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Bộ đếm 5 ô, ▶▶▶ ba yêu cầu thử ở Half-Open cũng chỉ là hình minh hoạ.

## TikTok
- **vi** — Caption:
  ```
  Một lò than chậm, phường rèn chờ, phường sửa xe chờ, chợ không có hàng: cả làng đứng chờ. Bác Thiết đặt một "cầu dao": than trễ thì thôi không đặt, khách hỏi thì báo ngay "tạm hết", cách một lúc cho người sang thử. Trong hệ thống, đó là cascading failure và circuit breaker: Closed đếm lỗi, quá ngưỡng thì Open từ chối ngay, hết giờ thì Half-Open cho vài yêu cầu thử. Báo lỗi sớm là fail fast; trả câu trả lời thay thế là fallback. Theo mình, biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo. Nguồn: Microsoft Azure Architecture Center (Circuit Breaker pattern).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #circuitbreaker #cascadingfailure #failfast #backend
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #circuitbreaker #cascadingfailure #failfast #backend
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈62 ký tự, dưới 100): `Một lò than tắt, cả làng đứng chờ — circuit breaker là gì?`
  - Có nhãn series nếu muốn: `Circuit breaker là gì? Một lò than tắt, cả làng đứng chờ (Đình Sinh #23)` (≈72 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, phường than giao chậm. Phường rèn đứng chờ than, phường sửa xe chờ đinh và bản lề của phường rèn, chợ không có hàng: một chỗ chậm kéo cả làng đứng. Bác Thiết đặt một "cầu dao" ở cửa phường: than trễ thì thôi không đặt, khách hỏi thì báo ngay "tạm hết" hoặc bán tạm dao rèn sẵn, qua một buổi cho một người sang thử, than về thì đặt lại. Cái giá: có khách bị từ chối sớm.

  Trong hệ thống, chuyện này gọi là cascading failure (lỗi dây chuyền): bên gọi phải chờ bên chậm, trong lúc chờ vẫn giữ tài nguyên như luồng, kết nối, bộ nhớ; cạn tài nguyên thì cả phần không liên quan cũng hỏng theo. Cầu dao ấy là circuit breaker. Closed: gọi bình thường, đếm lỗi. Lỗi quá ngưỡng thì Open: từ chối ngay, không gọi nữa. Hết thời gian chờ thì sang Half-Open: cho vài yêu cầu đi thử; thành công thì đóng lại, còn lỗi thì mở tiếp. Báo lỗi sớm thay vì chờ hết giờ gọi là fail fast; trả câu trả lời thay thế thay cho lỗi gọi là fallback. Khác với làng: không có bác Thiết nào đứng canh, cầu dao tự đếm lỗi và tự đổi trạng thái theo ngưỡng đặt sẵn. Đặt sai thì ngắt oan, hoặc mở lại quá vội.

  Theo mình, biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo.

  Lưu ý: số dân (bảy nghìn người), "trễ ba lần", "qua một buổi", bộ đếm lỗi, số yêu cầu thử và câu chuyện trong làng đều là minh hoạ, không phải ngưỡng khuyến nghị hay số liệu thật. Mỗi hệ thống tự chọn ngưỡng và thời gian chờ. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S2: Microsoft Azure Architecture Center, Circuit Breaker pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
  - S3: Google SRE Book, Chương 22, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
  - S1: Martin Fowler, CircuitBreaker: https://martinfowler.com/bliki/CircuitBreaker.html

  Chuyện làng Đình Sinh, tập 23/30. Tập sau: Một phường giữ hết người khuân vác.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #circuitbreaker #cascadingfailure #failfast #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #circuitbreaker #cascadingfailure #failfast #Shorts
- Phụ đề: tải `captions/ds23.vi.srt` (phụ đề cháy đã có). Cue 46 (outro) và cue 47 (disclaimer) cùng bắt đầu 1:21.38, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 47 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Một lò than chậm, phường rèn chờ than, phường sửa xe chờ rèn, chợ không có hàng: cả làng đứng chờ. Bác Thiết đặt một "cầu dao" ở cửa phường: than trễ thì thôi không đặt, khách hỏi thì báo ngay "tạm hết" hoặc bán tạm dao rèn sẵn, cách một lúc cho người sang thử. Cái giá: có khách bị từ chối sớm.

  Trong hệ thống, chuyện này gọi là cascading failure (lỗi dây chuyền): bên gọi phải chờ bên chậm, trong lúc chờ vẫn giữ luồng, kết nối, bộ nhớ; cạn thì cả phần không liên quan cũng hỏng theo. Cầu dao ấy là circuit breaker: Closed gọi bình thường và đếm lỗi; lỗi quá ngưỡng thì Open, từ chối ngay; hết thời gian chờ thì Half-Open, cho vài yêu cầu đi thử. Báo lỗi sớm là fail fast; trả câu trả lời thay thế là fallback. Cầu dao tự chạy theo ngưỡng đặt sẵn, đặt sai thì ngắt oan hoặc mở lại quá vội.

  Theo mình, biết dừng sớm là cách để một chỗ hỏng không kéo cả làng hỏng theo.

  Tập 23/30 "Chuyện làng Đình Sinh". Số dân, "trễ ba lần" và câu chuyện trong làng là minh hoạ, không phải ngưỡng khuyến nghị hay số liệu thật. Tập sau: Một phường giữ hết người khuân vác.

  Nguồn: Microsoft Azure Architecture Center, Circuit Breaker pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker · Google SRE Book, Addressing Cascading Failures https://sre.google/sre-book/addressing-cascading-failures/

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #circuitbreaker #cascadingfailure #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #circuitbreaker #cascadingfailure #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm có chỗ nào gọi sang một dịch vụ khác có thể chậm không? Khi nó chậm, bạn xử lý thế nào: chờ hết giờ, thử lại, hay ngắt hẳn rồi báo lỗi sớm / trả câu trả lời thay thế?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Circuit Breaker pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker (S2, hạng A); Google SRE Book, Chương 22 Addressing Cascading Failures https://sre.google/sre-book/addressing-cascading-failures/ (S3, hạng B); Martin Fowler, CircuitBreaker https://martinfowler.com/bliki/CircuitBreaker.html (S1, hạng B). Số người, "trễ ba lần" và câu chuyện trong phim chỉ là minh hoạ; ngưỡng và thời gian chờ thật tuỳ từng hệ thống.

**Lưu ý cho người trả lời comment:** bộ đếm 5 ô trong video (đầy 3 ô thì ngắt) và "trễ ba lần" chỉ là hình minh hoạ, **không phải ngưỡng chuẩn**. Nếu ai hỏi "ngưỡng là 3/5 à?" hay "bao nhiêu lần lỗi thì ngắt, chờ bao lâu thì thử lại?", trả lời rằng video không đưa con số khuyến nghị; ngưỡng, khoảng thời gian và số yêu cầu thử tuỳ từng hệ thống (S2 nói ngưỡng cấu hình theo khoảng thời gian). Đừng đưa con số cụ thể như một sự thật chung.

(Nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 24** — "Một phường giữ hết người khuân vác" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 24: tên tập đúng, khái niệm chính bulkhead; khớp teaser trong video "TẬP SAU / Một phường giữ hết người khuân vác" và nhịp 14 "đội khuân vác chung bị phường than giữ hết"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung (không nêu "bulkhead", không nêu số 20).

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Riêng "khuân vác" nhịp 14 lạc là major: phải tạo lại nhịp 14. "Bên gọi" đầu nhịp 8 lạc: tạo lại nhịp 8.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, 34.5-73.5s); lật mặt sau ≈34.3s và lật về ≈73.5s; safe zone phụ đề (y 1306-1462).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO; QA gợi ý một lần dựng lại nhỏ cho #1-#4, #5 tuỳ):
   - **#1 (B11 58.4-62.6s):** nửa dưới mặt sau trống ~4.2s (nội dung chỉ đến y 553-909; 58.4-61.2 trống >= 494px) trong khi VO nói về fail fast. Tắt tiếng thấy một biển + một chip rồi chờ. Đề xuất: hiện thanh ngắn/thanh dài/đồng hồ cát sớm hơn (~59.5s), phóng to khối, hoặc dời nội dung xuống y ~650.
   - **#2 (B8 38.6-43.5s):** sau lật, chỉ có tiêu đề + hai ô, rồi ba hàng tài nguyên hiện dần; nửa dưới trống 270-490px khoảng 4s. Không sai nội dung, nhưng thưa. Đề xuất: hiện hàng `threads` sớm hơn hoặc dời nhóm xuống.
   - **#3 (teaser 77.7-80.1s):** teaser thưa: 77.7-79.1 chỉ lò than + kho gạo (không người), đủ 20 người chỉ từ ~80.1s, sát lúc wash (80.78s); VO nhịp 14 nói "đội khuân vác..." từ ~78.5s khi chưa thấy người. Người hiện muộn hơn lời. Đề xuất: bắt đầu thả người sớm ~1s.
   - **#4 (teaser 78.5-80.6s):** người khuân vác vẽ nón lá đen + cây gậy/giáo dài, đọc như lính canh hơn là phu khuân vác (chưa thấy đòn gánh/bao). Đề xuất: thêm bao gạo hoặc đòn gánh.
   - **#5 (B9 46.0-52.0s, B12 67-70s):** bộ đếm 5 ô: 3/5 đen rồi trip OPEN, cờ ngưỡng sau ô 3, **dễ bị đọc thành "ngưỡng mặc định = 3/5"**; không có nhãn "minh hoạ" trên hình. Script/VO không nêu số ("ngưỡng đặt sẵn"). Caption đã không nêu con số nào cho ngưỡng; **đừng trả lời comment như thể đó là số chuẩn** (xem "Lưu ý cho người trả lời comment"). Tuỳ chọn: đổi sang thanh đầy dần.
   - **Info #6 (B12 73.0-73.2s):** vòng đồng hồ "mở lại quá vội" lấn tới x=904 (quy ước 900, vẫn trong lề thật ~180px).
   - **Info #7 (SRT cue 46/47):** outro (1:21.38-1:23.80) và disclaimer (1:21.38-1:26.19) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Cue 43 (câu kết) có xuống dòng trong cue.
   - **Info A (B10):** ▶▶▶ ở Half-Open = ba yêu cầu thử, VO nói "vài"; minh hoạ, đừng nêu số "3" trong comment.
   - **Info B (B1):** hook dựng khác mô tả script (người mọc dần thay vì hàng nối sẵn); không thêm khẳng định mới.
   - **Info C (`pronunciation.tsv`):** chưa có "khuân vác", "dao rèn sẵn", "ngắt oan"; sau khi nghe tai, thêm dòng vào `pronunciation.tsv` (việc của người làm/pipeline, không thuộc publisher-prep).
   - Header `script.vi.md` còn ghi "~85-90s" và mốc thời gian tới 93s, trong khi VO thật 80.78s (hình hết 86.25s); tài liệu lịch sử, không dùng con số 93s trong caption. Header `fact-check.md` còn ghi "(v1)".
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt cartouche kết y ~1087-1312 và plaque đuôi).
8. **Phụ đề SRT:** 47 cue; xem Info #7. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 47.
9. **Ảnh bìa:** chọn thủ công (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S3) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
