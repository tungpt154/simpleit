# Publish — 2026-046-ds46-nam-xom-nam-cai-the

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** cho script v1.3 sau sửa chú thích nhịp 13 ngày 2026-11-09; đối chiếu báo cáo `fact-check.md`.
- Bản MP4 hiện hành: MD5 **47245db1f640445f11b54ef0531c9995**, 86,917 giây; xem `exports/render-log.json` và đo độc lập ngày 2026-11-09.
- QA trong `status.yaml` khi soạn: **pending** cho bản hiện hành; lịch sử **failed** áp dụng bản cũ MD5 `bef86fdfa775e94a34eceb233d5f6612`. Bản mới đã sửa và đang kiểm lại; kết luận cũ không tự áp dụng cho bản mới, cũng không phải bằng chứng bản mới đã đạt. Xem `qa.md` hiện hành trước đăng.
- Chưa chuyển publish-ready cho đến khi hai gate passed, các mục xem/nghe hoàn tất. File này là bộ metadata được chuẩn bị sẵn.
- Thời gian dưới lấy từ `assets/audio/vo.vi/vo.json` bản 86,11 giây, sau khi thêm khoảng nghỉ đọc overlay; cột thời gian trong script là ước lượng lịch sử.

## Điều kiện còn mở và checklist nghe tai

Nghe và xem liền toàn bộ MP4 0,00–86,917 giây. ASR không thay thế nghe xác nhận. `pronunciation.tsv` có SSO, identity provider, token ở trạng thái `ear?`.

- [ ] 0.00–2.88s, nhịp 1: “Chị Lái đánh rơi túi thẻ… phải đi báo đủ năm xóm.”
- [ ] 3.18–7.26s, nhịp 2: “Làng giờ có năm xóm. Xóm nào cũng tự cấp thẻ bài, tự giữ danh sách.”
- [ ] 7.56–13.72s, nhịp 3: “Chị Lái đi buôn, đeo năm cái thẻ. Mất túi, chị lội đi báo từng xóm. Xóm chưa được báo, ai cầm thẻ vẫn vào được.”
- [ ] 14.02–18.90s, nhịp 4: “Cụ Bá chốt cho các xóm cùng tin một nơi cấp thẻ ở đình, mỗi xóm giữ sẵn mẫu dấu của đình.”
- [ ] 20.07–25.51s, nhịp 5: “Chị Lái chỉ trình thẻ ở đình. Vào xóm nào, đình viết một tờ mới có dấu, ghi tên xóm ấy, hạn ngắn.”
- [ ] 25.81–30.69s, nhịp 6: “Xóm kiểm dấu, tên xóm, hạn, tờ chưa dùng lần nào. Chị vào được gian nào, xóm tự quyết.”
- [ ] 30.99–36.27s, nhịp 7: “Mất thẻ, chị chỉ báo đình, từ lần sau không ai xin được tờ mang tên chị. Giá: cả năm xóm dựa vào đình.”
- [ ] 36.74–43.70s, nhịp 8: “Trong hệ thống, đây là SSO, đăng nhập một lần, thường nhờ liên kết danh tính. Nơi cấp thẻ là identity provider.”
- [ ] 44.00–47.76s, nhịp 9: “Nó xác thực bạn, rồi gửi cho từng ứng dụng một token riêng, có chữ ký.”
- [ ] 49.75–55.91s, nhịp 10: “Ứng dụng kiểm chữ ký bằng khoá nhận trước, kiểm ai cấp, cấp cho ai, còn hạn không. Chỉ kiểm chữ ký thì chưa đủ.”
- [ ] 56.21–60.85s, nhịp 11: “Bạn là ai, identity provider xác thực. Bạn được làm gì, ứng dụng tự quyết.”
- [ ] 61.15–65.71s, nhịp 12: “Giá: identity provider bị kẻ gian chiếm thì hại có thể lan sang các ứng dụng tin nó.”
- [ ] 66.01–73.45s, nhịp 13: “Khác với làng ở chỗ: vào rồi, ứng dụng giữ phiên riêng, thường lâu hơn hạn token. Khoá ở identity provider chưa chắc cắt ngay người đang dùng.”
- [ ] 74.16–77.12s, nhịp 14: “Một nơi biết bạn là ai. Mỗi xóm vẫn tự quyết bạn được vào đâu.”
- [ ] 78.71–83.19s, nhịp 15: “Nhưng rồi… người thì có nơi cấp thẻ, còn các phường mở kho vẫn dùng mã khắc trên cột đình.”
- [ ] 83.79–86.11s, nhịp 16: “Follow kênh và ấn thích để không bỏ lỡ video mới!”

