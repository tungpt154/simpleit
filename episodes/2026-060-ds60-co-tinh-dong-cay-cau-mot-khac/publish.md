# Publish — 2026-060-ds60-co-tinh-dong-cay-cau-mot-khac

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (`status.yaml`). Vòng 2026-11-11 kiểm script v1.3: 0 blocker, 0 major, 4 minor không chặn (V1, V2, V3, N1: ghi chú nội bộ của script/`season-2.md` còn cụm cũ, không ảnh hưởng lời đọc hay chữ trên hình).
- QA: **passed** (`status.yaml`, 2026-11-11). Theo qa.md (bản MD5 `db8acf688a54406a4dc2a7fd4891de3b`): hình và kỹ thuật **đạt do qa-reviewer**, 0 blocker, 0 major, 9 minor. Phần giọng đọc và mix **do chủ kênh nghe và xác nhận "ổn"** (2026-11-11); không ghi lỗi cụ thể nào. `pronunciation.tsv` **chưa điền từng từ** (9 mục vẫn `ear?`), nên xác nhận trên là xác nhận chung, không phải kiểm từng từ. qa.md vẫn ghi dòng "gate pending" của lúc viết; trạng thái hiện hành theo `status.yaml`.
- Stage chuyển `publish-ready` cùng lượt viết file này. Đây là bản chuẩn bị metadata, không phải việc đăng.
- Mốc trong script (kết ở 90s) và storyboard ("Chưa có VO", mốc ước lượng) là lịch sử, đã lỗi thời so với bản dựng. Checklist dưới dùng mốc thật từ `assets/audio/vo.vi/vo.json` (tổng VO 81,47s; video 81,958s theo qa.md/render-log).

## Điều kiện còn mở và checklist nghe tai

Chủ kênh đã nghe và xác nhận ổn. Danh sách dưới là mốc tham khảo nếu muốn nghe lại hoặc điền `pronunciation.tsv`. Mốc = `start` đến `start + duration` trong `vo.json`:

- [ ] 0.00–2.32s (nhịp 1): "Không ai ép. Cụ Bá tự cho đóng cây cầu." (ASR nghe "Cố bá"/"Cụ 3").
- [ ] 3.05–9.13s (nhịp 2, dày): "giãn cách" (ASR "rãng cách"), "cầu dao" (ASR "cầu rào"), "giờ hẹn".
- [ ] 9.43–12.71s (nhịp 3): "chưa lệ nào chạy thật", "thì đắt".
- [ ] 13.23–20.19s (nhịp 4): "đơn chợ chốt xong mỗi khắc", "gần như thường".
- [ ] 20.63–26.23s (nhịp 5): "xóm Chài" (ASR "trài"), "quá mức đã định".
- [ ] 26.53–32.53s (nhịp 6): "dồn dập" (ASR "ruôn dấp"), "Anh Tuần mở cầu".
- [ ] 32.83–36.43s (nhịp 7): "Giá: tốn công, và rủi ro là thật".
- [ ] 36.73–44.17s (nhịp 8): tiếng mõ đầu nhịp không lấn lời; "chaos engineering" đọc tự nhiên.
- [ ] 44.47–54.23s (nhịp 9): "steady state"; bốn bước đủ "Một/Hai/Ba/Bốn".
- [ ] 54.53–63.97s (nhịp 10): "blast radius"; phải nghe đủ "Nên có điều kiện dừng và đường lui" và "Không thấy chỗ yếu thì thêm niềm tin".
- [ ] 65.08–70.52s (nhịp 11): "hệ thống **thường** đổi liên tục" (phải nghe đủ "thường").
- [ ] 71.85–74.73s (nhịp 12): câu kết cartouche.
- [ ] 75.90–78.46s (nhịp 13): **"Năm xóm, một chợ chung. Chợ vẫn mở."** (ASR nghe "chợ trung"; qa.md xếp là điểm cần tai người; chủ kênh đã nghe ổn).
- [ ] 79.15–81.47s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; hai disclaimer hiện đủ.

Thuật ngữ `ear?` trong `pronunciation.tsv` (9 mục, chưa điền): chaos engineering, steady state, blast radius, chợ chung, Cụ Bá, xóm Chài, dồn dập, giãn cách, cầu dao. Nếu về sau phát hiện từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp, dựng lại, chạy lại QA; không sửa phụ đề cho khớp lời đọc sai.

## Thông tin chung

