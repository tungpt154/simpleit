# SWE-02 · Soi lại lần chạy (telestrator, bản dựng lại v2)

**Style:** Sports Telestrator của Lemo-Opuscar, chuyển sang khung dọc 1080×1920, 30 fps (theo STYLE.md: `video.mjs` 30 fps). Bản v1 (dark-keynote) giữ ở `../video-dark-keynote-v1/` và `../exports-dark-keynote-v1/`.
**Giữ nguyên:** script, lời đọc Hải Đăng (không render lại), nội dung kỹ thuật, outro, nhãn TTS. Đổi hình, nhạc nền và foley.

## Ý tưởng chuyển style

"Sân bóng" là **đoạn quay lần chạy chương trình** (một bản ghi màn hình dựng bằng mã, đếm theo khung hình). "Trái bóng" là **con trỏ thực thi** chạy từ dòng này sang dòng khác. "Đối thủ" là lỗi `PermissionError`. "Khoảng trống không ai phủ" là thân khối `except` chỉ có `pass`. Người bình luận chiếu lần chạy, tua lại, đóng băng và vẽ lên đúng dòng. Tỉ số ở thanh dưới là hai bộ đếm có thật trong ví dụ: số thông báo thành công và số tệp được tạo.

Vai màu (một màu một nghĩa suốt phim):

| Vai | Màu | Trong tập này |
|---|---|---|
| Thứ ta theo dõi, con trỏ, đường chạy | vàng `#FFD400` | con trỏ thực thi, vòng quanh dòng đang xét, nhãn "Ghi báo cáo", "Để lỗi truyền lên" |
| Phía đối thủ | lơ `#3FD8FF` | lỗi `PermissionError`, đường lỗi bay lên, nhãn lỗi |
| Khoảng trống | đỏ `#FF3B30`, tô 0,36 + viền đứt | thân `pass` bị bỏ qua, chỗ tệp chưa tạo, số 0 khoanh đỏ |
| Trung tính | phấn `#F4F1E8` | chữ chính trên bảng, vạch kẻ |

Màu đỏ và lơ chỉ xuất hiện trước bước ngoặt (khối `try/except`). Sau khi khối bị bỏ đi, chỉ còn vàng và lơ cho lỗi được truyền lên.

## Ba cấu trúc ứng viên

1. **Tua lại từ kết quả (đã chọn).** Mở bằng khung cuối của lần chạy bị đóng băng: đã báo xong mà tệp chưa có. Tua ngược về đầu, chạy lại một lần rồi đóng băng ba lần: lỗi bay vào, vòng quanh `except`, mảng đỏ trên `pass`. Con trỏ lướt tiếp đến `print` và tỉ số đổi. Sang bảng số "cùng một lần chạy", rồi chiếu lại bản sửa và để lỗi bay lên ngoài khung. Kết bằng bảng làm phẳng với con dấu. Chọn vì frame đầu đủ thông tin, hậu quả thấy trước, nguyên nhân vẽ sau, đúng "xem rồi mới mổ xẻ".
2. **Từng lệnh một theo thứ tự đọc code.** Chiếu chương trình rồi lần lượt vòng từng dòng từ `def` xuống. Rõ nhưng người xem phải đọc cả khối code mới biết có chuyện gì, không có cú tua và frame đầu chỉ là code.
3. **Hai góc máy song song.** Bản lỗi và bản sửa đặt cạnh nhau, cùng đóng băng một lúc (dual-angle freeze). Bị loại vì mỗi khung chỉ rộng 720 px an toàn nên code sẽ co xuống dưới 28 px.

## Logline và vòng cung

Màn hình báo đã xuất báo cáo nhưng không có tệp: người bình luận tua lại lần chạy, đóng băng đúng dòng `pass` và chứng minh rằng lỗi đã bị nuốt ở đó.

