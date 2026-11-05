# QA delta phát âm NTP — bản hiện hành 80.25s

Ngày2026-11-05. QA độc lập với producer. MP4 hiện hành SHA256 `3c673c5abb3a7dd84d01260acd01c1f07b9689af8bf95b9e18ac108af4b676a6`. Báo cáo80.00s/79.458s bên dưới là lịch sử, không dùng mốc cũ cho bản mới.

**Gate: pending nghe tai bản mới.** Người dùng xác nhận bản trước đọc NTP sai thành “NT phê”; producer đã thu lại beat9 theo override riêng tập `NTP → en ti pi`. QA không có năng lực nghe tai; không tự xác nhận âm đọc đã đạt.

- `pronunciation.tsv`: NTP/en ti pi, trạng thái ear? đúng yêu cầu. `vo.json` beat9 `tts_text` có **en ti pi**, `text` vẫn **NTP**. VO79.46s, beat9 bắt đầu41.12s dài6.56s; phần sau dịch+.24s.
- ASR mới beat9 nhận **NTP** thay vì “nở tề phề”; đây là bằng chứng sơ bộ cải thiện, không thay thế nghe tai.
- Caption beat9 gồm3cue (41.12–43.78,43.78–46.11,46.11–47.92s), vẫn viết **NTP**, không đưa “en ti pi” lên hình. Ghép37cue theo15beat khớp nguyên văn VO chuẩn; SRT captions và exports giống từng byte.
- Xem full-res frame MP4 mới `qa-beat-09.jpg`: title và phụ đề đều **NTP**, bố cục rõ.
- Chạy lại layout độc lập:224trạng thái,0layout errors,0tight;37caption,0>2lines,0<1.2s,0cue overlap.
- FFprobe độc lập: **80.250000s**,1926frames,H2641080×1920,24fps,AAC48kHz stereo. FFmpeg ebur128: **-14.0LUFS**,LRA2.0LU,peak **-1.6dBFS**. Đạt spec đo máy.
- Không xác nhận major mới trong phạm vi đổi phát âm. Minor/giới hạn về caption ngắt cụm,title48px và xem/nghe liên tục vẫn giữ từ vòng trước.

## Nghe bản hiện hành

Nghe toàn bộ0–80.25s; ưu tiên **41.12–47.68s**, nhất là chữ NTP ở đầu câu: phải là **en ti pi**, không “NT phê”. Nghe cả câu để không có nuốt chữ/tiếng lạ/nhạc lấn. Mốc các phần sau hiện hành: sequencer52.92–61.56s; câu kết68.48–72.64s; teaser72.94–76.54s; outro77.14–79.46s. Các đoạn xóm Chợ6.92–13.40 và22.46–29.50s không đổi.

Chỉ đóng gate sau lượt nghe/xem bắt buộc. QA delta này không nghe tai, chỉ đọc dữ liệu/chạy kiểm/xem1frame đổi phát âm.

---

## Lịch sử trước khi sửa phát âm NTP

# QA delta v1.5 — xóm Chợ là bên gửi thư

Ngày 2026-11-05. Reviewer độc lập với producer. **Bản hiện hành là MP4 80.00s**, SHA256 `dd71bed240b777e5a6ae7c510522989d1315f4b13bb05251194a818d419de87a`. Báo cáo phía dưới chỉ là lịch sử bản 79.458333s, không dùng mốc cũ để nghe bản mới.

**Gate: pending — vẫn cần xem/nghe liên tục toàn bộ bản cuối.** Không xác nhận đã nghe bằng tai; ASR không thay thế yêu cầu này.

## Kết quả kiểm bản mới

