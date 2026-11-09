# Storyboard — Mất sổ là lộ cả làng

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Mốc dưới lấy từ `assets/audio/vo.vi/vo.json` (Thanh Bình, tổng 73,30s + 0,50s đuôi hình). Không tạo lại TTS. Bố cục, tiêu đề, hình chính và phụ đề căn x=540; xem các frame và kiểm sai số ≤1 px.

| Nhịp | Bắt đầu | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---|---|---|
| 1 | 0.00s | Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ. | **Khoá chắc, chìa kỹ, vẫn lộ nợ từng nhà** | Kho làng bên, cửa đóng, ổ khoá nguyên; người lạ mặt trống (`nguoiLa`) ôm cuốn sổ đi xa dần trên bờ ruộng. Không vẽ cách vào kho. |
| 2 | 4.30s | Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên. | Lệ cất bản sao ở làng bên: lúc đầu **sổ kho** (ds30), nay **mọi sổ**, kể cả sổ nợ | Người làng gánh hòm sổ qua cầu sang kho làng bên (nhắc ds30); trong hòm có thêm cuốn sổ nợ của ông Lành (kính, bút lông). |
| 3 | 8.78s | Một đêm, bản sao sổ nợ biến khỏi kho làng bên. Ai cầm được cũng đọc được nợ từng nhà. | **Ai cầm sổ cũng đọc được** | Đêm, trên kệ kho làng bên còn một chỗ trống; cuốn sổ mở ra trong tay người lạ, các dòng "nhà… nợ… quan" hiện rõ (chữ mờ, không tên thật). |
| 4 | 13.72s | Khoá cửa kho lúc này chẳng giúp gì: sổ đã ra khỏi kho. | **Sổ ra khỏi kho rồi, khoá cửa hết tác dụng** | Ổ khoá kho vẫn khoá, khung chuyển ra xa: cuốn sổ ở ngoài, cách cửa kho một cánh đồng. |
| 5 | 17.06s | Cụ Bá lập lệ: mọi sổ, kể cả bản sao, viết bằng mật mã. Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ. Chìa cũng có bản sao, cất nơi thứ ba. | **Lệ mới:** mọi sổ (cả bản sao) viết bằng **mật mã đã được kiểm chứng** · **Chìa giải sổ** cất ở hòm giữ chìa, không đi cùng sổ · **Bản sao chìa** ở nơi thứ ba | Cụ Bá vuốt râu đọc lệ; trang sổ thành những hàng ký hiệu đều, không đọc được (**không** vẽ bảng thay chữ tự chế). Hòm giữ chìa có người giữ ở đình (nhắc ds47). Ba điểm trên bản đồ, nối bằng nét đứt: sổ (Đình Sinh) · bản sao sổ (làng bên) · bản sao chìa (một nơi thứ ba). |
| 6 | 26.72s | Cái giá: thêm thứ phải canh. Mất mọi bản chìa thì sổ thành giấy lộn. | **Giá:** thêm thứ phải canh, phải thử mở lại · **Mất mọi bản chìa = sổ không mở được nữa** | Người giữ hòm chìa ngồi canh; cảnh thử: lấy bản sao chìa mở thử một trang sổ (nhắc "thử dựng lại" ds30). Rồi khung tưởng tượng: cả hai chìa biến mất, cuốn sổ còn nguyên mà không ai đọc được. |
| 7 | 30.86s | *(tiếng mõ)* Trong hệ thống, đây là **encryption at rest**: mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền. | **ENCRYPTION AT REST** · mã hoá lúc nằm yên · *(dòng nhỏ)* ≠ lúc đang truyền (đó là việc khác, TLS) | Tờ giấy lật sang mặt sau: ô "ổ đĩa / database" và ô "backup" mực chàm, mỗi ô có ổ khoá nhỏ; ô "encryption at rest" là điểm nhấn đỏ duy nhất. Biểu tượng cuốn sổ mật mã cạnh ô database, hòm sổ ở làng bên cạnh ô backup. Không vẽ tráp thư (tráp thư là TLS, ds33). |
| 8 | 37.24s | Mã hoá đúng cách, mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được. Bản sao lưu phải mã hoá không kém bản chính. | `media loss / theft` → không có khoá, không đọc được · **backup:** mã hoá **không kém** bản chính | Ô "ổ đĩa" và ô "backup" bị kéo ra khỏi khung hệ thống; bên trong chỉ còn ký hiệu không đọc được. Mũi tên so sánh: ổ khoá ô backup cùng cỡ ổ khoá ô database. |
| 9 | 43.94s | Lộ khoá thì mã hoá chắc mấy cũng vô ích. Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá mở được nó. | **key management** · khoá dữ liệu (đã mã hoá) → để cạnh dữ liệu · khoá mở được nó → **cất riêng** | Cạnh ô database: một hộp nhỏ đã khoá (khoá dữ liệu đã được mã hoá) nằm ngay sát. Ở xa, ngoài khung, ô "nơi giữ khoá" với biểu tượng hòm giữ chìa (ds47), mũi tên chỉ về hộp nhỏ. |
| 10 | 52.42s | Cái giá: mất mọi bản khoá là không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu. | **Giá:** mất **mọi** bản khoá → không mở lại được · bản sao khoá cất riêng · giữ khoá **lâu bằng** backup · thử khôi phục cả khi mất khoá | Trục thời gian: dải "backup" kéo dài; dải "khoá" song song, dài bằng. Một nhánh: mọi bản khoá gạch chéo, ô dữ liệu chuyển xám. |
| 11 | 58.80s | Nó chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc. | Che lúc **nằm yên** · không che **người có quyền đọc** | Ô database mở ra cho một biểu tượng người có quyền (ông Lành đeo kính): dữ liệu hiện chữ rõ. |
| 12 | 62.06s | Khác với làng ở chỗ: máy tự giải mã mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy cũng có thể đọc. | **Khác với làng:** máy tự giải mã mỗi lần được phép đọc · chiếm được chương trình đang chạy → **có thể đọc** | Chia đôi: bên làng, ông Lành ngồi dò chìa giải từng dòng, chậm. Bên hệ thống, ô "chương trình" đọc là ra chữ rõ ngay; biểu tượng người lạ mặt trống ngồi vào ô ấy, chữ rõ hiện ra cho cả hắn. Không vẽ cách chiếm. |
| 13 | 68.12s | Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật. | Cartouche đỏ son: *"Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật."* | Quay về mặt trước: hòm sổ mật mã trên kệ kho làng bên, hòm giữ chìa ở đình (Đình Sinh); con ấn đỏ góc tranh. |
| 14 | 72.56s | Nhưng rồi… lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt. | **Tập sau:** Lô sắt bị đánh tráo | Lò rèn bác Thiết: thỏi sắt chở qua nhiều tay trung gian; một thanh dao gãy đôi trên đe, sau lưng là cả chồng dao. |

