# Fact-check — 2026-097-swe02-dung-nuot-exception

- **Script đã kiểm:** `script.vi.md`, 7 nhịp.
- **Người kiểm:** fact-checker độc lập.
- **Ngày:** 2026-12-07.
- **Kết quả:** passed.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict |
|---|---|---|---|---|---|
| 1 | Phiên bản bỏ qua lỗi in “Đã xuất báo cáo” dù chưa tạo tệp. | Nhịp 1, 4 · VO, thẻ kết quả và hook | FACT trong ví dụ giả định | D1 | verified |
| 2 | Ví dụ mô phỏng thiếu quyền bằng cách phát sinh `PermissionError` trước khi tạo tệp. | Nhịp 2 · VO, tên lỗi và chú thích | ASSUMPTION về tình huống, FACT về code | S2, D1 | verified |
| 3 | `except PermissionError` bắt lỗi phát sinh trong lệnh gọi ghi. | Nhịp 3 · VO và code | FACT | S1, D1 | verified |
| 4 | Khối xử lý chỉ có `pass`, lệnh này không thực hiện hành động. | Nhịp 3 · VO, code và nhãn “Lỗi bị bỏ qua” | FACT | S3, D1 | verified |
| 5 | Sau khối xử lý kết thúc bình thường, chương trình in thông báo thành công. | Nhịp 3 · VO, code và kết quả | FACT | S1, D1 | verified |
| 6 | Thông báo thành công không chứa dấu hiệu lỗi quyền ghi. | Nhịp 4 · VO và kết quả | FACT trong phạm vi thông báo | D1 | verified |
| 7 | Hàm xuất trong ví dụ không sửa quyền ghi. Bỏ khối bắt lỗi cho phép lỗi đi lên tầng gọi. | Nhịp 5 · VO, code và tiêu đề | FACT | S1, D1 | verified |
| 8 | Khi ghi thất bại trong bản sửa, lệnh in thành công không chạy. Thông báo ở CLI chứa `PermissionError` và “Không có quyền ghi”. | Nhịp 5 · VO, code và thẻ lỗi | FACT | S1, S2, D1 | verified |
| 9 | Lần chạy thành công của bản sửa tạo tệp rồi in thông báo. | Nhịp 6 · VO và kết quả | FACT | D1 | verified |
| 10 | Tầng gọi có thể bắt lỗi nếu có cách xử lý phù hợp, chẳng hạn báo thất bại cho người dùng. | Nhịp 6 · VO | FACT có điều kiện | S1 | verified |
| 11 | Chỉ báo xong sau khi thao tác ghi bắt buộc hoàn tất. | Nhịp 7 · VO và chữ chốt | Khuyến nghị trong tình huống | D1 | verified |

