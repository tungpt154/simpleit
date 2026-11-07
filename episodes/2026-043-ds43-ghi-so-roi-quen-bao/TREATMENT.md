# TREATMENT — Ghi sổ rồi, quên báo (ds43)

## ID & Context
- **ID:** 2026-043-ds43-ghi-so-roi-quen-bao
- **Series:** Chuyện làng Đình Sinh, mùa 2, tập 43/60
- **Style:** Đông Hồ Folk Woodblock (tranh khắc gỗ Đông Hồ, 1080×1920, 24fps)
- **Duration:** 82.1s (VO) + 3s (outro) = ~85s total
- **Voice:** VieNeu-TTS v3 Turbo, Thanh Bình (fixed for series)
- **VO source:** `assets/audio/vo.vi/vo.json` (14 beats + outro, timings provided)

## Three Candidate Structures

1. **Diachronic ascent** (default): Làng yên tĩnh → nhiều việc hỗn loạn → giải pháp từng bước → lật sang Engineering → câu kết + teaser. Phù hợp nhất: hook vào chaos, rồi xây dựng cách fix từng nhịp. Bên Engineering lật tờ tranh (native move của Đông Hồ), sơ đồ rõ ràng, transaction khung đỏ highlight.

2. **Before/After dual frame**: Một nửa màn hình "làng (không atomic)", nửa kia "database (atomic)" ở B12. Nhưng layout 2 cột sẽ ít chiều sâu, khiến B1–B11 bị cắt ngắn. Bỏ.

3. **Spiral return**: Mở với chú Tào gác bút (B1) → truyện phức tạp (B3–B4) → giải pháp (B5–B7) → lật sang kỹ thuật (B8–B11) → quay lại chú Tào ghi thong thả (B13). Echo tốt nhưng timeline bị chặt; kết hợp với #1 để cho đủ thời gian.

**Chọn:** Diachronic ascent + spiral echo (B13 quay lại). Mở B1 hook Chú Tào gác bút, mỏi mệt. B2–B4 hỗn loạn giữ ngắn (3 beat, 12s) để tập trung logic. B5–B7 giải pháp (3 beat, 14s). B8 tiếng mõ tín hiệu → lật tranh (native move). B9–B11 Engineering sơ đồ động (sáo, trống nền). B12 khác với làng (chia đôi, giây phút). B13 câu kết + con ấn đỏ. B14 teaser (các sổ chồng chất). Outro fade white + disclaimer.

## Logline & Arc

**Logline:** Chú Tào phải ghi sổ và báo tin đến đầu mối, nhưng hai việc ở hai nơi riêng—hỏng giữa chừng là lệch theo cả hai chiều. Transactional outbox ghi tin cần gửi vào bảng outbox trong cùng một transaction với dữ liệu.

**Arc:**
- **Setup (B1–B2):** Kho lương, chú Tào ghi sổ, đầu mối nhận tin. Mọi chuyện đang chạy bình thường.
- **Turn / Complication (B3–B4):** Việc dông, hỏng giữa chừng: sổ đổi mà tin chưa đi, hoặc tin đi rồi mà sổ bị hỏng. Hai chiều lệch.
- **Attempt / Plan (B5–B7):** Cụ Bá đặt lệ mới—dòng "cần báo" ghi vào cùng sổ kho, chốt cùng dòng chính. Người đưa hộ đọc và gạch. Mất thời gian nhưng an toàn hơn.
- **Lật sang Engineering (B8):** Tiếng mõ dồn dập. Tờ tranh lật sang mặt sau. Sơ đồ nước lạnh: service có hai mũi tên riêng tới database và broker.
- **Deep Dive (B9–B11):** Dual-write problem, transactional outbox (mệnh giá tiền tệ: transaction khung đỏ), message relay vòng lặp, at-least-once idempotent consumer. Hình động chảy từng bước.
- **The Paradox (B12):** Khác với làng—database tự lo, atomic, còn làng phải nhớ bỏ qua dòng viết dở. Chia đôi (village vs. database).
- **Resolution (B13):** Câu kết in trên cartouche đỏ. Con ấn đỏ dấu. Quay lại mặt trước tranh: chú Tào ghi thong thả, người đưa hộ gạch, xóm nhận tin.
- **Teaser (B14):** Nhưng rồi…xóm mới xin vào sổ chung, thêm cuốn là chép lại. (Mầm của ds44: sharding.)

## Benchmark

**Learn:**
- **Opening:** Gỡ rối từ hình ảnh cụ thể, không lý thuyết trước. Hook chú Tào gác bút gây tò mò ngay trong 3 giây.
- **Escalation:** Nhịp tăng từng bước, không bột phát. B3 "việc dông" là điểm cao tối đa, rồi B5 bắt đầu giải pháp.
- **Rhythm & pacing:** Làng (B1–B7, ~40s) dạo được từ từ để người xem cảm nhận ấm áp. Engineering (B8–B11, ~28s) nhanh hơn, sơ đồ động, nhạc trống thức tỉnh.
- **Native move:** B8 lật tờ tranh là cột mốc. Mặt sau giấy dó trơn, mặt trước mờ xuyên qua, sơ đồ nét đen xanh mặn mà, chỉ một điểm nhấn đỏ.
- **Color logic:** Đông Hồ: đen, đỏ (mái nhà, sash, má), vàng (nền khí vui), xanh (mái, nước, quần áo), trắng là giấy. Engineering: đen, xanh (sơ đồ chính), **đỏ duy nhất** cho transaction khung (B9) — giữ sắc để chỉ điểm quan trọng.

