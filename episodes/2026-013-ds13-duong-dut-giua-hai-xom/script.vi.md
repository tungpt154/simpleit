# Script (vi) — Đường đứt giữa hai xóm

- **ID:** 2026-013-ds13-duong-dut-giua-hai-xom
- **Series:** Chuyện làng Đình Sinh — tập 13/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.3
- **Số âm tiết (VO):** ~328 → **Ước lượng:** ~88–90s
- **Ý chính:** Khi đường giữa hai nơi bị cắt, không thể vừa luôn trả lời vừa luôn đúng — phải chọn, và có thể chọn khác nhau cho từng việc.

## Phương án hook
1. (Hình) Bà Hai đứng giữa hàng người chờ mua gạo, nhìn sang con đường bị nước cắt. VO: "Bán tiếp thì có thể bán gạo không có. Ngừng bán thì cả xóm đói."
2. "CAP — 'chọn 2 trong 3'? Làng Đình Sinh không được chọn như thế."
3. "Một dòng nước cắt ngang đường. Và bà Hai phải chọn: đúng, hay mở cửa."
**Chọn:** #1 — tình huống buộc phải chọn, người ngoài ngành hiểu ngay; câu hỏi được trả lời ở nhịp 6 và nhịp 8–11.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Bán tiếp thì có thể bán gạo không có. Ngừng bán thì cả xóm đói. | **Bán tiếp — hay ngừng?** | Bà Hai đứng sau quầy, hàng người dài; sau lưng là con đường bị nước cắt. | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy có ba nghìn người. Kho gạo ở xóm Đông. Quầy bà Hai ở xóm Chợ. Bán bao nào, Cam chạy sang trừ sổ kho. | Cartouche: **Làng Đình Sinh · 3.000 người** · `Quầy bà Hai (xóm Chợ) ⇄ Sổ kho (xóm Đông)` | Bản đồ nhỏ hai xóm: kho lương ở xóm Đông, chợ ở xóm Chợ, nối bằng một con đường đất; Cam chạy qua lại với tờ giấy. | ASSUMPTION |
| 3 | 11–15s | Một đêm mưa, nước cắt con đường duy nhất. | **Đường đứt** | Dòng nước xiết cắt ngang đường; Cam đứng bên này, bất lực. | ASSUMPTION |
| 4 | 15–23s | Giờ đầu: bà Hai chờ. Buổi chiều: hàng người dài ra. Ngày thứ hai: có nhà hết gạo nấu. | **Giờ đầu: chờ · Chiều: đông · Ngày 2: hết gạo** | Ba khung nhỏ: bà Hai ngồi đợi; hàng người dài; nồi không trên bếp. | ASSUMPTION |
| 5 | 23–29s | Bán tiếp, có khi kho chỉ còn mười bao mà quầy đã bán hai mươi. Ngừng bán thì sổ luôn đúng — nhưng dân phải chờ. | **Bán tiếp:** có thể bán quá · **Ngừng:** đúng, nhưng chờ | Khung chia đôi: bên trái chồng bao gạo "ma" vượt kho; bên phải cửa quầy đóng. | ASSUMPTION |
| 6 | 29–44s | Cụ Bá quyết: tuỳ việc. Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau. Còn giấy mua bán ruộng thì dừng, đợi thông đường. Cái giá: có nhà mua thiếu, có việc phải chờ. | **Gạo cứu đói:** bán · giới hạn 1 đấu/nhà · đối chiếu sau · **Giấy ruộng:** dừng · **Giá:** thiếu và chờ | Quầy bà Hai mở với biển "Mỗi nhà 1 đấu"; bên cạnh, bàn giấy ruộng úp sổ, biển "Đợi thông đường". | ASSUMPTION |
| 7 | 44–48s | *(tiếng mõ)* Trong hệ thống, đường đứt giữa hai nhóm máy gọi là **network partition** — phân mảnh mạng: mạng bị chia cắt. | **NETWORK PARTITION** · phân mảnh mạng | Tờ giấy lật sang mặt sau. Hai cụm máy, dây nối giữa đứt; biểu tượng con nước giữa hai cụm. | FACT [S1][S2] |
| 8 | 48–56s | Định lý **CAP** nói: khi đang có partition, không thể vừa luôn trả lời — **availability** — vừa luôn đúng như chỉ có một bản dữ liệu — **consistency**. | `CAP` · khi có partition: `C` hay `A` | Một cái cân: đĩa `C` và đĩa `A`; nhãn "chỉ khi đường đứt". | FACT [S3][S2] |
| 9 | 56–62s | Bên nào vẫn nhận ghi, hai bên sẽ lệch nhau. Muốn không lệch, một bên phải tạm từ chối. | nhận ghi → lệch · giữ đúng → một bên từ chối | Hai cụm máy: một cụm ghi số mới, cụm kia số cũ; hoặc một cụm treo biển "tạm đóng". | FACT [S1] |
| 10 | 62–70s | Câu "chọn 2 trong 3" dễ gây hiểu sai. Mạng đứt hay không, mình đâu được chọn. Và lúc đường thông, CAP không bắt mình bỏ C hay A — dù có hệ thống vẫn nới C cho nhanh. | ✕ *"chọn 2 trong 3"* · partition: không phải lựa chọn · bình thường: CAP không ép phải chọn · nhãn nhỏ dưới ô P: `P` = chịu được mạng chia cắt (partition tolerance) | Ba ô C–A–P, chữ "chọn 2" bị gạch; ô P đổi thành biểu tượng con nước "tự đến". | FACT [S1][S2] |
| 11 | 70–76s | Mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn. Đường thông thì đối chiếu, bù sai sót. | chọn theo từng thao tác · giới hạn · khôi phục & bù | Hai biểu tượng: bao gạo (A, có giới hạn) và giấy ruộng (C, dừng); mũi tên "đối chiếu" khi đường nối lại. | FACT [S1] |
| 12 | 76–81s | Khác với làng ở chỗ: máy không thấy con nước, chỉ thấy bên kia chậm trả lời — và tự định chậm bao lâu thì coi là đứt. | **Khác với làng:** không thấy đường đứt — chỉ thấy chậm, rồi tự đặt hạn | Đồng hồ đếm bên cạnh một mũi tên chờ mãi chưa có trả lời. | FACT [S1] |
| 13 | 81–86s | Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa. | Cartouche đỏ son: *"Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa."* | Quay về mặt trước tờ tranh: nước rút, Cam chạy qua đường với sổ đối chiếu; con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 86–90s | Nhưng rồi… làng năm nghìn người, ghi một dòng vào sổ phải chờ nửa buổi. | **Tập sau:** Cuốn sổ dày quá | Người giữ sổ đình lật cuốn sổ dày như cái gối, hàng người chờ trước nhà; mặt trời đã lên đỉnh đầu. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `network partition`, `CAP`, `C` (consistency), `A` (availability), `P` (partition).

