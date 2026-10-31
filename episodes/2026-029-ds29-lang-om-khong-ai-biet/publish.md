# Publish — 2026-029-ds29-lang-om-khong-ai-biet

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 6 minor, 7 mục cần người nghe tai, 4 info). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"Trong hệ thống"** nhịp 7 (≈36.6-37.2s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5); ASR nghe ra "Đông hệ thống". Phải nghe rõ "Trong". **Nếu lạc: tạo lại nhịp 7 (major), không đăng.**
- [ ] **"observability"** nhịp 7 (≈38.0s; ASR đúng), **"Metrics"** nhịp 8 (≈45s; ASR đúng), **"Logs"** nhịp 8 (≈47.8s; ASR "LOCKS"; phải nghe là "lốc" theo tsv `ear-ok`), **"Traces"** nhịp 9 (≈50.9s; ASR "Phrases"; không được đọc thành "tờ-rây-xơ" hay "phờ-rây").
- [ ] **"service"** nhịp 9 (≈53s; ASR đúng, tsv `ok`) và nhịp ngắt ở "qua nhiều service" tự nhiên.
- [ ] **"dải vải chàm"** nhịp 5, 6, 9 (ASR nhất quán nghe "giải vài trăm"): phải nghe rõ "dải", "vải", "chàm" (không thành "trăm").
- [ ] **"chín nghìn rưỡi"** nhịp 2 (≈4s; ASR "9 nghìn giữa người"): phải nghe ra "rưỡi".
- [ ] **"bốn tín hiệu vàng"** nhịp 10 (≈58s; ASR "4 tín hiệu vạng"): phải nghe "vàng", không "vạng". Cả "tín hiệu" ở nhịp 8 ("tự phát tín hiệu", ASR "tiến hiệu").
- [ ] Còn lại (ASR nhiễu như các tập trước): "bắt mạch", "Ít nhất nên đo bốn thứ", "Còn trả lời", "mái chèo", "Cái giá", "Làng Đình Sinh" (phải nghe "Làng"), "Thầy Phúc", "Anh Tuần" (phải nghe "Tuần"), "Nhưng rồi… đêm ấy, kho lương cháy" nhịp 13.
- [ ] Ngắt nhịp ở dấu "—" (nhịp 6, 7, 9, 10, 11) tự nhiên; **đúng một tiếng mõ** ở **36.43s** (lúc lật sang mặt sau); **nhạc không lấn lời**, đặc biệt nhịp 8-10 (nhiều thuật ngữ tiếng Anh); "Follow" ≈78.29s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: nhịp 5 (4 mốc in dần), nhịp 8 (metrics/logs), nhịp 9 (span/thẻ id), nhịp 10 (4 tín hiệu), nhịp 11.

