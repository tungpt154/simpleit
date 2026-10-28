# Fact-check — 2026-012-ds12-hai-so-cung-lam-chu

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-10-26
- **Kết quả:** failed (0 blocker · 1 major · 4 minor)

Phương pháp: tải lại S1–S6; Raft PDF trích bằng `pdftotext` (bản không `-layout` để tránh lẫn hai cột). Mọi câu trích **có thật**. Câu §5.4 trong `sources.md` đúng nguyên văn ("Thus, at least one server ("the voter") both accepted the entry from leaderT and voted for leaderU"), chỉ bị ngắt trang trong PDF.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một cuốn sổ, hai người chủ. Bác Thiết nợ bao nhiêu? Không ai biết." | hook nhịp 1 | ASSUMPTION | — | Câu hỏi của hook ("nợ bao nhiêu?") **không được trả lời**: tập chỉ chỉ cách ngăn hai chủ về sau, không nói số nợ đã lệch trong 10 ngày được giải quyết thế nào. Nghịch lý "hai chủ" thì được chứng minh. | minor | Thêm nửa câu vào nhịp 6 (hoặc visual nhịp 14): "…Món nợ đã lệch thì ông Lành và đình ngồi đối chiếu lại, từng dòng." Hoặc đổi hook sang phương án #2: "Ông Lành về nhà, cầm bút lên — và làng có hai sổ chính." |
| 2 | Ông Lành về ghi tiếp sổ cũ, "không ai báo"; ngày 1/3/10; bác Thiết trả một nơi vay một nơi; năm bô lão; luật 3/5; "Khoá 2"; Cam trả trang "Khoá 1" | VO nhịp 2–6 | ASSUMPTION | — | hư cấu; "không ai báo cho chủ cũ" khớp đúng S5 (PG: phải có cơ chế báo primary cũ, nếu không "both systems think they are the primary"). | — | — |
| 3 | "hai nơi cùng nhận là chủ gọi là split brain — não chia đôi" · on-screen *hay xảy ra khi mạng bị chia cắt* | VO + on-screen nhịp 7 | FACT | S6, S5 | verified (S6 "prevent split-brain scenarios that can happen when there's a partition in the network… both subsets… try to own the workload and write to the same disk") | minor | Glossary dự án giữ nguyên "split brain", không dịch; "não chia đôi" không phải thuật ngữ. VO: "…gọi là **split brain** — hai nơi cùng tưởng mình là chính." |
| 4 | "Cách chống: quorum — phải được quá nửa số phiếu. Năm phiếu thì cần ba." | VO + on-screen nhịp 8 | FACT | S2, S1 | verified cho **majority quorum** ("For a cluster of n nodes, the quorum is n / 2 + 1… five nodes, we need a quorum of 3"). Nói "quorum = quá nửa" là đánh đồng quorum nói chung với majority quorum (glossary: "thường là quá nửa"). | minor | VO: "Cách chống: **quorum** — ở đây là phải được quá nửa số phiếu. Năm phiếu thì cần ba." |
| 5 | "Hai nhóm quá nửa luôn có ít nhất một người chung. Mỗi người chỉ bầu một lần mỗi khoá — nên mỗi khoá có nhiều nhất một chủ." | VO + on-screen nhịp 9 | FACT | S1 | verified (Raft: "Each server will vote for at most one candidate in a given term… The majority rule ensures that at most one candidate can win the election for a particular term"; Election Safety). Lập luận giao nhau đúng toán học (3+3>5). Lõi của tập — **chính xác**. | — | — |
| 6 | "Nhiều máy cùng đi tới một quyết định như vậy gọi là consensus — đồng thuận. Raft là một thuật toán như thế." · visual "Năm ô máy nối nhau, cùng chỉ về một ô Leader" — cộng với toàn bộ ẩn dụ năm bô lão | VO + visual nhịp 10; nhịp 6 | FACT + ẩn dụ | S1 | Câu chữ: verified ("Consensus algorithms allow a collection of machines to work as a coherent group…"). **Ẩn dụ: gây hiểu sai về Raft.** Trong làng, người bỏ phiếu (năm bô lão) **đứng ngoài**, không giữ sổ, và chọn giữa hai cuốn sổ mà không xét cuốn nào đủ dòng hơn. Ngay sau đó VO gắn tên "Raft", và visual vẽ năm ô máy "cùng chỉ về một ô Leader" (leader là ô thứ sáu, đứng ngoài). Người xem sẽ mang về: "Raft = một hội đồng bên ngoài bỏ phiếu chọn máy chính". Thực tế trong Raft: (a) chính các máy giữ dữ liệu bỏ phiếu cho nhau, ứng viên là một trong số đó và tự bầu cho mình; (b) máy bỏ phiếu **từ chối** ứng viên có log kém cập nhật hơn mình (S1 §5.4.1: "the voter denies its vote if its own log is more up-to-date than that of the candidate") — đây chính là thứ ngăn bầu nhầm một bản thiếu dòng như bản đình ở tập 11; (c) quá nửa còn dùng cho **mỗi lần ghi** (commit), không chỉ lúc bầu. Mô hình "dịch vụ điều phối bên ngoài chạy quorum rồi cấp số khoá" có thật (S4: token "incremented by the lock service") nên ẩn dụ bô lão **không sai với kiểu đó** — nhưng không được gắn nhãn Raft mà không nói khác biệt. Ghi chú của writer đã nhận ra điều này nhưng script không truyền tới người xem; nhịp "Khác với làng" hiện dành cho chủ cũ — mà chủ cũ "không tự biết" thì **làng cũng y hệt** (nhịp 2: "Không ai báo"), nên đó không phải điểm khác thật. | **major** | Đổi nhịp 13 ("Khác với làng") sang đúng chỗ ẩn dụ lệch, và chuyển ý "nơi nhận phải kiểm tra" vào nhịp 11 (đã có fencing): **Nhịp 13 VO:** "Khác với làng ở chỗ: trong Raft không có bô lão đứng ngoài. Chính các máy giữ sổ bầu cho nhau — và không bầu cho máy có sổ thiếu dòng hơn sổ mình." · **On-screen:** **Khác với làng:** máy giữ dữ liệu tự bầu nhau · không bầu cho bản thiếu dòng. · **Nhịp 11 VO (thêm cuối):** "…đó là **fencing**, rào chủ cũ lại — chính nơi nhận phải soi số khoá." · **Visual nhịp 10:** năm ô máy, một ô trong số đó sáng lên thành `Leader` nhờ 3 dấu ✓ (gồm cả phiếu của chính nó); không vẽ ô Leader thứ sáu. |
| 7 | "Số khoá chính là term, hay epoch — tăng sau mỗi lần bầu. Lệnh mang số khoá cũ bị từ chối: đó là fencing, rào chủ cũ lại." | VO + on-screen nhịp 11 | FACT | S1, S3, S4 | verified (Raft "current term number, which increases monotonically"; "If a server receives a request with a stale term number, it rejects the request"; S3 aka "Term, Epoch, and Generation"; S4 fencing token tăng dần, storage từ chối token cũ). Dùng "fencing" cho việc từ chối term cũ là nghĩa rộng nhưng chấp nhận được. | — | — |
| 8 | "Cái giá: phải chờ đủ phiếu. Mất quá nửa thì không bầu được ai — phần còn lại phải dừng." · on-screen *mất quá nửa → dừng* | VO + on-screen nhịp 12 | FACT | S1, S6 | verified về bản chất (Raft "fully functional (available) as long as any majority… operational"; S6 nhóm không chứng minh được đa số "will go offline"). "Phải dừng" hơi rộng: với Raft, nhóm thiểu số ngừng **nhận ghi** (và đọc nhất quán), không phải tắt hẳn. Cái giá đúng tinh thần bible §7.3. | minor | VO: "…Mất quá nửa thì không bầu được ai — phần còn lại phải ngừng nhận ghi." On-screen: mất quá nửa → ngừng ghi. |
| 9 | "Khác với làng ở chỗ: máy chủ cũ có thể khựng lại một lúc, rồi chạy tiếp, tưởng mình vẫn là chủ. Nên chính nơi nhận phải kiểm tra số khoá." | VO + on-screen nhịp 13 | FACT | S3, S4 | verified về nội dung (S3 GC pause; S4 "doesn't realise that it has expired") — nhưng không phải điểm khác với làng (xem #6). | (gộp vào #6) | Xem đề xuất #6. |
| 10 | "Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ." | câu kết | OPINION (câu của series) | — | đúng kỹ thuật; không phải tục ngữ | — | — |
| 11 | "Nhưng rồi… con đường duy nhất giữa hai xóm bị nước cắt." | teaser | ASSUMPTION | outline tập 13 | khớp outline | — | — |

## Ẩn dụ — đánh giá chung
- Quorum, giao nhau của hai đa số, một chủ mỗi khoá, số khoá tăng dần, từ chối trang khoá cũ (Cam trả về): **đúng và rất trực quan**.
- Chỗ gây hiểu sai: năm bô lão đứng ngoài + gắn tên Raft (#6). Sửa bằng cách dùng đúng nhịp "Khác với làng" để chỉ ra, như bible §7.5 yêu cầu.

## Code
- Không có code.

## Hook & tiêu đề
- "Hai cuốn sổ cùng làm chủ": được chứng minh. Hook hỏi "nợ bao nhiêu?" chưa được trả lời (#1, minor).

## Nhất quán series
- Năm bô lão xuất hiện đúng tập 12 theo bible; cụ Bá, ông Lành, bác Thiết, Cam nhất quán. Dân số 2.000 nối tập 11. Teaser khớp outline tập 13. Không tục ngữ bịa.
- Lưu ý cho tập 13: visual teaser đặt đường đứt giữa xóm Đông và xóm Đoài — xem fact-check tập 13 (vị trí quầy bà Hai).
- Quan sát (không tính lỗi): kết thúc 95s, vượt khung 70–90s.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Ẩn danh — không áp dụng
- [x] Bảo mật — không áp dụng

## Tổng kết
- Blocker: 0 · Major: 1 (#6 ẩn dụ bô lão đứng ngoài gắn nhãn Raft; "Khác với làng" chỉ sai chỗ) · Minor: 4 (#1 hook, #3 "não chia đôi", #4 quorum = quá nửa, #8 "phải dừng")

## Re-check (v2) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2) · VO 321 từ · timeline kết thúc 90s (trước: 95s).
- Phương pháp: tải lại Raft paper (raft.github.io/raft.pdf, pdftotext) và đối chiếu nguyên văn mọi câu mới trong sources.md S1: §5.2 "It then votes for itself and issues RequestVote RPCs…", §5.4.1 "the voter denies its vote if its own log is more up-to-date than that of the candidate… comparing the index and term of the last entries in the logs", §5.3 "A log entry is committed once the leader that created the entry has replicated it on a majority of the servers", §5.2 "Each server will vote for at most one candidate in a given term", "If a server receives a request with a stale term number, it rejects the request". **Tất cả có thật, đúng nguyên văn.** Đối chiếu bible §3 (năm người giữ sổ) và outline hàng 12.

| Lỗi vòng 1 | Trạng thái | Ghi chú |
|---|---|---|
| #6 bô lão đứng ngoài gắn nhãn Raft (**major**) | resolved ở VO, **chưa hết ở visual** | VO nhịp 6 đúng Raft: năm người giữ sổ tự bầu nhau, 3/5, "Sổ ai thiếu dòng hơn sổ mình thì không bầu", số khoá mới. Nhịp 10 VO "Ở Raft, máy không bầu cho máy có log cũ hơn mình" đúng §5.4.1. Nhịp 13 "Khác với làng" giờ là điểm khác thật (Raft cần quá nửa cho mỗi lần ghi — §5.3; ở làng quá nửa chỉ dùng để chọn sổ chính). Visual nhịp 10 không còn ô Leader thứ sáu. **Nhưng visual nhịp 6 vẽ ngược quy tắc** — xem lỗi mới N1. |
| #1 hook chưa trả lời (minor) | resolved | Hook đổi sang phương án #2; visual nhịp 6 có cảnh đối chiếu lại dòng nợ đã lệch. |
| #3 "não chia đôi" (minor) | resolved | Giữ "split brain" + "hai nơi cùng tưởng mình là chính". |
| #4 quorum = quá nửa (minor) | resolved | "đa số — quorum — ở đây là quá nửa số phiếu". |
| #8 "phải dừng" (minor) | resolved | "phần còn lại phải ngừng nhận ghi"; on-screen "mất quá nửa → ngừng ghi". |

### Lỗi mới

| # | Vị trí | Vấn đề | Mức độ | Đề xuất sửa (nguyên văn) |
|---|---|---|---|---|
| N1 | Visual nhịp 6 (và mơ hồ ở visual nhịp 10) | Visual ghi: "ông Lành giở sổ ra so, **thấy sổ mình thiếu dòng, không giơ tay**". Đây là **ngược** quy tắc vừa nói ở VO ("Sổ ai thiếu dòng hơn sổ mình thì không bầu") và ngược Raft §5.4.1: người bầu chỉ **từ chối** khi sổ **của mình** đầy đủ hơn sổ ứng viên. Ông Lành thấy sổ mình thiếu dòng hơn sổ đình thì theo đúng luật phải **bầu** cho sổ đình. Đây chính là quy tắc mới mà bản sửa major nhằm dạy; người xem tắt tiếng (hoặc storyboard dựng theo visual) sẽ học ngược. Visual nhịp 10 "một ô có log ngắn hơn bị gạch phiếu" cũng đọc được theo nghĩa sai (ô có log ngắn hơn bị gạch **phiếu của nó**). | **major** | **Visual nhịp 6:** "Năm người giữ sổ ngồi chiếu ở đình. Người giữ sổ đình giơ tay cho chính mình; hai người giữ sổ khác giở sổ ra so, thấy sổ đình không thiếu dòng nào so với sổ mình, giơ tay theo (3/5). Góc khung: một người đứng lên xin làm sổ chính với cuốn sổ cũ; người giữ sổ bên cạnh giở sổ mình ra so, thấy sổ người kia **thiếu dòng hơn sổ mình**, lắc đầu, không giơ tay." (Nếu muốn giữ ông Lành trong cảnh: ông Lành là người **ứng cử với sổ cũ** và **bị** người khác lắc đầu, không phải người lắc đầu.) **Visual nhịp 10:** "…một ô **ứng viên** có log ngắn hơn xin phiếu; ô có log dài hơn trả về ✗." |
| N2 | VO nhịp 10 | "Máy giữ dữ liệu tự bầu nhau như thế gọi là **consensus**" thu hẹp consensus thành việc bầu chủ. Raft S1: "Consensus algorithms allow a collection of machines to work as a coherent group…" — đồng thuận là cùng đi tới một quyết định/giá trị; bầu leader chỉ là một phần của Raft. Vòng 1 đã verified câu cũ "Nhiều máy cùng đi tới một quyết định như vậy gọi là consensus". | minor | VO: "Nhiều máy cùng đi tới một quyết định như thế gọi là **consensus** — đồng thuận. Ở Raft, máy không bầu cho máy có log cũ hơn mình." |

**Nhất quán:** năm người giữ sổ (ông Lành, người ở đình, nhà cụ Bá, hai nhà nữa) khớp bible §3 mới; nối tập 11 (sổ đình làm sổ chính) đúng; teaser xóm Đông – xóm Chợ khớp tập 13 v2. Ghi chú cho tập 14: theo tập này người thắng cử (sổ "Khoá 2") là **người giữ sổ đình**, không phải ông Lành — xem re-check tập 14.

**Verdict:** **failed** — 0 blocker · 1 major (N1 visual nhịp 6 vẽ ngược luật bầu) · 1 minor (N2). Sửa N1 (chỉ cần sửa cột Visual) là đủ để pass.

## Re-check (v2.1) — 2026-10-26

- **Script đã kiểm:** script.vi.md (v2.1, theo dòng "v2.1" ở Lịch sử sửa) · VO 322 từ (≤ ~335) · timeline kết thúc 90s.
- Phương pháp: tự tải lại https://raft.github.io/raft.pdf (curl + pdftotext). Nguyên văn đã kiểm: §5.4.1 "the voter denies its vote if its own log is more up-to-date than that of the candidate. Raft determines which of two logs is more up-to-date by comparing the index and term of the last entries in the logs"; §5.2 "Each server will vote for at most one candidate in a given term"; phần mở đầu "Consensus algorithms allow a collection of machines to work as a coherent group…". **Có thật, đúng nguyên văn.**

| Lỗi re-check v2 | Trạng thái | Ghi chú |
|---|---|---|
| N1 visual nhịp 6/10 vẽ ngược luật bầu (**major**) | **resolved** | Nhịp 6: hai người giữ sổ so sổ mình, thấy sổ đình **không thiếu dòng** so với sổ mình → giơ tay (3/5); ông Lành là **ứng viên** với sổ cũ, người bên cạnh thấy sổ ông **thiếu dòng hơn sổ mình** → lắc đầu. Nhịp 10: ô **ứng viên** log ngắn hơn xin phiếu, ô có log dài hơn trả ✗; không có ô Leader thứ sáu. Cả hai đúng chiều §5.4.1 và khớp VO nhịp 6 ("Sổ ai thiếu dòng hơn sổ mình thì không bầu"). |
| N2 định nghĩa consensus thu hẹp (minor) | **resolved** | VO nhịp 10: "Nhiều máy cùng đi tới một quyết định như thế gọi là consensus — đồng thuận" — khớp định nghĩa rộng của S1. |

**Ghi chú (nit, không chặn):** sổ ông Lành có 10 ngày ghi riêng mà sổ đình không có; gọi nó "thiếu dòng hơn" là đơn giản hoá — Raft so term của entry cuối trước (entry ghi theo khoá cũ thua entry theo khoá mới), không đếm dòng. Ghi chú cho fact-checker đã nêu điều này; chấp nhận được ở mức beginner. Dòng "Số âm tiết (VO): ~321" ở đầu script nên cập nhật thành ~322 (không ảnh hưởng nội dung).

**Verdict:** **passed** — 0 blocker · 0 major · 0 minor mở.

## Re-check (v2.2) — 2026-10-28

- Thay đổi duy nhất: nhịp 7 "Trong phần mềm" → "Trong hệ thống" (câu dẫn cố định, bible §5). Khẳng định kỹ thuật (split brain = hai nơi cùng tưởng mình là chính) không đổi; nguồn [S6][S5] vẫn áp dụng. Các nhịp khác khớp từng chữ với v2.1.
- Ghi chú VO: ASR không nghe ra cụm "Khác với làng ở chỗ" ở nhịp 13 (trong file đánh số 13) → QA phải nghe lại bằng tai.

**Verdict:** **passed** (không đổi).
