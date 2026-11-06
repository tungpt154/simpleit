# Publish — 2026-040-ds40-so-dem-khong-bao-gio-cai-nhau

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed**, gồm lượt kiểm độc lập đổi tên Đình Sinh → xóm Chợ ở nhịp 1/7 ngày 2026-11-07; theo `status.yaml` và phần bổ sung trong `fact-check.md`.
- QA: **pending** nghe/xem trọn bản đổi tên xóm Chợ. Theo `qa.md`, không phát hiện lỗi hình/chữ major ở hai cảnh đã sửa; chưa xác nhận nghe trực tiếp toàn bộ bản cuối. Các phép đo máy và ASR không thay thế nghe tai.
- Giữ `stage: qa`; không chuyển sang publish-ready cho tới khi hai gate passed. File này được chuẩn bị theo cấu trúc tập 39, không phải xác nhận được phép đăng.
- Dùng bản hiện hành **84.20s**, SHA-256 `06fdc4ccce01cf86cffb1e6d50855a9414872290f37637553ad75f6be2929cf5` theo `qa.md`. Các mốc 84.67s/84.68s và bảng ASR của bản trước là lịch sử; checklist dưới lấy mốc VO hiện hành từ `assets/audio/vo.vi/vo.json`.

## Điều kiện còn mở và checklist nghe tai

Nghe/xem liền toàn bộ video 0.00–84.20s, kiểm phụ đề, nhạc và các điểm ASR chưa chắc. Khoảng dưới là lời đọc; nhịp hình có thể giữ lâu hơn:

- [ ] 0.00–4.08s: rõ “xóm Chợ bán ba bao, xóm Gốm bán năm”, “lấy số lớn hơn: năm”; hình và phụ đề dùng xóm Chợ. ASR bản mới có chỗ nhận “xóm” thành “sống”.
- [ ] 4.38–8.70s: đủ “Làng giờ có năm xóm”, mỗi xóm một sổ; gạo nằm ở một kho, các xóm nhận đơn, chưa chia hàng trước.
- [ ] 9.00–13.72s: rõ “Sổ”, thư xóm Gốm tới lần nữa; 3 + 5 = 8, nhận lại 5 thành 13 là cách gộp sai.
- [ ] 14.02–20.02s: đủ “Cụ Bá kẻ sổ”, mỗi xóm chỉ ghi cột mình; lấy số lớn hơn **từng cột**, tổng là cộng các cột.
- [ ] 20.32–23.52s: rõ “chỉ một xóm ghi”, “chỉ tăng”; không hiểu số lớn hơn luôn mới hơn với dữ liệu bất kỳ.
- [ ] 23.82–28.22s: rõ “Bao trả lại”, “nuốt lần trừ”, “thêm cột trừ”; hình phân biệt trừ thẳng bị mất với bộ ô giảm riêng.
- [ ] 28.52–33.96s: đủ “Cái giá”, “xóm Chợ”, “xóm Chè”, “cùng bán hai”, “Gộp lại: vượt kho”. ASR bản mới lẫn tên hai xóm và từ “gộp”; kiểm tình huống nhận đơn 8 + 2 + 2 = 12 > 10, không phải đã giao bốn bao từ kho chỉ còn hai.
- [ ] 34.26–39.38s: đúng một tiếng mõ mở Engineering; nghe rõ CRDT, “bản sao”, “không cần hỏi bản khác”. CRDT còn `ear?` trong `pronunciation.tsv`.
- [ ] 39.68–48.00s: rõ “Phép gộp của sổ này”, giao hoán/kết hợp/luỹ đẳng; đủ điều kiện “đã nhận cùng những lần ghi” và “chưa nhận đủ thì có thể lệch”.
- [ ] 48.30–53.18s: nghe rõ G-Counter và PN-Counter; cả hai còn `ear?`. Phụ đề giữ đúng thuật ngữ; hàng giảm ghi “ô giảm”, PN-Counter chỉ cả bộ tăng và giảm.
- [ ] 53.48–60.28s: không thiếu “Cái giá”; đủ ý bản sao càng nhiều, bộ đếm càng dài và không phải kiểu dữ liệu nào, luật nào cũng tự gộp được.
- [ ] 60.58–66.58s: đủ “Bộ đếm này”, “không bán quá kho”, “phải phối hợp”, “chia trước”; hình chia quyền kho 10 thành năm phần 2, không tiếp tục cho hai nơi dùng chung phần còn 2 sau khi chia.
- [ ] 66.88–71.28s: rõ “Khác với làng”, cột ứng với máy giữ bản sao, không phải xóm hay người bán.
- [ ] 71.58–76.78s: câu kết đọc 71.58–73.58s, hình giữ tới teaser; nghe đúng “phần nấy”, đủ thời gian đọc câu chốt.
- [ ] 76.78–80.78s: đúng “chị Lái”, “Sao nợ tôi ra số này?”, “Sổ chỉ ghi số cuối”; teaser “Sổ chỉ ghi thêm, không tẩy”.
- [ ] 81.38–83.70s: nguyên văn outro “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa; hai disclaimer hiện đủ ở đuôi hình tới 84.20s.