**Don't learn:**
- Không copy bất kỳ bức tranh Đông Hồ nổi tiếng (bố cục, nhân vật cụ thể).
- Không sao chép các nhân vật từ demo style (ukiyoe).
- Không dùng font hay melodies từ tài liệu tham khảo khác.

## Shot List

| # | Framing | Angle | Camera Move | Duration | Why |
|---|---|---|---|---|---|
| B1 | Medium shot, full sheet | Straight on, eye level | None (static) | 3s | Chú Tào bó cụm bút, sổ mở dòng "xuất…". Người gọi mờ ở hậu cảnh. Lá tin nằm bàn. Khít vào frame, rõ chi tiết. |
| B1–B2 | Transition: pull back | High angle | Slow pull-back | 0.5s | Từ chú Tào → toàn cảnh làng 5 xóm. Kiểu như quay giấy treo ra xem toàn bộ. |
| B2 | Wide, từ trên cao | Overhead / bird's eye | None | 6.5s | Đình Sinh 5 xóm, chú Tào ghi, Cam (đầu mối) cầm lá tin, chép vào hòm thư. Mũi tên gạch động từ từ. Biểu tượng sổ, hòm thư. |
| B3 (left) | Medium, chia đôi | Side-by-side, straight | None | 6s | Bên trái "việc thưa": tốc độ nhịp nhàng, chú ghi, một lá tin, rõ ràng. |
| B3 (right) | Medium, chia đôi | Side-by-side, straight | Fast flickers (chaos) | 6s | Bên phải "việc đông": người gọi dồn dập, chú gác bút bị kéo, lá tin nằm lại, sổ từ từ nhòa. Tốc độ tăng, màu xám chuyển động. |
| B4 | Full sheet | Straight on | None | 6s | Lá tin đi trước, chú quay về ghi thì dòng hỏng, bỏ trang. Xóm Lụa: xe không tìm thấy dòng sổ. |
| B5 | Medium shot | Straight on | None (slight zoom to highlight) | 7s | Cụ Bá vuốt râu. Trang sổ: dòng chính + dòng "cần báo" trong khung viền đậm, chữ "đã chốt" ở góc. Khung dưới còn hở, mờ (chưa chốt). |
| B6 | Medium | Straight on | Slow track left-right | 4s | Người đưa hộ lật sổ (từng trang, animation step-at-8fps). Chép đưa Cam. Gạch dòng. Chú Tào vẫn ghi, yên bình. |
| B7 | Full sheet split | Straight on | Slight parallax (người đưa vòng) | 7s | Người đưa vòng tới các xóm (muộn hơn). Lá tin trùng ở hòm xóm Chè. Sổ nhận ghi số hiệu, gác lá thứ hai ra. |
| B8 trans | Full sheet → flip | 3D rotate (printed flip) | Slow cartwheel / fold | 1.5s | Tiếng mõ dồn dập. Tờ tranh lật từ từ. Mặt trước mờ xuyên qua. |
| B8 (eng) | Full sheet, mặt sau | Straight on | None | 6.5s | Mặt sau: giấy dó trơn, sơ đồ nét đen + xanh. Ô "service" tới 2 ô (database + message broker) bằng 2 mũi tên. Hai dòng minh hoạ lệch, dấu chéo đỏ. |
| B9 | Medium zoom | Straight on | Slight zoom in on database | 7.5s | Ô "database" zoom in: hai bảng "orders" + "outbox" trong khung transaction (viền đỏ, điểm nhấn). Commit animation: khung sáng lên. |
| B10 | Medium | Straight on | Mũi tên chảy (animation loop) | 5s | Message relay xuất hiện giữa database + broker. Mũi tên: đọc (xanh sáng), gửi (xanh sáng), gạch (nét bút). Loop 2–3 vòng. |
| B11 | Full sheet, 2 cột | Straight on | Animation: relay tối / sáng, mũi tên lặp | 9s | Relay crash (fade to gray). Bật lại, gửi lặp. Bên nhận: sổ nhỏ ID đã xử lý, lá thứ hai bị gác (bỏ qua). |
| B12 | ½–½ split | Straight on | None | 8s | Bên trái (Làng): trang sổ, dòng viết dở, mực ướt. Người xóm lắc đầu (bỏ qua). Bên phải (Database): 2 trạng thái transaction (đủ / trống), chuyển đổi. Không trạng thái giữa. |
| B13 | Medium, full sheet (mặt trước) | Straight on | Slow pan từ chú tới xóm | 4s | Chú Tào ghi từ từ, người đưa hộ gạch, xóm xa sáng lên (hoạt động). Con ấn đỏ xuất hiện góc tranh. Cartouche đỏ trên: câu kết. |
| B14 | Medium-wide | Straight on | Slight pullback | 4s | Ông Thủ Bạ nhà, các hộ mới xếp hàng. Năm cuốn sổ + cuốn thứ sáu (mới). Trang bị bóc ra chép. |
| Outro | Fade to white/cream | — | Fade | 3s | Disclaimer + outro VO. Text trắng soft trên nền kem. |

