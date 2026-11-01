# Notes — 2026-055-ds55-doi-mau-so-khi-cho-dang-mo

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S13). Mọi nguồn đã mở và đọc nguyên văn. Không viết script ở đây.
> **Tình trạng nguồn A cho "expand/contract" (cập nhật 2026-11-01 sau fact-check v1):** tên gọi có A là S14 (OpenStack Glance contributor docs, đã mở và đọc: "expand, migrate, contract"); B: S8, S10, S11, S15. Hạng A khác (S12, S13, S4, S5) xác nhận **nội dung** (thêm trước/bỏ sau, tương thích ngược, bản cũ + mới cùng chạy). Fact-checker đã quyết giữ tên (phương án a). Lưu ý S4 chỉ là backfill nội bộ của DDL, không phải ứng dụng chép dữ liệu.
> Phụ thuộc tập kề: ds54 (blue-green: hai dãy quầy dùng chung một cuốn sổ — ds54 chưa có script/research khi viết file này), ds22 (mẫu phiếu / backward compatibility), ds39–ds41 (sổ nợ chị Lái). Phần nhắc lại bằng hình, đối chiếu từ outline và script ds22, ds41.

## 1. Tóm tắt dễ hiểu

- **Bài toán.** Muốn đổi cấu trúc dữ liệu (ở đây: tách một cột "tên" thành "tên" + "làng") khi hệ thống **đang chạy** và nhiều bản chương trình (cũ, mới) cùng đọc/ghi cùng một cơ sở dữ liệu. Dừng hệ thống để làm một lần là cách đơn giản nhất và vẫn hợp lý trong nhiều tình huống [S9]; nhưng với hệ thống không được dừng thì phải làm khác: "Spanner lets you make schema updates with no downtime" [S4]; "we need to use a set of steps to get the same end result without downtime" [S6].
- **Cách làm: đổi từng bước, bước nào cũng tương thích với cả bản cũ lẫn bản mới.** Nguyên tắc chung (hạng A): thay đổi cấu trúc dữ liệu nên được thiết kế để "coexist with previous data structures, allowing both old and new versions to operate concurrently" [S12]; nên tách thay đổi cấu trúc khỏi thay đổi mã, và làm hoặc **thêm trước** ("Database updates must be backward compatible, so the old version of the application can still interact with the data") hoặc **bỏ sau** ("Code changes in the new version of the application must be backward compatible with the old schema") [S13].
- **Thêm trước (additive).** Thêm cột/bảng mới mà không đụng cái cũ: "Schema modifications in the first approach are often additive. You can add fields to tables, new entities, and relationships." [S13]. Cột mới phải **không làm hỏng bản cũ**: để NULL được và/hoặc có giá trị mặc định [S10, S11, S9]; và chương trình cũ phải chịu được cột lạ: "your code should ignore fields it can’t map" [S13]. Spanner cũng không cho thêm cột mới kiểu NOT NULL ("New non-key columns cannot be NOT NULL") [S4].
- **Ghi cả hai nơi, rồi chép dần dữ liệu cũ (backfill).** Quy trình mô tả nhiều nơi (hạng B): sau khi cột mới có mặt, bản chương trình mở rộng **ghi vào cả cột cũ lẫn cột mới** [S10 bước 2; S11 bước 2; S7 bước "dual writing"]; rồi **chép dữ liệu đã có sang** cột mới (backfill) [S10 bước 3; S11 bước 3; S7: "We’ll then backfill missing data to the new store so the two stores hold identical information"]. Có thể chép nhiều tập, chia mẻ, chạy nền để không dồn tải lên hệ thống đang phục vụ: "consider spreading it over an extended period using background jobs" [S11]; "Background migrations spread the work / load over a longer time period, without slowing down deployments" [S6]. Hạng A: Spanner chạy backfill/validate nền "at a lower priority than production traffic" [S4]; Oracle có cơ chế riêng giữ hai biểu diễn đồng bộ trong lúc bản cũ vẫn chạy (crossedition triggers, tạm thời) [S5].
- **Chuyển đọc sang cấu trúc mới, rồi mới bỏ cái cũ.** Sau backfill: chuyển chương trình sang **đọc** cột mới [S10 bước 5; S11 bước 4; S7 bước 2], ngừng ghi cột cũ [S10 bước 6; S11 bước 5; S7 bước 3], rồi **xoá cột cũ** [S10 bước 7; S11 bước 6; S7 bước 4; S8 "contract"]. Hạng A cho phía "bỏ sau": "Schema modifications in the second approach are often deletive. … After this removal, the earlier application version is no longer operational." [S13]; và việc bỏ cột là thao tác nguy hiểm nhất: "dropping a column is a destructive operation that can’t be rolled back easily" [S6].
- **Ngừng ghi cái cũ rồi mới bỏ.** Chuỗi đầy đủ có bước "ngừng ghi vào cấu trúc cũ" giữa "chuyển đọc" và "xoá" [S7 b3; S10 b6; S11 b5; S15 b4]. Từ bước ngừng ghi, quay lại không dễ: "Reverting this step cannot be easily done anymore other by restoring data from a backup" [S15]; bỏ cột "can’t be rolled back easily" [S6]. Bước xoá chỉ làm khi mọi server đã nhận bước trước [S15 b5]; sau khi xoá, bản chương trình cũ "no longer operational" [S13]. → **bước cuối không còn tương thích với bản cũ**: contract = thay đổi "incompatible … with the old services" [S14].
- **Tên gọi: expand / contract (còn gọi parallel change).** Có A: "we clearly identify three phases of a database migration: (1) expand, (2) migrate, and (3) contract" [S14]. "Parallel change, also known as expand and contract, is a pattern … by breaking the change into three distinct phases: expand, migrate, and contract." [S8]. Trong cơ sở dữ liệu: "Most database refactorings follow the parallel change pattern, where the migrate phase is the transition period between the original and the new schema" [S8]; "A transition phase is a period of time when the database supports both the old access pattern and the new ones simultaneously" [S9]. Số bước **không** chuẩn hoá (S8, S14: 3 pha; S15: 5 bước; S10: 7 bước; S11: 6 bước; S7: 4 bước).
- **Cái giá.** (1) Nhiều bước, kéo dài (có thể qua nhiều bản phát hành) [S6]; (2) bên cung cấp phải hỗ trợ hai phiên bản cùng lúc, người dùng có thể lẫn lộn mới/cũ [S8]; (3) "If the contract phase is not executed you might end up in a worse state than you started, therefore you need discipline to finish the transition successfully" [S8]; (4) phức tạp: "It does add complexity, so it’s important that it gets removed once downstream systems have had time to migrate" [S9]; (5) sau khi **chuyển đọc** sang cấu trúc mới, quay lại có thể mất dữ liệu chỉ có ở cấu trúc mới [S10 bước 5]; (6) chép dữ liệu có thể không tự động đúng: tách "tên" thành họ/tên không rõ ranh giới ("John Smith" dễ, "Juan Carlos Ferdinand Garcia" thì không chắc) [S10 bước 3].
- **Vì sao phải nghĩ tới khoá (cho nhịp "Khác với làng").** Lệnh đổi cấu trúc trong cơ sở dữ liệu thật **tuỳ lệnh, tuỳ hệ thống**: PostgreSQL — "An ACCESS EXCLUSIVE lock is acquired unless explicitly noted" [S1]; khoá này "guarantees that the holder is the only transaction accessing the table in any way" và chỉ nó mới chặn cả SELECT thường [S2]; đổi kiểu cột "will normally cause the entire table and its indexes to be rewritten" [S1]; thêm cột với DEFAULT không-volatile lại **rất nhanh** (chỉ ghi metadata, không chép lại bảng; từ PostgreSQL 11 theo release notes 11.0) nhưng vẫn xin ACCESS EXCLUSIVE [S1]. MySQL 8.4 — thêm/bỏ cột mặc định INSTANT [S3] nhưng đổi kiểu cột phải COPY (chép lại bảng, không cho DML đồng thời) [S3]. Spanner — "schema updates with no downtime"; thêm NOT NULL thì "almost immediately begins rejecting writes for new requests that use NULL" [S4].

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Đổi cấu trúc dữ liệu khi hệ thống đang chạy phải làm theo nhiều bước nhỏ, mỗi bước tương thích với cả bản cũ lẫn bản mới | **verified** (A) | S12, S13; S4, S6 | S12: "continue to operate as expected … both old and new versions to operate concurrently". Không nói "luôn luôn" — S9: dừng hệ thống vẫn là lựa chọn đơn giản. |
| 2 | Trình tự expand → migrate/backfill → contract: thêm trước, ghi cả hai, chép dần, chuyển đọc, bỏ sau | **partially** (A cho mảnh, B cho tên và trình tự đầy đủ) | A: S13, S4, S5, S12; B: S8, S10, S11, S7, S6 | Tên expand/migrate/contract có A (S14) + B (S8, S15, S10, S11). Chuỗi đầy đủ (kể cả "ngừng ghi cái cũ") chủ yếu B. Số bước không chuẩn. |
| 3 | Backfill: chép dữ liệu cũ sang cấu trúc mới, chia mẻ/chạy nền | **partially** (A cho "validate/backfill chạy nền", B cho quy trình) | A: S4; B: S10, S11, S7, S6 | Không có con số mẻ/thời gian. Không khái quát cho mọi hệ. |
| 4 | Ghi cả hai (dual write) trong lúc chuyển | **verified** (B) + A gián tiếp | B: S10, S11, S7; A: S5, S13 | S13 chỉ nói "triggers or asynchronous processes" cho hướng thêm trước; S5 là cơ chế riêng của Oracle. Không nói "dual write là cách duy nhất". |
| 5 | Cái giá: nhiều bước, kéo dài, giữ hai cấu trúc; quên bước cuối thì có thể tệ hơn; chuyển đọc rồi quay lại có thể mất dữ liệu | **verified** (B) | S8, S9, S6, S10 | Nguồn hạng A không nói thẳng chữ "tốn công"; chỉ B. Rollback: chỉ nói "có thể" (S10: "danger of losing data"), không nói "không bao giờ quay lại được". |
| 6 | Khác với làng: lệnh đổi cấu trúc có thể khoá/chép lại cả bảng; tuỳ lệnh, tuỳ hệ thống | **verified** (A) | S1, S2, S3, S4 | Không khẳng định "ALTER TABLE luôn khoá lâu" (S1: ADD COLUMN DEFAULT thường nhanh). |