Nếu nghe thấy thiếu/sai chữ hoặc thuật ngữ không rõ, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai. Các cảnh báo ASR là điểm cần nghe, chưa phải lỗi âm thanh đã xác nhận.

## Thông tin chung

- Tập 40/60, mùa 2; tên “Sổ đếm không bao giờ cãi nhau”. Khái niệm: CRDT, gộp trạng thái (state-based), strong eventual consistency, G-Counter/PN-Counter và giới hạn kho cần phối hợp.
- File: `exports/2026-040-ds40-so-dem-khong-bao-gio-cai-nhau.vi.all.mp4`. Theo ffprobe độc lập trong `qa.md`, bản hiện hành **84.200000s**, 1080×1920, H.264, 24fps, AAC 48kHz stereo. Quy ước 24fps là ngoại lệ Lemo của repo.
- Âm lượng: producer báo bản mới **−14 LUFS**, peak **−1.7** theo phần cập nhật `qa.md`; reviewer chưa đo lại toàn file mới. Số đo độc lập −14.0 LUFS/true peak −1.7 dBFS trong báo cáo lịch sử thuộc hash cũ, không coi là đo độc lập bản hiện hành.
- SRT: `captions/ds40.vi.srt`, 36 cue theo `qa.md`; phụ đề cháy đã có, chữ gốc từ script, ASR chỉ hỗ trợ mốc. Không có bản tiếng Anh.
- VO Thanh Bình/VieNeu v3 Turbo, kết thúc 83.70s theo `vo.json` hiện hành; nhịp 1/7 đã thu lại với xóm Chợ. Licence được chủ series xác nhận theo publish-notes ngày 2026-10-26. Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: `exports/poster.jpg`. Kiểm ảnh đúng bản đổi xóm Chợ, phép tính 3/5 và crop trên nền tảng trước đăng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành: Facebook Reels **bật**; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện/chính sách trước đăng; lượt sửa metadata này không xác minh lại chính sách nền tảng.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** và cả hai dòng chân mô tả. Danh sách nguồn đầy đủ ở YouTube/comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa.
- Không thêm benchmark, kích thước tính bằng byte hay tên sản phẩm. Các số 3/5/8/13/9/2/10/12 và năm phần quyền bán là minh hoạ hư cấu, không phải phép đo hệ thống thật.

### Nguồn

