# Publish — 2026-031-ds31-thu-gui-lang-khong-biet-duong

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào (đúng như `status.yaml`, cập nhật 2026-11-03): `gates.fact_check: passed` (re-check v6, 2026-11-03: 0 blocker, 0 major, 3 minor mới V6-1..V6-3, còn các minor v4/v5 chưa xử lý); **`gates.qa: pending`** (stage `qa`). `qa.md` (re-check cuối 2026-11-03): Q1-Q5 đã resolved (Q1-Q3 là major hình, Q4-Q5 minor); **Q6 còn mở: chưa ai nghe toàn bộ giọng đọc** (QA không có khả năng nghe trực tiếp), nên chưa kết luận pass. Không còn blocker/major hình nào đang mở trong `qa.md`. Việc cần người nghe: toàn bộ VO, nhất là nhịp 1-6, 11, 14, 16. **Chưa được đăng khi QA gate chưa `passed`.**

## ĐIỀU KIỆN TRƯỚC KHI ĐĂNG: Q6 nghe tai toàn bộ lời đọc (qa.md)
Reviewer QA không nghe được audio; ASR chỉ là proxy tìm chỗ cần nghe. Người nghe toàn bộ video cuối, ghi kết quả vào `qa.md` để QA đặt gate `passed`. Nghe thấy lỗi rõ (đọc sai thuật ngữ, từ đồng âm, nhạc lấn giọng, câu bị bỏ) thì **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **Thuật ngữ (qa.md Q6):** DNS (nhịp 8 ≈32.7-36.1s; TTS đọc theo phiên âm "đi-en-ét", chỉ có trong `tts_text`, chữ hiển thị vẫn là DNS), zone, delegation ("uỷ quyền"), authoritative (nhịp 11 ≈46.5-55.5s), resolver, TTL, cache (nhịp 12 ≈55.5-62.6s). Mỗi từ phải nghe ra tự nhiên và phân biệt được.
- [ ] **Nhịp 1-6 (≈0-28.2s):** câu mở "Các xóm bắt đầu buôn bán với nhau. Và thư bắt đầu đi lạc."; nhịp 2 "Làng giờ có năm xóm. Cam giờ trông trạm thư." (nhịp ngắn, ≈2.8s, cho 6 âm tiết VO kèm cartouche; fact-check v3 ghi để QA nghe có kịp không); nhịp 3-4 sau lần thu lại v2.4 ("Ông Sành ở quầy nào, người đưa tin tự nhớ." / "Rồi ông Sành dời quầy đi chỗ khác. Ai qua chỗ cũ thì gặp quầy trống."); nhịp 5-6 ("Sổ đình chỉ ghi: quầy xóm Gốm, hỏi xóm Gốm"). Kiểm tên "Sành" và "Gốm" không bị ASR/TTS đọc lệch.
- [ ] **Nhịp 11 (≈46.5-55.5s):** qa.md ghi ASR bỏ phần đầu câu nhưng crop 0-5.6s nhận được; phải nghe cả câu "DNS chia theo vùng — zone. Hỏi tên vùng dưới, vùng trên chỉ đáp: hỏi chỗ kia — uỷ quyền, delegation. Bản ghi gốc do máy chủ authoritative của vùng giữ." có đủ, không mất đầu câu.
- [ ] **Nhịp 14 (≈67.0-71.4s):** "Khác với làng ở chỗ: DNS cho biết địa chỉ; chọn đường là việc của định tuyến." Nghe rõ "địa chỉ" và "chọn đường là việc của định tuyến" (fact-check #18/N1 từng lo nghe nhầm ở câu này).
- [ ] **Nhịp 16 + outro (≈75.1-82s):** "Nhưng rồi… quầy xóm Gốm mở theo mẻ lò, hết hàng là đóng." và câu chốt "Follow kênh và ấn thích để không bỏ lỡ video mới!" (cue 30, bắt đầu ≈78.9s) đọc tự nhiên.
- [ ] **Từ đồng âm, nhạc:** nhạc đàn tranh không lấn lời ở bất kỳ câu nào; **đúng một tiếng mõ** ở nhịp 8 (≈32.7s, lúc lật sang mặt sau); ngắt nhịp ở dấu "—" (nhịp 11) tự nhiên.
- Ghi chú: `assets/audio/` của tập này không cho tôi đọc được file `pronunciation.tsv` (không tìm thấy ở đường dẫn dự kiến), nên **không** có trạng thái `ear?`/`ear-ok` để dẫn ở đây; chỉ dùng danh sách trong `qa.md` Q6 phía trên.

## Thông tin chung
- File đăng: `exports/2026-031-ds31-thu-gui-lang-khong-biet-duong.vi.all.mp4` · thông số **theo qa.md** (re-check cuối 2026-11-03, ffprobe/loudnorm do reviewer chạy): 81.833333s, 1080x1920, **24 fps**, H.264 High yuv420p, AAC 48 kHz stereo, 15.143.307 byte; **-14.05 LUFS** (input_i), true peak **-1.70 dBTP**, LRA 1.70 LU; blackdetect 1964 frame không có khoảng đen. Tôi không chạy được lệnh nên không tự đo lại. **Nếu video được dựng lại sau khi nghe tai, mọi số đo trên (độ dài, mốc thời gian) phải kiểm lại.**
- Phụ đề: `captions/ds31.vi.srt` (**30 cue** đếm từ file: cue 1-29 là 16 nhịp VO, cue 30 là outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; không cue nào chồng thời gian; cue cuối kết thúc 1:21.5). qa.md ghi "29 cue" và `check-layout.mjs` 0 cue quá 2 dòng, 0 dưới 1.2s, 0 overlap; chênh 1 cue là cue outro (xem "Điểm lệch" trong báo cáo bàn giao).
- Tập 31/60 (mở mùa 2), "Thư gửi làng không biết đường"; khái niệm chính: **DNS / naming** (tên khác địa chỉ; DNS tra tên theo vùng, mỗi vùng tự giữ bản ghi của mình); liên quan: phân cấp và uỷ quyền (delegation), authoritative, TTL (mức tối đa), resolver cache, DNS khác routing (định tuyến).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 30). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước (giữ ít nhất một URL hạng A nếu còn chỗ), **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), sau khi QA gate `passed`.
- Hashtag viết không dấu, chữ thường như các tập trước; 5-6 thẻ, `#chuyenlangdinhsinh` đầu tiên. Nháp storyboard gồm 4 thẻ (#chuyenlangdinhsinh #dns #systemdesign #congnghe); bản dưới đây bổ sung thẻ chủ đề cho đủ 5-6. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty/nhà cung cấp DNS trong caption (video không có). **Không nêu số liệu kỹ thuật:** không đưa giá trị TTL "chuẩn/khuyến nghị", không "24-48 giờ", không số mili-giây, không đơn vị thời gian cho TTL (video không nêu). Không nói "chỉ" cho DNS trả địa chỉ (DNS trả nhiều loại bản ghi; fact-check N1). Không viết DNS "chỉ đường" hay "tìm đường": chọn đường là việc của định tuyến. Không nêu DNSSEC, anycast, các loại bản ghi (ngoài phạm vi brief). Chỉ nhắc tên miền ví dụ `example.com` (RFC 2606, có trên hình).
- **Ảnh bìa / thumbnail:** khung hook (người đưa tin cầm thư "Gửi ông Sành" trước chỗ quầy trống, tiêu đề "Các xóm buôn với nhau — thư bắt đầu đi lạc"; qa.md đã xem khung 1.5s: hook đọc được khi tắt tiếng). Nên chọn bìa thủ công ở khoảng **1.5s**, hoặc khung 8s (thư và quầy), xem trong khung UI nền tảng; chữ không bị che bởi UI.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-11-01; **chưa kiểm link** trong lần soạn này vì không có công cụ web)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | RFC 1034, "Domain Names: Concepts and Facilities" (https://www.rfc-editor.org/rfc/rfc1034.txt) | caption (cả 3), YouTube, pin comment (HOSTS.TXT §2.1; zone, referral, authoritative §4; TTL §3.6; cache §5.1) |
| S4 | **A** | RFC 2181, "Clarifications to the DNS Specification", §8 (https://www.rfc-editor.org/rfc/rfc2181.txt) | YouTube, Facebook, pin comment (TTL là mức tối đa, không bắt buộc) |
| S3 | **A** | RFC 9499, "DNS Terminology" (https://www.rfc-editor.org/rfc/rfc9499.txt) | YouTube, pin comment (delegation, referral, TTL, recursive resolver) |
| S2 | **A** | RFC 1035, "Domain Names: Implementation and Specification" (https://www.rfc-editor.org/rfc/rfc1035.txt) | YouTube (TTL §3.2.1; bản ghi A §3.4.1) |
| S6 | **A** | Shoch, IEN 19, "A note on Inter-Network Naming, Addressing, and Routing", 1978 (https://history.rfc-editor.org/ien/ien19.txt; URL cũ `https://www.rfc-editor.org/ien/ien19.txt` chuyển hướng 302 tới đây) | YouTube, pin comment (tên = tìm ai, địa chỉ = ở đâu, đường = đi thế nào) |
| S8 | **A** | RFC 791, "Internet Protocol", §1.4 (https://www.rfc-editor.org/rfc/rfc791.txt) | YouTube (chọn đường là routing) |
| S7 | **A** | RFC 1498, "On the Naming and Binding of Network Destinations" (https://www.rfc-editor.org/rfc/rfc1498.txt) | không đưa vào caption (bổ trợ S6) |
| S9 | **A** | RFC 952, "DoD Internet Host Table Specification" (https://www.rfc-editor.org/rfc/rfc952.txt) | không đưa vào caption (bổ trợ nhịp 10) |
| S5 | **A** | RFC 8767, "Serving Stale Data to Improve DNS Resiliency" (https://www.rfc-editor.org/rfc/rfc8767.txt) | không đưa vào caption (sắc thái, không lên VO) |
| S10 | **A** | RFC 2606, "Reserved Top Level DNS Names" (https://www.rfc-editor.org/rfc/rfc2606.txt) | không đưa vào caption (`example.com` là tên dành cho ví dụ) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này** (S1-S10 đều hạng A; S11 RFC 2308 có trong sources.md nhưng không được dùng trong script/fact-check nên không đưa vào). Không chép ID từ tập khác.
- **Lưu ý URL:** dùng đúng URL trong `research/sources.md` (đuôi `.txt`, bản chính thức). Bản nháp cũ trong storyboard dùng đuôi `.html` và anchor `#section-8`; các URL đó **không** có trong sources.md nên không dùng ở đây. Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (`gates.fact_check: passed`, re-check v6), không thêm khẳng định mới:
  - tên và địa chỉ là hai thứ khác nhau: tên cho biết tìm ai, địa chỉ cho biết ở đâu (S6, S7); "DNS tra từ tên ra địa chỉ" là đơn giản hoá chấp nhận được, không nói DNS **chỉ** trả địa chỉ (S1 §3.6, S2 §3.4.1);
  - internet thời đầu dùng một tệp chung HOSTS.TXT, máy nào cũng tải về; đổi gì cũng phải chờ nơi giữ tệp sửa (S1 §2.1, S9);
  - DNS chia theo vùng (zone); với tên thuộc vùng dưới, vùng trên chỉ đáp "hỏi chỗ kia" (uỷ quyền, delegation, referral); bản ghi gốc do máy chủ authoritative của vùng giữ (S1 §4.1-4.3, S3). Không viết "nơi duy nhất có địa chỉ" (vùng trên vẫn giữ địa chỉ máy chủ tên của vùng dưới, fact-check #12);
  - mỗi bản ghi có TTL, hạn nhớ **tối đa**, do bên giữ bản ghi (vùng gốc) đặt; resolver nhớ tạm trong cache cho nhanh (S1 §3.6, §5.1; S2 §3.2.1; S3; S4 §8). Không viết TTL là hạn "bắt buộc";
  - đổi địa chỉ không có hiệu lực ngay ở **mọi nơi**: nơi đã nhớ bản cũ **có thể** dùng tới hết hạn; nếu biết trước sẽ đổi, có thể hạ TTL từ trước (S1 §2.3, §3.6; S4 §8). Không viết "chắc chắn", không viết "phải chờ 24-48 giờ";
  - cái giá: hỏi qua nhiều nơi thì lâu hơn; bản cũ còn dùng tới hết hạn (S1 §2.3, §3.6, §5.1). "Hai nơi" trong chuyện làng là đơn giản hoá (thực tế thường từ ba tầng); không nêu con số tầng ngoài cây `.` → `com` → `example.com` trên hình;
  - DNS cho biết địa chỉ; chọn đường là việc của định tuyến (S6, S7, S8 §1.4, S1 §2.2). Tên tập dùng "đường" theo nghĩa đời thường, không có nghĩa DNS chỉ đường;
  - câu kết "Nhớ tên thì dễ. Nhớ chỗ ở thì phải biết lúc nào cần hỏi lại." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình";
  - **Không** viết "thay đổi DNS lan truyền mất 24-48 giờ"; **không** nêu giá trị TTL chuẩn; **không** ngụ ý DNS không xử lý được thay đổi nhanh (teaser chỉ kể quầy mở/đóng theo mẻ; TTL có thể rất ngắn); **không** nêu nhà cung cấp DNS hay công cụ cụ thể; **không** dạy cấu hình DNS.
- Năm xóm (Chợ, Gốm, Chè, Chài, Lụa), Cam trông trạm thư, ông Sành, người đưa tin, quầy dời, sổ ở đình, "dùng đến ngày…", xóm Gốm là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Không dùng "thị trấn", "cả vùng", "làng bên/làng khác" cho các xóm, không nêu số dân (season-2 §1).

## TikTok
- **vi** — Caption:
  ```
  Thư ghi đúng tên ông Sành, nhưng ông đã dời quầy. Trong hệ thống, đó là DNS: tên cho biết tìm ai, địa chỉ cho biết ở đâu, DNS tra từ tên ra địa chỉ theo từng vùng. Mỗi bản ghi có TTL, hạn nhớ tối đa, nên đổi địa chỉ không có hiệu lực ngay ở mọi nơi. Theo mình, nhớ tên thì dễ, nhớ chỗ ở thì phải biết lúc nào cần hỏi lại. Nguồn: RFC 1034 https://www.rfc-editor.org/rfc/rfc1034.txt

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #dns #systemdesign #mangmaytinh #hocit
  ```
  Hashtag (5): #chuyenlangdinhsinh #dns #systemdesign #mangmaytinh #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈57 ký tự, dưới 100): `Thư gửi làng không biết đường — DNS, TTL và cache là gì?`
  - Có nhãn series nếu muốn: `Thư gửi làng không biết đường (Đình Sinh #31)` (≈46 ký tự).
- Mô tả:
  ```
  Các xóm bắt đầu buôn bán với nhau, và thư bắt đầu đi lạc. Thư chỉ ghi "gửi ông Sành"; ông Sành ở quầy nào thì người đưa tin tự nhớ. Rồi ông Sành dời quầy, ai qua chỗ cũ thì gặp quầy trống. Cam chép chỗ quầy bốn xóm vào một cuốn sổ ở đình, nhưng đổi gì cũng phải báo đình và sổ chép không kịp. Sổ đình chỉ còn ghi "quầy xóm Gốm, hỏi xóm Gốm"; xóm Gốm tự giữ trang ghi chỗ quầy của mình, tự ghi "dùng đến ngày…"; người đưa tin chép lại, quá ngày thì hỏi lại. Cái giá: hỏi hai nơi thì lâu hơn, và ai cầm trang cũ vẫn tìm chỗ cũ tới hết hạn.

  Trong hệ thống, đây là DNS, hệ thống tên miền. Tên cho biết mình tìm ai, địa chỉ cho biết nó ở đâu; DNS tra từ tên ra địa chỉ. Internet thời đầu dùng một tệp chung (HOSTS.TXT), máy nào cũng tải về, nên đổi gì cũng phải chờ nơi giữ tệp sửa. DNS chia theo vùng (zone): hỏi tên thuộc vùng dưới, vùng trên chỉ đáp "hỏi chỗ kia" (uỷ quyền, delegation); bản ghi gốc do máy chủ authoritative của vùng giữ. Mỗi bản ghi có TTL, hạn nhớ tối đa, do bên giữ bản ghi đặt; resolver, bên đi hỏi, nhớ tạm kết quả trong cache cho nhanh. Vì vậy đổi địa chỉ không có hiệu lực ngay ở mọi nơi: nơi đã nhớ bản cũ có thể dùng tới hết hạn. Nếu biết trước sẽ đổi, có thể hạ TTL từ trước. Khác với làng: DNS cho biết địa chỉ; chọn đường là việc của định tuyến (routing).

  Theo mình, nhớ tên thì dễ, nhớ chỗ ở thì phải biết lúc nào cần hỏi lại.

  Lưu ý: ông Sành, các xóm, người đưa tin, sổ ở đình và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật. Video không đưa ra giá trị TTL khuyến nghị, và chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình DNS.

  Nguồn tham khảo:
  - S1: RFC 1034, Domain Names: Concepts and Facilities (HOSTS.TXT, zone, uỷ quyền, TTL, cache): https://www.rfc-editor.org/rfc/rfc1034.txt
  - S2: RFC 1035, Domain Names: Implementation and Specification (TTL, bản ghi địa chỉ): https://www.rfc-editor.org/rfc/rfc1035.txt
  - S3: RFC 9499, DNS Terminology (delegation, referral, TTL, recursive resolver): https://www.rfc-editor.org/rfc/rfc9499.txt
  - S4: RFC 2181, Clarifications to the DNS Specification, mục 8 (TTL là mức tối đa): https://www.rfc-editor.org/rfc/rfc2181.txt
  - S6: IEN 19, A note on Inter-Network Naming, Addressing, and Routing (tên, địa chỉ, đường đi): https://history.rfc-editor.org/ien/ien19.txt
  - S8: RFC 791, Internet Protocol, mục 1.4 (chọn đường là routing): https://www.rfc-editor.org/rfc/rfc791.txt

  Chuyện làng Đình Sinh, tập 31/60, mở mùa 2. Tập sau: Quầy mở rồi lại đóng.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #dns #systemdesign #ttl #mangmaytinh #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #dns #systemdesign #ttl #mangmaytinh #Shorts
- Phụ đề: tải `captions/ds31.vi.srt` (phụ đề cháy đã có). SRT 30 cue, không cue nào chồng thời gian (khác ds30); cue 30 là outro. Một số cue ngắt giữa câu (vd. cue 3-4 "…gửi ông Sành. Ông" / "Sành…", cue 10-11 "dùng đến" / "ngày…", cue 15-16, cue 26-27 "địa" / "chỉ"); nếu tải lên phụ đề rời, xem hiển thị trên nền tảng (xem "Việc con người làm" #5).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Thư ghi đúng tên ông Sành, vậy mà người đưa tin vẫn đến chỗ quầy cũ, vì ông Sành đã dời quầy. Cam chép chỗ quầy bốn xóm vào một cuốn sổ ở đình, nhưng đổi gì cũng phải báo đình và sổ chép không kịp. Cuối cùng sổ đình chỉ ghi "hỏi xóm Gốm"; xóm Gốm tự giữ trang chỗ quầy của mình và ghi "dùng đến ngày…". Cái giá: hỏi hai nơi thì lâu hơn, và ai cầm trang cũ vẫn tìm chỗ cũ tới hết hạn.

  Trong hệ thống, đây là DNS, hệ thống tên miền. Tên cho biết tìm ai, địa chỉ cho biết ở đâu; DNS tra từ tên ra địa chỉ, theo từng vùng: vùng trên chỉ đáp "hỏi chỗ kia", bản ghi gốc do máy chủ authoritative của vùng giữ. Mỗi bản ghi có TTL, hạn nhớ tối đa, và resolver nhớ tạm trong cache, nên đổi địa chỉ không có hiệu lực ngay ở mọi nơi. DNS cho biết địa chỉ; chọn đường là việc của định tuyến.

  Theo mình, nhớ tên thì dễ, nhớ chỗ ở thì phải biết lúc nào cần hỏi lại.

  Tập 31/60 "Chuyện làng Đình Sinh", mở mùa 2. Các xóm, ông Sành và câu chuyện trong làng là minh hoạ. Tập sau: Quầy mở rồi lại đóng.

  Nguồn: RFC 1034, Domain Names: Concepts and Facilities https://www.rfc-editor.org/rfc/rfc1034.txt · RFC 2181, mục 8 (TTL là mức tối đa) https://www.rfc-editor.org/rfc/rfc2181.txt

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #dns #systemdesign #mangmaytinh #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #dns #systemdesign #mangmaytinh #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Bạn đã bao giờ đổi địa chỉ của một dịch vụ rồi vẫn thấy có nơi truy cập vào chỗ cũ chưa? Lúc đó bạn đoán nguyên nhân là gì và xử lý thế nào?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: RFC 1034, Domain Names: Concepts and Facilities https://www.rfc-editor.org/rfc/rfc1034.txt (S1, hạng A; HOSTS.TXT §2.1, zone và uỷ quyền §4, TTL §3.6, cache §5.1); RFC 2181 mục 8 https://www.rfc-editor.org/rfc/rfc2181.txt (S4, hạng A; TTL là mức tối đa, không bắt buộc); RFC 9499, DNS Terminology https://www.rfc-editor.org/rfc/rfc9499.txt (S3, hạng A); IEN 19 https://history.rfc-editor.org/ien/ien19.txt (S6, hạng A; tên, địa chỉ, đường đi là ba thứ khác nhau). Ông Sành, các xóm và câu chuyện trong phim chỉ là minh hoạ; video không đưa ra giá trị TTL khuyến nghị.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể (vd. một giá trị TTL hay thời gian "lan truyền" cụ thể) như một sự thật chung; không trả lời bằng "DNS mất 24-48 giờ để cập nhật" hay bất kỳ TTL "chuẩn" nào, vì tập này và nguồn không nói vậy. Comment hỏi "DNS chỉ đường" thì trả lời đúng ý video: DNS cho biết địa chỉ, chọn đường là việc của định tuyến. Comment hỏi cách cấu hình DNS cụ thể thì chỉ dẫn tới tài liệu chính thức của nhà cung cấp họ dùng, không đưa lệnh hay giá trị từ tập này.)

## Gợi ý tập tiếp theo
- **Tập 32: "Quầy mở rồi lại đóng"** (outline-s2 hàng 32; khớp "Tập sau: Quầy mở rồi lại đóng" trên hình nhịp 16 và VO "quầy xóm Gốm mở theo mẻ lò, hết hàng là đóng"). Chủ đề nội bộ outline là service discovery; caption ds31 **không** nhắc khái niệm đó, ngày đăng hay nội dung nào ngoài những gì video đã nói (quầy xóm Gốm mở theo mẻ lò, hết hàng là đóng). Chưa nói "DNS chậm" hay "DNS không xử lý được thay đổi nhanh".
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): sau khi đăng có thể ghim video này đầu danh sách phát "mùa 2".

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai toàn bộ lời đọc** theo checklist ở đầu file (qa.md Q6), rồi ghi kết quả vào `qa.md` để QA đặt `gates.qa: passed`. Chưa pass thì không đăng. Lỗi nghe thấy rõ thì báo lại để tạo lại VO nhịp tương ứng; nếu sửa VO/hình, dựng lại và cập nhật số đo ở "Thông tin chung".
2. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (nhịp 8-14, ≈32.7-71.4s); lật sang mặt sau ≈32.7s (một tiếng mõ) và quay về mặt trước ≈71.4s; safe zone phụ đề. qa.md ghi chữ chính nằm trong x60-900, y250-1470 trên các khung đã xem; storyboard đặt phụ đề y≈1300-1450, 44px, tối đa 2 dòng.
4. **Minor còn mở (liệt kê trung thực).** qa.md (Q1-Q5) đã resolved; các mục dưới đây là minor từ `fact-check.md` mà **qa.md re-check cuối không nhắc tới lại** nên tôi không xác nhận được đã xử lý hay chưa. Không chặn theo gate; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ (không cần tạo lại VO):
   - **V6-1 (nhịp 4, ≈10.0-14.4s):** chữ trên hình "Quầy dời — ai nhớ chỗ cũ thì lạc" lệch nhẹ với VO "Ai qua chỗ cũ thì gặp quầy trống" ("nhớ" so với "qua"); không mâu thuẫn, người nhớ chỗ cũ là tập con.
   - **V6-2 (nhịp 3-4, ≈6.0-14.4s):** script mô tả bong bóng ý nghĩ quầy gốm (nhịp 3) và "hai người đưa tin cầm thư đứng nhìn nhau" (nhịp 4); video thật (theo fact-check v6) chỉ có người đưa tin + quầy (nhịp 3) và quầy cũ gạch X + ông Sành (nhịp 4). Ý "người nhớ chỗ cũ đi lạc" chỉ có ở chữ tiêu đề.
   - **V6-3 / V5-3 (SRT):** tên "ông Sành" bị chẻ giữa cue 3 ("…Ông") và cue 4 ("Sành…") ở ≈6.0-8.0s; vài cue khác ngắt giữa cụm (cue 10-11 ≈23.2-25.1s, cue 15-16 ≈38.1s, cue 26-27 ≈1:09, "địa" / "chỉ"). Có thể ngắt lại cue sau "Sành." (sửa SRT, không cần dựng lại video nếu phụ đề rời).
   - **V5-1 (nhịp 6, ≈24s):** ô chữ nhật cạnh đồng hồ cát (bản chép "dùng đến ngày…" của người đưa tin) để trống. **V5-2 (nhịp 9 ≈36-41s, nhịp 14 ≈67-71s):** hộp "địa chỉ IP" (nhịp 9) và ô "ở đâu" (nhịp 14) để trống. Thẩm mỹ, không ảnh hưởng độ chính xác.
   - **V4-5 (nhịp 5, ≈14.4-19.9s):** cụ Bá không xuất hiện trên hình hay VO; người xem chỉ thấy "đình". Không sai, không vi phạm; caption cũng **không** nhắc cụ Bá.
   - **Tài liệu nội bộ (không lên video):** V4-6 (từ cũ "làng Gốm", "nơi trung tâm", "sổ đường đi chung" trong `brief.md`, `sources.md`, `notes.md`, `TREATMENT.md`) và V4-7 (ds32 và hàng 31 của `outline-s2.md` còn từ cũ như "nhớ đường", "đường cũ", "muốn tìm quầy xóm Gốm thì hỏi xóm Gốm"). Caption này theo script hiện tại, không theo chữ trong outline.
   - **Q5 (đã resolved):** tiêu đề chính đã dùng Alfa Slab One 64px; không còn việc.
5. **Phụ đề SRT:** 30 cue, không chồng thời gian. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu cue ngắt giữa câu khó đọc, ngắt lại theo V6-3.
6. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS, nguyên văn) trên cả ba nền tảng; không có số liệu TTL, không "24-48 giờ", không "DNS chỉ đường". qa.md ghi `publish.md` bản cũ là "nháp chờ QA"; bản này thay thế bản đó và **chưa được QA kiểm lại**, chuyển cho QA/người kiểm.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
8. **Mở lại các link nguồn** (S1-S4, S6, S8) trước khi dán; tôi không kiểm được link. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment (hoặc giữ ít nhất RFC 1034).
9. **Ảnh bìa:** chọn thủ công khoảng 1.5s (xem "Thông tin chung").
10. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
