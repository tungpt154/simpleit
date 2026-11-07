# Treatment — Thêm một cuốn sổ, chép lại cả kho

Ngày: 2026-11-08. Script v1.4 giữ nguyên. Series đã duyệt phong cách Đông Hồ, tiếng Việt, giọng Thanh Bình. 1080×1920, 24 fps. Mốc storyboard lấy từ VO thật sau fact-check.

## Ba cấu trúc cân nhắc
1. **Từ hỗn loạn sang một vòng tròn:** mở sáu sổ và giấy chuyển lung tung; ông Lành vẽ vòng rồi chỉ một đoạn phải đổi. Sang mặt sau đối chiếu thuật toán. Chọn vì kể đúng thứ tự script và thay đổi đọc được bằng hình.
2. **Hai cột mod/vòng suốt phim:** so sánh trực tiếp nhưng chật, nhân vật và vòng quá nhỏ. Không chọn.
3. **Theo một tờ khai hộ:** dễ đồng cảm nhưng không cho thấy chuyển giữa nhiều sổ cũ. Không chọn.

## Logline và đường dây
Ông Lành thêm sổ mà phải chép gần hết; vòng tròn đổi cách tìm sổ, giúp chỉ chép phần được giao lại. Kết quay về ông Lành với xấp giấy mỏng, trước teaser thẻ bài của chị Lái.

## Chuẩn tham chiếu
Tập ds15 của chính dự án: học ngữ pháp tên hộ → số → sổ và mũi tên chuyển; không lặp bố cục hay cảnh. Tranh Đông Hồ: học màu phẳng, đường khắc, giấy điệp; không sao chép bức tranh, nhân vật hay bố cục nổi tiếng. So với demo: khác cấu trúc nhiều cảnh, mở hỗn loạn, signature vòng chia hộ, đường camera, nhạc có lời, kết teaser (6/6).

## Hình và camera
- B1: cận sáu sổ, giấy chạy giữa sổ cũ lẫn mới, ông Lành lớn ở dưới; kéo ra nhẹ để lộ khối lượng việc.
- B2: toàn cảnh nhà Thủ Bạ và hàng hộ mới, không số dân.
- B3–5: cận quy tắc và hàng sổ; nhịp thêm sổ ngắn, cảnh chép lại dồn hơn. Không in số dư cạnh sổ 1–5.
- B6–7: giữ dài cho mắt theo chiều kim đồng hồ. Vị trí sổ không đều. Thêm sổ mới giữa hai điểm: đoạn trước sổ mới đổi màu, hộ từ successor chuyển về sổ mới.
- B8: trước mỗi sổ một điểm, sau nhiều ký hiệu cùng số sổ; sổ mới có nhiều điểm nhận phần nhỏ từ các sổ cũ. Ký hiệu là các điểm của một sổ, không phải sổ vật lý mới.
- B9: rửa mặt trước về giấy rồi in mặt sau đúng tiếng mõ; không lật 3D. Ô máy thay cuốn sổ.
- B10–13: vòng, đoạn dời, nhiều điểm, danh sách điểm và luồng chuyển dữ liệu lần lượt. Phần kỹ thuật đen/chàm, chỉ đỏ cho máy mới hoặc khái niệm trọng tâm. Camera đẩy nhẹ, kéo ra nhẹ, trượt giấy theo ngang và locked khi cần đọc.
- B14: ba vòng xếp dọc, đoạn dời ngắn/vừa/dài, cùng một điều kiện mỗi máy một điểm; không phần trăm minh hoạ.
- B15: trở lại mặt trước, sổ và ông Lành yên, cartouche câu kết đỏ son.
- B16: chị Lái khăn xanh, người nhận thẻ, cửa kho; trao thẻ là một hành động có anticipation và hold.
- Outro: giấy điệp, con ấn pictogram, dòng làng hư cấu/TTS và CTA đúng nguyên văn.

## Nhịp, cue và âm thanh
Timeline duy nhất: vo.json → content.json/cues.json → hình, SRT, nhạc. Nhân vật/giấy bước 8 fps, camera 24 fps. Mỗi tờ in màu trong ~0.3s, chữ giữ tách khỏi vùng art. Nhạc đàn tranh ngũ cung D F G A C, thưa hơn ở vòng. Sáo mẫu bổ sung mặt sau; mõ chỉ đúng tín hiệu B9. Hai khoảng gần im lặng ở trước B6 và B15. J-cut giấy trước B9; L-cut nốt đàn qua B15. Foley giấy theo chuyển tờ, gỗ khi thêm sổ, bút khi chép; nền gió nhẹ. VO nổi trên nhạc, mux -14 LUFS, true peak <= -1 dBTP.

## Chữ và layout
Plaque ngang trong x80–880, y275 trở xuống; Noto Serif >=44, tiêu đề ngắn Alfa 64. On-screen chỉ dùng chuỗi trong cột đã fact-check, chia nhiều trạng thái theo ý/câu. Phụ đề Noto Serif 44, tối đa hai dòng, x80–880, y1300–1450. Vùng art kết thúc y1288; mọi nhóm rời cách nhau >=12px. Nhóm vòng và điểm thuộc cùng sơ đồ là chồng có chủ ý; nhãn vẫn kiểm không đè điểm/vật khác. Nguồn S2/S3/S4 cho biểu thức và năm ở dòng phụ đủ lớn. Không vẽ số dư gây lệch 0-based/1-based.

## Kiểm và bàn giao
Kiểm độc lập fact-check trước dựng; layout mọi phase; ảnh đầu/giữa/cuối mỗi beat và chuyển cảnh; trích frame từ MP4, đo codec/fps/duration/loudness/blackdetect; ASR lời và thời gian phụ đề. QA độc lập ghi rõ phần nghe cảm quan chưa làm được, không coi ASR là nghe tai. Export MP4, poster, SRT, source/build, credits và publish.md theo cấu trúc ds39. Không publish.
