# Publish — 2026-057-ds57-loi-hua-voi-xom-ben

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (`status.yaml`). Vòng 3 ngày 2026-11-11 kiểm script v1.2, 0 blocker, 0 major, 2 minor (M1: cột visual nhịp 9 trong script còn ghi sổ trực, storyboard/video đã dùng bảng đếm; M2: ghi chú tài liệu cũ). Không ảnh hưởng lời đọc hay chữ trên hình.
- QA: **pending** (`status.yaml`). Theo qa.md vòng 2 (bản MD5 `d4a1efd152dafff67d8700493a688b9e`): hình và kỹ thuật đạt, 0 blocker, 0 major, còn minor; **chờ người nghe VO và mix**. Nhận dạng giọng tự động (ASR) nghe lệch ở nhiều chỗ, trong đó có từ trung tâm "trễ"; ASR không thay thế nghe tai.
- Chưa chuyển stage sang publish-ready cho tới khi người nghe xác nhận và gate QA được ghi `passed`. File này là bản chuẩn bị metadata, không phải xác nhận được phép đăng.
- Mốc thời gian trong script (kết ở 85s) và storyboard ("chưa có VO", mốc ước lượng) là lịch sử. Checklist bên dưới dùng mốc thật từ `assets/audio/vo.vi/vo.json` của bản hiện hành (tổng VO 86,25s).

## Điều kiện còn mở và checklist nghe tai

Nghe liền toàn bộ video 0.00–86.75s trên bản mix cuối, kiểm cả phụ đề, nhạc, tiếng chợ/mưa. Mốc lấy từ `vo.json`:

- [ ] 0.00–2.64s (nhịp 1): "Hứa giao trong ngày. Mà đơn nằm lại bến tới tối." ASR nghe "giao" thành "sao", "bến" thành "bên".
- [ ] 2.94–6.54s (nhịp 2): "Làng giờ có năm xóm. Làng hứa với bốn xóm: mọi đơn giao trong ngày."
- [ ] 8.06–14.14s (nhịp 3): "đò chậm", "Đơn trễ, các xóm nhớ", "Rồi chẳng xóm nào tin lời hứa nữa". ASR nghe "Rồi" thành "dù".
- [ ] 14.46–18.46s (nhịp 4): **"Cụ Bá"** (ASR nghe "của/cô bà"), "anh Tuần đếm".
- [ ] 19.04–24.00s (nhịp 5): "Lời hứa", "chín mươi tám trên một trăm đơn", "Trễ quá mức thì **đền**" (ASR nghe "nền").
- [ ] 24.51–32.75s (nhịp 6, dài khoảng 8s): **"Mục tiêu"** (ASR nghe "lúc tiêu"), "chín mươi chín", **"trễ" hai lần** (ASR nghe "chẽ"), "thanh gỗ", ngắt câu.
- [ ] 33.05–36.73s (nhịp 7): "Cái giá: ngày nào cũng phải đếm. Hết vạch, việc mới phải chờ."
- [ ] 37.33–41.81s (nhịp 8): cách đọc SLI/SLO/SLA/error budget; log drum thay mõ (khoảng 36.9s) có lấn lời không.
- [ ] 42.11–50.27s (nhịp 9): ba câu định nghĩa, phân biệt rõ ét-eo-ai / ét-eo-ô / ét-eo-ây; "có hậu quả nếu không đạt".
- [ ] 52.29–61.49s (nhịp 10): "thường chặt hơn", "Phần SLO cho phép không đạt là error budget", "theo luật định từ trước, thường tạm ngừng cái mới để lo sửa" (ASR nghe "lo" thành "lau"). Giữ đủ "thường".
- [ ] 61.79–66.27s (nhịp 11): "Một trăm phần trăm gần như luôn là mục tiêu sai" (phải có "gần như luôn"); phụ đề hiện sớm khoảng 0,6s so với lời (minor m5 trong qa.md).
- [ ] 66.63–71.99s (nhịp 12): "trễ" không tự hiểu; "đếm gì, kỳ nào, cái gì không tính". ASR nghe "làng" thành "làm".
- [ ] 73.79–76.99s (nhịp 13): "Hứa điều mình đo được. Và **chừa** chỗ cho những ngày không như ý." (ASR nghe "chưa").
- [ ] 78.69–83.33s (nhịp 14): "đơn trễ hàng loạt" (ASR nghe "chế"), "sửa" (ASR nghe "xửa"); nhạc ngắt và trống dồn không lấn câu "Cả làng chạy ra...".
- [ ] 83.93–86.25s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; hai disclaimer hiện đủ.

