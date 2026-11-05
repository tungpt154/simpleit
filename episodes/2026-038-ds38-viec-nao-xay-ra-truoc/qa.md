# QA hiện hành — v1.5 sau phản hồi người xem, 79.083333s

Ngày2026-11-05. Reviewer độc lập. **Gate: pending** — delta đã kiểm, chưa nghe/xem full-speed toàn bộ bản cuối. Không xác nhận đã nghe bằng tai. Mọi mốc89.75s ở các báo cáo bên dưới là lịch sử bản đã thay thế.

## Bản hiện hành và phép đo độc lập

- Script v1.5 fact-check passed, SHA-256 `bc60ec03d77f7358cf976a5c786f9fbe9368164b2447ab40a9532fe6ff3b88bc`.
- MP4 `exports/2026-038-ds38-viec-nao-xay-ra-truoc.vi.all.mp4`; SHA-256 **`b5c4843560cb0fe8fd0612af772951cef3360072d3a331ce78f2b4de2f0421f1`**.
- Bản review `exports/revisions/v1.5.vi.all.mp4` đã so bytes độc lập: giống hệt MP4 trên.
- FFprobe: **79.083333s,1898frame,H.264,1080×1920,24fps,AAC48kHz stereo**. Đạt spec Lemo và độ dài mục tiêu.
- FFmpeg ebur128: **-14.0LUFS,LRA2.9LU,true peak-1.8dBFS**. Không clip theo đo máy; cân bằng nghe thực tế chưa xác nhận bằng tai.
- VO total **78.58s**, `reading_holds_after_beats: {}`. Tự tính mọi khoảng nghỉ giữa beat1–13 đều **0.30s**, beat14→outro **0.60s** theo câu chốt cố định. Đặc biệt8→9,9→10,10→11 đều0.30s; không còn các khoảng giữ đọc dài của v1.4.
- Đối chiếu độc lập14dòng script→VO exact sau bỏ markup/tiếng mõ;15beat VO→caption exact;38cue, tối thiểu1.20s,0cue chồng.
- Bố cục theo báo cáo producer final:224pha,0layout errors,0tight,38cue không quá2dòng. Lần chạy lại localhost của reviewer bị hết hạn ở automatic permission review, chưa thực thi; **không coi báo cáo producer là một lần chạy độc lập mới**. Dùng kiểm mắt delta và phép đo độc lập nêu trên, không lặp vô hạn phép đo đã có.

## Delta đã kiểm

| Nhịp | Nội dung hiện hành | Kết quả |
|---|---|---|
| 2 | “Mỗi xóm ghi sổ theo giờ của mình.” | VO/caption đúng scriptv1.5; source không còn lời cũ ở dòng này. XemMP4full-res8s: bản đồ/tuyến Gốm→Chài/không qua trạm rõ, không có ground cắt chữ. |
| 3 | “Giờ xóm Gốm nhanh, giờ xóm Chài chậm.” | Overlay source và chữ trênMP4full-res15s khớp; không collision. Tên giờ Thìn/Tỵ giữ nguyên, không quy đổi giờ đồng hồ. |
| 13 | “Giờ có thể lệch. Nhưng thứ tự phải đúng: gửi trước, nhận sau.” | VO/caption/cartouche source đều khớp; xemMP4full-res67s, chữ rõ, hai sổ gửi2/nhận3 và nhân vật không chồng. Câu chốt mới ngắn hơn, không còn minor câu kết cũ17token. |
| 8–12 | Bỏ khoảng giữ đọc dài, giữ công thức/định nghĩa tĩnh xuyên cảnh | Đúng yêu cầu người xem: không tự thêm lại khoảng dừng để xử lý tốc độ đọc. XemMP4full-res43/48/53/59/64s: luật max+1, happened-before, chiều đảo sai, concurrent và đường gửi2→nhận3→vá4 vẫn đủ và đúng hướng. Cạnh thư không bị bỏ ởbeat10; không thêm cạnh thư gửi2→vá4 trực tiếp. |
| Outro | Câu kêu gọi và hai disclaimer | Xemfull-res77s: làng hư cấu/TTS rõ, caption hiện. Nội dung outro nối đầy đủ vàoSRT. |

