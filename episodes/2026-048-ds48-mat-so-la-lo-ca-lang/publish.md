# Publish — 2026-048-ds48-mat-so-la-lo-ca-lang

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (2026-11-10) cho `script.vi.md` v1.3 (concept xóm): 0 blocker, 0 major, 4 minor về tài liệu/nguồn (M1–M4 trong `fact-check.md`). VO JSON khớp script 14/14 nhịp + outro. Lượt fact-check đã xem khung của một bản MP4 cũ (md5 `0bfc19ec…`, 79,5s), **không phải** bản hiện hành bên dưới; phần hình/phụ đề của bản hiện hành do `qa.md` kiểm.
- Bản MP4 hiện hành: MD5 **593bc67a3c2c7afc9469805fca5d54be**, 84,667s, khớp `exports/render-log.json` (render 2026-11-09) và `qa.md` lần 1.
- QA: **pending** (theo `status.yaml`, `stage: qa`). `qa.md` lần 1 ngày 2026-11-10: 0 blocker, 0 major, 10 minor (M1–M10) cho đúng hash trên. Chưa ai nghe VO và bản mix: Whisper nhận lệch các từ lõi, và có dấu hiệu đầu nhịp bị cắt sát. Phép đo máy và ASR **không** thay nghe tai; gate chỉ đổi thành `passed` khi con người xác nhận đã nghe.
- Không chuyển stage sang publish-ready cho tới khi hai gate passed. File này là bộ metadata chuẩn bị sẵn, không phải xác nhận được phép đăng. Nếu thu lại VO hoặc render lại thì mốc thời gian, hash, SRT dưới đây phải làm lại và QA lại.
- Script cột thời gian (0–82s) là kế hoạch; storyboard và `vo.json` ghi thời gian thật. Checklist dưới dùng mốc `assets/audio/vo.vi/vo.json` hiện hành (VO 84,18s, có 10,88s khoảng nghỉ chèn ở ranh giới nhịp để đọc chữ trên hình). Mốc `vo.original.json` (73,3s) và mốc trong fact-check là mốc chưa chèn nghỉ, không dùng khi nghe.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–84,67s. Mốc dưới là `start` đến hết lời của từng nhịp theo `vo.json`, khớp bảng "Bắt đầu (vo.json)" trong `storyboard.md`. `pronunciation.tsv` có bốn mục, đều `ear?`: encryption at rest, cửa kho khoá / chìa giữ kỹ, Cụ Bá / chìa giải sổ / hòm giữ chìa, tráo / dao. ASR nhận lệch không đồng nghĩa TTS sai; chỉ là điểm phải nghe.

