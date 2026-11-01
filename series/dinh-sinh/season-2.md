# Mùa 2 — Thị trấn Đình Sinh và các làng (bổ sung cho bible)

> Đọc **sau** `bible.md`. Mọi quy định của bible vẫn giữ nguyên (cấu trúc 8 nhịp, 70–90 giây, câu "Trong hệ thống…", nhịp "Khác với làng ở chỗ…", style Đông Hồ, giọng Thanh Bình, câu outro, dòng miễn trừ). File này chỉ ghi những gì **mới** hoặc **chặt hơn** ở mùa 2.
> Trạng thái: **đã duyệt 2026-11-01** — chủ series chấp nhận toàn bộ đề xuất (dàn ý, nhân vật mới, quy tắc nguồn trong caption; teaser mùa 3 ở ds60 để quyết sau). Dàn ý từng tập: [outline-s2.md](outline-s2.md).

## 1. Ý tưởng mùa 2

Mùa 1 kết khi Đình Sinh có ~10.000 người và cất bản sao sổ ở làng bên (ds30), kèm teaser *"Nhưng rồi… làng bắt đầu buôn bán với các làng khác…"*. Mùa 2 bắt đầu đúng từ câu đó: Đình Sinh **trưởng thành thành thị trấn trung tâm** của một vùng có bốn làng khác.

Điều khác căn bản so với mùa 1: **không còn một người quyết tất cả.** Mỗi làng có trưởng làng, sổ sách, giờ trống và luật riêng. Muốn làm việc với nhau, các làng phải thoả thuận, phải kiểm chứng được nhau, và thị trấn phải vận hành suốt mà không được dừng chợ.

Bốn chương: đường giữa các làng (mạng & biên) → giờ và thứ tự giữa các làng (dữ liệu phân tán) → tin nhau giữa các làng (bảo mật) → vận hành thị trấn (vận hành & phát hành).

Nguyên tắc "giải pháp tập trước sinh ra vấn đề tập sau" giữ nguyên; tập 31 nối thẳng từ teaser ds30.

> Hệ quả với ds30: QA ds30 Q1 (nhãn "Mùa 2:") — chủ series đã xác nhận có mùa 2 (2026-11-01), nên nhãn có cơ sở. Vẫn cần ghi kết luận này vào `qa.md` của ds30 trước khi đăng.

## 2. Tiêu chuẩn chặt hơn mùa 1 (yêu cầu của chủ series)

"Khắt khe hơn" = **chất lượng nội dung chỉn chu hơn và mọi giải pháp đều có nguồn kiểm chứng rõ ràng.** Cụ thể:

1. **Nguồn cho từng giải pháp.** Mỗi giải pháp làng đưa ra ánh xạ sang một kỹ thuật thật; kỹ thuật đó phải có **ít nhất một nguồn hạng A** (đặc tả, RFC, tài liệu chính thức, bài báo gốc) trong `research/sources.md`. Hạng B chỉ dùng bổ trợ. Nhịp "Khác với làng ở chỗ…" cũng phải có nguồn.
2. **Link nguồn trong mô tả của mọi video** (giữ như mùa 1). Siết thêm (đã duyệt 2026-11-01): **không bao giờ bỏ hết nguồn** khi caption bị giới hạn ký tự. Tối thiểu giữ **một link hạng A** trong caption; danh sách đầy đủ ở mô tả YouTube / comment ghim. Thay cho ghi chú "nếu bị cắt: bỏ phần nguồn trước" của mùa 1.
3. **Nét vẽ không được hở, cụt.** Lỗi mùa 1: ds30, cảnh Test restore, hình mái thiếu một nét bên trái. *Giả thuyết chưa xác minh:* nét nằm sát mép vùng cắt `bbox` của `part()` nên bị xén. Mùa 2:
   - Khi dựng: `bbox` chừa lề ≥ nửa độ dày nét lớn nhất + độ rung nét.
   - **QA GATE thêm mục bắt buộc:** với mỗi hình, xem khung lúc hình đã hiện đủ, soát mép từng hình — không nét viền nào bị hở, cụt, bị xén. Ghi mốc thời gian đã soát vào `qa.md`.
4. **Độ dài đo bằng một lệnh duy nhất.** Chạy nguyên lệnh của bible §6 trong repo (locale mặc định, không đếm tay): `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`. Trần **≤ 330** (mùa 1: 301–334 theo đúng lệnh này; ds25 = 332 chạy ~92s). Ghi kết quả lệnh vào header script. Đếm tay thường ra thấp hơn 20–30 — không dùng.
5. **Các ⚠ trong dàn ý** là chỗ ẩn dụ dễ làm hiểu sai; fact-checker phải ghi rõ đã kiểm từng ⚠ trong `fact-check.md`.

## 3. Thế giới mở rộng

