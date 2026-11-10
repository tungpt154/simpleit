# Storyboard — Mất sổ là lộ cả làng

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Mốc lấy từ `assets/audio/vo.vi/vo.original.json` (VO Thanh Bình, 15 nhịp, nhịp 15 là outro, tổng 73,3s); cột "Bắt đầu" là mốc trên `vo.json` sau khi `tools/extend-pauses.py` chèn khoảng nghỉ để đọc chữ trên hình (lời nói giữ nguyên, không đổi mẫu âm; VO 84,18s, video 84,67s). Bố cục, tiêu đề, hình chính, phụ đề và outro căn x=540; `tools/check-layout.mjs` đo tâm ≤1 px. Chữ trên hình copy từ `script.vi.md` v1.3 (fact-check passed, 2026-11-10), chỉ ngắt dòng; không thêm câu mới.

> Áp dụng ghi chú "Lưu ý cho storyboard/QA" của fact-check: (1) hook vẽ cửa kho **đóng, ba ổ khoá nguyên** (khớp teaser ds47 nhịp 17); (2) chìa không đè nhãn "bản sao chìa" (nhãn và hình cách ≥12 px, đã kiểm); (3) chữ trong sổ là các nét ngắn nằm giữa trang, cách mép ≥12 px; (4) cartouche nhịp 2 hiện đủ "nay mọi sổ, kể cả sổ nợ" trước khi chuyển (chunk cuối ≥1,2s, soát ở 8,5s và 9,9s).

## Công cụ
Lemo Opuscar, style `dong-ho` (series Đình Sinh, `docs/06-tooling.md`); engine, `cast.js`, `kit.js`, `print.js` dùng lại nguyên từ ds47. Props mới cộng thêm ở `props.js` (cuối file), không đổi hàm cũ.

