# Storyboard — Cố tình đóng cây cầu một khắc

Lemo Opuscar · tranh Đông Hồ (`brand/styles/dong-ho/`) · 1080×1920 · 24 fps (ngoại lệ Lemo, `docs/04`). Chưa có VO: `assets/audio/vo.vi/vo.json` chưa tồn tại (kiểm 2026-11-11), nên **mọi mốc thời gian dưới đây là ước lượng**. Cách ước: đếm âm tiết từng nhịp từ cột VO của script v1.3 (đếm tay ≈ 280 theo cách tính thô, lệnh bible §6 trong header ra **301**; **số tay chỉ dùng chia nhịp, không thay số của header**; thuật ngữ tiếng Anh tính theo cách đọc: `chaos engineering` ≈ 5, `steady state` ≈ 4, `blast radius` ≈ 4), nhân hệ số hiệu chỉnh ×1,07 cho khớp 301, chia cho tốc độ Thanh Bình ≈ 4,29 âm tiết/s (đo ở ds50, dùng lại ds52–ds58), cộng khoảng nghỉ đọc chữ dự kiến (`tools/extend-pauses.py`). Cột thời gian trong `script.vi.md` (kết ở 90 s) cũng chỉ là giả định. Khi có VO: thu **lại cả tập** (v1.2 đổi nhịp 2, 13; v1.3 đổi nhịp 13) → `build.sh` (extend-pauses → align → prepare) → thay toàn bộ mốc ở đây bằng mốc `vo.json`, rồi `tools/check-sync.py` (cue lệch lời đọc ≤ 0,25 s). Bố cục, tiêu đề, hình chính, phụ đề, outro căn x=540; đo bằng `video/tools/check-layout.mjs` (sai số ≤ 1 px) và xem frame render.

> **Trạng thái:** `script.vi.md` v1.3, fact-check `passed` (vòng 2026-11-11, 0 blocker · 0 major · 4 minor). Lời đọc và chữ trên hình copy từ script v1.3, **không sửa**. Các lưu ý fact-check đã áp:
> **(1) M6 hình:** nhịp 5 "ba đường còn lại vẫn sáng" (không "bốn"); nhịp 6 ba hình ✓, **ống thăm (hình thứ hai) ✗**; nhịp 4 "tờ thông báo" (tờ lệnh cuộn như ds53, **không** tờ báo giấy); nhịp 1 dân "xì xào, ngạc nhiên" vì cụ **cố tình** đóng (không phải vì không được báo).
> **(2) M5 nhịp 13:** hình ds53 là **một quầy nhỏ thử quả cân mới cạnh quầy cân cũ**, thầy Phúc bắt mạch (không "ba quầy"). Hòm giữ chìa (ds47) theo script ds47 nhịp 7.
> **(3) Nhịp 12 là câu kết/quan điểm của series:** không sơ đồ, không dòng nguồn, không nhãn "OPINION" trên hình.
> **(4) Nhịp 13 (câu chốt mới v1.3 "Năm xóm, một chợ chung. Chợ vẫn mở."):** hình kết là **toàn cảnh chợ đang họp, người qua lại cả năm xóm** (xem nhịp 13); **không chữ nào về mùa sau**, không mầm "Nhưng rồi…".
> **(5) Chaos engineering có kiểm soát, không phải phá bừa (⚠ của tập):** cầu **đóng bằng tấm chắn**, không gãy, **không đập, không cảnh phá hoại**; cụ Bá, anh Tuần, thầy Phúc, ông Kình đều thiện lương, không kẻ gian.

**Công cụ chính:** Lemo Opuscar (style `dong-ho`, 24 fps theo ngoại lệ trong `docs/06-tooling.md`). Lý do: tập thuộc series Đình Sinh dựng bằng engine này từ ds01, cần nhân vật cố định (`cast.js`) và nét vẽ làng nhất quán với ds53 (quầy thử quả cân), ds29 (thầy Phúc bắt mạch, anh Tuần), ds58 (cùng mùa); phần kỹ thuật là sơ đồ mặt sau tờ giấy, không có code. Remotion/Hyperframes không dùng vì làm lệch phong cách series. Mặt trước = tranh in (nhịp 1–7, 12, 13); nhịp 8–11 = mặt sau (sơ đồ), **tiếng mõ + giấy lật ở nhịp 8**, lật về mặt trước ở nhịp 12.

**Phần tử dùng lại:** `cast.js`: `cuBa` (`opt.stroke`, `opt.point`), `camLon` (Cam đã lớn), `thayPhuc`, `anhTuan`, `ongKinh`, `ongLanh`, `thoVa` (thợ vá bảng luật; nếu chưa có thì dùng `danNonLa`), `danNonLa`, `danQuaiThao`; prop/scene từ ds05 (mặt trời giờ Ngọ trên mái chợ), ds08 (ống thăm, hạt gạo, cầu tre gãy), ds13 (quầy + biển "Mỗi nhà 1 đấu"), ds23 (thẻ "TẠM HẾT"), ds29 (bảng đếm, trống, đèn lồng), ds31/ds36/ds38/ds47/ds53 (hình nhắc ở nhịp 13). Kiểm lại tên hàm trong `video/props*.js` của ds53, ds56, ds58 lúc dựng. **Không dùng** bà Hai và bác Thiết bằng người (chỉ bằng đồ vật/biển, không thoại; xem script), đội đưa tin Quýt/Dừa/Mít/Na, chú Tào, người lạ. **Nhạc / SFX:** đàn tranh + sáo nền; tiếng chợ ồn → "xì xào" (nhịp 1); gỗ "cạch" khi đặt tấm chắn (nhịp 1) và khi nhấc (nhịp 6); bút lông sột soạt (nhịp 7); "tinh" nhẹ khi mỗi dấu ✓ hiện (nhịp 6); **mõ (0,4 s) + giấy lật chỉ ở nhịp 8**; "tinh" khi mỗi bước sáng (nhịp 9); giấy lật về mặt trước (nhịp 12); một nốt đàn tranh ngân ở nhịp 12; **tiếng chợ họp êm trở lại khi nhịp 13 mở rộng** (nhịp 13b), sáo thưa; không nhạc doạ, không báo động. Licence ghi vào `assets/LICENSES.md`. **Giọng đọc:** Thanh Bình (VieNeu-TTS v3 Turbo), nhãn AI theo `docs/04`.

**Quy ước hướng (xuyên tập):** bản đồ năm xóm **xóm Chợ ở giữa (x=540)**, xóm Gốm trên-trái, xóm Chè trên-phải, xóm Lụa dưới-trái, **xóm Chài dưới-phải** (cầu sang Chài là đường cố định ở góc dưới-phải, nhịp 2, 5, 6 và 13 dùng cùng vị trí). Đường thời gian nhịp 11 đi **trái → phải**. Sơ đồ bốn bước nhịp 9 xếp **dọc, trên → dưới**. Cụ Bá luôn ở **đầu cầu bên trái**, tấm chắn ở **giữa cầu**, anh Tuần **đứng cạnh tấm chắn**, ông Kình **bên kia cầu (phải)**. Mọi cảnh đối xứng quanh x=540 theo bbox; **không nhịp nào lệch có chủ ý**. Cảnh nhân vật đứng không đối xứng được bù để bbox cụm hình tâm 540 (ghi ở bảng "Phần tử").

## Bài học từ ds54/ds58 và cách tránh (áp cho mọi nhịp)

