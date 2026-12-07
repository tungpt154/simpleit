# TREATMENT — SEC-06 "Hashing và Encryption có giống nhau?" (Lemo-Opuscar · glass-product · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` và mã demo của style (mục "So với DEMO.md" ở cuối được điền sau). Lời đọc: Hải Đăng (VieNeu, `vo.json`: lời hết 81,25 s, outro 81,85–84,65 s). Phim = 84,65 s + đuôi nguội ≈ 1,2 s giữ khung cuối. Kiểm trùng style: `grep -rl glass-product episodes/*/video/TREATMENT.md` chỉ thấy tập này → giữ `glass-product`.

## Chọn style
Giữ `glass-product`. Điều cần thấy của tập là cái **không nhìn thấy** (ruột của hai vật) và **có đường quay lại hay không**. Ngữ pháp thuỷ tinh trả lời trực tiếp: hash = khối thuỷ tinh đặc, kín, không cửa, không lỗ khoá (ánh sáng vào rồi ra thành 64 ô, không có đường lui); encryption = hộp thuỷ tinh mờ (frosted) có khe key, cắm đúng key thì hộp **trong lại** (move gốc "Frost to clear") còn sai key thì vẫn mờ; Base64 = tấm kính trong suốt hoàn toàn (nhìn xuyên được = không giữ bí mật). Ba vật phân biệt bằng **chất liệu**, không bằng màu. Mọi vật là hư cấu, không giống sản phẩm thật, không logo.

Chỗ phải chịu: STYLE.md "không phải slide, không phải HUD", còn tập cần code và nhãn. Giải: code và chữ nằm trên **tấm kính mờ nổi** (cùng chất liệu thanh phụ đề: khung hình thật làm mờ + viền sáng mảnh), nhỏ, và luôn có vật 3D đang chuyển động trong khung. Vật 3D chiếm ≥ 30% diện tích khung ở mọi nhịp có vật; ở B2c (code 6 dòng + hai lưới) vật lùi ra nền sau tấm kính mờ (ánh sáng của vật xuyên qua tấm) và ghi nhận là nhịp thông tin dày.

## Ba cấu trúc ứng viên
1. **Line-up**: ba vật cạnh nhau, so sánh bằng cái gì phát sáng bên trong. Hợp "X khác Y" nhưng ba vật nhỏ trên khung dọc, code không có chỗ, và không có "hành trình". Loại làm xương sống (giữ làm khung kết B7).
2. **Xung đi–về (một xung `hello`)**: một xung sáng `hello` đi vào từng vật; câu hỏi của cả tập là "xung có quay lại được không?". Đường đi giống nhau ở cả ba vật; chỉ **đường về** khác: khối hash — làn về mờ, xung thử đi ngược thì tắt giữa chừng; hộp — đúng key thì hộp trong lại, xung ra; sai key thì xung nảy lại; tấm Base64 — làn về sáng, không cần gì. Mỗi nhịp một vật, một chuyển động chính.
3. **Chồng vật liệu (material stack)**: từ khối đặc → bóc dần thành mờ → thành trong. Đẹp nhưng sai nghĩa (hash không "mờ hơn" encryption; chúng khác loại, không khác độ kín).

**Chọn #2** làm xương sống (xung đi–về), kết bằng khung line-up của #1 ở B7 (hai vật đối xứng quanh x=540: hộp trái, khối phải). Mở bằng hai thẻ đủ thông tin từ frame 0 (quy tắc người dùng số 1); kết "cool down" (ánh sáng nguội dần thành viền dải sáng).

## Logline và cung
Cùng một chữ `hello` đi vào hai vật thuỷ tinh và ra thành chuỗi khó đọc — nhưng chỉ một vật cho xung quay về.
- Setup (0–6,06): hai thẻ, hai kết quả rút gọn, ✗/✓.
- Giải thích hash (6,06–42,59): luôn 64 ô, đổi 1 ký tự khác 63/64; không có phép giải ngược; đoán thử; hash thuần không chống giả mạo; cảnh báo mật khẩu.
- **Bước ngoặt (42,89–56,25)**: hộp mờ — đúng key thì **trong lại**, sai key thì vẫn mờ.
- Tương phản (56,55–67,11): tấm trong suốt, không key.
- Kết (67,41–84,65): line-up quyết định "cần lấy lại → encryption / chỉ kiểm tra khớp → hash"; ý kiến riêng; nguội.

