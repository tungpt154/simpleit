# Publish — 2026-058-ds58-dem-ai-cung-chay-di-sua

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (`status.yaml`). Vòng 3 ngày 2026-11-11 kiểm script v1.3, 0 blocker, 0 major, 2 minor không chặn (M1: nhãn nhịp 7 trong script gọi vế chia vai là FACT, thực chất là ví dụ; M2: câu kết nhịp 11 là OPINION của series, không kèm cụm đánh dấu trên hình). Không ảnh hưởng lời đọc hay chữ trên hình.
- QA: **pending** (`status.yaml`). Theo qa.md vòng 3 (bản MD5 `c05ebcc8228ae47ab3aece4c08a58f6c`, 82,625s): hình và kỹ thuật đạt, 0 blocker, 0 major (MJ1 cartouche nhịp 11 nhấp nháy và MJ2 teaser nhịp 12 đã sửa), còn minor; **chờ người nghe VO và mix**. Nhận dạng giọng tự động (ASR) nghe lệch ở nhiều chỗ, trong đó có **đầu nhịp 2 "Làng giờ" (ASR nghe "Tạm giờ")**; ASR không thay thế nghe tai.
- Chưa chuyển stage sang publish-ready cho tới khi người nghe xác nhận và gate QA được ghi `passed`. File này là bản chuẩn bị metadata, không phải xác nhận được phép đăng.
- **Blocker tiềm ẩn:** nếu tai người cũng nghe "Tạm giờ" ở đầu nhịp 2 thì lệch nghĩa ("Làng giờ có năm xóm"), phải thu lại nhịp 2, dựng lại, chạy lại QA.
- Mốc trong script (kết ở 84s) và storyboard ("Chưa có VO", mốc ước lượng) là lịch sử, đã lỗi thời so với bản dựng. Checklist bên dưới dùng mốc thật từ `assets/audio/vo.vi/vo.json` của bản hiện hành (tổng VO 82,14s; video 82,625s theo qa.md).

## Điều kiện còn mở và checklist nghe tai

Nghe liền toàn bộ video 0.00–82.63s trên bản mix cuối, kiểm cả phụ đề, nhạc, trống, tiếng người. Mốc lấy từ `vo.json` (bắt đầu–kết thúc = `start` đến `start + duration`):

- [ ] 0.00–3.04s (nhịp 1): "Đêm ấy, ai cũng chạy đi sửa. Mà chẳng ai nghe ai." Trống dồn nền có lấn lời không.
- [ ] 3.65–8.37s (nhịp 2): **đầu câu "Làng giờ có năm xóm"** (ASR nghe "Tạm giờ": nếu tai cũng nghe sai thì blocker, thu lại nhịp 2); "đơn giao **trễ** hàng loạt" (ASR nghe "chế", từ trung tâm); "trống **dồn**" (ASR nghe "rồi").
- [ ] 8.67–17.87s (nhịp 3, dày khoảng 250 âm tiết/phút): "đứng **gãi** đầu" (ASR nghe "gái"); ngắt câu giữa "mười người, mười lệnh ngược nhau" và "Các xóm bên chờ hàng, không ai báo họ một lời".
- [ ] 18.17–31.21s (nhịp 4, dài 13s, dày): "sân **đình**" (ASR nghe "đỉnh"); "Chỉ huy", "báo tin"; "chặn chỗ **ùn** lan ra" (ASR nghe "ủn"); trống ngừng ở đầu nhịp có tự nhiên không.
- [ ] 31.51–36.47s (nhịp 5): "**Kẻo** đến lúc **cháy** mới đi chọn người thì dễ muộn" (ASR nghe "kéo"); "nên", "dễ muộn" phải đủ.
- [ ] 36.77–42.45s (nhịp 6): tiếng mõ đầu nhịp không lấn lời; "incident response", "ứng phó sự cố", "incident commander" (nghe thành tiếng Anh tự nhiên hay phiên âm méo).
- [ ] 42.45–45.96s: khoảng lặng khoảng 3,3s sau nhịp 6 (qa.md: 42,7–45,96s) có tự nhiên không; nhãn "vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST" vẫn hiện.
- [ ] 45.96–54.52s (nhịp 7): "unity of command"; "Ví dụ, việc chia vai: chỉ huy, báo tin, ghi chép, xử lý" (phải nghe đủ "Ví dụ").
- [ ] 54.82–60.82s (nhịp 8): "**Ưu** tiên" (ASR nghe "lưu", 1/10 hạt giống), "containment", "nên giữ lại bằng chứng" (phải có "nên").
- [ ] 61.12–65.60s (nhịp 9): "nên định sẵn", "dễ muộn".
- [ ] 65.90–72.22s (nhịp 10): "sự cố nhỏ thì một người giữ nhiều vai"; "sự cố lớn thì chỉ huy lo điều phối, không tự tay sửa".
- [ ] 72.68–75.80s (nhịp 11): "Lúc **cháy** nhà không cần mười người chỉ huy. Cần một." (ASR nghe "trái" một lần).
- [ ] 76.10–79.22s (nhịp 12): "Nhưng rồi… sáng hôm sau, cả làng họp để tìm xem ai có lỗi."
- [ ] 79.82–82.14s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; hai disclaimer hiện đủ.