| Lỗi từng gặp | Quy tắc cho ds60 |
|---|---|
| Tay người chỉ chạm đầu/vai người khác | Tay giơ cao (cụ Bá `opt.point`, anh Tuần đặt tay lên tấm chắn, thầy Phúc) cách đầu/nón người khác **≥ 60 px** theo bbox; đo `tools/extents.mjs` trước khi dựng khung tiếp. Chỉ cho người đè lên **đồ vật nền** (tấm chắn, lan can, quầy). |
| Cảnh chật | **≤ 3 phần tử chính mỗi khung** (hàng người nền, cụm dân hai bên tính một phần tử; nhịp 13b là ngoại lệ có tính khoảng cách); mỗi phần tử một ô x riêng, khe ≥ 40 px (≥ 60 px giữa hai người). Phương án rút gọn ghi sẵn ở nhịp 2, 4, 13. |
| Chữ trong khung 20–24 px | Chữ nhỏ nhất **36 px**; nhãn khe ≥ 44 px; tiêu đề ≥ 64 px. Hộp không đủ chỗ cho 36 px thì tách dòng, không thu chữ. |
| Đoạn chỉ có tiêu đề, thân trống | Mọi thời điểm, vùng thân (y 470–1150) có **ít nhất một phần tử chính đã hiện** trước hoặc cùng lúc tiêu đề; không "chỉ tiêu đề" quá 0,4 s. Mặt sau luôn có hình tờ trước mờ xuyên qua; nhịp 9 giữ khối từ nhịp 8. |
| Nhãn thay nhau ở khung tiêu đề | **Khung tiêu đề cố định**: mỗi nhịp một tiêu đề, không đổi chữ trong nhịp. Nhãn thay nhau chỉ ở **khe nhãn** (y 1170–1290, ≤ 2 dòng 44 px) hoặc gắn vào hình. |
| Bảng màu chỉ 4 tông | Mặt trước dùng đủ **năm mực** + hai màu chồng (lục = chàm+vàng; nâu gỉ = đỏ+vàng); mỗi cảnh mặt trước ≥ 5 trong 7 tông, không tông nào phủ quá ~25% khung. Mặt sau (nhịp 8–11) giữ luật mùa 2: **đỏ chỉ ở một điểm nhấn mỗi nhịp**. |
| Hứa hình nhân vật chưa có dáng | Chỉ hứa dáng có trong `cast.js`; chỗ chưa có ghi ở "Cần vẽ mới" và "Quyết định cần duyệt" kèm phương án thay. |

**Bảng màu mặt trước (ý định):** đen = nét, nón chàm, bóng người nền; **đỏ son** = đèn lồng, chữ "ĐÓNG" trên tấm chắn, vạch đỏ "mức đã định", ấn, dấu ✗; **vàng** = gỗ tấm chắn, mái, quầy, đèn; **chàm** = áo, sông, nón ông Kình, lưới; **giấy trắng** = mặt, tờ thông báo, bảng đếm; **lục** (chàm+vàng) = tán cây, lá tre; **nâu gỉ** (đỏ+vàng) = thúng hàng, mái xóm. Cảnh nhịp 1–7 là **ban ngày giữa chợ** (giấy điệp sáng, không trời đêm): không cần ngoại lệ trời chàm.

## Beats

Cột "Ước" = thời điểm bắt đầu nhịp trong **bản dựng dự kiến** (đã gồm nghỉ đọc chữ). "Nghỉ" = khoảng nghỉ chèn **sau** nhịp, lời nói giữ nguyên. Ước: VO ≈ 70,0 s (+ mõ 0,4 s) + nghỉ ≈ 9,5 s (+0,3 trên nhịp 13) + outro 3,3 s + đuôi 0,5 s → **≈ 83 s** (trong 70–90 s của bible; nếu Thanh Bình chậm hơn 8% thì ≈ 89 s: khi đó cắt nghỉ, không cắt chữ). Nhịp > 6 s tách phần a, b, c, …; mỗi phần một ý hình, khớp một câu VO. Mốc "phần" tính tương đối từ đầu nhịp.

