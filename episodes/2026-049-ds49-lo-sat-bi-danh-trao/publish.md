# Publish — 2026-049-ds49-lo-sat-bi-danh-trao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (`status.yaml`, `fact-check.md` lần 2026-11-10 trên `script.vi.md` v1.3 concept xóm): 0 blocker, 0 major, 5 minor (m1 nhãn “minh hoạ” cho hai chuỗi SHA-256 và m3 nhãn “suy luận” cho vế “ghim rồi → phải tự nâng bản vá” đã được dựng vào video theo qa.md; m2 tay buôn vô danh theo storyboard; m4 và m5 là tài liệu, xem “Nguồn” và báo cáo bên dưới). Lần kiểm này không nghe lại âm thanh: chỉ so văn bản `vo.original.json` và độ dài beat.
- QA: **pending** (`status.yaml`, `qa.md` QA lần 2, bản MD5 `9b42fd2091f84c41e441d3b79ea438bc`, 89,46s): 0 blocker, 0 major, 5 minor (n1–n5, xem mục dưới). Gate chưa `passed` vì **chưa ai nghe VO và bản mix**, và Whisper vẫn nhận lệch các từ lõi ở nhịp 1, 3, 5, 6, 8, 9, 10, 11, 13, 14 (VO không thu lại so với lần 1). Các phép đo máy và ASR không thay cho nghe tai. QA lần 1 (MD5 `78e4a1f2…`, 92,17s, 2 major) chỉ là lịch sử; hai major đã sửa trong bản hiện hành.
- `stage` hiện là `qa`; không chuyển sang publish-ready cho tới khi người nghe xác nhận và hai gate `passed`. File này là bộ metadata chuẩn bị sẵn, không phải xác nhận được phép đăng.
- Script cột thời gian là ước lượng lịch sử; dùng mốc thật trong `assets/audio/vo.vi/vo.json` (bản VO 2026-11-09, đã dàn khoảng nghỉ, tổng 88,97s) khi nghe. Một số mốc từ nhịp 10 trở đi trong mục “Mốc hiện hành” cuối `storyboard.md` đã cũ, xem báo cáo.

## Điều kiện còn mở và checklist nghe tai

Nghe liền toàn bộ video 0,00–89,46s với âm thanh, kiểm phụ đề/nhạc. Mốc dưới đây là khoảng lời đọc (`start`–`start+duration`) của `vo.json` hiện hành, khớp bảng nhịp trong storyboard. ASR chỉ gợi điểm nghe; mục “nghe lệch” là chỗ Whisper `medium` nhận khác script (theo qa.md lần 2), chưa nghĩa là TTS sai.