## Beat Sheet (second by second)

| Beat | Start (s) | Duration | VO | Visual | Audio | On-screen |
|---|---|---|---|---|---|---|
| B1: Hook | 0.0 | 3.12 | "Chú Tào ghi sổ xong… mà bốn xóm xa không ai hay." | Chú Tào gác bút gục, sổ kho dòng "xuất…" mở, lá tin nằm bàn, người gọi mờ, xóm xa silhouette yên ắng. | Sáo trúc nhẹ, tiếng gà gáy xa, giấy sờn. | **Ghi sổ xong · bốn xóm xa không hay** (Noto Serif, nhỏ, 2 dòng, left-top cartouche). |
| B2: Làng hôm ấy | 3.42 | 4.32 | "Làng giờ có năm xóm. Kho xuất gạo, chú Tào ghi sổ, rồi đưa tin cho đầu mối." | Pull back → toàn cảnh từ trên: Đình Sinh 5 xóm, chú Tào ở kho ghi, Cam (khăn đỏ, lớn) tại trạm thư liên xóm (ở cổng xóm Chợ), chép lá tin vào hòm thư xóm. Mũi tên gạch động từ kho → trạm → hòm. | Đàn bầu bắt đầu, tiếng chợ, hơi hơi murmur (hơn hơi). | **Làng Đình Sinh · năm xóm** (center-top cartouche, Alfa Slab One xanh đỏ) + hai hộp: `1. ghi sổ kho` → `2. đưa tin` (Noto Serif, nhỏ, black). |
| B3: Sổ đã đổi | 8.04 | 4.88 | "Việc thưa: không sao. Việc đông: chú ghi xong thì bị gọi đi. Sổ đã đổi, bốn xóm xa không hay." | Chia đôi: trái (việc thưa) tốc độ bình thường, chú ghi, lá tin, nhịp nhàng; phải (việc đông) người gọi dồn dập, chú gác bút bị kéo, lá tin nằm bàn, sổ nhòa (opacity down). Xóm Chè (xa, silhouette): người ta nhìn lá tin cũ. | Mõ nhẹ báo hỗn loạn, tiếng "Chú!" gọi, giấy sờn tăng tần, bút nhảy. | **Sổ đã đổi · tin chưa đi** (top-center, Noto Serif đỏ) + "Việc thưa" (left-small) / "Việc đông" (right-small). |
| B4: Đảo thứ tự | 13.22 | 5.2 | "Báo trước, ghi sau? Tin đi rồi, sổ ghi hỏng phải bỏ. Các xóm làm theo tin sổ không có." | Lá tin đi trước (từ từ rơi ở bàn kho). Chú quay về ghi, dòng bị nhoè, bỏ trang (gạch chéo = bỏ, không giữ). Xóm Lụa: xe chạy lại kho "không có dòng nào như thế". Sổ bỏ nát, tối. | Nhạc lo lắng, tiếng xe lạng lách, bỏ trang (vẻt). | **Đảo thứ tự cũng lệch:** tin đi · sổ không có (top-center, đỏ). |
| B5: Lệ mới | 18.72 | 6.0 | "Cụ Bá đặt lệ: dòng \"cần báo\" ghi vào sổ kho, chung một lần chốt với dòng chính. Chưa chốt thì như chưa có dòng nào." | Cụ Bá (râu bạc, khăn xếp) vuốt râu. Trang sổ: dòng chính "xuất mười bao" + dòng "cần báo · Kho-17" (2 dòng) trong khung viền đậm (xanh), chữ nhỏ "đã chốt" ở góc. Khung dưới còn hở, 2 dòng mờ (chưa chốt). Highlight từ từ sáng lên. | Nhạc dừng, rồi thoáng nhẹ (ý hay), tiếng bút cầy chốt. | **Lệ mới:** dòng "cần báo" ở **cùng cuốn sổ**, **cùng một lần chốt** · chưa chốt = chưa có dòng nào (center, Noto Serif đen + xanh). |
| B6: Người đưa hộ | 25.02 | 3.6 | "Một người khác đọc dòng \"cần báo\", đưa cho đầu mối, xong thì gạch." | Người đưa hộ trẻ (khăn trơn) lật sổ (step-frame 8fps), tìm "cần báo", chép bút (animation từng nét), đưa tới Cam. Quay lại, gạch một nét bút qua dòng (= đã báo, khác gạch chéo). Chú Tào vẫn ghi tiếp, yên tĩnh. | Nhạc nhẹ đều đặn, lật sổ, chép bút, gạch nét (sắc). | **Người đưa hộ:** đọc → đưa → gạch (center, Noto Serif đen). Ba hộp icon + mũi tên. |
| B7: Giá của nó | 28.92 | 6.48 | "Giá: tin chậm một nhịp. Có hôm đưa xong, chưa kịp gạch thì bị gọi; lần sau đưa lại. Các xóm phải nhận ra tin trùng." | Người đưa vòng: Chợ → Gốm → Chè → Chài → Lụa (mũi tên lên đồi, muộn hơn). Hôm nào: vừa gạch xong thì bị gọi đi (fade mờ), quay lại dòng chưa gạch, đưa lần 2. Hòm xóm Chè: 2 lá "Kho-17" (cùng số hiệu). Sổ nhận (ds07): ghi số hiệu, gác lá thứ 2 (bỏ qua). | Nhạc lo lắng tuyến tính, tiếng bước, tiếng gạch nét, vó ngựa / xe. | **Giá:** tin tới chậm hơn · có thể tới **hai lần** → nhận ra nhờ **số hiệu** (center, đỏ). Dòng nhắc ds07 nếu có chỗ. |
| B8: Tiếng mõ + lật | 35.7 | 6.56 | "*(tiếng mõ dồn dập)* Trong hệ thống, ghi dữ liệu và gửi tin là hai việc ở hai nơi. Hỏng giữa chừng là lệch, theo cả hai chiều. Gọi là dual-write." | **Tiếng mõ 2–3 nhịp** (cách VO). Tờ tranh **lật từ từ** (rotate ~ fold, ~1.5s). Mặt sau: giấy dó trơn (ấm, no flecks), mặt trước **mờ xuyên qua** (~20% opacity, mirrored). Sơ đồ nét đen + xanh: ô "service" → 2 ô riêng (database + message broker). Hai dòng minh hoạ lệch, **dấu chéo đỏ** trên mũi tên hỏng. Tiêu đề **"DUAL-WRITE PROBLEM"** (Alfa Slab One, đỏ, to). | **Mõ 2–3 nhịp dồn dập** (symbolic, cách VO). Rồi trống nhẹ (Engineering section begin). | Tiêu đề: **DUAL-WRITE PROBLEM** (top, đỏ, Alfa Slab One). Dòng minh hoạ: `database` + `message broker` · ① ghi xong, chưa gửi → **mất tin** · ② gửi rồi, ghi hỏng → **tin không có trong dữ liệu** (Noto Serif monospace, đen + xanh). |
| B9: Transactional Outbox | 42.56 | 7.44 | "Lệ ấy gọi là transactional outbox. Tin cần gửi ghi vào bảng outbox, trong cùng một transaction với dữ liệu: có cả hai, hoặc không gì." | Ô "database" **mở rộng**: 2 bảng "orders" (chính) + "outbox" (phụ). Cả hai **nằm trong khung viền đỏ dậy** gọi là "transaction" (điểm nhấn đỏ duy nhất). Khung chưa commit: mờ (~50% opacity). **Commit**: khung sáng lên, dữ liệu rõ, lock icon ở trung tâm. Tiêu đề: **"TRANSACTIONAL OUTBOX"** (Alfa Slab One, xanh, to). Dòng nhỏ: "không cần `2PC`" (Noto Serif nhỏ, xanh). | Nhạc mạnh, tĩnh tại, tiếng cam chịu / cam kết (symbolic). | Tiêu đề: **TRANSACTIONAL OUTBOX** (xanh, to, center). Bảng: database · bảng `outbox` · cùng một `transaction`: có cả hai, hoặc không gì (Noto Serif monospace, đen + xanh). Dòng nhỏ: *(không cần `2PC` / distributed transaction)* (xanh nhạt, đen). |
| B10: Message relay | 50.3 | 4.88 | "Một tiến trình khác, message relay, đọc bảng, gửi tin, rồi đánh dấu hoặc xoá dòng đã gửi." | Ô "message relay" (biểu tượng người đưa hộ mini) **xuất hiện giữa** database ↔ broker. Mũi tên **đọc** từ database (xanh sáng). Mũi tên **gửi** tới broker (xanh sáng). Rồi mũi tên **gạch** trở về database, gạch dòng outbox. Loop lặp 2–3 vòng (animation chảy từ từ). | Nhạc tiếp tục mạnh, loop rhythm (xoáy vòng). | Tiêu đề: **Message relay** (Noto Serif, xanh, center). Text: `message relay` · đọc `outbox` → gửi `broker` → **đánh dấu** (hoặc **xoá**) (Noto Serif monospace, đen, nhỏ). |
| B11: At-least-once + Idempotent | 55.48 | 9.36 | "Cái giá: tin chậm hơn. Relay hỏng sau khi gửi, trước khi đánh dấu, thì gửi lại: at-least-once, có thể trùng. Bên nhận phải idempotent: nhận trùng cũng không hại." | Relay gửi "Kho-17" (mũi tên sáng). Ô relay **fade to gray** (xảy ra lỗi, crash). **Bật lại**: sáng (recovery). Mũi tên gửi **lặp** "Kho-17" lần 2. Ở bên nhận: sổ nhỏ "ID đã xử ly": item 1 có dấu ✓; item 2 **bị gác ra** (silhouette nhạt hoặc trong box khác, label "đã có" / "bỏ qua"). | Nhạc từ từ lo lắng (relay crash) → phục hồi (recovery). Tiếng crash (symbolic), tiếng restart. | Tiêu đề: **Giá:** tin tới chậm hơn · `at-least-once` = không mất, có thể trùng (Noto Serif, đỏ-xanh). Phần nhận: `idempotent consumer` · ghi **ID tin đã xử lý**, gặp lại thì **bỏ qua** (Noto Serif monospace, đen + xanh). Hay: **Sổ nhận: ID lá thư đã xử lý**. |
| B12: Khác với làng | 65.14 | 6.8 | "Khác với làng ở chỗ: dòng viết dở vẫn nằm trên trang, cả làng phải nhớ bỏ qua. Database thì tự lo: lưu cả hai, hoặc không dòng nào." | **Chia đôi màn hình**: **Bên trái (Làng - không atomic)**: trang sổ xóm, một dòng **viết dở** (mực còn ướt, chữ lơ lửng), ghi "viết dở"; dân làng khuôn mặt bối rối, lắc đầu (bỏ qua). **Bên phải (Database - atomic)**: khung "transaction" trên sơ đồ, **hai trạng thái rõ ràng**: ① **đủ cả 2 dòng** (database lock, xanh), hoặc ② **trống** (rollback, xám/bạc). Không trạng thái giữa (half-written). Chuyển đổi animation. | Nhạc từ từ nghiêm túc (kỹ thuật). Tiếng sổ xóm lật (bên trái), tiếng database lock (bên phải, symbolic). | **Tiêu đề:** **Khác với làng ở chỗ:** transaction là **một khối** (Noto Serif, đỏ, center). Dòng: hỏng trước commit → không bước nào có hiệu lực (Noto Serif monospace, xanh, nhỏ). Cartouche bên trái: "dòng viết dở → cả làng bỏ qua" (Noto Serif, nhỏ). Bên phải: "database → atomic" hay "tự lo" (Noto Serif, nhỏ). |
| B13: Câu kết | 72.24 | 2.88 | "Hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ." | Quay lại mặt trước tranh (full sheet). Chú Tào **ghi từ từ** (từng nét bút, bình tĩnh). Người đưa hộ **gạch từ từ** (từng nét gạch). Bốn xóm **sáng lên** (highlight, hoạt động bình thường, silhouette vẫy tay). **Con ấn đỏ vuông** (không có chữ) **xuất hiện ở góc dưới-phải** (stamp animation: scale từ từ). | Nhạc kết (resolution), tiếng mõ nhẹ, tiếng lắc nội lực (settle). | Cartouche **đỏ son** (trắng chữ trên đỏ hoặc viền đỏ): *"Hai việc phải đi cùng nhau thì đừng để chúng ở hai cuốn sổ."* (Noto Serif, center, mid-screen hoặc lower-center, nằm trong safe zone). |
| B14: Teaser | 75.42 | 3.76 | "Nhưng rồi… hộ mới xin vào sổ chung, thêm một cuốn là chép lại gần hết." | Ông Thủ Bạ (kính, bút lông) ở nhà (sân đình hay nhà ông). Các hộ mới **xếp hàng dài**. Năm cuốn sổ chia hộ (nhắc ds15) **+ cuốn thứ sáu** (mới). Hàng loạt **trang bị bóc ra** từ 5 cuốn, **chép sang cuốn mới** (animation lặp: bóc → chép → bóc). Ông Thủ Bạ nhìn việc chép **tiếp tục lặp lại** (cảm giác vòng lặp, không phải giải pháp). | Nhạc chuyển sang mơ hồ (teaser), tiếng chép bút lặp lại (loop). | Cartouche **xanh** (khác B13 đỏ): **Tập sau:** Thêm một cuốn sổ, chép lại cả kho (Noto Serif, xanh, center). |
| Outro | 79.78 | 2.32 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Fade to **white / cream** (giấy điệp). Text overlay **trắng soft** trên nền kem. Disclaimer + outro line xuất hiện từ từ (fade in). | Nhạc nền từ từ tắt dần. VO outro (Thanh Bình). | Outro line: "Follow kênh và ấn thích để không bỏ lỡ video mới!" (Noto Serif, to, center, trắng trên cream). + Disclaimer: "Làng hư cấu" (fiction) (Noto Serif nhỏ, center-bottom). + "Lời đọc dùng TTS" (Noto Serif nhỏ, center-bottom). |