**Vùng Đình Sinh** (hư cấu). Tên các làng là **tên chung theo nghề** (không phải địa danh riêng) để giảm khả năng trùng tên làng có thật; không gắn tỉnh, huyện nào.

| Nơi | Vị trí trong vùng | Đặc điểm dùng trong truyện |
|---|---|---|
| Thị trấn Đình Sinh | trung tâm | chợ lớn, đình, kho lương, trạm ở cổng thị trấn (từ tập 36) |
| Làng Gốm | bên kia sông, qua bến đò | nhiều lò, quầy mở/đóng theo mẻ — gần nhưng hay thay đổi |
| Làng Chè | trên đồi, **xa nhất** (đi về ~3 ngày, ASSUMPTION) | dùng để nói về khoảng cách, độ trễ |
| Làng Chài | ven đầm | đường hay ngập → hay mất liên lạc |
| Làng Lụa | bên kia cánh đồng | người buôn qua lại nhiều nhất |

Bốn làng này khớp với hình teaser ds30 (bốn làng nhỏ quanh Đình Sinh, có xe hàng).

**Dân số (minh hoạ, `ASSUMPTION`):** thị trấn Đình Sinh ~10.000 → ~20.000; cả vùng ~40.000 vào cuối mùa. **Mốc theo chương (chốt 2026-11-01, dùng nhất quán, không được đi lùi):** Chương I (31–36) ~10.000–12.000 · Chương II (37–44) ~12.000–15.000 (ds44 ≈ 15.000) · Chương III (45–52) ~15.000–17.000 (ds47 trở đi ≈ 17.000) · Chương IV (53–60) ~17.000–20.000. Mở tập bằng câu mốc như mùa 1 (biến thể: *"Vùng Đình Sinh, năm ấy có năm làng."* khi cần).

**Mốc giờ:** mỗi làng có trống **điểm giờ** do người đánh trống của làng mình đánh (dùng cho tập 37–39). Không gọi là "trống canh" (canh là các phần của ban đêm). Dùng tên giờ (giờ Mão, giờ Thìn…) như nhãn trong truyện, **không** quy đổi ra giờ đồng hồ trên video (chưa kiểm nguồn).

## 4. Nhân vật

Giữ toàn bộ nhân vật mùa 1 với dấu hiệu cố định (`cast.md`). Mới / thay đổi (đã duyệt 2026-11-01; hình dáng cụ thể chốt khi dựng `cast.js`):

| Nhân vật | Vai | Dấu hiệu (đề xuất) | Ghi chú |
|---|---|---|---|
| **Cam** (đã lớn) | trưởng trạm thư liên làng | vẫn **khăn đỏ**, túi vải chàm; cao hơn, đứng thay vì chạy | nối mùa 1 · mã `camLon` (đã dựng; túi chàm treo dưới vạt áo — Cam nhỏ trong mã đeo túi vàng, xem `cast.md`) |
| **Ông Gốm** | trưởng làng Gốm | tạp dề đất nâu → dùng **đen + đỏ** (tránh vàng), tay dính đất | mã `ongGom` (tạp dề đen viền đỏ, đất màu gỉ trên tay, bình gốm đỏ) |
| **Bà Chè** | trưởng làng Chè | nón lá, gùi chè xanh lục | mã `baChe` (nón lá trắng; **giỏ đeo hông** thay cho gùi, xem `cast.md`) |
| **Ông Chài** | trưởng làng Chài | nón, chiếc vó/lưới vai | mã `ongChai` (nón chóp thấp màu chàm, lưới vắt vai) |
| **Bà Lụa** | trưởng làng Lụa | khăn vấn, dải lụa **đỏ** vắt vai, áo nâu (tránh vàng) | thêm 2026-11-01 (ds46 cần) · mã `baLua` (năm màu mực không có nâu → **áo dài chàm**, chờ duyệt, xem `cast.md`) |
| **Chị Lái** | thương lái đi khắp các làng | đòn gánh hai thúng, khăn mỏ quạ **xanh** (phân biệt bà Hai khăn đen), **túi vải nâu** nhỏ ở thắt lưng đựng thẻ (ds45–46; túi chàm là dấu hiệu của Cam) | "người dùng" mới, thay một phần vai bà Hai · mã `chiLai` (túi nâu = đỏ chồng vàng; không cùng khung với Dừa) |

- Trưởng các làng dùng **tên theo vai** như ông Cổng, anh Tuần — không dùng tên riêng của người.
- Không gắn làng nào với vùng miền, dân tộc hay tôn giáo cụ thể; không làng nào là "làng xấu". Kẻ gian vẫn là **người lạ** mặt trống (`nguoiLa`).
- Màu khăn của đội đưa tin (đỏ, vàng, xanh, đen, trắng) vẫn dành riêng cho đội khi đội xuất hiện cùng cảnh; nhân vật mới tránh trùng trong cùng khung (chị Lái ↔ Dừa, bà Lụa ↔ Mít).
- Đã dựng 2026-11-01: tờ mẫu `brand/styles/dong-ho/cast-sheet-5.jpg`; dấu hiệu cố định và các quyết định chờ duyệt ở `cast.md`.
- Lưu ý màu (phản hồi ds04): tránh vàng tràn khung; tách màu rõ giữa người, đồ vật, nền.

