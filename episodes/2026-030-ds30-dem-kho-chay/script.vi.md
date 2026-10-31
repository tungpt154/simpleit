# Script (vi) — Đêm kho lương cháy

- **ID:** 2026-030-ds30-dem-kho-chay
- **Series:** Chuyện làng Đình Sinh — tập 30/30, kết mùa 1 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~331 → **Ước lượng:** ~90–93s
- **Ý chính:** Bản chép để ngay cạnh thì cháy cùng; bản sao phải cất nơi khác, và chỉ đáng tin khi đã thử mở lại.

## Phương án hook
1. (Hình) Đêm, lửa trùm mái kho lương, bén sang gian đình; trong gian đình, cuốn bản chép sổ bắt lửa. VO: "Làng có hai cuốn sổ kho… và cả hai cháy trong một đêm."
2. "Có bản chép rồi — sao vẫn mất hết?"
3. "Mười nghìn người, không ai biết nhà mình còn nợ bao nhiêu."
**Chọn:** #1 — "có bản chép rồi vẫn mất" là nghịch lý thật, được giải thích ở nhịp 8.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Làng có hai cuốn sổ kho… và cả hai cháy trong một đêm. | **Hai cuốn sổ kho — cháy trong một đêm** | Đêm; lửa trùm mái kho lương, bén sang gian đình; cuốn bản chép bắt lửa. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có mười nghìn người. Sổ kho có một bản chép, cất ở gian đình, cạnh kho. | Cartouche: **Làng Đình Sinh · 10.000 người** · `Sổ kho → Bản chép (gian đình, cạnh kho)` | Ban ngày: kho lương của chú Tào, sát vách là gian đình có bản chép **sổ kho** (sổ xuất nhập gạo của kho — không phải sổ nợ của ông Lành). | ASSUMPTION |
| 3 | 10–14s | Ngày thường: rách một trang, mở bản chép là xong. | **Ngày thường — có bản chép là yên tâm** | Chú Tào lật bản chép, mỉm cười. | ASSUMPTION |
| 4 | 14–20s | Đêm ấy, kho cháy, lửa bén sang gian đình. Sổ chính, bản chép — cháy cả. | **Đêm ấy — cháy cả hai** | Trống dồn; anh Tuần gõ trống; dân xách nước; hai cuốn sổ hoá tro. | ASSUMPTION |
| 5 | 20–26s | Sáng ra, không ai biết kho còn bao nhiêu, ai đã nhận gạo. | **Không còn sổ nào** | Tro tàn; bà Hai, bác Thiết đứng nhìn nhau. | ASSUMPTION |
| 6 | 26–41s | Cụ Bá lập lệ: mười ngày chép một bản sao, cất ở làng bên. Mất tối đa mười ngày ghi chép; ba ngày phải mở lại kho. Mỗi mùa, thử dựng lại sổ. Cái giá: tốn công, tốn đường — mười ngày cuối vẫn có thể mất. | **Bản sao 10 ngày/lần → cất ở làng bên** · **Mất tối đa 10 ngày · Mở lại trong 3 ngày** · **Mỗi mùa: thử dựng lại** | Người làng gánh hòm sổ qua cầu sang làng bên; cụ Bá vuốt râu đọc lệ; cảnh diễn tập: mở hòm, chép lại sổ dưới mái đình. | ASSUMPTION |
| 7 | 41–45s | *(tiếng mõ)* Trong hệ thống, đây là **backup** và **disaster recovery** — sao lưu, và khôi phục sau thảm hoạ. | **BACKUP & DISASTER RECOVERY** | Tờ giấy lật sang mặt sau: ô "Database" mực chàm, cạnh đó các bản sao. | FACT [S2][S3] |
| 8 | 45–54s | Bản chép chạy theo sổ chính là **replica** — không phải backup. Ghi nhầm, xoá nhầm, sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện. Để cùng chỗ thì hỏng cùng lúc. | **Replica ≠ Backup** | Biểu tượng bản chép ở gian đình cạnh ô `replica`; một dòng bị xoá ở sổ chính, một lúc sau cũng biến mất ở replica; cả hai cùng nằm trong một vòng lửa. | FACT [S1][S3][S4] |
| 9 | 54–59s | Backup là bản sao theo từng thời điểm, cất đủ xa để không chung một tai hoạ. | `point-in-time backup` · `offsite` | Hòm sổ ở làng bên cạnh ô `offsite`, nối bằng cây cầu. | FACT [S3][S4] |
| 10 | 59–66s | **RPO**: được phép mất tối đa bao nhiêu dữ liệu, tính từ bản sao cuối. **RTO**: ngừng tối đa bao lâu. Sao lưu càng thưa, càng khó giữ RPO nhỏ. | `RPO` = mất tối đa bao nhiêu · `RTO` = ngừng tối đa bao lâu | Trục thời gian: điểm "bản sao cuối" — "đám cháy" — "mở lại kho"; khoảng trái là RPO, khoảng phải là RTO. | FACT [S2][S3] |
| 11 | 66–71s | Phải thử khôi phục thật. Không ai cần bản sao — người ta cần mở lại được. | **Test restore** · thử mở lại | Cảnh diễn tập ở nhịp 6 thu nhỏ thành biểu tượng cạnh ô `restore`. | FACT [S1][S3] |
| 12 | 71–79s | Khác với làng ở chỗ: máy có thể sao lưu gần như liên tục. Nhưng dữ liệu hỏng hay xoá nhầm thì vẫn phải lùi về một mốc trước lúc hỏng — và dựng lại luôn tốn thời gian. | **Khác với làng:** sao lưu gần như liên tục · hỏng/xoá → lùi về mốc cũ · khôi phục luôn tốn thời gian | Dải bản sao dày đặc theo mốc giờ; một mốc bị đánh dấu hỏng, mũi tên lùi về mốc trước; đồng hồ cát bên cạnh (dựng lại tốn thời gian). | FACT [S3] |
| 13 | 79–83s | Bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng. | Cartouche đỏ son: *"Bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng."* | Quay về mặt trước: kho lương dựng lại; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 83–90s | Từ năm mươi đến mười nghìn người: mỗi lần làng lớn, một chuyện mới. | **50 → 10.000 người** · *Hết mùa 1* | Nhìn lại nhanh, mỗi hình một nhịp: cụ Bá chuyển tin (1) → đội đưa tin, bàn phân thư (2) → hòm thư (3) → cuốn sổ, bản chép (9) → sổ các xóm (14) → bảng giá cổng chợ (16) → các phường (21) → thẻ tre ở cổng (25) → con dấu (28) → thầy Phúc bắt mạch (29) → hòm sổ ở làng bên (30). Làng phình to từ vài mái nhà thành thị trấn. | ASSUMPTION |
| 15 | 90–93s | Nhưng rồi… làng bắt đầu buôn bán với các làng khác… | **Mùa 2:** Làng bắt đầu buôn bán với các làng khác… | Toàn cảnh từ trên cao: đường làng nối sang nhiều làng mới ở chân trời; đoàn xe hàng lên đường. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `backup`, `disaster recovery`, `replica`, `point-in-time backup`, `offsite`, `RPO`, `RTO`, `restore`.