## Cue Map & Music Grid

| Section | Start (s) | Bar Grid | Tempo | Key Instrumentation | Cut / Action | Music State |
|---|---|---|---|---|---|---|
| B1–B2 Hook + Setup | 0.0–7.4 | 4 bars / 8s | ~120 BPM | Sáo trúc (breathy), đàn bầu (long tones), mõ light | B1 cut: chú gác bút; B1.5: lá tin nằm | Intro: sáo mở slow, đàn bầu hình thành khung |
| B2 Làng | 3.42–7.74 | 2 bars / 4.32s | ~120 BPM | Đàn bầu pulse, đàn tranh pluck (vài nốt) | Cut: cam nhận tin; mũi tên động | Ostinato gentle, pluck light reply |
| B3 Hỗn loạn (Việc đông) | 8.04–12.92 | 3 bars / 4.88s | ~140 BPM (accelerate) | Sáo trill, mõ nhẹ (báo hỗn loạn), đàn tranh fast | Left (normal): step; Right (chaos): tăng tốc, fade opacity | Music cơn bão nhẹ: sáo fast trill, mõ ping nhịp. |
| B4 Đảo thứ tự lệch | 13.22–18.42 | 3 bars / 5.2s | ~140 BPM | Sáo high pitch (lo lắng), mõ, đàn tranh (ngẫu nhiên) | Lá tin rơi; chú quay về; xe chạy | Music: lo lắng, chưa giải quyết. |
| B5 Lệ mới (Giải pháp) | 18.72–24.72 | 4 bars / 6s | ~110 BPM (slow) | Sáo smooth (ý hay), đàn tranh (resolved melody), chiêng small | Highlight khung transaction; "đã chốt" xuất | Giải pháp: sáo smooth đổi thành melody xanh dương; short chiêng gong strike. |
| B6 Người đưa hộ | 25.02–28.62 | 2 bars / 3.6s | ~120 BPM | Đàn tranh (constant pluck), sáo light | Lật sổ, gạch nét | Steady pulse, trust-building. |
| B7 Giá của nó | 28.92–35.4 | 4 bars / 6.48s | ~130 BPM (slight speed-up) | Sáo (breathy, slow descent), đàn tranh (high), mõ occasional | Người đưa vòng; tin tới muộn; đưa lần 2 | Music: lo lắng tuyến tính, chord xanh steady. Trống frame drum soft. |
| B8 Lật & Engineering | 35.7–42.26 | 4 bars / 6.56s | ~140 BPM | Sáo trill (mợ), trống frame drum (thức tỉnh), mõ signal x3 | B8 cut: lật tranh; sơ đồ sáng lên | Mõ signal early (cách VO). Rồi trống + sáo hard trill. Music rõ trích (wakes up). |
| B9 Transaction | 42.56–50.0 | 4 bars / 7.44s | ~120 BPM | Trống steady pulse, sáo smooth descending, chiêng small (on commit) | Database mở, commit animation | Trống đều đặn (safety), chiêng strike on commit (ký niệm). |
| B10 Message Relay | 50.3–55.18 | 3 bars / 4.88s | ~130 BPM | Trống loop (xoáy vòng), sáo (fast pluck-like articulation), chiêng | Loop animation: mũi tên chảy | Trống loop rhythm, sáo rhythmic chatter. |
| B11 At-least-once Idempotent | 55.48–64.84 | 5 bars / 9.36s | ~120 BPM | Trống pulse, sáo (trill lo lắng) → smooth (recovery), chiêng | Relay crash (fade gray); bật lại; mũi tên lặp | Trill lo lắng (crash), rồi smooth recovery. Balanced. |
| B12 Khác với làng | 65.14–71.94 | 4 bars / 6.8s | ~110 BPM (slow, contemplative) | Sáo smooth, trống soft, đàn tranh (two voices: left village, right database) | Split-screen animate; transaction states flip | Dual melody (left = tentative, right = certain). Xanh/đen mood. |
| B13 Câu kết | 72.24–75.12 | 2 bars / 2.88s | ~120 BPM | Sáo (resolution), trống soft (settle), mõ light + chiêng (seal) | Chú ghi, người gạch, xóm sáng; con ấn | Mõ light, settlement. Chiêng seal (ấn mark). |
| B14 Teaser | 75.42–79.18 | 3 bars / 3.76s | ~110 BPM (slow, uncertain) | Sáo (mơ hồ), đàn tranh (loop uncertain), mõ occasional | Hộ xếp hàng; sổ chồng chất; chép lặp | Teaser ambiguous: loop repeat, không rõ ràng. |
| Outro | 79.78–82.1 | 2 bars / 2.32s | ~100 BPM (wind-down) | Sáo dissolve, chiêng fade, tiếng chợ fade | Fade to cream | Music dissolve slowly. VO outro (Thanh Bình). |

