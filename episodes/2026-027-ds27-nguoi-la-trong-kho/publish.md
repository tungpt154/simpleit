# Publish — 2026-027-ds27-nguoi-la-trong-kho

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, re-check v2 + changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 2, 2026-10-29: 0 blocker, 0 major, 3 minor còn mở, mục cần nghe tai; vòng 1 từng failed vì phụ đề/chữ lệch lời đọc ở nhịp 6-7, đã sửa và đo lại). **Checklist nghe tai ngay dưới là bắt buộc: chưa nghe xong thì chưa đăng.**
> Nội dung bảo mật (SEC): chỉ mức giáo dục và phòng thủ. Caption không mô tả cách giả danh, vượt kiểm soát hay lấy mật khẩu/khoá; không nêu MFA, tên sản phẩm, số liệu hay cấu hình cụ thể (video không nói).

## Điều kiện QA: checklist nghe tai (làm trước mọi việc khác)
QA không nghe được audio (chỉ có Whisper medium làm proxy, không ổn định). Nếu nghe thấy lỗi rõ, **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **QUAN TRỌNG: "xác thực"** nhịp 7 (≈38.13s) và cuối nhịp 8 (≈47.0s): ASR nghe ra "sát thực / sắc thực". Phải nghe là **"xác"**. Nếu lạc: phải tạo lại nhịp 7 và 8, **gate quay về `failed`** (major mới), không đăng.
- [ ] **"authentication"** (nhịp 7, ≈36.96s), **"authorization"** (nhịp 8, ≈42.06s), **"least privilege"** (nhịp 10, ≈55s): hai từ đầu dài, dễ lủng củng; đọc rõ, kiểu Việt hoá chấp nhận được.
- [ ] **"đặc quyền tối thiểu"** (nhịp 10): nghe rõ **"đặc"** (ASR riêng nhịp từng ra "là quyền tối thiểu").
- [ ] **"mật khẩu"** (nhịp 11, ≈62.9s; ASR "bật khẩu"), **"khoá"** (≈63.3s; đừng thành "khó"), **"kiểm quyền"** (≈66.6s; ASR "kiềm quyền").
- [ ] **"Trong hệ thống"** nhịp 7 (≈35.24s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5).
- [ ] **"Ông Cổng"** (ASR "Ông Còng"), **"Làng Đình Sinh"** nhịp 2 (ASR "Tạm bình sinh"; phải nghe ra "Làng"), **"chú Tào"** (ASR "chú tàu"), "kho" cuối nhịp 9 (ASR "khỏ/khò"), **"Follow"** (≈75.48s) đúng câu outro.
- [ ] **Mốc con nhịp 6-8 (±0.2s)** bằng tai: nhịp 6 ("Hai: Anh được vào đâu?" ≈26.78; "Chú Tào được vào kho" ≈28.86; "Cháu cụ Bá thật…" ≈30.10; "Cái giá…" ≈32.48), nhịp 7 ("xác thực:" ≈38.13; "kiểm tra bạn có đúng…" ≈38.91), nhịp 8 ("phân quyền" ≈43.01). Chip/hàng sổ quyền/phụ đề phải trùng giọng, không hiện trước câu.
- [ ] **Đúng một tiếng mõ** ở **35.06s** (lúc lật sang mặt sau); dấu "—" ở nhịp 6, 8, 9, 10, 11 ngắt tự nhiên, không nuốt chữ; **nhạc không lấn lời**.
- [ ] Xem thử trong khung UI TikTok/Reels/Shorts.

