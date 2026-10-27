# Fact-check — 2026-008-ds08-ca-lang-gui-lai

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-10-26
- **Kết quả:** passed

Cách đối chiếu: S1–S5 tải lại trực tiếp ngày 2026-10-26, so khớp **nguyên văn**. S1, S2, S4, S5 — vốn lấy qua công cụ tóm tắt — đều có đúng câu chữ đã trích. Ngữ cảnh đầy đủ của S4 về 64 lần: "If the database can't service requests because it's overloaded, and the backend, frontend, and JavaScript layers all issue 3 retries (4 attempts), then a single user action **may** create 64 attempts (4^3) on the database."

Lưu ý nguồn: S1 mô tả token bucket cho retry theo kiểu "retry at a fixed rate when the tokens are exhausted" — không phải "hết thì báo lỗi". Vế "hết ngân sách thì báo lỗi" của nhịp 10 được S4 hỗ trợ ("if the retry budget is exceeded, don't retry; just fail the request"), nên vẫn đạt.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Nhịp 1–6: cầu sang xóm Chợ gãy; ai cũng gửi lại; cầu sửa xong lại quá tải; lệ chờ gấp đôi + bốc thăm + tối đa 5 lần | VO + on-screen | ASSUMPTION | — | (hư cấu) | minor | Visual nhịp 6 và 10 dùng **ống thẻ tre** cho bốc thăm (jitter) và cho "ngân sách" retry. Bible §4 đã dành "thẻ tre phát ở cổng chợ" cho **rate limit token** (tập 25). Dùng thẻ tre ở đây sẽ làm lẫn ẩn dụ về sau. **Sửa visual:** bốc thăm bằng thăm giấy cuộn / gieo đồng xu; ngân sách retry vẽ bằng một nắm hạt thóc / vạch mực trên bảng lệ. |
| 2 | "…retry storm: retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa." | VO + on-screen nhịp 7 | FACT | S1, S3 | verified | — | S3: "frequent client retries can prevent the service from recovering and worsen the problem"; S1: "delay recovery by keeping the load high long after the original issue is resolved". |
| 3 | "Chờ lâu gấp đôi sau mỗi lần là exponential backoff. Thường có một mức trần, để không chờ quá lâu." · `1 → 2 → 4 → 8 … (có trần)` | VO + on-screen nhịp 8 | FACT | S1, S2, S5 | verified (gần đúng) | minor | S1: "the wait time is increased exponentially after every attempt"; "implementations typically cap their backoff to a maximum value"; S2: "multiply their backoff by a constant". Gấp đôi là trường hợp phổ biến (S5: `2^n`), không phải định nghĩa. **Sửa VO:** "Chờ lâu gấp bội sau mỗi lần — ví dụ gấp đôi — là exponential backoff." |
| 4 | "Nhưng nếu ai cũng chờ đúng bằng nhau, họ lại cùng tới một lúc. Thêm một khoảng ngẫu nhiên — jitter — để rải các lần thử ra." | VO + on-screen nhịp 9 | FACT | S1, S2 | verified | — | S1: "If all the failed calls back off to the same time, they cause contention or overload again"; "Jitter adds some amount of randomness to the backoff to spread the retries around in time"; S2: chỉ backoff "there are still clusters of calls". |
| 5 | "Và phải có giới hạn: mỗi request chỉ thử lại vài lần. Cả hệ thống cũng nên có retry budget — hết ngân sách thì báo lỗi, không thử nữa." | VO + on-screen nhịp 10 | FACT | S1, S3, S4 | verified | — | S4: "Limit retries per request"; "Consider having a server-wide retry budget"; "if the retry budget is exceeded, don't retry; just fail the request"; S3: "Limit the number of retry attempts and duration". Không dùng con số phần trăm — đúng. |
| 6 | "Khác với làng ở chỗ: trong phần mềm, một yêu cầu có thể được thử lại ở nhiều tầng. Mỗi tầng thử bốn lần, ba tầng chồng lên nhau **là** sáu mươi tư lần." · `4 × 4 × 4 = 64` + "Nguồn: Google SRE Book" | VO + on-screen nhịp 11 | FACT | S4 | verified | minor | Con số và cách tính khớp S4 (4 lần = 1 + 3 retry). S4 nói "**may** create 64 attempts" — mức tối đa khi cả ba tầng đều thử hết lượt. **Sửa VO:** "…ba tầng chồng lên nhau có thể thành sáu mươi tư lần." |
| 7 | "Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng." | cartouche nhịp 12 | OPINION (câu kết) | — | đúng trong ngữ cảnh | — | "Không ai qua được" nói về cảnh cây cầu quá tải trong truyện; chấp nhận. |
| 8 | "Nhưng rồi… chuyện lớn nhất năm ấy lại nằm ở cuốn sổ duy nhất của làng." / "Tập sau: Một cuốn sổ, một ngọn đèn dầu" | nhịp 13 | ASSUMPTION (teaser) | — | khớp | — | Khớp tập 9 (ông Lành, đeo kính — đúng bible). |

