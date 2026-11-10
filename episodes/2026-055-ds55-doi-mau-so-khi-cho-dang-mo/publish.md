# Publish — 2026-055-ds55-doi-mau-so-khi-cho-dang-mo

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (vòng 4, 2026-11-11, script **v1.3** concept xóm; 0 blocker · 0 major · 5 minor H1–H5; F1–F7, N1–N5 của vòng 1–3 đã đóng). Đúng `status.yaml`: `gates.fact_check: passed`.
- QA: **passed** theo `status.yaml`, nhưng cần đọc kỹ điều kiện thật của nó:
  - QA độc lập chạy **một lần** (2026-11-11) trên MP4 MD5 `e3f12e05c392577742181c191c35a1fa`: **0 blocker, 1 major (M1, nhịp 5), 9 minor (m1–m9)**.
  - M1 đã được sửa và MP4 được render lại: MD5 hiện hành **`9038cb947cff86d7fddca6ab5825913b`** (khớp `exports/render-log.json`, 85,916667s, 24 fps, 1080x1920, H.264/AAC).
  - **QA chưa chạy lại độc lập trên MD5 cuối.** Sau khi sửa M1 chỉ có kiểm bằng mắt 5 frame (nhịp 5, 8, 9), theo `status.yaml`.
  - Chủ kênh đã nghe VO và bản mix, xác nhận “ổn” (không ghi lỗi cụ thể). `gates.qa: passed` dựa trên xác nhận này cộng với kết quả QA lần 1.
  - Nội dung `qa.md` vẫn ghi “PENDING” và vẫn đo trên hash cũ `e3f12e05`; file đó không được sửa ở bước này.
- Stage: `publish-ready` sau khi `publish.md` này được tạo. Đó chỉ là “metadata đã chuẩn bị”, không phải cho phép đăng. Người vẫn phải làm các việc ở cuối file.
- Ghi chú lệch tài liệu (không tự chọn im lặng): (a) `qa.md` ghi PENDING và đo hash cũ, trong khi `status.yaml` ghi passed; (b) `storyboard.md` vẫn ghi “chưa có VO … mốc ước lượng” (đã có `vo.json`, tổng 85,43s; mốc ước lượng 39,5s cho nhịp 8 so với 40,38s thật); (c) `pronunciation.tsv` còn toàn 7 hàng `ear?`, chưa cập nhật sau khi chủ kênh nghe; (d) `script.vi.md` header còn ngày 2026-11-01 cho v1.3, ước lượng ~90s/~79s của v1.2 và ba gạch “Lưu ý ngoài tập này” đã lỗi thời (H2, H4); lịch sử v1.3 chưa ghi nhịp 5 và 12 (H1); (e) `research/sources.md` chưa ghi chú S3 trả 403 với curl (H5); (f) `brief.md` (mục Ý chính) còn ghi “khó quay lại nhất”, script đã sửa thành “rất khó quay lại” từ F1; (g) `storyboard.md` mục “Metadata đăng bài” dùng hashtag viết hoa (`#DinhSinh …`), không đúng quy ước, nên file này đã viết lại; (h) `status.yaml` ghi “các minor m1, m3–m8 còn mở” và không nhắc m2 (tâm bbox lệch nhịp 8, 9 trong `qa.md`); chưa rõ m2 đã sửa hay chưa. Không mục nào đổi nội dung đăng; file này bám script v1.3, fact-check vòng 4 và `vo.json` hiện hành.
- Cột thời gian trong script (kết ở 85s, nhịp 9 ghi 55–60s) và mốc ước lượng trong storyboard là giả định. Mốc thật lấy từ `assets/audio/vo.vi/vo.json` (tổng 85,43s; MP4 85,917s, đuôi ~0,49s sau cue outro). Checklist bên dưới dùng mốc `vo.json`.

## Điều kiện còn mở và checklist nghe tai

Chủ kênh đã nghe VO + mix và xác nhận ổn (2026-11-11). Checklist này dùng cho lần nghe xem bản **sắp đăng**. Các “ASR nhận lệch” (lấy từ `asr_diffs` trong `vo.json`) chỉ là điểm cần nghe, không phải kết luận TTS sai. `pronunciation.tsv` còn `ear?` cho: zero-downtime schema migration, expand, contract, backfill, backward compatibility, xóm, cụ Bá bảo.

