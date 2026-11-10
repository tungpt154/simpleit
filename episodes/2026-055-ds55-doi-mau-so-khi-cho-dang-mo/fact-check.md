# Fact-check — 2026-055-ds55-doi-mau-so-khi-cho-dang-mo

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Ghi chú 2026-11-03:** script đổi theo concept xóm (nhịp 2, 3, 4, 13 đổi VO) — cần fact-check lại; kết quả dưới là của v1.2.
- **Kết quả vòng 1:** failed (0 blocker · 1 major · 7 minor) — nội dung bên dưới là vòng 1 (script v1), giữ làm lịch sử.
- **Kết quả vòng 2 (script v1.1):** **passed** (0 blocker · 0 major · 4 minor không chặn N1–N4). Xem mục "Vòng 2" bên dưới.
- **Kết quả vòng 3 (script v1.2):** **passed** (0 blocker · 0 major · N1–N4 đã sửa đúng; 1 minor ghi chú N5). Xem mục "Vòng 3" ở cuối file.
- **Kết quả vòng 4 (script v1.3, concept xóm 2026-11-03; kiểm 2026-11-11):** **passed** (0 blocker · 0 major · 5 minor H1–H5). Xem mục "Vòng 4" ở cuối file. Các vòng 1–3 giữ nguyên làm lịch sử; ghi chú 2026-11-03 ở đầu file đã được vòng 4 xử lý.

## Phương pháp

Mình tự mở lại nguồn, không dựa vào phần tóm tắt của researcher. Bản tải và bóc văn bản nằm ở `/private/var/folders/xd/zgc3m4b52fsbp6cf70w3qptc0000gp/T/opencode/fc55/`, ngoài repo.