- [ ] 0,00–2,88s (nhịp 1): đủ “Dao gãy cả loạt… mà không ai biết làm từ lô sắt nào.” ASR nghe “Dao gãy” thành “học ấy” (hook, bắt buộc nghe).
- [ ] 3,18–6,62s (nhịp 2): “Phường rèn mua sắt lò xa. Lô về ngày một nhiều, qua nhiều tay buôn.” Không còn câu dân số.
- [ ] 6,92–11,72s (nhịp 3): “Giữa đường, một lô bị tráo bằng sắt kém. Dao gãy hàng loạt, không rõ mẻ nào, thu hồi hết.” ASR nghe “lô bị” thành “lobby”, “Dao” thành “giao”. Mất “tráo” là mất nghĩa.
- [ ] 12,51–18,83s (nhịp 4): “mã tóm tắt”, “đóng dấu”, “so dấu với mẫu ở đình”; “dấu” chỉ chữ ký, “mã tóm tắt” chỉ hash.
- [ ] 19,58–24,22s (nhịp 5): “Bản kê không dấu thì tráo lô, tráo luôn bản kê. Phường ghi sổ: mẻ nào dùng lô nào.” ASR nghe “Bản” thành “Ngoài/Hoặc”, “tráo” thành “cháu” (hai lần).
- [ ] 24,52–27,64s (nhịp 6): “Giá: tốn công ghi chép. Dấu đúng, sắt vẫn phải thử.” ASR nghe “Giá” thành “Dạ”, “sắt” thành “sắp”, “thử” thành “thư”. Tiếng mõ/log drum ở khoảng 27,64 và 27,86s (theo qa.md/`audio-design.json`) trước nhịp 7.
- [ ] 27,94–34,26s (nhịp 7): đúng một tiếng mõ mở phần kỹ thuật; nghe rõ “software supply chain” (pronunciation.tsv: `ear?`), “chuỗi cung ứng phần mềm”, “mỗi khâu có thể bị sửa”.
- [ ] 35,83–40,47s (nhịp 8): “Bản kê là danh sách mã tóm tắt, hash. Mã phải lấy qua kênh tin cậy, hoặc được ký.” ASR nghe “Bản” thành “Toàn”; “hash” còn `ear?`. Hai dòng mã trên hình có chip “minh hoạ”.
- [ ] 41,09–44,61s (nhịp 9): “Dấu là chữ ký số của nơi làm; khoá để kiểm phải lấy từ nơi tin cậy.” ASR nghe “Dấu là chữ ký” thành “Giống như trước khi”: **cụm lõi, ưu tiên nghe**, thu lại nếu không rõ.
- [ ] 45,36–48,64s (nhịp 10): “Ghim phiên bản kèm mã tóm tắt để máy từ chối file không khớp.” ASR nghe “Ghim” thành “Kiếm/Ký”, “file” thành “phai”.
- [ ] 49,12–56,56s (nhịp 11): “Sổ mẻ dao là SBOM, danh mục thành phần… nếu danh mục đủ và cập nhật.” `SBOM` phải đọc rõ từng chữ cái (ASR beam đúng, greedy ra “SPOM”; pronunciation.tsv `ear?`); nghe “mẻ dao”.
- [ ] 57,69–59,93s (nhịp 12): “Giá: thành phần đổi là phải cập nhật danh mục.” ASR đúng.
- [ ] 62,04–64,68s (nhịp 13): “Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn.” ASR nghe “Chữ” thành “Chưa”: nếu nghe ra “Chưa ký hợp lệ” thì sai nghĩa, phải thu lại.
- [ ] 67,00–73,88s (nhịp 14): “Khác với làng ở chỗ… lô của lô; chỗ chưa biết, ghi chưa biết.” ASR nghe “Khác” thành “Ấp/Áp”.
- [ ] 75,27–79,43s (nhịp 15): câu kết “Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.”
- [ ] 81,12–85,68s (nhịp 16): teaser “lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa.”; tiêu đề hình “Tập sau: Sổ ra vào bị sửa”.
- [ ] 86,65–88,97s (outro): nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, hai disclaimer (làng hư cấu, TTS) hiện đủ, không tiếng thừa cuối câu.
- [ ] Khoảng im (minor n2): ~2,1s ở 59,9–62,0s (sau nhịp 12) và ~2,3–2,8s ở 64,2–67,0s (sau nhịp 13), không nhạc đệm, phụ đề tắt (theo qa.md `silencedetect −45 dB`). Người nghe quyết định có hẫng không; nếu có thì chèn nhạc ngắn hoặc rút 0,5s rồi render và QA lại. Các khoảng ~1,6s ở 34,1 và 85,5–86,5s cũng nghe thử.
- [ ] Nhịp 13 (62,04–67s), minor n1: dòng nhỏ hai dòng “chữ ký chỉ nói: ai giữ khoá đã ký, và chưa bị sửa từ lúc ký” cách plaque phụ đề ~19 px (chật, không chạm); xem trên app.
- [ ] Nhịp 11 (49–52s) và tiêu đề nhịp 13, minor n3: ký hiệu `≠` sát chữ liền kề, glyph mảnh có thể nhìn như “=/”.
- [ ] Nhịp 3a (6,9–10,5s), minor n4: hàng ba lô nhìn hơi nghiêng phải dù bbox tâm 539,5 (đầu hàng rào chạm x=900, không phải chữ).
- [ ] SRT, minor n5: cue cắt giữa cụm ở các cặp 12|13, 25|26, 28|29, 30|31 (nội dung đúng).

