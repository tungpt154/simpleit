# Publish — 2026-050-ds50-so-ra-vao-bi-sua

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (lần 2026-11-10, script **v2.2**, 0 blocker · 0 major · 5 minor). Lời đọc trong `vo.json` khớp từng chữ với cột VO của script ở 14/14 nhịp; ds49 → ds50 → ds51 khớp theo fact-check. Storyboard đã áp m3 (nhãn “tự kiểm = soi lại chuỗi mã trong sổ”) và m4 (anh Tuần nhìn người ra vào và ghi).
- QA: **pending** (đúng `status.yaml`, stage `qa`). QA lần 2 (2026-11-10) trên bản MP4 MD5 **37ef44413b43f0e911c638e2fc17cf54** (khớp `exports/render-log.json`): **0 blocker, 0 major**; hai major của lần 1 (phụ đề lệch lời đọc, luỹ tre nhịp 14a lệch tâm) đã sửa thật theo qa.md. Gate **chưa được `passed`** vì chưa ai nghe VO và bản mix; Whisper vẫn nhận lệch các từ lõi (nặng nhất nhịp 10, rồi 3, 4, 9, 14). ASR không thay cho nghe.
- Báo cáo QA **lần 1** (MD5 `923752a8…`, failed) là lịch sử, áp dụng cho bản cũ; không dùng số đo hay mốc phụ đề của lần 1 cho bản này.
- Không chuyển stage sang publish-ready cho đến khi hai gate passed và người đã nghe/xem toàn bộ bản cuối. File này là bộ metadata chuẩn bị sẵn, không phải xác nhận được phép đăng.
- Cột thời gian trong script là ước lượng lịch sử. Mốc thật: `assets/audio/vo.vi/vo.json` (bản dựng, tổng VO 79,74s; phim 80,25s). Checklist dưới đây lấy mốc từ file đó.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–80,25s, bật phụ đề cháy, kiểm nhạc không lấn lời. `pronunciation.tsv` có các hàng `ear?`: audit log, hash / hash chain, sổ / sổ ra vào, mục, anh Tuần, luỹ tre, xóm Lụa / mã. Riêng “luỹ tre” **chưa có dòng chỉnh phát âm** trong `tts_text` (mọi nhịp có `text` = `tts_text`). Các “ASR nhận lệch” dưới đây chỉ là điểm cần nghe, chưa phải kết luận TTS sai.