Thuật ngữ `ear?` trong `pronunciation.tsv` của tập: SLI (ét-eo-ai), SLO (ét-eo-ô), SLA (ét-eo-ây), error budget. Cần nghe xác nhận, ghi lại kết quả.

Nếu nghe thấy "trễ" thành "chẽ/chế" hoặc từ sai khác: ghi vào `pronunciation.tsv`, thu lại nhịp liên quan, dựng lại, chạy lại QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập 57/60, mùa 2, chương IV (vận hành và phát hành); tên "Lời hứa với xóm bên". Khái niệm: SLI, SLO, SLA và error budget. SLA là cam kết có hậu quả, khác SLO; SLO thường chặt hơn SLA; 100% gần như luôn là mục tiêu sai.
- File: `exports/2026-057-ds57-loi-hua-voi-xom-ben.vi.all.mp4` (tên theo quy ước, tệp có tồn tại). Theo qa.md vòng 2 và `exports/render-log.json`: 1080×1920, H.264, 24fps, AAC 48 kHz, 86,75s (dưới 90s), **-14,0 LUFS**, LRA 4,4 LU, true peak **-1,7 dBFS**. 24fps là ngoại lệ Lemo, chưa xác nhận thực nghiệm trên từng nền tảng. Hash MD5 ở trên là của bản đã QA; nếu dựng lại thì số đo và checklist phải làm lại.
- SRT: `captions/ds57.vi.srt`, 34 cue (theo qa.md), chữ gốc từ script; phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình/VieNeu v3 Turbo; licence được chủ series xác nhận ngày 2026-10-26 (publish-notes). Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: chưa có `exports/poster.jpg` ở thời điểm viết file này. Gợi ý khung hook ở 0.5s (tiêu đề "Đơn nằm lại bến", biển "Mọi đơn giao trong ngày", bến đò). Người chọn khung và xem crop từng nền tảng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`publish-notes.md`, `docs/04-platform-specs.md`): Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi. Chưa xác minh lại chính sách nền tảng ở lượt này; người đăng kiểm lại giao diện trước khi đăng.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S5) và cả hai dòng chân mô tả. Nguồn đầy đủ ở mô tả YouTube và comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp trong storyboard dùng CamelCase có dấu cách khác; đã đổi theo quy ước series.)
- Không thêm tên hãng, số SLA thật, số "chín" hay tỉ lệ thực tế lên caption. Các số 98, 99, 100 và "theo tháng" là minh hoạ của truyện, không phải chuẩn. Không nêu tên sản phẩm của nhà cung cấp dù S3 có trong nguồn nghiên cứu.

### Nguồn

ID/URL theo `research/sources.md` của tập 57 (nguyên văn). Chưa kiểm link ở lượt này (không có công cụ web); fact-check vòng 3 ngày 2026-11-11 đã mở các nguồn, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S5 | A | Google Cloud Observability, "Concepts in service monitoring" — https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring | SLO = SLI + mục tiêu + kỳ tính; error budget; 100% không còn error budget; SLO thường chặt hơn cam kết |
| S4 | A | Microsoft Learn, Azure Well-Architected, reliability targets — https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics | Định nghĩa SLI/SLO/SLA; SLA có hậu quả tài chính; SLO phải đo được |
| S2 | A | NIST CSRC Glossary, service level agreement — https://csrc.nist.gov/glossary/term/service_level_agreement | SLA là cam kết giữa nhà cung cấp và khách |
| S1 | A | NIST SP 500-307 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-307.pdf | Metric gồm định nghĩa, đơn vị, luật đo; biện pháp khắc phục định trước |
| S8 | B | Google, The Site Reliability Workbook, ch. 2 — https://sre.google/workbook/implementing-slos/ | Error budget = 100% − SLO; chính sách khi hết ngân sách |
| S9 | B | Google, SRE Workbook, Appendix B — https://sre.google/workbook/error-budget-policy/ | Ví dụ chính sách: ngừng phát hành, có ngoại lệ |
| S7 | B | Google, Site Reliability Engineering, ch. 3 — https://sre.google/sre-book/embracing-risk/ | 100% hầu như không phải mục tiêu đúng; phát hành tạm dừng khi hết ngân sách |
| S6 | B | Google, Site Reliability Engineering, ch. 4 — https://sre.google/sre-book/service-level-objectives/ | SLI/SLO/SLA gốc; mẹo "không có hậu quả rõ thì thường là SLO" |

S3 (văn bản SLA của nhà cung cấp) và S10 (blog) là nguồn nghiên cứu, không đưa vào caption.