Đã trích frame1s của bản này vào `exports/qa-v15/`; các mẫu full-res thực sự xem trong delta: **8,15,43,48,53,59,64,67,77s**. Không tuyên bố đã nhìn từng frame1s hoặc xem/nghe full-speed toàn phim. Mép hình/nhãn/sơ đồ ở các mẫu không thấy nét bị xén hoặc chồng ngoài ý đồ. Các phần không đổi kế thừa vòng kiểm trước, mốc mới dùng bảng bên dưới.

## Metadata

Rà lại publish.mdv1.5:4lần chân mô tả hư cấu/TTS nguyên văn;3URL đều thuộc research/sources.md tập38; không còn mốc89.75/89.24/85.74/76.66/80.64 cũ; gate pending khớpstatus. Copyreview byte-identical. Không có lỗi metadata mới trong phạm vi rà văn bản.

## Việc còn mở để passed

- **Nghe/xem liền toàn bộ0–79.083333s** bản hash trên. ASR và đo máy không thay thế nghe tai; bốn thuật ngữ mới vẫn ear?.
- Mốc nghe mới: hook0–3.52; nhịp2 **3.82–10.06** (theo giờ của mình); nhịp3 **10.36–17.16** (giờ xóm Gốm/Chài); Cam20.40–29.76; gửi/nhận30.06–38.70; Lamport/logical clock42.50–46.90; happened-before47.20–50.88; điều kiện/chiều ngược51.18–57.82; vector clock58.12–61.80; giới hạn ảnh hưởng62.10–66.02; câu chốt mới66.32–69.68; teaser69.98–75.66; outro76.26–78.58.
- PhầnEngineering8/9/10 nay đọc gọn theo yêu cầu người xem, text tĩnh đủ nội dung nhưng dày. Xem trên điện thoại để xác nhận dễ theo dõi; **không duy trì major cần thêm holds của vòng cũ như yêu cầu hiện hành**.
- Minor không đổi: luật nhận ởbeat5 nhiều chữ trong2.42s; một số title48px theo bố cục series; ngắt caption đôi chỗ giữa mệnh đề. Rà khi xem thực tế; không tự đổi thời lượng/nội dung ngoài feedback.
- Hoàn tất lượt xem chuyển cảnh và nét hình toàn phim ở kích thước đủ lớn; thử safezone/encode24fps trong bản nháp trên nền tảng trước đăng.

---

# Lịch sử QA v1.4 — bản89.75s, không dùng mốc cũ cho v1.5

# QA hiện hành — bản 89.75s sau sửa

Ngày 2026-11-05. Reviewer độc lập. **Gate: pending** — các major vòng 1 đã đóng trong phạm vi kiểm lại; cần lượt xem/nghe liên tục toàn bộ bản cuối trước khi passed. Không xác nhận đã nghe bằng tai.

- File: `exports/2026-038-ds38-viec-nao-xay-ra-truoc.vi.all.mp4`.
- SHA-256 bản hiện hành: `f4ae7499a9895356c65d5f0671ce4a73eb2541fcf8de446e3d5a9453dda4b6cf`.
- FFprobe độc lập bản cuối: **89.750000s**, H.264 **1080×1920, 24fps**, AAC **48kHz stereo**. Đúng ngoại lệ Lemo, đạt mục tiêu70–90s.
- FFmpeg ebur128 độc lập bản cuối: **-14.0 LUFS**, LRA **4.5LU**, true peak **-1.6dBFS**; không clip theo đo máy. Chưa xác nhận cân bằng nhạc/giọng bằng tai.
- Chạy layout checker độc lập sau sửa: **224 pha, 0 layout errors, 0 tight, 38caption, 0 quá2dòng, 0 dưới1.2s, 0 cue overlap**.
- VO mới89.24s gồm khoảng giữ hình đọc;38cue nối nguyên văn đủ15beat, chữ14dòng chính khớp script v1.4, outro khớp câu cố định. Khoảng giữ chỉ thêm im lặng, không đổi mẫu tiếng nói.

## Đóng major vòng 1

