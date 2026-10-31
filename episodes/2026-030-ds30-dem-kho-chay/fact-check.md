# Fact-check — 2026-030-ds30-dem-kho-chay

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Phương pháp: tải lại S1 (SRE ch.26), S2–S3 (AWS DR whitepaper), S4 (NIST SP 800-34 Rev1 PDF); so khớp nguyên văn — tất cả câu trích đều có trong nguồn. Đối chiếu đoạn nhìn lại mùa với `series/dinh-sinh/outline.md` và script tập 9.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Làng có hai cuốn sổ… và cả hai cháy trong một đêm." | Hook | ASSUMPTION | — | Nhịp 4 chứng minh | — | — |
| 2 | 10.000 người; sổ kho có một bản chép ở gian đình cạnh kho; đêm cháy cả hai; "không ai biết kho còn bao nhiêu, **nhà nào còn nợ**"; visual "(từ tập 9–10)" | Nhịp 2–5 | ASSUMPTION | — | Lệch liên tục nhẹ: ở tập 9, sổ nợ của ông Lành có **ba** bản (nhà ông Lành, đình, **nhà cụ Bá**). Nếu tập 30 nói mất cả thông tin "nhà nào còn nợ" và dẫn về tập 9–10, người xem theo dõi series sẽ hỏi "còn bản ở nhà cụ Bá?" | minor | Nhịp 5 VO: "Sáng ra, không ai biết kho còn bao nhiêu, ai đã nhận gạo, ai chưa." Visual nhịp 2: bỏ chú thích "(từ tập 9–10)", ghi rõ đây là **sổ kho** của chú Tào |
| 3 | Lệ của cụ Bá: 10 ngày chép một bản sao cất ở làng bên; mất tối đa 10 ngày ghi chép; 3 ngày phải mở lại kho; mỗi mùa thử dựng lại; cái giá: tốn công, tốn đường, 10 ngày cuối vẫn có thể mất | Nhịp 6 | ASSUMPTION | — | Ánh xạ đúng backup offsite + RPO (theo thời gian) + RTO + restore test; có cái giá; "bản sao cất ở làng bên ↔ backup offsite" khớp bible §4 | — | — |
| 4 | Backup và disaster recovery — sao lưu, khôi phục sau thảm hoạ | Nhịp 7 | FACT | S2, S3 | verified; khớp glossary | — | — |
| 5 | Replica không phải backup: ghi nhầm/xoá nhầm, replica **chép theo ngay**; để cùng chỗ thì hỏng cùng lúc | Nhịp 8 | FACT | S1, S3, S4 | verified về ý (S1: "replication and redundancy are not recoverability"; "errant delete are pushed to all of your copies, likely before you can isolate the problem"; S3: continuous replication "may not protect against… data corruption or… unauthorized data deletion"; S4: "affected by the same disaster"). Chữ "ngay" hơi mâu thuẫn với tập 10 (bản đình chép **chậm** — replication lag); nguồn S1 nói "likely before you can isolate the problem", không phải "ngay" | minor | "Nó không phải backup: ghi nhầm hay xoá nhầm, chẳng chóng thì chầy replica cũng chép theo — thường trước khi kịp phát hiện. Để cùng chỗ thì hỏng cùng lúc." |
| 6 | Backup là bản sao theo từng thời điểm, cất đủ xa để không chung một tai hoạ | Nhịp 9 | FACT | S3, S4 | verified (S3 "point-in-time backups"; S4: "store backed-up data offsite"; tiêu chí "probability of the storage site being affected by the same disaster") | — | — |
| 7 | RPO: được phép mất tối đa bao nhiêu dữ liệu, tính từ bản sao cuối. RTO: được phép ngừng tối đa bao lâu. Sao lưu càng thưa, càng khó giữ RPO nhỏ | Nhịp 10 | FACT | S2, S3 | verified (S2: RTO "maximum acceptable delay between the interruption of service and restoration of service"; RPO "maximum acceptable amount of time since the last data recovery point… acceptable loss of data"; S3: "How often you run your backup will determine your achievable recovery point"). Định nghĩa đủ chính xác; RPO được đo bằng **thời gian** — chuyện làng (10 ngày) đã thể hiện đúng | — | — |
| 8 | Phải thử khôi phục thật. "Không ai cần bản sao — người ta cần mở lại được." | Nhịp 11 | FACT | S1, S3 | verified (S3: "must include testing your backups"; S1: "Continuously test the recovery process"). Câu thứ hai là diễn ý gần nguyên văn S1 ("No one really wants to make backups; what people really want are restores") — không trình bày như trích dẫn, chấp nhận | — | — |
| 9 | "Khác với làng ở chỗ: máy sao lưu được liên tục. Nhưng dữ liệu hỏng hay bị xoá thì vẫn phải lùi về bản trước — **không bao giờ mất bằng không**." | Nhịp 12 | FACT | S3 | partially — S3 nói với thảm hoạ dữ liệu (hỏng/xoá) "recovery times… will always be greater than zero and the recovery point will always be at some point before the disaster was discovered". Cụm "không bao giờ mất bằng không" (a) tối nghĩa khi đọc to (mất *cái gì* bằng không?), (b) tuyệt đối hoá vế "mất dữ liệu" trong khi nguồn nói chắc chắn về **thời gian khôi phục > 0** và điểm khôi phục nằm trước lúc phát hiện. Ngoài ra "sao lưu liên tục" đứng ngay sau "replica ≠ backup" dễ bị nghe thành "replica liên tục là đủ" | minor | "Khác với làng ở chỗ: máy có thể sao lưu gần như liên tục, giữ nhiều mốc thời gian. Nhưng dữ liệu hỏng hay bị xoá nhầm thì vẫn phải lùi về một mốc trước lúc hỏng — và dựng lại bao giờ cũng tốn thời gian." On-screen: **Khác với làng:** sao lưu gần như liên tục · hỏng/xoá → lùi về mốc cũ · khôi phục luôn > 0 phút |
| 10 | "Bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng." | Câu kết | OPINION | — | Đúng về kỹ thuật (S1: "you only know that you can recover your recent state if you actually do so") | — | — |
| 11 | Nhìn lại mùa: 50 → 10.000 người; cụ Bá chuyển tin (1) → bàn phân thư (2) → hòm thư (3) → cuốn sổ, bản chép (9) → sổ các xóm (14) → bảng giá (16) → các phường (21) → thẻ tre (25) → con dấu (28) → thầy Phúc (29) → hòm sổ ở làng bên (30) | Nhịp 14 | ASSUMPTION | — | Khớp outline và bible §2 (dân số), §4 (ẩn dụ). Mỗi hình đúng số tập | — | — |
| 12 | "Nhưng rồi… làng bắt đầu buôn bán với các làng khác…" | Teaser mùa 2 | ASSUMPTION | — | Khớp nguyên văn outline | — | — |

