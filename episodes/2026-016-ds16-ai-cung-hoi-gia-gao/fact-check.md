# Fact-check — 2026-016-ds16-ai-cung-hoi-gia-gao

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Mọi nguồn đều được mở lại trực tiếp ngày 2026-10-26: S1 (Azure Caching guidance), S2 (Azure Cache-Aside), S3 (AWS Builders' Library, builder.aws.com), S4 (AWS Caching Best Practices). Các trích dẫn trong `research/sources.md` khớp nguyên văn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: chú Tào trả lời cả ngày, mốc 5.000 người, "trăm lần", bảng ở cổng chợ | VO/on-screen | ASSUMPTION | — | hư cấu, đã gắn nhãn | — | — |
| 2 | "Bảng chưa có thứ mình cần thì mới vào kho hỏi, rồi chép lên cho người sau" (= cache-aside) | VO 6 | ASSUMPTION → ánh xạ | S2, S4 | verified (ánh xạ đúng 3 bước của cache-aside trong S2) | — | — |
| 3 | "Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi." | VO 6 | FACT (ẩn) | S2 ("cached data can't always remain consistent") | verified | — | — |
| 4 | "tấm bảng ấy gọi là cache — bộ nhớ đệm" | VO/on-screen 7 | FACT | S1 | verified | — | — |
| 5 | "Cache giữ tạm bản sao của dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc" | VO 8 | FACT | S1 ("temporarily copies frequently accessed data to storage that's located closer to the application than the original source") | verified | — | — |
| 6 | "trả lời nhanh hơn — latency giảm — và nơi gốc đỡ phải gánh" | VO/on-screen 8 | FACT | S1 ("reduces the latency and contention…"), S3 ("request latency is down, costs are reduced") | verified | — | — |
| 7 | cache hit / cache miss → vào kho rồi ghi lên bảng | VO/on-screen 9 | FACT | S2 (bước 1–3, "also known as a cache miss"), S4 | verified | — | — |
| 8 | "Cache hợp với dữ liệu đọc nhiều, ít đổi — read-heavy" | VO 10 | FACT | S1 ("read frequently but modified infrequently"; ví dụ "pricing information") | verified | — | — |
| 9 | "Nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc" | VO 10 | FACT | S2 ("Most requests don't experience a cache hit … overhead … might outweigh the benefits") | verified (diễn giải đúng mức "might") | — | — |
| 10 | "dữ liệu trong cache có thể cũ hơn nơi gốc" | VO 11 | FACT | S2, S3 ("necessarily grows inconsistent with the source over time") | verified | — | — |
| 11 | "cache thường nhỏ hơn nơi gốc **nhiều**. Đầy rồi thì phải xoá bớt thứ ít dùng." | VO/on-screen 12 | FACT | S2 ("Most caches have a limited size compared to the data store … evicts data … least-recently-used policy … some allow customization") | partially: nguồn nói "giới hạn so với nơi gốc", không nói "nhỏ hơn nhiều"; "thứ ít dùng" là đơn giản hoá LRU (ít được dùng gần đây) | minor | Đổi VO thành: "Khác với làng ở chỗ: chỗ trong cache có hạn, thường nhỏ hơn nơi gốc. Đầy rồi thì phải xoá bớt — thường là thứ lâu rồi không ai hỏi." |
| 12 | Câu kết "Câu hỏi giống nhau không cần đi tận kho để trả lời." | VO/cartouche 13 | OPINION (câu series) | S1 | đúng về kỹ thuật, không tuyệt đối hoá (không nói "không bao giờ cần") | — | — |
| 13 | Teaser "giá gạo tăng sáng nay, bảng vẫn ghi giá cũ" → "Tập sau: Bảng giá nói dối" | VO/on-screen 14 | ASSUMPTION | outline #16/#17 | khớp tên và chuyện tập 17 | — | — |

## Ẩn dụ
- Bảng giá ở cổng chợ = cache, kho lương = nguồn sự thật: đúng bảng ẩn dụ chuẩn trong bible §4. Câu chuyện dẫn người xem tới cách hiểu đúng: cache là **bản sao**, nhanh, đỡ tải cho nguồn, có thể cũ, chỉ có lợi khi hay trúng.
- Cái giá của giải pháp (bảng có thể sai) có nói ra và chính là mầm của tập 17 — đúng §7.3.
- "Khác với làng" chỉ ra đúng một chỗ ẩn dụ không khớp (bảng gỗ không giới hạn chỗ, cache thì giới hạn và phải xoá bớt).

## Code
- Không có code trên màn hình. Không có số liệu.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook "Một câu hỏi. Chú Tào trả lời từ sáng đến tối." được giải ở nhịp 4–6; tiêu đề "Ai cũng hỏi giá gạo" đúng với chuyện kể.

## Nhất quán series
- Nhân vật: chú Tào và bà Hai có xuất hiện ở tập 16 (bible §3). Dân số 5.000 khớp mốc tập 9–19. Không có ca dao/tục ngữ bịa.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật — không áp dụng

## Ghi chú biên tập (không tính là lỗi)
- Có 4 thuật ngữ mới trên màn hình (cache, latency, hit/miss, read-heavy), hơi vượt hướng dẫn "1–2 thuật ngữ mới". Có thể để `latency` và `read-heavy` ở cỡ chữ nhỏ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 1

## Re-check (v2) — 2026-10-26

Tự mở lại S2 (Azure Cache-Aside) bằng curl. Có nguyên văn: "Most caches have a limited size compared to the data store … it evicts data. Most caches adopt a least-recently-used policy … but some allow customization."

**Các lỗi vòng 1:**
- #11 (minor, "nhỏ hơn nhiều", "thứ ít dùng") → **đã sửa** đúng theo lời đề xuất ("chỗ trong cache có hạn, thường nhỏ hơn nơi gốc … thường là thứ lâu rồi không ai hỏi"). Chữ "thường" giữ đúng ý "some allow customization".

**Lỗi mới:**
- N1 · minor · Thời lượng: bảng thời gian kết thúc ở 93s, header ghi "~85–90s". VO 328 âm tiết. Sửa: bấm giờ. Nếu vượt thì rút nhịp 5, ví dụ bỏ vế "khách đứng chờ ở quầy".

**Nhất quán:** Teaser dẫn đúng sang tập 17. Chú Tào và bà Hai đúng vai. Bảng giá = cache, đúng bible.

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Re-check script v2.1 + storyboard — 2026-10-28

- **Phạm vi:** (1) `script.vi.md` v2.1; (2) phần chữ/hình kỹ thuật của `storyboard.md` (chưa dựng, không kiểm render). Không sửa script/storyboard.
- **Nguồn:** mở lại S2 (Azure Cache-Aside) bằng curl ngày 2026-10-28; còn nguyên văn "attempting to read from the cache"; "the application retrieves the item from the data store"; "The application adds the item to the cache"; "Most caches have a limited size compared to the data store … evicts data … least-recently-used policy … but some allow customization". S1, S3, S4 đã mở ngày 2026-10-26, không đổi khẳng định nào nên không mở lại.

### 1. Script v2.1
- Diff so với v2: chỉ nhịp 7 "Trong phần mềm" -> "Trong hệ thống". `vo.json` nhịp 7 = "Trong hệ thống, tấm bảng ấy gọi là cache — bộ nhớ đệm." và nhịp 12 khớp script. Không đổi khẳng định kỹ thuật; "hệ thống" còn chính xác hơn "phần mềm" (cache có thể nằm ở nhiều tầng). Nhãn FACT [S1] giữ nguyên. **Pass, không lỗi mới.**
- Các verdict #1-#13 và N1 ở trên giữ nguyên. N1 (thời lượng): VO thật 78.42s gồm outro, phần kể 75.50s -> đã giải quyết, đóng.

### 2. Storyboard: chữ trên hình
Mọi chuỗi trong "Chữ được phép trên hình" đều có trong script (VO, on-screen hoặc Visual). Không tên sản phẩm, không tên pattern (cache-aside, LRU, eviction, TTL), không ms/%, không tỉ lệ. Số duy nhất: `5.000` (minh hoạ, đã gắn ASSUMPTION). Năm bàn sổ khớp bible (5 xóm). Teaser 4 -> 7 vạch (giá tăng) khớp outline #16/#17.
- **Điểm #3 (chip "thường là thứ lâu không ai hỏi"): ok.** Chuỗi on-screen của script bỏ "thường", chip thêm lại là hedge đúng với S2 ("some allow customization") và khớp VO. Không thêm khẳng định, chỉ làm yếu đi. Đề xuất: script cập nhật cột on-screen nhịp 12 thành "thường là thứ lâu không ai hỏi" (đồng bộ, không bắt buộc). Không lỗi.

### 3. Sơ đồ mặt sau
- **Điểm #4 (App⇄Cache, App⇄Database thay vì App->Cache->Database): storyboard đúng, đúng với S2.** Cache-aside: ứng dụng tự đọc cache; khi miss, ứng dụng tự lấy từ data store rồi tự ghi lên cache. Cache không tự gọi database. Chuỗi App->Cache->Database của script (Visual nhịp 7) chỉ là thứ tự "hỏi gần trước, xa sau", nhưng nếu vẽ mũi tên Cache->Database sẽ thành mô hình khác (read-through). Chữ script không bị sai, chỉ phần Visual cần hiểu là "thứ tự thử", nên giữ cách vẽ của storyboard. Đề xuất (minor, văn bản): script nhịp 7 và 9 cột Visual đổi mô tả thành "App hỏi Cache trước, rồi mới hỏi Database" để hết lệch. Bảng "ô App = quầy" khớp bible §2.
- **B7:** làn giữa ngắn, làn vòng dài, khung Cache đỏ: ok (S1 "closer to the application").
- **B8:** Cache và Database cùng 4 vạch = bản sao; làn vòng "mảnh dần -> nét đứt" = nơi gốc đỡ gánh (S1 "reduces ... contention"). Không số, không đồng hồ: ok. Lưu ý nhỏ: nét đứt cuối có thể đọc thành "đường tới Database bị cắt hẳn". Nên giữ nét đứt ngắn (còn nối), không để mất làn (miss vẫn phải đi vòng ở B9). Không phải lỗi.
- **B9, minor (M1):** miss được vẽ bằng cách gạch bỏ 4 vạch ĐANG có trong Cache rồi mất (≈48.7-48.9), ngay sau khi hit trên chính ô đó. Hình đọc thành "dữ liệu vừa trúng thì bị xoá khỏi cache" hoặc "cache tự xoá", tức là một cơ chế (hết hạn/eviction) mà script chưa nói ở B9, và đụng nhịp 12/tập 17. **Đề xuất:** miss xảy ra cho **mục khác chưa có** (ví dụ ô Cache vẫn giữ dòng cũ, dòng mới hỏi là một hàng trống/dấu ?, giống B6 "Gạo nếp"), rồi vạch hiện thêm. Hoặc wash sơ đồ giữa hit và miss. Không vẽ mất vạch của hit.
- **B11, minor (M2):** "Database thêm 3 vạch" có thể đọc là "kho có thêm mục mới" thay vì "cùng một giá đã đổi". Đề xuất: giữ chung một dòng/nhãn giá (vạch cùng hàng, cùng biểu tượng gạo tẻ) và hiển thị 4 -> 7 trong **cùng một dòng**; cộng với dấu ≠ đỏ như thiết kế. Khẳng định "có thể cũ" vẫn đúng (S2, S3).

### 4. Điểm #6: B10 sáu vòng (5 miss + 1 hit)
- **Verdict: minor (M3), có rủi ro bị đọc thành tỉ lệ ~5/6 hoặc "cache hit 17%".** Script chỉ nói "hầu như lần nào cũng miss" (diễn giải S2 "Most requests don't experience a cache hit … might outweigh the benefits"). S2 nói "might", không nêu ngưỡng. Sáu biểu tượng đếm được tạo ra một tỉ lệ cụ thể không có nguồn, trái với chính quy tắc "không vẽ tỷ lệ" của storyboard.
- **Đề xuất (chọn một):** (a) hàng biểu tượng dài, tràn khỏi mép khung (thêm "…" vẽ bằng hình), 1 hit lẫn trong đó, khó đếm; hoặc (b) giữ 6 nhưng không có hit (toàn miss) và để chip đảm nhiệm chữ "hầu như" (VO đã nói). Ưu tiên (a). Không thêm chữ số. Không đổi khẳng định.
- Cân nghiêng "đọc ≫ ghi": ok là minh hoạ định tính (S1 "read frequently but modified infrequently"; script chính chữ "đọc ≫ ghi"). Khối đỏ trên đĩa đọc có thể bị đọc là "cache nặng/tốn" thay vì "đọc nhiều"; nên dùng đỏ cho đĩa ghi nhẹ hoặc cho nhãn, hoặc bỏ khối đỏ. Chỉ là lưu ý trình bày, không tính lỗi.

### 5. Nhịp 12 (cache nhỏ hơn database, xoá dòng lâu không ai hỏi)
- Chữ chip: ok (có "thường", có "có chỗ hạn chế").
- **Minor (M4):** `slotDb16` vẽ 12 dòng so với 5 dòng của cache ("to hơn nhiều") và storyboard B12 ghi "Database to hơn nhiều" ở vài chỗ. Vòng 1 đã sửa đúng chỗ "nhiều" (#11): S2 chỉ nói "limited size compared to the data store", VO nói "thường nhỏ hơn", không nói "nhiều". **Đề xuất:** Database to hơn rõ nhưng không gấp 2-3 lần (ví dụ 8 dòng vs 5), và bỏ chữ "nhiều" ở mô tả hình ("to hơn nhiều" trong bảng B12). Hoặc chấp nhận 12 vì chỉ là cảm giác "to hơn" nếu không có số.
- Hình chỉ cho thấy một chính sách (dòng 5 nhạt -> xoá) mà không cho thấy ngoại lệ. Chip có "thường", VO có "thường", storyboard đã cấm tên LRU: **ok**. Đề xuất tuỳ chọn: dòng bị xoá do "nhạt" (lâu không ai nhìn) chứ không vẽ đồng hồ, như đã thiết kế.
- "Đầy thì xoá bớt" vẽ khi cache đã đủ 5 dòng và dòng 5 nhạt: ok, nhưng nên có một lý do thấy được (một dòng mới đang chờ vào) hoặc giữ nguyên nếu thấy quá phức tạp; không phải lỗi sự thật.

### 6. Teaser và các điểm còn lại
- Teaser (B14): bảng con 4 -> 7 vạch, bảng cổng giữ 4 vạch, vòng đỏ khoanh giá cũ: đúng với VO ("giá gạo tăng sáng nay, bảng vẫn ghi giá cũ"), không nêu cách làm mới cache (để tập 17). Không mặt trời, không Cam. **Ok.**
- Tableau B13: "không ai xếp hàng ở kho" thể hiện lợi ích, nhưng miss vẫn vào kho; hình là minh hoạ cho câu OPINION, đã dán nhãn. Nếu muốn chặt hơn: giữ một khách đứng ở kho (ít người, không hàng). Chỉ là gợi ý.
- Ghi chú mõ, license, disclaimer, phụ đề: không thuộc phạm vi fact-check; không phát hiện PII, bảo mật, ẩn danh hoá nào cần xử lý (không có EXPERIENCE).
- Nhất quán series: chú Tào, bà Hai đúng vai; không Cam/cụ Bá; 5 xóm khớp bible.

### Bảng lỗi
| ID | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| M1 | minor | B9 | Vạch trong Cache biến mất khi miss, gợi cơ chế xoá ngoài script | Miss cho mục khác chưa có, không xoá vạch của hit |
| M2 | minor | B11 | "Thêm 3 vạch" đọc thành mục mới thay vì giá đổi | 4 -> 7 trong cùng một dòng giá |
| M3 | minor | B10 | 5 miss + 1 hit đếm được = tỉ lệ ngầm | Hàng dài tràn khung với "…", hoặc toàn miss |
| M4 | minor | B12 | Database "to hơn nhiều" (12 vs 5 dòng) | To hơn vừa phải, bỏ chữ "nhiều" trong mô tả |
| Text | nit | script nhịp 7/9/12 | Visual/on-screen còn App->Cache->Database và thiếu "thường là" | Cập nhật theo storyboard |

### Verdict
- **Script v2.1: pass.**
- **Storyboard (phần kỹ thuật): pass có điều kiện minor.** Blocker 0 · Major 0 · Minor 4. Không có khẳng định nào ngoài script/nguồn S1-S4. `gates.fact_check` giữ `passed` (không đổi). Storyboarder nên xử lý M1-M4 trước khi dựng; chỉ cần kiểm lại hình B9, B10, B11, B12 sau khi sửa, không cần fact-check lại toàn bộ.