- Mở: khung cuối bị đóng băng, tỉ số "báo thành công 1 – tệp đã tạo 0".
- Ngoặt: khoanh đỏ trên `pass`, rồi con trỏ lao thẳng xuống `print`, tỉ số đổi bên báo.
- Kết: chiếu lại bản sửa, lỗi bay lên ngoài khung, lần ghi được thì tỉ số 1 – 1, và con dấu "Báo xong sau khi ghi xong".

## Benchmark

- **Học:** phân đoạn phân tích bóng đá trên màn hình cảm ứng (chiếu, tua, đóng băng, vẽ rồi chiếu tiếp). Mỗi lần đóng băng chỉ một phát hiện, một nhãn, nhiều nhất hai nhóm nét vẽ. Nhạc dừng cùng hình.
- **Học thêm:** bảng điểm trong chương trình thể thao (chỉ hai con số thay đổi đúng khung hình xảy ra).
- **Không lấy:** tên, logo, màu, font hay đồ họa của bất kỳ kênh nào; không dùng ảnh trận đấu thật. Tên chương trình "Soi lại lần chạy" là tên tự đặt.

## Danh sách cảnh (shot list)

Khung hình luôn 1080×1920. "Máy quay" là phép biến đổi áp lên đoạn quay (clip) còn lớp đóng gói đứng yên.

| # | Thời điểm | Cỡ cảnh / chuyển động | Vì sao |
|---|---|---|---|
| 1 | 0,0–3,9 | Cận vừa, tĩnh. Khung cuối của clip bị đóng băng, đủ code, kết quả, tỉ số, tiêu đề "Tệp đâu rồi?" và nhãn "Ví dụ giả định". Vòng vàng khoanh dòng kết quả khi lời đọc nhắc tới. | Frame đầu hiện đủ thông tin; người xem thấy hậu quả trước. |
| 2 | 3,9–5,2 | Tua ngược 0,7 s: rung ngang, 4 vạch nhiễu, ◀◀ và chữ TUA LẠI. Đồng hồ khung đếm lùi. | Chuyển từ kết quả về đầu lần chạy. |
| 3 | 5,2–8,5 | Chiếu 1×. Con trỏ vào `try` rồi dừng ở `write_report()`. Vòng vàng và nhãn "Ghi báo cáo". | Xem nó chạy trước khi mổ xẻ. |
| 4 | 8,5–11,8 | Đóng băng ①: chớp trắng, nhích máy vào 3,5 %, giảm bão hoà, đèn rọi. Lơ khoanh `PermissionError`. Lúc "ngay trước khi tạo tệp" hiện mảng đỏ ở chỗ tệp. | Một phát hiện: lỗi xảy ra trước khi tạo tệp. Có hành động thứ hai trong lần đóng băng dài > 2,5 s. |
| 5 | 11,8–15,0 | Chiếu chậm 0,6×: đường lỗi lơ cong từ `write_report()` đến `except`. Đóng băng ② vòng vàng quanh `except PermissionError:`. | Tách riêng chỗ "bắt lỗi ở đây". |
| 6 | 15,0–17,4 | Đóng băng ③: mảng đỏ tô kín dòng `pass`, viền đứt, nhãn "Lỗi bị bỏ qua". **Cảnh đặc trưng.** | Khoảng trống không ai phủ chính là khối xử lý rỗng. |
| 7 | 17,4–19,9 | Chiếu 1× tiếp: con trỏ vàng bỏ qua khối lỗi, lao xuống `print`. Dòng kết quả hiện, bộ đếm "Báo thành công" nhảy 0 → 1 (cuộn 0,5 s, chớp vàng). | Bàn thắng: tỉ số đổi đúng khung hình. |
| 8 | 19,9–26,5 | Quét vàng 0,34 s sang bảng số: "Cùng một lần chạy". Ba hàng, số vàng bên phải, khoanh đỏ vào các số 0. Hết hàng thứ ba giữ yên ≥ 2 s. | Nhắc lại bằng số: thông báo 1, tệp 0, dấu vết lỗi 0. |
| 9 | 26,5–31,0 | Quét vàng sang CHẠY BẢN SỬA. Vòng vàng ở tên hàm, rồi ba dòng `try/except/pass` được tô đỏ, mờ dần và hàm thu gọn xuống. Có khoảng im trước nhịp này. | Cú ngoặt: bỏ khối bắt lỗi. |
| 10 | 31,0–34,6 | Chiếu 1× bản sửa: lỗi lơ bay vòng lên ngoài khung vào ô "Tầng gọi". Dòng `print` mờ, kết quả hai dòng đứng yên 1,4 s. | Lỗi truyền lên và dòng báo thành công không chạy. |
| 11 | 34,6–37,8 | Tua nhanh 0,5 s, rồi chiếu bản ghi được tệp: tỉ số 0–0 → 0–1 (tệp) → 1–1 (báo). Giữ yên. | Cùng một vị trí với lần chạy lỗi để đối chiếu. |
| 12 | 37,8–43,3 | Lùi máy 4 %, ô "Tầng gọi" sáng lên: báo lỗi cho người dùng hoặc chọn cách xử lý phù hợp. | Đây là nơi nên bắt lỗi (khi có cách xử lý). |
| 13 | 43,3–48,2 | Làm phẳng (flatten): đoạn quay nghiêng đổ xuống bảng tối, con dấu "Báo xong sau khi ghi xong" rơi xuống 1 lần. Giữ ≥ 2,3 s. | Tóm tắt trên bảng, đúng ngữ pháp style. |
| 14 | 48,2–52,1 | Quét vàng, thẻ CTA tĩnh và nhãn "Giọng đọc tạo bằng TTS (AI)". | Giữ nguyên outro. |

