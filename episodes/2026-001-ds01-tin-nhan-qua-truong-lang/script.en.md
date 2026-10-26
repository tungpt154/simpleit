# Script (en) — The Village of Dinh Sinh: Every Message Goes Through the Village Head

- **ID:** 2026-001-ds01-tin-nhan-qua-truong-lang
- **Series:** Chuyện làng Đình Sinh / *The Village of Dinh Sinh* — episode 1/30 (xem `series/dinh-sinh/bible.md` §9)
- **Nguồn:** chuyển thể từ `script.vi.md` v2.1 (fact-check VI `passed`). Bản EN là chuyển thể → **cần fact-check lại phần chữ đã đổi** (xem "Chỗ đã điều chỉnh").
- **Tiêu đề EN (đề xuất, chưa chốt):** "Every Message Goes Through the Village Head"
- **Ý chính:** When everything has to pass through one place, the whole system is only as fast as that place.
- **Đếm từ VO:** 181 từ EN. Cửa sổ VO của bản VI là 74.94s (gồm 13 khoảng nghỉ 0.3s) → ~2.5 từ/giây (~150 wpm), trong khoảng style guide 140–160 wpm; vài nhịp cao hơn, xem "Kiểm tra thời lượng".
- **Mốc thời gian:** cột "Time" là mốc VO thật của bản VI (`assets/audio/vo.vi/vo.json`). Timeline giấy 94s của script VI đã bị bỏ. Bản EN dùng đúng mốc đó; **không đổi mốc**.

## Phương án hook
Dùng #1 như bản VI (hình tự kể chuyện kể cả khi tắt tiếng).
1. (Hình) Hàng người dài dằng dặc trước cổng nhà trưởng làng. VO: "The village in line… for one message."
2. "In Dinh Sinh, to say one thing to your neighbor, you wait until noon."
3. "One old man makes a whole village wait — and he's done nothing wrong."

## Kịch bản

| # | Time (video) | VO (spoken) | On-screen (text/code) | Visual | Label |
|---|---|---|---|---|---|
| 1 | 0.00–2.16 | The village in line… for one message. | **The whole village lines up — to send one message** | Wide Đông Hồ-style print: a line of people winding around the bamboo hedge toward Cụ Bá's gate. | ASSUMPTION |
| 2 | 2.46–9.18 | Dinh Sinh had fifty people back then. The rule: every message goes through Cụ Bá, the village head. | Cartouche: **Dinh Sinh Village · 50 people** · small diagram: `Person A → Village head → Person B` | Cụ Bá sits on a mat with a cup of tea; someone whispers in his ear and he turns to pass it on. | ASSUMPTION |
| 3 | 9.48–12.84 | Fifty people: no trouble. He relays, sips tea. | **50 people — no trouble** | Two or three people come and go; he is unhurried. | ASSUMPTION |
| 4 | 13.14–17.38 | Two hundred people: he only relays messages. Village work waits. | **200 people — he only relays messages** | Cold tea; scrolls marked "Dike work" and "Harvest work" gathering dust beside him; the line grows. | ASSUMPTION |
| 5 | 17.68–25.04 | A thousand people: everyone waits. Bà Hai waits all morning to ask Bác Thiết. Bác Thiết is free. The message isn't here. | **1,000 people — everyone waits** | Split frame: Bà Hai waits as the sun climbs to noon; Bác Thiết sits with folded arms at a cold forge. Between them, Cụ Bá is hemmed in on all sides. | ASSUMPTION |
| 6 | 25.34–32.62 | Cụ Bá: "Let others carry messages." A courier team of five, running at once. He keeps only the decisions. | **Courier team: 5 people** | Cam, Quýt, Dừa, Mít and Na — each in a different color headscarf — fan out down five lanes; Cụ Bá is left holding the "Dike work" scroll. | ASSUMPTION |
| 7 | 32.92–36.36 | *(woodblock)* In software, Cụ Bá has a name: bottleneck. | **BOTTLENECK** · one place everything passes through | The sheet flips: an indigo-ink diagram. A small Cụ Bá becomes an icon next to a box labeled "Central server". | FACT [S1] |
| 8 | 36.66–41.70 | Centralized coordination: every request through one place. The system can't outrun it. | `centralized coordination` · many arrows converge on one box | Arrows from many "People" funnel into a single box. | FACT [S1] |
| 9 | 42.00–49.28 | Throughput — jobs done per hour — is capped. Work beyond capacity queues up, so the wait — latency — grows. | `throughput` = jobs done / hour · `latency` = waiting time | The central box grows a longer and longer queue; the clock beside Bà Hai spins faster. | FACT [S1][S2][S3] |
| 10 | 49.58–53.90 | Wait for the reply, then move on — synchronous communication. | `synchronous communication` | Bà Hai waits; an arrow goes out and comes back. | FACT [S5] |
| 11 | 54.20–58.68 | That's scale out: add workers in parallel, instead of making one faster. | `scale out` = add workers, don't push one harder | One box splits into five parallel boxes. | FACT [S1] |
| 12 | 58.98–67.06 | Unlike the village, machines don't tire. But each handles only so much per second — beyond that, work queues or is dropped. | **Unlike the village:** machines don't tire — but they still have limits | A server icon beside Cụ Bá; a horizontal "limit" bar. | FACT [S2][S3] |
| 13 | 67.36–72.16 | It's not the people who are slow. It's everyone passing through one person. | Vermilion cartouche: *"It's not the people who are slow. It's everyone passing through one person."* | Back to the front of the print: an open, airy village, a red seal stamped in the corner. | OPINION (series closing line; technically sound) |
| 14 | 72.46–74.94 | But five couriers… who gets which letter? | **Next time:** Five couriers, one long queue | Cam buried in letters; the other four sit under the banyan tree. | ASSUMPTION |