- Tập 60/60, mùa 2, **kết mùa**, chương IV (vận hành và phát hành); tên "Cố tình đóng cây cầu một khắc". Khái niệm: chaos engineering (thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật), steady state, giả thuyết, blast radius (phạm vi ảnh hưởng), điều kiện dừng và đường lui.
- File: `exports/2026-060-ds60-co-tinh-dong-cay-cau-mot-khac.vi.all.mp4` (tên theo quy ước ds58, chưa tự xác nhận tệp trên đĩa; `exports/render-log.json` có và ghi MD5 dưới đây). Theo qa.md và render-log: 1080×1920, H.264, **24fps** (ngoại lệ Lemo, chưa xác nhận thực nghiệm trên từng nền tảng), AAC 48 kHz stereo, video 81,958s (dưới 90s), **-14,0 LUFS**, LRA 2,6 LU, true peak **-1,7 dBFS**. MD5 `db8acf688a54406a4dc2a7fd4891de3b`. Nếu dựng lại thì số đo và checklist phải làm lại.
- SRT: `captions/ds60.vi.srt` (tên theo quy ước ds58, chưa xác nhận tên tệp), 34 cue (33 lời + outro, theo qa.md); phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình / VieNeu v3 Turbo; licence chủ series xác nhận 2026-10-26 (`publish-notes.md`). Giấy phép asset: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: chưa kiểm có `exports/poster.jpg`. Gợi ý khung hook khoảng 2.5s (tiêu đề "Cụ Bá tự cho đóng cây cầu", cầu nguyên vẹn, tấm chắn "ĐÓNG" đặt ngang cầu). Người chọn khung và xem crop từng nền tảng.
- Nhãn AI theo `publish-notes.md` và `docs/04-platform-specs.md`: Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated**; YouTube Shorts không bắt buộc khai báo theo tiêu chí hiện tại (phim hoạt hình, không có người/cảnh thật bị làm giả), vẫn giữ dòng TTS trong mô tả, trả lời trung thực nếu Studio hỏi. Truyện làng là hư cấu, thể hiện qua dòng "làng hư cấu" trong mô tả và trên hình outro. Chưa xác minh lại chính sách nền tảng ở lượt này; người đăng kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A (S1)** và cả hai dòng chân mô tả. S6 thêm khi còn chỗ. Nguồn đầy đủ ở mô tả YouTube và comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp trong storyboard dùng CamelCase 6 thẻ; đã đổi theo quy ước series.)
- Không thêm tên hãng/công ty, tên công cụ chaos, sự cố thật, con số ngưỡng/tỉ lệ/thời gian. Không chữ nào về mùa sau, không teaser. "Hết mùa 2" chỉ là chữ trên hình; trong caption không cần nhắc. "Năm xóm", "một khắc", tên nhân vật là truyện, không phải số liệu.

### Nguồn

ID/URL theo `research/sources.md` của tập 60 (nguyên văn). Chưa kiểm link ở lượt này (không có công cụ web); fact-check đã mở các nguồn ngày 2026-11-01, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Basiri et al., "Chaos Engineering", *IEEE Software* 33(3), 2016 — https://doi.org/10.1109/MS.2016.60 (bản tác giả: https://arxiv.org/abs/1702.05843) | Định nghĩa, bốn bước, "tinh tế hơn là chỉ phá", giữ phạm vi nhỏ, niềm tin giảm theo thời gian nên phải tự động hoá. Văn bản fact-checker đã đọc là bản tác giả trên arXiv; tác giả là kỹ sư tự mô tả thực hành của chính họ (không bằng chứng đo lường) |
| S6 | A (có điều kiện) | Owotogbe et al., "Chaos Engineering: A Multi-Vocal Literature Review", *ACM Computing Surveys*, 2025 — https://doi.org/10.1145/3777375 (bản tác giả: https://arxiv.org/abs/2412.01416) | Tổng quan độc lập: điều kiện dừng (abort threshold), đường lui (rollback), giới hạn blast radius, báo các bên là **thực hành phổ biến**; không dùng làm định nghĩa. Đã đọc bản tác giả, có thể khác bản chế bản |
| S2 | B | Principles of Chaos Engineering — https://principlesofchaos.org/ | Tên nguyên tắc "Minimize Blast Radius"; "labor-intensive"; automate. Bổ trợ, hạng B |
| S3 | A (hướng dẫn của một nhà cung cấp) | AWS Well-Architected, REL12-BP04 — https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_failure_injection_resiliency.html | Chỉ cho "AWS khuyến nghị": điều kiện dừng, kế hoạch, đường lui, báo các bên. Không dùng làm định nghĩa. Nếu dẫn phải ghi rõ là khuyến nghị của một nhà cung cấp |
| S4 | A (cùng loại S3) | AWS Fault Injection Service User Guide, Stop conditions — https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html | Khái niệm điều kiện dừng gắn với steady state. Không dán vào caption, không nêu tên sản phẩm |
| S5 | A (cùng loại S3) | AWS Well-Architected, REL12-BP05 — https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_game_days_resiliency.html | Báo trước các bên, rút lại khi có ảnh hưởng xấu. Không dán vào caption |

