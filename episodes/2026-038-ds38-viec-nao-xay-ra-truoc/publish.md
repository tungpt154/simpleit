# Publish — 2026-038-ds38-viec-nao-xay-ra-truoc

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed**, script v1.5, kiểm độc lập 2026-11-05, không lỗi nội dung mở.
- QA: **pending** sau sửa lời và bỏ khoảng nghỉ dài; phải xem báo cáo hiện hành trong qa.md và hoàn tất lượt xem/nghe toàn bộ trước đăng. Các phép đo máy và ASR không thay thế nghe tai.
- Không chuyển stage sang publish-ready cho tới khi QA passed. Nội dung này được chuẩn bị theo mẫu publisher-prep hiện hành; không phải xác nhận được phép đăng.
- Script cột thời gian là ước lượng lịch sử; storyboard và vo.json ghi thời gian thật. Bản v1.5 sau phản hồi người xem khoảng79.08s, không dùng mốc78s của script để nghe.

## Điều kiện còn mở và checklist nghe tai

Nghe liền toàn bộ video0.00–79.08s, kiểm phụ đề/nhạc và các điểm ASR chưa chắc:

- [ ] 0.00–3.52s: đủ câu “Theo trống xóm…”, đúng “xóm Chài”, “xóm Gốm gửi đi”. ASR đã bỏ hoặc đổi vài từ đầu.
- [ ] 3.82–17.16s: “Làng”, “giờ của mình”, “giờ Tỵ/giờ Thìn”, “Giờ xóm Gốm nhanh/giờ xóm Chài chậm”.
- [ ] 20.40–29.76s: đủ “Cam bày cách”; nhận thư lấy số lớn hơn rồi **chỉ cộng một lần**. ASR có chỗ không nhận ra câu mở.
- [ ] 30.06–38.70s: “nung xong mẻ”, “Chài kéo lưới”, sốgửi2/nhận3 rõ.
- [ ] 39.00–42.20s: “Giá” (ASR có lúc nghe thành “dạ”).
- [ ] 42.50–46.90s: đúng một tiếng mõ mở Engineering; nghe rõ “số đếm”, “Lamport”, “logical clock”.
- [ ] 47.20–50.88s: “happened-before”; 58.12–61.80s: “vector clock”. Bốn thuật ngữ trong pronunciation.tsv còn ear?, chưa xác nhận bằng tai.
- [ ] 51.18–57.82s: “chiều ngược lại thì không”, “đóng lò”; 62.10–66.02s: “có thể đã ảnh hưởng, không chắc đã gây ra”.
- [ ] 69.98–75.66s: “xóm Chợ và xóm Chài”, “sửa một món nợ”.
- [ ] 76.26–78.58s: nguyên văn outro “Follow kênh và ấn thích để không bỏ lỡ video mới!”, không tiếng thừa cuối câu; hai disclaimer hiện đủ.

Nếu nghe thấy thiếu/sai chữ hoặc thuật ngữ không rõ, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập38/60, mùa2; tên “Việc nào xảy ra trước?”. Khái niệm: Lamport logical clock, happened-before, concurrent; vector clock chỉ nhắc tên.
- File: `exports/2026-038-ds38-viec-nao-xay-ra-truoc.vi.all.mp4`. Render1898frame,1080×1920,H.264,24fps,AAC48kHz stereo,79.083333s theo ffprobe bản79.08s. Mix hai lượt loudnorm bảnv1.5: **−14.0LUFS**,LRA2.9LU,true peak **−1.8dBFS**. Xem số đo độc lập bản hash hiện hành trong qa.md.
- SRT: `captions/ds38.vi.srt`,38cue; chữ gốc từ script, ASR chỉ cung cấp mốc. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO Thanh Bình/VieNeu v3 Turbo,78.58s; chỉ thu lại nhịp2/3/13 và giữ nguyên lời đọc các nhịp còn lại. Bỏ10.5s giữ đọc giữa8→9→10→11 theo phản hồi người xem; gap0.3s, trước outro0.6s. Licence được chủ series xác nhận theo publish-notes2026-10-26. Assets và giấy phép: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: `exports/poster.jpg`, chọn hook tại1.2s, hai trang gửi giờTỵ/nhận giờThìn, dòng “Nhận trước khi gửi?”. Xem crop nền tảng trước đăng.
- Nhãn AI theo hướng dẫn nội bộ hiện hành: Facebook Reels **bật**; TikTok **bật AI-generated**; YouTube Shorts phim hoạt hình không giả người/cảnh thật, giữ TTS trong mô tả, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện/chính sách trước đăng; đây không phải đợt xác minh chính sách nền tảng mới.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạngA** (S1) và cả hai dòng chân mô tả. Nguồn đầy đủ ở YouTube/comment ghim.
- Hashtag:5–6thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa.
- Không thêm benchmark, số liệu hiệu năng, tên sản phẩm hay khẳng định mọi hệ thống phải dùng Lamport. Các số1/2/3/4 trong làng là minh hoạ, không phải giờ thật. Không diễn giải Thìn/Tỵ thành khoảng giờ đồng hồ.