ID, hạng và URL lấy từ `research/sources.md` của tập 40. **Chưa kiểm link trong lượt sửa metadata này**; người đăng mở lại trước khi dán. S2 là báo cáo kỹ thuật gốc; các ý chính có thêm nguồn bài báo S1/S3/S4/S5.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Shapiro et al., Conflict-free Replicated Data Types (SSS 2011) — https://inria.hal.science/hal-00932836/document | Nhận ghi không cần đồng bộ từ xa, điều kiện hội tụ, gộp trạng thái |
| S2 | A (báo cáo kỹ thuật gốc) | Shapiro et al., INRIA RR-7506 — https://inria.hal.science/inria-00555588/document | G-Counter/PN-Counter, mỗi replica một ô, không trừ thẳng |
| S3 | A | Almeida et al., Delta State Replicated Data Types — https://arxiv.org/pdf/1603.01529 | Gộp max từng ô, tổng các ô, tên bộ đếm, chi phí theo số replica |
| S4 | A | Bailis et al., Coordination Avoidance in Database Systems — https://arxiv.org/pdf/1402.2237 | Bộ đếm chỉ tăng với giới hạn trên cần phối hợp |
| S5 | A | Balegas et al., Extending Eventually Consistent Cloud Databases for Enforcing Numeric Invariants — https://arxiv.org/pdf/1503.09052 | Chia trước quyền thực hiện, phối hợp khi phần cục bộ không đủ |

### Bám fact-check

- Một con số chung gộp bằng max có thể mất lượt bán; cộng các tổng có thể đếm trùng thư. Cách đúng của bộ đếm này là **max từng ô**, rồi cộng các ô để đọc tổng; không cộng các tổng bản sao.
- Mỗi ô chỉ một replica ghi và chỉ tăng. PN-Counter có bộ ô tăng và bộ ô giảm riêng, cả hai đều chỉ tăng; giá trị là tổng tăng trừ tổng giảm. Không sửa giảm trực tiếp một ô rồi vẫn gộp max.
- Ba tính chất giao hoán/kết hợp/luỹ đẳng đang nói về phép gộp **trạng thái của sổ này**; không gán điều kiện luỹ đẳng cho mọi kiểu CRDT.
- Nhận cùng những cập nhật thì cùng kết quả; chưa nhận đủ thì **có thể tạm lệch**. “Không cãi nhau” không có nghĩa lúc nào các bản sao cũng cùng số.
- Bộ đếm này không tự giữ luật “không bán quá kho”; không viết “CRDT không giữ được bất kỳ bất biến nào”. Chia trước phần được bán là một cách phối hợp; khi phần cục bộ không đủ có thể cần hỏi bản khác.
- Kho lương nằm một chỗ; các xóm nhận đơn trước, hàng giao sau. Không kể như thể hàng đã chia sẵn mà hai xóm vẫn cùng bán phần hàng chung còn lại.
- Cột trong hệ thống ứng với replica, không ứng với từng xóm/người bán. Chi phí bộ đếm tăng theo số bản sao; không khẳng định mọi thiết kế phải biết trước danh sách replica cố định.
- Tên G-Counter/PN-Counter dẫn S2/S3, không gán riêng cho bài SSS 2011 (S1). Không đưa sản phẩm cụ thể hoặc Bounded Counter thành nội dung video.
- Câu chuyện, nhân vật, số bao gạo và thư trùng là ASSUMPTION/hư cấu. Câu kết là OPINION của series; dùng trong caption phải mở bằng “Theo mình”.

## TikTok

Caption vi:

```text
3 + 5 mà gộp sổ chỉ còn 5? Cộng hai tổng cũng sai khi thư tới lần nữa. Cụ Bá kẻ mỗi xóm một cột, chỉ tăng cột mình; gộp lấy số lớn hơn từng cột rồi cộng các cột. Đó là G-Counter, một kiểu CRDT. Nhận cùng cập nhật thì cùng kết quả; chưa nhận đủ vẫn có thể lệch. Bộ đếm này không tự giữ luật không bán quá kho.

Nguồn hạng A: Delta State Replicated Data Types https://arxiv.org/pdf/1603.01529

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #crdt #hethongphantan #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Sổ đếm không bao giờ cãi nhau — CRDT (Đình Sinh #40)**

Biến thể: **3 + 5 mà chỉ còn 5? Gộp sổ bằng CRDT (Đình Sinh #40)**

Mô tả vi:

```text
Làng có năm xóm, mỗi xóm một sổ đếm gạo bán ra. Xóm Chợ bán 3 bao, xóm Gốm bán 5: lấy số lớn hơn của hai tổng chỉ ra 5, mất lượt bán. Cộng lại ra 8, nhưng nhận lại thư ghi 5 thì thành 13. Cụ Bá kẻ mỗi xóm một cột, chỉ ghi tăng cột mình. Gộp hai bản lấy số lớn hơn ở từng cột; tổng là cộng các cột.