## Takeaway (1 câu)
CAP chỉ ép bạn chọn khi mạng đứt: lúc ấy, với từng loại việc, hãy quyết định vẫn trả lời (chấp nhận lệch, đối chiếu sau) hay giữ đúng (chấp nhận từ chối).

## Ghi chú cho fact-checker
- 3.000 người, "mười bao / hai mươi bao", "mỗi nhà một đấu" là **minh hoạ**.
- ⚠ Nhịp 8 giới hạn phạm vi CAP: "khi đang có partition". S3: "In a network subject to communication failures, it is impossible for any web service to implement an atomic read/write shared memory that guarantees a response to every request." "Luôn đúng như chỉ có một bản dữ liệu" là cách nói gọn của linearizability/atomic consistency (S2: "Consistency in CAP actually means linearizability"; không phải C của ACID — có thể thêm chữ nhỏ trên màn hình nếu storyboard còn chỗ). "Luôn trả lời" = mọi node không hỏng đều trả lời không lỗi (S2).
- ⚠ Nhịp 10: S1 — "The '2 of 3' formulation was always misleading"; "because partitions are rare, there is little reason to forfeit C or A when the system is not partitioned". "Mạng đứt hay không, mình đâu được chọn" dựa trên S2 ("you don't really have any choice in this matter") và S1 ("designers cannot forfeit P"). Không nói "partition hiếm" trên video vì tần suất tuỳ hệ thống.
- Nhịp 6 & 11 khớp với ví dụ ATM của Brewer (S1): trong partition mode, ATM giới hạn số tiền rút ròng tối đa k, sau đó khôi phục và bù sai sót. "Gạo cứu đói / giấy ruộng" minh hoạ "the choice can change according to the operation or even the specific data" (S1).
- Nhịp 12: S1 — "there is no global notion of a partition, since some nodes might detect a partition, and others might not"; "designers can set time bounds intentionally according to target response times". Gợi lại tập 5 (giờ hẹn = timeout) và tập 6 (im lặng ≠ thất bại).
- Không gắn nhãn "CP/AP" cho bất kỳ database nào (S2 phản đối cách gắn nhãn này).
- ⚠ (v2) Nhịp 10 bỏ câu tuyệt đối "chẳng có lý do gì bỏ C hay A". S1 viết "there is **little** reason to forfeit C or A when the system is not partitioned", và cùng bài: "Sometimes it makes sense to forfeit strong C to avoid the high latency of maintaining consistency over a wide area". Câu mới "CAP không bắt mình bỏ C hay A — dù có hệ thống vẫn nới C cho nhanh" khớp cả hai, và khớp tập 10–11 (bản sao đọc ra số cũ khi không có partition, vì chép bất đồng bộ cho nhanh).
- (v2) Quầy bà Hai đặt ở **xóm Chợ** (bible: quầy bà Hai ở chợ; tập 15: chợ ở xóm Chợ). Đường đứt giữa xóm Đông (kho) và xóm Chợ (quầy). Outline ghi "quầy gạo xóm Đoài" — đổi xóm, không đổi bài học.
- (v2) Teaser: "tra một tên phải chờ nửa buổi" thay cho "cuốn sổ dày đến mức tra một tên mất nửa buổi", để khớp tập 14 v2 (nguyên nhân là một người giữ sổ không gánh xuể, không phải độ dày của sổ). Giữ ý mầm của outline.
- Thuật ngữ theo `docs/glossary.md`: "phân mảnh mạng (network partition)".
- Hình ảnh tiến hoá: Cam chạy thư (tập 1–8) giờ chạy sổ; giờ hẹn (tập 5).

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` v1 (failed, 1 major · 3 minor) và quyết định của lead: **major** nhịp 10 đổi câu tuyệt đối thành "lúc đường thông, CAP không bắt mình bỏ C hay A — dù có hệ thống vẫn nới C cho nhanh" (on-screen: "bình thường: CAP không ép phải chọn"). Minor: quầy bà Hai chuyển về xóm Chợ; "phân mảnh mạng" theo glossary; thêm nhãn `P` = partition tolerance; teaser khớp tập 14 v2; dồn mốc thời gian để kết thúc ≤ 90s.
- v2.2 (2026-10-26, lead) — teaser đổi "tra một tên" → "ghi một dòng vào sổ" cho khớp tập 14 v2.2.
- **v2.3 (2026-10-28)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