- [ ] 0,00–2,64s, nhịp 1 (hook; phụ đề đến 2,88s): “Thêm một ô vào sổ nợ. Mà không được đóng chợ.” (ASR khớp.) Hiểu được cả khi tắt tiếng.
- [ ] 3,45–6,89s, nhịp 2: “Trong làng có mấy người cùng tên Hai, mà sổ nợ chỉ có một ô tên.” (ASR khớp.) Nghe “Hai” là tên người.
- [ ] 7,19–14,15s, nhịp 3: **nghe “tên và xóm”** (có thể nghe “sóm”), “quầy cũ, quầy mới vẫn cùng đọc, cùng ghi một cuốn sổ”. (ASR khớp.)
- [ ] 14,45–20,61s, nhịp 4: **nghe “Cụ Bá bảo”** (ASR: “khu”, “bào”), **ô “xóm”**, “để trống” (ASR: “chống”).
- [ ] 20,91–27,47s, nhịp 5 (dày, 29 từ trong 6,56s): **nghe ngắt câu** giữa bốn câu ngắn, “đọc ô mới” (ASR: “độc”), “Cuối cùng mới bỏ ô cũ”. Khớp với M1 đã sửa: chữ trên hình phải đi cùng lời.
- [ ] 27,97–32,77s, nhịp 6: “Quầy cũ dùng được cho tới bước cuối” (ASR: “ô”→“ôm” ở câu sau), “sổ giữ cả hai ô một thời gian”.
- [ ] 33,52–40,08s, nhịp 7: tiếng log drum (mẫu thay mõ) mở nhịp quanh ~33,5s, không doạ; **nghe “zero-downtime schema migration”** (ASR khớp; vẫn nghe cách đọc “schema”), “đổi mà không dừng hệ thống”.
- [ ] 40,38–49,42s, nhịp 8 (**dày nhất tập**: 35 từ trong 9,04s): **nghe “expand”, “contract”, “backfill”** (ASR “thường”→“cường”), ngắt giữa các vế “thêm cấu trúc mới trước, ghi cả hai nơi, backfill, chép dữ liệu cũ sang, chuyển sang đọc cái mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng”. Đầu nhịp (40,4–42s) màn hình thưa, hình lệch phải (xem việc con người).
- [ ] 49,72–55,72s, nhịp 9 (27 từ trong 6,0s): **nghe “backward compatibility”** (nếu có trên lời; chữ trên hình có), và **vế điều kiện “Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết”** (ASR: “riêng”→“dương”). Đây là vế không được nuốt mất.
- [ ] 56,41–64,41s, nhịp 10: “Bỏ dở bước cuối có thể tệ hơn lúc đầu” (ASR: “dở”→“rỡ”), “rất khó quay lại”.
- [ ] 65,64–71,72s, nhịp 11 (**nặng nhất theo ASR**): **nghe “Khác với làng ở chỗ”** (ASR nhận “a v là người”), “khoá hoặc chép lại cả cuốn sổ”, “Tuỳ lệnh, tuỳ hệ thống”.
- [ ] 71,72–74,21s: khoảng không lời ~2,5s sau nhịp 11 (qa.md ghi 72–74s). Người nghe quyết định có hẫng không.
- [ ] 74,21–77,65s, nhịp 12 (câu kết): “Đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được.” (ASR khớp.) Nghe giấy lật về mặt trước.
- [ ] 77,95–82,51s, nhịp 13 (teaser): “Nhưng rồi… cách bán chịu cho xóm khác đã dựng xong ở mọi quầy, mà chưa ai dám mở.” (ASR khớp; nghe “xóm”.) Hiện chữ “Tập sau: Công tắc ở quầy bà Hai”.
- [ ] 83,11–85,43s, outro: nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai dòng disclaimer hiện đủ. Phim kết ở 85,917s.

Nghe cả bản mix: nhạc đàn tranh/sáo không lấn lời; âm hiệu (log drum nhịp 7, “tinh” nhẹ khi hàng hiện, chuông nhỏ nhịp 9, giấy lật, vải rũ nhịp 13) không doạ.