Nếu nghe thấy thiếu/sai chữ hoặc thuật ngữ không rõ, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **49/60**, mùa 2, chương III; “Lô sắt bị đánh tráo”. Khái niệm: software supply chain security, `dependency`, hash (mã tóm tắt) lấy qua kênh tin cậy, chữ ký số (digital signature) và khoá để kiểm lấy từ nơi tin cậy, ghim phiên bản kèm hash, SBOM (Software Bill of Materials). Quy ước ẩn dụ: “dấu” = chữ ký số, “mã tóm tắt” = hash.
- MP4: `exports/2026-049-ds49-lo-sat-bi-danh-trao.vi.all.mp4`. MD5 `9b42fd2091f84c41e441d3b79ea438bc` (tự tính lại, khớp `exports/render-log.json`, dựng 2026-11-09T20:30:13Z); `render-log.json`: 1080×1920, 24 fps (ngoại lệ Lemo theo `docs/04`), H.264, AAC, **89,458s**. Theo qa.md lần 2 (QA đo độc lập): **−14,0 LUFS**, LRA 4,0 LU, true peak **−1,7 dBFS**, AAC 48 kHz stereo; độ dài ≤ 90s (đạt, vừa sát trần). Tôi không tự đo lại loudness trong lượt này.
- SRT: `captions/ds49.vi.srt`, 32 cue (gồm cue outro, khớp 32 cue trong qa.md); SHA-256 hiện tại `eb1a053ad7b60beba37723f79ad2bc2a143a99ced8f5dbd46a9e6e92944b6293`. Theo qa.md, văn bản ghép các cue khớp từng ký tự với lời đọc ghép từ `vo.json`, mốc đổi cue khớp khung hình ±1 khung. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình/VieNeu-TTS v3 Turbo; `vo.json`: gap 0,3s, tổng 88,97s (VO gốc 78,3s + khoảng nghỉ đọc plaque 10,67s chèn sau nhịp, qa.md đo tương quan 0,9885–1,000: không cắt, không kéo giãn). Giấy phép và nguồn ở `CREDITS.md` / `assets/LICENSES.md`; quyền dùng TTS do chủ series xác nhận ngày 2026-10-26 (publish-notes). Mẫu VCSL/VSCO: QA chưa kiểm hash/phiên bản.
- Bìa gợi ý: `exports/poster.jpg` (đã xem toàn khung 1080×1920): khung hook với tiêu đề “Dao gãy cả loạt — lô sắt nào?”, năm lô sắt giống hệt, bác Thiết cầm búa, chồng dao gãy trên chiếu đỏ, phụ đề nhịp 1. Thời điểm trích không ghi trong tài liệu nào. Cần con người chọn và kiểm crop từng nền tảng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`publish-notes.md`, `docs/04`): Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated** (chưa xác minh điều kiện bắt buộc, chọn phương án an toàn); YouTube Shorts không bắt buộc theo tiêu chí hiện tại (phim hoạt hình), vẫn giữ dòng TTS trong mô tả, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách/giao diện nền tảng chưa được xác minh mới trong lượt chuẩn bị này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh, `docs/04`): cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S12 hoặc S1) và cả hai dòng chân mô tả. Nguồn đầy đủ ở mô tả YouTube/comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Hashtag nháp trong storyboard `#DinhSinh #SoftwareSupplyChain #SBOM #BaoMat` đã được thay theo quy ước này.)
- Quy tắc nội dung: không số liệu thống kê, không tên dự án/công cụ/sự cố/CVE thật (không xz, Log4j, SolarWinds…; pip/Go chỉ có trong nguồn, không lên caption như thể video nhắc). Hai chuỗi SHA-256 trên hình (nhịp 8) là **minh hoạ** từ demo giả lập (chip “minh hoạ”), không phải mã của tệp thật; `thu-vien == 1.2` · `hash: ••••` là pseudo-code, `thư viện X 1.2` là ví dụ giả. Không viết caption như hướng dẫn cách tráo hay tấn công; chỉ nói kết quả và cách phòng thủ.

