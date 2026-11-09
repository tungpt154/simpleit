# Publish — 2026-048-ds48-mat-so-la-lo-ca-lang

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** cho script v1.3 sau kiểm lại độc lập ngày 2026-11-09 (concept xóm; 0 blocker/major; F5–F6 minor); đối chiếu báo cáo `fact-check.md` mục «Kiểm lại độc lập v1.3 — 2026-11-09».
- Bản MP4 hiện hành: MD5 **0bfc19ecf4d0e1cdf98f170aaca5bd22**, 79,500 giây; xem `exports/render-log.json` (`rendered_at` 2026-11-09T10:15:21Z).
- QA trong `status.yaml` khi soạn: **pending**. Không có `qa.md` của bản hiện hành. Không dùng kết luận QA của tập khác làm bằng chứng bản này đã đạt.
- Chưa chuyển publish-ready cho đến khi hai gate passed, các mục xem/nghe hoàn tất. File này là bộ metadata được chuẩn bị sẵn.
- Thời gian dưới lấy từ `assets/audio/vo.vi/vo.json` bản 79,00 giây, sau khi thêm khoảng nghỉ đọc overlay; cột thời gian trong script là ước lượng lịch sử.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–79,500 giây. ASR không thay thế nghe xác nhận. `pronunciation.tsv` có **encryption at rest**, **TLS**, **key management**, **media loss / theft** ở trạng thái `ear?`; **database** và **backup** ghi `ok` nhưng vẫn phải nghe trên bản thu này.

- [ ] 0.00–4.00s, nhịp 1: “Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ.”
- [ ] 4.30–7.58s, nhịp 2: “Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên.”
- [ ] 8.78–13.42s, nhịp 3: “Một đêm, bản sao sổ nợ biến khỏi kho làng bên. Ai cầm được cũng đọc được nợ từng nhà.”
- [ ] 13.72–16.76s, nhịp 4: “Khoá cửa kho lúc này chẳng giúp gì: sổ đã ra khỏi kho.”
- [ ] 17.06–25.22s, nhịp 5: “Cụ Bá lập lệ: mọi sổ, kể cả bản sao, viết bằng mật mã. Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ. Chìa cũng có bản sao, cất nơi thứ ba.”
- [ ] 26.72–30.56s, nhịp 6: “Cái giá: thêm thứ phải canh. Mất mọi bản chìa thì sổ thành giấy lộn.”
- [ ] 30.86–36.14s, nhịp 7: “Trong hệ thống, đây là encryption at rest: mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền.”
- [ ] 37.24–43.64s, nhịp 8: “Mã hoá đúng cách, mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được. Bản sao lưu phải mã hoá không kém bản chính.”
- [ ] 43.94–51.22s, nhịp 9: “Lộ khoá thì mã hoá chắc mấy cũng vô ích. Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá mở được nó.”
- [ ] 52.42–57.70s, nhịp 10: “Cái giá: mất mọi bản khoá là không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu.”
- [ ] 58.80–61.76s, nhịp 11: “Nó chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc.”
- [ ] 62.06–67.82s, nhịp 12: “Khác với làng ở chỗ: máy tự giải mã mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy cũng có thể đọc.”
- [ ] 68.12–71.16s, nhịp 13: “Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.”
- [ ] 72.56–76.08s, nhịp 14: “Nhưng rồi… lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt.”
- [ ] 76.68–79.00s, nhịp 15: “Follow kênh và ấn thích để không bỏ lỡ video mới!”

Nghe kỹ nhịp 1 (khoá, chìa), 5 (Cụ Bá, chìa giải sổ, hòm giữ chìa), 7 (**encryption at rest**; ASR từng nghe “address”), 8 (ổ đĩa, bản sao lưu), 9 (Lộ khoá, khoá mở được nó), 10 (Cái giá, mọi bản khoá), 12 (Khác với làng), 14 (tráo, dao): ASR từng nhận nhầm các đoạn này. Đó là điểm cần nghe, chưa phải kết luận TTS sai. Kiểm cả nhạc không lấn lời, khoảng nghỉ đọc chữ và phụ đề theo âm thanh. Khi đổi take phải đồng bộ VO JSON, SRT, burn-in, render và QA lại.

## Thông tin chung

