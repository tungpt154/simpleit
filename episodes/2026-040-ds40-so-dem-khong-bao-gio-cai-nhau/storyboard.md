# Storyboard — Tập 40

Mốc dưới đây lấy từ lời đọc Thanh Bình trong assets/audio/vo.vi/vo.json. Nhịp1/7 dùng xóm Chợ ở cả lời đọc và nhãn hình theo sửa của người dùng. Toàn bộ số là minh hoạ theo E1, không phải số liệu thực tế. Lời đọc giữ nguyên kịch bản đã qua gate.

| Nhịp | Bắt đầu–kết thúc (s) | Chữ chính | Minh hoạ và chuyển động |
|---|---|---|---|
| 1 | 0.00–4.38 | **3 + 5 = … 5?** | Hai cuốn sổ mở cạnh nhau trên chiếu: sổ xóm Chợ ghi "3", sổ xóm Gốm ghi "5". Một bàn tay cầm bút lông chép số lớn hơn sang, ô kết quả hiện "5"; ba bao gạo của xóm Chợ mờ đi. |
| 2 | 4.38–9.00 | Cartouche: **Năm xóm** · `Chợ · Gốm · Chè · Chài · Lụa` — **mỗi xóm một sổ đếm** · *(dòng nhỏ)* gạo nằm ở kho, các xóm nhận đơn | Từ trên cao: xóm Chợ và bốn xóm. Kho lương của chú Tào **nằm một chỗ** ở xóm Chợ, chồng bao gạo chỉ có ở đó; không có xe chở gạo đi trước về các xóm. Ở mỗi xóm, người bán **nhận đơn** của khách rồi ghi vào cuốn sổ đếm của làng mình; gạo được giao từ kho sau đó. |
| 3 | 9.00–14.02 | **Một con số chung:** lấy số lớn hơn → mất lượt bán · cộng → thư trùng đếm hai lần: `3 + 5 = 8` → `8 + 5 = 13` | Cam (đã lớn, khăn đỏ, túi vải chàm, đứng ở trạm thư) đưa lá thư chép sổ xóm Gốm tới; người ghi cộng vào ra 8. Một lá thư giống hệt tới thêm lần nữa (người đưa tin gửi lại, nhắc ds06), cộng tiếp ra 13; con số 13 đỏ lên. |
| 4 | 14.02–20.32 | **Mỗi xóm một cột** · chỉ ghi cột mình · gộp: số lớn hơn **từng cột** · tổng = cộng các cột | Nối teaser ds39: cụ Bá (khăn xếp, râu bạc) cầm cuốn sổ đã kẻ dọc nhiều cột, cạnh chồng sổ có giấy "cần người xem". Cụ đưa sổ cho ông Lành (kính, bút lông); ông Lành ghi tên năm xóm lên đầu năm cột: Chợ · Gốm · Chè · Chài · Lụa. Hai bản sổ đặt cạnh nhau, ở từng cột chép số lớn hơn sang; dòng tổng cuối trang cộng năm cột. |
| 5 | 20.32–23.82 | Cột Gốm: `5` (cũ) · `9` (mới) → giữ `9` | Cận cảnh cột xóm Gốm ở hai bản: một bản ghi 5, bản kia ghi 9. Chỉ người xóm Gốm cầm bút ở cột này; mũi tên chỉ vào số 9 được giữ lại. |
| 6 | 23.82–28.52 | Trừ thẳng: `5 − 2 = 3` · gộp với bản cũ `5` → **5** ✗ · thêm **cột trừ**: `5 − 2 = 3` ✓ | Khách trả lại hai bao ở xóm Gốm; người ghi sửa 5 thành 3, nhưng khi gộp với bản cũ ghi 5 thì số 5 thắng. Ông Lành kẻ thêm một dãy cột "trả lại" bên cạnh; tổng = cột bán − cột trả lại. |
| 7 | 28.52–34.26 | **Kho: 10 bao** · đã bán 8 · xóm Chợ nhận đơn 2 · Chè nhận đơn 2 → gộp: **12 > 10** | Chia đôi khung: người bán ở xóm Chợ và bà Thơm (nón lá, gùi chè) cùng nhìn sổ mình thấy "còn 2", cùng **nhận đơn** hai bao và ghi vào cột mình. Rồi hai bản sổ gộp lại, dòng tổng ra 12. Cuối nhịp: người giao hàng của hai xóm cùng đứng trước kho lương của chú Tào, trong kho chỉ còn 2 bao; con số 12 đỏ lên. |
| 8 | 34.26–39.68 | **CRDT** · Conflict-free Replicated Data Type · mỗi `replica` nhận ghi **không cần phối hợp** | Tờ giấy lật sang mặt sau: năm ô `replica` mực chàm, mỗi ô kèm biểu tượng một cuốn sổ. Mỗi ô tự nhận một mũi tên "ghi" từ ngoài vào, giữa các ô không có mũi tên hỏi nhau. |
| 9 | 39.68–48.30 | `merge` *(kiểu gộp trạng thái · state-based)* · giao hoán: A⊔B = B⊔A · kết hợp: gộp nhóm nào trước cũng được · luỹ đẳng: A⊔A = A · nhận đủ → **cùng kết quả** · chưa đủ → **tạm lệch** · *(dòng nhỏ)* `strong eventual consistency` | Ô đỏ "merge" ở giữa là điểm nhấn đỏ duy nhất. Các mũi tên gửi bản qua lại giữa các ô theo đủ thứ tự, có mũi tên lặp hai lần. Trong lúc mũi tên còn đang bay, năm ô hiện năm số khác nhau; ô nào nhận đủ thì đổi dần về cùng một số. Cạnh chữ "luỹ đẳng" có biểu tượng hai lá thư giống hệt (thư trùng). |
| 10 | 48.30–53.48 | `G-Counter` = mỗi replica một ô, chỉ tăng · `PN-Counter` = ô tăng + ô giảm, giá trị = tổng tăng − tổng giảm | Một vector năm ô hiện cạnh biểu tượng sổ năm cột; rồi vector thứ hai "giảm" hiện bên dưới, cạnh biểu tượng dãy cột "trả lại". |
| 11 | 53.48–60.58 | `n replicas → n ô` (PN-Counter: `2n`) · **bản sao càng nhiều, bộ đếm càng dài** · **không phải kiểu dữ liệu nào, luật nào cũng tự gộp được** | Vector dài ra khi số ô replica tăng (không ghi con số thật). Bên cạnh, vài kiểu dữ liệu khác hiện thành biểu tượng, trong đó một biểu tượng có dấu hỏi. |
| 12 | 60.58–66.88 | `invariant`: tổng đã bán ≤ kho · **bộ đếm này** không tự giữ được → cần `coordination` · ví dụ: chia trước phần được bán (`escrow`) · *(dòng nhỏ)* hết phần thì lại phải hỏi nhau | Hai ô replica cùng cộng 2 khi thấy "còn 2", gộp ra 12, vạch giới hạn "10" bị vượt. Rồi số 10 được chia thành năm phần nhỏ đặt vào năm ô; một ô dùng hết phần thì phát mũi tên hỏi sang ô bên cạnh. |
| 13 | 66.88–71.58 | **Khác với làng:** cột = **máy giữ bản sao**, không phải xóm hay người bán | Mặt trước (làng): sổ năm cột, đầu mỗi cột là tên một xóm. Mặt sau (máy): mỗi cột nối với một ô `replica`; một xóm có nhiều người bán thì cả nhóm người ấy cùng ghi vào **một** ô replica của máy mình, không mỗi người một cột. |
| 14 | 71.58–76.78 | Cartouche đỏ son: *"Ai ghi phần nấy thì gộp lại không ai cãi ai."* | Quay về mặt trước: ông Lành gộp hai bản sổ năm cột, người ghi của năm xóm đứng quanh, không ai phải phân xử; cụ Bá vuốt râu; con ấn đỏ ở góc tranh. |
| 15 | 76.78–81.38 | **Tập sau:** Sổ chỉ ghi thêm, không tẩy | Chị Lái (đòn gánh, khăn mỏ quạ xanh) chỉ vào cuốn sổ nợ của mình. Trang sổ chỉ có một ô số dư, chỗ cũ tẩy xoá nhoè; ông Lành gãi đầu. |
| 16 | 81.38–84.20 | Làng hư cấu · Giọng đọc TTS | Con ấn, Làng hư cấu, Giọng đọc TTS. Outro nguyên văn. |