- [ ] 0.00–4.00s, nhịp 1 (hook): “Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ.” ASR: “cửa kho khoá” → “được hữu quá/Lựa khu quá”, “chìa” → “chỉ”. Nghe đủ chữ “Cửa”, “chìa”, đầu nhịp không có tiếng “tách” (qa M7, mẫu đầu 908).
- [ ] 4.30–7.58s, nhịp 2: “Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên.” ASR “bản”→“bàn”. Cartouche hiện đủ “nay mọi sổ, kể cả sổ nợ” (qa đã thấy ở 9–10s).
- [ ] 10.15–14.79s, nhịp 3: “Một đêm, bản sao sổ nợ biến khỏi kho làng bên. Ai cầm được cũng đọc được nợ từng nhà.” Khoảng 7,6–10,1s gần im (qa M6, dải nhỏ 7,45–10,12s) rồi mới tới nhịp 3.
- [ ] 15.09–18.13s, nhịp 4: “Khoá cửa kho lúc này chẳng giúp gì: sổ đã ra khỏi kho.” ASR “Khoá”→“Có”.
- [ ] 18.43–26.59s, nhịp 5 (nặng nhất): “Cụ Bá lập lệ… viết bằng mật mã. Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ. Chìa cũng có bản sao, cất nơi thứ ba.” ASR “ú báo”, “chia dạy”, “hòng dữ chia”. Plaque “Chìa giải sổ…” hiện 23,33s trong khi VO nói câu này từ ~22,25s; plaque “Bản sao chìa ở nơi thứ ba” hiện 26,93s, sau khi VO nhịp 5 đã hết (26,59s), còn câu tương ứng nói từ ~25,01s (qa M1, trễ ~1,1–1,9s). Quyết xem có chấp nhận không.
- [ ] 29.18–33.02s, nhịp 6: “Cái giá: thêm thứ phải canh. Mất mọi bản chìa thì sổ thành giấy lộn.” Nghe “mọi bản chìa” (ASR “bàn chưa”) và đầu nhịp “Cái giá”. Plaque “Mất mọi bản chìa = …” hiện 31,88s, VO nói từ ~31,2s (M1, trễ ~0,7s). Dải gần im 26,46–29,14s trước nhịp này.
- [ ] 34.73–40.01s, nhịp 7: “Trong hệ thống, đây là encryption at rest: mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền.” ASR “at rest”→“address”. Tiếng log-drum thay mõ ở 34,43s và 34,65s (sau dải im 32,88–34,43s), ngay trước plaque 34,73s: nghe có hợp tai, không lấn lời. Dòng nhỏ TLS và glyph “≠” kiểm bằng mắt (qa M5).
- [ ] 40.31–46.71s, nhịp 8: “Mã hoá đúng cách, mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được. Bản sao lưu phải mã hoá không kém bản chính.” Phải nghe rõ “đúng cách”.
- [ ] 47.01–54.29s, nhịp 9: “Lộ khoá thì mã hoá chắc mấy cũng vô ích. Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá mở được nó.” ASR “Lộ khoá”→“Đậu khóa/lậu”. Phải nghe rõ chữ “thường” và “khoá mở được nó”.
- [ ] 54.59–59.87s, nhịp 10: “Cái giá: mất mọi bản khoá là không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu.” Whisper không đệm bỏ mất “Cái giá” → nghe đầu nhịp (M7). Nghe rõ “mọi”.
- [ ] 59.87–62.70s: khoảng nghỉ gần im (59,72–62,66s) với phụ đề tắt 60,2–62,7s (M6); quyết có hẫng không.
- [ ] 62.70–65.66s, nhịp 11: “Nó chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc.” Đầu nhịp có bước nhảy mix ở 62,7s (M7).
- [ ] 66.29–72.05s, nhịp 12: “Khác với làng ở chỗ: máy tự giải mã mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy cũng có thể đọc.” Whisper không đệm bỏ “Khác” → nghe đầu nhịp (M7, mẫu đầu 3851); nghe chữ “cũng có thể”.
- [ ] 73.10–76.14s, nhịp 13: “Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.” Cartouche đỏ son (chữ 56px, M4).
- [ ] 77.45–80.97s, nhịp 14 (teaser): “Nhưng rồi… lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt.” ASR “tráo”→“trao”, “dao”→“rào”. Đầu nhịp mẫu −5554 (M7). Hình khớp ý hook ds49 nhưng thiếu chiếu đỏ và năm lô sắt (M10).
- [ ] 81.86–84.18s, nhịp 15 (outro): nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai disclaimer hiện đủ, kết 84,67s.

