# TREATMENT — SEC-07 "JWT có thực sự an toàn?" · security-xray · 1080×1920 · 30 fps

> Viết trước khi mở `DEMO.md` (DIRECTOR §4). Nguồn sự thật cho hình là `../storyboard.md` (bảng nhịp, BẢNG CHỮ TRÊN HÌNH). Mốc thời gian lấy từ `timeline.json` (sinh bởi `tools/prepare.py` từ `vo.json` + `words.json`), không gõ tay.
> fps: STYLE.md của security-xray ghi **30 fps** (§5) → render 30, mux 30 (không phải 24 như dark-keynote). Ghi lại ở BUILD-NOTES.

## 1. Ba cấu trúc ứng viên

1. **Một vật, ba phán xét, một rescan** (token nằm sẵn trên máy soi; đọc → phân rã → phán xét chữ ký (True/False qua rescan đổi 1 ký tự) → phán xét luật thuật toán → phán xét hạn dùng → tắt máy). Mọi nhịp là một hành động của người vận hành lên cùng một vật.
2. **Băng chuyền 9 mục** cắt theo nhịp (mỗi nhịp một "túi" riêng: payload, JWE, claim, thu hồi...). Nhanh, nhưng mỗi nhịp là một vật khác nhau, người xem mất token đã thấy ở hook; chữ ít thời gian đọc.
3. **Trước/sau**: mở bằng token "an toàn" (khoá), kết bằng token "lộ" (đọc ra). Dẫn dắt bằng sai lầm, nhưng cần dựng cảm xúc "bị lừa" và gần clickbait (CLAUDE.md luật 6); lời đọc không đi theo hướng này.

**Chọn #1.** Lý do: lời đọc đi theo đúng một vật (token) và một chuỗi "kiểm → tin"; hook cho thấy ngay "không cần khoá" bằng hành động (khoanh phần giữa, đọc ra JSON); rescan ở nhịp 4 là bằng chứng bằng hình cho "đổi 1 ký tự thì báo sai"; mỗi phán xét có luật thật (RFC 8725, RFC 7519, OWASP) hiện trên hình, đúng "Real rules" của style.

## 2. Logline và vòng cung

Một chuỗi token giả nằm trên màn hình máy soi; người vận hành khoanh phần giữa và đọc nó ra mà không cần khoá, rồi soi lại chính token đó, đổi một ký tự, để thấy chữ ký chỉ làm một việc: báo nội dung đã bị sửa.

- **Setup** (B1–B3): token, ba phần, payload đọc được, đừng để dữ liệu nhạy cảm trong đó.
- **Turn** (B4): rescan, đổi 1 ký tự → `False`. Im lặng thật quanh tem False.
- **Phán xét tiếp** (B5–B8): code kiểm tuần tự; luật thuật toán do server; claim tuỳ chọn; thu hồi cần máy chủ nhớ thêm.
- **Ending** (B9–B10): kết luận một dòng + ý kiến tách riêng; hình soi tối dần, STANDBY.

## 3. Benchmark (học / không lấy)

- **Ảnh và màn hình soi thật** (an ninh sân bay, hải quan, hàng hoá): *học* ngữ pháp thao tác (hộp khoanh, phóng, đọc, phím chức năng, đường quét quét qua), nhịp "nhìn – đo – phán" và việc chrome luôn đọc được. *Không lấy* hãng, giao diện, logo, bố cục của bất kỳ nhà sản xuất nào.
- **Phim giải thích một-vật-một-câu-hỏi** (cách dựng "cho thấy đối tượng trước khi giải thích"): *học* nhịp thông tin, mỗi nhịp một thay đổi lớn. *Không lấy* nhân vật hay gag.

## 4. Quyết định hình (vi phạm style có chủ ý, theo storyboard)

- Chữ **là ảnh độ dày**: mỗi dòng token là dải màu vật liệu (xanh lục nhạt / cam / xanh lam nhạt), chữ navy đậm trên dải; viền sáng + hạt cảm biến + đường quét. Màu chỉ hỗ trợ, nhãn chữ là chính.
- Màu vận hành: hổ phách = đang khoanh/xem xét, đỏ + ✗ = False (một màu phán xét mỗi màn), trắng trung tính + ✓ = True, xanh nhạt = trạng thái máy.
- Phụ đề: tấm đen căn tâm x=540 (lệch STYLE vì luật 10).
- Không CT, không buồng, không cửa kính; màn hình soi chiếm toàn khung; camera = khung khoá + đẩy ≤3% (B1, B9a) + zoom của người vận hành (B3a) + quét chuyển cảnh.

## 5. Danh sách cảnh (shot list) — khung, camera, thời lượng, lý do