Không khẳng định nào **unsupported**; khẳng định 2 và 3 chỉ **partially** vì tên/trình tự đầy đủ ở hạng B.

## 3. Bước trong truyện → kỹ thuật (đối chiếu outline hàng 55)

| Bước trong truyện (outline) | Kỹ thuật | Giai đoạn | Nguồn A | Nguồn B |
|---|---|---|---|---|
| Thêm ô "làng" cạnh ô "tên", để trống | thêm cột mới, nullable/default; không đụng cột cũ | expand | S13, S4, S1, S3 | S10 b1, S11 b1, S9 |
| Quầy mới ghi cả hai ô; quầy cũ vẫn ghi như cũ | bản mới ghi cả cột cũ và mới (dual write); bản cũ bỏ qua cột lạ | expand (code) | S13 ("ignore fields it can’t map"), S5 (đồng bộ hai biểu diễn) | S10 b2, S11 b2, S7 |
| Chép dần dòng cũ sang | backfill, chia mẻ | migrate | S4 (backfill nền) | S10 b3, S11 b3, S6, S7 |
| Chuyển mọi người sang đọc ô mới | đổi đường đọc sang cột mới | migrate | S12 (cả hai phiên bản cùng chạy) | S10 b5, S11 b4, S7 |
| Bỏ ô cũ cuối cùng | ngừng ghi cột cũ, rồi DROP COLUMN | contract | S13 ("deletive"), S4, S1 | S10 b6–7, S11 b5–6, S8, S6 |
| "Bước nào cũng phải dùng được cho cả quầy cũ lẫn quầy mới" | tương thích ngược từng bước | cả quy trình | S12, S13 | S9 |