| Nhịp | Ước | Nghỉ | Lời đọc | Chữ trên hình (khung tiêu đề / khe nhãn) | Hình và hành động |
|---|---:|---:|---|---|---|
| 1 (hook) | 0,0 | +0,3 | Không ai ép. Cụ Bá tự cho đóng cây cầu. | Tiêu đề: **Cụ Bá tự cho đóng cây cầu** (1–2 dòng, 64 px, tâm 540) | **Bản in ban ngày, giữa chợ** (xóm Chợ phía sau, mái quầy, cờ chợ). Cây **cầu tre** sang xóm Chài **nguyên vẹn, không gãy**, bắc ngang giữa khung (tâm 540, y 640–1000). **1a** (0–1,2 s, "Không ai ép"): `cuBa` (s≈.85, dir=+1, `opt.stroke` vuốt râu) đứng **đầu cầu bên trái** (x≈330), nhìn sang; không ai ép, không ai chạm cụ (khoảng trống quanh cụ ≥ 60 px). **1b** (1,2–2,5 s, "Cụ Bá tự cho đóng cây cầu"): **hai người khiêng tấm chắn "ĐÓNG"** (`danNonLa` trái, `danQuaiThao` phải, s≈.6, dir vào giữa; tấm chắn gỗ vàng, chữ "ĐÓNG" **đỏ, là biến chữ**) đặt **ngang đầu cầu**, "cạch". Hàng nền: bốn-năm người chợ (s≈.4) đứng hai bên, **quay nhìn cụ**, nghiêng đầu xì xào (nét "..." trên đầu); **ngạc nhiên vì cụ cố tình**, không có dấu hỏi to, không vẽ hoảng loạn. Ba phần tử chính: cụ Bá + cầu, hai người khiêng + tấm chắn, hàng người nền. **Không** có cảnh đập cầu. |
| 2 | 2,8 | +0,3 | Làng giờ có năm xóm. Làng đã đặt nhiều lệ cho lúc cầu gãy: giờ hẹn, gửi lại giãn cách, cầu dao, cách bán khi đường đứt. | Cartouche: **Đình Sinh · năm xóm** (y 290–440, tâm 540) | **2a** (0–2,0 s, "Làng giờ có năm xóm"): hạ xuống **bản đồ nhỏ năm xóm** (đối xứng 540, y 520–1000): xóm Chợ ở giữa, bốn xóm quanh (Gốm, Chè, Lụa, Chài) mỗi xóm một cụm mái; bốn đường nối xóm Chợ; **xe hàng** (nâu gỉ) đi lại trên đường (nét 8 fps). Không số dân, không chữ tên xóm (tên xóm chỉ ở lời kể). **2b** (2,0–7,0 s, bốn câu lệ): bản đồ mờ lui, **bốn hình quen lật nhanh, mỗi hình ~1,15 s**, xếp **một hình giữa khung** (tâm 540, 540×540, y 560–1100), chỉ hình, không chữ giải thích: (i) mặt trời giờ Ngọ trên mái chợ (ds05, "giờ hẹn") · (ii) ống thăm giấy cuộn + nắm hạt gạo trên bảng luật (ds06–ds08, "gửi lại giãn cách") · (iii) tấm thẻ "TẠM HẾT" của bác Thiết (ds23, "cầu dao"; **chỉ là đồ vật, không vẽ bác Thiết**) · (iv) quầy bà Hai với biển "Mỗi nhà 1 đấu" (ds13, "cách bán khi đường đứt"; **chỉ quầy và biển, không bà Hai bằng người**). Thứ tự lật = thứ tự lời; **đúng thứ tự này được dùng lại ở nhịp 3 và 6**. Mỗi khung ≤ 2 phần tử (hình + một dấu nền). Phương án rút gọn nếu VO ngắn: hiện hai hình cuối cùng cạnh nhau 2×1. |
| 3 | 10,1 | +0,5 | Nhưng chưa lệ nào chạy thật. Đợi cầu tự gãy mới biết, thì đắt. | Tiêu đề: **Chưa lệ nào chạy thật** · khe nhãn: *đợi cầu tự gãy mới biết → **đắt*** | **3a** (0–1,8 s, "Nhưng chưa lệ nào chạy thật"): bốn hình lệ cũ **xếp 2×2** (mỗi ô 240×240, khe 40, bbox x 290–790, y 520–1040, tâm 540), **mờ đi** (alpha thấp), mỗi ô hiện một **dấu hỏi nhỏ** (ký hiệu vẽ, không phải chữ ký số). **3b** (1,8–3,5 s, "Đợi cầu tự gãy mới biết, thì đắt"): bốn ô lui nền; **cảnh cầu tre gãy giữa buổi chợ** (nhắc ds08, **là hình nhắc cũ trong mơ tưởng, tách bằng viền giấy cũ và mờ**; khác hẳn nhịp 1: cầu ở đây gãy): hàng người đứng chờ ở hai đầu (hàng nền, quay vào cầu), quầy bà Hai **vắng** (chỉ quầy + biển). Ba phần tử: cầu gãy, hàng chờ trái/phải (một cụm), quầy vắng. Dấu hỏi nhỏ ≥ 60 px, không phủ mặt nhân vật. |
| 4 | 14,1 | +0,8 | Cụ Bá chọn một ngày, báo cả năm xóm. Số đo bình thường: đơn chợ chốt xong mỗi khắc. Cụ đoán: cầu đóng, số đơn vẫn gần như thường. | Tiêu đề: **Báo trước cả năm xóm** · khe nhãn lần lượt: 4b *số đo: **đơn chốt mỗi khắc*** → 4c ***giả thuyết:** cầu đóng → số đơn gần như thường* | **4a** (0–2,3 s, "Cụ Bá chọn một ngày, báo cả năm xóm"): `camLon` (Cam đã lớn, s≈.8, dir=+1) cầm **tờ thông báo** (tờ lệnh cuộn như ds53, **không phải tờ báo giấy**) đi tới **cổng xóm** (cổng gỗ + mái, bên phải khung); trái: bốn cổng xóm nhỏ nối đường (cổng Gốm, Chè, Lụa, Chài) hiện lần lượt, mỗi cổng sáng khi tờ tới. Cam ở x≈400, cổng x≈740. **4b** (2,3–4,8 s, "Số đo bình thường: đơn chợ chốt xong mỗi khắc"): `thayPhuc` (s≈.8) ngồi cạnh **bảng đếm của chợ** (bắt mạch, ds29), ghi vạch "đơn chốt mỗi khắc" thành **một đường đều ngang**, bảng đếm to ở giữa (w≈420, tâm 540), thầy Phúc bên trái (x≈300). **4c** (4,8–7,3 s, "Cụ đoán: cầu đóng, số đơn vẫn gần như thường"): `cuBa` (`opt.point`) bên phải chỉ vào đường ấy rồi **vạch một đường nét đứt ngang bằng** kéo dài cho khắc sắp tới; tay cụ cách bảng ≥ 60 px, không chạm đầu thầy Phúc. Hình cầu nhỏ (đóng) hiện ở góc bảng như minh hoạ giả thuyết. Mỗi khung ≤ 3 phần tử. Phương án rút gọn: gộp 4a vào 4b (bỏ cổng xóm, giữ ba cổng). |
| 5 | 22,2 | +0,5 | Chỉ đóng cầu sang xóm Chài, chỉ một khắc. Số đơn tụt quá mức đã định thì mở lại ngay. Có người đứng sẵn. | Tiêu đề: **Chỉ một cầu · chỉ một khắc** · khe nhãn: *tụt quá mức đã định → mở lại ngay* | **5a** (0–2,3 s, "Chỉ đóng cầu sang xóm Chài, chỉ một khắc"): lại **bản đồ năm xóm** (như 2a, tâm 540, y 520–1000): **ba đường còn lại sáng**, chỉ **cầu sang xóm Chài (góc dưới-phải) tối đi**. **5b** (2,3–4,3 s, "Số đơn tụt quá mức đã định thì mở lại ngay"): thu bản đồ nhỏ lên trên (y 480–720), phía dưới **đường đo của thầy Phúc** (tái dùng nhịp 4) với **vạch đỏ "mức đã định" kẻ sẵn bên dưới đường đo** (điểm đỏ của cảnh; vạch **kẻ trước**, đúng tinh thần ngưỡng định trước). **5c** (4,3–6,0 s, "Có người đứng sẵn"): chuyển sang cảnh đầu cầu: `anhTuan` (s≈.85, dir=+1, gậy tre, đèn lồng) đứng **cạnh tấm chắn, tay đặt sẵn lên tấm chắn, mắt nhìn bảng đếm** (bảng đếm nhỏ bên cạnh); `ongKinh` (nón chàm, lưới vắt vai) **bên kia cầu**, đã được báo, **gật đầu**. Anh Tuần x≈380, ông Kình x≈700, tấm chắn x=540 ở giữa. Tay anh Tuần chạm tấm chắn (đồ vật), cách ông Kình ≥ 60 px. Mỗi khung ≤ 3 phần tử. |
| 6 | 28,7 | +0,4 | Cầu đóng. Giờ hẹn chạy, cầu dao ngắt, chợ vẫn bán. Nhưng một quầy gửi lại dồn dập, số đơn tụt. Anh Tuần mở cầu. | Tiêu đề (2 dòng, 64 px): **Giờ hẹn ✓ · cầu dao ✓** / **một quầy gửi lại dồn dập ✗** · khe nhãn: *số đơn tụt → **mở cầu*** | **6a** (0–2,0 s, "Cầu đóng. Giờ hẹn chạy, cầu dao ngắt, chợ vẫn bán"): **bốn hình lệ cũ** xếp 2×2 (như 3a, nhưng sáng, rõ), **đúng thứ tự nhịp 2**: (i) giờ hẹn, (ii) ống thăm, (iii) cầu dao, (iv) cách bán khi đường đứt. Ba hình **(i), (iii), (iv) hiện ✓ nhỏ** ("tinh"), **riêng (ii) ống thăm (hình thứ hai) để chờ**. Phần nền: cầu sang Chài đã đóng (tấm chắn "ĐÓNG" giữa cầu, nhỏ ở góc). **6b** (2,0–4,5 s, "Nhưng một quầy gửi lại dồn dập, số đơn tụt"): hình (ii) **phóng to ra giữa** và hiện **✗ đỏ** (điểm đỏ của cảnh): một **quầy cuối chợ không rút thăm**, người đưa tin của quầy ấy (hình nhỏ, bóng đen, 3–4 người) **ùa ra đầu cầu cùng lúc** (nhắc ds08, retry storm); bên cạnh **đường đo của thầy Phúc tụt chạm vạch đỏ**. Ba phần tử: quầy+người ùa, đường đo+vạch, thầy Phúc nhỏ. **6c** (4,5–6,2 s, "Anh Tuần mở cầu"): `anhTuan` **nhấc tấm chắn**, cầu mở; "cạch"; cả quầy **hết ùn trong chốc lát** (hàng người giãn ra). Không con số, không "tức thì". |
| 7 | 35,7 | +0,8 | Cả làng ghi lại chỗ hỏng để sửa. Giá: tốn công, và rủi ro là thật. | Tiêu đề: **Ghi chỗ hỏng → sửa** · khe nhãn: **Giá:** tốn công · rủi ro thật | **7a** (0–2,0 s, "Cả làng ghi lại chỗ hỏng để sửa"): `ongLanh` (s≈.8) ngồi ghi vào **sổ** một dòng ở quầy cuối chợ (bút lông, sột soạt; sổ gấp, **không dùng sổ gáy đỏ của ds29**); **thợ vá** (`thoVa` hoặc `danNonLa` s≈.8, búa nhỏ/kim) **vá lại bảng luật quầy ấy**; hai phần tử cạnh nhau, tâm 540 (Lành x≈400, thợ x≈680). **7b** (2,0–4,0 s, "Giá: tốn công, và rủi ro là thật"): hạ sang **hàng khách chờ**: vài khách (`danNonLa`, `danQuaiThao` s≈.5) **nhíu mày đứng chờ lâu hơn thường lệ** (nét cau mày, đứng vòng trước quầy), một đồng hồ cát/nén hương cháy dở **không có số**; cái giá thật của một khắc đóng cầu. Không ai tức giận, không ai bị trách. |
| 8 | 40,5 | +1,0 | *(tiếng mõ)* Trong hệ thống, đây là **chaos engineering**: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật. Không phải phá bừa. | Tiêu đề: **CHAOS ENGINEERING** (ô đỏ, điểm nhấn đỏ duy nhất của nhịp; hiện từ đầu nhịp, **nháy nhẹ lúc VO đọc tên**) · dòng dưới: *thí nghiệm để xây niềm tin* · khe nhãn: ⚠ *không phải phá bừa* | Mõ (0,4 s), **tờ giấy lật sang mặt sau** (giấy dó, hình nhịp 7 mờ xuyên qua). **8a** (0–0,4 s): mõ. **8b** (0,4–5,5 s, "…chaos engineering: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật"): **sơ đồ mực chàm** thân giữa (tâm 540, y 530–1100): **bản đồ năm xóm thu nhỏ thành năm khối** (xóm Chợ khối giữa, bốn khối quanh), **cây cầu sang Chài thu nhỏ thành biểu tượng đường nối bị gạch** (nét đen, nối khối Chợ—Chài); khối chàm là "hệ thống". Dòng dưới *thí nghiệm để xây niềm tin* ở y 450–500. **8c** (5,5–7,3 s, "Không phải phá bừa"): ký hiệu ⚠ (tam giác vẽ, không phụ thuộc font) hiện ở khe nhãn cùng *không phải phá bừa*; trong sơ đồ hiện một **vòng nét đứt mảnh** quanh đường nối bị gạch (gợi "có kiểm soát", **chưa vẽ vòng blast radius**: để nhịp 10). Không vẽ búa, không vẽ ai đập. |
| 9 | 48,8 | +1,0 | Bốn bước. Một: chọn số đo bình thường, gọi là steady state. Hai: đặt giả thuyết nó giữ nguyên. Ba: gây sự cố giống thật, như đường mạng bị cắt. Bốn: tìm chỗ giả thuyết sai. | Không tiêu đề riêng (chữ của script nằm trong bốn hàng, xem bên dưới); khe nhãn trống · bốn hàng: `1` **steady state** · số đo bình thường / `2` **hypothesis** · giả thuyết / `3` sự cố giống thật (vd. mạng bị cắt) / `4` tìm chỗ giả thuyết **sai** | Giữ khối mặt sau từ nhịp 8. **Bốn khối mực chàm nối nhau, xếp dọc** (x 180–900, mỗi hàng h 150, khe 25, y 470–1180; mũi tên nối ↓ giữa hàng; bbox tâm 540). Mỗi hàng: biểu tượng làng ở ô trái (110×110) + chữ (≥ 36 px, 2 dòng nếu cần). **9a** (0–2,4 s, "Một: … steady state"): hàng 1, biểu tượng **đường đo của thầy Phúc**; `steady state` chữ mono đậm. **9b** (2,4–4,2 s, "Hai: … giữ nguyên"): hàng 2, **nét đứt cụ Bá vạch**; `hypothesis`. **9c** (4,2–6,6 s, "Ba: … đường mạng bị cắt"): hàng 3, **biểu tượng cầu bị gạch**. **9d** (6,6–9,0 s, "Bốn: tìm chỗ giả thuyết sai"): hàng 4, **kính lúp soi chỗ đường đo tụt**; chữ **sai** đậm; **điểm đỏ duy nhất = viền hàng 4**. Hàng nào hiện theo VO ("tinh"); hàng trước **ở lại**, nên thân không trống. Không nhóm đối chứng trên hình (xem "Vấn đề script"). |
| 10 | 58,8 | +0,8 | Giữ phạm vi ảnh hưởng thật nhỏ, tức là thu hẹp blast radius. Nên có điều kiện dừng và đường lui. Thấy chỗ yếu thì sửa, rồi thử lại. Không thấy chỗ yếu thì thêm niềm tin. | Tiêu đề: `blast radius` = phạm vi ảnh hưởng · giữ **nhỏ** · khe nhãn (3 dòng, y 1140–1290): *nên có:* điều kiện dừng · đường lui / sửa → **thử lại** / không thấy chỗ yếu → **thêm niềm tin** · dòng nhỏ trong khối: *điều kiện dừng và đường lui là khuyến nghị thực hành, không phải một phần của định nghĩa.* | Giữ khối, chuyển sơ đồ (năm khối của nhịp 8, **thu lại nhỏ** để còn chỗ). **10a** (0–2,3 s, "Giữ phạm vi ảnh hưởng thật nhỏ, … blast radius"): năm khối ở giữa (y 530–780); **một vòng tròn đỏ nhỏ chỉ quanh khối Chài** (điểm đỏ duy nhất của nhịp), bốn khối kia nằm ngoài vòng. **10b** (2,3–3,9 s, "Nên có điều kiện dừng và đường lui"): bên phải **vạch ngưỡng "dừng"** (nét ngang) và **mũi tên đi ngược** (đường lui, trái, nét đen); dòng nhỏ *khuyến nghị thực hành…* hiện ngay dưới (y 840–990, 36 px, 3 dòng; giữ ≥ 4 s kể cả nghỉ). **10c** (3,9–5,3 s, "Thấy chỗ yếu thì sửa, rồi thử lại"): **vòng lặp mảnh từ "sửa" quay về bước 3** (biểu tượng bước 3, thu nhỏ). **10d** (5,3–6,0 s + nghỉ, "Không thấy chỗ yếu thì thêm niềm tin"): khối giữa **sáng thêm một nấc** (dấu ✓ đậm hơn); không sáng nhanh, không "chứng minh an toàn". Khe nhãn: ba dòng hiện lần lượt cùng 10b–10d. Rút gọn nếu chật: bỏ biểu tượng bước 3 thu nhỏ, giữ vòng lặp bằng mũi tên. |
| 11 | 65,6 | +0,8 | Khác với làng ở chỗ: hệ thống thường đổi liên tục, nên thử một lần chưa đủ. Phải thử lại, về sau nên tự động. | Tiêu đề: **Khác với làng:** (1 dòng 64 px) · khe nhãn (2 dòng): *hệ thống thường đổi liên tục → thử một lần **chưa đủ*** → *thử lại · về sau nên **tự động*** | **Chia hai khung đối xứng 540** (trái x 180–510, phải x 570–900, y 480–1100, vạch giữa x=540). **11a** (0–2,0 s, "Khác với làng ở chỗ"): khung **trái (mặt trước, mờ)**: cụ Bá `cuBa` đóng cầu **đúng một ngày rồi thôi**: một tấm chắn "ĐÓNG" + một ô lịch trống một ngày (một ô, không số), cầu mở lại, cụ đi khỏi; **không số ngày**. **11b** (2,0–4,5 s, "hệ thống thường đổi liên tục, nên thử một lần chưa đủ"): khung **phải (sơ đồ)**: **đường thời gian** trái→phải; trên đó **một lần thử, dấu ✓ đậm**; giữa hai lần có **bánh răng "thay đổi" xoay** (hệ thống đổi), dấu ✓ **nhạt dần** theo thời gian (cách vẽ ý "niềm tin giảm theo thời gian", **không phải số đo**). **11c** (4,5–6,0 s, "Phải thử lại, về sau nên tự động"): lần thử mới ở cuối trục, ✓ **đậm lên lại**; một vòng mũi tên tự quay (tự động) ở cuối trục. Điểm đỏ nhịp 11: ô tiêu đề **chỉ chữ "Khác với làng"** (hoặc bỏ đỏ, tuỳ `k.accent`). |
| 12 | 72,4 | +0,8 | Đừng đợi cây cầu tự gãy mới biết làng có chịu được không. | Cartouche đỏ son: *"Đừng đợi cây cầu tự gãy mới biết làng có chịu được không."* (3 dòng, y 290–470) | **Lật về mặt trước** (giấy lật, nốt đàn tranh ngân). **Bản in ban ngày** của cùng khung nhịp 1: **cầu sang xóm Chài đã mở, người qua lại**; **tấm chắn "ĐÓNG" dựa vào lan can** (đồ vật nền, y≈1000), không vẽ cụ Bá. Dân qua cầu hai chiều (`danNonLa`, `danQuaiThao`, s≈.5, bbox tâm 540, ≥ 60 px giữa hai người), một gánh hàng đi qua. **Con ấn đỏ** góc tranh (in sau cartouche). Không sơ đồ, không dòng nguồn, không khung đo, không chữ "OPINION" trên hình. Cartouche giữ ≥ 3,2 s (VO 3,2 + nghỉ 0,8). |
| 13 (kết mùa) | 76,4 | +0,8 | Năm xóm, một chợ chung. Chợ vẫn mở. | Cartouche (y 290–440, tâm 540): **Năm xóm · một chợ chung** · khe nhãn: *Hết mùa 2* (44 px; không chữ nào khác về mùa sau) | **13a** (0–1,2 s, "Năm xóm, một chợ chung"): **ba ô tranh nhỏ in lần lượt** (mỗi ô 270×330, khe 30, bbox x 180–900, y 560–890), mỗi ô ~0,4 s: (i) **Cam đã lớn trước trạm thư** (ds31) · (ii) **hòm giữ chìa** ở đình, chìa buộc dải vải màu từng phường (ds47) · (iii) **một quầy nhỏ thử quả cân mới cạnh quầy cân cũ**, thầy Phúc bắt mạch (ds53). Phương án rút gọn: bỏ các ô khác của script (ông Sành chép sổ ds32, trạm cổng ds36, hai cái trống hai cuốn sổ ds38) vì VO chỉ 2 s; nếu QA muốn đủ 6 hình thì kéo nghỉ nhịp 12 và nhịp 13, không cắt hình. **13b** (1,2–2,0 s, "Chợ vẫn mở" + nghỉ 0,8 s giữ): ba ô **lùi nền, mờ dần**, **mở rộng thành toàn cảnh từ trên cao**: xóm Chợ ở giữa (x=540, y≈790) **đang họp chợ**: mái quầy, cờ chợ, quầy cân (nhỏ), người mua bán (cụm nền s≈.25–.3); **bốn đường và cầu sang Chài (mở) có người qua lại cả năm xóm**: dòng người nhỏ (gánh, thúng, xe hàng nâu gỉ) đi về xóm Chợ từ Gốm, Chè, Lụa, Chài, trượt theo nét 8 fps; năm cụm mái xóm quanh, bbox đối xứng 540 (x 180–900, y 520–1120). **Con ấn đỏ** góc tranh. **Không chữ về mùa sau**, không teaser, không "Nhưng rồi…", không cửa/ngã rẽ gợi mùa 3. Tiếng chợ họp êm vào, sáo thưa, **hình kết giữ ≥ 1,6 s** (toàn cảnh chợ họp ở lại đến hết nghỉ rồi chuyển outro). Mỗi khung ≤ 3 phần tử (13b: xóm Chợ + dòng người + mái xóm; dòng người tính một phần tử). |
| 14 (outro) | 79,2 | 0 | Follow kênh và ấn thích để không bỏ lỡ video mới! | `disclaimer_fiction`: Làng Đình Sinh là làng hư cấu · `disclaimer_tts`: Giọng đọc được tạo bằng TTS | Giấy trống, con ấn đỏ giữa khung, hai dòng tuyên bố trong cartouche; phụ đề lời kêu gọi (nguyên văn `series/dinh-sinh/outro.vi.txt`, không thêm chữ khác). Kết ≈ 83 s (đã gồm đuôi 0,5 s). |

