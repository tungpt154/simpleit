# Publish — 2026-049-ds49-lo-sat-bi-danh-trao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** cho script v1.3 (concept xóm), kiểm lại 2026-11-09; đối chiếu `fact-check.md`.
- Bản MP4 hiện hành: MD5 **7ee34395e641d6cb16c0e75fd9f9ac22**, 85,292 giây; xem `exports/render-log.json` (render 2026-11-09T10:12:57Z).
- QA trong `status.yaml`: **pending**. Không chuyển publish-ready cho đến khi hai gate passed, các mục xem/nghe hoàn tất. File này là bộ metadata được chuẩn bị sẵn.
- Thời gian dưới lấy từ `assets/audio/vo.vi/vo.json` bản 84,80 giây (đã thêm khoảng nghỉ đọc overlay); cột thời gian trong script là ước lượng lịch sử.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–85,292 giây. ASR không thay thế nghe xác nhận. `pronunciation.tsv` có `software supply chain`, `SBOM`, `dependency` ở trạng thái `ear?`.

- [ ] 0.00–2.88s, nhịp 1: “Dao gãy cả loạt… mà không ai biết làm từ lô sắt nào.”
- [ ] 3.18–6.62s, nhịp 2: “Phường rèn mua sắt lò xa. Lô về ngày một nhiều, qua nhiều tay buôn.”
- [ ] 6.92–11.72s, nhịp 3: “Giữa đường, một lô bị tráo bằng sắt kém. Dao gãy hàng loạt, không rõ mẻ nào, thu hồi hết.”
- [ ] 12.02–18.34s, nhịp 4: “Lò sắt ghi mã tóm tắt từng lô vào bản kê, đóng dấu. Phường rèn so dấu với mẫu ở đình, so lô với bản kê.”
- [ ] 19.44–24.08s, nhịp 5: “Bản kê không dấu thì tráo lô, tráo luôn bản kê. Phường ghi sổ: mẻ nào dùng lô nào.”
- [ ] 24.38–27.50s, nhịp 6: “Giá: tốn công ghi chép. Dấu đúng, sắt vẫn phải thử.”
- [ ] 27.80–34.12s, nhịp 7: “Trong hệ thống, đây là software supply chain, chuỗi cung ứng phần mềm. Phần mềm dùng thư viện bên khác; mỗi khâu có thể bị sửa.”
- [ ] 35.32–39.96s, nhịp 8: “Bản kê là danh sách mã tóm tắt, hash. Mã phải lấy qua kênh tin cậy, hoặc được ký.”
- [ ] 41.46–44.98s, nhịp 9: “Dấu là chữ ký số của nơi làm; khoá để kiểm phải lấy từ nơi tin cậy.”
- [ ] 45.28–48.56s, nhịp 10: “Ghim phiên bản kèm mã tóm tắt để máy từ chối file không khớp.”
- [ ] 49.66–57.10s, nhịp 11: “Sổ mẻ dao là SBOM, danh mục thành phần. Lỗ hổng mới thì tra được nhanh sản phẩm nào có nó, nếu danh mục đủ và cập nhật.”
- [ ] 57.80–60.04s, nhịp 12: “Giá: thành phần đổi là phải cập nhật danh mục.”
- [ ] 61.04–63.68s, nhịp 13: “Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn.”
- [ ] 64.78–71.66s, nhịp 14: “Khác với làng ở chỗ: thư viện có thể dùng thư viện khác, nhiều tầng. Danh mục nên ghi cả lô của lô; chỗ chưa biết, ghi chưa biết.”
- [ ] 71.96–76.12s, nhịp 15: “Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.”
- [ ] 77.32–81.88s, nhịp 16: “Nhưng rồi… lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa.”
- [ ] 82.48–84.80s, nhịp 17: “Follow kênh và ấn thích để không bỏ lỡ video mới!”

Nghe kỹ nhịp 7 (software supply chain), 8 (hash), 9 (chữ ký số), 11 (SBOM), 13 (hợp lệ), 14 (Khác với làng). ASR từng nhận nhầm các đoạn này. Đó là điểm cần nghe, chưa phải kết luận TTS sai. Kiểm cả nhạc không lấn lời, khoảng nghỉ đọc chữ và phụ đề theo âm thanh. Khi đổi take phải đồng bộ VO JSON, SRT, burn-in, render và QA lại.

## Thông tin chung

