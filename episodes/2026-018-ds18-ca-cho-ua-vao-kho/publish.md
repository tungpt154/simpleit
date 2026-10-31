# Publish — 2026-018-ds18-ca-cho-ua-vao-kho

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed`; `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 6 minor, 5 mục cần người nghe tai). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"cache stampede"** nhịp 7 (≈38-39s, ngay sau tiếng mõ 36.66s): nghe ra "cát-stam-pít" không? (ASR "castanpite"; pronunciation.tsv ghi `ok` nhưng bản mix này nghe lệch). Nếu lạc: major, tạo lại nhịp 7.
- [ ] **"TTL jitter"** nhịp 11 (≈60s): nghe ra "ti-ti-eo ji-tờ" không? (ASR "tê tê lời trí tở"). Nếu lạc: major, tạo lại nhịp 11.
- [ ] Thuật ngữ khó, ASR nghe đúng nhưng cần tai xác nhận độ rõ: **"thundering herd"** (≈39.5s), **"request coalescing"** nhịp 9 (≈47-49s), **"refresh-ahead"** nhịp 10 (≈56s).
- [ ] Các chỗ ASR nhiễu, cần tai: **"giờ Thìn"** nhịp 2 và 4 (dấu huyền, không phải "thỉn"); **"Làng Đình Sinh"** nhịp 2; **"Cụ Bá ra ba lệ"** nhịp 6 (24.94-25.8s, ASR bỏ câu); **"việc gom"** nhịp 12 (nghĩa quan trọng, ASR "việc con"); **"mười bao gạo"** nhịp 14 (ASR "với bao gạo"; con số này nối sang tập 19).
- [ ] Ngắt nhịp ở các dấu "—", "..." và dấu hai chấm (nhịp 4, 6, 7, 9, 10, 11, 12); nhạc không lấn lời; **đúng một tiếng mõ** ở 36.66s; "Follow" ≈78.2s đúng câu outro.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (ba lệ), B8 (expire -> miss), B9 (phễu), B11 (jitter).

