# Publish — 2026-039-ds39-hai-xom-cung-sua-mot-mon-no

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **pending** sau chỉnh sửa nhịp 2–3 theo người dùng. Vòng kiểm độc lập script v2.2 trước các sửa đổi đã passed; cần xác nhận lại phần đổi “Đình Sinh” thành “xóm Chợ” trong nhãn, phụ đề và lời đọc.
- QA: **pending**. Xem báo cáo hiện hành trong qa.md và hoàn tất lượt xem/nghe toàn bộ bản cuối trước đăng. Các phép đo máy và ASR không thay thế nghe tai.
- Không chuyển stage sang publish-ready cho tới khi hai gate passed. Nội dung này được chuẩn bị theo cấu trúc tập 38; không phải xác nhận được phép đăng.
- Script cột thời gian là ước lượng lịch sử; storyboard và vo.json ghi thời gian thật. Bản sau sửa VO nhịp 2–3 dài khoảng 81.8s; dùng mốc của bản này khi nghe.

## Điều kiện còn mở và checklist nghe tai

Nghe liền toàn bộ video 0.00–81.80s, kiểm phụ đề/nhạc và các điểm ASR chưa chắc:

- [ ] 0.00–3.60s: đủ câu “Một món nợ, hai cuốn sổ, hai con số. Và cả hai đều sai.”
- [ ] 3.90–9.42s: đủ “Làng giờ có năm xóm”, “Chị Lái nợ mười quan”; lời đọc và phụ đề dùng **xóm Chợ và xóm Chài**. Hai ô ghi “Xóm Chợ · 10 quan” / “Xóm Chài · 10 quan”.
- [ ] 9.72–17.48s: “Ở xóm Chợ”, trả **ba** quan → 7; sau đó xóm Chài vay **hai** → 12; nhãn trái “xóm Chợ”. ASR có chỗ lẫn tên xóm và từ “vay”.
- [ ] 17.78–20.90s: “Thông đường”, “hai sổ, hai số”, “nợ thật là chín”.
- [ ] 21.20–28.88s: “Luật thứ nhất”, “ô nào”, “giữ bảy”, “mất hai quan vừa vay”; trống Chài **chậm**, ghi sau nhưng giờ sớm hơn. Không nhầm khoản ghi thiếu với tiền thật bị mất.
- [ ] 29.18–35.90s: “Luật thứ hai”, “giữ cả hai”, “mười, trả ba, vay hai, ra chín”; giá là chậm, tốn người.
- [ ] 36.20–41.96s: đúng một tiếng mõ mở Engineering; nghe rõ “multi-master replication”, điều kiện “thường ghi trước, báo nhau sau”.
- [ ] 42.26–44.74s: “thiết kế cố ý”, “không phải split brain”.
- [ ] 45.04–52.48s: “write conflict”, “Lúc ghi, bên nào cũng báo xong. Đồng bộ mới lộ ra.”
- [ ] 52.78–58.70s và 64.50–70.74s: “last write wins”, mốc giờ lớn hơn, bản kia mất, đồng hồ có thể lệch; bản thua **thường** lặng lẽ biến mất. Các thuật ngữ trong pronunciation.tsv còn ear?, cần nghe xác nhận.
- [ ] 59.00–64.20s: ứng dụng có thể tự gộp theo luật riêng; không tự gộp được mới cần người.
- [ ] 71.04–78.38s: câu kết rõ và đủ thời gian đọc; teaser “Sổ đếm không bao giờ cãi nhau”.
- [ ] 78.98–81.30s: nguyên văn outro “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai disclaimer hiện đủ.

