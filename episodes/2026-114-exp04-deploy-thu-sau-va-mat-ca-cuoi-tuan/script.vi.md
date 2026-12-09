# Script (vi) — Deploy thứ Sáu và mất cả cuối tuần

- **ID:** 2026-114-exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan
- **Phiên bản:** v1
- **Số từ (VO):** khoảng 265 từ viết (14 nhịp, chưa tính outro cố định) → **Ước lượng:** khoảng 72–80 s lời đọc (ngoại suy từ EXP-01: 334 từ ra 94,7 s; tập này rất ít số trong VO). **Phải đo lại bằng TTS thật** (`render.py --verify 3`) trước storyboard. Mục tiêu ≤ 82 s, tổng cả outro ≤ 88 s.
- **Ý chính:** Thứ Sáu không phải lỗi; rủi ro là deploy khi không có đường lui nhanh đã thử, thiếu kiểm tra và ít người trực. Đặt quy tắc theo năng lực đội, không theo ngày.
- **Cờ bắt buộc:** toàn bộ câu chuyện là **tình huống giả định/mô phỏng**; nhãn hiện trên hình ngay nhịp 1–2 và nhịp mô phỏng.

## Phương án hook
1. "Chiều thứ Sáu, một đội phát hành bản mới. Rồi cả đội mất luôn cuối tuần." (tình huống cụ thể, hiện chữ "Tình huống giả định")
2. "Thứ Sáu có phải ngày xui không? Mình không nghĩ vậy." (câu hỏi gây tranh cãi, nhưng nội dung chứng minh bằng nhịp 4–5: nguyên nhân không phải ngày)
3. "Cùng một bản lỗi: 98,3% người dùng dính, hoặc chỉ 1,3%. Khác nhau ở cách phát hành." (số mô phỏng ngay frame đầu; phải ghi "mô phỏng")
**Chọn:** #1 — lý do: đúng yêu cầu mở bằng tình huống cụ thể, không hứa điều nội dung không chứng minh; #2 dễ bị đọc là kết luận tuyệt đối; #3 nhiều số, tốn thời gian đọc.

## Kịch bản

Cấu trúc: Sự cố (1–2) → Triệu chứng (3) → Nguyên nhân (4–5) → Mô phỏng (6–8) → Bài học (9–12) → chốt (13). Outro cố định tự thêm sau nhịp cuối.