## Thông tin chung
- File đăng: `exports/2026-027-ds27-nguoi-la-trong-kho.vi.all.mp4` (80.333s, 1928 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.6 dBFS; kể xong 74.88s, outro 75.48-77.80s, đuôi tới hết hình) · phụ đề: `captions/ds27.vi.srt` (45 cue: cue 44 outro nguyên văn, cue 45 disclaimer; xem "Việc con người làm trước khi đăng" #6).
- Tập 27/30, "Người lạ trong kho lương" (Chương III; khái niệm chính: authentication vs authorization; liên quan: least privilege, mặc định từ chối).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 44). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường như ds25/ds28. Nháp storyboard có 8 thẻ (#ChuyenLangDinhSinh #SystemDesign #Authentication #Authorization #LeastPrivilege #BaoMat #Backend #HocIT); rút còn 5-6 thẻ cho gọn (bỏ #Backend vì video không nói về backend cụ thể). Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Nguồn là tài liệu NIST/OWASP, ghi theo tên tài liệu. **Không nêu số liệu, MFA, tên công nghệ/giao thức cụ thể.** Video chỉ có "9.000 người" (minh hoạ, hư cấu); caption không lặp lại số ấy.
- **Ảnh bìa / thumbnail:** khung hook (nét vẽ dở ở 0.0s theo thiết kế; plaque "VÀO TẬN KHO LƯƠNG / bằng một câu nói" hiện từ ≈0.2-0.3s; mái đỏ + cửa hé + người lạ giữa bao gạo rõ từ ≈1.0s). Nên chọn bìa thủ công ở khoảng **1.0-2.3s**, xem trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | NIST CSRC Glossary, "authentication" (https://csrc.nist.gov/glossary/term/authentication) | caption (cả 3), YouTube, pin comment |
| S2 | **A** | NIST CSRC Glossary, "authorization" (https://csrc.nist.gov/glossary/term/authorization) | caption (cả 3), YouTube, pin comment |
| S3 | **A** | NIST CSRC Glossary, "least privilege" (https://csrc.nist.gov/glossary/term/least_privilege) | YouTube, pin comment |
| S4 | **A** | OWASP Cheat Sheet Series, "Authorization Cheat Sheet" (https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | caption (Facebook), YouTube, pin comment |
| S5 | **A** | OWASP Cheat Sheet Series, "Authentication Cheat Sheet" (https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | YouTube, pin comment |
| S6 | **A** | NIST SP 800-57 Part 1 Rev. 5, §3.4 Authorization (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf) | YouTube, pin comment |

- Cả sáu nguồn hạng A. Caption TikTok dẫn S1, S2; Facebook thêm S4; YouTube và pin comment đủ S1-S6.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - authentication (xác thực): kiểm tra bạn có đúng là người bạn nói không (S1, S5);
  - authorization (phân quyền): quyết định bạn được làm gì, vào đâu; **là bước khác** với xác thực, **thường** đến sau xác thực (S2, S4, S6). Giữ chữ "thường", không viết "luôn";
  - qua bước một vẫn có thể bị từ chối ở bước hai (S2, S4): cháu cụ Bá thật có thẻ hợp lệ vẫn không vào được kho;
  - least privilege (đặc quyền tối thiểu): mỗi người chỉ đúng quyền cần cho việc của mình; chưa được cấp thì mặc định là không (S3, S4);
  - khác với làng: máy không nhìn mặt; ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy, nên phải giữ kỹ những thứ đó và kiểm quyền ở mọi yêu cầu (S4, S5);
  - cái giá của làng: ra vào chậm hơn, sổ phải luôn đúng;
  - câu kết "Biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết "xác thực bằng thẻ là đủ", không nhắc MFA, không nêu cách giả danh hay vượt kiểm soát; người lạ chỉ "xưng tên", là lỗi thiết kế của làng. **Giữ đúng: xác thực = bạn là ai; phân quyền = bạn được làm gì. Không đảo, không gộp.**
- 9.000 người, cụ Bá, ông Cổng, chú Tào, người lạ, thẻ bài, sổ quyền là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Lưới 3 người x 3 nơi và bốn hàng yêu cầu ở nhịp 10-11 chỉ là hình minh hoạ.

## TikTok
- **vi** - Caption:
  ```
  Người lạ nói "cháu là cháu cụ Bá", ông Cổng cho qua, và người ấy đi thẳng vào kho lương. Cụ Bá tách thành hai câu hỏi: "có đúng là anh không?" và "anh được vào đâu?". Trong hệ thống, đó là authentication (xác thực: bạn là ai) và authorization (phân quyền: bạn được làm gì). Hai bước khác nhau, bước hai thường đến sau bước một. Mỗi người chỉ nên có đúng quyền cần dùng (least privilege); chưa được cấp thì mặc định từ chối. Theo mình, biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi. Nguồn: NIST CSRC Glossary (authentication, authorization).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #authentication #authorization #baomat #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #authentication #authorization #baomat #hocit
- Nhãn AI: **bật** AI-generated.
- **en** - tạm dừng.

## YouTube Shorts
- **vi** - Tiêu đề (≈77 ký tự, dưới 100): `Người lạ trong kho lương — authentication và authorization khác nhau thế nào?`
  - Có nhãn series nếu muốn: `Authentication và authorization khác nhau thế nào? Người lạ trong kho lương (Đình Sinh #27)` (≈90 ký tự, vẫn dưới 100).
- Mô tả:
  ```
  Ở làng Đình Sinh, người lạ nói "cháu là cháu cụ Bá", ông Cổng không biết mặt nhưng nghe tên cụ thì cho qua, và người ấy đi thẳng vào kho lương. Cụ Bá tách thành hai câu hỏi: "có đúng là anh không?" (thẻ bài, người làng nhận mặt) và "anh được vào đâu?" (tra sổ quyền). Cái giá: ra vào chậm hơn, sổ phải luôn đúng.

  Trong hệ thống, câu hỏi thứ nhất là authentication (xác thực): kiểm tra bạn có đúng là người bạn nói không. Câu hỏi thứ hai là authorization (phân quyền): quyết định bạn được làm gì, vào đâu. Đó là bước khác, thường đến sau xác thực. Người qua được bước một vẫn có thể bị từ chối ở bước hai.

  Mỗi người chỉ nên có đúng quyền cần cho việc của mình, gọi là least privilege (đặc quyền tối thiểu); chưa được cấp quyền thì mặc định là không. Khác với làng: máy không nhìn mặt được ai. Ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy, nên phải giữ kỹ những thứ đó và kiểm quyền ở mọi yêu cầu.

  Theo mình, biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi.

  Lưu ý: số dân (chín nghìn người), nhân vật và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn triển khai hay cấu hình bảo mật cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: NIST CSRC Glossary, authentication: https://csrc.nist.gov/glossary/term/authentication
  - S2: NIST CSRC Glossary, authorization: https://csrc.nist.gov/glossary/term/authorization
  - S3: NIST CSRC Glossary, least privilege: https://csrc.nist.gov/glossary/term/least_privilege
  - S4: OWASP Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
  - S5: OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
  - S6: NIST SP 800-57 Part 1 Rev. 5, §3.4 Authorization: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf

  Chuyện làng Đình Sinh, tập 27/30. Tập sau: Thư giả của trưởng làng.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #authentication #authorization #baomat #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #authentication #authorization #baomat #Shorts
- Phụ đề: tải `captions/ds27.vi.srt` (phụ đề cháy đã có). Cue 44 (outro) và cue 45 (disclaimer) cùng bắt đầu 75.48s (1:15.48), chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 45 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** - tạm dừng.

## Facebook Reels
- **vi** - Caption:
  ```
  Người lạ nói "cháu là cháu cụ Bá", ông Cổng không biết mặt nhưng nghe tên cụ thì cho qua, và người ấy đi thẳng vào kho lương. Cụ Bá tách thành hai câu hỏi: "có đúng là anh không?" và "anh được vào đâu?". Cái giá: ra vào chậm hơn, sổ phải luôn đúng.

  Trong hệ thống, đó là authentication (xác thực): kiểm tra bạn có đúng là người bạn nói không, và authorization (phân quyền): quyết định bạn được làm gì, vào đâu. Hai bước khác nhau, bước hai thường đến sau bước một; qua được bước một vẫn có thể bị từ chối ở bước hai.

  Mỗi người chỉ nên có đúng quyền cần dùng (least privilege, đặc quyền tối thiểu); chưa được cấp thì mặc định từ chối. Khác với làng, máy không nhìn mặt: ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy, nên phải giữ kỹ những thứ đó và kiểm quyền ở mọi yêu cầu.

  Theo mình, biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi.

  Tập 27/30 "Chuyện làng Đình Sinh". Số dân và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Thư giả của trưởng làng.

  Nguồn: NIST CSRC Glossary, authentication https://csrc.nist.gov/glossary/term/authentication · NIST CSRC Glossary, authorization https://csrc.nist.gov/glossary/term/authorization · OWASP Authorization Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #authentication #authorization #baomat
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #authentication #authorization #baomat
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** - tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Ở chỗ bạn làm, hệ thống tách "bạn là ai" và "bạn được làm gì" thế nào? Có chỗ nào quyền đang được cấp rộng hơn mức việc cần không?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: NIST CSRC Glossary, authentication https://csrc.nist.gov/glossary/term/authentication (S1, hạng A); authorization https://csrc.nist.gov/glossary/term/authorization (S2, hạng A); least privilege https://csrc.nist.gov/glossary/term/least_privilege (S3, hạng A); OWASP Authorization Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html (S4, hạng A); OWASP Authentication Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html (S5, hạng A); NIST SP 800-57 Part 1 Rev. 5 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf (S6, hạng A). Số người và câu chuyện trong phim chỉ là minh hoạ.

Khi trả lời comment: giữ đúng **xác thực = bạn là ai; phân quyền = bạn được làm gì**, và "thường" (không phải "luôn") phân quyền đến sau xác thực. Không đưa số liệu hay khẳng định ngoài video (kể cả MFA); không hướng dẫn cách giả danh, vượt kiểm soát hay lấy mật khẩu/khoá; chỉ nói ở mức phòng thủ. Không nêu tên sản phẩm hay cấu hình cụ thể như một sự thật chung.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu thông tin của hệ thống cụ thể như một sự thật chung.)

## Gợi ý tập tiếp theo
- **Tập 28** - "Thư giả của trưởng làng" (kiểm khớp `series/dinh-sinh/outline.md` dòng tập 28: tên tập đúng, khái niệm digital signature; khớp plaque teaser trong video "TẬP SAU / Thư giả của trưởng làng" và VO nhịp 13 "Nhưng rồi… không vào được kho, kẻ gian làm giả thư trưởng làng."). Caption chỉ nhắc đúng tên tập, không tiết lộ cách giải quyết.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist ở đầu file. Lỗi nghe thấy rõ thì không đăng. Đặc biệt "xác thực" nhịp 7 và cuối nhịp 8: nếu nghe "sát/sắc" thì tạo lại nhịp 7 và 8 và gate quay về `failed`.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; lật mặt sau ≈35.06s và lật về ≈68s; safe zone phụ đề (y ≈1306-1462); nhãn mono `AuthN`/`AuthZ`/`deny by default` (≈39-42px).
4. **Minor/info còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO):
   - **#6 (nhịp 11, 62.3-65.3s):** chìa khoá đỏ chưa nối (nét đứt) với người bên phải; tắt tiếng hơi khó hiểu "ai cầm khoá thì máy coi là người ấy". Chip "ai cầm đúng khoá, máy coi là người ấy" vẫn cứu nghĩa. Đề xuất (không bắt buộc): nối chìa khoá với người bên phải bằng nét đứt.
   - **#7 (nhịp 9, 47.6-52.3s), cố ý:** nhân vật "cháu cụ Bá thật" chỉ là người cầm thẻ bài, không có nhãn tên (tránh chữ ngoài cột on-screen của script). Nghĩa dựa vào lời đọc/phụ đề; tắt tiếng chỉ thấy `AuthN ✓ -> AuthZ ✗ -> từ chối`. Chấp nhận.
   - **#5 (nhịp 11, 59.5-60.2s), đã cải thiện:** còn ~0.3s đầu nhịp chỉ có plaque "KHÁC VỚI LÀNG" trước khi máy hiện. Chấp nhận.
   - **Info #13-#14:** cue 20 ("Cháu cụ Bá thật…") dư ~0.6s sang khoảng lặng 31.70-32.47s; cue 18 dư ~0.17s. Không đè câu khác.
   - **Info #8 (vòng 1):** hình nền mặt trước (tre, mái, nhân vật, bong bóng "…") tràn vào vùng phải unsafe (x ≈920-1030), nổi nhất nhịp 5 (chú Tào + bong bóng, 19.5-21.3s). Không có chữ trong vùng đó; UI nền tảng có thể che một phần bong bóng. Kiểm trong khung UI thật.
   - **Info #9:** nhãn mono `AuthN`, `AuthZ`, `deny by default` ≈39-42px (nhỏ hơn quy ước 44px), vẫn đọc rõ.
   - **Info #10:** "cháu cụ Bá thật" cầm một thẻ bài là hình minh hoạ, không nêu cơ chế xác thực khác (đúng phạm vi tập).
   - **Info #11:** SRT cue 44 (outro) và cue 45 (disclaimer) cùng bắt đầu 75.48s, chồng nhau (xem #6 dưới).
   - **Info #12:** header `script.vi.md` còn ghi "~85-90s" và mốc thời gian tới 91s, trong khi VO thật 77.8s (kể xong 74.88s, hình hết 80.33s); tài liệu lịch sử, không dùng các con số ấy trong caption.
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
6. **Phụ đề SRT:** 45 cue; cue 44 và cue 45 chồng nhau từ 75.48s, chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 45.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
8. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
9. **Ảnh bìa:** chọn thủ công khoảng 1.0-2.3s (xem "Thông tin chung").
10. Mở lại các link nguồn (S1-S6) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