Nghe kỹ nhịp 3 (chị Lái), 4 (Cụ Bá chốt), 7 (Mất thẻ), 9 (xác thực, token), 10 (ai cấp), 12 (Giá, tin nó), 13 (Khác với làng, token), 14 (Một nơi), 15 (cột đình): ASR từng nhận nhầm các đoạn này. Đó là điểm cần nghe, chưa phải kết luận TTS sai. Kiểm cả nhạc không lấn lời, khoảng nghỉ đọc chữ và phụ đề theo âm thanh. Khi đổi take phải đồng bộ VO JSON, SRT, burn-in, render và QA lại.

## Thông tin chung

- Tập **46/60**, mùa 2, chương III; “Năm xóm, năm cái thẻ”. Khái niệm: SSO, liên kết danh tính, identity provider, kiểm assertion/token và phân biệt xác thực với phân quyền.
- MP4: `exports/2026-046-ds46-nam-xom-nam-cai-the.vi.all.mp4`, 1080×1920, H.264/AAC, 24 fps theo ngoại lệ Lemo, 86,917 giây. Build bản hiện hành đo −14,0 LUFS, peak −1,7 dBFS; xem kết quả QA độc lập trước đăng.
- Phụ đề: `captions/ds46.vi.srt`, 35 cue theo bộ tạo hiện hành; đã có phụ đề cháy. Mốc cue đã căn bằng nhận dạng âm thanh thực từng nhịp (`video/words.json`); cần nghe/xem xác nhận. SRT SHA-256 khi render: `d6f8128573ef47f6b0ff8cc6b14852fb72e4c12f6df1cdafa9218284fa063b6e`.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo; tổng 86,11 giây gồm khoảng nghỉ. Giấy phép và nguồn ở `CREDITS.md`/`assets/LICENSES.md`; quyền sử dụng TTS được chủ series xác nhận ngày 2026-10-26 trong publish-notes.
- Bìa gợi ý: `exports/poster.jpg`, trích hook tại 1,50s của bản MD5 `47245db1f640445f11b54ef0531c9995`; đã xem toàn khung 1080×1920, cần con người chọn và kiểm crop nền tảng trước đăng.
- Theo hướng dẫn nội bộ: TikTok bật AI-generated; Facebook Reels bật khai báo AI; YouTube giữ ghi chú TTS và trả lời trung thực câu hỏi trong Studio. Chính sách/giao diện nền tảng chưa được xác minh mới ở lượt chuẩn bị này, người đăng kiểm lại.
- Lịch do con người chọn theo giờ Việt Nam. Không hứa ngày ra tập tiếp theo.
- Chân mô tả bắt buộc:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Khi thiếu chỗ: rút diễn giải, bớt nguồn phụ; giữ ít nhất một link hạng A và cả hai dòng chân mô tả. Hashtag 5–6 thẻ, không dấu, chữ thường; riêng #Shorts viết hoa.
- Năm xóm/năm thẻ là chi tiết truyện minh hoạ. Không suy ra số ứng dụng, thời hạn token hay hiệu quả bảo mật định lượng.

### Nguồn

URL giữ nguyên theo `research/sources.md`; chưa mở kiểm lại các link trong lượt chuẩn bị metadata này. Nguồn đã được kiểm ở research/fact-check; người đăng mở lại trước khi dán.

| ID | Hạng | Tên / URL | Phạm vi hỗ trợ |
|---|---|---|---|
| S1 | A | OpenID Connect Core 1.0, errata set 2 — https://openid.net/specs/openid-connect-core-1_0.html | ID Token, issuer, audience, thời hạn, chữ ký và nonce |
| S2 | A | NIST SP 800-63C-4 — https://pages.nist.gov/800-63-4/sp800-63c.html | Federation, SSO, tin cậy IdP/RP, kiểm assertion, phiên riêng và tín hiệu kết thúc tài khoản |
| S5 | A | OASIS SAML 2.0 Profiles — https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf | Web Browser SSO, assertion, audience và kiểm chữ ký |
| S7 | A | SAML 2.0 Errata 05 — https://docs.oasis-open.org/security/saml/v2.0/sstc-saml-approved-errata-2.0.pdf | Yêu cầu bảo vệ assertion bằng chữ ký trong profile |