| ID | Kết quả kiểm lại |
|---|---|
| Q1 | Đã đóng: cạnh gửi2→nhận3 giữ ở beat10; kéo1/đóng3 được đánh đỏ riêng. Hướng thời gian có đầu mũi tên. Xem MP4 ở61s và source timeline(). |
| Q2 | Đã đóng major: hai công thức + credit hiện tĩnh toàn beat8 (~8.2s), happened-before tĩnh beat9 (~6.98s); công thức đúng/chiều sai/giới hạn đồng thời tĩnh toàn beat10 (~10.94s); vector clock và giới hạn ẩn dụ không còn đổi hai trang giữa câu. Đã xem full-res MP447/54/61/70/74s. Beat9 còn hơi dày chữ nhưng không còn tốc độ đổi trang gây mất đọc. |
| Q3 | Đã đóng: bỏ ground ở beat2; xem full-res still6s sau sửa, chữ không qua trạm nằm trên nền trống. |
| Q4 | Đã đóng: phong bì mới có nếp gấp ở trên, số ở phần dưới. Xem full-res still35s và **frame40s trích từ MP4 hash hiện hành** (`exports/qa-id7-final.jpg`), chữ2 không chạm nếp gấp hoặc mép phong bì. |

Nhịp12 vẫn giữ đường gửi2→nhận3→vá4 qua nhận; không thêm cạnh thư gửi2→vá4. Xem MP474s. Các mẫu nét đầy đủ sau sửa đã soát: nhà/thuyền6s, thư/sổ35s, thư/trống40s, đồ thị47/54/61/70/74s, conấn/disclaimer87/89s; không thấy nét bị xén ngoài ý đồ. Các vùng art được gắn bg để biểu diễn cạnh kết nối được kiểm mắt tại các mẫu này.

## Metadata đăng bài đã rà

`publish.md` giữ trạng thái QA pending đúng status.yaml; đủ4lần chân mô tả hư cấu/TTS nguyên văn (mục chung +3nền tảng). BaURL đều có trong research/sources.md tập38, mọi caption giữ ít nhấtS1 hạngA, hashtag đúng5–6thẻ và #chuyenlangdinhsinh đứngđầu; chỉ #Shorts viết hoa. published vẫn trống. Số đo kỹ thuật khớp bản89.75s. Không có lỗimetadata mở trong phạm vi rà văn bản.

## Minor còn mở

- **20.24–29.90s (beat5):** luật nhận11token hiện khoảng2.42s, ngắn hơn tham khảo3.3s; lời đọc/visual que đếm hỗ trợ nhưng nên xác nhận khi xem trên điện thoại.
- **76.66–80.64s (beat13):** câu kết17token hiện khoảng3.98s, ngắn hơn tham khảo5.1s. Câu cũng được đọc nguyên văn; cân nhắc giữ lâu hơn nếu người xem thấy gấp. Hiện tổng89.75s sát trần, không tự kéo dài vượt90s.
- Một số title dùng48px theo bố cục series; thấp hơn mức64px gợi ý chung. Nội dung chính>=44px, công thức36px theo ngoại lệ code. Các mẫu đã xem đọc được ở full-res; cần thử trên màn hình điện thoại.
- Ngắt caption theo cụm đôi chỗ còn cắt giữa mệnh đề (ví dụ beat6 “thành” / “ba”), chữ không thiếu. Có thể cải thiện khi làm lượt nghe cuối.

## Checklist để đóng gate

1. Xem/nghe liên tục **toàn bộ0–89.75s** bản hash trên; kiểm nhạc không lấn lời, nhịp ngắt và phụ đề theo tiếng nói. ASR không đủ thay thế bước nghe này.
2. Chú ý hook0–3.52s; Cam bày cách/nhận thư20.24–29.60s; Lamport/logical clock42.34–46.74s; happened-before50.54–54.22s; vector clock68.46–72.14s; giới hạn72.44–76.36s; teaser80.64–86.32s; outro86.92–89.24s. Bốn thuật ngữ trong pronunciation.tsv vẫn `ear?`; chỉ đổi trạng thái sau kiểm thực tế.
3. Soát toàn bộ chuỗi frame0.5–1s và các chuyển cảnh ở độ phân giải đủ lớn. Đã trích frame1s cả phim và kiểm full-res các mẫu ghi trên; **chưa xác nhận đã nhìn từng frame1s hoặc xem full-speed toàn bộ**. Không coi layout224pha là thay thế kiểm mắt.
4. Kiểm ba caption đăng bài giữ chân mô tả hư cấu/TTS và tối thiểu1nguồnA; đối chiếu publish.md cuối cùng với status.yaml. Xem bản nháp trên điện thoại để kiểm safezone và encode24fps.

---

# Lịch sử vòng 1 — bản 86.541667s (đã thay thế)

# QA độc lập — tập 38