- Tập **48/60**, mùa 2, chương III; “Mất sổ là lộ cả làng”. Khái niệm: encryption at rest, mã hoá lúc nằm yên (không phải lúc đang truyền / TLS), key management, mã hoá bản sao lưu, cái giá mất mọi bản khoá, giới hạn không che người hay chương trình đã có quyền đọc.
- MP4: `exports/2026-048-ds48-mat-so-la-lo-ca-lang.vi.all.mp4`, 1080×1920, H.264/AAC, 24 fps theo ngoại lệ Lemo, 79,500 giây. Bản hiện hành đo −14,0 LUFS, true peak −1,7 dBFS ngày 2026-11-09; xem kết quả QA độc lập trước đăng.
- Phụ đề: `captions/ds48.vi.srt`, 33 cue theo bộ tạo hiện hành; đã có phụ đề cháy. Mốc cue đã căn bằng nhận dạng âm thanh thực từng nhịp (`video/words.json`); cần nghe/xem xác nhận. SRT SHA-256 khi soạn: `c1befd5819d2034666bae071d504b0dcf28542fd64f6195a9a9a6a9e2451835d`.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo; tổng 79,00 giây gồm khoảng nghỉ. Giấy phép và nguồn ở `CREDITS.md`/`assets/LICENSES.md`; quyền sử dụng TTS được chủ series xác nhận ngày 2026-10-26 trong publish-notes.
- Bìa gợi ý: `exports/poster.jpg`, trích hook tại 1,50s của bản MD5 `0bfc19ecf4d0e1cdf98f170aaca5bd22`; đã xuất bằng ffmpeg, cần con người xem toàn khung 1080×1920 và kiểm crop nền tảng trước đăng.
- Theo hướng dẫn nội bộ: TikTok bật AI-generated; Facebook Reels bật khai báo AI; YouTube giữ ghi chú TTS và trả lời trung thực câu hỏi trong Studio. Chính sách/giao diện nền tảng chưa được xác minh mới ở lượt chuẩn bị này, người đăng kiểm lại.
- Lịch do con người chọn theo giờ Việt Nam. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Khi thiếu chỗ: rút diễn giải, bớt nguồn phụ; giữ ít nhất một link hạng A và cả hai dòng chân mô tả. Hashtag 5–6 thẻ, không dấu, chữ thường; riêng #Shorts viết hoa.
- Kho làng bên, sổ nợ, hòm giữ chìa, nơi thứ ba là chi tiết truyện minh hoạ. Không suy ra số ổ đĩa, thời hạn khoá hay hiệu quả bảo mật định lượng.

### Nguồn

URL giữ nguyên theo `research/sources.md`; chưa mở kiểm lại các link trong lượt chuẩn bị metadata này. Nguồn đã được kiểm ở research/fact-check; người đăng mở lại trước khi dán. Không dẫn SP 800-111 cho ý mã hoá bản sao lưu (S1 loại trừ enterprise backup tapes).

| ID | Hạng | Tên / URL | Phạm vi hỗ trợ |
|---|---|---|---|
| S4 | A | NIST SP 800-53 Rev. 5 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | SC-28 thông tin at rest; SC-28(1) cơ chế mật mã; SC-28(3) chỗ cất khoá; CP-9(8) mã hoá bản sao lưu |
| S5 | A | NIST SP 800-209 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf | At-rest khi mất/trộm phương tiện; backup mã hoá không kém bản chính; tách khoá khỏi dữ liệu |
| S2 | A | NIST SP 800-57 Part 1 Rev. 5 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf | Lộ khoá thì thuật toán chắc cũng vô ích; mất khoá thì không giải được; bản sao khoá; giữ khoá lâu bằng dữ liệu |
| S1 | A | NIST SP 800-111 — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf | Phân biệt at rest với in motion; mất thiết bị đầu cuối; không dùng cho backup doanh nghiệp |

### Bám fact-check

