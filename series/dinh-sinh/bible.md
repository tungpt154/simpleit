# Series Bible — Chuyện làng Đình Sinh

> Đọc file này **trước** khi viết, kiểm chứng hay dựng bất kỳ tập nào của series. Nó bổ sung (không thay thế) `CLAUDE.md` và `docs/`.

## 1. Ý tưởng

Một ngôi làng hư cấu ở vùng Bắc Bộ tên **Đình Sinh**. Ban đầu chỉ vài chục người. Mỗi lần làng lớn lên, một vấn đề mới xuất hiện. Người xem chỉ cần hiểu **"làng đang gặp chuyện gì"**; cuối mỗi tập họ nhận ra: *đây chính là vấn đề mà hệ thống phần mềm cũng gặp*.

- Người xem **không cần biết system design trước**.
- Mỗi tập là một chuyện ngắn **tự đứng được**, rút ra một bài học và một hướng xử lý.
- **Cách giải quyết của tập trước sinh ra vấn đề của tập sau** — người xem thấy hệ thống "tiến hoá" mà không cần giảng lý thuyết.

**Thành công** = một người không học IT xem xong vẫn kể lại được chuyện làng, và một kỹ sư xem xong gật đầu "đúng, chính nó".
**Thất bại dù video đẹp** = ẩn dụ khiến người xem hiểu **sai** khái niệm kỹ thuật.

## 2. Thế giới

Làng Đình Sinh là **hư cấu**, phi thời gian (không gắn với triều đại, sự kiện lịch sử, địa danh hay nhân vật có thật). Không có yếu tố chính trị.