Nếu nghe thấy thiếu hoặc sai chữ, thuật ngữ không rõ, tạo lại beat tương ứng, chạy lại `build.sh` (extend-pauses, align, prepare), render và QA lại hash mới, cập nhật `pronunciation.tsv`. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **55/60**, mùa 2, chương IV (phát hành và vận hành), “Đổi mẫu sổ khi chợ đang mở”. Khái niệm: **zero-downtime schema migration** (đổi cấu trúc dữ liệu khi hệ thống vẫn chạy, không dừng hệ thống). Cách hay gặp là **expand rồi contract** (còn gọi **parallel change**): thêm cấu trúc mới trước, ghi cả hai nơi, **backfill** (chép dần dữ liệu cũ sang), chuyển sang đọc cấu trúc mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng. Các bước trước cần **tương thích ngược** (bản chương trình cũ và mới cùng chạy được); riêng bước bỏ cuối chỉ làm khi bản cũ đã hết. Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc cùng lúc; bỏ dở bước cuối có thể tệ hơn lúc đầu; bỏ cấu trúc cũ rất khó quay lại. “Khác với làng”: trong hệ thống thật, có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng, tuỳ lệnh, tuỳ hệ thống.
- **Tên expand/contract và trình tự các bước không có chuẩn chung.** Tên “expand, migrate, contract” có ở tài liệu của một dự án mã nguồn mở (S14, hạng A, quy ước của dự án đó). **Trình tự chi tiết (ghi cả hai, backfill, chuyển đọc, ngừng ghi cũ, bỏ cũ) chủ yếu dựa vào nguồn hạng B** (S8, S10, S11, S15) và số bước khác nhau theo nguồn (sources.md: 3, 4, 5, 6, 7). Không viết “N bước”, không viết “theo tiêu chuẩn …”, và nói rõ hạng B ở nơi nhắc đến trình tự.
- File: `exports/2026-055-ds55-doi-mau-so-khi-cho-dang-mo.vi.all.mp4` (tên theo yêu cầu của người điều phối; **agent chưa mở thư mục `exports/` để xác nhận tên file và poster**), MD5 `9038cb947cff86d7fddca6ab5825913b` (khớp `exports/render-log.json`), thời lượng **85,917s** (≤ 90s, lề ~4s), 24 fps, 1080x1920, H.264/AAC theo `render-log.json`.
- Số đo âm lượng và bố cục **chỉ có cho hash cũ `e3f12e05`** (theo qa.md, tự đo): −14,0 LUFS, LRA 3,1 LU, true peak −1,7 dBFS, không clip; AAC 48 kHz stereo; plaque phụ đề tâm 539,5 ở 82/86 frame 1 fps. **Chưa đo lại trên MD5 `9038cb94`**; agent không đo lại lượt này. 24 fps là ngoại lệ Lemo (`docs/04`), **chưa xác nhận trên từng nền tảng**: thử đăng nháp.
- SRT: `captions/ds55.vi.srt` (tên file đã mở xác nhận lượt này). Số cue theo qa.md là 35 và khớp `vo.json` 1054/1054 ký tự **cho hash cũ**; chưa đếm lại cho bản hiện hành. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo (Apache-2.0 theo `assets/LICENSES.md`); licence được chủ series xác nhận ngày 2026-10-26 trong publish-notes. Tiếng log drum nhịp 7 là mẫu VSCO Community Edition (CC0), không phải bản thu mõ Việt Nam; đàn tranh, sáo, chiêng nhỏ, trống khung từ VCSL (CC0); font Alfa Slab One, Noto Serif/Sans Mono/Sans Math/Sans Symbols 2 (SIL OFL 1.1); engine Lemo Opuscar (MIT). Chi tiết: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: **chưa có thông tin đã xem** (agent không mở poster). Con người chọn bìa và xem crop từng nền tảng. Gợi ý khung hook nhịp 1 (ông Lành, ô trống kẻ thêm, chợ vẫn bán) hoặc khung nhịp 9 (bảng tín hiệu sáu hàng, hàng cuối viền đỏ); con người quyết.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`series/dinh-sinh/publish-notes.md`): Facebook Reels **bật** khai báo AI; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách và giao diện nền tảng chưa được xác minh mới lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng. Theo `status.yaml`, ds53, ds54, ds56 cũng đã sẵn sàng; thứ tự đăng ds53/54/55/56 do người chọn (xem “Gợi ý tập tiếp theo”).
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và bớt nguồn phụ trước (S2, S3, S4, S14, S16, rồi nguồn B); **giữ ít nhất một link hạng A** (S1 bản `/docs/18/` hoặc S12) và cả hai dòng chân mô tả. Nguồn đầy đủ ở mô tả YouTube và comment ghim. Không bỏ hết link nguồn trên bất kỳ nền tảng nào (season-2 §2.2).
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa.
- Không thêm vào caption: số bước cố định (“3 bước”, “6 bước”…), số dòng mỗi mẻ backfill, thời gian giữa các bước, phần trăm, benchmark, thời gian khoá; tên công cụ migration (Flyway, Liquibase, gh-ost…), tên công ty hay sự cố thật; cơ chế riêng một hãng (Oracle EBR); blue-green (ds54), feature flag (ds56). Tên cơ sở dữ liệu/nhà cung cấp chỉ xuất hiện như **nhãn nguồn** cạnh link và làm ví dụ mức khoá (PostgreSQL, giống dòng nhỏ trong video). Không dùng `/docs/current/` của PostgreSQL; dùng bản `/docs/18/`.
- Nguồn hạng A bắt buộc đưa vào mô tả: **S1 bản `/docs/18/` hoặc S12** (fact-check H5; không phụ thuộc S3). Với S3 (MySQL): xem bảng nguồn.

### Nguồn

