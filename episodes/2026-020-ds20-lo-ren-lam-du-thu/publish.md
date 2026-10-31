# Publish — 2026-020-ds20-lo-ren-lam-du-thu

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed`; `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 5 minor, 5 mục cần người nghe tai). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"coupling"** nhịp 9 (≈47.0s): nghe ra "cấp-linh"/"cúp-linh" nhận ra được không? (ASR nghe ra "cặp linh"; pronunciation.tsv ghi `ok` nhưng bản mix này nghe lệch). Đây là thuật ngữ then chốt của nhịp. Nếu lạc: major, tạo lại nhịp 9.
- [ ] **"modular monolith"** nhịp 11 (≈57.2s): ASR "modulo monolith"; nghe ra đúng "mo-đu-lờ mô-nô-lít" không? Nếu lạc: tạo lại nhịp 11.
- [ ] **"scale"** nhịp 12 (≈65s): ASR nghe đúng nhưng cần tai xác nhận (`scale` đứng riêng chưa có trong pronunciation.tsv; qa.md info D). Kèm **"deploy" / "build"** nhịp 10 (≈51-56s).
- [ ] **"Trong hệ thống"** nhịp 7 (≈32.5s, ngay sau tiếng mõ/lật): ASR nghe ra "Không hệ thống". Đây là câu dẫn cố định của series (bible §5); nghe ra "Trong" rõ không?
- [ ] **"Đổi một phần nhỏ"** nhịp 10 (≈51s): ASR nghe ra "Lùi một phần nhỏ". Nghe nhầm "lùi" thì sai nghĩa; phải nghe ra "Đổi".
- [ ] Các chỗ ASR nhiễu, cần tai: **"Làng Đình Sinh"** nhịp 2 (ASR "thằng Đình Sinh"); **"Làm chung một lò"** nhịp 14 (≈72.5s, ASR "Tám chung một lò", là câu kết).
- [ ] Ngắt nhịp ở dấu "—" (nhịp 6, 7, 9) tự nhiên; nhạc không lấn lời; **đúng một tiếng mõ** ở 32.26s; "Follow" ≈79.4s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B6 (năm đoạn), B8 (ba chip + Fowler), B9 (A/B), B10 (deploy/nhân khối), B11 (ba chip), B12 (tách).