- Encryption at rest là mã hoá lúc dữ liệu nằm yên, không phải lúc đang truyền (TLS là việc khác). Chỉ nói phòng thủ; không mô tả cách lấy hay đọc dữ liệu bị lộ.
- Mã hoá đúng cách: mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được. Không viết “mãi mãi” hay bảo vệ tuyệt đối. Bản sao lưu phải mã hoá không kém bản chính — dẫn S5/S4, **không** dẫn SP 800-111 cho vế backup.
- Khoá dữ liệu **thường** được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá **mở được** nó. Không viết khoá “không bao giờ” nằm cùng dữ liệu.
- Cái giá: mất **mọi** bản khoá thì không mở lại được; khoá phải có bản sao, giữ lâu bằng bản sao lưu. Không nói mất một bản là mất dữ liệu.
- Nó chỉ che lúc nằm yên, không che người có quyền đọc, cũng không che kẻ chiếm được chương trình đang được phép đọc. Chữ “có thể đọc” giữ đúng mức nguồn. Không viết “admin luôn đọc được”. Không vẽ/mô tả cách chiếm.
- F5 minor: nhịp 14 VO đọc “bị tráo sắt kém”; fact-check đề xuất “bị tráo **bằng** sắt kém” cho khớp ds49. **Chưa áp dụng** — không sửa script/VO ở lượt này.
- F6 minor: thuật ngữ tiếng Anh trên `pronunciation.tsv` còn `ear?`; phải nghe **encryption at rest** (và chữ trên màn: key management, TLS, media loss / theft) trước khi đăng.
- Chuyện làng là ASSUMPTION hư cấu. Câu kết là OPINION của series; khi dùng trong caption mở bằng “Theo mình”. Không thêm sự cố, công ty, sản phẩm hay số liệu thật ngoài video.

## TikTok

```text
Cửa kho khoá chắc, chìa giữ kỹ, mà bản sao sổ nợ vẫn lọt ra ngoài. Ai cầm sổ cũng đọc được nợ từng nhà.

Trong hệ thống, đây là encryption at rest: mã hoá lúc dữ liệu nằm yên. Mất ổ đĩa hay bản sao, kẻ không có khoá không đọc được; bản sao lưu cũng phải mã hoá không kém bản chính. Khoá dữ liệu thường nằm cạnh dữ liệu ở dạng đã khoá; thứ phải cất riêng là khoá mở được nó. Mất mọi bản khoá thì không mở lại được. Nó không che người hay chương trình đã có quyền đọc.

Theo mình: Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.

Nguồn: NIST SP 800-209
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #baomat #encryption #hethong #laptrinh
```

