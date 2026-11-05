# Fact-check hiện hành — script v1.5

- **Ngày:** 2026-11-05.
- **Agent:** fact-checker độc lập; không sửa script/video.
- **Script:** `script.vi.md` v1.5; SHA-256 `bc60ec03d77f7358cf976a5c786f9fbe9368164b2447ab40a9532fe6ff3b88bc`.
- **Kết quả:** **passed** — 0 blocker, 0 major, 0 minor còn mở.
- **Phạm vi:** tái kiểm ba delta theo phản hồi người xem. Các nội dung không đổi kế thừa vòng v1.4 bên dưới; S1/S3/S4 đã được reviewer trực tiếp mở và kiểm trong cùng phiên.

| Delta | Loại | Đối chiếu | Verdict |
|---|---|---|---|
| Nhịp 2: “Mỗi xóm ghi sổ theo giờ của mình.” | ASSUMPTION ánh xạ clock skew | S1 phần Partial Ordering/Logical Clocks; E1 dùng hai độ lệch giờ riêng. Trống vẫn là dấu hiệu điểm giờ trong visual, khớp season-2 §3. Không đổi từ đồng hồ vật lý sang số Lamport. | verified; diễn đạt rõ hơn, không thêm khẳng định mới. |
| Nhịp 3 VO và overlay: “Giờ xóm Gốm nhanh, giờ xóm Chài chậm.” | ASSUMPTION | E1 dùng offset Gốm +3, Chài −1; số cụ thể không lên hình. “Nhanh/chậm” trong ngữ cảnh hai sổ ghi giờ là đi trước/đi sau so với giờ thật. Không khẳng định gửi thật xảy ra sau nhận. | verified. |
| Nhịp 13 VO/cartouche: “Giờ có thể lệch. Nhưng thứ tự phải đúng: gửi trước, nhận sau.” | OPINION của series | S1 định nghĩa gửi→nhận và Clock Condition; S3 §6, S4 Def. 3.5; ví dụ E1 gửi2<nhận3. Chỉ chốt cặp gửi/nhận đang kể. Nhịp 10 vẫn giữ phản ví dụ chiều ngược và nhịp 12 vẫn giới hạn khả năng ảnh hưởng, nên không hứa xác định toàn bộ thứ tự hay thứ tự thời gian vật lý giữa mọi cặp. | verified trong phạm vi ví dụ; nhãn OPINION đúng. |
| Bỏ gap thêm ở 8/9/10, giữ nghỉ 0,3s | Nhịp dựng | Không đổi câu, công thức, số hoặc quan hệ. Tác động thời gian đọc/khả năng xem thuộc QA sau render. | Không phát sinh thay đổi sự thật; QA cần xem lại. |

- Đã chạy lại nguyên lệnh bible §6: **316**, khớp header, ≤330 (chưa gồm outro theo quy ước).
- Không thay code, không cần chạy lại mô phỏng: các số gửi2/nhận3 và luật đều không đổi so với bằng chứng `research/code/fact-check-output-2026-11-05.txt`.
- Không thêm tên thật, dữ liệu riêng, credentials hoặc nội dung tấn công.
- Gate fact-check được mở lại thành **passed** cho đúng hash trên. QA vẫn pending vì lời đọc và timeline phải render/kiểm lại.

---

# Lịch sử v1.4 (được thay thế bởi kết quả v1.5 bên trên)

# Fact-check — 2026-038-ds38-viec-nao-xay-ra-truoc

- **Script đã kiểm:** `script.vi.md` v1.4 (2026-11-05, teaser xóm Chợ–xóm Chài).
- **SHA-256:** `9cac5665bb98f3c69b5d03df38840a5c1eb7f2a793328bf8773959905e03d0da`.
- **Agent kiểm:** fact-checker độc lập, không viết/sửa script hoặc dựng video.
- **Ngày:** 2026-11-05.
- **Kết quả hiện hành:** **passed** — 0 blocker, 0 major, 0 minor còn mở.

## Tái kiểm sau đổi concept xóm