Điểm cần nghe riêng: đầu nhịp 1, 10, 11, 12, 14, 15 (qa M7; `status.yaml` chỉ nhắc 10/12/14, `qa.md` liệt kê rộng hơn, nghe cả sáu). Nhạc đàn tranh/sáo không lấn lời (ducking `speech_gain` 0,8, chưa kiểm bằng tai). Nếu nghe thiếu/sai chữ hoặc thuật ngữ không rõ, tạo lại beat tương ứng rồi chạy lại timing, render, QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **48/60**, mùa 2; tên “Mất sổ là lộ cả làng”. Khái niệm: encryption at rest (mã hoá dữ liệu lúc nằm yên), mã hoá bản sao lưu, key management (khoá dữ liệu đã mã hoá cất cạnh dữ liệu; khoá mở được nó cất riêng; bản sao khoá; mất mọi bản khoá thì không mở lại được dữ liệu) và giới hạn: không che người hay chương trình đã có quyền đọc, kể cả kẻ chiếm được chương trình ấy. Dòng nhỏ “≠ lúc đang truyền (TLS)” chỉ để phân biệt, không phải nội dung tập.
- File: `exports/2026-048-ds48-mat-so-la-lo-ca-lang.vi.all.mp4`. Số đo theo `qa.md` lần 1 (ffprobe/ebur128, đúng hash 593bc67a…): 1080×1920, H.264 High, 24 fps (ngoại lệ Lemo, `docs/04`; chưa xác nhận trên từng app), AAC LC 48 kHz stereo, video 84,667s / audio 84,659s, −14,0 LUFS, LRA 4,7 LU, true peak −1,8 dBFS, không clip. Chưa đo lại độc lập trong lượt này.
- SRT: `captions/ds48.vi.srt`, 33 cue (theo `qa.md` và `layout-check.json`), tối đa 2 dòng, không chồng; nội dung cue khớp VO từng ký tự (qa). Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình / VieNeu-TTS v3 Turbo, 84,18s gồm outro và khoảng nghỉ chèn (gap thường 0,3s). Licence được chủ series xác nhận theo publish-notes 2026-10-26. Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md` (qa chưa kiểm hash thư viện mẫu).
- Ảnh bìa gợi ý: `exports/poster.jpg`, khung hook (kho ba ổ khoá nguyên, người lạ ôm sổ, tiêu đề “Khoá chắc, chìa kỹ, vẫn lộ nợ từng nhà”). Phụ đề đang hiện dở “Cửa kho khoá chắc, chìa giữ kỹ…”, thời điểm trích khung chưa được ghi lại. Người đăng chọn bìa và xem crop từng nền tảng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`series/dinh-sinh/publish-notes.md`, `docs/04`): Facebook Reels **bật** công cụ khai báo AI; TikTok **bật** AI-generated (điều kiện bắt buộc chưa xác minh); YouTube Shorts không bắt buộc theo tiêu chí hiện tại (phim hoạt hình), vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách/giao diện nền tảng chưa được xác minh mới ở lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự: cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S4) và cả hai dòng chân mô tả. Nguồn đầy đủ ở YouTube/comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp storyboard dùng #EncryptionAtRest #BaoMat #KeyManagement viết hoa chữ đầu; đã đổi theo quy ước series.)
- Không số liệu, không tên thuật toán/sản phẩm/công ty/sự cố có tên trong caption. Chuyện kho, sổ nợ, người lạ, lệ cụ Bá là minh hoạ hư cấu. Không nói “chắc chắn”, “mãi mãi”, “không bao giờ”.
- **Cảnh báo riêng ds48:** caption/mô tả **không dẫn NIST SP 800-111 (S1) cho ý mã hoá bản sao lưu** (S1 chú thích 1 loại trừ enterprise backup tapes). Ý ấy dẫn SP 800-53 CP-9(8) (S4) hoặc SP 800-209 (S5). Vì vậy S1 không đưa vào link của ba caption; chỉ dùng ở câu trả lời ghim về giới hạn.

### Nguồn

URL giữ nguyên theo `research/sources.md` của tập 48. Fact-check ngày 2026-11-10 đã tải lại các PDF NIST và đối chiếu câu trích; **chưa mở kiểm lại các link trong lượt chuẩn bị metadata này**, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Phạm vi hỗ trợ |
|---|---|---|---|
| S4 | A | NIST SP 800-53 Rev. 5 (SC-28, SC-28(1), CP-9(8)) — https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final | Định nghĩa information at rest; mã hoá cho dữ liệu lúc nằm yên; mã hoá bản sao lưu ở nơi chính và nơi dự phòng |
| S5 | A | NIST SP 800-209 (EN-SS-R6, DP-SS-R1(c), §3.1.7) — https://csrc.nist.gov/pubs/sp/800/209/final | Chống mất/đánh cắp phương tiện; không phải biện pháp hiệu quả với tấn công in-band; bản sao lưu mã hoá không kém bản chính; khoá giữ lâu bằng bản sao lưu; khoá và dữ liệu không để cùng nhau |
| S2 | A | NIST SP 800-57 Part 1 Rev. 5 (B.1, B.3.4, §6.2.2.2, §8.3.1) — https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final | Quản lý khoá; khoá thường được bảo vệ và lưu cùng dữ liệu đã mã hoá; mất khoá giải mã thì không chuyển lại thành bản rõ; bản sao khoá ở nơi tách biệt |
| S1 | A | NIST SP 800-111 (thiết bị đầu cuối) — https://csrc.nist.gov/pubs/sp/800/111/final | Cơ chế chung; §3.2 tiến trình có quyền truy cập đọc được bản đã giải mã. **Không dẫn cho bản sao lưu** |
| S8 | A | HHS, Federal Register 2009-08-24 — https://www.govinfo.gov/content/pkg/FR-2009-08-24/html/E9-20169.htm | Ví dụ quy định dữ liệu y tế ở Mỹ: công cụ giải mã nên cất tách khỏi dữ liệu. Chỉ bổ trợ, không đưa vào caption |

S3 và S6 là bản dự thảo, chỉ bổ trợ; không đưa vào caption. Chữ “TLS” trên màn hình nhịp 7 **chưa có dòng nguồn** trong `research/sources.md` (fact-check M3, còn mở theo các file hiện có); vì vậy caption chỉ nói “lúc đang truyền” và không gắn ID nguồn cho ý đó.

### Bám fact-check

- Điều kiện kỹ thuật: mã hoá lúc nằm yên giữ bí mật khi ổ đĩa hay bản sao lưu bị lấy mất và kẻ lấy **không có khoá**, với điều kiện “đúng cách” (đúng với ghi chú App. A của S1; không “mãi mãi”). Bản sao lưu phải mã hoá không kém bản chính (S5 DP-SS-R1(c), S4 CP-9(8)).
- Phải giữ sắc thái: **khoá dữ liệu thường được mã hoá lần nữa và cất cạnh dữ liệu; thứ phải cất riêng là khoá mở được nó** (S2 B.3.4 “in many cases”, S5, S8). KHÔNG viết “khoá không bao giờ để cùng dữ liệu”, “giấu hết khoá” hay “cất khoá ở đâu cũng được”.
- Cái giá: **mất mọi bản khoá** (không phải “mất khoá”) thì không mở lại được dữ liệu; khoá phải có bản sao cất riêng, giữ lâu bằng bản sao lưu, và nên thử khôi phục. KHÔNG viết “mất khoá là chắc chắn mất dữ liệu” hay ngụ ý dữ liệu bị xoá (“sổ thành giấy lộn” là cách nói của truyện, sổ vẫn còn mà không đọc được).
- Giới hạn: mã hoá lúc nằm yên **không che** người hay chương trình đã có quyền đọc; khi chương trình được phép đọc, máy tự giải mã, và kẻ chiếm được chương trình ấy **có thể** đọc (S1 §3.2, S5 EN-SS-R6). KHÔNG viết “quản trị viên luôn đọc được” (mã hoá ở tầng ứng dụng có thể giấu dữ liệu khỏi quản trị kho), không mô tả cách chiếm chương trình hay cách vào kho.
- Không nhầm với mã hoá lúc đang truyền: video chỉ nhắc phân biệt (dòng nhỏ TLS), không dạy TLS. Không vẽ/nhắc tráp thư.
- Không dẫn S1 cho ý bản sao lưu (xem cảnh báo ở trên). Không tên sản phẩm/công ty/thuật toán/con số; sự cố có tên (S10, S11 trong sources) không được dùng.
- Chuyện kho làng bên, sổ nợ, người lạ, cụ Bá, ông Lành, lệ mới là ASSUMPTION/hư cấu. Câu kết “Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.” là OPINION của series; trong caption mở bằng “Theo mình”. Lưu ý “tự giữ được bí mật” chỉ đúng khi sổ nằm yên.
- Hook “khoá chắc, chìa kỹ, vẫn lộ nợ từng nhà” được nội dung chứng minh (nhịp 3–4: bản sao ra khỏi kho thì khoá cửa hết tác dụng) và trả lời (nhịp 5, 13). Tiêu đề “Mất sổ là lộ cả làng” đúng với bản sao **chưa mã hoá**; sau lệ mới thì không còn đúng.

## TikTok

Caption vi:

```text
Cửa kho khoá chắc, chìa giữ kỹ, mà bản sao sổ nợ ở làng bên vẫn bị mang đi. Khi sổ đã ra khỏi kho, khoá cửa hết tác dụng. Mã hoá dữ liệu lúc nằm yên (encryption at rest), làm đúng cách, giúp người không có khoá không đọc được ổ đĩa hay bản sao lưu bị lấy mất. Nhưng mất mọi bản khoá thì không mở lại được dữ liệu, và nó không che người hay chương trình đã có quyền đọc.

