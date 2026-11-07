# Publish — 2026-043-ds43-ghi-so-roi-quen-bao

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Điều kiện đầu vào
- `status.yaml` (đọc lúc soạn file này, 2026-11-08): `stage: localize`, `gates.fact_check: passed`, `gates.qa: passed`. Agent publisher-prep **không đổi gate và không đổi `stage`**; `stage` hiện vẫn là `localize` (chỉ bản vi, không cần localize en). Việc nâng lên `publish-ready` do người điều phối/người làm quyết định, sau khi xem mục "Việc con người làm trước khi đăng". Việc đăng bài luôn do con người.
- `fact_check: passed`: theo `status.yaml`, script **v1.4**, chạy lại 2026-11-07, các khẳng định kỹ thuật không đổi so với v1.1, 4 minor đã xử lý. **Lưu ý lệch tài liệu:** `fact-check.md` trong thư mục tập hiện ghi vòng 2026-11-01 trên **script v1** (0 blocker, 0 major, 4 minor F1-F4), chưa có mục riêng cho v1.4. Mọi ý trong caption dưới đây đối chiếu với script v1.4 (`script.vi.md`) và với `fact-check.md` vòng đầu; không có khẳng định kỹ thuật nào ngoài script.
- `qa: passed`: QA độc lập lần 3, 2026-11-08, bản render **md5 `fa949f98d3c5c784fc6e55ad09e9d355`**, 83.04s (0 blocker, 0 major, 7 minor trong `qa.md`). Các minor còn mở xem mục kế tiếp; không minor nào chặn riêng.
- **Lệch cần người điều phối biết:** trường `updated` trong `status.yaml` vẫn ghi bản cũ (md5 `d9f1ab1b…`, 82.58s, 2026-11-07), còn QA passed cho bản `fa949f98…` (83.04s). Người đăng chỉ dùng file có md5 `fa949f98…`; nếu md5 file trong `exports/` khác thì **không đăng** và báo lại. Agent lượt này không có công cụ đo nên **chưa tự kiểm md5/độ dài** của file trong `exports/`.
- **Điều kiện để đăng:** (1) file đăng đúng md5 `fa949f98…`; (2) người đăng nghe lướt cả video một lượt (qa.md lỗi 1); (3) người đăng tự đăng, tự điền URL vào `status.yaml > published`.

## Điều kiện còn mở và checklist nghe tai
Mục còn mở trong `qa.md` (đều minor, QA không nghe được âm thanh):
- [ ] **Lỗi 1:** chưa có ai nghe lướt toàn bộ VO + mix một lượt (QA chỉ có ASR faster-whisper; mix -14.0 LUFS nhưng chưa nghe nhạc có lấn lời không). Nghe trọn 0.00-82.53s.
- [ ] **Lỗi 2:** "message relay" vẫn `ear?` trong `series/dinh-sinh/pronunciation.tsv` (đọc riêng từng từ "message" rồi "relay"; ASR bản cuối ra đúng). Chưa người nghe duyệt. Nghe ở beat 10 (51.13-56.01s), thêm "relay" ở beat 11 (≈58s).
- [ ] **Lỗi 7:** 24 fps (docs/04 ghi 30 fps); ngoại lệ series (ds42 cũng 24 fps). Chưa xác nhận trên nền tảng thật (xem việc con người).
- [ ] **Lỗi 3-6 (hình, minor, QA chấp nhận):** khung đầu beat trống ~0.3s (8.0s, 35.7s, 43.5s, 56.3s, 74.8s, 79.0s); hình thưa/nhân vật nhỏ ở B3, B4, B6, B7, B14 (qa.md ghi mốc 8-13s, 28-36s, 75-83s; mốc B4 ≈13-18s không được ghi rõ trong qa.md); hiệu ứng "chép lại cả kho" ở B14 (77-83s) yếu; chữ sát viền ở B8 (40-41s), B9 (46s), B13 (75s), dòng cuối mồ côi ở tiêu đề B5 (≈19-22s). Không chồng, layout-check 0 lỗi.
- [x] Đã xử lý: "dual-write" (`ear-ok` 2026-11-08, bản ngắt 125ms), "idempotent" (`ear-ok` 2026-10-26); B3 che đầu nhân vật đã sửa.