Thuật ngữ `ear?` trong `pronunciation.tsv` của tập (13 mục, chưa có tai người): incident response, incident commander, unity of command, containment, ưu tiên, ùn, sân đình, trễ, dồn, gãi, kẻo, cháy, Làng giờ. Cần nghe xác nhận, ghi lại kết quả.

Nếu nghe thấy từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp liên quan, dựng lại, chạy lại QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập 58/60, mùa 2, chương IV (vận hành và phát hành); tên "Đêm ai cũng chạy đi sửa". Khái niệm: incident response (ứng phó sự cố), incident commander, unity of command, containment. Vai incident commander có gốc từ NIMS/ICS của FEMA (Mỹ), không phải từ NIST.
- File: `exports/2026-058-ds58-dem-ai-cung-chay-di-sua.vi.all.mp4` (tên theo quy ước các tập trước; lượt này không có công cụ liệt kê thư mục nên chưa tự xác nhận tệp có trên đĩa; `exports/render-log.json` có và ghi MD5 dưới đây). Theo qa.md vòng 3 và `exports/render-log.json`: 1080×1920, H.264, 24fps, AAC 48 kHz, 82,625s (dưới 90s), **-14,0 LUFS**, LRA 3,0 LU, true peak **-1,7 dBFS** (theo qa.md vòng 3, chạy lại ebur128). MD5 `c05ebcc8228ae47ab3aece4c08a58f6c`. 24fps là ngoại lệ Lemo, chưa xác nhận thực nghiệm trên từng nền tảng. Nếu dựng lại thì số đo và checklist phải làm lại.
- SRT: `captions/ds58.vi.srt`, 32 cue (theo qa.md), chữ gốc từ script; phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình/VieNeu v3 Turbo; licence được chủ series xác nhận ngày 2026-10-26 (publish-notes). Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: chưa có `exports/poster.jpg` ở thời điểm viết file này. Gợi ý khung hook ở khoảng 2s (tiêu đề "Ai cũng chạy đi sửa · chẳng ai nghe ai", hai người giằng cửa kho, bóng người chạy). Người chọn khung và xem crop từng nền tảng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`publish-notes.md`, `docs/04-platform-specs.md`): Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi. Chưa xác minh lại chính sách nền tảng ở lượt này; người đăng kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S4) và cả hai dòng chân mô tả. Nguồn đầy đủ ở mô tả YouTube và comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp trong storyboard dùng CamelCase 7 thẻ; đã đổi theo quy ước series.)
- Không thêm tên hãng, tên công cụ ứng phó, sự cố thật, thời gian xử lý, tỉ lệ cải thiện hay tỉ lệ người/chỉ huy (không nêu span of control). "Năm xóm", "mười người, mười lệnh", tên nhân vật là truyện, không phải số liệu.

### Nguồn

ID/URL theo `research/sources.md` của tập 58 (nguyên văn). Chưa kiểm link ở lượt này (không có công cụ web); fact-check vòng 3 ngày 2026-11-11 đã mở các nguồn, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S4 | A | NIST SP 800-61r3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management, 04/2025 — https://doi.org/10.6028/NIST.SP.800-61r3 (PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf) | "Incident response" = ứng phó sự cố; containment = chặn sự cố lan ra; nguyên nhân gốc; giữ bằng chứng (có điều kiện cân nhắc); vai và quyền nên ghi sẵn, quy trình có thể được tập; **không có** "incident commander" (chỉ "incident lead", mức "Consider designating") |
| S2 | A | FEMA EMI, ICS Review Document (ICS 300), 03/2018 — https://training.fema.gov/emiweb/is/icsresource/assets/ics%20review%20document.pdf | Đặc biệt ở sự cố lớn, chỉ huy quản lý tổ chức, không quản lý sự cố; ICS áp dụng nhiều lĩnh vực |
| S3 | A | FEMA EMI, Glossary of Related Terms — https://training.fema.gov/emiweb/is/icsresource/assets/glossary%20of%20related%20terms.pdf | Định nghĩa Unity of Command và Incident Commander |
| S7 | A | FEMA NDEMU, trang chương trình NIMS — https://training.fema.gov/programs/nims-ics-position-specific/ | NIMS Third Edition (October 2017) là bản hiện hành; NIMS dùng cho sự cố mọi quy mô |
| S1 | A | FEMA, NIMS Third Edition, 10/2017 — https://www.fema.gov/sites/default/files/2020-07/fema_nims_doctrine-2017.pdf | Unity of command, Single Incident Commander, Unified Command, một người giữ nhiều chức năng ở sự cố nhỏ. **Không dán vào caption**: fema.gov trả 403 với công cụ tải; người đăng tự mở bằng trình duyệt. Không dùng URL Wayback |
| S6 | B | Google, Site Reliability Engineering, ch. 14 — https://sre.google/sre-book/managing-incidents/ | Bổ trợ: "Stop the bleeding, restore service, and preserve the evidence for root-causing"; cách làm của một công ty về chính quy trình của họ |

