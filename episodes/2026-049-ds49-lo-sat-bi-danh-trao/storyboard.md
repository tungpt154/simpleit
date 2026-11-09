# Storyboard — Lô sắt bị đánh tráo

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Mốc dưới lấy từ `assets/audio/vo.vi/vo.json` (Thanh Bình, tổng 78,30s trước khi thêm nghỉ đọc plaque). Không tạo lại TTS. Bố cục, tiêu đề, hình chính và phụ đề căn x=540; xem các frame và kiểm sai số ≤1 px.

| Nhịp | Bắt đầu | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---|---|---|
| 1 | 0.00s | Dao gãy cả loạt… mà không ai biết làm từ lô sắt nào. | **Dao gãy cả loạt — lô sắt nào?** | Cận: chồng dao mới rèn trên chiếu, lưỡi gãy ngang hàng loạt; bác Thiết đứng giữa, quay nhìn dãy lô sắt xếp sau lưng, lô nào cũng giống lô nào. |
| 2 | 3.18s | Phường rèn mua sắt lò xa. Lô về ngày một nhiều, qua nhiều tay buôn. | Cartouche: `Lò sắt → tay buôn → đò → chợ xóm khác → phường rèn` | Từ trên cao: một lò nấu sắt ở xa (khói, không gắn xóm nào); các lô buộc lạt đi qua tay buôn gánh, qua bến đò, qua chợ xóm khác rồi tới phường rèn. Nhịp tăng: lúc đầu một gánh, rồi hàng gánh nối nhau. |
| 3 | 6.92s | Giữa đường, một lô bị tráo bằng sắt kém. Dao gãy hàng loạt, không rõ mẻ nào, thu hồi hết. | **Lô bị tráo giữa đường** · **không rõ mẻ nào → thu hồi hết** | Ở bến đò: một lô đặt xuống, một lô xám xỉn nằm vào chỗ ấy; người lạ mặt trống đã khuất sau luỹ tre (không vẽ cách tráo). Ở phường rèn: dao gãy; dân làng mang dao trả thành đống trước cửa. |
| 4 | 12.02s | Lò sắt ghi mã tóm tắt từng lô vào bản kê, đóng dấu. Phường rèn so dấu với mẫu ở đình, so lô với bản kê. | **Bản kê:** mã tóm tắt từng lô · **có dấu của lò** · đối chiếu **mẫu dấu ở đình** | Ở lò: dòng ký hiệu ngắn cạnh mỗi lô (không vẽ thành con dấu), dấu đỏ của lò ở cuối bản kê. Ở đình: bảng mẫu dấu (hình ds28) có thêm mẫu của lò; người phường cầm bản kê so. Mẫu do tay buôn tự mang bị gạch chéo. Rồi so từng lô với từng dòng. |
| 5 | 18.64s | Bản kê không dấu thì tráo lô, tráo luôn bản kê. Phường ghi sổ: mẻ nào dùng lô nào. | **Bản kê không dấu = không chứng minh gì** · **Sổ: mẻ dao ↔ lô sắt** | Chia đôi: trái, bản kê không dấu nằm trong gánh, bị thay cùng lúc với lô (chỉ thấy kết quả); phải, cuốn sổ phường rèn, mỗi dòng nối một mẻ dao với một lô bằng nét chỉ. |
| 6 | 23.58s | Giá: tốn công ghi chép. Dấu đúng, sắt vẫn phải thử. | **Giá: tốn công ghi chép** · **Dấu đúng ≠ sắt tốt** | Thợ rèn cặm cụi ghi sổ, nhíu mày; bác Thiết bẻ thử một thanh sắt từ lô có dấu đúng. |
| 7 | 27.00s | *(tiếng mõ)* Trong hệ thống, đây là **software supply chain**, chuỗi cung ứng phần mềm. Phần mềm dùng thư viện bên khác; mỗi khâu có thể bị sửa. | **SOFTWARE SUPPLY CHAIN** · chuỗi cung ứng phần mềm · `dependency` = thành phần của bên khác · mã nguồn → build → đóng gói → phân phối | Tờ giấy lật sang mặt sau: dãy ô mực chàm "mã nguồn → build → đóng gói → phân phối → app của mình"; ô app có vài ô `dependency` nhỏ. Mỗi mũi tên có một chấm đỏ (chỗ có thể bị sửa). Biểu tượng lò cạnh ô đầu, tay buôn và bến đò cạnh mũi tên, phường rèn cạnh ô app. |
| 8 | 33.62s | Bản kê là danh sách mã tóm tắt, **hash**. Mã phải lấy qua kênh tin cậy, hoặc được ký. | `hash` = mã tóm tắt · bản gốc / bản đã sửa → **mã khác hẳn** · *(dòng nhỏ)* mã tải cùng đường với file: chống file hỏng, **không chống bị tráo** | Hai dòng SHA-256 nguyên văn từ `research/code/output.txt` phần A, nhãn "bản gốc" và "bản đã sửa"; **không** hiện chuỗi gốc. Rồi ô file và ô mã đi chung một mũi tên qua tay buôn, cả hai bị thay; mũi tên thứ hai từ đình mang mã gốc, so ra lệch. |
| 9 | 38.56s | Dấu là **chữ ký số** của nơi làm; khoá để kiểm phải lấy từ nơi tin cậy. | `digital signature` = chữ ký số · khoá để kiểm → **lấy từ nơi tin cậy** · bản kê có ký: sửa ở tay nào, kiểm là lộ | Dấu đỏ của lò cạnh ô `digital signature` trên bản kê; bảng mẫu dấu ở đình cạnh ô "khoá để kiểm" (nằm trong ô chữ ký), ký hiệu tích "nguồn tin cậy"; ô "khoá do tay buôn đưa kèm" bị gạch chéo. Bản kê có ký bị sửa một dòng → dải chữ ký chuyển "không khớp". |
| 10 | 42.38s | Ghim phiên bản kèm mã tóm tắt để máy từ chối file không khớp. | ghim phiên bản + `hash` · file lệch → **từ chối** · *(dòng nhỏ)* có công cụ phải tự bật chế độ kiểm · *(dòng nhỏ)* ghim giữ đúng bản đã chọn, **không làm bản ấy tốt lên** | Dòng cấu hình minh hoạ (pseudo-code): `thu-vien == 1.2` · `hash: ••••` ; file tải về có mã lệch bị đẩy ra, ký hiệu ✕. |
| 11 | 45.96s | Sổ mẻ dao là **SBOM**, danh mục thành phần. Lỗ hổng mới thì tra được nhanh sản phẩm nào có nó, nếu danh mục đủ và cập nhật. | **SBOM** · Software Bill of Materials · danh mục thành phần · lỗ hổng mới → tra **nhanh hơn** sản phẩm nào có nó · *nếu đủ và cập nhật* · *(dòng nhỏ)* có thành phần ≠ chắc chắn bị ảnh hưởng | Ô đỏ "SBOM" (điểm nhấn đỏ duy nhất) với ba dòng "app A ← thư viện X 1.2", "app B ← thư viện Y", "app C ← thư viện X 1.2"; biểu tượng sổ mẻ dao cạnh ô. Ký hiệu "!" trên "thư viện X 1.2" → hai mũi tên ngược về app A và app C sáng lên. |
| 12 | 53.70s | Giá: thành phần đổi là phải cập nhật danh mục. | **Giá:** thành phần đổi → cập nhật SBOM · ghim rồi → phải **tự nâng bản vá** | Một dòng trong ô SBOM đổi phiên bản, cả danh mục được ghi lại; cạnh dòng ghim, mũi tên "bản vá" chờ người bấm. |
| 13 | 56.24s | Chữ ký hợp lệ chưa có nghĩa phần mềm an toàn. | **Chữ ký hợp lệ ≠ phần mềm an toàn** · chữ ký chỉ nói: ai giữ khoá đã ký, và chưa bị sửa từ lúc ký | Ô file có chữ ký "hợp lệ", bên trong vẫn một chấm đỏ; biểu tượng bác Thiết bẻ thử thanh sắt (nhịp 6) cạnh ô. |
| 14 | 59.18s | Khác với làng ở chỗ: thư viện có thể dùng thư viện khác, nhiều tầng. Danh mục nên ghi cả lô của lô; chỗ chưa biết, ghi chưa biết. | **Khác với làng:** lô của lô = thành phần của thành phần · chỗ chưa biết → **ghi rõ chưa biết** | Ô "thư viện X" mở thành cây: X dùng P, P dùng Q…; mỗi tầng một dòng mới trong ô SBOM. Tầng sâu nhất có ký hiệu "?" và nhãn "chưa biết". |
| 15 | 66.36s | Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu. | Cartouche đỏ son: *"Mình làm cẩn thận chưa đủ. Phải biết cái mình nhận vào từ đâu, và đã dùng vào đâu."* | Quay về mặt trước: phường rèn, bản kê có dấu đỏ trên bàn, cuốn sổ mẻ dao mở; bác Thiết rèn tiếp; con ấn đỏ góc tranh. |
| 16 | 70.82s | Nhưng rồi… lần theo sổ, mới thấy sổ ra vào kho tuần trước đã bị chính người vào kho sửa. | **Tập sau:** Sổ ra vào bị sửa | Đêm, trong kho: cuốn sổ ra vào mở trên bàn; trang **sạch**, mực ngay ngắn, không vệt tẩy, không nét đè; chỉ bàn tay cầm bút lông rút khỏi khung (không mặt, không vẽ cách sửa). |