### Nguồn

ID/URL theo `research/sources.md` của tập 49 (nguyên văn). Fact-check 2026-11-10 đã tự mở lại các nguồn S1, S3/S4, S5, S7, S8, S9, S10, S11, S12, S15 và thấy khớp trích dẫn; **trong lượt chuẩn bị này tôi chưa kiểm lại link** (không mở URL). Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S12 | A | NIST CSWP, Security Considerations for Code Signing (2018) — https://doi.org/10.6028/NIST.CSWP.01262018 | Chữ ký cho biết mã không bị sửa và ai kiểm soát mã lúc ký; vẫn có thể ký nhầm mã xấu (lỗi, nội gián, xâm nhập) |
| S3 | A | SLSA v1.2 — About — https://slsa.dev/spec/v1.2/about | Rủi ro sửa mã ở mọi khâu từ nguồn tới phân phối; SLSA không nói về chất lượng mã hay nhà sản xuất cố ý làm mã độc |
| S1 | A | NIST SP 800-218 SSDF v1.1 — https://csrc.nist.gov/pubs/sp/800/218/final | Dùng thành phần bên thứ ba; hash đăng riêng/ký; dữ liệu nguồn gốc phải cập nhật khi thành phần đổi |
| S5 | A | NTIA, Minimum Elements for an SBOM (2021) — https://www.ntia.gov/report/2021/minimum-elements-software-bill-materials-sbom | Định nghĩa SBOM; đánh giá rủi ro lỗ hổng mới nhanh và chính xác hơn; độ sâu; known unknowns; không phải mọi lỗ hổng trong thành phần đều tạo rủi ro |
| S7 | A | FIPS 186-5 — https://csrc.nist.gov/pubs/fips/186-5/final | Chữ ký số phát hiện sửa đổi và xác thực người ký; người kiểm cần chắc khoá công khai đúng của người ký |
| S9 | A | pip, Secure installs — https://pip.pypa.io/en/stable/topics/secure-installs/ | Chế độ kiểm hash cần ghim; mặc định không kiểm; hash lấy cùng nguồn từ xa không chống tráo. **Lưu ý m4:** sources.md ghi docs v26.2.2, fact-check thấy trang nay là v26.3; câu trích vẫn nguyên văn; không tự đổi URL |
| S10 | A | Go Modules Reference — https://go.dev/ref/mod | Hash lệch với `go.sum` thì báo lỗi và xoá file tải về |
| S11 | A | Apache Software Foundation, Verifying releases — https://www.apache.org/info/verification.html | Hash kiểm file tải đúng chưa; chữ ký tốt vẫn cần chắc khoá là khoá thật |
| S8 | A | FIPS 180-4 — https://csrc.nist.gov/pubs/fips/180-4/upd1/final | Đổi thông điệp thì mã tóm tắt khác (xác suất rất cao) |
| S15 | A | CSRB, Review of the December 2021 Log4j Event (bản Wayback; cisa.gov trả 403) — https://web.archive.org/web/20240110224156/https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf | Khó biết thành phần được dùng ở đâu; SBOM khi đó chưa giúp được. **Chỉ để dựa điều kiện “nếu đủ và cập nhật”, không nêu tên sự cố trên caption** |

### Bám fact-check

