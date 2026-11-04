# Publish — 2026-032-ds32-quay-mo-roi-lai-dong

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào (đúng theo `status.yaml`, cập nhật 2026-11-03): `gates.fact_check: passed` (script v3, re-check độc lập 2026-11-03: 0 blocker, 0 major). `gates.qa: pending` (qa.md 2026-11-04: 0 blocker, 0 major, 7 minor, 0 info; còn 2 hạng mục bắt buộc **chưa kiểm được** vì reviewer không nghe được âm thanh: nghe TTS và nhạc không lấn lời; thêm 2 mục chưa kiểm: hiển thị thật trên app và 24 fps trên nền tảng). Vì QA chưa `passed`, file này chưa phải publish-ready: xem "Điều kiện chặn đăng" ngay dưới.

## ĐIỀU KIỆN CHẶN ĐĂNG: QA chưa passed (cần người nghe tai)
- qa.md giữ `pending` vì checklist bắt buộc "nghe hết VO / đối chiếu phát âm" chưa thực hiện được. Người nghe xác nhận phát âm và nhạc nền xong thì mới chuyển `gates.qa` sang `passed` (qa.md: các lỗi minor được phép đi kèm ghi chú). **Chưa nghe/chưa passed thì không đăng.** Agent này không tự đổi gate.
- qa.md cũng ghi: lúc QA, `publish.md` cũ đã được xem (có dòng TTS, dòng "làng hư cấu", link nguồn hạng A). **Bản viết lại này chưa được QA kiểm lại** (đặc biệt chân mô tả và từ cấm mùa 2): chuyển cho QA/người kiểm.

## Điều kiện QA: checklist nghe tai (làm trước khi đăng)
QA không có công cụ ASR cục bộ để nhận dạng lại độc lập; `vo.json` có `asr_diffs` ở các nhịp 2, 5, 6, 9, 10, 11, 12, 13, 14, 15 (chênh nhỏ; bộ ASR có vẻ yếu nên chưa kết luận lỗi hay không). Nghe thấy lỗi rõ thì **không đăng**, báo lại để tạo lại VO nhịp tương ứng. Mốc dưới đây lấy từ storyboard/SRT, chưa kiểm bằng tai.
- [ ] **`pronunciation.tsv`: cả 6 thuật ngữ còn `ear?`** (chưa ai nghe xác nhận). Nghe rồi cập nhật cột `status` thành `ear-ok` hoặc ghi lỗi:
  - `service discovery` nhịp 8 (≈33-36s, ngay sau tiếng mõ): nghe cả cụm;
  - `service registry` nhịp 8 (≈39-41s) và `registry` nhịp 11 (≈56-59s);
  - `self-registration` nhịp 9 (≈41-44s);
  - `client-side` và `server-side` nhịp 10 (≈49-56s): hai từ phải **nghe phân biệt rõ** với nhau.
  - (`third-party registration` chỉ hiện trên hình, `not-spoken`; `heartbeat`, `service` trạng thái ok từ trước.)
- [ ] Nghe toàn bộ VO, đặc biệt **nhịp 2** (3.74-8.2s; ASR chênh "làng"→"trang"; phải nghe ra "Làng giờ có năm xóm"), **nhịp 8-10** (33-56s) và **nhịp 13** (67.7-74.3s; ASR chênh "khác"→"giao"; phải nghe ra "Khác với làng ở chỗ").
- [ ] **Nhạc không lấn lời** (mới xác nhận qua mã mixer và số đo loudness): `mix.py` hạ nhạc khi có lời, có hai quãng gần lặng (tiếng mõ 33.06s, nhịp 14 ở ≈74.3s). Nghe thật hai quãng này và các chỗ ngắt nhịp.
- [ ] **Đúng một tiếng mõ** ở 33.06s (lúc lật sang mặt sau); không có tiếng mõ nào khác.
- [ ] **"Follow kênh và ấn thích để không bỏ lỡ video mới!"** (≈82.8s): nghe "Follow" tự nhiên, đúng câu outro.