Outro từ 75.98s; hiện tuyên bố làng hư cấu và giọng TTS, cùng lời kêu gọi cố định. Tổng VO 78,30s trước nghỉ plaque.

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart LR
  src[mã nguồn] --> build[build]
  build --> pkg[đóng gói]
  pkg --> dist[phân phối]
  dist --> app[app của mình]
  dep[dependency] --> app
```

Mặt sau tờ tranh (nhịp 7–14): nét đen + xanh, **một** điểm nhấn đỏ là ô SBOM ở nhịp 11. Chấm đỏ nhỏ trên mũi tên nhịp 7 là chỗ có thể bị sửa, không phải điểm nhấn thuật ngữ.

## Lưu ý dựng
- Lò sắt ở xa, không gắn Gốm/Chè/Chài/Lụa. Người lạ mặt trống; không vẽ thao tác tráo, chỉ kết quả.
- "Dấu" chỉ là chữ ký (dấu đỏ của lò). Mã tóm tắt vẽ thành dòng ký hiệu, không thành con dấu. Con ấn đỏ chỉ ở góc tranh nhịp 15.
- Mẫu dấu treo ở đình (nhắc ds28); mẫu tay buôn mang tới bị gạch chéo.
- Nhịp 8: hai dòng SHA-256 từ `output.txt` phần A; không hiện chuỗi gốc.
- Nhịp 10: `thu-vien == 1.2` là pseudo-code. Nhịp 16: trang sổ sạch, khớp hook ds50.
- Chữ trên màn hình copy cột on-screen của script v1.3. Không nêu xz, Log4j, SolarWinds, tên công cụ.
- BACK = nhịp 7–14. Tiếng mõ ngay trước nhịp 7. Căn x=540.

## Metadata đăng bài (nháp)
- Tiêu đề: Lô sắt bị đánh tráo
- Mô tả: Phường rèn mua sắt qua nhiều tay. Một lô bị tráo giữa đường, dao gãy cả loạt mà không rõ mẻ nào. Phần mềm mình chạy cũng gồm thành phần của bên khác: phải kiểm nguồn gốc và toàn vẹn, và phải biết mình đã dùng nó vào đâu.
- Hashtag: #chuyenlangdinhsinh #supplychain #sbom #baomat #hethong
- Chân mô tả bắt buộc: làng hư cấu + giọng TTS. Điều kiện còn mở: chưa nghe tai.

Khoảng nghỉ đọc plaque đã thêm sau nhịp 4, 7, 8, 10, 11, 12, 13 và 15; lời nói giữ nguyên.

## Mốc hiện hành sau thêm nghỉ plaque

- Nhịp 1: 0.00s; lời đọc 2.88s.
- Nhịp 2: 3.18s; lời đọc 3.44s.
- Nhịp 3: 6.92s; lời đọc 4.80s.
- Nhịp 4: 12.02s; lời đọc 6.32s.
- Nhịp 5: 19.44s; lời đọc 4.64s.
- Nhịp 6: 24.38s; lời đọc 3.12s.
- Nhịp 7: 27.80s; lời đọc 6.32s.
- Nhịp 8: 35.32s; lời đọc 4.64s.
- Nhịp 9: 41.46s; lời đọc 3.52s.
- Nhịp 10: 45.28s; lời đọc 3.28s.
- Nhịp 11: 49.66s; lời đọc 7.44s.
- Nhịp 12: 57.80s; lời đọc 2.24s.
- Nhịp 13: 61.04s; lời đọc 2.64s.
- Nhịp 14: 64.78s; lời đọc 6.88s.
- Nhịp 15: 71.96s; lời đọc 4.16s.
- Nhịp 16: 77.32s; lời đọc 4.56s.
- Nhịp 17: 82.48s; lời đọc 2.32s. Tổng VO 84,80s.
