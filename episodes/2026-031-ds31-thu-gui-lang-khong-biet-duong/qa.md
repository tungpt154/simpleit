# QA độc lập — tập 31

- Ngày: 2026-11-03.
- Reviewer: agent `qa_ds31`, độc lập với người dựng; không sửa nguồn hình/âm thanh.
- Trạng thái cuối: **pending — còn Q6: nghe và xác nhận toàn bộ giọng đọc**. Hình, nội dung chữ, phụ đề và thông số export đã qua vòng sửa/re-check dưới đây. Bảng lỗi vòng1 được giữ làm lịch sử, không phải lỗi còn mở.
- Script: bản v2.1 đã fact-check passed; VO 321 theo header; câu outro riêng.

## Lỗi cần sửa

| ID | Mức độ | Timestamp đã xem | Bằng chứng và yêu cầu |
|---|---|---|---|
| Q1 | major | 5, 8, 16, 23, 34, 39, 44, 51, 59, 68, 72, 77 s | Hình đóng bị thiếu cạnh hoặc hở góc: phong bì lớn ở 8 s thiếu toàn bộ cạnh trái; nhà ở 5 s thiếu tường trái; sách/trang ở 16/23/44 s hở góc trên trái. Nguyên nhân đối chiếu mã: `print.js` `carve()` dùng `dense(...,closed=true)` nhưng ribbon không có đoạn cuối quay về điểm đầu; `per:1` làm thiếu nguyên cạnh đóng. Sửa ở nguồn dựng rồi xem lại toàn bộ hình, theo season-2 §2.3. |
| Q2 | major | 51, 59 s | Nền giấy đằng sau nhãn `.` làm mất đoạn cạnh trên của node root (x≈555–585,y≈610); nhãn TTL cũng che cạnh trên trang ở 59 s. Giới hạn nền chữ trong nội thất hình hoặc bố trí nhãn cách xa viền. |
| Q3 | major | 8, 12, 72, 77 s | Những quầy `stock=true` vẫn trống, không có bình gốm. 77 s có quầy mở và đóng nhưng quầy mở không có hàng, khác visual script. Đối chiếu `stall()` gọi `pot()` bên trong `k.at()`; `pot()` lại gọi `k.at()` trong khi kit thay transform, không compose, nên bình vẽ ra ngoài màn hình. |
| Q4 | minor | 0–1,08 s | Cue đầu chỉ 1,08 s, dưới tối thiểu 1,2 s của docs/04. Có thể gộp nguyên câu hook nếu vừa hai dòng hoặc cân lại điểm chia. |
| Q5 | minor | Toàn tập | Tiêu đề chính dùng `fontB` (Noto Serif) thay vì `fontT` (Alfa Slab One) theo STYLE.md. Cỡ tiêu đề chính đã nâng lên 64px; body dài48px. |
| Q6 | cần xác nhận trước pass | Toàn bộ VO, nhất là beat 1–6, 11, 14, 16 | ASR còn nghi vấn; không có công cụ nghe trực tiếp trong session reviewer. Không thể xác nhận yêu cầu “nghe hết lời đọc”. Beat11 ASR cả câu bỏ phần đầu nhưng crop0–5,6s nhận được phần đó, nên không kết luận TTS bỏ câu chỉ từ ASR. Cần nghe toàn bộ bản cuối và đối chiếu thuật ngữ/từ đồng âm. |

## Các khung đã kiểm đầy đủ hình

`exports/stills/`: 1,5; 5; 8; 12; 16; 23; 30; 34; 39; 44; 51; 59; 64; 68; 72; 77; 80 giây. 24 s là bản preview cũ có mây/nắng đè nhãn và spine cắt chữ; 23 s đã bỏ mây/nắng tại cảnh sổ, có giấy sau chữ để đọc rõ hơn.

| Nhóm | Kết quả vòng1 |
|---|---|
| Hook trong3s khi tắt tiếng | Đạt: người đưa tin + quầy trống + tiêu đề rõ. |
| Safe zone và số dòng | Chữ chính nằm trong x60–900,y250–1470; các frame đã xem phụ đề tối đa2 dòng, cỡ44px. Chưa quét tất cả cue trên bản cuối. |
| DNS và routing | Đạt trên frame68s: hai ô tách rời, “ở đâu” và “chọn đường”; không có câu DNS chọn đường. |
| Phân cấp và authoritative | Đạt ý nghĩa trên51s: ba tầng `.`, `com`, `example.com`; hai referral; bản ghi đích điểm đỏ; sổ đình gộp hai tầng trên. Cần sửa Q1/Q2. |
| Sổ đình và trang làng | Đạt ý nghĩa trên23s: sổ đình ghi hỏi xóm Gốm; trang làng ghi đầu bến; không có địa chỉ quầy trong sổ đình. |
| TTL và dữ liệu cũ | Đạt ý nghĩa trên59/64s: tối đa; bản gốc mới đối chiếu cache cũ; đồng hồ cát chưa cạn. |
| Teaser | Không nói DNS không xử lý được thay đổi nhanh; cần bổ sung bình gốm đang mất(Q3). |
| Outro và disclaimer | 80s có “Làng hư cấu”, “Giọng đọc TTS” và phụ đề nguyên câu outro. |
| PII | Không thấy PII, IP riêng hay màn hình terminal trên17 khung đã xem. |
| Codec, độ dài, loudness, clipping | Chờ MP4 cuối; `vo.json` tổng81,02s, `content.json` timeline81,82s. |
| Metadata, nguồn A, licenses | Chờ publish.md và LICENSES hoàn thiện. |

