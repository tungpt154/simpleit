# Fact-check — 2026-011-ds11-so-chinh-ngap-nuoc

- **Script đã kiểm:** script.vi.md (v1; re-check v2 và v2.1 ở cuối file)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed (0 blocker · 0 major · 3 minor — nên sửa minor trước storyboard)

Phương pháp: tải lại S1–S7, đối chiếu nguyên văn (MySQL qua WebFetch). Mọi câu trích **có thật, đúng nguyên văn**, kể cả "The amount of data loss is proportional to the replication delay at the time of failover", "The minimum wait time is the round-trip time between primary and standby", câu STONITH/old primary.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Lụt, 2.000 người, ngày 1/2/3, cụ Bá cho lấy bản đình làm sổ chính, bản đình thiếu dòng bác Thiết trả nợ | VO nhịp 1–5 | ASSUMPTION | — | hư cấu; mapping đúng: dòng đã ghi ở sổ chính (đã "báo xong") nhưng chưa chép = acknowledged write bị mất khi failover với async | — | — |
| 2 | "Làng lập luật: ba buổi không có tin sổ chính thì coi như hỏng; chỉ cụ Bá được quyết đổi. Từ nay, ghi dòng nào, Cam chép ngay sang đình, có biên nhận mới báo 'đã ghi'." + visual "dân đứng đợi lâu hơn trước nhà ông Lành" | VO + visual nhịp 6 | ASSUMPTION | — | **Lệch dòng thời gian**: ở thời điểm này nhà ông Lành đang ngập và **sổ đình đã là sổ chính** (nhịp 4). "Chép ngay sang đình" và "đợi trước nhà ông Lành" ngụ ý sổ chính vẫn ở nhà ông Lành → người xem lẫn ai là primary, và hơi chạm vào mầm tập 12 theo hướng sai (nếu luật đồng bộ áp dụng với nhà ông Lành là chính thì tập 12 khó xảy ra như kể). | minor | VO: "Từ nay, ghi dòng nào vào sổ chính, Cam chép ngay sang một bản khác, có biên nhận mới báo 'đã ghi'." Visual: dân đợi lâu hơn **trước đình** (sổ chính hiện tại), Cam chạy giữa đình và nhà cụ Bá. |
| 3 | "chuyển sang bản dự phòng khi bản chính hỏng gọi là failover" | VO + on-screen nhịp 7 | FACT | S1, S7 | verified (PG "If the primary server fails then the standby server should begin failover procedures"; Azure "can fail over to the secondary region for writes") | — | — |
| 4 | "Để biết máy chính còn sống, các máy gửi tín hiệu đều đặn — heartbeat. Quá hạn không thấy, coi như hỏng." | VO + on-screen nhịp 8 | FACT (suy luận) | S5, S1 | verified — **suy luận hợp lý và đủ căn cứ**: S5 "Show a server is available by periodically sending a message…", "Timely detection of server failures is important…", "All the listening servers wait for the timeout interval"; S1 heartbeat "to continually verify… the viability of the primary". "Coi như" (không phải "là") được chọn đúng, và nhịp 12 nói rõ im lặng có thể chỉ là chậm. | — | — |
| 5 | "Nếu máy chính báo 'đã ghi' trước, chép sau — asynchronous replication — thì lúc failover, những dòng chưa kịp chép có thể mất. Chép càng trễ, mất càng nhiều." | VO + on-screen nhịp 9 | FACT | S2, S3, S4 | verified (nguyên văn S2 "committed may not have been replicated… causing data loss. The amount of data loss is proportional to the replication delay"; S4 định nghĩa async). Đây là sắc thái ⚠ của outline — **được nói đúng và rõ**. | — | — |
| 6 | "Nếu chờ ít nhất một máy chép xác nhận rồi mới báo — synchronous replication — thì dòng đã báo không mất chỉ vì máy chính hỏng." | VO + on-screen nhịp 10 | FACT | S2, S4, S6 | partially → chấp nhận được. Đúng theo S2 ("only possibility that data can be lost is if both the primary and the standby suffer crashes at the same time"); "chỉ vì máy chính hỏng" là giới hạn chính xác. Hai điều kiện ngầm không được nói: (a) khi failover phải chọn **đúng máy đã xác nhận**; (b) MySQL semisynchronous (S6) có thể tự lùi về async khi replica không trả lời kịp (timeout), lúc đó đảm bảo không còn. Lưu ý thêm: S6 là *semi*synchronous; nên coi S2 (PostgreSQL synchronous replication) là nguồn chính cho câu này. | minor | Ở làng, ngụ ý (a) bằng một chữ: VO "…thì khi chuyển sang **đúng máy đã xác nhận**, dòng đã báo không mất chỉ vì máy chính hỏng." Nếu không đủ âm tiết, giữ VO và thêm on-screen nhỏ: *đổi sang đúng bản đã xác nhận*. |
| 7 | "Cái giá: mỗi lần ghi phải chờ thêm ít nhất một vòng đi về." | VO + on-screen nhịp 11 | FACT | S2 | verified ("necessarily increases the response time… The minimum wait time is the round-trip time"). Trade-off được nói **chính xác** (≥ 1 vòng đi-về, không phóng đại). Thiếu cái giá thứ hai cùng nguồn: máy chép đồng bộ hỏng thì lệnh ghi có thể bị treo (S2 "may never be completed if any one of the synchronous standbys should crash") — tức đồng bộ đổi cả **độ sẵn sàng khi ghi**, không chỉ tốc độ. | minor | Nếu còn ~1s: VO "Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về — và máy chép mà hỏng, việc ghi có thể bị treo." On-screen: **Giá:** chờ thêm ≥ 1 vòng đi–về · bản chép hỏng → ghi có thể treo. Nếu không đủ thời lượng, có thể để lại (không sai, chỉ thiếu). |
| 8 | "Khác với làng ở chỗ: máy không nhìn thấy nước lụt. Nó chỉ thấy heartbeat im lặng — mà im lặng có khi chỉ là đường truyền chậm." | VO + on-screen nhịp 12 | FACT | S1, S5 | verified (S1 witness server "to prevent some cases of inappropriate failover"; S5 interval > round trip; khớp bài học tập 6 "im lặng ≠ thất bại") | — | — |
| 9 | "Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó." | câu kết | OPINION (câu của series) | — | đúng kỹ thuật, khớp outline | — | — |
| 10 | "Nhưng rồi… nước rút, ông Lành về, lại ghi tiếp vào sổ cũ." | teaser | ASSUMPTION | outline tập 12 | khớp outline | — | — |

