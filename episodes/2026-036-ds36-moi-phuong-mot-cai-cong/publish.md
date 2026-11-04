# Publish — 2026-036-ds36-moi-phuong-mot-cai-cong

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (re-check độc lập v3 ngày 2026-11-04, re-check wording 2026-11-05: 0 blocker, 0 major). `gates.qa: pending` (**chưa passed**; qa.md bản render 83.00s, kiểm 2026-11-05: hình đạt, 0 blocker, 0 major, 5 nhóm minor còn mở (m1b, m7, m8, m9, m11; m5/6 là chủ ý), và 1 việc mở của con người là **Q5: nghe lại đoạn 72-77s** của bản này; điều kiện đóng gate theo qa.md: Q5 xong thì đổi `gates.qa` thành `passed`). Chưa ai nghe bản cuối; người dùng chỉ mới duyệt lời đọc và chỗ "kiểm tra" ở bản trước. File này chỉ dùng để đăng sau khi `gates.qa` thật sự là `passed`.

## Điều kiện QA: checklist nghe tai (làm trước khi đăng)
QA không nghe được audio và môi trường QA không có ASR; mọi mốc dưới đây là đo máy (silencedetect, RMS), chưa có tai người nghe bản cuối. Nghe thấy lỗi rõ thì **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **Q5, đoạn khoảng 72-77s (bắt buộc, điều kiện đóng gate):** nghe trên MP4 mới `exports/2026-036-ds36-moi-phuong-mot-cai-cong.vi.all.mp4`. Xác nhận (a) hết tiếng lạ cuối nhịp 13 (câu kết kết thúc sạch, ≈74.0s); (b) khoảng lặng ≈1s (74.02-74.995s theo qa.md) nghe tự nhiên; (c) gợn rất nhỏ ≈74.7-75.0s (≈-54 đến -65 dB, nhiều khả năng là tiếng giấy lật fade-in, trùng lúc lật trang) **không nghe như tiếng lạ**; (d) "Nhưng rồi" vào đúng ≈75.0s, không nuốt chữ đầu.
- [ ] **Thuật ngữ trong `pronunciation.tsv` (cả 6 dòng còn trạng thái `ear?`, chưa có dòng nào `ear-ok`):** "API gateway" (TTS: ây pi ai ghết uây), "gateway" (ghết uây), "routing" (râu ting), "service" (xơ vít), "log" (lóc), "Nhưng rồi…" (TTS bỏ dấu "…", phụ đề giữ). Nghe thật rõ từng từ, rồi cập nhật cột trạng thái thành `ear-ok` nếu đạt (đây là việc của người nghe, agent chuẩn bị đăng không sửa file đó).
- [ ] **"kiểm tra"** ở nhịp 1, 3, 5, 6, 11 (đã đổi từ "kiểm" ngày 2026-11-05): người dùng đã duyệt ở bản trước; vẫn nghe lại tự nhiên trên bản cuối.
- [ ] **Câu dẫn "Trong hệ thống"** nhịp 7 sau tiếng mõ (một tiếng mõ quanh 33.3s theo storyboard.md; nhịp 7 bắt đầu 34.6s, hai mốc này lệch ≈1.3s trong storyboard, nghe để chắc đúng một tiếng và tự nhiên).
- [ ] **Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!"** (≈79.86-82.04s): nghe "Follow" tự nhiên, đúng câu outro.
- [ ] Khoảng lặng/ngắt nhịp ở các chỗ qa.md ghi (33.9-34.6, 43.2-43.7, 52.8-53.5, 65.4-66.2, 71.05-71.5, 79.1-79.8) tự nhiên; nhạc không lấn lời.

