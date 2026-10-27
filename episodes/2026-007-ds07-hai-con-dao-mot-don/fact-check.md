# Fact-check — 2026-007-ds07-hai-con-dao-mot-don

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** failed

Cách đối chiếu: S1–S5 tải lại trực tiếp ngày 2026-10-26, so khớp **nguyên văn**. S1 (RFC 9110 §9.2.2) và S3 (Stripe blog) — vốn lấy qua công cụ tóm tắt — có đúng câu chữ đã trích. S2 (Stripe API) còn ghi: "we suggest using V4 UUIDs, or another random string with enough entropy to avoid collisions" — liên quan tới lỗi #4 dưới đây.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: bác Thiết rèn hai con dao; kho xuất gạo hai lần; mùa mưa; lệ số hiệu đơn, sổ số đã làm | VO + on-screen | ASSUMPTION | — | (hư cấu) | — | Bible: số hiệu đơn hàng = idempotency key. |
| 2 | Nhịp 6: "Cái giá: bác phải giữ cuốn sổ ấy, **và giữ đủ lâu**." vs nhịp 12: "Khác với làng ở chỗ: **bác Thiết giữ sổ được mãi**." | VO nhịp 6 & 12 | ASSUMPTION/FACT | S2, S4 | mâu thuẫn nội bộ | minor | Nhịp 6 ngụ ý ở làng cũng có vấn đề "giữ bao lâu", nhịp 12 lại nói làng giữ được mãi. **Sửa nhịp 6:** "Cái giá: bác phải giữ thêm một cuốn sổ, và lần nào cũng phải lật." (giữ nguyên nhịp 12). Phần kỹ thuật nhịp 12 verified: S4 "Deleting records too early reopens the window for duplicates"; S2 khoá v1 có thể bị xoá sau "at least 24 hours". |
| 3 | "…idempotency: một yêu cầu làm một lần hay nhiều lần, tác dụng cũng như nhau." | VO + on-screen nhịp 7 | FACT | S1, S2 | verified | — | S1: "the intended effect on the server of multiple identical requests with that method is the same as the effect for a single such request". Dùng "tác dụng" thay vì "kết quả" — chính xác. |
| 4 | "Số hiệu đơn là idempotency key: bên gửi tạo một mã duy nhất, gửi lại thì dùng đúng mã cũ. Bên nhận thấy mã đã gặp thì trả lại kết quả lần trước." · on-screen **`Idempotency-Key: 73`** → lần 2: trả kết quả cũ | VO + on-screen nhịp 8 | FACT (VO) · on-screen trông như code thật | S2, S3 | VO verified · **on-screen gây hiểu lầm** | **major** | VO đúng (S2: "a unique key that the server uses to recognize subsequent retries"; "Retries with the same key return the saved response"; S3: "the server simply replies with a cached result"). Nhưng on-screen `Idempotency-Key: 73` trông như một HTTP header thật với giá trị là số thứ tự nhỏ, và **không có nhãn "minh hoạ"** — trái với chính "Code trên màn hình" của script và CLAUDE.md (code trên màn hình phải chạy được hoặc ghi rõ là minh hoạ/pseudo-code). Rủi ro hiểu sai: số thứ tự kiểu "73" do nhiều người gửi tự đánh sẽ **trùng nhau giữa các người gửi** (bà Hai và chú Tào cùng có đơn "73" → bác Thiết bỏ qua một đơn thật) — đúng điều S2 cảnh báo ("random string with enough entropy to avoid collisions"). **Sửa on-screen:** `Idempotency-Key: 7f3a…` (mã ngẫu nhiên, vd. UUID) kèm nhãn nhỏ "minh hoạ"; hoặc giữ "73" nhưng ghi rõ: "minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)". **Sửa truyện (nhịp 6, khuyến nghị):** số hiệu gắn tên người gửi, vd. "Hai-73", và VO: "mỗi đơn một số hiệu, không đơn nào trùng đơn nào." |
| 5 | "Cuốn sổ là deduplication — khử trùng lặp. Nên ghi số hiệu cùng lúc với việc làm, kẻo làm xong mà chưa kịp ghi." | VO + on-screen nhịp 9 | FACT | S4 | verified | minor | S4: "process the message and record the key in a single atomic operation". Diễn đạt: cuốn sổ là *nơi lưu khoá*; deduplication là *việc* lọc bản trùng. **Sửa:** "Lật sổ để bỏ bản trùng là deduplication — khử trùng lặp. Nên ghi số hiệu cùng lúc với việc làm, kẻo làm xong mà chưa kịp ghi." |
| 6 | "Có việc tự nó đã idempotent: 'ghi nợ là mười đồng' gửi mấy lần cũng thế. 'Cộng thêm mười đồng' thì không." | VO + on-screen nhịp 10 | FACT | S4 | verified | — | S4: "a write that sets an absolute value rather than an increment … produce the same results whether they run once or many times". |
| 7 | "Không có 'đúng một lần' miễn phí. Message vẫn có thể tới nhiều lần; bên nhận bỏ qua bản trùng thì kết quả như đúng một lần." · ⚠ `at-least-once + bỏ qua bản trùng = effectively-once` | VO + on-screen nhịp 11 | FACT | S4 | verified | — | S4: "It's impractical to guarantee exactly-once delivery across a distributed system"; "When you combine at-least-once delivery with a consumer that ignores duplicates, you achieve effectively-once processing." **Sắc thái ⚠ của outline được xử lý đúng.** |
| 8 | "Máy thường chỉ giữ số hiệu một thời gian. Xoá sớm quá, bản trùng đến muộn lại được làm lần nữa." | VO + on-screen nhịp 12 | FACT | S2, S4 | verified | — | Xem #2. |
| 9 | "Gửi lại là chuyện thường. Làm lại mới là chuyện nguy hiểm." | cartouche nhịp 13 | OPINION (câu kết) | — | đúng | — | Khớp outline. |
| 10 | "Nhưng rồi… cầu sang xóm Chợ gãy nửa buổi. Sửa xong, cả làng gửi lại cùng một lúc." / "Tập sau: Cả làng gửi lại cùng một lúc" | nhịp 14 | ASSUMPTION (teaser) | — | khớp | — | Khớp tập 8 và outline. |

