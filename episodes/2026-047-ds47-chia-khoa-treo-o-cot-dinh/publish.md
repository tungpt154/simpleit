# Publish — 2026-047-ds47-chia-khoa-treo-o-cot-dinh

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** cho script v1.3 sau kiểm lại độc lập ngày 2026-11-09 (concept xóm; 0 blocker/major); đối chiếu báo cáo `fact-check.md` mục «Kiểm lại độc lập v1.3 — 2026-11-09».
- Bản MP4 hiện hành: MD5 **80615f24aaf1f819bb0a39f0e2cbe7bd**, 85,250 giây; xem `exports/render-log.json` (`rendered_at` 2026-11-09T10:12:26Z).
- QA trong `status.yaml` khi soạn: **pending**. Không có `qa.md` của bản hiện hành. Không dùng kết luận QA của tập khác làm bằng chứng bản này đã đạt.
- Chưa chuyển publish-ready cho đến khi hai gate passed, các mục xem/nghe hoàn tất. File này là bộ metadata được chuẩn bị sẵn.
- Thời gian dưới lấy từ `assets/audio/vo.vi/vo.json` bản 84,73 giây, sau khi thêm khoảng nghỉ đọc overlay; cột thời gian trong script là ước lượng lịch sử.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–85,250 giây. ASR không thay thế nghe xác nhận. `pronunciation.tsv` có **secrets management**, **API key**, **rotation** ở trạng thái `ear?`; **least privilege** ghi `ok` nhưng vẫn phải nghe trên bản thu này.

- [ ] 0.00–2.16s, nhịp 1: “Mã khoá kho lương, khắc ngay trên cột đình.”
- [ ] 2.46–5.18s, nhịp 2: “Ở xóm Chợ, bốn phường ngày ngày lấy hàng ở kho.”
- [ ] 5.48–8.76s, nhịp 3: “Chú Tào hay quên, nên khắc mã lên cột, chép vào sổ mọi phường.”
- [ ] 9.06–12.50s, nhịp 4: “Ít thợ thì tiện. Thợ đông dần, người nghỉ từ mùa trước vẫn thuộc mã.”
- [ ] 12.80–15.84s, nhịp 5: “Một mã mở cả kho. Kho hao gạo, không biết lộ từ đâu.”
- [ ] 16.14–20.38s, nhịp 6: “Chú Tào bào chữ trên cột. Cụ Bá: «Sổ các phường còn đó. Phải đổi khoá.»”
- [ ] 20.68–27.56s, nhịp 7: “Cụ Bá đặt hòm giữ chìa, có người giữ. Phường trình thẻ bài, lấy chìa, người giữ ghi sổ. Mỗi phường một chìa riêng, chỉ mở gian mình cần.”
- [ ] 28.41–33.53s, nhịp 8: “Chìa đổi theo mùa, đổi khi có thợ nghỉ, và đổi ngay khi thấy dấu hiệu lộ. Giá: phiền hơn.”
- [ ] 34.18–40.74s, nhịp 9: “Trong hệ thống, đây là secrets management. Bí mật là mật khẩu, khoá, API key mà chương trình dùng để vào hệ thống khác.”
- [ ] 41.89–46.29s, nhịp 10: “Mã trên cột là bí mật viết chết vào mã nguồn, file cấu hình: ai đọc được là vào được.”
- [ ] 46.59–50.75s, nhịp 11: “Hòm chìa là nơi cất bí mật, kiểm bên xin là ai rồi mới trao, ghi mọi lần lấy.”
- [ ] 51.05–55.37s, nhịp 12: “Mỗi service một bí mật riêng, chỉ đủ quyền cho việc của nó: least privilege.”
- [ ] 55.67–61.67s, nhịp 13: “Bí mật của service nên đổi định kỳ: rotation. Có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay.”
- [ ] 62.72–68.08s, nhịp 14: “Cái giá: nơi giữ bí mật thành chỗ phải canh rất kỹ. Và service phải chứng minh mình là ai mới được trao.”
- [ ] 69.03–73.67s, nhịp 15: “Khác với làng ở chỗ: trong hệ thống, người giữ hòm là chương trình; tốt nhất không ai nhìn thấy chìa.”
- [ ] 74.42–76.50s, nhịp 16: “Chìa khoá ai cũng biết thì không còn là chìa khoá.”
- [ ] 77.65–81.81s, nhịp 17: “Nhưng rồi… không lấy được chìa, kẻ gian trộm luôn bản sao sổ nợ ở làng bên.”
- [ ] 82.41–84.73s, nhịp 18: “Follow kênh và ấn thích để không bỏ lỡ video mới!”