## Thông tin chung
- File đăng: `exports/2026-032-ds32-quay-mo-roi-lai-dong.vi.all.mp4` (theo qa.md: 85.92s, 1080x1920, **24 fps** (ngoại lệ Lemo, docs/04), H.264 High yuv420p + AAC-LC 48 kHz stereo, -14.0 LUFS, LRA 2.4, true peak -1.7 dBTP). Agent không chạy được lệnh đo; các số trên chép từ qa.md. Nếu dựng lại hình/VO thì mọi số đo (độ dài, mốc) phải kiểm lại. · phụ đề: `captions/ds32.vi.srt` (34 cue; cue 34 là outro nguyên văn, 82.8-85.36s; SRT không có cue disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 32/60 "Chuyện làng Đình Sinh" (mùa 2), "Quầy mở rồi lại đóng" (khái niệm chính: service discovery; liên quan: service registry, self-registration, third-party registration, heartbeat, client-side và server-side discovery, health check). Nối ds31 (trang ghi chỗ quầy) và mở ds33.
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 34). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ bớt phần nguồn, **không bao giờ bỏ chân mô tả bắt buộc**. Riêng mùa 2 (season-2 §2.2, đã duyệt 2026-11-01) **không bao giờ bỏ hết nguồn**: tối thiểu giữ một link hạng A trong caption (ở bản dưới là NIST SP 800-204, S1); danh sách đầy đủ ở mô tả YouTube/comment ghim.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), sau khi QA passed.
- Hashtag viết không dấu, chữ thường như ds05-ds30 (riêng `#Shorts` giữ như ds30 cho YouTube). #chuyenlangdinhsinh đứng đầu. 5-6 thẻ mỗi nền tảng; người đăng có thể đổi. (Nháp storyboard là `#chuyenlangdinhsinh #servicediscovery #systemdesign #congnghe`; đã đổi sang không dấu chữ thường và thay `#congnghe` bằng thẻ sát chủ đề hơn.)
- **Không nêu số liệu kỹ thuật và tên sản phẩm** trong caption: không có chu kỳ heartbeat hay thời gian hết hạn (không tồn tại một số chung; các số mặc định của Eureka 30 s/90 s chỉ nằm trong ghi chú, không lên video), không nêu tên Eureka/Consul/Kubernetes ở caption (video không có). Tên NIST/RFC chỉ là tiêu đề nguồn; tên Eureka, Kubernetes, Spring chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube/pin comment. Số duy nhất trên hình ("5 xóm", "3 quầy", "20 quầy", "một khắc") là **minh hoạ/ASSUMPTION**. Caption không dùng các từ cấm của mùa 2 ("thị trấn", "vùng", "làng bên" cho các xóm, mốc dân số).
- **Ảnh bìa / thumbnail:** khung hook (0.0-3.7s): Mít đứng trước quầy gốm đóng cửa, lò nguội không khói, cầm trang ghi chỗ quầy; chữ "Trang ghi vẫn còn quầy này — quầy đã đóng" (chữ chính trong vùng y≈275-535). qa.md đã trích khung đủ nét ở 3.0s (quầy đóng, viền đầy đủ). Nên chọn bìa thủ công ở khoảng **1.5-3.0s**, xem trong khung UI nền tảng (chữ không bị che).

