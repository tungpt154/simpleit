# QA — tập 54 «Không quay lại được»

## QA lần 1 (2026-11-10) — bản MD5 `66b8299e60daa9758ca5fa159b5df2dd`

**Kết quả: PENDING — chờ người nghe VO + bản mix.** Hình và kỹ thuật: **0 blocker, 0 major, 5 minor**. Gate **không được `passed`** vì VO/mix chưa ai nghe (không có công cụ nghe; ASR chỉ để ước, không thay cho nghe). Không có lỗi nào bắt buộc `failed`.

Người kiểm độc lập, chỉ đọc và đo, không sửa video/script/storyboard. Kết quả chỉ áp dụng cho hash trên.

### Kỹ thuật (tự đo trên chính file mp4)
- MD5 khớp `exports/render-log.json`. `ffprobe`: H.264 yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo, `docs/04` + `docs/06`; chưa xác nhận với từng nền tảng, nên đăng nháp trước), AAC 48 kHz stereo; video 78,750 s, audio 78,749 s. **≤ 90 s đạt** (lề 11,25 s). Đuôi sau cue outro (hết ~78,5 s) còn ~0,25 s, không cắt.
- `ebur128`: **−14,0 LUFS** tích hợp, LRA 2,8 LU, **true peak −1,7 dBFS** (không clip).
- `layout-check.json` (người dựng chạy, chỉ tham khảo): 33 cue (khớp SRT 33 cue), 0 cue > 2 dòng, 0 cue < 1,2 s, 0 chồng cue, 14 nhịp, 0 lỗi lệch tâm (≤ 1 px), 0 tràn plaque.
- `tools/check-sync.py` chạy lại: cue lệch lời đọc: nhịp 10 cue 1 +0,12 s, nhịp 13 +0,14 s, các cue khác 0,00 s (số +0,47/+0,42 s ở nhịp 4 như producer báo không xuất hiện ở lần chạy này; xem mục minor M5). Mọi lệch ≤ 0,25 s.
- Số âm tiết: 301 theo header script (không chạy lại).

### Nội dung
- **Chữ ↔ script v1.2**: tiêu đề/cartouche/nhãn 13 nhịp + outro khớp cột On-screen (kể cả «(lúc đầu, trước khi chuyển; vai đổi qua mỗi đợt)», ⚠, `blue`/`green`, `rollback`, `shared data`, `database`, `DNS`, `TTL`, «dùng đến ngày…»). Không có số liệu, không có code, không có chữ «canary» ở bất kỳ frame nào.
- **Phụ đề ↔ script**: ghép 33 cue theo nhịp, khớp từng chữ VO của 13 nhịp + câu outro «Follow kênh và ấn thích để không bỏ lỡ video mới!» (nhịp 7 bỏ ghi chú «(tiếng mõ)» đúng ý). Dấu «xóm» đúng v1.2.
- **Hình ↔ script/fact-check**: F4 đạt (nhịp 4: vài người làng mua thử ở dãy mới đóng với khách, cả hàng khách đổi hướng sau; sau đó đổi tay, khách về dãy cũ). F5 đạt (nhịp 7 có dòng vai lúc đầu; nhịp 8 mũi tên green→blue, khối blue bị gạch thành khung nét đứt). G1 đạt (nhịp 10: đèn «thêm» là vòng viền mảnh kèm chữ «thường», đèn «bỏ bớt» đỏ). F6d đạt (người chỉ lối đứng đầu chợ, DNS là trang «dùng đến ngày…»/TTL, không vẽ người chỉ lối thành sổ). Nhịp 3 chú Tào/quả cân không xuất hiện trong lời đọc (hình chi tiết nhỏ, không phát hiện lỗi). Nhãn opinion: nhịp 12 là câu kết series dạng trích dẫn, đúng script.
- **Outro**: có `Làng Đình Sinh là làng hư cấu` và `Giọng đọc được tạo bằng TTS`, con ấn giữa x=540.
- **Mô tả video (dòng TTS + dòng «làng hư cấu» + link S1)**: chưa có `publish.md` ở bước này → thuộc `publisher-prep`, ghi nhận cho bước sau, không chặn QA hình.
- **PII/nhạy cảm**: không có (hình vẽ bằng mã, không có terminal/tab/tên thật).
- **Licence**: `assets/LICENSES.md` + `CREDITS.md` khớp asset dùng (VieNeu-TTS Apache-2.0 có xác nhận chủ series 2026-10-26; Lemo engine MIT; font OFL; VCSL/VSCO CC0; SFX tổng hợp). Không asset ngoài danh sách. Dòng «Trạng thái» trong LICENSES đã cập nhật.