Nghe kỹ nhịp 1 (mã, cột đình), 3 (Chú Tào), 6 (Tào, Cụ Bá, phường), 7 (hòm chìa, thẻ bài), 9 (**secrets management**, **API key**), 10 (mã nguồn), 11 (hòm chìa), 12 (**least privilege**), 13 (**rotation**), 15 (Khác với làng), 16 (chìa khoá): ASR từng nhận nhầm các đoạn này. Đó là điểm cần nghe, chưa phải kết luận TTS sai. Kiểm cả nhạc không lấn lời, khoảng nghỉ đọc chữ và phụ đề theo âm thanh. Khi đổi take phải đồng bộ VO JSON, SRT, burn-in, render và QA lại.

## Thông tin chung

- Tập **47/60**, mùa 2, chương III; “Chìa khoá treo ở cột đình”. Khái niệm: secrets management, hard-coded credentials, API key, rotation, least privilege; phân biệt đổi bí mật dịch vụ với mật khẩu người dùng.
- MP4: `exports/2026-047-ds47-chia-khoa-treo-o-cot-dinh.vi.all.mp4`, 1080×1920, H.264/AAC, 24 fps theo ngoại lệ Lemo, 85,250 giây. `render-log.json` không ghi số đo LUFS/peak; mux nhắm −14 LUFS — xem kết quả QA độc lập trước đăng, không lấy số mục tiêu làm số đo.
- Phụ đề: `captions/ds47.vi.srt`, 35 cue theo bộ tạo hiện hành; đã có phụ đề cháy. Mốc cue đã căn bằng nhận dạng âm thanh thực từng nhịp (`video/words.json`); cần nghe/xem xác nhận. SRT SHA-256 khi soạn: `eb994389bf162f6b5d5d5eda98ded60c685199a369fb33dee0a63c904a4cc7e7`.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo; tổng 84,73 giây gồm khoảng nghỉ. Giấy phép và nguồn ở `CREDITS.md`/`assets/LICENSES.md`; quyền sử dụng TTS được chủ series xác nhận ngày 2026-10-26 trong publish-notes.
- Bìa gợi ý: `exports/poster.jpg`, trích hook tại 1,50s của bản MD5 `80615f24aaf1f819bb0a39f0e2cbe7bd`; đã xuất bằng ffmpeg, cần con người xem toàn khung 1080×1920 và kiểm crop nền tảng trước đăng.
- Theo hướng dẫn nội bộ: TikTok bật AI-generated; Facebook Reels bật khai báo AI; YouTube giữ ghi chú TTS và trả lời trung thực câu hỏi trong Studio. Chính sách/giao diện nền tảng chưa được xác minh mới ở lượt chuẩn bị này, người đăng kiểm lại.
- Lịch do con người chọn theo giờ Việt Nam. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Khi thiếu chỗ: rút diễn giải, bớt nguồn phụ; giữ ít nhất một link hạng A và cả hai dòng chân mô tả. Hashtag 5–6 thẻ, không dấu, chữ thường; riêng #Shorts viết hoa.
- Bốn phường, hòm chìa, «theo mùa» là chi tiết truyện minh hoạ. Không suy ra chu kỳ đổi, số dịch vụ, hay hiệu quả bảo mật định lượng.

### Nguồn

URL giữ nguyên theo `research/sources.md`; chưa mở kiểm lại các link trong lượt chuẩn bị metadata này. Nguồn đã được kiểm ở research/fact-check; người đăng mở lại trước khi dán.

| ID | Hạng | Tên / URL | Phạm vi hỗ trợ |
|---|---|---|---|
| S1 | A | MITRE CWE-798: Use of Hard-coded Credentials — https://cwe.mitre.org/data/definitions/798.html | Bí mật viết chết trong mã; ai đọc được thì vào được; cất ngoài mã, hạn quyền |
| S2 | A | MITRE CWE-260: Password in Configuration File — https://cwe.mitre.org/data/definitions/260.html | Mật khẩu trong file cấu hình; không chép đi khắp nơi |
| S4 | A | NIST SP 800-53 Rev. 5 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | IA-5 đổi authenticator; IA-5 i khi thành viên nhóm đổi; IA-5(7) không nhúng authenticator tĩnh; AC-6 least privilege |
| S5 | A | NIST SP 800-57 Part 1 Rev. 5 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf | Một khoá một mục đích; cryptoperiod; thu hồi khi lộ; kiểm danh tính trước khi trao; hạn chế người nhìn chìa |
| S6 | A | NIST SP 800-63B-4 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf | Không bắt đổi mật khẩu người dùng định kỳ; bắt đổi khi có bằng chứng lộ |