### Nguồn (từ `research/sources.md` của tập này; truy cập lần cuối 2026-11-01; agent không có công cụ web nên **chưa kiểm link**)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | NIST SP 800-204, "Security Strategies for Microservices-based Application Systems", §3.2.1, §4.2 (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf) | caption (cả 3), YouTube, pin comment (service discovery, registry, client-side/server-side, bên thứ ba, registry phải sống) |
| S3 | **A** | RFC 9664, "An EDNS(0) Option to Negotiate Leases on DNS Updates", §1, §7 (https://www.rfc-editor.org/rfc/rfc9664.txt) | YouTube, pin comment (gia hạn, im quá hạn thì không được trả về) |
| S4 | **A** | RFC 9665, "Service Registration Protocol for DNS-Based Service Discovery", §1 (https://www.rfc-editor.org/rfc/rfc9665.txt) | YouTube, Facebook, pin comment (có tên chưa chứng minh là thật) |
| S9 | **A** | Netflix Eureka wiki, "Understanding eureka client server communication" (https://github.com/Netflix/eureka/wiki/Understanding-eureka-client-server-communication) | YouTube, pin comment (register/renew/cancel; danh sách trễ) |
| S7 | **A** | Kubernetes Docs, "Pod Lifecycle", mục Readiness probe (https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) | YouTube, pin comment (phép kiểm riêng, bên thứ ba) |
| S13 | **A** | Spring Cloud Netflix Reference, "Eureka's Health Checks" (https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html) | YouTube, pin comment (heartbeat không phải trạng thái sức khoẻ) |
| S2 | **A** | RFC 6763, "DNS-Based Service Discovery" (https://www.rfc-editor.org/rfc/rfc6763.txt) | pin comment (danh sách tĩnh cũ ngay khi hiện ra) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**; không chép ID từ tập khác. Fact-check còn dùng S5, S6, S12, S15-S18 (hạng A) và S20, S21 (hạng B); không đưa vào caption cho gọn. S19 (Roblox) không dùng.
- URL RFC 9664/9665 ghi theo `sources.md` (bản `.txt`). Bản HTML (vd. `https://www.rfc-editor.org/rfc/rfc9664.html#section-7`) có trong fact-check/bản publish cũ nhưng không nằm trong `sources.md`; nếu muốn dùng thì người đăng tự mở kiểm.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v3), không thêm khẳng định mới:
  - service discovery: tìm xem dịch vụ đang chạy ở những đâu khi máy bật/tắt liên tục; danh sách ấy là service registry (S1, S5);
  - máy tự báo khi mở là self-registration, gửi heartbeat định kỳ để gia hạn, im quá hạn thì bị gạch; tắt có trật tự thì tự gỡ (huỷ đăng ký) (S3, S4, S9). "Bị gạch" = không còn được trả về (RFC 9664 §7 cho phép xoá hẳn nhưng không bắt buộc), không nói "bị xoá";
  - hoặc có bên khác theo dõi, đăng ký thay (third-party registration) (S1, S6, S7). Heartbeat chỉ gắn với tự đăng ký, **không** ghép sang kiểu bên thứ ba;
  - client-side: bên gọi hỏi registry rồi tự gọi thẳng máy; server-side: bên gọi gửi request tới bộ định tuyến đứng giữa, nó hỏi registry thay và chuyển tiếp (S1, S5, S9). Registry không chuyển request;
  - cái giá: registry thành chỗ phải luôn sống, cần dự phòng; danh sách có thể trễ một lúc (còn máy đã chết, chưa có máy vừa mở) (S1, S9, S17, S18);
  - có tên trong danh sách chỉ cho biết máy ở đâu, không chứng minh bên trả lời là thật; người gọi phải tự kiểm khi kết nối (S4, S1);
  - máy **có thể** vẫn nhắn "vẫn mở" đều đặn mà không phục vụ được; muốn biết làm được việc không thì phải kiểm riêng (heartbeat khác health check) (S13, S1, S7);
  - câu kết "Quầy đổi từng ngày thì danh sách không chép tay được. Mở thì báo, im lâu thì gạch." là `OPINION` (câu kết của series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết: TTL hay "dùng đến ngày…" (là của ds31, khác lease); con số chu kỳ heartbeat/hết hạn; tự đăng ký là cách duy nhất hay tốt nhất; registry là load balancer hay chuyển request; "registry không kiểm ai được đăng ký" (NIST khuyên registry nên kiểm); "registry sập là cả hệ thống sập ngay"; "heartbeat luôn" không chứng minh được (video dùng "có thể"); tên sản phẩm ở caption; cách tấn công; nội dung ds33 ngoài tên tập.
- 5 xóm, 3 quầy, 20 quầy, "cả tháng", "một khắc", "sáng mở, chiều đóng", ông Sành, chị Lái, Mít, xóm Gốm, người đầu mối, kẻ đứng đúng chỗ quầy vừa đóng là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Hai ngoặc/biểu tượng và ô trên sơ đồ chỉ là hình.

## TikTok
- **vi** — Caption:
  ```
  Trang ghi chỗ quầy vẫn còn quầy này, nhưng quầy đã đóng từ hôm qua. Ông Sành đổi lệ: quầy mở thì tự báo, mỗi khắc nhắn "vẫn mở", im quá lâu thì bị gạch. Trong hệ thống, đó là service discovery và service registry. Danh sách có thể trễ, và có tên trong danh sách chưa chứng minh bên trả lời là thật. Theo mình, quầy đổi từng ngày thì danh sách không chép tay được. Nguồn: NIST SP 800-204 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #servicediscovery #systemdesign #kientrucphanmem #backend #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #servicediscovery #systemdesign #kientrucphanmem #backend #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈68 ký tự, dưới 100): `Quầy mở rồi lại đóng — service discovery và service registry là gì?`
  - Có nhãn series nếu muốn: `Service discovery là gì? Quầy mở rồi lại đóng (Đình Sinh #32)` (≈61 ký tự).
- Mô tả:
  ```
  Trang ghi chỗ quầy ở xóm Gốm vẫn còn tên một quầy, nhưng quầy đã đóng từ hôm qua. Quầy mở theo mẻ lò, hết hàng là đóng; ba quầy thì cả tháng mới đổi một lần, hai mươi quầy thì sáng mở chiều đóng, chép tay không kịp. Thư hỏi giá tới quầy đã đóng, còn quầy mới mở thì không ai biết. Ông Sành đổi lệ: quầy mở thì tự báo người đầu mối, mỗi khắc nhắn "vẫn mở", dọn hàng thì xin gạch tên, im quá lâu thì bị gạch ngang. Cái giá: đầu mối ốm là không ai tìm được quầy, và quầy sập lò thì danh sách vẫn ghi mở một lúc.

  Trong hệ thống, đây là service discovery: tìm xem dịch vụ đang chạy ở những đâu, ngay lúc cần. Danh sách ấy là service registry. Máy tự báo khi mở là self-registration, rồi gửi heartbeat định kỳ để gia hạn; im quá hạn thì bị gạch. Hoặc có bên khác theo dõi, đăng ký thay (third-party registration). Tìm máy có hai kiểu: client-side, bên gọi tự hỏi registry rồi gọi thẳng máy; server-side, bên gọi gửi tới một bộ định tuyến đứng giữa, bộ định tuyến hỏi registry thay và chuyển tiếp. Cái giá: registry thành chỗ phải luôn sống, cần dự phòng, và danh sách có thể trễ một lúc. Có tên trong danh sách chỉ cho biết máy ở đâu, không chứng minh bên trả lời là thật; người gọi phải tự kiểm khi kết nối. Và máy có thể vẫn nhắn "vẫn mở" đều đặn mà không phục vụ được ai, nên muốn biết làm được việc không thì phải kiểm riêng (heartbeat khác health check).

  Theo mình, quầy đổi từng ngày thì danh sách không chép tay được: mở thì báo, im lâu thì gạch.

  Lưu ý: "năm xóm", "ba quầy", "hai mươi quầy", "cả tháng", "một khắc" và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật; video không đưa ra con số chu kỳ heartbeat hay thời gian hết hạn nào, vì tuỳ hệ thống và cấu hình. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: NIST SP 800-204, Security Strategies for Microservices-based Application Systems (service registry, client-side/server-side, đăng ký bên thứ ba): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf
  - S3: RFC 9664, lease trên cập nhật DNS (gia hạn, hết hạn): https://www.rfc-editor.org/rfc/rfc9664.txt
  - S4: RFC 9665, Service Registration Protocol cho DNS-SD (có tên chưa chứng minh là thật): https://www.rfc-editor.org/rfc/rfc9665.txt
  - S9: Netflix Eureka wiki, register/renew/cancel và độ trễ cập nhật: https://github.com/Netflix/eureka/wiki/Understanding-eureka-client-server-communication
  - S7: Kubernetes Docs, Pod Lifecycle (readiness probe): https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
  - S13: Spring Cloud Netflix Reference, Eureka's Health Checks: https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html

  Chuyện làng Đình Sinh, mùa 2, tập 32/60. Tập sau: Thư đi qua nhiều tay.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #servicediscovery #systemdesign #kientrucphanmem #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #servicediscovery #systemdesign #kientrucphanmem #backend #Shorts
- Phụ đề: tải `captions/ds32.vi.srt` (phụ đề cháy đã có; 34 cue, không chồng thời gian, cue 34 là outro). Nhiều cue ngắt giữa cụm (vd. cue 1-2 "…còn quầy / này.", cue 6-7 "hết hàng là / đóng", cue 19-20 "bị / gạch") và một số dòng dài 50-59 ký tự (> 42 ký tự/dòng); chỉ ảnh hưởng khi dùng SRT làm phụ đề rời. Sau khi upload xem Studio hiển thị có ổn không; nếu khó đọc thì cân nhắc không bật phụ đề rời vì đã có phụ đề cháy.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Trang ghi chỗ quầy vẫn còn quầy này, nhưng quầy đã đóng từ hôm qua. Quầy gốm mở theo mẻ lò, hết hàng là đóng, danh sách chép tay không theo kịp. Ông Sành đổi lệ: quầy mở thì tự báo người đầu mối, mỗi khắc nhắn "vẫn mở", dọn hàng thì xin gạch tên, im quá lâu thì bị gạch ngang. Cái giá: đầu mối ốm là không ai tìm được quầy, và danh sách vẫn có thể trễ một lúc.

  Trong hệ thống, đây là service discovery: tìm xem dịch vụ đang chạy ở những đâu, ngay lúc cần. Danh sách ấy là service registry. Máy tự báo khi mở (self-registration) rồi gửi heartbeat định kỳ để gia hạn; hoặc có bên khác theo dõi, đăng ký thay. Registry phải luôn sống, cần dự phòng. Có tên trong danh sách chưa chứng minh bên trả lời là thật, nên người gọi phải tự kiểm khi kết nối. Và máy có thể vẫn nhắn "vẫn mở" mà không phục vụ được ai, nên phải kiểm riêng.

  Theo mình, quầy đổi từng ngày thì danh sách không chép tay được.

  Tập 32/60 "Chuyện làng Đình Sinh". Tập sau: Thư đi qua nhiều tay. Số xóm, số quầy và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: NIST SP 800-204, Security Strategies for Microservices-based Application Systems https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf · RFC 9665, Service Registration Protocol for DNS-Based Service Discovery https://www.rfc-editor.org/rfc/rfc9665.txt

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #servicediscovery #systemdesign #kientrucphanmem #backend
  ```
  Hashtag (5): #chuyenlangdinhsinh #servicediscovery #systemdesign #kientrucphanmem #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống của bạn tìm địa chỉ các dịch vụ bằng cách nào: cấu hình cố định, DNS, hay một registry riêng? Và khi một máy báo "còn sống", bạn kiểm thêm điều gì để biết nó thật sự phục vụ được?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: NIST SP 800-204 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204.pdf (S1, hạng A; service registry, client-side/server-side, đăng ký bên thứ ba); RFC 9664 https://www.rfc-editor.org/rfc/rfc9664.txt (S3, hạng A; lease, gia hạn); RFC 9665 https://www.rfc-editor.org/rfc/rfc9665.txt (S4, hạng A; có tên chưa chứng minh là thật); Eureka wiki https://github.com/Netflix/eureka/wiki/Understanding-eureka-client-server-communication (S9, hạng A); Kubernetes Pod Lifecycle https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ (S7, hạng A; readiness probe); Spring Cloud Netflix, Eureka's Health Checks https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html (S13, hạng A). Số xóm, số quầy và câu chuyện trong phim chỉ là minh hoạ; video không đưa ra chu kỳ heartbeat hay thời gian hết hạn chung, vì tuỳ hệ thống và cấu hình.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung, kể cả con số heartbeat mặc định của một sản phẩm. Không trả lời theo hướng "registry không xác thực/không kiểm ai đăng ký" hay "registry sập là cả hệ thống sập ngay": video không nói vậy. Không mô tả cách tấn công nếu có comment hỏi về "kẻ đứng đúng chỗ quầy vừa đóng"; đó chỉ là mầm truyện của tập sau.)

## Gợi ý tập tiếp theo
- **Tập 33/60: "Thư đi qua nhiều tay"** (đúng tên tập ở outline-s2 hàng 33 và dòng "Tập sau" trên hình). Video chỉ có teaser truyện: "Nhưng rồi… có kẻ đứng đúng chỗ quầy vừa đóng, xưng là quầy xóm Gốm." Caption chỉ nhắc tên tập, không hứa ngày hay nội dung kỹ thuật ngoài những gì video đã nói.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): ghim ds31 ("Thư gửi làng không biết đường", nơi có trang ghi chỗ quầy) trong phần trả lời comment nếu người xem hỏi "trang ghi chỗ quầy" là gì.

## Việc con người làm trước khi đăng
1. **[CHẶN] Nghe tai** theo checklist ở trên và cập nhật cột `status` trong `pronunciation.tsv` (6 thuật ngữ còn `ear?`). Lỗi nghe thấy rõ thì không đăng, báo lại để tạo lại VO. Khi nghe xong và đồng ý, chuyển `gates.qa` sang `passed` (qua `qa-reviewer`/người có thẩm quyền); chưa passed thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; lật sang mặt sau ≈33s (một tiếng mõ) và quay về mặt trước ≈74.3s; safe zone phụ đề (qa.md đo theo biên nội bộ: phụ đề kết thúc y≈1447, tiêu đề bắt đầu y≈280; chưa kiểm trên app thật).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ):
   - **0.0-3.7s và toàn tập (SRT/phụ đề cháy):** phụ đề ngắt giữa cụm ("…còn quầy / này.", "hết hàng là / đóng", "vẫn / mở", "bị / gạch"); đọc được nhưng nhịp ngắt không tự nhiên, nhất là ở hook. QA đề xuất ngắt theo cụm câu.
   - **SRT dòng 21-22, 27-29** (theo cách đánh số của qa.md): nhiều dòng dài 50-59 ký tự (> 42 theo style guide). Bản cháy tự xuống dòng nên không tràn; chỉ ảnh hưởng khi dùng SRT rời.
   - **00:33-00:41 (nhịp 8):** frame chỉ có nhãn `service registry`, không có định nghĩa tiếng Việt trên hình ("danh sách chỗ các máy đang chạy" chỉ nằm trong lời đọc, dù script ghi có on-screen). QA đề xuất bổ sung định nghĩa trên hình nếu muốn khớp script.
   - **00:41-00:49 (nhịp 9):** biểu tượng nhà ds11 là ngôi nhà thường, không có nước như script mô tả; chỉ là hình nhắc nhẹ, không sai kỹ thuật.
   - **01:14-01:18 (nhịp 14):** script yêu cầu cartouche đỏ son và con dấu đỏ ở góc; frame 78s là cartouche chữ đen, không thấy con dấu đỏ (lệch storyboard). QA đề xuất đỏ hoá cartouche hoặc cập nhật storyboard.
   - **00:08-00:16 (nhịp 3-4):** "3 quầy", "20 quầy", "cả tháng" hiện dưới dạng số, không có nhãn "minh hoạ" ngay tại chỗ (nhãn "Làng hư cấu" chỉ hiện ở đuôi). Đã bù bằng dòng "Lưu ý" trong mô tả/caption.
   - **Toàn tập:** chữ trong sơ đồ (`máy`, `registry`, `bên gọi`, `router`) ước 36-40px, nhỏ hơn quy ước 44px; đọc được nhưng sát ngưỡng trên điện thoại nhỏ.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS, nguyên văn) trên cả ba nền tảng; còn ít nhất một link nguồn hạng A trong mỗi caption; không có từ cấm mùa 2 và không có con số heartbeat/tên sản phẩm ở caption. QA chưa kiểm lại bản `publish.md` này (xem đầu file).
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04, qa.md). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt các nhãn sơ đồ nhỏ ở nhịp 10-13).
8. **Phụ đề SRT:** 34 cue, không chồng nhau, cue 34 outro nguyên văn. Sau khi upload xem nền tảng hiển thị đúng chưa.
9. **Ảnh bìa:** chọn thủ công khoảng 1.5-3.0s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1, S3, S4, S7, S9, S13) trước khi dán. Nếu caption bị cắt, bỏ nguồn thứ hai ở Facebook rồi các nguồn phụ; giữ ít nhất một link hạng A (S1) và **không bao giờ bỏ chân mô tả**.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
