# Publish — 2026-033-ds33-thu-di-qua-nhieu-tay

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào (theo `status.yaml`, cập nhật 2026-11-05): `gates.fact_check: passed` (re-check v3 độc lập 2026-11-04 trên script v3, concept xóm: 0 blocker, 0 major); `gates.qa: passed` (qa.md 2026-11-05, QA chạy lại trên bản render mới: 0 blocker, 0 major, 7 minor m1-m7, 0 info). VO do **người dùng nghe toàn bộ và xác nhận ổn 2026-11-05** (QA không nghe được audio); `pronunciation.tsv` của tập: TLS, CA, handshake, confidentiality, certificate đều `ear-ok`. `stage` trong status.yaml vẫn ghi `qa` (chưa chuyển `publish-ready`; việc này do người/quy trình cập nhật sau khi duyệt file này).

## Điều kiện QA và việc còn mở
- **Không có blocker, không có major, không còn mục nghe tai bắt buộc** (5 thuật ngữ của tập đã `ear-ok` do người dùng xác nhận 2026-11-05). Nếu khi nghe lại lúc đăng thấy lỗi rõ, không đăng và báo lại để tạo lại VO nhịp tương ứng.
- Còn **7 minor** trong qa.md (m1-m7), không chặn đăng; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ. Liệt kê ở "Việc con người làm trước khi đăng" #5.
- Kiểm tai tuỳ chọn (tự nhiên, không phải điều kiện QA): "TLS" (ti-el-ét) và "CA" (xi-ây) đọc từng chữ cái, tiếng mõ **duy nhất** ở nhịp 7 (≈33.2s, lúc lật sang mặt sau theo storyboard), câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" (≈1:20.3 theo SRT) nghe tự nhiên, nhạc không lấn lời.

## Thông tin chung
- File đăng: `exports/2026-033-ds33-thu-di-qua-nhieu-tay.vi.all.mp4` (theo qa.md: 83.458s video / 83.453s audio, 1080x1920, **24 fps**, H.264 High yuv420p, AAC-LC 48 kHz stereo, -14.0 LUFS integrated, LRA 2.0, true peak -1.7 dBTP; file render 2026-11-05 00:03). Tôi không chạy được lệnh nên các số đo trên **chép từ qa.md**, không tự đo. Nếu dựng lại hình, mọi số đo và mốc thời gian phải kiểm lại.
- Phụ đề: `captions/ds33.vi.srt` (**30 cue**; cue 30 là outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" ở 1:20.34-1:22.90; không có cue disclaimer; theo qa.md không có cue chồng nhau, tối đa 2 dòng mỗi cue trên video). Xem minor m6 về cách ngắt dòng của SRT.
- Tập 33/60 (mùa 2), "Thư đi qua nhiều tay". Khái niệm chính: **TLS** (bảo vệ dữ liệu trên đường truyền); liên quan: handshake, confidentiality, integrity, certificate / CA.
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng (theo `series/dinh-sinh/publish-notes.md` + docs/04):
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created").
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn).
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, publish-notes.md). qa.md ghi `assets/LICENSES.md` có VieNeu-TTS Apache-2.0 kèm xác nhận chủ series.
- **Chân mô tả bắt buộc** (nguyên văn từ publish-notes.md; chèn vào cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 30). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước (nhưng theo season-2 §2.2 và fact-check, giữ ít nhất **một URL nguồn hạng A, ưu tiên S1**, nếu còn chỗ), **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường; #chuyenlangdinhsinh luôn đứng đầu. Nháp storyboard gồm 5 thẻ (#chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe); dùng 5 thẻ cho TikTok/Facebook, YouTube thêm #Shorts (6 thẻ). Người đăng có thể đổi.
- **Không nêu tên sản phẩm/công ty trong caption** (video không có). Chỉ tên tiêu chuẩn RFC xuất hiện trong phần nguồn. **Không nêu số liệu kỹ thuật** ngoài những gì video nói: không nêu phiên bản/độ dài khoá/thuật toán cụ thể, không nói "1-RTT cho mọi kết nối", không nói "mọi TLS đều dùng CA", không so sánh tốc độ. Video minh hoạ **full handshake TLS 1.3 có certificate** (fact-check v3); mô tả dài có thể ghi ngữ cảnh này. Các số trong truyện ("năm xóm", "mười quan", "mười lăm", "một trăm món gốm") là hư cấu/minh hoạ, không đưa vào caption như số liệu thật.
- **Ảnh bìa / thumbnail:** khung hook (nhịp 1, 0-3.1s: cận lá thư cuộn giấy dó, "10 quan" đổi thành "15 quan"; tiêu đề trên hình "Qua mấy tay — tới nơi, giá đã khác"). qa.md không ghi mốc giây chính xác khi chữ đã đổi sang "15 quan", nên người đăng tự chọn thủ công trong khoảng 1-3s ở khung đã thấy "15 quan" và tiêu đề rõ, xem trong khung UI nền tảng. Phương án phụ: cartouche đỏ son câu kết ở nhịp 13 (≈1:10.5-1:15.7), nhưng nó không giải thích hook.