## Phần tử trên màn hình, vùng, chống chồng (theo nhịp)

Quy ước vùng (khớp ds52/ds54/ds56/ds58, nằm trong safe zone `docs/04`: trên > 250 px, dưới < 1470 px, lề 180–900 đối xứng quanh 540): **khung tiêu đề/cartouche y 290–440** (≤ 2 dòng 64 px; cartouche nhịp 12 ≤ 3 dòng, y 290–470); **cụm hình chính y 470–1150** (trục x=540, cụm ≤ x 900); **khe nhãn y 1170–1290** (≤ 2 dòng 44 px; nhịp 10: 3 dòng, y 1140–1290, cụm kết thúc y 1110); phụ đề y≈1310–1430. Mọi cụm tâm 540 theo bbox, đo `check-layout`. Toạ độ x là chỉ dẫn; dùng `main.js dxFor` để bbox tâm 540.

| Nhịp | Phần tử chính (tối đa) | Chia vùng (chỉ dẫn) |
|---|---|---|
| 1 | tiêu đề; cụ Bá+cầu; hai người+tấm chắn; hàng nền | cầu tâm 540, y 640–1000; cụ Bá x≈330 (bbox cụm bù để tâm 540); người khiêng x≈460/620; hàng nền x 180–900 y≈1000 |
| 2 | cartouche; 2a bản đồ năm xóm+xe; 2b một hình giữa | bản đồ y 520–1000 tâm 540; hình 540×540 y 560–1100 |
| 3 | tiêu đề; 3a lưới 2×2 (mờ)+dấu hỏi; 3b cầu gãy+hàng chờ+quầy vắng | lưới x 290–790 y 520–1040; 3b: cầu tâm 540, hàng chờ x 180–360 và 720–900, quầy x≈540 y 880–1100 |
| 4 | tiêu đề; 4a Cam+cổng xóm; 4b thầy Phúc+bảng đếm; 4c cụ Bá+đường đo+nét đứt | 4a Cam x≈400, cổng x≈740; 4b bảng w≈420 tâm 540, thầy Phúc x≈300; 4c cụ Bá x≈760 (bù để tâm 540) |
| 5 | tiêu đề; 5a bản đồ (cầu Chài tối); 5b bản đồ nhỏ+đường đo+vạch đỏ; 5c anh Tuần+tấm chắn+ông Kình | 5a y 520–1000; 5b bản đồ y 480–720, đường đo y 780–1080; 5c Tuần x≈380, tấm chắn 540, Kình x≈700 |
| 6 | tiêu đề 2 dòng; 6a lưới 2×2 có ✓; 6b quầy+người ùa+đường đo+vạch; 6c anh Tuần+tấm chắn | 6a như 3a; 6b hình (ii) phóng to y 520–880, đường đo y 920–1100; 6c Tuần x≈460, tấm chắn x≈640 (cụm tâm 540) |
| 7 | tiêu đề; 7a ông Lành+thợ vá; 7b khách chờ+nén hương | 7a Lành x≈400, thợ x≈680; 7b khách x 200–880 y 600–1100 |
| 8 | ô đỏ; dòng dưới; năm khối+cầu gạch; ⚠ | dòng dưới y 450–500; sơ đồ tâm 540 y 530–1100 (khối Chợ x 400–680); ⚠ ở khe nhãn y 1170–1290 |
| 9 | bốn hàng (icon+chữ) | x 180–900, mỗi hàng h 150, khe 25, y 470–1180 |
| 10 | tiêu đề; năm khối+vòng đỏ; vạch dừng+mũi tên lui; vòng lặp; khối sáng; dòng nhỏ | khối y 530–780; vạch dừng/mũi tên y 800–950; dòng nhỏ y 960–1110; khe nhãn y 1140–1290 |
| 11 | tiêu đề; khung trái (mờ); khung phải (đường thời gian+bánh răng+✓) | trái x 180–510, phải x 570–900, y 480–1100; khe nhãn y 1170–1290 |
| 12 | cartouche; cầu mở+người qua; tấm chắn dựa lan can; ấn | cartouche y 290–470; cảnh y 560–1130; người bbox x≈200–880 |
| 13 | cartouche; 13a ba ô; 13b xóm Chợ+dòng người+mái xóm; ấn; khe nhãn | cartouche y 290–440; ba ô y 560–890 (hoặc toàn cảnh y 520–1120); khe nhãn "Hết mùa 2" y 1170–1290 |
| 14 | giấy, ấn, 2 tuyên bố, phụ đề | cartouche tâm 540; phụ đề y≈1310 |

