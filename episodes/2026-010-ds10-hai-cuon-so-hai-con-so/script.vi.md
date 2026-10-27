# Script (vi) — Hai cuốn sổ, hai con số

- **ID:** 2026-010-ds10-hai-cuon-so-hai-con-so
- **Series:** Chuyện làng Đình Sinh — tập 10/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.2
- **Số âm tiết (VO):** ~320 → **Ước lượng:** ~87–90s
- **Ý chính:** Bản chép luôn đi sau bản chính một chút; chỉ một nơi được ghi, và ai vừa ghi thì nên tra ở chính nơi đó.

## Phương án hook
1. (Hình) Bà Hai giơ tờ biên nhận "đã trả", tay kia chỉ vào sổ ở đình ghi "còn nợ". VO: "Sáng trả nợ rồi. Chiều, sổ vẫn bảo còn nợ."
2. "Hai cuốn sổ của cùng một làng — mỗi cuốn nói một con số."
3. "Bà Hai không quỵt nợ. Cuốn sổ chỉ chưa biết thôi."
**Chọn:** #1 — tình huống cụ thể, có đối chứng ngay trong khung hình (biên nhận vs. sổ), được giải thích ở nhịp 5–7.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Sáng trả nợ rồi. Chiều, sổ vẫn bảo còn nợ. | **Sáng: đã trả · Chiều: "còn nợ"** | Bà Hai đứng trước đình, một tay cầm biên nhận đóng dấu, tay kia chỉ vào dòng "còn nợ". | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có một nghìn người. Sổ nợ giờ có ba bản: nhà ông Lành, ở đình, và nhà cụ Bá. | Cartouche: **Làng Đình Sinh · 1.000 người** · `3 bản sổ` | Ba cuốn sổ ở ba mái nhà (như tập 9); Cam chạy giữa ba nơi với trang giấy mới. | ASSUMPTION |
| 3 | 10–16s | Lúc ít việc: tối nào Cam cũng chép kịp. Sáng ra, ba bản như một. | **Ít việc — ba bản như một** | Cam chép xong, thổi đèn; ba cuốn sổ cùng một dòng mực. | ASSUMPTION |
| 4 | 16–24s | Lúc một nghìn người: trang mới chất thành chồng. Bản ở đình chậm nửa ngày, có hôm cả ngày. | **1.000 người — bản đình chậm nửa ngày** | Chồng trang giấy cao dần trên tay Cam; mặt trời lặn mà chồng giấy chưa vơi. | ASSUMPTION |
| 5 | 24–34s | Bà Hai trả nợ ở nhà ông Lành. Chiều ra đình tra: vẫn còn nợ. Người khác thấy thế, ghi luôn vào bản ở đình. Thế là ba cuốn lệch nhau thật. | **Ghi ở nhiều nơi → ba sổ lệch nhau** | Bà Hai cau mày; một người cầm bút ghi thẳng vào sổ đình; ba cuốn sổ, cùng dòng "Bà Hai", ba con số. | ASSUMPTION |
| 6 | 34–48s | Ông Lành ra luật: chỉ sổ chính nhà ông được ghi. Hai bản kia chép theo, chỉ để tra. Ai vừa trả nợ thì tra ngay ở sổ chính. Cái giá: trước nhà ông Lành, hàng người lại dài ra. | **Chỉ sổ chính được ghi** · *2 bản kia: chỉ để tra* · **Giá:** sổ chính gánh nhiều việc | Biển gỗ trước nhà ông Lành: "Ghi sổ tại đây"; ở đình: "Chỉ tra". Hàng người trước nhà ông Lành dài ra — gợi lại hàng người trước nhà cụ Bá ở tập 1. | ASSUMPTION |
| 7 | 48–54s | *(tiếng mõ)* Trong hệ thống, khoảng chậm của bản ở đình gọi là **replication lag** — độ trễ sao chép. | **REPLICATION LAG** · độ trễ sao chép | Tờ giấy lật sang mặt sau. Mũi tên chép từ `Primary` sang `Replica` có một đồng hồ cát; biểu tượng Cam cầm chồng giấy trên mũi tên. | FACT [S2][S1] |
| 8 | 54–60s | Luật của ông Lành có tên: **leader–follower**. Một máy chính nhận mọi lệnh ghi. Các máy theo chép lại, và trả lời câu hỏi đọc. | `leader` (= primary): nhận ghi · `follower` (= replica): chép theo, phục vụ đọc | Ô `Leader` có biểu tượng sổ nhà ông Lành; hai ô `Follower` có biểu tượng sổ đình, sổ nhà cụ Bá. | FACT [S1][S4][S6][S7] |
| 9 | 60–67s | Đọc ở máy theo có thể ra số cũ. Nhưng nếu thôi ghi mới, sớm muộn mọi bản sẽ khớp: nhất quán sau cùng — **eventual consistency**. | nhất quán sau cùng (`eventual consistency`) = rồi sẽ khớp | Hai con số khác nhau ở hai ô dần chuyển về cùng một số. | FACT [S5][S8][S3] |
| 10 | 67–74s | Còn ai vừa ghi thì phải thấy ngay điều mình ghi: **read-your-writes**. Cách đơn giản: đọc lại ở máy chính. | `read-your-writes` · ghi xong → đọc ở `Leader` | Biểu tượng bà Hai: mũi tên ghi vào `Leader`, mũi tên đọc cũng quay về `Leader`. | FACT [S3][S9][S8][S5] |
| 11 | 74–78s | Cái giá: mọi lệnh ghi vẫn dồn vào một máy. | **Giá:** leader gánh mọi lệnh ghi | Ô `Leader` có hàng đợi dài dần. | FACT [S4][S7] |
| 12 | 78–82s | Khác với làng ở chỗ: máy chép tự động, thường rất nhanh. Nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa — và nhanh đến mấy cũng chưa phải ngay lập tức. | **Khác với làng:** thường rất nhanh — nhưng không bằng 0, và có thể tụt xa khi quá tải | Đồng hồ cát thu nhỏ thành tích tắc, vẫn còn một hạt cát rơi; bên cạnh, một ô `Follower` quá tải có đồng hồ cát to trở lại. | FACT [S2][S1] |
| 13 | 82–87s | Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó. | Cartouche đỏ son: *"Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó."* | Quay về mặt trước tờ tranh: ba cuốn sổ, cùng một dòng mực; con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 87–90s | Nhưng rồi… lụt về, nhà ông Lành ngập. | **Tập sau:** Sổ chính ngập nước | Nước dâng tới bậc cửa nhà ông Lành; cuốn sổ chính đặt trên chạn cao. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `replication lag`, `leader`, `follower`, `primary`, `replica`, `eventual consistency`, `read-your-writes`.