- [ ] 0,00–3,04s, nhịp 1: “Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch.” (ASR: “kho”→“câu”, “trang”→“chăng”.) Hook, hiểu được cả khi tắt tiếng.
- [ ] 3,34–6,78s, nhịp 2: “Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào.” (ASR: “sổ ra”→“bộ giao”.)
- [ ] 7,09–14,29s, nhịp 3: **nghe rõ “Sổ” đầu câu** (ASR: “giồn”/“Rổ”), “tự sửa trang mình”, “lấy hai bao, sửa thành một”, “Chẳng ai biết trang nào bị sửa.” Hình chỉ thấy “lấy 2 bao” → “lấy 1 bao”, không thấy cách sửa.
- [ ] 14,59–20,27s, nhịp 4: **nghe “Cụ Bá” và “anh Tuần”** (ASR: “U3”, “Tuấn”); “sổ chỉ ghi thêm, đặt ở điếm canh”, “Người vào kho không chạm tới sổ.”
- [ ] 20,70–27,18s, nhịp 5: “mã tóm tắt” (ASR: “ma”), “Sửa trang cũ là mã lệch”, “ai cầm cả cuốn vẫn tính lại được mã mọi trang sau.”
- [ ] 27,48–34,04s, nhịp 6: “Nên mỗi tối” (ASR: “mối”), “xóm Lụa giữ”, “thêm người, thêm việc, và phải có người thật sự so.”
- [ ] 34,34–38,66s, nhịp 7: đúng một tiếng mõ (mẫu log drum) mở nhịp, rồi “audit log: ghi ai làm gì, lúc nào, kết quả ra sao.” (ASR có lúc nhận “vi làm gì”.)
- [ ] 38,96–43,44s, nhịp 8: “Log” ba lần (ASR: “Lóc”), “chỉ ghi thêm”, “hệ thống khác”, “tách nhiệm vụ”.
- [ ] 43,91–50,31s, nhịp 9: **nghe “Mỗi mục”** (ASR: “gối”, “mà”), “hash”, “hash chain”, “sửa mục cũ là lệch mã.”
- [ ] 50,31–52,14s: khoảng nghỉ chủ ý để đọc chữ trên hình. QA đo im khoảng 50,2–51,35s; phụ đề tắt, chữ lớn còn. **Người nghe quyết định có hẫng không.**
- [ ] 52,14–58,54s, nhịp 10: **quan trọng nhất tập.** “Hash không có khoá” (ASR: “Hatch”), “log” (ASR: “lóc”), “như mã mới nhất”, và **“Mốc chỉ che các mục ghi trước lần gửi”** (cụm này bắt đầu ~56,98s; ASR nhận “tre cấp một”). Đây là điều kiện ⚠ của mốc ngoài; nếu không nghe rõ “che các mục ghi trước lần gửi” thì thu lại nhịp 10.
- [ ] 59,41–62,05s, nhịp 11: “Cách này phát hiện việc sửa, không ngăn được việc sửa.”
- [ ] 62,35–68,91s, nhịp 12: “Khác với làng ở chỗ” (ASR: “Các”), “tính lại mã cả cuốn, làng mất cả đêm”, “Máy làm xong rất nhanh”, “tự kiểm vẫn đúng”. Nhãn nhỏ “tự kiểm = soi lại chuỗi mã trong sổ”.
- [ ] 69,21–71,29s, nhịp 13: “Sổ ghi việc của ai thì người đó không được giữ.” Sau câu có khoảng nghỉ ~71,2–72,6s (cũng cần người nghe quyết định).
- [ ] 72,66–76,82s, nhịp 14: **nghe “luỹ tre”** (ASR: “lưới che”; beam nhỏ hơn có lúc nhận sai), “kho chỉ hỏi tên: trong luỹ là người nhà.”
- [ ] 77,42–79,74s, nhịp 15 (outro): nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai dòng disclaimer hiện đủ. Phim kết ở 80,25s.

Minor còn mở của qa.md lần 2 cần xem bằng mắt, không bắt buộc sửa:

- m2: bóng mờ của tranh mặt trước xuyên qua nền mặt sau (rõ nhất quanh ô “ĐÚNG” và các hộp ở ~53–60s, ~66s); chữ vẫn đọc được.
- m4: hai khoảng im 50,2–51,35s và 71,2–72,6s (ở trên).
- m5: ký hiệu “≠” đậm, gạch xiên dài ở ~53s và ~60s; đọc được, không tofu.
- m6: cue 15 “và phải có người thật sự so.” đổi lúc 32,54s trong khi tiếng “và” thật tới ~32,75s (sớm ~0,2s); cue 21 “từ mã mục…” 46,19s muộn ~0,19s so với tiếng.
- m7: hai dải hoa văn tạm mất ~0,1s quanh 13,0–13,1s (chuyển cảnh sau nhịp 3); chỉ ghi nhận.