## Ẩn dụ
- Dẫn tới hiểu đúng: retry tạo bản trùng; số hiệu + sổ + "gặp lại thì trả biên nhận cũ" = idempotency key + dedup store + trả kết quả đã lưu; ghi khoá và làm việc phải là một bước; không có exactly-once miễn phí. Ví dụ "= 10" / "+ 10" rất tốt cho người ngoài ngành.
- Điểm có thể dẫn tới hiểu sai: cách đánh số hiệu (#4) — truyện và on-screen gợi ý số thứ tự nhỏ là đủ, trong khi tính **duy nhất toàn cục** của khoá mới là cốt lõi.
- ⚠ "không có exactly-once miễn phí": **đạt**.

## Code
- Không có code chạy được. `Idempotency-Key` là header có thật trong S2 (Stripe); `= 10` / `+ 10` là pseudo-code. Thiếu nhãn "minh hoạ" trên màn hình → xem #4.

## Hook & tiêu đề
- Có — "Một đơn hàng. Hai con dao." chứng minh ở nhịp 3; tiêu đề khớp. VO ~327 âm tiết (sát trần; sửa #4/#5 cần giữ độ dài).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- [x] Không bịa tục ngữ; không đánh giá sản phẩm (Stripe chỉ là nguồn, không nêu tên trên video).

## Tổng kết
- Blocker: 0 · Major: 1 · Minor: 2
- Gate: **failed** — sửa #4 (nhãn minh hoạ + tính duy nhất của khoá) là có thể pass.

## Re-check (v2) — 2026-10-26

**Các lỗi vòng 1:**
- #4 (major, on-screen `Idempotency-Key: 73` không có nhãn, gợi ý khoá dễ trùng) → **đã sửa.** On-screen đổi thành `Idempotency-Key: 7f3a9c…`, kèm nhãn "minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)". Truyện cũng đổi: số hiệu ghi kèm tên người gửi ("Hai-73"), và VO nói "kèm tên người gửi, không trùng đơn nào". Như vậy tính duy nhất của khoá đã được nhấn mạnh. Mục "Code trên màn hình" cũng đã cập nhật.
- #2 (minor, mâu thuẫn giữa nhịp 6 và nhịp 12) → **đã sửa** ("thêm một cuốn sổ, lần nào cũng phải lật").
- #5 (minor, nhịp 9 gọi cuốn sổ là deduplication) → **đã sửa** ("Lật sổ để bỏ bản trùng là deduplication").

**Lỗi mới:**
- N1 · minor · Thời lượng: bảng thời gian kết thúc ở 93s, header ghi "~85–90s". VO 330 âm tiết, vẫn trong trần. Sửa: đọc to và bấm giờ. Nếu vượt thì rút nhịp 5 thành "Mùa mưa, đồ làm trùng chất đầy góc lò."

**Nhất quán:** Bible §4 dành "số hiệu" riêng cho idempotency key, và tập này dùng đúng như vậy. Teaser dẫn đúng sang tập 8 (cầu sang xóm Chợ).

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Re-check (v3) — 2026-10-27

**Thay đổi so với v2:** `git diff HEAD` script.vi.md chỉ có: (a) header "v2" → "v3"; (b) bảng nhịp 7 "Trong phần mềm, việc này gọi là…" → "Trong hệ thống, việc này gọi là…"; (c) ghi chú fact-checker: "trong phần mềm, cách khuyến nghị là mã ngẫu nhiên…" → "trong hệ thống, …" (chỉ đổi cụm dẫn); (d) thêm dòng v3 vào lịch sử sửa. Không có thay đổi nào khác: VO, on-screen, nhãn nguồn, nhịp 8 (Idempotency-Key minh hoạ), nhịp 11 (không hứa exactly-once) giống v2 đã kiểm.

**Đánh giá:**
- Về sự thật: định nghĩa ở nhịp 7 ("làm một lần hay nhiều lần, tác dụng như nhau") vẫn khớp S1 (RFC 9110 §9.2.2: intended effect của nhiều request giống hệt = của một request) và S2 (idempotency để retry an toàn mà không làm cùng thao tác hai lần). Idempotency là thuộc tính của thao tác trong hệ thống phân tán/API nói chung (S4, S5 cũng dùng), nên "hệ thống" bao phủ đúng, không thu hẹp hay làm sai nghĩa. Nhãn FACT [S1][S2] vẫn đúng.
- Về quy định series: bible §5 yêu cầu câu dẫn cố định "Trong hệ thống, …" và cấm "Trong phần mềm" → v3 tuân thủ. Số âm tiết không đổi ("phần mềm" 3 → "hệ thống" 3), thời lượng nhịp 7 giữ nguyên.
- Không có số liệu, code, PII, nội dung bảo mật mới.
- Ngoài phạm vi: VO nhịp 7 cần TTS lại cho khớp câu mới (bước production, không phải lỗi nội dung).

**Lỗi mới:** không có. N1 (minor, thời lượng) từ v2 vẫn còn: đọc to và bấm giờ ở bước production.

**Verdict:** Blocker 0 · Major 0 · Minor 1 (N1, không chặn) → **passed**.
