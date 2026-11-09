# Publish — 2026-050-ds50-so-ra-vao-bi-sua

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** cho script v2.2 (concept xóm) ngày 2026-11-09; đối chiếu `fact-check.md`.
- Bản MP4 hiện hành: MD5 **73fae1b95cac994e5f593520a7f9a9cb**, 79,958 giây; xem `exports/render-log.json`.
- QA trong `status.yaml` khi soạn: **pending**. Chưa chuyển publish-ready cho đến khi hai gate passed, các mục xem/nghe hoàn tất. File này là bộ metadata được chuẩn bị sẵn.
- Thời gian dưới lấy từ `assets/audio/vo.vi/vo.json` bản 79,46 giây (gồm khoảng nghỉ đọc plaque); cột thời gian trong script là ước lượng lịch sử.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–79,958 giây. ASR không thay thế nghe xác nhận. `pronunciation.tsv` có `audit log`, `hash chain` ở trạng thái `ear?`.

- [ ] 0.00–3.04s, nhịp 1: “Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch.”
- [ ] 3.34–6.78s, nhịp 2: “Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào.”
- [ ] 7.08–14.28s, nhịp 3: “Sổ để ngay trong kho, ai vào cũng tự ghi, tự sửa trang mình. Một người lạ lấy hai bao, sửa thành một. Chẳng ai biết trang nào bị sửa.”
- [ ] 14.58–20.26s, nhịp 4: “Cụ Bá đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, anh Tuần ghi thay. Người vào kho không chạm tới sổ.”
- [ ] 21.16–27.64s, nhịp 5: “Mỗi trang mới ghi mã tóm tắt của trang trước. Sửa trang cũ là mã lệch. Nhưng ai cầm cả cuốn vẫn tính lại được mã mọi trang sau.”
- [ ] 28.34–34.90s, nhịp 6: “Nên mỗi tối, mã trang mới nhất gửi sang xóm Lụa giữ. Giá: thêm người, thêm việc, và phải có người thật sự so.”
- [ ] 35.20–39.52s, nhịp 7: “Trong hệ thống, đây là audit log: ghi ai làm gì, lúc nào, kết quả ra sao.”
- [ ] 39.82–44.30s, nhịp 8: “Log chỉ ghi thêm, có bản ở hệ thống khác, người bị ghi không quản log của mình: tách nhiệm vụ.”
- [ ] 45.10–51.50s, nhịp 9: “Mỗi mục mang mã tóm tắt, gọi là hash, tính từ mã mục trước và nội dung mục này. Đó là hash chain: sửa mục cũ là lệch mã.”
- [ ] 52.30–58.70s, nhịp 10: “Hash không có khoá, nên cần một mốc ngoài tay người giữ log, như mã mới nhất. Mốc chỉ che các mục ghi trước lần gửi.”
- [ ] 59.00–61.64s, nhịp 11: “Cách này phát hiện việc sửa, không ngăn được việc sửa.”
- [ ] 62.34–68.90s, nhịp 12: “Khác với làng ở chỗ: tính lại mã cả cuốn, làng mất cả đêm. Máy làm xong rất nhanh, không ai thấy, mà tự kiểm vẫn đúng.”
- [ ] 69.20–71.28s, nhịp 13: “Sổ ghi việc của ai thì người đó không được giữ.”
- [ ] 72.38–76.54s, nhịp 14: “Nhưng rồi… người lạ đã ở trong luỹ tre, kho chỉ hỏi tên: trong luỹ là người nhà.”
- [ ] 77.14–79.46s, nhịp 15: “Follow kênh và ấn thích để không bỏ lỡ video mới!”

Nghe kỹ nhịp 2 (sổ ra vào), 6 (xóm Lụa), 7 (audit log), 8–10 (log, hash, hash chain), 14 (luỹ tre): ASR từng nhận nhầm các đoạn này. Đó là điểm cần nghe, chưa phải kết luận TTS sai. Kiểm cả nhạc không lấn lời, khoảng nghỉ đọc chữ và phụ đề theo âm thanh. Khi đổi take phải đồng bộ VO JSON, SRT, burn-in, render và QA lại.

## Thông tin chung