S5 (NIST SP 800-61r2) đã bị rút (2025-04-03), không đưa vào caption.

### Bám fact-check

- "Incident response" là thuật ngữ của NIST (tên SP 800-61r3). "Incident commander" là vai có gốc từ NIMS/ICS của FEMA (Mỹ). **Không viết** "NIST khuyến nghị/quy định incident commander", không viết "ngành IT dùng ICS" hay "ICS là chuẩn của IT". NIMS là khung cho ứng phó khẩn cấp mọi loại sự cố.
- Unity of command: mỗi người chỉ báo cáo cho một người, để khỏi nhận lệnh ngược nhau (S1, S3).
- Bốn vai "chỉ huy, báo tin, ghi chép, xử lý" **chỉ là ví dụ** chia vai, cách gom của tập, không phải danh sách chuẩn. **Không viết** "ICS có bốn vai", "bốn vai chuẩn".
- Containment (chặn sự cố lan ra) là **ưu tiên** trước; tìm nguyên nhân gốc đi sau; vẫn **nên** giữ bằng chứng. Thứ tự này là đánh đổi, không phải luật cứng (NIST: mọi quyết định có đánh đổi); nguồn phát biểu thành thứ tự chỉ có hạng B (S6). **Không viết** "luôn chặn trước", "phải giữ bằng chứng", "bắt buộc".
- Cái giá: vai và quyền **nên** định sẵn, quy trình **nên** tập; đến lúc cần mới tìm thì **dễ** muộn. **Không viết** "phải tập", "thì đã muộn", "NIST bắt buộc tập".
- Sự cố nhỏ thì một người có thể giữ nhiều vai; sự cố lớn thì chỉ huy điều phối, không tự tay sửa (S2: "especially in larger incidents"). Không có ngưỡng nhỏ/lớn, không có con số.
- Câu kết "Lúc cháy nhà không cần mười người chỉ huy. Cần một." là **OPINION** của series, đúng trong phạm vi một thẩm quyền. Khi nhiều cơ quan cùng có thẩm quyền, NIMS dùng Unified Command ("there is no one 'commander'", S1); vế này cố ý không đưa vào video. Trong caption mở câu này bằng "Theo mình" và không dùng như số liệu hay luật.
- Câu chuyện làng, năm xóm, nhân vật (cụ Bá, anh Tuần, Cam, ông Lành, bác Thiết), cuộn lệnh dấu đỏ, ván vai, trống dồn, "mười lệnh", teaser sáng hôm sau là ASSUMPTION/hư cấu. Truyện ds58 không có cảnh tìm người có lỗi; teaser chỉ mở sang tập sau.

## TikTok

Caption vi:

```text
Một đêm đơn giao trễ, cả làng chạy ra sửa mà chẳng ai nghe ai. Trong hệ thống: incident response là ứng phó sự cố; vai incident commander có gốc từ NIMS/ICS của FEMA (Mỹ), không phải từ NIST. Unity of command: mỗi người chỉ báo cáo cho một người. Ưu tiên chặn sự cố lan ra (containment), tìm nguyên nhân gốc sau, vẫn nên giữ bằng chứng. Cái giá: nên định vai và tập từ trước. Theo mình, lúc cháy nhà không cần mười người chỉ huy. Cần một.

Nguồn hạng A: NIST https://doi.org/10.6028/NIST.SP.800-61r3

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #ungphosuco #incidentresponse #vanhanh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Đêm ai cũng chạy đi sửa — incident response và incident commander (Đình Sinh #58)**

Biến thể: **Mười người ra mười lệnh: ứng phó sự cố và vai chỉ huy (Đình Sinh #58)**

Mô tả vi:

```text
Một đêm đơn giao trễ hàng loạt, cả làng Đình Sinh chạy ra sửa mà chẳng ai nghe ai: mười người, mười lệnh ngược nhau, các xóm bên chờ hàng mà không ai báo. Cụ Bá đã cử trước một người chỉ huy và một người báo tin; ai cũng chỉ nghe một người.