Nếu nghe thấy thiếu/sai chữ hoặc thuật ngữ không rõ, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập 39/60, mùa 2; tên “Hai xóm cùng sửa một món nợ”. Khái niệm: multi-master replication loại bất đồng bộ, write conflict, last write wins (LWW), giữ nhiều phiên bản và gộp theo luật ứng dụng.
- File: `exports/2026-039-ds39-hai-xom-cung-sua-mot-mon-no.vi.all.mp4`. Bản render hiện hành 1963 frame, thiết lập 1080×1920, H.264, 24fps, AAC; thời lượng khoảng 81.8s. Log mux: **−14.0 LUFS**, LRA **2.6 LU**, peak **−1.7 dBFS**. Đây là số đo producer; cần kiểm độc lập file cuối trong QA.
- SRT: `captions/ds39.vi.srt`, 37 cue; chữ gốc từ script, ASR chỉ cung cấp mốc. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình/VieNeu v3 Turbo, 81.30s; bản hiện hành đã đổi lời nhịp 2–3 sang “xóm Chợ”. Gap thường 0.3s, trước outro 0.6s. Licence được chủ series xác nhận theo publish-notes ngày 2026-10-26. Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: `exports/poster.jpg`, hook tại 2s, hai trang sổ ghi 7 và 12. Xem crop nền tảng trước đăng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành: Facebook Reels **bật**; TikTok **bật AI-generated**; YouTube Shorts giữ TTS trong mô tả, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện/chính sách trước đăng; đây không phải đợt xác minh chính sách nền tảng mới.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S1) và cả hai dòng chân mô tả. Nguồn đầy đủ ở YouTube/comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa.
- Không thêm benchmark, tỉ lệ xung đột hay tên sản phẩm lên caption như thể được video so sánh. Các số 10/3/2/7/12/9 là minh hoạ; không quy đổi Mão/Thìn ra giờ đồng hồ.

### Nguồn

ID/URL theo research/sources.md của tập 39. Vòng fact-check ngày 2026-11-06 đã mở lại các nguồn chính; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | RFC 677 — https://www.rfc-editor.org/rfc/rfc677.txt | Nhiều nơi nhận ghi, chọn theo timestamp, đồng hồ lệch |
| S2 | A | Terry et al., Bayou (1995) — https://people.eecs.berkeley.edu/~brewer/cs262b/update-conflicts.pdf | Phát hiện xung đột, gộp theo ứng dụng, người xử lý khi không tự gộp được |
| S3 | A | Microsoft Learn, peer-to-peer conflict detection — https://learn.microsoft.com/en-us/sql/relational-databases/replication/transactional/peer-to-peer-conflict-detection-in-peer-to-peer-replication?view=sql-server-ver17 | Xung đột lộ khi đồng bộ, LWW và clock skew |
| S5 | A | CouchDB replication conflicts — https://docs.couchdb.org/en/stable/replication/conflicts.html | Nhiều nơi ghi, giữ phiên bản xung đột và gộp |

### Bám fact-check

- Hai nơi được phép nhận ghi là thiết kế cố ý, khác split brain khi hai bên cùng tưởng mình là nơi ghi duy nhất. Tập kể loại bất đồng bộ; không nói mọi hệ multi-master đều cho ghi khi mất liên lạc.
- Xóm Chợ ghi 10 − 3 = 7 trước; xóm Chài ghi 10 + 2 = 12 sau. Trống Chài chậm nên ghi giờ Mão, sớm hơn nhãn giờ Thìn bên Chợ. LWW giữ 7, làm mất lần sửa phản ánh khoản vay 2 trong sổ.
- Cả 7 lẫn 12 đều thiếu một thay đổi. Số 9 chỉ suy ra được khi biết nợ gốc và từng việc: 10 − 3 + 2. Không cộng hai số dư 7 + 12 để gộp.
- LWW ở ví dụ chọn mốc giờ lớn hơn, không chứng minh đó là lần ghi sau trong thời gian thật. Kể cả đồng hồ đúng, chọn một bản vẫn bỏ lần sửa kia; không gọi LWW là cách gộp duy nhất.
- Giữ nhiều phiên bản cần luật gộp theo ứng dụng; không tự gộp được mới cần người. Không nói mọi xung đột đều buộc xử lý tay.
- Giữ chữ “thường” khi nói bản thua lặng lẽ biến mất. Không khẳng định mọi hệ LWW không có cảnh báo hay lịch sử.
- Câu chuyện, nhân vật, số tiền, giờ trống và đường ngập là ASSUMPTION/hư cấu. Câu kết là OPINION của series; nếu dùng trong caption mở bằng “Theo mình”.