### Bám fact-check

- Các ứng dụng thoả thuận trước cùng tin IdP; ứng dụng kiểm nhiều điều kiện, chỉ chữ ký là chưa đủ. Khoá kiểm lấy qua quan hệ tin cậy, không tin khoá bất kỳ đi kèm token.
- IdP xác thực; quyền được làm gì vẫn do ứng dụng quyết, dù IdP có thể cung cấp thuộc tính.
- IdP bị chiếm **có thể** gây hại các ứng dụng tin nó; không viết mọi ứng dụng đều sập hoặc mọi thứ được bảo vệ tuyệt đối.
- Phiên ứng dụng thường dài hơn assertion/token. Khoá tài khoản ở IdP chưa chắc cắt ngay phiên đang có; tín hiệu cần được ứng dụng xử lý phù hợp. Không hứa đăng xuất/thu hồi toàn cục tức thì.
- Không đồng nhất OAuth uỷ quyền với SSO. Tập này dùng OIDC/SAML làm ví dụ giao thức, không hướng dẫn triển khai hay quảng cáo sản phẩm.
- Chuyện làng là ASSUMPTION hư cấu. Câu kết là OPINION của series; khi dùng trong caption mở bằng “Theo mình”. Không thêm sự cố hoặc số liệu thật ngoài video.

## TikTok

```text
Chị Lái đi buôn qua năm xóm, mỗi nơi một thẻ. Mất túi thẻ, chị phải đi báo từng xóm. Nếu các xóm cùng tin một nơi xác thực thì sao?

SSO thường nhờ liên kết danh tính: IdP xác thực bạn, ứng dụng kiểm thông tin được cấp rồi tự quyết quyền. Chỉ kiểm chữ ký là chưa đủ; khoá ở IdP cũng chưa chắc cắt ngay phiên đang dùng.

Theo mình: Một nơi biết bạn là ai. Mỗi xóm vẫn tự quyết bạn được vào đâu.

Nguồn: NIST SP 800-63C-4
https://pages.nist.gov/800-63-4/sp800-63c.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #sso #baomat #hethong #laptrinh
```

Bật AI-generated theo hướng dẫn nội bộ; xem crop hook và chữ trước đăng. Bản EN tạm dừng.

## YouTube Shorts