Quy ước ẩn dụ: "sổ" = cơ sở dữ liệu (bible §4); **"ô" = cột** (chi tiết truyện, không có trong bảng ẩn dụ — script nên gloss lần đầu); "quầy cũ / quầy mới" = bản chương trình cũ/mới (nối ds54: hai dãy quầy); "mẫu phiếu" ở ds22 = API contract (nhắc bằng hình, không giảng lại). Không dùng "số hiệu" (idempotency key) cho "mã bước"; không dùng "bảng" (cache) cho bảng dữ liệu; không dùng "dấu" cho chuyện khác chữ ký số.

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1 (khuyến nghị, đúng gợi ý của outline): thêm một ô vào sổ giấy không chặn ai; trong cơ sở dữ liệu thật, có lệnh đổi cấu trúc phải khoá cả bảng hoặc chép lại cả bảng — tuỳ lệnh, tuỳ hệ thống.** Gợi ý lời: "Khác với làng ở chỗ: sổ thật có lệnh đổi cấu trúc phải khoá hoặc chép lại cả bảng. Tuỳ lệnh, tuỳ hệ thống." Nguồn: S1 ("An ACCESS EXCLUSIVE lock is acquired unless explicitly noted"; "normally cause the entire table and its indexes to be rewritten"), S2 (ACCESS EXCLUSIVE chặn mọi truy cập), S3 ("Changing the column data type is only supported with ALGORITHM=COPY"), S4 (thêm NOT NULL → từ chối ghi NULL ngay). Lợi: chữa đúng hình "sổ giấy muốn thêm ô thì cứ vẽ" gây hiểu sai "thêm cột luôn không ảnh hưởng ai". Lưu ý: không nói "mọi lệnh đều khoá"; vì S1 (ADD COLUMN DEFAULT không-volatile rất nhanh), S3 (INSTANT), S4 ("no downtime") cho thấy nhiều lệnh nhanh hoặc không chặn.
- **K2 (dự phòng): người đọc dòng "Hai Gốm" hiểu ngay; máy chép theo luật cứng thì không biết "Hai Gốm" là tên hay là tên + làng.** Nguồn: S10 bước 3 ("Juan Carlos Ferdinand Garcia"). Lợi: chỉ rõ backfill không phải sao chép máy móc. Hạn chế: S10 là hạng B.
- **K3 (dự phòng): sổ giấy chỉ có một người đọc ghi cùng lúc ở một chỗ; cơ sở dữ liệu thật có nhiều quầy cùng ghi trong lúc ta chép, nên dữ liệu mới vẫn chảy vào cột cũ khi backfill.** Nguồn: S7 (dual writing trước, rồi backfill), S10 (thứ tự bước 2/3 tuỳ ý), S5 (hot rollover cần đồng bộ hai chiều). Hạn chế: dài, dễ rối.

