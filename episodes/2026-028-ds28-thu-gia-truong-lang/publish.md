# Publish — 2026-028-ds28-thu-gia-truong-lang

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, re-check v2 + changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 6 minor, 6 mục cần người nghe tai, 4 info). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**
> Nội dung bảo mật (SEC): chỉ mức giáo dục và phòng thủ. Caption không mô tả cách giả nét chữ, khắc dấu hay giả chữ ký; không nêu tên thuật toán, số bit, hay cấu hình cụ thể.

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"khoá bí mật" / "khoá công khai" / "mã hoá"** (nhịp 8, 11): dấu thanh đúng "khoá", "mã hoá" (không thành "khóa/mã hóa" sai giọng, không "mả hóa"). Lặp nhiều lần, nghe cả phim.
- [ ] **"Muốn giấu, phải mã hoá"** (≈62.0s, nhịp 11): ASR nghe ra "dấu". Phải nghe là **"giấu"**; nếu lạc thành "dấu" thì **sai nghĩa**, không đăng, tạo lại nhịp 11.
- [ ] **"digital signature"** (nhịp 7, ≈30s), **"integrity"** (≈48.2s), **"authenticity"** (≈50.3s): đọc rõ, kiểu Việt hoá chấp nhận được. Nếu lạc: tạo lại nhịp 7/9 (major).
- [ ] **"Trong hệ thống"** nhịp 7 (≈28.2-28.85s, **ngay sau tiếng mõ 28.02s**): câu dẫn cố định của series (bible §5).
- [ ] **"Thuật toán được thiết kế"** nhịp 10 (≈51.5s; ASR "Tổ toán"), **"bản tóm tắt"** nhịp 9 (≈45.3s; ASR "bảng tóm tắt"), "ký như thật".
- [ ] **"Làng Đình Sinh"** nhịp 2 (ASR "tàng đình sinh"; phải nghe ra "Làng"), "Khác với làng ở chỗ" nhịp 12, "Cụ Bá lệnh", "Nhưng rồi…", "Follow" (79.22s) đúng câu outro.
- [ ] **Ngắt nhịp nhịp 8 (10.2s) và nhịp 9 (8.6s)**: dấu "—" tự nhiên, không nuốt chữ; **đúng một tiếng mõ** ở 28.02s (lúc lật sang mặt sau); **nhạc không lấn lời**.
- [ ] Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (bốn câu), B8 (ba bước), B9 (bản tóm tắt / kiểm khớp / authenticity), B10, B11, B12. Xem thử trong khung UI TikTok/Reels/Shorts.