## Thông tin chung
- File đăng: `exports/2026-036-ds36-moi-phuong-mot-cai-cong.vi.all.mp4` (theo qa.md: 83.00s, H.264, 1080x1920, **24 fps** (ngoại lệ Lemo theo docs/04, đã ghi trước), AAC 48 kHz stereo, khoảng -14 LUFS tích hợp (LRA 2.4 LU), true peak -1.6 dBFS, không clip; các số này lấy từ qa.md, agent không chạy lại lệnh đo). Phụ đề: `captions/ds36.vi.srt` (38 cue; cue 37 và 38 là outro nguyên văn; không có cue disclaimer riêng; qa.md xác nhận file giống hệt `exports/*.srt`). **Nếu dựng lại hình hoặc VO (vd. để xử lý minor hay Q5), mọi số đo và mốc thời gian trên phải kiểm lại.**
- Tập 36/60 (mùa 2), "Mỗi phường một cái cổng" (khái niệm chính: API gateway, một lối vào chung cho yêu cầu từ bên ngoài; liên quan: routing, cross-cutting concerns (xác thực, giới hạn tần suất, ghi log), thêm một chặng mạng, single point of failure, bottleneck, kiểm quyền thô ở gateway và chi tiết ở service, chặn yêu cầu từ ngoài đi vòng qua gateway).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04, publish-notes.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 37-38). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), sau khi `gates.qa` là `passed`.
- Hashtag viết không dấu, chữ thường như các tập trước, `#chuyenlangdinhsinh` đứng đầu. Nháp storyboard gồm 4 thẻ (#chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem); các bản dưới đây dùng 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có tên sản phẩm nào, theo script và sources.md). Tên Microsoft/Azure/NIST chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube/Facebook/pin comment. **Không nêu số liệu kỹ thuật:** không đưa độ trễ hay con số hiệu năng của gateway, không nêu số bản gateway nên chạy, không nêu tỉ lệ hay xếp hạng lỗi phân quyền (sources.md đã xác nhận không có số liệu nào được kiểm chứng cho tập này). Không gọi tên sản phẩm gateway hay load balancer cụ thể.
- **Ảnh bìa / thumbnail:** agent không xem được khung hình, gợi ý theo storyboard: một khung hook trong 0-4s (ngã tư giữa bốn phường, cổng phường nồi bỏ trống, người lạ mặt trống đi qua; chữ "Bốn phường, bốn chỗ kiểm — người lạ vẫn lọt") hoặc khung sơ đồ ô đỏ "API gateway" ở nhịp 7 (≈34.6-39.8s). Người chọn thủ công trong khung UI nền tảng; tránh khung đúng lúc lật trang có mảnh vụn (≈19, 24, 51, 75s theo qa.md).

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập 2026-11-01, fact-checker mở lại 2026-11-04; **chưa kiểm link lần nữa khi soạn file này**)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Azure Architecture Center, "API gateways" (https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway) | mô tả YouTube/Facebook, pin comment (lối vào tập trung, routing, việc chung có thể gom) |
| S3 | **A** | Azure Architecture Center, "Gateway Offloading pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading) | mô tả YouTube/Facebook, pin comment (thêm một chặng, nhiều bản, chặn đi vòng) |
| S4 | **A** | Azure Architecture Center, "Gateway Routing pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing) | mô tả YouTube, pin comment (điểm hỏng duy nhất, nghẽn, hạn chế truy cập từ ngoài vào service) |
| S5 | **A** | NIST SP 800-204, "Security Strategies for Microservices-based Application Systems" (https://csrc.nist.gov/pubs/sp/800/204/final) | TikTok, mô tả YouTube/Facebook, pin comment (kiểm quyền thô ở gateway, chi tiết ở service; chặn đi vòng) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này** (S1, S3, S4, S5 hạng A). S2 (hạng B), S7 (hạng B) và S6 (AWS, hạng A; chỉ nền cho dòng nhỏ về load balancer, dòng này đã bị bỏ khỏi video theo storyboard.md) không dùng trong caption. Không chép ID từ tập khác.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được; S3 cập nhật gần đây 2026-09-23 và có thể đổi câu chữ).
- Bám nội dung đã fact-check (passed, v3 + re-check wording 2026-11-05), không thêm khẳng định mới:
  - API gateway là một lối vào chung cho yêu cầu từ bên ngoài tới các service phía sau; "một lối vào chung", **không** viết "duy nhất cho cả hệ thống" (S1, S4, S5);
  - mọi yêu cầu **từ ngoài** vào qua gateway trước, rồi được chuyển tới đúng service (routing, định tuyến) (S1, S4, S5);
  - xác thực, giới hạn tần suất, ghi log là việc service nào cũng phải làm; gateway **có thể** làm thay một lần (giữ chữ "có thể") (S1, S3, S5);
  - cái giá: thêm một chặng mạng cho mỗi yêu cầu (S3); một bản gateway có thể thành điểm hỏng duy nhất hoặc chỗ nghẽn, nên chạy nhiều bản (S3, S4);
  - gateway hợp với kiểm tra thô (được gọi tới đâu); ai được làm gì với dữ liệu nào thì service vẫn **nên** tự kiểm tra, dùng chữ "nên", không viết "bắt buộc" hay "luôn" (S5 MS-SS-2 và mục 3.2, S3);
  - phải cấu hình để yêu cầu **từ bên ngoài** chỉ vào qua gateway, vì service còn mở cửa ra ngoài thì có thể bị đi vòng (S3, S4, S5);
  - các service vẫn có thể gọi trực tiếp cho nhau (trong hình: mũi tên Rèn sang Than; đúng với S5 MS-SS-4 tách client-gateway với service-service);
  - câu kết "Việc nào phường nào cũng phải làm thì nên làm một lần ở cổng." là `OPINION` (câu kết series, giữ chữ "nên"); trong caption luôn mở bằng "Theo mình".
  - **Không** viết "có gateway thì service không cần kiểm gì" hay "gateway luôn kiểm thay mọi service"; **không** viết "mọi lưu lượng, kể cả service gọi service, phải qua gateway"; **không** viết gateway "luôn" cần đi kèm load balancer hay gateway và load balancer là hai loại sản phẩm tách biệt; **không** nêu độ trễ hay con số; **không** nêu tên sản phẩm.
- Bốn phường (than, rèn, nồi, sửa xe), bốn xóm (Gốm, Chè, Chài, Lụa), cụ Bá, ông Cổng, chị Lái, bà Thơm, người lạ mặt trống, trạm ở cổng Đình Sinh, ba quầy, "hai giờ khác nhau" là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Chữ "giờ Mão" và "giờ Thìn" trên hai lá thư ở nhịp 14 là minh hoạ hư cấu, người dùng đã quyết giữ (2026-11-05); chúng chỉ có trên hình, không có trong lời đọc và **không đưa vào caption**.

## TikTok
- **vi** — Caption:
  ```
  Bốn phường, bốn chỗ kiểm tra thẻ bài mà người lạ vẫn lọt. Trong hệ thống, API gateway là một lối vào chung cho yêu cầu từ bên ngoài: gom xác thực, giới hạn tần suất, ghi log về một chỗ. Cái giá: thêm một chặng, và phải chạy nhiều bản gateway. Service vẫn nên tự kiểm tra quyền chi tiết, và cần cấu hình để yêu cầu từ ngoài không đi vòng qua gateway. Theo mình, việc nào phường nào cũng phải làm thì nên làm một lần ở cổng. Nguồn: NIST SP 800-204.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem #backend
  ```
  Hashtag (5): #chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem #backend
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈62 ký tự, dưới 100): `Mỗi phường một cái cổng: API gateway gom việc chung ở lối vào`
  - Có nhãn series nếu muốn: `Mỗi phường một cái cổng (Đình Sinh #36)` (≈40 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, bốn phường than, rèn, nồi, sửa xe mỗi nơi mở một cổng riêng và tự kiểm tra thẻ bài, phát thẻ tre, ghi sổ. Khách đông thì chị Lái phải trình thẻ bài ba lần, xếp hàng ba lần; có phường bận, quên kiểm tra, người lạ đi thẳng vào. Cụ Bá dựng một trạm ở cổng Đình Sinh: kiểm tra thẻ bài một lần, phát thẻ tre, ghi sổ, chỉ đường. Giá: khách thêm một chặng, trạm thành chỗ khách nào cũng phải qua.

  Trong hệ thống, trạm ấy là API gateway: một lối vào chung cho các service phía sau. Mọi yêu cầu từ ngoài vào qua gateway trước, rồi được chuyển tới đúng service (định tuyến, routing). Những việc service nào cũng phải làm như xác thực, giới hạn tần suất, ghi log, gateway có thể làm thay, một lần. Cái giá: mọi yêu cầu thêm một chặng; một bản gateway thì hỏng là đứng cả, quá tải là nghẽn, nên chạy nhiều bản. Gateway hợp với kiểm tra thô; ai được làm gì với dữ liệu nào thì service vẫn nên tự kiểm tra. Và khác với làng, luỹ tre trong hệ thống không tự mọc: service còn mở cửa ra ngoài thì có thể bị đi vòng, nên cần cấu hình để yêu cầu từ ngoài chỉ vào qua gateway. Các service vẫn có thể gọi trực tiếp cho nhau.

  Theo mình, việc nào phường nào cũng phải làm thì nên làm một lần ở cổng.

  Lưu ý: bốn phường, bốn xóm, các nhân vật và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật; video không đưa ra con số nào về hiệu năng. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình gateway cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: Azure Architecture Center, API gateways: https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway
  - S3: Azure Architecture Center, Gateway Offloading pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading
  - S4: Azure Architecture Center, Gateway Routing pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing
  - S5: NIST SP 800-204, Security Strategies for Microservices-based Application Systems: https://csrc.nist.gov/pubs/sp/800/204/final

  Chuyện làng Đình Sinh, tập 36/60. Tập sau: Trống xóm nào giờ xóm ấy.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem #backend #Shorts
- Phụ đề: tải `captions/ds36.vi.srt` (phụ đề cháy đã có). SRT có 38 cue, không có cue chồng thời gian (khác ds30; cue 37-38 là outro nối tiếp nhau); cue 1 ngắt "…kiểm tra thẻ / bài…" (minor m9, chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời). Nếu YouTube Studio hiển thị lỗi thì báo lại, đừng tự sửa nội dung cue.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Bốn phường, bốn chỗ kiểm tra thẻ bài mà người lạ vẫn lọt. Cụ Bá dựng một trạm ở cổng Đình Sinh: kiểm tra thẻ bài một lần, phát thẻ tre, ghi sổ, chỉ đường. Giá: khách thêm một chặng, trạm thành chỗ khách nào cũng phải qua.

  Trong hệ thống, trạm ấy là API gateway, một lối vào chung cho các service phía sau. Mọi yêu cầu từ ngoài vào qua gateway trước, rồi được chuyển tới đúng service. Xác thực, giới hạn tần suất, ghi log: gateway có thể làm thay, một lần. Đổi lại, mọi yêu cầu thêm một chặng, và một bản gateway thì hỏng là đứng cả, quá tải là nghẽn, nên chạy nhiều bản. Gateway hợp với kiểm tra thô; ai được làm gì với dữ liệu nào, service vẫn nên tự kiểm tra. Cần cấu hình để yêu cầu từ ngoài chỉ vào qua gateway, còn các service vẫn có thể gọi trực tiếp cho nhau.

  Theo mình, việc nào phường nào cũng phải làm thì nên làm một lần ở cổng.

  Tập 36/60 "Chuyện làng Đình Sinh". Các phường, xóm, nhân vật và câu chuyện trong làng là minh hoạ; video không đưa ra con số kỹ thuật nào.

  Nguồn: Azure Architecture Center, API gateways https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway · NIST SP 800-204 https://csrc.nist.gov/pubs/sp/800/204/final

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem
  ```
  Hashtag (4): #chuyenlangdinhsinh #apigateway #systemdesign #kientrucphanmem (thêm #backend nếu muốn đủ 5)
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống của bạn, việc nào đang được gom về một cổng chung, và việc nào vẫn để từng service tự quyết? Có service nào còn nhận yêu cầu từ ngoài mà không qua cổng không?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Azure Architecture Center, API gateways https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway (S1, hạng A; lối vào tập trung, routing, việc chung); Gateway Offloading https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading (S3, hạng A; thêm một chặng, nhiều bản, chặn đi vòng); Gateway Routing https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing (S4, hạng A; điểm hỏng duy nhất, nghẽn, hạn chế truy cập từ ngoài vào service); NIST SP 800-204 https://csrc.nist.gov/pubs/sp/800/204/final (S5, hạng A; kiểm quyền thô ở gateway, chi tiết ở service). Các phường, xóm và câu chuyện trong phim chỉ là minh hoạ; video không đưa ra con số kỹ thuật nào.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể (độ trễ, số bản gateway, lưu lượng) như một sự thật chung. Không trả lời comment theo hướng "có gateway thì service không cần tự kiểm quyền" hay "mọi lưu lượng nội bộ phải qua gateway". Không bình luận về ý nghĩa hay cách tính "giờ Mão / giờ Thìn" trên hình ở nhịp 14: đó là chi tiết truyện, phần giờ cổ truyền thuộc ds37.)

## Gợi ý tập tiếp theo
- Tập kế tiếp theo `series/dinh-sinh/outline-s2.md` hàng 37 là **ds37 "Trống xóm nào giờ xóm ấy"** (tên đã đổi từ "giờ làng ấy" ngày 2026-11-05), khớp chữ trên hình nhịp 14 "Tập sau: Trống xóm nào giờ xóm ấy". Chỉ nhắc đúng tên tập và đúng câu teaser trong video ("trạm ghi giờ theo trống Đình Sinh, thư xóm Chè ghi theo trống xóm Chè"). Không hứa ngày đăng, không tiết lộ nội dung ngoài những gì video và outline đã nói.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): sau khi đăng ds37, có thể ghim ds36 và ds37 cạnh nhau trong danh sách phát mùa 2.

## Việc con người làm trước khi đăng
1. **[CỔNG QA] Nghe lại đoạn 72-77s (Q5)** của MP4 cuối (xem checklist đầu file). Chỉ khi xác nhận đạt thì đổi `gates.qa` thành `passed` rồi mới đăng; nghe thấy lỗi rõ thì không đăng, tạo lại VO nhịp tương ứng và nhờ QA kiểm lại.
2. **Nghe tai các thuật ngữ** trong `pronunciation.tsv` (API gateway, gateway, routing, service, log, "Nhưng rồi…") và các chỗ "kiểm tra". Người dùng đã nghe/duyệt lời đọc và chỗ "kiểm tra" ở bản trước; bản cuối này (83.00s) chưa ai nghe.
3. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
4. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau sơ đồ (nhịp 7-12, ≈34.6-71.5s); lật về mặt trước ≈71.5s; teaser nhịp 14 (≈75-79.9s) và outro; safe zone phụ đề.
5. **Minor còn mở trong qa.md** (không chặn theo kết quả QA; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ):
   - **Q5 (72-77s):** việc mở của con người, xem mục 1.
   - **m7 (75-80s, tài liệu):** qa.md ghi `script.vi.md` và `fact-check.md` chưa ghi "giờ Mão / giờ Thìn". Ghi chú: `fact-check.md` đã có mục "Ghi chú 2026-11-05" và `script.vi.md` đã có dòng lịch sử sửa cùng ngày về hai chữ này (có thể được thêm sau lần QA; qa.md chưa cập nhật). Chỉ là chi tiết minh hoạ hư cấu, không phải khẳng định kỹ thuật.
   - **m11 (tài liệu):** lịch sử sửa trong script nói "bỏ dấu '…' ở lời đọc nhịp 14" (đúng với chữ đưa cho TTS), nhưng bảng script, phụ đề và SRT vẫn giữ "Nhưng rồi…" (chủ ý). Cột thời điểm 79-84s ở bảng script lệch mốc thực (75.02-79.86s); mốc đúng theo storyboard.md. Không dùng mốc trong bảng script để chú thích.
   - **m1b:** chữ đen trên ô gateway có tương phản ≈3:1 (nhịp 7-12, ≈34.6-71.5s); QA không nêu mốc cụ thể hơn.
   - **m8 (nhịp 10, ≈51-57.6s):** plate "chạy nhiều bản" hiện sớm ≈1s so với lời (tồn tại từ trước).
   - **m9 (0-1.64s):** cue 1 của SRT ngắt thành "…kiểm tra thẻ" / "bài…" (chữ "bài" mồ côi sang cue 2).
   - **m5/6 (≈19, 24, 51, 75s):** mảnh vụn khi lật trang, chủ ý, không phải lỗi.
   - Chủ ý, không phải lỗi: người lạ chồng mái cổng ở nhịp 1; bóng mờ cảnh trước ở nhịp 7-12.
   - Hạn chế QA ghi rõ: không trích 0.5s toàn phim; chuyển cảnh chỉ soi sâu ở 74.6-76.4s; không có ASR nên không đo mốc từng từ.
   - Info (script/fact-check): lệnh đếm âm tiết bible §6 ra 332, vượt trần mùa 2 ≤ 330 khoảng 2 (chấp nhận có chủ ý, độ dài thực 83.00s ≤ 90s); header script còn mô tả outro "~84-87s" trong khi phim thật 83.00s. Không dùng các con số ước tính này trong caption.
6. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS, nguyên văn) trên cả ba nền tảng; không có tên sản phẩm; không có con số kỹ thuật; không nhắc "giờ Mão / giờ Thìn". qa.md (mục f) ghi publish.md bản cũ đã có chân mô tả ở cả ba nền tảng; bản viết lại này chưa được QA kiểm lại.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
8. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt chữ trên ô gateway, nhãn mono nhỏ và teaser nhịp 14).
9. **Phụ đề SRT:** 38 cue; sau khi upload xem nền tảng hiển thị đúng chưa.
10. **Ảnh bìa:** chọn thủ công (xem "Thông tin chung").
11. Mở lại các link nguồn (S1, S3, S4, S5) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
12. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published` (tiktok, youtube_shorts, facebook_reels).
