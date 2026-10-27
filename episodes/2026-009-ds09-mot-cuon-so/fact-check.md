# Fact-check — 2026-009-ds09-mot-cuon-so

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** passed (0 blocker · 0 major · 3 minor — nên sửa minor trước khi storyboard chốt chữ trên màn hình)

Phương pháp: tải lại từng URL trong `research/sources.md` (curl → trích text; MySQL docs bị chặn curl nên mở bằng WebFetch) và đối chiếu nguyên văn từng câu trích. Tất cả câu trích S1–S6 **có thật, đúng nguyên văn, đúng ngữ cảnh**.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một ngọn đèn đổ… và cả chợ ngừng bán." / **Một ngọn đèn đổ — cả chợ ngừng bán** | VO + on-screen nhịp 1 (hook) | ASSUMPTION | — | Hook phóng đại so với nội dung: nhịp 5 nói "Chợ ngừng **bán chịu**", quầy bà Hai treo biển "Không bán chịu" | minor | VO: "Một ngọn đèn đổ… và cả chợ ngừng bán chịu." · On-screen: **Một ngọn đèn đổ — cả chợ ngừng bán chịu**. Visual: bỏ "quầy chợ đóng", thay bằng biển "Không bán chịu". |
| 2 | Mốc 1.000 / 50 / 500 người, "ba ngày", đèn đổ, ông Lành ốm, cụ Bá cho chép hai bản, Cam chép mỗi tối | VO nhịp 2–6 | ASSUMPTION | — | hư cấu, nhất quán bible (dân số tập 9–19: ~1.000→5.000; ông Lành tập 9–15) | — | — |
| 3 | "Trong phần mềm, cuốn sổ duy nhất ấy là single point of failure — điểm hỏng duy nhất." | VO + on-screen nhịp 7 | FACT | S1, S4 | verified (thuật ngữ đúng; S1 "avoid having single points of failure", S4 "avoid single points of failure, including the underlying physical infrastructure") | minor | Glossary dự án quy định "điểm lỗi duy nhất (SPOF)". Đổi on-screen và VO: "…là **single point of failure** — điểm lỗi duy nhất." |
| 4 | "Một chỗ mà hỏng thì cả hệ thống dừng — ví dụ một database chỉ chạy trên đúng một máy." | VO + on-screen nhịp 8 | FACT (định nghĩa diễn giải) + ASSUMPTION (ví dụ) | S1, S4 | verified — **suy luận hợp lý**: không có câu định nghĩa nguyên văn, nhưng S1 ("Is there redundancy at each point in the path? When a subsystem fails, will the application fail over…?") ngầm định đúng nghĩa này; khớp glossary ("Một thứ mà nếu hỏng thì cả hệ thống dừng"). Ví dụ database một máy là minh hoạ đúng. | — | Chấp nhận. |
| 5 | "redundancy — dự phòng: có nhiều bản giống nhau của cùng một thành phần" | VO + on-screen nhịp 9 | FACT | S2 | verified ("multiple identical instances of a workload component") | — | — |
| 6 | "Với dữ liệu, đó là replication: chép dữ liệu sang máy khác, gọi là replica." | VO + on-screen nhịp 10 | FACT | S5, S1 | verified (MySQL: "copied to one or more MySQL database servers (known as replicas)"; S1 "Replicate databases") | — | — |
| 7 | "Một máy hỏng, vẫn còn bản khác để tra, và để thay thế. Hệ thống vẫn sẵn sàng — availability." · on-screen `availability = vẫn phục vụ khi một phần hỏng` | VO + on-screen nhịp 11 | FACT | S2, S3 | partially — S2 "if one instance fails, other instances can continue to handle the workload", S3 hot standby phục vụ đọc + "take over quickly". Nhưng (a) "Hệ thống vẫn sẵn sàng" nói như kết quả chắc chắn, trong khi phải có failover (tập 11) mới "thay thế" được; (b) "availability = vẫn phục vụ khi một phần hỏng" là định nghĩa của fault tolerance/high availability hơn là availability (mức độ hệ thống phục vụ được). | minor | VO: "Một máy hỏng, vẫn còn bản khác để tra, và có thể thay thế. Hệ thống vẫn có thể phục vụ — gọi là giữ được **availability**, độ sẵn sàng." · On-screen: `availability` = độ sẵn sàng: hệ thống còn phục vụ được |
| 8 | "Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau." | VO + on-screen nhịp 12 | FACT | S1, S2 | verified ("affect both cost and complexity"; "More workload redundancy equates to more costs"; định nghĩa "Data consistency") | — | — |
| 9 | "Khác với làng ở chỗ: máy chép tự động, gần như liên tục. Nhưng thường vẫn trễ một chút — nên có lúc các bản chưa giống hệt nhau." | VO + on-screen nhịp 13 | FACT | S5, S6 | verified ("Replication is asynchronous by default" — MySQL; PG "asynchronous by default… small delay between committing… and… visible in the standby"). "thường" đúng vì có chế độ đồng bộ. | — | — |
| 10 | "Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại." | câu kết nhịp 14 | OPINION (câu của series) | — | Đúng trong ngữ cảnh (thứ cả làng phụ thuộc). Không phải tục ngữ, không gán cho "ông bà ta". | — | (Tuỳ chọn, không bắt buộc) chặt hơn: "Thứ cả làng cần mà chỉ có một, ngày nó hỏng, cả làng dừng lại." |
| 11 | "Nhưng rồi… bản ở đình và bản nhà ông Lành ghi khác nhau." | teaser nhịp 15 | ASSUMPTION | outline tập 10 | khớp outline ("Bản ở đình và bản nhà ông Lành ghi khác nhau") và tên tập 10 | — | — |