ID/URL theo `research/sources.md` của tập 55, chép nguyên văn; hai ngoại lệ về bản ghim URL: S1 dùng `/docs/18/` đúng như sources.md; S2 dùng `/docs/18/explicit-locking.html` (sources.md ghi “ghim khi đăng”, fact-check vòng 4 đã mở 200). **Chưa kiểm lại link trong lượt chuẩn bị này** (agent không dùng công cụ web). Fact-check vòng 4 đã tự mở lại S1–S16 ngày 2026-11-11 (S3 trả 403 với curl, đọc được qua Wayback). Người đăng mở lại trước khi dán. “Hạng A” ở đây nghĩa là tài liệu chính thức của nhà cung cấp/dự án (`docs/07`), không phải đặc tả hay tiêu chuẩn.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | PostgreSQL 18 Documentation, ALTER TABLE — https://www.postgresql.org/docs/18/sql-altertable.html | Mức khoá khác nhau theo từng dạng lệnh, mặc định ACCESS EXCLUSIVE; đổi kiểu cột thường chép lại cả bảng và chỉ mục; thêm cột có DEFAULT không-volatile chỉ ghi metadata, nhanh. **Link A chính cho caption** |
| S2 | A | PostgreSQL 18 Documentation, 13.3 Explicit Locking — https://www.postgresql.org/docs/18/explicit-locking.html (sources.md ghi URL `/docs/current/explicit-locking.html`) | ACCESS EXCLUSIVE là giao dịch duy nhất truy cập bảng; nhiều dạng ALTER TABLE xin khoá này |
| S3 | A | MySQL 8.4 Reference Manual, 17.12.1 Online DDL Operations — https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html | Thêm/bỏ cột mặc định INSTANT; đổi kiểu cột chỉ ALGORITHM=COPY. **Trả 403 với curl (H5)**; mở bằng trình duyệt. Không dùng làm link A duy nhất |
| S4 | A | Google Cloud Spanner, Make schema updates — https://docs.cloud.google.com/spanner/docs/schema-updates | “Schema updates with no downtime”; cột mới không được NOT NULL; thêm NOT NULL thì từ chối ghi NULL ngay. Không dùng cho vế “backfill của ứng dụng” |
| S5 | A (**không dùng**) | Oracle Database 19, Using Edition-Based Redefinition — https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/editions.html | Cơ chế riêng của Oracle, ngoài phạm vi (brief). Không đưa vào caption |
| S6 | B | GitLab Docs, Avoiding downtime in migrations — https://docs.gitlab.com/development/database/avoiding_downtime_in_migrations/ | Bỏ cột là thao tác phá huỷ, khó rollback. Chỉ làm nền; **không đưa vào caption** (tên công ty) |
| S7 | B | Stripe Engineering, Online migrations at scale — https://stripe.com/blog/online-migrations | Mẫu ghi kép bốn bước. Làm nền; không đưa vào caption |
| S8 | B | Martin Fowler, Parallel Change — https://martinfowler.com/bliki/ParallelChange.html | “Parallel change, also known as expand and contract”; ba pha; giá: giữ hai phiên bản; không làm bước contract thì có thể tệ hơn lúc đầu |
| S9 | B | Martin Fowler, Evolutionary Database Design — https://martinfowler.com/articles/evodb.html | “Transition phase”; thêm độ phức tạp; dừng hệ thống vẫn là cách đơn giản khi chấp nhận được |
| S10 | B | Prisma Data Guide, expand and contract — https://www.prisma.io/dataguide/types/relational/expand-and-contract-pattern | Trình tự bảy bước; ví dụ tách `name`. Thứ tự ghi cả hai/backfill có thể đổi tuỳ thiết kế. Không đưa vào caption |
| S11 | B | PlanetScale Blog, Backward compatible database changes — https://planetscale.com/blog/backward-compatible-databases-changes | Trình tự sáu bước. Không đưa vào caption |
| S12 | A | AWS Well-Architected DevOps Guidance, [DL.ADS.5] Ensure backwards compatibility for data store and schema changes — https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html | Thay đổi nên cùng tồn tại với cấu trúc cũ, bản cũ và mới chạy song song. **Mức RECOMMENDED**, đừng viết “bắt buộc”. Trang không có chữ “downtime”. **Link A chính thứ hai** |
| S13 | A (**không dùng làm link**) | AWS Whitepaper, Blue/Green Deployments on AWS, mục schema changes — https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html | Additive/deletive; sau khi xoá bản cũ “no longer operational”. **Trang tự ghi “historical reference only”**; ưu tiên S12 và S14 làm link; không gắn S13 cho “zero-downtime” |
| S14 | A | OpenStack Glance contributor docs, Writing Database Migrations for Zero-Downtime Upgrades — https://docs.openstack.org/glance/latest/contributor/database_migrations.html | Tên “expand, migrate, contract”; expand phải additive trong khi dịch vụ cũ còn chạy; contract có thay đổi không tương thích với dịch vụ cũ. Là **quy ước của một dự án cụ thể**, không phải chuẩn chung |
| S15 | B | Tim Wellhausen, Expand and Contract (EuroPLoP 2018) — https://tim-wellhausen.de/papers/ExpandAndContract/ExpandAndContract.html | “Also known as Parallel Change”; năm bước; từ bước ngừng ghi cái cũ khó quay lại nếu không khôi phục từ sao lưu; bước cuối chỉ sau khi các bước trước đã ra hết máy chủ |
| S16 | A | PostgreSQL Documentation, Release 11 — https://www.postgresql.org/docs/release/11.0/ | Thêm cột có DEFAULT không-volatile không chép lại bảng, từ PostgreSQL 11 |

### Bám fact-check

