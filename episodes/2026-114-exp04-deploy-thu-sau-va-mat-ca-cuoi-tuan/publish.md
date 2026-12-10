# Publish — 2026-114-exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` (2026-12-09). Lần 1 failed (1 major về câu "không tìm được số liệu", 5 minor); lần 2 passed, 0 blocker, 0 major, 0 minor mở. Delta chữ trên hình: passed, 2 minor, cả hai đã áp (dòng nguồn nhịp 13 tách thành "Nguồn cho các ý về rollback và triển khai dần:"; nhịp 5 "khó đảo ngược" thành "khó rollback" trên hình).
- QA: **passed** theo `status.yaml` và `qa.md` (2026-12-09): 0 blocker, 0 major, 5 minor, có mục "Sửa sau QA" (hai chuỗi chữ trên hình, đã dựng lại và đo lại). `qa.md` ghi rõ **chưa nghe được giọng TTS**, **chưa nghe lại sau dựng lại**, và **chưa kiểm được mô tả/nhãn TTS** (lúc QA `publish.md` chưa có). Tài liệu này chứa phần đó, nhưng việc kiểm vẫn do con người.
- `stage` hiện là `production` theo `status.yaml` (không phải `publish-ready`). **Không** chuyển sang `publish-ready` cho tới khi con người nghe hết danh sách dưới đây và quyết các minor. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng 85,8 s), đối chiếu bảng nhịp trong `storyboard.md`. `vo.json` chỉ có mốc theo nhịp, không có mốc từng từ. Cột "planned" của script là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Hết (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 4,96 | tình huống giả định: chiều thứ Sáu phát hành 100%, mất cuối tuần |
| 2 | 5,26 | 7,98 | "tình huống giả định, không phải sự cố có thật" |
| 3 | 8,28 | 17,48 | lỗi lan toàn bộ, rollback chưa thử, thay đổi dữ liệu đã chạy, ít người trực (giả định) |
| 4 | 17,78 | 22,98 | "theo mình" thứ Sáu không phải thủ phạm; không dùng số liệu theo ngày |
| 5 | 23,28 | 33,36 | 3 điều đáng sợ (OPINION); trích tài liệu Azure về rollback database/schema |
| 6 | 33,66 | 42,62 | mô phỏng: phát hành một lần vs triển khai dần |
| 7 | 42,92 | 48,20 | phát hiện chậm: rollback xấu đi, kiểm tra tự động không đổi (trong mô phỏng) |
| 8 | 48,50 | 51,86 | lỗi hiếm vẫn lọt; triển khai dần không phải bảo đảm |
| 9 | 52,16 | 56,96 | bài học 1: thử rollback trước (theo mình); rollback code khác dữ liệu |
| 10 | 57,26 | 59,50 | bài học 2: kiểm tra sau deploy và theo dõi |
| 11 | 59,80 | 66,76 | bài học 3: triển khai dần, feature flag (theo cách mình hiểu) |
| 12 | 67,06 | 73,62 | bài học 4: expand, migrate rồi contract (suy luận cho schema) |
| 13 | 73,92 | 82,40 | OPINION: quy ước không phải luật; quy tắc theo năng lực đội |
| 14 (outro) | 83,00 | 85,80 | "Follow kênh…" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được giọng. Mọi mục trong `pronunciation.tsv` (deploy, rollback, database, schema, feature flag, expand, contract, code, Azure) đều còn **`ear?`**. `en_check` ghi PASS cho cả 9 từ (ASR tiếng Anh, 2026-12-09), nhưng đó chỉ là kiểm máy, không phải phán quyết tai. `asr_diffs` trong `vo.json` chỉ có một chỗ: nhịp 6 "dần" nghe thành "dân". Nghe liền toàn bộ 0,00–85,80 s, rồi xem lại một lượt tắt tiếng. Mỗi mục cần ghi "nghe ổn / lạ".

- [ ] **0,00–7,98 s (nhịp 1–2).** "phát hành bản mới", "cuối tuần", "tình huống giả định, không phải sự cố có thật" rõ, không dính chữ.
- [ ] **8,28–17,48 s (nhịp 3).** "**rollback**" (câu "cách quay lại chưa từng được thử"; từ này chỉ có ở hình), "thay đổi dữ liệu", "giả định thêm: thứ Sáu, ít người trực".
- [ ] **23,28–33,36 s (nhịp 5) — ưu tiên.** "**rollback**", "**database**", "**schema**", "tài liệu **Azure**" (cần /ˈæʒər/ "át-zơ"; pronunciation.tsv: Azure→Azzer, chủ kênh nghe lại; ASR chỉ nghe ra "Azure"; có nghe lệch thành tên khác không). Câu "có thể phức tạp". Lưu ý: lời đọc nói "khó đảo ngược" còn chữ trên hình là "khó rollback" (xem minor mở bên dưới).
- [ ] **33,66–42,62 s (nhịp 6).** "triển khai **dần**" (ASR nghe "dân": nghe có thành "dân" không), "tham số giả định", "Số cụ thể ở trên hình" (cụm phụ đề tách giữa chữ, không phải lỗi âm thanh theo `qa.md`).
- [ ] **42,92–51,86 s (nhịp 7–8).** "**rollback**", "kiểm tra tự động theo từng bước thì không đổi", "triển khai dần không phải là bảo đảm".
- [ ] **52,16–66,76 s (nhịp 9–11) — ưu tiên.** "**rollback** code khác **rollback** dữ liệu" (từ "**code**" nghe ra "cốt" hay "côđ"), "sau **deploy**", "**feature flag**", "theo cách mình hiểu".
- [ ] **67,06–73,62 s (nhịp 12) — ưu tiên.** "**expand**", "**contract**" (dễ nghe thành "kon-trăc" hoặc "cân-trắc"), "**interface**" (từ này có trong lời nhưng chưa có dòng trong `pronunciation.tsv`; xin ghi thêm nếu nghe lạ).
- [ ] **73,92–82,40 s (nhịp 13).** "không **deploy** thứ Sáu chỉ là một quy ước", "rào chắn tạm", "theo năng lực đội, không theo ngày".
- [ ] **83,00–85,80 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa.
- [ ] **Nhạc so với giọng (minor còn mở).** Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; `qa.md` ghi nhạc "còn gần" bản DEMO. Nghe xem nhạc có lấn lời ở đoạn demo mô phỏng (33–52 s, có sonification theo thanh và 0,5 s im lặng thật trước thanh 98,3%) không.
- [ ] **Nhịp ngắt câu.** Nhất là nhịp 3 (4 câu) và nhịp 5 (hai câu, một câu dài); không có chỗ dính chữ.
- [ ] **Xem tắt tiếng.** Từ frame 0 phải đọc được cờ "Tình huống giả định · mô phỏng", tiêu đề "Deploy thứ Sáu / và mất cả cuối tuần" và trục Thứ Sáu / Thứ Bảy / Chủ nhật; cờ hiện ở mọi khung kể cả outro (theo `qa.md`).

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó (đổi cột `tts` trong `pronunciation.tsv` nếu cần), chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập EXP-04, tập 4/30 của series EXP (kể sự cố), đồng thời là tập 114 trong thư mục `episodes/` (chuỗi 210 tập công nghệ). Pillar Kinh nghiệm làm việc thực tế, format incident-story, công cụ Lemo-Opuscar style `dataviz` (tờ giấy/bút chì). Khái niệm: trong một **tình huống giả định**, phát hành một lần cho mọi người dùng, rollback chưa thử và thay đổi dữ liệu đã chạy làm sự cố kéo dài sang cuối tuần; điều đáng sợ là các thiếu sót đó chứ không phải bản thân ngày thứ Sáu (OPINION); mô phỏng so sánh phát hành một lần với triển khai dần có kiểm tra; bài học: thử rollback, kiểm tra sau deploy, triển khai dần có thể kèm feature flag, đổi dữ liệu theo expand/contract (suy luận). "Không deploy thứ Sáu" chỉ là quy ước (OPINION). Toàn bộ là giả định/mô phỏng, không tên công ty, không sự cố có thật.
- **File:** `exports/exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan.vi.mp4` (tên theo `qa.md`). Số đo theo `qa.md` (ffprobe/ffmpeg, bản dựng lại sau "Sửa sau QA"): 1080×1920, 24 fps (ngoại lệ Lemo, docs/04 cho phép), H.264 High, yuv420p, AAC LC 48 kHz stereo, **87,292 s** (video và audio cùng độ dài), **−14,1 LUFS** integrated, LRA 1,6 LU, **true peak −2,4 dBTP** (≤ −1,5, đạt). Tâm x=540, lệch tối đa 0,00 px; check_layout 1747 khung, overlap 0, tight 0, outside 0. Dung lượng chưa đo; publisher-prep không có shell nên chưa liệt kê `exports/` hay đo md5, người đăng xác nhận tên file thật.
- **Độ dài:** lời đọc 13 nhịp kết thúc 83,12 s, **vượt mốc mềm 82 s là 1,1 s** (sau sửa theo người nghe 2026-12-09: thêm 'migrate', đổi cách viết Azure cho TTS, giọng đọc lại toàn bộ); cộng outro, tổng giọng 86,52 s (≤ 88 s, đạt). Chủ ý không cắt nhịp nào (không cắt hedge).
- **SRT:** `exports/subtitles_vi.srt` (38 cụm theo `qa.md`; 3 cụm 1,2–1,4 s; srt không đổi sau "Sửa sau QA"). Phụ đề đã burn vào hình; chữ viết số bằng chữ số trên hình, lời đọc dùng chữ cho "Một/Hai/Ba/Bốn". Không có chip mã tập.
- **Giọng:** VieNeu, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Nhạc VCSL CC0, foley tự sinh, font trong video (chi tiết `assets/LICENSES.md`, `video/CREDITS`; chưa mở lại khi viết).
- **Ảnh bìa:** `exports/poster.jpg`, lấy từ khung 41,9 s (theo `qa.md`; publisher-prep không có công cụ xem ảnh nên **chưa xem lại bìa**). Khung này nằm ở đoạn mô phỏng 98,3%/1,3%, nên bìa cần được người xem để chắc **có cờ "Tình huống giả định · mô phỏng"** (cờ hiện ở mọi khung theo `qa.md`) và nhãn "MÔ PHỎNG · 20.000 người dùng", và con số không bị bút che (`qa.md` ghi bút đỏ đè nét ở 41,6–42,4 s; poster chọn đúng khoảng này, nên cần xem kỹ). Không dùng bìa nếu số 98,3% bị che hoặc thiếu cờ; chọn khung khác (vd. khung ~43 s hoặc khung tiêu đề 0,5–3 s). Bìa nào cũng phải giữ cờ giả định trong khung. Xem crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo quy ước chuỗi, EXP đăng vào **Chủ nhật** (§9 của backlog; chưa mở lại §9 khi viết, người đăng đối chiếu). Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng, theo thứ tự này (dòng EXP rồi dòng TTS). Không dùng dòng "làng hư cấu". Ngoài chân mô tả, **mọi tiêu đề/caption còn mang nhãn giả định/mô phỏng** (dòng cờ đầu caption; hậu tố "(tình huống giả định, mô phỏng)" ở tiêu đề YouTube), vì phần xem trước của nền tảng thường chỉ hiện những dòng đầu.

```text
Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **dòng cờ giả định ở đầu**, **ít nhất một link hạng A** (S4 hoặc S3) và **cả hai dòng chân mô tả**. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt; không dùng `#chuyenlangdinhsinh`. Không có thẻ mã tập. Bộ thẻ: `#deploy #rollback #devops #thietkehethong #laptrinh`, YouTube thêm `#Shorts`.
- **Số và tên:** số viết bằng chữ số, khớp hình. **Mọi số là của mô phỏng với tham số giả định** (20.000 người dùng, bản lỗi 30% request, triển khai dần 5% → 25% → 100%), luôn viết kèm "trong mô phỏng". Không thêm số hay phiên bản mà video không có. Không thống kê theo ngày, không "x% sự cố xảy ra vào thứ Sáu". Không tên công ty, không sự cố thật. Không đưa mã tập (EXP-04) vào tiêu đề hay caption.
- **Tiêu đề:** lấy tiêu đề tập "Deploy thứ Sáu và mất cả cuối tuần" và thêm nhãn giả định/mô phỏng. Tiêu đề để trần nghe như sự cố có thật nên nhãn bắt buộc có ở tiêu đề YouTube; ở TikTok/Facebook không có ô tiêu đề riêng nên nhãn đứng ở dòng đầu caption và (nếu nền tảng cho nhập chữ trên bìa) trên bìa. Không dùng tiêu đề kiểu "câu chuyện có thật", "vụ deploy thảm hoạ".

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo `sources.md`, S1–S6 truy cập 2026-12-09; fact-check ghi đã tự mở lại S1–S6 và chạy lại code khớp `output.txt`. Người đăng mở lại link trước khi dán. **Không dùng S7** (chưa mở lại, không có trong script).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | B | Google, *Site Reliability Workbook*, "Canarying Releases" — https://sre.google/workbook/canarying-releases/ | canary phải đủ lớn, đủ lâu; mức ảnh hưởng tỉ lệ với mức phơi nhiễm |
| S2 | B | Google, *Site Reliability Engineering*, "Release Engineering" — https://sre.google/sre-book/release-engineering/ | rollout dần, feature flag, phát hành thường xuyên (nền; video không trích riêng) |
| S3 | A | AWS Well-Architected, Operational Excellence, "Employ safe deployment strategies" — https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_deploy_mgmt_sys.html | phát hành cho toàn bộ một lúc làm mọi khách hàng bị ảnh hưởng cùng lúc; giám sát và kiểm tra sau deploy. Trang ghi whitepaper cũ "will be deprecated" |
| S4 | A | Microsoft Learn, Azure Well-Architected, "Architecture strategies for safe deployment practices" — https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments | rollback thay đổi database/schema/stateful "can be complex"; feature flag giúp kiểm soát phơi nhiễm và rollback nhanh |
| S5 | B | Martin Fowler, "ParallelChange" — https://martinfowler.com/bliki/ParallelChange.html | expand/migrate/contract cho interface; áp cho schema trong video là suy luận |
| S6 | B | Pete Hodgson, "Feature Toggles" — https://martinfowler.com/articles/feature-toggles.html | tách release khỏi deployment |
| S8 | — (mô phỏng của tập) | `research/code/deploy_sim.py` + `output.txt` (Python 3.9.6) | mọi số trên hình; không có URL; không phải số đo thật |

Caption TikTok/Facebook dùng S4 (hạng A, nguồn của câu trích trên hình) bắt buộc, thêm S3 nếu còn chỗ. Mô tả YouTube liệt kê S3, S4 (hạng A), S1, S5, S6. Chỉ hai nguồn hạng A đều là tài liệu của nhà cung cấp cloud: caption phải nói rõ chúng chỉ hỗ trợ ý về rollback/triển khai dần, không hỗ trợ kết luận về thứ Sáu.

### Bám fact-check

- **Không viết** hay ngụ ý AWS, Azure, Google, hoặc "ngành" **khuyên đừng deploy thứ Sáu**. S3/S4 không có nội dung về ngày trong tuần (fact-check #5, delta). "Không deploy thứ Sáu" chỉ là **quy ước**, đánh giá của video là **[OPINION]** ("theo mình"). Không dùng "đa số công ty", "ngành đồng thuận", "mọi đội".
- **Không** nêu bất kỳ thống kê theo ngày ("x% sự cố vào thứ Sáu", "thứ Sáu rủi ro gấp x lần"). Video nói rõ là không dùng số liệu theo ngày vì chưa có nguồn đáng tin. **Không viết** "mình đã tìm và không thấy số liệu" (fact-check #3 từng bắt lỗi câu đó).
- **Không** ngụ ý sự cố có thật, vụ việc của công ty cụ thể, hay "câu chuyện có thật": mọi chỗ nhắc "đội phát hành chiều thứ Sáu" là tình huống giả định, tổng hợp.
- **Số 98,3% / 1,3% / 45,3% / 94,3% / 2,8% / 2,6% và 20.000 người dùng, 30% request, 0,3%, ngưỡng 1% là của mô phỏng** (tham số giả định), không phải đo ngoài đời; chỉ đúng trong tham số đó. 5/25/100 là lựa chọn của mô phỏng, không phải chuẩn. "Kiểm tra tự động không đổi khi phát hiện chậm" chỉ là hệ quả cấu hình mô phỏng.
- **Không viết** "rollback luôn đủ để quay lại" (S4: rollback database/schema/stateful có thể phức tạp), "triển khai dần/canary bảo đảm bắt lỗi" (lỗi hiếm 0,3% vẫn lọt trong mô phỏng; S1 cần đủ lớn, đủ lâu), "feature flag hoàn lại dữ liệu" (suy luận, "theo cách mình hiểu", không gán nguồn).
- **expand/contract cho schema DB là suy luận** của video; S5 nói về interface (mục "Database refactoring" của trang có nhắc mẫu này, nhưng caption giữ nhãn suy luận như video).
- **Không** đưa hotfix khẩn cấp, `S7` (Google Cloud Deploy), hay con số/phiên bản ngoài video.
- **Phần hư cấu/OPINION:** toàn bộ tập là tình huống giả định (có gắn cờ), không có EXPERIENCE. OPINION: nhịp 4 (thứ Sáu không phải thủ phạm), nhịp 5 (xếp hạng "đáng sợ"), nhịp 9 (thử rollback trước), nhịp 13 (quy ước, quy tắc theo năng lực đội); nhịp 11 "theo cách mình hiểu". Câu OPINION trong caption mở bằng "Theo mình". Câu "S4 nói rollback database/schema có thể phức tạp" là FACT [S4].

## TikTok

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai, các số liệu là của một mô phỏng.

Chiều thứ Sáu, một đội phát hành bản mới cho mọi người dùng cùng lúc, rollback chưa thử, thay đổi dữ liệu đã chạy. Rồi cả đội mất cuối tuần để sửa. Theo mình, thủ phạm không phải thứ Sáu: cái đáng sợ là phát hành một lần cho tất cả, rollback chưa thử và dữ liệu khó đảo ngược.

Trong mô phỏng (20.000 người dùng, tham số giả định): phát hành 100% ngay thì 98,3% người dùng dính lỗi, triển khai dần có kiểm tra thì 1,3%. Triển khai dần không phải là bảo đảm: lỗi hiếm vẫn lọt qua. Rollback database hay schema có thể phức tạp, nên thử rollback trước.

"Không deploy thứ Sáu" chỉ là một quy ước, không có nguồn nào ở trên nói vậy. Video không dùng số liệu theo ngày.

Nguồn hạng A (về rollback và triển khai dần): Azure Well-Architected https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#deploy #rollback #devops #thietkehethong #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Deploy thứ Sáu và mất cả cuối tuần (tình huống giả định, mô phỏng)** (khoảng 67 ký tự, dưới 100; người đăng đếm lại trong Studio)

Biến thể ngắn: **Deploy thứ Sáu và mất cả cuối tuần (giả định)** (khoảng 46 ký tự)

Mô tả vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai. Không tên công ty, không dữ liệu thật; các số liệu là của một mô phỏng với tham số giả định.

Chiều thứ Sáu, một đội phát hành bản mới cho mọi người dùng cùng lúc. Giả định thêm: rollback chưa từng được thử, một thay đổi dữ liệu đã chạy, ít người trực. Lỗi lan ra toàn bộ người dùng và cả đội mất cuối tuần để sửa.

Theo mình, thủ phạm không phải thứ Sáu. Video không dùng số liệu theo ngày vì chưa có nguồn đáng tin để dẫn. Cái đáng sợ, theo mình, là phát hành một lần cho tất cả, rollback chưa thử, và thay đổi dữ liệu khó đảo ngược.

Mô phỏng (Python, thư viện chuẩn; 20.000 người dùng, bản lỗi 30% request, tham số giả định):
- Phát hành 100% ngay, không rollback: 98,3% người dùng dính lỗi.
- Triển khai dần 5% → 25% → 100% có kiểm tra: 1,3%.
- Phát hiện chậm (30 → 180 phút): rollback đã thử mà người phát hiện đi từ 45,3% lên 94,3%; triển khai dần có kiểm tra tự động vẫn 1,3%.
- Lỗi hiếm (0,3%) vẫn lọt qua ngưỡng 1%: 2,8% so với 2,6%. Triển khai dần không phải là bảo đảm.
Đây là số của mô phỏng, không phải số đo ngoài đời. 5/25/100 là lựa chọn của mô phỏng, không phải chuẩn.

Bài học (theo mình): thử rollback trước và nhớ rollback code khác rollback dữ liệu; kiểm tra sau deploy và theo dõi; triển khai dần, có thể kèm feature flag (theo cách mình hiểu, cờ không tự hoàn lại dữ liệu đã ghi); đổi dữ liệu theo từng bước expand rồi contract (cách áp dụng cho schema là suy luận của mình, tài liệu gốc nói về interface).

Theo mình, "không deploy thứ Sáu" chỉ là một quy ước, hữu ích như rào chắn tạm khi đội chưa có những thứ trên. Đặt quy tắc theo năng lực đội, không theo ngày. Đây là quan điểm của mình, không phải khuyến nghị của nguồn nào dưới đây.

Nguồn (cho các ý về rollback, triển khai dần, feature flag; không nguồn nào nói về thứ Sáu):
S4 (hạng A) — Microsoft Learn, Azure Well-Architected, safe deployment practices: https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments
S3 (hạng A) — AWS Well-Architected, Employ safe deployment strategies: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_deploy_mgmt_sys.html
S1 (hạng B) — Google SRE Workbook, Canarying Releases: https://sre.google/workbook/canarying-releases/
S5 (hạng B) — Martin Fowler, ParallelChange: https://martinfowler.com/bliki/ParallelChange.html
S6 (hạng B) — Pete Hodgson, Feature Toggles: https://martinfowler.com/articles/feature-toggles.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#deploy #rollback #devops #thietkehethong #laptrinh #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
TÌNH HUỐNG GIẢ ĐỊNH, MÔ PHỎNG: không phải sự cố có thật của ai, các số liệu là của một mô phỏng.

Chiều thứ Sáu, một đội phát hành bản mới cho mọi người dùng cùng lúc, rollback chưa thử, thay đổi dữ liệu đã chạy. Rồi cả đội mất cuối tuần để sửa. Theo mình, thủ phạm không phải thứ Sáu: cái đáng sợ là phát hành một lần cho tất cả, rollback chưa thử và dữ liệu khó đảo ngược.

Trong mô phỏng (20.000 người dùng, tham số giả định): phát hành 100% ngay thì 98,3% người dùng dính lỗi, triển khai dần có kiểm tra thì 1,3%. Triển khai dần không phải là bảo đảm: lỗi hiếm vẫn lọt qua. Rollback database hay schema có thể phức tạp, nên thử rollback trước.

Theo mình, "không deploy thứ Sáu" chỉ là một quy ước; hãy đặt quy tắc theo năng lực đội, không theo ngày. Video không dùng số liệu theo ngày.

Nguồn hạng A (về rollback và triển khai dần, không nói về thứ Sáu): Azure Well-Architected https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments
AWS Well-Architected https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_deploy_mgmt_sys.html

Tình huống trong video là giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#deploy #rollback #devops #thietkehethong #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Đội của bạn có từng thử rollback trước khi cần dùng thật không, và bạn xử lý thay đổi dữ liệu (schema) khi rollback thế nào? (Không cần nêu tên công ty hay dịch vụ.)**

Nội dung ghim:

> Nhắc lại: đây là tình huống giả định, không phải sự cố có thật và không có tên công ty; các số (98,3%, 1,3%, 45,3%, 94,3%, 2,8%, 2,6%) là của một mô phỏng tối giản với 20.000 người dùng và tham số giả định, không phải số đo ngoài đời. Video không dùng thống kê theo ngày và các nguồn dưới đây không nói về thứ Sáu. "Không deploy thứ Sáu" là một quy ước, đánh giá của mình về nó là ý kiến cá nhân. Các nguồn hỗ trợ ý về rollback, triển khai dần, feature flag: S4 (A) https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments ; S3 (A) https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_deploy_mgmt_sys.html ; S1 (B) https://sre.google/workbook/canarying-releases/

Khi trả lời comment:
- Ai hỏi "chuyện này có thật không / của công ty nào": trả lời thẳng là tình huống giả định, tổng hợp từ các kiểu sự cố phổ biến, không phải sự kiện có thật của một tổ chức cụ thể. Không gợi ý, không đoán tên.
- Ai hỏi "AWS/Azure/Google có khuyên đừng deploy thứ Sáu không": các tài liệu trong video không nói về ngày trong tuần; chúng nói về triển khai an toàn, rollback, triển khai dần. Không khẳng định hộ bất kỳ nhà cung cấp nào.
- Ai hỏi "vậy thứ Sáu thì deploy được hay không": không phải luật. Theo mình đó chỉ là quy ước, nên đặt quy tắc theo năng lực của đội (rollback đã thử, kiểm tra sau deploy, triển khai dần). Đây là quan điểm, không phải khuyến nghị của nguồn.
- Ai hỏi "thống kê sự cố theo ngày": video không có và không dẫn số nào; không bịa. Chưa có nguồn đáng tin để dẫn.
- Ai hỏi "98,3% là số thật à": không, là số của mô phỏng với tham số giả định (20.000 người dùng, bản lỗi 30% request, 5/25/100 là lựa chọn của mô phỏng).
- Ai hỏi "triển khai dần/canary có đảm bảo không": không; mô phỏng cho thấy lỗi hiếm (0,3%) vẫn lọt qua ngưỡng 1%, và canary cần đủ lớn, đủ lâu (S1).
- Ai hỏi "rollback là đủ rồi đúng không": không; Azure Well-Architected nói rollback thay đổi database/schema/stateful có thể phức tạp (S4).
- Ai hỏi "expand/contract có phải chuẩn cho schema không": nguồn gốc (Fowler) nói về interface; áp cho schema là suy luận của video.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series EXP:** EXP-05 (thư mục `2026-115-exp05-cache-key-sai-nguoi-dung-thay-nham-du-lieu`, "cache key sai khiến người dùng thấy nhầm dữ liệu"; chưa mở lại file tập này khi viết, người điều phối đối chiếu trạng thái). Không hứa ngày hay số tập trong caption.
- **Theo lịch xoay vòng (§9 của backlog):** EXP đăng Chủ nhật, nên video kế tiếp là tập thuộc series đứng sau EXP trong vòng xoay. Chưa mở §9 nên chưa xác nhận tập cụ thể; người điều phối đối chiếu §9 và trạng thái thư mục tập.
- Liên quan nội dung (chưa cam kết): các tập về triển khai an toàn, quan sát/giám sát nếu có trong backlog.

## Việc con người làm trước khi đăng

1. **Nghe hết checklist ở trên**, ưu tiên: "rollback" (nhịp 3, 5, 7, 9), "Azure", "database", "schema", "feature flag", "expand", "contract", "code", "deploy". Nếu có lỗi thì tạo lại nhịp đó, cập nhật `pronunciation.tsv`, render lại và QA lại. **Chỉ sau khi nghe xong và quyết các minor mới đổi `stage`;** hiện stage là `production`, **không** phải `publish-ready`. Không tự đổi stage khi chưa nghe.
2. **Quyết lệch một từ ở nhịp 5 (cần người quyết):** lời đọc (và phụ đề) nói "thay đổi dữ liệu **khó đảo ngược**", còn chữ trên hình sau "Sửa sau QA" là "thay đổi dữ liệu **khó rollback**". Fact-check delta lần 2 ghi nhận và cho rằng "khó đảo ngược" nằm trong khung ý kiến "đáng sợ", không tuyệt đối, không có "luôn/không thể". Cần người quyết: (a) chấp nhận lệch một từ, hoặc (b) tạo lại VO nhịp 5 (đổi chữ, đo lại timing, render lại) rồi **fact-check lại và QA lại**. Caption trong tài liệu này dùng "dữ liệu khó đảo ngược" theo lời đọc (đúng cái người nghe nghe thấy); nếu chọn (b) thì sửa caption cho khớp.
3. **Minor còn mở từ `qa.md` (cần quyết, không bắt buộc sửa):**
   - #1, 41,6–42,4 s: bút đỏ đè nét trên "98,3%" khi khoanh, rồi đè chữ số "1,3%" lúc vừa hiện (khoảng 0,4 s); số rõ nét ổn định từ ~42,6 s. Poster lấy khung 41,9 s nên cần xem kỹ bìa.
   - #2, 44,4–44,8 s: bút xanh quét ngang "1,3%" khi rời đi (~0,3 s).
   - #3, 41,9 s: vòng khoanh 98,3% vươn tới x≈912, ngoài mốc phải 900 (12 px); chữ số bên trong nằm trong 900, chỉ là nét trang trí.
   - #4, 1,0–3 s và 68 s: bút đè nhãn "Thứ Bảy" khi viết ghi chú (ý đồ của style); đuôi bút chạm vạch trên phụ đề ở 68 s (y≈1340–1346).
   - #5 (đã đóng một phần): lúc QA chưa có `publish.md`; nay đã có dòng cờ giả định + dòng TTS ở mọi caption, người cần kiểm lại bước 5 dưới đây.
   - **Lời đọc vượt mốc mềm 82 s là 0,4 s** (13 nhịp kết thúc 82,40 s; tổng 85,8 s ≤ 88 s, phim 87,3 s); `qa.md` và fact-check chấp nhận, không cắt.
   - **Nhạc còn gần bản DEMO** (producer đã khai; `qa.md` xác nhận 5/6 mục khác DEMO, đạt ≥ 4/6). Nghe xem nhạc có lấn lời không.
4. **Lệch tài liệu cần ghi nhận:** (a) `qa.md` ghi bản kiểm trước "Sửa sau QA" (hai chuỗi chữ trên hình) và chỉ nghe/kiểm lại số đo bằng máy, không nghe lại âm thanh; (b) `qa.md` ghi "113/115/116 chưa render nên chưa kiểm chéo" nên so sánh chéo với tập kế tiếp chưa làm; (c) bảng số đo trong tài liệu này lấy từ lần đo sau "Sửa sau QA" trong `qa.md`, không phải từ ffprobe do publisher-prep chạy.
5. **Kiểm mô tả/nhãn TTS** (phần `qa.md` chưa kiểm): mỗi caption/mô tả có dòng cờ giả định ở đầu, đủ **hai** dòng chân mô tả (EXP + TTS) và ít nhất link hạng A (S4 hoặc S3). Nhãn "Giọng đọc tạo bằng TTS (AI)" đã có ở cảnh cuối video.
6. Chọn bìa (`exports/poster.jpg`, xem mục Thông tin chung: cần có cờ giả định và số không bị bút che) và xem crop từng nền tảng. Xem preview trên ba app: **24 fps** sau khi nền tảng mã hoá lại; nút UI bên phải (chữ nằm trong x 180–900); phụ đề không bị che. Nếu nền tảng cho chữ trên bìa, giữ chip "Tình huống giả định · mô phỏng".
7. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi.
8. Mở lại link S1, S3, S4, S5, S6 trước khi dán (publisher-prep chưa kiểm link; S3 ghi "will be deprecated"; tài liệu cloud là tài liệu sống). Đối chiếu caption với mục "Bám fact-check": không ngụ ý AWS/Azure/Google khuyên đừng deploy thứ Sáu, không thống kê theo ngày, số chỉ thuộc mô phỏng, mọi nhận định là ý kiến, không ngụ ý sự cố có thật.
9. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
10. Chọn lịch đăng (EXP vào Chủ nhật, đối chiếu §9). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