Tiêu đề chính: **Năm xóm, năm cái thẻ: SSO hoạt động thế nào? (Đình Sinh #46)**

Biến thể: **Một nơi xác thực, mỗi ứng dụng tự quyết quyền (Đình Sinh #46)**

Hai tiêu đề đều dưới 100 ký tự.

```text
Chị Lái đi buôn qua năm xóm, mỗi nơi một thẻ. Mất túi thẻ, chị phải đi báo từng xóm. Nếu các xóm cùng tin một nơi xác thực thì sao?

SSO thường nhờ liên kết danh tính: IdP xác thực bạn, ứng dụng kiểm thông tin được cấp rồi tự quyết quyền. Chỉ kiểm chữ ký là chưa đủ; khoá ở IdP cũng chưa chắc cắt ngay phiên đang dùng.

Theo mình: Một nơi biết bạn là ai. Mỗi xóm vẫn tự quyết bạn được vào đâu.

Nguồn: NIST SP 800-63C-4
https://pages.nist.gov/800-63-4/sp800-63c.html
OpenID Connect Core 1.0
https://openid.net/specs/openid-connect-core-1_0.html
SAML 2.0 Profiles
https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #sso #baomat #hethong #laptrinh #Shorts
```

Tải SRT bản hiện hành, xem tránh phụ đề kép khi bật CC; giữ ghi chú TTS và trả lời trung thực các câu hỏi khai báo AI trong Studio. Bản EN tạm dừng.

## Facebook Reels

```text
Chị Lái đi buôn qua năm xóm, mỗi nơi một thẻ. Mất túi thẻ, chị phải đi báo từng xóm. Nếu các xóm cùng tin một nơi xác thực thì sao?

SSO thường nhờ liên kết danh tính: IdP xác thực bạn, ứng dụng kiểm thông tin được cấp rồi tự quyết quyền. Chỉ kiểm chữ ký là chưa đủ; khoá ở IdP cũng chưa chắc cắt ngay phiên đang dùng.

Theo mình: Một nơi biết bạn là ai. Mỗi xóm vẫn tự quyết bạn được vào đâu.

Nguồn: NIST SP 800-63C-4
https://pages.nist.gov/800-63-4/sp800-63c.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #sso #baomat #hethong #laptrinh
```

Bật công cụ khai báo AI theo hướng dẫn nội bộ; giữ hai dòng chân mô tả khi rút caption. Bản EN tạm dừng.

## Câu hỏi ghim và nội dung ghim

**Câu hỏi:** Khoá tài khoản ở nơi đăng nhập chung có làm mọi ứng dụng đăng xuất ngay không?

**Nội dung ghim:** Chưa chắc. Theo NIST SP 800-63C-4 §4.7–4.8, ứng dụng quản lý phiên riêng; IdP kết thúc phiên không nhất thiết kết thúc phiên ở ứng dụng. Có thể có tín hiệu và cơ chế xử lý để chấm dứt phiên/tài khoản, tuỳ thoả thuận và triển khai. Chỉ kiểm chữ ký token cũng chưa đủ: còn phải kiểm nơi cấp, bên nhận, thời gian và các điều kiện giao thức. Nguồn: https://pages.nist.gov/800-63-4/sp800-63c.html và https://openid.net/specs/openid-connect-core-1_0.html (S1).

Khi trả lời comment, giữ giới hạn này, không hứa thu hồi tức thì, không coi token hợp lệ đồng nghĩa được mọi quyền. Không đưa hướng dẫn tấn công hoặc khẳng định một sản phẩm cụ thể có hành vi nào khi chưa kiểm tài liệu của sản phẩm.

## Gợi ý tập tiếp theo

Tập 47: **Chìa khoá treo ở cột đình** — người có nơi cấp thẻ, nhưng các phường mở kho vẫn dùng mã khắc trên cột đình; câu chuyện về quản lý bí mật và chìa khoá dịch vụ. Teaser theo script/outline hiện hành, không hứa lịch phát hành, không gợi ý áp quy tắc đổi chìa dịch vụ cho mật khẩu người dùng.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 bản MP4 nêu trên và hai gate hiện hành; hoàn tất QA bản mới, không dùng kết quả của hash cũ.
2. Nghe và xem toàn bộ 0–86,917 giây; đánh dấu checklist, đặc biệt SSO (36,74s), token (44,00s và 66,01s), identity provider (36,74s, 56,21s, 61,15s, 66,01s). Xử lý mọi lời đọc sai trước khi đăng.
3. Kiểm lại các lỗi lịch sử trên timeline mới: thẻ che mặt ở nhịp 5 (20,07–25,51s), IdP bị vệt đen che ở nhịp 12 (61,15–65,71s), overlay kỹ thuật nhịp 8–13 và ngắt cụm phụ đề ở nhịp 9/13. Xem kết quả QA bản mới để xác định đã đóng lỗi nào.
4. Preview trên từng app; chữ và phụ đề không bị UI che, không chồng nhau, đủ thời gian đọc, tâm bố cục x=540. Kiểm phụ đề cháy khớp SRT và âm thanh, không bật phụ đề tự động chồng thêm ngoài ý muốn.
5. Mở các nguồn A trong caption, kiểm URL; giữ nguồn và hai dòng chân mô tả khi chỉnh caption. Không thêm số liệu hoặc hứa bảo mật tuyệt đối.
6. Kiểm khai báo AI theo giao diện/chính sách hiện hành, chọn bìa/crop và tải SRT đúng phiên bản; bản tiếng Anh vẫn tạm dừng.
7. Con người chọn lịch và tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml: published`.


Cập nhật bản thu: B13 đã thu lại seed3 theo phản hồi cách đọc token; chờ nghe xác nhận bản mới. Timeline chính xác theo assets/audio/vo.vi/vo.json.