## Takeaway (1 câu)
Bản sao luôn đi sau bản chính một chút: chỉ cho một nơi nhận ghi, chấp nhận bản sao có thể cũ, và ai vừa ghi thì đọc lại ở nơi chính.

## Ghi chú cho fact-checker
- Các mốc 1.000 người, "nửa ngày", "cả ngày" là **minh hoạ**; độ trễ trong máy ngắn hơn rất nhiều (nhịp 12).
- Nhịp 5: "người khác ghi luôn vào bản ở đình" minh hoạ vì sao cần một nơi duy nhất nhận ghi (S1: "allowing only one server to modify the data"). Không đi vào multi-leader / xử lý xung đột.
- Nhịp 10 — **suy luận**, không có câu nguyên văn: "đọc lại ở máy chính" cho read-your-writes. Căn cứ: mọi lệnh ghi diễn ra ở primary (S4), và chỉ đọc từ secondary mới có thể ra dữ liệu cũ (S5: "All read preference modes except primary may return stale data"). Footnote của S5 có ngoại lệ: ngay sau khi đổi primary, client nối vào primary cũ có thể thấy dữ liệu cũ — ngoại lệ này thuộc tập 11–12, không nói ở đây. Nguồn trực tiếp (v2): S9 — Brewer 2012 mô tả Facebook: sau khi người dùng cập nhật, "the update goes to the master copy directly as do all the user’s reads for a short time". Dùng "cách đơn giản", không nói "cách duy nhất" (vd. MongoDB có causal-consistent session, S8).
- Nhịp 12 (v2): bỏ con số và tên sản phẩm. "Thường rất nhanh" và "máy theo yếu hay quá tải thì tụt lại xa" dựa trên S2 (độ trễ nhỏ "assuming the standby is powerful enough to keep up with the load" — tức là khi standby không theo kịp thì trễ lớn hơn) và S1 (async "allow some delay… slightly stale results"). Không nêu con số nào.
- Nhịp 9: định nghĩa eventual consistency theo Vogels (S3) — "nếu không có cập nhật mới". Trong lúc vẫn còn ghi, các bản có thể tiếp tục lệch.
- Hình ảnh tiến hoá: ba bản sổ và Cam chép sổ (tập 9), biên nhận đóng dấu (tập 6), hàng người dài gợi lại bottleneck (tập 1).
- Thuật ngữ theo `docs/glossary.md`: "độ trễ sao chép", "nhất quán sau cùng (eventual consistency)"; nhịp 8 ghi rõ `leader` = primary, `follower` = replica để người xem không tưởng là bốn khái niệm.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` v1 (failed, 1 major · 2 minor): **major** nhịp 12 bỏ con số "dưới một giây" và tên PostgreSQL, dùng cách nói của fact-checker (thường rất nhanh, nhưng không bằng 0 và có thể tụt xa khi quá tải); nhịp 8 thêm `leader (= primary)` · `follower (= replica)`; nhịp 10 thêm nguồn trực tiếp S9 (Brewer 2012, ví dụ Facebook đọc từ master sau khi ghi); nhịp 9 dùng thuật ngữ glossary; dồn mốc thời gian để kết thúc ≤ 90s.
- **v2.1 (2026-10-27)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
- **v2.2 (2026-10-27)** — theo yêu cầu: dân số làng giữ ở 1.000 người (trước 1.500). Nhịp 2 và 4 (VO, on-screen). Không đổi khẳng định kỹ thuật. Tạo lại VO; fact-check re-check.
