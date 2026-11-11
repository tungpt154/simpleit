# Publish — 2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (`status.yaml`). Vòng 3 (2026-11-11) kiểm script v1.2 (concept xóm): 0 blocker, 0 major, minor mới H1 (VO nhịp 2 "Làng giờ có năm xóm." lặp với mở đầu ds60, không sai sự thật), nhắc lại G2 (ghi chú cuối script còn nói outline hàng 59 chưa đồng bộ; đã lỗi thời, không lên video). F7 của fact-check (yêu cầu cho mô tả) được thực hiện trong file này.
- QA: **passed** (`status.yaml`, 2026-11-11). Theo qa.md (bản MD5 `fd656778ece344d5f92d4ec0e2ebb861`, khớp `exports/render-log.json`): hình và kỹ thuật **đạt do qa-reviewer**, 0 blocker, 0 major, 8 minor. Phần giọng đọc và mix **do chủ kênh nghe và xác nhận "ổn rồi"** (2026-11-11); không ghi lỗi cụ thể nào. `pronunciation.tsv` **chưa điền từng từ** (11 mục vẫn `ear?`), nên xác nhận trên là xác nhận chung, không phải kiểm từng từ.
- Stage chuyển `publish-ready` cùng lượt viết file này. Đây là bản chuẩn bị metadata, không phải việc đăng.
- Mốc trong script (kết ở 81s) và storyboard ("Chưa có VO", mốc ước) là lịch sử, đã lỗi thời so với bản dựng. Checklist dưới dùng mốc thật từ `assets/audio/vo.vi/vo.json` (tổng VO 82,82s; video 83,33s theo qa.md/render-log).

## Điều kiện còn mở và checklist nghe tai

Chủ kênh đã nghe và xác nhận ổn. Danh sách dưới là mốc tham khảo nếu muốn nghe lại hoặc điền `pronunciation.tsv`. Mốc = `start` đến `start + duration` trong `vo.json`:

- [ ] 0.00–3.68s (nhịp 1): "Cả làng chỉ vào bác Thiết." (ASR nghe "bắc").
- [ ] 3.98–8.14s (nhịp 2): "Làng giờ có năm xóm. Sáng sau đêm chợ rối" (ASR "trợ dối"; "xóm" ASR số hoá "5 xóm", không phải lỗi).
- [ ] 8.44–14.12s (nhịp 3): "**Họp** để tìm người có lỗi" (ASR "học đề", nghi đọc "họp" thành "học"; điểm cần tai người nhất của đầu tập).
- [ ] 14.42–19.54s (nhịp 4): "lệ cân sai", "Rồi ai cũng giấu".
- [ ] 20.22–31.10s (nhịp 5, dày): "Không ghi để phạt" (ASR "nghi đề phát"), "Mỗi việc sửa có một người nhận và hạn".
- [ ] 31.93–37.13s (nhịp 6): tiếng mõ đầu nhịp không lấn lời; "blameless postmortem" đọc tự nhiên.
- [ ] 37.43–43.67s (nhịp 7): "các yếu tố góp phần", "không hỏi ai gây ra".
- [ ] 43.67–45.63s: khoảng lặng ~2s giữa nhịp 7 và 8 (qa.md m4 ghi 43,6–45,5s, dài hơn các nghỉ khác); nghe có hụt nhịp không.
- [ ] 45.63–51.31s (nhịp 8): "giấu vấn đề" (ASR "dâu").
- [ ] 52.27–58.75s (nhịp 9): phải nghe đủ chữ "**sửa**" ở "không ai chịu trách nhiệm sửa".
- [ ] 59.05–62.17s (nhịp 10): "Cái giá" (đầu nhịp, align từng nghe "Kẻ giá", có thể chỉ là mép đoạn).
- [ ] 62.47–69.75s (nhịp 11): "Khác với làng", "không nhờ trí nhớ ai" (ASR "nhớ chi"), "Ở nơi làm tốt", "theo dõi đến khi xong" (ASR từng nghe "sầm").
- [ ] 70.11–74.27s (nhịp 12): câu kết "Phạt một người thì lần sau cả làng giấu. Sửa cách làm thì lần sau cả làng kể."
- [ ] 75.66–79.90s (nhịp 13): teaser; hình có chữ "Tập sau: Cố tình đóng cây cầu một khắc".
- [ ] 80.50–82.82s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; hai disclaimer hiện đủ.