| # | Thời điểm (ước) | VO (lời đọc) | On-screen (chữ/số) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6s | Chiều thứ Sáu, một đội phát hành bản mới cho mọi người dùng cùng lúc. Rồi cả đội mất luôn cuối tuần. | "Tình huống giả định" · "Thứ Sáu 17:00 · Phát hành 100%" · "Cuối tuần: sửa lỗi" | Timeline: thứ Sáu → thứ Bảy → Chủ nhật, thanh phát hành 100% | ASSUMPTION (tình huống dựng; khớp anti-pattern "deploy to all of production at once" [S3]) |
| 2 | 6–10s | Đây là tình huống giả định, không phải sự cố có thật. | "Giả định · không tên công ty · không sự cố thật" | Nhãn lớn ở giữa | ASSUMPTION |
| 3 | 10–22s | Lỗi lan tới toàn bộ người dùng cùng một lúc. Đội muốn quay về bản cũ, nhưng cách quay lại chưa từng được thử. Một thay đổi dữ liệu cũng đã chạy rồi. Và giả định thêm: thứ Sáu, ít người trực. | "100% người dùng" · "Rollback: chưa thử" · "Thay đổi dữ liệu: đã chạy" · "Ít người trực (giả định)" | 4 thẻ hiện lần lượt, mỗi thẻ ứng một câu | ASSUMPTION; tác hại phát hành toàn bộ: FACT [S3] |
| 4 | 22–34s | Vậy thủ phạm là thứ Sáu à? Theo mình thì không. Mình không dùng số liệu theo ngày vì chưa có nguồn đáng tin để dẫn. | "Thủ phạm = thứ Sáu?" · "Không dùng số liệu theo ngày (chưa có nguồn đáng tin)" | Dấu hỏi lớn, gạch chéo chữ "thứ Sáu" | OPINION (không phải thứ Sáu); không nêu % nào |
| 5 | 34–46s | Theo mình, cái đáng sợ là phát hành một lần cho tất cả, rollback chưa thử, và thay đổi dữ liệu khó đảo ngược. Tài liệu Azure nói: rollback thay đổi database hay schema có thể phức tạp. | "3 điều đáng sợ" · trích: "Rolling back changes, especially database, schema, or other stateful component changes, can be complex." — Azure Well-Architected [S4] | Ba mục tô sáng; khung trích dẫn | FACT [S4]; "phát hành một lần = mọi khách hàng bị ảnh hưởng cùng lúc" FACT [S3]; xếp hạng "đáng sợ" là OPINION |
| 6 | 46–56s | Mình chạy mô phỏng thử, với tham số giả định. Phát hành một lần: gần như mọi người dùng dính lỗi. Triển khai dần có kiểm tra: chỉ một phần rất nhỏ. Số cụ thể ở trên hình. | "MÔ PHỎNG · 20.000 người dùng · bản lỗi 30% request" · "Phát hành 100% ngay, không rollback: 98,3%" · "Dần 5% → 25% → 100% + kiểm tra: 1,3%" | Hai thanh ngang so sánh (98,3% vs 1,3%) | FACT [S8] (mô phỏng, không phải đo thực); kết luận chỉ đúng trong tham số này |
| 7 | 56–66s | Nếu phát hiện chậm vì ít người trực, rollback xấu đi nhiều. Kiểm tra tự động theo từng bước thì không đổi. | "Phát hiện sau 30 phút → 180 phút" · "Rollback đã thử (10 phút), người phát hiện: 45,3% → 94,3%" · "Dần + kiểm tra tự động: 1,3% → 1,3%" · "chỉ trong mô phỏng" | Thanh rollback dài ra, thanh dần giữ nguyên; chú thích "mô phỏng" | FACT [S8]; "ít người trực" chỉ là điều kiện giả định; ý "thanh kiểm tra tự động không phụ thuộc người" suy ra từ cấu hình mô phỏng |
| 8 | 66–74s | Nhưng lỗi hiếm vẫn lọt qua, nên triển khai dần không phải là bảo đảm. | "Lỗi hiếm 0,3% (mô phỏng): vẫn lọt qua ngưỡng 1%" · "5/25/100 là lựa chọn của mô phỏng, không phải chuẩn" | Thanh gần bằng nhau (2,6% vs 2,8%) với phát hiện 180 phút | FACT [S8]; canary cần đủ lớn, đủ lâu: FACT [S1] |
| 9 | 74–80s | Bài học. Một: theo mình, nên thử rollback trước. Và nhớ rollback code khác rollback dữ liệu. | "1 · Thử rollback trước (theo mình)" · "Rollback code ≠ rollback dữ liệu" | Checklist mục 1 hiện | "thử rollback trước" = OPINION; "rollback code khác dữ liệu" = FACT [S4] (rollback DB/schema/stateful có thể phức tạp) |
| 10 | 80–85s | Hai: kiểm tra sau deploy và theo dõi. | "2 · Kiểm tra sau deploy + theo dõi" | Checklist mục 2 | FACT [S3] (giám sát deployment, test tự động sau deploy) |
| 11 | 85–93s | Ba: triển khai dần, có thể kèm feature flag. Cờ tắt được tính năng, nhưng theo cách mình hiểu, cờ không tự hoàn lại dữ liệu đã ghi. | "3 · Triển khai dần + feature flag" · "Cờ tắt tính năng ≠ hoàn lại dữ liệu (theo cách mình hiểu)" | Checklist mục 3 | FACT [S1][S4][S6] (triển khai dần, cờ); "không hoàn lại dữ liệu" = ASSUMPTION/suy luận từ bản chất cờ, không gán nguồn |
| 12 | 93–100s | Bốn: đổi dữ liệu theo từng bước, expand, migrate rồi contract. Đó là cách áp dụng mình suy ra, tài liệu gốc nói về interface. | "4 · Expand → Migrate → Contract" · "Áp cho schema DB = suy luận; nguồn nói về interface [S5]" | Ba pha nối mũi tên | FACT [S5] (parallel change cho interface); áp dụng cho schema = suy luận (ghi rõ trong VO và trên hình) |
| 13 | 100–108s | Theo mình, không deploy thứ Sáu chỉ là một quy ước, hữu ích như rào chắn tạm khi đội chưa có những thứ trên. Hãy đặt quy tắc theo năng lực đội, không theo ngày. | "Quy ước ≠ luật" · "Quy tắc theo năng lực đội, không theo ngày" · "Tình huống và số liệu: giả định/mô phỏng" | TakeawayCard + nguồn S3 S4 | OPINION (cả nhịp) |
| (outro) | | Follow kênh và ấn thích để không bỏ lỡ video mới! | Nhãn "Giọng đọc tạo bằng TTS (AI)" | Cảnh cuối | outro cố định `series/dinh-sinh/outro.vi.txt` |

Ghi chú thời điểm: cột thời điểm là ước tính thô theo nhịp đọc ngắn (chưa trừ khoảng lặng, chưa đo TTS). Cộng dồn ước tính (~108 s) **vượt** mục tiêu; số từ 265 thực tế quy ra khoảng 72–80 s theo đo EXP-01, nên cột này chỉ để xếp thứ tự và sẽ được thay bằng mốc thật từ `vo.json`. Nếu đo thật > 82 s: cắt theo thứ tự (a) nhịp 2 (đã có nhãn trên hình nhịp 1; vẫn phải giữ cờ giả định bằng chữ trên hình và ở nhịp 6), (b) nửa câu cuối nhịp 4, (c) nhịp 10 gộp vào nhịp 9. Không được cắt hedge của nhịp 8, 12, 13.

