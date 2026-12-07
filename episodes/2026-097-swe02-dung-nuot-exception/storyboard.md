# Storyboard · SWE-02 (dựng lại: telestrator)

**Công cụ:** Lemo Opuscar, style Sports Telestrator (khung dọc), 1080×1920, **30 fps** (theo STYLE.md; v1 dark-keynote 24 fps nằm ở `video-dark-keynote-v1/`). Giọng Hải Đăng giữ nguyên, lời đọc 51,04 giây gồm outro, bản dựng 52,07 giây. Treatment: `video/TREATMENT.md`.

## Bảng nhịp

| Cảnh | Mốc (s) | Hình và hành động |
|---|---:|---|
| Hook | 0,00–4,33 | Khung cuối của lần chạy bị đóng băng: code `export_bad`, kết quả "Đã xuất báo cáo", tỉ số 1–0, thẻ "Tệp đâu rồi?" + "Tệp chưa được tạo", nhãn "Ví dụ giả định" ngay từ frame đầu. Vòng vàng khoanh dòng kết quả từ 0,53 s. |
| Tua lại | 4,33–5,20 | Tua ngược lần chạy: rung ngang, vạch nhiễu, ◀◀ TUA LẠI, đồng hồ khung đếm lùi. |
| Lỗi ghi | 5,20–11,83 | Chiếu 1×. Vòng vàng + nhãn "Ghi báo cáo" ở `write_report()`. Lúc "thiếu quyền ghi" (8,53) đóng băng ①: lơ "PermissionError / Không có quyền ghi". Lúc "trước khi tạo tệp" (10,43) mảng đỏ phủ chỗ kết quả, nhãn "Tệp chưa được tạo". |
| Bắt rồi bỏ qua | 11,83–19,87 | Chiếu chậm tới `except`, đóng băng ② "Bắt lỗi ở đây". Chiếu chậm tới `pass`, đóng băng ③ mảng đỏ + "Lỗi bị bỏ qua". Con trỏ lao xuống `print`, kết quả gõ ra, "BÁO THÀNH CÔNG" 0 → 1. |
| Bảng số | 19,87–26,57 | Quét vàng. Bảng "Cùng một lần chạy": thông báo thành công 1, tệp được tạo 0 (khoanh đỏ), PermissionError trong kết quả 0 (khoanh đỏ). Giữ ≥ 1,8 s. |
| Để lỗi truyền lên | 26,57–34,63 | Quét vàng, chế độ "CHẠY BẢN SỬA". Vòng ở tên hàm + "Không tự sửa quyền ghi". Mảng đỏ phủ `try/except/pass`, ba dòng mờ đi, hàm thu gọn thành `export_fixed`. Đường lơ nét đứt bay lên ô "Tầng gọi". Chạy bản sửa: lỗi bay lên, dòng `print` mờ "Dòng báo thành công không chạy", kết quả hai dòng giữ 1,4 s với nhãn "Trích kết quả". |
| Chạy được | 34,63–43,23 | Tua nhanh 0,5 s rồi chiếu bản ghi được tệp: "TỆP ĐÃ TẠO" 0 → 1 (nhãn "Tệp đã được tạo"), "BÁO THÀNH CÔNG" 0 → 1. Lùi máy, ô "Tầng gọi" sáng lên với hai dòng chữ. |
| Chốt | 43,23–48,23 | Làm phẳng đoạn quay xuống bảng; con dấu "Báo xong sau khi ghi xong" rơi xuống, giữ yên ≥ 2,3 s (45,57–48,07); trong lúc VO đọc "Với việc bắt buộc như ghi báo cáo" (43,43–45,33) bảng chỉ có ô trống nét đứt vàng đúng chỗ con dấu sẽ rơi (không chữ, báo trước con dấu); câu này chỉ nằm ở phụ đề, không còn dòng chữ riêng trên màn hình. |
| Outro | 48,23–52,07 | Quét vàng, thẻ CTA cố định + "Giọng đọc tạo bằng TTS (AI)". |