Checklist nghe tai. Mốc lấy từ `assets/audio/vo.vi/vo.json` (giọng Thanh Bình, tổng 82.53s, mỗi nhịp là `start`-`start+duration`), đối chiếu storyboard (các mốc "planned" trong storyboard/script chỉ là ước lượng, không dùng). ASR chỉ là proxy, **không** coi là đã nghe xác nhận. Nghe thấy lỗi rõ thì không đăng, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **"message relay"** nhịp 10 (51.13-56.01s; tsv `ear?`; ASR cũ nhầm "tiến trình" thành "tiễn thuyền"): nghe ra "một tiến trình khác, message relay, đọc bảng…". Nghe thêm "Relay hỏng sau khi gửi" nhịp 11 (56.31-65.27s).
- [ ] **"dual-write"** nhịp 8 (35.70-43.09s): nghe ra "dual write" đúng bản đã duyệt (ASR không nghe đúng nhưng đã `ear-ok`). Kiểm nhạc không lấn lời và **tiếng mõ** (thực chất là log drum CC0) quanh lúc lật tranh ≈35.7s; qa.md không nêu riêng tiếng mõ.
- [ ] **"transactional outbox"** nhịp 9 (43.39-50.83s; tsv `ok` nhưng "vẫn cần nghe VO"): nghe rõ "transactional", "outbox", "transaction".
- [ ] **"idempotent"** nhịp 11 (56.31-65.27s; `ear-ok`, ASR ra "I'm potent"), **"at-least-once"** cùng nhịp: nghe rõ.
- [ ] **Nhịp 12 "Khác với làng ở chỗ…"** (65.58-72.38s; qa.md đặc biệt yêu cầu; ASR "làng" -> "lạng", "dở" -> "giờ"): phải nghe ra "dòng viết dở", "cả làng phải nhớ bỏ qua", "Database thì tự lo".
- [ ] **"chú Tào"** nhịp 1 (0.00-3.12s; ASR "tao") và nhịp 2 (3.42-7.74s; ASR "trú tàu"); **"Làng giờ có năm xóm"** nhịp 2 (ASR "trang giờ").
- [ ] **"cần báo"** nhịp 5 (18.72-24.72s; ASR "cân máu") và nhịp 6 (25.02-28.62s; ASR "cân"); **"Cụ Bá"**, "chung một lần chốt".
- [ ] **"Việc thưa"** nhịp 3 (8.04-12.92s; ASR "được thừa"); **"báo"** nhịp 4 (13.22-18.42s; ASR "bảo"); **"kịp gạch"** nhịp 7 (28.92-35.40s; ASR "kìm"); **"chừng"** nhịp 8 (ASR "trừng").
- [ ] Nhịp 13 (72.67-75.55s) câu kết đọc rõ, ngắt tự nhiên; nhịp 14 (75.85-79.61s) "Nhưng rồi…" ngắt tự nhiên, "sổ chung" (ASR "số").
- [ ] **Câu outro** "Follow kênh và ấn thích để không bỏ lỡ video mới!" (80.21-82.53s, sau khoảng lặng ≈0.6-0.8s; qa.md ghi im lặng duy nhất 79.5-80.3s): nghe "Follow" tự nhiên, đúng nguyên văn.
- [ ] Phụ đề cháy trên hình và SRT khớp lời khi nghe liền có tiếng (QA chỉ kiểm bằng khung hình).