Nếu nghe thấy thiếu hoặc sai chữ, thuật ngữ không rõ, tạo lại beat tương ứng, chạy lại `build.sh` (extend-pauses → align → prepare), render và QA lại hash mới. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **50/60**, mùa 2, chương III (bảo mật, chỉ ở mức khái niệm và phòng thủ); “Sổ ra vào bị sửa”. Khái niệm: audit log; append-only; bản ở hệ thống khác; tách nhiệm vụ (separation of duties); hash và hash chain; mốc tin cậy ngoài tay người giữ log; **tamper-evident ≠ tamper-proof**.
- File: `exports/2026-050-ds50-so-ra-vao-bi-sua.vi.all.mp4`, MD5 `37ef44413b43f0e911c638e2fc17cf54`. Theo qa.md lần 2 (tự đo): H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04`, chưa xác nhận trên từng app), AAC LC 48 kHz stereo; video **80,250s**; **−14,0 LUFS**, LRA 2,7 LU, true peak **−1,4 dBTP**. Số đo này thuộc đúng hash trên.
- SRT: `captions/ds50.vi.srt`, 34 cue (cue 34 là câu outro), chữ gốc từ script, khớp 984/984 ký tự với `text` trong `vo.json` theo qa.md. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo (Apache-2.0 theo `assets/LICENSES.md`); licence được chủ series xác nhận ngày 2026-10-26 trong publish-notes. Tiếng mõ nhịp 7 là **mẫu log drum của VSCO Community Edition (CC0)**, không phải bản thu mõ Việt Nam; đã ghi trong `assets/LICENSES.md`. Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: có `exports/poster.jpg`; lượt này chưa mở xem và chưa ghi thời điểm khung trích. Con người chọn bìa và xem crop từng nền tảng (cụm hình chính nằm trong x 184–894 theo qa.md; vẫn phải xem preview app thật).
- Mã hash trên hình (`33e264a2 → a2aab424 → a9fbc78c → c351df0e`, `f16b2c71`) là **mã rút gọn, minh hoạ** từ demo `research/code/hash_chain_demo.py`; fact-check đã chạy lại và `diff` với `output.txt` giống hệt. Không phải log thật; ô log không hiện tên người.
- Nhãn AI theo hướng dẫn nội bộ hiện hành (`series/dinh-sinh/publish-notes.md`): Facebook Reels **bật** khai báo AI; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách và giao diện nền tảng chưa được xác minh mới ở lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S5) và cả hai dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube/comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Storyboard nháp dùng `#DinhSinh #AuditLog #HashChain #BaoMat`; đã đổi theo quy ước.)
- Không thêm số liệu thống kê, benchmark, con số tốc độ hay tên sản phẩm/công ty lên caption. “Máy làm xong rất nhanh” chỉ là so sánh định tính. Không nhắc blockchain, SIEM, RFC 9162/“witness”, tên dịch vụ log cụ thể. Không viết cách sửa sổ hay cách tính lại mã.

### Nguồn

ID/URL theo `research/sources.md` của tập 50, chép nguyên văn. **Chưa kiểm lại link trong lượt chuẩn bị này** (agent không dùng công cụ web). Fact-check 2026-11-10 đã tự mở lại S1, S4, S5, S6, S9; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | NIST SP 800-92 (2006, Final) — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf | §2.3.2 log cần được bảo vệ khỏi sửa/xoá; §5.1.3 người dùng chỉ nên có quyền ghi thêm |
| S4 | A | NIST SP 800-53 Rev. 5 (catalog OSCAL chính thức; trang CSRC) — https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final ; https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json | AU-3 nội dung bản ghi; AU-9(1) phương tiện ghi một lần; AU-9(2) lưu ở hệ thống khác; AU-9(4) và AC-5 người bị audit/tách nhiệm vụ |
| S5 | A | Schneier & Kelsey, “Secure Audit Logs to Support Computer Forensics” (TISSEC 1999) — https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf | §1 hệ thống này phát hiện sau sự việc, không ngăn mọi thao túng; §3 hash chain |
| S6 | A | Crosby & Wallach, “Efficient Data Structures for Tamper-Evident Logging” (USENIX Security 2009) — https://www.usenix.org/legacy/event/sec09/tech/full_papers/crosby.pdf | §1 phát hiện sửa cần có người kiểm tra; §2 và §2.2 mốc ngoài, người kiểm |
| S9 | A | NIST FIPS 180-4, Secure Hash Standard — https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf | Hàm băm: đổi dữ liệu thì mã khác; muốn thành kiểm chứng phải dùng cùng chữ ký số hoặc MAC |
| E1 | A (tự chạy) | `research/code/hash_chain_demo.py` + `output.txt` | Kịch bản 0–3: lệch khi sửa, tính lại cả chuỗi thì tự kiểm vẫn ĐÚNG, so mã người ngoài giữ thì LỘ, mục ghi sau lần gửi không được che |

