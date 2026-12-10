# Fact-check — 2026-114-exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-09
- **Kết quả:** lần 1 failed (1 major, 5 minor); lần 2 passed (xem cuối file)

Đã tự mở lại S1, S2, S3, S4, S5, S6 (WebFetch/curl, 2026-12-09) và chạy lại code. S7 không dùng trong script (đúng).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Tình huống thứ Sáu 17:00, phát hành 100%, mất cuối tuần | Nhịp 1-3 VO + hình | ASSUMPTION | S3 (anti-pattern) | verified (nhãn "giả định" có trên hình nhịp 1, 2, 3, 13) | — | Giữ nhãn trên hình |
| 2 | Phát hành toàn bộ lỗi thì mọi khách hàng bị ảnh hưởng cùng lúc | Nhịp 3, 5 | FACT | S3 | verified (nguyên văn anti-pattern) | — | |
| 3 | "Mình không tìm được số liệu nào về sự cố theo ngày trong tuần" | Nhịp 4 VO + hình | FACT (về quá trình tìm) | sources.md | partially | **major** | sources.md ghi "không tìm được và không tìm kiếm số liệu hạng A/B nào": chưa có bằng chứng đã tìm. Câu này khẳng định một hành động tìm kiếm. Sửa VO thành "Mình không dùng số liệu theo ngày vì chưa có nguồn đáng tin để dẫn", hoặc researcher ghi lại truy vấn/nguồn đã tìm vào sources.md rồi mới giữ "không tìm được" |
| 4 | "Theo mình thì không [phải thủ phạm thứ Sáu]" | Nhịp 4 | OPINION | — | verified (đã gắn "theo mình") | — | |
| 5 | Không gán "khuyên đừng deploy thứ Sáu" cho nguồn nào | Toàn script | — | S1-S6 | verified: không câu nào gán; S4 và S3 không có chữ Friday/ngày trong tuần. S1 chỉ nhắc "Monday" như ví dụ so sánh ngày làm việc/cuối tuần, không liên quan | — | |
| 6 | Azure: rollback thay đổi database/schema "có thể phức tạp"; trích EN trên hình | Nhịp 5 | FACT | S4 | verified, nguyên văn: "Rolling back changes, especially database, schema, or other stateful component changes, can be complex." Trang updated_at 2026-07-30 | — | |
| 7 | "Phát hành một lần = mọi khách hàng bị ảnh hưởng cùng lúc" | Nhịp 5 | FACT | S3 | verified | — | |
| 8 | Xếp hạng "3 điều đáng sợ" | Nhịp 5 | OPINION | — | verified về nhãn trong bảng nhưng VO "Cái đáng sợ là..." không có dấu hiệu ý kiến | minor | Thêm "theo mình" trước "cái đáng sợ" |
| 9 | Mô phỏng: 20.000 người dùng, bản lỗi 30% request, 98,3% vs 1,3% | Nhịp 6 hình | FACT (mô phỏng) | S8 | verified (output chạy lại khớp) | — | Giữ chữ "MÔ PHỎNG" cạnh số |
| 10 | Phát hiện 30 -> 180 phút: rollback 45,3% -> 94,3%; dần + kiểm tra 1,3% -> 1,3% | Nhịp 7 hình | FACT (mô phỏng) | S8 | verified | — | |
| 11 | "Rollback thủ công xấu đi nhiều; kiểm tra tự động không đổi" | Nhịp 7 VO | FACT (mô phỏng) | S8 | verified, chỉ đúng trong cấu hình mô phỏng (B không phụ thuộc detect nhờ ngưỡng 1%, MIN_REQ 100) | minor | Nhãn "Rollback thủ công" dễ hiểu sai: A2 là rollback đã thử 10 phút, "thủ công" ở đây là phát hiện bởi người. Đổi nhãn thành "Rollback đã thử, người phát hiện" và giữ chú thích "chỉ trong mô phỏng" trên hình |
| 12 | Lỗi hiếm 0,3% lọt ngưỡng 1%: B 2,6% vs A2 2,8% (detect 180) | Nhịp 8 | FACT (mô phỏng) | S8 | verified (511 vs 561 người) | — | |
| 13 | Canary cần đủ lớn, đủ lâu | Nhịp 8 (ghi chú) | FACT | S1 | verified: "sizeable and last long enough to be representative" | — | |
| 14 | "5/25/100 là lựa chọn của mô phỏng, không phải chuẩn" | Nhịp 8 hình | FACT | S8 | verified (STAGES trong code; S1/S4 không quy định số) | — | |
| 15 | Rollback code khác rollback dữ liệu; thử rollback trước | Nhịp 9 | FACT / OPINION | S4 | partially: S4 nêu rollback DB/stateful phức tạp (đủ cho "khác"); "rollback drills" chỉ xuất hiện trong ngữ cảnh Azure Functions ("not a substitute for ... rollback drills"), và "staging mirror production". Không có câu "hãy thử rollback trước" | minor | Gắn "theo mình" cho "thử rollback trước"; chỉ gán S4 cho vế rollback DB phức tạp |
| 16 | Kiểm tra sau deploy và theo dõi | Nhịp 10 | FACT | S3 | verified (monitor deployments + post-deployment automated testing) | — | |
| 17 | Triển khai dần, feature flag giúp kiểm soát/tắt nhanh | Nhịp 11 | FACT | S1, S4, S6 | verified (S4: "quickly roll back deployment"; S6 tách release khỏi deploy) | — | |
| 18 | "Cờ tắt tính năng, nhưng không tự hoàn lại dữ liệu đã ghi" | Nhịp 11 VO + hình | ASSUMPTION/suy luận | không (S6 không bàn dữ liệu, đã kiểm) | partially: đúng về logic nhưng không có nguồn và VO trình bày như sự thật | minor | Thêm "theo cách mình hiểu" hoặc cụm "suy ra từ cách cờ hoạt động"; không gán S6 |
| 19 | Expand -> Migrate -> Contract; áp cho schema DB là suy luận | Nhịp 12 | FACT + suy luận | S5 | verified và được gắn nhãn đúng cả VO lẫn hình. Phát hiện: trang S5 có đoạn "Database refactoring ... Most database refactorings follow the parallel change pattern", nên nhãn "suy luận" thậm chí quá thận trọng; sources.md S5 ghi "bài không nói schema" là sai | minor | Giữ nhãn hiện tại (an toàn) nhưng researcher sửa sources.md S5. Nếu muốn mạnh hơn: "Fowler cũng nhắc database refactoring theo mẫu này" (kèm trích) |
| 20 | "Không deploy thứ Sáu chỉ là một quy ước, rào chắn tạm khi đội chưa có những thứ trên; đặt quy tắc theo năng lực đội" | Nhịp 13 | OPINION | — | verified (đã gắn "Theo mình", không gán nguồn) | — | |
| 21 | Không nêu thống kê theo ngày, không nói "ngành đồng thuận" | Toàn script | — | — | verified (không có) | — | |
| 22 | Hotfix khẩn cấp không đưa vào | Script | — | S4 | ghi nhận: "không deploy lúc nào" không tuyệt đối; VO nhịp 13 gọi là "quy ước", không tuyệt đối | — | Nếu storyboard thêm chữ về hotfix, cần delta fact-check |