Outro từ 76.68s; hiện tuyên bố làng hư cấu và giọng TTS, cùng lời kêu gọi cố định. Tổng VO 79.00s (đã thêm khoảng nghỉ đọc plaque).

## Lưu ý dựng
- Fact-check F5 (minor): nhịp 14 VO "bị tráo sắt kém" thiếu "bằng" so với ds49. **Không sửa script/VO**; chỉ báo lại.
- Không vẽ cách vào kho (nhịp 1, 3) và không vẽ cách chiếm chương trình (nhịp 12).
- Không vẽ tráp thư. Tiếng mõ chỉ một lần, đúng lúc lật tờ sang mặt sau (nhịp 7).
- Mật mã trên sổ là hàng ký hiệu đều, không phải bảng thay chữ tự chế.
- Hòm giữ chìa ở đình, có người giữ — khớp ds47. "Chìa giải sổ" khác chìa cửa kho.
- Ba điểm bản đồ nhịp 5: sổ (Đình Sinh) · bản sao sổ (làng bên) · bản sao chìa (nơi thứ ba).
- Ô "encryption at rest" là điểm nhấn đỏ duy nhất ở mặt sau.
- Chữ trên màn hình copy cột on-screen của script (bỏ markdown, có thể cắt ở khớp · / câu).
- Căn x=540; `BACK = [7,8,9,10,11,12]`.

## Metadata đăng bài (nháp)

Bản đầy đủ để người đăng dùng: `publish.md`.

- **Tiêu đề:** Mất sổ là lộ cả làng
- **Mô tả:** Cửa kho còn khoá mà bản sao sổ nợ đã ra ngoài. Mã hoá lúc nằm yên giữ được gì, và không giữ được gì?
- **Hashtag:** #chuyenlangdinhsinh #baomat #encryption #hethong #laptrinh
- Chân mô tả bắt buộc (làng hư cấu + TTS) theo `series/dinh-sinh/publish-notes.md`.

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart LR
  disk["ổ đĩa / database"] --- ear["encryption at rest"]
  backup["backup"] --- ear
  dek["khoá dữ liệu đã mã hoá"] --- disk
  kek["khoá mở được nó / nơi giữ khoá"] -.-> dek
```

## Ghi chú cho motion-producer
- Dùng VO sẵn; chạy align rồi extend-pauses cho plaque dài (nhịp 2, 5, 7, 9, 10, 13).
- Tool: lemo-opuscar, 24 fps, `--workers 3`.
- `tools/check-layout.mjs` phải sạch lỗi; tự xem frame hook / mọi nhịp / flip / outro.