## Điều kiện re-check

Sửa Q1–Q4; xem lại hình tại các mốc trên và các pha chuyển; đo MP4 cuối bằng ffprobe/loudnorm; kiểm SRT khớp nguyên văn; kiểm mô tả/license. Q5 là style minor có thể giải quyết hoặc ghi nhận. Q6 chưa thể tự đánh dấu đã nghe. Chỉ pass khi có đủ bằng chứng theo checklist repository.

## Re-check cuối — 2026-11-03

### Kết quả sửa

- **Q1 resolved:** reviewer xem17 khung v2; thư ở8s đã kín cạnh trái, nhà ở5s kín tường, sách/trang kín mép. Nguồn `print.js` riêng tập đã sửa đường bao đóng; không sửa engine chung.
- **Q2 resolved:** root ở51s giữ nguyên viền; v3 tại59s TTL nằm ở tâm trang, không che cạnh trên. Mask giấy chỉ áp dụng sau chữ cần tránh spine/đường đi. v3 tại5/8s tên làng và thư đọc rõ; `cache` tại59s không bị spine cắt.
- **Q3 resolved:** thấy rõ ba bình gốm trên quầy ở8/12/72/77s v2; teaser có hàng ở quầy mở, phên đóng ở quầy bên.
- **Q4 resolved:** tự chạy `node video/tools/check-layout.mjs` từ repo bằng đường dẫn đầy đủ:29 cue,0 cue quá2 dòng,0 cue dưới1,2s,0 cue overlap; render đủ17nhịp. Ghép cue của từng beat khớp nguyên văn `content.json`/VO metadata. SRT có29cue, text từng cue khớp `cues.json`100%.
- **Q5 resolved:** các tiêu đề chính dùng Alfa Slab One64px; body Noto Serif48px, phụ đề44px.
- Nhãn “trang cũ” ở30s đã xuống dưới đồng hồ; reviewer **tự trích từ MP4 cuối** `exports/stills-v3/final-30.jpg` để xác nhận không còn chạm chữ.

### MP4 cuối được kiểm độc lập

File: `exports/2026-031-ds31-thu-gui-lang-khong-biet-duong.vi.all.mp4`.

| Phép kiểm | Bằng chứng |
|---|---|
| `ffprobe` | H.264 High, yuv420p,1080×1920,24/1fps; AAC48.000Hz stereo;81,833333s;15.143.307bytes.24fps đúng ngoại lệ Lemo dự án. |
| Loudness đo lại trên AAC cuối bằng `ffmpeg -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json` | **input_i −14,05LUFS; input_tp −1,70dBTP; input_lra1,70LU**. Đạt mục tiêu khoảng−14LUFS, true peak≤−1dBTP. Đây là giá trị input của bản cuối, không lấy output của phép normalize thử. |
| Quét đen toàn bộ | `ffmpeg -vf blackdetect=d=0.1:pix_th=0.10 -an -f null -` xử lý1964frame,exit0,không phát hiện khoảng đen. Không thay thế kiểm nhấp nháy/thẩm mỹ bằng mắt. |
| Hình từ chính MP4 | Xem `exports/contact-sheet.jpg` với đủ17nhịp (mốc1,50;4,92;8,58;12,16;15,82;21,24;29,70;34,24;37,58;42,76;48,02;57,04;64,14;68,52;72,90;76,64;80,20s). Hình đã hiện đủ; không thấy đường bao hở/cụt/xén; không thấy lỗi mới. Cộng với17frame v2 và5/8/59s v3 xem ở độ phân giải gốc. |
| Kết | Tự trích `exports/stills-v3/final-80.jpg`: ấn đỏ, hai disclaimer và phụ đề nguyên câu outro. Không có watermark/ký tên thư viện. |
| Mô tả và giấy phép | `publish.md` có chân mô tả làng hư cấu/TTS cho YouTube/Facebook/TikTok; caption TikTok giữ RFC1034, mô tả dài có4nguồn hạngA; không có chỉ dẫn bỏ hết nguồn. LICENSES ghi font/OFL, engine/MIT, mẫu nhạc/CC0, TTS/quyền đã xác nhận và SFX dự án. Metadata vẫn là nháp chờQA. |

### Phần chưa thể kết luận

**Q6 vẫn mở.** Reviewer không có khả năng nghe trực tiếp toàn bộ âm thanh trong session. ASR chỉ hỗ trợ tìm chỗ cần nghe, không thay thế yêu cầu `series/dinh-sinh/voice.md` và `.claude/agents/qa-reviewer.md` phải nghe toàn bộ VO. Chưa xác nhận bằng tai phát âm DNS/zone/delegation/authoritative/resolver/TTL/cache, các nghi vấn từ đồng âm hay việc nhạc lấn giọng ở từng câu. Mức âm lượng tổng thể đã đạt nhưng không chứng minh từng từ được đọc đúng.

**Gate để pending, stage qa.** Không chuyển publish-ready; không publish. Cần nghe toàn bộ video cuối, chú ý các beat1–6,11,14,16 và xác nhận hoặc sửa những chỗ đọc sai thực tế, rồi QA ghi kết quả nghe trước khi pass.