## Sound Design Table

| Section | Ambience | Foley | Music | Level (Music) |
|---|---|---|---|---|
| B1 Hook | Gà gáy xa xa, gió nhẹ | Bút cầy gục, giấy sờn, chân ghế kệ | Sáo trúc intro | −6 dB |
| B2 Làng | Chợ xa (murmur, chuông), gió | Chân người bước nhẹ, lá tin xào | Đàn bầu ostinato | −4 dB |
| B3 Việc đông | Chợ động (tiếng người nhiều, chuông, gà gáy) | Tiếng "Chú!" gọi, bút nhảy, giấy xào nhanh | Sáo trill, mõ ping | −2 dB (forward) |
| B4 Lệch | Chợ lên-xuống, gió | Xe / ngựa chạy, lá tin rơi, sổ bỏ lục | Sáo high anxiety, mõ, chiêng trầm | −3 dB |
| B5 Lệ mới | Yên tĩnh, có chút gió mềm | Bút chấm (marking "đã chốt"), bút cầy slow, sổ trở | Sáo smooth (ý hay), chiêng gong strike (ký niệm) | −5 dB |
| B6 Người đưa | Yên tĩnh, chợ background | Lật sổ (thấp, lằng lặng), chép bút, gạch nét (sắc) | Đàn tranh steady pluck | −6 dB |
| B7 Giá | Chợ, gió | Bước người đưa hộ, gạch nét, xe / vó ngựa (slow) | Sáo descent, đàn tranh (high uncertain), frame drum soft | −4 dB |
| B8 Lật | Silence (mõ signal dạo được) | Tiếng tranh lật (crease, soft), mõ signal x3 (cách VO) | Mõ 2–3 nhịp dồn dập (signal), rồi trống + sáo hard trill (wakes up) | +2 dB (Mõ signal forward) |
| B9 Transaction | Yên tĩnh (Engineering) | Sơ đồ nước lạnh (symbolic: database lock), bút cầy chốt | Trống steady pulse (security), chiêng strike on commit | −5 dB |
| B10 Message relay | Yên tĩnh | Mũi tên chảy (symbolic: water drip / slide), vòng lặp | Trống loop (xoáy), sáo rhythmic (clockwork) | −4 dB |
| B11 At-least-once | Yên tĩnh | Lỗi (symbolic: crash pop), bật lại (power-on beep), mũi tên lặp | Sáo trill (crash), rồi smooth recovery, chiêng | −3 dB |
| B12 Khác | Yên tĩnh | Lật sổ xóm (bên trái), database beep/lock (bên phải) | Sáo two-voice melody (left ≠ right), trống soft | −5 dB |
| B13 Câu kết | Yên tĩnh (trang trắng mờ) | Bút ghi từ từ, gạch nét, con ấn dấu (thump + peel) | Sáo resolution, trống settle, mõ light + chiêng seal | −6 dB |
| B14 Teaser | Yên tĩnh | Lật sổ lặp lại, chép bút lặp lại | Sáo mơ hồ (loop uncertain), đàn tranh loop | −6 dB |
| Outro | Chợ fade, gió dissolve | Disclaimer fade (nếu có) | Sáo dissolve, chiêng fade to silence | −8 dB (fade out) |