- Tập **50/60**, mùa 2, chương III; “Sổ ra vào bị sửa”. Khái niệm: audit log, append-only, tách nhiệm vụ, hash chain, mốc ngoài, tamper-evident ≠ tamper-proof.
- MP4: `exports/2026-050-ds50-so-ra-vao-bi-sua.vi.all.mp4`, 1080×1920, H.264/AAC, 24 fps theo ngoại lệ Lemo, 79,958 giây. Build bản hiện hành đo −14,0 LUFS, peak −1,7 dBFS; xem kết quả QA độc lập trước đăng.
- Phụ đề: `captions/ds50.vi.srt`, 34 cue theo bộ tạo hiện hành; đã có phụ đề cháy. Mốc cue đã căn bằng nhận dạng âm thanh thực từng nhịp (`video/words.json`); cần nghe/xem xác nhận. SRT SHA-256 khi render: `fa400dadc3cefb28e50ee3ca5b0a40bf60a4dc8f0f110ad490152c3cbc1720cd`.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo; tổng 79,46 giây gồm khoảng nghỉ. Giấy phép và nguồn ở `CREDITS.md`/`assets/LICENSES.md`; quyền sử dụng TTS được chủ series xác nhận ngày 2026-10-26 trong publish-notes.
- Bìa gợi ý: `exports/poster.jpg`, trích hook tại 1,50s của bản MD5 `73fae1b95cac994e5f593520a7f9a9cb`; đã xem toàn khung 1080×1920, cần con người chọn và kiểm crop nền tảng trước đăng.
- Theo hướng dẫn nội bộ: TikTok bật AI-generated; Facebook Reels bật khai báo AI; YouTube giữ ghi chú TTS và trả lời trung thực câu hỏi trong Studio. Chính sách/giao diện nền tảng chưa được xác minh mới ở lượt chuẩn bị này, người đăng kiểm lại.
- Lịch do con người chọn theo giờ Việt Nam. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Khi thiếu chỗ: rút diễn giải, bớt nguồn phụ; giữ ít nhất một link hạng A và cả hai dòng chân mô tả. Hashtag 5–6 thẻ, không dấu, chữ thường; riêng #Shorts viết hoa.
- Mã 8 ký tự trên hình là minh hoạ rút gọn từ demo nội bộ, không phải số liệu hệ thống thật.

### Nguồn

URL giữ nguyên theo `research/sources.md`; chưa mở kiểm lại các link trong lượt chuẩn bị metadata này. Nguồn đã được kiểm ở research/fact-check; người đăng mở lại trước khi dán.

| ID | Hạng | Tên / URL | Phạm vi hỗ trợ |
|---|---|---|---|
| S4 | A | NIST SP 800-53 Rev.5 AU-3, AU-9, AC-5 — https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final | Nội dung bản ghi audit; bảo vệ log; tách nhiệm vụ |
| S1 | A | NIST SP 800-92 — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf | Bảo vệ log, quyền chỉ ghi thêm |
| S5 | A | Schneier & Kelsey, Secure Audit Logs, TISSEC 1999 — https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf | Hash chain; phát hiện sau sự việc, không ngăn sửa |
| S6 | A | Crosby & Wallach, USENIX Security 2009 — https://www.usenix.org/legacy/event/sec09/tech/full_papers/crosby.pdf | Tamper-evidence cần người so; mốc ngoài |
| S9 | A | FIPS 180-4 — https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf | Hash không khoá; đổi nội dung thì đổi mã |

### Bám fact-check

- Audit log ghi ai / làm gì / lúc nào / kết quả. Log chỉ ghi thêm; có bản ở hệ thống khác; người bị ghi không quản log của mình.
- Hash chain: sửa mục cũ thì lệch mã. Ai cầm cả chuỗi vẫn tính lại được; cần mốc ngoài (như mã mới nhất) và người thật sự so.
- Mốc chỉ che các mục ghi trước lần gửi. Cách này phát hiện việc sửa, không ngăn được việc sửa (tamper-evident ≠ tamper-proof).
- Máy tính lại rất nhanh nên tự kiểm vẫn đúng; chỉ mốc ngoài mới bắt được. Không có con số tốc độ.
- Chuyện làng là ASSUMPTION hư cấu. Câu kết là OPINION của series; khi dùng trong caption mở bằng “Theo mình”. Không thêm sự cố hoặc số liệu thật ngoài video. Không nhắc blockchain, SIEM, RFC 9162/"witness", CloudTrail hay systemd trên video.

## TikTok

```text
Kho thiếu một bao gạo mà sổ ra vào vẫn sạch. Người vào kho tự sửa trang mình thì làm sao biết?

Audit log chỉ ghi thêm, cất ngoài tầm tay người bị ghi, móc bằng hash. Nhưng hash không có khoá: phải gửi mã mới nhất ra ngoài và có người thật sự so. Cách này phát hiện việc sửa, không ngăn được việc sửa.

Theo mình: Sổ ghi việc của ai thì người đó không được giữ.

Nguồn: NIST SP 800-53 Rev.5
https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #auditlog #baomat #hethong #laptrinh
```

