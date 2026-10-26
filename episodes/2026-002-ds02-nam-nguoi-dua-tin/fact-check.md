# Fact-check — 2026-002-ds02-nam-nguoi-dua-tin

- **Script đã kiểm:** script.vi.md (v1; re-check v2, v3 ở cuối file)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Cách đối chiếu: S1–S4 được tải lại trực tiếp (HTML gốc) ngày 2026-10-26 và so khớp **nguyên văn**. Tất cả câu trích trong sources.md (kể cả S1–S3 vốn lấy qua công cụ tóm tắt) đều có thật trên trang, đúng câu chữ.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: Cam ngập thư, bốn người ngồi chơi; Quýt ốm, thư nằm ba ngày; bàn phân thư ở sân đình | VO + on-screen | ASSUMPTION | — | (hư cấu) | — | Khớp bible (sân đình & cây đa = bàn phân thư; đội đưa tin Quýt, Dừa, Mít, Na). |
| 2 | "Trong phần mềm, cái bàn ấy là load balancer — bộ cân bằng tải. Nó nhận request rồi chia cho nhiều server phía sau." | VO + on-screen nhịp 7 | FACT | S1, S4 | verified | — | S4: "A load balancer accepts incoming traffic from clients and routes requests to its registered targets". |
| 3 | "Chia lần lượt gọi là round robin. Đơn giản, nhưng việc nặng nhẹ khác nhau thì máy vẫn có thể lệch tải." | VO + on-screen nhịp 8 | FACT | S1, S2 | verified | — | S1: Round Robin "used by default"; S2: "Round Robin can result in a spread of up to 2x in CPU consumption"; "the most expensive requests consume 1000x (or more) CPU". Không đưa số 2x lên video — đúng. |
| 4 | "Giao cho người ít thư nhất gọi là least connections: request đi tới server đang có ít kết nối nhất." | VO + on-screen nhịp 9 | FACT | S1 | verified | — | S1: "A request is sent to the server with the least number of active connections." Ẩn dụ "đang cầm ít thư nhất" = việc đang làm — đúng. |
| 5 | "Bỏ qua người ốm là health check: server bị coi là không khoẻ thì tạm không nhận request, khoẻ lại mới được giao tiếp." | VO + on-screen nhịp 10 | FACT | S2, S3, S4 | verified | minor | Nội dung đúng (S4: "routes traffic only to healthy targets … resumes routing traffic to that target when it detects that the target is healthy again"). Lỗi diễn đạt: "được giao tiếp" đọc thành "được trò chuyện". **Sửa:** "…khoẻ lại mới được giao việc tiếp." |
| 6 | "Cái giá: mọi request đều qua load balancer, nên chính nó cũng cần có bản dự phòng." | VO + on-screen nhịp 11 | FACT | S4 | partially | minor | S4 chỉ khuyến nghị "enabling multiple Availability Zones for all load balancers … the load balancer can continue to route traffic" — gián tiếp ủng hộ ý "cần dự phòng". Ý đúng về kỹ thuật và là mầm SPOF (tập 9). **Đề xuất:** giữ VO; trong sources.md ghi rõ S4 hỗ trợ gián tiếp, hoặc bổ sung nguồn A/B nói thẳng load balancer phải có dự phòng (ví dụ Azure Well-Architected/Reliability — fact-checker chưa mở, researcher cần tự mở). |
| 7 | "Khác với làng ở chỗ: máy hỏng không tự báo ốm như Quýt. Load balancer phải tự dò — gửi yêu cầu kiểm tra định kỳ, hoặc đếm những lần gửi bị hỏng." | VO + on-screen nhịp 12 | FACT | S3 | verified (kỹ thuật) · **mâu thuẫn với truyện** | minor | Kỹ thuật đúng: S3 bị động ("max_fails", "fail_timeout") và chủ động ("periodically check the health of upstream servers by sending special health-check requests"). Nhưng nhịp 5 vừa kể "Quýt ốm. **Không ai biết**, vẫn dúi thư cho Quýt" — tức Quýt **không** tự báo ốm. Người xem sẽ khựng lại. **Sửa nhịp 12:** "Khác với làng ở chỗ: ở làng, ghé hỏi là biết ai ốm. Máy hỏng thì thường không nói được gì. Load balancer phải tự dò — gửi yêu cầu kiểm tra định kỳ, hoặc đếm những lần gửi bị hỏng." (On-screen: **Khác với làng:** máy hỏng không nói được — phải dò.) |
| 8 | "Thêm người chưa đủ. Phải chia việc cho đều." | VO + cartouche nhịp 13 | OPINION (câu kết) | — | đúng | — | "Đều" theo nghĩa cân tải; khớp outline. |
| 9 | "Nhưng rồi… người đưa tin lại phải đứng chờ người nhận viết thư trả lời." / "Tập sau: Người đưa tin đứng chờ ở ngõ" | nhịp 14 | ASSUMPTION (teaser) | — | khớp | — | Khớp tiêu đề tập 3 và outline. |

