# Notes — 2026-038-ds38-viec-nao-xay-ra-truoc

> Researcher, 2026-11-01. Nguồn: `sources.md` (S1–S4, E1). S1, S3, S4 đã tải PDF và đọc nguyên văn (không qua công cụ tóm tắt); S2 đọc HTML nguyên văn. Fidge 1988 **không** mở được. Không viết script ở đây.

## 1. Tóm tắt dễ hiểu

- **Vì sao không dùng giờ.** Trong hệ phân tán, "đôi khi không thể nói việc nào xảy ra trước" [S1 Giới thiệu]. Đồng hồ máy "không chính xác tuyệt đối" [S1], nên Lamport định nghĩa thứ tự **không dùng đồng hồ vật lý** [S1]. Ngay cả giờ thật lý tưởng cũng chỉ "khớp" chứ không "đặc trưng" được nhân quả — giờ trước không có nghĩa là gây ra [S4 §3.2]. → Hook "theo giờ trống, 'nhận' sớm hơn 'gửi'" là hệ quả của lệch giờ (ds37); E1 minh hoạ với độ lệch giả định.
- **Happened-before (→).** Ba luật [S1]: (1) cùng một bên, việc trước → việc sau; (2) gửi một lá thư → nhận chính lá thư đó; (3) bắc cầu. Hai việc không bên nào → bên nào là **đồng thời** (concurrent). Kết quả là **thứ tự từng phần** (partial order): có những cặp việc không xếp được [S1]. Nghĩa: "a → b nghĩa là a **có thể** đã ảnh hưởng tới b" [S1; S3 §6: "It only means that e could cause e′"]. Gửi và nhận thư đều tính là một việc [S1].
- **Đồng hồ Lamport.** Đồng hồ ở đây chỉ là "cách gán một con số cho mỗi việc", không liên quan giờ thật, làm bằng bộ đếm [S1]. Luật (dạng phổ biến, d = 1) [S3 §6; S4 Def. 3.5]:
  1. Mỗi việc ở một bên (kể cả việc **gửi**): số đếm cộng 1, việc mang số mới.
  2. Gửi thư: ghi số của việc gửi lên thư.
  3. Nhận thư mang số t: số đếm = **max(số của mình, t) + 1**; việc nhận mang số đó.
  Bản gốc Lamport viết tổng quát hơn: tăng giữa hai việc liên tiếp (IR1); khi nhận, đặt số "≥ số hiện tại và > số trên thư" (IR2b) [S1]. max+1 là một cách thoả mãn; dạng này được Mattern và Schwarz–Mattern ghi tường minh [S3, S4].
- **Điều kiện đồng hồ (Clock Condition).** Nếu a → b thì C(a) < C(b) [S1]. Lamport nói luôn: "không thể mong chiều ngược lại cũng đúng" [S1]. E1: 0 vi phạm trên 622.516 cặp a→b.
- **Chiều ngược sai.** C(a) < C(b) **không** chứng minh a → b; có thể hai việc đồng thời [S3 §6; S4 §3.2]. E1: 849.660 cặp số nhỏ hơn mà không liên quan. Ví dụ trong E1: "Chài kéo lưới" số 1 < "Gốm đóng lò" số 3, nhưng hai việc không liên quan.
- **Nhưng số Lamport vẫn nói được hai điều** [S3 §6]: (i) C(a) < C(b) ⇒ b **không thể** đã gây ra a; (ii) hai số **bằng nhau** ⇒ chắc chắn đồng thời. Cái không nói được: số khác nhau thì có liên quan hay không [S3 §6; S4 §3.2].
- **Vector clock (chỉ nhắc tên).** Mỗi bên giữ một dãy số, một ô cho mỗi bên; nhận thư thì lấy max từng ô [S3 §7]. Với vector: a → b **khi và chỉ khi** V(a) < V(b), nên phân biệt được "liên quan" và "đồng thời" [S3 Thm 10; S4 §3.1; E1]. Giá: mỗi thư mang dãy dài bằng số bên (N) [S4 §4.1, §4.3]. Nguồn gốc: Fidge và Mattern (1988) độc lập; S4 nói khái niệm "không thể gán cho một người" [S3 §10; S4 chú thích 3].
- **Thứ tự toàn phần.** Xếp theo số; bằng số thì phá hoà bằng một thứ tự **tuỳ chọn** giữa các bên (vd. mã làng) [S1; S4 Def. 3.6]. Thứ tự này **không duy nhất** (đổi đồng hồ khác thì ra thứ tự khác), không phản ánh giờ thật, chỉ bảo đảm không xếp việc bị gây ra lên trước việc gây ra [S1; S4 Def. 3.6]. Lamport dùng nó để giải bài loại trừ lẫn nhau và máy trạng thái phân tán [S1; S2] (ngoài phạm vi video).