Labels: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (fictional / illustrative)

## Code on screen
None. Terms on screen (unchanged, original spelling): `bottleneck`, `centralized coordination`, `throughput`, `latency`, `synchronous communication`, `scale out`.

## Takeaway (1 sentence)
When everything has to pass through one place, the whole system is only as fast as that place — and adding workers in parallel usually helps more than pushing one worker to go faster.

## On-screen text variables (EN)
Điền cho bảng biến chữ cuối `storyboard.md`. Thuật ngữ giữ nguyên chính tả gốc.

| Key | EN value | Note |
|---|---|---|
| `hook_text` | THE WHOLE VILLAGE LINES UP — TO SEND ONE MESSAGE | Alfa Slab, uppercase, 2 lines |
| `title_village` | Dinh Sinh Village · 50 people | |
| `diag_a` / `diag_chief` / `diag_b` | Person A / Village head / Person B | |
| `head_50` | 50 people — no trouble | |
| `head_200` | 200 people — he only relays messages | VI: "cụ chỉ còn chuyển tin" |
| `scroll_dike` / `scroll_harvest` | Dike work / Harvest work | |
| `head_1000` | 1,000 people — everyone waits | dấu phẩy ngăn nghìn |
| `head_team` | Courier team: 5 people | |
| `eng_title` / `eng_sub` | BOTTLENECK / one place everything passes through | `eng_sub` là gloss mới, cần xem lại |
| `eng_server` | Central server | |
| `centralized_coordination` | centralized coordination | giữ nguyên |
| `eng_many_in` | every request | |
| `throughput_label` | throughput = jobs done / hour | |
| `latency_label` | latency = waiting time | |
| `sync_label` | synchronous communication | |
| `sync_note` | wait until done, then move on | không nói "can't do anything else" (như bản VI v2) |
| `scale_out_label` | scale out | |
| `scale_out_note` | add workers, don't push one harder | |
| `differs_label` | Unlike the village: machines don't tire — but they still have limits | |
| `closing_line` | It's not the people who are slow. It's everyone passing through one person. | cartouche đỏ son, OPINION |
| `next_ep` | Next time: Five couriers, one long queue | |
| `disclaimer_fiction` | Dinh Sinh is a fictional village. | theo `publish-notes.md` |
| `disclaimer_tts` | Narration is generated with text-to-speech (TTS). | đúng nguyên văn `publish-notes.md` |

