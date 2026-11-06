# Tập 39 — Hai xóm cùng sửa một món nợ

Thiết kế dựa trên script v2.2 và phong cách Đông Hồ đã duyệt của series. Tiếng Việt, Thanh Bình, 1080×1920, 24 fps. Không đổi nội dung đã kiểm chứng; thời gian dựng lấy từ VO thực.

## Ba cấu trúc cân nhắc
1. Hai sổ đặt song song, cùng một dòng nợ thay đổi; đối chiếu hai luật; chuyển mặt giấy sang sơ đồ. Chọn: người xem theo được một đối tượng xuyên suốt.
2. Đi theo Cam qua đường ngập: có không khí nhưng dễ lấn thời gian giải thích hai luật.
3. Toàn bộ là sổ cận cảnh: số dễ đọc nhưng thiếu nhân vật và liên tục với series.

## Dàn cảnh được chọn
Hook: hai trang sổ lớn, 7 và 12 cùng sai. Mở ra năm xóm và hai nơi được ghi. Đường ngập chia đôi hai hành động: trả 3 trước, vay 2 sau. Nhãn giờ Thìn / giờ Mão cố ý trái thứ tự thực vì trống Chài chậm. Khi thông đường, hai trang được đặt cạnh nhau.

Luật 1 giữ 7 theo giờ trống, loại 12; phần vay 2 bị mất khỏi sổ. Luật 2 giữ cả hai, lần lại 10 − 3 + 2 = 9, đổi lại chậm và cần người. Signature: hai trang số khác nhau đi qua hai cách xử lý, không biến thành phép cộng 7 + 12.

Tiếng mõ mở mặt giấy dó: hai bản sao cùng nhận ghi; phân biệt với split brain; xung đột chỉ phát hiện khi đồng bộ; LWW và nhiều phiên bản/luật gộp. Khác biệt là bản thua thường mất lặng lẽ. Kết trở về sổ làng và luật gộp; teaser sổ nhiều cột; outro nguyên văn + làng hư cấu + TTS.

## Hình, chuyển động và âm thanh
Giữ bảng màu năm mực, giấy điệp, nét đen kín, nhân vật canon. Chữ nằm trong x=80–880; tiêu đề từ y=275; art kết thúc trước y=1288; phụ đề y=1300, tối đa hai dòng. Các con số trên sổ đủ lớn. Nhân vật bước 8 fps, camera 24 fps. Push nhẹ hook/luật 1, pan giữa hai xóm, pull-back đối chiếu, locked shot để đọc phép tính. Mỗi cảnh in theo lớp 0.32s, chuyển mặt giấy không xoay 3D.

Nhạc đàn tranh ngũ cung nguyên tác, nhỏ dưới VO; tiếng giấy, nước, bút/đặt sổ theo hành động; một tiếng mõ đầu Engineering. Hai khoảng gần lặng trước Engineering và câu kết. Không tiếng báo ở cảnh LWW mất bản thua.

## Kiểm tra
Fact-check độc lập trước production; timing từ vo.json; ASR hỗ trợ soát VO và căn phụ đề; checker bố cục mọi phase; frame đầu/giữa/cuối từng beat và chuyển cảnh, render MP4, ffprobe/loudness/blackdetect; QA độc lập ghi rõ các giới hạn chưa kiểm được. Xuất video, poster, SRT, storyboard, credits và metadata bài đăng.

## Benchmark và khác demo
Benchmark nội bộ: ds38 (nhận diện cast/giấy và safe zone), ds33 (chừa khoảng trống giữa hình/chữ). Chỉ học engine và mức kiểm tra; không lấy câu chuyện, shot order hay nhạc. So với demo style 21s: khác cấu trúc (hai luật), mở phim (hai số sai), signature (so hai cách gộp), đường camera (không crash-zoom texture), hình nhạc (duck theo VO), và kết (teaser có lời rồi disclaimer). Outro giữ quy ước series.

## Shot/cue map
Nhịp 1 cận hai sổ, push để đọc số; 2 toàn cảnh năm xóm, pan chậm; 3 trung cảnh chia hai bên nước ngập, locked để theo thứ tự trả/vay; 4 hai sổ đặt cạnh nhau, pull-back; 5 cận sổ/trống, push theo lựa chọn giữ 7; 6 trung cảnh người đối chiếu và phép tính, locked; 7–12 mặt sau giấy với sơ đồ tĩnh và thay đổi giá trị có chủ đích; 13 hai sổ và tờ luật, locked; 14 cụ Bá với sổ cột trống; outro con ấn cùng disclaimer. Thời gian chính xác ở storyboard.md.

| Đoạn | Nhạc | Nền/foley | Điểm đồng bộ |
|---|---|---|---|
| 1–2 | Đàn tranh ngũ cung nhẹ | Giấy đặt, nền gió nhẹ | Đầu nhịp; beat 2 giấy vào trước 60 ms |
| 3–6 | Nhịp đàn giữ nhỏ | Nước, đặt sổ/gỗ | Trả/vay theo nửa nhịp 3; giấy nhịp 6 |
| 7–12 | Duck dưới VO | Mõ chỉ đầu nhịp 7; giấy; không chuông lúc mất bản | Gần lặng -0.5…+0.22s quanh nhịp 7 |
| 13–outro | Thưa nốt, đuôi lắng | Giấy và dấu trang trí | Gần lặng -0.5…+0.22s quanh nhịp 13 |

Lưới nhạc cơ sở: một nốt mỗi 1.95 giây, D minor pentatonic; hit theo mốc VO thay vì ép lời vào nhịp nhạc. Cues và caption cùng suy từ vo.json. Hình thứ hai ở nhịp 3 hiện sau nửa nhịp để bảo toàn thứ tự thực; LWW loại bản 12 sau khi luật được nói.