Tự mở lại bản gốc [S1](https://lamport.azurewebsites.net/pubs/time-clocks.pdf), [S3](https://www.vs.inf.ethz.ch/publ/papers/VirtTimeGlobStates.pdf), [S4](https://www.vs.inf.ethz.ch/publ/papers/holygrail.pdf) bằng web, đọc định nghĩa happened-before, Clock Condition, S3 §6/Thm 10 và S4 Def. 3.5; không dựa riêng vào tóm tắt researcher. S2 chỉ bổ trợ, không khẳng định nào phụ thuộc riêng S2. Tất cả nguồn cho giải pháp là hạng A; bản S3 là bản tác giả chỉnh nhẹ, có S4 đối chứng.

| Nhịp | Nội dung lời đọc / chữ / hình đã kiểm | Phân loại | Nguồn / verdict |
|---|---|---|---|
| 1, 3 | Theo trống xóm, nhận giờ Thìn đứng trước gửi giờ Tỵ; trống Gốm nhanh, Chài chậm | ASSUMPTION | verified trong mô hình lệch giờ E1; không nói nhận thật xảy ra trước gửi. Tên giờ chỉ là nhãn văn hoá, không quy đổi giờ đồng hồ trên video. |
| 2, 4 | Năm xóm; gửi Gốm→Chài không qua trạm; nhiều thư gây rối sổ | ASSUMPTION | Khớp season-2 và teaser ds37; không số dân, không gọi xóm là làng khác. |
| 5 | Việc thường/gửi cộng 1; thư mang số vừa cộng; nhận lấy max rồi cộng 1 | ASSUMPTION ánh xạ FACT | verified S1 IR1/IR2, S3 §6, S4 Def. 3.5. Hai nhánh luật tách rõ; nhận chỉ cộng một lần. |
| 6 | Gốm 1,2,3; Chài 1,2,3; thư 2, nhận max(2,2)+1=3 | ASSUMPTION, số tính | verified E1 chạy lại. Gửi 2 < nhận 3. Đóng lò 3 ở Gốm không liên quan kéo lưới 1 ở Chài. |
| 7 | Mỗi thư mang số; số không cho biết giờ thật | FACT, trong truyện | verified S1/S4. Có nêu cái giá. |
| 8 | Logical clock, Lamport 1978; dạng max+1 Mattern 1989; pseudo-code | FACT | verified S1, S3 §6, S4 Def. 3.5. Không nhận công thức nguyên văn max+1 là của S1. |
| 9 | Happened-before: cùng tiến trình, gửi→nhận, bắc cầu | FACT | verified S1 Definition. Hình biểu diễn cả ba luật. “Máy” là giản lược của process. |
| 10 | a→b ⇒ C(a)<C(b); chiều ngược không đúng; phản ví dụ kéo lưới 1/đóng lò 3 | FACT | verified S1 Clock Condition, S3 §6, S4; E1. ⚠ Không đảo chiều điều kiện. |
| 10 | Hai sự kiện phân biệt có số bằng nhau ⇒ concurrent | FACT | verified S3 §6 và E1. Có chú thích không việc nào ảnh hưởng được việc kia; không ngụ ý cùng thời điểm vật lý. |
| 11 | Vector clock phân biệt liên quan/concurrent | FACT | verified S3 Thm 10, S4 §3.1. Không phát biểu “Fidge phát minh”, không thêm sản phẩm. |
| 12 | “Trước” là có thể ảnh hưởng, không chắc gây ra; gửi2→nhận3→vá lưới4 | FACT + ASSUMPTION | verified S1/S3/S4; phải tô đường bắc cầu qua nhận, không vẽ thư mới từ gửi thẳng tới vá lưới. |
| 13 | Câu kết không cần biết giờ để giữ thứ tự ảnh hưởng | OPINION của series | Chấp nhận trong phạm vi đã giới hạn ở nhịp 9–12, không hứa xác định toàn bộ thứ tự thực. |
| 14 | Xóm Chợ và Chài cùng sửa món nợ khi đường ngập; ông Lành ở xóm Chợ | ASSUMPTION | verified tính liên tục theo season-2 §3. Tác giả đã sửa dư âm “Đình Sinh và xóm Chài” theo đề xuất reviewer trước thu VO. |
| Outro | Câu kêu gọi cố định | Lời kênh | Khớp `outro.vi.txt`; giữ nguyên. |

## Bằng chứng chạy lại

- Lệnh: `python3 -I research/code/lamport_demo.py`; Python 3.9.6; 2026-11-05; exit 0.
- Output lưu ở `research/code/fact-check-output-2026-11-05.txt`; kết quả thuật toán khớp output cũ sau bỏ metadata môi trường.
- 2.000 lần, 3.120.000 cặp; 622.516 cặp happened-before; 0 vi phạm Clock Condition; 849.660 phản ví dụ chiều ngược; 0 cặp số bằng nhau không concurrent; 0 sai khác vector/happened-before; 0 đảo quan hệ khi xếp (L,pid).
- Lệnh nguyên văn bible §6 đo **317**, khớp header và ≤330. Outro chưa tính, đúng quy ước.
- Pseudo-code chỉ là ký hiệu luật; mô phỏng chạy được nằm trong research/code.

## Đóng các lỗi của vòng trước

F1: header đã ghi số đo thật 317. F2: OS đã tách việc thường/gửi và nhận. F3: đã chú thích concurrent. F4: đã ghi rõ đi qua nhận3. F5: số ở lề sổ/bó que, không mượn bảng giá cache. Tất cả đã xử lý trong v1.3/v1.4.

## Kiểm từng ⚠ và an toàn

- a→b ⇒ số nhỏ hơn, không có chiều ngược: đạt.
- a→b chỉ khả năng ảnh hưởng, không khẳng định nguyên nhân thực: đạt.
- Hai số bằng nhau (hai việc phân biệt) ⇒ concurrent: đạt.
- Gửi cộng 1 trước khi gắn số: đạt.
- Không “số bất kỳ”, không nói Lamport không bao giờ phát hiện concurrent: đạt.
- Hook/tiêu đề được nhịp 3, 6, 10 trả lời với giới hạn rõ: đạt.
- Không credentials, PII, hệ thống riêng, hay nội dung tấn công; EXPERIENCE không áp dụng.

## Lưu ý cho storyboard/QA (không chặn gate)

Giữ đúng nhãn số, các mũi tên và chú thích của script; không biến số Lamport thành thời gian vật lý. Nhịp 10 nhiều chữ cần chia lần xuất hiện để đọc được. Nhịp 12 chỉ tô sáng đường gửi2→nhận3→vá lưới4. Tên giờ chỉ nhãn, không thêm quy đổi trên hình. Bản ghi vòng trước bên dưới chỉ là lịch sử; kết quả hiện hành là phần tái kiểm này.

---

# Lịch sử vòng 2026-11-01 (script v1, đã được thay thế)

# Fact-check — 2026-038-ds38-viec-nao-xay-ra-truoc

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 5 minor · 3 ghi chú)