## Thông tin chung
- File đăng: `exports/2026-029-ds29-lang-om-khong-ai-biet.vi.all.mp4` (83.0s, 1992 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.5 dBTP, xem Info #8) · phụ đề: `captions/ds29.vi.srt` (58 cue: cue 57 outro nguyên văn, cue 58 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 29/30, "Làng ốm mà không ai biết" (Chương III; khái niệm chính: observability; liên quan: metrics, logs, traces, bốn tín hiệu vàng, cảnh báo theo triệu chứng).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 57). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds28. Nháp storyboard gồm 10 thẻ (#ChuyenLangDinhSinh #SystemDesign #Observability #Monitoring #Metrics #Logging #DistributedTracing #KienTrucPhanMem #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên OpenTelemetry (dự án mở, tiêu đề nguồn S1-S3), Google SRE Book (S4), Microsoft Azure (S5) chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube/pin comment. **Không nêu số liệu kỹ thuật, ngưỡng cảnh báo, đơn vị đo, tên công cụ giám sát.** Video chỉ có "9.500 người" (minh hoạ) và nhãn `200 OK`; số lá thư, vạch đếm, dòng sổ trên hình chỉ là hình minh hoạ.
- **Không viết "Google" trong caption/mô tả chính** (video không nêu; tên chỉ ở tiêu đề nguồn S4) và **không viết "ba trụ cột"** (nguồn không dùng cụm này).
- **Ảnh bìa / thumbnail:** khung hook (plaque `"MỌI THỨ ỔN!" / cả chợ đang chờ` hiện từ ≈0.3s; anh Tuần giơ đèn lồng cười ≈0.5s; hàng người chờ ở quầy bà Hai ≈0.8s; khung 0.0-0.3s là giấy khung viền nhạt theo thiết kế). Nên chọn bìa thủ công ở khoảng **0.8-1.5s** (đủ plaque + anh Tuần + hàng chờ), xem trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | OpenTelemetry Docs, "Observability primer" (https://opentelemetry.io/docs/concepts/observability-primer/) | caption (cả 3), pin comment |
| S2 | **A** | OpenTelemetry Docs, "Signals" (https://opentelemetry.io/docs/concepts/signals/) | caption (Facebook), YouTube, pin comment |
| S3 | **A** | OpenTelemetry Docs, "Traces" (https://opentelemetry.io/docs/concepts/signals/traces/) | YouTube, pin comment (trace_id) |
| S5 | **A** | Microsoft Azure Architecture Center, "Health Endpoint Monitoring pattern" (https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring) | YouTube, pin comment ("còn trả lời" chưa là khoẻ) |
| S4 | **B** (không phải hạng A) | Google SRE Book, ch. 6 "Monitoring Distributed Systems" (https://sre.google/sre-book/monitoring-distributed-systems/) | YouTube, pin comment (bốn tín hiệu vàng, cảnh báo theo triệu chứng); ghi rõ hạng B khi dẫn |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**; S4 là hạng **B**. Caption TikTok/Facebook dẫn S1 và S2 (hạng A) vì đủ cho định nghĩa observability và ba loại tín hiệu; S4 chỉ ở mô tả YouTube/pin comment, ghi hạng B.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - observability (khả năng quan sát): hỏi được hệ thống từ bên ngoài đang hỏng ở đâu, vì sao (S1; "what's broken, and why?" S4);
  - hệ thống phải tự phát tín hiệu (S1); metrics: số đo lúc chạy (S1, S2); logs: bản ghi sự kiện có thời điểm (S1, S2); traces: đường đi của một yêu cầu qua nhiều service nhờ một mã chung đi kèm (`trace_id`) (S1, S3);
  - **bốn tín hiệu vàng** (thời gian chờ, lượng việc, tỉ lệ lỗi, mức đầy; latency, traffic, errors, saturation) là **một cụm khác**, từ S4; **ít nhất** nên đo bốn thứ này cho hệ thống phục vụ người dùng; **tách rõ** với ba tín hiệu metrics/logs/traces, không gộp, không gọi "ba trụ cột";
  - báo động theo triệu chứng người dùng thấy, không phải chỉ vì một lò nóng (S4);
  - khác với làng: "còn trả lời" (200 OK) chưa có nghĩa là phục vụ tốt; máy chỉ kể những gì đã cài cho nó ghi (S1, S5);
  - cái giá (ở phần làng): thêm việc ghi chép ở mọi trạm; **không** đưa số liệu chi phí telemetry;
  - câu kết "Không đo thì chỉ đoán. Mà làng càng đông, đoán sai càng đắt." là `OPINION` (câu kết series); trong caption luôn mở bằng "Theo mình".
  - **Không** viết "chỉ cần đo bốn thứ", **không** nêu ngưỡng cảnh báo, **không** nêu tên công cụ hay chuẩn cụ thể.
- 9.500 người ("chín nghìn rưỡi"), đò hỏng một mái chèo, anh Tuần, thầy Phúc, bà Hai, số trạm/thư/dòng sổ là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Đội tuần đi một vòng, báo "mọi thứ ổn", mà cả chợ vẫn chờ. Thầy Phúc dạy làng bắt mạch đều, ghi sổ trực, buộc dải vải chàm theo từng lá thư, đánh trống khi dân chờ lâu. Trong hệ thống, đó là observability (khả năng quan sát): hỏi được hệ thống từ bên ngoài đang hỏng ở đâu, vì sao. Metrics là số đo lúc chạy, logs là sự kiện có thời điểm, traces là đường đi của một yêu cầu qua nhiều service. Theo mình, không đo thì chỉ đoán, mà làng càng đông, đoán sai càng đắt. Nguồn: OpenTelemetry Docs (Observability primer; Signals).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #observability #monitoring #metrics #backend
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #observability #monitoring #metrics #backend
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈79 ký tự, dưới 100): `Làng ốm mà không ai biết — observability, metrics, logs, traces là gì?`
  - Có nhãn series nếu muốn: `Observability, metrics, logs, traces là gì? Làng ốm mà không ai biết (Đình Sinh #29)` (≈84 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, một sáng chợ chậm hẳn. Anh Tuần đi một vòng, lò rèn đỏ lửa, kho mở cửa, bến đò có người, rồi báo "mọi thứ ổn". Vậy mà bà Hai chờ gạo từ sáng tới trưa, không ai biết chậm ở đâu. Thầy Phúc dạy làng bắt mạch đều (mỗi trạm đếm việc, đo thời gian chờ), ghi sổ trực (chuyện gì, lúc nào), buộc một dải vải chàm theo từng lá thư để lần ra thư nào kẹt ở bến đò, và đánh trống khi dân bắt đầu chờ lâu. Cái giá: thêm việc ghi chép ở mọi trạm.

  Trong hệ thống, đây là observability (khả năng quan sát): hỏi được hệ thống từ bên ngoài đang hỏng ở đâu, vì sao. Muốn hỏi được, hệ thống phải tự phát tín hiệu. Metrics là số đo lúc chạy, như bắt mạch. Logs là bản ghi sự kiện có thời điểm, như sổ trực. Traces là đường đi của một yêu cầu qua nhiều service, nhờ một mã chung đi kèm (trace_id), như dải vải chàm buộc theo lá thư. Ngoài ra còn bốn tín hiệu vàng: thời gian chờ (latency), lượng việc (traffic), tỉ lệ lỗi (errors) và mức đầy (saturation). Ít nhất nên đo bốn thứ này, và báo động theo triệu chứng người dùng thấy, không phải chỉ vì một lò nóng. Khác với làng: máy không than ốm. "Còn trả lời" (200 OK) chưa có nghĩa là phục vụ tốt, và máy chỉ kể những gì đã cài cho nó ghi.

  Theo mình, không đo thì chỉ đoán, mà làng càng đông, đoán sai càng đắt.

  Lưu ý: số dân (chín nghìn rưỡi người), đò hỏng một mái chèo, số trạm, số thư, số dòng sổ và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn chọn hay cấu hình công cụ giám sát.

  Nguồn tham khảo:
  - S1 (hạng A): OpenTelemetry Docs, Observability primer: https://opentelemetry.io/docs/concepts/observability-primer/
  - S2 (hạng A): OpenTelemetry Docs, Signals: https://opentelemetry.io/docs/concepts/signals/
  - S3 (hạng A): OpenTelemetry Docs, Traces: https://opentelemetry.io/docs/concepts/signals/traces/
  - S5 (hạng A): Microsoft Azure Architecture Center, Health Endpoint Monitoring pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring
  - S4 (hạng B, cho phần bốn tín hiệu vàng và báo động theo triệu chứng): Google SRE Book, ch. 6 Monitoring Distributed Systems: https://sre.google/sre-book/monitoring-distributed-systems/

  Chuyện làng Đình Sinh, tập 29/30. Tập sau: Đêm kho lương cháy.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #observability #monitoring #metrics #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #observability #monitoring #metrics #Shorts
- Phụ đề: tải `captions/ds29.vi.srt` (phụ đề cháy đã có). Cue 57 (outro) và cue 58 (disclaimer) cùng bắt đầu 1:18.29, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 58 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Một sáng chợ chậm hẳn. Anh Tuần đi một vòng, nhà nào cũng sáng đèn, rồi báo "mọi thứ ổn", vậy mà bà Hai chờ gạo từ sáng tới trưa, không ai biết chậm ở đâu. Thầy Phúc dạy làng bắt mạch đều, ghi sổ trực, buộc dải vải chàm theo từng lá thư và đánh trống khi dân bắt đầu chờ lâu. Cái giá: thêm việc ghi chép ở mọi trạm.

  Trong hệ thống, đây là observability (khả năng quan sát): hỏi được hệ thống từ bên ngoài đang hỏng ở đâu, vì sao. Metrics là số đo lúc chạy, logs là bản ghi sự kiện có thời điểm, traces là đường đi của một yêu cầu qua nhiều service nhờ một mã chung đi kèm. Ngoài ra còn bốn tín hiệu vàng: thời gian chờ, lượng việc, tỉ lệ lỗi, mức đầy. Khác với làng: "còn trả lời" chưa có nghĩa là phục vụ tốt, và máy chỉ kể những gì đã cài cho nó ghi.

  Theo mình, không đo thì chỉ đoán, mà làng càng đông, đoán sai càng đắt.

  Tập 29/30 "Chuyện làng Đình Sinh". Số dân, đò hỏng mái chèo và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Đêm kho lương cháy.

  Nguồn: OpenTelemetry Docs, Observability primer https://opentelemetry.io/docs/concepts/observability-primer/ · OpenTelemetry Docs, Signals https://opentelemetry.io/docs/concepts/signals/ · Google SRE Book ch. 6 (hạng B, cho bốn tín hiệu vàng) https://sre.google/sre-book/monitoring-distributed-systems/

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #observability #monitoring #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #observability #monitoring #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Khi dịch vụ của bạn chậm mà mọi thứ "vẫn xanh", bạn lần ra chỗ nghẽn bằng gì trước: metrics, logs hay traces? Và bạn báo động theo triệu chứng người dùng thấy, hay theo từng máy quá tải?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: OpenTelemetry Docs, Observability primer https://opentelemetry.io/docs/concepts/observability-primer/ (S1, hạng A); Signals https://opentelemetry.io/docs/concepts/signals/ (S2, hạng A); Traces https://opentelemetry.io/docs/concepts/signals/traces/ (S3, hạng A); Microsoft Azure Architecture Center, Health Endpoint Monitoring pattern https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring (S5, hạng A); Google SRE Book ch. 6, Monitoring Distributed Systems https://sre.google/sre-book/monitoring-distributed-systems/ (S4, hạng B). Số người, số trạm, số thư và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung. Khi trả lời, không gọi "ba trụ cột" và không nói "chỉ cần đo bốn thứ"; bốn tín hiệu vàng là mức tối thiểu cho hệ thống phục vụ người dùng, theo S4.)

## Gợi ý tập tiếp theo
- **Tập 30 (tập cuối mùa 1)** — "Đêm kho lương cháy" (kiểm khớp `series/dinh-sinh/outline.md` hàng 30: tên tập đúng; khái niệm backup & disaster recovery; khớp teaser trong video "TẬP SAU / Đêm kho lương cháy" và nhịp 13 "Nhưng rồi… đêm ấy, kho lương cháy"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung (không nêu backup, RPO, RTO, đình, bản chép sổ).

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Riêng "Trong hệ thống" (nhịp 7, ngay sau mõ) lạc là major: phải tạo lại nhịp 7.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (nhịp 7-11, 36.6-72.1s); lật mặt sau ≈36.4s và lật về ≈72.1s; safe zone phụ đề (y ~1306-1464); plaque nhịp 5 (4 dòng).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO; QA gợi ý một lần dựng lại nhỏ cho #1, #2, #3, và #4, #5 nếu tiện):
   - **#1 (nhịp 8, 43.0-49.2s):** nhịp 8 thưa, nửa dưới trống lâu: 43.0-45.1 chỉ có plaque + service nhỏ ở mép trái + hai mũi tên ra, chưa có nhãn (`metrics` hiện 45.12); vùng y 1040-1290 trống tới 49.25 (log, cuốn sổ). Tắt tiếng thấy ~2s chỉ hai mũi tên mà VO đã nói "tự phát tín hiệu… Metrics". Đề xuất: cho nhãn `metrics`/`logs` hiện sớm cùng mũi tên (~44.0s), hoặc dời/phóng to nhóm hình xuống giữa.
   - **#2 (nhịp 10, 57.25-62.4s; nhịp 11, 66.25-69.0s và 70.25-71.2s):** hình nhỏ, lệch trên; lưới 4 ô golden signals ~780x560 px, nhịp 11 vật ~130-190 px. Đọc được nhưng thưa so với khung 1920. Đề xuất: phóng ~1.3x hoặc dời xuống giữa.
   - **#3 (nhịp 7, 42.2-42.55s):** chip "hỏng ở đâu, vì sao?" chỉ hiện ~0.4s trước khi mờ cùng wash; khó đọc khi tắt tiếng (VO/phụ đề "vì sao." bù). Đề xuất: đưa chip sớm ~0.5s hoặc kéo wash chậm 0.3s.
   - **#4 (nhịp 6, 34.9-36.3s):** "đò chở được nửa" chưa hiện bằng hình: đò là khối đen phẳng, không thấy thư nằm trong đò (storyboard ghi "đò chở 2 thư (35.40)", khung chỉ thấy 3 thư ở bến và mái chèo gãy). Ý "nửa" chỉ nằm ở VO/phụ đề. Đề xuất: vẽ 2 thư sáng màu trên đò hoặc bỏ ghi chú trong storyboard.
   - **#5 (nhịp 11, 68.8-72.07s):** dấu "≠" ở thẻ `"còn trả lời" ≠ khoẻ` vẽ nhỏ, mảnh, sát chữ; trên điện thoại giống "=/khoẻ". Ký tự đúng script, nhưng khó đọc là "khác". Đề xuất: thêm khoảng trắng hai bên và phóng ~1.3x. **Caption đã diễn đạt bằng lời ("chưa có nghĩa là"), không dùng ký hiệu; đừng viết "=" thay cho "≠" ở comment.**
   - **#6 (20.8-21.4s chuyển tờ P1 sang P2; 43.0s):** khoảng 0.4-0.5s sau mỗi lần trượt/wash chỉ còn nền + một biển trạm ở trái (21.0-21.2) hoặc plaque mờ (43.0); đúng thiết kế chuyển tờ nhưng cộng vào tổng thời gian hình thưa (#1). Hook 0.0-0.3 là giấy trống.
   - **Info #7:** mỗi lần trượt chuyển tờ (0.26s; vd. 2.66-2.92, 28.92-29.18) cảnh cũ/mới tràn ra x tới ~1009 / 946, vượt đường safe zone phải trong ~0.26s; không có chữ quan trọng bị cắt. Chấp nhận như thiết kế.
   - **Info #8:** true peak -1.5 dBTP, chỉ hở 0.5 dB với ngưỡng -1 (mux đặt TP -1.2). Đạt nhưng sát; nếu nền tảng re-encode có thể chạm. Gợi ý (không bắt buộc): hạ TP đích ~-2.
   - **Info #9:** mép phải x=902 (hở 2 px so với 900) của plaque "BỐN TÍN HIỆU VÀNG" và hộp 2 cột bên phải lưới bốn ô, 57.25-65.75s; chữ nằm trong ~880.
   - **Info #10 (SRT cue 57/58):** outro (1:18.29-1:20.71) và disclaimer (1:18.29-1:22.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Storyboard còn ghi "service chưa có trong tsv" nhưng tsv đã có `service ok`.
   - Info khác: header `script.vi.md` còn ghi "~85-90s" và mốc thời gian tới 91s, trong khi VO thật 77.69s + outro (hình hết 83.0s); tài liệu lịch sử, không dùng con số 91s trong caption. Header fact-check còn "(v1)". Nhãn mono `metrics`/`logs` và chip "= số đo" cỡ ~40px (nhỏ hơn quy ước 44px), như ds25.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md` (nháp storyboard đã có chân mô tả + bật khai báo AI; file này giữ nguyên); việc này chưa được QA thực hiện, chuyển cho QA/người kiểm. Cũng kiểm mô tả có nhắc "chín nghìn rưỡi / 9.500 là minh hoạ" (đã có ở YouTube và Facebook; TikTok chỉ có chân "làng hư cấu", không nêu số).
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt chip nhịp 7, plaque nhịp 5, phụ đề 2 dòng).
8. **Phụ đề SRT:** 58 cue; xem Info #10. Cue 54 (cartouche kết) xuống dòng giữa "đông," và "đoán". Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 58.
9. **Ảnh bìa:** chọn thủ công khoảng 0.8-1.5s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S5) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
