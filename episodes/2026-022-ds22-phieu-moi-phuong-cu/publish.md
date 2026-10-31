# Publish — 2026-022-ds22-phieu-moi-phuong-cu

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.2; re-check v2 + changelog v2.2); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 5 minor, 6 mục cần người nghe tai, 6 info). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **QUAN TRỌNG: "deprecation"** nhịp 11 (≈60.9s): ASR nghe ra "Deplication" ở cả hai lần dù `pronunciation.tsv` ghi `ok`. Phải nghe ra "deprecation". **Nếu nghe lạc: major, phải tạo lại nhịp 11, không đăng.** Cùng nhịp: "đánh dấu **sắp bỏ**" (≈60.2s, ASR nghe "sắp bò"): phải nghe là "bỏ" (nghe "bò" là sai nghĩa).
- [ ] **"Đổi luật thì dễ"** nhịp 13 (≈71.3s): ASR nghe "Bộ luật". Phải nghe là "Đổi luật". **Nếu lạc: sai nghĩa câu kết, tạo lại nhịp 13, không đăng.**
- [ ] **"API contract"** nhịp 7 (≈37.5s): TTS đọc "ây-pi-ai contract" (đúng quy ước `pronunciation.tsv`); nghe có tự nhiên, nhận ra được không. **"giao ước"** nhịp 7, 8 (≈38.4s; từng bị ASR nghe "xa ước"): phải nghe là "giao ước".
- [ ] **"Trong hệ thống"** nhịp 7 (≈35.9s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5). Phải nghe ra "Trong hệ thống".
- [ ] **"backward compatibility"** nhịp 8 (≈42s): có khoảng lặng 0.28s (42.36-42.64s) giữa "backward" và "compatibility". Nghe xem ngắt có tự nhiên không; nếu nghe như hai từ rời, ghi lại để quyết định.
- [ ] **"breaking change"** nhịp 10, **"Protocol Buffers"** nhịp 12 (ASR nghe đúng, vẫn cần tai).
- [ ] **"Follow"** (outro, ≈78.5s): dấu ấn đóng ở 78.50s là xung thấp lớn nhất của video, trùng lúc "Follow" bắt đầu. Kiểm xem có át lời không.
- [ ] **Tiếng mõ đúng một lần** (35.70s, lúc lật sang mặt sau, trong khoảng nghỉ giữa nhịp 6 và 7); **nhạc không lấn lời** (QA không đo riêng được).
- [ ] Từ tiếng Việt hay bị ASR nghe nhầm, phải nghe đúng: "Làng Đình Sinh" nhịp 2 (ASR "Tặng đình sinh"), "phường rèn" nhịp 2-3 và 14 (ASR "ghen/gen"), "Cụ Bá", "Bà Hai", "ô cỡ" nhịp 3, "Khác với làng" nhịp 12, "lò than chậm" nhịp 14.
- [ ] Ngắt nhịp ở dấu "—" (nhịp 7, 9, 10, 11, 12) tự nhiên.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B6 (năm đoạn), B9 (hai chip), B10 (từng dấu ✗, vết nứt 55.40), B11 (sắp bỏ 59.86, deprecation 60.86, sunset 62.30, vòng đỏ lịch 62.55), B12 (máy 66.7, vòng đỏ 67.6).