## Thông tin chung
- File đăng: `exports/2026-018-ds18-ca-cho-ua-vao-kho.vi.all.mp4` (83.000s, 1992 frame, 1080x1920, **24 fps**, -14.1 LUFS, true peak -1.7 dBFS) · phụ đề: `captions/ds18.vi.srt` (51 cue: cue 50 outro nguyên văn, cue 51 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 18/30, "Bảng vừa xoá, cả chợ ùa vào kho" (khái niệm chính: cache stampede / thundering herd; liên quan: request coalescing, refresh-ahead, TTL jitter, cache là lớp che chắn cho nguồn).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 50). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu. Nháp storyboard là `#cache #systemdesign #backend #kythuat #lamphanmem`; đã thêm `#chuyenlangdinhsinh` (nhãn series, như ds05-ds17). Người đăng có thể bỏ bớt.
- Không nêu con số kỹ thuật (giá trị TTL, số request, mức giảm tải): video cố ý không có. Không nêu tên sản phẩm/thư viện (không dùng "single-flight"). Tên tài liệu/nhà xuất bản nguồn chỉ xuất hiện ở dòng "Nguồn".
- **Ảnh bìa / thumbnail:** khung 0.0-0.3s đã có plaque "BẢNG VỪA XOÁ / cả chợ ùa vào kho" và hình. Nên chọn bìa thủ công ở khoảng **1.5-2.0s** (storyboard: 5 người chạy về kho trong 1.25-2.1s, chú Tào ở cửa kho, bảng đã trắng). Xem bìa trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Vattani, Chierichetti, Lowenstein, "Optimal Probabilistic Cache Stampede Prevention", PVLDB 8(8), 2015 (https://www.vldb.org/pvldb/vol8/p886-vattani.pdf) | caption (cả 3), pin comment |
| S4 | **A** | Oracle Coherence 14.1.1, "Caching Data Sources: Refresh-Ahead Caching" (https://docs.oracle.com/en/middleware/standalone/coherence/14.1.1.0/develop-applications/caching-data-sources.html) | caption (YouTube, Facebook), pin comment |
| S2 | B | AWS Builders' Library, "Caching challenges and strategies" (https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies) | YouTube, pin comment |
| S3 | B | AWS, "Caching Best Practices" (https://aws.amazon.com/caching/best-practices/) | YouTube, pin comment |

- Lưu ý số thứ tự: **S1 = bài PVLDB, S2 = AWS Builders' Library, S3 = AWS Caching Best Practices, S4 = Oracle Coherence** (khác ds17). Caption dẫn S1, S4 (hạng A); S2, S3 (hạng B) chỉ ở YouTube/pin comment.
- Người đăng mở lại link trước khi dán (S2 từng chuyển hướng từ aws.amazon.com/builders-library; kiểm tra link còn mở được).
- Bám nội dung đã fact-check (passed, re-check, changelog 2026-10-29), không thêm khẳng định mới:
  - cache stampede / thundering herd: một mục được đọc nhiều hết hạn, nhiều yêu cầu cùng miss và cùng đi lấy lại từ nguồn (S1, S2, S3);
  - nguồn chậm đi thì yêu cầu lại dồn thêm (S1);
  - request coalescing: cùng một câu hỏi, chỉ một yêu cầu đi lấy, các yêu cầu khác chờ kết quả đó (S2);
  - refresh-ahead: làm mới trước khi hết hạn (S4; S1, S2 cùng ý);
  - TTL jitter: cộng thêm một chút ngẫu nhiên vào thời hạn để **các mục** không hết hạn cùng lúc (S3). Không hứa chữa khoá đơn lẻ quá nóng, không hứa loại bỏ hoàn toàn stampede;
  - "yêu cầu trong máy không tự xếp hàng, việc gom phải được viết sẵn vào hệ thống" (S2);
  - câu kết "Cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho." là `OPINION` (câu kết series, đúng về kỹ thuật theo S2).
- Năm nghìn người, hai trăm người, năm xóm, giờ Thìn, cụ Bá, chú Tào, ba lệ của làng là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.

## TikTok
- **vi** — Caption:
  ```
  Tấm bảng vừa xoá, cả chợ ùa vào kho. Trong hệ thống, một mục cache được đọc nhiều vừa hết hạn có thể kéo cả đám đông yêu cầu về nguồn cùng lúc: đó là cache stampede (thundering herd). Ba cách giảm: gom yêu cầu giống nhau (request coalescing), làm mới trước khi hết hạn (refresh-ahead), cho các mục hết hạn lệch giờ (TTL jitter). Nguồn: Vattani và cộng sự, PVLDB 2015; Oracle Coherence, Refresh-Ahead Caching.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #systemdesign #backend #kythuat #lamphanmem
  ```
  Hashtag (6): #chuyenlangdinhsinh #cache #systemdesign #backend #kythuat #lamphanmem
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈50 ký tự, dưới 100): `Bảng vừa xoá, cả chợ ùa vào kho — cache stampede`
  - Có nhãn series nếu muốn: `Cache stampede là gì? Bảng vừa xoá, cả chợ ùa vào kho (Đình Sinh #18)` (≈68 ký tự).
- Mô tả:
  ```
  Tấm bảng vừa xoá, cả chợ ùa vào kho. Làng Đình Sinh có năm nghìn người, xóm nào cũng có bảng giá riêng; giờ Thìn, mọi bảng xoá đi rồi chép lại từ kho. Lúc chợ vắng thì không sao. Hôm chợ đông, hai trăm người không thấy giá cùng chạy vào kho hỏi đúng một câu, năm xóm lại xoá cùng một giờ: kho ngập người, gạo không xuất được. Cụ Bá ra ba lệ: chỉ một người đi hỏi, ai cũng đợi người ấy; chép giá mới lên trước rồi mới xoá giá cũ; mỗi xóm xoá lệch nhau một lúc. Cái giá: phải có người canh bảng, và có lúc phải đứng đợi.

  Trong hệ thống, chuyện này gọi là cache stampede, hay thundering herd: một mục được đọc nhiều vừa hết hạn, rất nhiều yêu cầu cùng miss và cùng đi hỏi nguồn; nguồn chậm đi thì yêu cầu lại dồn thêm. Ba cách giảm: (1) request coalescing: cùng một câu hỏi, chỉ một yêu cầu đi lấy, các yêu cầu khác chờ kết quả đó; (2) refresh-ahead: làm mới trước khi hết hạn; (3) TTL jitter: cộng thêm một chút ngẫu nhiên vào thời hạn để các mục không hết hạn cùng lúc. Khác với làng: các yêu cầu trong máy không thấy nhau, nên việc gom phải được viết sẵn vào hệ thống.

  Theo mình, cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho.

  Lưu ý: số dân (năm nghìn người), "hai trăm người", năm xóm, giờ Thìn và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không đưa số liệu hay giá trị TTL cụ thể, không phải hướng dẫn chọn cách làm cho hệ thống của bạn. TTL jitter giúp nhiều mục không hết hạn cùng lúc; với một mục cực nóng thì cần thêm cách khác (gom yêu cầu, làm mới trước hạn).

  Nguồn tham khảo:
  - S1: Vattani, Chierichetti, Lowenstein, "Optimal Probabilistic Cache Stampede Prevention", PVLDB 8(8), 2015: https://www.vldb.org/pvldb/vol8/p886-vattani.pdf
  - S4: Oracle Coherence 14.1.1, Refresh-Ahead Caching: https://docs.oracle.com/en/middleware/standalone/coherence/14.1.1.0/develop-applications/caching-data-sources.html
  - S2: AWS Builders' Library, Caching challenges and strategies: https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies
  - S3: AWS, Caching Best Practices: https://aws.amazon.com/caching/best-practices/

  Chuyện làng Đình Sinh, tập 18/30. Tập sau: Mười bao gạo đi nửa đường.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #systemdesign #backend #kythuat #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #cache #systemdesign #backend #kythuat #Shorts
- Phụ đề: tải `captions/ds18.vi.srt` (phụ đề cháy đã có). Cue 50 (outro) và cue 51 (disclaimer) cùng bắt đầu 78.18s, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 51 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Tấm bảng vừa xoá, cả chợ ùa vào kho. Hôm chợ đông, hai trăm người không thấy giá cùng chạy vào kho hỏi đúng một câu; năm xóm xoá bảng cùng một giờ nên kho ngập người. Cụ Bá ra ba lệ: chỉ một người đi hỏi, ai cũng đợi người ấy; chép giá mới trước rồi mới xoá giá cũ; mỗi xóm xoá lệch giờ nhau.

  Trong hệ thống, đó là cache stampede (thundering herd): một mục cache được đọc nhiều vừa hết hạn, rất nhiều yêu cầu cùng miss và cùng đi hỏi nguồn. Ba cách giảm: gom yêu cầu giống nhau (request coalescing), làm mới trước khi hết hạn (refresh-ahead), cộng thêm chút ngẫu nhiên vào thời hạn để các mục không hết hạn cùng lúc (TTL jitter). Các yêu cầu trong máy không thấy nhau, nên việc gom phải được viết sẵn vào hệ thống.

  Theo mình, cái bảng không chỉ giúp trả lời nhanh. Nó đang che chắn cho cả cái kho.

  Tập 18/30 "Chuyện làng Đình Sinh". Số dân (năm nghìn người), "hai trăm người", giờ Thìn và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Mười bao gạo đi nửa đường.

  Nguồn: Vattani, Chierichetti, Lowenstein, "Optimal Probabilistic Cache Stampede Prevention", PVLDB 2015 https://www.vldb.org/pvldb/vol8/p886-vattani.pdf · Oracle Coherence, Refresh-Ahead Caching https://docs.oracle.com/en/middleware/standalone/coherence/14.1.1.0/develop-applications/caching-data-sources.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cache #systemdesign #backend #kythuat
  ```
  Hashtag (5): #chuyenlangdinhsinh #cache #systemdesign #backend #kythuat
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm có từng bị "cả đám đông đổ về nguồn" khi một mục cache hết hạn không? Bạn xử lý bằng cách gom yêu cầu, làm mới trước hạn, hay cho hết hạn lệch giờ, hay cách khác?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Vattani, Chierichetti, Lowenstein, "Optimal Probabilistic Cache Stampede Prevention", PVLDB 2015 https://www.vldb.org/pvldb/vol8/p886-vattani.pdf (S1, hạng A); Oracle Coherence 14.1.1, Refresh-Ahead Caching https://docs.oracle.com/en/middleware/standalone/coherence/14.1.1.0/develop-applications/caching-data-sources.html (S4, hạng A); AWS Builders' Library, Caching challenges and strategies https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies (S2, hạng B); AWS, Caching Best Practices https://aws.amazon.com/caching/best-practices/ (S3, hạng B). Số người, giờ Thìn và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 19** — "Mười bao gạo đi nửa đường" (khớp `series/dinh-sinh/outline.md` dòng tập 19, khái niệm distributed transaction; khớp teaser trong video "TẬP SAU / Mười bao gạo đi nửa đường"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, 36.84-70.74s) chữ/hình lớn nhất tới x ≈ 850-890, kiểm tra nút like/share có che không; lật mặt sau ≈36.5s và lật về ≈70.7s; teaser 74.94-77.58s: sừng bò chạm x ≈ 905 (qa.md lỗi #3); safe zone phụ đề/cartouche.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #1 (24.2-24.6s, B5): biểu tượng "bao gạo gạch chéo" nhỏ, dễ đọc là ký hiệu "cấm".
   - #2 (2.5-9.1s B2, 19.9-24.6s B5): bảng xóm và mõ nhỏ (~60-90px).
   - #3 (74.9-77.6s, B14): con bò giống bọ/dê, vòng đỏ lệch khỏi đống bao.
   - #4 (62.7-65.0s, B12 đầu): ≈2.3s đầu chỉ có tiêu đề + bong bóng nhỏ + phụ đề; bố cục lệch trái.
   - #5 (`assets/LICENSES.md` dòng 1): tiêu đề ghi nhầm "2026-016-ds18-ai-cung-hoi-gia-gao"; nên sửa thành "2026-018-ds18-ca-cho-ua-vao-kho" (không ảnh hưởng video).
   - #6 (SRT cue 50-51 chồng thời gian; vài cue đọc nhanh).
   - Info: script.vi.md hai dòng lịch sử cùng ghi "v2.1"; bible §4 chưa liệt kê cụ Bá ở tập 18.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 51 cue. Cue 50 (outro) và cue 51 (disclaimer) cùng bắt đầu 78.18s nên chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 51.
9. **Ảnh bìa:** chọn thủ công khoảng 1.5-2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S4) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