- Tập kể: muốn đổi cấu trúc dữ liệu mà hệ thống không được dừng thì đổi từng bước nhỏ, thường theo kiểu expand rồi contract (còn gọi parallel change): thêm cấu trúc mới trước (S14, S13), ghi cả hai nơi và backfill (S10, S11, S15 hạng B; S13, S14 cho ý chép dữ liệu cũ sang), chuyển sang đọc cấu trúc mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng (S11, S15 hạng B; S14, S13 cho ý bỏ sau). VO nói “thường làm kiểu”, không nói “luôn” hay “gồm N bước”.
- Các bước trước đều cần tương thích ngược để bản cũ và bản mới cùng chạy (S12 mức khuyến nghị; S13 “must be backward compatible”; S14 “MUST be additive … while the old services are still running”). Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết (S13 “no longer operational”; S15 bước cuối sau khi bước trước ra hết máy chủ; S14 contract không tương thích với dịch vụ cũ). **Đây là vế điều kiện bắt buộc giữ trong mọi caption** (M1 vòng 1).
- Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc (S8, S9, S15, S6; hạng B, không phải số liệu); bỏ dở bước cuối có thể tệ hơn lúc đầu (S8); bỏ cấu trúc cũ rất khó quay lại (S6, S13, S15). Không dùng “nhất”.
- Khác với làng: có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng, tuỳ lệnh, tuỳ hệ thống: PostgreSQL xin ACCESS EXCLUSIVE trừ khi ghi khác và đổi kiểu cột thường chép lại bảng (S1, S2); MySQL đổi kiểu cột chỉ COPY nhưng thêm/bỏ cột mặc định INSTANT (S3); Spanner làm schema update không downtime nhưng thêm NOT NULL có thể chặn ghi (S4). Thêm cột có DEFAULT không-volatile không chép lại bảng, từ PostgreSQL 11 (S1, S16), **nhưng vẫn xin khoá** (chỉ không chép lại).
- **Không được viết:** “expand/contract gồm N bước” hay “chuẩn”/“theo tiêu chuẩn” (S8 3 pha, S14 3 pha, S15 5, S11 6, S10 7, S7 4); trình tự như thể có nguồn hạng A duy nhất (trình tự chi tiết là hạng B); “zero-downtime nghĩa là không bao giờ khoá” hoặc “không downtime tuyệt đối”; “thêm cột luôn nhanh/không khoá”; “thêm cột luôn vô hại với bản cũ” (bản cũ phải chịu được cột lạ, cột mới không NOT NULL); “an toàn tuyệt đối”; “mọi hệ phải làm đúng một quy trình này” (S9: dừng hệ thống có khi vẫn là cách đơn giản và hợp lý, nên câu kết chỉ áp cho “khi chợ đang mở”); “rollback dễ/tức thì” (rollback nói theo hướng ds54, không viết ở đây); nâng S12 từ “khuyến nghị” thành “bắt buộc”; “backfill của Spanner” như bằng chứng cho backfill của ứng dụng (S4 chỉ nói backfill nội bộ DDL); bất kỳ số mẻ, thời gian giữa các bước, hay tên công cụ migration.
- Khẳng định kỹ thuật FACT ở nhịp 7–11. Nhịp 1–6, 13 là ASSUMPTION/hư cấu: ông Lành thêm ô vào sổ nợ khi chợ đang bán, cụ Bá bảo đổi từng bước, “quầy cũ chẳng hay biết gì”, chép dần dòng cũ, teaser biển phủ vải. “Quầy cũ/bản cũ” ở từng bước là bản liền trước bước đó (N1). Số hình ô trong dải ô (video) chỉ là hình truyện, không phải số chuẩn.
- Câu kết “Đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được.” là OPINION của series (đúng về kỹ thuật với điều kiện “khi chợ đang mở” và riêng bước bỏ cuối). Trong caption mở bằng “Theo mình” và kèm điều kiện bước bỏ cuối.
- An toàn nội dung: không phải nội dung bảo mật; không exploit, payload, CVE; không câu lệnh SQL đầy đủ; không PII, không tên công ty hay sự cố thật. “Hai” là tên hư cấu.

## TikTok

Caption vi:

```text
Muốn thêm một ô vào sổ nợ mà chợ không được đóng: cụ Bá bảo đổi từng bước. Thêm ô "xóm" trước, để trống, quầy cũ vẫn ghi như cũ. Quầy mới ghi cả hai ô, ông Lành chép dần dòng cũ sang ô mới, rồi các quầy chuyển sang đọc ô mới, ô cũ bỏ sau cùng.

Trong hệ thống, đây là zero-downtime schema migration: đổi cấu trúc dữ liệu mà không dừng hệ thống. Cách hay gặp là expand rồi contract (còn gọi parallel change): thêm cấu trúc mới trước, ghi cả hai nơi, backfill, chuyển sang đọc cái mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng. Các bước trước cần tương thích ngược; riêng bước bỏ cuối chỉ làm khi bản cũ đã hết. Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc; bỏ dở bước cuối có thể tệ hơn lúc đầu; bỏ cái cũ rất khó quay lại. Tên gọi và số bước khác nhau theo nguồn; trình tự chủ yếu từ nguồn hạng B, không phải chuẩn.

Theo mình: đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được, riêng bước bỏ cuối thì chỉ làm khi bản cũ đã hết.

Nguồn hạng A: PostgreSQL 18, ALTER TABLE
https://www.postgresql.org/docs/18/sql-altertable.html
AWS Well-Architected, DL.ADS.5 (tương thích ngược)
https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #schemamigration #expandcontract #cosodulieu
```