### Bám fact-check

- SLI là số đo; SLO là mục tiêu cho SLI trong một kỳ; SLA là cam kết với khách, có hậu quả nếu không đạt. Hậu quả **thường** là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại. Không viết "SLO là nội bộ", "SLA gồm SLO", "SLO nằm ngoài SLA" hay "vi phạm SLA".
- SLO **thường** chặt hơn SLA (S5), không phải luật; SLA có thể đặt cao vì lý do kinh doanh (S4).
- Error budget là phần SLO cho phép không đạt (100% − SLO), gắn với SLO, không gắn với SLA.
- Hết ngân sách, **theo luật định từ trước**, **thường** tạm ngừng cái mới để lo sửa; có ngoại lệ (S9) và có cách mềm hơn (S7). Vế này chỉ có nguồn hạng B (fact-check D1 chấp nhận có điều kiện). Không viết "phải" hay "luôn dừng".
- 100% **gần như luôn** là mục tiêu sai: đắt, khó đạt, khách ít phân biệt. Không viết "không bao giờ".
- "Trễ" trong hệ thống phải định nghĩa bằng cách đo: đếm gì, kỳ nào, không tính gì. Dòng nhỏ về yêu cầu vượt hạn mức là ví dụ.
- Câu chuyện làng, năm xóm, nhân vật, lời hứa "mọi đơn giao trong ngày", các số 98/99/100/"1 trên 100", "theo tháng", thanh gỗ vạch, thúng gạo đền, teaser đêm là ASSUMPTION/hư cấu. Câu kết "Hứa điều mình đo được. Và chừa chỗ cho những ngày không như ý." là OPINION của series; nếu dùng trong caption mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Làng hứa với bốn xóm "mọi đơn giao trong ngày", rồi đơn trễ và các xóm không còn tin lời hứa. Trong hệ thống: SLI là số đo, SLO là mục tiêu cho số đo ấy trong một kỳ, SLA là cam kết có hậu quả. SLO thường chặt hơn SLA; phần SLO cho phép không đạt là error budget. Hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa. Theo mình, hứa điều mình đo được và chừa chỗ cho những ngày không như ý.