- “Dấu” = chữ ký số của nơi làm; “mã tóm tắt” = hash. Không dùng “dấu” cho hash.
- Hash cùng đường với file không chống bị tráo; hash phải lấy qua kênh tin cậy hoặc được ký. Không viết “hash kiểm toàn vẹn còn chữ ký thì không”: bản kê có ký thì sửa ở tay nào, kiểm đúng khoá là lộ.
- Khoá để kiểm phải lấy từ nơi tin cậy; khoá do tay buôn đưa kèm không chứng minh gì. Chữ ký chỉ nói ai giữ khoá đã ký và chưa bị sửa từ lúc ký.
- **Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn** (viết “chưa có nghĩa”, không “không bao giờ”). Không nói chữ ký chống được mã độc.
- **Ghim phiên bản không chặn được bản vốn đã xấu**: ghim giữ đúng bản đã chọn, không làm bản ấy tốt lên. Đây là suy luận từ định nghĩa (ASSUMPTION, chip “suy luận” trên hình), không phải câu trích nguồn. Không viết ghim “chặn được tấn công chuỗi cung ứng”. “Có công cụ phải tự bật chế độ kiểm” (pip mặc định không kiểm; Go mặc định có kiểm): không nói “mọi công cụ”.
- Vế “ghim rồi → phải tự nâng bản vá” cũng là suy luận từ định nghĩa ghim + S1 PW.4.1 Ex.7 (ASSUMPTION, chip “suy luận”); vế “thành phần đổi → cập nhật danh mục” có S1 PS.3.2 Ex.4.
- SBOM giúp tra **nhanh hơn**, **nếu danh mục đủ và cập nhật**; không viết “biết ngay”, “tự động tìm ra”. Nói “sản phẩm nào có nó”, không nói “bị ảnh hưởng”: có thành phần ≠ chắc chắn bị ảnh hưởng. Không nói hash là trường bắt buộc của SBOM. Thư viện có thể dùng thư viện khác (viết “có thể”, không “luôn”); danh mục “nên” ghi cả tầng sâu và ghi rõ chỗ chưa biết.
- Không mô tả cách tráo; cảnh trong video chỉ cho thấy kết quả. Không dạy tấn công.
- Câu chuyện làng, lô sắt, bác Thiết, người lạ mặt trống, bản kê, sổ mẻ dao, teaser sổ ra vào là ASSUMPTION/hư cấu. Câu kết “Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.” là OPINION của series; nếu dùng trong caption mở bằng “Theo mình”.

## TikTok

Caption vi:

```text
Dao gãy cả loạt mà không ai biết làm từ lô sắt nào, vì giữa đường một lô đã bị tráo. Trong phần mềm cũng vậy: mỗi khâu từ nguồn tới phân phối có thể bị sửa. Mã tóm tắt (hash) phải lấy qua kênh tin cậy hoặc được ký; chữ ký số cần khoá lấy từ nơi tin cậy. Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn. Danh mục thành phần (SBOM) giúp tra nhanh hơn, nếu đủ và cập nhật.

Theo mình, làm cẩn thận chưa đủ: phải biết mình nhận vào từ đâu, và đã dùng vào đâu.

Nguồn hạng A: NIST, Security Considerations for Code Signing https://doi.org/10.6028/NIST.CSWP.01262018

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #supplychain #sbom #baomat
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Lô sắt bị đánh tráo — Software supply chain (Đình Sinh #49)** (59 ký tự)

Biến thể: **Chữ ký hợp lệ, vì sao phần mềm vẫn chưa chắc an toàn? (Đình Sinh #49)** (72 ký tự)

Mô tả vi:

```text
Phường rèn mua sắt từ lò xa, qua nhiều tay buôn. Giữa đường, một lô bị tráo bằng sắt kém; dao gãy hàng loạt mà không ai biết dao nào làm từ lô nào.

Trong hệ thống, đây là software supply chain (chuỗi cung ứng phần mềm): phần mềm dùng thành phần của bên khác (dependency), và mỗi khâu từ nguồn, build, đóng gói tới phân phối đều có thể bị sửa. Cách phòng: (1) mã tóm tắt (hash) của file phải lấy qua kênh tin cậy hoặc được ký, vì mã đi cùng đường với file thì chỉ chống file hỏng, không chống bị tráo; (2) chữ ký số của nơi làm, với khoá để kiểm lấy từ nơi tin cậy; (3) ghim phiên bản kèm hash để máy từ chối file không khớp; (4) giữ danh mục thành phần (SBOM) để khi có lỗ hổng mới thì tra nhanh hơn sản phẩm nào có thành phần ấy, nếu danh mục đủ và cập nhật.