## Benchmark
- **Phim giới thiệu sản phẩm "đèn quét trên vật tối"** (dải sáng vẽ đường viền, orbit chậm, macro rack-focus): học cách để ánh sáng vẽ hình khối và nhịp cắt đúng phách. Không lấy: hình dáng sản phẩm, chữ, nhạc, mẫu màu của bất kỳ hãng nào.
- **Ảnh chụp thuỷ tinh nền tối (dark-field)**: viền trắng mảnh + tán sắc ở cạnh dày, vật mờ chỉ đọc được khi có thứ sáng bên trong. Học: ruột sáng đục (opaque) đặt sau/ trong kính mờ. Không lấy: vật cụ thể.
- Về tiết tấu giải thích: **một vật – một ý – một xung**, không nhồi.

## Bảng ánh sáng và màu
Thế giới trung tính (đen, xám, trắng của dải sáng, màu kim loại). **Một họ màu duy nhất cho ánh sáng: xanh băng → tím nhạt** (xung `hello` trôi hue theo tuổi xung; vòng caustic; đường tán sắc trên viền tấm kính). Đúng/sai bằng `✓`/`✗` và chữ, không bằng màu. Chữ trắng gần như thuần. Không có đỏ/xanh lá trong phim.

## Danh sách cảnh (mốc theo `vo.json`; mốc con chốt bằng `words.json` → `timeline.json`)
| # | Khoảng (s) | Cảnh | Khung / góc / máy | Vì sao |
|---|---|---|---|---|
| B1 | 0–6,06 | Hai thẻ kính xếp dọc (hash trên, encryption dưới), mỗi thẻ: vật 3D nhỏ bên trái + chữ bên phải. Đủ chữ từ frame 0. Xung vào → ra rút gọn; ≈4,3 s: xung ở thẻ hộp đi ngược về `"hello"`, thẻ khối có làn ngược bị gạch | Hai vật trong **cùng một cảnh 3D** (một canvas), máy đẩy vào ≤ 3%, dải sáng quét 0,3–1,5 | Hook: câu hỏi hiện đủ, cả hai kết quả đã thấy |
| B2a | 6,06–12,4 | Khối hash ở giữa; trái viên nhỏ (5 byte) rồi thanh dài (1.000.000 byte); phải lưới 8×8 = 64 ô; hai dòng chữ | Orbit thấp 3/4 chậm (±10°) | "Độ dài đầu vào khác nhau → vẫn 64" |
| B2b | 12,4–14,9 | Cùng viên `hello` vào hai lần, lưới sáng giống hệt | Giữ máy, rack-focus nhẹ viên → lưới | "Cùng input, cùng output" |
| B2c | 14,9–18,38 | Khối lùi ra nền; tấm code 6 dòng; hai lưới 8×8 (`hello` / `hellp`), 63 ô lệch, 1 ô khớp có vòng; `63/64` | Đẩy vào rất nhẹ | Nhịp thông tin dày: vật ở sau tấm kính mờ |
| B3a | 18,68–20,3 | Sơ đồ dọc `hello` → khối → digest; hai làn đối xứng quanh 540: xuống sáng, lên bị gạch ✗; xung thử đi lên **tắt giữa chừng** | Thẳng trước, đẩy vào chậm (tuyên bố) | "Không có phép giải ngược" |
| B3b | 20,3–23,7 | Giữ sơ đồ, khối tối lại | Giữ | NIST + hedge |
| B3c | 23,7–26,9 | Ba thẻ nối nhau: đoán thử → hash → so khớp; nhiều viên ứng viên rơi vào, một viên làm thẻ `so khớp` sáng | Top-down | "Cách thường gặp" |
| B3d | 26,9–33,0 | `file` = `hash`; sửa file → ✗ không khớp; sửa cả hai → OK; nhãn "suy ra từ định nghĩa" | Đẩy vào thẻ nhẹ | Không chống giả mạo |
| B4 | 33,23–42,59 | Khối hash có ⚠; ruột lộ: ống cuộn dài + hạt thuỷ tinh (salt), xung đi chậm | Macro rack focus vỏ → ruột | "Hàm chậm có salt" |
| B5a | 42,89–46,9 | Hộp mờ ở giữa; lệnh `pip install cryptography` | Orbit chậm | Bắt đầu encryption |
| B5b | 46,9–49,1 | Tấm code Fernet; xung vào hộp; chip `gAAAA...` | Hộp co lại phía dưới tấm | Encrypt |
| B5c | 49,1–51,2 | **Key đúng cắm → hộp trong lại** (frost to clear), xung `hello` ra, `b'hello'` | Macro nghiêng vào khe key | **Signature** |
| B5d | 51,2–52,95 | Key sai cắm, hộp vẫn mờ, xung nảy lại, `InvalidToken` ✗ | Giữ, rung 2 khung | Sai key |
| B5e | 52,95–56,25 | Hai hộp nhỏ đối xứng, hai token thật khác nhau (20 ký tự đầu) với `≠` | Pull-back nhẹ | Cùng plaintext, token khác nhau |
| B6a–d | 56,55–67,11 | Tấm kính trong suốt; `hello` trên, `aGVsbG8=` dưới; nhìn xuyên; làn lên sáng; không khoá | Sweep qua tấm, orbit nhẹ | Encoding, không bí mật |
| B7a–d | 67,41–81,25 | Line-up: hộp trái, khối phải, key đặt riêng; tấm mật khẩu; tấm ý kiến viền đứt | Orbit cao 3/4 ±8° | Quyết định |
| B8 | 81,85–86 | Hai vật đứng yên, ánh sáng nguội về viền dải sáng; nhãn TTS | Kéo lùi vào khoảng trống | Kết "cool down" |