Phương pháp: tự mở lại nguồn, không dựa vào tóm tắt của researcher.
- **S1** (Lamport 1978), **S3** (Mattern 1989, bản ETH), **S4** (Schwarz & Mattern 1994): tải lại PDF bằng `curl` vào thư mục tạm riêng, trích chữ bằng `pdftotext -layout` rồi đọc ngữ cảnh bằng `grep`/`sed`. Các câu sau có nguyên văn (ký hiệu toán trong bản quét S1 bị hỏng, nên mình đọc nghĩa theo ngữ cảnh):
  - S1: định nghĩa → gồm ba luật, "Two distinct events a and b are said to be concurrent if…"; "We assume that sending or receiving a message is an event in a process"; "a → b means that it is possible for event a to causally affect event b"; Clock Condition "if a → b then C(a) < C(b)"; "we cannot expect the converse condition to hold as well"; IR1 "increments Ci between any two successive events"; IR2(a) "Tm = Ci(a)"; IR2(b) "greater than or equal to its present value and greater than Tm"; "no assumption about the relation of the numbers Ci(a) to physical time".
  - S3 §6: "Ci := max(Ci, t) + d (d > 0)"; "two events are independent if they have the same timestamps"; "if C(e) < C(e′) it is not possible to decide whether e < e′ or e ‖ e′"; "It only means that e could cause e′". §10: Fidge chỉ được nhắc là đề xuất độc lập ("Independently of us…").
  - S4: Def. 3.5 (L(e) = L(e′) + 1 cho việc nội bộ/gửi; nhận: max{L(s), L(e′)} + 1); "does not characterize causality"; "nothing about the real-time order can be derived from L(e) < L(e′)"; §3.2 "insufficient to characterize causality … Stronger concepts like vector time are required"; chú thích 3 "vector time cannot be attributed to a single person".