## 2. Khẳng định dự kiến trong brief — kết quả

| # | Khẳng định (brief) | Kết quả | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | Happened-before (→) định nghĩa thứ tự nhân quả giữa sự kiện trong hệ phân tán (Lamport 1978) | **verified** (có sắc thái) | S1; S4 §1 | Là thứ tự **từng phần**; nghĩa là "**có thể** ảnh hưởng" (potential causality), không phải "đã thật sự gây ra" [S1; S3 §6]. |
| 2 | Tăng bộ đếm trước mỗi sự kiện; gửi kèm giá trị; nhận thì = max(local, nhận) + 1 | **verified** | S3 §6; S4 Def. 3.5; S1 IR1/IR2 (dạng tổng quát); E1 | Công thức "max + 1" có nguyên văn ở S3/S4, **không** có nguyên văn ở S1 (S1: "≥ hiện tại và > Tm"). Trên màn hình, nếu ghi nguồn cho công thức: ghi Lamport 1978 + Mattern 1989 hoặc nói "cách làm phổ biến". |
| 3 | Nếu a → b thì C(a) < C(b); chiều ngược lại không đúng | **verified** | S1 (Clock Condition + câu "converse"); S3 §5–§6; S4 §3.2; E1 | Đây là ⚠ của tập (đã từng viết ngược ở bản nháp outline). |
| 4 | Hai sự kiện đồng thời có thể có số bất kỳ; Lamport clock không phát hiện được tính đồng thời; vector clock thì có (Fidge/Mattern) | **partially** | S3 §6–§7, Thm 10; S4 §3.1–§3.2 | (a) "số bất kỳ" → nên là "bằng nhau, lớn hơn hay nhỏ hơn đều có thể" [S3 §6; S4 §3.2]. (b) "không phát hiện được" quá mạnh: số **bằng nhau** ⇒ đồng thời [S3 §6]; đúng là **nói chung** không chứng minh được hai việc không liên quan [S4 §3.2]. (c) Vector clock đặc trưng được → [S3 Thm 10; S4 §3.1] — verified. (d) "Fidge" chỉ qua trích dẫn (S3 §10, S4 chú thích 3), bài gốc chưa mở. |
| 5 | Tạo thứ tự toàn phần bằng cách phá hoà theo ID tiến trình | **verified** | S1 (Ordering the Events Totally); S4 Def. 3.6; E1 | Lamport: "any arbitrary total ordering of the processes" — ID chỉ là một lựa chọn. Thứ tự không duy nhất, không phải thứ tự giờ thật [S1; S4]. |

Không khẳng định nào bị **unsupported** hoàn toàn; khẳng định 4 phải sửa câu chữ (§5).

## 3. Ánh xạ làng → kỹ thuật (đối chiếu outline hàng 38, season-2 §5)