Thuật ngữ `ear?` trong `pronunciation.tsv` (11 mục, chưa điền): blameless postmortem, bác Thiết, chợ rối, Họp để, ghi để phạt, giấu, Cái giá, nhờ trí nhớ, Khác với làng, theo dõi đến khi xong, xóm (mục "xóm" ghi không phải lỗi). Nếu về sau phát hiện từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp, dựng lại, chạy lại QA; không sửa phụ đề cho khớp lời đọc sai.

## Thông tin chung

- Tập 59/60, mùa 2, chương IV (vận hành và phát hành); tên "Họp làng không tìm người để phạt". Khái niệm: blameless postmortem (biên bản sau sự cố ghi tác động, yếu tố góp phần, việc cần sửa; không buộc tội cá nhân), hỏi "vì sao cách làm để lỗi xảy ra" thay vì "ai gây ra", việc sửa có chủ, ưu tiên, theo dõi đến khi xong, cái giá là tốn thời gian.
- File: `exports/2026-059-ds59-hop-lang-khong-tim-nguoi-de-phat.vi.all.mp4` (tệp có trên đĩa; `exports/render-log.json` ghi MD5 dưới đây). Theo qa.md và render-log: 1080×1920, H.264, **24fps** (ngoại lệ Lemo, chưa xác nhận thực nghiệm trên từng nền tảng), AAC 48 kHz stereo, video 83,33s (dưới 90s), **-14,0 LUFS**, LRA 2,7 LU, true peak **-1,8 dBFS**. MD5 `fd656778ece344d5f92d4ec0e2ebb861`. Nếu dựng lại thì số đo và checklist phải làm lại.
- SRT: `captions/ds59.vi.srt` (tệp có, 34 cue = 33 lời + outro, theo qa.md; cue cuối là câu outro); phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình / VieNeu v3 Turbo; licence chủ series xác nhận 2026-10-26 (`publish-notes.md`). Giấy phép asset: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: **chưa có**. Đã thử `exports/poster.jpg` và `exports/poster.png`, cả hai không tồn tại. Gợi ý khung hook khoảng 2s (tiêu đề "Cả làng chỉ một người · chưa ai hỏi vì sao", bác Thiết giữa khung, bốn mũi tên chỉ vào; mũi tên hiện từ khoảng 0,3–0,8s theo storyboard). Người chọn khung và xem crop từng nền tảng.
- Nhãn AI theo `publish-notes.md` và `docs/04-platform-specs.md`: Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated**; YouTube Shorts không bắt buộc khai báo theo tiêu chí hiện tại (phim hoạt hình, không có người/cảnh thật bị làm giả), vẫn giữ dòng TTS trong mô tả, trả lời trung thực nếu Studio hỏi. Truyện làng là hư cấu, thể hiện qua dòng "làng hư cấu" trong mô tả và trên hình outro. Chưa xác minh lại chính sách nền tảng ở lượt này; người đăng kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A (S6) kèm link S1 (B, thuật ngữ)** và cả hai dòng chân mô tả (fact-check F7). Nguồn đầy đủ ở mô tả YouTube và comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp trong storyboard dùng CamelCase 7 thẻ; đã đổi theo quy ước series.)
- Không thêm tên hãng/công ty trong chữ caption (tên "SRE Book", "NIST" chỉ xuất hiện như tên nguồn), sự cố thật, con số tỉ lệ hay kết quả đo. "Năm xóm", tên nhân vật là truyện, không phải số liệu. Không nêu số dân.
- Teaser cuối video phải khớp tập kế: "Tập sau: Cố tình đóng cây cầu một khắc" (khớp tiêu đề ds60 và outline hàng 60).

### Nguồn

