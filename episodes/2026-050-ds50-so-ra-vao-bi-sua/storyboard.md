# Storyboard — Sổ ra vào bị sửa

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Mốc "VO gốc" lấy từ `assets/audio/vo.vi/vo.original.json` (VO Thanh Bình, 15 nhịp, nhịp 15 là outro, tổng 76.26s). Mốc "Bản dựng" là mốc trong `vo.json` sau khi `tools/extend-pauses.py` chèn khoảng nghỉ đọc plaque sau nhịp 4 (+0.13s), 8 (+0.17s), 9 (+1.53s), 10 (+0.57s), 13 (+1.07s); sau nhịp 2 chỉ +0.01s (tổng +3.48s, lời nói giữ nguyên, tổng 79.74s; phim 80.24s kể cả đuôi 0.5s). Mốc từng từ (`video/words.json`) **phải** đo bằng `tools/align.py` trên VO đã chèn nghỉ; `build.sh` chạy theo thứ tự extend-pauses → align → prepare, và `tools/check-sync.py` đo độ lệch cue ↔ lời đọc (hiện 0.00s ở 34/34 cue; quy tắc ≤ 0.25s). Bố cục, tiêu đề, hình chính và phụ đề căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v2.2 (concept xóm), fact-check `passed` 2026-11-10 (0 blocker · 0 major · 5 minor). Lời đọc và chữ trên hình copy từ script v2.2. Áp **m3** (nhịp 12: thêm nhãn nhỏ "tự kiểm = soi lại chuỗi mã trong sổ") và **m4** (nhịp 4: anh Tuần nhìn người ra vào và ghi, không "nghe lời khai"). **m5** (nhiều thuật ngữ tiếng Anh): `tamper-evident ≠ tamper-proof` là một cặp; thuật ngữ khác chỉ hiện ở chữ lớn khi VO đang nói tới nó. Không sửa `script.vi.md` hay lời đọc.

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`); series Đình Sinh dùng engine này từ ds01. Mặt trước = tranh in; nhịp 7–12 = mặt sau tờ giấy (sơ đồ), tiếng mõ + tờ giấy lật ở nhịp 7, lật về mặt trước ở nhịp 13.

| Nhịp | VO gốc | Bản dựng | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 | 0.00 | 0.00 | Kho thiếu một bao gạo. Sổ ra vào thì trang nào cũng sạch. | **Kho thiếu gạo · sổ vẫn sạch** | Kho lương: hai chồng bao gạo, giữa hai chồng là một ô nét đứt (chỗ trống). Chú Tào bên phải chỉ vào chỗ trống, mặt ngơ ngác. Dưới là bàn thấp với cuốn sổ ra vào mở, các dòng ngay ngắn. Cụm hình căn 540 theo bbox. |
| 2 | 3.34 | 3.34 | Sổ ra vào kho cũng là sổ trực: ai vào, lấy gì, lúc nào. *(phụ đề cắt sau dấu hai chấm)* | Chunk 1: **Sổ ra vào = một loại sổ trực**. Chunk 2 (cartouche): **ai · lấy gì · lúc nào** | 2a: kho ba gian, hai người dân hai bên; hàng dưới: sổ ra vào `=` sổ trực kèm biểu tượng điếm/trạm nhỏ (nhắc ds29). 2b: cuốn sổ mở lớn với ba cột (người, bao gạo, đồng hồ) và hàng họa tiết. |
| 3 | 7.08 | 7.09 | Sổ để ngay trong kho, ai vào cũng tự ghi, tự sửa trang mình. Một người lạ lấy hai bao, sửa thành một. Chẳng ai biết trang nào bị sửa. | **Sổ trong kho** · **ai vào cũng sửa được trang mình** | 3a: kho + bàn sổ. 3b: hai người dân đứng hai bên bàn sổ. 3c: người lạ mặt trống (`nguoiLa`) cạnh hai bao gạo; bên phải trang sổ mở: dòng "lấy 2 bao" đổi thành "lấy 1 bao" (chỉ thấy kết quả, không thấy cách làm). 3d: chú Tào và cụ Bá hai bên bàn sổ, lắc đầu. |
| 4 | 14.58 | 14.59 | Cụ Bá đổi lệ: sổ chỉ ghi thêm, đặt ở điếm canh, anh Tuần ghi thay. Người vào kho không chạm tới sổ. | **Lệ mới: chỉ ghi thêm** · **sổ ở điếm canh** · **người vào kho không cầm sổ** | 4a: cụ Bá vuốt râu cạnh cuốn sổ có dấu cộng. 4b: kho nhỏ ở xa, mũi tên mang cuốn sổ nhỏ sang điếm canh. 4c (m4): người dân đứng ngoài ô cửa điếm; anh Tuần (đèn lồng, gậy tre) đứng bên kia, **nhìn** người ra vào và ghi; người ấy không chạm vào sổ. Anh Tuần không vào kho. |
| 5 | 20.56 | 20.70 | Mỗi trang mới ghi mã tóm tắt của trang trước. Sửa trang cũ là mã lệch. Nhưng ai cầm cả cuốn vẫn tính lại được mã mọi trang sau. | **Mỗi trang ghi mã tóm tắt của trang trước** · **sửa trang cũ → mã lệch** · **⚠ cầm cả cuốn thì tính lại được hết** | 5a: ba trang sổ, ô mã đầu mỗi trang nối bằng sợi chỉ đỏ. 5b: trang đầu có nét sửa, sợi chỉ sang trang kế đứt. 5c: ô mã các trang sau đổi hình, sợi chỉ liền lại; người lạ mặt trống ôm cả cuốn sổ ở dưới (chỉ hình kết quả, không có các bước). |
| 6 | 27.34 | 27.48 | Nên mỗi tối, mã trang mới nhất gửi sang xóm Lụa giữ. Giá: thêm người, thêm việc, và phải có người thật sự so. | **Mã trang mới nhất → xóm Lụa giữ** · **Giá: thêm người, thêm việc** · **phải có người so** | 6a: anh Tuần đưa mảnh giấy mã cho Cam (camLon) mang đi; bà Tơ (xóm Lụa) đứng chờ bên phải; mảnh giấy dịch từ trái sang phải theo lời đọc. 6b: "người + người" và "mảnh giấy + sổ" (thêm người, thêm việc). 6c: bà Tơ cạnh bàn sổ, mảnh giấy cạnh sổ, con mắt phía trên (so). Xóm Lụa chỉ giữ mảnh giấy, không giữ cả cuốn. |
| 7 | 34.20 | 34.34 | *(tiếng mõ)* Trong hệ thống, đây là audit log: ghi ai làm gì, lúc nào, kết quả ra sao. | **AUDIT LOG** · **ai · làm gì · lúc nào · kết quả** | Lật sang mặt sau. Ô đỏ `audit log` giữa hai biểu tượng cuốn sổ (điểm nhấn đỏ duy nhất của nhịp). Chunk 2: mũi tên xuống tới bốn ô nhãn xếp 2×2: `ai`, `làm gì`, `lúc nào`, `kết quả`. |
| 8 | 38.82 | 38.96 | Log chỉ ghi thêm, có bản ở hệ thống khác, người bị ghi không quản log của mình: tách nhiệm vụ. | `append-only` = chỉ ghi thêm · một bản ở **hệ thống khác** · `separation of duties` = tách nhiệm vụ | Ô `service` → mũi tên **một chiều** → ô `log` đỏ. Chunk 2: bản `log` trong khung kép (khối khác), mũi tên nét đứt từ ô log sang bản. Chunk 3: người quản trị service bị gạch chéo (không quản log). |
| 9 | 43.60 | 43.91 | Mỗi mục mang mã tóm tắt, gọi là hash, tính từ mã mục trước và nội dung mục này. Đó là hash chain: sửa mục cũ là lệch mã. | `hash` = mã tóm tắt · `hash chain` · mục 2 "lấy 2 bao" → "lấy 1 bao" ⇒ **LỆCH** · *(rút gọn, minh hoạ)* | Bốn ô mục log nối nhau: `33e264a2 → a2aab424 → a9fbc78c → c351df0e` (đúng `research/code/output.txt` kịch bản 0). Ô 2 ghi "lấy 2 bao"; không hiện tên người (F7). Chunk 3: ô 2 đổi "lấy 1 bao", mũi tên sang ô 3 chuyển nét đứt kèm dấu ⊗ và chữ `LỆCH`. Sợi chỉ đỏ nhịp 5 thành mũi tên đỏ giữa các ô. |
| 10 | 50.30 | 52.14 | Hash không có khoá, nên cần một mốc ngoài tay người giữ log, như mã mới nhất. Mốc chỉ che các mục ghi trước lần gửi. | `f16b2c71` ≠ `c351df0e` ⇒ **LỘ** · mốc chỉ che mục ghi **trước** lần gửi · *(nhỏ)* `c351df0e` = mã người ngoài giữ | Chunk 1: chuỗi bốn ô tính lại (`33e264a2`, `a4371b1f`, `184f155c`, `f16b2c71`), ô "ĐÚNG" xanh (kịch bản 2); dưới: người xóm Lụa cầm mảnh giấy `c351df0e` ≠ ô đỏ `f16b2c71`. Chunk 2: chuỗi bốn ô gốc trong một vòng khoanh (mốc đã che), ô mục mới nét đứt nằm ngoài vòng (chưa được che, kịch bản 3). |
| 11 | 57.00 | 59.41 | Cách này phát hiện việc sửa, không ngăn được việc sửa. | `tamper-evident` ≠ `tamper-proof` · *(nhỏ)* muốn ngăn sửa: phương tiện ghi một lần | Ba ô log; mục giữa vẫn bị sửa ("lấy 2 bao" → "lấy 1 bao") nhưng ngay sau đó một khung đỏ khoanh chỗ lệch. Không vẽ ổ khoá lên sổ. |
| 12 | 59.94 | 62.35 | Khác với làng ở chỗ: tính lại mã cả cuốn, làng mất cả đêm. Máy làm xong rất nhanh, không ai thấy, mà tự kiểm vẫn đúng. | **Khác với làng:** làng tính lại cả cuốn mất cả đêm · máy tính lại rất nhanh → **tự kiểm vẫn đúng** · *(nhỏ)* chỉ mốc ngoài mới bắt được · **tự kiểm = soi lại chuỗi mã trong sổ** (m3) | Chunk 1: một khung "làng" đứng giữa trục 540 (bóng người không mặt bên ngọn đèn, ô trăng tụt dần, ba trang giấy: việc dài, dễ bị bắt gặp). Chunk 2: chia đôi khung; phải: chuỗi ô tính lại trong một nhịp, ô `ĐÚNG` xanh; mảnh giấy xóm Lụa có mã `c351df0e` ở giữa dưới (không còn ô rỗng). Không có con số tốc độ. |
| 13 | 66.80 | 69.21 | Sổ ghi việc của ai thì người đó không được giữ. | Cartouche đỏ son: *"Sổ ghi việc của ai thì người đó không được giữ."* | Lật về mặt trước: điếm canh sáng đèn, anh Tuần ghi sổ, người dân đứng ngoài ô cửa; xa xa bà Tơ cất mảnh giấy mã; con ấn đỏ góc tranh (in sau cartouche). |
| 14 | 69.18 | 72.66 | Nhưng rồi… người lạ đã ở trong luỹ tre, kho chỉ hỏi tên: trong luỹ là người nhà. | **Tập sau: Trong luỹ tre là người nhà?** | 14a: hai đoạn luỹ tre đối xứng qua x=540 (x 192–887, tâm đo 539.5); ông Cổng soi thẻ bài của một dân làng ở hậu cảnh (trạm ở cổng, nhắc ds36); người lạ mặt trống đã ở **bên trong** đoạn luỹ phải (không vẽ cách vào), không vẽ thẻ của người lạ. 14b: tới cửa kho, người lạ có bong bóng thoại ba chấm (xưng một cái tên), chú Tào dò sổ, không soi thẻ. Khớp hook ds51. |
| 15 (outro) | 73.94 | 77.42 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết 80.24s. |

## Sơ đồ mặt sau (nhịp 7–12, trục x=540)

```
nhịp 7                nhịp 8                 nhịp 9               nhịp 10
[book][ audit log ][book]   [ service ]            [ 33e264a2 | — ]     chuỗi 4 ô + ĐÚNG
      |                         |  (một chiều)     [ a2aab424 | lấy 2 ]   [người][c351df0e] ≠ [f16b2c71]