Nguồn hạng A: Google Cloud https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #slo #sla #errorbudget
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Lời hứa với xóm bên — SLI, SLO, SLA và error budget (Đình Sinh #57)**

Biến thể: **Hứa giao trong ngày mà đơn trễ: SLO khác SLA thế nào? (Đình Sinh #57)**

Mô tả vi:

```text
Đình Sinh hứa với bốn xóm "mọi đơn giao trong ngày". Hôm mưa đò chậm, hôm lò hỏng thiếu hàng, đơn trễ và các xóm không còn tin lời hứa. Làng sửa bằng cách đếm trước, rồi tách lời hứa với xóm bên khỏi mục tiêu của mình.

Trong hệ thống: SLI là số đo cái khách quan tâm. SLO là mục tiêu cho số đo ấy trong một kỳ. SLA là cam kết với khách, có hậu quả nếu không đạt; hậu quả thường là giảm phí hay tín dụng, không phải bồi thường mọi thiệt hại. SLO thường chặt hơn SLA. Phần SLO cho phép không đạt là error budget; hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa (có ngoại lệ).

Một trăm phần trăm gần như luôn là mục tiêu sai: đắt, khó đạt, khách ít phân biệt. Khác với làng: trong hệ thống, "trễ" phải định nghĩa bằng cách đo (đếm gì, kỳ nào, không tính gì). Cái giá: phải đo đều đặn, và việc mới có lúc bị chậm.

Theo mình, hứa điều mình đo được và chừa chỗ cho những ngày không như ý.

Nguồn:
S5 — Google Cloud Observability, Concepts in service monitoring (A): https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring
S4 — Microsoft Learn, Azure Well-Architected, reliability targets (A): https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics
S2 — NIST CSRC Glossary, service level agreement (A): https://csrc.nist.gov/glossary/term/service_level_agreement
S1 — NIST SP 500-307 (A): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-307.pdf
S8 — SRE Workbook, Implementing SLOs (B): https://sre.google/workbook/implementing-slos/
S9 — SRE Workbook, Example Error Budget Policy (B, chính sách ví dụ, không phải chuẩn): https://sre.google/workbook/error-budget-policy/
S7 — SRE Book, Embracing Risk (B): https://sre.google/sre-book/embracing-risk/
S6 — SRE Book, Service Level Objectives (B): https://sre.google/sre-book/service-level-objectives/

Chuyện làng Đình Sinh, tập 57/60, mùa 2. Các con số 98, 99, 100 và mọi tình tiết trong làng là minh hoạ hư cấu, không phải chuẩn hay phép đo hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #slo #sla #errorbudget #Shorts
```

Upload SRT `ds57.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiện hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Làng hứa với bốn xóm "mọi đơn giao trong ngày", rồi một hôm không giữ nổi. Trong hệ thống, cách sửa là tách hai thứ: SLO là mục tiêu của mình, thường chặt hơn SLA, là cam kết với khách có hậu quả nếu không đạt. Phần SLO cho phép không đạt là error budget; hết ngân sách, theo luật định từ trước, thường tạm ngừng cái mới để lo sửa. Một trăm phần trăm gần như luôn là mục tiêu sai. Cái giá: phải đo đều đặn, và việc mới có lúc bị chậm.

Theo mình, hứa điều mình đo được và chừa chỗ cho những ngày không như ý.

Nguồn hạng A: Google Cloud https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring
Đọc thêm (B, chính sách ví dụ): https://sre.google/workbook/error-budget-policy/

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #slo #sla #errorbudget
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở chỗ bạn, "trễ" được đếm thế nào: đếm gì, trong kỳ nào, và cái gì không tính?**

Nội dung ghim:

> "Trễ" không tự hiểu: SLO nên nêu cách đo và điều kiện áp dụng. SLA là cam kết có hậu quả (thường là giảm phí hay tín dụng); SLO là mục tiêu cho SLI trong một kỳ và thường chặt hơn SLA. Phần SLO cho phép không đạt là error budget; hết ngân sách, theo luật do các bên định từ trước, thường tạm ngừng cái mới, có ngoại lệ. Nguồn A: S5 https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring ; S4 https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics ; S2 https://csrc.nist.gov/glossary/term/service_level_agreement . Vế "tạm ngừng cái mới" (B): S8 https://sre.google/workbook/implementing-slos/ ; S9 https://sre.google/workbook/error-budget-policy/ . Các số 98/99/100 và chuyện làng là minh hoạ.

Lưu ý trả lời comment: giữ "thường", "theo luật định từ trước", "gần như luôn"; không viết "phải/luôn dừng phát hành", không nói "SLO là nội bộ" hay "vi phạm SLA"; không nêu số SLA thật hay tên nhà cung cấp. Nếu người xem kể trường hợp thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 58 — **Đêm ai cũng chạy đi sửa**, theo outline-s2.md hàng 58: trống đánh, mười người ra mười lệnh ngược nhau, các xóm không ai được báo; khái niệm incident response. Teaser cuối tập 57 đã mở sang tập này. Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Nghe liền toàn bộ video bản mix cuối theo checklist, đặc biệt "trễ" (nhịp 3, 6 hai lần, 14), "Mục tiêu" (24.51s), "Cụ Bá" (14.46s), "đền" (19.04s), "chừa" (73.79s), cách đọc SLI/SLO/SLA/error budget (37.33–50.27s), log drum (khoảng 36.9s). Ghi kết quả vào qa.md; chỉ đăng khi `gates.qa: passed`.
2. Nếu có từ đọc sai: ghi `pronunciation.tsv`, thu lại nhịp, dựng lại, chạy lại QA; số đo và mốc trong file này phải cập nhật theo bản mới.
3. Minor còn mở trong qa.md: m5 (phụ đề nhịp 11 hiện sớm 0,6s tại 61.79s; nhịp 5, 6, 13 sớm 0,26–0,40s), m12 (nhịp 14, khoảng 82.0–83.5s: hàng dân lệch tâm 5,5 px, khe tới phụ đề khoảng 11 px), m13 (nhịp 13b, khoảng 75.3–78.6s: đường đất xuyên sau thân chị Lái), m6/m8/m9/m14 và m11 (storyboard còn ghi chưa có VO). Chủ series quyết định có dựng lại hay chấp nhận.
4. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề, nét mép hình; kiểm bản sau khi nền tảng mã hoá lại 24fps.
5. Bật nhãn AI theo từng nền tảng; giữ nguyên hai dòng chân mô tả và ít nhất một link nguồn hạng A trên mỗi caption.
6. Tạo/chọn ảnh bìa (chưa có `poster.jpg`); xem crop từng nền tảng; kiểm SRT không tạo lớp phụ đề trùng.
7. Mở lại S5/S4/S2/S1/S8/S9 trước khi dán; đối chiếu caption không thêm số liệu, tên hãng hay khẳng định tuyệt đối.
8. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