Máy dùng ≥ 5 kiểu: đẩy chậm (B1, B3a), orbit thấp (B2a), rack-focus (B2b, B4), thẳng trước (B3a), top-down (B3c), macro nghiêng (B5c), pull-back (B5e, B8), orbit cao (B7). Camera luôn trôi; **tâm nét mực của cụm chính ở x=540 mọi khung** (camera nhìn vào tâm cụm; đo trên mp4). Chữ nằm ở lớp 2D, không trôi theo camera.

## Nhịp theo từng giây
Mốc chốt theo `words.json` (bảng `A` trong `tools/prepare.py`): B1 xung vào ở 1,8 s, ra 3,6 s, "chỉ một trong hai" ≈ 4,3 s; B2a viên nhỏ vào ở "5 byte", thanh dài ở "1 triệu byte", lưới đầy theo "64 ký tự hex"; B2b ở "Cùng input"; B2c "Đổi hello thành hellp" → dòng hellp, `63/64` ở "63 trên 64"; B3a ở "Hash không có phép giải ngược" (lặng thật trước đó); B3b ở "Theo NIST"; B3c ở "Cách thường gặp"; B3d ở "Hash thuần"; B4 ở "Lưu ý", ruột lộ ở "hàm chậm"; B5 theo từng câu; B6 theo "Còn Base64?", "RFC", "Giải lại", "Nó là encoding"; B7 theo "Cần lấy lại", "Chỉ cần kiểm tra khớp", "Còn mật khẩu", "Theo mình".

## Cue map (nhạc)
Tempo 96 BPM (nhịp 0,625 s), lưới 4/4; mốc cắt rơi trên ô nhịp ± 1 khung (24 fps). Palette (STYLE §7): nốt thuỷ tinh/chuông kính, lưới tick lọc, pad ấm, sub drone, kick mềm ngắn, bass 808 sine; **không** piano/dây. Nhạc và foley tự tổng hợp bằng numpy trong `mix.py` (không dùng sample, không tải ngoài). Cấu trúc: B1 nốt thuỷ tinh dài + tick; B2 thêm lưới tick đều (máy hash); B3a **lặng thật** (nhạc + foley = 0) khi xung ngược tắt (≈19,6–20,3), rồi quay lại rất nhỏ; B4 sub drone (cảnh báo) rồi pad; B5 chuông kính, ding lúc hộp trong; B6 nốt sáng, không bass; B7 đầy đủ nhất; B8 nguội dần. **Hai lặng thật**: B3a và trước B5c (≈49,0–49,5; lời đọc nghỉ nhịp ở "Đúng key thì…" — chốt bằng `silencedetect`).