### Bám fact-check

- Đừng viết mật khẩu, khoá, API key chết vào mã nguồn hay file cấu hình. Ai đọc được file thì vào được tài nguyên đó. Xoá khỏi code chưa đủ: phải thu hồi/đổi bí mật.
- Cất bí mật ở nơi được bảo vệ; kiểm bên xin là ai rồi mới trao; ghi mọi lần lấy. Không nói «một kho duy nhất» hay «cất vào là xong».
- Mỗi service một bí mật riêng, chỉ đủ quyền cho việc của nó (least privilege). Không viết mọi thiệt hại đều bị chặn.
- Rotation định kỳ chỉ nói về **bí mật của service**. Mật khẩu người dùng: không bắt đổi định kỳ; chỉ bắt đổi khi có dấu hiệu lộ. Không gắn chữ «ngay» vào vế người rời nhóm; «ngay» chỉ khi có dấu hiệu lộ.
- Không đưa chu kỳ số (90 ngày, mỗi năm…). «Theo mùa» là thời gian làng, không phải cryptoperiod thật.
- `secret zero` chỉ là nhãn nhỏ trên màn hình (nguồn B); VO chỉ nói service phải chứng minh mình là ai. Không nói bài toán đã được giải hoàn toàn. Không nêu tên sản phẩm hay công ty.
- Nơi giữ bí mật phải canh **rất kỹ**, không viết «kỹ nhất» hay bảo vệ tuyệt đối.
- Nội dung bảo mật chỉ phòng thủ: không mô tả cách tìm, lấy hay dùng bí mật bị lộ.
- Chuyện làng là ASSUMPTION hư cấu. Câu kết là OPINION của series; khi dùng trong caption mở bằng “Theo mình”. Không thêm sự cố hoặc số liệu thật ngoài video.

## TikTok

```text
Chú Tào khắc mã kho lương lên cột đình, chép vào sổ mọi phường. Ít thợ thì tiện; thợ đông, người nghỉ vẫn thuộc mã. Một mã mở cả kho.

Trong hệ thống, đây là secrets management: đừng viết mật khẩu, khoá, API key chết vào mã hay cấu hình. Cất ở nơi được bảo vệ, kiểm bên xin rồi mới trao, ghi mọi lần lấy. Mỗi service một bí mật, chỉ đủ quyền cần — least privilege. Bí mật dịch vụ nên đổi định kỳ (rotation); có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay. Mật khẩu người dùng thì không bắt đổi định kỳ.

Theo mình: Chìa khoá ai cũng biết thì không còn là chìa khoá.

Nguồn: MITRE CWE-798
https://cwe.mitre.org/data/definitions/798.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #baomat #secrets #hethong #laptrinh
```