## Subtitle & Title Design

**Font:**
- **Tiêu đề chính (cột mốc, engineering terms):** Alfa Slab One, uppercase, ~60px @ 1080w, **đỏ** (khi cần nhấn) hoặc **xanh** (Engineering), viền đỏ nhạt nếu cần contrast.
- **Cartouche / on-screen text:** Noto Serif 600–700, ~40px @ 1080w, **đen** trên cream cartouche, hoặc **trắng** trên đỏ (câu kết B13).
- **Monospace / code (sơ đồ, biến số):** Noto Serif Mono, ~36px @ 1080w, **đen** + **xanh** (xanh cho tên biến).
- **Cartouche kiến dạo được:** Cream slip `#f4eed9` với viền đỏ (ngoài), xanh (trong).

**Subtitle strategy (để QA kiểm sau):**
- Mỗi nhịp (B1–B14) có một hoặc hai cartouche chính chứa "câu chính" của VO.
- Cartouche **nằm ở safe zone**: trên ~250px, dưới ~450px; trái ≥60px, phải ≤180px từ mép.
- **Burn-in timing:** mỗi cartouche hiện từ từ (fade in ~0.3s), giữ ≥ max(1.8s, VO của nhịp + 0.6s), rồi fade out từ từ (~0.3s).
- **Không chồng lên nhân vật chính** (chú Tào, Cam, ông Cổng, xóm mặt, sơ đồ trọng tâm).