Trong hệ thống, đó là G-Counter, một kiểu CRDT. Mỗi bản sao nhận ghi mà không cần hỏi bản khác. Phép gộp trạng thái của bộ đếm này giao hoán, kết hợp, luỹ đẳng: đổi thứ tự hoặc nhận lại cùng trạng thái không làm đếm thêm. Các bản đã nhận cùng những cập nhật thì ra cùng kết quả; chưa nhận đủ thì có thể tạm lệch.

Muốn ghi số bao trả lại, không trừ thẳng vào ô đang gộp bằng max: bản cũ lớn hơn sẽ nuốt lần trừ. PN-Counter dùng hai bộ ô chỉ tăng, một ghi tăng và một ghi giảm; giá trị là tổng tăng trừ tổng giảm. Đổi lại, bản sao càng nhiều, bộ đếm càng dài; không phải kiểu dữ liệu nào, luật nào cũng tự gộp được.

Kho 10 bao, đã bán 8, hai xóm cùng thấy còn 2 rồi mỗi nơi nhận thêm đơn 2: gộp đúng vẫn ra 12, vượt kho. Bộ đếm này không tự giữ được giới hạn ấy. Muốn giữ phải phối hợp, ví dụ chia trước mỗi bản một phần được bán; khi phần cục bộ không đủ có thể cần hỏi bản khác.

Khác với làng: mỗi cột là một máy giữ bản sao, không phải một xóm hay người bán. Theo mình, ai ghi phần nấy thì gộp lại không ai cãi ai. Điều đó không có nghĩa mọi bản sao lúc nào cũng cùng số.

Nguồn:
S1 — CRDT, SSS 2011: https://inria.hal.science/hal-00932836/document
S2 — INRIA RR-7506: https://inria.hal.science/inria-00555588/document
S3 — Delta State Replicated Data Types: https://arxiv.org/pdf/1603.01529
S4 — Coordination Avoidance in Database Systems: https://arxiv.org/pdf/1402.2237
S5 — Enforcing Numeric Invariants: https://arxiv.org/pdf/1503.09052

Chuyện làng Đình Sinh, tập 40/60, mùa 2. Số bao gạo và mọi tình tiết trong làng là minh hoạ hư cấu, không phải phép đo hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #crdt #hethongphantan #laptrinh #Shorts
```

Upload SRT `ds40.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Xóm Chợ bán 3 bao, xóm Gốm bán 5. Gộp lấy tổng lớn hơn thì chỉ còn 5; cộng lại thì thư tới lần nữa làm 8 thành 13. Cụ Bá đổi cách ghi: mỗi xóm chỉ tăng cột mình, gộp lấy số lớn hơn từng cột rồi cộng các cột.

Trong hệ thống, đó là G-Counter, một kiểu CRDT. Thêm bộ ô giảm riêng thì thành PN-Counter. Nhận cùng cập nhật thì cùng kết quả, nhưng chưa nhận đủ vẫn có thể lệch. Bản sao càng nhiều, bộ đếm càng dài.

Gộp đúng số chưa đủ để giữ kho: còn 2 bao mà hai xóm mỗi nơi cùng nhận đơn 2 thì vẫn vượt. Bộ đếm này cần phối hợp để giữ giới hạn, ví dụ chia trước mỗi nơi một phần được bán.

Theo mình, ai ghi phần nấy thì gộp lại không ai cãi ai. “Không cãi nhau” không có nghĩa lúc nào cũng cùng số.