Bật AI-generated theo hướng dẫn nội bộ; xem crop hook và chữ trước đăng. Bản EN tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Chìa khoá treo ở cột đình: secrets management (Đình Sinh #47)**

Biến thể: **Mỗi service một bí mật, chỉ đủ quyền cần (Đình Sinh #47)**

Hai tiêu đề đều dưới 100 ký tự.

```text
Chú Tào khắc mã kho lương lên cột đình, chép vào sổ mọi phường. Ít thợ thì tiện; thợ đông, người nghỉ vẫn thuộc mã. Một mã mở cả kho.

Trong hệ thống, đây là secrets management: đừng viết mật khẩu, khoá, API key chết vào mã hay cấu hình. Cất ở nơi được bảo vệ, kiểm bên xin rồi mới trao, ghi mọi lần lấy. Mỗi service một bí mật, chỉ đủ quyền cần — least privilege. Bí mật dịch vụ nên đổi định kỳ (rotation); có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay. Mật khẩu người dùng thì không bắt đổi định kỳ.

Theo mình: Chìa khoá ai cũng biết thì không còn là chìa khoá.

Nguồn: MITRE CWE-798
https://cwe.mitre.org/data/definitions/798.html
NIST SP 800-53 Rev. 5
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
NIST SP 800-57 Part 1 Rev. 5
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf
NIST SP 800-63B-4
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #baomat #secrets #hethong #laptrinh #Shorts
```

Tải SRT bản hiện hành, xem tránh phụ đề kép khi bật CC; giữ ghi chú TTS và trả lời trung thực các câu hỏi khai báo AI trong Studio. Bản EN tạm dừng.

## Facebook Reels

```text
Chú Tào khắc mã kho lương lên cột đình, chép vào sổ mọi phường. Ít thợ thì tiện; thợ đông, người nghỉ vẫn thuộc mã. Một mã mở cả kho.

Trong hệ thống, đây là secrets management: đừng viết mật khẩu, khoá, API key chết vào mã hay cấu hình. Cất ở nơi được bảo vệ, kiểm bên xin rồi mới trao, ghi mọi lần lấy. Mỗi service một bí mật, chỉ đủ quyền cần — least privilege. Bí mật dịch vụ nên đổi định kỳ (rotation); có người rời nhóm thì đổi; có dấu hiệu lộ thì đổi ngay. Mật khẩu người dùng thì không bắt đổi định kỳ.

Theo mình: Chìa khoá ai cũng biết thì không còn là chìa khoá.

Nguồn: MITRE CWE-798
https://cwe.mitre.org/data/definitions/798.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #baomat #secrets #hethong #laptrinh
```

Bật công cụ khai báo AI theo hướng dẫn nội bộ; giữ hai dòng chân mô tả khi rút caption. Bản EN tạm dừng.

## Câu hỏi ghim và nội dung ghim

**Câu hỏi:** Xoá API key khỏi mã nguồn rồi thì có cần đổi key không?

**Nội dung ghim:** Có. Xoá khỏi code chưa đủ. Theo GitHub Docs, bước đầu với bí mật bị lộ là thu hồi và/hoặc xoay (rotate) secret; chỉ viết lại lịch sử kho mã thì bản cũ vẫn có thể còn chỗ khác. NIST SP 800-57: nếu khoá đã lộ thì cryptoperiod không còn được coi là hợp lệ, phải ngừng dùng và thu hồi. Rotation định kỳ trong tập này nói về bí mật **của service**, không áp quy tắc đó cho mật khẩu người dùng: NIST SP 800-63B-4 không bắt đổi mật khẩu subscriber định kỳ, nhưng bắt đổi khi có bằng chứng authenticator đã bị lộ. Nguồn: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository (S11), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf (S5), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf (S6).

Khi trả lời comment, giữ giới hạn này, không hứa bảo mật tuyệt đối, không đưa chu kỳ số, không áp rotation dịch vụ cho mật khẩu người dùng. Không đưa hướng dẫn tìm hay dùng bí mật bị lộ, không khẳng định một sản phẩm cụ thể có hành vi nào khi chưa kiểm tài liệu của sản phẩm.

## Gợi ý tập tiếp theo

Tập 48: **Mất sổ là lộ cả làng** — cửa kho khoá chắc, chìa giữ kỹ, mà nợ từng nhà vẫn lọt vào tay người lạ; câu chuyện về mã hoá dữ liệu lúc nằm yên. Teaser theo script/outline hiện hành, không hứa lịch phát hành, không nói cất chìa vào hòm thì sổ đã an toàn.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 bản MP4 nêu trên và hai gate hiện hành; hoàn tất QA bản này, không đăng khi `qa` còn pending.
2. Nghe và xem toàn bộ 0–85,250 giây; đánh dấu checklist, đặc biệt **secrets management** (34,18s), **API key** (34,18s), **least privilege** (51,05s), **rotation** (55,67s). Xử lý mọi lời đọc sai trước khi đăng.
3. Kiểm overlay kỹ thuật nhịp 9–15 (secrets management, CWE, secrets manager, least privilege, rotation, secret zero) đủ thời gian đọc; «ngay» chỉ gắn vế dấu hiệu lộ; không có con số chu kỳ trên hình. Xem kết quả QA để xác định lỗi nào còn mở.
4. Preview trên từng app; chữ và phụ đề không bị UI che, không chồng nhau, đủ thời gian đọc, tâm bố cục x=540. Kiểm phụ đề cháy khớp SRT và âm thanh, không bật phụ đề tự động chồng thêm ngoài ý muốn.
5. Mở các nguồn A trong caption, kiểm URL; giữ nguồn và hai dòng chân mô tả khi chỉnh caption. Không thêm số liệu, chu kỳ đổi, tên sản phẩm, hay hứa bảo mật tuyệt đối.
6. Kiểm khai báo AI theo giao diện/chính sách hiện hành, chọn bìa/crop và tải SRT đúng phiên bản; bản tiếng Anh vẫn tạm dừng.
7. Con người chọn lịch và tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml: published`.