### Nguồn

ID/URL đúng research/sources.md của tập38. Fact-checker đã mở lại S1/S3/S4 ngày2026-11-05; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Lamport1978, Time, Clocks, and the Ordering of Events in a Distributed System — https://lamport.azurewebsites.net/pubs/time-clocks.pdf | happened-before, luật gửi, điều kiện một chiều |
| S3 | A | Mattern1989, Virtual Time and Global States of Distributed Systems — https://www.vs.inf.ethz.ch/publ/papers/VirtTimeGlobStates.pdf | dạng max+1, vector clock |
| S4 | A | Schwarz & Mattern1994, Detecting Causal Relationships in Distributed Computations — https://www.vs.inf.ethz.ch/publ/papers/holygrail.pdf | giới hạn scalar clock, nhận max+1 |

### Bám fact-check

- Việc thường/gửi: cộng1; gửi mang số vừa cộng; nhận: max(số mình,số thư)+1, không cộng hai lần.
- a→b thì C(a)<C(b); **không** viết số nhỏ hơn chứng minh a→b. Với hai sự kiện phân biệt, số bằng nhau thì concurrent; concurrent không có nghĩa cùng thời điểm vật lý.
- Happened-before là có thể ảnh hưởng, không khẳng định chắc đã gây ra. Đường gửi2→vá4 đi qua nhận3, không phải một lá thư mới.
- Không viết “Lamport không bao giờ phát hiện được đồng thời”, “Lamport cho biết giờ thật”, “Fidge phát minh vector clock”, hoặc gán nguyên văn công thức max+1 cho bài Lamport1978. Video ghi dạng max+1 theo Mattern1989.
- Câu chuyện, nhân vật, giờ trống, hàng trăm lá thư, số đếm và đường ngập là ASSUMPTION/hư cấu. Câu kết là OPINION của series; nếu dùng trong caption mở bằng “Theo mình”.

## TikTok

Caption vi:

```text
Giờ nhận lại đứng trước giờ gửi? Cam cho mỗi xóm một số đếm; thư mang số, nhận thì lấy số lớn hơn rồi cộng một. Trong hệ thống, đó là đồng hồ logic Lamport: việc trước theo happened-before luôn có số nhỏ hơn. Chiều ngược lại không đúng: số nhỏ hơn chưa chứng minh hai việc có liên quan.

Nguồn hạng A: Lamport1978 https://lamport.azurewebsites.net/pubs/time-clocks.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #lamportclock #hethongphantan #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Việc nào xảy ra trước? Đồng hồ Lamport (Đình Sinh #38)**

Biến thể: **Số nhỏ hơn chưa chắc xảy ra trước — Lamport clock (Đình Sinh #38)**

Mô tả vi:

```text
Xóm Gốm ghi gửi hàng giờ Tỵ, xóm Chài ghi nhận hàng giờ Thìn. Ghép hai cuốn sổ, nhận lại đứng trước gửi, vì trống hai xóm lệch nhau. Cam bày cách: mỗi xóm giữ một số đếm; việc thường hoặc gửi cộng một, thư mang số vừa cộng, nhận thì lấy số lớn hơn giữa mình và thư rồi cộng một. Gửi số2, nhận số3.

Trong hệ thống, đây là đồng hồ logic Lamport. Quan hệ happened-before nối các việc trong cùng một máy, nối gửi với nhận và có tính bắc cầu. Nếu a→b thì C(a)<C(b), nhưng số nhỏ hơn không chứng minh a→b. Hai sự kiện phân biệt có số bằng nhau thì concurrent: không việc nào có thể ảnh hưởng việc kia, không có nghĩa cùng một giờ thật. Vector clock là một cách khác để phân biệt quan hệ ấy; video chỉ nhắc tên.

Khác với làng: “trước” ở đây là có thể đã ảnh hưởng, không chắc đã gây ra. Theo mình, giờ có thể lệch. Nhưng thứ tự phải đúng: gửi trước, nhận sau.

Nguồn:
S1 — Lamport1978: https://lamport.azurewebsites.net/pubs/time-clocks.pdf
S3 — Mattern1989 (dạng max+1): https://www.vs.inf.ethz.ch/publ/papers/VirtTimeGlobStates.pdf
S4 — Schwarz & Mattern1994: https://www.vs.inf.ethz.ch/publ/papers/holygrail.pdf