## Thông tin chung
- File đăng: `exports/2026-022-ds22-phieu-moi-phuong-cu.vi.all.mp4` (83.333s, 2000 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.7 dBFS) · phụ đề: `captions/ds22.vi.srt` (38 cue: cue 37 outro nguyên văn, cue 38 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 22/30, "Phiếu mới, phường cũ" (Chương III; khái niệm chính: API contract; liên quan: backward compatibility, breaking change, versioning, deprecation).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 37). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds25. Nháp storyboard gồm 9 thẻ (#ChuyenLangDinhSinh #SystemDesign #API #APIVersioning #BackwardCompatibility #KienTrucPhanMem #LapTrinh #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên Microsoft/Google/Stripe chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube/pin comment. **Không nêu số hiệu phiên bản, header kèm giá trị ngày, hay ngày cụ thể.** Video chỉ có "7.000 người", "rằm tháng Chạp", "dao dài như kiếm", "v1/v2", "Mẫu 1/2" (đều minh hoạ); caption không lặp lại các con số ấy.
- **Ảnh bìa / thumbnail:** khung hook (plaque "GỬI ĐÚNG CHỖ / vẫn bị trả về" hiện từ ≈0.1s; dấu đỏ "TRẢ LẠI" đóng ở 1.62s rồi phiếu bay ngược về bà Hai). Nên chọn bìa thủ công ở khoảng **1.7-2.5s** (sau khi dấu đỏ đóng), xem trong khung UI nền tảng; agent chưa xem khung cụ thể, người đăng chọn lại bằng mắt.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Microsoft Azure Architecture Center, "API design" (microservices) (https://learn.microsoft.com/en-us/azure/architecture/microservices/design/api-design) | caption (cả 3), pin comment |
| S2 | **A** | Google API Improvement Proposals, AIP-180 "Backwards compatibility" (https://google.aip.dev/180) | caption (cả 3), pin comment |
| S5 | **A** | RFC 9745, "The Deprecation HTTP Response Header Field" (https://www.rfc-editor.org/rfc/rfc9745.html) | caption (Facebook), YouTube, pin comment |
| S6 | **A** | RFC 8594, "The Sunset HTTP Header Field" (https://www.rfc-editor.org/rfc/rfc8594.html) | YouTube, pin comment |
| S3 | **A** | Protocol Buffers, Language Guide (proto3), "Updating A Message Type" (https://protobuf.dev/programming-guides/proto3/) | YouTube, pin comment |
| S4 | B | Stripe Engineering Blog, "APIs as infrastructure: future-proofing Stripe with versioning" (2017) (https://stripe.com/blog/api-versioning) | chỉ pin comment (đọc thêm; không dùng cho khẳng định nào trong video) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**, khác các tập khác. Không chép ID từ tập khác.
- Bám nội dung đã fact-check (passed), không thêm khẳng định mới:
  - API contract: giao ước giữa một service và những bên gọi nó (S1);
  - backward compatibility: bên gọi cũ vẫn chạy khi bên kia lên bản mới (S2);
  - thêm trường mới **thường** an toàn, **miễn là** không bắt buộc và thiếu nó thì mọi việc như cũ (mặc định = như cũ) (S1, S2, S3). **Không** viết "luôn an toàn";
  - xoá trường, đổi tên, đổi nghĩa một trường là breaking change (S1, S2);
  - buộc phá vỡ thì ra phiên bản mới, giữ bản cũ chạy song song (S1); **deprecation** = đánh dấu sắp bỏ, bản cũ vẫn chạy bình thường (S5: không đổi hành vi của tài nguyên); **sunset** = ngày tắt hẳn (S6); hai khái niệm tách riêng, không gộp;
  - khác với làng: người thợ còn hỏi lại được, máy không hỏi lại; **như Protocol Buffers**, bản cũ gặp trường lạ thì bỏ qua (S3). Không khái quát cho mọi định dạng;
  - cái giá của nhiều phiên bản: phải đọc/duy trì cả hai (S1);
  - câu kết "Đổi luật thì dễ. Bắt cả làng đổi theo cùng một lúc thì không." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết rằng mọi client đều bỏ qua trường lạ, **không** nêu header kèm giá trị ngày, **không** nêu ví dụ phiên bản theo ngày của Stripe như một nội dung của video.
- 7.000 người, rằm tháng Chạp, dao dài như kiếm, bà Hai, cụ Bá, phường rèn là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Phiếu đặt hàng gửi đúng chỗ mà vẫn bị trả về: phường rèn bỏ ô "cỡ", các phường khác vẫn gửi phiếu cũ. Trong hệ thống, mẫu phiếu là API contract (giao ước giữa service và bên gọi). Thêm trường mới thường giữ được backward compatibility, miễn là không bắt buộc và thiếu nó thì mọi việc như cũ. Xoá, đổi tên hay đổi nghĩa trường là breaking change. Buộc phải đổi thì ra phiên bản mới, chạy song song, đánh dấu deprecation (sắp bỏ, vẫn chạy) và báo trước ngày tắt hẳn. Theo mình, đổi luật thì dễ, bắt cả làng đổi theo cùng một lúc thì không. Nguồn: Microsoft Azure Architecture Center (API design); Google AIP-180.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #api #apiversioning #backwardcompatibility #backend
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #api #apiversioning #backwardcompatibility #backend
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈62 ký tự, dưới 100): `Phiếu mới, phường cũ — đổi API mà không làm hỏng ai`
  - Có nhãn series nếu muốn: `Đổi API mà không làm hỏng ai? Phiếu mới, phường cũ (Đình Sinh #22)` (≈66 ký tự).
  - Lưu ý: "không làm hỏng ai" là mục tiêu video trình bày cách làm (thêm thì được, xoá/đổi thì phải qua phiên bản mới), không hứa tuyệt đối; mô tả bên dưới nêu rõ điều kiện.
- Mô tả:
  ```
  Ở làng Đình Sinh, phường rèn thấy ô "cỡ" trên phiếu đặt hàng mơ hồ nên bỏ đi, thay bằng "dài" và "rộng". Các phường khác vẫn gửi phiếu cũ: bị trả lại, hoặc bị rèn sai. Cụ Bá ra lệ: chỉ thêm ô mới (bỏ trống thì làm như cũ), không xoá, không đổi nghĩa ô cũ. Đổi lớn thì in mẫu hai, nhận cả hai mẫu ít lâu, đóng dấu "sắp bỏ" lên mẫu cũ và treo bảng báo ngày thôi nhận. Cái giá: phải đọc cả hai mẫu.

  Trong hệ thống, mẫu phiếu ấy là API contract: giao ước giữa một service và những bên gọi nó. Giữ được giao ước thì gọi là backward compatibility: bên gọi cũ vẫn chạy khi bên kia lên bản mới. Thêm trường mới thường an toàn, miễn là trường đó không bắt buộc và thiếu nó thì mọi việc như cũ. Xoá trường, đổi tên hay đổi nghĩa một trường là breaking change, làm hỏng bên gọi cũ. Buộc phải phá vỡ thì ra phiên bản mới, giữ bản cũ chạy song song, đánh dấu sắp bỏ (deprecation, bản cũ vẫn chạy) và báo trước ngày tắt hẳn (sunset). Khác với làng: người đọc phiếu lạ còn biết hỏi lại, còn máy thì không; như Protocol Buffers, bản cũ gặp trường lạ thì bỏ qua.

  Theo mình, đổi luật thì dễ, bắt cả làng đổi theo cùng một lúc thì không.

  Lưu ý: số dân (bảy nghìn người), "rằm tháng Chạp", "dao dài như kiếm" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn thiết kế API cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: Microsoft Azure Architecture Center, API design: https://learn.microsoft.com/en-us/azure/architecture/microservices/design/api-design
  - S2: Google API Improvement Proposals, AIP-180 Backwards compatibility: https://google.aip.dev/180
  - S3: Protocol Buffers, Language Guide (proto3): https://protobuf.dev/programming-guides/proto3/
  - S5: RFC 9745, The Deprecation HTTP Response Header Field: https://www.rfc-editor.org/rfc/rfc9745.html
  - S6: RFC 8594, The Sunset HTTP Header Field: https://www.rfc-editor.org/rfc/rfc8594.html

  Chuyện làng Đình Sinh, tập 22/30. Tập sau: Một lò than tắt, cả làng đứng chờ.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #api #apiversioning #backwardcompatibility #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #api #apiversioning #backwardcompatibility #Shorts
- Phụ đề: tải `captions/ds22.vi.srt` (phụ đề cháy đã có). Cue 37 (outro) và cue 38 (disclaimer) cùng bắt đầu 1:18.50, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 38 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Phiếu đặt hàng gửi đúng chỗ mà vẫn bị trả về. Phường rèn bỏ ô "cỡ", thay bằng "dài" và "rộng"; các phường khác vẫn gửi phiếu cũ, bị trả lại hoặc rèn sai. Cụ Bá ra lệ: chỉ thêm ô mới, không xoá, không đổi nghĩa ô cũ; đổi lớn thì nhận cả hai mẫu ít lâu, đóng dấu "sắp bỏ" lên mẫu cũ, báo ngày thôi nhận. Cái giá: phải đọc cả hai mẫu.

  Trong hệ thống, mẫu phiếu là API contract: giao ước giữa một service và những bên gọi nó. Giữ được giao ước gọi là backward compatibility: bên gọi cũ vẫn chạy khi bên kia lên bản mới. Thêm trường mới thường an toàn, miễn là không bắt buộc và thiếu nó thì mọi việc như cũ. Xoá, đổi tên hay đổi nghĩa một trường là breaking change. Buộc phải đổi thì ra phiên bản mới, giữ bản cũ chạy song song, đánh dấu sắp bỏ (deprecation) và báo trước ngày tắt hẳn (sunset).

  Theo mình, đổi luật thì dễ, bắt cả làng đổi theo cùng một lúc thì không.

  Tập 22/30 "Chuyện làng Đình Sinh". Số dân, mốc ngày và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Một lò than tắt, cả làng đứng chờ.

  Nguồn: Microsoft Azure Architecture Center, API design https://learn.microsoft.com/en-us/azure/architecture/microservices/design/api-design · Google AIP-180, Backwards compatibility https://google.aip.dev/180 · RFC 9745, Deprecation header https://www.rfc-editor.org/rfc/rfc9745.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #api #apiversioning #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #api #apiversioning #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> API hay dịch vụ bạn đang làm đã từng phải đổi mà bên gọi cũ vẫn đang dùng chưa? Bạn xử lý bằng cách chỉ thêm trường mới, ra phiên bản mới chạy song song, hay cách khác? Và báo trước ngày tắt bản cũ bằng cách nào?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, API design https://learn.microsoft.com/en-us/azure/architecture/microservices/design/api-design (S1, hạng A); Google AIP-180, Backwards compatibility https://google.aip.dev/180 (S2, hạng A); Protocol Buffers, Language Guide (proto3) https://protobuf.dev/programming-guides/proto3/ (S3, hạng A); RFC 9745, Deprecation header https://www.rfc-editor.org/rfc/rfc9745.html (S5, hạng A); RFC 8594, Sunset header https://www.rfc-editor.org/rfc/rfc8594.html (S6, hạng A); Stripe Engineering Blog, "APIs as infrastructure: future-proofing Stripe with versioning" https://stripe.com/blog/api-versioning (S4, hạng B, đọc thêm). Số người, mốc ngày và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung. Khi trả lời, nhớ "thêm trường thường an toàn" luôn kèm điều kiện không bắt buộc và mặc định = như cũ; S3 còn cảnh báo thay đổi an toàn ở mức dữ liệu truyền vẫn có thể ảnh hưởng code ứng dụng ở một số ngôn ngữ.)

## Gợi ý tập tiếp theo
- **Tập 23** — "Một lò than tắt, cả làng đứng chờ" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 23: tên tập đúng nguyên văn; khái niệm cascading failure, circuit breaker; khớp teaser trong video "TẬP SAU / Một lò than tắt, cả làng đứng chờ" và nhịp 14 "lò than chậm, phường rèn ngồi chờ, kéo theo cả làng"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Riêng "deprecation" nhịp 11 và "Đổi luật" nhịp 13: nghe lạc là phải tạo lại nhịp tương ứng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, 35.9-70.8s); lật mặt sau ≈35.5-36.0s và lật về ≈70.7-71.2s; safe zone phụ đề.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu một lần dựng lại nhỏ, không cần tạo lại VO; QA gợi ý sửa #1, #2, #3 cùng #5 trong một lần dựng):
   - **#1 (B7-B8, 37.1-46.1s):** biên phải của ô Client (B7, 37.6-40.6s) và viền plaque `backward compatibility` (B8, 41.1-46.1s) đo **902-903px**, vượt mức x <= 900 khoảng 3px (chữ bên trong <= ~880); không ảnh hưởng đọc. Đề xuất: thu cột Client/plaque vào ~8px nếu dựng lại.
   - **#2 (B8 41.5-46.2s, B9 ~50.7s, B11 56.5-62s):** "đèn xanh" là đĩa teal có tia ngắn, **giống mặt trời** hơn đèn "chạy bình thường"; nghĩa chủ yếu nhờ chip bên cạnh, riêng B9 (~50.7s) đèn đứng một mình cạnh service. Đề xuất: đổi thành đèn rõ hoặc thêm ✓ cạnh đèn.
   - **#3 (B13 71.1-74.3s):** hàng mái nhà trên mặt trước có **6** mái trong khi nhịp 4 (VO "năm xóm") là **5**; VO nhịp 13 không nêu số nên không sai, nhưng người xem có thể đếm lệch. Đề xuất: giữ 5 mái hoặc bỏ hàng mái ở B13. Caption không nêu số xóm/mái.
   - **#4 (SRT cue 37-38, cue 34):** cue outro (1:18.50-1:20.92) và disclaimer (1:18.50-1:23.27) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời (nếu lỗi thì bỏ cue 38). Cue 34 (câu kết) có xuống dòng trong cue; cue ngắn 0.87-1.02s ở 4 chỗ do bám nhịp VO.
   - **#5 (B12 63.5-66.4s, B11 56.5-60.9s):** B12 ô bên phải (phần "máy") **trống ~2.9s** (đến ~66.4s máy mới hiện) trong khi ô trái đã có thợ + phiếu; tắt tiếng thấy một ô rỗng. B11: hai ô lò chiếm y 520-980, phần y 1000-1300 là **dải trắng** đến khi chip `deprecation` hiện (60.86s). Đề xuất: cho máy vào sớm ~1s, đưa chip lên sớm hơn.
   - **Info:** `fact-check.md` đầu file còn ghi "Script đã kiểm: script.vi.md (v1)" (kết luận thực nằm ở mục Re-check v2 + changelog v2.2; v2.1/v2.2 chỉ đổi từ vựng cố định, không đổi khẳng định kỹ thuật). Tài liệu nội bộ, không ảnh hưởng nội dung đăng; nên cập nhật dòng đầu cho nhất quán.
   - Info khác của qa.md (A-F): "service mới" chỉ là mũi tên nhỏ cạnh lò (nghĩa dựa vào chip); B9 ~1.2s đầu plaque "thường an toàn" hiện trước chip điều kiện (VO nói điều kiện cùng lúc; **caption luôn kèm điều kiện, không rút gọn thành "luôn an toàn"**); vết nứt B10 mảnh (~60px); người dân vào từ mép phải ở B13 (x > 900, chuyển động, không chữ).
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md` (dòng TTS, dòng "làng hư cấu"); việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt biên phải B7-B8, minor #1).
8. **Phụ đề SRT:** 38 cue; xem minor #4. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 38.
9. **Ảnh bìa:** chọn thủ công khoảng 1.7-2.5s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S6) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