Caption chỉ dùng S1 và S6 (cả hai hạng A, khoa học). S2–S5 dùng ở YouTube/comment ghim khi cần.

### Bám fact-check

- Định nghĩa: chaos engineering là **thí nghiệm để xây niềm tin**, không phải phá bừa (S1: "more subtle than simply break things in production"). **Không viết** "chứng minh hệ thống an toàn", "chaos engineering luôn tìm ra lỗi", "ai cũng phải làm", "thay cho test thông thường", "phải chạy ở production".
- Bốn bước (steady state, giả thuyết, gây sự cố giống thật, tìm chỗ giả thuyết sai) theo S1. **Nguồn gốc còn so với nhóm đối chứng** (fact-check M3): trong S1/S2, giả thuyết là steady state giữ nguyên ở cả nhóm đối chứng và nhóm thử nghiệm; video đơn giản hoá còn "giữ nguyên" và truyện làng cũng không có nhóm đối chứng. Caption và comment ghim phải kèm câu này. **Không viết** để người xem hiểu rằng chaos engineering chỉ so với số đo ngày thường.
- "Blast radius" = phạm vi ảnh hưởng; "giữ phạm vi nhỏ" hay "thu hẹp blast radius" là hành động giữ nhỏ, không phải tên của hành động. **Không viết** "blast radius là việc giữ nhỏ".
- Điều kiện dừng và đường lui là **khuyến nghị thực hành** (S3, S4, S5, S6), **không** nằm trong định nghĩa gốc của S1/S2. Dùng "nên", không dùng "phải/bắt buộc". **Không viết** "S1/S2 yêu cầu điều kiện dừng".
- "Hệ thống **thường** đổi liên tục, nên thử một lần chưa đủ; về sau **nên** tự động" (S1). **Không viết** "hệ thống luôn đổi" hay "bắt buộc tự động hoá".
- Không thấy chỗ yếu thì "thêm niềm tin", không phải "an toàn tuyệt đối".
- Cái giá: tốn công và rủi ro thật (S2, S1, S3). Không có con số về mức tốn hay ngưỡng.
- Cầu được **đóng bằng tấm chắn**, không gãy, không bị phá; mọi nhân vật thiện lương, không có kẻ gian. Cụ Bá, anh Tuần, thầy Phúc, ông Kình, Cam, ông Lành và truyện năm xóm/một khắc/vạch đỏ/quầy gửi lại dồn dập là ASSUMPTION/hư cấu; bác Thiết và bà Hai chỉ hiện bằng biển/đồ vật.
- Câu kết "Đừng đợi cây cầu tự gãy mới biết làng có chịu được không." là **OPINION** của series. Trong caption mở bằng "Theo mình". "Năm xóm, một chợ chung. Chợ vẫn mở." là dòng kết truyện, không phải phát biểu kỹ thuật.
- Không tên công ty, công cụ chaos hay sự cố thật (kể cả khi dẫn S1); không nêu nơi tác giả làm việc.

## TikTok

Caption vi:

```text
Không ai ép, cụ Bá tự cho đóng cây cầu sang xóm Chài một khắc, có báo trước cả năm xóm và có người đứng sẵn. Trong hệ thống, đây là chaos engineering: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố, không phải phá bừa. Bốn bước: chọn số đo bình thường (steady state), đặt giả thuyết nó giữ nguyên, gây sự cố giống thật, tìm chỗ giả thuyết sai (nguồn gốc còn so với nhóm đối chứng). Giữ phạm vi ảnh hưởng nhỏ; nên có điều kiện dừng và đường lui. Cái giá: tốn công, rủi ro thật. Theo mình, đừng đợi cây cầu tự gãy mới biết làng có chịu được không.

Nguồn hạng A: https://doi.org/10.1109/MS.2016.60 ; https://doi.org/10.1145/3777375

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #chaosengineering #dotincay #vanhanh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Cố tình đóng cây cầu một khắc: chaos engineering là gì (Đình Sinh #60)**

Biến thể: **Chaos engineering không phải phá bừa, mà là thí nghiệm có kiểm soát (Đình Sinh #60)**

Cả hai dưới 100 ký tự (người đăng đếm lại trên giao diện).

Mô tả vi:

```text
Cụ Bá tự cho đóng cây cầu sang xóm Chài đúng một khắc: đã báo trước cả năm xóm, có người đứng sẵn, số đơn tụt quá mức đã định thì mở lại ngay. Làng ghi chỗ hỏng để sửa.