Theo mình, khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.

Nguồn hạng A: NIST SP 800-53 Rev. 5 (SC-28, CP-9(8)) https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #encryptionatrest #baomat #laptrinh
```

Bật nhãn AI-generated. Xem crop hook và chữ trước đăng. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Mất sổ là lộ cả làng — Encryption at rest là gì? (Đình Sinh #48)**

Biến thể: **Mã hoá lúc nằm yên bảo vệ được gì, không bảo vệ được gì? (Đình Sinh #48)**

Hai tiêu đề đều dưới 100 ký tự (64 và 67 ký tự theo đếm bằng Python).

Mô tả vi:

```text
Cửa kho khoá chắc, chìa giữ kỹ, mà một đêm bản sao sổ nợ ở kho làng bên biến mất; ai cầm được cũng đọc được nợ từng nhà. Sổ đã ra khỏi kho thì khoá cửa không giúp được gì.

Trong hệ thống, đây là encryption at rest: mã hoá dữ liệu lúc nằm yên, khác với mã hoá lúc đang truyền. Làm đúng cách, kẻ lấy được ổ đĩa hay bản sao lưu mà không có khoá thì không đọc được. Bản sao lưu phải được mã hoá không kém bản chính.

Về khoá: lộ khoá thì mã hoá chắc mấy cũng vô ích. Khoá dữ liệu thường được mã hoá lần nữa và cất cạnh dữ liệu; thứ phải cất riêng là khoá mở được nó. Mất mọi bản khoá thì không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu, và nên thử khôi phục.

