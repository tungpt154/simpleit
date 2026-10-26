# Fact-check — 2026-010-ds10-hai-cuon-so-hai-con-so

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** failed (0 blocker · 1 major · 2 minor)

Phương pháp: tải lại toàn bộ S1–S8 và đối chiếu nguyên văn (MySQL qua WebFetch vì curl bị chặn). Mọi câu trích trong `sources.md` **có thật và đúng nguyên văn**. Lỗi nằm ở cách script dùng S2, không phải ở nguồn.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Bà Hai trả nợ sáng, chiều sổ đình vẫn "còn nợ"; 1.500 người; bản đình chậm nửa ngày/cả ngày; người khác ghi thẳng vào sổ đình; luật của ông Lành; hàng người dài ra | VO nhịp 1–6 | ASSUMPTION | — | hư cấu, nhất quán tập 9 (ba bản sổ ở nhà ông Lành, đình, nhà cụ Bá) | — | — |
| 2 | "khoảng chậm của bản ở đình gọi là replication lag — độ trễ sao chép" | VO + on-screen nhịp 7 | FACT | S2, S1 | verified (S2 "small delay between committing a transaction in the primary and the changes becoming visible in the standby"; S1 async "allow some delay… slightly stale results"). Dịch khớp glossary. | — | — |
| 3 | "leader–follower. Một máy chính nhận mọi lệnh ghi. Các máy theo chép lại, và trả lời câu hỏi đọc." | VO + on-screen nhịp 8 | FACT | S1, S4, S6, S7 | verified (S1 "allowing only one server to modify the data"; MySQL "all writes and updates must take place on the source server. Reads, however, may take place on one or more replicas"; S7 "write requests need to go to the leader… read-only requests can instead go to the nearest follower") | minor | Nhịp 7 dùng `Primary/Replica`, nhịp 8 dùng `Leader/Follower` mà không nói đây là cùng một thứ — người mới dễ tưởng 4 khái niệm. Thêm vào on-screen nhịp 8: `leader` (= primary) · `follower` (= replica). |
| 4 | "Đọc ở máy theo có thể ra số cũ. Nhưng nếu thôi ghi mới, sớm muộn mọi bản sẽ khớp: eventual consistency." | VO + on-screen nhịp 9 | FACT | S5, S8, S3 | verified (Mongo "may return stale data because secondaries replicate… asynchronous"; Vogels "if no new updates are made to the object, eventually all accesses will return the last updated value") — giữ đúng điều kiện "nếu thôi ghi mới". | — | — |
| 5 | "Còn ai vừa ghi thì phải thấy ngay điều mình ghi: read-your-writes. Cách đơn giản: đọc lại ở máy chính." | VO + on-screen nhịp 10 | FACT (định nghĩa) + suy luận (cách làm) | S3, S8, S5 | verified. Định nghĩa khớp Vogels. **Suy luận "đọc lại ở máy chính" là đúng và đủ căn cứ**: mọi ghi diễn ra ở primary (MySQL), chỉ đọc từ non-primary mới có thể ra số cũ (Mongo). Ngoài ra đã tìm được câu hỗ trợ **trực tiếp** ở nguồn hạng A/B: Brewer 2012 (đang là S1 của tập 13) mô tả Facebook: "when users update their pages, the update goes to the master copy directly as do all the user's reads for a short time… After 20 seconds, the user's traffic reverts to the closer copy". Dùng "cách đơn giản" (không phải "duy nhất") là đúng. | minor | Thêm nguồn trực tiếp vào `research/sources.md`: Brewer, "CAP Twelve Years Later", IEEE Computer 2012 — https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf — câu trích như trên; gắn nhãn nhịp 10 `[S3][S9]`. |
| 6 | "Cái giá: mọi lệnh ghi vẫn dồn vào một máy." | VO + on-screen nhịp 11 | FACT | S4, S7 | verified (MySQL "all writes… on the source"; S7 "the leader may get overloaded if too many requests are sent to it") | — | — |
| 7 | "Khác với làng ở chỗ: máy chép nhanh hơn nhiều — tài liệu PostgreSQL ghi thường dưới một giây. Nhưng nhanh vẫn chưa phải là ngay lập tức." · on-screen **trễ có khi < 1 giây — nhưng không bằng 0 · Nguồn: PostgreSQL docs** | VO + on-screen nhịp 12 | FACT | S2 | **partially** — nguyên văn S2: "This delay is however much smaller than with file-based log shipping, typically under one second **assuming the standby is powerful enough to keep up with the load**." Script (a) bỏ điều kiện "nếu máy theo đủ sức theo kịp tải" — đúng điều kiện mà chính câu chuyện làng (nhịp 4: đông việc thì chậm nửa ngày, cả ngày) cho thấy là then chốt; (b) "máy chép nhanh hơn nhiều" khái quát con số của **một** sản phẩm, **một** chế độ (streaming replication) thành "máy"; (c) VO ("thường dưới một giây") và on-screen ("có khi < 1 giây") nói hai mức khác nhau. Hệ quả: người mới mang về "replication lag chỉ dưới 1 giây", trong khi lag có thể lên tới phút/giờ khi replica quá tải, mạng chậm hay có truy vấn dài — chính là lý do khái niệm này đáng học. Về bible §7 quy tắc 6: con số có nguồn A nên **không cấm** tuyệt đối, nhưng với khán giả beginner, một con số gắn tên sản phẩm là chi tiết không cần, dễ trích sai, và đi ngược tinh thần "series dạy khái niệm". | **major** | Bỏ con số và tên sản phẩm. VO: "Khác với làng ở chỗ: máy chép tự động, thường rất nhanh. Nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa — và nhanh đến mấy cũng chưa phải ngay lập tức." · On-screen: **Khác với làng:** thường rất nhanh — nhưng không bằng 0, và có thể tụt xa khi quá tải. (Nếu team vẫn muốn giữ con số: VO "…với PostgreSQL, thường dưới một giây — nếu máy theo đủ sức theo kịp", on-screen ghi đủ điều kiện; nhưng khuyến nghị bỏ.) |
| 8 | "Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó." | câu kết nhịp 13 | OPINION (câu của series) | — | đúng về kỹ thuật; không phải tục ngữ | — | — |
| 9 | "Nhưng rồi… lụt về, nhà ông Lành ngập." | teaser nhịp 14 | ASSUMPTION | outline tập 11 | khớp outline ("Lụt, nhà ông Lành ngập") | — | — |