## Ẩn dụ
- Đúng hướng: bàn phân thư = load balancer; "lần lượt" → "ít thư đang cầm nhất" → "bỏ qua người ốm" là trình tự hợp lý; cái giá (một chỗ mọi request phải qua) được nói rõ và là mầm SPOF.
- Sắc thái "sinkholing" của least connections (S2: máy hỏng trả lỗi nhanh trông như "ít việc") không lên video; vì health check đi ngay sau, không gây hiểu sai. Chấp nhận.
- Chỉ có một chỗ truyện tự mâu thuẫn (#7).

## Code
- Không có code. Thuật ngữ trên màn hình đúng chính tả gốc.

## Hook & tiêu đề
- Được nội dung chứng minh: có — hook "Một người ngập thư, bốn người ngồi chơi" chứng minh ở nhịp 4; tiêu đề "Năm người đưa tin, một hàng dài" khớp.
- VO ~327 âm tiết — trong giới hạn.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- [x] Không bịa tục ngữ; không đánh giá sản phẩm (NGINX/AWS chỉ là nguồn, không nêu trên video).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3
- Gate: **passed** (khuyến nghị sửa #7 trước khi dựng — chỉ là sửa lời, không ảnh hưởng storyboard lớn).

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #5 (minor, "được giao tiếp") → **đã sửa** thành "được giao việc tiếp".
- #6 (minor, S4 chỉ hỗ trợ gián tiếp) → **đã sửa.** Cả sources.md và ghi chú nhịp 11 đều ghi rõ là "gián tiếp".
- #7 (minor, nhịp 12 mâu thuẫn với nhịp 5) → **đã sửa** đúng theo lời đề xuất ("ở làng, ghé hỏi là biết ai ốm. Máy hỏng thì thường không nói được gì…"). On-screen cũng đã sửa theo.

**Lỗi mới:** không có. Phần kỹ thuật của nhịp 12 không đổi nội dung (S3: kiểm tra bị động và chủ động). VO 325 âm tiết, kết thúc 92s.

**Nhất quán:** Hook khớp teaser tập 1. Teaser dẫn đúng sang tập 3 (Cam đứng ngoài lò rèn).

**Verdict:** Blocker 0 · Major 0 · Minor 0 → **passed**.

## Re-check (v3) — 2026-10-26

**Thay đổi so với v2:** (1) người ốm Dừa → Quýt (nhịp 1 hình, 5, 10, hook #3; hư cấu, ASSUMPTION); (2) nhịp 7 "Trong phần mềm" → "Trong hệ thống". Đã đọc lại toàn bộ script v3; không có thay đổi nào khác. Tham chiếu Dừa→Quýt ở dòng 1 và 7 của bảng đã cập nhật cho khớp.

**Nhịp 7:** "Trong hệ thống, cái bàn ấy là load balancer — bộ cân bằng tải. Nó nhận request rồi chia cho nhiều server phía sau." Vẫn khớp S4 ("accepts incoming traffic from clients and routes requests to its registered targets") và S1 (cân bằng tải giữa nhiều application instance). "Hệ thống" không quá rộng: câu đã giới hạn bằng vế sau (nhận request, chia cho nhiều server), và nó còn chính xác hơn "phần mềm" vì load balancer có thể là dịch vụ hạ tầng/thiết bị, không chỉ phần mềm. Minor (diễn đạt hơi chung, chấp nhận được; không cần sửa).

**Truy vết tên Dừa:** trong `script.vi.md` chỉ còn Dừa ở nhịp 1 (ngồi gốc đa, đúng ý v3) và dòng lịch sử v3; không còn Dừa gắn với "ốm". `research/sources.md`: không có. `fact-check.md`: đã sửa. Hook #3, nhịp 5, 10 đều là Quýt.

**Lưu ý ngoài script (không thuộc phạm vi gate, cần xử lý trước khi dựng/QA):** các artefact hạ nguồn vẫn dùng Dừa là người ốm: `brief.md:19`; `storyboard.md` (B5, B6/`desk_step3`, B10, B12, `sub_b5a`, `head_sick`, Tờ D, ghi chú 4, 5, 9, v.v.); `captions/ds02.vi.srt:31`; `assets/audio/vo.vi/vo.json:41-42` (VO nhịp 5 phải tạo lại, như v3 đã ghi) và `exports/_build/cues.json`; `video/*.js`, `video/words.json`. VO nhịp 7 cũng phải tạo lại ("hệ thống").

**Verdict:** Blocker 0 · Major 0 · Minor 0 (1 ghi chú diễn đạt) → **passed**.