Chuyện làng Đình Sinh, tập38/60, mùa2. Số đếm, giờ trống và mọi tình tiết trong làng là minh hoạ hư cấu, không phải phép đo hệ thống thật.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #lamportclock #hethongphantan #laptrinh #Shorts
```

Upload SRT ds38.vi.srt nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Hai xóm ghi giờ trái nhau: hàng đã tới trước cả lúc gửi? Vấn đề nằm ở hai cái trống điểm giờ. Cam dùng số đếm: gửi mang số2, lúc nhận thành3. Cái giá là mọi thư đều phải mang số, mà số không cho biết mấy giờ.

Trong hệ thống, đó là đồng hồ logic Lamport. Happened-before là quan hệ trước sau trong cùng một máy hoặc qua thư, kể cả đường bắc cầu. Việc trước theo nghĩa ấy luôn có số nhỏ hơn; chiều ngược lại không đúng. “Có thể đã ảnh hưởng” cũng không đồng nghĩa “chắc chắn đã gây ra”.

Theo mình, giờ có thể lệch. Nhưng thứ tự phải đúng: gửi trước, nhận sau.

Nguồn hạng A: Lamport1978 https://lamport.azurewebsites.net/pubs/time-clocks.pdf
Đọc thêm: Mattern1989 https://www.vs.inf.ethz.ch/publ/papers/VirtTimeGlobStates.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #lamportclock #hethongphantan #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Nếu một việc mang số1, việc ở máy khác mang số3, bạn đã kết luận được việc nào ảnh hưởng việc nào chưa?**

Nội dung ghim:

> Chưa: số nhỏ hơn không chứng minh quan hệ happened-before. Ví dụ kéo lưới1 ở Chài và đóng lò3 ở Gốm không có đường ảnh hưởng giữa hai việc. Ngược lại, gửi2→nhận3 là cùng lá thư nên có quan hệ. Hai sự kiện phân biệt có số bằng nhau thì concurrent, không có nghĩa cùng giờ thật. Nguồn A: S1 https://lamport.azurewebsites.net/pubs/time-clocks.pdf ; S3 https://www.vs.inf.ethz.ch/publ/papers/VirtTimeGlobStates.pdf ; S4 https://www.vs.inf.ethz.ch/publ/papers/holygrail.pdf . Số đếm và chuyện làng là minh hoạ.

Trả lời comment giữ đúng điều kiện một chiều; không suy luận nhân quả chỉ từ timestamp. Nếu người xem kể incident thật, không trích tên khách hàng/công ty hoặc dữ liệu nội bộ. Không khuyên bỏ đồng hồ thật hay khẳng định mọi ứng dụng đều cần vector clock.

## Gợi ý tập tiếp theo

Tập39 — **Hai xóm cùng sửa một món nợ**, theo outline-s2.md hàng39: đường ngập, xóm Chợ và xóm Chài cùng sửa sổ; dẫn tới write conflict. Không hứa ngày phát hành; không thêm cách gộp ngoài video tập39 đã kiểm chứng.

## Việc con người làm trước khi đăng

1. Hoàn tất lượt xem/nghe liên tục0.00–79.08s theo checklist đầu file, ghi vào qa.md và chỉ đăng khi `gates.qa: passed`.
2. Xử lý lỗi TTS nếu nghe xác nhận có sai; đặc biệt tên xóm, câu mở “Cam bày cách”, Lamport/logical clock/happened-before/vector clock. ASR chỉ gợi điểm nghe.
3. Đọc các ghi chú hiện hành trong qa.md. Phần công thức và happened-before ngắn hơn bản trước vì người dùng yêu cầu bỏ khoảng nghỉ dài; không tự thêm lại khoảng dừng đọc. Câu kết đã đổi sang ví dụ gửi trước/nhận sau.
4. Xem preview trên ba app, kiểm hook khi tắt tiếng, safe zone, các dòng công thức và phụ đề. Kiểm nét mép hình, số2 trên phong bì, hướng mũi tên và quan hệ gửi2→nhận3→vá4.
5. Bật nhãn AI theo từng nền tảng; giữ nguyên hai dòng chân mô tả và tối thiểu một link nguồnA trên mỗi caption. Không cắt hết nguồn.
6. Kiểm bản nháp sau nền tảng mã hoá lại24fps; quy ước24fps của repo chưa phải xác nhận thực nghiệm trên cả ba app.
7. Chọn bìa, xem crop chữ “Nhận trước khi gửi?”; kiểm SRT hiển thị đúng và không thêm lớp subtitle che nội dung.
8. Mở lại S1/S3/S4; đối chiếu caption không thêm số liệu/tên sản phẩm/khẳng định đảo chiều.
9. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào status.yaml. Agent không publish.