Trong hệ thống, đây là incident response (ứng phó sự cố). Vai incident commander có gốc từ NIMS/ICS của FEMA (Mỹ), không phải từ NIST. Unity of command: mỗi người chỉ báo cáo cho một người, để khỏi nhận lệnh ngược nhau. Việc chia vai (ví dụ: chỉ huy, báo tin, ghi chép, xử lý) chỉ là một cách gom, không phải danh sách chuẩn.

Ưu tiên chặn sự cố lan ra (containment), tìm nguyên nhân gốc sau, nhưng vẫn nên giữ bằng chứng. Cái giá: vai và quyền nên định sẵn, rồi tập đều; đến lúc cần mới tìm thì dễ muộn. Sự cố nhỏ thì một người có thể giữ nhiều vai; sự cố lớn thì chỉ huy điều phối, không tự tay sửa.

Theo mình, lúc cháy nhà không cần mười người chỉ huy. Cần một (trong phạm vi một thẩm quyền).

Nguồn:
S4 — NIST SP 800-61r3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management (A): https://doi.org/10.6028/NIST.SP.800-61r3
S2 — FEMA EMI, ICS Review Document (A): https://training.fema.gov/emiweb/is/icsresource/assets/ics%20review%20document.pdf
S3 — FEMA EMI, Glossary of Related Terms (A): https://training.fema.gov/emiweb/is/icsresource/assets/glossary%20of%20related%20terms.pdf
S7 — FEMA NDEMU, trang chương trình NIMS (A): https://training.fema.gov/programs/nims-ics-position-specific/
S6 — Google, Site Reliability Engineering, ch. 14 (B, bổ trợ, cách làm của một công ty): https://sre.google/sre-book/managing-incidents/

Chuyện làng Đình Sinh, tập 58/60, mùa 2. Mọi tình tiết và nhân vật trong làng là minh hoạ hư cấu, không phải sự cố hay chuẩn của hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #ungphosuco #incidentresponse #vanhanh #Shorts
```

Upload SRT `ds58.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiện hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Đêm ấy ai cũng chạy đi sửa, mà chẳng ai nghe ai: mười người, mười lệnh ngược nhau, các xóm bên chờ hàng không ai báo. Trong hệ thống, cách sửa là ứng phó sự cố có tổ chức (incident response): một người chỉ huy (incident commander, vai có gốc từ NIMS/ICS của FEMA, không phải từ NIST), mỗi người chỉ báo cáo cho một người (unity of command), và một người lo báo tin. Việc chia vai chỉ là ví dụ, không phải danh sách chuẩn. Ưu tiên chặn sự cố lan ra (containment), tìm nguyên nhân gốc sau, vẫn nên giữ bằng chứng. Cái giá: nên định vai, giao quyền và tập từ trước.

Theo mình, lúc cháy nhà không cần mười người chỉ huy. Cần một.

Nguồn hạng A: NIST https://doi.org/10.6028/NIST.SP.800-61r3
Đọc thêm (A, FEMA): https://training.fema.gov/emiweb/is/icsresource/assets/glossary%20of%20related%20terms.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #ungphosuco #incidentresponse #vanhanh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở chỗ bạn, khi có sự cố thì ai là người chỉ huy và ai lo báo tin ra ngoài? Vai đó có được ghi sẵn từ trước, hay đến lúc cháy mới chọn?**

Nội dung ghim:

> Incident response là ứng phó sự cố (NIST SP 800-61r3). Vai incident commander có gốc từ NIMS/ICS của FEMA (Mỹ); NIST SP 800-61r3 không có vai này, chỉ nói "incident lead" ở mức "Consider designating". Unity of command: mỗi người chỉ báo cáo cho một người. Chia vai (chỉ huy, báo tin, ghi chép, xử lý) chỉ là ví dụ, không phải danh sách chuẩn. Ưu tiên chặn sự cố lan ra (containment), tìm nguyên nhân gốc sau, vẫn nên giữ bằng chứng; mọi cách xử lý đều có đánh đổi. Vai và quyền nên ghi sẵn, quy trình nên được tập. Nguồn A: S4 https://doi.org/10.6028/NIST.SP.800-61r3 ; S2 https://training.fema.gov/emiweb/is/icsresource/assets/ics%20review%20document.pdf ; S3 https://training.fema.gov/emiweb/is/icsresource/assets/glossary%20of%20related%20terms.pdf ; S7 https://training.fema.gov/programs/nims-ics-position-specific/ . Vế thứ tự "chặn trước, tìm sau" có thêm nguồn hạng B: S6 https://sre.google/sre-book/managing-incidents/ . Chuyện làng và nhân vật là minh hoạ hư cấu.