## Chỉ đạo dựng
Nhịp4: hai hàng lần lượt [3,0,0,0,0] và [0,5,0,0,0], nhận trạng thái rồi cùng [3,5,0,0,0], tổng8. Nhịp9 từ tạm lệch3/5 đến cùng8. Nhịp12 nửa đầu nhận đơn vượt kho, nửa sau tách quyền kho10 thành năm phần2, không giữ hình8+2 sau khi đã chia quyền. Nhịp14 giữ câu chốt thêm3.2s trước teaser, không thay giọng hay lời. Âm thanh mõ đúng nhịp8; nhạc hạ dưới VO. Hình bước8fps, camera24fps. Chữ phụ chi tiết chia vào lời đọc và caption để giữ cỡ44px. Hình không cắt bbox riêng. Cần QA độc lập bản cuối.

## Metadata đăng bài (nháp)
Tiêu đề: Sổ đếm không bao giờ cãi nhau | Chuyện làng Đình Sinh #40.
Mô tả: Mỗi bản sao giữ phần mình, gộp theo từng ô; nhận đủ cập nhật thì cùng kết quả. Luật giới hạn kho vẫn cần phối hợp.
Hashtag: #chuyenlangdinhsinh #crdt #systemdesign #laptrinh #congnghe.
Nguồn, disclaimer hư cấu/TTS và bản caption từng nền tảng: publish.md.

Lời đọc cuối: 84.18s, hình thêm đuôi0.5s = 84.68s. Nhịp7 thu lại seed3 để rõ cụm cùng bán hai/gộp lại. Nhịp10 từ điển riêng giữ G-Counter và tách P N Counter, phụ đề giữ nguyên PN-Counter. Cả hai cần nghe xác nhận; ASR không thay thế nghe.

Sửa theo người dùng: nhịp1/7 hình và VO dùng xóm Chợ; thời lượng mới VO83.70s, hình84.20s. Thay thế mốc thời lượng cũ ở ghi chú phía trên.