Đủ ≥ 4 chuyển động máy khác nhau: nhích vào khi đóng băng, rung và tua ngược, đèn rọi (kéo nét), chiếu chậm, lùi máy, làm phẳng sang bảng.

## Nhịp theo giây (bám `timeline.json`)

| Giây | Việc trên hình | Lời đọc |
|---|---|---|
| 0,0 | Khung cuối đóng băng, tiêu đề "Tệp đâu rồi?", tỉ số 1–0 | "Màn hình báo đã xuất báo cáo." |
| 0,4–1,6 | Vòng vàng quanh dòng kết quả | |
| 1,6 | Khoanh đỏ số 0 của tệp, nhãn "Tệp chưa được tạo" | "Nhưng tệp đâu rồi?" |
| 3,9–4,6 | Tua lại | "…tình huống giả định trong Python." |
| 5,2 | Chiếu 1×, con trỏ vào hàm | "Tác vụ cần ghi một tệp báo cáo." |
| 6,2 | Vòng vàng ở `write_report()` | |
| 8,5 | Đóng băng ①, lỗi lơ bay vào | "…thiếu quyền ghi." |
| 10,4 | Mảng đỏ ở chỗ tệp chưa tạo | "…ngay trước khi tạo tệp." |
| 12,5 | Đóng băng ② ở `except` | "Chương trình bắt lỗi ở đây." |
| 15,0–15,5 | Đóng băng ③, mảng đỏ phủ `pass` | "…chỉ có một dòng, và dòng đó chẳng làm gì." |
| 17,4–19,0 | Con trỏ lao xuống `print`, tỉ số 1–0 | "…chạy tiếp đến lệnh in thông báo thành công." |
| 19,9 | Quét sang bảng "Cùng một lần chạy" | "Người chạy thấy báo thành công…" |
| 21,9 | Số 0 của tệp được khoanh đỏ | "…dù báo cáo chưa được tạo." |
| 25,2 | Số 0 của dấu vết `PermissionError` | "…sự cố nằm ở quyền ghi." |
| 29,1 | Mảng đỏ phủ ba dòng, mờ dần | "Bỏ khối bắt lỗi đi…" |
| 30,3 | Lỗi bay lên "Tầng gọi" | "…để lỗi truyền lên." |
| 31,9 | Chạy bản sửa, lỗi bay lên | "Khi hàm ghi thất bại…" |
| 33,8 | Dòng `print` mờ | "…sẽ không chạy." |
| 35,7 | Tệp được tạo, tỉ số 0–1 | "…ghi được tệp…" |
| 36,7 | Báo thành công, tỉ số 1–1 | "…thông báo thành công mới xuất hiện." |
| 37,9 | Lùi máy, ô "Tầng gọi" sáng | "Nếu tầng gọi có thể báo lỗi…" |
| 43,3 | Làm phẳng sang bảng | "Với việc bắt buộc như ghi báo cáo," |
| 45,3 | Con dấu rơi | "…hãy chỉ báo xong sau khi…" |
| 48,3 | Quét vàng, outro | "Follow kênh…" |