Lưu ý trả lời comment: giữ "ví dụ", "ưu tiên", "nên", "dễ muộn"; không viết "NIST khuyến nghị incident commander", "ngành IT dùng ICS", "ICS có bốn vai", "luôn chặn trước", "phải tập". Nếu có người hỏi về nhiều cơ quan cùng thẩm quyền: NIMS dùng Unified Command, không có một "commander" duy nhất (S1, người đăng mở bằng trình duyệt trước khi dẫn); câu kết của video chỉ đúng trong phạm vi một thẩm quyền. Không nêu tên công cụ, hãng hay sự cố thật. Nếu người xem kể trường hợp thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 59 — **Họp làng không tìm người để phạt**, theo outline-s2.md hàng 59: bác Thiết (thợ rèn đổi quả cân) bị cả làng trách, lần sau ai cũng giấu lỗi; biên bản sau sự cố ghi chuyện gì xảy ra, vì sao cách làm của làng để nó xảy ra được, việc cần sửa có người nhận; khái niệm blameless postmortem. Teaser cuối tập 58 ("Nhưng rồi… sáng hôm sau, cả làng họp để tìm xem ai có lỗi") đã mở sang tập này. Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Nghe liền toàn bộ video bản mix cuối theo checklist, đặc biệt **"Làng giờ" ở 3.65s** (blocker nếu nghe "Tạm giờ"), "trễ" (3.65s), "dồn", "gãi" (8.67s), "ùn" và "sân đình" (18.17s), "kẻo/cháy" (31.51s), "ưu tiên" (54.82s), "cháy" (72.68s), cách đọc incident response/incident commander/unity of command/containment (36.77–60.82s), mõ nhịp 6 (36.77s) và khoảng lặng 42.45–45.96s. Ghi kết quả vào qa.md; chỉ đăng khi `gates.qa: passed`.
2. Nếu có từ đọc sai: ghi `pronunciation.tsv`, thu lại nhịp, dựng lại, chạy lại QA; số đo, MD5 và mốc trong file này phải cập nhật theo bản mới.
3. Minor còn mở trong qa.md (mốc theo QA): n12-a (nhịp 12, 76.5–79.8s: "cúi đầu" đọc yếu, đầu chỉ hạ khoảng 19 px, dân chỉ chếch mắt), n12-b (nhịp 12: cảnh thưa, cụm cao khoảng 220 px), m1 (cụm hình mặt trước lệch 1–4 px so với x=540, nặng nhất 4g khoảng 30–31s +4 px), m4 (3c, 13.0s), m5 (3d, 13.6–16s: bác Thiết giơ búa, không có tay gãi đầu), m6 (biển cổng chợ ds58 không chữ, ds57 có chữ; màu mái cổng khác giữa hook và 2a), m7 (3e, 16–18s), m8 (4f–4g, 28.7–31.3s), m9 (khe nhãn–plaque khoảng 15–20 px ở nhiều nhịp), m11 (nhịp 6, 37–40s: khối rỗng khoảng 3,3s), m12 (nhịp 11, 74.5s: anh Tuần đầu lệch khoảng 27 px, cụm bbox vẫn cân), mặt trăng vắt mép dải trời 3a–3b, m13 (storyboard còn ghi "Chưa có VO"; script header "~84s", thực tế 82,6s). Chủ series quyết định có dựng lại hay chấp nhận.
4. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề, nét mép hình; kiểm bản sau khi nền tảng mã hoá lại 24fps.
5. Bật nhãn AI theo từng nền tảng; giữ nguyên hai dòng chân mô tả và ít nhất một link nguồn hạng A trên mỗi caption.
6. Tạo/chọn ảnh bìa (chưa có `poster.jpg`); xem crop từng nền tảng; kiểm SRT không tạo lớp phụ đề trùng.
7. Mở lại S4/S2/S3/S7 trước khi dán; mở S1 (fema.gov) bằng trình duyệt nếu muốn dẫn; đối chiếu caption không thêm số liệu, tên hãng hay khẳng định tuyệt đối, và không gán "incident commander" cho NIST.
8. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