## Takeaway (1 câu)
Replica không phải backup: hãy giữ bản sao theo thời điểm ở nơi khác, định rõ được mất bao nhiêu dữ liệu (RPO) và ngừng bao lâu (RTO) — rồi thử khôi phục thật.

## Ghi chú cho fact-checker
- "10 ngày", "3 ngày", 10.000 người và các mốc trong đoạn nhìn lại là minh hoạ (ASSUMPTION). Không có con số RPO/RTO khuyến nghị; S2 nói hai mục tiêu này "defined by the organization".
- ⚠ Replica ≠ backup (nhịp 8): S1 ("replication and redundancy are not recoverability"; replica đồng bộ đẩy "errant delete" sang mọi bản); S3 (continuous replication "may not protect against… data corruption or… unauthorized data deletion"). "Để cùng chỗ thì hỏng cùng lúc. theo S4 (tiêu chí khoảng cách để không "affected by the same disaster") và S1 ("different sites, each of which may fail independently").
- Nhịp 8 (v2): "sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện" — khớp S1 ("errant delete are pushed to all of your copies, likely before you can isolate the problem") và nhất quán với tập 10 (bản chép có độ trễ — replication lag), thay cho "chép theo ngay" ở v1.
- Nhịp 10: định nghĩa theo S2. "Tính từ bản sao gần nhất" = "since the last data recovery point". "Sao lưu càng thưa, càng khó giữ RPO nhỏ" theo S3 ("How often you run your backup will determine your achievable recovery point").
- Nhịp 11: "Không ai cần bản sao — người ta cần mở lại được" là diễn ý câu S1 ("No one really wants to make backups; what people really want are restores"), không trình bày như trích dẫn nguyên văn trên màn hình. Thử khôi phục: S3 ("must include testing your backups"), S1 ("Continuously test the recovery process").
- Nhịp 12 (v2): theo S3 — với thảm hoạ dữ liệu (hỏng/xoá), "recovery times… will always be greater than zero and the recovery point will always be at some point before the disaster was discovered". v2 bỏ cụm tối nghĩa "không bao giờ mất bằng không"; nói rõ hai ý: lùi về một mốc trước lúc hỏng (recovery point) và dựng lại luôn tốn thời gian (recovery time > 0). "Gần như liên tục" theo S3 ("a backup strategy that runs periodically or is continuous").
- Nhịp 14–15: đoạn kết mùa. Visual nhìn lại dùng các hình đã quen từ các tập trước (bible §7.7); không giảng lại khái niệm. Mồi mùa 2 đúng chữ outline "Làng bắt đầu buôn bán với các làng khác…".
- Thời lượng (v2): timeline rút còn ~93s (≤ 95s) dù có đoạn nhìn lại mùa (nhịp 14).
- Liên tục với tập 9 (v2): cuốn bị cháy là **sổ kho** của chú Tào (xuất nhập gạo) và bản chép của nó ở gian đình — không phải sổ nợ của ông Lành (tập 9 có ba bản: nhà ông Lành, đình, nhà cụ Bá). Vì vậy nhịp 5 nói "kho còn bao nhiêu, ai đã nhận gạo", không nói "nhà nào còn nợ".

## Lịch sử sửa
- **v2.1 (2026-10-29)** — chỉ đổi câu dẫn nhịp 7 "Trong phần mềm" → "Trong hệ thống" theo `series/dinh-sinh/bible.md` §5 (quy định 2026-10-26). Không đổi nội dung kỹ thuật; gate không đổi.
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #2 (minor): tránh mâu thuẫn với tập 9 — nêu rõ đây là **sổ kho** của chú Tào (không phải sổ nợ có bản ở nhà cụ Bá); nhịp 5 đổi "nhà nào còn nợ" → "ai đã nhận gạo"; bỏ chú thích "(từ tập 9–10)" ở visual nhịp 2; sửa lý do chọn hook.
  - #5 (minor): nhịp 8 bỏ "chép theo ngay" → "sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện" (nhất quán với replication lag ở tập 10).
  - #9 (minor): nhịp 12 bỏ "không bao giờ mất bằng không" → "lùi về một mốc trước lúc hỏng — và dựng lại luôn tốn thời gian"; on-screen tương ứng.
  - Ghi chú QA: rút timeline từ 100s còn ~93s; cắt bớt lời ở nhịp 2, 3, 6, 10, 14.