Cái giá: thành phần đổi là phải cập nhật danh mục, và thứ đã ghim thì phải tự nâng bản vá. Giới hạn: chữ ký hợp lệ chưa có nghĩa phần mềm an toàn, nó chỉ nói ai giữ khoá đã ký và nội dung chưa bị sửa từ lúc ký; ghim giữ đúng bản đã chọn chứ không làm bản ấy tốt lên (suy luận từ định nghĩa). Có thành phần cũng chưa chắc chắn bị ảnh hưởng. Thư viện có thể dùng thư viện khác, nên danh mục nên ghi cả tầng sâu và ghi rõ chỗ chưa biết. Hai chuỗi mã SHA-256 trong video chỉ là minh hoạ.

Theo mình, làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.

Nguồn:
S12 — NIST, Security Considerations for Code Signing: https://doi.org/10.6028/NIST.CSWP.01262018
S3 — SLSA v1.2, About: https://slsa.dev/spec/v1.2/about
S1 — NIST SP 800-218 (SSDF v1.1): https://csrc.nist.gov/pubs/sp/800/218/final
S5 — NTIA, Minimum Elements for an SBOM: https://www.ntia.gov/report/2021/minimum-elements-software-bill-materials-sbom
S7 — FIPS 186-5: https://csrc.nist.gov/pubs/fips/186-5/final
S9 — pip, Secure installs: https://pip.pypa.io/en/stable/topics/secure-installs/
S10 — Go Modules Reference: https://go.dev/ref/mod
S11 — Apache, Verifying releases: https://www.apache.org/info/verification.html

Chuyện làng Đình Sinh, tập 49/60, mùa 2. Lô sắt, tay buôn, bác Thiết và mọi tình tiết trong làng là minh hoạ hư cấu, không phải sự việc có thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #supplychain #sbom #baomat #Shorts
```

Upload SRT `ds49.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Dao gãy cả loạt mà không ai biết làm từ lô sắt nào, vì giữa đường một lô đã bị tráo bằng sắt kém. Phần mềm cũng dùng thành phần của bên khác, và mỗi khâu có thể bị sửa. Hash phải lấy qua kênh tin cậy hoặc được ký; chữ ký số cần khoá lấy từ nơi tin cậy; ghim phiên bản kèm hash để máy từ chối file không khớp; SBOM giúp tra nhanh hơn thành phần nằm ở sản phẩm nào, nếu danh mục đủ và cập nhật. Cái giá là phải cập nhật danh mục và tự nâng bản vá cho thứ đã ghim. Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn.

Theo mình, làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu.

Nguồn hạng A: NIST, Security Considerations for Code Signing https://doi.org/10.6028/NIST.CSWP.01262018
Đọc thêm: NTIA, Minimum Elements for an SBOM https://www.ntia.gov/report/2021/minimum-elements-software-bill-materials-sbom

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #supplychain #sbom #baomat
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Chữ ký hợp lệ rồi thì phần mềm đã an toàn chưa?**

Nội dung ghim:

> Chưa. Chữ ký hợp lệ chỉ nói ai giữ khoá đã ký và nội dung chưa bị sửa từ lúc ký; nếu mã xấu vốn đã được ký (do nhầm lẫn, nội gián hoặc bị xâm nhập vào khâu ký), chữ ký vẫn hợp lệ. Ghim phiên bản kèm hash cũng chỉ giữ đúng bản đã chọn, không làm bản ấy tốt lên (suy luận từ định nghĩa). Nguồn A: S12 https://doi.org/10.6028/NIST.CSWP.01262018 ; S3 https://slsa.dev/spec/v1.2/about ; S7 https://csrc.nist.gov/pubs/fips/186-5/final . Chuyện lô sắt và bác Thiết là minh hoạ hư cấu.

