# Publish — 2026-026-ds26-hoi-lang-khong-du-com

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, re-check v2 + changelog v2.1); `gates.qa: passed` **có điều kiện nghe tai** (qa.md vòng 2, 2026-10-29: 0 blocker, 0 major, 0 minor còn mở ngoài #4 giữ nguyên không sửa; info #12-#14; 1 điểm chủ series cần quyết, #13). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**
> Nội dung hệ thống/vận hành, không có yếu tố bảo mật tấn công. Caption chỉ nói khái niệm đã fact-check; không nêu số liệu, ngưỡng, thời gian khởi động máy, tên sản phẩm hay cấu hình cụ thể (video không nói).

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **QUAN TRỌNG: "load shedding"** nhịp 9 (≈48.3-49.2s; TTS đọc `load shed-ding`, ASR nghe ra "Low Shading"). Phải nghe rõ "load" + "shedding", không lạc thành từ khác. Nếu lạc: sửa `pronunciation.tsv`, **tạo lại nhịp 9** (major mới, gate quay về `failed`), không đăng.
- [ ] **"graceful degradation"** nhịp 7 (≈33.6-35.6s; ASR "Grateful Degradation"): phải nghe là "graceful".
- [ ] **"autoscaling"** (nhịp 10, ≈53s; ASR "Auto Scaling") và **"capacity planning"** (nhịp 10, ≈59.4s): tiếng Anh trong giọng Việt đọc rõ, nhịp ngắt "—" tự nhiên.
- [ ] **"Trong hệ thống"** nhịp 7 (≈32.76s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5).
- [ ] **"cơm canh"** trong ngoặc kép (nhịp 11, ≈63.2s), **"thập phương"** (nhịp 2, ≈6s), **"canh giờ"** (nhịp 5, ≈21.5s): thanh điệu và ngữ điệu đúng.
- [ ] **"Khác với làng ở chỗ"** (nhịp 11; ASR nhiễu "Giao với là người chỗ"), **"Làng Đình Sinh"** nhịp 2 (ASR nhiễu; phải nghe ra "Làng"), "phát thẻ" (nhịp 3), "dọn trước" (nhịp 6), "Khi không đủ cho tất cả" (nhịp 12; phải nghe "Khi"), "Nhưng rồi… hội đông" (nhịp 13).
- [ ] **"Follow"** (≈75.16s) đúng câu outro.
- [ ] **Đúng một tiếng mõ** ở **32.58s** (lúc lật sang mặt sau); dấu "—" ngắt tự nhiên, không nuốt chữ; **nhạc không lấn lời**.
- [ ] Nghe lại các nhịp 5, 6 (câu ngắn nối nhau), 8, 9: chữ/hình/phụ đề trùng giọng, không hiện trước câu (mốc con là ước lượng, lệch <= 0.28s theo QA).
- [ ] Xem thử trong khung UI TikTok/Reels/Shorts.

## Thông tin chung
- File đăng: `exports/2026-026-ds26-hoi-lang-khong-du-com.vi.all.mp4` (80.000s, 1920 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.7 dBFS; kể xong 74.56s, outro 75.16-77.48s, đuôi tới hết hình) · phụ đề: `captions/ds26.vi.srt` (38 cue: cue 37 outro nguyên văn, cue 38 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 26/30, "Hội làng không đủ cơm" (Chương III; khái niệm chính: graceful degradation; liên quan: load shedding, autoscaling, capacity planning).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") - docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) - publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 37). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds25/ds27. Nháp storyboard có 8 thẻ (#ChuyenLangDinhSinh #SystemDesign #GracefulDegradation #LoadShedding #Autoscaling #KienTrucPhanMem #Backend #HocIT); rút còn 5-6 thẻ cho gọn (bỏ #Backend, #KienTrucPhanMem). Người đăng có thể đổi.
- Video không nêu tên sản phẩm/công ty. Caption ghi nguồn theo **tên tài liệu** (có tên nhà cung cấp trong tiêu đề tài liệu, vd. "AWS Well-Architected"), chỉ để dẫn nguồn; không dùng làm khẳng định về sản phẩm. **Không nêu số liệu.** Video chỉ có "8.500 người" và "gấp ba" (minh hoạ, hư cấu); caption không lặp lại các số ấy như số liệu. Thanh tải, vạch đứt, đồ thị đợt đông, số dòng trong tài liệu trên hình **không phải ngưỡng hay số thật**.
- **Ảnh bìa / thumbnail:** khung hook (nét vẽ dở ở 0.0s theo thiết kế; plaque "KHÁCH GẤP BA / bếp đủ một" hiện từ ≈0.25-0.5s; sân đình kín chiếu, mâm trống, nồi cạn bốc khói rõ từ ≈0.5-1.25s). Nên chọn bìa thủ công ở khoảng **1.0-2.3s**, xem trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | AWS Well-Architected, Reliability Pillar, REL05-BP01 Implement graceful degradation (https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html) | caption (cả 3), YouTube, pin comment |
| S2 | **A** | Microsoft Azure Architecture Center, Throttling pattern (https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling) | YouTube, pin comment |
| S3 | **A** | Microsoft Azure Architecture Center, Autoscaling guidance (https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling) | caption (cả 3), YouTube, pin comment |
| S4 | B | Google SRE Book, Ch. 22 Addressing Cascading Failures (https://sre.google/sre-book/addressing-cascading-failures/) | caption (Facebook), YouTube, pin comment |
| S5 | B | Google SRE Book, Ch. 21 Handling Overload (https://sre.google/sre-book/handling-overload/) | YouTube, pin comment |
| S6 | B | AWS Builders' Library, Using load shedding to avoid overload (https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/, redirect sang builder.aws.com) | YouTube, pin comment |

- S1-S3 hạng A; S4-S6 hạng B (nguồn tốt, ghi hạng đúng). Caption TikTok dẫn S1, S3 (hạng A); Facebook thêm S4; YouTube và pin comment đủ S1-S6.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được; S6 là link redirect).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - graceful degradation (suy giảm có kiểm soát): thiếu sức thì tắt bớt chức năng không thiết yếu để giữ chức năng cốt lõi; trả lời có thể kém đầy đủ nhưng vẫn chạy (S1, S2);
  - load shedding: khi gần quá tải, chủ động bỏ bớt yêu cầu, ưu tiên theo mức quan trọng, để những yêu cầu được nhận vẫn nhanh (S4, S5, S6). Giữ phân biệt: cắt món phụ = degradation (giảm việc cho mỗi yêu cầu); khách muộn hẹn dịp sau = shedding (bỏ bớt yêu cầu). Không gộp hai khái niệm;
  - autoscaling: thêm máy tự động, **không tức thì**; máy mới cần thời gian khởi động, đợt đông có khi qua rồi máy mới sẵn sàng; nên vẫn phải tính trước sức chứa (capacity planning) (S3, S4). **Không nêu thời gian cụ thể** (không nguồn nào đưa);
  - khác với làng: máy không tự biết đâu là "cơm canh"; người làm hệ thống phải **chọn trước** phần nào được cắt và **thử trước** khi có chuyện (S1);
  - cái giá của làng: không ai được ăn đủ món;
  - câu kết "Khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
- 8.500 người, "gấp ba", "canh giờ", ông Cổng, bếp, mâm, giò/nem là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** - Caption:
  ```
  Hội làng đông gấp ba mà bếp chỉ nấu đủ một. Mượn thêm bếp thì mất cả canh giờ, nên làng cắt món phụ, giữ cơm canh cho mọi người, người già và trẻ nhỏ được dọn trước. Trong hệ thống, đó là graceful degradation (suy giảm có kiểm soát): tắt bớt chức năng không thiết yếu để giữ chức năng cốt lõi. Còn load shedding là chủ động bỏ bớt yêu cầu, ưu tiên theo mức quan trọng. Autoscaling không tức thì nên vẫn cần capacity planning. Theo mình, khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất. Nguồn: AWS Well-Architected REL05-BP01; Azure Autoscaling guidance.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #gracefuldegradation #loadshedding #autoscaling #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #gracefuldegradation #loadshedding #autoscaling #hocit
- Nhãn AI: **bật** AI-generated.
- **en** - tạm dừng.

## YouTube Shorts
- **vi** - Tiêu đề (≈68 ký tự, dưới 100): `Hội làng không đủ cơm — graceful degradation và load shedding là gì?`
  - Có nhãn series nếu muốn: `Hội làng không đủ cơm: graceful degradation và load shedding (Đình Sinh #26)` (≈76 ký tự, vẫn dưới 100).
- Mô tả:
  ```
  Ở làng Đình Sinh, hội làng đông gấp ba dự tính, bếp chỉ nấu đủ một. Mượn thêm bếp, gọi người xóm khác sang nấu thì nhóm lửa, vo gạo, cơm chín mất cả canh giờ. Trong lúc chờ, làng cắt món phụ (không giò, không nem), mâm nào cũng có cơm, có canh; người già, trẻ nhỏ được dọn trước; khách đến muộn đành hẹn dịp sau. Cái giá: không ai được ăn đủ món.

  Trong hệ thống, việc này gọi là graceful degradation (suy giảm có kiểm soát): thiếu sức thì tắt bớt chức năng không thiết yếu để giữ chức năng cốt lõi. Câu trả lời có thể kém đầy đủ, nhưng vẫn chạy.

  Khi gần quá tải, hệ thống còn chủ động bỏ bớt yêu cầu, ưu tiên theo mức quan trọng. Gọi là load shedding, để những yêu cầu được nhận vẫn nhanh.

  Thêm máy tự động gọi là autoscaling, nhưng máy mới cần thời gian để khởi động, và đợt đông có khi qua rồi máy mới sẵn sàng. Nên vẫn phải tính trước sức chứa (capacity planning).

  Khác với làng: máy không tự biết đâu là "cơm canh". Người làm hệ thống phải chọn trước phần nào được cắt, và thử trước khi có chuyện.

  Theo mình, khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất.

  Lưu ý: số dân (tám nghìn rưỡi người), "gấp ba", thời gian nấu và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật. Thanh tải và đồ thị trên hình chỉ là hình vẽ minh hoạ, không phải ngưỡng thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1 (hạng A): AWS Well-Architected, REL05-BP01 Implement graceful degradation: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html
  - S2 (hạng A): Azure Architecture Center, Throttling pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling
  - S3 (hạng A): Azure Architecture Center, Autoscaling guidance: https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling
  - S4: Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
  - S5: Google SRE Book, Handling Overload: https://sre.google/sre-book/handling-overload/
  - S6: AWS Builders' Library, Using load shedding to avoid overload: https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/

  Chuyện làng Đình Sinh, tập 26/30. Tập sau: Người lạ trong kho lương.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #gracefuldegradation #loadshedding #autoscaling #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #gracefuldegradation #loadshedding #autoscaling #Shorts
- Phụ đề: tải `captions/ds26.vi.srt` (phụ đề cháy đã có). Cue 37 (outro) và cue 38 (disclaimer) cùng bắt đầu 75.16s (1:15.16), chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 38 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** - tạm dừng.

## Facebook Reels
- **vi** - Caption:
  ```
  Hội làng đông gấp ba dự tính, mà bếp chỉ nấu đủ một. Mượn thêm bếp thì mất cả canh giờ, nên làng cắt món phụ, giữ cơm canh cho mọi người; người già, trẻ nhỏ được dọn trước, khách đến muộn đành hẹn dịp sau. Cái giá: không ai được ăn đủ món.

  Trong hệ thống, đó là graceful degradation (suy giảm có kiểm soát): tắt bớt chức năng không thiết yếu để giữ chức năng cốt lõi, câu trả lời có thể kém đầy đủ nhưng vẫn chạy. Còn load shedding là chủ động bỏ bớt yêu cầu, ưu tiên theo mức quan trọng, để những yêu cầu được nhận vẫn nhanh.

  Autoscaling (thêm máy tự động) không tức thì: máy mới cần thời gian khởi động, đợt đông có khi qua rồi máy mới sẵn sàng. Nên vẫn phải tính trước sức chứa (capacity planning). Khác với làng, máy không tự biết đâu là "cơm canh": người làm hệ thống phải chọn trước phần nào được cắt, và thử trước khi có chuyện.

  Theo mình, khi không đủ cho tất cả, hãy giữ lại điều quan trọng nhất.

  Tập 26/30 "Chuyện làng Đình Sinh". Số dân, "gấp ba" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Người lạ trong kho lương.

  Nguồn: AWS Well-Architected, REL05-BP01 Implement graceful degradation https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html · Azure Architecture Center, Autoscaling guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling · Google SRE Book, Addressing Cascading Failures https://sre.google/sre-book/addressing-cascading-failures/

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #gracefuldegradation #loadshedding #autoscaling
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #gracefuldegradation #loadshedding #autoscaling
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** - tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Nếu hệ thống chỗ bạn quá tải, phần nào được tắt trước và phần nào nhất định phải giữ? Ai đã quyết định điều đó, và đã có ai thử cắt thật chưa?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: AWS Well-Architected REL05-BP01 https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html (S1, hạng A); Azure Throttling pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling (S2, hạng A); Azure Autoscaling guidance https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling (S3, hạng A); Google SRE Book, Addressing Cascading Failures https://sre.google/sre-book/addressing-cascading-failures/ (S4, hạng B); Handling Overload https://sre.google/sre-book/handling-overload/ (S5, hạng B); AWS Builders' Library, Using load shedding to avoid overload https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/ (S6, hạng B). Số người và câu chuyện trong phim chỉ là minh hoạ.

Khi trả lời comment: giữ đúng phân biệt **graceful degradation = giảm việc cho mỗi yêu cầu / tắt chức năng phụ; load shedding = bỏ bớt một phần yêu cầu**. Autoscaling **không tức thì**, vẫn cần capacity planning. Không đưa số liệu, thời gian khởi động hay ngưỡng cụ thể ngoài video (không nguồn nào cho con số chung). Không nêu tên sản phẩm hay cấu hình cụ thể như một sự thật chung; ý kiến cá nhân ghi "Theo mình".

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu thông tin của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 27** - "Người lạ trong kho lương" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 27: tên tập đúng, khái niệm authentication vs authorization; khớp plaque teaser trong video "TẬP SAU / Người lạ trong kho lương" và VO nhịp 13 "Nhưng rồi… hội đông, người lạ ra vào, có người lạ vào được kho lương."). Caption chỉ nhắc đúng tên tập, không tiết lộ cách giải quyết.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Đặc biệt **"load shedding" nhịp 9**: nếu lạc, tạo lại nhịp 9 (major), gate quay về `failed`.
2. **[CHỦ SERIES QUYẾT] Info #13 (qa.md):** nhãn "máy mới sẵn sàng" dưới đồ thị đợt đông (hiện ≈57.2s, tới ≈60.7s) là **trích nguyên văn VO** đã fact-check (fact-check #8, S3/S4), không thêm khẳng định mới, nhưng **không có ở cột On-screen của script và storyboard chưa ghi**. Chọn một: (i) **giữ** và bổ sung vào storyboard/script (vd. biến `axis_label`), hoặc (ii) **bỏ** nhãn (cần dựng lại nhỏ). QA không chặn gate; cần quyết định trước khi đăng nếu muốn tài liệu khớp video.
3. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
4. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; lật mặt sau ≈32.58s và lật về ≈67.3-67.8s; safe zone phụ đề (y ≈1306-1465); nhãn mono `nonessential`/`core function` (≈43px).
5. **Minor/info còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO):
   - **#4 minor (41.5-43.6s, nhịp 8), không sửa theo yêu cầu:** biểu tượng "tài liệu kém đầy đủ" (2 dòng đậm, 2 dòng đứt) và dấu tích nhỏ (~140x60px) ở trái, nửa dưới màn hình bỏ trống; vẫn đọc được. Đề xuất (không bắt buộc): phóng 1.3x.
   - **Info #12 (46.5-47.95s):** khung `load shedding` có dòng phụ "ưu tiên theo criticality" trong hộp tiêu đề, **dòng tiêu đề trên để trống** ~1.3s rồi chữ `load shedding` điền vào ≈47.95s. Hơi lạ mắt, không hiểu sai, khớp giọng.
   - **Info #7:** nhãn mono `nonessential`, `core function` và các chip khác chữ ≈43px (hơi dưới quy ước 44px); đọc rõ.
   - **Info #9 (B4, 15.3-17s):** "cụ già chống gậy" không thấy gậy ở nhịp 4 (gậy chỉ rõ ở nhịp 6, 27.0-28.3s). Không ảnh hưởng nghĩa.
   - **Info #10 (32.65-32.95s):** sau lần lật 1 còn bóng mờ ~10-15% của cảnh mặt trước dưới mặt sau ~0.25s; không có chữ mặt trước xuyên sang. Lần lật 2 sạch.
   - **Info #11:** viền plaque `GRACEFUL DEGRADATION` ở x = 902 (ngưỡng 900; vòng 2 đo bằng mắt thấy kết thúc ≈x 880, không còn kích hoạt ở ngưỡng quét); chỉ là đường viền, chữ ≤ ≈860. Và SRT cue 37/38 chồng nhau từ 75.16s (xem #8).
   - **Info #14:** chip "phải chọn trước" vào 64.05-64.3s, giọng 64.01s (trễ tối đa ≈0.3s), chấp nhận.
   - **Info #8:** thanh tải "gần đầy" với vạch đứt và vạch đứng đợt đông có thể bị đọc như ngưỡng cụ thể; không có chữ số, chỉ minh hoạ. **Không** nhắc ngưỡng trong caption/comment.
   - **Header `script.vi.md`** ghi "~85-90s" và mốc thời gian tới 92s, trong khi VO thật **77.48s** (kể xong 74.56s, hình hết 80.0s); tài liệu lịch sử, không dùng các con số ấy trong caption.
6. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
7. **Nhớ tên tập sau đúng:** "Người lạ trong kho lương" (đã kiểm outline tập 27).
8. **Phụ đề SRT:** 38 cue; cue 37 và cue 38 chồng nhau từ 75.16s, chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 38.
9. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
10. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
11. **Ảnh bìa:** chọn thủ công khoảng 1.0-2.3s (xem "Thông tin chung").
12. Mở lại các link nguồn (S1-S6) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
13. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