Bible yêu cầu **một** câu (3–5 giây). K1 có nguồn hạng A đầy đủ và đúng gợi ý của outline.

## 5. Đề xuất sửa brief / outline

1. **[major] Outline hàng 55 "Nguồn hạng A dự kiến" nay có kết quả:** PostgreSQL ALTER TABLE (S1, S2) dùng cho nhịp "Khác với làng" (khoá/viết lại bảng), **không** dùng để chứng minh trình tự expand/contract; trình tự đó A chỉ phủ từng mảnh (S12, S13, S4, S5). Đề xuất: cột nguồn ghi rõ "A cho khoá/tương thích ngược; B cho tên gọi expand/contract".
2. **[minor] "Cuối cùng mới bỏ ô cũ" — thứ tự.** S10 ghi chú: thứ tự bước 2 (ghi cả hai) và 3 (backfill) có thể đổi tuỳ thiết kế. Script chỉ cần giữ thứ tự của truyện (ghi cả hai trước, rồi chép dần) và **không** nói đó là thứ tự duy nhất.
3. **[minor] "Mỗi bước tương thích cả quầy cũ lẫn quầy mới".** Đúng ở mức nguyên tắc (S12, S13). Không nói "bảo đảm không bao giờ lỗi": S13 nêu rủi ro "undocumented issue where best practices weren’t followed"; S9 nêu "Make Column Non Nullable" là destructive. Đề xuất giữ "phải dùng được" ở dạng mục tiêu thiết kế.
4. **[minor] Mầm tập sau:** "Cách bán chịu cho làng khác đã dựng xong ở mọi quầy, nhưng chưa ai dám mở." Khớp ds56 (feature flag). Ngoài phạm vi ds55.

