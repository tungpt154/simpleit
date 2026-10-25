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