- Script v1.5 và VO mới: beat3/6 đổi người gửi từ Đình Sinh sang xóm Chợ; không thay đổi khái niệm kỹ thuật. VO tổng79.22s.
- Đọc code art và xem full-res frame trích **MP4 mới** `qa-beat-01,03,04,06.jpg`: mọi nhãn bên gửi đều **xóm Chợ**, đối chiếu xóm Chè; không còn nhãn Đình Sinh ở các hình này. Chữ rõ, không thấy collision.
- `content.json`, VO và captions nối từng beat khớp đủ15 beat;37 cue. ASR mới beat3 nhận đúng “thư xóm chợ ghi giờ mão…xóm chợ trước”; beat6 nhận “xóm trợ số1” (gần âm), không đủ để kết luận lỗi giọng. Beat3 vẫn nhận sai “Mười bao gạo” thành “Với báo gạo”; cần nghe tai.
- Chạy lại layout checker độc lập: **224 trạng thái,0 layout errors,0 tight,37 captions,0 >2 lines,0 <1.2s,0 cue overlaps**. Một phép so số thực thuần thấy outro1.1999999999999886s; đây là sai số float của1.2s, không phải lỗi cue.
- FFprobe độc lập bản mới: **80.000000s**, H2641080×1920,24fps,AAC48kHz stereo; đúng ngoại lệ Lemo và độ dài mục tiêu.
- FFmpeg ebur128 độc lập: **-14.0 LUFS**,LRA2.0LU,true peak **-1.7dBFS**. Không clip theo đo máy.
- Minor về ngắt cụm caption và cỡ title48px từ vòng trước còn giữ. Không có blocker/major mới được xác nhận trong phạm vi delta.

## Mốc nghe hiện hành (bản80s)

Nghe toàn bộ bản cuối từ0–80s, đặc biệt:

- **6.92–13.40s**: “Mười bao gạo…thư xóm Chợ…xóm Chợ trước”.
- **22.46–29.50s**: “xóm Chợ số một, xóm Chè số hai”.
- **35.62–47.44s**: clock skew/NTP và tiếng mõ mở Engineering tại35.62s.
- **52.68–61.32s**: sequencer/thứ tự nhận/cố định/dễ nghẽn.
- **68.24–76.30s**: câu kết và teaser “Nhưng rồi…”.
- **76.90–79.22s**: outro đúng đủ câu, kết thúc sạch; disclaimer đã hiện.

Giới hạn: delta này xem4frame phần đổi tên, kiểm toàn bộ224trạng thái bố cục bằng máy, kiểm nội dung/caption bằng văn bản và ASR. Chưa xem lại toàn bộ chuyển động/frame0.5–1s hoặc nghe tai. **Giữ QA pending**, chỉ đóng sau lượt xem/nghe bắt buộc.

---

## Lịch sử QA — bản trước v1.5 (79.458333s)

# QA độc lập — ds37

Ngày: 2026-11-05. Reviewer: agent qa độc lập với người viết/dựng.

**Gate hiện tại: pending.** Đã kiểm kỹ thuật và mẫu hình bản MP4 79.458333s. Không coi ASR là nghe tai; bắt buộc nghe hết bản cuối theo voice.md trước khi đổi gate passed.

## Đã kiểm sơ bộ

- `vo.json`: Thanh Bình, tổng 78.66s. 14 dòng lời đọc khớp nguyên văn script sau khi bỏ markup/tiếng mõ; outro đúng câu cố định.
- `video/cues.json`: 37 cue; ghép theo từng beat khớp toàn bộ 15 beat VO; không cue dưới 1.2s. Chưa kiểm chữ trên video.
- `publish.md`: chân mô tả làng hư cấu + TTS nguyên văn đủ 3 nền tảng.
- VO raw đo FFmpeg ebur128: -20.0 LUFS, LRA 2.2 LU, true peak -2.0 dBFS. Đây chưa phải mix cuối; phải đo MP4 cuối.
- Whisper medium local nhận đúng `sequencer`, nhận `clock skill` và `nở tề phề` cho clock skew/NTP. ASR nhận sai dày cả từ Việt thường, nên không đủ bằng chứng kết luận TTS lỗi. `skew` có trong pronunciation.tsv, nguyên cụm `clock skew`, `NTP`, `sequencer` chưa có. Không tự sửa audio/script trong QA.
- Đã nhắc production chuyển mõ từ beat7 (template ds36) sang beat8 (35.06s), và nhãn cố định `có hệ thống` cạnh interval ở beat12 để tách khỏi diễn giải NTP. Cần xác nhận trên bản cuối.