## Ghi chú cho fact-checker (kế thừa từ bản VI)
- 50 / 200 / 1,000 chỉ là **minh hoạ**, không phải ngưỡng thật.
- "Latency" ở đây hiểu rộng là "waiting time" (S3 định nghĩa theo nghĩa mạng); "throughput" là "jobs done per unit of time". "per hour" là đơn vị minh hoạ của truyện, không phải số liệu.
- Sắc thái scale out giữ nguyên: chỉ giúp khi phần được nhân lên đúng là chỗ nghẽn (S1).
- Nhịp 10: chỉ "đợi xong mới làm tiếp" (S5); **không** đánh đồng đồng bộ với blocking.

## Chỗ đã điều chỉnh (để fact-checker kiểm tra nhanh)
Không thêm/bớt sự kiện hay số liệu. Các thay đổi dưới đây là rút gọn hoặc đổi cách nói cho vừa timeline cố định.

| Nhịp | VI | EN | Loại / lý do |
|---|---|---|---|
| 1 | "Cả làng xếp hàng…" | VO "The village in line…"; on-screen giữ "The whole village" | VO rút để vừa 2.16s; hình và chữ trên màn hình vẫn đủ "cả làng". |
| 2 | "Luật làng có một điều: muốn nhắn ai câu gì, phải nhờ cụ Bá… chuyển giúp" | "The rule: every message goes through Cụ Bá, the village head." | Rút. "Cụ" là kính ngữ (người cao tuổi đáng kính); giữ nguyên tên, gloss bằng "the village head". "Dinh Sinh" bỏ dấu theo `publish-notes.md`/bible §9. |
| 3 | "không vấn đề gì… chuyển tin, vừa uống chè" | "no trouble… relays, sips tea" | Rút ("relays" không có tân ngữ, hiểu từ nhịp 2). "chè" → "tea". |
| 4 | "cụ không làm gì khác ngoài chuyển tin" | "he only relays messages" | Cùng nghĩa, ngắn hơn. "Việc làng" → "Village work"; cuộn giấy "Việc đê/Việc mùa" → "Dike work/Harvest work". |
| 5 | "muốn hỏi bác Thiết một câu, đứng đợi từ sáng tới trưa" | "waits all morning to ask Bác Thiết" | Bỏ "một câu"; "sáng tới trưa" → "all morning" (mặt trời lên đỉnh vẫn hiện trên hình). "rảnh tay" → "is free"; "tin chưa tới" → "The message isn't here." |
| 6 | "Cụ Bá vuốt râu: …" ; "Làng lập một đội đưa tin — năm người, chạy cùng lúc" | Cụ Bá: "Let others carry messages." "A courier team of five, running at once." | Bỏ "vuốt râu" khỏi lời (hình vẫn có); bỏ "làng lập" để vừa nhịp. Giữ "running at once" vì đó là ý song song. "Courier" = người đưa tin. |
| 7 | "nút thắt cổ chai" | không dịch trong VO; `eng_sub` = "one place everything passes through" | "bottleneck" đã là thuật ngữ EN; gloss `eng_sub` là câu định nghĩa theo glossary, không phải số liệu. |
| 8 | "Khi mọi yêu cầu phải đi qua một chỗ — điều phối tập trung — cả hệ thống chỉ chạy nhanh bằng chỗ đó." | "Centralized coordination: every request through one place. The system can't outrun it." | **Đổi thứ tự và cách nói** để cue ≤ ~20 ký tự/giây: thuật ngữ lên đầu câu; "chỉ chạy nhanh bằng chỗ đó" → "can't outrun it" ("it" = chỗ đó). Cần fact-checker xác nhận không đổi nghĩa. |
| 9 | "bị chặn lại" ; "Số việc xong mỗi giờ" | "is capped" ; "jobs done per hour" | "Capped" = có trần. "Việc đến nhiều hơn sức xử lý" → "Work beyond capacity". "thời gian chờ" → "the wait" trong lời, "waiting time" trên nhãn. |
| 10 | "Ai cũng phải đứng đợi tin đi rồi về mới làm tiếp" | "Wait for the reply, then move on" | Bỏ "Ai cũng" và "tin đi rồi về" → "the reply" (thuật ngữ "synchronous" nặng 7 âm tiết, không đủ chỗ). Vẫn đúng S5 (đợi xong mới tiếp tục). |
| 11 | "Cách làng làm gọi là scale out" | "That's scale out" | Rút; "That's" chỉ cách làng vừa làm trên hình. |
| 12 | "Khác với làng ở chỗ: máy không biết mệt như cụ Bá." | "Unlike the village, machines don't tire." | Nhịp "Khác với làng ở chỗ…" (bible §6.6, §7.5) giữ bằng "Unlike the village". Bỏ "như cụ Bá"; "chừng ấy việc" → "so much". Giữ "or is dropped" (fact-check v2). |
| 13 | "Hệ thống không chậm vì người trong làng làm việc chậm. Nó chậm vì tất cả đều phải đi qua cùng một người." | "It's not the people who are slow. It's everyone passing through one person." | **Viết lại cho tự nhiên** (bible §9 cho phép): bản sát nghĩa dài ~24 âm tiết, không đọc kịp 4.8s. Chủ ngữ "hệ thống" để ngầm. Giữ ý: không phải người chậm, mà là mọi thứ dồn qua một người. Cần người bản ngữ duyệt (câu kết series). |
| 14 | "Nhưng rồi… năm người đưa tin — ai nhận thư nào?" | "But five couriers… who gets which letter?" | Rút "rồi". `next_ep`: "một hàng dài" → "one long queue". |
| Chung | `1.000` | `1,000` | Định dạng số. |