## Ẩn dụ
- **Replication lag**: Cam chép không kịp khi đông việc → bản đình cũ hơn. Đúng bản chất (lag tăng khi tải tăng). Chính vì ẩn dụ đúng ở điểm này mà câu "Khác với làng" hiện tại (#7) làm yếu bài học — xem đề xuất.
- **Leader–follower**: "chỉ sổ chính được ghi, hai bản kia chỉ để tra" — khớp chính xác single-leader. Nhịp 5 (người khác ghi thẳng vào sổ đình → ba sổ lệch thật) minh hoạ đúng vì sao cần một nơi nhận ghi, và phân biệt được "lệch do trễ" với "lệch do ghi nhiều nơi".
- **Read-your-writes**: "ai vừa trả nợ thì tra ngay ở sổ chính" → khớp chuẩn kỹ thuật "đọc dữ liệu mình vừa sửa từ leader". Cái giá (hàng người trước nhà ông Lành dài ra) cũng đúng: đọc dồn về leader làm leader thêm tải.
- Kết luận: ẩn dụ dẫn tới hiểu đúng; chỉ nhịp 12 cần sửa.

## Code
- Không có code.

## Hook & tiêu đề
- "Hai cuốn sổ, hai con số" và hook "Sáng trả nợ rồi. Chiều, sổ vẫn bảo còn nợ." được chứng minh ở nhịp 4–7. Không clickbait.

## Nhất quán series
- Nhân vật/địa điểm nhất quán bible; dân số 1.500 hợp mốc; hình ảnh tiến hoá (biên nhận tập 6, hàng người tập 1) đúng.
- Teaser khớp outline tập 11. Không có tục ngữ bịa.
- Quan sát (không tính lỗi): kết thúc ở 94s, vượt khung 70–90s.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh — không áp dụng
- [x] Bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 1 (#7 con số PostgreSQL bỏ điều kiện, khái quát hoá) · Minor: 2 (#3 primary/leader, #5 thêm nguồn trực tiếp)

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 320 từ · timeline kết thúc 90s (trước: 94s).
- Phương pháp: tải lại PDF Brewer 2012 (S9, pdftotext) và PostgreSQL warm-standby (S2, curl); đối chiếu nguyên văn.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #7 con số "< 1 giây" bỏ điều kiện (**major**) | resolved | Nhịp 12 bỏ con số và tên sản phẩm, dùng đúng câu đề xuất. Còn căn cứ: S2 "typically under one second **assuming the standby is powerful enough to keep up with the load**" (đã kiểm lại nguyên văn) → "máy theo yếu hay quá tải thì vẫn tụt lại xa" là suy luận đúng. |
| #3 primary/leader (minor) | resolved | On-screen nhịp 8: `leader` (= primary) · `follower` (= replica). |
| #5 nguồn trực tiếp read-your-writes (minor) | resolved | S9 thêm vào sources.md; câu trích Facebook "the update goes to the master copy directly as do all the user’s reads for a short time… After 20 seconds…" **có thật, đúng nguyên văn** (Brewer 2012, mục CAP-latency). Nhãn nhịp 10 có [S9]. |

**Lỗi mới:** không có. Nhịp 9 dùng "nhất quán sau cùng" theo glossary — đúng.

**Nhất quán:** nối tập 9 (ba bản sổ ở nhà ông Lành, đình, nhà cụ Bá) đúng; teaser dẫn vào tập 11.

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mới.