[ai ][làm gì]            [ log ]=ĐỎ  (khung kép)   [ a9fbc78c | — ]     (chunk 2) chuỗi trong vòng
[lúc nào][kết quả]           ┆                     [ c351df0e | — ]     + ô mục mới nét đứt ngoài vòng
                          [ log ] bản kép
```
Mọi khối cùng trục x=540, nội dung trong x 120–960, trên y≈1288 (trên phụ đề).

## Lưu ý dựng

- **Số âm tiết (lệnh bible §6, `awk … | wc -w`):** 313, khớp header script v2.2 (chạy lại 2026-11-10); con số 325 ở bản cũ không còn đúng.
- **Khoảng an toàn phải:** cụm hình chính ≤ x 900 ở mọi nhịp (đo bbox bằng `tools/extents.mjs`, nền luỹ tre tính vào cụm; đo pixel trên MP4: 184–894). Bóng mờ tranh mặt trước bị khoét dưới mọi hộp và nhãn mặt sau.
- **Đã sửa sau QA lần 1 (2026-11-10):** M1 phụ đề lệch lời đọc (`words.json` đo trước extend-pauses), M2 luỹ tre nhịp 14a lệch +17px, m1–m5.

- **Căn giữa x=540.** Tiêu đề, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`). Không có nhịp nào lệch có chủ ý.
- **Điểm nhấn đỏ trên mặt sau:** mỗi nhịp 7–12 chỉ đỏ ở thứ được nhấn (xem `TREATMENT.md`); `check-layout` báo lỗi "red ink" nếu có đỏ ngoài điểm nhấn (`k.accent`).
- **Không vẽ cách sửa sổ / tính lại mã** (luật 9): chỉ hiện kết quả.
- **Mã 8 ký tự** copy từ `research/code/output.txt` (E1): `33e264a2`, `a2aab424`, `a9fbc78c`, `c351df0e` (kịch bản 0); `a4371b1f`, `184f155c`, `f16b2c71` (kịch bản 2). Ô log không hiện trường `ai`.
- **Font:** ⇒ ≠ từ Noto Sans Math, ⚠ từ Noto Sans Symbols 2 (đã thêm vào `video/fonts/`, `assets/LICENSES.md`).
- **Khoảng nghỉ đọc plaque:** nhịp 9 (+1.53s) và 10 (+0.57s) có chữ dày nhất; xem `video/chunks.json`.
- **Nghe tai ASR:** nhịp 3, 4, 9, 10, 14 (xem `pronunciation.tsv`). Chưa phải kết luận TTS sai.
- **Từ ngữ:** "mã tóm tắt" = hash xuyên suốt; không dùng "dấu" cho hash; "thẻ bài" = xác thực; tiếng mõ chỉ nhịp 7.