- Tập **49/60**, mùa 2, chương III; “Lô sắt bị đánh tráo”. Khái niệm: software supply chain, hash, digital signature, ghim phiên bản, SBOM.
- MP4: `exports/2026-049-ds49-lo-sat-bi-danh-trao.vi.all.mp4`, 1080×1920, H.264/AAC, 24 fps theo ngoại lệ Lemo, 85,292 giây. Mux: −14,0 LUFS, peak −1,6 dBFS.
- Phụ đề: `captions/ds49.vi.srt`, 32 cue; đã có phụ đề cháy. Mốc cue căn bằng nhận dạng âm thanh thực từng nhịp (`video/words.json`); cần nghe/xem xác nhận.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo; tổng 84,80 giây gồm khoảng nghỉ. Giấy phép và nguồn ở `CREDITS.md`/`assets/LICENSES.md`; quyền sử dụng TTS được chủ series xác nhận ngày 2026-10-26 trong publish-notes.
- Bìa gợi ý: `exports/poster.jpg`, trích hook tại 1,44s của bản MD5 `7ee34395e641d6cb16c0e75fd9f9ac22`; đã xem toàn khung 1080×1920, cần con người chọn và kiểm crop nền tảng trước đăng.
- Theo hướng dẫn nội bộ: TikTok bật AI-generated; Facebook Reels bật khai báo AI; YouTube giữ ghi chú TTS và trả lời trung thực câu hỏi trong Studio. Chính sách/giao diện nền tảng chưa được xác minh mới ở lượt chuẩn bị này, người đăng kiểm lại.
- Lịch do con người chọn theo giờ Việt Nam. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Khi thiếu chỗ: rút diễn giải, bớt nguồn phụ; giữ ít nhất một link hạng A và cả hai dòng chân mô tả. Hashtag 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đầu tiên, riêng `#Shorts` viết hoa.
- Lô sắt, mẻ dao, bản kê là chi tiết truyện minh hoạ. Không suy ra số thành phần, tỉ lệ lỗ hổng hay hiệu quả bảo mật định lượng.

### Nguồn

URL giữ nguyên theo `research/sources.md`; chưa mở kiểm lại các link trong lượt chuẩn bị metadata này. Nguồn đã được kiểm ở research/fact-check; người đăng mở lại trước khi dán.

| ID | Hạng | Tên / URL | Phạm vi hỗ trợ |
|---|---|---|---|
| S1 | A | NIST SP 800-218 SSDF v1.1 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf | Thành phần bên thứ ba, hash trên kênh tin cậy, cập nhật provenance/SBOM |
| S3 | A | SLSA v1.2 About — https://slsa.dev/spec/v1.2/about | Mỗi khâu trên chuỗi cung ứng có thể bị sửa; chữ ký ≠ chất lượng / tin nhà sản xuất |
| S5 | A | NTIA SBOM Minimum Elements 2021 — https://www.ntia.gov/sites/default/files/publications/sbom_minimum_elements_report_0.pdf | SBOM, tra nhanh hơn nếu đủ và cập nhật, lô của lô, chỗ chưa biết |
| S7 | A | FIPS 186-5 — https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf | Chữ ký số phát hiện sửa và xác thực người ký; khoá phải đúng chủ |

### Bám fact-check

- Phần mềm dùng thành phần của bên khác; mỗi khâu từ mã nguồn đến phân phối có thể bị sửa. Không đổ riêng cho mã nguồn mở, không có số liệu.
- Hash phát hiện thay đổi; mã lấy cùng đường với file chống hỏng, không chống tráo. Mã phải lấy qua kênh tin cậy hoặc được ký.
- Chữ ký chứng minh ai giữ khoá đã ký và chưa bị sửa từ lúc ký. Khoá kiểm phải lấy từ nơi tin cậy. Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn.
- Ghim phiên bản kèm hash để máy từ chối file lệch. Có công cụ phải tự bật chế độ kiểm. Ghim giữ đúng bản đã chọn, không làm bản ấy tốt lên.
- SBOM giúp tra nhanh hơn sản phẩm nào có thành phần, nếu danh mục đủ và cập nhật. Có thành phần ≠ chắc chắn bị ảnh hưởng.
- Cái giá: cập nhật danh mục mỗi lần thành phần đổi; ghim rồi phải tự nâng bản vá.
- Khác với làng: thư viện có thể dùng thư viện khác nhiều tầng; danh mục nên ghi cả lô của lô; chỗ chưa biết thì ghi rõ chưa biết.
- Không nêu xz, Log4j, SolarWinds, TanStack hay tên công cụ/sự cố có thật trên video.
- Chuyện làng là ASSUMPTION hư cấu. Câu kết là OPINION của series; khi dùng trong caption mở bằng “Theo mình”.

## TikTok

```text
Phường rèn mua sắt qua nhiều tay. Một lô bị tráo giữa đường, dao gãy cả loạt mà không rõ mẻ nào.

Phần mềm mình chạy cũng gồm thành phần của bên khác. Phải kiểm nguồn gốc và toàn vẹn, và phải biết mình đã dùng nó vào đâu.

Theo mình: Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.

Nguồn: NIST SP 800-218
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #supplychain #sbom #baomat #hethong
```