Nguồn hạng A: Delta State Replicated Data Types https://arxiv.org/pdf/1603.01529
Đọc thêm: Coordination Avoidance in Database Systems https://arxiv.org/pdf/1402.2237

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #crdt #hethongphantan #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Gộp sổ không đếm trùng nữa, vì sao kho còn 2 bao mà hai xóm vẫn nhận đơn vượt kho?**

Nội dung ghim:

> Gộp đúng chỉ bảo đảm không mất lượt hoặc đếm lại cùng cập nhật; không tự kiểm được giới hạn kho khi hai nơi cùng nhận đơn. Kho 10, đã bán 8, hai nơi mỗi nơi nhận thêm 2 thì tổng đúng là 12, vẫn vượt 10. Bộ đếm này cần phối hợp để giữ giới hạn, ví dụ chia trước quyền bán; khi phần cục bộ không đủ có thể cần hỏi bản khác. Các bản đã nhận cùng cập nhật thì cùng kết quả, còn chưa nhận đủ vẫn có thể lệch. Nguồn A: S1 https://inria.hal.science/hal-00932836/document ; S2 https://inria.hal.science/inria-00555588/document ; S3 https://arxiv.org/pdf/1603.01529 ; S4 https://arxiv.org/pdf/1402.2237 ; S5 https://arxiv.org/pdf/1503.09052 . Số bao và chuyện làng là minh hoạ.

Trả lời comment giữ phạm vi bộ đếm state-based và luật giới hạn kho. Không nói mọi CRDT luôn cùng số, mọi CRDT đều cần gộp luỹ đẳng hoặc không CRDT nào giữ được bất biến. Không tư vấn chọn sản phẩm ngoài phạm vi video; nếu người xem kể incident thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 41 — **Sổ chỉ ghi thêm, không tẩy**, theo `outline-s2.md` hàng 41: chị Lái hỏi vì sao nợ ra số này, nhưng sổ chỉ giữ số cuối; dẫn tới event sourcing / append-only log, replay và snapshot. Không hứa ngày phát hành; không lẫn việc lần lại trạng thái ở tập 41 với chống sửa ở tập 50.

## Việc con người làm trước khi đăng

1. Hoàn tất lượt xem/nghe liên tục 0.00–84.20s trên đúng hash hiện hành, ghi kết quả vào `qa.md`; chỉ đăng khi cả hai gate passed.
2. Xử lý lỗi TTS nếu nghe xác nhận có sai; ưu tiên tên xóm nhịp 1/7, CRDT/G-Counter/PN-Counter, “Cái giá”, “phần nấy” và chị Lái. ASR chỉ gợi điểm nghe; cập nhật `pronunciation.tsv` sau nghe xác nhận.
3. Dùng timing hiện hành trong `vo.json`/storyboard. Ghi chú 84.68s và bảng ASR lịch sử trong QA không phải timing bản mới; nếu thu lại VO thì cập nhật checklist theo bản render mới.
4. Xem preview trên ba app: hook khi tắt tiếng, safe zone, phụ đề, nét mép hình; kiểm max từng ô rồi cộng tổng, ô giảm riêng, tình huống nhận đơn vượt kho và chia năm phần quyền bán ở nhịp 12.
5. Bật nhãn AI theo hướng dẫn từng nền tảng sau khi kiểm giao diện/chính sách; giữ nguyên hai dòng chân mô tả và ít nhất một link nguồn A trong mỗi caption.
6. Kiểm bản nháp sau nền tảng mã hoá lại 24fps; ghi rõ phép đo nào thuộc bản cuối. Âm lượng toàn file mới hiện chỉ có báo cáo producer, chưa có phép đo lại độc lập của reviewer.
7. Chọn bìa, kiểm nhãn xóm Chợ và crop phép tính 3/5; kiểm SRT không tạo lớp phụ đề thứ hai che nội dung.
8. Mở lại S1–S5, đối chiếu caption giữ điều kiện nhận đủ cập nhật, phạm vi state-based và giới hạn của bộ đếm này; không thêm benchmark hoặc tên sản phẩm.
9. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