## Sơ đồ kỹ thuật cần dựng (trục x=540)

Bản đồ năm xóm (nhịp 2, 5, 8 thu nhỏ, 13b nền; xóm Chài dưới-phải, cầu Chài là đường đánh dấu):

```
        [Gốm]                [Chè]
           \                  /
            \                /
             \              /
              [   CHỢ   ]  x=540 (xóm Chợ giữa)
             /              \
            /                \
        [Lụa]  ═══cầu══╳═══ [Chài]   <- nhịp 5/6: đường này tối; ba đường kia sáng
                             (╳ = tấm chắn "ĐÓNG")
```

Nhịp 4 → 5 → 6, thí nghiệm trong truyện (số đo, giả thuyết, vạch dừng):

```
 số đo "đơn chốt mỗi khắc"  ────────────────────────────  (đường đều, thầy Phúc)
 giả thuyết (nhịp 4c)       - - - - - - - - - - - - - - -  (nét đứt cụ Bá, ngang bằng)
 mức đã định (nhịp 5b)      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  (vạch ĐỎ kẻ sẵn bên dưới)
 nhịp 6b: đường đo ─────╲___ chạm vạch đỏ → anh Tuần mở cầu
```

Nhịp 8, chaos engineering + bản đồ thu nhỏ:

```
        [ CHAOS ENGINEERING ]  ô đỏ, y 290-440
        thí nghiệm để xây niềm tin                   (44 px, y 450-500)
        ┌─ khối chàm x 180-900, y 530-1100 ────────────────────┐
        │     [Gốm]        [Chè]                                │
        │            [CHỢ]                                      │
        │     [Lụa]  ──╳── [Chài]   (đường nối bị gạch)         │
        │            ┆ vòng nét đứt mảnh (có kiểm soát)         │
        └───────────────────────────────────────────────────────┘
        ⚠ không phải phá bừa                                    (khe nhãn)
```