## Sửa sau gate lần 1
Theo `fact-check.md` (failed: 1 major, 5 minor). Chỉ đổi từ/rút gọn, không thêm khẳng định mới.
- #3 (major, nhịp 4): VO đổi thành "Mình không dùng số liệu theo ngày vì chưa có nguồn đáng tin để dẫn." (phương án 1); chữ trên hình và nhãn cập nhật tương ứng.
- #8 (nhịp 5): thêm "Theo mình," trước "cái đáng sợ".
- #11 (nhịp 7): nhãn "Rollback thủ công" đổi thành "Rollback đã thử (10 phút), người phát hiện"; VO bỏ chữ "thủ công"; giữ chú thích "chỉ trong mô phỏng".
- #15 (nhịp 9): "theo mình" gắn vào vế "thử rollback trước" (OPINION); S4 chỉ gán cho vế rollback database/schema/stateful phức tạp.
- #18 (nhịp 11): thêm "theo cách mình hiểu" cho "cờ không tự hoàn lại dữ liệu"; nhãn ASSUMPTION, không gán nguồn.
- #19 (nhịp 12): giữ nguyên nhãn "suy luận" (an toàn). Đã sửa dòng S5 trong `research/sources.md` và `research/notes.md`.
- Còn lại: `gates.fact_check` về `pending`, chờ fact-checker kiểm delta (nhịp 4, 5, 7, 9, 11; S5).
- Lưu ý: cột thời điểm và số từ chưa tính lại; thay đổi nhỏ, vẫn cần đo TTS thật.

## Code trên màn hình
Hiện bảng/thanh số lấy từ `research/code/output.txt` (không gõ tay). Không hiển thị code trong VO. Nếu storyboard muốn hiện đoạn mã mô phỏng, dùng đúng `research/code/deploy_sim.py` (Python 3.9.6, hạt giống cố định) và ghi "mô phỏng".

```text
Số liệu dùng (từ research/code/README.md, trung bình 20 lần, 20.000 người dùng):
bản lỗi 30%, phát hiện 30 phút:  A 98,3% | A2 (rollback 10 phút) 45,3% | B (5→25→100 + kiểm tra) 1,3%
bản lỗi 30%, phát hiện 180 phút: A 99,8% | A2 94,3% | B 1,3%
bản lỗi 0,3%, phát hiện 180 phút: A 6,1% | A2 2,8% | B 2,6%
```

## Takeaway (1 câu)
Thứ Sáu không phải thủ phạm; hãy có rollback đã thử, kiểm tra sau deploy và triển khai dần, rồi đặt quy tắc theo năng lực đội, không theo ngày. [OPINION]

## Thuật ngữ tiếng Anh trong VO (cho pronunciation.tsv và danh sách nghe của publish.md)
deploy, rollback, database, schema, feature flag, expand, migrate, contract, interface, code, Azure. Số trong VO: gần như không có (chỉ "Một/Hai/Ba/Bốn" của danh sách, viết chữ). Mọi số khác nằm trên hình. Azure: TTS đọc theo cột tts (Azzer), xem pronunciation.tsv. Cần chạy `en_check.py` cho từng thuật ngữ trên; không tự phiên âm kiểu Việt.

## Ghi chú cho fact-checker
- **Toàn bộ câu chuyện là giả định**; phải có nhãn trên hình (nhịp 1, 2, 6, 13) và ghi trong publish.md. Không tên công ty, không sự cố có thật.
- **Không dùng S7** (chưa mở lại). Không có thống kê theo ngày; VO nhịp 4 nói rõ là không tìm được số liệu.
- Chỗ đã đơn giản hoá: "Tài liệu Azure" = S4 (Microsoft Learn, Azure Well-Architected); câu trích trên hình là nguyên văn tiếng Anh, VO là diễn đạt lại ("có thể phức tạp"). Anti-pattern phát hành toàn bộ lấy từ S3 (trang có chú thích "will be deprecated"; nội dung đúng ở ngày truy cập).
- Chỗ suy luận cần kiểm: (1) áp expand/contract cho schema DB (S5 chỉ nói interface; VO và hình đều nói là suy luận); (2) "cờ không hoàn lại dữ liệu đã ghi" (suy từ bản chất); (3) "rollback chưa thử thì không tin được" (OPINION dựa trên "rollback drills" ở S4; nguồn không nêu tần suất); (4) nhịp 7: "kiểm tra tự động không đổi khi phát hiện chậm" là hệ quả cấu hình mô phỏng, chỉ đúng trong mô phỏng.
- Điều tránh có chủ đích: không nói "ngành đồng thuận / AWS / Google / Azure khuyên đừng deploy thứ Sáu"; không nói "rollback luôn đủ"; không nói "canary bảo đảm bắt lỗi"; 5/25/100 ghi rõ là lựa chọn của mô phỏng; mô phỏng không mô hình hoá migration không đảo ngược (ý này lấy từ S4, không từ S8).
- Hedge không được cắt về sau: "giả định/mô phỏng", "không phải bảo đảm", "suy luận", "theo mình/quy ước".
- Hotfix khẩn cấp (S4, notes mục 8) không đưa vào VO vì thời lượng; nếu storyboard thêm chữ thì cần thêm vào delta fact-check.