Ngày: 2026-11-05. Reviewer độc lập với người viết/dựng. **Kết quả vòng 1: failed** (các major đang được producer sửa). Báo cáo này đo bản MP4 86.541667s, SHA-256 `652eb2ef4bb7040a0a1a47a25ccdb7af35fa6eea6529d2bf9881d84ed0dad877`; cần kiểm lại bản render sau sửa.

## Đã kiểm

- Script v1.4 fact-check passed → 14 dòng VO khớp nguyên văn khi bỏ markup/tiếng mõ; 15 beat (gồm outro) nối caption khớp đủ chữ. 38 cue, tối thiểu 1.2s, không chồng cue.
- FFprobe: H.264 1080×1920, 24/1 fps (ngoại lệ Lemo), AAC 48kHz stereo; 86.541667s, trong mục tiêu 70–90s.
- FFmpeg ebur128: **-14.0 LUFS**, LRA **4.3 LU**, true peak **-1.6 dBFS**, không clip theo đo máy.
- Layout report producer: 224 pha, 0 errors/0 tight; không thay thế kiểm mắt vì một số nền/diagram được loại khỏi bounding-box checks.
- Trích MP4 mỗi 1s vào `exports/qa-frames/`. Đã xem full-res các mẫu 1s,6s,12s,23s,35s,46s,54s,60s,67s,72s,77s,84s. Cạnh hình sổ/nhân vật/trống/nhà/flood/ấn ở các mẫu khép kín, không thấy nét bị cắt ngoài ý đồ. Hook rõ trước 3s. Disclaimer làng hư cấu/TTS hiện ở outro.
- Nhịp12: đường gửi2→nhận3→vá4 đi qua nhận; không vẽ cạnh thư gửi2→vá4 trực tiếp. Đúng hạn chế ẩn dụ.

## Lỗi đã chuyển producer

| ID | Mức | Mốc | Lỗi / đề xuất |
|---|---|---|---|
| Q1 | major | 54.02–64.96s, beat10 | Cạnh gửi2→nhận3 bị bỏ khỏi đồ thị ở nhịp10 (`if(id!==10)`), trong khi script chỉ nói cặp kéo1/đóng3 không liên quan. Giữ cạnh thư và highlight riêng cặp concurrent. |
| Q2 | major | beat8,9,10,12 | Overlay quá nhiều chữ so với thời gian: beat8 công thức+credit 27 token/3.35s (~8.1s theo nội quy); beat9 11/14 token mỗi2.49s; beat10 18 token/3.65s; beat12 định nghĩa11 token/2.11s. Giữ các luật/định nghĩa ổn định xuyên nhịp hoặc giảm đổi trang, chia thông tin vào vùng sơ đồ. |
| Q3 | major | ~6s, beat2 | Chữ “không qua trạm” y1250 bị đường ground y1235 đi xuyên. Dời chữ hoặc bỏ/dời đường nền ở cảnh này. Layout bỏ qua nền nên không bắt lỗi. |
| Q4 | major | ~35s, beat6 | Nét gấp chữ V trên thư đi qua đáy con số2. Chừa vùng trống cho chữ số, dời fold lên phần trên phong bì. |
| Q5 | minor | beat5/13 | Luật nhận11 token/2.42s, câu kết17 token/3.98s ngắn hơn tham khảo0.3s/token. Ưu tiên giữ câu/luật xuyên cảnh để người xem đọc lại. |

## Việc chưa xác nhận

- Chưa nghe bằng tai toàn bộ bản cuối. ASR không thay thế bước này; local pronunciation có `Lamport`, `logical clock`, `happened-before`, `vector clock` ở trạng thái `ear?`. ASR hiện có sai lệch tên xóm và chữ thường, không đủ bằng chứng kết luận giọng sai. Cần nghe cả tập, đặc biệt 0–3.52s hook; 20.24–29.6s Cam bày cách/nhận thư; 42.34–52.72s Lamport/logical clock/happened-before; 64.96–72.86s vector clock/giới hạn ảnh hưởng; 77.14–85.74s teaser/outro.
- Chưa xem đủ tất cả frame 1s và chuyển cảnh bản sau sửa. Không đánh dấu khả năng xem passed chỉ từ các mẫu.
- Chưa kiểm publish metadata cuối cùng.

Giữ gate failed cho tới khi major được sửa; sau sửa chỉ có thể chuyển pending khi còn bước nghe toàn bộ chưa hoàn tất.