- **S2** (trang bình chú của Lamport): không mở lại. Không nhịp nào chỉ dựa vào S2.
- **Chạy lại code** `research/code/lamport_demo.py` (xem mục Code).
- **Thứ tự giờ cổ truyền** (phần truyện): mở vi.wikipedia "Địa chi" (hạng C, chỉ dùng cho chi tiết văn hoá): Mão 5–7, **Thìn 7–9, Tỵ 9–11**.
- **Độ dài:** chạy nguyên lệnh của bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` ra **329**. Trần ≤ 330 nên **đạt**, nhưng chỉ còn 1 từ.
- **Tính liên tục:** ds37 mới ở stage research, chưa có script. Mình đối chiếu với outline hàng 37 và brief/notes ds37: mầm "xóm Gốm nhắn thẳng xóm Chài, việc nào trước?"; ds37 dùng giờ Mão < giờ Thìn. Với ds39 thì đối chiếu script.vi.md: nhịp 3 "Rồi đường sang xóm Chài ngập", nhãn "giờ Thìn · Đình Sinh" / "giờ Tỵ · Chài", ghi chú liên tục trích teaser ds38.

## Hạng nguồn

| ID | Researcher ghi | Fact-checker | Lý do |
|---|---|---|---|
| S1 | A | A | Bài báo gốc trên CACM, bản PDF do tác giả lưu. |
| S3 | A | **A (giữ)** | Bài gốc của tác giả, đăng trong kỷ yếu workshop (Elsevier/North-Holland). Bản ETH là "edited version, with minor alterations". Mọi ý dùng từ S3 đều có S4 (bài tạp chí, cùng tác giả) nói lại. |
| S4 | A | A | Bài trên tạp chí *Distributed Computing* có bình duyệt. |
| S2 | B | B | Lời bình của tác giả, chỉ là bối cảnh. |
| E1 | A (tự chạy) | A | Đã chạy lại, kết quả khớp (xem Code). |

Mỗi giải pháp đều có ít nhất một nguồn A (season-2 §2.1): luật +1 (S1 IR1, S3 §6, S4 3.5); ghi số lên thư (S1 IR2a, S3 §6); max + 1 (S3 §6, S4 3.5); điều kiện đồng hồ (S1); chiều ngược sai (S1, S3, S4); vector clock (S3 Thm 10, S4 §3.1). Nhịp "Khác với làng" có S1, S3 §6 và S4 §1. **Đạt.**

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Theo trống xóm, hàng tới xóm Chài trước cả lúc xóm Gốm gửi đi." · **Nhận trước khi gửi?** | Hook (VO + OS) | ASSUMPTION | E1 | Nhịp 3 chứng minh (trống lệch), nhịp 5–6 giải (gửi 2 < nhận 3). Có chữ "Theo trống xóm" giới hạn câu, nên không phải clickbait. | — | — |
| 2 | "Làng giờ có năm xóm. Xóm Gốm gửi hàng thẳng sang xóm Chài, không qua trạm." | 2 | ASSUMPTION | season-2 §3 | Câu mốc đúng biến thể trong season-2 §3. Nhận đúng mầm ds37. Đường thuyền từ Gốm (bên kia sông) men đầm sang Chài (ven đầm) khớp bản đồ. | — | — |
| 3 | "Sổ Gốm: gửi hàng giờ Tỵ. Sổ Chài: nhận hàng giờ Thìn. Trống Gốm nhanh, trống Chài chậm." · OS nhỏ "giờ Thìn sớm hơn giờ Tỵ" | 1, 3 | ASSUMPTION (chi tiết văn hoá) | vi.wikipedia "Địa chi" (C) | Đúng thứ tự (Thìn 7–9 rồi Tỵ 9–11). Chiều lệch khớp E1: Gốm +3 thì ghi muộn, Chài −1 thì ghi sớm. Video không quy đổi ra giờ đồng hồ, đúng season-2 §3. Cách gọi khớp ds37 (Mão < Thìn) và ds39 ("giờ Thìn · Đình Sinh", "giờ Tỵ · Chài"). | — (G1) | Chấp nhận. Không bắt buộc đổi về "giờ trống 9/10". |
| 4 | "Thư qua lại hàng trăm lá, chẳng ai biết việc nào trước." | 4 | ASSUMPTION | (S1 Giới thiệu) | Câu truyện, nói về hai cuốn sổ ghi theo trống lệch. Không tuyệt đối hoá ở phần Engineering. | — | — |
| 5 | "Mỗi xóm giữ một số đếm. Làm việc gì cũng cộng một. Gửi thư cũng là một việc: cộng một, rồi ghi số lên thư. Nhận thư thì lấy số lớn hơn giữa mình và thư, rồi cộng một." | 5 (VO) | ASSUMPTION → khớp FACT | S1 IR1/IR2; S3 §6; S4 Def. 3.5 | **verified**. Việc gửi cộng một **trước khi** ghi số lên thư, đúng S1 IR2(a) Tm = Ci(a) và S3 §6 (1)–(2). **⚠ "gửi cũng cộng một" đạt.** | — | — |
| 6 | OS ① "mỗi việc: **+1**" · ③ "nhận thư: lấy số lớn hơn (mình / thư) + 1" | 5 (OS) | FACT (luật) | S3 §6; S4 3.5 | **verified** về nội dung. Nhưng chữ "mỗi việc" đặt cạnh luật nhận có thể bị đọc thành cộng hai lần. Xem F2. | minor (F2) | Xem F2 |
| 7 | "Gốm nung xong mẻ: một. Gửi hàng: hai, ghi lên thư. Chài kéo lưới: một, bán cá: hai. Nhận thư số hai: lấy hai cộng một, thành ba. Gửi hai, nhận ba: gửi đứng trước." · OS bảng số, `max(2, 2) + 1 = 3`, **gửi 2 < nhận 3**, đóng lò **3** | 6 | FACT (số tính) | E1 Phần 1 | **verified**. Đúng từng số trong output chạy lại: Gốm 1, 2, 3; Chài 1, 2, 3. | — | (ghi chú) Ví dụ có số của mình bằng số trên thư (2 = 2), nên chưa thấy được tác dụng của "lấy số lớn hơn". Không sai, không bắt sửa. |
| 8 | "Giá: thư nào cũng phải mang số, và số không nói mấy giờ." · **số ≠ giờ** | 7 | FACT | S1 IR2(a), Logical Clocks; S4 §3.2 | **verified**. Có nói cái giá (bible §7.3). | — | — |
| 9 | "Trong hệ thống, số đếm ấy là đồng hồ logic Lamport, logical clock." · **LOGICAL CLOCK (Lamport, 1978)** · "dạng max + 1: Mattern 1989" | 8 | FACT | S1; S3; S4 | **verified**. Bài đăng CACM 21(7), 07/1978. Công thức max + 1 không có nguyên văn trong S1 nên ghi Mattern 1989 là đúng; năm 1989 là năm in kỷ yếu (workshop 10/1988). | — | — |
| 10 | OS `mỗi việc: C := C + 1` · `nhận thư số t: C := max(C, t) + 1` | 8 | FACT (pseudo-code) | S3 §6 (d = 1); S4 3.5 | **verified**. Có ghi là ký hiệu luật, không phải code. Chữ "mỗi việc" gặp đúng vấn đề như #6. | minor (F2) | Xem F2 |
| 11 | "Quan hệ trước sau qua thư, hay trong cùng một máy, gọi là happened-before." · OS ba luật, có bắc cầu | 9 | FACT | S1 Definition | **verified**. Lời đọc gộp luật (1) và (2), luật (3) có trên màn hình. Dùng "máy" thay cho process là đơn giản hoá chấp nhận được, các tập trước cũng nói vậy. | — | — |
| 12 | "Việc trước theo nghĩa ấy luôn mang số nhỏ hơn." · `a → b ⇒ C(a) < C(b)` **(đúng)** | 10 | FACT | S1 Clock Condition; S3 §5; S4 3.5; E1 (0 vi phạm / 622.516 cặp a→b) | **verified**. Chữ "luôn" đúng về kỹ thuật (bible §7.4). Câu có chữ "theo nghĩa ấy" gắn với happened-before. **⚠ chiều điều kiện đạt.** | — | — |
| 13 | "Chiều ngược lại thì không: kéo lưới số một, đóng lò số ba, mà hai việc chẳng liên quan." · `C(a) < C(b) ⇒ a → b` **(KHÔNG đúng)**, bị gạch chéo | 10 | FACT | S1 "converse"; S3 §6; S4 §3.2; E1 | **verified**. Theo E1, vector [0,1] và [3,0] không so được, và có 849.660 cặp phản ví dụ. Visual gạch chiều sai, không có mũi tên nào bị vẽ ngược. | — | — |
| 14 | OS nhỏ: "số bằng nhau ⇒ chắc chắn đồng thời (`concurrent`)" · ba cặp 1–1, 2–2, 3–3 | 10 | FACT | S3 §6; E1 (c) = 0 | **verified**. Mình đã kiểm lại cả ba cặp theo vector: [1,0]/[0,1], [2,0]/[0,2], [3,0]/[2,3] đều không so được. Chỉ nằm trên màn hình, đúng ⚠. Nhưng chữ "đồng thời" dễ bị hiểu là "cùng một lúc". Xem F3. | minor (F3) | Xem F3 |
| 15 | "Muốn biết hai việc có liên quan không, cần cách khác, như vector clock." · OS biết được "liên quan" hay "đồng thời" | 11 | FACT | S3 Thm 10; S4 §3.1–3.2; E1 (d) = 0 | **verified**. Chỉ nhắc tên, không ghi Fidge/Mattern, không nói ai phát minh. **Đạt yêu cầu "không Fidge invented".** | — | — |
| 16 | "Khác với làng ở chỗ: 'trước' ở đây chỉ là có thể đã ảnh hưởng, không chắc đã gây ra." · OS "→ nghĩa là có thể đã ảnh hưởng, không phải đã gây ra" | 12 | FACT | S1 ("possible for event a to causally affect"); S3 §6 ("only means that e could cause e′"); S4 §1 | **verified**. Có nguồn A (season-2 §2.1). Lời đọc "không chắc đã gây ra" sát nguồn hơn chữ trên màn hình. Câu "nghĩa là A, không phải B" vẫn đúng nghĩa, nên không bắt sửa. **⚠ "có thể đã ảnh hưởng" đạt.** | — | (tuỳ chọn) OS đổi thành "không chắc đã gây ra" cho khớp VO. |
| 17 | Visual: chấm "vá lưới 4" sau "nhận 3"; "→ vẫn nối gửi 2 tới vá lưới 4" | 12 | ASSUMPTION (số tính) | luật S3 §6; chạy kiểm thêm | **verified**: mình chạy thêm một việc nội bộ sau "nhận" bằng chính model của E1 (script tạm ngoài repo), ra L = 4, V = [2,4], và gửi → vá lưới = True (đi **qua** "nhận 3"). Nhưng nếu vẽ mũi tên nối thẳng thì sẽ dạy sai. Xem F4. | minor (F4) | Xem F4 |
| 18 | "Không cần biết mấy giờ. Chỉ cần việc gây ra luôn đứng trước việc nó gây ra." | 13 | OPINION | (S1; notes §5 #6) | Câu kết khớp outline. Nhịp 12 đã nói rõ "gây ra" nghĩa là "có thể đã ảnh hưởng". "Không cần biết mấy giờ" chỉ nói về việc xếp thứ tự bên trong hệ thống, không tuyệt đối hoá. Chấp nhận. | — | — |
| 19 | "Nhưng rồi… đường sang xóm Chài ngập. Đình Sinh và xóm Chài cùng sửa một món nợ, không bên nào biết bên kia." · **Tập sau:** Hai xóm cùng sửa một món nợ | 14 | ASSUMPTION | outline 38/39; season-2 §3 | Khớp tên tập và nhịp 3 của ds39 ("Rồi đường sang xóm Chài ngập"), và khớp "đường hay ngập" (season-2 §3). "Không bên nào biết bên kia" đúng là hai việc đồng thời theo S1, nên là mầm hợp lý cho ds39. Teaser ds38 không hứa điều gì mà ds39 không làm. | — | — |
| 20 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | đuôi | — | outro.vi.txt | Đúng nguyên văn, không tính vào số âm tiết, đúng bible §5. | — | — |
| 21 | Header: "Chưa chạy lệnh bible §6 … dự kiến ~320" | Header | (quy trình) | season-2 §2.4 | Lệnh chạy ra **329**, đạt nhưng sát trần. Header chưa ghi kết quả. Xem F1. | minor (F1) | Xem F1 |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| F1 | minor | Header | season-2 §2.4 yêu cầu ghi kết quả lệnh vào header, nhưng header vẫn ghi "Chưa chạy … dự kiến ~320". Kết quả thật là **329/330**. Lần sửa sau nào thêm từ vào lời đọc đều phải cắt bù. | Ghi vào header: "Lệnh bible §6 (locale mặc định): **329**". Các sửa F2–F5 chỉ đụng chữ trên màn hình hoặc visual, **không** thêm từ vào lời đọc. |
| F2 | minor | 5 (OS ①), 8 (OS) | Luật "mỗi việc: C := C + 1" đặt cạnh "nhận thư số t: C := max(C, t) + 1" có thể bị đọc thành việc nhận cộng hai lần (vì nhận thư cũng là "một việc"). Nguồn tách rõ hai trường hợp: S3 §6 (1) "internal event or a send event", S4 Def. 3.5 (1) "internal event or a send event". | OS nhịp 8: `việc thường / gửi: C := C + 1` · `nhận thư số t: C := max(C, t) + 1`. OS nhịp 5 ①: "việc thường: **+1**" (② và ③ giữ nguyên). Lời đọc giữ nguyên, vì "…rồi cộng một" ở luật nhận chính là lần cộng một của việc nhận. |
| F3 | minor | 10 (OS nhỏ) | "chắc chắn đồng thời" đúng theo S3 §6. Nhưng tập này vừa nói "số không nói mấy giờ" mà chữ "đồng thời" lại dễ đọc thành "cùng một lúc". Thực tế cặp 3–3 trong E1 (đóng lò, nhận hàng) xảy ra ở giờ thật 9.0 và 10.0. S1 định nghĩa concurrent là "neither can causally affect the other", không liên quan tới cùng lúc. | OS nhỏ: "số bằng nhau ⇒ chắc chắn **đồng thời** (`concurrent`: không việc nào ảnh hưởng được việc kia)". Có thể thêm cùng chú thích này ở nhịp 11. Không đổi lời đọc. |
| F4 | minor | 12 (visual) | "mũi tên → vẫn nối gửi 2 tới vá lưới 4": nếu vẽ một mũi tên chéo thẳng (kiểu lá thư) từ "gửi 2" tới "vá lưới 4" thì người xem sẽ hiểu lá thư đến tay việc vá lưới. Quan hệ thật đi qua bắc cầu: gửi 2 → nhận 3 → vá lưới 4 (S1 luật 3). | Storyboard: tô sáng **đường đi** gửi 2 → nhận 3 → vá lưới 4 (mũi tên thư cũ cộng đoạn nối trên đường Chài), không vẽ mũi tên mới nối thẳng. Nhãn ASSUMPTION giữ nguyên. |
| F5 | minor | 5–6, 8 (visual) | "Tấm bảng gỗ ghi số đếm" chỉ có trong visual. Nhưng "bảng" là ẩn dụ của cache (bảng giá, bible §4 / season-2 §5), và scriptwriter cũng tự nêu điểm này. Lời đọc không dùng chữ "bảng", nhưng hình dễ gợi lại bảng giá của mùa 1. | Storyboard: vẽ số đếm khác hẳn bảng giá, ví dụ một con số viết ở lề cuốn sổ làng, hoặc một que đếm / mảnh gỗ nhỏ cầm tay. Đừng dùng khung bảng treo giống bảng giá. Không gọi là "thẻ" (thẻ bài, thẻ tre đã có nghĩa riêng). Trong ghi chú storyboard nên gọi là "số đếm", tránh chữ "bảng". |

## Ghi chú (không phải lỗi)

- **G1, giờ Thìn / giờ Tỵ.** Chấp nhận dùng làm nhãn trong truyện. Thứ tự Thìn trước Tỵ là kiến thức văn hoá phổ thông, mình đã đối chiếu (vi.wikipedia "Địa chi", hạng C, chỉ dùng cho chi tiết truyện). Cách dùng khớp ds37 và ds39, đúng season-2 §3 (tên giờ là nhãn, không quy đổi ra giờ đồng hồ). Không cần đổi về "giờ trống 9/10". **Điều kiện:** không ghi khung giờ (7–9, 9–11) lên hình. Dòng nhỏ "giờ Thìn sớm hơn giờ Tỵ" giữ được.
- **G2, bỏ thứ tự toàn phần / phá hoà theo mã xóm.** Chấp nhận. Outline hàng 38 không yêu cầu nội dung này, và không câu hay hình nào ngụ ý số Lamport cho một thứ tự duy nhất. Ba cặp số bằng nhau ở nhịp 6 được dòng nhỏ nhịp 10 giải thích (đồng thời), nên không để lại câu hỏi "cái nào trước" mà tập không trả lời.
- **G3, research.** Số liệu trong sources/notes nhất quán với nhau: 622.516 là số cặp a→b, 849.660 là số cặp phản ví dụ của chiều ngược. Fidge 1988 không mở được và không được dùng làm căn cứ. Script đã tôn trọng điểm này.

## Kiểm từng ⚠ (season-2 §2.5; outline-s2 ghi chú, mục 38)

| ⚠ | Kiểm ở đâu | Kết quả |
|---|---|---|
| a→b ⇒ C(a) < C(b), **không** có chiều ngược | VO nhịp 10, OS nhịp 10 (dòng 1 đúng, dòng 2 "KHÔNG đúng", bị gạch), visual mũi tên một chiều; ý chính; takeaway | **Đạt.** Không chỗ nào viết ngược hay ngụ ý "số nhỏ hơn thì xảy ra trước / gây ra". Phản ví dụ khớp E1. |
| a→b là "có thể đã ảnh hưởng", không phải "đã gây ra" | VO + OS nhịp 12 (Khác với làng); takeaway; câu kết dựa vào nhịp 12 | **Đạt.** Nguồn A: S1, S3 §6, S4 §1. |
| Số bằng nhau ⇒ chắc chắn đồng thời | Chỉ ở OS nhỏ nhịp 10 | **Đạt** (S3 §6, E1). Chữ "đồng thời" cần chú thích (F3, minor). |
| Gửi cũng cộng một trước khi ghi số | VO nhịp 5 "Gửi thư cũng là một việc: cộng một, rồi ghi số lên thư"; OS ②; nhịp 6 gửi = 2 | **Đạt** (S1 IR2a; S3 §6). |
| (brief) Không "Fidge phát minh"; không "số bất kỳ"; không "không phát hiện được đồng thời" | Toàn script | **Đạt.** Không xuất hiện. Nhịp 11 không ghi tên người. |

## Code
- File: `research/code/lamport_demo.py` · Môi trường: Python 3.9.6 (thư viện chuẩn), macOS, chạy `python3 -I` ngày 2026-11-01 · Kết quả: exit 0, "KẾT QUẢ: OK". Output **trùng từng dòng** với `research/code/output.txt` (chỉ khác ba dòng metadata môi trường ở đầu và dòng `exit=0` mà researcher ghi thêm).
- Phần 1: gửi 2 < nhận 3; giờ trống nhận 9.0 < gửi 10.0; kéo lưới 1 < đóng lò 3 mà không liên quan. Phần 2: (a) 0 · (b) 849.660 · (c) 0 · (d) 0 · (e) 0.
- Chạy kiểm thêm (script tạm ngoài repo, dùng lại model của E1): thêm "vá lưới" sau "nhận" thì ra L = 4, V = [2,4], gửi → vá lưới = True (đi qua nhận).
- Khớp lời nói: **có**. Pseudo-code trên màn hình (nhịp 8) đúng luật d = 1 (S3 §6, S4 3.5) và có ghi là ký hiệu luật.

## Hook & tiêu đề
- Được nội dung chứng minh: **có**. Hook "nhận trước khi gửi" được nhịp 3 chứng minh và nhịp 5–6 giải. Tiêu đề "Việc nào xảy ra trước?" được trả lời có giới hạn: xếp được khi có quan hệ happened-before; nhịp 10–11 nói rõ khi nào số không trả lời được.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không có tên hệ thống, sản phẩm hay sự cố thật.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không áp dụng (pillar SYS, không có nội dung tấn công).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (F1–F5) · Ghi chú: 3
- Gate **passed**. F1 (ghi số đếm vào header) nên sửa trước storyboard. F2, F3 là sửa chữ trên màn hình, không đổi số âm tiết. F4, F5 là chỉ dẫn cho storyboarder.