Bật nhãn AI-generated. Chuyện sổ nợ, hai dãy quầy là chi tiết hư cấu. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Đổi mẫu sổ khi chợ đang mở: đổi cấu trúc dữ liệu không dừng hệ thống (Đình Sinh #55)**

Biến thể: **Zero-downtime schema migration: thêm trước, bỏ sau (Đình Sinh #55)**

Hai tiêu đề đều dưới 100 ký tự (khoảng 85 và 66 ký tự; người đăng đếm lại trong Studio).

Mô tả vi:

```text
Muốn thêm một ô vào sổ nợ mà chợ không được đóng: cụ Bá bảo đổi từng bước. Thêm ô "xóm" trước, để trống; quầy cũ vẫn ghi như cũ. Quầy mới ghi cả hai ô, ông Lành chép dần dòng cũ sang ô mới, rồi các quầy chuyển sang đọc ô mới, ô cũ bỏ sau cùng.

Trong hệ thống, đổi cấu trúc dữ liệu mà vẫn chạy, không dừng hệ thống, gọi là zero-downtime schema migration. Cách hay gặp là expand rồi contract (còn gọi parallel change): thêm cấu trúc mới trước, ghi cả hai nơi, backfill (chép dần dữ liệu cũ sang), chuyển sang đọc cấu trúc mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng.

Tên gọi và số bước khác nhau theo nguồn; trình tự chi tiết chủ yếu dựa vào nguồn hạng B, đây không phải một chuẩn chung. Tên "expand, migrate, contract" có trong tài liệu của một dự án mã nguồn mở (hạng A).

Các bước trước cần tương thích ngược để bản chương trình cũ và mới cùng chạy được (hướng dẫn AWS xếp mức khuyến nghị). Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết.

Cái giá: nhiều bước, kéo dài, phải giữ hai cấu trúc một thời gian. Bỏ dở bước cuối có thể tệ hơn lúc đầu. Bỏ cấu trúc cũ rất khó quay lại.

Khác với làng: trong cơ sở dữ liệu thật, có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng, tuỳ lệnh, tuỳ hệ thống. Ví dụ PostgreSQL: nhiều dạng ALTER TABLE xin khoá ACCESS EXCLUSIVE; thêm cột có DEFAULT không-volatile thì không chép lại bảng, nên nhanh (từ PostgreSQL 11).

Theo mình: đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được, riêng bước bỏ cuối thì chỉ làm khi bản cũ đã hết.

Nguồn (hạng A):
S1 — PostgreSQL 18, ALTER TABLE: https://www.postgresql.org/docs/18/sql-altertable.html
S12 — AWS Well-Architected DevOps Guidance, DL.ADS.5 (tương thích ngược): https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html
S2 — PostgreSQL 18, Explicit Locking: https://www.postgresql.org/docs/18/explicit-locking.html
S3 — MySQL 8.4, Online DDL Operations: https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html
S4 — Google Cloud Spanner, Make schema updates: https://docs.cloud.google.com/spanner/docs/schema-updates
S14 — OpenStack Glance, Writing Database Migrations for Zero-Downtime Upgrades: https://docs.openstack.org/glance/latest/contributor/database_migrations.html
S16 — PostgreSQL, Release 11: https://www.postgresql.org/docs/release/11.0/
Nguồn hạng B (trình tự các bước, cái giá):
S8 — Martin Fowler, Parallel Change: https://martinfowler.com/bliki/ParallelChange.html
S15 — Tim Wellhausen, Expand and Contract (EuroPLoP 2018): https://tim-wellhausen.de/papers/ExpandAndContract/ExpandAndContract.html

Chuyện làng Đình Sinh, tập 55/60, mùa 2. Chuyện sổ nợ, hai dãy quầy, cụ Bá và ông Lành là minh hoạ hư cấu. Tập sau: Công tắc ở quầy bà Hai.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #schemamigration #expandcontract #cosodulieu #Shorts
```

Upload SRT `ds55.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Giữ dòng TTS trong mô tả, khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Muốn thêm một ô vào sổ nợ mà chợ không được đóng: cụ Bá bảo đổi từng bước. Thêm ô "xóm" trước, để trống, quầy cũ vẫn ghi như cũ. Quầy mới ghi cả hai ô, ông Lành chép dần dòng cũ sang ô mới, rồi các quầy chuyển sang đọc ô mới, ô cũ bỏ sau cùng.

Trong hệ thống, đây là zero-downtime schema migration: đổi cấu trúc dữ liệu mà không dừng hệ thống. Cách hay gặp là expand rồi contract (còn gọi parallel change): thêm cấu trúc mới trước, ghi cả hai nơi, backfill, chuyển sang đọc cái mới, ngừng ghi cái cũ, bỏ cái cũ sau cùng. Các bước trước cần tương thích ngược; riêng bước bỏ cuối chỉ làm khi bản cũ đã hết. Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc; bỏ dở bước cuối có thể tệ hơn lúc đầu; bỏ cái cũ rất khó quay lại. Khác với làng: trong cơ sở dữ liệu thật, có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng, tuỳ lệnh, tuỳ hệ thống. Tên gọi và số bước khác nhau theo nguồn; trình tự chủ yếu từ nguồn hạng B, không phải chuẩn.

Theo mình: đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được, riêng bước bỏ cuối thì chỉ làm khi bản cũ đã hết.

Nguồn hạng A: PostgreSQL 18, ALTER TABLE
https://www.postgresql.org/docs/18/sql-altertable.html
Đọc thêm: AWS Well-Architected, DL.ADS.5 (tương thích ngược)
https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html
Đọc thêm: OpenStack Glance, Zero-Downtime Upgrades (expand, migrate, contract)
https://docs.openstack.org/glance/latest/contributor/database_migrations.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #schemamigration #expandcontract #cosodulieu
```

Bật công cụ khai báo AI khi đăng. Chuyện sổ nợ, hai dãy quầy là chi tiết hư cấu. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở chỗ bạn, khi cần đổi cấu trúc dữ liệu mà hệ thống không được dừng, bạn thêm cột mới trước rồi chuyển dần, hay chọn dừng hệ thống một lúc? Bước nào khiến bạn lo nhất?**

Nội dung ghim:

> Tên “expand rồi contract” (còn gọi parallel change) và trình tự các bước không có chuẩn chung: tên “expand, migrate, contract” có ở tài liệu của một dự án mã nguồn mở (S14, hạng A), còn trình tự chi tiết chủ yếu từ nguồn hạng B (S8 Fowler, S15 Wellhausen) và số bước khác nhau theo nguồn, từ ba pha đến bảy bước. Ý chung: thêm cấu trúc mới trước, để bản cũ vẫn chạy; các bước trước cần tương thích ngược (S12, hạng A, mức khuyến nghị); riêng bước bỏ cái cũ chỉ làm khi bản cũ đã hết (S14, S15). Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc; bỏ dở bước cuối có thể tệ hơn lúc đầu (S8); bỏ cái cũ rất khó quay lại (S15). Mức khoá tuỳ lệnh, tuỳ hệ thống: PostgreSQL xin ACCESS EXCLUSIVE cho nhiều dạng ALTER TABLE (S1, S2); MySQL đổi kiểu cột chỉ COPY (S3); Spanner làm schema update không downtime nhưng thêm NOT NULL có thể chặn ghi (S4). Nguồn A: S1 https://www.postgresql.org/docs/18/sql-altertable.html ; S12 https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.5-ensure-backwards-compatibility-for-data-store-and-schema-changes.html ; S14 https://docs.openstack.org/glance/latest/contributor/database_migrations.html . Nguồn B: S8 https://martinfowler.com/bliki/ParallelChange.html . Chuyện sổ nợ và hai dãy quầy là minh hoạ hư cấu.

Khi trả lời comment: giữ đúng “không có chuẩn chung cho số bước và tên gọi”, “trình tự chi tiết chủ yếu là nguồn hạng B”, “các bước trước cần tương thích ngược, riêng bước bỏ cuối chỉ khi bản cũ đã hết”, “tuỳ lệnh, tuỳ hệ thống”, “đổi từng bước là cho trường hợp hệ thống không được dừng; dừng hệ thống có khi vẫn hợp lý” (S9). Không viết “thêm cột luôn nhanh/không khoá”. Không đưa số dòng mỗi mẻ backfill hay thời gian giữa các bước (nguồn không có số chung). Không đề xuất hay quảng cáo công cụ migration cụ thể; không khẳng định công cụ hay hệ quản trị nào có hành vi nào khi chưa kiểm tài liệu của nó. Không so blue-green hay feature flag chi tiết (ds54, ds56). Không nói bỏ cấu trúc cũ là “dễ quay lại”. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 56 — **Công tắc ở quầy bà Hai**, theo teaser nhịp 13 (“cách bán chịu cho xóm khác đã dựng xong ở mọi quầy, mà chưa ai dám mở”; hình biển phủ vải, on-screen “Tập sau: Công tắc ở quầy bà Hai”) và `outline-s2.md` hàng 56. Không hứa ngày phát hành; không nói trước kết luận kỹ thuật của ds56 (không giải thích công tắc/feature flag trong caption ds55). Theo `status.yaml`, ds56 hiện đã `publish-ready` (fact-check và QA passed), nên có thể đăng liền sau ds55 nếu người đăng muốn. ds53, ds54, ds55, ds56 đều đang ở trạng thái có thể đăng; thứ tự và lịch do người chọn. Nếu đăng theo thứ tự tập, ds54 nhịp 13 dẫn sang ds55 (“Tập sau: Đổi mẫu sổ khi chợ đang mở”).

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 `9038cb947cff86d7fddca6ab5825913b` của MP4 với `exports/render-log.json` (đã khớp lúc chuẩn bị). Xác nhận `status.yaml`: fact_check passed, qa passed (chủ kênh nghe VO + mix 2026-11-11, “ổn”, chưa ghi lỗi cụ thể). **QA chưa chạy lại độc lập trên MD5 cuối** sau khi sửa M1 (chỉ kiểm mắt 5 frame, nhịp 5, 8, 9); số đo âm lượng và tâm bố cục trong file này là của hash cũ `e3f12e05`. Quyết định có cần QA/đo lại hash `9038cb94` trước khi đăng không, và cân nhắc cập nhật `qa.md` (đang ghi “PENDING”, hash cũ).
2. Nghe/xem lại liền toàn bộ 0,00–85,917s bản sắp đăng theo checklist ở trên. Ưu tiên: nhịp 9 (49,72s: vế “Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết”), nhịp 11 (65,64s: “Khác với làng ở chỗ”), nhịp 8 (40,38s: expand, contract, backfill, ngắt câu), nhịp 5 (20,91s: ngắt câu), nhịp 7 (33,52s: log drum, zero-downtime schema migration), nhịp 4 (14,45s: “Cụ Bá bảo”, “xóm”), nhịp 3 (7,19s: “xóm”). Cập nhật `pronunciation.tsv` (7 hàng còn `ear?`) theo kết quả nghe; thu lại beat nếu sai từ lõi, rồi render và QA lại.
3. Xem lại các minor còn mở của `qa.md` và quyết định có sửa không (trạng thái theo người điều phối; agent chưa kiểm lại trên hash cuối):
   - **Nhịp 8, 40,4–42s**: nền thưa, hình lệch phải (m3; tâm bbox hình nhịp 8 ~534 ở 42,5–50s, m2; chưa rõ m2 đã sửa chưa).
   - **Chữ phụ 34–40 px, dưới mức 44 px của docs/05** (m4): nhãn `expand`/`contract`/bước, “còn gọi parallel change”, 4 dòng DEFAULT, “tuỳ lệnh, tuỳ hệ thống”, tiêu đề cột “bản cũ/bản mới” (nhịp 6, 8, 9, 10, 11; khoảng 27,97–71,72s). Mọi chữ ấy lặp lại lời đọc và phụ đề cỡ lớn, nhưng phải xem trên điện thoại thật.
   - **Nhân vật chen nhau** (m1): nhịp 1 (0–3s), nhịp 3b (11–14s), 3c; **hai nét X cắt qua chữ “Đóng chợ”** trên biển (nhịp 3b, ~11–14s), đọc được, đúng ý “bị gạch bỏ”, X tràn ra ngoài viền biển ~14 px.
   - **1–2 frame chỉ có tiêu đề giữa phase** nhịp 5 (~24,5s, ~26,25s, ~28,5s) và nhịp 4 ~14,5–16s chưa có tiêu đề; cartouche nhịp 11→12 mờ vào–ra–vào (~74,2–75s) (m3).
   - **Nhịp 13 (77,95–82,51s)**: tay người đưa tin gần chạm cân/váy bà ở quầy mới bên phải (~5–10 px) (m6).
   - **Nhịp 3**: thiếu “người chỉ lối ở đầu chợ” so với ds54 (m7), chấp nhận hoặc thêm.
   - **“Ô cũ” nhịp 5 → nhịp 12 hơi mơ hồ** (m5, khoảng 26–28s so với 74–77s): ô cũ bị gạch (không nhãn), cuối truyện sổ vẫn có “Tên | Xóm”. Cần **quyết định của người viết script** (gắn nhãn ô cũ hoặc xác định ô cũ là “ô tên kiểu cũ”); lưu ý để trả lời nếu người xem hỏi “ô Tên bị bỏ rồi sao còn?”.
   - **24 fps ngoại lệ Lemo** (m8), chưa xác nhận từng nền tảng: thử đăng nháp, kiểm bản sau khi nền tảng mã hoá lại.
4. Quyết định khoảng không lời ~2,5s sau nhịp 11 (71,72–74,21s) và đầu nhịp 8 (40,38–42s) có hẫng không.
5. Xem preview trên ba app: hook 0–3s khi tắt tiếng, safe zone, phụ đề không bị UI che, không chồng lớp phụ đề; thử chữ nhỏ nhịp 6, 8, 9, 10, 11 trên điện thoại thật. Kiểm lại khung 1080x1920 tâm bố cục x=540 (qa.md đo plaque phụ đề tâm 539,5 ở hash cũ).
6. Bật nhãn AI theo từng nền tảng như phần Thông tin chung; giữ nguyên hai dòng chân mô tả và tối thiểu một link hạng A (S1 hoặc S12) trên mỗi caption. Không cắt hết nguồn.
7. Mở lại S1, S12, S2, S3, S4, S14, S16, S8, S15 (chưa kiểm link lượt này). **S3 (MySQL) trả 403 với công cụ tải tự động**: mở bằng trình duyệt thường; nếu không mở được thì bỏ dòng S3 khỏi mô tả YouTube, không thay bằng URL khác. Đối chiếu caption không có “N bước”, “chuẩn”, “an toàn tuyệt đối”, “không downtime tuyệt đối”, “thêm cột luôn nhanh”, và vẫn có vế “riêng bước bỏ cuối chỉ làm khi bản cũ đã hết”. Không dùng link `/docs/current/`.
8. Chọn bìa (`exports/poster.jpg` nếu có; chưa xem lượt này) và crop; xác nhận tên file MP4 (chưa kiểm); tải SRT `captions/ds55.vi.srt`, đúng phiên bản (kiểm cue cuối còn câu outro).
9. Chọn lịch đăng và thứ tự ds53/ds54/ds55/ds56; con người tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml` mục `published`. Agent không publish.