## Nghe tai cần hoàn tất

Nghe toàn bộ MP4 cuối: từ đầu đến outro. Ưu tiên kiểm các đoạn ASR không chắc:

- 6.92–16.26s: mười bao gạo, xóm Chè, giờ Thìn/Mão, gửi trước.
- 35.06–46.88s: clock skew, NTP, “không xoá hẳn”.
- 52.12–60.76s: sequencer, thứ tự nhận khác thứ tự gửi, cố định/dễ nghẽn.
- 67.68–75.74s: câu kết “Mỗi xóm một cái trống…” và teaser “Nhưng rồi…”.
- 76.34–78.66s: outro đúng đủ câu, không tiếng lạ cuối câu, nhạc không lấn lời.

## Bản render cuối

File: `exports/2026-037-ds37-trong-xom-nao-gio-xom-ay.vi.all.mp4`.

- FFprobe độc lập: H.264, 1080×1920, 24/1 fps (ngoại lệ Lemo), AAC stereo 48kHz, 79.458333s. Đạt mục tiêu 70–90s.
- FFmpeg ebur128 độc lập: **-14.0 LUFS**, LRA **2.0 LU**, true peak **-1.7 dBFS**; đạt mục tiêu không clip. Chưa có tai nghe để xác nhận cảm giác nhạc/giọng.
- Chạy độc lập `node video/tools/check-layout.mjs` sau escalated localhost: **37 captions; >2 lines 0; <1.2s 0; cue overlaps 0; layout frames 224; layout errors 0; tight 0**.
- Xem still đúng 1080×1920 ở 1, 10, 26, 38, 49, 55, 64, 70, 74, 77s; xem thêm frame trích MP4 `qa-beat-02,04,05,07,09,12,15.jpg` ở full resolution. Không thấy chồng chữ/hình ngoài ý đồ ở mẫu đã xem. Hook tắt tiếng rõ; NTP giảm lệch, không về 0; interval có nhãn “có hệ thống”; disclaimer và outro hiện đủ.
- Xác nhận code và `audio-design.json`: mõ ở **35.06s**, beat8, đúng điểm chuyển Engineering. Chưa xác nhận bằng tai.
- Không có code, tên sản phẩm hay PII trong các mẫu đã xem. Mười bao gạo là số minh hoạ hư cấu.
- `assets/LICENSES.md` có. Phụ đề xuất kèm MP4 có; nội dung captions ghép khớp lời chuẩn.

## Lỗi nhỏ và giới hạn

- Minor M1: nhiều cue ngắt giữa cụm, ví dụ “Mỗi xóm / một”, “xóm Chè số / hai”, “sai tối đa bao / nhiêu”; không mất chữ và giữ ≥1.2s, nhưng đọc chưa tự nhiên. Có thể cân lại ranh giới câu khi chỉnh sau.
- Minor M2: title đa số 48px, nhãn 42–54px, nhỏ hơn chuẩn title ≥64px nội bộ ở vài beat. Chữ vẫn rõ ở mẫu full-res; cần kiểm trên điện thoại.
- Visual giản lược so với script: năm trống thay năm người đánh; số1/số2 nằm ô dưới trạm thay động tác viết lên từng thư; teaser hai người trên thuyền tĩnh. VO và nhãn vẫn diễn đạt đúng thứ tự gửi/nhận. Không xem đây là lỗi kỹ thuật nội dung.
- QA không xem toàn bộ video chuyển động hoặc từng frame ở mật độ 0.5–1s; các mẫu trên cộng 224 trạng thái layout không thay thế được lượt xem liên tục. Chưa xác minh đồng bộ phụ đề bằng nghe tai.

**Kết luận: 0 blocker/major được xác nhận trong phạm vi đã kiểm; 2 nhóm minor. QA giữ pending cho lượt xem/nghe toàn bộ bản cuối, đặc biệt các đoạn đã liệt kê. Không đánh dấu publish-ready cho đến khi bước nghe bắt buộc hoàn tất.**