| Nhịp | Bắt đầu (vo.json) | Gốc (vo.original) | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 | 0.00s | 0.00s | Cửa kho khoá chắc, chìa giữ kỹ… mà nợ từng nhà vẫn lọt vào tay người lạ. | **Khoá chắc, chìa kỹ, vẫn lộ nợ từng nhà** | Tranh đêm (nền chàm). Kho làng bên to ở giữa, **cửa đóng, ba ổ khoá nguyên vẹn** (`kho3 locks:'same'`). Bên dưới bờ ruộng (ba nét ngang), người lạ mặt trống (`nguoiLa`, ôm cuốn sổ bìa chàm gáy đỏ, không chữ) đi xa dần về trái, nhỏ dần. Không vẽ cách vào kho. |
| 2 | 4.30s | 4.30s | Bản sao mọi sổ, kể cả sổ nợ, đều cất ở làng bên. | Cartouche: **Lệ cất bản sao ở làng bên** → *lúc đầu sổ kho (ds30), nay mọi sổ, kể cả sổ nợ* | Chunk 1: người làng (nón lá) gánh hai hòm sổ qua cầu ván sang kho làng bên (nhắc ds30). Chunk 2: kho → mũi tên → hòm sổ; hòm có 2 sổ rồi 4 sổ (thêm sổ nợ); ông Lành (kính, bút lông) đứng dưới. Plaque 3 dòng hiện đủ ≥1,2s. |
| 3 | 10.15s | 7.88s | Một đêm, bản sao sổ nợ biến khỏi kho làng bên. Ai cầm được cũng đọc được nợ từng nhà. | **Ai cầm sổ cũng đọc được** | Đêm. 3a: kho làng bên, hai đèn lồng, ô tròn nhìn vào kệ: một chỗ trống nét đứt. 3b: người lạ đứng cạnh cuốn sổ mở, các dòng là nét ngắn "nhà… nợ… quan" (không chữ, không tên). |
| 4 | 15.09s | 12.82s | Khoá cửa kho lúc này chẳng giúp gì: sổ đã ra khỏi kho. | **Sổ ra khỏi kho rồi, khoá cửa hết tác dụng** | Đêm. Kho (ổ khoá nguyên) ở trái; cuốn sổ ở phải, cách một cánh đồng (ba nét ngang). |
| 5 | 18.43s | 16.16s | Cụ Bá lập lệ: mọi sổ, kể cả bản sao, viết bằng mật mã. Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ. Chìa cũng có bản sao, cất nơi thứ ba. | **Lệ mới:** mọi sổ (cả bản sao) · viết bằng mật mã đã được kiểm chứng · Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ · Bản sao chìa ở nơi thứ ba | 5a–b: cụ Bá vuốt râu cạnh cuốn sổ, trang sổ đổi từ nét chữ sang **hàng ô vuông đều** (không đọc được, không vẽ bảng thay chữ). 5c: đình (nhắc ds47), hòm giữ chìa và người giữ hòm (`giuSoDinh`) ngồi cạnh, sổ mật mã bên trái. 5d: bản đồ ba điểm nối nét đứt: **Đình Sinh** (sổ) · **làng bên** (hòm sổ mật mã) · **nơi thứ ba** (bản sao chìa); nhãn tách khỏi hình ≥12px, chìa **không** đè nhãn. |
| 6 | 29.18s | 24.62s | Cái giá: thêm thứ phải canh. Mất mọi bản chìa thì sổ thành giấy lộn. | **Giá:** thêm thứ phải canh, phải thử mở lại · **Mất mọi bản chìa = sổ không mở được nữa** | 6a: người giữ hòm ngồi canh; bản sao chìa tra xuống sổ mật mã, dấu tick (thử mở lại, nhắc ds30). 6b: hai chìa nét đứt (đã mất) trên cuốn sổ còn nguyên mà dấu gạch chéo. |
| 7 | 34.73s | 28.76s | *(tiếng mõ)* Trong hệ thống, đây là **encryption at rest**: mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền. | **ENCRYPTION AT REST** · mã hoá lúc nằm yên · *(dòng nhỏ)* ≠ lúc đang truyền (đó là việc khác, TLS) | Giấy lật sang mặt sau. Ô đỏ `encryption at rest` (điểm nhấn đỏ duy nhất) → hai ô chàm `ổ đĩa / database` và `backup`, mỗi ô một ổ khoá nhỏ; dưới là biểu tượng cuốn sổ mật mã và hòm sổ. Dòng nhỏ về TLS bằng chữ, **không** vẽ tráp thư. |
| 8 | 40.31s | 34.34s | Mã hoá đúng cách, mất ổ đĩa hay bản sao, kẻ không có khoá cũng không đọc được. Bản sao lưu phải mã hoá không kém bản chính. | **media loss / theft → không có khoá, không đọc được** · **backup: mã hoá không kém bản chính** | 8a: hai ô nét đứt bị kéo ra khỏi khung hệ thống; bên trong chỉ còn dải ô vuông. 8b: ổ khoá ô database và ổ khoá ô backup **cùng cỡ**, mũi tên so sánh ở giữa. |
| 9 | 47.01s | 41.04s | Lộ khoá thì mã hoá chắc mấy cũng vô ích. Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu. Thứ phải cất riêng là khoá mở được nó. | **key management** · khoá dữ liệu (đã mã hoá) → để cạnh dữ liệu · khoá mở được nó → cất riêng | 9a: ổ khoá mở, chìa và con mắt (lộ khoá thì vô ích). 9b: hộp nhỏ có ổ khoá sát ô database. 9c: ô nét đứt xa có hòm giữ chìa (ds47), mũi tên chỉ về hộp nhỏ. |
| 10 | 54.59s | 48.62s | Cái giá: mất mọi bản khoá là không mở lại được dữ liệu, nên khoá phải có bản sao, giữ lâu bằng bản sao lưu. | **Giá:** mất mọi bản khoá → không mở lại được · bản sao khoá cất riêng · giữ khoá lâu bằng backup · thử khôi phục cả khi mất khoá | Mọi bản chìa gạch chéo → ô database đen; chìa + bản sao trong ô nét đứt; hai dải `backup` và `khoá` dài bằng nhau trên trục thời gian; cuối: chìa mất → bản sao chìa → sổ đọc được + tick. |
| 11 | 62.70s | 54.20s | Nó chỉ che lúc dữ liệu nằm yên, không che người có quyền đọc. | **Che lúc nằm yên** · **không che người có quyền đọc** | Ô database; ổ khoá trên sổ mật mã; rồi ông Lành (kính) đọc: sổ hiện dòng chữ rõ. |
| 12 | 66.29s | 57.46s | Khác với làng ở chỗ: máy tự giải mã mỗi khi chương trình được phép đọc. Ai chiếm được chương trình ấy cũng có thể đọc. | **Khác với làng:** máy tự giải mã mỗi lần được phép đọc · chiếm được chương trình đang chạy → có thể đọc | Chia đôi bằng nét đứt: trái, người dò chìa trên sổ mật mã (chậm); phải, ô `chương trình` → sổ chữ rõ ngay. 12b: biểu tượng người lạ mặt trống ngồi vào ô `chương trình`, chữ rõ hiện ra cho cả hắn. Không vẽ cách chiếm. |
| 13 | 73.10s | 63.52s | Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật. | Cartouche đỏ son: *"Khoá cửa kho chưa đủ. Cuốn sổ cũng phải tự giữ được bí mật."* | Quay về mặt trước: kho làng bên, hòm sổ mật mã trên kệ; đình và hòm giữ chìa ở Đình Sinh; con ấn đỏ dưới tâm tranh. Cartouche in vào sau khi ấn đóng. |
| 14 | 77.45s | 66.86s | Nhưng rồi… lô sắt phường rèn mua bị tráo sắt kém, dao gãy hàng loạt. | **Tập sau:** Lô sắt bị đánh tráo | 14a: thỏi sắt → người gánh → thương lái → thỏi sắt (qua nhiều tay) trên bác Thiết. 14b: chồng dao gãy ngang, thanh dao gãy trên đe. Khớp hook ds49 (bác Thiết, chồng dao gãy). |
| 15 | 81.86s | 70.98s | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy điệp, con ấn đỏ ở trên, khung cream hai dòng ở giữa; phụ đề câu outro. Kết 84,67s. |