## Bản đồ nhịp (cue map)

- 120 BPM, nhịp 4/4, một ô nhịp = 2,0 s, một phách = 0,5 s. Nhịp **không** đặt trên lưới toàn cục: mỗi đoạn chiếu chạy riêng, nhóm nhạc bắt đầu lại ở đầu đoạn đó (đúng ngữ pháp style), nên khớp hình là khớp với mốc từ của giọng, không phải với ô nhịp.
- Nhạc cụ trong tập: trống (kick, snare, hi-hat) từ bộ MuldjordKit, bass điện (finger bass), kèn trumpet staccato, timpani, glockenspiel. Tất cả là mẫu CC0/CC BY của thư viện, ghi trong CREDITS.
- Mỗi lần đóng băng: trống dừng, một nhát kèn + timpani + tiếng "bụp" trầm + tiếng màn trập; sau đó chỉ còn hi-hat đóng khẽ mỗi phách, rồi tắt hẳn khi quá 1,2 s.
- Mốc cứng: vẽ vòng/nhãn rơi vào đầu từ của lời đọc (từ `words.json`), bộ đếm đổi đúng khung hình con trỏ chạm dòng `print`.

## Bảng âm thanh

| Phần | Nền | Foley chính | Nhạc |
|---|---|---|---|
| Hook (0–3,9) | Hơi phòng rất khẽ | Tick nhẹ cho mỗi vòng vẽ | Chỉ hi-hat đóng, vì đang đóng băng |
| Tua lại (3,9–4,6) | Còi băng chạy vọt lên, kéo sang đoạn sau (tiếng đoạn sau vào trước hình) | Rung nhiễu, rít băng | Nhạc không có |
| Chiếu (5,2–8,5) | Hơi phòng | Bút dạ rít ngắn mỗi nét vẽ, "pop" cho vòng | Nhóm nhạc mới bắt đầu: kick, snare, hat, bass |
| Đóng băng ①②③ | Nền phòng bị lọc thấp | Màn trập, nhát kèn, timpani, "bụp"; lỗi lơ có nốt lệch pha, mảng đỏ có quét rộng khẽ | Trống dừng, chỉ hi-hat |
| Chạm `print` (18,9) | | Tiếng bộ đếm cuộn, chớp | Hợp âm kèn + crash + glockenspiel |
| Bảng số (19,9–26,5) | Thấp, khô | Tick mỗi hàng, "pop" mỗi khoanh | Glockenspiel thưa theo từng số |
| **Khoảng im 1** (28,6–29,1) | Gần như tuyệt đối | Chỉ có giọng | Dừng trước cú bỏ khối |
| Bỏ khối bắt lỗi (29,1–30,3) | | Tiếng quét, các dòng rơi | Nhóm nhạc chiếu lại bắt đầu |
| Bản sửa (31–34,6) | | Nốt lệch pha của lỗi bay lên, tick khi `print` mờ | Trống dừng ở khung lỗi |
| Chạy được (35–37) | | "Pa-ding" khi tệp hiện, bộ đếm 1–1 | Hợp âm trưởng nhẹ |
| **Khoảng im 2** (47,9–48,3) | Gần như tuyệt đối | | Dừng trước outro |
| Outro | Thẻ mở | Quét vàng, tick | Một nốt glockenspiel |