## Thông tin chung
- File đăng: `exports/2026-043-ds43-ghi-so-roi-quen-bao.vi.mp4` (tên theo `status.yaml`; người đăng xác nhận đúng file và md5 `fa949f98d3c5c784fc6e55ad09e9d355` trước khi dùng; agent chưa kiểm).
- Số đo (theo qa.md, bản `fa949f98…`): H.264 + AAC 48 kHz stereo, 1080x1920, **24 fps**, 83.04s (trong 30-90s), -14.0 LUFS integrated, LRA 2.8, true peak -1.7 dBFS (không clip). VO 82.53s (`vo.json`). Số đo cũ (82.58s, md5 `d9f1ab1b…`) thuộc bản trước, không dùng.
- Phụ đề: `captions/ds43.vi.srt` (36 cue; cue 36 là outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"). Theo qa.md: khớp VO/script, ≤ 2 dòng, không cue < 1.2s, không chồng thời gian. Lời disclaimer "làng hư cấu"/"giọng đọc TTS" nằm cháy trên hình ở khung cuối (≈82s), không phải cue SRT. Phụ đề cháy đã có sẵn trên hình.
- Tập 43/60, mùa 2, chương II. Khái niệm chính: **transactional outbox**; liên quan: dual-write problem (lệch hai chiều), cùng một transaction ("có cả hai, hoặc không gì"), message relay (đọc, gửi, đánh dấu hoặc xoá), at-least-once (không mất, có thể trùng), idempotent consumer (ghi ID tin đã xử lý, gặp lại thì bỏ qua), không cần 2PC / distributed transaction (dòng nhỏ trên hình).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS VieNeu-TTS v3 Turbo, giọng Thanh Bình). Hình do mã của dự án vẽ (`assets/LICENSES.md`), không dùng hình tạo bằng mô hình sinh ảnh. Từng nền tảng (theo `series/dinh-sinh/publish-notes.md`):
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created").
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn).
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (hoạt hình, không có người thật hay cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS được phép (người làm xác nhận 2026-10-26, `publish-notes.md`). `assets/LICENSES.md` vẫn ghi "quyền dùng trước khi đăng cần làm rõ theo voice.md"; người đăng đối chiếu lại một lần.
- **Chân mô tả bắt buộc** (chèn nguyên văn, cả 3 nền tảng, không biến thể):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc và phụ đề (cue 36). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: cắt đoạn diễn giải và bớt nguồn phụ trước; **luôn giữ ít nhất một link hạng A và cả hai dòng chân mô tả** (season-2 §2.2).
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, chữ thường, `#chuyenlangdinhsinh` đứng đầu, 5-6 thẻ; riêng `#Shorts` viết hoa. Nháp storyboard (8 thẻ có chữ hoa, tiếng Anh) đã được chuẩn hoá theo quy ước. Người đăng có thể đổi.
- **Không số liệu, không tên sản phẩm trong lời/hình.** Không nêu độ trễ, tần suất quét, tỉ lệ tin trùng, tên sản phẩm hay công cụ (SQS, Service Bus, Cosmos DB, Kafka, Debezium chỉ có trong **tên tài liệu nguồn**, không dùng làm khẳng định). "Kho-17", "mười bao", "năm xóm", "bốn xóm xa" là minh hoạ hư cấu.
- **Ảnh bìa / thumbnail:** chọn thủ công trong khung UI nền tảng, ưu tiên khung hook (nhịp 1, 0.00-3.12s: tiêu đề "Ghi sổ xong — bốn xóm xa không hay", chú Tào, sổ "xuất mười bao", lá tin để quên) hoặc khung mặt sau sơ đồ (nhịp 8-9, từ ≈35.7s; "DUAL-WRITE PROBLEM" hoặc "TRANSACTIONAL OUTBOX"). Lượt này chưa xem và chọn khung cụ thể.

### Nguồn (từ `research/sources.md` của tập này; truy cập lần cuối 2026-11-01; **chưa kiểm link ở lượt làm này**, không có công cụ web)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | AWS Prescriptive Guidance, Cloud design patterns, "Transactional outbox pattern" (https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) | caption (cả 3), pin comment (dual-write, cùng transaction, xoá dòng đã gửi, tin trùng, idempotent) |
| S2 | **A** | Microsoft Learn, Azure Architecture Center, "Implement the Transactional Outbox pattern by using Azure Cosmos DB" (https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-outbox-cosmos) | Facebook, YouTube, pin comment (lệch dữ liệu, commit hoặc rollback cả hai, đánh dấu đã xử lý). Chỉ dùng phần pattern chung, không dùng phần Cosmos DB |
| S3 | **A** | PostgreSQL Documentation, §3.4 "Transactions" (https://www.postgresql.org/docs/current/tutorial-transactions.html) | YouTube, pin comment (transaction là một khối, all-or-nothing) |
| S4 | **A** | Apache Kafka Documentation, Design, "Message Delivery Semantics" (https://kafka.apache.org/42/design/design/) | YouTube, pin comment (định nghĩa at-least-once). Chỉ làm nguồn khái niệm, không nói về Kafka như sản phẩm |
| S6 | B | Chris Richardson, microservices.io, "Pattern: Transactional outbox" (https://microservices.io/patterns/data/transactional-outbox.html) | YouTube, pin comment (tên pattern, message relay, relay có thể gửi trùng, 2PC) |
| S7 | B | Chris Richardson, microservices.io, "Pattern: Idempotent Consumer" (https://microservices.io/patterns/communication-style/idempotent-consumer.html) | YouTube, pin comment (ghi ID tin đã xử lý) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này**. S5 (hạng B sau fact-check F1; eBook .NET Microservices) và S8 (Debezium, chỉ tham khảo) có trong sources nhưng không dùng ở caption; không đưa S5/S8 vào bài. Caption luôn có ít nhất một link hạng A (S1).
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (script v1.4), không thêm khẳng định mới:
  - dual-write: ghi dữ liệu và gửi tin là hai việc ở hai nơi; hỏng giữa chừng là lệch **theo cả hai chiều**: ghi xong chưa gửi thì mất tin; gửi rồi mà ghi hỏng thì tin không có trong dữ liệu (S1, S2; bổ trợ S6);
  - transactional outbox: tin cần gửi ghi vào bảng outbox **trong cùng một transaction** với dữ liệu: có cả hai, hoặc không gì (S1, S2, S3). Nói "cùng một transaction", không nói "cùng lúc";
  - message relay: một tiến trình khác đọc bảng, gửi tin, rồi **đánh dấu hoặc xoá** dòng đã gửi (S1 xoá, S2 đánh dấu); không nói "luôn đánh dấu";
  - cái giá: tin tới chậm hơn (không có con số); relay hỏng sau khi gửi, trước khi đánh dấu thì gửi lại, nên là **at-least-once**: không mất, có thể trùng (S4, S1, S2; bổ trợ S6); bên nhận phải idempotent, ghi ID tin đã xử lý, gặp lại thì bỏ qua (S1, S6, S7);
  - "không cần 2PC / distributed transaction": chỉ ở dạng "không cần" (suy từ cơ chế một transaction cục bộ của một database, S1-S3; S4 gián tiếp);
  - nhịp 12 "Khác với làng": ở làng dòng viết dở vẫn nằm trên trang, cả làng phải nhớ bỏ qua; database thì lưu cả hai hoặc không dòng nào (S3, S1, S2);
  - câu kết "Hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết "exactly-once", "đúng một lần", "không bao giờ trùng" hay outbox giúp giao đúng một lần; **không** viết "cùng lúc" hay "viết liền tay" cho transaction; **không** viết "2PC không dùng được"; **không** viết outbox chữa việc lập trình viên quên viết dòng outbox (tên tập "quên báo" là lá tin bị bỏ lại khi bị gọi đi, không phải quên viết); **không** viết relay luôn đánh dấu; **không** nêu CDC, transaction log tailing, tên sản phẩm, độ trễ hay tần suất quét; **không** nói outbox dùng được cho mọi loại CSDL (video chỉ minh hoạ với bảng trong cùng database).
- Nhân vật và cảnh (chú Tào, Cam, cụ Bá, người đưa hộ, năm xóm, "Kho-17", "xuất mười bao", sổ kho, hòm thư) là **hư cấu/ASSUMPTION**, không phải số liệu hay sự kiện thật. Phần teaser cuối (hộ mới xin vào sổ chung, thêm một cuốn là chép lại gần hết) là truyện nối sang tập 44, không phải khẳng định kỹ thuật.

## TikTok
- **vi** — Caption:
  ```
  Chú Tào ghi sổ xong thì bị gọi đi, lá tin chưa kịp đưa; bốn xóm xa không hay. Trong hệ thống, ghi dữ liệu và gửi tin là hai việc ở hai nơi, hỏng giữa chừng là lệch theo cả hai chiều (dual-write). Transactional outbox: ghi tin cần gửi vào bảng outbox trong cùng một transaction với dữ liệu (có cả hai, hoặc không gì); một tiến trình khác (message relay) đọc, gửi, rồi đánh dấu hoặc xoá. Cái giá: tin tới chậm hơn, có thể tới trùng (at-least-once), nên bên nhận phải idempotent. Theo mình, hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ. Nguồn: AWS Prescriptive Guidance, Transactional outbox pattern https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #transactionaloutbox #kientrucphanmem #backend #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #transactionaloutbox #kientrucphanmem #backend #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈72 ký tự, dưới 100): `Ghi sổ rồi, quên báo — transactional outbox là gì? Chuyện làng Đình Sinh`
  - Biến thể có nhãn series (≈65 ký tự): `Transactional outbox là gì? Ghi sổ rồi, quên báo (Đình Sinh #43)`
- Mô tả:
  ```
  Ở làng Đình Sinh, chú Tào ghi sổ kho xong rồi mới đưa tin cho đầu mối. Việc thưa thì không sao; việc đông thì chú ghi xong là bị gọi đi, sổ đã đổi mà bốn xóm xa không hay. Báo trước, ghi sau cũng lệch: tin đi rồi, sổ ghi hỏng phải bỏ, các xóm làm theo tin mà sổ không có. Cụ Bá đặt lệ: dòng "cần báo" ghi vào cùng cuốn sổ, chung một lần chốt với dòng chính; chưa chốt thì như chưa có dòng nào. Một người khác đọc các dòng "cần báo", đưa cho đầu mối, xong thì gạch. Đổi lại, tin tới chậm hơn; có hôm đưa xong chưa kịp gạch thì lần sau đưa lại, nên các xóm phải nhận ra tin trùng nhờ số hiệu.

  Trong hệ thống, ghi dữ liệu và gửi tin là hai việc ở hai nơi; hỏng giữa chừng là lệch theo cả hai chiều: ghi xong chưa gửi thì mất tin, gửi rồi mà ghi hỏng thì tin không có trong dữ liệu. Gọi là dual-write problem. Transactional outbox ghi tin cần gửi vào bảng outbox trong cùng một transaction với dữ liệu: có cả hai, hoặc không gì. Một tiến trình khác, message relay, đọc bảng, gửi tin, rồi đánh dấu hoặc xoá dòng đã gửi. Cái giá: tin tới chậm hơn; relay hỏng sau khi gửi, trước khi đánh dấu thì gửi lại, nên là at-least-once (không mất, có thể trùng), và bên nhận phải idempotent: ghi ID tin đã xử lý, gặp lại thì bỏ qua. Khác với làng, nơi dòng viết dở vẫn nằm trên trang và cả làng phải nhớ bỏ qua, database tự lo: lưu cả hai, hoặc không dòng nào.

  Theo mình, hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ.

  Lưu ý: câu chuyện trong làng là minh hoạ. Video chỉ giới thiệu khái niệm ở mức tổng quát; cách triển khai cụ thể tuỳ từng hệ thống, không phải hướng dẫn cấu hình cho hệ thống của bạn.

  Nguồn tham khảo:
  - S1 (hạng A): AWS Prescriptive Guidance, Transactional outbox pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - S2 (hạng A): Microsoft Learn, Azure Architecture Center, Implement the Transactional Outbox pattern by using Azure Cosmos DB: https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-outbox-cosmos
  - S3 (hạng A): PostgreSQL Documentation, 3.4 Transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - S4 (hạng A): Apache Kafka Documentation, Design, Message Delivery Semantics: https://kafka.apache.org/42/design/design/
  - S6 (hạng B): Chris Richardson, microservices.io, Pattern: Transactional outbox: https://microservices.io/patterns/data/transactional-outbox.html

  Chuyện làng Đình Sinh, tập 43/60, mùa 2.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #transactionaloutbox #kientrucphanmem #backend #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #transactionaloutbox #kientrucphanmem #backend #Shorts
- Phụ đề: tải `captions/ds43.vi.srt` (phụ đề cháy đã có). SRT 36 cue, không cue disclaimer, không chồng thời gian; sau upload kiểm Studio hiển thị đúng và không bị trùng với phụ đề cháy.
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Chú Tào ghi sổ xong thì bị gọi đi, lá tin chưa kịp đưa; sổ đã đổi mà bốn xóm xa không hay. Báo trước, ghi sau cũng lệch: tin đi rồi, sổ ghi hỏng thì các xóm làm theo tin sổ không có. Cụ Bá đặt lệ: dòng "cần báo" ghi cùng cuốn sổ, chung một lần chốt với dòng chính; một người khác đọc các dòng ấy, đưa cho đầu mối, xong thì gạch.

  Trong hệ thống, đây là transactional outbox: ghi dữ liệu và gửi tin là hai việc ở hai nơi nên hỏng giữa chừng là lệch theo cả hai chiều (dual-write). Outbox ghi tin cần gửi vào một bảng trong cùng một transaction với dữ liệu: có cả hai, hoặc không gì. Một tiến trình khác (message relay) đọc bảng, gửi tin, rồi đánh dấu hoặc xoá dòng đã gửi. Cái giá: tin tới chậm hơn, và relay hỏng sau khi gửi, trước khi đánh dấu thì gửi lại (at-least-once, có thể trùng), nên bên nhận phải idempotent.

  Theo mình, hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ.

  Tập 43/60 "Chuyện làng Đình Sinh". Câu chuyện trong làng là minh hoạ; cách triển khai cụ thể tuỳ từng hệ thống.

  Nguồn: AWS Prescriptive Guidance, Transactional outbox pattern https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html · Microsoft Azure Architecture Center, Implement the Transactional Outbox pattern by using Azure Cosmos DB https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-outbox-cosmos

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #transactionaloutbox #kientrucphanmem #backend
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #transactionaloutbox #kientrucphanmem #backend
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi ghim và nội dung ghim
Câu hỏi gợi thảo luận (pin comment):
> Ở hệ thống bạn đang làm, nếu ghi database xong mà tiến trình chết trước khi gửi được tin, chuyện gì xảy ra? Và bên nhận của bạn xử lý thế nào nếu cùng một tin tới hai lần?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: AWS Prescriptive Guidance, Transactional outbox pattern https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html (S1, hạng A; dual-write, cùng transaction, xoá dòng đã gửi, tin trùng, idempotent); Microsoft Azure Architecture Center, Transactional Outbox https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-outbox-cosmos (S2, hạng A; commit hoặc rollback cả hai, đánh dấu đã xử lý); PostgreSQL, Transactions https://www.postgresql.org/docs/current/tutorial-transactions.html (S3, hạng A; all-or-nothing); Apache Kafka, Message Delivery Semantics https://kafka.apache.org/42/design/design/ (S4, hạng A; định nghĩa at-least-once); microservices.io, Transactional outbox https://microservices.io/patterns/data/transactional-outbox.html (S6, hạng B) và Idempotent Consumer https://microservices.io/patterns/communication-style/idempotent-consumer.html (S7, hạng B). Câu chuyện trong phim chỉ là minh hoạ; cách triển khai cụ thể tuỳ từng hệ thống.

Lưu ý trả lời comment:
- Nếu ai kể chuyện thực tế, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung.
- Không trả lời theo hướng: outbox bảo đảm giao đúng một lần (exactly-once) hoặc không bao giờ trùng; "cùng transaction" nghĩa là cùng lúc; 2PC "không dùng được"; outbox chữa được việc quên viết dòng outbox; relay luôn đánh dấu thay vì xoá.
- Hỏi về sản phẩm cụ thể, CDC / đọc log của database, độ trễ hay tần suất quét: nói video không bàn, cách làm tuỳ hệ thống và cấu hình; không so sánh hay khuyên sản phẩm; không nêu con số.
- Hỏi "outbox với NoSQL / nhiều database thì sao": ngoài phạm vi video (video chỉ minh hoạ với bảng trong cùng database); không hứa giải pháp chưa có trong video.
- Hỏi "thêm một cuốn sổ, chép lại gần hết" (teaser): đó là mầm tập sau, không hứa ngày, không nêu giải pháp chưa có trong video.

## Gợi ý tập tiếp theo
- **Tập 44 (outline-s2 hàng 44): "Thêm một cuốn sổ, chép lại cả kho"**; khái niệm: consistent hashing (rebalancing, vấn đề mod N, virtual nodes). Nối trực tiếp teaser cuối tập 43 (hộ mới xin vào sổ chung, thêm một cuốn sổ là chép lại gần hết). Không hứa ngày phát hành, và caption tập 43 không nêu giải pháp của tập 44.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): đăng sau tập 42 "Một tin, bốn hòm thư" (tập 43 nối trực tiếp tập 42); nếu ghim danh sách phát chương II (tập 37-44) thì thêm tập này vào.

## Việc con người làm trước khi đăng
1. **[XÁC NHẬN FILE] Đúng bản đã qua QA.** Chỉ đăng file có md5 `fa949f98d3c5c784fc6e55ad09e9d355`, 83.04s. `status.yaml > updated` vẫn ghi bản cũ (`d9f1ab1b…`, 82.58s); nếu `exports/` khác md5 thì dừng và báo lại. Agent chưa tự kiểm md5/độ dài.
2. **[ĐIỀU KIỆN] Nghe lướt toàn bộ 0.00-82.53s có tiếng** (qa.md lỗi 1: chưa ai nghe VO + mix một lượt) theo checklist nghe tai: ưu tiên "message relay" (nhịp 10, 51.13-56.01s, `ear?`), nhịp 12 "Khác với làng ở chỗ" (65.58-72.38s), cụm transactional outbox / at-least-once / idempotent (43.39-65.27s), "chú Tào" (0-7.74s), outro (80.21-82.53s). Lỗi nghe thấy rõ thì không đăng, báo lại để tạo lại VO nhịp tương ứng. Duyệt xong "message relay" thì cập nhật `pronunciation.tsv` thành `ear-ok`.
3. **Minor hình còn mở trong qa.md** (không chặn, người quyết định chấp nhận hay yêu cầu dựng lại nhỏ): hình thưa B3/B4/B6/B7/B14 (≈8-13s, 28-36s, 75-83s; mốc B4 qa.md không ghi rõ); khung đầu beat trống ~0.3s (8.0, 35.7, 43.5, 56.3, 74.8, 79.0s); hiệu ứng "chép lại cả kho" B14 yếu (77-83s); chữ sát viền B8 (40-41s), B9 (46s), B13 (75s) và dòng cuối mồ côi tiêu đề B5 (≈19-22s).
4. **24 fps chưa xác nhận trên nền tảng thật** (docs/04 ghi 30 fps; ngoại lệ series, qa.md lỗi 7). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
5. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
6. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu (nhịp 1) hiểu được khi tắt tiếng; safe zone phụ đề; nhãn kỹ thuật đọc được.
7. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng; QA đối chiếu chân mô tả (qa.md ghi "chưa có publish.md" lúc đó, nay đã có file này).
8. **Phụ đề SRT:** 36 cue; sau upload xem nền tảng hiển thị đúng chưa.
9. **Ảnh bìa:** chọn thủ công (xem "Thông tin chung").
10. Mở lại các link nguồn (S1, S2, S3, S4, S6, S7) trước khi dán (chưa kiểm link ở lượt này). Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi Facebook và rút TikTok, chỉ giữ ở pin comment, nhưng vẫn giữ ít nhất một link hạng A và cả hai dòng chân mô tả.
11. **Licence giọng TTS:** `assets/LICENSES.md` còn ghi "cần làm rõ trước khi đăng"; `publish-notes.md` ghi đã được phép (2026-10-26). Đối chiếu lại một lần.
12. **Tài liệu lệch (cho người điều phối):** (a) `fact-check.md` chưa có mục cho script v1.4 dù `status.yaml` ghi đã chạy lại 2026-11-07; (b) `status.yaml > updated` ghi hash/độ dài bản cũ; (c) `stage` còn `localize`.
13. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
