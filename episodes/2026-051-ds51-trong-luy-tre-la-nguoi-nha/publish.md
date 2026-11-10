# Publish — 2026-051-ds51-trong-luy-tre-la-nguoi-nha

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (re-check 2026-11-10, script **v2.3**, 0 blocker · 0 major · 6 minor m1–m6; trong đó m3–m5 là lệch tài liệu ngoài script, m6 là việc của storyboard đã áp). Lệnh bible §6 = **319** âm tiết (≤ 330). Cả bốn ⚠ của hàng 51 (và ⚠ 36, ⚠ 46) đạt theo fact-check.
- QA: **pending** (đúng `status.yaml`: `stage: qa`, `fact_check: passed`, `qa: pending`). QA lần 2 (2026-11-10) trên bản MP4 MD5 **0701c0b99be89339a572ad528c4d2711** (khớp `exports/render-log.json`, tôi vừa đối chiếu lại bằng `md5`): **0 blocker, 0 major, 11 minor còn mở** (m3, m6/m13, m9, m10, m11, m14, m15, m16, m17, m18, m19). Ba major của lần 1 (tạp âm cuối nhịp 12; chữ nội dung < 44 px; mái đè luỹ nhịp 2) đã sửa thật theo qa.md. Gate **chưa được `passed`** vì chưa ai nghe VO và bản mix; Whisper vẫn nhận lệch các từ lõi («luỹ» ở 6 lượt, «zero trust», đầu nhịp 13). ASR không thay cho nghe.
- Báo cáo QA **lần 1** (MD5 `18fcc21c…`, 83,625s, CHƯA ĐẠT) là lịch sử, áp dụng cho bản cũ; không dùng số đo, mốc hay khung của lần 1 cho bản này.
- Không chuyển stage sang publish-ready cho đến khi hai gate passed và người đã nghe/xem toàn bộ bản cuối. File này là bộ metadata chuẩn bị sẵn, không phải xác nhận được phép đăng.
- Cột thời gian trong script là ước lượng lịch sử (header ghi ~80s, thực tế VO 82,77s, phim 83,25s). Mốc thật: `assets/audio/vo.vi/vo.json` (bản dựng hiện hành, khớp bảng “Mốc hiện hành” của storyboard). Checklist dưới đây lấy mốc từ file đó.
- `pronunciation.tsv` của tập hiện có dòng `Nhịp 12 đuôi | fixed` ghi “Người nghe xác nhận 74–77 s”: **chưa ai nghe**, dòng này không được coi là xác nhận và không được chép vào đây (qa.md m18).

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–83,25s, bật phụ đề cháy, kiểm nhạc không lấn lời. `pronunciation.tsv` có 17 hàng `ear?`: luỹ tre / luỹ, xóm Chợ, Cổng soi thẻ bài, Kho phường có sổ quyền / tên tự xưng, Xưng tên, lọt vào / vào được kho, cửa nào cũng, tờ có dấu của đình, perimeter, lateral movement, zero trust, thông tin đăng nhập, Khác với làng, Service gọi service, mua về, Follow kênh và ấn thích, cùng các thuật ngữ chỉ hiện trên hình. Chưa có dòng chỉnh phát âm nào (`tts_text` = `text` ở mọi nhịp). Các “ASR nhận lệch” dưới đây (Whisper `medium`, theo qa.md lần 2) chỉ là điểm cần nghe, chưa phải kết luận TTS sai.