Trong hệ thống, đây là chaos engineering: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật, không phải phá bừa. Bốn bước: một, chọn số đo bình thường (steady state); hai, đặt giả thuyết nó giữ nguyên; ba, gây sự cố giống thật (ví dụ đường mạng bị cắt); bốn, tìm chỗ giả thuyết sai. Lưu ý: trong nguồn gốc, giả thuyết là số đo giữ nguyên ở cả nhóm đối chứng và nhóm thử nghiệm; video đơn giản hoá phần này.

Giữ phạm vi ảnh hưởng thật nhỏ (thu hẹp blast radius). Nên có điều kiện dừng và đường lui; đây là khuyến nghị thực hành, không phải một phần của định nghĩa. Thấy chỗ yếu thì sửa rồi thử lại; không thấy chỗ yếu thì thêm niềm tin. Cái giá: tốn công và rủi ro thật. Hệ thống thường đổi liên tục nên thử một lần chưa đủ; về sau nên tự động.

Theo mình, đừng đợi cây cầu tự gãy mới biết làng có chịu được không.

Nguồn:
S1 — Basiri et al., "Chaos Engineering", IEEE Software 33(3), 2016 (A): https://doi.org/10.1109/MS.2016.60
S6 — Owotogbe et al., "Chaos Engineering: A Multi-Vocal Literature Review", ACM Computing Surveys, 2025 (A): https://doi.org/10.1145/3777375
S2 — Principles of Chaos Engineering (B, bổ trợ): https://principlesofchaos.org/
S3 — AWS Well-Architected, REL12-BP04 (hướng dẫn của một nhà cung cấp, khuyến nghị về điều kiện dừng và đường lui): https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_failure_injection_resiliency.html

Chuyện làng Đình Sinh, tập 60/60, kết mùa 2. Mọi tình tiết và nhân vật trong làng là minh hoạ hư cấu, không phải sự cố hay chuẩn của hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #chaosengineering #dotincay #vanhanh #Shorts
```

Upload SRT `ds60.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiện hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Không ai ép: cụ Bá tự cho đóng cây cầu sang xóm Chài một khắc, đã báo cả năm xóm, có anh Tuần đứng sẵn tay trên tấm chắn. Số đơn tụt quá mức đã định thì mở lại ngay; một quầy gửi lại dồn dập nên làng ghi chỗ hỏng để sửa. Trong hệ thống, đây là chaos engineering: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố, không phải phá bừa. Chọn số đo bình thường (steady state), đặt giả thuyết nó giữ nguyên, gây sự cố giống thật, tìm chỗ giả thuyết sai. Nguồn gốc còn so với nhóm đối chứng, video đơn giản hoá. Giữ phạm vi ảnh hưởng nhỏ; nên có điều kiện dừng và đường lui (khuyến nghị thực hành, không phải một phần của định nghĩa). Cái giá: tốn công, rủi ro thật.

Theo mình, đừng đợi cây cầu tự gãy mới biết làng có chịu được không.

Nguồn hạng A: https://doi.org/10.1109/MS.2016.60
Tổng quan độc lập (A): https://doi.org/10.1145/3777375

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #chaosengineering #dotincay #vanhanh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở chỗ bạn, đã có ai thử cố ý làm hỏng một phần nhỏ để xem hệ thống có chịu nổi không chưa? Nếu có, điều kiện dừng được định từ trước như thế nào?**

Nội dung ghim:

> Chaos engineering là thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật (S1). Bốn bước: chọn số đo bình thường (steady state), đặt giả thuyết nó giữ nguyên, gây sự cố giống thật, tìm chỗ giả thuyết sai. Nguồn gốc còn so với nhóm đối chứng; video đơn giản hoá. Giữ phạm vi ảnh hưởng (blast radius) nhỏ; điều kiện dừng và đường lui là khuyến nghị thực hành, không phải một phần của định nghĩa gốc (S3 là hướng dẫn của một nhà cung cấp; S6 tổng hợp chúng là thực hành phổ biến). Thấy chỗ yếu thì sửa rồi thử lại; không thấy chỗ yếu thì thêm niềm tin, không phải chứng minh an toàn. Cái giá: tốn công, rủi ro thật. Nguồn A: S1 https://doi.org/10.1109/MS.2016.60 ; S6 https://doi.org/10.1145/3777375 . Bổ trợ: S2 (B) https://principlesofchaos.org/ ; S3 https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_failure_injection_resiliency.html . Chuyện làng và nhân vật là minh hoạ hư cấu.

Lưu ý trả lời comment: giữ "nên", "thường", "khuyến nghị thực hành", "thêm niềm tin"; không viết "chứng minh hệ thống an toàn", "phải có điều kiện dừng", "hệ thống luôn đổi", "chaos engineering thay cho test thường", "luôn chạy ở production". Không nêu tên công ty, công cụ chaos hay sự cố thật, không đưa con số ngưỡng/tỉ lệ. Nếu người xem kể trường hợp thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ; nếu có hỏi về thử trên hệ thống thật, chỉ nói ở mức khái niệm, không hướng dẫn từng bước.

## Gợi ý tập tiếp theo

Không có: ds60 là tập cuối của mùa 2 (60/60), video kết bằng "Hết mùa 2" và **không có teaser mùa sau**. Không gợi ý hay hứa tập/mùa tiếp, không hứa ngày phát hành. Nếu muốn dẫn người xem sang tập khác, có thể nhắc ds53 (thử nhỏ một quầy cân mới) vì liên quan về ý "thử nhỏ, thu lại được", nhưng đó là quyết định của người đăng, không đưa vào caption.

## Việc con người làm trước khi đăng

1. Xác nhận gate: `status.yaml` ghi `fact_check: passed`, `qa: passed`; QA phần VO/mix dựa trên xác nhận "ổn" của chủ kênh, `pronunciation.tsv` chưa điền từng từ. Nếu còn nghi (đặc biệt câu chốt "chợ chung" 75.90–78.46s, ASR nghe "chợ trung"), nghe lại theo checklist và ghi vào `pronunciation.tsv`.
2. Nếu có từ đọc sai: thu lại nhịp, dựng lại, chạy lại QA; số đo, MD5 và mốc trong file này phải cập nhật theo bản mới.
3. Minor còn mở trong qa.md (mốc theo QA): m1 (tâm cụm hình lệch tới -1,5 px, 15.5–17.5s và -1,0 px, 26.5–28.5s), m2 (hook 0–3s và nhịp 12 75–78s: thân dưới trống khoảng 1/5 khung, bảng "ĐÓNG" lệch trái ở nhịp 12), m3 (6b, 29.5–33s và 13, 76–79s: bóng đen giơ vật trông như gậy/cuốc), m4 (nhịp 10, 62–66s: khe nhãn cách plaque khoảng 25 px), m5 (nhịp 6, 30–33s: "người đưa tin" nhỏ khó nhận ra), m6 (nhịp 13: ba ô nhìn lại 0,4s mỗi ô, khó nhận ra), m7 (`layout-check` ngưỡng rộng hơn 1 px), m8 (`pronunciation.tsv` 9 từ còn `ear?`), m9 (header script/storyboard còn ghi mốc ước). Chủ series quyết định có dựng lại hay chấp nhận.
4. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề, nét mép hình; kiểm bản sau khi nền tảng mã hoá lại 24fps.
5. Bật nhãn AI theo từng nền tảng (Facebook bật khai báo AI; TikTok bật AI-generated; YouTube giữ dòng TTS và trả lời trung thực nếu Studio hỏi); giữ nguyên hai dòng chân mô tả và ít nhất một link nguồn hạng A (S1) trên mỗi caption.
6. Tạo/chọn ảnh bìa (kiểm có `poster.jpg` chưa); xem crop từng nền tảng; kiểm SRT không tạo lớp phụ đề trùng.
7. Mở lại S1 và S6 (và S2/S3 nếu dẫn) trước khi dán; đối chiếu caption không thêm số liệu, tên hãng, tên công cụ chaos hay khẳng định tuyệt đối; không nhắc mùa sau.
8. Quyết định ngoài tập (không chặn đăng): `season-2.md` §6 và outline hàng 60 vẫn mâu thuẫn về thời điểm chủ series quyết teaser mùa 3; chủ series sửa tài liệu cho khớp.
9. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