Trả lời comment giữ đúng giới hạn: nói “chưa có nghĩa”, không nói chữ ký vô dụng, không nói ghim hay SBOM “chặn được tấn công” hoặc “biết ngay”. Không nêu tên dự án, sự cố, CVE hay con số chưa có trong nguồn tập này. Không hướng dẫn cách tráo/đánh cắp khoá. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hoặc dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 50 — **Sổ ra vào bị sửa**, theo `outline-s2.md` hàng 50: sổ trực để ngay trong kho, ai vào kho cũng sửa được trang của mình; hướng sổ chỉ ghi thêm, mỗi trang ghi mã tóm tắt của trang trước, mã trang mới nhất gửi người ngoài giữ (audit log, tamper-evident). Khớp teaser nhịp 16 của ds49. Không hứa ngày phát hành; không khẳng định cách đó “ngăn” được sửa (chỉ phát hiện).

## Việc con người làm trước khi đăng

1. Nghe và xem liên tục toàn bộ 0,00–89,46s bản MD5 `9b42fd2091f84c41e441d3b79ea438bc` có âm thanh; ghi xác nhận vào `qa.md`/`status.yaml` và chỉ đăng khi `gates.qa` thật sự `passed` (hiện `pending`). Fact-check đã `passed`.
2. Xử lý lỗi TTS nếu nghe xác nhận có sai, ưu tiên: 0,00–2,88s (“Dao gãy”), 6,92–11,72s (“lô bị tráo”, “Dao”), 19,58–24,22s (“tráo lô, tráo luôn”), 24,52–27,64s (“Giá”, “thử”), 35,83–40,47s (“Bản kê”, “hash”), 41,09–44,61s (“Dấu là chữ ký số”), 45,36–48,64s (“Ghim”, “file”), 49,12–56,56s (`SBOM`), 62,04–64,68s (“Chữ ký hợp lệ”), 67,00–73,88s (“Khác với làng”), cùng “software supply chain” ở 27,94–34,26s. Thu lại beat sai rồi render và QA lại.
3. Quyết định minor n2: hai khoảng im 59,9–62,0s và 64,2–67,0s (không nhạc, phụ đề tắt) có hẫng không; tiếng mõ/log drum quanh 27,64–27,86s và nhạc không lấn lời.
4. Quyết minor n1 (dòng nhỏ nhịp 13 cách phụ đề ~19 px, 62–67s), n3 (`≠` sát chữ, 49–52s và tiêu đề nhịp 13), n4 (3a nghiêng phải, 6,9–10,5s), n5 (cue SRT cắt giữa cụm 12|13, 25|26, 28|29, 30|31). Nếu sửa video thì render lại, cập nhật MD5/SRT SHA-256 và QA lại.
5. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề cháy không bị che, hai dòng SHA-256 và chip “minh hoạ” (nhịp 8), chip “suy luận” (nhịp 10, 12), nhịp 16 (“Tập sau: Sổ ra vào bị sửa”).
6. Bật nhãn AI theo từng nền tảng: Facebook Reels bật; TikTok bật AI-generated; YouTube Shorts theo câu hỏi Studio. Giữ nguyên hai dòng chân mô tả và tối thiểu một link nguồn hạng A trên mỗi caption; không cắt hết nguồn.
7. Chọn bìa (`exports/poster.jpg` hoặc khung khác), xem crop từng nền tảng; kiểm SRT hiển thị đúng và không thêm lớp phụ đề che nội dung.
8. Mở lại các link S1, S3, S5, S7, S9, S10, S11, S12 và (nếu dán) S15 (Wayback): tập này **chưa kiểm link** ở lượt chuẩn bị; S9 nay là pip v26.3 (m4, sources.md chưa cập nhật). Đối chiếu caption không thêm số liệu, tên sản phẩm/sự cố hay khẳng định tuyệt đối.
9. Kiểm bản sau khi nền tảng mã hoá lại: 24 fps là ngoại lệ Lemo, chưa xác nhận thực nghiệm trên cả ba app; chưa xác minh giới hạn ký tự caption của từng nền tảng.
10. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