- [ ] 0,00–3,44s, nhịp 1: “Cổng soi thẻ bài kỹ. Vậy mà người lạ vẫn đi khắp xóm Chợ.” (ASR: “Cổng soi”→“Cộng so”.) Hook; tiêu đề hình có từ 0s nên hiểu được khi tắt tiếng.
- [ ] 3,74–6,30s, nhịp 2: **nghe “luỹ tre”** (ASR: “lưới”), “kho lương, đình và bốn phường.”
- [ ] 6,60–12,84s, nhịp 3: **“luỹ tre”** (ASR: “lý che”), **“Kho, phường có sổ quyền, nhưng chỉ tra tên tự xưng”** (lần này ASR nhận “xưng” đúng, các lần trước nhận “sưng”, “khoa phương”), “Đình không hỏi ai.”
- [ ] 13,19–19,27s, nhịp 4: **“trong luỹ”** (ASR: “lĩ”), **“Xưng tên”** (ASR: “sưng”), **“vào được kho”** (ASR: “vào đường kho”), “sang cả phường”, “Ở đình, chẳng ai hỏi.”
- [ ] 19,57–30,61s, nhịp 5: “Cụ Bá giữ cổng, giữ **luỹ**” (ASR: “lưỡi”, nhận sai hai lần trong nhịp), **“cửa nào cũng”** (ASR: “gửa”), “soi tờ có dấu của đình”, “Tờ chỉ **dùng** đến hết buổi” (ASR: “dung”), “Vào được kho chưa chắc vào được phường rèn.” Nhịp dày nhất tập (nhiều plaque); xem plaque kịp lời.
- [ ] 30,61–31,26s: khoảng nghỉ trước nhịp 6; **tiếng mõ (log drum) ~30,96s và ~31,18s** (theo `audio-design.json`), thấp hơn lời ~21–24 dB RMS theo qa.md. **Nghe trên loa điện thoại**; nếu không nhận ra mõ thì qa.md nâng m9 lên major.
- [ ] 31,26–40,06s, nhịp 6: “perimeter”, “ở trong mạng **thường** được tin ngầm” (phải nghe rõ “thường”), “lateral movement” (ASR nhận đúng).
- [ ] 40,77–47,65s, nhịp 7: **“Zero trust”** (ASR: “DeloTrust”; lõi của tập, nghe trực tiếp), “không tin **chỉ vì** ở trong mạng”, “xác thực và xét quyền”, “theo phiên ngắn”, “chỉ đủ quyền cần dùng”.
- [ ] 48,36–54,20s, nhịp 8: “Nó hạn chế kẻ lọt vào đi lại, **không chặn hết**” (ASR: “Nó”→“Có”), “thông tin đăng nhập thật”, “chỗ tài khoản ấy được phép”. Điều kiện ⚠: phải nghe ra “hạn chế” và “không chặn hết”.
- [ ] 54,50–58,90s, nhịp 9: “tập nguyên tắc kiến trúc”, **“món mua về là xong”** (lần 1 ASR nhận “mua vậy”, lần 2 đúng), “Tường lửa ở biên thường vẫn giữ.” (phải nghe “thường vẫn giữ”).
- [ ] 58,90–60,41s: khoảng nghỉ chủ ý để đọc plaque (QA đo im ~58,77–60,41s, nhạc cũng tắt; qa.md m10). **Người nghe quyết định có hẫng không.**
- [ ] 60,41–65,45s, nhịp 10: “Cái giá: có thể chậm và phiền hơn”, “nơi quản lý danh tính, nơi quyết quyền.”
- [ ] 65,75–71,75s, nhịp 11: **“Khác với làng ở chỗ”** (ASR: “Các quán”, không ổn định giữa các lần), “Service gọi service cũng phải xác thực và xét quyền.”
- [ ] 72,05–75,65s, nhịp 12 (câu kết): **“luỹ tre”** (ASR: “núi”), “chưa có nghĩa là được tin ở mọi cửa.” Lời kết thúc ~74,65s theo qa.md; đuôi tạp âm của lần 1 đã tắt (đo ≤ −56 dBFS ở 74,7–76,1s), **chưa ai nghe** nên chưa xác nhận bằng tai.
- [ ] ~74,66–76,40s: khoảng im ~1,74s (nhạc cũng gần tắt) khi cartouche đỏ đang hiện. **Người nghe quyết định có hẫng không** (qa.md m10; nếu hẫng thì nâng).
- [ ] 76,40–79,12s, nhịp 13: **nghe đầu câu “Nhưng rồi…”** (~76,4–77,0s). ASR bản gốc và bản mới đều không nhận “Nhưng”, có thể TTS nuốt chữ (qa.md m14). Nếu mất thì thu lại nhịp 13. Rồi “kiểm nhiều cửa rồi, một cửa sơ hở thì sao?”
- [ ] 79,12–80,45s: khoảng im ~1,33–1,44s trước outro (qa.md m10).
- [ ] 80,45–82,77s, nhịp 14 (outro): nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai dòng disclaimer hiện đủ. Phim kết ở 83,25s.

Minor còn mở của qa.md lần 2 cần xem/nghe, không bắt buộc sửa:

- m3: ngắt dòng phụ đề hiển thị giữa cụm: “sang cả phường. Ở | đình, chẳng ai hỏi.” (cue 9, ~17–19,5s), “…một tài | nguyên đều phải xác thực” (cue 21, ~43,3–45s), “…chỗ tài | khoản ấy được phép” (cue 26, ~52,6–54,4s). Cue SRT không cắt giữa cụm.
- m6/m13: tâm hình nhịp 1 là 541,0–542,5 và nhịp 2 là 542,0 (vòng luỹ 202–881), vượt ngưỡng 1 px của `docs/04` từ 1 đến 2,5 px; mắt thường không thấy.
- m9: mõ thấp hơn lời ~22 dB (xem mục nghe ở trên, có điều kiện nâng major).
- m10: ba khoảng im 58,8–60,4s, 74,7–76,4s, 79,0–80,45s (ở trên).
- m11: con ấn đỏ dưới phụ đề (tâm 540, y≈1492–1552, 72,05–76,4s) nằm trong vùng tránh UI dưới (y > 1470); chỉ trang trí, phụ đề đáy y≈1451.
- m14: đầu nhịp 13 “Nhưng” (ở trên).
- m15: plaque “không tin chỉ vì vị trí mạng” (nhịp 7, ~41,97–43,27s) hiện 1,30s cho 7 từ, dưới 0,3 s/từ; cố ý, phụ đề trùng chữ.
- m16: vòng nét đứt → dòng “authentication ở đây…” chỉ cách ≈ 13 px (nhịp 7, ~40,8–48,4s); đạt ngưỡng 12 nhưng sát.
- m17: người giữ sổ đình (áo đen) và người lạ (áo đen, nón rộng) cùng tông trong khung 4c (~13,2–19,5s).
- m18, m19: lệch tài liệu (`pronunciation.tsv`, header script), xem cuối báo cáo giao việc, không ảnh hưởng video.

Nếu nghe thấy thiếu hoặc sai chữ, thuật ngữ không rõ (đặc biệt “luỹ”, “Zero trust”, “mua về”, “Nhưng”), tạo lại beat tương ứng, chạy lại `build.sh` (extend-pauses → align → prepare → mix → render), render và QA lại hash mới. Không sửa phụ đề cho khớp một lời đọc sai. Nếu “luỹ” đọc sai ở nhiều nhịp thì thu lại nhịp 2, 3, 4, 5, 12 và ghi dòng `tts` vào `pronunciation.tsv`.

## Thông tin chung