## Cần người bản ngữ / fact-checker xem lại
**Fact-checker** (vì nội dung chữ đã đổi, EN cần gate riêng; xem ghi chú cuối):
1. Nhịp 8: "can't outrun it" có giữ đúng "cả hệ thống chỉ chạy nhanh bằng chỗ đó" (S1) không.
2. Nhịp 9: "is capped" cho "bị chặn lại"; đơn vị "per hour" là minh hoạ.
3. Nhịp 10: bỏ "Ai cũng" và "đi rồi về"; vẫn khớp S5.
4. `eng_sub` (nhịp 7): "one place everything passes through" là gloss mới.
5. Nhịp 13: câu kết viết lại; nhãn OPINION giữ nguyên.

**Người bản ngữ:**
1. Câu kết nhịp 13 (có đủ "đắt" như câu series?), và "He relays, sips tea." (nhịp 3), "relays" không tân ngữ.
2. Cách viết tên: làng "Dinh Sinh" không dấu (theo publish-notes), nhân vật giữ dấu (Cụ Bá, Bà Hai, Bác Thiết). Cần chốt thống nhất cho cả series.
3. Kính ngữ Cụ/Bà/Bác không được gloss trong lời (chỉ "the village head" cho Cụ Bá). Nếu muốn, storyboard thêm tag nhỏ lần đầu xuất hiện; không tự thêm vào đây.
4. Cách đọc tên Việt bởi giọng TTS tiếng Anh: cần thêm vào `series/dinh-sinh/pronunciation.tsv` cho giọng EN (chưa chọn giọng EN, bible §8). Chưa thử.
5. "Courier" vs "messenger" cho người đưa tin; tập 2 phải dùng cùng từ.
6. "queue" (kỹ thuật) vs "line" (hook "in line"): cố ý khác nhau, hook dùng đời thường.