| Trong làng | Kỹ thuật | Khớp? | Nguồn |
|---|---|---|---|
| Gốm báo "đã gửi", Chài báo "đã nhận"; theo giờ trống "nhận" sớm hơn "gửi" | lệch đồng hồ vật lý làm sai thứ tự gửi → nhận | khớp | S1; S4 §3.2; E1 |
| Mỗi làng giữ một con số đếm | mỗi **tiến trình** một bộ đếm Ci | khớp (một "làng" = một bên/tiến trình; thật ra mỗi máy/tiến trình một bộ đếm) | S1 |
| Mỗi việc cộng một | IR1 / Ci := Ci + 1 | khớp — **việc gửi cũng là một việc**, cộng một trước khi ghi lên thư | S1; S3 §6 |
| Gửi thư thì ghi số lên thư | IR2(a), timestamp trên thư | khớp | S1; S3 §6 |
| Nhận thì lấy số lớn hơn giữa mình và thư rồi cộng một | Ci := max(Ci, t) + 1 | khớp | S3 §6; S4 Def. 3.5 |
| Việc gây ra luôn có số nhỏ hơn (nên "gửi" < "nhận") | Clock Condition | khớp; "gây ra" nên hiểu là "có thể đã ảnh hưởng" | S1; S3 §6 |
| Số nhỏ hơn không chứng minh hai việc có liên quan; cần cách khác (vector clock) | converse fails; vector time characterizes causality | khớp | S1; S3 Thm 10; S4 §3.2 |
| Mầm tập sau: đường ngập, hai bên cùng sửa một con số, không bên nào biết bên kia | sự kiện đồng thời / xung đột ghi (ds39) | khớp: không có thư qua lại ⇒ không có → ⇒ đồng thời theo định nghĩa | S1 (định nghĩa concurrent); S3 §10 (version vector báo conflict — chỉ để biết, thuộc ds39) |

Lưu ý vẽ/đếm cho scriptwriter, storyboard: nếu lên hình con số cụ thể, dùng đúng dãy trong E1 (Gốm: 1 nung, 2 gửi, 3 đóng lò; Chài: 1 kéo lưới, 2 bán cá, 3 nhận) — đã chạy kiểm. Nếu đổi chuỗi việc, phải tính lại theo luật max+1 (vd. Chài có 5 việc trước khi nhận thư số 2 thì nhận = max(5, 2) + 1 = 6).

## 4. Nhịp "Khác với làng ở chỗ…" — các phương án có nguồn

- **K1: Số đếm không phải giờ.** "Khác với làng ở chỗ: số ấy không cho biết việc xảy ra lúc nào hay cách nhau bao lâu — chỉ cho biết thứ tự." Nguồn: S1 Logical Clocks ("no assumption about the relation of the numbers Ci(a) to physical time … counters with no actual timing mechanism"); S4 §3.2 ("nothing about the real-time order can be derived from L(e) < L(e′)"). Dễ hiểu nhất cho người không học IT; chặn hiểu lầm "số Lamport là giờ đã sửa lệch".
- **K2: Chỉ thấy những gì đi qua thư mang số.** "Khác với làng ở chỗ: máy chỉ biết thứ tự qua những lá thư mang số; người làng nhắn miệng cho nhau thì đồng hồ không biết." Nguồn: S1 Anomalous Behavior (ví dụ gọi điện thoại cho bạn ở thành phố khác: "precedence information is based on messages external to the system"). Có ví dụ gốc từ chính bài báo; nối với mầm ds37 ("có việc không qua trạm").
- **K3 (khuyến nghị): "Trước" chỉ là "có thể đã ảnh hưởng", không phải "đã gây ra".** "Khác với làng ở chỗ: máy không biết việc nào thật sự gây ra việc nào — chỉ biết việc nào **có thể** đã ảnh hưởng tới việc nào." Nguồn: S1 ("a → b means that it is possible for event a to causally affect event b"); S3 §6 ("does not necessarily mean that e causes e′ … It only means that e could cause e′"); S4 §1. Lý do khuyến nghị: Ý chính và câu kết nháp dùng chữ "gây ra" (đúng chiều, nhưng người xem dễ hiểu là nhân quả thật); trong làng "gửi hàng" gây ra "nhận hàng" theo nghĩa đen, còn trong hệ thống mọi việc của Chài **sau** khi nhận thư đều "sau" việc gửi, dù chẳng liên quan nội dung. K3 sửa đúng chỗ ẩn dụ lệch.
  - Biến thể gộp K2 + K3 (vẫn một câu): "…chỉ biết việc nào có thể đã ảnh hưởng tới việc nào, qua những lá thư mang số."

Bible: một câu, 3–5 giây — chọn **một**. Khuyến nghị K3 (hoặc biến thể gộp nếu đủ thời lượng); K1 là lựa chọn dự phòng đơn giản nhất.