Bật AI-generated theo hướng dẫn nội bộ; xem crop hook và chữ trước đăng. Bản EN tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Mất sổ là lộ cả làng: encryption at rest (Đình Sinh #48)**

Biến thể: **Mã hoá lúc nằm yên không che người có quyền đọc (Đình Sinh #48)**

Hai tiêu đề đều dưới 100 ký tự.

```text
Cửa kho khoá chắc, chìa giữ kỹ, mà bản sao sổ nợ vẫn lọt ra ngoài. Ai cầm sổ cũng đọc được nợ từng nhà.

Trong hệ thống, đây là encryption at rest: mã hoá lúc dữ liệu nằm yên. Mất ổ đĩa hay bản sao, kẻ không có khoá không đọc được; bản sao lưu cũng phải mã hoá không kém bản chính. Khoá dữ liệu thường nằm cạnh dữ liệu ở dạng đã khoá; thứ phải cất riêng là khoá mở được nó. Mất mọi bản khoá thì không mở lại được. Nó không che người hay chương trình đã có quyền đọc.

Theo mình: Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.

Nguồn: NIST SP 800-209
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf
NIST SP 800-53 Rev. 5
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
NIST SP 800-57 Part 1 Rev. 5
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #baomat #encryption #hethong #laptrinh #Shorts
```

Tải SRT bản hiện hành, xem tránh phụ đề kép khi bật CC; giữ ghi chú TTS và trả lời trung thực các câu hỏi khai báo AI trong Studio. Bản EN tạm dừng.

## Facebook Reels

```text
Cửa kho khoá chắc, chìa giữ kỹ, mà bản sao sổ nợ vẫn lọt ra ngoài. Ai cầm sổ cũng đọc được nợ từng nhà.

Trong hệ thống, đây là encryption at rest: mã hoá lúc dữ liệu nằm yên. Mất ổ đĩa hay bản sao, kẻ không có khoá không đọc được; bản sao lưu cũng phải mã hoá không kém bản chính. Khoá dữ liệu thường nằm cạnh dữ liệu ở dạng đã khoá; thứ phải cất riêng là khoá mở được nó. Mất mọi bản khoá thì không mở lại được. Nó không che người hay chương trình đã có quyền đọc.

Theo mình: Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật.

Nguồn: NIST SP 800-209
https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #baomat #encryption #hethong #laptrinh
```

Bật công cụ khai báo AI theo hướng dẫn nội bộ; giữ hai dòng chân mô tả khi rút caption. Bản EN tạm dừng.

## Câu hỏi ghim và nội dung ghim

**Câu hỏi:** Mã hoá ổ đĩa rồi thì mất máy hay mất bản sao lưu có còn bị đọc không?

**Nội dung ghim:** Nếu mã hoá đúng cách và kẻ cầm phương tiện không có khoá, thì không đọc được — đó là việc encryption at rest chống được (NIST SP 800-209 EN-SS-R6; SP 800-53 SC-28). Bản sao lưu cũng phải mã hoá không kém bản chính (SP 800-209 DP-SS-R1(c); SP 800-53 CP-9(8)); đừng dẫn SP 800-111 cho vế backup vì tài liệu ấy loại trừ enterprise backup. Lộ khoá thì mã hoá chắc mấy cũng vô ích (SP 800-57). Khoá dữ liệu thường đã được mã hoá lần nữa và nằm cạnh dữ liệu; thứ phải cất riêng là khoá mở được nó. Mất mọi bản khoá thì không mở lại được, nên khoá phải có bản sao và giữ lâu bằng bản sao lưu. Nó không che người hay chương trình đã có quyền đọc. Nguồn: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf (S5), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (S4), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf (S2).

Khi trả lời comment, giữ giới hạn này, không hứa bảo vệ mãi mãi, không nói mất một bản khoá là mất dữ liệu, không viết admin luôn đọc được. Không đưa hướng dẫn lấy hay giải mã dữ liệu, không khẳng định một sản phẩm cụ thể có hành vi nào khi chưa kiểm tài liệu của sản phẩm.

## Gợi ý tập tiếp theo

Tập 49: **Lô sắt bị đánh tráo** — lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt; câu chuyện về chuỗi cung ứng phần mềm, chữ ký nguồn gốc và danh mục thành phần. Teaser theo script/outline hiện hành, không hứa lịch phát hành. Fact-check F5 ghi VO tập này đọc “bị tráo sắt kém” (thiếu “bằng”); chưa sửa — khi nói teaser giữ đúng lời đã thu.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 bản MP4 nêu trên và hai gate hiện hành; hoàn tất QA bản này, không đăng khi `qa` còn pending.
2. Nghe và xem toàn bộ 0–79,500 giây; đánh dấu checklist, đặc biệt **encryption at rest** (30,86s; ASR từng nghe “address”), chìa/khoá (0,00s và 17,06s), Khác với làng (62,06s), teaser “tráo” (72,56s). Xử lý mọi lời đọc sai trước khi đăng.
3. Kiểm overlay kỹ thuật nhịp 7–12 (ENCRYPTION AT REST, TLS, media loss / theft, key management, backup) đủ thời gian đọc; không có tên thuật toán, sản phẩm hay số liệu trên hình. Xem kết quả QA để xác định lỗi nào còn mở.
4. Preview trên từng app; chữ và phụ đề không bị UI che, không chồng nhau, đủ thời gian đọc, tâm bố cục x=540. Kiểm phụ đề cháy khớp SRT và âm thanh, không bật phụ đề tự động chồng thêm ngoài ý muốn.
5. Mở các nguồn A trong caption, kiểm URL; giữ nguồn và hai dòng chân mô tả khi chỉnh caption. Không dẫn SP 800-111 cho bản sao lưu. Không thêm số liệu, tên sản phẩm, hay hứa bảo mật tuyệt đối.
6. Kiểm khai báo AI theo giao diện/chính sách hiện hành, chọn bìa/crop và kiểm poster 1,50s toàn khung; tải SRT đúng phiên bản; bản tiếng Anh vẫn tạm dừng.
7. Con người chọn lịch và tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml: published`.