## 5. Bảng ẩn dụ bổ sung (mùa 2)

Bảng mùa 1 (bible §4) vẫn dùng nguyên. Thêm:

| Trong làng | Trong hệ thống |
|---|---|
| Sổ ở đình chỉ "hỏi làng nào"; mỗi làng tự giữ trang ghi **chỗ** các quầy của mình (không phải đường đi), ghi "dùng đến ngày…" | DNS: phân cấp, uỷ quyền, authoritative, TTL |
| Quầy tự báo "tôi mở" và nhắn định kỳ "vẫn mở" với đầu mối | service registry + heartbeat |
| Hai bên trao đổi thư để cùng tạo một chìa chung cho **tráp thư** (không gọi "hòm thư" — hòm thư là message queue) + giấy chứng nhận có dấu người bảo chứng + dấu riêng của bên nhận trên lần trao đổi | TLS 1.3 handshake (key exchange), certificate, CA, CertificateVerify |
| Một lá thư hỏi cả danh sách, chia thành từng tờ | batching, pagination |
| Quầy nhánh ở làng xa giữ bản sao mẫu hàng, danh mục (thứ ít đổi); giá lúc chốt đơn vẫn hỏi kho chính | CDN / edge cache |
| Trạm ở cổng thị trấn | API gateway |
| Trống điểm giờ mỗi làng một nhịp | đồng hồ vật lý lệch nhau (clock skew) |
| Số đếm ghi trên mỗi lá thư, nhận thư thì lấy số lớn hơn rồi cộng một | Lamport clock |
| Mỗi làng một cột riêng trong sổ đếm | CRDT (G-Counter) |
| Sổ nhật ký chỉ ghi thêm, không tẩy | event log / event sourcing |
| Đầu mối theo chủ đề chép tin vào hòm thư của mọi làng đã đăng ký | publish/subscribe (fan-out) |
| Dòng "cần báo" ghi trong **cùng một lần chốt sổ** với dòng chính (có cả hai hoặc không dòng nào) | transactional outbox |
| Vòng tròn chia hộ cho các cuốn sổ | consistent hashing |
| Giấy uỷ quyền có hạn, có phạm vi | OAuth access token, scope |
| Một nơi cấp thẻ mà các làng cùng tin | identity provider, SSO/federation |
| Hòm giữ chìa khoá, ghi sổ người mượn, đổi khoá theo mùa | secrets management, rotation |
| Sổ viết mật mã, chìa giải cất riêng | encryption at rest, key management |
| Dấu (chữ ký) của nơi làm trên bản kê lô hàng; sổ "mẻ nào dùng lô nào" | signed artifact, SBOM |
| Sổ ra vào: mỗi trang ghi **mã tóm tắt** trang trước; mã mới nhất do người ngoài giữ | audit log tamper-evident (hash chain + mốc ngoài) |
| Kiểm thẻ ở mọi cửa, kể cả trong luỹ tre | zero trust |
| Thử luật mới ở một quầy trước | canary release |
| Hai dãy quầy, chuyển khách qua lại | blue-green deployment |
| Công tắc đậy/mở cách bán mới ở quầy | feature flag |
| Lời hứa giao hàng đo được + "phần được phép trễ" | SLO / SLA / error budget |
| Người chỉ huy khi có sự cố | incident commander |
| Biên bản họp sau sự cố, không tìm người để phạt | blameless postmortem |
| Cố tình đóng một cây cầu có báo trước | chaos engineering |

"Số hiệu" vẫn **chỉ** dùng cho idempotency key (mùa 1). "Con dấu"/"dấu" vẫn **chỉ** là chữ ký số. Hàm băm (hash/checksum) dùng **"mã tóm tắt"** — không gọi là "dấu". "Bảng" vẫn là cache (bảng giá), không dùng cho pub/sub. Tiếng mõ vẫn **chỉ** là tín hiệu chuyển sang phần Engineering, không dùng làm hình ảnh trong truyện.

## 6. Kết mùa 2

ds60 kết mùa bằng nhìn lại vùng. **Chưa quyết** (chủ series để quyết sau, 2026-11-01) có teaser "Mùa 3" hay không — tránh lặp lại tình huống Q1 của ds30; chủ series quyết trước khi viết script ds60.

## 7. Bản tiếng Anh

Vẫn tạm dừng cho mọi tập cho tới khi chủ series cho phép lại (quyết định 2026-10-26).
