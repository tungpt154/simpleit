# Storyboard — Bảy lớp rào quanh kho lương

Lemo Opuscar · tranh Đông Hồ · 1080×1920 · 24 fps. Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-10), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: số âm tiết từng nhịp (đếm theo lệnh bible §6, tổng 311) chia cho tốc độ Thanh Bình đo ở ds50 (≈ 4,29 âm tiết/s, tính cả nghỉ giữa câu), cộng các khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 81 s) cũng chỉ là giả định. Khi có VO: thu → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi chạy `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.2 (concept xóm), fact-check `passed` 2026-11-10 (0 blocker · 0 major · 3 minor G1–G3; F1–F6 của lần 1 đã xử lý ở v1.1). Lời đọc và chữ trên hình copy từ script v1.2, không sửa. Áp các ghi chú storyboard của fact-check: **F4** (tuần đêm: anh Tuần đi tuần *đêm* từ điếm canh, cạnh cái trống, không dùng cảnh đi vòng ban ngày của ds29), **F5(b)** (nhịp 2 không hiện số đếm, không hình nào biến thẳng thành một lớp ở nhịp 3), **G3** (soát lại nhịp 1, 3, 5 với ds51 khi ds51 passed).

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01; cần nhân vật cố định (`cast.js`) và cảnh nhắc lại bảy tập trước bằng đúng nét vẽ cũ; phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code. Mặt trước = tranh in (nhịp 1–6, 13–14); nhịp 7–12 = mặt sau (sơ đồ), tiếng mõ + giấy lật ở nhịp 7, lật về mặt trước ở nhịp 13.

**Phần tử dùng lại:** `cast.js` (cuBa, anhTuan, ongCong, ongLanh, camLon, chiLai, bacThiet, nguoiLa, danNonLa, danQuaiThao), `props.js`/`scene.js`/`kit.js`/`print.js` của ds45–50 (xem mục "Cảnh mới và cảnh dùng lại"). **Nhạc / SFX:** đàn tranh + sáo nền; gió luỹ tre, tiếng đêm (nhịp 1, 4); gõ gỗ khẽ (nhịp 4); trống báo 3 tiếng (nhịp 5, chính là hình ds29/30); mõ + giấy lật (nhịp 7); "tinh" nhẹ khi mũi tên bị chặn (nhịp 8); chuông nhỏ khi lỗ thẳng hàng (nhịp 10, không tạo cảm giác hù doạ); lạch cạch bánh răng kẹt (nhịp 11); giấy lật về mặt trước (nhịp 13). Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước tổng: VO 72,7 s + outro 3,3 s = 76,0 s; nghỉ chèn ≈ 8,6 s; đuôi 0,5 s → **≈ 85 s** (trần 90 s; xem rủi ro R1).

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | 0 | Cửa nào cũng soi tờ. Riêng cửa nhỏ sau kho thì không. | **Cửa nào cũng soi tờ · một cửa nhỏ bỏ trống** | Đêm (trăng nhỏ, dải chàm mỏng trên đỉnh, không tối cả khung). Dãy bốn cửa nhìn ngang, bước đều: ba cửa có người giữ cửa (danNonLa / danQuaiThao) giơ tờ có dấu đỏ so với **mẫu dấu treo sẵn** cạnh cửa đầu; cửa thứ tư là cửa nhỏ sau kho, **không ai**, đèn lồng chao nhẹ (khớp hình teaser ds51). Camera đẩy chậm về cửa nhỏ ở nửa sau VO. Cửa nhỏ nhỏ hơn ba cửa kia, nằm cuối dãy bên phải; bù để bbox cả dãy tâm 540. |
| 2 | 3,0 | +2,5 | Mỗi lần có chuyện, làng lại mong một lệ chặn hết. | Cartouche: **Làng Đình Sinh** · *mỗi chuyện một lệ* | Cartouche cố định trên đỉnh suốt nhịp. Dưới đó lật **bảy tranh nhỏ** (mỗi tranh là một thẻ 640×620, lật quanh trục x=540, ~0,8 s/tranh: 0,5 s thẻ + 0,3 s lỗ hiện), thứ tự ds45→ds51. Mỗi tranh tối đa 3 phần tử, **chỉ hình, không chữ giải thích lỗ, không số đếm**. Lỗ = một ô rách giấy (nét đứt, lòng giấy trắng) hiện đúng chỗ yếu. 2a ds45: cửa kho, giấy uỷ quyền rơi ngoài cửa, người dân cúi nhặt; lỗ trên tờ giấy (ai cầm cũng dùng được). 2b ds46: đình giữa phát sáng, bốn nhà nhỏ nối sợi chỉ về đình; lỗ ở mái đình (cả các xóm dựa vào đình). 2c ds47: hòm giữ chìa + một người canh; lỗ trên nắp hòm (chỗ phải canh rất kỹ). 2d ds48: ông Lành cầm sổ hàng ký hiệu đều, đọc; lỗ trên trang sổ lộ ra vài dòng chữ rõ (không che người có quyền đọc). 2e ds49: bản kê có dấu đỏ, bác Thiết bẻ thanh sắt gãy; lỗ trên thanh sắt (dấu đúng chưa chắc sắt tốt). 2f ds50: điếm canh, trang sổ có sợi chỉ đứt, mảnh giấy mã nhỏ bay sang phải (hướng xóm Lụa); lỗ ở trang bị sửa (phát hiện sửa, không ngăn sửa). 2g ds51: người giữ cửa soi tờ, chị Lái cầm tờ thật đi qua đúng cửa tờ cho phép; lỗ ở lối đi qua (hạn chế, không chặn hết). Bảy tranh **không** có tranh nào thành lớp ở nhịp 3 (khác bộ, khác dáng). Sau tranh cuối, cả bảy thẻ xếp chồng lùi vào nền rồi tan để nhường nhịp 3. |
| 3 | 8,1 | +1,0 | Quanh kho lương có bảy lớp: trạm ở cổng, tờ có dấu, sổ quyền, hòm giữ chìa, sổ mật mã, sổ ra vào, tuần đêm. | Tiêu đề: **Bảy lớp quanh kho lương**. Nhãn hiện lần lượt, mỗi lớp một nhãn, thay nhau trong một khe cố định: trạm ở cổng · tờ có dấu · sổ quyền · hòm giữ chìa · sổ mật mã · sổ ra vào · tuần đêm | **Cảnh mới: nhìn từ trên cao** (xem sơ đồ nhịp 3). Kho lương ở tâm (540, 790). Bảy khung vuông lồng nhau, hiện từ ngoài vào theo từng từ của VO; **không đánh số, không nhãn "tầng"**, mỗi khung một nét chất liệu và một biểu tượng đặt trên cạnh khung (so le trái/phải để không chồng): luỹ tre + trạm ở cổng có ông Cổng ngồi ghế tre (ds36, ds51) → người giữ cửa so tờ có dấu (ds46, ds51) → người giữ kho mở sổ quyền, cạnh giấy uỷ quyền "chỉ lấy hàng" (ds27, ds45) → hòm giữ chìa, chìa buộc dải vải màu (ds47) → cuốn sổ hàng ký hiệu đều (ds48) → sổ ra vào ở điếm canh, anh Tuần ghi (ds50) → anh Tuần với đèn lồng đi tuần đêm, cạnh cái trống (F4: ds29 nhịp 5, ds30, ds50). |
| 4 | 14,9 | 0 | Một đêm, người lạ lọt qua cửa nhỏ. Gian kho khoá, hắn không có chìa. Sổ hắn mang đi viết mật mã, không đọc được. | **Lọt qua cửa nhỏ** · gian kho: **khoá** · sổ: **mật mã, không đọc được** | Về mặt trước. 4a: **mặt cắt kho hai gian**: trái gian ngoài (bàn thấp có cuốn sổ kho, cửa nhỏ ở vách trái, đèn lồng), phải gian trong (bao gạo, cửa có ổ khoá). Người lạ mặt trống (`nguoiLa`) **đã đứng** trong gian ngoài (không vẽ cảnh vào, không vẽ tay mở cửa nhỏ). 4b: hắn sờ ổ khoá cửa gian trong (tay trống, không dụng cụ), rồi quay đi. 4c: cận cuốn sổ hắn ôm: lật ra, mọi trang đều hàng ký hiệu đều (hình sổ mật mã ds48); mặt trống nhìn xuống. **Không** vẽ bảng thay chữ, không vẽ cách đọc. |
| 5 | 21,5 | 0 | Anh Tuần thấy bóng lạ, đánh trống. Làng đóng cửa nhỏ, chép lại sổ từ bản sao ở làng bên. | **Thấy → đánh trống** · **đóng cửa nhỏ** · **chép lại từ bản sao ở làng bên** | 5a: anh Tuần (đèn lồng, gậy tre) cạnh cái trống, giơ đèn thấy bóng ở cửa nhỏ bên phải, tay kia cầm dùi, ba tiếng trống. Bóng người lạ (ôm sổ) co nhỏ rồi khuất sau luỹ tre. 5b: sáng ra, cửa nhỏ **đóng**, có người giữ cửa đứng soi tờ (đối xứng với cửa trống ở nhịp 1). 5c: người làng gánh hòm bản sao qua cầu từ làng bên (ds30). 5d: ông Lành chép lại sổ dưới mái đình; một chìa buộc dải vải để riêng trên bàn (ds48: chìa cất riêng, không đi cùng sổ; phần tử tuỳ chọn, bỏ nếu chật). |
| 6 | 26,4 | 0 | Cụ Bá bảo: lớp nào cũng có lỗ, nhưng mỗi lớp một loại, lỗ ở chỗ khác nhau. Giá: tốn người, tốn công. Phiền quá, thợ chèn cửa để ngỏ cho khỏi trình tờ. | **Lớp nào cũng có lỗ · mỗi lớp một loại → lỗ ở chỗ khác nhau** · **Giá:** tốn người, tốn công · **quá phiền → dân lách** | 6a: cụ Bá vuốt râu (`stroke`). 6b: **bảy tấm phên khác chất liệu** xếp nối nhau (tre, gỗ, giấy, sắt, vải, gạch, chiếu), mỗi tấm thủng **một lỗ ở độ cao khác**; một đường nhìn mảnh đi qua lỗ tấm đầu rồi bị tấm sau che. Không tấm nào vàng phẳng; chiếu là giấy trắng đan nét vàng. 6c: hàng người chờ trình tờ ở một cửa phường dài ra (3 người → 6 người, thu nhỏ dần về phía xa). 6d: người thợ chèn viên gạch vào chân cửa cho cửa ngỏ, đi qua không trình tờ (dân làng thiện lương, không phải người lạ). |
| 7 | 35,2 | +0,4 | *(tiếng mõ)* Trong hệ thống, đây là **defense in depth**, phòng thủ nhiều lớp, gồm người, công nghệ và cách vận hành. | **DEFENSE IN DEPTH** · phòng thủ nhiều lớp · `people` · `technology` · `operations` | Lật sang mặt sau. Chunk 1: ô đỏ `defense in depth` (điểm nhấn đỏ duy nhất của nhịp) + dòng nhỏ "phòng thủ nhiều lớp". Chunk 2: **bảy hàng** mực chàm xếp dọc chung trục 540 (xem sơ đồ nhịp 7), mỗi hàng một biểu tượng làng + nhãn: `gateway` · `authentication` · `authorization` · `secrets management` · `encryption at rest` · `audit log` · `monitoring` (đèn lồng anh Tuần + trống nhỏ: báo động). Chunk 3: ba chip `people` · `technology` · `operations` (biểu tượng người giữ cửa, ổ khoá, cuộn lệ) dưới dãy; **không** nối chip nào với hàng nào. |
| 8 | 40,3 | +1,2 | Xếp các lớp khác loại, để lớp này sót thì lớp khác bắt. | lớp này sót → lớp khác bắt · các lớp **khác loại** (`heterogeneous`) · ⚠ lớp giống nhau: lớp thêm **có thể chỉ là ảo** · *(dòng nhỏ)* khác loại ≠ không liên quan: vẫn phải **phối hợp** | Bảy hàng xoay thành **bảy tấm đứng** (xem sơ đồ nhịp 8), mỗi tấm một lỗ ở độ cao khác nhau, nhãn mờ đi. 8a: một **mũi tên đỏ mảnh** lọt qua lỗ tấm đầu, bị tấm sau chặn (khối đặc ở độ cao ấy). 8b: cảnh đối chiếu thu nhỏ: bảy tấm **giống hệt**, lỗ cùng một độ cao, mũi tên xuyên suốt; ⚠ đặt cạnh. 8c: các tấm nối nhau bằng nét chỉ mảnh ở đầu tấm (phối hợp). Mũi tên không có công cụ hay bước kỹ thuật. |
| 9 | 44,7 | +1,2 | Có lớp để ngăn, lớp để phát hiện, cách để ứng phó, khôi phục. Chỉ ngăn thì chưa đủ. | **ngăn** (`protect`) · **phát hiện** (`detect`) · **ứng phó** (`respond`) · **khôi phục** (`recover`) · *(dòng nhỏ)* nghĩa từng chữ theo NIST CSF 2.0 (4 trong 6 nhóm) · làm song song, không theo thứ tự | **Lưới 2×2, bốn ô bằng nhau, ngang hàng** (xem sơ đồ nhịp 9), không mũi tên, không thứ tự. Ô "ngăn": năm biểu tượng nhỏ (gateway, authentication, authorization, secrets management, encryption at rest). Ô "phát hiện": hai (audit log, monitoring). Ô "ứng phó": cửa nhỏ đóng + cái trống (việc làm khi có chuyện). Ô "khôi phục": hòm bản sao ở làng bên. Hai ô sau viền **nét đứt** (không phải khối rào). Dòng nhỏ ở dưới lưới. Không có điểm nhấn đỏ (không ô nào hơn ô nào). |
| 10 | 51,1 | +0,5 | James Reason, ngành an toàn, ví mỗi lớp như lát pho mát nhiều lỗ. Sự cố thường chỉ xảy ra khi lỗ nhiều lớp tạm thẳng hàng. | `Swiss cheese model` · James Reason · bài trên BMJ, 2000 · *mô hình từ ngành an toàn* · sự cố: khi lỗ nhiều lớp **tạm thẳng hàng** | Bảy tấm hoá thành **bảy lát pho mát** (vàng, mảnh, đứng thành hàng; mỗi lát nhiều lỗ tròn). Chunk 1: lát xuất hiện, tiêu đề + tên + nguồn trên đỉnh. Chunk 2: lỗ **trượt** chậm; phần lớn thời gian lệch nhau; một khoảnh khắc lỗ các lát trùng, mũi tên đỏ mảnh đi xuyên cả hàng (bám đường dò lỗ, không ngẫu nhiên); ngay sau đó lỗ lại lệch, mũi tên khựng. Không ghi năm ra đời mô hình. |
| 11 | 58,8 | +0,6 | Cái giá: tốn hơn, phức tạp hơn, có thể chậm hơn. Lớp quá phiền thì người dùng lách, như luật mật khẩu quá rắc rối. | **Giá:** tốn hơn · phức tạp hơn → dễ cấu hình sai · có thể chậm hơn · *(dòng nhỏ)* phối hợp kém → khoá cứng hệ thống, chuông báo dây chuyền · **quá phiền → người dùng lách** (vd. luật mật khẩu quá dài, quá rắc rối) | 11a (ba vế đầu, theo từng từ): dãy lát **dày và nặng thêm** (tốn hơn); một bánh răng kẹt giữa hai lát, dây nối chằng chịt (phức tạp hơn → cấu hình sai); mũi tên của người dùng hợp lệ **dài ra một đoạn** (chậm hơn). Dòng nhỏ về khoá cứng/chuông là chữ thôi, không thêm hình. 11b: ô "mật khẩu" với danh sách luật là **các thanh ngang ••• dài dằng dặc** (không viết luật cụ thể, không nêu con số); cạnh đó biểu tượng người thợ chèn viên gạch (điểm nhấn đỏ: viên gạch) nhắc nhịp 6. Không tên sản phẩm, không số. |
| 12 | 65,5 | +0,6 | Khác với làng ở chỗ: lỗ trong hệ thống không đứng yên. Mỗi lần thay đổi, lỗ có thể mở ra, dời chỗ, nên phải kiểm lại thường xuyên. | **Khác với làng:** lỗ **không đứng yên** · mỗi lần thay đổi: lỗ mở ra, dời chỗ → **kiểm lại thường xuyên** | Chia hai khung đối xứng quanh 540 (xem sơ đồ nhịp 12). Trái: **mặt trước mờ**, cửa nhỏ sau kho đứng nguyên một chỗ, đèn lồng, đêm nào cũng thế (tag nhỏ "làng"). Phải: sơ đồ năm lát; bánh răng `thay đổi` quay, lỗ trên vài lát mở ra, đóng lại, trượt sang chỗ khác; **kính lúp (điểm nhấn đỏ)** đi dọc dãy lát thành vòng lặp (kiểm lại). |
| 13 | 73,1 | +0,8 | Không có hàng rào nào kín. Nhiều hàng rào hở khác chỗ nhau thì kín hơn. | Cartouche đỏ son: *"Không có hàng rào nào kín. Nhiều hàng rào hở khác chỗ nhau thì kín hơn."* | Lật về mặt trước: kho lương ở giữa, ba lớp rào thấp nhìn ngang quanh kho (luỹ tre, phên, hàng rào gỗ) lỗ so le; cửa nhỏ sau kho nay **có người soi tờ**; anh Tuần đi tuần với đèn lồng; con ấn đỏ góc tranh (in sau cartouche). |
| 14 | 77,6 | 0 | Nhưng rồi… cụ Bá ban cách cân mới cho chợ cả năm xóm cùng một sáng. | **Tập sau:** Luật mới ban cùng một sáng | 14a: sáng sớm, cụ Bá cầm cuộn lệnh. 14b: **năm quầy** (xóm Chợ, Gốm, Chè, Chài, Lụa) cùng đặt lên bàn một quả cân mới **giống hệt nhau** (phân biệt quầy bằng hàng hoá: gạo, bát, chè, cá/lưới, lụa; không dùng nhân vật); Cam (`camLon`) mang tờ lệnh chạy ngang phía trước. **Không** vẽ quả cân lệch; chỉ một hàm vẽ quả cân, không ghi chú số liệu. |
| 15 (outro) | 81,3 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi. Kết ≈ 85 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng: tiêu đề/cartouche y 290–400; cụm hình chính y 450–1180 (trục x=540, cụm ≤ x 900); nhãn/dòng nhỏ y 1190–1270; phụ đề dưới y≈1290. Mọi cụm tâm 540 theo bbox.

| Nhịp | Phần tử (tối đa) | Chia vùng |
|---|---|---|
| 1 | 4 cửa, 3 người giữ cửa, mẫu dấu, đèn lồng, trăng, chữ | chữ y 300–390; dãy cửa y 560–1050; trăng nằm trong dải chàm trên đỉnh, không chạm chữ |
| 2 | cartouche, thẻ tranh (≤ 3 phần tử/tranh), lỗ | cartouche y 290–390; thẻ 640×620 tại y 470–1090, tâm 540 |
| 3 | tiêu đề, 7 khung, 7 biểu tượng, khe nhãn | tiêu đề y 290–380; mặt bằng tâm (540,790), khung ngoài 680×680 (x 200–880); khe nhãn y 1190–1250. Biểu tượng so le trái/phải, **mỗi khung một biểu tượng** |
| 4 | mặt cắt kho, bàn sổ, nguoiLa, ổ khoá, nhãn | cụm mặt cắt tâm 540, rộng ≤ 700; nhãn chunk y 1190–1260. 4a/4b/4c thay nhau, không đồng thời |
| 5 | 4 cảnh nhỏ nối nhau (không đồng thời) | mỗi cảnh ≤ 3 nhân vật/đạo cụ chính; nhãn y 1190–1260 |
| 6 | 4 cảnh nối nhau; bảy tấm phên (6b) | 6b: bảy tấm rộng 90, bước 100 → x 190–890 (trục 540); nhãn trên |
| 7 | ô đỏ, 7 hàng, 3 chip | ô đỏ y 300–390; hàng 620×88, bước 100, y 450–1130; chip y 1170–1250. Ba chunk hiện lần lượt |
| 8 | 7 tấm, mũi tên, cảnh đối chiếu, ⚠, dòng nhỏ | 8a ở y 470–900; 8b thu nhỏ y 930–1100; nhãn y 1190–1270 (tách thời gian: 8a trước, 8b sau) |
| 9 | 4 ô, dòng nhỏ | ô 325×300, khe 20, tâm 540 (x 215–865); dòng nhỏ y 1190–1260 |
| 10 | 7 lát, mũi tên, tiêu đề, nguồn | tiêu đề/nguồn y 290–420 (chunk 1); lát y 520–1000; dòng "tạm thẳng hàng" y 1100–1200 (chunk 2) |
| 11 | dãy lát, bánh răng, mũi tên người dùng, ô mật khẩu, gạch | 11a và 11b nối nhau, không đồng thời; dòng nhỏ y 1190–1260 |
| 12 | 2 khung × 330 rộng, gạch ngăn, bánh răng, 5 lát, kính lúp | trái x 180–510, phải x 570–900 (tâm 540); tiêu đề y 300–390 |
| 13 | kho, 3 lớp rào, người giữ cửa, anh Tuần, cartouche, ấn | cartouche trên y 300–470; cảnh y 560–1100; ấn góc tranh |
| 14 | cụ Bá, cuộn lệnh, 5 quầy, 5 quả cân, Cam | 14a, 14b thay nhau; 5 quầy rộng 130, bước 140 → x 260–820 (tâm 540) |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Nhịp 3, nhìn từ trên (khung vuông lồng nhau, bước 40 mỗi phía; nửa cạnh từ ngoài vào 340, 300, 260, 220, 180, 140, 100; kho ở tâm):

```
┌───────────────── luỹ tre + trạm ở cổng ─────────────────┐   khung 1
│ ┌─────────────── tờ có dấu ───────────────┐             │   khung 2
│ │ ┌───────────── sổ quyền ────────────┐   │             │   khung 3
│ │ │ ┌─────────── hòm giữ chìa ─────┐  │   │             │   khung 4
│ │ │ │ ┌───────── sổ mật mã ──────┐ │  │   │             │   khung 5
│ │ │ │ │ ┌─────── sổ ra vào ────┐ │ │  │   │             │   khung 6
│ │ │ │ │ │ ┌───── tuần đêm ───┐ │ │ │  │   │             │   khung 7
│ │ │ │ │ │ │      [ KHO ]     │ │ │ │  │   │             │   tâm (540,790)
(Mỗi khung chỉ một biểu tượng, đặt so le trên cạnh khung; nhãn hiện ở khe y 1190–1250.
 Vẽ mỗi cạnh khung bằng stroke riêng hoặc shape + bù cạnh cuối, xem rủi ro nét vẽ.)