## Thông tin chung
- File đăng: `exports/2026-028-ds28-thu-gia-truong-lang.vi.all.mp4` (84.0s, 2016 frame, 1080x1920, **24 fps**, -14.1 LUFS, true peak -1.4 dBFS) · phụ đề: `captions/ds28.vi.srt` (52 cue: cue 51 outro nguyên văn, cue 52 disclaimer; xem "Việc con người làm trước khi đăng" #8).
- Tập 28/30, "Thư giả của trưởng làng" (Chương III; khái niệm chính: digital signature; liên quan: integrity, authenticity, khoá bí mật/khoá công khai, ký khác mã hoá).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 51). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds25. Nháp storyboard gồm 7 thẻ (#ChuyenLangDinhSinh #SystemDesign #ChuKySo #DigitalSignature #Security #AnNinhMang #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Nguồn là tài liệu NIST (cơ quan tiêu chuẩn), ghi theo tên tài liệu. **Không nêu số liệu kỹ thuật, tên thuật toán cụ thể, số bit, PKI/certificate** (video không nói). Video chỉ có "9.000 người", "50 bao gạo" (minh hoạ, hư cấu); caption không lặp lại các số ấy.
- **Ảnh bìa / thumbnail:** khung hook (plaque "CÙNG NÉT CHỮ / một lá là giả" hiện từ ≈0.3s, hai lá thư mở ≈0.6s, dấu hỏi giữa hai lá ≈1.8s; khung 0.04s là nét vẽ dở theo thiết kế). Nên chọn bìa thủ công ở khoảng **1.8-2.8s** (đủ plaque, hai thư, dấu hỏi), xem trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | NIST FIPS 186-5, "Digital Signature Standard (DSS)" (https://csrc.nist.gov/pubs/fips/186-5/final) | caption (cả 3), YouTube, pin comment |
| S2 | **A** | NIST CSRC Glossary, "digital signature" (https://csrc.nist.gov/glossary/term/digital_signature) | caption (cả 3), YouTube, pin comment (ký không phải mã hoá) |
| S3 | **A** | NIST SP 800-57 Part 1 Rev. 5, "Recommendation for Key Management" (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf) | caption (Facebook), YouTube, pin comment |
| S4 | **A** | NIST SP 800-175B Rev. 1, "Guideline for Using Cryptographic Standards in the Federal Government" (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-175Br1.pdf) | YouTube, pin comment |

- Cả bốn nguồn hạng A. Caption dẫn S1 (chữ ký số, khoá bí mật/công khai, thiết kế chống giả) và S2 (không bảo đảm bí mật nội dung); bản dài thêm S3, S4.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - digital signature (chữ ký số): bằng chứng gắn với nội dung thư, chỉ người giữ khoá bí mật tạo được (S1);
  - người ký có cặp khoá: khoá bí mật để ký, chỉ người ấy giữ; khoá công khai để kiểm, ai cũng có nhưng **phải chắc đó đúng là khoá của người ký, lấy từ nơi tin cậy** (S1 §3, S4);
  - chữ ký tính từ chính nội dung thư, **thường** qua một bản tóm tắt (S1);
  - kiểm khớp cho biết thư không bị sửa (integrity) và đúng người giữ khoá ấy đã ký (authenticity) (S1, S3);
  - thuật toán được **thiết kế** để không có khoá bí mật thì không tạo được chữ ký hợp lệ; **không phải tuyệt đối**: khoá lộ thì kẻ gian ký như thật (S1, S4);
  - **ký không phải mã hoá**: thư có chữ ký ai cầm cũng đọc được; muốn giấu nội dung phải mã hoá (S2, S3). **Tuyệt đối không viết chữ ký "mã hoá thư" hay "khoá lại" thư.**
  - khác với làng: con dấu in y hệt lên tờ nào cũng được, không gắn với chữ; chữ ký số gắn với nội dung, sửa một chữ là không còn khớp (S1, S4);
  - câu kết "Nét chữ thì bắt chước được. Thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết "không thể giả", "an toàn tuyệt đối", **không** nêu thuật toán/độ dài khoá, **không** hướng dẫn cách ký hay cách giả chữ ký.
- 9.000 người, 50 bao gạo, cụ Bá, chú Tào, người lạ, con dấu, mẫu dấu treo ở đình là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Dải ký hiệu, thanh băm, số hàng chữ trong thư, 3 người dùng, 3 tờ chỉ là hình minh hoạ.

## TikTok
- **vi** — Caption:
  ```
  Lá thư giả có nét chữ y hệt cụ Bá, và chú thủ kho làm theo. Nhìn chữ thì không phân biệt được. Trong hệ thống, đó là chỗ cần chữ ký số (digital signature): người ký giữ khoá bí mật để ký, ai cũng có khoá công khai để kiểm (nhưng phải lấy từ nơi tin cậy). Kiểm khớp cho biết thư không bị sửa (integrity) và đúng người giữ khoá đã ký (authenticity). Ký không phải mã hoá: thư có chữ ký ai cũng đọc được, muốn giấu nội dung phải mã hoá. Theo mình, nét chữ thì bắt chước được; thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi. Nguồn: NIST FIPS 186-5 (Digital Signature Standard); NIST CSRC Glossary (digital signature).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #chukyso #digitalsignature #anninhmang #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #chukyso #digitalsignature #anninhmang #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈62 ký tự, dưới 100): `Thư giả của trưởng làng — chữ ký số (digital signature) là gì?`
  - Có nhãn series nếu muốn: `Chữ ký số (digital signature) là gì? Thư giả của trưởng làng (Đình Sinh #28)` (≈75 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, người lạ gửi vào kho lương một lá thư "cụ Bá lệnh xuất gạo", nét chữ y hệt, và chú thủ kho làm theo. Nhìn chữ thì không ai phân biệt được. Sau đó cụ Bá giữ một con dấu riêng, mẫu dấu treo ở đình cho ai cũng đối chiếu; dấu không khớp mẫu thì không làm. Cái giá: dấu thật vẫn có thể bị khắc giả.

  Trong hệ thống, con dấu ấy là chữ ký số (digital signature). Người ký có một cặp khoá: khoá bí mật để ký, chỉ người ấy giữ; khoá công khai để kiểm, ai cũng có, nhưng phải chắc đó đúng là khoá của người ký, lấy từ nơi tin cậy. Chữ ký tính từ chính nội dung thư, thường qua một bản tóm tắt. Kiểm khớp cho biết thư không bị sửa (integrity) và đúng người giữ khoá ấy đã ký (authenticity). Thuật toán được thiết kế để không có khoá bí mật thì không tạo được chữ ký hợp lệ, nhưng không phải tuyệt đối: khoá lộ thì kẻ gian ký như thật.

  Ký không phải mã hoá. Thư có chữ ký ai cầm cũng đọc được; muốn giấu nội dung, phải mã hoá. Khác với làng: con dấu in lên tờ nào cũng y hệt, chẳng gắn gì với chữ; chữ ký số gắn với nội dung, sửa một chữ là không còn khớp.

  Theo mình, nét chữ thì bắt chước được; thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi.

  Lưu ý: số dân (chín nghìn người), số bao gạo, nhân vật và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn triển khai hay cấu hình bảo mật cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: NIST FIPS 186-5, Digital Signature Standard (DSS): https://csrc.nist.gov/pubs/fips/186-5/final
  - S2: NIST CSRC Glossary, digital signature: https://csrc.nist.gov/glossary/term/digital_signature
  - S3: NIST SP 800-57 Part 1 Rev. 5, Recommendation for Key Management: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf
  - S4: NIST SP 800-175B Rev. 1, Guideline for Using Cryptographic Standards in the Federal Government: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-175Br1.pdf

  Chuyện làng Đình Sinh, tập 28/30. Tập sau: Làng ốm mà không ai biết.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #chukyso #digitalsignature #anninhmang #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #chukyso #digitalsignature #anninhmang #Shorts
- Phụ đề: tải `captions/ds28.vi.srt` (phụ đề cháy đã có). Cue 51 (outro) và cue 52 (disclaimer) cùng bắt đầu 1:19.22, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 52 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Một lá thư giả, nét chữ y hệt cụ Bá, đủ để chú thủ kho cho gạo ra khỏi làng. Nhìn chữ thì không ai phân biệt được. Cụ Bá bèn giữ một con dấu riêng, mẫu dấu treo ở đình cho ai cũng đối chiếu. Cái giá: dấu thật vẫn có thể bị khắc giả.

  Trong hệ thống, con dấu ấy là chữ ký số (digital signature). Người ký có một cặp khoá: khoá bí mật để ký, chỉ người ấy giữ; khoá công khai để kiểm, ai cũng có, nhưng phải chắc đó đúng là khoá của người ký, lấy từ nơi tin cậy. Kiểm khớp cho biết thư không bị sửa (integrity) và đúng người giữ khoá ấy đã ký (authenticity). Thuật toán được thiết kế để không có khoá bí mật thì không tạo được chữ ký hợp lệ, nhưng không phải tuyệt đối: khoá lộ thì kẻ gian ký như thật.

  Ký không phải mã hoá: thư có chữ ký ai cầm cũng đọc được; muốn giấu nội dung, phải mã hoá. Khác với con dấu của làng, chữ ký số gắn với nội dung: sửa một chữ là không còn khớp.

  Theo mình, nét chữ thì bắt chước được; thứ cần là bằng chứng mà không giữ khoá thì không làm giả nổi.

  Tập 28/30 "Chuyện làng Đình Sinh". Số dân, số bao gạo và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Làng ốm mà không ai biết.

  Nguồn: NIST FIPS 186-5, Digital Signature Standard https://csrc.nist.gov/pubs/fips/186-5/final · NIST CSRC Glossary, digital signature https://csrc.nist.gov/glossary/term/digital_signature · NIST SP 800-57 Part 1 Rev. 5 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #chukyso #digitalsignature #anninhmang
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #chukyso #digitalsignature #anninhmang
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Ở chỗ bạn làm, thứ gì cần chắc là "đúng người gửi và chưa bị sửa" (bản phát hành, tệp cấu hình, tin nhắn giữa các dịch vụ...)? Bạn đang làm việc đó thế nào, và khoá bí mật được giữ ở đâu, ai được dùng?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: NIST FIPS 186-5, Digital Signature Standard https://csrc.nist.gov/pubs/fips/186-5/final (S1, hạng A); NIST CSRC Glossary, digital signature https://csrc.nist.gov/glossary/term/digital_signature (S2, hạng A); NIST SP 800-57 Part 1 Rev. 5 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf (S3, hạng A); NIST SP 800-175B Rev. 1 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-175Br1.pdf (S4, hạng A). Số người, số bao gạo và câu chuyện trong phim chỉ là minh hoạ.

Khi trả lời comment (quan trọng, vì hình B9 dễ gây hiểu nhầm, xem Info #8): **ký bằng khoá bí mật, kiểm bằng khoá công khai** (và khoá công khai phải lấy từ nơi tin cậy). Không trả lời "kiểm bằng khoá bí mật". Không viết "chữ ký mã hoá thư". Không nêu tên thuật toán/độ dài khoá như một khuyến nghị chung, không hướng dẫn cách giả chữ ký.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu thông tin của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 29** — "Làng ốm mà không ai biết" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 29: tên tập đúng, khái niệm observability; khớp plaque teaser trong video "TẬP SAU / Làng ốm mà không ai biết" và VO nhịp 14 "Nhưng rồi… làng đông, chuyện lạ xảy ra mà không ai biết từ đâu"). Caption chỉ nhắc đúng tên tập, không tiết lộ nội dung.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Đặc biệt "Muốn giấu, phải mã hoá": nếu nghe "dấu" thì sai nghĩa; nhịp 7/9 lạc "digital signature/integrity/authenticity" là major (tạo lại VO).
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, 28.2-70.1s); lật mặt sau ≈28.0s và lật về ≈70.1s; safe zone phụ đề (y 1306-1463); chip `private key`/`public key` (≈42px).
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO; QA gợi ý một lần dựng lại nhỏ cho #1-#4, và #6 nếu tiện):
   - **#1 (B9 42.56-44.0s):** đầu nhịp chỉ có một lá thư nhỏ + mũi tên trên nền gần trống ~1.45s (thưa nhất phim) trong khi VO đã nói "Chữ ký tính từ chính nội dung thư, thường qua một bản tóm tắt". Đề xuất: đưa thư + hộp nén + khoá vào từ 42.6s, hoặc dịch hoạt hoạ hash sớm ~0.8s.
   - **#2 (B8 32.1-33.5s):** hai khoá nằm một dải mỏng, nửa dưới trống ~1.4s; sau đó nội dung dồn trên-trái, nửa phải trống tới 36.98s. Đề xuất: đặt cặp khoá giữa khung lớn hơn, hoặc cho chip `private key` vào sớm.
   - **#3 (B10 52.0-55.4s):** ~3.4s chỉ có người + mũi tên bị chặn + hộp nét đứt, nửa dưới trống đến khi khoá rơi 55.5s. Đề xuất: phóng to cảnh hoặc hạ xuống giữa khung.
   - **#4 (B11 57.68-58.95s, B12 63.0-64.1s):** đầu hai nhịp chỉ có plaque, thân trống 1.1-1.3s. Đề xuất: đưa lá thư / ba tờ vào sớm ~0.5s.
   - **#5 (x > 900):** con dấu B7 (28.58-31.83s) chạm x=903, vượt ~3px, trong sai số, không phải chữ. Mặt trước chỉ cảnh vật (mái kho, bàn, đình) vượt 900; không chữ hay biểu tượng ý nghĩa nào vượt. Xem trong khung UI thật, thường chấp nhận được.
   - **#6 (B13 70.56-72.23s):** hộp đỏ cartouche hiện sẵn khung ba dòng nhưng chỉ có dòng 1 trong ~1.7s (khớp VO, nhưng nhìn như hộp thiếu chữ). Đề xuất: co hộp theo số dòng hoặc hiện mờ dòng 2-3.
   - **Info #7 (lật 1, 28.0-28.3s):** bóng đình mặt trước còn ~15% dưới plaque `DIGITAL SIGNATURE`, không chữ xuyên. Chấp nhận.
   - **Info #8 (B9 50.3-51.4s, B11 61.1-62.6s):** hàng `authenticity` vẽ khoá bí mật (xanh đặc) trên đường kiểm tới dấu tích, người xem có thể hiểu "kiểm bằng khoá bí mật". Lời đọc không sai. **Khi trả lời comment, nói đúng: kiểm bằng khoá công khai.** Thư mã hoá còn mang dải chữ ký xanh (hiểu "vừa ký vừa mã hoá"), không sai. Caption không nêu khoá nào dùng cho authenticity ngoài "đúng người giữ khoá đã ký".
   - **Info #9 (B8 33.5-41.5s):** chip mono `private key` / `public key` ~42px (nhỏ hơn quy ước 44px), vẫn đọc rõ.
   - **Info #10 (teaser 75.3-78.6s):** "ốm" chưa thấy trực tiếp trên hình (chỉ quầy chậm + đồng hồ cát + người ngơ ngác); plaque và VO bù. Caption chỉ nhắc đúng tên tập, không diễn giải "ốm".
   - Info khác: `script.vi.md` header còn "~85-90s" và mốc thời gian tới 94s, trong khi VO thật 81.54s (kể xong 78.62s, hình hết 84.0s); tài liệu lịch sử, không dùng con số 94s trong caption. **Dòng 49 của `script.vi.md` còn chữ "phần mềm"** trong ghi chú cho fact-checker (trích outline, "chỗ phần mềm làm tốt hơn"): không phải lời đọc, không có trong vo.json/SRT/hình; chỉ báo, không ảnh hưởng đăng bài. Header fact-check còn "(v1)".
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 52 cue; cue 51 (outro) và cue 52 (disclaimer) cùng bắt đầu 1:19.22, chồng nhau, chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 52.
9. **Ảnh bìa:** chọn thủ công khoảng 1.8-2.8s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S4) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