## 5. Đề xuất sửa brief / outline

1. **[minor] Brief khẳng định 4, "có thể có số bất kỳ".** Sửa: "hai việc đồng thời có thể mang số bằng nhau, lớn hơn hay nhỏ hơn" [S3 §6; S4 §3.2].
2. **[minor] Brief khẳng định 4, "Lamport clock không phát hiện được tính đồng thời".** Quá tuyệt đối: số bằng nhau ⇒ đồng thời [S3 §6]. Sửa: "số Lamport **nói chung** không cho biết hai việc có liên quan hay chỉ tình cờ trước sau" [S4 §3.2]. Mức VO "số nhỏ hơn không chứng minh có liên quan" (như Ý chính) là đúng — giữ.
3. **[minor] Brief khẳng định 2 / nguồn outline.** "max + 1" không có nguyên văn trong Lamport 1978 (S1 viết "≥ hiện tại và > Tm"). Outline cột nguồn chỉ có Lamport 1978 → nên thêm Mattern 1989 [S3] (và/hoặc Schwarz & Mattern 1994 [S4]) cho công thức. Cách nói trên video không cần đổi.
4. **[minor, ⚠ ẩn dụ] Outline cột giải pháp + Ý chính: "việc gây ra luôn có số nhỏ hơn việc bị gây ra".** Đúng chiều (đã sửa từ bản nháp sai) [S1]. Nhưng "gây ra" trong hệ thống = "có thể đã ảnh hưởng" [S1; S3 §6] → xử lý bằng K3, hoặc VO nói "việc **có thể** gây ra". Câu kết nháp "chỉ cần việc gây ra luôn đứng trước việc nó gây ra" giữ được nếu K3 có mặt.
5. **[minor] "Mỗi việc cộng một; gửi thư thì ghi số lên thư".** Phải rõ việc **gửi** cũng cộng một trước khi ghi lên thư [S3 §6; S1 IR2a: Tm = Ci(a) của chính việc gửi]. Nếu script để việc gửi không cộng một thì việc gửi trùng số với việc liền trước ở cùng làng — vi phạm điều kiện C1 của S1 (hai việc liên tiếp ở một bên phải có số tăng). Dùng đúng thứ tự: cộng một → ghi số đó lên thư.
6. **[minor] Câu kết nháp "Không cần biết mấy giờ."** Đúng trong phạm vi thứ tự bên trong hệ thống. Không mở rộng thành "không bao giờ cần đồng hồ thật": chính S1 dùng đồng hồ vật lý để tránh "anomalous behavior" với việc ngoài hệ thống (K2). Không cần nói lên video; chỉ đừng viết VO tuyệt đối hoá.
7. **[info] "(Fidge/Mattern)".** Được dùng tên theo S3/S4, nhưng không nói "Fidge phát minh" (bài gốc chưa đọc; S4 nói khái niệm không thể gán cho một người). Gợi ý chữ nhỏ trên màn hình: "vector clock" (không ghi người) hoặc "Fidge; Mattern — 1988".

## 6. Kiểm các ⚠ của tập 38 (outline-s2 "Ghi chú cho người viết")

- ⚠ "Lamport: a→b ⇒ C(a)<C(b), **không** có chiều ngược lại — đã từng viết sai ở bản nháp đầu" → **đúng**, nguyên văn S1: "if a → b then C(a) < C(b)" và "we cannot expect the converse condition to hold as well". Outline hiện tại viết đúng chiều. Fact-checker cần soát: VO, chữ trên màn hình, và sơ đồ phần Engineering (mũi tên ⇒ một chiều; nếu vẽ chiều ngược thì phải gạch/đánh dấu "không đúng"). E1 có phản ví dụ cụ thể (kéo lưới 1 < đóng lò 3).

## 7. Ví dụ thực tế (cho mở đầu / đối chiếu)