Điểm nhấn đỏ ở mặt sau (nhịp 7–12): chỉ ô `encryption at rest` (nhịp 7); các nhịp 8–12 không có đỏ (tick, gạch chéo, mắt đen/chàm).

## Lưu ý dựng
- **Căn giữa:** mỗi nhóm hình và mỗi hàng ở mặt sau được `row()` đặt đúng tâm 540; plaque, phụ đề, outro cùng trục; `check-layout.mjs` đo tâm bbox và từng hàng ≤1 px (0 lỗi).
- **Cửa kho ở hook:** `kho3` có ba ổ `lockI` nguyên, cửa đóng; cảnh không có thang, hầm, dụng cụ. Khớp storyboard ds47 nhịp 17.
- **Sổ và chìa:** chữ trong sổ là nét ngắn (sổ chữ rõ) hoặc ô vuông đều (sổ mật mã), mỗi nét cách mép trang ≥12 px; không dùng bảng thay chữ. Chìa và nhãn "Bản sao chìa ở nơi thứ ba" nằm ở hai vùng khác nhau.
- **Không** tên sản phẩm/công ty, **không** vẽ tráp thư; chữ `TLS` chỉ ở dòng nhỏ nhịp 7. Người lạ chỉ là hình ẩn danh.
- **Nghe tai ASR:** nhịp 1 ("cửa kho khoá", "chìa"), 5 ("Cụ Bá", "chìa giải", "hòm giữ chìa"), 6, 14 ("tráo", "dao") — xem `pronunciation.tsv`.

## Metadata đăng bài (nháp)
- Tiêu đề: Mất sổ là lộ cả làng (Đình Sinh #48)
- Mô tả: Khoá cửa kho rất chắc mà bản sao sổ nợ vẫn lọt ra ngoài. Mã hoá lúc nằm yên (encryption at rest) giữ bí mật khi ổ đĩa hay bản sao lưu bị lấy mất, nhưng chìa mở phải cất riêng, phải có bản sao, và nó không che người đã có quyền đọc.
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #chuyenlangdinhsinh #EncryptionAtRest #BaoMat #KeyManagement #Shorts
- Nguồn: dùng NIST SP 800-53 (CP-9(8)) hoặc SP 800-209 cho ý bản sao lưu, **không** dẫn SP 800-111 cho phần backup (fact-check). `publisher-prep` làm `publish.md` đầy đủ sau khi QA passed.

## Mốc hiện hành
`vo.original.json`: nhịp 1 0.00 · 2 4.30 · 3 7.88 · 4 12.82 · 5 16.16 · 6 24.62 · 7 28.76 · 8 34.34 · 9 41.04 · 10 48.62 · 11 54.20 · 12 57.46 · 13 63.52 · 14 66.86 · 15 (outro) 70.98 · tổng 73.30s. `vo.json` (có khoảng nghỉ đọc plaque, +10,88s): xem cột "Bắt đầu".