## 6. Kiểm các ⚠ của tập 55

- ⚠ "cần thêm nguồn A cho expand/contract" → đã tìm kỹ (mục "Không tìm được nguồn" trong `sources.md`): **không có A dùng đúng tên "expand/contract"/"parallel change"**; có A cho từng mảnh (S12, S13, S4, S5, S1–S3). **Chờ fact-checker quyết:**
  - (a) Chấp nhận B cho **tên gọi** + A cho **nội dung** (đề xuất của researcher, vì S8 Fowler là nguồn kinh điển và S10/S11 mô tả cùng một chuỗi); hoặc
  - (b) Bỏ cụm "expand rồi contract" khỏi lời đọc, chỉ giữ `zero-downtime schema migration` và `backward compatibility`.
- Từ "Ghi chú cho người viết": mục 55 **không** có ⚠ riêng. ⚠ của ds54 ("rollback khó khi dữ liệu/schema đã đổi") vẫn áp dụng khi hai dãy quầy dùng chung sổ: S10 bước 5 ("danger of losing data if you have to roll back") và S6 ("destructive operation that can’t be rolled back easily"). Script ds55 nên nói **bước cuối (bỏ ô cũ) là bước khó quay lại nhất**, không nói quá.
- ⚠ nhỏ phát hiện khi đọc nguồn: (i) không gọi ADD COLUMN là "luôn nhanh/không khoá" [S1]; (ii) không nói "zero-downtime" nghĩa là "không bao giờ khoá" [S1–S4]; (iii) NOT NULL thêm sau phải sau khi mã đã ghi đủ [S6, S9, S4]; (iv) backfill không phải sao chép máy móc [S10].

## 7. Ví dụ thực tế (cho mở đầu / câu đối chiếu)

- Ví dụ mở đầu theo brief là chuyện làng — `ASSUMPTION`, hư cấu.
- **Ví dụ thật có nguồn đúng tình huống:** Prisma Data Guide dùng chính ví dụ tách `name` thành `first_name` + `last_name`: "you should add both of the new columns instead of modifying the `name` column" [S10]; cảnh báo ranh giới khó tách [S10]. Dùng dạng: "Trong hệ thống, tách một cột tên thành hai cột cũng làm từng bước — và có tên không biết cắt chỗ nào." (B)
- Công ty đã làm công khai: Stripe — di chuyển hàng trăm triệu object Subscriptions bằng bốn bước (dual write → đổi đường đọc → đổi đường ghi → xoá dữ liệu cũ) [S7]. Có thể nêu tên khi nói nguồn trong mô tả video; **không** đưa lên lời đọc (luật 6 bible §7: không đánh giá/nêu công nghệ-công ty cụ thể trừ khi có nguồn, và giữ một ý chính). Đây là case công khai, không phải câu chuyện kinh nghiệm cá nhân.

