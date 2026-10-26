# Giọng đọc — Chuyện làng Đình Sinh

**Đã chốt (2026-10-26, người dùng chọn sau khi nghe thử):** VieNeu-TTS v3 Turbo, giọng **Thanh Bình** (nam, nhãn "Bắc", phong cách kể chuyện). Dùng cố định cho toàn bộ bản tiếng Việt của mùa 1.

| Mục | Giá trị |
|---|---|
| Mô hình | `pnnbao-ump/VieNeu-TTS-v3-Turbo` (Apache-2.0), chạy CPU qua ONNX trên máy local |
| Giọng | `Thanh Bình` — nhãn vùng miền/phong cách do tác giả mô hình gắn, người dùng đã nghe và chọn |
| Chi phí / giới hạn | Miễn phí, không giới hạn (chạy trên máy), nhanh gấp ~6–7 lần thời gian thực trên Mac arm64 |
| Cài đặt | `scripts/tts/setup.sh` (một lần; ~540 MB mô hình) |
| Tạo lời đọc một tập | `scripts/tts/tts.sh scripts/tts/render.py episodes/<id>` |
| Từ điển phát âm | [pronunciation.tsv](pronunciation.tsv) — chỉ áp lên lời đọc, chữ trên màn hình giữ nguyên |
| Kiểm tra thuật ngữ | `scripts/tts/tts.sh scripts/tts/terms_test.py` |
| Mẫu thử và kết quả so sánh | [voice-test/](voice-test/README.md) |

## Quy tắc

1. **Một giọng cho cả mùa.** Đổi giọng = tạo lại toàn bộ lời đọc và nghe lại.
2. **Không sửa lời đọc bằng tay trong file âm thanh.** Muốn đổi cách đọc → sửa `pronunciation.tsv` hoặc script rồi tạo lại.
3. **Mọi thuật ngữ mới** xuất hiện trong lời đọc phải được thêm vào `pronunciation.tsv` và nghe lại. Từ điển có trạng thái `ok` / `fixed` / `ear?`; chỉ `ok` và `fixed` là đã được nhận dạng giọng nói xác nhận (kiểm tra sơ bộ, **không** thay thế việc nghe).
4. **QA phải nghe hết lời đọc** của từng tập, chú ý thuật ngữ, từ đồng âm và nhịp ngắt câu.
5. **Mô tả bài đăng** phải có dòng ghi chú TTS (xem [publish-notes.md](publish-notes.md)).
6. **Không clone giọng người thật** nếu chưa có sự đồng ý bằng văn bản của họ.

## Đo thực tế (tập 1, Thanh Bình)

Lời đọc cả tập: **74,9 giây** (nhịp nghỉ 0,3 giây giữa các nhịp), nhanh hơn nhiều so với mốc thời gian ước lượng trong script (tới 94 giây). Thời lượng thật từng nhịp nằm ở `episodes/<id>/assets/audio/vo.vi/vo.json`. **Storyboard phải dùng file này làm mốc**, không dùng cột thời gian trong script (chỉ là giả định). Ví dụ nhịp 12 ("Khác với làng") đọc mất 8,1 giây trong khi script dành 4 giây; các nhịp 7 và 3 thì ngắn hơn dự kiến.

## Câu outro cố định (từ ds05)

`render.py` thêm một nhịp cuối `kind: "outro"` từ [outro.vi.txt](outro.vi.txt) (cách nhịp trước 0,6 giây, `--outro-gap`) cho mọi tập ds≥05; `--no-outro` để tắt. Nhịp này nằm trong `vo.json` và `vo.vi.wav`, nên storyboard/phụ đề phải tính nó vào thời lượng và hiện trên hình cùng `disclaimer_fiction`/`disclaimer_tts`.

## Tính lặp lại

Mô hình lấy mẫu ngẫu nhiên. `scripts/tts/lib.py` cố định hạt giống theo nội dung văn bản: cùng văn bản + cùng giọng → cùng âm thanh, nên sửa một câu không làm các câu khác đổi giọng đọc. Muốn thử cách đọc khác cho một câu, đổi văn bản (hoặc từ điển phát âm) hoặc truyền `seed`.

## Giấy phép — việc còn mở

- Trang mô hình ghi Apache-2.0 và cho phép dùng giọng có sẵn trong nội dung kiếm tiền; dữ liệu huấn luyện không công bố giấy phép; README của dự án còn dòng "personal use" mâu thuẫn. **Cần hỏi tác giả (pnnbao97/VieNeu-TTS trên GitHub) và lưu câu trả lời vào đây trước khi đăng tập đầu.**
- Nếu câu trả lời không thuận lợi: dùng giọng khác của VieNeu có giấy phép rõ hơn, hoặc Piper `vais1000` (dữ liệu CC BY 4.0, chất lượng thấp hơn).

## Bản tiếng Anh

Chưa chọn giọng. Tiêu chí tương tự: miễn phí, không giới hạn, chạy local (Kokoro, đã có sẵn trong skill `media-use`, là ứng viên đầu tiên).
