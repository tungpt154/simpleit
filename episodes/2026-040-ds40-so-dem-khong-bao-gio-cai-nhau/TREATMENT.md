# Tập 40 — Sổ đếm không bao giờ cãi nhau

Tiếp tục phong cách Đông Hồ và kịch bản v2.2 đã chốt, giọng Thanh Bình, tiếng Việt, 1080×1920 ở 24 fps. Không thay nội dung kỹ thuật.

Ba cấu trúc cân nhắc: (1) hai sổ đối chiếu rồi mở thành bảng nhiều cột; (2) chuyến thư đi qua năm xóm; (3) đi từ công thức rồi quay lại làng. Chọn (1) vì sai số 3 và 5 hiện ngay, người xem thấy vì sao phải giữ từng phần trước khi học tên CRDT. Không lấy cấu trúc phim demo.

Mở bằng hai sổ và phép gộp sai; thư trùng làm tổng 8 thành 13. Cụ Bá kẻ từng cột, thao tác gộp chọn số lớn hơn từng cột, rồi trả hàng cho thấy cần bộ cột trừ. Cảnh nhận đơn vượt kho giữ kho ở một chỗ. Tiếng mõ ở nhịp 8 mở mặt sau giấy: ghi cục bộ, phép gộp, hội tụ có điều kiện, G/PN-Counter và giới hạn kho. Nhịp 13 nối cột với máy; kết về ông Lành, teaser sổ nợ và outro cố định.

Bố cục: tiêu đề y275, vùng minh hoạ y550–1250, phụ đề y1300. Các ô số lớn, mũi tên có khoảng hở; mỗi nhịp chỉ một thao tác chính. Camera khoá khi đọc bảng; đẩy chậm ở hook, trượt ngang qua năm xóm, kéo ra khi thêm ô, dồn vào giới hạn kho. Hình bước 8fps, camera 24fps. Đặc trưng là bảng cột nở ra để số 3 và 5 vẫn giữ riêng, tổng 8 không đổi khi thư trùng.

Âm thanh: nhạc đàn tranh ngũ cung gốc, nhạc hạ dưới lời; tiếng giấy khi thay sổ, gõ gỗ khi chọn ô, một tiếng mõ chuyển phần kỹ thuật. Lặng ngắn trước giới hạn kho và câu kết. Mọi mốc theo vo.json thực tế. Phụ đề lấy nguyên văn lời đọc, ASR chỉ cung cấp thời gian.

Kiểm tra: kiểm chứng độc lập trước production, kiểm bbox mọi pha, xem frame lớn cả cảnh và chuyển cảnh, đối chiếu ASR, kiểm H.264/AAC, âm lượng và QA độc lập. Xuất MP4/SRT/poster, publish.md có nguồn và ghi chú làng hư cấu/TTS. Không đăng lên nền tảng.