## Cần vẽ mới (đã dựng trong `video/props.js`, `video/cast.js`)

Bàn sổ + sổ mở (`tableSo`, `soOpen`), sổ ba cột (`soCot`), điếm canh (`diemCanh`), đống bao gạo có ô trống và dáng chỉ tay của chú Tào (`cast.js` `tool:'point'`), trang sổ có ô mã + sợi chỉ đỏ (`trangSo`, `threadBand`), mảnh giấy mã (`paperSlip`), bong bóng thoại (`bubble`), ô chuỗi mã (`codeBox` trong `scene.js`), tấm bảng đèn/trăng nhịp 12 (`lampMono`). Nhân vật dùng nguyên bộ `cast.js` (chuTao, cuBa, anhTuan, camLon, baTo, ongCong, nguoiLa, danNonLa, danQuaiThao); chỉ thêm option additive `tool:'point'` cho chú Tào và `mono` cho `thoNghi`.

## Metadata đăng bài (nháp)
- Tiêu đề: Sổ ra vào bị sửa
- Mô tả: Kho thiếu một bao gạo mà sổ ra vào trang nào cũng sạch. Audit log đáng tin khi nào: chỉ ghi thêm, có bản ở nơi khác, người bị ghi không quản log của mình, và mỗi mục móc vào mục trước bằng hash. Nhưng hash không có khoá, nên vẫn cần một mốc ngoài tay người giữ log và có người thật sự so. Cách này phát hiện việc sửa, không ngăn được việc sửa.
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #AuditLog #HashChain #BaoMat

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (nguồn hạng A, nhãn AI) sau khi QA passed. Không nêu tên công ty hay sản phẩm.

## Mốc hiện hành (vo.json, bản dựng)
Nhịp 1 0.00 · 2 3.34 · 3 7.09 · 4 14.59 · 5 20.70 · 6 27.48 · 7 34.34 · 8 38.96 · 9 43.91 · 10 52.14 · 11 59.41 · 12 62.35 · 13 69.21 · 14 72.66 · 15 (outro) 77.42 · kết 80.24s.