Nhịp 9, bốn bước (dọc, trên → dưới, tâm 540):

```
 ┌[đường đo]──── 1  steady state · số đo bình thường ─┐   y 470-620
 └─────────────────────────┬──────────────────────────┘
                           ↓
 ┌[nét đứt]──── 2  hypothesis · giả thuyết ───────────┐   y 645-795
 └─────────────────────────┬──────────────────────────┘
                           ↓
 ┌[cầu gạch]─── 3  sự cố giống thật (vd. mạng bị cắt) ┐   y 820-970
 └─────────────────────────┬──────────────────────────┘
                           ↓
 ┌[kính lúp]─── 4  tìm chỗ giả thuyết SAI ────────────┐   y 995-1145 (viền ĐỎ)
 └────────────────────────────────────────────────────┘
```

Nhịp 10, blast radius + dừng + lặp:

```
   [Gốm] [Chè] [Chợ] [Lụa] [ (Chài) ]    <- vòng đỏ nhỏ chỉ quanh Chài; bốn khối kia ngoài vòng
   ────────── vạch "dừng" ──────────  ◀── mũi tên lui (đường lui)
   sửa ─╮                                                   
        ╰──▶ quay về bước 3 (thử lại)
   khối sáng thêm một nấc  (không thấy chỗ yếu → thêm niềm tin)
   dòng nhỏ: điều kiện dừng và đường lui là khuyến nghị thực hành, không phải một phần của định nghĩa.
```

Nhịp 11, chia đôi (đối xứng quanh 540):

```
 Khác với làng:                                        (tiêu đề)
 ┌─ (mặt trước mờ) ───────────┐ │ ┌─ đường thời gian ─────────────────────┐
 │ cụ Bá đóng cầu đúng một    │ │ │ ✓(đậm) ⚙ ✓(nhạt) ⚙ ✓(nhạt hơn) ⚙ ✓(đậm lại) ⟳tự động │
 │ ngày rồi thôi (tấm chắn +  │ │ └────────────────────────────────────────┘
 │ ô lịch trống một ô)        │ │
 └────────────────────────────┘ │
      x 180-510               540            x 570-900
 khe nhãn: hệ thống thường đổi liên tục → thử một lần chưa đủ → thử lại · về sau nên tự động
```

Nhịp 13b, toàn cảnh chợ vẫn mở (khớp câu "Chợ vẫn mở"):

```
          (mái xóm Gốm)                (mái xóm Chè)
                  ↘ dòng người ↙   ↘ dòng người ↙
                     ┌──── xóm Chợ đang họp ────┐   x=540, y≈790
                     │ mái quầy · cờ chợ · quầy  │
                     │ cân nhỏ · cụm người bán   │
                     └───────────────────────────┘
                  ↗ dòng người ↖   ↗ cầu Chài (MỞ) ↖
          (mái xóm Lụa)                (mái xóm Chài)
   con ấn đỏ góc tranh · cartouche trên · "Hết mùa 2" ở khe nhãn · KHÔNG chữ về mùa sau
```

## Biến chữ (i18n; không chữ nào bake vào hình)

Chữ lên màn hình đều là lớp chữ biến do `main.js` đặt: `t1_title`, `t1_sign` ("ĐÓNG" trên tấm chắn), `t2_cartouche`, `t3_title`, `t3_label`, `t4_title`, `t4_label_b|c`, `t5_title`, `t5_label`, `t6_title_l1|l2`, `t6_label`, `t7_title`, `t7_label`, `t8_title` (`chaos engineering`), `t8_sub`, `t8_label`, `t9_row_1..4` (+ `steady state`, `hypothesis`), `t10_title` (+ `blast radius`), `t10_label_a|b|c`, `t10_note`, `t11_title`, `t11_label`, `t12_cartouche`, `t13_cartouche`, `t13_label` ("Hết mùa 2"), `disclaimer_fiction`, `disclaimer_tts`. Thuật ngữ tiếng Anh (`chaos engineering`, `steady state`, `hypothesis`, `blast radius`) giữ đúng chính tả gốc ở mọi ngôn ngữ. Các cảnh mặt trước (1–7, 12–13) **không có chữ bake** nào ngoài tiêu đề/nhãn biến (kể cả chữ "ĐÓNG" trên tấm chắn: biến); các hình nhắc cũ (giờ Ngọ, ống thăm, thẻ, biển "Mỗi nhà 1 đấu") **chỉ là hình, không chữ**; riêng biển "Mỗi nhà 1 đấu" nếu mang chữ trong asset gốc ds13 thì thay bằng biến hoặc vẽ ký hiệu (xem D4).

## Cảnh mới và cảnh dùng lại so với ds53–ds58

`video/` của ds58 đã kiểm (cùng mùa): engine, `cast.js`, `props.js`/`kit.js`. Chưa kiểm `video/` ds57.

| Nhịp | Cảnh | Trạng thái |
|---|---|---|
| 1 | Giữa chợ ban ngày, cây cầu tre sang Chài nguyên vẹn, cụ Bá đầu cầu, hai người khiêng tấm chắn, hàng nền xì xào | Chợ/quầy/cầu tre **có sẵn** (ds08, ds13); **tấm chắn "ĐÓNG" (gỗ vàng, chữ biến)** mới |
| 2 | Bản đồ năm xóm + xe hàng; lật bốn hình quen | **Bản đồ năm xóm** mới (hoặc từ ds31/ds53 nếu có); bốn hình lấy lại từ ds05, ds06–08, ds13, ds23 |
| 3 | Lưới 2×2 mờ + dấu hỏi; cầu tre gãy giữa chợ (nhắc ds08) | Cầu gãy **dùng lại ds08**; dấu hỏi mới nhỏ |
| 4 | Cam + tờ thông báo + cổng xóm; thầy Phúc + bảng đếm; cụ Bá chỉ + nét đứt | Cam, thầy Phúc, bảng đếm (ds29), tờ lệnh cuộn (ds53) **có sẵn**; **cổng xóm (bốn), đường đo/nét đứt vẽ trên bảng** mới |
| 5 | Bản đồ cầu Chài tối; đường đo + vạch đỏ; anh Tuần cạnh tấm chắn + ông Kình | Anh Tuần, ông Kình **có sẵn**; vạch đỏ + cầu tối mới nhỏ |
| 6 | Lưới 2×2 có ✓/✗; quầy cuối chợ + người ùa; nhấc tấm chắn | Người ùa nhắc ds08; ✓/✗ vẽ mới |
| 7 | Ông Lành chép sổ gấp; thợ vá bảng luật; khách chờ + nén hương | Ông Lành, cast có sẵn; **thợ vá** có thể dùng `danNonLa`; nén hương mới nhỏ |
| 8–11 | Mặt sau: khối chàm, năm khối, bốn hàng, vòng đỏ, trục thời gian, bánh răng, chia đôi | `block`/`node`/`cell`/`arr`/`userI`/`crossI` **có sẵn**; **năm khối bản đồ thu nhỏ, bánh răng, vòng tự động** mới; cấu trúc chia đôi dùng lại ds52/ds54/ds58 |
| 12 | Cầu Chài mở + người qua lại + tấm chắn dựa lan can | Ghép từ nhịp 1/6 (alternate impression) |
| 13 | Ba ô hình nhắc (ds31, ds47, ds53) + toàn cảnh chợ họp từ trên cao | Ba hình **lấy lại từ ds31/ds47/ds53** (kiểm tên hàm); **toàn cảnh chợ họp + dòng người năm xóm** mới |