## Kiểm tra thời lượng
Mốc giữ nguyên bản VI. Ước theo từ/giây (cửa sổ VO trong `vo.json`) và âm tiết; style guide: 140–160 wpm ≈ 2.3–2.7 từ/giây. Chưa có giọng EN thật, nên cần đọc thử bấm giờ.

| Nhịp | Cửa sổ VO (s) | Từ | Từ/giây | Ghi chú |
|---|---|---|---|---|
| 1 | 2.16 | 7 | 3.2 | Nhanh. Nếu thấy gấp: bỏ "for": "The village in line… one message." |
| 2 | 6.72 | 18 | 2.7 | OK |
| 3 | 3.36 | 8 | 2.4 | OK |
| 4 | 4.24 | 10 | 2.4 | OK |
| 5 | 7.36 | 21 | 2.9 | Hơi nhanh. Rút: bỏ "The message isn't here." (hình đã cho thấy lá thư kẹt) |
| 6 | 7.28 | 18 | 2.5 | OK |
| 7 | 3.44 | 8 | 2.3 | OK |
| 8 | 5.04 | 12 | 2.4 | Số từ thấp nhưng ~23 âm tiết (4.6/giây): dày nhất. Rút: bỏ "Centralized coordination:" khỏi lời (nhãn trên màn hình vẫn có), còn ~15 âm tiết |
| 9 | 7.28 | 17 | 2.3 | OK |
| 10 | 4.32 | 9 | 2.1 | OK |
| 11 | 4.48 | 12 | 2.7 | OK |
| 12 | 8.08 | 21 | 2.6 | OK |
| 13 | 4.8 | 13 | 2.7 | OK |
| 14 | 2.48 | 7 | 2.8 | Hơi nhanh, chấp nhận được |
| **Tổng** | 74.94 | **181** | 2.4 | Cộng 13 khoảng nghỉ 0.3s đã nằm trong 74.94 |

Phụ đề (`captions/ds01.en.srt`): 29 cue, cùng mốc bản VI. Cue gần ngưỡng đọc (≥ ~17 ký tự/giây):
- Cue 9 (2.02s, 34 ký tự), cue 11 (2.35s, 42 ký tự), cue 14 (1.6s, 28 ký tự): ~17–18 ký tự/giây.
- **Cue 16 (2.84s, 58 ký tự): ~20 ký tự/giây**, cao nhất. Đề xuất: nếu QA thấy khó đọc, bỏ "every request" khỏi cue (còn "Centralized coordination: all through one place."), hoặc dùng phương án rút lời ở nhịp 8.
- Cue 28 (cartouche đỏ son thay phụ đề): 4.8s, 75 ký tự = ~15.6, OK.
- Cue 3–4, 21–22, 23–24, 26–27, 19–20 là một câu chia hai cue theo mốc VI; chia ở ranh ngữ pháp (mệnh đề), không cắt giữa cụm.

## Ghi chú cho bước sau
- Bản EN đổi chữ ngoài việc dịch thẳng (nhịp 8, 10, 13) → theo `.claude/agents/localizer`, **`gates.fact_check` cho `en` đặt `pending`**. Em không sửa `status.yaml` theo yêu cầu; `status.yaml` hiện chưa có gate theo ngôn ngữ, người điều phối cần đặt.
- Giọng đọc EN chưa chọn (bible §8). Cần chốt, đọc thử bấm giờ và chỉnh theo bảng trên trước khi dựng.
- Dòng "fictional village" + TTS trên video (đuôi B15) dùng đúng nguyên văn tiếng Anh trong `publish-notes.md`. Chân mô tả đầy đủ và nhãn AI nền tảng do `publisher-prep` làm.

## Lịch sử sửa
- **v1 (2026-10-26)** — localizer: chuyển thể từ `script.vi.md` v2.1.