```

Nhịp 7, bảy hàng dọc (trục 540):

```
         [ DEFENSE IN DEPTH ]  (đỏ)
        ┌───────────────────────────┐
        │ icon  gateway              │
        │ icon  authentication       │
        │ icon  authorization        │
        │ icon  secrets management   │
        │ icon  encryption at rest   │
        │ icon  audit log            │
        │ icon  monitoring (+trống)  │
        └───────────────────────────┘
        [people]  [technology]  [operations]   (chip, không nối vào hàng)
```

Nhịp 8, bảy tấm đứng (rộng 70, bước 100 → x 220–860; lỗ cao thấp xen kẽ, không đơn điệu):

```
 tấm1  tấm2  tấm3  tấm4  tấm5  tấm6  tấm7
  █     █     █     █     █     █     █
  ○     █     █     ○     █     █     █     8a: mũi tên đỏ qua lỗ tấm1, bị tấm2 chặn
  █     ○     █     █     █     ○     █
  █     █     ○     █     ○     █     ○
 ───── nét chỉ mảnh nối đầu tấm (phối hợp) ─────
 8b (thu nhỏ): bảy tấm GIỐNG HỆT, lỗ cùng độ cao, mũi tên xuyên suốt
```

Nhịp 9, lưới 2×2 ngang hàng:

```
┌──────────────┐ ┌──────────────┐
│ ngăn protect │ │ phát hiện    │
│ 5 icon       │ │ detect  2 icon│
└──────────────┘ └──────────────┘
┌ ─ ─ ─ ─ ─ ─ ┐ ┌ ─ ─ ─ ─ ─ ─ ┐        (nét đứt: việc làm khi có chuyện)
  ứng phó respond  khôi phục recover