- Giọng luôn ở trước: nhạc thấp hơn lời ≈ 14 dB, ép −10/−6 dB khi có lời. Master theo `scripts/loudnorm.py` (−14 LUFS, TP −2,5).
- J-cut: tiếng quét vàng vào trước hình 0,15 s. L-cut: rít tua kéo sang đầu đoạn chiếu.

## Phụ đề và tiêu đề

- Phụ đề Inter 40 trên nền đen 0,64 có viền vàng 4 px, tối đa 2 dòng × 30 ký tự, đặt y 1312–1438, **dưới đáy cửa sổ clip (y 1290)**, đồng bộ theo mốc từ của giọng thật; mỗi cụm ≥ 1,5 s. Dùng chữ số.
- Chữ ngắn của hãng phát (tên chương trình, chế độ, bộ đếm): Barlow Condensed 800 nghiêng. Nhãn phát hiện: Inter 800, ≥ 34 px. Code: JetBrains Mono 36 px, tắt ligature, đồng hồ khung bằng JetBrains Mono 30 px.
- Không có font viết tay. Không có mã tập.

## Đối chiếu với demo của thư viện (đọc DEMO.md sau treatment)

| Mục | Demo | SWE-02 | Khác? |
|---|---|---|---|
| Cấu trúc | Dựng dần theo thời gian qua ba bàn thắng, nhẹ rồi sâu | Một lần chạy duy nhất, đi từ kết quả ngược về nguyên nhân rồi chiếu lại bản sửa | khác |
| Mở đầu | Sting + thẻ hồ sơ trận | Khung cuối đóng băng với đủ thông tin, rồi tua ngược | khác |
| Cảnh đặc trưng | Ba lần đóng băng ở bàn thứ ba + bản đồ cú sút | Mảng đỏ phủ dòng `pass` rồi con trỏ lao qua và tỉ số đổi | khác |
| Đường máy | Chia đôi màn hình hai góc máy, làm phẳng thành bản đồ | Một khung, nhích máy theo từng lần đóng băng, lùi máy, làm phẳng thành bảng con dấu | khác (chỉ còn chung kỹ thuật làm phẳng) |
| Nhạc | Nhóm nhạc E thứ, kèn trombone/horn/cello | A thứ, chỉ trumpet staccato + bass + trống + timpani, vắng nhạc ở mở đầu, hai khoảng im thật | khác một phần |
| Kết | Thẻ dữ liệu, thẻ giờ-tên, thẻ credit | Con dấu "Báo xong sau khi ghi xong" rồi thẻ CTA | khác |

Khác 5/6 mục (nhạc khác một phần, vẫn chung dải nhạc cụ của style). Chung với demo: ngữ pháp style (đóng băng, vẽ, quét vàng, bảng điểm) và ba vai màu.

## Điều chỉnh khi áp style 16:9 vào khung dọc

- Đoạn quay là bản ghi mã dựng bằng code (không có ảnh thật, không có giấy phép bên thứ ba cho hình). Cụm chính x 180–900; lớp gói (bug, chip, thanh tỉ số) căn tâm x=540; thanh tỉ số nằm dưới cùng của đoạn quay (đáy y 1282), phụ đề y 1310–1438.
- Đồng hồ khung chỉ hiện số khung của bản ghi (F###) và biểu tượng chiếu/tua/dừng. Không hiện giây, vì giây của bản ghi mô phỏng dễ bị hiểu thành thời gian chạy thật.
- Không có chữ viết tay, không xoay con dấu (giữ ô chữ thẳng để đo tâm).