- **S1 (PostgreSQL ALTER TABLE, trang `/docs/current/`, ghi "Documentation: 18"):** có nguyên văn "An ACCESS EXCLUSIVE lock is acquired unless explicitly noted"; "non-volatile DEFAULT … stored in the table's metadata … making the ALTER TABLE very fast even on large tables"; "volatile DEFAULT … stored generated column, identity column … entire table and its indexes to be rewritten"; "Changing the type of an existing column will normally cause the entire table and its indexes to be rewritten". Trang còn ghi "PostgreSQL 19 RC 1 Released" nên `/docs/current/` sắp trỏ sang bản khác. Mình đối chiếu thêm release notes PG 11 (`/docs/release/11.0/`): "avoid a table rewrite for ALTER TABLE ... ADD COLUMN with a non-null column default" bắt đầu từ PG 11.
- **S2 (Explicit Locking):** có nguyên văn "guarantees that the holder is the only transaction accessing the table in any way" và "Many forms of ALTER INDEX and ALTER TABLE also acquire a lock at this level".
- **S3 (MySQL 8.4 Online DDL):** `curl` bị chặn bằng trang "Technical Difficulties", mình mở lại bằng webfetch. Có nguyên văn "Changing the column data type is only supported with `ALGORITHM=COPY`" (bảng 17.17: Rebuilds Table = Yes, Permits Concurrent DML = No); thêm cột và bỏ cột mặc định `INSTANT`, kèm các hạn chế.
- **S4 (Spanner):** có "Spanner lets you make schema updates with no downtime", "New non-key columns cannot be NOT NULL", "data validation happens in the background at a lower priority than production traffic", "almost immediately begins rejecting writes … NULL". Lưu ý: "backfill" trong S4 là backfill của chính DDL (ví dụ index), không phải việc ứng dụng chép dữ liệu sang cột mới (xem F4).
- **S5 (Oracle EBR):** mở được, có nguyên văn câu về forward/reverse crossedition triggers. Không đưa lên video.
- **S6 (GitLab):** có nguyên văn "dropping a column is a destructive operation that can’t be rolled back easily" và "Renaming columns the standard way requires downtime".
- **S7 (Stripe):** có "There’s a common 4 step dual writing pattern" và "We’ll then backfill missing data to the new store".
- **S8 (Fowler, Parallel Change):** có "also known as expand and contract … three distinct phases: expand, migrate, and contract"; "supplier has to support two different versions"; "If the contract phase is not executed you might end up in a worse state than you started".
- **S9 (Fowler, Evolutionary DB Design):** có "The easiest way to do these updates is to take the production database down … works well for most situations" và "It does add complexity".
- **S10 (Prisma Data Guide):** có ví dụ `name` → `first_name` + `last_name`, "Juan Carlos Ferdinand Garcia", bước 2 ghi cả hai, bước 5 "first time where you are in danger of losing data if you have to roll back", và "allows you to rollback changes easily at most points". Có thêm câu mà researcher không trích: "The order in which you execute steps 2 and 3 depends on your requirements, design, and preferences" (đỡ cho chữ "thường làm" ở nhịp 8).
- **S11 (PlanetScale):** có "The most commonly used pattern is expand, migrate, and contract", sáu bước, "spreading it over an extended period using background jobs".
- **S12 (AWS Well-Architected DL.ADS.5):** có "Category: RECOMMENDED" và "coexist with previous data structures, allowing both old and new versions to operate concurrently". Trang không có chữ "downtime".
- **S13 (AWS Blue/Green whitepaper):** có "Database updates must be backward compatible…", "Schema modifications … often additive", "often deletive … After this removal, the earlier application version is no longer operational". Trang ghi "historical reference only. Some content might be outdated". Trang không có chữ "downtime".
- **Nguồn mình tự tìm thêm cho điểm "tên expand/contract":** (i) OpenStack Glance contributor docs "Writing Database Migrations for Zero-Downtime Upgrades" (https://docs.openstack.org/glance/latest/contributor/database_migrations.html) — có nguyên văn "we clearly identify three phases of a database migration: (1) expand, (2) migrate, and (3) contract", "Expand migrations MUST be additive", "Any temporary database triggers added during the expand migrations MUST be dropped with contract migrations"; (ii) Tim Wellhausen, "Expand and Contract — A Pattern to Apply Breaking Changes to Persistent Data with Zero Downtime" (EuroPLoP 2018, https://tim-wellhausen.de/papers/ExpandAndContract/ExpandAndContract.html) — "also known as Parallel Change", năm bước, và "Reverting this step cannot be easily done anymore other than restoring data from a backup" ở bước 4 (ngừng ghi vào cấu trúc cũ); (iii) Microsoft Learn "Eliminate downtime through versioned service updates" — mô tả cùng tinh thần nhưng không dùng tên.
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **316**, dưới trần ≤ 330. Khớp với header. Nếu sửa M1 (thêm ~12–13 từ) thì sát trần 329, cần chạy lại lệnh.
- **Liên tục:** đối chiếu ds22, ds39–ds41, ds54 và ds56 (mục "Liên tục series"). ds54 và ds56 đều có `fact_check: pending`.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Thêm một ô vào sổ nợ. Mà không được đóng chợ." | Nhịp 1 (hook) | ASSUMPTION | — | Truyện. Nhịp 3 chứng minh "không đóng chợ được", nhịp 4–6 chứng minh "đổi từng bước". Không hứa điều nội dung không giữ. | — | — |
| 2 | [2026-11-03: bỏ câu mốc dân số "Thị trấn Đình Sinh năm ấy có mười tám nghìn người" + "18.000 người"; VO mới: "Trong làng có mấy người cùng tên Hai, mà sổ nợ chỉ có một ô tên."] | Nhịp 2 | ASSUMPTION | season-2 §1, §3 | Không còn mốc dân số. | — | — |
| 3 | "Mấy người cùng tên Hai, mà sổ nợ chỉ có một ô tên." | Nhịp 2 | ASSUMPTION | — | Minh hoạ. Tên "Hai" là tên gọi thông thường, không PII. Trùng chữ với bà Hai nhưng nhịp 12 đã phân biệt (ghi chú của scriptwriter). | — | — |
| 4 | "Phải tách thành hai ô… Đóng chợ để chép lại sổ thì không được: quầy cũ, quầy mới vẫn cùng đọc, cùng ghi một cuốn sổ." | Nhịp 3 | ASSUMPTION | — | Truyện. Khớp ds54 nhịp 6 (ông Lành ngồi giữa hai dãy, một cuốn sổ) và nhịp 13 (teaser). Lý do "không đóng chợ được" là giả định của truyện; S9 nói đóng hệ thống vẫn là lựa chọn đơn giản và thường đủ, nên câu kết đã giới hạn "khi chợ đang mở" (nhịp 12). | — | — |
| 5 | "Cụ Bá bảo: đổi từng bước. Trước hết thêm ô 'xóm' bên cạnh, để trống. (đổi 2026-11-03; trước: ô 'làng') Ô tên giữ nguyên, quầy cũ chẳng hay biết gì." | Nhịp 4 | ASSUMPTION | S10 b1, S11 b1, S9, S13 | Khớp "thêm trước, nullable/default, không đụng cột cũ". "Chẳng hay biết gì" là nói trong truyện; S13 nói chương trình cũ phải chịu được cột lạ ("should ignore fields it can't map"), S11 "in most cases". Xem F7. | minor (F7) | Xem F7 |
| 6 | "Quầy mới ghi cả hai ô. Ông Lành chép dần dòng cũ sang ô mới. Rồi mọi quầy chuyển sang đọc ô mới. Cuối cùng mới bỏ ô cũ." | Nhịp 5 | ASSUMPTION (truyện của FACT nhịp 8) | S10 b2–b5, S11, S7, S13 | Thứ tự khớp S7, S10, S11, Wellhausen. Hình "dòng nào không rõ thì hỏi người nợ" khớp S10 b3 (cảnh báo tách tên). Không hiện số mẻ, thời gian. Thiếu bước "ngừng ghi ô cũ" (xem F3). | minor (F3) | Xem F3 |
| 7 | "Bước nào quầy cũ cũng dùng được." · on-screen "Bước nào cũng: quầy cũ + quầy mới đều dùng được · bỏ ô cũ **khi không còn quầy dùng**" | Nhịp 6 | ASSUMPTION | S12, S13 | **partially.** Vế "bước nào cũng dùng được" đúng với các bước thêm/ghi/chép/đọc. Với bước bỏ ô cũ, S13 nói "After this removal, the earlier application version is no longer operational" — chữ trên màn hình có điều kiện đúng, lời đọc thì không. Xem M1. | major (M1) | Xem M1 |
| 8 | "Giá: nhiều bước, kéo dài, sổ giữ cả hai ô một thời gian." | Nhịp 6 | ASSUMPTION | S8, S6; Wellhausen | Khớp ("supplier has to support two different versions"; Wellhausen: "days or weeks", dữ liệu lưu dư). Chỉ có hạng B. Không có số. | — | — |
| 9 | "Trong hệ thống, đổi cấu trúc dữ liệu mà vẫn chạy gọi là **zero-downtime schema migration**, đổi mà không dừng hệ thống." · `ô` = cột (`column`) | Nhịp 7 | FACT | S4, S6, Glance (xem F5) | **verified** về nội dung và tên: S4 "schema updates with no downtime", S6 "without downtime", Glance "Zero-Downtime Upgrades". Không nói "zero-downtime = không bao giờ khoá" (đúng notes §8). Nhãn trong script ghi [S12][S13] nhưng hai trang này không có chữ "downtime" (xem F4). Ánh xạ sổ = database, ô = cột đúng bible §4 và gloss ngay trên màn hình. | minor (F4) | Xem F4 |
| 10 | "Thường làm kiểu expand rồi contract: thêm cấu trúc mới trước, ghi cả hai nơi, backfill, chép dữ liệu cũ sang, chuyển sang đọc cái mới, bỏ cái cũ sau cùng." | Nhịp 8 | FACT | S8, S10, S11, S7; Glance; Wellhausen; S13 | **verified (tên và trình tự: B + Glance).** Quyết định tại mục "Điểm researcher để lại" #1. "Thường làm" đúng chừng mực: S10 nói thứ tự ghi cả hai và migrate có thể đổi. Không nêu số bước. Thiếu bước "ngừng ghi cái cũ" (F3). Nhãn [S4] cho "backfill chạy nền" chưa khớp (F4). | minor (F3, F4) | Xem F3, F4 |
| 11 | "còn gọi `parallel change`" | Nhịp 8 (dòng nhỏ) | FACT | S8, Wellhausen | **verified.** S8: "Parallel change, also known as expand and contract". | — | — |
| 12 | "`expand` bao hai ô đầu, `contract` bao ô cuối" | Nhịp 8 (visual) | FACT (đơn giản hoá) | S8, S10, S11, Wellhausen | **partially.** S10 và S11 xếp "ghi cả hai" vào expand (đúng). Nhưng "contract" trong S11 gồm cả "ngừng ghi cũ" + "xoá cũ", Wellhausen cũng vậy; hình chỉ bao một ô nên bỏ mất bước giữa (F3). | minor (F3) | Xem F3 |
| 13 | "Bước nào cũng phải tương thích ngược: bản chương trình cũ và bản mới cùng chạy được." · `backward compatibility` = tương thích ngược · "bản cũ ↔ bản mới cùng chạy ✓" · visual "mỗi ô đều có hai mũi tên … đèn xanh" | Nhịp 9 | FACT | S12, S13 | **partially / gây hiểu lầm.** S12 ("coexist … both old and new versions to operate concurrently") và S13 ("must be backward compatible") đỡ cho các bước thêm/ghi/đọc. Không đỡ cho bước bỏ cuối: chính S13 nói sau khi xoá, bản cũ không còn chạy. Hình nhịp 9 vẽ đèn xanh cho cả ô thứ năm (bỏ ô cũ), mâu thuẫn với nhịp 10 (ô cuối viền đỏ) và với ds54 nhịp 10 ("đổi kiểu bỏ bớt thì bản cũ không chạy được"). Ghi chú của scriptwriter nói "VO không nói bắt buộc" nhưng VO dùng chữ "phải". | **major (M1)** | Xem M1 |
| 14 | "Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc cùng lúc." | Nhịp 10 | FACT | S8, S9, S6; Wellhausen | **verified (B).** S8 "two different versions"; S9 "It does add complexity"; S6 "spread … across three releases"; Wellhausen "days or weeks … a lot of effort". Hạng A không có câu nói thẳng; chấp nhận vì không phải số liệu/sự cố (bảo mật nguồn A/B chỉ bắt buộc cho số liệu, CVE, sự cố). | — | — |
| 15 | "Bỏ dở bước cuối có thể tệ hơn lúc đầu." | Nhịp 10 | FACT | S8 | **verified.** Nguyên văn S8: "If the contract phase is not executed you might end up in a worse state than you started". "Có thể", không tuyệt đối. | — | — |
| 16 | "Và bỏ cấu trúc cũ là bước **khó quay lại nhất**." · on-screen "bỏ cấu trúc cũ: khó quay lại nhất" | Nhịp 10 | FACT | S6, S10, S13; Wellhausen | **partially.** "Khó quay lại" có nguồn (S6 "can’t be rolled back easily"; S13 "no longer operational"). Siêu cấp "nhất" thì không nguồn nào nói: Wellhausen cho rằng đã không quay lại dễ từ bước ngừng ghi cái cũ; S10 cho rằng nguy cơ mất dữ liệu bắt đầu từ bước chuyển đọc. Quyết định tại mục "Điểm researcher để lại" #3. | minor (F1) | Xem F1 |
| 17 | "Khác với làng ở chỗ: sổ thật có lệnh đổi cấu trúc phải khoá hoặc chép lại cả cuốn sổ. Tuỳ lệnh, tuỳ hệ thống." · on-screen "có lệnh phải khoá hoặc chép lại cả `table`" | Nhịp 11 | FACT (K1) | S1, S2, S3, S4 | **verified (A).** S1 "ACCESS EXCLUSIVE lock is acquired unless explicitly noted"; "entire table and its indexes to be rewritten"; S2 "only transaction accessing the table"; S3 đổi kiểu cột chỉ `COPY`, không cho DML đồng thời; S4 thêm NOT NULL thì từ chối ghi NULL ngay. Dùng "có lệnh", không "mọi lệnh". Hình "hàng quầy xếp chờ" có S2 đỡ ("will wait indefinitely for conflicting locks"); hành vi hàng đợi chặn các giao dịch đến sau thì không vẽ chi tiết thêm. | — | — |
| 18 | *(dòng nhỏ)* "ví dụ PostgreSQL: nhiều dạng `ALTER TABLE` xin khoá `ACCESS EXCLUSIVE`" | Nhịp 11 | FACT | S1, S2 | **verified.** S2: "Many forms of ALTER INDEX and ALTER TABLE also acquire a lock at this level". | — | — |
| 19 | *(dòng nhỏ)* "thêm cột `DEFAULT` không đổi theo từng dòng thì nhanh" | Nhịp 11 | FACT | S1; PG 11 release notes | **verified, diễn đạt dễ hiểu sai.** Xem mục "Điểm researcher để lại" #2 và F2. | minor (F2) | Xem F2 |
| 20 | "Đổi sổ khi chợ đang mở thì phải đổi từng bước, bước nào cũng dùng được." | Nhịp 12 | OPINION | — | Câu kết của series, nguyên văn outline. Đúng nếu hiểu "khi chợ đang mở" = hệ thống không được dừng (S9 cho phép dừng ở chỗ hợp lý, đã giới hạn ở nhịp 3). Chữ "bước nào cũng dùng được" cần hiểu cùng điều kiện với M1; sau khi sửa M1 thì không cần đổi câu này. | — | — |
| 21 | "Nhưng rồi… cách bán chịu cho xóm khác đã dựng xong ở mọi quầy, mà chưa ai dám mở." (đổi 2026-11-03; trước: 'làng khác') · "Tập sau: Công tắc ở quầy bà Hai" | Nhịp 13 | ASSUMPTION | outline hàng 55/56 | Khớp cột "Mầm tập sau" hàng 55 (đổi "nhưng" thứ hai thành "mà") và tên tập hàng 56; khớp ds56 nhịp 1 ("đã dựng xong ở mọi quầy. Chưa quầy nào dám mở"). Không vẽ công tắc. ⚠ của ds56 để ds56 kiểm. | — | — |
| 22 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | `outro.vi.txt` | Đúng nguyên văn, không tính vào số âm tiết, đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| **M1** | **major** | 6, 9 (VO + visual), 12 (hiểu kèm) | Lời đọc nhịp 6 "Bước nào quầy cũ cũng dùng được" và nhịp 9 "Bước nào cũng phải tương thích ngược: bản chương trình cũ và bản mới cùng chạy được" nói không điều kiện. Với bước cuối (bỏ ô cũ) điều đó sai: S13 (nguồn A mà script tự dẫn) nói sau khi xoá "the earlier application version is no longer operational"; ds54 nhịp 10 vừa dạy ngược lại ("bỏ bớt thì bản cũ không chạy được"). Visual nhịp 9 còn vẽ đèn xanh cho cả ô thứ năm, mâu thuẫn nhịp 10 (ô cuối viền đỏ). Chữ trên màn hình nhịp 6 đã có điều kiện đúng ("bỏ ô cũ khi không còn quầy dùng") nhưng VO bị cắt mất. Rủi ro thực tế là điều nguy hiểm nhất của chủ đề: xoá cột khi bản cũ còn chạy. | Thêm điều kiện vào VO nhịp 9, ví dụ: "Bước nào cũng phải tương thích ngược: bản cũ và bản mới cùng chạy được. Riêng bước bỏ cuối thì chỉ làm khi bản cũ đã hết." (+12 từ → 328, **chạy lại lệnh đếm**; nếu sát trần thì cắt chỗ khác, ví dụ nhịp 6 chuyển thành "Quầy cũ bước nào cũng dùng được, cho tới bước cuối."). Visual nhịp 9: ô thứ năm đèn vàng/đỏ kèm chữ "chỉ khi bản cũ đã hết" (on-screen: "✓ trừ bước bỏ cuối"). Giữ nguyên câu kết nhịp 12. Xoá câu "VO không nói 'bắt buộc'" trong ghi chú nếu VO vẫn dùng "phải". |
| F1 | minor | 10 (VO + on-screen), Takeaway, header "Ý chính" | "Khó quay lại **nhất**" là so sánh cấp cao nhất mà không nguồn nào nói thẳng. Wellhausen: từ bước "ngừng ghi cái cũ" đã không quay lại dễ (phải khôi phục backup); S10: nguy cơ mất dữ liệu bắt đầu từ bước chuyển đọc; S6 chỉ nói bỏ cột là khó quay lại. | Đổi thành "rất khó quay lại" (cùng số từ). Sửa đồng bộ ở on-screen nhịp 10, Takeaway và mục "Ý chính". |
| F2 | minor | 11 (dòng nhỏ) | "`DEFAULT` không đổi theo từng dòng" là diễn đạt lại "non-volatile DEFAULT". Đúng về ý (volatile như `clock_timestamp()` đổi theo từng dòng → chép lại bảng; hằng số hay hàm ổn định trong một câu lệnh → chỉ ghi metadata), nhưng người đọc kỹ thuật không thấy từ khoá để tra, và "nhanh" dễ bị hiểu là "không khoá". S1 vẫn dùng khoá `ACCESS EXCLUSIVE` cho `ADD COLUMN`, chỉ không chép lại bảng. Hành vi này từ PostgreSQL 11 (release notes 11); video không nêu phiên bản. | Ví dụ: "thêm cột có `DEFAULT` không-volatile: không chép lại bảng, nên nhanh" hoặc giữ chữ gốc `non-volatile DEFAULT`. Hình "thêm cột đi qua nhanh" không được vẽ như không đi qua thanh khoá. Publisher-prep: ghim link bản `/docs/18/` hoặc bản đang dùng, không dùng `/docs/current/`. |
| F3 | minor | 5, 8 (VO, on-screen, visual) | Chuỗi bị rút gọn: "chuyển sang đọc cái mới, bỏ cái cũ sau cùng" thiếu bước "ngừng ghi vào cái cũ" mà S7 (b3), S10 (b6), S11 (b5), Wellhausen (b4) đều có. Hình `contract` chỉ bao ô cuối nên khác S11 và Wellhausen (contract gồm ngừng ghi + xoá). Không sai vì VO chỉ nói "thường", nhưng ai làm theo sẽ bỏ một bước. | Thêm vào dải năm ô một chú thích nhỏ "(trước khi bỏ: ngừng ghi ô cũ)" hoặc đổi `contract` bao hai ô cuối nếu có đủ chỗ; nếu không đủ chỗ, ghi chú ở mô tả video. |
| F4 | minor | 7, 8 (nhãn nguồn) | (a) Nhịp 7 gắn [S12][S13] cho "zero-downtime" nhưng hai trang này không có chữ "downtime"; nguồn đúng là S4, S6 và Glance. (b) Nhịp 8 gắn [S4] cho "backfill chạy nền": backfill trong S4 là việc nội bộ của DDL Spanner (chép index, validate), không phải ứng dụng chép dữ liệu sang cột mới. Nguồn A đúng cho vế này: S13 ("use triggers or asynchronous processes to populate these new constructs with data") và Glance (migrate: "only move existing data between old and new columns"). | Sửa nhãn: nhịp 7 → [S4][S6][S14]; nhịp 8 → [S13][S14] cho thêm trước/backfill/bỏ sau, [S8][S10][S11] cho trình tự (B). |
| F5 | minor | `research/sources.md` | (a) Thiếu nguồn A dùng đúng tên: Glance contributor docs (S14, mình đã mở) và nguồn B Wellhausen (S15). (b) S13 có cảnh báo "historical reference only" — vẫn dùng được vì nội dung khái niệm, nhưng cần ghi và ưu tiên S12 là nguồn A mới. (c) S1 nên ghim `/docs/18/…` (xem F2). (d) Hạng của S6: giữ B (tài liệu quy trình của một công ty cho chính hệ thống của họ). | Researcher bổ sung S14, S15, ghi chú S13, ghim URL S1; sửa lại outline hàng 55 cột "Nguồn hạng A dự kiến" theo notes §5 #1 (đã đề xuất). |
| F6 | minor | 3, 13 (visual) | Quy ước ẩn dụ: (a) nhịp 3 hình "mẫu cũ đóng **dấu** 'sắp bỏ'" — season-2 §5 quy định "dấu" chỉ là chữ ký số. Hình này nhắc ds22 (mùa 1, có chữ y hệt) nên không sai về kỹ thuật, nhưng dễ lẫn với "con dấu/chữ ký". (b) Nhịp 13 visual dùng "một **bảng** 'bán chịu làng khác' phủ vải", trong khi "bảng" là cache; ds56 đã dùng "tấm". | (a) Ghi "nhãn/tem 'sắp bỏ'" hoặc chỉ vẽ chữ "SẮP BỎ" không nhắc "dấu". (b) Đổi "bảng" → "tấm/biển". Không ảnh hưởng VO, chỉ sửa ghi chú visual. |
| F7 | minor | 4 (visual/VO) | "Quầy cũ chẳng hay biết gì" là truyện, nhưng người xem dễ rút ra "thêm cột luôn vô hại cho bản cũ". Thực tế bản cũ phải chịu được cột lạ (S13) và cột mới không được làm hỏng bản cũ (S4: không NOT NULL; S10 b1: nullable/default). Nhịp 4 đã có "để trống", đỡ phần này. | Không cần sửa VO. Storyboard: giữ ô "Làng" để trống, đừng vẽ ô mới có dấu "bắt buộc". Nếu còn chỗ, thêm "để trống" lên màn hình (đã có). |

## Điểm researcher để lại cho fact-checker — quyết định

1. **Tên "expand/contract" chỉ có nguồn B → chọn phương án (a): giữ tên, không bỏ khỏi nhịp 8.** Lý do: (i) mình tìm được tài liệu chính thức của một dự án mã nguồn mở (OpenStack Glance contributor docs, tên "expand, migrate, contract" + "Zero-Downtime") dùng đúng tên và đúng trình tự (xem F5), đủ coi là A cho tên gọi; chưa có trong `sources.md` nên researcher phải thêm. (ii) Nếu người duyệt không coi tài liệu dự án là hạng A thì vẫn giữ được: tên gọi không phải khẳng định về an toàn/số liệu, nội dung từng mảnh đều có A (S12, S13, S4, S1–S3), và VO viết "thường làm kiểu…", "còn gọi parallel change", không nêu số bước hay gọi là chuẩn. (iii) Nguồn B gồm Fowler, bài kinh điển của EuroPLoP (Wellhausen), Prisma, PlanetScale, Stripe đủ nhiều và nhất quán. **Điều kiện:** thêm S14/S15 vào `sources.md` và sửa nhãn như F4.
2. **Câu "thêm cột DEFAULT không đổi theo từng dòng thì nhanh" vs PostgreSQL docs → đúng, nhưng sửa chữ.** S1: "non-volatile DEFAULT … stored in the table's metadata … very fast even on large tables"; `non-volatile` = giá trị không đổi trong một câu lệnh, `volatile` (ví dụ `clock_timestamp()`) mới buộc chép lại bảng. "Không đổi theo từng dòng" chuyển ý đúng, nhưng nên dùng chữ gốc `non-volatile` và nói "không chép lại bảng" thay vì chỉ "nhanh" (F2). Vẫn xin khoá ACCESS EXCLUSIVE; chỉ không chép lại. Chỉ đúng từ PG 11 (release notes 11 đã đọc).
3. **Chữ "nhất" ở bước bỏ cái cũ → đổi thành "rất khó quay lại".** Xem F1. Nguồn đỡ "khó quay lại" (S6, S13, Wellhausen, S10) nhưng không đỡ "nhất"; sửa không đổi số từ.
4. **Nhịp 5: hình "hỏi người nợ" khi dòng không rõ** → chấp nhận (hình truyện nhắc S10 b3, không là khẳng định kỹ thuật).
5. **Quy ước "dấu" ở hình "sắp bỏ" (ds22)** → xem F6(a): nên đổi sang "nhãn/tem".

## Kiểm từng ⚠ (season-2 §2.5)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| Outline 55: "⚠ cần thêm nguồn A cho expand/contract" | Nhịp 8 | **Đã quyết** (mục trên, #1): giữ tên, A cho nội dung + Glance (A) cho tên; điều kiện F4, F5. |
| Outline 55: tài liệu PostgreSQL ALTER TABLE "chỉ minh hoạ" mức khoá | Nhịp 11 | **Đạt.** S1, S2 được dùng đúng cho khoá/chép lại, không dùng chứng minh trình tự expand/contract. Có S3, S4 cho "tuỳ hệ thống". |
| Outline 54 ⚠ "rollback khó khi dữ liệu/schema đã đổi" (áp dụng cho 55) | Nhịp 10 | **Đạt một phần.** VO nói "có thể tệ hơn lúc đầu" (S8) và "khó quay lại" (S6, S13). Chữ "nhất" cần sửa (F1); nhịp 6/9 cần điều kiện (M1). |
| Ghi chú notes §6: không gọi ADD COLUMN là "luôn nhanh/không khoá" | Nhịp 11 | **Đạt có điều kiện.** Dòng nhỏ chỉ nói "DEFAULT không đổi theo từng dòng thì nhanh". F2: nói rõ "không chép lại bảng", không vẽ như không khoá. |
| Ghi chú notes §6: "zero-downtime" không = không bao giờ khoá | Nhịp 7, 11 | **Đạt.** Nhịp 7 chỉ định nghĩa "không dừng hệ thống"; nhịp 11 nói "có lệnh phải khoá… tuỳ lệnh, tuỳ hệ thống". |
| Ghi chú: không nói "expand/contract gồm N bước" | Nhịp 8 | **Đạt.** Không có "5 bước", không đánh số trên màn hình (visual ghi rõ). |
| Ghi chú: backfill không phải sao chép máy móc | Nhịp 5 (visual) | **Đạt.** Hình "hỏi người nợ" khớp S10 b3. |
| Ghi chú: NOT NULL thêm sau | — | **Không áp dụng** (không nói trong video). |
| Ghi chú: mỗi bước tương thích cả hai bản không đồng nghĩa "không bao giờ lỗi" | Nhịp 9 | **Không đạt:** M1. Không có câu "không bao giờ lỗi", nhưng bước cuối vẫn bị nói là tương thích. |
| Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt"; "bảng" = cache; "hòm thư"; "tráp thư"; "thẻ tre/thẻ bài"; "số hiệu" | Toàn tập | **Đạt, trừ hai chỗ visual:** "đóng dấu 'sắp bỏ'" (nhịp 3) và "bảng 'bán chịu'" (nhịp 13) — F6. Không có "hòm thư", "thẻ", "số hiệu", "mã tóm tắt", "tráp thư". "Con ấn đỏ góc tranh" là motif chung của series, không phải "dấu" kỹ thuật. |
| Quy ước ẩn dụ: tiếng mõ chỉ chuyển sang phần Engineering | Nhịp 7 | **Đạt.** Chỉ có ở nhịp 7. |
| Quy ước ẩn dụ: "sổ" = database, "ô" = cột, "dãy quầy" = bản cũ/mới | Toàn tập | **Đạt.** "Ô = cột" được gloss ở nhịp 7. |

## Tiêu chuẩn mùa 2 (season-2 §2)
- **§2.1 Nguồn A cho từng giải pháp:** thêm trước/tương thích ngược (S12, S13, S4, S1, S3) · ghi cả hai (S13 gián tiếp, S5 không dùng) · backfill (S13, Glance) · bỏ sau (S13, S4, S1) · cái giá (chỉ B: S8, S9, S6, Wellhausen — chấp nhận) · "Khác với làng" (S1, S2, S3, S4). **Đạt có điều kiện** (bổ sung S14 vào `sources.md`, F4–F5).
- **§2.2 Link nguồn trong mô tả:** publisher-prep cần giữ **ít nhất một link hạng A** (S1 ghim `/docs/18/` hoặc S12), danh sách đầy đủ ở mô tả YouTube.
- **§2.4 Độ dài:** lệnh bible §6 → **316** ≤ 330. **Đạt**, nhưng sửa M1 sẽ lên ~328, cần chạy lại.
- **§2.5 ⚠:** đã kiểm từng mục ở bảng trên.

## Liên tục series
- ds54 → ds55: nhịp 13 của ds54 ("muốn thêm ô 'xóm' vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ"; ô "xóm" bỏ trống ở mép trang; bản 2026-11-01 ghi 'làng') nối đúng hook và nhịp 3. Hình ông Lành ngồi giữa hai dãy với một cuốn sổ khớp ds54 nhịp 6. **Mâu thuẫn tiềm tàng:** ds54 nhịp 10 dạy "đổi kiểu bỏ bớt thì bản cũ không chạy được" — ds55 phải giữ nhất quán (M1). ds54 chưa pass fact-check.
- ds39–ds41: "sổ nợ", chị Lái, nhà ông Thủ Bạ, ông Lành khớp bible. Lưu ý nhỏ: ds41 chuyển sang sổ nhật ký chỉ ghi thêm; ds55 vẫn dùng sổ nợ có ô "Tên" như bảng thường — truyện chấp nhận được, không ảnh hưởng nội dung kỹ thuật.
- ds22: hình hai mẫu phiếu, nhãn "sắp bỏ" khớp ds22 nhịp 6, 11 (xem F6).
- ds55 → ds56: teaser khớp outline hàng 55/56 và ds56 nhịp 1. ds56 chưa pass.
- Dân số: [bỏ 2026-11-03: concept xóm không dùng số dân].

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ điều này. `ALTER TABLE … ACCESS EXCLUSIVE` chỉ là chữ ở dòng nhỏ nhịp 11, không có câu SQL đầy đủ. Không có gì để chạy lại.

## Hook & tiêu đề
- Hook #1 ("Thêm một ô vào sổ nợ. Mà không được đóng chợ.") được nhịp 3 (không đóng chợ) và nhịp 4–6 (đổi từng bước) chứng minh. Tiêu đề "Đổi mẫu sổ khi chợ đang mở" khớp outline. Không hứa "đổi sổ không bao giờ gây chuyện". Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm hay PII. Tên "Hai" là tên gọi thông thường, hư cấu; không tên công ty/sản phẩm/vụ việc thật trên lời đọc hay màn hình (Stripe, GitLab, Prisma, PlanetScale chỉ ở `sources.md`).
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (không có nội dung SEC; không exploit, payload, CVE).

## Tổng kết
- Blocker: 0 · Major: 1 (M1) · Minor: 7 (F1–F7)
- **Verdict: failed.** Sửa M1 (thêm điều kiện cho bước bỏ cuối ở VO nhịp 9 và hình nhịp 9, chạy lại lệnh đếm từ) là đủ để qua; F1 nên sửa cùng lượt (một cụm từ), F2–F4 là vài chữ trên màn hình, F5 là việc của researcher, F6–F7 là ghi chú visual. Sau khi sửa, gửi lại fact-checker kiểm riêng nhịp 6, 8, 9, 10, 11 và số từ; các phần còn lại đã verified.

---

# Vòng 2 — kiểm lại script v1.1

- **Script đã kiểm:** script.vi.md (v1.1) · **Ngày:** 2026-11-01 · **Agent:** fact-checker (độc lập)
- **Kết quả:** **passed** (0 blocker · 0 major · 4 minor không chặn: N1–N4)

## Phương pháp vòng 2
Mình tự tải lại và bóc văn bản (bản lưu ngoài repo ở `/private/var/folders/xd/zgc3m4b52fsbp6cf70w3qptc0000gp/T/opencode/fc55b/`):
- **S14 (OpenStack Glance, hạng A):** có nguyên văn "we clearly identify three phases of a database migration: (1) expand, (2) migrate, and (3) contract"; "Expand migrations MUST be additive in nature … while the old services are still running"; "Data migrations MUST NOT attempt any schema changes and only move existing data between old and new columns"; "Contract migrations usually include the remaining schema changes … that couldn't be applied during expand phase due to their incompatible nature with the old services". Khớp sources.md. S14 là quy ước của một dự án cụ thể (không phải chuẩn chung); chấp nhận là A cho **tên gọi** và cho "contract = không tương thích bản cũ". S14 **không** nói thẳng "chỉ làm khi bản cũ đã hết" — vế này được S13 và S15 đỡ (xem N4).
- **S15 (Wellhausen, EuroPLoP 2018, hạng B):** có "also known as Parallel Change"; Step 4 "Stop writing into old structure … Reverting this step cannot be easily done anymore other by restoring data from a backup"; Step 5 "Once the preceding step has been rolled out to all servers … the old structure can be safely deleted"; "can now take days or weeks until they are fully rolled out"; Step 3 "Rolling back from this step could result in loosing data". Khớp.
- **S12:** có "Category: RECOMMENDED"; "should be designed to coexist … allowing both old and new versions to operate concurrently"; không có chữ "downtime" (nhãn nhịp 7 đã bỏ S12 — đúng). **S1 `/docs/18/`:** mở được, có "ACCESS EXCLUSIVE lock is acquired unless explicitly noted" và "non-volatile DEFAULT … stored in the table's metadata". Các nguồn còn lại (S4, S6, S8, S13…) đã mở ở vòng 1, nội dung không đổi.
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **329** ≤ 330. Khớp header (329). Sát trần: mọi sửa tiếp theo phải chạy lại lệnh.

## Xác minh các lỗi vòng 1
| Lỗi | Kết quả | Bằng chứng trong v1.1 |
|---|---|---|
| **M1** (major) | **Đã sửa đúng.** | Nhịp 6 VO: "Quầy cũ dùng được cho tới bước cuối" (không còn "bước nào cũng"); on-screen "bước cuối, bỏ ô cũ: chỉ khi không còn quầy cũ dùng". Nhịp 9 VO: "Các bước trước đều phải tương thích ngược… Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết"; visual ô thứ sáu đèn vàng viền đỏ, mũi tên "chương trình cũ" mờ, khớp nhịp 10 (viền đỏ) và ds54 nhịp 10. Ý chính và Takeaway có cùng điều kiện. Điều kiện đúng theo S13 ("no longer operational"), S14, S15 (step 5 sau khi step 4 ra hết server). |
| F1 | Đã sửa | "rất khó quay lại" ở nhịp 10 (VO + on-screen), Ý chính, Takeaway. Không còn "nhất" ngoài ghi chú. Nguồn: S6, S13, S15. |
| F2 | Đã sửa | Dòng nhỏ nhịp 11: "thêm cột có `DEFAULT` không-volatile: không chép lại `table`, nên nhanh"; visual: ô lệnh này vẫn đi qua thanh khoá. Khớp S1. |
| F3 | Đã sửa | Nhịp 5 có "Bước 5: ngừng ghi ô cũ"; nhịp 8 VO + on-screen có "ngừng ghi cái cũ"; `contract` bao hai ô cuối (khớp S11 và S15). |
| F4 | Đã sửa | Nhịp 7: [S4][S6][S14]. Nhịp 8: [S14][S13] cho thêm trước/backfill/bỏ sau, [S8][S10][S11][S15] cho trình tự (B); S4 không còn gắn cho backfill. |
| F5 | Đã sửa | sources.md có S14, S15; S13 ghi "historical reference only" và không gắn cho "downtime"; S1 ghim `/docs/18/`. |
| F6 | Đã sửa | Nhịp 3: "nhãn chữ SẮP BỎ (nhãn chữ, không phải con dấu)"; nhịp 13: "tấm biển". "dấu hỏi", "dấu chấm hỏi" ở nhịp 2, 10 là dấu câu, không phải "dấu" = chữ ký số → chấp nhận. VO/on-screen/visual không có "bảng" (cache), "hòm thư", "thẻ", "số hiệu", "mã tóm tắt", "tráp thư". Tiếng mõ chỉ ở nhịp 7. |
| F7 | Đã ghi | Ghi chú storyboard giữ ô "Xóm" để trống (trước: "Làng"); nhịp 4 on-screen có "để trống". |

## Chữ "phải" ở nhịp 9
**Giữ được, không cần hạ thành "nên".** (1) S13 (A, dù "historical") viết "Database updates **must** be backward compatible, so the old version of the application can still interact with the data"; S14 "MUST be additive … while the old services are still running"; S15 "requires the ability to run application instances with old code and new code in parallel". (2) S12 chỉ ở mức RECOMMENDED, nhưng đó là mức ưu tiên của một bộ hướng dẫn, không phải luận điểm kỹ thuật; nếu chợ không được đóng (nhịp 3; câu kết giới hạn "khi chợ đang mở") thì hai bản chạy chung là điều kiện cần. (3) "Phải" ở đây là điều kiện để đạt mục tiêu "không dừng hệ thống", không phải luật bắt buộc. Nếu người duyệt muốn nhẹ hơn, đổi "phải" → "nên" không đổi số từ (329) và không sai, nhưng không bắt buộc. Nhãn [S12] đúng ở mức "khuyến nghị" — đừng nâng S12 thành "bắt buộc" trong mô tả video.

## Khẳng định mới/đổi (v1.1)
| # | Khẳng định | Nhịp | Loại | Nguồn | Verdict |
|---|---|---|---|---|---|
| 23 | "Quầy cũ dùng được cho tới bước cuối." | 6 | ASSUMPTION | S13, S14, S15 | verified (xem N1) |
| 24 | "Các bước trước đều phải tương thích ngược: bản cũ và bản mới cùng chạy được. Riêng bước bỏ cuối chỉ làm khi bản cũ đã hết." | 9 | FACT | S12, S13, S14 (+S15) | verified |
| 25 | "…ngừng ghi cái cũ, bỏ cái cũ sau cùng." · `expand` bao hai ô đầu, `contract` bao hai ô cuối | 8 | FACT | S7 b3, S11 b5–6, S15 b4–5, S14 | verified |
| 26 | "rất khó quay lại" | 10 | FACT | S6, S13, S15 | verified |
| 27 | "thêm cột có `DEFAULT` không-volatile: không chép lại `table`, nên nhanh" | 11 | FACT | S1 | verified (đúng từ PG 11; xem N3) |
| 28 | `zero-downtime schema migration` [S4][S6][S14] | 7 | FACT | S4, S6, S14 | verified |

## Lỗi mới / ghi chú còn lại (minor, không chặn)
| # | Mức | Nhịp | Vấn đề | Đề xuất |
|---|---|---|---|---|
| N1 | minor | 6, 9 | "Quầy cũ / bản cũ" có hai nghĩa: bản gốc và bản liền trước ở mỗi bước. Đúng chặt: mỗi bước tương thích với bản **liền trước** (S15: step 4 chỉ sau khi step 3 ra hết server). Bản gốc chỉ ghi ô tên sẽ không đủ dùng khi quầy mới đã đọc ô mới nếu không có cơ chế đồng bộ (S13: trigger/tiến trình bất đồng bộ). VO là đơn giản hoá chấp nhận được, không thành sai vì đã có điều kiện bước cuối. | Không sửa VO. Storyboard: "quầy cũ" ở các ô sau là quầy bản liền trước. |
| N2 | minor | 5 vs 8 | Nhịp 5 on-screen ghi "Bước 1…Bước 6", trong khi nhịp 8 dặn không đánh số cố định ("6 bước") trên màn hình; nguồn không chuẩn hoá số bước (3/4/5/6/7). | Storyboard: số ở nhịp 5 là nhãn truyện, không tái dùng làm "6 bước" ở nhịp 8, 9, tiêu đề/mô tả; hoặc đổi "Bước N" thành "Trước/Rồi/Cuối". |
| N3 | minor | 11 | "Không-volatile … nhanh" đúng từ PostgreSQL 11; màn hình không nêu phiên bản; MySQL/Spanner khác (S3, S4). | Publisher-prep: mô tả ghim S1 `/docs/18/`, không `/docs/current/`; ≥ 1 link hạng A (S1 hoặc S12) theo season-2 §2.2. |
| N4 | minor | 9 (nhãn) | Vế "bỏ cuối chỉ khi bản cũ đã hết" S14 không nói thẳng; trực tiếp là S13 và S15 (step 5 sau khi step 4 ra hết server). Nhãn nhịp 9 chưa có S15. | Thêm [S15] vào nhãn nhịp 9 (đổi nhãn, không đổi số từ). |

Câu kết nhịp 12 ("bước nào cũng dùng được") giữ nguyên (nguyên văn outline): hiểu là "sau mỗi bước hệ thống vẫn chạy"; không còn mâu thuẫn với nhịp 9.

## Kiểm lại các phần khác
- **Hook & tiêu đề:** không đổi, vẫn được nhịp 3–6 chứng minh; không clickbait.
- **Bảo mật/PII/ẩn danh:** không có EXPERIENCE, không SEC; tên "Hai" hư cấu; không tên hãng/vụ việc trên màn hình. **Code:** không có.
- **Ẩn dụ (season-2 §5):** sổ = database, ô = cột (gloss nhịp 7), dãy quầy = bản cũ/mới; tiếng mõ chỉ nhịp 7; outro đúng nguyên văn, không tính vào số âm tiết.
- **Liên tục:** như vòng 1. ds54 còn `fact_check: pending` — đối chiếu lại khi ds54 xong.

## Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor: 4 (N1–N4, không chặn; N4 chỉ là đổi nhãn)
- **Verdict: passed.** M1 và F1–F7 đã sửa đúng; số từ 329 ≤ 330.


---

# Vòng 3 — kiểm lại script v1.2

- **Script đã kiểm:** script.vi.md (v1.2) · **Ngày:** 2026-11-01 · **Agent:** fact-checker (độc lập)
- **Kết quả:** **passed** (0 blocker · 0 major · 1 minor ghi chú N5, không chặn)
- **Phạm vi v1.2:** chỉ đổi on-screen/visual/nhãn nguồn/ghi chú, thêm S16; **VO không đổi**.

## Phương pháp vòng 3
- **Số từ:** chạy nguyên văn trong thư mục tập: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **329** ≤ 330. Khớp header v1.2. (Sát trần: sửa tiếp phải chạy lại.)
- **S16 (hạng A) tự mở lại:** `https://www.postgresql.org/docs/release/11.0/` → HTTP 200, "Release 11 … Release date: 2018-10-18". Overview: "the ability to avoid a table rewrite for ALTER TABLE ... ADD COLUMN with a non-null column default"; mục E.23.3.3: "Allow ALTER TABLE to add a column with a non-null default without doing a table rewrite … This is enabled when the default value is a constant." Khớp nguyên văn trích trong sources.md. Mình mở thêm trang ALTER TABLE bản **/docs/11/** ("non-volatile DEFAULT … stored in the table's metadata … In neither case is a rewrite of the table required"; "ACCESS EXCLUSIVE lock is acquired unless explicitly noted") → hành vi "không chép lại" có ở PG 11 và vẫn xin ACCESS EXCLUSIVE, khớp S1 `/docs/18/` (mình đã mở ở vòng 2). Hạng A đúng (changelog + docs chính thức).
- Mọi nguồn khác (S1–S15) đã mở ở vòng 1–2, không đổi.

## Xác minh N1–N4
| Lỗi | Kết quả | Bằng chứng trong v1.2 |
|---|---|---|
| **N1** ("quầy cũ/bản cũ" = bản liền trước) | **Đã sửa đúng.** | Nhịp 6 visual: "'Quầy cũ' ở mỗi bước là bản chương trình liền trước bước ấy (chưa biết ô mới), không phải bản gốc từ đầu."; nhịp 9 visual: "'Chương trình cũ' ở mỗi ô là bản liền trước bước đó." Khớp S15 (bước 5 chỉ sau khi bước 4 ra hết server). VO không đổi. |
| **N2** (nhãn "Bước N" vs "đừng đánh số") | **Đã sửa đúng.** | Nhịp 4–5 on-screen dùng "Trước hết / Rồi / Cuối cùng"; grep không còn "Bước N" nào; "6 bước" chỉ xuất hiện trong câu dặn *không* dùng (nhịp 8 visual, ghi chú N2). Nhịp 8 cũng ghi "số ô là hình truyện, không phải chuẩn". |
| **N3** ("PostgreSQL 11 trở lên"; ghim `/docs/18/`) | **Đã sửa đúng.** | Nhịp 11 dòng nhỏ: "không chép lại `table`, nên nhanh (PostgreSQL 11 trở lên)"; nhãn nhịp 11 thêm [S16]; sources.md S1 ghim `/docs/18/`, S16 thêm. Phát biểu đúng (xem S16 ở trên). |
| **N4** (nhãn nhịp 9 thiếu S15) | **Đã sửa đúng.** | Nhịp 9: "FACT [S12][S13][S14]; vế 'bỏ cuối chỉ khi bản cũ đã hết' [S13][S15]". S15 bước 5: "Once the preceding step has been rolled out to all servers … safely deleted" → đỡ đúng vế đó. |

## Soát lỗi mới do v1.2
- **Nhãn nguồn đổi:** nhịp 7 [S4][S6][S14] (không S12/S13: đúng); nhịp 8 [S14] + [S8][S10][S11][S15] + [S13][S14]; nhịp 9 như trên; nhịp 11 [S1][S2][S3][S4] + [S16]. Không nhãn nào trỏ sai: S12/S13 không bị gắn cho "downtime". Hạng khai báo (S14 A, S15 B, S16 A) khớp sources.md.
- **Chữ mới trên màn hình:** "PostgreSQL 11 trở lên" đúng sự thật; "Xóm" (trước: "Làng"), "Trước hết/Rồi/Cuối cùng" là chữ truyện; không số mẻ, thời gian, tên hãng. Không thêm khẳng định kỹ thuật mới ngoài S16. Dòng nhỏ vẫn không khẳng định "không khoá" (visual: ô lệnh vẫn đi qua thanh khoá).
- **Nhịp 5 on-screen** có 6 nhãn (Trước hết…Cuối cùng) = khớp 6 ô nhịp 8; tuy "dải sáu ô" ở visual nhịp 8–9 là hình truyện chứ không phải chuẩn, chữ trên màn hình không nêu "6 bước". Chấp nhận.
- **N5 (minor, ghi chú):** dòng "Lịch sử sửa v1.2" ghi "Đối chiếu ds54 nhịp 3" — thực ra hình hai dãy quầy/người chỉ lối/sổ lớn của ds54 nằm ở nhịp 4–6 (ds54 nhịp 3 là cảnh dựng lại dãy cũ). Visual nhịp 3 của ds55 và ghi chú "Đối chiếu ds54" đã nêu đúng "ds54 nhịp 4–6/nhịp 6". Chỉ là chữ trong lịch sử, không ảnh hưởng nội dung; sửa khi có dịp.

## Đối chiếu ds54, ds56 hiện tại
- **ds54 (v1.1, `fact_check: pending`):** nhịp 4 (hai dãy song song, dãy cũ vẫn dựng, người chỉ lối ở đầu chợ), nhịp 6 (ông Lành ngồi giữa hai dãy với một cuốn sổ lớn, gạch một ô → dãy cũ đọc không nổi), nhịp 10 ("đổi kiểu bỏ bớt thì bản cũ không chạy được", "thêm → thường bản cũ vẫn chạy") khớp ds55 nhịp 3, 4, 9 (ô cuối vàng viền đỏ), 10. Nhịp 13 ds54 ("Tập sau: Đổi mẫu sổ khi chợ đang mở"; ô "làng" bỏ trống) khớp hook/tiêu đề ds55. 18.000 khớp ds54 nhịp 2.
- **ds56 (v1.1, `fact_check: pending`):** nhịp 1 ("đã dựng xong ở mọi quầy. Chưa quầy nào dám mở", tấm biển "bán chịu xóm khác" phủ vải) khớp nhịp 13 ds55 (VO + "tấm biển", không vẽ công tắc).
- ds22: nhãn chữ SẮP BỎ khớp. Không phát hiện mâu thuẫn mới.

## Ẩn dụ, PII, bảo mật
- Ẩn dụ (season-2 §5): grep toàn script → "dấu" chỉ là dấu câu ("dấu hỏi", "dấu chấm hỏi"); "bảng" chỉ trong ghi chú giải thích; không "hòm thư/thẻ/số hiệu/mã tóm tắt/tráp" ngoài dòng liệt kê cấm; tiếng mõ chỉ nhịp 7; "ô = cột" gloss ở nhịp 7. **Đạt.**
- PII/ẩn danh: không EXPERIENCE; "Hai" hư cấu; không tên hãng/sự cố trên màn hình. Bảo mật: không có nội dung SEC, không code, không CVE. **Đạt / không áp dụng.**
- Hook & tiêu đề: không đổi, vẫn được nhịp 3–6 chứng minh; không clickbait.

## Tổng kết vòng 3
- Blocker: 0 · Major: 0 · Minor: 1 (N5, ghi chú)
- **Verdict: passed.** N1–N4 sửa đúng; S16 xác minh; số từ 329 ≤ 330. Việc còn lại cho publisher-prep: mô tả ghim S1 `/docs/18/` (không `/docs/current/`), ≥ 1 link hạng A (S1/S12/S16); ds54/ds56 vẫn `pending`, đối chiếu lại khi hai tập đó kiểm xong.


---

# Vòng 4 — script v1.3 (concept xóm), kiểm 2026-11-11

- **Script đã kiểm:** script.vi.md v1.3 (commit 6c04054, 2026-11-03)
- **Người/agent kiểm:** fact-checker (độc lập, phiên riêng, không sửa script)
- **Kết quả:** **passed** (0 blocker · 0 major · 5 minor: H1–H5)

## Phương pháp vòng 4
Đã đọc: CLAUDE.md, docs/07, bible, season-2 (§1 quyền quyết định, §3 xóm, §5 ẩn dụ), outline-s2 hàng 54–56 (kể cả ⚠ "số bước khác nhau theo nguồn"), brief, sources, notes, research/code/README.md, script v1.3, fact-check cũ, script ds22, ds29, ds39–41, ds54, ds56, cast.md, mẫu ds53 vòng 3.

**Phần thay đổi so với bản đã kiểm (diff `git diff ab85508 6c04054`):** VO đổi ở nhịp 2 (bỏ "Thị trấn… mười tám nghìn người", còn "Trong làng có mấy người cùng tên Hai…"), nhịp 3 ("tên và làng" thành "tên và xóm"), nhịp 4 ("ô làng" thành "ô xóm"), nhịp 13 ("làng khác" thành "xóm khác"). **Ngoài VO còn đổi chữ ở cột on-screen/visual của nhịp 2, 3, 4, 5 ("ô Làng" thành "ô Xóm"), 12 ("Tên và Làng" thành "Tên và Xóm"), 13.** Nhịp 1, 6–11 không đổi một chữ. Header script chỉ liệt kê nhịp 2, 3, 4, 13 (xem H1).

**Nguồn tải lại 2026-11-11 vào `/tmp/fc55d/` (ngoài repo), bóc thẻ HTML, tìm chuỗi nguyên văn:**

| Nguồn | Trạng thái URL | Kết quả |
|---|---|---|
| S1 `/docs/18/sql-altertable.html` | 200, không chuyển hướng; trang ghi "Documentation: 18" (banner PG 19 RC 1) | Có: "An ACCESS EXCLUSIVE lock is acquired unless explicitly noted", "non-volatile DEFAULT", "stored in the table's metadata", "very fast", "entire table and its indexes to be rewritten". |
| S2 `/docs/18/explicit-locking.html` (và `/docs/current/`) | 200 (lần tải đầu timeout, tải lại ổn); hai URL cùng nội dung | Có "only transaction accessing the table in any way", "Many forms of ALTER INDEX and ALTER TABLE also acquire a lock at this level". |
| S3 MySQL 8.4 Online DDL | **403 với curl** (chặn bot); bản Wayback đọc được | Có "Changing the column data type is only supported with ALGORITHM=COPY", "INSTANT is the default algorithm in MySQL 8.4". Xem H5. |
| S4 Spanner | 200 (domain `docs.cloud.google.com`) | Có "schema updates with no downtime", "cannot be NOT NULL", "almost immediately begins rejecting writes". |
| S5 Oracle EBR | 200 | tải được (không dùng trực tiếp trong VO). |
| S6 GitLab | 200 | Có "can't be rolled back easily", "destructive operation", "set of steps to get the same end result without downtime". |
| S7 Stripe | 200 | tải được (không gắn nhãn nào ở bản v1.3). |
| S8 Fowler ParallelChange | **200, nội dung còn** (khác S8 của ds53) | Có "expand and contract", "expand, migrate, and contract", "worse state than you started", "supplier has to support two different versions". |
| S9 Fowler evodb | 200 | Có "It does add complexity", "transition phase". |
| S10 Prisma | 200 | Có bước ghi cả hai ("continue to write to both data structures") trước bước backfill ("backfilling default values"); "John Smith"/"Juan Carlos Ferdinand Garcia". |
| S11 PlanetScale | 200 | Có "write to both the old and new schema" và "ready to stop writing data to the old schema" (trước Step 6 contract). |
| S12 AWS DL.ADS.5 | 200 | Có "Category: RECOMMENDED", "operate concurrently", "backwards compatibility". |
| S13 AWS whitepaper | 200 | Có "must be backward compatible", "deletive", "no longer operational", "triggers or asynchronous processes", "historical reference". |
| S14 OpenStack Glance (`/latest/`) | 200 | Có "expand, (2) migrate, and (3) contract", "Expand migrations MUST be additive", "incompatible nature", "Zero-Downtime". |
| S15 Wellhausen | 200 | Có "Parallel Change", "days or weeks", "cannot be easily done anymore other by restoring data from a backup", "old code and new code in parallel". |
| S16 PG 11 release notes | 200 | Có "avoid a table rewrite for ALTER TABLE ... ADD COLUMN with a non-null column default". |

Không khẳng định kỹ thuật nào trong lời đọc mất nguồn so với vòng 2–3. **Không có URL hỏng/chuyển hướng mất nội dung** (S3 chỉ 403 do chặn curl, đọc được qua Wayback).

## 1. Độ dài (tự đo)
- Lệnh bible §6 nguyên văn trong thư mục tập (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`, locale mặc định en_US.UTF-8): **319** = header ✓ ≤ 330 ✓ (dư 11).
- Lưu ý đo: `LC_ALL=C` ra **309**, và đếm token cách nhau bởi khoảng trắng bằng Python cũng ra **309**. Lệnh `wc -w` mặc định của macOS đếm dư một số từ có dấu (ví dụ "vào" bị đếm 2, nên nhịp 1 ra 12 thay vì 11). Header ghi đúng 319 theo lệnh quy định; số âm tiết thật là 309. Cả hai đều dưới trần 330. Xem H2.
- Số từ thật theo nhịp (Python, 1 → 13): 11 · 16 · 29 · 25 · 29 · 21 · 24 · 35 · 27 · 32 · 25 · 16 · 19 = 309. Tốc độ theo cột thời điểm: nhịp 9 = 27 từ/5s = **324/phút** (cao nhất, các nhịp khác 158–250/phút; nhịp 4 = 250, nhịp 8 = 233, nhịp 10 = 240; nhịp 2 = 160, nhịp 6 = 158 thì thưa). Cả tập 309/85s ≈ 218/phút. Xem H3.

## 2. Kiểm các nhịp đã đổi

| Nhịp | Nội dung v1.3 | Loại | Kết quả |
|---|---|---|---|
| 2 | "Trong làng có mấy người cùng tên Hai, mà sổ nợ chỉ có một ô tên." Cartouche "Làng Đình Sinh"; hình xóm Chợ ở giữa, bốn xóm Gốm, Chè, Chài, Lụa | ASSUMPTION | Đúng season-2 §1, §3 (một làng, năm xóm; không "thị trấn", không số dân). Không còn "18.000 người" (grep: không có số dân nào). Nhà ông Thủ Bạ + sổ nợ khớp ds41 nhịp 2. "Hai" là tên truyện (xem ghi chú trùng tên bà Hai trong script). OK. |
| 3 | "Phải tách thành hai ô: tên và xóm. Đóng chợ để chép lại sổ thì không được: quầy cũ, quầy mới vẫn cùng đọc, cùng ghi một cuốn sổ." | ASSUMPTION | Khớp outline hàng 55 cột "Chuyện làng". Khớp ds54 nhịp 4–6 (hai dãy song song, dãy cũ vẫn dựng, người chỉ lối ở đầu chợ, ông Lành giữa hai dãy với một cuốn sổ). "Quầy cũ, quầy mới" = bản chương trình cũ/mới, đúng quy ước ds54. Không nêu số bước. OK. |
| 4 | "Cụ Bá bảo: đổi từng bước. Trước hết thêm ô "xóm" bên cạnh, để trống. Ô tên giữ nguyên, quầy cũ chẳng hay biết gì." | ASSUMPTION + FACT (thêm trước, additive: S14, S13) | "Cụ Bá bảo" không trái quy tắc quyền quyết định (cụ Bá là người quyết việc chung; không trưởng xóm nào phủ quyết). Phần kỹ thuật không đổi so với v1.2 (thêm cấu trúc mới trước, bản cũ vẫn chạy: S14 "MUST be additive", S13). OK. |
| 5 | VO không đổi; chỉ "Làng" thành "Xóm" ở visual | ASSUMPTION | VO liệt kê 4 bước + "cuối cùng bỏ ô cũ", on-screen 6 nhãn "Trước hết/Rồi/Cuối cùng" (không đánh số, không "N bước"). Khớp ⚠ outline: không ngụ ý số bước cố định. OK. |
| 12 | VO không đổi (nguyên văn cột "Câu kết" outline hàng 55); visual "Tên" và "Xóm" | OPINION (câu kết) | Đúng kỹ thuật, có điều kiện "khi chợ đang mở". OK. |
| 13 | "Nhưng rồi… cách bán chịu cho xóm khác đã dựng xong ở mọi quầy, mà chưa ai dám mở." | ASSUMPTION | Khớp cột "Mầm tập sau" hàng 55 và ds56 nhịp 1 ("Cách bán chịu cho xóm khác đã dựng xong ở mọi quầy. Chưa quầy nào dám mở."; hình biển phủ vải, ds56 ghi rõ khớp hình ds55). Tên tập sau đúng hàng 56. Không vẽ công tắc, không lộ feature flag. OK. |
| 1, 6–11 | không đổi | — | Mở lại nguồn (bảng trên) và đối chiếu từng chuỗi: không phát sinh lỗi mới. |

## 3. Kiểm lại mọi khẳng định kỹ thuật (đối chiếu nguồn vừa tải)

| # | Nhịp | Khẳng định | Nguồn đã mở | Verdict |
|---|---|---|---|---|
| 1 | 3–4 | Thêm cấu trúc mới trước, bản cũ vẫn chạy, không cần đóng hệ thống | S14 ("MUST be additive"), S13, S12 | Đúng |
| 2 | 5, 8 | Trình tự thêm mới, ghi cả hai, backfill, chuyển đọc, ngừng ghi cũ, bỏ cũ; VO nói "thường làm kiểu…" | S10 (ghi cả hai rồi backfill), S11 (ghi cả hai, chuyển đọc, rồi mới "stop writing" và contract), S15 (5 bước), S14 (3 pha), S8 (3 pha) | Đúng. Không có câu "gồm N bước"; on-screen dặn không đánh số. Đáp ứng ⚠ outline hàng 55 (số bước 3/4/5/6/7 khác nhau; chi tiết trình tự chỉ nguồn B; tên expand/contract có A là S14) |
| 3 | 7 | "Zero-downtime schema migration" = đổi cấu trúc dữ liệu mà không dừng hệ thống | S14 (tiêu đề "Zero-Downtime Upgrades"), S4 ("schema updates with no downtime"), S6 | Đúng (diễn đạt lại, không nói "không bao giờ khoá") |
| 4 | 8 | Tên expand/contract, còn gọi parallel change | S14, S8, S15 | Đúng |
| 5 | 9 | Các bước trước tương thích ngược, bỏ cuối chỉ khi bản cũ đã hết | S12 (RECOMMENDED; "operate concurrently"), S13 ("must be backward compatible"; "no longer operational"), S14 ("incompatible nature") | Đúng. "Phải" chấp nhận được trong ngữ cảnh mẫu này (S13 "must"; S12 mức khuyến nghị); giữ ý kiến vòng 2 |
| 6 | 10 | Bỏ dở bước cuối có thể tệ hơn lúc đầu | S8 "worse state than you started" | Đúng |
| 7 | 10 | Bỏ cấu trúc cũ rất khó quay lại | S6 "can't be rolled back easily", S15 "cannot be easily done anymore" | Đúng (không tuyệt đối) |
| 8 | 10 | Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc | S8, S9 ("add complexity"), S15 ("days or weeks"), S6 | Đúng (hạng B; không phải số liệu) |
| 9 | 11 | Sổ thật có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng; tuỳ lệnh, tuỳ hệ thống | S1 ("ACCESS EXCLUSIVE… unless explicitly noted"; "entire table and its indexes to be rewritten"), S2, S3 (COPY vs INSTANT), S4 | Đúng; VO không nói "mọi lệnh" |
| 10 | 11 (dòng nhỏ) | ADD COLUMN có DEFAULT không-volatile không chép lại table, nhanh, từ PG 11 | S1, S16 | Đúng. Visual không vẽ ô lệnh này né khoá (đúng: vẫn xin khoá, chỉ không chép lại) |
| 11 | 12 | Câu kết | outline hàng 55 nguyên văn | Đúng, có điều kiện |

**⚠ outline hàng 55:** (a) số bước khác nhau theo nguồn: VO và on-screen không nêu "N bước", không gọi là chuẩn; nhịp 5, 8 dùng "Trước hết/Rồi/Cuối cùng", "thường làm kiểu". Đạt. (b) Chi tiết trình tự chỉ có nguồn B (S10, S11, S15): nhãn nhịp 8 ghi rõ hạng B; A chỉ cho thêm trước, backfill (S13, S14), bỏ sau. Đạt.
**Code trên màn hình:** không có. `research/code/` chỉ có README xác nhận (không có script để chạy lại); grep trong script: không có khối code, chỉ `ALTER TABLE`/`ACCESS EXCLUSIVE` là chữ nhỏ, không có câu SQL đầy đủ. Đạt (mục 2 nhiệm vụ: không áp dụng).

## 4. Quy ước, nhất quán, PII, bảo mật
- Quét VO + on-screen (cột 4, 5): không có "dấu" (con dấu), "bảng", "số hiệu", "thị trấn", "vùng", "làng khác/làng bên", "nghìn", "%", "hòm thư", "thẻ", "tráp", "mã tóm tắt". "Làng Đình Sinh" ở cartouche nhịp 2 đúng (Đình Sinh là một làng, có năm xóm). "Khác với làng" ở nhịp 11 đúng chủ đích (làng đối với hệ thống). Dấu hỏi nhỏ ở visual nhịp 2 là dấu câu, không phải con dấu.
- "Dấu" chỉ cho chữ ký: ds22 mùa 1 từng đóng dấu "sắp bỏ" lên mẫu cũ; ds55 nhịp 3 dùng nhãn chữ SẮP BỎ và ghi rõ không phải con dấu. Hợp quy tắc mùa 2, không mâu thuẫn hình ds22 (hai mẫu phiếu cạnh nhau, nhận cả hai ít lâu).
- Cast: ông Lành (thủ bạ), cụ Bá, bà Hai, chị Lái đều có trong `cast.md`. Không có Dừa/Mít cùng khung chị Lái, không trưởng xóm nào có lời thoại. Người đưa tin ở nhịp 13 không gán màu khăn cụ thể.
- Không có EXPERIENCE, PII, tên công ty/hãng/sự cố thật, tên công cụ migration, nội dung bảo mật. Tên PostgreSQL chỉ ở dòng nhỏ nhịp 11 (tên sản phẩm kỹ thuật, có nguồn A, không phải khách hàng). Không con số thời gian/mẻ.
- Tiếng mõ chỉ ở nhịp 7, câu dẫn "Trong hệ thống" ✓, "Khác với làng ở chỗ" ✓, 8 nhịp bible §6 ✓ (13 nhịp theo bảng, cấu trúc không đổi so với v1.2).

## 5. Liên tục series
- **Từ ds54:** ds54 nhịp 13 VO "Muốn thêm ô 'xóm' vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ", tên tập sau "Đổi mẫu sổ khi chợ đang mở" (khớp tên tập ds55 và ô "xóm" để trống ở mép trang). ds55 nhịp 1 (ông Lành, bút lông, ô mới kẻ trống bên cạnh ô "tên", chợ vẫn đông) nối đúng. ds54 nhịp 6, 10 (đổi kiểu bỏ ô thì dãy cũ đọc không nổi) khớp nhịp 6, 9, 10 ds55 (bước bỏ cuối chỉ khi bản cũ hết; viền đỏ). ds54 status `fact_check: passed`.
- **Sang ds56:** nhịp 13 khớp ds56 nhịp 1 (mọi quầy có biển "bán chịu xóm khác" phủ vải, chưa ai vén), ds56 ghi đã đối chiếu ds55; ds56 `fact_check: passed`. Tên "Công tắc ở quầy bà Hai" đúng.
- **ds22:** mẫu phiếu, hai mẫu cạnh nhau, nhãn "sắp bỏ" (xem mục 4). **ds29:** thầy Phúc bắt mạch không xuất hiện trong ds55 (script không dùng), không cần đối chiếu. **ds39–41:** sổ nợ, ông Thủ Bạ, chị Lái khớp.
- **Dân số:** không còn ở VO, on-screen, brief; chỉ còn trong dòng lịch sử v1.3 và các vòng cũ của fact-check.

## 6. Lỗi mới / còn mở (đều minor)

| # | Mức độ | Vị trí | Vấn đề | Đề xuất sửa (scriptwriter/researcher quyết) |
|---|---|---|---|---|
| H1 | minor | Header "Lịch sử sửa v1.2 → v1.3" | Ghi chỉ đổi nhịp 2, 3, 4, 13. Diff thật còn đổi cột on-screen/visual của nhịp 5 (ô "Xóm") và 12 (ô "Tên"/"Xóm"). Phần kỹ thuật đúng; chỉ ghi chép chưa đủ, ảnh hưởng storyboard (nhịp 5, 12 cũng phải đổi chữ "Làng" thành "Xóm"). | Thêm nhịp 5, 12 vào dòng lịch sử. VO cần thu lại chỉ nhịp 2, 3, 4, 13 (nhịp 5 và 12 không đổi VO). |
| H2 | minor | Header dòng "Số âm tiết" và "Ước lượng" | (a) "chạy trong thư mục tập 2026-11-01 trên v1.3": ngày sai (v1.3 là 2026-11-03). (b) "~90s ở 220/phút, ~79s ở 250/phút" là số của v1.2 (329); với 319: ≈ 87s và ≈ 77s. (c) Số 319 đúng theo lệnh bible nhưng lệnh `wc -w` macOS đếm dư; số từ thật là 309 (ghi để QA không nhầm khi bấm giờ). | Đổi ngày, cập nhật ước lượng, thêm ghi chú "lệnh bible = 319; token thật = 309". |
| H3 | minor | Cột thời điểm nhịp 9 (và 2, 6) | Nhịp 9 có 27 từ trong 5s (55–60s) = 324/phút, nhanh hơn hẳn mức 220/phút của giọng Thanh Bình (các nhịp khác ≤ 250); đây là nhịp dồn nhất của tập (và là nhịp có điều kiện quan trọng "riêng bước bỏ cuối"). Nhịp 2 (160/phút) và 6 (158/phút) thì thưa. Không sai sự thật, chỉ là nguy cơ đọc vội làm mất vế điều kiện khi thu lại VO. | Chia lại cột thời điểm: kéo nhịp 9 thành khoảng 55–62s, rút 1–2s từ nhịp 2 hoặc 6; hoặc QA nghe nhịp 9 khi thu lại. Quyết định: người quyết. |
| H4 | minor | Mục "Lưu ý ngoài tập này" của script | Gạch (1) nói ds54 chưa có script: đã lỗi thời (ds54 v1.2 có và đã passed; vòng 4 đã đối chiếu, khớp). Gạch (2) mốc dân số: đã xong. Gạch (3) về cột nguồn outline hàng 55: outline hiện đã ghi đúng A cho khoá/tương thích/Glance, B cho trình tự. | Xoá hoặc ghi "đã đối chiếu 2026-11-11" cho ba gạch. |
| H5 | minor | `research/sources.md` S3 | URL S3 (dev.mysql.com) trả 403 cho curl/bot; nội dung đọc được qua Wayback, không phải link hỏng với người dùng trình duyệt. Chưa ghi chú. Khác ds53/S8 (URL đã chuyển hướng mất nội dung); S8 của ds55 (Fowler ParallelChange) vẫn đủ nội dung. | Ghi chú S3 "403 với curl, mở bằng trình duyệt/Wayback". Link hạng A tối thiểu cho caption: S1 `/docs/18/` hoặc S12 (đã 200). Publisher-prep không phụ thuộc S3. |

Mở từ vòng 2 (N1) vẫn như cũ, đã chấp nhận: "quầy cũ" ở nhịp 6 ("dùng được cho tới bước cuối") là bản liền trước từng bước, đã ghi ở visual nhịp 6, 9. Không có thay đổi, không tính lỗi mới.

## 7. Tổng kết vòng 4
- Blocker: 0 · Major: 0 · Minor: 5 (H1–H5). Vòng 1 (F1–F7), vòng 2 (N1–N4), vòng 3 (N5) vẫn đóng.
- **Verdict vòng 4: passed.** Các nhịp đã đổi (2, 3, 4, 13 VO; 5, 12 visual) đúng concept xóm và quy tắc quyền quyết định; không mốc dân số, không từ cấm; phần kỹ thuật không đổi và khớp nguồn mở lại 2026-11-11; nối đúng ds54 và ds56; đạt ⚠ "số bước khác nhau theo nguồn". VO = 319 ≤ 330 theo lệnh bible §6 (thật 309). `gates.fact_check: passed`.
- **Việc còn lại cho con người:** thu lại VO nhịp 2, 3, 4, 13 (nên thu lại cả tập để giọng đồng đều), quyết cách chia lại thời điểm nhịp 9 (H3); storyboard đổi chữ "Xóm" ở nhịp 2–5, 12, 13.
