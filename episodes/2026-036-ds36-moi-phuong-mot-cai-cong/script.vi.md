# Script (vi) — Mỗi phường một cái cổng

- **ID:** 2026-036-ds36-moi-phuong-mot-cai-cong
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 36/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 36)
- **Phiên bản:** v3 (2026-11-03, concept xóm)
- **Số âm tiết (VO):** lệnh bible §6 (locale mặc định) cho v3 ra **326** (đo 2026-11-03 sau khi đổi sang xóm; v2: 330; trần mùa 2 ≤ 330). Chưa gồm câu outro. Bấm giờ bằng Thanh Bình ở QA (ds25 cùng mức đã ra ~92s).
- **Ý chính:** Việc service nào cũng phải làm (xác thực, giới hạn tần suất, ghi log, chỉ đường) thì gom về một lối vào chung cho yêu cầu từ bên ngoài, gọi là API gateway. Cái giá: mọi yêu cầu thêm một chặng, và gateway thành chỗ mọi yêu cầu từ ngoài phải qua. Gateway không thay việc service tự kiểm quyền chi tiết, và phải chặn yêu cầu từ ngoài đi vòng qua gateway.

## Phương án hook
1. (Hình) Ngã tư giữa bốn phường, mỗi cổng phường có một người kiểm thẻ bài; riêng cổng phường nồi bỏ trống, một người lạ mặt trống đang bước vào. VO: "Bốn phường, bốn chỗ kiểm thẻ bài… mà người lạ vẫn lọt vào."
2. "Chị Lái đi ba phường, trình thẻ bài ba lần."
3. "Phường nào cũng tự gác cổng. Chính vì thế mà có cổng bị quên."
**Chọn:** #1. Nghịch lý "kiểm ở nhiều chỗ mà vẫn lọt" là câu hỏi thật, được trả lời ở nhịp 5 (phường nồi quên kiểm) và nhịp 9 (gom việc chung về một chỗ). Hook #2 được nhịp 4 chứng minh, #3 được nhịp 5 chứng minh; không phương án nào hứa điều mà nội dung không có.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Bốn phường, bốn chỗ kiểm thẻ bài… mà người lạ vẫn lọt vào. | **Bốn phường, bốn chỗ kiểm — người lạ vẫn lọt** | Ngã tư giữa bốn phường; ba cổng phường có người cầm thẻ bài soi; cổng phường nồi bỏ trống, người lạ mặt trống (`nguoiLa`) bước qua. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh giờ tràn ra ngoài cổng làng cũ. Bốn phường than, rèn, nồi, sửa xe, mỗi phường mở cổng riêng ra đường. | Cartouche: **Làng Đình Sinh · tràn qua cổng làng cũ** · `Than · Rèn · Nồi · Sửa xe` — **mỗi phường một cổng** | Từ trên cao: cổng làng cũ của ông Cổng (ds25, ds27) nằm lọt giữa Đình Sinh đã lớn; nhà cửa, phường nghề toả ra ngoài luỹ tre cũ. Bốn phường (khói lò than, đe rèn, chồng nồi, bánh xe), mỗi phường trổ một cổng thẳng ra con đường lớn, nơi đường từ bốn xóm (Gốm, Chè, Chài, Lụa) dồn về. | ASSUMPTION |
| 3 | 10–14s | Mỗi phường tự kiểm thẻ bài, phát thẻ tre, ghi sổ. Khách thưa thì không sao. | **Phường nào tự lo phường nấy** | Ở mỗi cổng phường: một người soi thẻ bài, một ống thẻ tre (nhắc ds25), một cuốn sổ; vài khách vào ra thong thả. | ASSUMPTION |
| 4 | 14–19s | Khách đông: chị Lái đi ba phường, trình thẻ bài ba lần, xếp hàng ba lần. | **3 phường = 3 lần trình thẻ bài, 3 lần xếp hàng lấy thẻ tre** | Chị Lái (đòn gánh, khăn mỏ quạ xanh) đứng ở ba hàng chờ nối tiếp nhau; bộ đếm "1 · 2 · 3" cạnh mỗi hàng. | ASSUMPTION |
| 5 | 19–24s | Khách xóm Chè đi lạc. Phường nồi bận, quên kiểm thẻ bài, người lạ đi thẳng vào. | **Khách đi lạc · Một phường quên kiểm** | Bà Thơm (nón lá, giỏ chè đeo hông) đứng giữa ngõ rẽ, ngơ ngác; cảnh lặp lại hook: cổng phường nồi trống, người lạ đi vào. | ASSUMPTION |
| 6 | 24–36s | Cụ Bá dựng một trạm ở cổng Đình Sinh: kiểm thẻ bài một lần, phát thẻ tre, ghi sổ, chỉ đường. Phường vẫn tự xem sổ quyền. Giá: khách thêm một chặng, trạm thành chỗ khách nào cũng phải qua. | **Trạm ở cổng Đình Sinh:** kiểm thẻ bài · phát thẻ tre · ghi sổ · chỉ đường · **Phường vẫn giữ sổ quyền** · **Giá: thêm một chặng — khách nào cũng phải qua trạm** | Cụ Bá vuốt râu chỉ tay ra cổng Đình Sinh; trạm dựng lên, ông Cổng ngồi ghế tre ở trạm: người soi thẻ bài, ống thẻ tre, cuốn sổ, tấm biển chỉ đường bốn hướng. Trong phường rèn, người giữ cửa kho vẫn mở sổ quyền (nhắc ds27). Giữa hai phường, người phường rèn vẫn sang thẳng phường than đặt than, không qua trạm (nhắc ds21–23). Trạm lúc đầu một quầy: hàng người dài uốn quanh (nhắc ds01); quầy đóng cửa, cả hàng đứng im (nhắc ds09); rồi trạm mở thêm hai quầy, hàng chia ba, chạy đều. Phần này chỉ có hình, không có lời; nhịp 10 nói thành lời. | ASSUMPTION |
| 7 | 36–41s | *(tiếng mõ)* Trong hệ thống, trạm ấy là **API gateway**, một lối vào chung cho các service phía sau. | **API GATEWAY** · một lối vào chung | Tờ giấy lật sang mặt sau: một ô đỏ "API gateway" (điểm nhấn đỏ duy nhất) đứng giữa ô "client" (bên ngoài) và bốn ô service mực chàm; hình trạm thu nhỏ thành biểu tượng cạnh ô đỏ, bốn phường thành biểu tượng cạnh bốn ô service. Giữa ô "Rèn" và ô "Than" có một mũi tên mảnh nối thẳng (service gọi service). | FACT [S1][S4][S5] |
| 8 | 41–47s | Mọi yêu cầu từ ngoài vào qua gateway trước, rồi được chuyển tới đúng service. Gọi là định tuyến, **routing**. | `routing` · định tuyến · *(dòng nhỏ)* chia tải giữa nhiều bản của **cùng một** service là việc của `load balancer` — hai việc này hay nằm chung một chỗ | Mũi tên từ ô client vào ô gateway rồi rẽ đúng một trong bốn ô; biểu tượng tấm biển chỉ đường cạnh mũi tên. Mũi tên mảnh Rèn → Than vẫn để nguyên. Dòng nhỏ dưới đáy kèm biểu tượng bàn phân thư (ds02). | FACT [S1][S4][S5]; dòng nhỏ FACT [S1][S4][S6] |
| 9 | 47–53s | Việc service nào cũng phải làm: xác thực, giới hạn tần suất, ghi log. Gateway có thể làm thay, một lần. | `cross-cutting concerns` · `authentication` = xác thực · `rate limiting` = giới hạn tần suất · `logging` = ghi log | Ba nhãn gắn vào ô gateway, mỗi nhãn kèm biểu tượng làng: thẻ bài, ống thẻ tre, cuốn sổ. Ở bốn ô service, ba nhãn trùng lặp mờ dần đi (không xoá hẳn). | FACT [S1][S3][S5] |
| 10 | 53–60s | Cái giá: mọi yêu cầu thêm một chặng. Một bản gateway thì hỏng là đứng cả, quá tải là nghẽn, nên chạy nhiều bản. | `+1 network hop` · `single point of failure` · `bottleneck` → **chạy nhiều bản** | Mũi tên client → service dài thêm một đoạn; một ô gateway duy nhất chuyển xám kèm nhãn SPOF, rồi hàng đợi phình trước nó; tách thành ba ô gateway song song (biểu tượng ba quầy ở trạm). | FACT [S3][S4] |
| 11 | 60–65s | Gateway hợp với kiểm thô. Ai được làm gì với dữ liệu nào, service vẫn nên tự kiểm. | gateway: kiểm thô (được gọi tới đâu) · service: **phân quyền chi tiết** theo nghiệp vụ (`authorization`) | Ô gateway có ổ khoá to, đơn giản; bên trong mỗi ô service có thêm một ổ khoá nhỏ kèm biểu tượng sổ quyền. | FACT [S5][S3]; bổ trợ [S7] |
| 12 | 65–75s | Khác với làng ở chỗ: luỹ tre trong hệ thống không tự mọc. Service còn mở cửa ra ngoài thì người ta đi vòng, nên phải cấu hình để yêu cầu từ ngoài chỉ vào qua gateway. | **Khác với làng:** luỹ tre phải tự dựng — **yêu cầu từ ngoài** chỉ vào qua gateway | Luỹ tre quanh sơ đồ hiện thành nét đứt, có một chỗ hở; một mũi tên từ ngoài lách qua chỗ hở, đi vòng ô gateway, cắm thẳng vào mặt ngoài một ô service. Rồi nét đứt được vẽ liền lại thành luỹ tre: **chỉ mặt hướng ra ngoài** của các ô service bị khoanh kín, cửa ngoài duy nhất là ô gateway. Bên trong luỹ, mũi tên mảnh Rèn → Than vẫn còn nguyên. | FACT [S3][S4][S5] |
| 13 | 75–79s | Việc nào phường nào cũng phải làm thì nên làm một lần ở cổng. | Cartouche đỏ son: *"Việc nào phường nào cũng phải làm thì nên làm một lần ở cổng."* | Quay về mặt trước: trạm ở cổng Đình Sinh ba quầy chạy đều, chị Lái và bà Thơm đi thẳng tới đúng phường; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 79–84s | Nhưng rồi… trạm ghi giờ theo trống Đình Sinh, thư xóm Chè ghi theo trống xóm Chè. | **Tập sau:** Trống xóm nào giờ làng ấy | Chia đôi khung: người ở trạm ghi giờ lên lá thư vừa qua trạm, phía sau là trống đình Đình Sinh; trên đồi xóm Chè, một người đánh trống xóm mình; hai lá thư đặt cạnh nhau, hai giờ khác nhau. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Outro (bible §5, áp dụng từ ds05)
- Sau nhịp 14, ở đuôi tập (~84–87s), khi hiện `disclaimer_fiction` + `disclaimer_tts`, giọng kể đọc **nguyên văn** câu trong `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!"
- `scripts/tts/render.py` tự thêm nhịp này (`kind: "outro"` trong `vo.json`), nên mình không đặt nó thành một dòng trong bảng kịch bản và không tính vào số âm tiết ở header. Đây là lời kêu gọi của kênh, không phải phát biểu kỹ thuật, nên không gắn nhãn.

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `API gateway`, `client`, `service`, `routing`, `load balancer`, `cross-cutting concerns`, `authentication`, `rate limiting`, `logging`, `network hop`, `single point of failure`, `bottleneck`, `authorization`. Không đưa tên sản phẩm nào lên video (sources.md; bible §7.6).

## Takeaway (1 câu)
API gateway là một lối vào chung cho yêu cầu từ bên ngoài, gom những việc service nào cũng phải làm về một chỗ. Đổi lại, mọi yêu cầu phải qua thêm một chặng và gateway phải chạy nhiều bản. Service vẫn nên tự kiểm quyền chi tiết, và chỉ nhận yêu cầu từ bên ngoài khi nó đi qua gateway. Các service vẫn gọi trực tiếp cho nhau được.

## Ghi chú cho fact-checker
- **Hư cấu (ASSUMPTION):** toàn bộ nhịp 1–6 và 14. Bốn phường theo ds21 v2.2: Than · Rèn · Nồi · Sửa xe.
- **F4 (liên tục với mùa 1):** nhịp 2 giải thích vì sao mỗi phường có cổng riêng: Đình Sinh tràn ra ngoài cổng làng cũ (chốt chung của ông Cổng ở ds25, ds27), phường nào cũng mở cổng riêng ra đường. Câu này cũng gài sẵn ý "service mở cửa ra ngoài" của nhịp 12. Ông Cổng xuất hiện lại ở trạm mới, chỉ bằng hình.
- **Thẻ bài / thẻ tre:** "thẻ bài" luôn là xác thực (ds27), "thẻ tre" luôn là token giới hạn tần suất (ds25, bible §4). Không có chỗ nào viết "kiểm thẻ tre".
- **F1 + F6 (nhịp 12, Takeaway):** v2 giới hạn ý chặn đi vòng vào **yêu cầu từ bên ngoài**: S3 ("accept requests only through the intended gateway path… Otherwise, clients can connect directly"), S4 ("limiting public network access… only accessible via the gateway or via a private virtual network"), S5 MS-SS-2 ("bypassing the API gateway and its protections"). S5 MS-SS-4 tách riêng "Client to API gateway" với "Service to Service communication". Visual chỉ khoanh **mặt hướng ra ngoài** của ô service, và giữ mũi tên Rèn → Than ở nhịp 6, 7, 8, 12, cho khớp với ds21–23 (các phường đặt hàng trực tiếp nhau). Luỹ tre vẫn là ranh giới mạng (bible §2); câu "luỹ tre trong hệ thống không tự mọc" nói đúng chỗ ẩn dụ không khớp: ở làng luỹ tre có sẵn, còn trong hệ thống phải tự dựng (cấu hình). "Dựng luỹ" ở mức hình ảnh bao được cả hai cách S4 nêu (chỉ mở qua gateway, hoặc mạng riêng). Ý zero trust ("kể cả trong luỹ tre", outline hàng 51) không bị chặn: tập này không nói gì về việc tin nhau bên trong luỹ.
- **F3 (nhịp 8):** "Mọi yêu cầu **từ ngoài** vào qua gateway trước", theo S5 ("All requests from clients first go through the API gateway").
- **F5 (nhịp 11):** "Gateway **hợp với** kiểm thô" là khuyến nghị theo S5 MS-SS-2 (chính sách thô "Permit to Call…" đặt ở gateway), không phải khẳng định về tần suất trong thực tế.
- **F2 (nguồn nhịp 11):** căn cứ chính là S5 MS-SS-2 và §3.2 ("not under the impression that an API gateway… will provide all security"), cùng S3 ("Keep… application-specific authorization in the application"). Câu §2.7.2 của S5 thuộc mục Service Mesh, nên chỉ ghi như nguyên lý chung (đã sửa trong sources.md). S7 (B) chỉ dùng bổ trợ. Mình viết "vẫn **nên** tự kiểm", không viết "bắt buộc".
- **F7:** S2 đã đổi sang hạng B trong sources.md. Nhịp 7 và nhịp 10 bỏ [S2] khỏi nhãn, vì đã có nguồn A đủ (S1, S4, S5; S3, S4).
- **Nhịp 7 "một lối vào chung":** không viết "duy nhất cho cả hệ thống" (S2 nói "for certain groups of microservices").
- **Nhịp 8, dòng nhỏ về load balancer:** chỉ có trên màn hình, không có trong lời đọc. Hai **chức năng** khác nhau, hay nằm chung một chỗ (S1, S4, S6). Nếu khung chật thì bỏ hẳn dòng này.
- **Nhịp 9:** từ "có thể" là bắt buộc (S1: "support for other features… can vary"). Nhãn ở service chỉ mờ đi, không xoá, để khớp S5 MS-SS-5 (log ở cả gateway lẫn service).
- **Nhịp 10 (cái giá):** "thêm một chặng" theo S3 ("adds a network hop to every request"); SPOF và nghẽn theo S4; "chạy nhiều bản" theo S3. Không có con số độ trễ nào.
- **F8 (độ dài):** nhịp 6 bỏ lời "Một quầy thì tắc, quầy nghỉ là cả làng đứng — nên trạm mở vài quầy" và chỉ giữ ý đó bằng hình, vì nhịp 10 đã nói thành lời. Các nhịp 3, 4, 5, 7, 11, 12 cũng rút chữ, và mình thay phần lớn dấu "—" trong lời đọc bằng dấu phẩy (lệnh `wc -w` đếm "—" như một từ).
- **Câu kết:** giữ nguyên câu nháp trong outline. Chữ "nên" là khuyến nghị (OPINION), không đổi thành "phải" (S3: "might not be suitable when…").
- **Teaser:** là truyện; ⚠ 37 do ds37 kiểm. Visual nhịp 14 cho người ở trạm ghi giờ lên một lá thư vừa qua trạm, để nối từ "khách" sang "thư" (ghi chú liên tục trong fact-check).
- **Không dùng:** vụ Optus 2022 (chưa đọc được nguồn), xếp hạng OWASP BOLA, mọi con số kỹ thuật.

## Lịch sử sửa
- **v3 (2026-11-03)**: đổi concept xóm (season-2 §1). VO nhịp 2: "Thị trấn Đình Sinh năm ấy tràn ra ngoài cổng làng cũ." → "Làng Đình Sinh giờ tràn ra ngoài cổng làng cũ."; VO nhịp 6: "…trạm ở cổng thị trấn" → "…trạm ở cổng Đình Sinh". Cartouche nhịp 2, 6, mô tả hình (bốn làng → bốn xóm; bà Thơm giỏ đeo hông), on-screen teaser "Trống xóm nào giờ làng ấy" (theo outline hàng 37), brief/notes/fact-check đổi theo. Không đổi nội dung kỹ thuật. Cần thu lại VO + fact-check lại.
- **v2 (2026-11-01)** — theo `fact-check.md` (v1, failed: 1 major, 7 minor):
  - **F1 (major):** nhịp 12 đổi thành "yêu cầu từ ngoài chỉ vào qua gateway"; visual chỉ khoanh mặt hướng ra ngoài của ô service, giữ mũi tên service ↔ service (Rèn → Than) ở nhịp 6, 7, 8, 12. Takeaway sửa theo.
  - F3: nhịp 8 thành "Mọi yêu cầu từ ngoài vào qua gateway trước".
  - F4: nhịp 2 thêm ý Đình Sinh tràn ra ngoài cổng làng cũ, mỗi phường mở cổng riêng ra đường; ông Cổng xuất hiện ở trạm (chỉ bằng hình). Bỏ "Khách các làng đổ về" (nay: các xóm) ở nhịp 2 (chuyển ý khách đông sang nhịp 4).
  - F5: nhịp 11 "thường chỉ kiểm thô" → "hợp với kiểm thô".
  - F6: nhịp 12 "không có luỹ tre nào bắt khách qua trạm" → "luỹ tre trong hệ thống không tự mọc"; on-screen "luỹ tre phải tự dựng".
  - F2, F7: sửa trích dẫn S5 (§2.7.2 là mục Service Mesh; căn cứ chính là MS-SS-2, §3.2 và câu S3 "Keep… application-specific authorization in the application"), đổi hạng S2 → B trong `research/sources.md`; bỏ [S2] khỏi nhãn nhịp 7 và nhịp 10.
  - F8: sửa câu đếm ở header; cắt lời đọc từ 324 xuống 298 từ đếm tay (nhịp 6 bỏ ý một quầy tắc/quầy nghỉ, chỉ giữ bằng hình; rút chữ ở nhịp 3, 4, 5, 7, 11, 12; bớt dấu "—" trong lời đọc). Timeline mới khoảng 84s + outro.

- v2.1 (2026-11-01, theo re-check N1–N4, không đổi khẳng định kỹ thuật): nhịp 6 "khách nào cũng phải qua trạm" (khớp hình phường đặt hàng thẳng nhau); nhịp 9 tách câu bằng ":" và "." cho TTS dễ đọc; header ghi số đo thật; Ý chính sửa theo.