Giới hạn: mã hoá lúc nằm yên chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc. Khi chương trình được phép đọc, máy tự giải mã; ai chiếm được chương trình ấy cũng có thể đọc.

Theo mình, khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.

Nguồn:
S4 — NIST SP 800-53 Rev. 5 (SC-28, CP-9(8) cho bản sao lưu): https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
S5 — NIST SP 800-209: https://csrc.nist.gov/pubs/sp/800/209/final
S2 — NIST SP 800-57 Part 1 Rev. 5: https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final

Chuyện làng Đình Sinh, tập 48/60, mùa 2. Kho, sổ nợ và mọi tình tiết trong làng là minh hoạ hư cấu, không phải mô tả hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #encryptionatrest #baomat #laptrinh #Shorts
```

Tải SRT `ds48.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Giữ dòng TTS; khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cửa kho khoá chắc, chìa giữ kỹ, mà bản sao sổ nợ ở làng bên vẫn lọt ra ngoài. Sổ đã ra khỏi kho thì khoá cửa hết tác dụng.

Trong hệ thống, mã hoá dữ liệu lúc nằm yên (encryption at rest), làm đúng cách, giúp người không có khoá không đọc được ổ đĩa hay bản sao lưu bị lấy mất; bản sao lưu cần mã hoá không kém bản chính. Khoá dữ liệu thường được mã hoá lần nữa và cất cạnh dữ liệu, còn khoá mở được nó phải cất riêng, có bản sao. Mất mọi bản khoá thì không mở lại được dữ liệu. Và nó không che người hay chương trình đã có quyền đọc.

Theo mình, khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.

Nguồn hạng A: NIST SP 800-53 Rev. 5 (SC-28, CP-9(8)) https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
Đọc thêm: NIST SP 800-209 https://csrc.nist.gov/pubs/sp/800/209/final

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #encryptionatrest #baomat #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Đã mã hoá dữ liệu lúc nằm yên rồi, chương trình đang chạy có còn đọc được dữ liệu không?**

Nội dung ghim:

> Nếu chương trình đó được phép đọc thì có: máy tự giải mã mỗi khi chương trình được phép đọc, và ai chiếm được chương trình ấy cũng có thể đọc (S1 §3.2; S5 EN-SS-R6). Mã hoá lúc nằm yên giúp khi ổ đĩa hay bản sao lưu bị lấy mất mà không có khoá; nó không che người hay chương trình đã có quyền đọc. Khoá dữ liệu thường được mã hoá lần nữa và cất cạnh dữ liệu; thứ phải cất riêng là khoá mở được nó, và mất mọi bản khoá thì không mở lại được dữ liệu. Nguồn A: S5 https://csrc.nist.gov/pubs/sp/800/209/final ; S2 https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final ; S1 (chỉ cho ý chương trình có quyền đọc) https://csrc.nist.gov/pubs/sp/800/111/final . Với bản sao lưu: S4 https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final . Chuyện làng là minh hoạ hư cấu.