Gói truyền hình (bug "SOI LẠI LẦN CHẠY" + chế độ, chip "Ví dụ giả định", thanh tỉ số) và phụ đề căn tâm x=540. Cửa sổ đoạn quay y 400–1290, phụ đề y 1310–1438. Vai màu: vàng = thứ theo dõi, lơ = lỗi, đỏ = khoảng trống. Không có mã tập trên hình. Chữ ≥ 30 px, code 36 px. Ngoại lệ có ghi: vòng/mũi tên vẽ và đường lỗi vượt x 900 (là nét vẽ, không phải chữ); rung ngang 13 px khi tua và nhích máy ≤ 4,7 % khi đóng băng.

## Chữ trên màn hình (cột N = chữ mới do bản dựng thêm, cần delta fact-check)

| Chữ | Vị trí | N | Căn cứ |
|---|---|---|---|
| Tệp đâu rồi? / Tệp chưa được tạo / Ví dụ giả định | hook, chip | | script nhịp 1, D1 (như v1) |
| Đã xuất báo cáo, code `export_bad`, `export_fixed` | code, kết quả | | demo.py (khớp AST), D1 |
| Ghi báo cáo, PermissionError / Không có quyền ghi, Lỗi bị bỏ qua, Để lỗi truyền lên, Trích hàm xuất, Trích kết quả | nhãn | | như v1, đã fact-check |
| SOI LẠI LẦN CHẠY | tên chương trình (bug) | N | tên tự đặt, không phải khẳng định kỹ thuật |
| PHÂN TÍCH / ĐANG CHIẾU / CHIẾU LẠI / CHẠY BẢN SỬA, TUA LẠI | chế độ phát | N | chỉ trạng thái phát (đổi từ "TRỰC TIẾP" và dùng "CHẠY BẢN SỬA" cho lần chạy bản sửa, theo fact-check delta m1 m2) |
| KHUNG 000–KHUNG 200 + ▶ ❚❚ ◀◀ | đồng hồ khung bản ghi | N | số khung của bản ghi mô phỏng, không phải thời gian chạy thật (thêm chữ "KHUNG", theo fact-check delta m3) |
| BÁO THÀNH CÔNG n – n TỆP ĐÃ TẠO | thanh tỉ số | N | bộ đếm từ `output.txt` qua `onscreen_telestrator.py` (1/0, 0/0, 1/1) |
| Bắt lỗi ở đây | nhãn ② | N | VO nhịp 3 |
| Tệp được tạo 0 / Thông báo thành công 1 / PermissionError trong kết quả 0 / Thông báo không nhắc đến quyền ghi / chưa được tạo / Cùng một lần chạy | bảng số | N | D1, fact #1 #6 |
| Không tự sửa quyền ghi | nhãn | N | fact #7 |
| Dòng báo thành công không chạy | nhãn | N | fact #8, VO nhịp 5 |
| Tầng gọi / báo lỗi cho người dùng / hoặc chọn cách xử lý phù hợp | thẻ | N | fact #10 |
| Tệp đã được tạo | nhãn | N | D1 lần chạy 3 |
| Báo xong sau khi ghi xong (con dấu; "Với việc bắt buộc như ghi báo cáo" chỉ ở phụ đề, ô trống nét đứt không chữ) | con dấu | | fact #11 (như v1) + VO nhịp 7 |
| Follow kênh… / Giọng đọc tạo bằng TTS (AI) | outro | | cố định |

## Metadata đăng bài (nháp)

- **Tiêu đề:** Python báo đã xuất, nhưng tệp đâu rồi?
- **Mô tả:** Một ví dụ giả định về `except PermissionError: pass`. Nếu hàm không thể xử lý lỗi ghi báo cáo, hãy để lỗi truyền lên và chỉ báo thành công sau khi ghi xong. Giọng đọc tạo bằng TTS (AI).
- **Hashtag:** #Python #LapTrinh #SoftwareEngineering #XuLyLoi