**Cast** (mã trong `cast.js`): `cuBa` (1, 4c, 11a), `camLon` (4a, 13a), `thayPhuc` (4b, 4c, 5b, 6b, 13a), `anhTuan` (5c, 6c), `ongKinh` (5c), `ongLanh` (7a), `danNonLa`/`danQuaiThao` (1, 3b, 7, 12), `thoVa` (7a; hoặc dân). **Không dùng** bà Hai và bác Thiết bằng người (chỉ biển/thẻ), đội đưa tin, chú Tào, kẻ gian.

## Rủi ro nét vẽ (engine `carve()` không vẽ đoạn đóng của hình kín)

`carve()` không vẽ đoạn từ điểm cuối về điểm đầu: hình cong hở khe nhỏ, hình góc cạnh mất cạnh cuối (thường cạnh trái); xem `cast.md`, mùa 2 §2 #3. Soát từng mốc, ghi vào `qa.md`. **Lưu ý riêng:** gậy tre và cổ áo đỏ của anh Tuần **đã biết thiếu cạnh trái**, anh Tuần xuất hiện ở nhịp 5, 6.

- **Tấm chắn "ĐÓNG", lan can, cổng xóm, bảng đếm (nhịp 1, 4–6, 12):** đa giác lớn; soát cạnh trái ở kích thước nhỏ và khi chữ biến đè lên nét.
- **Cầu tre (nhịp 1, 3b, 12), cầu gãy ds08:** hình dài nhiều thanh; soát điểm đầu/cuối.
- **Lưới 2×2 (nhịp 3, 6), ba ô nhịp 13a, bốn hàng nhịp 9, hai khung nhịp 11:** chữ nhật lớn nhiều lớp; soát cạnh trái ở cả mặt sau mờ.
- **Bánh răng, vòng đỏ blast radius, vòng tự động, dấu ✓/✗, dấu hỏi, nén hương, ấn đỏ:** hình tròn/cong dễ hở khe; soát.
- **Năm khối bản đồ thu nhỏ (nhịp 8, 10) và biểu tượng bước (nhịp 9):** nét 3–4 px có thể dính; kiểm ở 1080 px, nếu dính thì tăng cỡ hoặc dùng `userI`.
- **Toàn cảnh chợ họp (13b):** nhiều người nhỏ s≈.25–.3, mặt chỉ còn chấm, **không vẽ mặt**; soát nét dòng người không phủ cầu Chài.
- **Màu:** ban ngày giấy điệp, không gradient; đỏ mặt sau chỉ ở điểm nhấn từng nhịp (bảng dưới).

## Mốc ước (chỉ để lập kế hoạch, thay bằng `vo.json`)

Bản dựng dự kiến: nhịp 1 0,0 · 2 2,8 · 3 10,1 · 4 14,1 · 5 22,2 · 6 28,7 · 7 35,7 · 8 40,5 (mõ 0,4) · 9 48,8 · 10 58,8 · 11 65,6 · 12 72,4 · 13 76,4 · 14 (outro) 79,2 · kết ≈ 83 s. VO gốc (không nghỉ): 0,0 · 2,5 · 9,5 · 13,0 · 20,3 · 25,8 · 32,0 · 36,0 (gồm mõ) · 43,3 · 52,3 · 58,3 · 64,3 · 67,5 · (outro 69,5) · 72,8.

Chia phần trong nhịp (ước, giây): 1: a 1,2 · b 1,3 · 2: a 2,0 · b 5,0 · 3: a 1,8 · b 1,7 · 4: a 2,3 · b 2,5 · c 2,5 · 5: a 2,3 · b 2,0 · c 1,7 · 6: a 2,0 · b 2,5 · c 1,7 · 7: a 2,0 · b 2,0 · 8: mõ 0,4 + b 5,1 + c 1,8 · 9: a 2,4 · b 1,8 · c 2,4 · d 2,4 · 10: a 2,3 · b 1,6 · c 1,4 · d 0,7 · 11: a 2,0 · b 2,5 · c 1,5 · 13: a 1,2 · b 0,8.

## Lưu ý dựng

- **Số âm tiết:** header script 301 (lệnh bible §6; trần ≤ 330) nhưng v1.3 đổi nhịp 13, cần đo lại bằng lệnh bible §6 sau khi thu VO. Nhịp 9 (~250/phút) và nhịp 2 dày: nếu Thanh Bình gấp, **cắt khoảng nghỉ chứ không cắt chữ**; nếu vẫn dài (kết > 88 s), áp rút gọn nhịp 2 (hai hình cuối cạnh nhau) và nhịp 13a (còn hai ô).
- **Khoảng nghỉ chèn dự kiến** (≈ 9,5 s): sau nhịp 1 +0,3 · 2 +0,3 · 3 +0,5 · 4 +0,8 · 5 +0,5 · 6 +0,4 · 7 +0,8 · 8 **+1,0** · 9 **+1,0** · 10 +0,8 · 11 +0,8 · 12 +0,8 · 13 +0,8. Nhịp 8–10 cần nghỉ nhất: dòng nhỏ nhịp 10 (≈ 22 từ ≈ 6,6 s) phải giữ đủ; nhịp 9 bốn hàng đều ở lại đến cuối.
- **Căn giữa x=540:** tiêu đề, cartouche, phụ đề, outro, sơ đồ mặt sau cùng trục 540; mặt trước dùng bbox tự căn (`dxFor`); cụm hình ≤ x 900. **Không nhịp nào lệch có chủ ý.**
- **Điểm nhấn đỏ mặt sau:** nhịp 8 ô `chaos engineering`; 9 viền hàng 4; 10 vòng đỏ quanh khối Chài; 11 (một điểm: chữ tiêu đề hoặc không đỏ). Mỗi nhịp một điểm đỏ, `k.accent` đặt theo bảng này (`check-layout` báo "red ink" nếu đỏ ngoài điểm nhấn).
- **⚠ hình (kiểm khi dựng, không có trong lời):** (1) cầu **đóng bằng tấm chắn**, không gãy, không đập (nhịp 1, 5, 6); cầu gãy chỉ ở nhịp 3b như hình nhắc ds08 (cũ, tách viền). (2) vạch đỏ "mức đã định" kẻ **trước** thí nghiệm (5b), không kẻ sau. (3) Nhịp 6: ✓ ở hình 1, 3, 4; ✗ ở hình 2 (ống thăm). (4) Nhịp 9 không nhóm đối chứng; nhịp 10 không con số ngưỡng/tỉ lệ, không tên công cụ chaos; dòng nhỏ khuyến nghị thực hành **luôn có** ở 10. (5) Nhịp 11: "hệ thống **thường** đổi liên tục", ✓ nhạt dần là định tính. (6) Nhịp 12: không sơ đồ, không "OPINION". (7) **Nhịp 13: không chữ/hình về mùa sau, không dẫn tập khác; "Hết mùa 2" là chữ duy nhất liên quan mùa.**
- **Quy ước ẩn dụ:** "cầu dao" = circuit breaker (ds23); "giờ hẹn" (ds05), "gửi lại giãn cách" = ống thăm (ds08); **không** dùng thẻ tre (rate limit), hòm thư (message queue), số hiệu (idempotency key), "bảng" (cache), "mã tóm tắt"; "dấu" theo nghĩa chữ ký số **không** xuất hiện (✓/✗/dấu hỏi là ký hiệu); tiếng mõ **chỉ** ở nhịp 8; con ấn đỏ không chữ.
- **Không số dân, không chữ "thị trấn", không "các làng":** cartouche nhịp 2 chỉ "Đình Sinh · năm xóm"; bốn nơi còn lại gọi "xóm". "Chợ chung" = hoạt động buôn bán chung của năm xóm, năm xóm vẫn có quầy riêng (không mâu thuẫn "năm chợ" của ds53).
- **Thời lượng chữ:** mọi chữ ≥ 1,2 s, ~0,3 s/từ; nhịp 10 dòng nhỏ giữ ≥ 4 s; nhịp 12 cartouche ≈ 15 từ ≈ 4,5 s (VO 3,2 + nghỉ 0,8 + đuôi 0,5, cho cartouche giữ đến hết nghỉ); nhịp 13 cartouche + "Hết mùa 2" giữ suốt. Nhãn < 1,2 s thì ghi ngoại lệ vào `qa.md`.
- **Nghe tai ASR:** `chaos engineering`, `steady state`, `blast radius`, "xóm Chài", "đóng", "khắc", "chợ chung". Kiểm `pronunciation.tsv` của tập và series (thuật ngữ mới đang `untested`).
- **Font:** → Noto Sans Mono cho thuật ngữ nhịp 8–11 (đã dùng ds52–ds58), ghi `assets/LICENSES.md`; ✓ ✗ ⚠ không chắc có trong font chữ: vẽ bằng vector (tick, cross, tam giác) thay vì glyph.