## Cast & Characters

- **Cụ Bá:** râu bạc, khăn xếp; xuất hiện B5 (quyết định "lệ mới").
- **Chú Tào:** khăn nâu, áo ghi; xuất hiện B1–B7, B13 (ghi sổ, bị gọi, rồi thong thả).
- **Cam:** khăn đỏ lớn (từ ds42 có lớn lên), túi vải chàm; xuất hiện B2, B6, B7 (đầu mối, nhận tin, quay lại).
- **Người đưa hộ:** khăn trơn (không đỏ), áo sáng; xuất hiện B6–B7 (lật sổ, gạch, đi vòng).
- **Ông Lành (Thủ Bạ):** kính, bút lông; xuất hiện B14 (teaser, chứng kiến chép sổ).
- **Xóm:** silhouette trên đồi hoặc ở nhà; xuất hiện B1–B4, B7, B13–B14.

Tất cả lấy từ cast cố định (`brand/styles/dong-ho/demo/cast.js`, `cast-sheet-1.jpg`, `cast-sheet-2.jpg`).

## Animation Principles

- **Figures & nature:** step at **8 fps** (phim tranh Đông Hồ đặc tính).
- **Fast water / rain / chaos:** **12 fps**.
- **Camera:** moves on **24 fps** (on-ones) — stepped camera sẽ judder.
- **Animations (mũi tên, khung highlight, mõ signal):** smooth **24 fps** nếu động, hoặc **8 fps step** nếu cố tình retro.
- **Timing:** mỗi hành động chính giữ ~1s để đọc; peaks flash trong < 1s gây lo.

