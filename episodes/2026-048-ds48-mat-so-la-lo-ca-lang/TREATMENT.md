# Treatment — Mất sổ là lộ cả làng

## Ba hướng cấu trúc
1. Theo chân cuốn sổ nợ: từ kho làng bên bị mất bản sao, đến lệ viết sổ bằng mật mã, rồi lật tranh giải thích encryption at rest. Một vật xuyên suốt, chứng minh hook; chọn hướng này.
2. Theo chân người lạ: kể từ phía kẻ cầm sổ. Hấp dẫn nhưng dễ vẽ cách lấy sổ, trái luật 9.
3. Bắt đầu từ sơ đồ ổ đĩa, backup, key management rồi mới quay về làng: rõ thuật ngữ nhưng mất sự tò mò của hook và không nối được teaser ds47.

## Phim được chọn
Mở bằng kho làng bên đóng kín, ba ổ khoá nguyên (khớp teaser ds47), người lạ mặt trống ôm cuốn sổ đi xa dần trên bờ ruộng. Lệ cất bản sao ở làng bên: lúc đầu sổ kho (ds30), nay mọi sổ kể cả sổ nợ. Một đêm bản sao biến khỏi kho, ai cầm cũng đọc được; khoá cửa hết tác dụng vì sổ đã ra ngoài. Cụ Bá lập lệ: sổ viết mật mã, chìa giải cất ở hòm giữ chìa (người giữ ở đình, nhắc ds47), chìa có bản sao ở nơi thứ ba; giá là thêm thứ phải canh, phải thử mở lại, mất mọi bản chìa thì sổ không mở được. Tiếng mõ, tờ giấy lật: encryption at rest (≠ lúc đang truyền, chỉ một dòng nhỏ về TLS), ổ đĩa và backup đều mã hoá, khoá dữ liệu thường để cạnh dữ liệu ở dạng đã mã hoá còn khoá mở được nó cất riêng, cái giá của khoá (bản sao khoá, giữ lâu bằng backup, thử khôi phục), giới hạn (không che người có quyền đọc) và chỗ khác với làng (máy tự giải mã; chiếm được chương trình thì đọc được). Quay về mặt trước: sổ mật mã ở kho làng bên, hòm chìa ở đình, câu kết. Teaser kết ở lò rèn bác Thiết với chồng dao gãy, khớp hook ds49. Lời đọc theo script v1.3 (fact-check passed 2026-11-10); thời điểm theo `vo.original.json` (73,3s), thêm khoảng nghỉ để đọc chữ.

## Hình, nhịp, âm thanh
Tranh Đông Hồ trên giấy điệp, nét khắc đen, đỏ son, vàng, xanh. Mặt trước nhịp 1, 3, 4 là tranh đêm nền chàm cho kho làng bên; nhịp 2, 5, 6, 13, 14 nền giấy. Mặt sau (nhịp 7–12) sơ đồ theo trục dọc quanh x=540, **ô `encryption at rest` là điểm nhấn đỏ duy nhất**, mọi dấu hiệu khác dùng đen hoặc chàm. Căn cụm hình, tiêu đề, phụ đề, outro quanh x=540; các hàng sơ đồ được đặt lại tâm bằng `row()`. Giọng Thanh Bình, nhạc đàn tranh, tiếng mõ ở nhịp chuyển sang hệ thống, nhạc lùi dưới lời, tiếng gỗ nhẹ ở nhịp 2, 5, 6. Sổ chữ rõ chỉ là nét ngắn (không đọc được, không tên thật); sổ mật mã là hàng ô vuông đều, không phải bảng thay chữ. Không vẽ cách vào kho hay cách chiếm chương trình; không tên công ty hay sản phẩm; không vẽ tráp thư. Không tái hiện tranh có thật.

## Kiểm chứng
Kiểm frame hook (cửa đóng, ổ khoá nguyên), mọi nhịp (đầu–giữa–cuối) và chuyển cảnh, cartouche nhịp 2 đủ "nay mọi sổ", chìa không đè nhãn, chữ trong sổ không chạm mép, safe zone và tâm 540, phụ đề khớp VO, loudness −14 LUFS, mã xuất. Người nghe lại các điểm ASR nhận lệch (nhịp 1, 5, 14). Đối chiếu teaser nhịp 14 với hook ds49 và hook nhịp 1 với teaser ds47. QA độc lập trước publish-ready.