## Ẩn dụ
- **Async có thể mất dòng đã báo xong**: mảnh giấy "Bác Thiết — đã trả" còn ướt trong túi Cam = dữ liệu đang trên đường, đã ack cho người dùng. Rất đúng và dễ nhớ.
- **Sync**: "có biên nhận mới báo 'đã ghi'" dùng lại biên nhận tập 6 = ack từ standby. Đúng.
- **Heartbeat/timeout**: "ba buổi không có tin" + "chỉ cụ Bá quyết" tách đúng hai câu hỏi của failover (khi nào / ai). Việc "chỉ một người quyết" chính là mầm hợp lý cho quorum tập 12.
- Lỗi duy nhất của ẩn dụ là dòng thời gian ở nhịp 6 (#2).

## Code
- Không có code. Không nêu tên tham số trên video (đúng).

## Hook & tiêu đề
- "Sổ chính ngập nước"; hook "Có sẵn sổ dự phòng. Vậy mà bác Thiết vẫn bị đòi nợ lần nữa." được chứng minh ở nhịp 5 và 9.

## Nhất quán series
- Nhân vật, địa điểm, biển "Chỉ tra" (tập 10), biên nhận (tập 6) nhất quán. Teaser khớp outline tập 12. Không tục ngữ bịa.
- Quan sát (không tính lỗi): kết thúc 94s, vượt khung 70–90s.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh — không áp dụng
- [x] Bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3 (#2 dòng thời gian nhịp 6, #6 điều kiện "đúng máy đã xác nhận", #7 cái giá thứ hai của sync)

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 329 từ · timeline kết thúc 90s.
- Phương pháp: tải lại PostgreSQL 26.2 (warm-standby.html) bằng curl, kiểm nguyên văn câu mới dùng cho nhịp 11.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #2 lệch dòng thời gian nhịp 6 (minor) | resolved | "ghi dòng nào vào sổ chính, Cam chép ngay sang một bản khác"; dân đợi trước đình; Cam chạy giữa đình và nhà cụ Bá. Khớp nhịp 4 và để tập 12 xảy ra như kể. |
| #6 điều kiện "đúng máy đã xác nhận" (minor) | resolved | Nhịp 10 VO "khi chuyển sang đúng máy ấy", on-screen *failover sang đúng bản đã xác nhận*. |
| #7 cái giá thứ hai của sync (minor) | resolved | Nhịp 11 "và bản chép hỏng thì việc ghi có thể treo" — S2 nguyên văn: "Such transaction commits may never be completed if any one of the synchronous standbys should crash." (đã kiểm). |

**Lỗi mới:** không có. Nhịp 7 dùng "chuyển đổi dự phòng" theo glossary.

**Nhất quán:** teaser ("nước rút, ông Lành về, lại ghi tiếp vào sổ cũ") dẫn đúng hook tập 12.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.

## Re-check (v2.1) — 2026-10-28

- **Phạm vi:** (1) script v2 → v2.1; (2) video dựng lại nhịp 12 (B12).
- (1) Script v2.1: chỉ nhịp 7 "Trong phần mềm" → "Trong hệ thống" (bible §5, câu dẫn cố định) và dòng lịch sử v2.1; tiêu đề đã ghi "v2.1". Khẳng định kỹ thuật nhịp 7 (failover = chuyển đổi dự phòng, FACT [S1][S7]) không đổi nghĩa. Nhịp 1–6, 8–14 giữ nguyên v2 (đã duyệt).
- (2) `vo.json`: chạy script so cột VO script v2.1 (bỏ "(tiếng mõ)" và in đậm): nhịp 1–14 khớp từng chữ cả `text` và `tts_text`. Nhịp 7 = "Trong hệ thống, chuyển sang bản dự phòng…". Nhịp 15 (outro) = "Follow kênh và ấn thích để không bỏ lỡ video mới!" (đúng dòng cố định của series). Không có khẳng định kỹ thuật mới trong VO.
- (3) Hình B12 mới (`video/back.js`, `video/main.js`, `video/story.js`, storyboard B12): hàng trên là hai ô `Primary` và `Standby` cùng đường heartbeat (đúng S1: heartbeat để kiểm tra "the viability of the primary"); sau đó heartbeat phẳng, `eyeIcon` gạch chéo (máy không thấy nước lụt). Hai khả năng tách thành hai cột bằng vạch dọc và chữ "hoặc" (`or_label`, chỉ là từ nối, không phải khẳng định): cột trái là MỘT ô `Primary` gạch chéo (máy chính hỏng); cột phải là MỘT ô `Primary` còn nguyên, nối bằng dây mạng lượn dài (`wavyCable`) sang ô `Standby`, xung đi chậm trên dây (chỉ chậm), dấu "?" đỏ ở giữa. Đối chiếu: khớp VO "im lặng có khi chỉ là chậm" và S1/S5 (kiểm tra sống/chết dựa trên tín hiệu định kỳ; interval phải lớn hơn thời gian đi–về, nên chậm dễ bị nhầm với hỏng). Mỗi cột chỉ có một Primary và hai cột là phương án loại trừ nhau (có "hoặc"), không có cảnh hai Primary cùng sống và cùng ghi; không vẽ witness/quorum/STONITH (thuộc tập 12). Chữ trên hình B12 chỉ gồm `Primary`, `Standby`, `hoặc`, "Khác với làng", "máy chỉ thấy im lặng — không thấy vì sao" (đều từ script/VO, trừ từ nối "hoặc" có trong cột Visual của nhịp 12). Không hiểu sai.
- **Nit (không chặn):** (a) storyboard dòng 81 (danh sách chữ được phép trên hình) chưa liệt kê `hoặc`; nên thêm cho đồng bộ. (b) Script nhịp 12 cột Visual đã có "hoặc" giữa hai khả năng nên không cần sửa script. Tôi không sửa script/video/storyboard.
- **Lỗi mới:** không có. **Verdict:** **passed** — 0 blocker · 0 major · 0 minor. `status.yaml: gates.fact_check` giữ nguyên `passed`.