- Tập **51/60**, mùa 2, chương III (bảo mật, chỉ ở mức khái niệm và phòng thủ); “Trong luỹ tre là người nhà?”. Khái niệm: **zero trust** là tập nguyên tắc kiến trúc; bảo vệ theo biên (perimeter) và vùng tin ngầm trong mạng; lateral movement (chỉ ở mức định nghĩa); xác thực và xét quyền ở **mỗi** tài nguyên, theo phiên ngắn, chỉ đủ quyền cần dùng (least privilege); **hạn chế chứ không chặn hết**; vẫn giữ biên (chạy lai); cái giá (chậm, phiền, phụ thuộc nơi quản lý danh tính và nơi quyết quyền); service gọi service cũng phải xác thực và xét quyền.
- File: `exports/2026-051-ds51-trong-luy-tre-la-nguoi-nha.vi.all.mp4`, MD5 `0701c0b99be89339a572ad528c4d2711` (khớp `exports/render-log.json`). Theo qa.md lần 2 (tự đo): H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`, chưa xác nhận trên từng app), 1998 khung, AAC LC 48 kHz stereo; video **83,250s**, audio 83,240s; **−14,0 LUFS**, LRA 3,1 LU, true peak **−1,7** (qa.md ghi đơn vị dBFS). Số đo này thuộc đúng hash trên; render-log ghi thời lượng 83,25s, 24 fps, 1080x1920, h264/aac, render lúc 2026-11-10T10:57:39Z.
- SRT: `captions/ds51.vi.srt`, 38 cue (cue cuối là câu outro), chữ gốc từ script, khớp 1057/1057 ký tự với `text` trong `vo.json` theo qa.md. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo (Apache-2.0 theo `assets/LICENSES.md`), tổng VO 82,77s gồm các khoảng nghỉ chèn để đọc plaque; licence được chủ series xác nhận ngày 2026-10-26 trong publish-notes. Tiếng thay mõ ở nhịp 6 là **mẫu log drum của VSCO Community Edition (CC0)**, không phải bản thu mõ Việt Nam. Đàn tranh, chiêng nhỏ, trống khung = VCSL (CC0); sáo = VSCO 2 CE (CC0). Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: có `exports/poster.jpg` (1080×1920, theo qa.md là khung nhịp 12: cartouche đỏ, luỹ + trạm, con ấn dưới phụ đề). Lượt này tôi chưa mở xem ảnh và chưa ghi thời điểm khung trích. Con người chọn bìa và xem crop từng nền tảng. Cụm hình chính nằm trong x 185–895 theo qa.md; vẫn phải xem preview app thật.
- Hình trên video là truyện hư cấu: người lạ mặt trống, luỹ tre bao xóm Chợ, trạm ở cổng, “tờ có dấu của đình”, mẫu dấu treo ở cửa. Không có mã, credential thật, tên hãng/sản phẩm hay vụ xâm nhập nào trên hình.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`series/dinh-sinh/publish-notes.md`): Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated** (chưa xác minh điều kiện bắt buộc, chọn phương án an toàn); YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách và giao diện nền tảng chưa được xác minh lại ở lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S1) và cả hai dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube/comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. Storyboard nháp dùng `#chuyenlangdinhsinh #zerotrust #baomat #hethong #laptrinh #Shorts`; đã đổi thành `#chuyenlangdinhsinh #dinhsinh #zerotrust #baomat #hethong` (+ `#Shorts` cho YouTube) cho thống nhất với các tập trước và bỏ `#laptrinh` vì tập không dạy lập trình.
- Không thêm số liệu thống kê, benchmark, thời lượng phiên (“15–30 phút” của S2 chỉ là ví dụ cấu hình, không dùng), tỉ lệ vụ xâm nhập, tên sản phẩm/hãng/dịch vụ hay tên vụ xâm nhập lên caption. Chỉ trích tên tài liệu chuẩn (NIST, NCSC) ở mục Nguồn. “Dùng đến hết buổi” là thời gian của làng, không phải thời lượng phiên thật. Không dạy cách lọt vào hệ thống, cách giả danh hay kỹ thuật lateral movement.

### Nguồn