## Ẩn dụ
- Dẫn tới hiểu đúng: cả làng gửi lại ngay khi cầu vừa sửa = retry storm / thundering herd lúc hồi phục; lệ mới có đủ ba thành phần.
- ⚠ "backoff + jitter + giới hạn": **đạt** — nhịp 8 (backoff có trần), nhịp 9 (jitter, kèm lý do chỉ backoff là chưa đủ), nhịp 10 (giới hạn mỗi request + retry budget). Cái giá (thư đến chậm hơn) được nói ở nhịp 6.
- "Khác với làng" (retry nhiều tầng nhân lên) là điểm không khớp thật và có nguồn — tốt.

## Code
- Không có code. `1 → 2 → 4 → 8` là minh hoạ (đơn vị tuỳ ý); `4 × 4 × 4 = 64` có nguồn S4.

## Hook & tiêu đề
- Có — "Cầu vừa sửa xong… thì cả làng cùng ùa lên." chứng minh ở nhịp 5; tiêu đề khớp. VO ~302 âm tiết.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh — không áp dụng
- [x] Checklist bảo mật — không áp dụng
- [x] Không bịa tục ngữ.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3
- Gate: **passed**.

## Re-check (v2) — 2026-10-26

Tự mở lại S4 (Google SRE ch.22) bằng curl. Có nguyên văn: "a single user action may create 64 attempts (4^3)" (ba tầng backend, frontend, JavaScript, mỗi tầng 3 lần thử lại); "Consider having a server-wide retry budget … if the retry budget is exceeded, don't retry; just fail the request."

**Các lỗi vòng 1:**
- #1 (minor, ống thẻ tre trùng ẩn dụ rate limit) → **đã sửa.** Jitter giờ là thăm giấy cuộn, đúng bible §4.
- #3 (minor, "gấp đôi") → **đã sửa** thành "gấp bội — ví dụ gấp đôi".
- #6 (minor, "là 64") → **đã sửa** thành "có thể thành"; on-screen "tới 4 × 4 × 4 = 64".

**Lỗi mới:**
- N1 · minor (nhất quán với bible §4) · Visual nhịp 10 vẽ "một nắm hạt **thóc** … trên bảng **lệ**", trong khi bible §4 ghi retry budget là "Nắm hạt **gạo** trên bảng **luật**". Sửa visual: "một nắm hạt gạo 'ngân sách' trên bảng luật vơi dần". Nếu muốn giữ "bảng lệ" như nhịp 6 thì sửa bible cho thống nhất.

**Nhất quán:** Teaser dẫn sang tập 9 (ông Lành đeo kính, đúng bible). VO 313 âm tiết, kết thúc 92s.

**Verdict:** Blocker 0 · Major 0 · Minor 1 → **passed**.

## Re-check (v3) — 2026-10-27

**1. Diff v2→v3.** Chỉ 3 thay đổi: số phiên bản, nhịp 7 và nhịp 11 ("Trong phần mềm" → "Trong hệ thống"), cộng dòng lịch sửa. On-screen, visual, nhãn không đổi. "Hệ thống" ở đây chỉ hệ thống phần mềm phân tán gồm dịch vụ và các tầng gọi nhau, nên không đổi nghĩa kỹ thuật. Nó còn khớp S1/S3/S4 (system/service) và cách dùng "Cả hệ thống" ở nhịp 10. Nhãn FACT [S1][S3] / [S4] giữ nguyên, không cần mở lại nguồn.

**2. Khớp VO.** Đã so bằng script: `text` và `tts_text` của nhịp 1–13 trong vo.json khớp từng ký tự với cột VO của script v3 (bỏ chú thích "(tiếng mõ)" và dấu in đậm). Outro (nhịp 14) khớp từng ký tự `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!". Tổng thời lượng 78,12s, trong khung ~82–92s của script (nhanh hơn ước lượng, không phải lỗi nội dung).

**3. Thuật ngữ TTS (pronunciation.tsv, không nghe audio).** `retry storm`, `exponential backoff`, `jitter`, `retry budget`, `backoff`, `retry` đều ở trạng thái `ok`. `budget` là `ear-ok`, người dùng đã chọn giữ nguyên (2026-10-26). `request` ở nhịp 10 không có dòng trong tsv, ghi chú để nghe thử khi QA. Cụm "hệ thống" là từ Việt thường nên không rủi ro.

**Verdict v3:** Blocker 0 · Major 0 · Minor 0 mới (minor cũ giữ nguyên trạng thái ở v2) → **passed**.