### Khả năng xem (trích frame mỗi ~2 s toàn tập + frame nhịp 4, 6, 7, 8, 12, 13 bổ sung; crop độ phân giải đầy đủ vùng nghi ngờ)
- Nhịp 1–13 và outro: tiêu đề, phụ đề, cụm hình chính, hai khung nhịp 11, outro đều đối xứng quanh x=540 (đo bbox cụm nhịp 4 ≈ 184–896, tâm 540). Chữ trong safe zone; không có chữ đè chữ hay chữ tràn plaque; không thấy nhấp nháy.
- Hook rõ trong 3 s (tiêu đề «Quầy mới trục trặc · quầy cũ đã dỡ» + nền đất trống bên phải), hiểu được khi tắt tiếng.
- **Minor M1 (nhịp 4c ~18–20 s, 4d ~21–22 s, nhịp 12 ~69–71 s)**: tay người chỉ lối chạm/chồm lên đầu và vai khách ở dãy mới; đám khách chen sát nhau và đè lên khung quầy. Đây là cảnh «chen chúc» có chủ ý và không che chữ, nhưng nét tay chạm mặt khách; nên nới 8–12 px nếu còn thời gian dựng.
- **Minor M2 (nhịp 6c ~33–34 s)**: người chỉ lối, khách dãy cũ chồng khít lên nhau và lên khung quầy; đọc được nhưng chật.
- **Minor M3 (nhịp 11, ~60–67 s)**: chữ trong khung «hệ thống» rất nhỏ (`blue`/`green` ~22–24 px, «dùng đến ngày…» ~20 px ở 1080 px): khó đọc trên điện thoại; ý chính vẫn truyền được qua dòng nhỏ y 1190–1270 và phụ đề.
- **Minor M4 (nhịp 8 ~43–44 s)**: khoảng ngắn chỉ có tiêu đề «Chuyển ngược về (rollback)» và thân trống (nhịp VO đang mở), chấp nhận được.
- **Minor M5**: `storyboard.md` vẫn ghi mốc ước (~82 s, «chưa có VO») trong khi bản render là 78,75 s với `vo.json` thật; nên đồng bộ lại mốc trong storyboard (không ảnh hưởng video).

### Cần người nghe (không thể kiểm bằng công cụ; chưa đánh dấu passed)
Nghe hết VO trên bản mix, đối chiếu `pronunciation.tsv` (tất cả đang `ear?`):
- Từ ASR báo lệch: **dãy** (dễ thành «giãy»), **dỡ** (dễ «rỡ/giỡ»), **giơ** (tay), **nhưng**, **dãy quầy**, «mà đổi kiểu».
- **blue-green deployment** (nhịp 7) và **DNS** (nhịp 11): đọc cụm tiếng Anh / chữ cái có tự nhiên và dễ hiểu không.
- «Cụ Bá», «người chỉ lối».
- Nhịp ngắt câu (nhịp 6, 8, 11), tiếng mõ (log drum) có lấn lời nhịp 7 không, nhạc nền có lấn lời không, phần SFX chợ nhịp 1/3/4 có che VO không.
Nếu người nghe thấy từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp liên quan, chạy lại QA phần nghe.

### Kết luận
Hình, chữ, phụ đề, kỹ thuật, licence: đạt (0 blocker/major). Gate `qa` giữ **pending** cho đến khi có người nghe xác nhận mục trên; sau đó có thể chuyển `passed` mà không cần dựng lại, trừ khi phát hiện lỗi phát âm.
