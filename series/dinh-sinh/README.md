# Chuyện làng Đình Sinh — Mùa 1 (30 tập)

- **Bible** (thế giới, nhân vật, giọng kể, bảng ẩn dụ, phong cách hình ảnh): [bible.md](bible.md)
- **Dàn ý 30 tập** (chuỗi vấn đề → giải pháp → mầm tập sau): [outline.md](outline.md)
- **Kịch bản từng tập:** `episodes/2026-0NN-dsNN-*/script.vi.md` (kèm `brief.md`, `research/sources.md`, `fact-check.md`, `status.yaml`)

## Trạng thái (2026-10-26)

| Hạng mục | Trạng thái |
|---|---|
| Kịch bản tiếng Việt, 30 tập | ✅ xong (bản v2) |
| Fact-check độc lập | ✅ 30/30 `passed` (vòng 1 → sửa → kiểm lại) |
| Đọc thử, bấm giờ bằng giọng thật | ⏳ chưa — vài tập đang ở 92–94s theo timeline giấy |
| Style "Tranh Đông Hồ" (Lemo Opuscar, dựa trên `ukiyoe`) | ✅ đã dựng và lưu: khung hình mẫu + demo 21 giây ([`brand/styles/dong-ho/`](../../brand/styles/dong-ho/STYLE.md)); ⏳ chờ chuyên gia tranh Đông Hồ kiểm tra |
| Lời đọc tiếng Việt, 30 tập (TTS Thanh Bình) | ✅ đã tạo ([voice.md](voice.md)) — ⏳ chưa nghe từng tập |
| Bộ nhân vật cố định (14 nhân vật) + khung hình "Engineering" (mặt sau tờ tranh) | ✅ đã dựng ([cast.md](cast.md)); ⏳ chưa có người xem lại; "năm người giữ sổ" (tập 12) chưa dựng |
| Storyboard / dựng / QA | ⏳ chưa |
| Bản tiếng Anh | ⏳ chưa — làm sau khi chốt bản Việt |

## Chương

| Chương | Tập | Chủ đề |
|---|---|---|
| I — Tin đi trong làng | 1–8 | bottleneck, load balancing, sync/async, backpressure, timeout, retry, idempotency, backoff & jitter |
| II — Sổ sách của làng | 9–19 | SPOF, replication, failover, split brain/quorum, CAP, sharding, hot partition, caching, invalidation, stampede, distributed transaction |
| III — Làng đông lên | 20–30 | monolith, microservices, API contract, circuit breaker, bulkhead, rate limiting, graceful degradation, authN/authZ, chữ ký số, observability, backup & DR |

## Việc cần con người làm trước khi dựng

1. Đọc 30 kịch bản, nhất là các câu kết và giọng kể — đây là tiếng nói của kênh.
2. Đọc to và bấm giờ ít nhất tập 1 để hiệu chỉnh tốc độ đọc (bible §6 đang dùng ước lượng ~220 âm tiết/phút).
3. Nhờ người am hiểu tranh Đông Hồ xem lại bảng màu/chất liệu ở bible §8.
4. ~~Kiểm tra tên "Đình Sinh"~~ — đã kiểm tra: tên này có trong một câu ca dao về Hải Dương, nhiều khả năng là tên một làng có thật, nên mọi bài đăng đều có dòng "làng hư cấu" (xem [publish-notes.md](publish-notes.md)).
5. ~~Chốt giọng đọc~~ — đã chốt: **VieNeu-TTS, giọng Thanh Bình** ([voice.md](voice.md)). Còn việc: giấy phép VieNeu đã được người dùng xác nhận (2026-11-27); nghe và chỉnh [từ điển phát âm](pronunciation.tsv).

## Mùa 2 (ds31–ds60) — dàn ý đã duyệt 2026-11-01

- Bổ sung bible cho mùa 2 (tiêu chuẩn chặt hơn, bốn làng mới, nhân vật mới, ẩn dụ bổ sung): [season-2.md](season-2.md)
- Dàn ý 30 tập: [outline-s2.md](outline-s2.md)