Khi trả lời comment: giữ đúng điều kiện “làm đúng cách” và “mất mọi bản khoá”; không nói “quản trị viên luôn đọc được” (tuỳ mã hoá ở tầng nào, S5), không hứa “an toàn mãi mãi”, không nói khoá “không bao giờ” để cạnh dữ liệu. Không dẫn SP 800-111 cho bản sao lưu. Không đưa hướng dẫn tấn công, không khẳng định một sản phẩm hay dịch vụ cụ thể có hành vi nào khi chưa đọc tài liệu của nó, không đưa số liệu hay sự cố có tên. Nếu người xem kể sự cố thật, không trích tên công ty/khách hàng hoặc dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 49 — **Lô sắt bị đánh tráo**, theo `outline-s2.md` hàng 49: phường rèn mua sắt qua nhiều tay trung gian, một lô bị tráo giữa đường, dao gãy hàng loạt mà không ai biết dao nào làm từ lô nào; hướng giải quyết là nơi làm đóng dấu lên bản kê và sổ ghi mẻ dao dùng lô nào (software supply chain). Teaser nhịp 14 của ds48 là tiền đề. Không hứa ngày phát hành; không gợi ý rằng chữ ký chứng minh hàng tốt (chữ ký chỉ chứng minh nguồn gốc).

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 bản MP4 `593bc67a3c2c7afc9469805fca5d54be` với file định đăng; nếu render lại hoặc thu lại VO, làm lại mốc/SRT/QA. Chỉ đăng khi `gates.fact_check` và `gates.qa` đều passed; hiện QA còn **pending** và chờ chính bạn nghe VO rồi xác nhận bằng văn bản trong `qa.md`.
2. Nghe và xem liền 0,00–84,67s theo checklist trên, đặc biệt nhịp 1 (“Cửa kho khoá chắc, chìa giữ kỹ” ~0,0s), nhịp 5 (“Cụ Bá”, “chìa giải sổ”, “hòm giữ chìa”, 18,43–26,59s), nhịp 6 (“bản chìa” 29,18s), nhịp 7 (“encryption at rest” 34,73s), nhịp 9 (“Lộ khoá” 47,01s), nhịp 10 (“Cái giá” 54,59s), nhịp 12 (“Khác với làng” 66,29s), nhịp 14 (“tráo”, “dao” 77,45s). Thu lại beat nào đọc sai từ lõi.
3. Nghe sáu đầu nhịp có thể cụt/“tách” (qa M7): nhịp 1 (0,0s), 10 (54,59s), 11 (62,70s), 12 (66,29s), 14 (77,45s), 15 (81,86s); nếu cụt thì thu lại hoặc thêm fade-in ngắn.
4. Quyết các minor còn mở trong `qa.md`: M1 plaque nhịp 5 (23,33s và 26,93s) và nhịp 6 (31,88s) trễ lời; M6 các dải gần im, nhất là 59,7–62,7s và 7,5–10,1s; log-drum thay mõ ở 34,43s/34,65s; M2 hình chạm vùng x>900 ở 4,3–6,4s, 15–18,4s, 73,1–77,4s; M3 tâm bbox lệch tới −1,5px (đo khử răng cưa); M4 chữ 56px ở nhịp 12 chunk 1 và nhịp 13; M5 dòng nhỏ TLS và glyph “≠” sát phụ đề ở 35–38s; M8 chuyển cảnh hoà tan thành mảnh; M10 teaser 77,5–81,8s lệch chi tiết với hook ds49.
5. Tài liệu còn mở: ghi ngoại lệ M2–M4 vào storyboard nếu giữ nguyên; xử lý các minor M1–M4 của `fact-check.md` (đặc biệt M3: thêm nguồn cho chữ TLS vào `research/sources.md`).
6. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề không bị UI che, tâm x=540. Kiểm bản nháp sau khi nền tảng mã hoá lại ở 24 fps (chưa xác nhận thực nghiệm).
7. Bật nhãn AI theo từng nền tảng (TikTok bật, Facebook bật, YouTube giữ ghi chú TTS và trả lời trung thực). Giữ nguyên hai dòng chân mô tả và ít nhất một link nguồn A trên mỗi caption; không cắt hết nguồn.
8. Mở lại S4, S5, S2 (và S1 nếu dùng câu ghim) để kiểm URL; chưa kiểm link trong lượt này. Đối chiếu caption không có dẫn SP 800-111 cho bản sao lưu, không số liệu/tên sản phẩm, không khẳng định tuyệt đối.
9. Chọn bìa (`exports/poster.jpg`) và crop từng nền tảng; tải SRT `ds48.vi.srt` đúng phiên bản nếu dùng phụ đề rời.
10. Con người chọn lịch và tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml: published`. Agent không publish.