## Thông tin chung
- File đăng: `exports/2026-020-ds20-lo-ren-lam-du-thu.vi.all.mp4` (84.333s, 2024 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.7 dBFS) · phụ đề: `captions/ds20.vi.srt` (37 cue: cue 36 outro nguyên văn, cue 37 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 20/30, "Lò rèn làm đủ thứ" (mở Chương III; khái niệm chính: monolith; liên quan: coupling, modular monolith, independent deploy/scale).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 36). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds05-ds19. Nháp storyboard gồm 8 thẻ (#ChuyenLangDinhSinh #SystemDesign #Monolith #ModularMonolith #KienTrucPhanMem #LapTrinh #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên Shopify chỉ xuất hiện trong tiêu đề nguồn S2 ở dòng "Nguồn" của YouTube/pin comment. Không nêu số liệu kỹ thuật; video chỉ có "6.000 người" (minh hoạ) và "vẫn 1 lần triển khai".
- **Ảnh bìa / thumbnail:** khung đầu (plaque "MỘT MẺ HỎNG / cả lò tắt", hiện từ ≈0.4s; khung 0.05s chỉ có nét đen trên giấy, chưa có chữ). Nên chọn bìa thủ công ở khoảng **1.0-2.0s** (bác Thiết ngồi khoanh tay cạnh lò nguội bốc hơi, nồi nứt, dao/cuốc/bản lề dở dang). Xem bìa trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S5 | **A** | Microsoft Azure Architecture Center, "Microservices architecture style" (https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices) | caption (cả 3), pin comment |
| S1 | B | James Lewis & Martin Fowler, "Microservices" (2014-03-25) (https://martinfowler.com/articles/microservices.html) | caption (YouTube, Facebook), pin comment |
| S4 | B | Martin Fowler, bliki "MicroservicePremium" (2015-05-13) (https://martinfowler.com/bliki/MicroservicePremium.html) | YouTube, pin comment (nguồn của câu quan điểm Fowler) |
| S2 | B | Shopify Engineering, "Deconstructing the Monolith: Designing Software that Maximizes Developer Productivity" (https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity) | YouTube, pin comment |
| S3 | B | Martin Fowler, bliki "MonolithFirst" (2015-06-03) (https://martinfowler.com/bliki/MonolithFirst.html) | YouTube, pin comment |

- Chỉ **S5** là hạng A; các nguồn còn lại hạng B (kỹ thuật tư nhân/blog uy tín). Caption dẫn S5 và S1 cho ý kỹ thuật; quan điểm Fowler dẫn S4 và luôn ghi rõ là quan điểm của ông.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - monolith: mọi chức năng chung một khối, triển khai cùng nhau (S1, S5);
  - lợi ích của monolith: một repo, một pipeline, gọi nhau trực tiếp, không qua mạng (S2);
  - coupling: các phần dính chặt, sửa một chỗ vỡ chỗ không liên quan (S2);
  - đổi một phần nhỏ phải build và deploy lại cả khối; muốn thêm sức cho một phần phải nhân cả khối (S1). Không khẳng định "một lỗi luôn làm sập cả monolith";
  - modular monolith: vẫn **một** lần triển khai, ranh giới giữ nghiêm, mỗi phần có cửa (public API) riêng (S2). **Không** nói modular monolith cho deploy/scale độc lập; chỉ phần tách hẳn mới độc lập (S3, S5);
  - ranh giới trong code là "vách vô hình", cần công cụ/kỷ luật để giữ (S2);
  - **Quan điểm của Martin Fowler (2015, S4): "phần lớn hệ thống nên được xây như một monolith". Đây là quan điểm của ông, gán đúng người và năm; không viết thành sự thật chung hay lời khuyên của kênh.** Không viết "monolith luôn tốt hơn" hay "microservices luôn tốt hơn";
  - câu kết "Làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò." là `OPINION` (câu kết series, đúng về kỹ thuật).
- Sáu nghìn người, bác Thiết, bà Hai, "một mẻ hỏng", các gian của xưởng là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Lò bác Thiết làm đủ thứ: lúc đầu nhanh, lớn lên thì một mẻ hỏng làm tắt cả lò. Trong hệ thống, đó là monolith: không xấu, nhưng khi các phần dính chặt (coupling) thì sửa một chỗ phải build và deploy lại cả khối. Giữ ranh giới rõ bên trong (modular monolith), chỉ tách phần nào có lý do riêng. Quan điểm của Martin Fowler (2015): phần lớn hệ thống nên bắt đầu là một monolith. Nguồn: Microsoft Azure Architecture Center; Lewis & Fowler, "Microservices".

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #monolith #modularmonolith #backend #kythuat
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #monolith #modularmonolith #backend #kythuat
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈45 ký tự, dưới 100): `Lò rèn làm đủ thứ — monolith có xấu không?`
  - Có nhãn series nếu muốn: `Monolith có xấu không? Lò rèn làm đủ thứ (Đình Sinh #20)` (≈58 ký tự).
- Mô tả:
  ```
  Lò bác Thiết làm dao, cuốc, nồi, bản lề cùng một chỗ. Làng có sáu nghìn người; lúc đầu chung một lò là nhanh nhất. Làng lớn dần, muốn thêm lửa cho nồi thì phải nhóm to cả lò, sửa khuôn bản lề thì mẻ dao hỏng, một mẻ nồi hỏng thì phải tắt cả lò. Bác chia xưởng thành các gian có vách và cửa, nhưng vẫn chung một xưởng, chung một lò; chỉ gian nồi cần lửa riêng mới dựng lò riêng. Cái giá: tốn công giữ vách.

  Trong hệ thống, cái lò ấy gọi là monolith: mọi chức năng chung một khối, triển khai cùng nhau. Monolith không xấu: một chỗ code, một đường triển khai, gọi nhau trực tiếp, không qua mạng. Cái khó đến khi nó lớn và các phần dính chặt (coupling): sửa một chỗ, vỡ chỗ không liên quan; đổi một phần nhỏ cũng phải build và deploy lại cả khối; cần thêm sức cho một phần thì phải nhân cả khối lên. Cách bác Thiết làm là modular monolith: vẫn triển khai một khối, nhưng ranh giới giữa các phần được giữ nghiêm, mỗi phần có cửa riêng (public API). Phần nào thật sự cần triển khai hay scale riêng thì mới tách ra. Khác với làng: ranh giới trong code là vách vô hình, không tự đứng vững nếu thiếu cách kiểm tra.

  Quan điểm của Martin Fowler (bliki, 2015): phần lớn hệ thống nên được xây như một monolith. Đây là quan điểm của ông, không phải quy tắc chung cho mọi hệ thống.

  Theo mình, làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò.

  Lưu ý: số dân (sáu nghìn người), bác Thiết, bà Hai và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không phải hướng dẫn chọn kiến trúc cho hệ thống của bạn.

  Nguồn tham khảo:
  - S5: Microsoft Azure Architecture Center, Microservices architecture style: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices
  - S1: Lewis & Fowler, "Microservices" (2014): https://martinfowler.com/articles/microservices.html
  - S2: Shopify Engineering, "Deconstructing the Monolith": https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity
  - S4: Martin Fowler, MicroservicePremium (2015): https://martinfowler.com/bliki/MicroservicePremium.html
  - S3: Martin Fowler, MonolithFirst (2015): https://martinfowler.com/bliki/MonolithFirst.html

  Chuyện làng Đình Sinh, tập 20/30. Tập sau: Bảy phường cho một cái đinh.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #monolith #modularmonolith #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #monolith #modularmonolith #backend #Shorts
- Phụ đề: tải `captions/ds20.vi.srt` (phụ đề cháy đã có). Cue 36 (outro) và cue 37 (disclaimer) cùng bắt đầu 1:19.44, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 37 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Lò bác Thiết làm dao, cuốc, nồi, bản lề cùng một chỗ: lúc đầu nhanh nhất, lớn lên thì muốn thêm lửa cho nồi phải nhóm to cả lò, một mẻ hỏng làm tắt cả lò. Bác chia xưởng thành các gian có vách và cửa, nhưng vẫn chung một lò; chỉ gian nồi cần lửa riêng mới dựng lò riêng.

  Trong hệ thống, đó là monolith: mọi chức năng chung một khối, triển khai cùng nhau. Không xấu, nhưng khi các phần dính chặt (coupling) thì đổi một phần nhỏ cũng phải build và deploy lại cả khối, cần thêm sức cho một phần thì phải nhân cả khối. Modular monolith vẫn triển khai một khối, nhưng giữ ranh giới rõ giữa các phần; phần nào thật sự cần triển khai hay scale riêng mới tách ra. Ranh giới trong code là vách vô hình, cần cách kiểm tra để giữ.

  Quan điểm của Martin Fowler (2015): phần lớn hệ thống nên được xây như một monolith. Đây là quan điểm của ông, không phải quy tắc chung.

  Theo mình, làm chung một lò không có lỗi. Lỗi là khi một mẻ hỏng làm tắt cả lò.

  Tập 20/30 "Chuyện làng Đình Sinh". Số dân (sáu nghìn người) và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Bảy phường cho một cái đinh.

  Nguồn: Microsoft Azure Architecture Center, Microservices architecture style https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices · Lewis & Fowler, "Microservices" https://martinfowler.com/articles/microservices.html · Martin Fowler, MicroservicePremium https://martinfowler.com/bliki/MicroservicePremium.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #monolith #modularmonolith #backend
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #monolith #modularmonolith #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm là một khối hay đã tách ra? Chỗ nào trong đó bạn thấy "một mẻ hỏng làm tắt cả lò", và bạn giữ ranh giới giữa các phần bằng cách nào?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Microsoft Azure Architecture Center, Microservices architecture style https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices (S5, hạng A); Lewis & Fowler, "Microservices" https://martinfowler.com/articles/microservices.html (S1, hạng B); Shopify Engineering, "Deconstructing the Monolith" https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity (S2, hạng B); Martin Fowler, MicroservicePremium https://martinfowler.com/bliki/MicroservicePremium.html (S4, hạng B; quan điểm của Fowler, 2015) và MonolithFirst https://martinfowler.com/bliki/MonolithFirst.html (S3, hạng B). Số người và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 21** — "Bảy phường cho một cái đinh" (khớp `series/dinh-sinh/outline.md` dòng tập 21, khái niệm microservices trade-off; khớp teaser trong video "TẬP SAU / Bảy phường cho một cái đinh"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B13, 32.44-72.32s) chữ/chip có mép phải tới x ≈ 900, kiểm tra nút like/share có che không; lật mặt sau ≈32.3s và lật về ≈72.5s; safe zone phụ đề/cartouche (hở giữa chip và phụ đề chỉ ≈36px ở B8 và B12).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #1 (33.0-35.0s, B7): ≈2s đầu mặt sau chỉ có tiêu đề MONOLITH và khung trống; bốn biểu tượng hiện ≈35.2-36.5s.
   - #2 (B7, B9, B10, B13): mặt sau thưa, khoảng trống tới ≈482px (y 824-1306) ở B9, B10.
   - #3 (66.6-67.0s, B12): hộp riêng của gian nồi chỉ hiện ≈0.2s và đè lên chip `independent deploy / independent scale`.
   - #5 (77.2-78.4s, teaser): (a) hàng mái nhà phía trên tăng lên **9 mái** trong khi biển phường là **7** và plaque nói "Bảy" (có thể bị đọc thành 9 phường); (b) biển thứ 7 (kìm) vẽ giống chữ **"X"**, đọc như dấu đóng/xoá hơn là cái kìm.
   - #6 (SRT cue 36/37 chồng thời gian: outro 1:19.44-1:21.86 và disclaimer 1:19.44-1:24.27; cue 34 có xuống dòng trong cue).
   - Info D: `scale` đứng riêng chưa có trong `series/dinh-sinh/pronunciation.tsv`; nên bổ sung dòng sau khi nghe tai.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 37 cue. Cue 36 (outro) và cue 37 (disclaimer) cùng bắt đầu 1:19.44 nên chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 37.
9. **Ảnh bìa:** chọn thủ công khoảng 1.0-2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S5) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment. Giữ nguyên cách gán quan điểm Fowler (tên người + năm) ở mọi chỗ còn lại.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