## Cần vẽ mới (cho motion-producer, lập `video/props.js` / `scene.js`)

`tamChan` (tấm chắn gỗ vàng, chữ "ĐÓNG" biến, đặt ngang đầu cầu / dựa lan can), bản đồ năm xóm (cụm mái + đường + xe hàng), cổng xóm (bốn), đường đo/vạch đỏ/nét đứt vẽ trên bảng đếm, dấu hỏi nhỏ, ✓/✗ vector, nén hương, năm khối bản đồ thu nhỏ + biểu tượng đường nối bị gạch, bốn hàng nhịp 9 (biểu tượng đường đo, nét đứt, cầu gạch, kính lúp), vòng đỏ blast radius, vạch dừng + mũi tên lui, bánh răng thay đổi, vòng tự động, toàn cảnh chợ họp từ trên cao (xóm Chợ + dòng người + năm cụm mái). **Dáng cộng thêm vào `cast.js`:** không đề xuất dáng mới; mọi nhân vật dùng dáng có sẵn (xem D1 cho thợ vá và D2 cho ông Kình gật đầu).

## Quyết định cần người duyệt

- **D1 (thợ vá bảng luật, nhịp 7a):** script ghi "thợ vá lại bảng luật quầy ấy"; chưa chắc `cast.js` có nhân vật thợ vá. Đề xuất dùng `danNonLa` cầm búa/dụng cụ nhỏ. Nếu có `thoVa` từ tập trước thì dùng.
- **D2 (ông Kình gật đầu, nhịp 5c):** dáng "gật đầu" không có sẵn; đề xuất dáng đứng mặc định + nét gật (đầu nghiêng 6–8 px theo bước 8 fps) hoặc hai nét "gật" cạnh đầu.
- **D3 (nhịp 13: số hình nhìn lại):** script gợi sáu hình; VO chỉ ≈ 2 s nên storyboard giữ ba ô (ds31, ds47, ds53) rồi mở rộng toàn cảnh chợ họp. Cần duyệt rút gọn từ sáu xuống ba, hay kéo nghỉ nhịp 12/13 để dựng đủ sáu (ảnh hưởng ≈ +2 s, kết ≈ 85 s).
- **D4 (biển "Mỗi nhà 1 đấu", nhịp 2b-iv và 3b):** asset ds13 có thể mang chữ bake; cần thay bằng chữ biến hoặc ký hiệu. Chữ là biến để tái dùng đa ngôn ngữ.
- **D5 (thứ tự bốn hình):** giữ đúng thứ tự script (giờ Ngọ ds05 · ống thăm ds06–08 · thẻ "TẠM HẾT" ds23 = cầu dao · quầy bà Hai ds13), khớp lời "giờ hẹn, gửi lại giãn cách, cầu dao, cách bán khi đường đứt"; dùng cùng thứ tự ở nhịp 3 và 6.
- **D8 (tên mã cast):** `thayPhuc`, `ongKinh`, `thoVa` là tên dự kiến, chưa kiểm trong `cast.js`; kiểm lúc dựng, đổi theo mã thật.
- **D6 (đỏ nhịp 11):** nhịp 11 mặt sau không có điểm đỏ tự nhiên; đề xuất ô tiêu đề "Khác với làng:" làm điểm đỏ. Hoặc bỏ đỏ nhịp này.
- **D7 (⚠ ký hiệu):** hiện ký hiệu ⚠ trên màn hình (như on-screen script) vẽ vector; fact-check ghi nhận là dấu nội bộ outline, cần chủ series duyệt có hiện hay không (không đổi chữ khác).

## Vấn đề script cần báo lại (không sửa script)

- Không phát hiện lỗi kỹ thuật cần quay về fact-check. **Không đổi VO/on-screen.**
- **Header script ghi "81 s … ≈ 90 s"**, cột thời gian kết ở 90 s; bản dựng ước ≈ 83 s (gồm outro). Số âm tiết v1.3 cần đo lại (đổi nhịp 13).
- **Nhịp 13 (visual cũ của script):** "nhìn lại sáu hình rồi toàn cảnh" dài hơn VO (≈ 2 s + nghỉ); storyboard rút còn ba ô rồi toàn cảnh chợ họp để khớp "Chợ vẫn mở". Thay đổi hình, không đổi lời.
- **Nhịp 9 nhóm đối chứng:** VO/hình bỏ (đơn giản hoá chấp nhận được, fact-check M3); publisher-prep ghi thêm vào caption/comment ghim.
- **Teaser Mùa 3:** không có (đúng chỉ đạo); `season-2.md` §6 vẫn mâu thuẫn outline hàng 60 về thời điểm chủ series quyết (ngoài tập này).
- **Phụ đề:** in toàn bộ VO nguyên văn (kể cả "chaos engineering", "steady state", "blast radius").

## Metadata đăng bài (nháp)
- Tiêu đề: Cố tình đóng cây cầu một khắc
- Mô tả: Cụ Bá tự cho đóng cây cầu sang xóm Chài, có báo trước cả năm xóm: một khắc, có người đứng sẵn, tụt quá mức đã định thì mở lại. Trong hệ thống, đây là chaos engineering: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật, không phải phá bừa. Bốn bước: chọn số đo bình thường (steady state), đặt giả thuyết nó giữ nguyên, gây sự cố giống thật (như đường mạng bị cắt), tìm chỗ giả thuyết sai. Giữ phạm vi ảnh hưởng (blast radius) nhỏ; nên có điều kiện dừng và đường lui (khuyến nghị thực hành, không phải một phần của định nghĩa). Thấy chỗ yếu thì sửa rồi thử lại; không thấy chỗ yếu thì thêm niềm tin. Cái giá: tốn công và rủi ro thật. Hệ thống thường đổi liên tục nên thử một lần chưa đủ; về sau nên tự động. Nguồn gốc còn so với nhóm đối chứng.
  Nguồn: Basiri et al., "Chaos Engineering", IEEE Software 33(3), 2016: https://doi.org/10.1109/MS.2016.60 (bản tác giả: https://arxiv.org/abs/1702.05843) · Owotogbe et al., "Chaos Engineering: A Multi-Vocal Literature Review", ACM Computing Surveys, 2025: https://doi.org/10.1145/3777375 · Principles of Chaos Engineering (hạng B, bổ trợ): https://principlesofchaos.org/ · AWS Well-Architected, REL12-BP04 (khuyến nghị của một nhà cung cấp): https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_failure_injection_resiliency.html
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- Hashtag: #DinhSinh #ChaosEngineering #DoTinCay #VanHanh #KienTrucHeThong #CongNgheThongTin

Mô tả và hashtag là nháp; `publisher-prep` làm `publish.md` đầy đủ (ít nhất một link hạng A trong caption khi bị giới hạn ký tự: ưu tiên S1 DOI; S6 nếu còn chỗ; AWS ghi rõ là hướng dẫn của một nhà cung cấp; không nêu tên công ty/sản phẩm trong video). Không chữ nào về mùa sau trong mô tả; "Hết mùa 2" chỉ là chữ trên hình khi chủ series đã duyệt. Người đăng do con người quyết, agent không publish.