ID/URL theo `research/sources.md` của tập 51, chép nguyên văn. **Chưa kiểm lại link trong lượt chuẩn bị này** (agent không dùng công cụ web). Theo fact-check: S1 được tải lại 2026-11-10 (SHA-256 khớp `research/code/README.md`); S2, S3, S4 mở lại ở vòng 1 (2026-11-01). Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | NIST SP 800-207, *Zero Trust Architecture* (08/2020, Final) — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf | Abstract, tenet 2, 3, 6: không tin ngầm chỉ vì vị trí mạng; xác thực và xét quyền trước từng tài nguyên, theo phiên, least privilege; §1 hạn chế lateral movement, “not a single architecture but a set of guiding principles”, hybrid zero trust/perimeter; §5.3 credential hợp lệ vẫn vào được phần được cấp; §3.3.1, §5.1, §5.2 cái giá và phụ thuộc; §7 |
| S2 | A | NIST SP 800-207A (09/2023) — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207A.pdf | ID-SEG-REC-2/3/4: credential ngắn hạn kiểm được bằng mật mã, authorization service-to-service, xác thực credential ở mỗi chặng; ghi chú REC-2 về độ gián đoạn |
| S3 | A | NIST SP 1800-35 (06/2025, Final) — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-35.pdf (trang mô tả: https://csrc.nist.gov/pubs/sp/1800/35/final) | §3 “a set of concepts and principles, not a set of technical specifications”; §7.1 trong biên thường được tin ngầm |
| S4 | A | UK NCSC, *Zero trust architecture design principles* — https://www.ncsc.gov.uk/collection/zero-trust-architecture · https://www.ncsc.gov.uk/collection/zero-trust-architecture/introduction-to-zero-trust · https://github.com/ukncsc/zero-trust-architecture | Định nghĩa; Introduction “won't completely remove the threat”; P4 xét quyền theo chính sách, bảo vệ policy engine; P5 service to service cũng phải xác thực |
| S5 | B | Ward & Beyer, “BeyondCorp”, USENIX *;login:* 12/2014 — https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf | Chỉ bổ trợ (token ngắn hạn, độ trễ); **không đưa lên caption**, không nêu tên hãng |
| S7 | B | MITRE ATT&CK TA0008 — https://attack.mitre.org/tactics/TA0008/ | Chỉ bổ trợ câu định nghĩa lateral movement; **không đưa lên caption**, không dùng danh sách kỹ thuật |

S6 (OMB M-22-09) có trong `sources.md` nhưng script không dùng; không đưa vào caption.

### Bám fact-check

- Tập kể: cổng soi thẻ bài kỹ nhưng trong luỹ tre kho và phường chỉ tra tên tự xưng, đình không hỏi ai; người lạ xưng tên có trong sổ nên vào được kho, sang cả phường. Cụ Bá giữ trạm và luỹ, thêm lệ mới: cửa nào cũng soi tờ có dấu của đình và tra sổ quyền, kể cả người trong luỹ; tờ dùng đến hết buổi (thời gian của làng); vào được kho chưa chắc vào được phường rèn; giá là đi đâu cũng trình tờ. Hệ thống: bảo vệ theo biên coi trong mạng là vùng **thường** được tin ngầm (S3 §7.1, S1 §2); zero trust không tin **chỉ vì** vị trí mạng (S1 Abstract, tenet 2), mỗi tài nguyên đều xác thực và xét quyền, theo phiên ngắn, chỉ đủ quyền cần dùng (S1 tenet 3, 6; S2 REC-2/4; S4 P4).
- **Hạn chế, không chặn hết.** Ai có thông tin đăng nhập thật vẫn vào được phần tài khoản ấy được phép (S1 §5.3; S4 Introduction). Không viết “zero trust chặn đứng kẻ xâm nhập”, “kẻ lọt vào không đi được đâu”, “hết lateral movement”.
- **Zero trust là tập nguyên tắc kiến trúc, không phải món mua về là xong** (diễn giải S1 §1, §7; S3 §3). Không viết “NIST nói đây không phải sản phẩm” trong ngoặc kép, không nêu hãng/sản phẩm, không dùng kết quả khảo sát 2020 (S1 B.3.3).
- **Vẫn giữ biên, chạy lai.** Tường lửa ở biên thường vẫn giữ (S1 §1, §2, §7). Không viết “zero trust thì bỏ cổng/bỏ tường lửa” và không có cảnh dỡ luỹ hay trạm.
- **Cấp quyền theo phiên ≠ đăng nhập lại ở mỗi cửa.** Dân làng trình thẻ bài **một lần** ở nơi cấp ở đình, các cửa **soi** tờ đã cấp (S1 tenet 3 “sometime recently”; S2 REC-4). Dòng nhỏ trên hình ở nhịp 7: `authentication` ở đây là soi thông tin đã cấp, **không** đăng nhập lại. Không viết “kiểm mật khẩu ở mọi yêu cầu”, “đăng nhập lại ở mỗi cửa”.
- **“Dấu” = chữ ký số** (season-2 §5; khớp ds46): “tờ có dấu của đình” là credential ngắn hạn có chữ ký kiểm được (S2 REC-2). Không dùng “dấu” cho hash hay cho xác thực người.
- **“Dùng đến hết buổi”** là thời gian của làng (ASSUMPTION), không phải thời lượng phiên thật; không nêu con số phiên, không dùng “15–30 phút” của S2.
- **Cái giá:** thêm bước kiểm nên có thể chậm và phiền hơn (S2 ghi chú REC-2, S1 §3.3.1); cả hệ thống dựa vào nơi quản lý danh tính và nơi quyết quyền (S1 tenet 6, §5.1, §5.2; S4 P4). Không có con số.
- **Service gọi service cũng phải xác thực và xét quyền** (S4 P5; S2 REC-2/3; S1 §1). Mũi tên Rèn → Than vẫn đi thẳng, không qua gateway, chỉ có thêm chốt kiểm (khớp ⚠ 36).
- Khẳng định kỹ thuật FACT chỉ ở nhịp 6–11. Nhịp 1–5 và 13 (kho, người lạ, trạm, tờ có dấu, cụ Bá, teaser cửa nhỏ) là ASSUMPTION/hư cấu; người lạ mặt trống, không gắn vùng miền hay nhóm người; “xưng một cái tên có trong sổ” là lỗi thiết kế của làng (tin lời khai), không phải hướng dẫn giả danh. Không mô tả cách người lạ lọt vào luỹ.
- Câu kết “Đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa.” là **OPINION** của series (căn cứ S1 §2 “never granted implicitly but must be continually evaluated”). Trong caption mở bằng “Theo mình”. Không biến thành “không tin ai cả” (S1 §2 bác cách hiểu này).
- An toàn nội dung: chỉ phòng thủ; không dạy cách lọt vào, cách di chuyển ngang, giả danh hay vượt kiểm soát; không PII; không tên công ty, sản phẩm, vụ xâm nhập.

## TikTok

Caption vi:

```text
Cổng soi thẻ bài kỹ, vậy mà người lạ vẫn đi khắp xóm Chợ: vào trong luỹ tre rồi, kho và phường chỉ tra tên người ta tự xưng. Cụ Bá thêm lệ mới: luỹ và trạm vẫn giữ, nhưng cửa nào cũng soi tờ có dấu của đình và tra sổ quyền, kể cả người trong luỹ.

Trong hệ thống đây là zero trust: không tin chỉ vì ở trong mạng, mỗi lần vào một tài nguyên đều xác thực và xét quyền, theo phiên ngắn, chỉ đủ quyền cần dùng. Nó hạn chế kẻ lọt vào đi lại, không chặn hết, và là nguyên tắc kiến trúc chứ không phải món mua về là xong.

Theo mình: Đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa.

Nguồn hạng A: NIST SP 800-207, Zero Trust Architecture
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #zerotrust #baomat #hethong
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Trong luỹ tre là người nhà? Zero trust là gì (Đình Sinh #51)**

Biến thể: **Zero trust: vào trong luỹ tre chưa chắc được tin ở mọi cửa (Đình Sinh #51)**

Biến thể ngắn (theo storyboard nháp): **Trong luỹ tre là người nhà? Zero trust (Đình Sinh #51)**

Cả ba tiêu đề đều dưới 100 ký tự (đếm: 60, 77, 54).

Mô tả vi:

```text
Cổng soi thẻ bài kỹ, vậy mà người lạ vẫn đi khắp xóm Chợ. Vào trong luỹ tre rồi thì là người nhà: kho và phường có sổ quyền nhưng chỉ tra tên tự xưng, đình không hỏi ai. Một hôm người lạ lọt vào trong luỹ, xưng tên có trong sổ, vào được kho, sang cả phường. Cụ Bá thêm lệ mới: luỹ và trạm ở cổng vẫn giữ, nhưng cửa nào cũng soi tờ có dấu của đình và tra sổ quyền, kể cả người trong luỹ. Vào được kho chưa chắc vào được phường rèn. Giá: đi đâu cũng trình tờ.

Trong hệ thống, cách cũ là bảo vệ theo biên (perimeter): ở trong mạng thường được tin ngầm, nên kẻ lọt vào dễ đi sang chỗ khác (lateral movement). Zero trust bỏ giả định đó: không tin chỉ vì ở trong mạng. Mỗi lần vào một tài nguyên đều phải xác thực và xét quyền, theo phiên ngắn, chỉ đủ quyền cần dùng (least privilege). Đây là soi thông tin đã cấp ở mỗi cửa, không phải đăng nhập lại; "tờ có dấu" ví như thông tin đăng nhập ngắn hạn có chữ ký số, và "dùng đến hết buổi" chỉ là thời gian của làng, không phải thời lượng phiên thật.

Zero trust hạn chế kẻ lọt vào đi lại, không chặn hết: ai có thông tin đăng nhập thật vẫn vào được chỗ tài khoản ấy được phép. Đây là tập nguyên tắc kiến trúc, không phải món mua về là xong, và tường lửa ở biên thường vẫn giữ (chạy lai). Cái giá: có thể chậm và phiền hơn, và cả hệ thống dựa vào nơi quản lý danh tính, nơi quyết quyền.

Khác với làng: đi qua các cửa không chỉ có người. Service gọi service cũng phải xác thực và xét quyền.

Theo mình, đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa.

Nguồn:
S1 — NIST SP 800-207, Zero Trust Architecture: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf
S2 — NIST SP 800-207A: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207A.pdf
S3 — NIST SP 1800-35: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-35.pdf
S4 — UK NCSC, Zero trust architecture design principles: https://www.ncsc.gov.uk/collection/zero-trust-architecture

Chuyện làng Đình Sinh, tập 51/60, mùa 2. Chuyện kho, luỹ tre, người lạ và tờ có dấu là minh hoạ hư cấu, không mô tả cách xâm nhập hay hệ thống thật nào.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #zerotrust #baomat #hethong #Shorts
```

Upload SRT `ds51.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Giữ dòng TTS trong mô tả, khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cổng soi thẻ bài kỹ, vậy mà người lạ vẫn đi khắp xóm Chợ: vào trong luỹ tre rồi, kho và phường chỉ tra tên người ta tự xưng. Cụ Bá giữ luỹ và trạm, thêm lệ mới: cửa nào cũng soi tờ có dấu của đình và tra sổ quyền, kể cả người trong luỹ.

Trong hệ thống, đó là zero trust: không tin chỉ vì ở trong mạng, mỗi lần vào một tài nguyên đều xác thực và xét quyền, theo phiên ngắn, chỉ đủ quyền cần dùng. Nó hạn chế kẻ lọt vào đi lại chứ không chặn hết, vẫn giữ biên, và là tập nguyên tắc kiến trúc chứ không phải món mua về là xong. Cái giá là thêm bước kiểm, và cả hệ thống dựa vào nơi quản lý danh tính, nơi quyết quyền.

Theo mình: Đã vào trong luỹ tre chưa có nghĩa là được tin ở mọi cửa.

Nguồn hạng A: NIST SP 800-207, Zero Trust Architecture
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf
Đọc thêm: UK NCSC, Zero trust architecture design principles
https://www.ncsc.gov.uk/collection/zero-trust-architecture

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #zerotrust #baomat #hethong
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Có zero trust rồi thì kẻ đã lọt vào mạng còn đi lại được không?**

Nội dung ghim:

> Vẫn đi được phần tài khoản ấy được phép; zero trust hạn chế chứ không chặn hết. Nó bỏ giả định “ở trong mạng là được tin”: mỗi lần vào một tài nguyên đều xác thực và xét quyền, theo phiên, chỉ đủ quyền cần dùng (S1 Abstract, tenet 2, 3, 6). Nhưng ai có thông tin đăng nhập hợp lệ vẫn vào được những gì tài khoản ấy được cấp (S1 §5.3), và NCSC cũng nói zero trust không xoá hẳn rủi ro (S4). Nó là tập nguyên tắc kiến trúc chứ không phải món mua về là xong (S1 §1; S3 §3), thường chạy cùng biên chứ không bỏ biên (S1 §1, §7). Cái giá: có thể chậm và phiền hơn, và cả hệ thống dựa vào nơi quản lý danh tính, nơi quyết quyền (S1 §3.3.1, §5.1; S4 P4). Service gọi service cũng phải xác thực và xét quyền (S4 P5; S2). Nguồn A: S1 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf ; S2 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207A.pdf ; S3 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-35.pdf ; S4 https://www.ncsc.gov.uk/collection/zero-trust-architecture . Chuyện luỹ tre, người lạ và tờ có dấu là minh hoạ; “dùng đến hết buổi” là thời gian của làng, không phải thời lượng phiên thật.

Khi trả lời comment: giữ đúng “hạn chế, không chặn hết”, “không phải món mua về là xong”, “vẫn giữ biên” và “theo phiên, không phải đăng nhập lại ở mỗi cửa”. Không nói zero trust là “không tin ai cả”, “bỏ tường lửa”, hay “chặn hết kẻ xâm nhập”. Không nêu con số thời lượng phiên. Không chỉ cách lọt vào hệ thống, giả danh, lấy thông tin đăng nhập hay di chuyển ngang; không khuyên mua hay chê sản phẩm/hãng cụ thể và không khẳng định một sản phẩm có hành vi nào khi chưa kiểm tài liệu của nó. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 52 — **Bảy lớp rào quanh kho lương**, theo teaser nhịp 13 và `outline-s2.md` hàng 52: kiểm nhiều cửa rồi mà một cửa sơ hở thì sao; mở sang phòng thủ nhiều lớp (defense in depth), nhiều lớp khác loại (ngăn, phát hiện, ứng phó/khôi phục), mỗi lớp có lỗ ở chỗ khác nhau. Hook ds52 nối thẳng hình teaser ds51 (“Cửa nào cũng soi tờ. Riêng cửa nhỏ sau kho thì không.”). Không hứa ngày phát hành; không nói “nhiều lớp thì kín tuyệt đối”. Theo `status.yaml` của ds52 (stage `qa`, qa pending) tập đó cũng chưa qua QA.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 `0701c0b99be89339a572ad528c4d2711` của MP4 với `exports/render-log.json`; xác nhận `status.yaml`: fact_check passed, qa còn pending. Chỉ nâng QA sang passed sau khi đã nghe xong và quyết định các minor; không đăng khi chưa có.
2. Nghe và xem liền toàn bộ 0,00–83,25s theo checklist ở trên. Ưu tiên: “luỹ tre” (nhịp 2 ở 3,74s; nhịp 3 ở 6,60s; nhịp 4 ở 13,19s; nhịp 5 ở 19,57s; nhịp 12 ở 72,05s), “Xưng tên”/“vào được kho” (nhịp 4), “cửa nào cũng… Tờ chỉ dùng” (nhịp 5), “Zero trust” (nhịp 7 ở 40,77s), “không chặn hết” (nhịp 8 ở 48,36s), “món mua về” (nhịp 9 ở 54,50s), “Khác với làng” (nhịp 11 ở 65,75s), **“Nhưng rồi…” (nhịp 13, 76,4–77,0s)**; rồi nhịp 1, 6, 10. Thu lại beat đọc sai từ lõi rồi chạy lại `build.sh`, render và QA lại.
3. Nghe tiếng mõ/log drum (~30,96 và ~31,18s) **trên loa điện thoại**; nếu mất thì nâng m9 và tăng nhẹ mức mõ trước khi đăng. Quyết định ba khoảng im (58,8–60,4s; ~74,7–76,4s; 79,0–80,45s) có hẫng không; nhạc đàn tranh/sáo không lấn lời (chưa ai kiểm bằng tai); xác nhận đuôi nhịp 12 (74–77s) sạch bằng tai, vì dòng `fixed` trong `pronunciation.tsv` chưa phải xác nhận.
4. Xem lại minor của qa.md lần 2: m3 (ba chỗ ngắt dòng phụ đề), m6/m13 (tâm hình nhịp 1–2 lệch 1–2,5 px), m11 (con ấn trong vùng tránh UI dưới), m15 (plaque ngắn ở nhịp 7), m16 (khoảng cách ≈ 13 px ở nhịp 7), m17 (áo đen người giữ sổ và người lạ). Quyết định có sửa không.
5. Xem preview trên ba app: hook 0–3s khi tắt tiếng, safe zone, phụ đề không bị UI che, không chồng lớp phụ đề; xem kỹ nhịp 5 (nhiều plaque trong 11s). Kiểm khung 1080×1920 tâm bố cục x=540.
6. Kiểm bản đăng sau khi nền tảng mã hoá lại 24 fps (quy ước 24 fps của repo chưa xác nhận trên cả ba app).
7. Bật nhãn AI theo từng nền tảng như phần Thông tin chung; giữ nguyên hai dòng chân mô tả và tối thiểu một link hạng A (S1) trên mỗi caption. Không cắt hết nguồn.
8. Mở lại S1, S2, S3, S4 (chưa kiểm link ở lượt này); đối chiếu caption không thêm số liệu, tên sản phẩm/hãng hay khẳng định tuyệt đối (“chặn hết”, “không tin ai”, “bỏ biên”).
9. Chọn bìa (`exports/poster.jpg`, chưa xem ở lượt này) và crop; tải SRT `ds51.vi.srt` đúng phiên bản.
10. Khi ds51 chốt, soát lại nhịp 1, 3, 5 của ds52 (cửa nhỏ, trạm ở cổng, ông Cổng, tờ có dấu) với bản ds51 cuối (mục G3 của publish ds52).
11. Chọn lịch đăng; con người tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml` mục `published`. Agent không publish.