### Nguồn (từ `research/sources.md` của tập này; truy cập lần cuối 2026-11-01; **chưa kiểm lại link**)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3 (IETF, July 2026; thay RFC 8446), §1, §2, §4.5.1.3, §5.2, Phụ lục F (https://www.rfc-editor.org/rfc/rfc9846.txt) | caption (cả 3), YouTube, pin comment |
| S3 | **A** | RFC 5280, Internet X.509 PKI Certificate and CRL Profile, §3.1, §3.2, §6 (https://www.rfc-editor.org/rfc/rfc5280.txt) | YouTube, pin comment (certificate, CA, danh sách CA mình tin) |
| S4 | **A** | RFC 9110, HTTP Semantics, §4.3.4 https Certificate Verification (https://www.rfc-editor.org/rfc/rfc9110.txt) | YouTube, pin comment (kiểm tên và certificate) |
| S5 | **A** | RFC 9112, HTTP/1.1, §9.3 Persistence, §9.7 TLS Connection Initiation (https://www.rfc-editor.org/rfc/rfc9112.txt) | YouTube, pin comment (bắt tay theo kết nối) |
| S6 | **A** | RFC 3552 (BCP 72), Guidelines for Writing RFC Text on Security Considerations, §3, §6.1.3 (https://www.rfc-editor.org/rfc/rfc3552.txt) | YouTube, pin comment (giới hạn bảo vệ: không bảo đảm tới nơi, không lo máy hai đầu) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**. S2 (RFC 8446, bổ trợ), S7 (DigiNotar, hạng B, không đưa vào video) và S8 (RFC 9525) có trong sources.md nhưng **không dùng** trong caption. Không chép ID từ tập khác. Bản nháp cũ dùng đuôi `.html` cho link RFC; file này theo đúng URL `.txt` ghi trong sources.md (rfc-editor có cả hai dạng, nhưng chỉ `.txt` đã được kiểm khi research).
- **Số mục RFC 9846:** theo fact-check v3 (N1), hồ sơ cũ gán nhầm một số mục; trong caption chỉ dẫn §1, §2, §4.5.1.3, §5.2, Phụ lục F, **không** dẫn "§1.2" cho 0-RTT hay "round trip" (mục đúng cho 0-RTT là §2.3).
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, re-check v3 2026-11-04), không thêm khẳng định mới:
  - TLS bảo vệ dữ liệu trên đường truyền (S1 §1);
  - handshake: hai bên cùng góp phần tạo khoá chung; kẻ nghe hết đường mạng không suy ra được khoá; mỗi lần bắt tay một khoá mới (S1 §2, F.1);
  - confidentiality: chỉ hai đầu đọc được **nội dung** (không nói "giấu hết"; TLS không giấu độ dài dữ liệu, S1 §1, F.3);
  - integrity: sửa trên đường thì bên nhận **phát hiện** và cắt kết nối (S1 §1, §5.2). TLS **phát hiện** sửa, **không ngăn** việc sửa;
  - certificate: server đưa certificate có chữ ký của CA và ký lên lần bắt tay; máy bạn kiểm theo danh sách CA mình tin, chữ ký khớp và tên đúng nơi cần tới (S1 §2, §4.5.1.3; S3 §3.1, §6; S4). Đơn giản hoá: một người bảo chứng thay cho chuỗi certificate;
  - "TLS không bảo đảm thư tới nơi" và "không lo máy ở hai đầu" là **suy ra từ nhiều nguồn hạng A** (không có một câu nguyên văn trong RFC TLS): dẫn **S1 §1 + S6 §3 cùng nhau** (fact-check #13, m6);
  - cái giá: một lượt đi về khi mở kết nối (bắt tay đầy đủ), không phải mỗi yêu cầu; nhiều yêu cầu dùng lại cùng kết nối (S1 §2 Figure 1; S5 §9.3, §9.7). Không nói "tốn tính toán" (không có nguồn);
  - "Khác với làng": trong làng, phần góp giống mảnh chìa vật lý đi trong thư; trong hệ thống mỗi bên giữ kín một phần ở máy mình, trên đường chỉ có phần công khai (S1 §2, F.1; fact-check M2/re-check v2);
  - **Không** viết TLS "ngăn" sửa, "bảo đảm giao hàng", "chống DoS", "bảo vệ máy hai đầu"; **không** viết ổ khoá của server khoá thư hay khoá certificate dùng để mã hoá dữ liệu (khoá riêng của server chỉ để **ký** lên lần bắt tay); **không** nói mọi người phải tin cùng một CA; **không** mô tả cách chặn/sửa gói tin, cách làm giả certificate hay công cụ (luật 9).
- Hư cấu / ASSUMPTION (không phải số liệu thật): năm xóm, bà Hai, ông Sành, Cam, lái đò, trạm xóm Chài, "mười quan / mười lăm quan", tráp thư, người lạ mặt trống, người bảo chứng, một trăm món gốm. Mọi hành vi xấu trong truyện là của **người lạ**; lái đò và xóm Chài chỉ là nơi thư đi qua, không viết như người xấu.
- OPINION: câu kết "Thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay." (script nhãn OPINION, đúng về kỹ thuật). Trên video nó không kèm "theo mình" (qa.md m5); trong caption luôn mở bằng "Theo mình".

## TikTok
- **vi** — Caption:
  ```
  Thư hỏi giá qua mấy tay, tới nơi giá đã khác. Trong hệ thống, TLS bảo vệ dữ liệu trên đường truyền: người trên đường không đọc được nội dung, sửa thì bên nhận phát hiện và cắt kết nối. Nhưng TLS không bảo đảm dữ liệu tới nơi, và không lo máy ở hai đầu. Theo mình, thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay. Nguồn: RFC 9846 https://www.rfc-editor.org/rfc/rfc9846.txt

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe
  ```
  Hashtag (5): #chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈55 ký tự, dưới 100): `Thư đi qua nhiều tay: TLS bảo vệ gì, không bảo vệ gì?`
  - Có nhãn series nếu muốn: `Thư đi qua nhiều tay (Đình Sinh #33)` (≈36 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, thư hỏi giá đi qua lái đò, qua trạm xóm Chài tới quầy xóm Gốm. Qua một tay thì bị đọc trộm, qua hai tay thì giá bị sửa, rồi có lá lọt vào tay kẻ giả quầy. Cam bày cách: mỗi bên góp một phần để cùng có một chìa chung khoá tráp thư. Xóm Gốm đưa giấy chứng nhận có dấu người bảo chứng bà Hai tin, đóng dấu riêng lên lần trao đổi này, và bà Hai kiểm dấu cùng tên trên giấy. Cái giá: thêm một lượt đi về lúc đầu, và thư vẫn có thể bị giữ lại.

  Trong hệ thống, đây là TLS: bảo vệ dữ liệu trên đường truyền. Lúc bắt tay (handshake), hai bên cùng góp phần tạo khoá chung; kẻ nghe hết đường mạng vẫn không suy ra được khoá. Sau đó, chỉ hai đầu đọc được nội dung (confidentiality). Sửa trên đường thì bên nhận phát hiện và cắt kết nối (integrity); TLS phát hiện việc sửa chứ không ngăn được việc sửa. Server đưa certificate có chữ ký của CA, rồi ký lên lần bắt tay; máy bạn kiểm theo danh sách CA mình tin, chữ ký khớp và tên đúng nơi cần tới. Video minh hoạ bắt tay đầy đủ của TLS 1.3 có dùng certificate.

  Giới hạn: TLS không bảo đảm dữ liệu tới nơi (suy ra từ phạm vi ba tính chất TLS hứa ở RFC 9846 §1 và mô hình kênh có thể bị chặn, xoá, sửa thông điệp ở RFC 3552 §3), và không lo máy ở hai đầu. Cái giá của bắt tay là một lượt đi về khi mở kết nối, không phải cho mỗi yêu cầu trên kết nối đó. Khác với làng: trong hệ thống mỗi bên giữ kín một phần ở máy mình, trên đường chỉ có phần công khai.

  Theo mình, thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay.

  Lưu ý: năm xóm, "mười quan", "mười lăm" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình TLS cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1: RFC 9846, TLS 1.3 (§1 ba tính chất, §2 bắt tay, §5.2 cắt kết nối khi sửa): https://www.rfc-editor.org/rfc/rfc9846.txt
  - S3: RFC 5280, Internet X.509 PKI (certificate, CA ký, danh sách CA tin cậy): https://www.rfc-editor.org/rfc/rfc5280.txt
  - S4: RFC 9110, HTTP Semantics, §4.3.4 (kiểm danh tính server qua certificate): https://www.rfc-editor.org/rfc/rfc9110.txt
  - S5: RFC 9112, HTTP/1.1, §9.3 và §9.7 (nhiều yêu cầu trên một kết nối, TLS mở trước yêu cầu đầu): https://www.rfc-editor.org/rfc/rfc9112.txt
  - S6: RFC 3552, Guidelines for Writing RFC Text on Security Considerations, §3 (mô hình kẻ tấn công, giả định hai đầu chưa bị chiếm): https://www.rfc-editor.org/rfc/rfc3552.txt

  Chuyện làng Đình Sinh, tập 33/60, mùa 2.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe #Shorts
- Phụ đề: tải `captions/ds33.vi.srt` (30 cue, không chồng thời gian; phụ đề cháy đã có trên hình). Xem minor m6: nhiều dòng SRT dài hơn 42 ký tự và ngắt giữa cụm ("xóm / Gốm", "bà / Hai"); nếu YouTube hiển thị khó đọc thì chỉ dùng phụ đề cháy, không bật SRT.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Thư hỏi giá đi qua lái đò, qua trạm, tới quầy xóm Gốm: qua mấy tay thì giá đã khác. Cam bày cách để hai bên cùng có một chìa chung, và bà Hai kiểm giấy chứng nhận của xóm Gốm trước khi tin. Cái giá: thêm một lượt đi về lúc đầu, và thư vẫn có thể bị giữ lại.

  Trong hệ thống, đây là TLS: bảo vệ dữ liệu trên đường truyền. Hai bên cùng góp phần tạo khoá chung lúc bắt tay; sau đó chỉ hai đầu đọc được nội dung, còn sửa trên đường thì bên nhận phát hiện và cắt kết nối. Server chứng minh danh tính bằng certificate có chữ ký của CA, và máy bạn kiểm theo danh sách CA mình tin. TLS không bảo đảm dữ liệu tới nơi và không lo máy ở hai đầu. Chi phí bắt tay tính khi mở kết nối, không tính cho mỗi yêu cầu.

  Theo mình, thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay.

  Tập 33/60 "Chuyện làng Đình Sinh". Năm xóm, số quan và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: RFC 9846 (TLS 1.3) https://www.rfc-editor.org/rfc/rfc9846.txt · RFC 3552, §3 (giới hạn bảo vệ) https://www.rfc-editor.org/rfc/rfc3552.txt

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe
  ```
  Hashtag (5): #chuyenlangdinhsinh #tls #baomat #systemdesign #congnghe
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Khi mở một trang web, bạn có bao giờ bấm xem certificate hay cảnh báo của trình duyệt về certificate không? Bạn kiểm điều gì trước khi bấm "tiếp tục"?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: RFC 9846, TLS 1.3 https://www.rfc-editor.org/rfc/rfc9846.txt (S1, hạng A; ba tính chất, bắt tay, cắt kết nối khi bị sửa); RFC 5280 https://www.rfc-editor.org/rfc/rfc5280.txt (S3, hạng A; certificate và CA); RFC 9110, §4.3.4 https://www.rfc-editor.org/rfc/rfc9110.txt (S4, hạng A; kiểm danh tính server); RFC 9112, §9.3 và §9.7 https://www.rfc-editor.org/rfc/rfc9112.txt (S5, hạng A; một kết nối chở nhiều yêu cầu); RFC 3552, §3 https://www.rfc-editor.org/rfc/rfc3552.txt (S6, hạng A; giới hạn bảo vệ). Ý "TLS không bảo đảm dữ liệu tới nơi" là suy ra từ S1 §1 cùng S6 §3, không phải một câu nguyên văn trong RFC. Năm xóm, số quan và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý khi trả lời comment: nếu ai kể chuyện thực tế, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung. Không trả lời theo hướng "TLS ngăn được việc sửa" hay "có TLS là dữ liệu chắc chắn tới nơi"; không hướng dẫn cách chặn, cách làm giả certificate hay vượt cảnh báo certificate. Nếu hỏi về tập sau, chỉ nhắc đúng teaser trong video, không hứa ngày.)

## Gợi ý tập tiếp theo
- Tập kế tiếp theo `series/dinh-sinh/outline-s2.md` (hàng 34): **"Một trăm lá thư cho một trăm cái bát"** (khái niệm: round trip và batching). Video hiện tại đã tự giới thiệu: chữ trên hình "Tập sau: Một trăm lá thư cho một trăm cái bát" và lời đọc "Nhưng rồi… bà Hai đặt một trăm món gốm, mỗi món một lá thư, một chuyến đò."
- Trong caption/comment chỉ được nhắc **nguyên văn** teaser trên (nếu muốn), không thêm nội dung hay ngày đăng của ds34. Teaser nói về số chuyến đi về của **câu hỏi**, không phải "mỗi lá thư bắt tay lại" (fact-check ⚠ ds34); không diễn giải theo hướng đó. Mặc định các bản trên không nhắc tên tập sau.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): ghim danh sách phát mùa 2 nếu đã có.

## Việc con người làm trước khi đăng
1. **Nghe lại ngắn** (tuỳ chọn, VO đã được người dùng xác nhận ổn 2026-11-05): "TLS", "CA", "handshake", "confidentiality", "certificate"; đúng một tiếng mõ ở nhịp 7 (≈33.2s); nhạc không lấn lời. Lỗi nghe thấy rõ thì không đăng.
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (nhịp 7-12, ≈33-70s); safe zone phụ đề (qa.md: phụ đề y ≈1300-1450, chữ x ≈66-900, art kết thúc ≈y1240, tức nằm trong vùng an toàn theo đo của QA; chưa xác minh trong từng app).
4. **Cập nhật `status.yaml`** nếu quy trình yêu cầu (stage đang ghi `qa`). Agent này không sửa file đó.
5. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO):
   - **m1 (28.96s):** 1 frame (~42 ms) gần trống (chỉ viền + hai cartouche) giữa nhịp 5 và 6; không flash đáng kể.
   - **m2 (51-57s, nhịp 10):** bố cục chật: khe giữa hộp CA/handshake và khung danh sách ≈25px, khung danh sách cách phụ đề ≈25px; nhãn "certificate" lệch, xa hộp CA; chỉ một dấu ✓ (cạnh "chữ ký khớp"); hình mờ nền của cảnh trước lộ phía sau chữ khung danh sách. Đọc được, không chồng.
   - **m3 (storyboard so với video):** nhịp 1/3/9 không vẽ bàn tay/nét sửa (nghĩa vẫn trọn nhờ lời đọc, tiêu đề, đổi số/màu); nhịp 4 không có lái đò cầm hai lá/dấu hỏi; nhịp 5 không đánh số ①②③ trên từng hộp; nhịp 13 cartouche không màu đỏ son, không thấy con ấn đỏ góc tranh. Nghĩa không đổi.
   - **m4 (75-80s, nhịp 14):** phong thư treo sát tay Cam và đè lên mép trên ô nước (≈34px); chồng bát ở góc trái lơ lửng. Không đè chữ.
   - **m5 (nhịp 13, ≈1:10.5-1:15.7):** câu OPINION không có cụm đánh dấu "theo mình" trên chữ; con người cân nhắc (theo quy ước series chấp nhận được). Trong caption đã mở bằng "Theo mình".
   - **m6 (SRT):** ngắt dòng giữa cụm và nhiều dòng >42 ký tự nếu dùng SRT tải lên (phụ đề cháy đã ổn).
   - **m7 (publish.md):** dòng "Chờ QA và nghe toàn bộ TTS" của bản nháp cũ; **đã xử lý** bằng file này (bản nháp cũ đã được thay).
   - Ghi chú tài liệu (không phải lỗi video): header `script.vi.md` vẫn ghi "timeline cũ kết thúc 88s" trong khi video thật 83.46s; không dùng con số 88s trong caption. fact-check.md giữ nguyên các vòng lịch sử (v1 với 348 âm tiết, đã được sửa ở v2/v3).
6. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng, dán nguyên văn. Việc QA kiểm lại mô tả khi có `publish.md` (qa.md: "Disclaimer mô tả") cần làm lại trên bản này.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04; qa.md: PASS có ghi chú). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
8. **Mở lại các link nguồn** (S1, S3, S4, S5, S6) trước khi dán; link chưa được kiểm lại bởi agent chuẩn bị bài. Nếu muốn caption gọn, bỏ dòng "Nguồn" ở Facebook và giữ một URL S1 ở TikTok; phần đầy đủ để ở mô tả YouTube/pin comment.
9. **Ảnh bìa:** chọn thủ công khung hook ở khoảng 1-3s (xem "Thông tin chung").
10. **Chọn lịch đăng;** sau khi đăng, người điền URL vào `status.yaml > published` (tiktok, youtube_shorts, facebook_reels).