└ ─ ─ ─ ─ ─ ─ ┘ └ ─ ─ ─ ─ ─ ─ ┘
 nghĩa từng chữ theo NIST CSF 2.0 (4 trong 6 nhóm) · làm song song, không theo thứ tự
```

Nhịp 12, chia đôi:

```
 ┌─ làng (mờ) ──┐ │ ┌─ hệ thống ─────────────┐
 │ cửa nhỏ sau  │ │ │  [bánh răng thay đổi]  │
 │ kho, đứng    │ │ │  lát lát lát lát lát   │   lỗ mở/đóng/trượt
 │ yên          │ │ │  (kính lúp đỏ chạy vòng)│
 └──────────────┘ │ └────────────────────────┘
   x 180–510      │      x 570–900
```

## Cảnh mới và cảnh dùng lại so với ds45–51

Tôi **không liệt kê được thư mục `video/` của ds45–51** (môi trường chỉ cho đọc tệp, không liệt kê), nên cột "có sẵn?" cần motion-producer kiểm trong `props.js`/`scene.js` của từng tập trước khi dựng; chỉ ds50 `cast.js` đã đọc.

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Dãy cửa nhìn ngang, đêm, mẫu dấu treo | **Mới** (bố cục); người giữ cửa/tờ/mẫu dấu nhắc ds46, ds51, cần kiểm tái dùng |
| 2 | Bảy thẻ tranh nhỏ + lỗ rách | Thẻ **mới**; nội dung dùng lại cảnh ds45–51 ở cỡ nhỏ (có thể phải dựng bản rút gọn); hình **lỗ rách** mới |
| 3 | Mặt bằng nhìn từ trên, bảy khung lồng nhau | **Mới hoàn toàn** (chưa tập nào có góc nhìn từ trên); biểu tượng dùng lại ds36, ds46, ds27/45, ds47, ds48, ds50, ds29/30 |
| 4 | Mặt cắt kho hai gian, ổ khoá, bàn sổ | **Mới** (mặt cắt, vách, cửa nhỏ); sổ mật mã dùng lại ds48 |
| 5 | Trống + anh Tuần, cầu + hòm bản sao, ông Lành chép dưới đình | **Dùng lại** ds29/30 (cầu, hòm bản sao, đình); chỉ ghép cảnh |
| 6 | Cụ Bá; bảy tấm phên khác chất liệu; hàng người; viên gạch chèn cửa | Cụ Bá có sẵn; **phên bảy chất liệu, gạch, cửa phường chèn** là mới |
| 7 | Bảy hàng + chip | Hàng/ô chàm dùng khung `codeBox` dạng hộp của ds50; **biểu tượng thu nhỏ** mới (7 + 3) |
| 8–10 | Tấm đứng, lỗ, mũi tên, lưới 2×2, lát pho mát | **Mới**; lỗ trượt là chuyển động mới (sơ đồ động theo dữ liệu vị trí lỗ) |
| 11 | Bánh răng kẹt, ô mật khẩu, người thợ + gạch | **Mới** (bánh răng, ô mật khẩu); người thợ tái dùng nhịp 6 |
| 12 | Chia đôi, kính lúp, bánh răng | **Mới**; mặt trước mờ tái dùng cửa nhỏ nhịp 1 |
| 13 | Kho + 3 lớp rào + người giữ cửa + anh Tuần | Ghép từ nhịp 1, 3, 5; ba lớp rào ngang là **mới** |
| 14 | Năm quầy, quả cân giống hệt, Cam, cụ Bá cầm lệnh | Quầy chợ dùng lại props chợ (ds03/ds17 nếu có); **quả cân** cần kiểm tập nào đã dựng |

**Cast:** dùng cuBa, anhTuan, ongCong, ongLanh, camLon, chiLai (khăn xanh; **không đứng cùng Dừa**, nhịp 2 chỉ đứng cùng người dân), bacThiet (nhịp 2), nguoiLa (nhịp 4, 5), danNonLa/danQuaiThao (người giữ cửa, người làng, thợ chèn cửa). **Không dùng** ongSanh, baThom, ongKinh, baTo, chuTao ở ds52 (không cần, nhịp 14 phân biệt quầy bằng hàng hoá). Không cần nhân vật hay dáng mới trong `cast.js`; nếu nhịp 5/6 cần dáng chạy/nhặt giấy cho người dân, thêm option additive như ds50 (`tool:'point'`).

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở một khe nhỏ ở điểm đầu (với mặt: bên phải ngang mắt), hình góc cạnh (`sharp`, `rect`) mất cạnh cuối, thường là **cạnh trái** (`cast.md`, mùa 2 §2 #3). Với ds52, các hình kín cần chú ý, mọi hình mới phải bọc `S2k` (hoặc vẽ cạnh bằng `stroke` riêng) và soát từng mốc ghi vào `qa.md`:

- **Bảy khung vuông lồng nhau (nhịp 3):** 7 hình `rect` lồng nhau, dễ mất cạnh trái cả bảy lần, nhìn rất lộ. Vẽ mỗi cạnh một `stroke` riêng.
- **Bảy tấm phên (nhịp 6, 8) và lát pho mát (nhịp 10–12):** hình chữ nhật mảnh, mất cạnh trái là mất hẳn một nửa hình tấm.
- **Lỗ (nhịp 2, 6, 8, 10–12):** elip kín cắt trên mặt tấm/lát; hở ở điểm đầu. Nhịp 10 lỗ **trượt**: soát khe hở khi lỗ đang chuyển động chứ không chỉ khi đứng yên.
- **Ổ khoá (nhịp 4, thân kín + quai), ô rách (nhịp 2), mặt cắt kho (vách, cửa kín), bao gạo, viên gạch (nhịp 6, 11):** hình kín nhỏ.
- **Bánh răng (nhịp 11, 12):** đa giác răng cưa kín; khe hở dễ nhầm với răng.
- **Kính lúp, đèn lồng, trống, trăng, quả cân (nhịp 14):** elip/tròn kín; năm quả cân phải **giống từng nét** (một hàm vẽ, soát không quả nào có khe lệch trông như "lệch cân").
- **Khối chàm nhịp 7, ô lưới nhịp 9, hai khung nhịp 12, cartouche, con ấn:** hình chữ nhật lớn; hàng nét đứt nhịp 9 phải kiểm đầu/cuối đoạn.
- **Vàng tràn khung:** lát pho mát (nhịp 10–12) vàng nhưng chỉ chiếm vài % khung (tấm 70×300 × 7); giữ nền giấy, tách màu với tay/chữ. Nón lá người dân vàng ở nhịp 1, 5, 6: chỉ vài mảng nhỏ. Không để tấm phên chiếu vàng phẳng.

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 3,0 · 3 8,1 · 4 14,9 · 5 21,5 · 6 26,4 · 7 35,2 · 8 40,3 · 9 44,7 · 10 51,1 · 11 58,8 · 12 65,5 · 13 73,1 · 14 77,6 · 15 (outro) 81,3 · kết ≈ 85 s. VO gốc (không nghỉ): 0,0 · 3,0 · 5,6 · 11,4 · 18,0 · 22,9 · 31,7 · 36,4 · 39,6 · 44,8 · 52,0 · 58,3 · 65,3 · 69,0 · 72,7 (outro) · 76,0.

## Lưu ý dựng

- **Số âm tiết (lệnh bible §6):** 311 (fact-check chạy 2026-11-10), trần ≤ 330. Ước tốc độ 4,29 âm tiết/s từ ds50 là phỏng đoán; nếu Thanh Bình đọc chậm hơn 8% thì kết ≈ 91 s, phải cắt nghỉ chứ không cắt ⚠ (G2 của fact-check).
- **Khoảng nghỉ chèn dự kiến** (≈ 8,6 s tổng): sau nhịp 2 +2,5 (bảy thẻ) · 3 +1,0 · 7 +0,4 · 8 +1,2 · 9 +1,2 · 10 +0,5 · 11 +0,4 · 12 +0,6 · 13 +0,8. Nhịp 2 là chỗ cần nghỉ nhất vì VO chỉ ~2,6 s (script ghi 6 s).
- **Căn giữa x=540:** tiêu đề, phụ đề, outro, sơ đồ mặt sau cùng trục 540; nhịp mặt trước dùng bbox tự căn (`main.js dxFor`). Không nhịp nào lệch có chủ ý. Cụm hình chính ≤ x 900 ở mọi nhịp.
- **Điểm nhấn đỏ trên mặt sau:** nhịp 7 ô `defense in depth`; 8 mũi tên; 9 không có; 10 mũi tên; 11 viên gạch; 12 kính lúp. `k.accent` đặt theo bảng này (nhịp 9 để trống) vì `check-layout` báo lỗi "red ink" nếu có đỏ ngoài điểm nhấn.
- **Không vẽ cách vào / cách mở khoá / cách đọc sổ** (luật 9): nhịp 4 chỉ có người lạ *đã ở* trong gian ngoài, tay trống chạm ổ khoá, trang sổ toàn hàng ký hiệu đều. Mũi tên đỏ nhịp 8, 10 là đường trừu tượng.
- **Không đánh số 1–7, không nhãn "tầng"** ở nhịp 3 và 7; không liên hệ OSI. Nhịp 2 không hiện số đếm.
- **Không vẽ quả cân lệch** ở nhịp 14 (ds53 tự mở).
- **Thuật ngữ trên chữ lớn:** `defense in depth` (nhịp 7 và chỉ nhịp 7 là chữ lớn), `heterogeneous` (8), `protect/detect/respond/recover` (9), `Swiss cheese model` (10); các thuật ngữ còn lại (gateway…monitoring, people/technology/operations) chỉ hiện ở nhịp 7. Mỗi chữ hiện khi VO đang nói tới nó (m5 kiểu ds50).
- **Font:** ⇒ ≠ từ Noto Sans Math, ⚠ từ Noto Sans Symbols 2 (đã có trong `video/fonts/` từ ds50; thêm vào `assets/LICENSES.md` của tập). Màu ⚠ để đen, không dùng đỏ.
- **Nghe tai ASR:** nhịp 7 (`defense in depth`), 8 (`heterogeneous` chỉ là chữ), 10 (James Reason), 12. Kiểm `pronunciation.tsv` cho "James Reason", "defense in depth", "BMJ" (xem ghi chú fact-checker nhịp 10).
- **Thời lượng chữ:** nhịp 3 hiện bảy nhãn thay nhau ~0,6 s/nhãn (dưới 1,2 s tối thiểu của `docs/04`) vì nhãn bám theo từng từ VO; cả bảy nhãn cũng có trong phụ đề, và nhịp 7 hiện lại đủ bảy nhãn lâu hơn. Ghi vào `qa.md` là ngoại lệ có chủ ý.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

Mặt bằng bảy khung + biểu tượng; mặt cắt kho hai gian, cửa nhỏ, ổ khoá; bảy tấm phên bảy chất liệu; tấm đứng/lát pho mát có lỗ và hàm trượt lỗ; mũi tên đỏ mảnh với đường dò lỗ; lưới 2×2 nhịp 9 và nét đứt; bánh răng; kính lúp; ô mật khẩu bằng thanh •••; viên gạch + cửa phường; ba lớp rào ngang nhịp 13; năm quầy + quả cân (một hàm); thẻ tranh lật + hình lỗ rách nhịp 2; chip/biểu tượng thu nhỏ nhịp 7. Dùng lại từ ds29, 30, 36, 45–51 (cần kiểm): trống, cầu, hòm bản sao, đình, trạm ở cổng, luỹ tre, mẫu dấu, giấy uỷ quyền, hòm giữ chìa, sổ mật mã, điếm canh, sổ ra vào.

## Metadata đăng bài (nháp)
- Tiêu đề: Bảy lớp rào quanh kho lương
- Mô tả: Không biện pháp an ninh nào kín. Phòng thủ nhiều lớp (defense in depth) xếp nhiều lớp khác loại, gồm người, công nghệ và cách vận hành, để lớp này bỏ sót thì lớp khác bắt: có lớp để ngăn, lớp để phát hiện, cách để ứng phó và khôi phục. Sự cố thường chỉ xảy ra khi lỗ của nhiều lớp tạm thẳng hàng (hình ảnh lát pho mát của James Reason, từ ngành an toàn). Trong hệ thống, lỗ đổi chỗ theo mỗi lần thay đổi nên phải kiểm lại. Cái giá: tốn hơn, phức tạp hơn, có thể chậm hơn, và lớp quá phiền thì người dùng lách. Con số "bảy" chỉ là chi tiết truyện, không phải chuẩn nào.
  Nguồn: NIST CSRC, "defense-in-depth": https://csrc.nist.gov/glossary/term/defense_in_depth · NIST SP 800-53 Rev. 5 (PL-8(1), SA-8(24), SC-29, SA-8(27)): https://doi.org/10.6028/NIST.SP.800-53r5 · NIST CSF 2.0 (nghĩa của ngăn, phát hiện, ứng phó, khôi phục): https://doi.org/10.6028/NIST.CSWP.29 · NIST SP 800-63B-4 (ví dụ luật mật khẩu quá rắc rối): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf · Reason J., "Human error: models and management", BMJ 2000;320:768–770: https://doi.org/10.1136/bmj.320.7237.768
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #DefenseInDepth #BaoMat #AnNinhMang #KienTrucHeThong

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (nguồn hạng A, nhãn AI, bản rút gọn khi caption bị giới hạn ký tự nhưng vẫn giữ **ít nhất một link hạng A**, theo `season-2.md` §2.2). Không nêu tên công ty hay sản phẩm.

## Ghi chú khi dựng (2026-11-10, motion-producer)
- Thời lượng thật **88,96 s** (lời đọc 77,86 s gồm outro + nghỉ chèn 10,61 s, trong đó +2,5 s sau nhịp 2 + đuôi 0,5 s), thay cho mốc ước ≈ 85 s; mốc thật ở `video/content.json`, `video/chunks.json`.
- Nhịp 3: biểu tượng từng lớp đặt ở khe nhãn bên dưới (cạnh nhãn), không nằm trên cạnh khung (băng 40 px không đủ chỗ); bảy khung 320→80 nửa cạnh, tâm (540, 820).
- Nhịp 7: ba chip `people/technology/operations` bỏ biểu tượng, chữ chip 32 px; tiêu đề co một dòng.
- Nhịp 7–10, 12: "tấm đứng"/lát vẽ bằng hộp và thanh có khe hở (lát pho mát bo góc, vàng), không xoay từ bảy hàng; mũi tên đỏ đi theo đường dò lỗ.
- Nhịp 8: dòng ⚠ tách thành tiêu đề «⚠ lớp giống nhau:» + dòng nhỏ «lớp thêm có thể chỉ là ảo» ngay dưới.
- Nhịp 5: hai nửa của chunk cuối (ông Lành chép / cầu + hòm bản sao) nằm trong cùng một chunk, chia theo thời gian.
- Bỏ bóng mờ mặt trước trên mặt sau (QA m5). Hình kín không cần bọc `S2k` (engine ds50 đã đóng vòng); khung nhịp 3 vẽ bằng hai hình kín.
- Ngoại lệ chữ ngắn hơn 1,2 s: nhịp 3 (nhãn bảy lớp), nhịp 9 (ba chunk 0,9 s).