## 8. Hiểu lầm phổ biến & sắc thái

- **"Zero-downtime = không bao giờ khoá / luôn tức thì."** Sai. Zero-downtime là mục tiêu của cả quy trình; từng lệnh vẫn có mức khoá/chi phí khác nhau [S1–S4].
- **"Thêm cột luôn nhanh và không ảnh hưởng ai."** Sai một phần: PostgreSQL — thêm cột với DEFAULT không-volatile nhanh, nhưng DEFAULT volatile/stored generated/identity làm viết lại cả bảng [S1]; MySQL — INSTANT là mặc định nhưng có điều kiện hạn chế [S3]; Spanner — không cho NOT NULL khi thêm cột [S4].
- **"Đổi tên cột (RENAME) là xong."** Cẩn thận: S1 nói RENAME "There is no effect on the stored data", nhưng chương trình cũ vẫn gọi tên cũ → S6 coi đổi tên chuẩn là cần downtime; nên đổi tên theo từng bước [S6].
- **"Expand/contract gồm đúng N bước."** Sai — nguồn khác nhau (3/4/6/7 bước) [S8, S7, S11, S10].
- **"Backfill xong rồi thì xong."** Sai nếu chưa ghi cả hai: dữ liệu mới vẫn chảy vào chỗ cũ trong lúc chép [S7, S10 b2]. Vì vậy truyện đặt "ghi cả hai" trước "chép dần".
- **"Chuyển đọc sang cấu trúc mới rồi vẫn quay lại dễ."** Không hẳn: phần chỉ có ở cấu trúc mới có thể mất [S10 b5; S15 b3]; từ bước ngừng ghi cái cũ quay lại phải khôi phục từ backup [S15 b4]; bước bỏ cột "can’t be rolled back easily" [S6]. Không có nguồn nào nói "nhất" → script dùng "rất khó quay lại".
- **"Mọi bước đều tương thích với bản cũ."** Sai ở bước cuối: bỏ cấu trúc cũ thì bản cũ không còn chạy [S13, S14]; chỉ làm khi bản cũ đã hết [S15 b5]. Script phải nói rõ điều kiện (M1 của fact-check v1).
- **"Chỉ cần đổi schema trước, mã sau (hoặc ngược lại)."** Nguồn A nói hai hướng thường dùng cùng nhau [S13]: thêm trước/mã sau cho phần additive, mã trước/bỏ sau cho phần deletive.
- **"Ai cũng phải làm zero-downtime."** Không: Fowler nêu dừng hệ thống thường đơn giản và đủ dùng [S9]. Script không nên ngụ ý mọi hệ thống phải làm thế.
- **Oracle EBR (S5)** là một cơ chế khác (edition + crossedition triggers). Không nhầm với expand/contract; không đưa lên video.

## 9. Code

Brief không có code trên màn hình. Không viết code; `research/code/README.md` ghi rõ điều này.

## Không tìm được nguồn (phải bỏ khỏi script)

- Nguồn **hạng A** dùng cụm "expand/contract" hay "parallel change" (xem `sources.md`).
- Số bước "chuẩn" của expand/contract; kích cỡ mẻ backfill; thời gian giữa các bước.
- Hành vi hàng đợi khoá của PostgreSQL ("lệnh xin khoá đang chờ chặn các truy vấn đến sau") — chưa đọc đoạn nguồn nào nói thẳng.
- Con số cụ thể về "bao nhiêu phần trăm dòng cần người xem" khi tách tên.
- Tên công cụ migration cụ thể (Flyway, Liquibase, gh-ost…) — ngoài phạm vi, không đọc nguồn chính thức.