- **Ví dụ của chính Lamport** [S1 Anomalous Behavior]: một người gửi yêu cầu A trên máy A, rồi **gọi điện** cho bạn ở thành phố khác bảo gửi yêu cầu B trên máy B; B có thể nhận số nhỏ hơn và bị xếp trước A, vì hệ thống không thấy cuộc điện thoại. Có thật trong bài, dùng được cho K2 hoặc cho storyboard (người làng nhắn miệng).
- **Ví dụ trong bài S1 Hình 1:** p3 và q3 đồng thời dù vẽ q3 "sớm hơn" về giờ — "process P cannot know what process Q did at q3 until it receives the message at p4". Hợp với hook.
- **Nguồn gốc ý tưởng** [S2]: Lamport kể bài bắt nguồn từ ghi chú "The Maintenance of Duplicate Databases" của Johnson & Thomas (dùng timestamp trên thư) — chỉ là bối cảnh, hạng B.
- **Version vector** [S3 §10, dẫn Parker et al. 1983]: phát hiện hai bản sao file bị sửa độc lập khi mạng bị chia — cầu nối tự nhiên sang ds39; không cần đưa vào ds38.
- Mở đầu tập dùng chuyện làng (hư cấu, theo series). Không tìm được sự cố công khai cụ thể về "log nhận trước gửi" có nguồn A/B (xem `sources.md`).

## 8. Hiểu lầm phổ biến & sắc thái

- **"Số nhỏ hơn thì xảy ra trước / gây ra"** → sai; chỉ chiều a → b ⇒ số nhỏ hơn là đúng [S1; S3; S4; E1]. (⚠ của tập.)
- **"Số Lamport là giờ đã chỉnh"** → không; không liên quan giờ thật, không đo khoảng cách [S1; S4 §3.2]. Hai việc đồng thời có thể mang số ngược với giờ thật [S4 §3.2].
- **"→ = nhân quả thật"** → "có thể ảnh hưởng" [S1; S3 §6]. Mọi việc sau khi nhận thư đều "sau" việc gửi, dù không liên quan nội dung.
- **"Lamport clock không nói được gì về đồng thời"** → quá mạnh; số bằng nhau ⇒ đồng thời; số nhỏ hơn ⇒ bên kia không thể gây ra bên này [S3 §6].
- **"Thứ tự toàn phần theo (số, mã) là thứ tự thật"** → không; chỉ là một thứ tự hợp lệ, không duy nhất, cả hệ cùng dùng [S1; S4 Def. 3.6]. Phá hoà bằng mã thì công bằng lệch về một phía; Lamport có chú thích về cách "công bằng hơn" [S1 chú thích 3] — ngoài phạm vi.
- **Việc ngoài hệ thống** (điện thoại, nhắn miệng) không được tính [S1 Anomalous Behavior].
- **Vector clock không miễn phí**: thư mang dãy N số; nói chung không làm nhỏ hơn N được [S4 §4.1, §4.3] — chỉ để biết, ngoài phạm vi.
- **Cái gì là "một việc"** do ứng dụng chọn [S1 chú thích 1]; trong làng coi "nung xong mẻ", "gửi hàng"… là việc là hợp lý.
- **Phạm vi** (brief): không nói hybrid logical clock, chứng minh, chi tiết vector clock.

## 9. Code

Brief không có code trên màn hình. Mô phỏng kiểm chứng ở `research/code/` (`lamport_demo.py`, `output.txt`, `README.md`; Python 3.9.6, macOS 15.5; chạy 2026-10-31T21:57Z). Nếu storyboard muốn hiện bảng số của các làng, dùng đúng số trong `output.txt` Phần 1.

## Không tìm được nguồn (phải bỏ khỏi script)

- Chi tiết riêng từ bài Fidge 1988 (chưa mở được) — chỉ nhắc tên theo S3/S4.
- "Lamport clock không bao giờ phát hiện được đồng thời" — quá mạnh, bị S3 §6 bác một phần → dùng "nói chung không cho biết".
- "Đồng thời thì số bất kỳ" — không có nguyên văn → dùng "bằng, lớn hơn hay nhỏ hơn đều có thể".
- Tên hệ thống/sản phẩm thật "dùng Lamport clock" — không có nguồn đã mở → không dùng.
- Sự cố thật "log nhận trước gửi do lệch giờ" — không tìm được nguồn A/B → không dùng.