## Code
- File: `research/code/deploy_sim.py` · Môi trường: `python3 -I`, Python 3.9.6, stdlib · Kết quả chạy: output giống hệt `research/code/output.txt` (diff rỗng) · Khớp lời nói: có (98,3/1,3; 45,3/94,3/1,3; 2,6/2,8; tham số 20.000, 30%, 30/180, 5-25-100, ngưỡng 1%).
- Giới hạn cần giữ: mô phỏng không mô hình hoá migration không đảo ngược; "B không đổi khi detect dài" là hệ quả cấu hình. Số trong script/hình phải ghi "mô phỏng".

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 mở bằng tình huống giả định, nhãn trên hình; tiêu đề "Deploy thứ Sáu và mất cả cuối tuần" được thể hiện là tình huống giả định, không hứa số liệu theo ngày. Cần đảm bảo tiêu đề/caption publish không ngụ ý sự cố có thật.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (không công ty, tên, sự cố thật)
- [x] Ẩn danh: toàn bộ là giả định, đã ghi nhãn; không cần checklist EXPERIENCE
- [x] Không phải nội dung SEC; không có exploit

## Tổng kết
- Blocker: 0 · Major: 1 (#3) · Minor: 5 (#8, #11, #15, #18, #19)
- Gate: **failed** cho tới khi sửa #3 (scriptwriter/researcher), sau đó re-check delta. Nên sửa luôn các minor.

---

# Lần 2 (2026-12-09) — kết quả: **passed** (0 blocker, 0 major, 0 minor mở)

Fact-checker độc lập, không sửa script. Tự mở lại trang Fowler ParallelChange (S5) bằng WebFetch; chạy lại `python3 -I research/code/deploy_sim.py` (Python 3.9.6): output giống hệt `output.txt` (diff rỗng).

## Kiểm S5 đã sửa
Trang xác nhận: tác giả Danilo Sato, 13 May 2014; "Existing clients will continue to consume the old version"; mục "Database refactoring" có "Most database refactorings follow the parallel change pattern" và "schema" xuất hiện 2 lần chỉ ở mục này; không có chữ "rollback/roll back". Dòng S5 trong sources.md và notes.md mục 7 khớp trang. (Ghi chú nhỏ không ảnh hưởng script: cụm "cho phép phát hành ở bất kỳ pha nào" trong S5 không được kiểm lại lần này vì VO không dùng.)

## Kiểm lại các điểm lần 1
| # | Xử lý | Verdict |
|---|---|---|
| 3 | Nhịp 4 VO: "Mình không dùng số liệu theo ngày vì chưa có nguồn đáng tin để dẫn." Không còn khẳng định đã tìm kiếm; hình khớp ("chưa có nguồn đáng tin") | resolved |
| 8 | Nhịp 5: "Theo mình, cái đáng sợ là..." có dấu hiệu ý kiến | resolved |
| 11 | Nhịp 7: nhãn "Rollback đã thử (10 phút), người phát hiện"; VO không còn "thủ công"; giữ "chỉ trong mô phỏng"; số 45,3/94,3/1,3 khớp output | resolved |
| 15 | Nhịp 9: "theo mình" gắn "thử rollback trước"; vế "rollback code khác dữ liệu" gán S4 (rollback DB/schema/stateful phức tạp), chấp nhận được như đơn giản hoá, không phát biểu quá nguồn | resolved |
| 18 | Nhịp 11: "theo cách mình hiểu" cả VO và hình; không gán nguồn | resolved |
| 19 | Nhịp 12: nhãn suy luận giữ nguyên ở VO và hình; S5 đã đúng trang | resolved |

## Kiểm toàn bộ VO sau sửa
- Không có câu mới không nguồn: các thay đổi chỉ là hedge/rút gọn. Mọi số chỉ nằm trên hình, đều có trong output.txt (98,3/1,3; 45,3/94,3; 2,6/2,8; 20.000, 30%, 0,3%, 1%, 5/25/100) và ghi "mô phỏng".
- Nhãn chữ trên hình khớp VO ở nhịp 3-13. Nhãn giả định có ở nhịp 1, 2, 6, 7, 13.
- Trích Azure S4 trên hình nguyên văn (đã verified lần 1, nguồn S4 vẫn như cũ). Không có thống kê theo ngày, không "ngành đồng thuận", không PII/công ty/sự cố thật; không phải nội dung SEC.
- Hook #1 và tiêu đề được nội dung chứng minh (tình huống giả định, có nhãn).

## Lưu ý không chặn gate (cho các bước sau)
- Cột thời điểm/số từ trong script chưa tính lại và header ghi "v1": phải đo TTS thật (đã ghi trong script).
- Nếu storyboard thêm chữ về hotfix hoặc số mới: cần delta fact-check. Caption/publish không được ngụ ý sự cố có thật.
- sources.md mục "Không tìm được nguồn" vẫn ghi "không tìm kiếm số liệu ... nào"; VO không còn phụ thuộc câu đó nên không lỗi.

Tổng: Blocker 0 · Major 0 · Minor 0. Gate: **passed**.

---

## Cập nhật sau gate (production, 2026-12-09)
- **Đo TTS thật** (Hải Đăng, `--outro --verify 3`): lời đọc 13 nhịp kết thúc 82,40 s, outro 83,00–85,80 s, tổng 85,8 s. Mục tiêu ≤ 82 s vượt 0,4 s; tổng ≤ 88 s đạt. **Không cắt cụm nào** (kể cả nhịp 2, nửa câu cuối nhịp 4, nhịp 10): script giữ nguyên chữ đã pass, không xoá hedge nào ở nhịp 8, 12, 13. Nếu chủ kênh muốn đúng ≤ 82 s thì cắt nhịp 2 theo thứ tự trong script (cờ giả định vẫn còn trên hình suốt phim) và render lại TTS.
- **Chữ mới trên hình cần delta fact-check:** xem bảng "Chữ trên màn hình" đầu `storyboard.md` (dòng đánh dấu MỚI): cờ "Tình huống giả định · mô phỏng"; nhãn trục Thứ Sáu/Thứ Bảy/Chủ nhật; ba mục nhịp 5 chép từ VO; nhãn nguồn "Azure Well-Architected [S4]"; thang trục 0%/50%/100% và 0%/1%/2%/3%; "Phát hiện sau 180 phút"; "ngưỡng 1%"; dòng "Nguồn: AWS Well-Architected (S3), Azure Well-Architected (S4)". Không có số mới ngoài `output.txt`; không có khẳng định mới.

## Delta chữ trên hình (2026-12-09, sau dựng video)

Phương pháp: đối chiếu bảng "Chữ trên màn hình" của `storyboard.md` với script đã pass, S3/S4 trong `research/sources.md`, `research/code/output.txt`; trích frame thật từ `exports/exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan.vi.mp4` (t=1, 30, 33, 42, 52, 76, 84 s). Không sửa nội dung.

| Chữ mới | Kết quả | Mức |
|---|---|---|
| Cờ "Tình huống giả định · mô phỏng" | Có ở mọi frame đã xem (kể cả outro, y~262-322, căn giữa). Khớp ASSUMPTION nhịp 1/2/13. | OK |
| Nhãn trục "Thứ Sáu · Thứ Bảy · Chủ nhật" | Đúng visual nhịp 1; không thêm khẳng định (cột chỉ ở thứ Sáu). | OK |
| Nhịp 5, ba mục | Chép đúng VO nhịp 5, nằm dưới "3 điều đáng sợ" (là OPINION "Theo mình" trong VO). "Phát hành một lần cho tất cả" khớp anti-pattern S3. "Rollback chưa thử" khớp S4 (rollback drills) và là tiền đề giả định của tập. "Thay đổi dữ liệu khó đảo ngược": S4 chỉ nói rollback DB/schema/stateful "can be complex"; "khó đảo ngược" mạnh hơn "phức tạp" một chút, nhưng nằm trong khung ý kiến "đáng sợ" và ngay dưới thẻ trích S4 nguyên văn, không có "luôn/không thể". Không tuyệt đối. | minor |
| "Azure Well-Architected [S4]" | Đúng nguồn: câu trích khớp S4 nguyên văn (đã xem frame 33,2 s: "...can be complex."). Nhãn chỉ gắn cho thẻ trích, không gắn cho ba mục phía trên. | OK |
| Thang trục 0/50/100% và 0/1/2/3% | Chiều dài thanh khớp thang (98,3% kết thúc x~888; 2,8%/2,6% ở x~852/804 trên thang 180-900). | OK |
| "ngưỡng 1%" + vạch | Khớp THRESHOLD=0.01 trong `output.txt`. Có "(mô phỏng)" cùng trang. | OK |
| "Phát hiện sau 180 phút" | Khớp khối `detect=180 phút`, bug_rate=0,3%. | OK |
| Số 98,3/1,3/45,3/94,3/2,8/2,6 | Khớp `output.txt` (A, B, A2 ở 30/180 phút; A2 2,8% và B 2,6% ở bug 0,3%/180). Nhãn "Rollback đã thử (10 phút), người phát hiện" = A2, "Dần + kiểm tra tự động" = B: đúng. | OK |
| Dòng "Nguồn: AWS Well-Architected (S3), Azure Well-Architected (S4)" | Tên đúng với S3, S4. Lưu ý: S3/S4 KHÔNG bàn về thứ Sáu và không khuyên đừng deploy thứ Sáu; dòng nguồn đặt ngay dưới "Quy tắc theo năng lực đội, không theo ngày" (nhịp 13 là OPINION cả nhịp) nên người xem có thể hiểu nguồn ủng hộ kết luận đó. Nguồn chỉ hỗ trợ các ý rollback/triển khai dần/phát hành một lần. | minor |

Kết luận: **passed**, không có blocker/major; `gates.fact_check` giữ nguyên. Hai mục minor (không bắt buộc):
1. Dòng nguồn nhịp 13: đề xuất đổi chuỗi thành "Nguồn cho các ý về rollback và triển khai dần:" / "AWS Well-Architected (S3), Azure Well-Architected (S4)" (hoặc tách dòng nguồn khỏi dòng "Quy tắc theo năng lực đội...").
2. "Thay đổi dữ liệu khó đảo ngược" có thể đổi "khó đảo ngược" thành "khó rollback" cho sát S4; không bắt buộc vì đã đứng dưới cờ ý kiến "đáng sợ".

## Delta lần 2: 2 chuỗi đã áp (2026-12-09)
Đã áp đúng hai đề xuất minor ở "Delta chữ trên hình", không đổi gì khác:
1. Nhịp 13 dòng nguồn: nay là "Nguồn cho các ý về rollback và triển khai dần:" / "AWS Well-Architected (S3), Azure Well-Architected (S4)", để không ngụ ý hai nguồn ủng hộ kết luận "Quy tắc theo năng lực đội, không theo ngày".
2. Nhịp 5: "Thay đổi dữ liệu khó đảo ngược" nay là "Thay đổi dữ liệu khó rollback" (sát S4 "can be complex"). Lời đọc/phụ đề nhịp 5 vẫn nói "khó đảo ngược" (VO không đổi); fact-checker xem lại nếu muốn đồng bộ chữ với lời.
Gate fact_check không đổi.

## Sửa theo phản hồi người nghe 2026-12-09
Chủ kênh nghe thử và phản hồi hai điểm về giọng đọc. Không đổi nội dung kỹ thuật nào khác.
1. **Delta VO cần fact-check lại: thêm đúng 1 từ "migrate" ở nhịp 12.** Trước: "Bốn: đổi dữ liệu theo từng bước, expand rồi contract." Nay: "Bốn: đổi dữ liệu theo từng bước, expand, migrate rồi contract." Lý do: chữ trên hình/storyboard đã là "4 · Expand → Migrate → Contract" (đủ ba pha) nhưng lời đọc bỏ pha giữa; nay VO, phụ đề ("expand, migrate rồi contract.") và hình khớp nhau. Đối chiếu S5 (Fowler, ParallelChange): ba pha expand / migrate / contract; câu hedge "Đó là cách áp dụng mình suy ra, tài liệu gốc nói về interface" giữ nguyên. Cần fact-checker xác nhận delta.
2. Cách đọc "Azure" (chỉ TTS): chữ trên hình/VO/phụ đề vẫn là "Azure"; cột `tts` của `pronunciation.tsv` đổi thành "Azzer" để giọng đọc /ˈæʒər/. Không đổi nội dung. Thêm `migrate`, `interface` vào `pronunciation.tsv`.
3. Độ dài đo lại: 13 nhịp kết thúc 83,12 s, outro 83,72–86,52 s, tổng 86,52 s (≤ 88 s đạt); phim 88,0 s. Không cắt chữ nào (hedge nhịp 8, 12, 13 giữ nguyên). Nhịp 5 VO vẫn "khó đảo ngược" (chưa đổi, hình là "khó rollback").

## Delta phản hồi người nghe (fact-check lại, 2026-12-09)
Phương pháp: tự đối chiếu `assets/audio/vo.vi/vo.json`, `script.vi.md`, `series/dinh-sinh/outro.vi.txt`, `pronunciation.tsv`, SRT, frame và ASR trên mp4. Không sửa nội dung.

| # | Kiểm | Kết quả | Mức |
|---|---|---|---|
| 1 | `text` 14 nhịp so cột VO của script (tự động, từng nhịp) và outro so `outro.vi.txt` | Khớp 13/13 và outro; không có chữ lạ/bị thay. `tts_text` = `text` ở mọi nhịp, trừ nhịp 5 (duy nhất "Azure" thành "Azzer", đúng chủ đích) | OK |
| 2 | `pronunciation.tsv` toàn bộ | 12 dòng + header, mỗi dòng đủ 4 cột, không chồng/hỏng nội dung; các dòng khác để nguyên chữ; chỉ Azure có tts khác. Hình và outro không bị thay | OK |
| 3 | Hedge/cờ/OPINION nhịp 4, 5, 8, 9, 12, 13 trong VO | Còn nguyên ("Theo mình thì không", "Theo mình, cái đáng sợ", "không phải là bảo đảm", "theo mình, nên thử rollback trước", "cách áp dụng mình suy ra, tài liệu gốc nói về interface", "Theo mình, không deploy thứ Sáu chỉ là một quy ước"). Trên hình: cờ "Tình huống giả định · mô phỏng" ở cả 3 frame; "(theo mình)", "(theo cách mình hiểu)", "Quy ước ≠ luật" còn | OK |
| 4 | "migrate" khớp S5 | Mở lại martinfowler.com/bliki/ParallelChange.html: "three distinct phases: expand, migrate, and contract". VO nay đủ ba pha, khớp hình và nguồn; hedge suy luận cho schema DB giữ nguyên | OK |
| 5 | SRT | `captions/` và `exports/` giống hệt nhau; 39 cue khớp VO từng chữ, mốc thời gian khớp `vo.json` (nhịp 12: 66,98 s; outro 83,72 s). Cue 33 "expand, migrate rồi contract." | OK |
| 6 | Bản dựng sau render lại | mtime: vo.json 17:05:05, SRT 17:06:36, mp4 17:07:23 (sau cả hai); mp4 dài 88,0 s. ASR trên mp4 nghe đúng đủ chữ mới (xem 7) | OK |
| 7 | Frame mp4 ở 30 s, 70 s, 84 s | 30 s: ba mục nhịp 5 + phụ đề "Tài liệu Azure nói: rollback thay đổi", chữ vẫn "Azure". 70 s: danh sách 1-4, "Expand → Migrate → Contract", phụ đề "expand, migrate rồi contract.". 84 s: "Quy ước ≠ luật", dòng nguồn đã sửa, "Follow", nhãn TTS (AI). Căn giữa ổn | OK |
| 8 | ASR whisper-medium (vi) trên mp4 | Nghe đúng: Azure (29,5 s), rollback, database, schema, feature flag, "Expand, migrate rồi contract" (68,8-71,0 s), interface, outro "Follow kênh và ấn thích để không bỏ lỡ video mới". Lỗi ASR nhỏ không phải lỗi VO: "mô phòng", "bào đảm", "Hiếu ích". Đoạn cuối 87,3-91,8 s "Hãy subscribe cho kênh..." là ảo giác của Whisper trên đoạn gần lặng (mean -48 dB), không có trong VO/vo.json | OK |
| 9 | Nhịp 5: VO "khó đảo ngược" vs hình "khó rollback" | Vẫn lệch chữ, đã ghi ở lần trước; VO không tuyệt đối, đứng sau "Theo mình" | minor (không bắt buộc) |

**Giới hạn:** ASR (vi) chép ra chữ "Azure" nên không chứng minh được âm /ˈæʒər/ ("át-zơ") thật sự đúng; `pronunciation.tsv` cũng ghi "chưa nghe". Việc này vẫn là của người nghe (chủ kênh); nếu "Azzer" vẫn sai, thử biến thể khác chỉ ở cột tts, chữ giữ "Azure".

**Kết luận: passed.** Blocker 0, Major 0, Minor 1 (mục 9, đã biết). `gates.fact_check: passed`.