Bật AI-generated theo hướng dẫn nội bộ; xem crop hook và chữ trước đăng. Bản EN tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Sổ ra vào bị sửa: audit log chống sửa thế nào? (Đình Sinh #50)**

Biến thể: **Hash chain phát hiện sửa, không ngăn được sửa (Đình Sinh #50)**

Hai tiêu đề đều dưới 100 ký tự.

```text
Kho thiếu một bao gạo mà sổ ra vào vẫn sạch. Người vào kho tự sửa trang mình thì làm sao biết?

Audit log chỉ ghi thêm, cất ngoài tầm tay người bị ghi, móc bằng hash. Nhưng hash không có khoá: phải gửi mã mới nhất ra ngoài và có người thật sự so. Cách này phát hiện việc sửa, không ngăn được việc sửa.

Theo mình: Sổ ghi việc của ai thì người đó không được giữ.

Nguồn: NIST SP 800-53 Rev.5
https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
NIST SP 800-92
https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
FIPS 180-4
https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #auditlog #baomat #hethong #laptrinh #Shorts
```

Tải SRT bản hiện hành, xem tránh phụ đề kép khi bật CC; giữ ghi chú TTS và trả lời trung thực các câu hỏi khai báo AI trong Studio. Bản EN tạm dừng.

## Facebook Reels

```text
Kho thiếu một bao gạo mà sổ ra vào vẫn sạch. Người vào kho tự sửa trang mình thì làm sao biết?

Audit log chỉ ghi thêm, cất ngoài tầm tay người bị ghi, móc bằng hash. Nhưng hash không có khoá: phải gửi mã mới nhất ra ngoài và có người thật sự so. Cách này phát hiện việc sửa, không ngăn được việc sửa.

Theo mình: Sổ ghi việc của ai thì người đó không được giữ.

Nguồn: NIST SP 800-53 Rev.5
https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #auditlog #baomat #hethong #laptrinh
```

Bật công cụ khai báo AI theo hướng dẫn nội bộ; giữ hai dòng chân mô tả khi rút caption. Bản EN tạm dừng.

## Câu hỏi ghim và nội dung ghim

**Câu hỏi:** Hash chain có ngăn được việc sửa log không?

**Nội dung ghim:** Không. Hash chain (mỗi mục mang mã tóm tắt của mục trước) làm việc sửa lộ ra, nếu có mốc ngoài tầm tay người giữ log và có người thật sự so. Schneier & Kelsey (1999) nói rõ đây là hệ thống phát hiện sau sự việc, không phải hệ thống ngăn mọi thao tác. Hash không có khoá: ai cầm cả chuỗi vẫn tính lại được. Mốc ngoài chỉ che các mục ghi trước lần gửi mã gần nhất. Nguồn: https://www.schneier.com/wp-content/uploads/2016/02/paper-auditlogs.pdf và FIPS 180-4.

Khi trả lời comment, giữ giới hạn này, không hứa log “không sửa được”, không hướng dẫn cách sửa/xoá log, không gắn sản phẩm cụ thể.

## Gợi ý tập tiếp theo

Tập 51: **Trong luỹ tre là người nhà?** — người lạ đã ở trong luỹ, kho chỉ hỏi tên; câu chuyện về zero trust. Teaser theo script/outline hiện hành, không hứa lịch phát hành.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 bản MP4 trong `exports/render-log.json` và hai gate hiện hành; hoàn tất QA, không dùng kết quả của hash cũ.
2. Nghe và xem toàn bộ 0–79,958 giây; đánh dấu checklist, đặc biệt audit log (35,20s), hash / hash chain (45,10s), xóm Lụa (28,34s), luỹ tre (72,38s). Xử lý mọi lời đọc sai trước khi đăng.
3. Kiểm lại: ô audit log đủ chữ (35,20–39,52s), mã ≠ trên plaque nhịp 10 (52,30–58,70s), vòng đỏ nhịp 11 không vẽ ổ khoá, teaser không vẽ cách vào / thẻ của người lạ.
4. Preview trên từng app; chữ và phụ đề không bị UI che, không chồng nhau, đủ thời gian đọc, tâm bố cục x=540. Kiểm phụ đề cháy khớp SRT và âm thanh.
5. Mở các nguồn A trong caption, kiểm URL; giữ nguồn và hai dòng chân mô tả khi chỉnh caption. Không thêm số liệu hoặc hứa bảo mật tuyệt đối.
6. Kiểm khai báo AI theo giao diện/chính sách hiện hành, chọn bìa/crop và tải SRT đúng phiên bản; bản tiếng Anh vẫn tạm dừng.
7. Con người chọn lịch và tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml: published`.