## Ẩn dụ
- Cuốn sổ duy nhất = database một máy; ba bản ở ba mái nhà = replica đặt ở vị trí tách biệt (khớp S4: tách vị trí để tránh hỏng cùng lúc). Dẫn người xem tới hiểu **đúng**.
- Ghi chú cho fact-checker về nhịp 11 (không nói bản còn lại tự nhận ghi) là đúng và cẩn thận; không mâu thuẫn tập 30 (không nói replica thay backup).
- Điểm phụ: Cam là người chép duy nhất — cũng là một "điểm hỏng duy nhất" trong quy trình chép. Không cần sửa (không gây hiểu sai), có thể dùng làm chi tiết vui về sau.

## Code
- Không có code.

## Hook & tiêu đề
- Tiêu đề "Một cuốn sổ, một ngọn đèn dầu": được nội dung chứng minh.
- Hook: chứng minh được **sau khi sửa** "ngừng bán" → "ngừng bán chịu" (claim #1).

## Nhất quán series
- Nhân vật (ông Lành, cụ Bá, Cam, bà Hai), địa điểm, bảng ẩn dụ §4 (cuốn sổ = database, bản chép = replica): nhất quán.
- Teaser khớp outline tập 10. Không có ca dao/tục ngữ bịa.
- Quan sát (không tính lỗi, thuộc QA): mốc thời gian kết thúc 94s, vượt khung 70–90s của bible §6 / 80–90s của brief; VO ~316 từ, dưới trần 330 âm tiết — bấm giờ khi thu.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3 (#1 hook, #3 thuật ngữ glossary, #7 availability)

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 330 từ · timeline kết thúc 90s (trước: 94s).
- Phương pháp: đọc lại v2 cạnh v1; đối chiếu bible §3–§4, glossary; đọc nối tập 8 → 9 → 10.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #1 hook "ngừng bán" (minor) | resolved | VO, on-screen và visual nhịp 1 đều "ngừng bán chịu", khớp nhịp 5. |
| #3 "điểm hỏng duy nhất" (minor) | resolved | "điểm lỗi duy nhất (SPOF)" theo glossary. |
| #7 availability (minor) | resolved | "có thể thay thế", "vẫn có thể phục vụ"; on-screen `availability` = độ sẵn sàng: hệ thống còn phục vụ được. |

**Lỗi mới:** không có. Nhịp 10 đổi sang "sao chép / bản sao" theo glossary: đúng (S5 MySQL "known as replicas"). Không có câu FACT mới cần nguồn mới.

**Nhất quán:** teaser tập 8 ("cuốn sổ duy nhất của làng") dẫn đúng vào hook tập 9; teaser tập 9 dẫn đúng vào tập 10. Nhân vật, ẩn dụ (cuốn sổ = database, bản chép = replica) đúng bible.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.

## Re-check (v3) — 2026-10-27

**1. Diff v2→v3** (`git diff script.vi.md`). Chỉ 3 thay đổi: số phiên bản (v3), VO nhịp 7 "Trong phần mềm" → "Trong hệ thống", và dòng lịch sử v3. On-screen, visual, nhãn nguồn không đổi. "Hệ thống" ở đây là hệ thống phần mềm (database, máy chủ), nên không đổi nghĩa kỹ thuật. Khớp bible §5 (câu dẫn cố định "Trong hệ thống, …") và cách dùng "cả hệ thống" ở nhịp 8. Nhãn FACT [S1][S4] giữ nguyên, không cần mở lại nguồn. Các nhịp còn lại không bị đụng tới.

**2. Khớp VO.** Đã so bằng script: `text` và `tts_text` của nhịp 1–15 trong `assets/audio/vo.vi/vo.json` khớp từng ký tự với cột VO của script v3 (bỏ "(tiếng mõ)" và dấu **). Nhịp 7 trong vo.json có "Trong hệ thống". Nhịp 16 (outro) khớp từng ký tự `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!". Tổng cộng 15 nhịp + outro = 16 mục.

**3. Thuật ngữ TTS** (`pronunciation.tsv`; không nghe audio). Thuật ngữ nói trong VO: `single point of failure`, `redundancy`, `replication`, `replica`, `availability` đều có dòng, trạng thái `ok`. `primary` không có dòng, nhưng cũng không nằm trong VO (chỉ xuất hiện on-screen nhịp 10 là `primary → replica`, và tsv chỉ áp lên lời đọc). Vì vậy không phải lỗi. Nếu sau này đọc to "primary" thì cần thêm dòng. `database` và `SPOF` không có dòng nhưng không phải thuật ngữ trong yêu cầu; nên nghe thử khi QA.

**4. Thời lượng.** Tổng vo.json = **80,96s** (voice Thanh Bình, gap 0,3s). Nhịp 15 kết thúc ở 78,04s, outro 78,64–80,96s. Ngắn hơn khung ~88–90s trong script, không phải lỗi nội dung. Storyboard/QA cần canh lại timeline theo `start`/`duration` thật.

**Verdict v3:** Blocker 0 · Major 0 · Minor 0 mới → **passed**.