[S1: Python Tutorial](https://docs.python.org/3/tutorial/errors.html#handling-exceptions) · [S2: PermissionError](https://docs.python.org/3/library/exceptions.html#PermissionError) · [S3: pass](https://docs.python.org/3/reference/simple_stmts.html#the-pass-statement) · [D1: Kết quả demo](research/code/output.txt)

## Code

Đã chạy `python3 research/code/verify.py` bằng Python 3.9.6. Kết quả khớp từng dòng với bằng chứng đã lưu. Mỗi lần chạy dùng đường dẫn tệp mới trong thư mục tạm:

- Bản bỏ qua lỗi: thoát với mã 0, in thông báo thành công, tệp chưa được tạo.
- Bản sửa trong cùng điều kiện lỗi: thoát với mã 1, báo `PermissionError`, tệp chưa được tạo.
- Bản sửa khi ghi được: thoát với mã 0, in thông báo thành công và tạo CSV có đúng nội dung thử nghiệm.

Hai phần code dùng khi lên hình là trích đoạn từ `export_bad` và `export_fixed` trong demo chạy được. Giữ thụt lề, thứ tự dòng và nhãn “Trích hàm xuất”. Nếu hiển thị riêng dòng cuối của lỗi, dùng nhãn phù hợp để người xem hiểu đây là phần trích từ kết quả chạy. Giữ nhãn “Ví dụ giả định” ở hook và nhịp bơm lỗi.

## Hook, tiêu đề và dữ liệu

Câu hỏi về tệp chưa tạo được giải đáp bằng lần chạy đầu và đối chiếu với hai lần chạy bản sửa. Giải thích giới hạn trong thao tác bắt buộc và vẫn nêu khi tầng gọi có thể bắt lỗi. Kịch bản và demo dùng dữ liệu tổng hợp, không chứa PII, thông tin nội bộ hay thông tin bí mật.

**Tổng kết:** 0 blocker, 0 major, 0 minor.

## Kiểm tra bổ sung chữ và code bản dựng

- Tiêu đề hook “Tệp đâu rồi?” lấy từ câu hỏi ở nhịp 1. Nhãn “Ví dụ giả định” và hai hàng kết quả vẫn xuất hiện ngay khi mở video. “Tác vụ báo thành công” mô tả đúng output đã đo của bản bỏ qua lỗi. [D1](research/code/output.txt)
- “Trích kết quả” ở nhịp sửa cho biết thẻ chỉ hiển thị đoạn trích. Tên lỗi và thông báo được tách thành hai dòng, cùng nội dung với dòng cuối của lỗi trong lần chạy bản sửa bị từ chối ghi. Nhịp tiếp theo hiển thị tệp đã tạo trước thông báo thành công, đúng thứ tự thực thi của bản sửa khi cho phép ghi. [D1](research/code/output.txt)
- Đối chiếu tự động xác nhận các dòng trong `video/timeline.json` trùng chữ và thụt lề với hai hàm Python. Phụ đề trùng lời trong kịch bản và CTA cố định sau khi chuẩn hóa khoảng trắng. Bốn mốc hiển thị lỗi và kết quả nằm trong đúng nhịp so với thứ tự của storyboard. [Kịch bản](script.vi.md) · [Storyboard](storyboard.md) · [Mã demo](research/code/demo.py)
- CTA cuối trùng chuỗi cố định. Nhãn TTS khớp phương thức tạo lời đọc. Các chữ mới diễn đạt lại hoặc dán nhãn cho cùng ví dụ. Kết quả fact-check vẫn **passed**.

## Delta (telestrator)

Phạm vi: chỉ chữ mới trên hình ở bản dựng telestrator (cột N của bảng "Chữ trên màn hình" trong `storyboard.md`), mọi chuỗi trong `video/onscreen.json` và `video/film.js`. Script và giọng không đổi.

**Chạy lại code (python3 -I):**
- `research/code/verify.py` (Python 3.9.6): ba lần chạy khớp từng dòng với `research/code/output.txt` (bản bỏ qua lỗi: exit 0, in "Đã xuất báo cáo", chưa có tệp; bản sửa bị từ chối ghi: exit 1, `PermissionError: Không có quyền ghi`, chưa có tệp; bản sửa ghi được: exit 0, có tệp, in thông báo).
- `research/code/onscreen_telestrator.py` chạy trên bản sao tạm (không ghi đè `video/onscreen.json`): các assert AST và output đều qua. Kết quả: bad `{success 1, file 0, permission 0}`, denied `{0, 0}`, ok `{1, 1}`. File sinh ra trùng từng byte với `video/onscreen.json`, và `timeline.json["onscreen"]` cũng khớp.
- Đã đối chiếu thêm với frame trích từ MP4 xuất ra (34,0 s, 36,0 s, 40,8 s) và `poster.jpg`. Một số PNG trong `video/out/qa/` cũ hơn bản dựng cuối (vd. `f_39.0.png` thiếu ô "Tầng gọi"), không dùng làm bằng chứng. MP4 cuối có ô này.

| # | Chữ mới trên hình | Loại | Căn cứ / kết quả đối chiếu | Verdict |
|---|---|---|---|---|
| N1 | "SOI LẠI LẦN CHẠY" (bug) | Tên tự đặt | Không phải khẳng định kỹ thuật. Không có mã tập trên hình. | verified |
| N2 | Chế độ "PHÂN TÍCH" / "CHIẾU LẠI" / "TRỰC TIẾP" | Trạng thái phát | Không mang khẳng định kỹ thuật. Xem m1 và m2. | verified (kèm minor) |
| N3 | Đồng hồ khung F000–F200 (hook F200, bản sửa bị từ chối F069, bản ghi được F066) | Số khung | `round(giây nguồn × 30)`, là đồng hồ của bản ghi dựng. Không phải thời gian chạy thật. Xem m3. | verified (kèm minor) |
| N4 | Thanh tỉ số "BÁO THÀNH CÔNG n – n TỆP ĐÃ TẠO" | Số liệu | Hook và bảng số: 1–0. Bản sửa bị từ chối ghi: 0–0. Bản ghi được: tệp 0→1 rồi báo 0→1, kết thúc 1–1. Khớp `output.txt` (bad: 1 thông báo, file=False; denied: 0 thông báo, file=False; ok: 1 thông báo, file=True). Tệp được tạo trước khi in, đúng thứ tự `export_fixed`. Nhãn nằm ngay trên từng số nên "–" không đọc thành "đội nào thắng". | verified |
| N5 | "Bắt lỗi ở đây" (nhãn ②) | Nhãn | Hiện ở 12,88 s, VO "Chương trình bắt lỗi ở đây" (11,96–13,76). Trỏ vào dòng `except PermissionError:`. | verified |
| N6 | Bảng "Cùng một lần chạy": Thông báo thành công 1 ("Đã xuất báo cáo"); Tệp được tạo 0 ("chưa được tạo"); PermissionError trong kết quả 0 ("Thông báo không nhắc đến quyền ghi") | Số liệu | Cả ba hàng lấy từ cùng lần chạy bản bỏ qua lỗi (stdout chỉ có "Đã xuất báo cáo", file=False). Số 0 của PermissionError đếm trong kết quả in ra, không nói lỗi không xảy ra (VO nhịp 2 và 3 đã nêu lỗi được bơm rồi bị nuốt). Khớp fact #1 và #6. | verified |
| N7 | "Không tự sửa quyền ghi" | Nhãn | VO nhịp 5 "hàm xuất không thể tự sửa quyền ghi" (26,56–29,08), nhãn hiện 27,7 s. Fact #7. Không có chữ nào khẳng định rộng hơn script. | verified |
| N8 | "Dòng báo thành công không chạy" | Nhãn | Hiện 33,6 s, VO "dòng báo thành công bên dưới sẽ không chạy" (31,34–34,57). Bản sửa bị từ chối: `print` không chạy, tỉ số 0–0. Fact #8. | verified |
| N9 | Ô "Tầng gọi" / "báo lỗi cho người dùng" / "hoặc chọn cách xử lý phù hợp" | Thẻ | Dòng 1 hiện 38,3 s (VO "Nếu tầng gọi có thể báo lỗi cho người dùng", 37,8–39,76). Dòng 2 hiện 39,77 s (VO "hoặc chọn một cách xử lý phù hợp"). Khớp fact #10. Xem m4. | verified (kèm minor) |
| N10 | "Tệp đã được tạo" | Nhãn | Hiện 35,75 s, khớp thời điểm tệp đếm 0→1 (35,71 s). Lần chạy thứ ba trong D1 (`file=True`). | verified |
| N11 | Con dấu "Báo xong sau khi ghi xong" + "Với việc bắt buộc như ghi báo cáo" | Khuyến nghị | Fact #11 (khuyến nghị trong tình huống D1). Câu giới hạn "Với việc bắt buộc..." nằm cùng cảnh với con dấu. Không nâng thành quy tắc tuyệt đối. | verified |

**Ẩn dụ bóng đá.** Các từ "bóng", "đối thủ", "khoảng trống", "bàn thắng" chỉ nằm trong `video/TREATMENT.md` và tên sự kiện nội bộ. Không có trong chuỗi hiển thị. Màu cyan cho lỗi và đỏ cho "khoảng trống" chỉ là mã màu, không có chữ nào gọi `PermissionError` là "đối thủ". Từ "tỉ số" cũng không xuất hiện trên hình. Không có chữ nào khẳng định hàm tự sửa quyền ghi. Chỉ có "Không tự sửa quyền ghi". Cờ "Ví dụ giả định" có ở mọi cảnh (kể cả cảnh bảng số và con dấu).

**Lỗi:**
- Blocker: 0
- Major: 0
- Minor: 4 (đều là diễn đạt, không sai số liệu)
  - m1. Chế độ "TRỰC TIẾP" (chấm đỏ) hiện khi chiếu 1× bản ghi dựng. "Trực tiếp" gợi ý chương trình đang chạy thật theo thời gian thực, trong khi cùng cảnh đó có "TUA LẠI" cho thấy đây là bản ghi. Đề xuất đổi thành "ĐANG CHIẾU" hoặc "BẢN GHI" nếu sửa hình. Không cần đổi để qua gate.
  - m2. "CHIẾU LẠI" ở 26,57–30,87 s dùng cho lần chạy bản sửa (code khác), không phải chiếu lại cùng một bản ghi. Thanh đồng hồ "Trích hàm xuất · export_fixed" và hình đổi hàm đã làm rõ. Đề xuất đổi nhãn thành "CHẠY BẢN SỬA" nếu sửa hình.
  - m3. Đồng hồ F### đếm ở 30 khung/giây (F200 tương đương khoảng 6,7 s) nên dễ bị đọc như thời gian chạy, trong khi lần chạy thật chỉ mất vài mili giây. Hiện không có nhãn "mô phỏng" riêng cạnh đồng hồ; chỉ có chip "Ví dụ giả định" ở trên. Chấp nhận được. Nếu sửa hình, thêm tiền tố "khung" hoặc chú thích ngắn.
  - m4. Ô "Tầng gọi" xuất hiện (viền đứt, chưa có chữ phụ) từ 30,4 s, trước khi VO nhắc "tầng gọi" ở 37,8 s. Hai dòng chữ trong ô không có "nếu/có thể" như VO, nhưng cùng lúc có VO và phụ đề "Nếu tầng gọi có thể…" nên điều kiện vẫn rõ. Không đổi sai nghĩa.

**Kết luận delta: passed.** 0 blocker, 0 major, 4 minor (m1 đến m4). Kết quả tổng của tập giữ nguyên **passed**. Không sửa `status.yaml` theo yêu cầu.

## Delta lượt 2 (telestrator)

Phạm vi: bốn thay đổi chữ trên hình sau QA (cột N của `storyboard.md`): "ĐANG CHIẾU", "CHẠY BẢN SỬA", "KHUNG nnn", và điều kiện hiện câu "Với việc bắt buộc như ghi báo cáo". Đối chiếu `video/film.js` (MODES, `clockBar`, `stampBoard`), `video/timeline.json` (`segs`, `cues`), `video/onscreen.json`, `video/tools/prepare.py`.

**Chạy lại code:**
- `verify.py` (Python 3.9.6, nạp qua `sys.path.insert` + `runpy`): ba lần chạy khớp từng dòng với `research/code/output.txt` (bỏ qua lỗi: exit 0, "Đã xuất báo cáo", chưa có tệp; sửa bị từ chối ghi: exit 1, `PermissionError: Không có quyền ghi`, chưa có tệp; sửa ghi được: exit 0, có tệp).
- `onscreen_telestrator.py` chạy trên bản sao tạm (`python3 -I`, không ghi đè file video): assert qua, kết quả `{1,0,0}`, `{0,0}`, `{1,1}`. File sinh ra trùng từng byte (`cmp`) với `video/onscreen.json`, và bằng `timeline.json["onscreen"]`.

| # | Thay đổi | Đối chiếu | Verdict |
|---|---|---|---|
| D1 | "TRỰC TIẾP" đổi thành "ĐANG CHIẾU" (chấm đỏ) | `MODES.live`. Dùng cho đoạn phát 1× của ba clip (5,2–8,53; 11,83–12,83; 14,4–15,13; 17,2–19,4; 30,87–33,17; 35,13–37,33 s). "Đang chiếu" nói bản ghi đang phát, không gợi chương trình chạy theo thời gian thực. Cùng cảnh vẫn có "TUA LẠI". Đã khép m1. | verified |
| D2 | "CHẠY BẢN SỬA" ở 26,57–30,87 s | `segs`: clip `denied`, mode `fix`, đúng khoảng này; khớp VO nhịp 5 ("Bỏ khối bắt lỗi đi để lỗi truyền lên", 26,56 trở đi) và thanh "Trích hàm xuất · export_fixed". Đây đúng là lần chạy `export_fixed` có sẵn lỗi, khác lần chạy `export_bad`. Từ 30,87 s đoạn phát chuyển "ĐANG CHIẾU" cho cùng clip, không mâu thuẫn. Cảnh tua (4,33–5,2 và 34,63–35,13 s) vẫn "CHIẾU LẠI" và đúng là tua cùng bản ghi (clip bad rồi denied). Đã khép m2. | verified |
| D3 | Đồng hồ "KHUNG nnn" | `clockBar`: `'KHUNG ' + padStart(3,'0')`, giá trị `round(giây nguồn × 30)`, thêm " ½" khi chạy chậm. Có tiền tố nên không đọc được như giây hay mili giây. Không có chữ "s", "ms" hay đơn vị thời gian nào. Số khung vẫn là đồng hồ bản ghi mô phỏng, chip "Ví dụ giả định" còn trên cùng. Đã khép m3. | verified |
| D4 | Câu "Với việc bắt buộc như ghi báo cáo" chỉ hiện khi phụ đề không đọc câu đó | `timeline.json` cue burn 43,32–45,22 s có cùng câu; `stampBoard` đặt alpha 0 trong khoảng đó, hiện lại sau 45,22 s. Không có lúc nào hai chỗ cùng hiện. Chữ giữ nguyên, không thêm khẳng định. Sau 45,22 s câu nằm cạnh con dấu, nghĩa vẫn là khuyến nghị cho việc bắt buộc (fact #11), không thành quy tắc tuyệt đối. | verified |

**Kiểm tra chéo:** các chuỗi N1–N11 của lượt 1 không đổi trong `onscreen.json` (đã so byte). Nhãn "Ví dụ giả định" còn ở mọi cảnh (`chip()` gọi cùng `bug()`). Không có chuỗi mới ngoài script: chỉ các nhãn chế độ phát và tiền tố "KHUNG". Không PII, không nội dung bảo mật nguy hiểm, không bí mật. Ẩn dụ bóng đá vẫn không xuất hiện trên hình.

**Lỗi:**
- Blocker: 0. Major: 0.
- Minor: m1, m2, m3 đã khép. m4 (ô "Tầng gọi" xuất hiện từ 30,4 s trước khi VO nhắc ở 37,8 s) giữ nguyên, không đổi nghĩa, không cần sửa.
- Ghi chú nhỏ (không phải lỗi): `video/out/qa/` có PNG cũ hơn bản dựng cuối, không dùng làm bằng chứng. Tôi không trích lại frame từ MP4 mới ở lượt này; kết luận về nhãn dựa trên mã nguồn dựng và `timeline.json`. Nên xem lại frame render cuối ở bước QA.

**Kết luận delta lượt 2: passed.** 0 blocker, 0 major, 1 minor còn lại (m4). Không sửa `status.yaml` theo yêu cầu.