## TikTok

Caption vi:

```text
Một món nợ, hai cuốn sổ: xóm Chợ ghi 7, xóm Chài ghi 12, mà cả hai đều sai. Hai nơi đều được ghi trước, báo nhau sau; đến lúc đồng bộ mới thấy xung đột. Giữ số có giờ muộn hơn có thể mất một lần sửa, lại còn phụ thuộc đồng hồ lệch. Giữ cả hai thì phải có cách gộp.

Nguồn hạng A: RFC 677 https://www.rfc-editor.org/rfc/rfc677.txt

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #writeconflict #hethongphantan #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Hai xóm cùng sửa một món nợ — Write conflict (Đình Sinh #39)**

Biến thể: **Một món nợ, hai con số — vì sao cả hai đều sai? (Đình Sinh #39)**

Mô tả vi:

```text
Chị Lái nợ 10 quan. Đường ngập, xóm Chợ ghi người nhà chị trả 3, còn 7; sau đó xóm Chài ghi chị vay thêm 2, thành 12. Thông đường, hai sổ khác nhau, mà nợ thật là 9. Chọn một trong hai số không khôi phục được cả hai thay đổi.

Trong hệ thống, nhiều nơi cùng nhận ghi gọi là multi-master replication. Tập này kể loại bất đồng bộ: mỗi nơi ghi trước, báo nhau sau. Khi hai nơi sửa cùng một mục mà không bên nào thấy lần sửa bên kia, xung đột ghi (write conflict) có thể chỉ lộ ra lúc đồng bộ. Đây là thiết kế cố ý có nhiều nơi ghi, khác lỗi split brain.

Last write wins (LWW) giữ bản có mốc giờ lớn hơn và bỏ bản kia; đồng hồ lệch còn có thể khiến lần ghi sau mang giờ sớm hơn. Cách khác là giữ nhiều phiên bản và gộp theo luật ứng dụng; không tự gộp được mới cần người. Muốn tính 10 − 3 + 2 = 9 phải biết số gốc và từng thay đổi.

Khác với làng: làng thấy cả hai số; máy dùng LWW chỉ giữ một, bản thua thường lặng lẽ biến mất. Theo mình, hai nơi cùng được ghi thì sẽ có lúc ghi khác nhau. Phải định trước cách gộp.

Nguồn:
S1 — RFC 677: https://www.rfc-editor.org/rfc/rfc677.txt
S2 — Bayou (1995): https://people.eecs.berkeley.edu/~brewer/cs262b/update-conflicts.pdf
S3 — Peer-to-peer conflict detection: https://learn.microsoft.com/en-us/sql/relational-databases/replication/transactional/peer-to-peer-conflict-detection-in-peer-to-peer-replication?view=sql-server-ver17
S5 — CouchDB replication conflicts: https://docs.couchdb.org/en/stable/replication/conflicts.html