## Bảng âm thanh
| Cảnh | Nền | Foley chính | Nhạc |
|---|---|---|---|
| B1 | sub drone rất nhỏ | quét kính theo dải sáng; tick vào/ra; ding kính cao lúc ✓; thump khô lúc ✗ | nốt thuỷ tinh dài |
| B2 | như B1 | whoosh viên vào; ding nhỏ khi lưới đầy; "rải" ngắn cho thanh dài | + lưới tick |
| B3 | như B1 | tick; B3a thump khô duy nhất trong lặng; ting thường lúc `OK` | rút bớt |
| B4 | drone cảnh báo trầm | sweep kính kéo dài theo xung chậm | pad |
| B5 | như B1 | tick gõ; click nam châm khi cắm key; **ding kính khi hộp trong**; click rồi thump khô khi sai key | chuông kính |
| B6 | nền sáng | sweep kính dài nhẹ; ding đơn | không bass |
| B7 | như B1 | tick lưới; nốt thấp khi tấm mật khẩu | đầy nhất |
| B8 | giảm dần | — | nguội dần, tắt |
Lời hơn nhạc ≈ 14 dB (RMS), duck −10 dB; foley −6 dB dưới lời; mục tiêu −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP=-2.5`).

## Chữ, phụ đề, tiêu đề
Inter Tight (OFL, có tiếng Việt) weight 200–400 cho tiêu đề/nhãn/phụ đề, JetBrains Mono (OFL, tắt ligature) cho code. Tiêu đề 64 px weight 200 tracking rộng (2 dòng). Nhãn nhỏ ≥ 30 px, nội dung 36–40 px, code 34 px, phụ đề 40 px: tấm kính mờ căn tâm x=540, rộng ≤ 720, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s. Không chip mã tập; số bằng chữ số. Ký hiệu `✓ ✗ ⚠ → ≠ ↔ ↓` kiểm glyph theo từng font; thiếu thì vẽ bằng nét.

## Thay đổi chữ so với storyboard (sau delta fact-check m5–m8)
`hash_no_back` = "✗ không có phép giải ngược" (m5); `res_bad` = "✗ không khớp" (m6); hai chip token hiện **20 ký tự đầu của hai token thật** tính bằng code, giữ `≠` và "token rút gọn" (m7); `research/code/onscreen_sec06.py` tạo trước khi render (m8).

## So với DEMO.md
Đọc `DEMO.md` (Aura, tai nghe thuỷ tinh) sau treatment: khác **5/6** (cùng họ màu xanh băng → tím nhạt, mục này TRÙNG).
- Cấu trúc: xung `hello` đi–về qua ba vật + line-up cuối; demo là một vật tháo rời rồi ghép lại: **khác**.
- Mở đầu: hai thẻ đủ chữ từ frame 0 (quy tắc người dùng); demo mở bằng dải sáng trên vật tối: **khác**.
- Signature: cắm đúng key, hộp mờ trong lại (frost to clear); demo là snap exploded view trên nhịp drop: **khác**.
- Máy: đẩy chậm, orbit thấp/cao, thẳng trước, top-down; vật đặt theo toạ độ màn hình, không tháo rời: **khác**.
- Nhạc: 96 BPM Rê thứ, pad + chuông kính + lưới tick, hai lặng thật, không 808 drop; demo 120 BPM Fa thứ có drop: **khác**.
- Kết: cool down (ánh sáng nguội, hai vật còn viền); demo kéo lùi ra thẻ tên: **khác**.
- Họ màu: trùng demo (đã chấp nhận, nằm trong ví dụ của STYLE.md).