## Ẩn dụ
- Bản chép cạnh kho cháy cùng kho ↔ replica cùng failure domain: hình ảnh rất đúng. Replica chép theo lỗi được nói bằng lời và hình. Offsite (làng bên), RPO/RTO (10 ngày / 3 ngày) và diễn tập khôi phục đều có trong chuyện làng trước khi lật sang Engineering — đúng cấu trúc bible §6.
- Không có chỗ nào ngụ ý replica thay được backup.

## Code
- Không có code trên màn hình.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- Cụ Bá, chú Tào, anh Tuần, bà Hai, bác Thiết đúng bible.

## Ghi chú ngoài phạm vi fact-check (cho QA)
- Timeline ghi tới 100s, dài hơn khung 70–90s của bible §6 (số âm tiết ~331 vẫn trong ngưỡng). Đã ghi lý do trong script (đoạn nhìn lại mùa); QA quyết định.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 331 từ · timeline kết thúc 93s (≤ 95s cho tập kết mùa — đạt; trước: 100s).
- Phương pháp: tải lại AWS DR whitepaper (S2 BCP, S3 DR options) và Google SRE Book ch. 26 (S1) bằng curl. Nguyên văn đã kiểm: S2 "Recovery Time Objective (RTO) is the maximum acceptable delay between the interruption of service and restoration of service."; "Recovery Point Objective (RPO) is the maximum acceptable amount of time since the last data recovery point."; S3 "How often you run your backup will determine your achievable recovery point…"; continuous replication "may not protect against disaster events such as data corruption or malicious attack (such as unauthorized data deletion) as well as point-in-time backups"; "recovery times for a data disaster involving data corruption, deletion, or obfuscation will always be greater than zero and the recovery point will always be at some point before the disaster was discovered."; S1 "replication and redundancy are not recoverability"; "a corrupt database row or errant delete are pushed to all of your copies, likely before you can isolate the problem"; "No one really wants to make backups; what people really want are restores."

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #2 lệch liên tục với tập 9 (minor) | resolved | Nói rõ **sổ kho** của chú Tào (xuất nhập gạo), bản chép ở gian đình; nhịp 5 "ai đã nhận gạo"; bỏ "(từ tập 9–10)". Không còn câu hỏi "bản ở nhà cụ Bá?". |
| #5 "chép theo ngay" (minor) | resolved | "sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện" — khớp S1 "likely before you can isolate the problem" và replication lag tập 10. |
| #9 "không bao giờ mất bằng không" (minor) | resolved | "phải lùi về một mốc trước lúc hỏng — và dựng lại luôn tốn thời gian" — khớp S3 (recovery time > 0, recovery point trước lúc phát hiện). Chữ "luôn" có nguồn ("will always be greater than zero"). |

**Replica vs backup, RPO/RTO:** nhịp 8 "Replica ≠ Backup" đúng; nhịp 9 point-in-time + offsite đúng (S3, S4); nhịp 10 RPO "được phép mất tối đa bao nhiêu dữ liệu, tính từ bản sao cuối" / RTO "ngừng tối đa bao lâu" đúng S2; "Sao lưu càng thưa, càng khó giữ RPO nhỏ" đúng S3. Chuyện làng (10 ngày / 3 ngày) là ASSUMPTION, không trình bày như khuyến nghị.

**Lỗi mới:** không có.

**Nhất quán:** teaser tập 29 dẫn đúng; đoạn nhìn lại mùa dùng đúng hình của từng tập (bàn phân thư 2, hòm thư 3, sổ 9, sổ xóm 14, bảng giá 16, các phường 21, thẻ tre 25, con dấu 28, thầy Phúc 29, hòm sổ làng bên 30); mồi mùa 2 khớp outline. "Bản sao cất ở làng bên ↔ backup offsite" đúng bible §4.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.

## Changelog v2.1 — 2026-10-29
- Script v2.1 chỉ đổi câu dẫn nhịp 7 "Trong phần mềm" → "Trong hệ thống" (bible §5). Không đổi nội dung kỹ thuật/nguồn; verdict **passed** giữ nguyên.