ID/URL theo `research/sources.md` của tập 59 (nguyên văn). Chưa kiểm link ở lượt này (không có công cụ web); fact-check đã mở các nguồn ngày 2026-11-01, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S6 | A (an ninh mạng) | NIST SP 800-61r3, *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*, 04/2025 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf | Họp rút kinh nghiệm và báo cáo theo dõi sau sự cố để tìm và ưu tiên cải tiến; chia sẻ bài học sớm. **Không dùng chữ "blame"/"blameless"** (fact-check đã grep: 0 kết quả); không dùng cho thuật ngữ, chủ hay theo dõi việc sửa |
| S1 | B | Google, *Site Reliability Engineering* (O'Reilly, 2017), ch. 15 "Postmortem Culture: Learning from Failure" — https://sre.google/sre-book/postmortem-culture/ | Thuật ngữ blameless postmortem, định nghĩa biên bản, "không buộc tội cá nhân/nhóm", giả định thiện chí, cái giá về thời gian, chia sẻ rộng. Là sách kể cách làm của một công ty (hạng B) |
| S2 | B | Google, *The Site Reliability Workbook* (2018), ch. 10 "Postmortem Culture: Learning from Failure" — https://sre.google/workbook/postmortem-culture/ | Việc sửa có chủ, có ưu tiên, theo dõi đến khi xong; đổ lỗi dễ làm người ta giấu; "what" không phải "who". Hạng B |
| S4 | A (y khoa) | Reason J., "Human error: models and management", *BMJ* 2000;320:768–770 — https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/ | Nguyên lý văn hoá: "không phải ai làm sai mà là phòng vệ hỏng thế nào, vì sao". Ngành y, không phải phần mềm |
| S5 | A (y khoa) | Institute of Medicine, *To Err Is Human*, National Academies Press, 2000 — https://nap.nationalacademies.org/read/9728/chapter/5 (ch. 3) | Đổ lỗi một người không đổi các yếu tố góp phần, lỗi dễ lặp lại; hình phạt có thể phù hợp khi cố ý gây hại nhưng không phải cách ngăn tái diễn. Ngành y |

Không dùng trong caption: S3 (mẫu biên bản), S7 (NIST r2, đã rút, không dẫn như hiện hành), S8 (bài quan điểm bổ trợ). Caption chỉ dùng S6 + S1; S2, S4, S5 dùng ở YouTube/comment ghim.

**Về hạng nguồn:** link hạng A nằm trong caption là S6 (hoặc S4); S1 (Google SRE Book ch. 15) là **hạng B** theo `sources.md` và fact-check, nên luôn ghi nhãn "hạng B" khi dán, không trình bày như nguồn A. Cụm "blameless postmortem" chỉ có nguồn B; không tồn tại nguồn A dùng đúng cụm này.

### Bám fact-check

- Thuật ngữ: "blameless postmortem" (S1, S2, hạng B). Caption **không** gán cụm này cho NIST hay Reason. **Không viết** "NIST định nghĩa blameless postmortem", "theo NIST/Reason, blameless postmortem là…".
- "Hỏi vì sao hệ thống để lỗi xảy ra, không hỏi ai gây ra" là nguyên lý (S4, S5 ngành y; S1, S2). Biên bản **vẫn ghi rõ việc đã làm, không gắn tên lỗi** (S1); **không viết** "blameless là không ghi ai làm gì".
- Đổ lỗi **dễ** làm người ta giấu vấn đề; đổi một người thì cách làm vẫn y nguyên, lỗi **dễ** lặp lại. **Không viết** "luôn", "chắc chắn", "mọi lần", không số liệu. **Không viết** "blameless giúp hệ thống tin cậy hơn" (chỉ là Google tự báo cáo, không đo độc lập).
- Không đổ lỗi **không** có nghĩa là không ai chịu trách nhiệm **sửa**: việc sửa có chủ, có ưu tiên, được theo dõi đến khi xong (S2, hạng B). Cố ý gây hại là chuyện khác (S5). **Không viết** "không bao giờ phạt", "blameless nghĩa là không ai chịu trách nhiệm".
- Phần Engineering **không nói "hạn"** (không nguồn nào đã đọc nói hạn cho việc sửa); "hạn" chỉ là chi tiết truyện (đồng hồ cát). **Không viết** "việc sửa phải có hạn" như khẳng định kỹ thuật.
- "Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng, việc sửa được theo dõi đến khi xong": giữ giọng hạ ("ở nơi làm tốt"), nguồn B. **Không viết** "mọi tổ chức đều làm", "NIST yêu cầu chia sẻ rộng" (S6 chỉ nói chia sẻ **sớm**).
- Cái giá: tốn thời gian, viết cả khi sự cố đã yên (S1, S2). **Không viết** "mọi sự cố đều phải có biên bản".
- Truyện hư cấu (ASSUMPTION): bác Thiết, cụ Bá, buổi họp, tháng sau ai cũng giấu, năm xóm, đồng hồ cát. Phạt chỉ là biểu tượng, không bạo lực.
- Câu kết "Phạt một người thì lần sau cả làng giấu. Sửa cách làm thì lần sau cả làng kể." là **OPINION** của series; trong caption mở bằng "Theo mình". Teaser nhịp 13 là truyện, không phải phát biểu kỹ thuật.
- Không tên công ty hay sự cố thật; không dùng case study của Google (S2) trong caption.

## TikTok

Caption vi:

```text
Trong làng, họp xong bác Thiết bị phạt, tháng sau ai cũng giấu lỗi. Cụ Bá đổi cách họp: hỏi vì sao cách làm để chuyện xảy ra được, không hỏi ai gây ra. Trong hệ thống, đây là blameless postmortem: biên bản sau sự cố, ghi tác động, các yếu tố góp phần và việc cần sửa, không buộc tội người nào (vẫn ghi rõ việc đã làm). Không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa: mỗi việc sửa có chủ, có ưu tiên, được theo dõi đến khi xong. Cái giá: tốn thời gian, viết cả khi sự cố đã yên. Theo mình, phạt một người thì lần sau cả làng giấu; sửa cách làm thì lần sau cả làng kể. Tập sau: Cố tình đóng cây cầu một khắc.

Nguồn hạng A (họp rút kinh nghiệm sau sự cố; NIST không dùng chữ blameless): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
Thuật ngữ blameless postmortem (hạng B, cách làm của một công ty): https://sre.google/sre-book/postmortem-culture/

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #blamelesspostmortem #postmortem #vanhanh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Họp làng không tìm người để phạt: blameless postmortem là gì (Đình Sinh #59)**

Biến thể: **Không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa (Đình Sinh #59)**

Đếm ký tự (đếm tay, gồm dấu cách): tiêu đề chính 76, biến thể 76, cả hai dưới 100 (người đăng đếm lại trên giao diện).

Mô tả vi:

```text
Sau một đêm chợ rối, cả làng họp để tìm xem ai có lỗi: bác Thiết bị trách, nhận lỗi, chịu phạt, rồi tháng sau ai cũng giấu lỗi. Cụ Bá đổi cách họp: hỏi chuyện gì xảy ra và vì sao cách làm của làng để nó xảy ra được; mỗi việc sửa có một người nhận.

Trong hệ thống, đây là blameless postmortem: biên bản sau sự cố, ghi tác động (impact), các yếu tố góp phần (contributing factors) và việc cần sửa (action items), không buộc tội người nào. Hỏi vì sao hệ thống để lỗi xảy ra được, không hỏi ai gây ra; vẫn ghi rõ việc đã làm, không gắn tên lỗi. Đổ lỗi dễ làm người ta giấu vấn đề; đổi một người thì cách làm vẫn y nguyên, lỗi dễ lặp lại.

Không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa: mỗi việc sửa có chủ (owner), có ưu tiên (priority), và được theo dõi đến khi xong. Cố ý gây hại là chuyện khác. Cái giá: tốn thời gian, và phải viết cả khi sự cố đã yên. Ở nơi làm tốt, biên bản được ghi lại, chia sẻ rộng, việc sửa được theo dõi đến khi xong.

Theo mình, phạt một người thì lần sau cả làng giấu; sửa cách làm thì lần sau cả làng kể.

Tập sau: Cố tình đóng cây cầu một khắc.

Nguồn:
S6 — NIST SP 800-61r3 (A, an ninh mạng; họp rút kinh nghiệm sau sự cố, không dùng chữ "blameless"): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
S4 — Reason J., "Human error: models and management", BMJ 2000 (A, nguyên lý văn hoá, ngành y): https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/
S1 — Google, Site Reliability Engineering, ch. 15 "Postmortem Culture" (B, thuật ngữ blameless postmortem; kể cách làm của một công ty): https://sre.google/sre-book/postmortem-culture/
S2 — Google, The Site Reliability Workbook, ch. 10 (B, việc sửa có chủ, ưu tiên, theo dõi): https://sre.google/workbook/postmortem-culture/

Chuyện làng Đình Sinh, tập 59/60. Mọi tình tiết và nhân vật trong làng là minh hoạ hư cấu, không phải sự cố hay chuẩn của hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #blamelesspostmortem #postmortem #vanhanh #Shorts
```

Upload SRT `ds59.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiện hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Họp để tìm người có lỗi: bác Thiết nhận lỗi, chịu phạt, rồi tháng sau ai cũng giấu. Cụ Bá đổi cách họp, hỏi vì sao cách làm của làng để chuyện xảy ra được; mỗi việc sửa có một người nhận. Trong hệ thống, đây là blameless postmortem: biên bản sau sự cố, ghi tác động, các yếu tố góp phần và việc cần sửa, không buộc tội người nào (vẫn ghi rõ việc đã làm, không gắn tên lỗi). Đổ lỗi dễ làm người ta giấu vấn đề; đổi một người thì cách làm vẫn y nguyên. Không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa: mỗi việc sửa có chủ, có ưu tiên, được theo dõi đến khi xong; cố ý gây hại là chuyện khác. Cái giá: tốn thời gian, viết cả khi sự cố đã yên.

Theo mình, phạt một người thì lần sau cả làng giấu; sửa cách làm thì lần sau cả làng kể.

Tập sau: Cố tình đóng cây cầu một khắc.

Nguồn hạng A (họp rút kinh nghiệm sau sự cố; NIST không dùng chữ blameless): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
Nguyên lý văn hoá, ngành y (A): https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/
Thuật ngữ blameless postmortem (hạng B): https://sre.google/sre-book/postmortem-culture/

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #blamelesspostmortem #postmortem #vanhanh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Sau một sự cố ở chỗ bạn, buổi họp hỏi "ai làm" hay "vì sao cách làm để nó xảy ra"? Và việc sửa có người nhận, được theo dõi đến khi xong không?**

Nội dung ghim:

> Blameless postmortem là biên bản sau sự cố, ghi tác động, các yếu tố góp phần và việc cần sửa, không buộc tội cá nhân (S1, S2; hạng B, là cách làm được một công ty kể lại). Nguyên lý "hỏi vì sao phòng vệ để lỗi xảy ra, không hỏi ai" có nguồn hạng A nhưng từ ngành y (S4, S5). NIST SP 800-61r3 (S6, hạng A) nói về họp rút kinh nghiệm và báo cáo sau sự cố để tìm cải tiến, không dùng chữ "blameless". Đổ lỗi dễ làm người ta giấu vấn đề; đổi một người thì cách làm vẫn y nguyên nên lỗi dễ lặp lại. Không đổ lỗi không có nghĩa là không ai chịu trách nhiệm sửa: việc sửa có chủ, có ưu tiên, theo dõi đến khi xong (S2); cố ý gây hại là chuyện khác (S5). Cái giá: tốn thời gian, viết cả khi sự cố đã yên. Nguồn A: S6 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; S4 https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/ . Hạng B: S1 https://sre.google/sre-book/postmortem-culture/ ; S2 https://sre.google/workbook/postmortem-culture/ . Chuyện làng và nhân vật là minh hoạ hư cấu.

Lưu ý trả lời comment: giữ "dễ", "ở nơi làm tốt", "hạng B", "ngành y"; không viết "NIST định nghĩa blameless postmortem", "blameless nghĩa là không ai chịu trách nhiệm", "không bao giờ phạt", "blameless giúp hệ thống tin cậy hơn", "mọi tổ chức đều làm", "biên bản không ghi ai làm gì", "việc sửa phải có hạn" như chuẩn kỹ thuật. Không nêu tên công ty hay sự cố thật, không đưa con số tỉ lệ. Nếu người xem kể chuyện công ty/đồng nghiệp thật, không trích tên người, khách hàng, công ty hay dữ liệu nội bộ; chỉ nói ở mức khái niệm, không đứng về phía "ai đúng ai sai" trong một sự cố cụ thể.

## Gợi ý tập tiếp theo

**Tập 60/60, "Cố tình đóng cây cầu một khắc"** (chaos engineering, tập kết mùa 2; khớp teaser cuối ds59, fact-check vòng 3 và outline hàng 60). Ý nối: chờ có chuyện mới học thì đắt, sao không tự tạo chuyện nhỏ. Không hứa ngày phát hành; lịch do người chọn. Nếu muốn dẫn người xem, có thể nhắc ds58 (đêm chợ rối, tập kề trước, bác Thiết cúi đầu ở cuối), vì ds59 mở ngay sáng hôm sau; đó là quyết định của người đăng, không đưa vào caption.

## Việc con người làm trước khi đăng

1. Xác nhận gate: `status.yaml` ghi `fact_check: passed`, `qa: passed`; QA phần VO/mix dựa trên xác nhận "ổn rồi" của chủ kênh, `pronunciation.tsv` chưa điền từng từ. Nếu còn nghi (đặc biệt "Họp để" 8.44s vì ASR nghe "học đề", và khoảng lặng ~2s 43.67–45.63s), nghe lại theo checklist và ghi vào `pronunciation.tsv`.
2. Nếu có từ đọc sai hoặc muốn sửa minor: thu lại nhịp, dựng lại, chạy lại QA; số đo, MD5 và mốc trong file này phải cập nhật theo bản mới.
3. Minor còn mở trong qa.md (mốc theo QA): m1 (nhịp 5, ~24–31s: đồng hồ cát nhỏ ở ô 3 chạm vạch đáy ô, khe ~3 px với đồng hồ cát lớn); m2 (nhịp 8, ~47–50s: biểu tượng ngón chỉ ô 1 chạm mép phải khung ~5 px); m3 (nhịp 7–8: biểu tượng ngón chỉ giống tờ giấy gấp hơn bàn tay); m4 (43,6–45,5s: im lặng ~1,9s giữa nhịp 7 và 8); m5 (nhịp 4, ~19s: vạch dọc nhỏ giữa mái quầy thứ hai); m6 (ngoặc kép thẳng ở `"vì sao"` nhịp 1 và cartouche nhịp 12); m7 (nhịp 2, ~4–8s: hình thưa hơn lời "đông người"); m8 (`pronunciation.tsv` 11 mục `ear?`, header script/storyboard còn mốc ước). Chủ series quyết định có dựng lại hay chấp nhận.
4. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề, nét mép hình; kiểm bản sau khi nền tảng mã hoá lại 24fps.
5. Bật nhãn AI theo từng nền tảng (Facebook bật khai báo AI; TikTok bật AI-generated; YouTube giữ dòng TTS và trả lời trung thực nếu Studio hỏi); giữ nguyên hai dòng chân mô tả và ít nhất một link nguồn hạng A (S6) cùng S1 (B) trên mỗi caption.
6. Tạo/chọn ảnh bìa (hiện **chưa có** `poster.jpg`/`poster.png`); xem crop từng nền tảng; kiểm SRT không tạo lớp phụ đề trùng.
7. Mở lại S6, S1 (và S4/S2 nếu dẫn) trước khi dán; đối chiếu caption không thêm số liệu, tên công ty, khẳng định tuyệt đối, và không gán "blameless postmortem" cho NIST.
8. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