Bật AI-generated theo hướng dẫn nội bộ; xem crop hook và chữ trước đăng. Bản EN tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Lô sắt bị đánh tráo: software supply chain (Đình Sinh #49)**

Biến thể: **Dao gãy cả loạt — vì sao phải có SBOM? (Đình Sinh #49)**

Hai tiêu đề đều dưới 100 ký tự.

```text
Phường rèn mua sắt qua nhiều tay. Một lô bị tráo giữa đường, dao gãy cả loạt mà không rõ mẻ nào.

Trong hệ thống, đây là software supply chain. Phần mềm dùng thư viện bên khác; mỗi khâu có thể bị sửa. Hash phải lấy qua kênh tin cậy hoặc được ký. Chữ ký số kiểm bằng khoá lấy từ nơi tin cậy. Ghim phiên bản kèm mã tóm tắt để máy từ chối file lệch. SBOM giúp tra nhanh hơn sản phẩm nào có thành phần, nếu danh mục đủ và cập nhật. Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn.

Theo mình: Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.

Nguồn: NIST SP 800-218
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
SLSA v1.2
https://slsa.dev/spec/v1.2/about
NTIA SBOM 2021
https://www.ntia.gov/sites/default/files/publications/sbom_minimum_elements_report_0.pdf
FIPS 186-5
https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #supplychain #sbom #baomat #hethong #Shorts
```

Tải SRT bản hiện hành, xem tránh phụ đề kép khi bật CC; giữ ghi chú TTS và trả lời trung thực các câu hỏi khai báo AI trong Studio. Bản EN tạm dừng.

## Facebook Reels

```text
Phường rèn mua sắt qua nhiều tay. Một lô bị tráo giữa đường, dao gãy cả loạt mà không rõ mẻ nào.

Phần mềm mình chạy cũng gồm thành phần của bên khác. Phải kiểm nguồn gốc và toàn vẹn, và phải biết mình đã dùng nó vào đâu.

Theo mình: Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.

Nguồn: NIST SP 800-218
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #supplychain #sbom #baomat #hethong
```

Bật công cụ khai báo AI theo hướng dẫn nội bộ; giữ hai dòng chân mô tả khi rút caption. Bản EN tạm dừng.

## Câu hỏi ghim và nội dung ghim

**Câu hỏi:** Chữ ký số hợp lệ có nghĩa phần mềm an toàn không?

**Nội dung ghim:** Không. Chữ ký chỉ nói ai giữ khoá đã ký, và nội dung chưa bị sửa từ lúc ký. Nó không chứng minh mã tốt hay nhà sản xuất đáng tin. Hash lấy cùng đường với file cũng không chống được tráo. Nguồn: FIPS 186-5 https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf ; SLSA v1.2 https://slsa.dev/spec/v1.2/about ; NIST CSWP 2018 https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.01262018.pdf .

Khi trả lời comment, giữ giới hạn này, không hứa ghim chặn được tấn công, không nêu sự cố hay tên sản phẩm ngoài video. Không đưa hướng dẫn tấn công.

## Gợi ý tập tiếp theo

Tập 50: **Sổ ra vào bị sửa** — lần theo sổ, thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa; trang nào cũng sạch. Teaser theo script/outline hiện hành, không hứa lịch phát hành.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 bản MP4 nêu trên và hai gate hiện hành; hoàn tất QA, không tự coi production là đã đạt.
2. Nghe và xem toàn bộ 0–85,292 giây; đánh dấu checklist, đặc biệt software supply chain (27,80s), hash (35,32s), SBOM (49,66s). Xử lý mọi lời đọc sai trước khi đăng.
3. Kiểm lại các điểm hình: hai dòng SHA-256 ở nhịp 8 (hiện trên plaque, không trên sơ đồ); ký hiệu ≠ ở nhịp 13; cue phụ đề nhịp 7 cắt giữa câu. Xem kết quả QA để xác định đã đóng lỗi nào.
4. Preview trên từng app; chữ và phụ đề không bị UI che, không chồng nhau, đủ thời gian đọc, tâm bố cục x=540. Kiểm phụ đề cháy khớp SRT và âm thanh.
5. Mở các nguồn A trong caption, kiểm URL; giữ nguồn và hai dòng chân mô tả khi chỉnh caption. Không thêm số liệu hoặc hứa bảo mật tuyệt đối.
6. Kiểm khai báo AI theo giao diện/chính sách hiện hành, chọn bìa/crop và tải SRT đúng phiên bản; bản tiếng Anh vẫn tạm dừng.
7. Con người chọn lịch và tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml: published`.