### Bám fact-check

- Tập kể: sổ chỉ ghi thêm, ở nơi người vào kho không chạm tới; mỗi mục mang mã tóm tắt (hash) tính từ mã mục trước và nội dung mục này; sửa mục cũ là lệch mã (hash chain). Hash **không có khoá**: ai cầm cả chuỗi vẫn tính lại được mã mọi mục sau, và khi đó tự kiểm vẫn ĐÚNG. Vì vậy cần mốc ngoài tay người giữ log (ví dụ mã mới nhất do người ngoài giữ) **và** có người thật sự so; giá là thêm người, thêm việc.
- **Mốc ngoài chỉ che các mục ghi trước lần gửi gần nhất.** Mục ghi sau lần gửi chưa được che (E1 kịch bản 3; S5 §1). Không viết “mốc ngoài che cả sổ”.
- **Tamper-evident ≠ tamper-proof.** Cách này phát hiện việc sửa, không ngăn được việc sửa. Muốn ngăn ghi đè/xoá cần phương tiện ghi một lần (S4 AU-9(1); S5 §1); kể cả vậy S5 §1 nói không biện pháp nào bảo vệ các mục ghi sau khi kẻ gian đã chiếm máy ghi log. Không viết “log không thể bị sửa”, “bất biến”, “chống giả mạo tuyệt đối”, hay “hash chain chặn được kẻ gian”.
- “Tự kiểm” = soi lại chuỗi mã trong sổ. Tự kiểm ĐÚNG không chứng minh chưa ai sửa (sổ có thể đã được tính lại); chỉ so với mốc ngoài mới bắt được. “Rất nhanh” là định tính, không có con số.
- Khẳng định kỹ thuật FACT chỉ ở nhịp 7–12 (audit log theo S4 AU-3; append-only theo S1 §5.1.3; bản ở hệ thống khác theo S4 AU-9(2); tách nhiệm vụ theo S4 AU-9(4), AC-5; hash chain theo S5 §3 và S9; mốc ngoài theo S6 §1, §2, §2.2). Không nói Schneier & Kelsey “phát minh” hash chain (bài dẫn nguồn trước đó); video không nhắc tên họ.
- Câu chuyện kho, người lạ, điếm canh, xóm Lụa, “làm cả đêm” và teaser luỹ tre là ASSUMPTION/hư cấu. Xóm Lụa chỉ giữ một mảnh giấy mã, không giữ cả sổ và không bị vẽ thành xóm xấu; không quy lỗi cho anh Tuần. Câu kết “Sổ ghi việc của ai thì người đó không được giữ.” là OPINION của series (căn cứ S4 AU-9(4), AC-5); “không được giữ” hiểu là không được *quản* sổ, người bị ghi vẫn được ghi thêm. Trong caption mở bằng “Theo mình”.
- An toàn nội dung: chỉ phòng thủ; không dạy cách sửa sổ, tính lại mã, hay vào hệ thống thật. Không PII, không tên công ty.

## TikTok

Caption vi:

```text
Kho thiếu một bao gạo mà sổ ra vào trang nào cũng sạch: người lạ đã sửa trang của mình. Làng đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, mỗi trang mang mã tóm tắt của trang trước. Sửa trang cũ là lệch mã. Nhưng ai cầm cả cuốn vẫn tính lại được, nên cần mốc ở xóm Lụa và phải có người so.

Trong hệ thống đây là audit log và hash chain. Cách này phát hiện việc sửa, không ngăn được việc sửa.

Theo mình: Sổ ghi việc của ai thì người đó không được giữ.

Nguồn hạng A: Schneier & Kelsey, Secure Audit Logs
https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #auditlog #hashchain #baomat
```