Chuyện làng Đình Sinh, tập 39/60, mùa 2. Số tiền, giờ trống và mọi tình tiết trong làng là minh hoạ hư cấu, không phải phép đo hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #writeconflict #hethongphantan #laptrinh #Shorts
```

Upload SRT ds39.vi.srt nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Một món nợ mà hai xóm ghi hai số, 7 và 12. Cả hai đều sai: xóm Chợ chỉ biết lần trả 3 quan, xóm Chài chỉ biết lần vay thêm 2. Nợ gốc 10, tính đủ mới ra 9.

Trong hệ thống, nhiều nơi cùng nhận ghi rồi đồng bộ sau có thể gặp write conflict. Chọn bản có giờ lớn hơn theo last write wins làm mất một lần sửa; đồng hồ lệch còn khiến lần ghi sau mang giờ sớm hơn. Giữ cả hai thì cần luật gộp theo ứng dụng, có lúc phải chờ người xử lý.

Theo mình, hai nơi cùng được ghi thì sẽ có lúc ghi khác nhau. Phải định trước cách gộp.

Nguồn hạng A: RFC 677 https://www.rfc-editor.org/rfc/rfc677.txt
Đọc thêm: Bayou (1995) https://people.eecs.berkeley.edu/~brewer/cs262b/update-conflicts.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #writeconflict #hethongphantan #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Xóm Chợ ghi 7, xóm Chài ghi 12. Chọn số mới hơn có chắc ra đúng món nợ không?**

Nội dung ghim:

> Không. Nợ gốc 10, trả 3 rồi vay thêm 2 thì đúng là 9. Chọn 7 hoặc 12 đều bỏ sót một thay đổi; đồng hồ lệch còn có thể khiến lần ghi sau mang giờ sớm hơn. Muốn gộp đúng phải biết số gốc và từng thay đổi, hoặc có luật gộp phù hợp với ứng dụng. Không tự gộp được mới cần người. Nguồn A: S1 https://www.rfc-editor.org/rfc/rfc677.txt ; S2 https://people.eecs.berkeley.edu/~brewer/cs262b/update-conflicts.pdf ; S3 https://learn.microsoft.com/en-us/sql/relational-databases/replication/transactional/peer-to-peer-conflict-detection-in-peer-to-peer-replication?view=sql-server-ver17 . Số tiền và chuyện làng là minh hoạ.

Trả lời comment giữ đúng điều kiện loại bất đồng bộ và giới hạn của LWW. Không cộng hai số dư để gộp, không nói mọi hệ nhiều nơi ghi đều hoạt động khi đường đứt. Nếu người xem kể incident thật, không trích tên khách hàng/công ty hoặc dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 40 — **Sổ đếm không bao giờ cãi nhau**, theo outline-s2.md hàng 40: mỗi xóm một cột riêng, dẫn tới CRDT. Không hứa ngày phát hành; không khẳng định mọi kiểu dữ liệu hay ràng buộc đều tự gộp được.

## Việc con người làm trước khi đăng

1. Hoàn tất kiểm chứng lại sửa đổi nhịp 2–3 và lượt xem/nghe liên tục 0.00–81.80s; ghi vào fact-check.md/qa.md và chỉ đăng khi cả hai gate passed.
2. Xử lý lỗi TTS nếu nghe xác nhận có sai; chú ý câu mở, tên xóm, số tiền, multi-master replication/write conflict/last write wins. ASR chỉ gợi điểm nghe.
3. Đọc ghi chú hiện hành trong qa.md; xác nhận bản cuối đã bỏ đường nền xuyên nhãn nhịp 2, tăng cỡ tiêu đề, đổi nhãn/lời đọc/phụ đề nhịp 2–3 và câu kết đủ đọc.
4. Xem preview trên ba app, kiểm hook khi tắt tiếng, safe zone, phụ đề và nét mép hình. Kiểm thứ tự trả/vay, nhãn giờ Thìn/Mão, LWW giữ 7 và phép tính ra 9.
5. Bật nhãn AI theo từng nền tảng; giữ nguyên hai dòng chân mô tả và tối thiểu một link nguồn A trên mỗi caption. Không cắt hết nguồn.
6. Kiểm bản nháp sau nền tảng mã hoá lại 24fps; quy ước 24fps của repo chưa phải xác nhận thực nghiệm trên cả ba app.
7. Chọn bìa, xem crop hai sổ 7/12; kiểm SRT hiển thị đúng và không thêm lớp subtitle che nội dung.
8. Mở lại S1/S2/S3/S5; đối chiếu caption không thêm số liệu/tên sản phẩm/khẳng định tuyệt đối.
9. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào status.yaml. Agent không publish.