## Transitions

- **B1→B2:** Pull-back camera (zoom out từ chú Tào → toàn cảnh làng).
- **B2→B3:** Straight cut + opacity fade (việc thưa vs. việc đông chia đôi).
- **B3→B4:** Straight cut.
- **B4→B5:** Straight cut + highlight change (từ hỗn loạn → khung transaction sáng lên).
- **B5→B6:** Straight cut (người đưa hộ xuất hiện).
- **B6→B7:** Straight cut + animation (người đưa vòng theo mũi tên).
- **B7→B8:** **Lật tranh** (flip animation, mặt trước → mặt sau, ~1.5s, native move). Tiếng mõ dồn dập (cách VO).
- **B8→B9:** Cross-fade / cut (zoom in on database).
- **B9→B10:** Straight cut (message relay xuất hiện).
- **B10→B11:** Straight cut + crash animation (relay fade gray).
- **B11→B12:** Straight cut + split-screen wipe (chia đôi: trái/phải).
- **B12→B13:** Straight cut (quay lại mặt trước tranh).
- **B13→B14:** Straight cut + pull-back (lặp).
- **B14→Outro:** Fade to cream / white (dissolve).

## Visual Specifics

**Colors:** Đông Hồ palette = đen `#201d1b`, đỏ `#c53a28`, vàng `#e6b62b`, xanh `#2f7d6d`, trắng = giấy `#eee8d6`.
- Làng (B1–B7, B13): đầy đủ 5 màu, khí vui (đỏ vàng nhiều).
- Engineering (B8–B12): chính là đen + xanh, **đỏ chỉ cho 1 điểm nhấn** (transaction khung B9, hoặc dấu chéo B8) → giữ sắc.
- B13 cartouche câu kết: **đỏ son** (in lên, highlight kết thúc).

**Paper & Texture:**
- Mặt trước (B1–B7, B13): giấy điệp `#eee8d6` + flecks (shell, ~16.000 tiny flakes) + broom streaks + woodgrain.
- Mặt sau (B8–B12): giấy dó trơn (ấm hơn, no flecks, long visible fibers, ~40% multiply xuyên mặt trước).

**Sơ đồ (B8–B11):**
- Nét đen dày (6–8px @ 1080w), xanh teal.
- Ô "service", "database", "message broker", "message relay": hình khối đơn giản, viền lại, 60–120px cao.
- Mũi tên: straight, xanh sáng, 4–6px rộng, 5–6px arrowhead.
- **Dấu chéo đỏ** trên mũi tên hỏng (B8): 2 nét X, 8–10px dài, đỏ `#c53a28`.
- **Khung transaction** (B9): viền đỏ `#c53a28`, dày 8–10px, góc tròn 4px, bao bảng "orders" + "outbox". Khi commit: glow xanh nhạt (highlight).
- **Lock icon** (B9 commit): ô nhỏ với khoá, xanh, 40px.

## Render Specs

- **Size:** 1080×1920 (9:16 portrait).
- **FPS:** 24 fps (Lemo Opuscar / Đông Hồ style).
- **Codec:** H.264, AAC (MP4).
- **Loudness target:** −14 LUFS integrated, true peak ≤ −1 dBFS.
- **Duration:** ~85s (82.1s VO + 3s outro).
- **Output:** `exports/2026-043-ds43-ghi-so-roi-quen-bao.vi.mp4`.
- **Captions:** Burn-in (cartouche trên hình).
- **Disclaimer:** "Làng hư cấu" + "Lời đọc dùng TTS" (outro fade white).

---

**Notes for production:**
1. VO + outro: `assets/audio/vo.vi/vo.json` (14 beats + outro beat 15) + WAV files (`beat_01.wav`–`beat_15.wav`).
2. Storyboard: `storyboard.md` (chi tiết từng beat, safe zone, chữ chuẩn).
3. Mua nhạc / Foley từ library của Lemo Opuscar (nếu cần) hoặc dùng samples nội bộ.
4. QA kiểm: timing VO khớp, không lẫn text, safe zone, không chồng nhân vật, disclaimer đầy đủ.