| Cảnh | Khung | Camera | ~Thời lượng | Vì sao |
|---|---|---|---|---|
| B1 | màn soi toàn khung, token 7 dòng + hộp + thẻ JSON | tĩnh, đẩy ≤3% từ 1,0 s; re-scan quét ngang | 6,2 s | frame 0 đủ thông tin; hành động duy nhất là hộp khoanh và xung đọc ra |
| B2a–c | ba khối nằm ngang, caption JWS, thẻ JWE mờ | tĩnh | 11,8 s | cấu trúc ba phần; JWE chỉ là dòng nhỏ (ngoài phạm vi) |
| B3a–b | zoom của người vận hành vào payload → thẻ JSON; luật OWASP; ô `✗ password` | zoom 0,8 s rồi khoá | 5,8 s | "ai cầm token cũng đọc được" |
| B4a–b | thẻ A (True) → thẻ B (rescan, đổi 1 ký tự) → tem False | khoá | 6,9 s | bước ngoặt; im lặng thật quanh tem |
| B5 | panel code 9 dòng, 3 highlight | khoá | 5,5 s | thứ tự kiểm: tính lại → so → đọc |
| B6 | ô server trên, ô token dưới, mũi tên bị gạch | khoá | 5,4 s | ai quyết định thuật toán |
| B7a–b | ba thẻ đứt nét + hai dòng luật | khoá | 7,8 s | claim là tuỳ chọn theo RFC 7519 |
| B8a–b | dòng thời gian, ô danh sách thu hồi | khoá | 9,7 s | thu hồi sớm cần trạng thái ở server |
| B9a–b | token thu nhỏ + kết luận + ý kiến | đẩy ≤3% | 5,4 s | tách sự thật khỏi ý kiến |
| B10 | màn tối dần, STANDBY | tối dần | 3,6 s | kết "screen to standby" nhưng không bảng tổng kết |

## 6. Beat sheet và cue map

Theo bảng "Beats" của storyboard (cột Chuyển động). Mốc con (từ khoá VO) lấy bằng `align.py` → `words.json`, gán trong `prepare.py` bảng `A`. Chuyển cảnh = quét đường soi 0,3–0,5 s đặt vào khoảng lặng 0,3 s giữa các nhịp (storyboard §Bố cục chung).

Lưới nhạc: **84 BPM** (móc đơn 0,357 s); tone console và foley bám vào mốc từ, không bám lưới; nhạc chỉ là nền (pizzicato tổng hợp rất nhẹ, hum). Bước ngoặt B4b: mọi nhạc và foley về hum (0 thật cho nhạc) từ 30,2 đến 31,6 s.

## 7. Bảng âm thanh

| Nhịp | Nền | Foley / tone | Nhạc |
|---|---|---|---|
| B1 | hum máy thấp | chirp tự-kiểm 0,0 s; relay click (hộp nháy); tone đơn khi xung vào thẻ | chưa vào, hoặc một nốt pizz |
| B2 | hum | tick mỗi khối; tone đơn "đọc được" | pizz thưa, lên dần |
| B3 | hum | servo ngắn lúc zoom; beep tăng cho từng dòng; thump khô khi ✗ | pizz |
| B4 | hum | tone sạch (True); **im** quanh tem False; một thump thấp | **cắt về 0** 30,2–31,6 |
| B5 | hum | tick từng dòng; relay mỗi highlight | pizz |
| B6 | hum | tone đơn; thump khô khi ✗ | pizz |
| B7 | hum | ba tone cùng họ cao dần | pizz |
| B8 | hum | click khi thả thẻ | pizz thưa |
| B9 | hum | tone đơn cuối | nốt dài mềm |
| B10 | hum tắt | thump belt dừng, power-down hạ cao độ | im |

Tổng hợp 100% bằng numpy (sine + hài bậc 2, Karplus–Strong cho pizzicato, ồn lọc cho foley); không sample ngoài. Mix: nhạc ≈ 14 dB dưới lời, duck −10; foley −6 dB dưới lời; loudnorm −14 LUFS, TP ≤ −1,5 dBTP trên AAC (`LOUDNORM_TP=-2.5`).

## 8. Chữ và phụ đề

- Hai giọng chữ: **máy** = IBM Plex Mono in hoa 30 px (chrome); **người vận hành** = Inter Tight 700 38–44 px (nhãn, luật); code = Plex Mono 34 px, `letterSpacing` ≠ 0 để tắt ligature.
- Phụ đề: tấm đen căn tâm 540, ≤ 720 px, ≤ 2 dòng × 30 ký tự, 40 px, đáy 1440, thanh trắng mảnh bên trái tấm, mỗi cụm ≥ 1,5 s.
- Nhãn nhỏ ≥ 30 px; chữ trên dải màu ≥ 7:1 (đo trên frame).
- Chuỗi token/JSON/code/payload sửa 1 ký tự: sinh bằng `research/code/onscreen_sec07.py` (assert) → `onscreen.json`; chữ cố định ở `strings.vi.json` (copy từ bảng "Chữ trên màn hình" của storyboard).

## 9. Khác demo (điền lại sau khi đọc DEMO.md, mục BUILD-NOTES)

Dự kiến khác ≥ 4/6: vật (token, không hành lý), nội thất (màn soi toàn khung, không buồng), cấu trúc (một vật + rescan, không ca làm việc), mở đầu (token đã soi sẵn, khoanh và đọc), kết (STANDBY không bảng), camera (khung khoá), nhạc (pizz tổng hợp).