Bật nhãn AI-generated. Mã hash trên hình là minh hoạ. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Sổ ra vào bị sửa: audit log phát hiện việc sửa thế nào? (Đình Sinh #50)**

Biến thể: **Audit log: phát hiện việc sửa, không ngăn được việc sửa (Đình Sinh #50)**

Hai tiêu đề đều dưới 100 ký tự.

Mô tả vi:

```text
Kho thiếu một bao gạo, nhưng sổ ra vào trang nào cũng sạch. Một người lạ lấy hai bao rồi sửa trang sổ trong kho thành một bao; chẳng ai biết trang nào bị sửa. Cụ Bá đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, người vào kho không cầm sổ, và mỗi trang mới mang mã tóm tắt của trang trước.

Trong hệ thống, đây là audit log: ghi ai làm gì, lúc nào, kết quả ra sao. Để đáng tin, log chỉ ghi thêm (append-only), có bản ở hệ thống khác, và người bị ghi không quản log của chính mình (tách nhiệm vụ, separation of duties).

Mỗi mục mang một mã tóm tắt (hash) tính từ mã mục trước và nội dung mục này; đó là hash chain. Sửa mục cũ thì lệch mã. Nhưng hash không có khoá, nên ai cầm cả chuỗi vẫn có thể tính lại mã cho khớp. Vì vậy cần một mốc nằm ngoài tay người giữ log, như mã mới nhất do người ngoài giữ, và phải có người thật sự so. Giá: thêm người, thêm việc. Mốc chỉ che các mục ghi trước lần gửi.

Cách này phát hiện việc sửa (tamper-evident), không ngăn được việc sửa (tamper-proof). Muốn ngăn sửa thì cần phương tiện ghi một lần. Khác với làng: tính lại mã cả cuốn bằng tay mất cả đêm, còn máy làm xong rất nhanh, nên tự kiểm (soi lại chuỗi mã trong sổ) vẫn đúng; chỉ mốc ngoài mới bắt được.

Theo mình, sổ ghi việc của ai thì người đó không được giữ, tức là không được quản sổ của chính việc mình làm.

Nguồn:
S5 — Schneier & Kelsey, Secure Audit Logs to Support Computer Forensics: https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf
S6 — Crosby & Wallach, Tamper-Evident Logging (USENIX Security 2009): https://www.usenix.org/legacy/event/sec09/tech/full_papers/crosby.pdf
S4 — NIST SP 800-53 Rev. 5 (AU-9, AC-5): https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
S1 — NIST SP 800-92: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
S9 — FIPS 180-4: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf

Chuyện làng Đình Sinh, tập 50/60, mùa 2. Chuyện kho, người lạ và xóm Lụa là minh hoạ hư cấu; mã trên hình là mã rút gọn, minh hoạ, không phải log thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #auditlog #hashchain #baomat #Shorts
```

Upload SRT `ds50.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Giữ dòng TTS trong mô tả, khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Kho thiếu một bao gạo mà sổ ra vào trang nào cũng sạch: người lạ đã sửa trang của mình. Làng đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, người vào kho không cầm sổ, mỗi trang mang mã tóm tắt của trang trước.

Trong hệ thống, đó là audit log với hash chain: sửa mục cũ thì lệch mã. Nhưng hash không có khoá, người cầm cả chuỗi vẫn tính lại được, nên cần mốc ngoài tay người giữ log và phải có người thật sự so. Mốc chỉ che các mục ghi trước lần gửi. Cách này phát hiện việc sửa, không ngăn được việc sửa.

Theo mình: Sổ ghi việc của ai thì người đó không được giữ.

Nguồn hạng A: Schneier & Kelsey, Secure Audit Logs
https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf
Đọc thêm: NIST SP 800-53 Rev. 5 (AU-9, AC-5)
https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #auditlog #hashchain #baomat
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Sổ có hash chain rồi thì người giữ sổ còn sửa được không?**

Nội dung ghim:

> Vẫn sửa được; hash chain không ngăn việc sửa mà làm lộ dấu sửa. Sửa mục cũ thì mã lệch (S5 §3), nhưng hash không có khoá, nên ai cầm cả chuỗi có thể tính lại mã và khi đó tự kiểm vẫn đúng (S9). Muốn bắt được cần một mốc ngoài tay người giữ log, như mã mới nhất do người ngoài giữ, và phải có người thật sự đem ra so (S6 §1, §2.2). Mốc chỉ che các mục ghi trước lần gửi. Muốn ngăn ghi đè hay xoá thì cần phương tiện ghi một lần (S4 AU-9(1); S5 §1). Nguồn A: S5 https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf ; S6 https://www.usenix.org/legacy/event/sec09/tech/full_papers/crosby.pdf ; S4 https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final . Chuyện kho và mã trên hình là minh hoạ.

Khi trả lời comment: giữ đúng “phát hiện, không ngăn”, và mốc chỉ che các mục trước lần gửi. Không hứa log “không thể sửa” hay “chống giả mạo tuyệt đối”. Không hướng dẫn cách sửa sổ hay tính lại mã, không chỉ cách vào hệ thống thật. Không quảng cáo hay khẳng định một sản phẩm/dịch vụ log cụ thể có hành vi nào khi chưa kiểm tài liệu của sản phẩm. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 51 — **Trong luỹ tre là người nhà?**, theo teaser nhịp 14 và `outline-s2.md` hàng 51: cổng xóm Chợ soi thẻ bài kỹ, nhưng vào trong luỹ rồi kho chỉ tra tên người ta tự xưng; mở sang zero trust (không tin chỉ vì vị trí mạng; mỗi tài nguyên đều xác thực và xét quyền). Không hứa ngày phát hành; không nói zero trust chặn hết kẻ lọt vào hay là món mua về là xong. ds51 chưa qua QA, teaser ds50 phụ thuộc hook ds51.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 `37ef44413b43f0e911c638e2fc17cf54` của MP4 với `exports/render-log.json`; xác nhận `status.yaml`: fact_check passed, qa còn pending. Chỉ nâng QA sang passed sau khi đã nghe xong và quyết định các minor; không đăng khi chưa có.
2. Nghe và xem liền toàn bộ 0,00–80,25s theo checklist ở trên. Ưu tiên: nhịp 10 (50,31–58,54s, cụm “Mốc chỉ che các mục ghi trước lần gửi” ~56,98s), nhịp 3 (7,09s, “Sổ”), nhịp 4 (14,59s, “Cụ Bá”, “anh Tuần”), nhịp 9 (43,91s, “Mỗi mục”), nhịp 14 (72,66s, “luỹ tre”); rồi nhịp 1, 2, 6, 8, 12. Thu lại beat đọc sai từ lõi rồi chạy lại `build.sh`, render và QA lại.
3. Quyết định hai khoảng im 50,31–52,14s (đo im ~50,2–51,35s) và ~71,2–72,6s có hẫng không; nhạc đàn tranh/sáo không lấn lời (chưa ai kiểm bằng tai); tiếng log drum nhịp 7 (~34,04s).
4. Xem lại các minor của qa.md lần 2: m2 bóng mờ mặt trước xuyên mặt sau (~53–60s, ~66s); m5 ký hiệu “≠” (~53s, ~60s); m6 cue 15 (32,54s so với tiếng ~32,75s) và cue 21 (46,19s); m7 mất hoa văn ~0,1s ở ~13,0s. Quyết định có sửa không.
5. Xem preview trên ba app: hook 0–3s khi tắt tiếng, safe zone, phụ đề không bị UI che, không chồng lớp phụ đề. Kiểm lại ở khung 1080×1920 tâm bố cục x=540.
6. Kiểm bản đăng sau khi nền tảng mã hoá lại 24 fps (quy ước 24 fps của repo chưa xác nhận trên cả ba app).
7. Bật nhãn AI theo từng nền tảng như phần Thông tin chung; giữ nguyên hai dòng chân mô tả và tối thiểu một link hạng A trên mỗi caption. Không cắt hết nguồn.
8. Mở lại S1, S4, S5, S6, S9 (chưa kiểm link ở lượt này); đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối (“không thể sửa”).
9. Chọn bìa (`exports/poster.jpg`, chưa xem ở lượt này) và crop; tải SRT đúng phiên bản.
10. Chọn lịch đăng; con người tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml` mục `published`. Agent không publish.