> **Trùng tên với địa danh thật (đã kiểm tra 2026-10-26).** Một câu ca dao về Hải Dương có nhắc tên "Đình Sinh": *"Đình Sinh, Quán Sếu, làng Tràng / Trong ba làng ấy không làm cũng có ăn."* Chú thích kèm theo cho biết đây là ba làng Thanh Liễu, Khuê Liễu, Liễu Tràng (huyện Gia Lộc xưa), nổi tiếng nghề khắc in ván gỗ. Nguồn: [Wikiquote — Ca dao, tục ngữ, thành ngữ nói về tỉnh Hải Dương](https://vi.wikiquote.org/wiki/Ca_dao,_t%E1%BB%A5c_ng%E1%BB%AF,_th%C3%A0nh_ng%E1%BB%AF_n%C3%B3i_v%E1%BB%81_t%E1%BB%89nh_H%E1%BA%A3i_D%C6%B0%C6%A1ng). Đây là nguồn hạng C, không dẫn nguồn gốc, nên **chưa xác minh** được làng nào tên Đình Sinh và hiện còn tồn tại hay không. Vì vậy:
> - **Mọi video và bài đăng của series đều phải có dòng miễn trừ "làng hư cấu"** (xem `series/dinh-sinh/publish-notes.md`).
> - Không dùng câu ca dao trên, không nhắc Hải Dương, Gia Lộc hay nghề khắc ván in như thể chúng là bối cảnh của làng trong phim, và không mô phỏng phong tục, nhân vật hay sự kiện của bất kỳ làng có thật nào.

**Bản đồ làng** (các địa điểm cố định, dùng nhất quán giữa các tập):

| Địa điểm | Mô tả | Thường gắn với |
|---|---|---|
| Cổng làng | Cổng gạch rêu phong, có người gác | ranh giới hệ thống, xác thực |
| Luỹ tre | Bao quanh làng | ranh giới mạng |
| Sân đình & cây đa | Trung tâm làng, nơi họp, nơi đặt bàn phân thư | điều phối, bảng thông báo |
| Giếng làng | Nơi mọi người gặp nhau | tài nguyên dùng chung |
| Chợ | Quầy bà Hai, bảng giá ở cổng chợ | client, cache |
| Kho lương | Kho thóc gạo của làng, chú Thủ Kho | database, nguồn sự thật |
| Nhà ông Thủ Bạ | Nơi giữ sổ sách | storage, sổ chính |
| Lò rèn | Bác Thiết | service, monolith |
| Bến đò & cây cầu | Đường sang xóm Chợ / làng bên | network link |
| Các xóm | xóm Đông, xóm Đoài, xóm Chợ, xóm Bến, xóm Thượng | partition, shard |
| Nhà thầy lang | Thầy Phúc | health check, observability |
| Điếm canh | Đội tuần tra của anh Tuần | monitoring |

**Dân số theo series (chỉ mùa 1; mùa 2 không nêu dân số — xem season-2.md §1)** (mốc gợi ý, chỉ để tạo cảm giác lớn dần): Tập 1–8: 50 → ~1.000 người · Tập 9–19: ~1.000 → ~5.000 · Tập 20–30: ~5.000 → ~10.000. Mọi con số là **minh hoạ**, gắn nhãn `ASSUMPTION`.

## 3. Nhân vật

Ít nhân vật, xuất hiện lặp lại để người xem nhận ra. Tên là tên hư cấu.

| Nhân vật | Vai trong làng | Tính cách / dấu hiệu nhận biết | Xuất hiện chính |
|---|---|---|---|
| **Cụ Bá** — trưởng làng | Người quyết định | Điềm đạm, râu bạc, khăn xếp, hay vuốt râu khi nghĩ | 1, 12, 27–28, 30 |
| **Cam** — người đưa tin đầu tiên | Chạy thư | Nhỏ, nhanh, chân đất, túi thư vải chàm | 1–8 |
| Đội đưa tin: **Quýt, Dừa, Mít, Na** | Chạy thư (từ tập 1, nhịp 6) | Mỗi người một màu khăn | 1–8 |
| **Bà Hai** — bán gạo ở chợ | "Người dùng" của hệ thống | Tinh, tính nhẩm nhanh, nói thẳng | 5–7, 10, 13, 16–18 |
| **Bác Thiết** — thợ rèn | Làm theo đơn | Khoẻ, cục tính, thật thà | 3, 6–7, 20–23 |
| **Ông Lành** — thủ bạ | Giữ sổ sách | Cẩn thận, đeo kính, bút lông | 9–15 |
| **Chú Tào** — thủ kho | Giữ kho lương | Bận rộn, hay quên, tốt bụng | 4, 16–19, 24, 30 |
| **Năm người giữ sổ** | Mỗi người giữ một bản sổ (ông Lành, người ở đình, nhà cụ Bá và hai người nữa) | Tự bầu nhau làm sổ chính | 12 |
| **Ông Cổng** — người gác cổng | Gác cổng làng | Ngồi trên ghế tre, cái điếu cày | 25, 27 |
| **Anh Tuần** — trương tuần | Tuần tra | Gậy tre, đèn lồng | 29 |
| **Thầy Phúc** — thầy lang | Chữa bệnh | Bắt mạch, sổ bệnh | 29 |

Giữ nhân vật **thiện lương**; kẻ gian (tập 27–28) là "người lạ" không mặt rõ, không gắn với vùng miền hay nhóm người nào.

## 4. Bảng ẩn dụ chuẩn

Dùng **nhất quán** giữa các tập. Muốn đổi → sửa ở đây trước.

| Trong làng | Trong hệ thống |
|---|---|
| Người dân gửi/nhận tin | client / service gửi request |
| Trưởng làng chuyển mọi tin | server/điều phối tập trung |
| Người đưa tin | worker / kết nối mạng mang request |
| Bàn phân thư ở sân đình | load balancer |
| Hòm thư trước nhà | message queue / mailbox |
| Giờ hẹn ("quá giờ Ngọ") | timeout |
| Biên nhận đóng dấu | acknowledgement (ack) |
| Số hiệu đơn hàng kèm tên người gửi (vd. "Hai-73") | idempotency key (chỉ dùng "số hiệu" cho khái niệm này) |
| Thăm giấy cuộn bốc ngẫu nhiên | jitter |
| Nắm hạt gạo trên bảng luật (hết gạo là hết lượt gửi lại) | retry budget |
| Dải vải màu buộc theo lá thư qua từng trạm | trace ID / distributed tracing |
| Cây cầu / bến đò | đường mạng |
| Cuốn sổ | database / bản ghi dữ liệu |
| Bản chép sổ | replica |
| Bản sao cất ở làng bên | backup offsite |
| Sổ của từng xóm | shard / partition |
| Bảng giá ở cổng chợ | cache |
| Kho lương | nguồn sự thật (source of truth) |
| Lò rèn / các phường nghề | service / monolith / microservices |
| Mẫu phiếu đặt hàng | API contract |
| Thẻ tre phát ở cổng chợ | rate limit token |
| Người gác cổng | authentication / authorization |
| Con dấu của trưởng làng | chữ ký số (digital signature) |
| Bắt mạch, sổ trực, đánh trống | metrics, logs, alerting |

## 5. Giọng kể

- **Người kể chuyện** ngôi thứ ba, giọng Bắc, ấm, chậm vừa, hơi hóm — như người lớn trong làng kể cho con cháu nghe, nhưng câu ngắn kiểu video ngắn.
- Mở tập bằng câu mốc: **"Làng Đình Sinh, năm ấy có [N] người."** (hoặc một biến thể giữ nhịp này).
- Kể bằng **nhịp tăng dần**: "Lúc 50 người: không sao. Lúc 200 người: … Lúc 1.000 người: …".
- Nhân vật nói **ít**, câu thoại ngắn, đời thường.
- Không bịa ca dao, tục ngữ rồi gọi là "ông bà ta nói". Nếu dùng ca dao/tục ngữ thật → phải có nguồn và đúng nghĩa. Câu kết của mỗi tập là **câu của series**, không phải tục ngữ.
- **Câu dẫn cố định: "Trong hệ thống, …" — KHÔNG dùng "Trong phần mềm" (quy định 2026-10-26, áp dụng mọi tập; ds01–03 đã dựng trước quy định này).**
- **Câu chốt kênh (outro) — từ tập 5 (ds05) trở đi, mọi tập:** sau teaser "Tập sau", ở đuôi tập, khi hiện `disclaimer_fiction` + `disclaimer_tts`, giọng kể đọc **nguyên văn** câu trong [outro.vi.txt](outro.vi.txt): "Follow kênh và ấn thích để không bỏ lỡ video mới!" (quy định 2026-10-26). Không sửa chữ, không bỏ. `scripts/tts/render.py` tự thêm nhịp `outro` (`kind: "outro"` trong `vo.json`) cho ds≥05. Là lời kêu gọi của kênh, không phải phát biểu kỹ thuật, nên không có nhãn FACT/OPINION trong script. ds01–04 đã dựng trước quy định này, giữ nguyên.
- Phần Engineering chuyển giọng sang **giải thích thẳng**: "Trong hệ thống, chuyện này gọi là…". Vẫn câu ngắn, không thuật ngữ thừa.

## 6. Cấu trúc một tập (70–90 giây)

| # | Nhịp | Thời lượng | Nội dung |
|---|---|---|---|
| 1 | **Hook** | 0–3s | Hình ảnh rắc rối + một câu. Ví dụ: hàng người dài trước nhà trưởng làng. |
| 2 | **Làng hôm ấy** | ~3–12s | Mốc dân số, cách làng đang làm. |
| 3 | **Làng lớn dần** | ~12–35s | Nhịp tăng dần; vấn đề hiện ra bằng hình ảnh, chưa có thuật ngữ. |
| 4 | **Làng xoay xở** | ~35–50s | Cách làng giải quyết, kèm cái giá phải trả. |
| 5 | **Lật sang Engineering** | ~50–70s | Tiếng mõ → tờ giấy lật. Tên khái niệm chính (to), 2–4 khái niệm liên quan (nhỏ), mỗi khái niệm chỉ về một hình ảnh trong làng. |
| 6 | **Ẩn dụ khác ở đâu** | ~3–5s | Một câu: "Khác với làng ở chỗ…" — chỗ ẩn dụ không khớp với phần mềm thật. |
| 7 | **Câu kết** | ~5s | Một câu, nói bằng ngôn ngữ làng nhưng đúng với phần mềm. In trên cartouche. |
| 8 | **Hé lộ tập sau** | ~2–3s | "Nhưng rồi…" — vấn đề mà chính giải pháp vừa rồi tạo ra. |

VO tối đa **~330 âm tiết** (≈ 90s ở ~220 âm tiết/phút — ước lượng, hiệu chỉnh theo giọng đọc thật). Đếm nhanh: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`. Đọc to và bấm giờ.

## 7. Quy tắc chính xác cho ẩn dụ

1. **Ẩn dụ phục vụ khái niệm, không ngược lại.** Nếu câu chuyện hay nhưng khiến khái niệm sai → đổi câu chuyện.
2. Mọi câu ở phần Engineering là `FACT` và cần nguồn hạng A/B (`docs/07-fact-check-protocol.md`). Câu chuyện làng là `ASSUMPTION` (hư cấu).
3. **Mỗi giải pháp đều có giá** — luôn nói cái giá (chậm hơn, tốn hơn, phức tạp hơn). Cái giá đó thường là mầm của tập sau.
4. Không tuyệt đối hoá: "luôn", "không bao giờ", "giải quyết hoàn toàn" chỉ dùng khi đúng về mặt kỹ thuật.
5. Nhịp **"Khác với làng ở chỗ…"** là bắt buộc: chỉ ra một điểm ẩn dụ không khớp để người xem không hiểu sai.
6. Không đánh giá công nghệ cụ thể (Kafka, Redis…) trong series này, trừ khi đó là ví dụ minh hoạ có nguồn. Series dạy **khái niệm**.
7. Khái niệm nào đã giải thích ở tập trước, tập sau có thể nhắc lại bằng **hình ảnh làng** đã quen (hòm thư, bảng giá…).

## 8. Phong cách hình ảnh — "Tranh Đông Hồ sống động"

**Đã dựng và lưu (2026-10-26):** style riêng `dong-ho` ("Tranh khắc gỗ Đông Hồ"), chuyển thể từ style khắc gỗ `ukiyoe` của Lemo Opuscar. Khung **1080×1920**.
- Đặc tả đầy đủ: [`brand/styles/dong-ho/STYLE.md`](../../brand/styles/dong-ho/STYLE.md); năm thay đổi so với style gốc: `CHANGES.md`; khung hình mẫu: `styleframe.jpg`; ảnh so sánh: `styleframe-vs-base.jpg`; phim demo 21 giây: `~/lemo-my-styles/dong-ho/test.mp4` (không lưu trong repo).
- Bản gốc để gọi trong Lemo Opuscar nằm ở `~/lemo-my-styles/dong-ho/` ("Make a film in my Đông Hồ style about…"); mã nguồn engine ở `demo/` (`print.js`, `scene.js`, `main.js`).
- **Tóm tắt style**: giấy điệp; mọi mảng màu phẳng (không loang màu); nét khắc đen dày; **5 màu tự nhiên** — đen `#201d1b`, đỏ `#c53a28`, vàng `#e6b62b`, xanh `#2f7d6d`, trắng là giấy; màu in chồng lên nhau pha màu (vàng + xanh = lục); nhân vật tròn trịa, đầu to, mặt để trống giấy với hai chấm má đỏ; chữ ngang — **Alfa Slab One** cho tiêu đề, **Noto Serif** cho phụ đề (OFL, đủ dấu tiếng Việt); con ấn đỏ vuông **không có chữ**; âm thanh: đàn tranh (bản thu thật), sáo (flute thay thế), mõ, chiêng nhỏ, trống tay, tiếng lướt gần giống đàn bầu.
- **Đỏ và vàng dùng nhiều** (khác dự kiến ban đầu "đỏ hiếm"), đúng không khí tranh Tết.
- **Chưa có chuyên gia kiểm tra** bảng màu và chất liệu. Hai điều chưa xác minh được từ nguồn: thứ tự in (nét trước hay màu trước) và việc mảng màu hoàn toàn phẳng với nét dày — xem `CHANGES.md`.
- Mô-típ làng Bắc Bộ dùng trong khung mẫu: đình (mái cong, cột đỏ), cây đa, luỹ tre, chiếu, ấm trà. Còn lại để dùng sau: cổng làng, giếng, ao, ruộng lúa, đò, đê.
- **Không** sao chép bất kỳ bức tranh Đông Hồ nổi tiếng cụ thể nào (bố cục, nhân vật) — chỉ mượn **ngữ pháp** hình ảnh.
- **Bộ nhân vật cố định đã dựng** (cụ Bá, Cam, Quýt, Dừa, Mít, Na, bà Hai, bác Thiết, ông Lành, chú Tào, ông Cổng, anh Tuần, thầy Phúc, người lạ và dân làng): xem [cast.md](cast.md) và hai tờ mẫu `cast-sheet-1.jpg`, `cast-sheet-2.jpg` trong `brand/styles/dong-ho/`. Mã: `brand/styles/dong-ho/demo/cast.js`.

**Phần Engineering** *(đã có khung hình mẫu `engineering-frame.jpg`, ví dụ bằng "bottleneck" của tập 1)*: "lật mặt sau" tờ tranh — giấy dó trơn (không có điệp, ấm hơn, sợi dài), hình tờ trước **mờ mờ xuyên qua** (soi ngược); sơ đồ nét đen và xanh, khối đơn giản, nhãn ngắn, **một điểm nhấn đỏ** cho thứ quan trọng nhất (tập 1: hộp "điểm nghẽn"); các hình làng (trưởng làng, hòm thư…) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, để người xem thấy rõ "cái này là cái kia". Thuật ngữ tiếng Anh viết đúng chính tả gốc.

**Giọng đọc: TTS** (giọng tổng hợp) — đã chốt 2026-10-26.
- **Đã chốt:** VieNeu-TTS v3 Turbo, giọng **Thanh Bình** — xem `series/dinh-sinh/voice.md`. Dùng cố định cho cả mùa. Bản tiếng Anh dùng một giọng tiếng Anh riêng, cũng cố định (chưa chọn).
- Không dùng giọng nhái/clone người thật. Thoại nhân vật (cụ Bá, bà Hai…) dùng cùng giọng người kể hoặc vài giọng TTS phân biệt — chốt khi làm tập 1.
- TTS hay đọc sai thuật ngữ tiếng Anh và từ đồng âm khác nghĩa ("tôi thép"). Cách đọc chuẩn của từng thuật ngữ nằm ở `series/dinh-sinh/pronunciation.tsv` (chỉ áp lên lời đọc, không đổi chữ trên màn hình); QA phải nghe lại toàn bộ VO, đối chiếu với script.
- Tốc độ đọc: sẽ đo lại bằng Thanh Bình (hai giọng VieNeu đã thử đọc lời đọc tập 1 trong 72–78 giây, ~240–255 từ/phút).
- Ghi chú TTS trong mô tả mỗi video và bật nhãn AI theo `series/dinh-sinh/publish-notes.md`.

**Âm thanh**: nhạc gốc với nhạc cụ dân tộc (sáo trúc, đàn bầu, trống, mõ, phách) — không dùng bản thu hay giai điệu có bản quyền. **Tiếng mõ** là tín hiệu cố định chuyển sang phần Engineering. Tiếng nền làng: gà gáy, tiếng chợ, gió luỹ tre.

## 9. Song ngữ

Bản tiếng Việt là bản gốc. Bản tiếng Anh (*"The Village of Dinh Sinh"*) do `localizer` chuyển thể sau khi bản Việt qua fact-check; giữ nguyên nhân vật, tên làng, khái niệm và nguồn; câu kết được viết lại cho tự nhiên bằng tiếng Anh.

## 10. Các file liên quan

- Dàn ý 30 tập: `series/dinh-sinh/outline.md`
- Tập mẫu (chuẩn để các tập khác làm theo): `episodes/2026-001-ds01-tin-nhan-qua-truong-lang/script.vi.md`
