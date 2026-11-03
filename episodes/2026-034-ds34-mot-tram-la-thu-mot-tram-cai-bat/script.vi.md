# Script (vi) — Một trăm lá thư cho một trăm cái bát

- **ID:** 2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 34/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 34)
- **Phiên bản:** v3 (2026-11-03, concept xóm)
- **Số âm tiết (VO):** lệnh bible §6 (locale mặc định) cho v3.1 ra **313** (chạy lại 2026-11-03 sau khi đổi "ba giờ"; header cũ ghi 314 cho v3; v2: 320; trần ≤ 330). Chưa gồm outro. Bấm giờ bằng Thanh Bình ở QA.
- **Ý chính:** Khi đường xa mà thư nhẹ, cái tốn là số lượt đi về chứ không phải số chữ. Gộp nhiều câu hỏi vào một lần gửi (batching) thì bớt chuyến, đổi lại có thể phải chờ gom, gói có giới hạn, và phải biết món nào lỗi.

## Phương án hook
1. (Hình) Bến đò; bên này bà Hai ngồi cạnh một chồng thư cao ngất, bên kia sông là xóm Gốm; con đò chỉ chở một lá thư. VO: "Một trăm cái bát… một trăm chuyến đò."
2. "Bà Hai chỉ muốn hỏi giá. Lái đò chèo đến tối."
3. "Viết thư mất một chốc. Chờ thư về mất cả ngày."

**Chọn:** #1. Tắt tiếng vẫn hiểu được nhờ hình (một chồng thư, con đò chở một lá). Nhịp 5 cho thấy đúng một trăm chuyến; nhịp 7–9 gọi tên chuyện ấy (round trip, chatty I/O). #2 cũng được nội dung chứng minh (nhịp 5) nhưng cần thêm lời mới rõ. Ở #3, vế "chờ thư về mất cả ngày" chỉ đúng trong truyện (ASSUMPTION), làm hook thì dễ bị hiểu thành một con số độ trễ, nên không chọn.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một trăm cái bát… một trăm chuyến đò. | **Một trăm cái bát — một trăm chuyến đò** | Bến đò tranh Đông Hồ: bà Hai (khăn đen) ngồi cạnh chồng thư cao ngất; bên kia sông là xóm Gốm, khói lò; con đò nhỏ chở đúng **một** lá thư. | ASSUMPTION |
| 2 | 3–9s | Làng giờ có năm xóm. Hỏi gì xóm Gốm, phải gửi thư qua đò, chờ thư về. | Cartouche: **Làng Đình Sinh · 5 xóm** · `Đình Sinh ⇄ (đò) ⇄ xóm Gốm` | Bản đồ làng thu nhỏ, xóm Gốm bên kia sông; mũi tên đi sang rồi quay về qua bến đò. **Tráp thư** có khoá chung (nhắc ds33) chỉ vẽ **một lần** ở đầu cảnh, không lặp lại theo từng lá. | ASSUMPTION |
| 3 | 9–13s | Hỏi một món: một chuyến. Viết thư thì nhanh, ngồi đò mới lâu. | **1 món — 1 chuyến** | Bà Hai viết vội một lá; cảnh chuyển sang lái đò chèo chậm qua sông rộng, mặt trời nhích đi một quãng. | ASSUMPTION |
| 4 | 13–17s | Mười món: mười chuyến. Lá này về, lá kia mới đi. | **10 món — 10 chuyến** · *lá này về, lá kia mới đi* | Con đò đi rồi về liên tục, mỗi chuyến một lá; lái đò lau mồ hôi; vạch đếm chuyến khắc trên cột bến. | ASSUMPTION |
| 5 | 17–24s | Rồi bà Hai đặt một trăm cái bát, mỗi kiểu một lá thư hỏi giá. Một trăm chuyến. Tối rồi, chưa đủ giá. | **100 kiểu bát — 100 lá thư — 100 chuyến** | Một trăm cái bát men khác nhau xếp hàng; vạch đếm kín cột bến; trời chuyển tối, đèn lồng thắp; bà Hai cầm tờ giá mới điền được vài dòng. | ASSUMPTION |
| 6 | 24–37s | Cam bảo: "Gộp lại." Một lá ghi cả danh sách, xóm Gốm điền giá từng dòng: một chuyến đi về. Cái giá: phải chờ ghi đủ mới gửi; lá có hạn; dòng hỏi nhầm thì có quầy trả cả lá, có quầy ghi rõ dòng nào thiếu. | **Một lá — cả danh sách — một chuyến** · *cái giá: chờ gom · lá có hạn · dòng lỗi: trả cả lá **hoặc** ghi rõ dòng nào* | Cam (khăn đỏ, đã lớn, trưởng trạm thư) cầm một tờ dài kẻ dòng. Con đò chở **một** lá dày sang sông. Bên kia, hai quầy gốm: quầy thứ nhất gấp lá trả lại, để trống; quầy thứ hai điền giá từng dòng, khoanh đỏ một dòng "không có". | ASSUMPTION |
| 7 | 37–40s | *(tiếng mõ)* Trong hệ thống, mỗi chuyến đò đi về là một **round trip**. | **ROUND TRIP** · một lượt đi về (khứ hồi) | Tờ giấy lật sang mặt sau, giấy dó soi ngược: ô "Client" (biểu tượng bà Hai) và ô "Server" (biểu tượng quầy gốm), mũi tên đi rồi về (biểu tượng con đò). | FACT [S2][S1] |
| 8 | 40–48s | Mỗi lần hỏi rồi chờ tốn ít nhất một lượt đi về. Đường càng xa càng lâu. Với câu hỏi nhỏ, thời gian đi về chiếm phần đáng kể. | `request → response` = ≥ 1 round trip · đường xa → mỗi lượt lâu hơn | Mũi tên kéo dài khi hai ô xa nhau; lá thư nhỏ xíu so với độ dài mũi tên. **Không** có con số ms/giây nào trên màn hình. | FACT [S1][S2][S4] (bổ trợ [S3], hạng B) |
| 9 | 48–55s | Hỏi từng món, chờ xong mới hỏi tiếp: thời gian cộng dồn theo số món. Gọi là **chatty I/O**. Một dạng: vấn đề **N+1**. | `chatty I/O` · `N+1` · *ví dụ Rails: 1 + 10 = 11 lần hỏi → gộp còn 2* | Chuỗi mũi tên đi về nối đuôi nhau (biểu tượng vạch đếm ở cột bến). Góc khung: 1 ô "10 cuốn sách" + 10 mũi tên nhỏ "tác giả?" → gộp còn 2 mũi tên. | FACT [S7][S8] |
| 10 | 55–58s | Cách làng làm là **batching**: ít lần gửi hơn, mỗi lần to hơn. | `batching` · ít lần gửi, mỗi lần to hơn · *cái giá: có thể phải chờ gom · gói có giới hạn* | Nhiều lá nhỏ gom vào một phong bì to (biểu tượng tờ danh sách của Cam), một mũi tên đi về. Đồng hồ cát nhỏ cạnh lá đầu tiên (có thể phải chờ gom); thước đo cỡ gói có vạch đỏ "giới hạn". | FACT [S7] (on-screen cái giá: [S14][S12][S13]) |
| 11 | 58–64s | Một món lỗi thì tuỳ nơi: có nơi trả cả lô hoặc không gì; có nơi trả từng món, nói rõ món nào lỗi. | `partial failure` · **cả lô / không gì** — hoặc — **từng món + chỉ rõ món nào lỗi** | Hai nhánh, mỗi nhánh có biểu tượng một quầy gốm của nhịp 6: nhánh trái, cả lô gạch chéo hoặc tích cả lô; nhánh phải, từng dòng ✓/✗, dòng ✗ có số thứ tự (điểm nhấn đỏ). | FACT [S10][S9][S12][S16][S17] |
| 12 | 64–68s | Danh sách quá dài thì chia trang, kèm mốc để hỏi trang sau: **pagination**. | `pagination` · `page token` | Lá trả lời tách thành tờ 1, tờ 2…; cuối mỗi tờ có một ô "mốc" (chuỗi mờ); tờ cuối ô mốc để trống. | FACT [S11] |
| 13 | 68–77s | Khác với làng ở chỗ: máy không cần chờ lá này về mới gửi lá kia; gửi nhiều lá cùng lúc được, nhưng mở quá nhiều đường thì nơi nhận tốn sức. | **Khác với làng:** không cần chờ từng lá · gửi song song được · nhiều đường quá → tốn sức nơi nhận | Bên trái: một con đò đơn lẻ của làng, lá này về lá kia mới đi (hình đã quen từ nhịp 4). Bên phải: nhiều mũi tên đi về chồng lên nhau theo thời gian giữa Client và Server; khi số đường tăng quá mức, ô Server đổ mồ hôi (điểm nhấn đỏ). **Không** có vòng bắt tay hay trao chìa. | FACT [S6] (§9.3.2, §9.4) |
| 14 | 77–81s | Thư nhẹ mà đường xa, thì cái đắt là số chuyến, không phải số chữ. | Cartouche đỏ son: *"Thư nhẹ mà đường xa, thì cái đắt là số chuyến, không phải số chữ."* | Quay về mặt trước tờ tranh: một con đò thong thả chở một lá dày qua sông; bà Hai cầm tờ giá điền đủ; dấu đỏ góc tranh. | OPINION (câu kết của series; quy tắc kinh nghiệm cho yêu cầu nhỏ, có nguồn [S3][S4][S7]) |
| 15 | 81–85s | Nhưng rồi… gộp rồi vẫn xa: xóm Chè đi về ba giờ, chỉ để xem mẫu hàng. | **Tập sau:** Xóm Chè chờ ba giờ | Bà Thơm (nón lá, giỏ chè đeo hông) trên đồi xa nhất; con đường quanh co, bóng nắng dịch qua ba vạch mốc (ba giờ); trong tay một cuốn danh mục mẫu hàng. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Outro (không phải dòng của bảng)
Sau nhịp 15, khi hiện `disclaimer_fiction` + `disclaimer_tts`, giọng kể đọc nguyên văn câu trong `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!". `scripts/tts/render.py` tự thêm nhịp này (`kind: "outro"`, ds≥05). Câu này cố ý không đặt thành một dòng của bảng, vì đặt vào bảng thì bị đọc hai lần. Không gắn nhãn FACT/OPINION (bible §5).

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `round trip`, `request → response`, `chatty I/O`, `N+1`, `batching`, `partial failure`, `pagination`, `page token`. Con số duy nhất trên màn hình là ví dụ Rails `1 + 10 = 11 → 2` [S8], tức số lần truy vấn, không phải số độ trễ. Không có con số độ trễ nào. Các số trong `research/code/output.txt` là mô phỏng (ASSUMPTION) và không lên màn hình.

## Takeaway (1 câu)
Khi đường xa mà mỗi câu hỏi đều nhỏ, hãy giảm số lượt đi về bằng cách gộp câu hỏi (batching). Cái giá là có thể phải chờ gom, gói có giới hạn, và phải biết nơi nhận xử lý lỗi theo cả lô hay theo từng món.

## Ghi chú cho fact-checker
- **Truyện làng (nhịp 1–6, 15) là hư cấu.** "5 xóm", "100 kiểu bát", "10 chuyến" là minh hoạ. "Viết thư thì nhanh, ngồi đò mới lâu" (nhịp 3) chỉ là chuyện trong truyện. Phần Engineering nói RTT chiếm "phần đáng kể" chứ không nói "phần lớn" (nhịp 8), theo [S4] "a significant portion".
- **Nhịp 7:** RFC 2681 [S2] định nghĩa round-trip delay; [S1] chỉ cho mô hình request/response, nên S2 đứng trước (fact-check #6).
- **Nhịp 8:** "ít nhất một lượt đi về" là suy luận trực tiếp từ mô hình request/response [S1]. "Đường càng xa càng lâu" dựa trên [S2], bổ trợ bằng [S3] (hạng B).
- **Nhịp 9:** dùng tên `chatty I/O`, là tên có trong [S7] (fact-check #11). Lúc viết v2, `research/sources.md` chưa có nguồn A nào dùng cụm "chatty API". Nếu researcher bổ sung nguồn đó thì có thể đổi lại. Điều kiện "chờ xong mới hỏi tiếp" giới hạn ý "cộng dồn" vào trường hợp tuần tự; nhịp 13 nói phần còn lại. "N+1 là một dạng" theo [S7]. Ví dụ 11 → 2 theo [S8] (`includes`).
- **Nhịp 10 (v2):** VO chỉ giữ "ít lần gửi hơn, mỗi lần to hơn" [S7]. Cái giá đã nói bằng lời ở nhịp 6 (truyện) và nằm trên màn hình nhịp 10. "**Có thể** phải chờ gom" viết theo [S14] ("wait for up to the given delay"; khi đã có sẵn cả danh sách thì không phải chờ). "Gói có giới hạn": [S12] (10 tin / 1 MiB), [S13] (100 món / 16 MB), không hiện con số. Script không nói batch luôn nhanh hơn hay luôn chậm hơn.
- **Nhịp 11 (⚠34: batch không phải lúc nào cũng thành công từng phần):** nói "tuỳ nơi". Nguyên khối: [S10] (AIP-231 batch get), [S9] (batch create đồng bộ). Từng món, chỉ rõ món nào: [S9] (`failed_requests` theo index), [S12] (SQS). **Không dùng DynamoDB [S13]** cho cảnh quầy "ghi rõ dòng nào thiếu": BatchGetItem bỏ qua im lặng món không tồn tại, và `UnprocessedKeys` là phần chưa đọc chứ không phải món hỏi nhầm (fact-check F7). S13 chỉ dùng cho "gói có giới hạn". **Còn chờ:** researcher bổ sung một nguồn A cho lô **đọc** báo từng món, theo đề xuất là Firestore REST `documents.batchGet` (`found` / `missing`). Khi có ID nguồn thì gắn vào nhịp 11 và nhịp 6. VO không cần đổi.
- **Nhịp 12:** "mốc" là page token, chuỗi mờ do server cấp; tờ cuối có mốc trống [S11]. Không dùng chữ "dấu".
- **Nhịp 13 ("Khác với làng", v2, theo fact-check F2):** làng chỉ có một con đò và đã dựng sẵn cảnh "lá này về, lá kia mới đi" (nhịp 4). Máy thì có thể gửi nhiều yêu cầu mà không chờ từng câu trả lời: [S6] §9.3.2 (pipelining, "send multiple requests without waiting for each response") và nhiều kết nối đồng thời. Nhưng client nên giới hạn số kết nối, vì mỗi kết nối tốn tài nguyên server: [S6] §9.4 ("ought to limit the number of simultaneous open connections"; "each connection consumes server resources"). Dùng chữ "tốn sức", không dùng "quá tải", để khớp với nguồn. Nhịp này cũng giới hạn ý "100 câu = 100 lần chờ" vào trường hợp tuần tự.
  - Nhịp 13 bản v1 (chuyến đầu đắt hơn vì bắt tay) đã bỏ, vì nó mâu thuẫn và lặp ds33. **Script v2 không còn dẫn [S5] ở đâu, và không dẫn RFC 8446 ở bất kỳ chỗ nào.** ⚠34 (bắt tay tính theo kết nối, không theo từng lá) vẫn đạt nhờ visual nhịp 2 (tráp thư có khoá chung chỉ vẽ một lần), và ds33 đã dạy ý này. Researcher đang đổi S5 sang RFC 9846 trong `sources.md` (fact-check F3); script không phụ thuộc vào S5.
- **Nhịp 14 (câu kết, ⚠34):** câu có điều kiện "Thư nhẹ mà đường xa", gắn nhãn OPINION. Với gói rất lớn thì kích thước lại quan trọng ([S7] "don't make your I/O requests too large").
- **Nhân vật:** bà Hai (theo outline hàng 33/34), Cam (vai mùa 2, khăn đỏ), bà Thơm ở teaser.
- **Teaser:** khớp "Mầm tập sau" hàng 34 và tên tập 35. "Ba giờ" là ASSUMPTION (season-2 §3).
- **Không có `[UNVERIFIED]`.** Một việc còn mở là nguồn cho lô đọc báo từng món ở nhịp 11 (xem trên). VO đã có nguồn S9/S12 hỗ trợ ở mức khái quát.

## Lịch sử sửa
- **v3.1 (2026-11-03, quyết định chủ series)**: teaser nhịp 15 VO "xóm Chè đi về ba ngày" → "xóm Chè đi về ba giờ"; visual "ba chặng mặt trời mọc–lặn" → bóng nắng dịch qua ba vạch mốc (khớp hook ds35). On-screen "Tập sau: Xóm Chè chờ ba giờ" giữ nguyên. Ghi chú đổi theo. Cần thu lại VO + fact-check lại.
- **v3 (2026-11-03)**: đổi concept xóm (season-2 §1). VO nhịp 2: "Vùng Đình Sinh, năm ấy có năm làng. Hỏi gì xóm Gốm…" → "Làng giờ có năm xóm. Hỏi gì xóm Gốm…"; cartouche "Vùng Đình Sinh · 5 làng" → "Làng Đình Sinh · 5 xóm"; hình bà Thơm "gùi chè" → "giỏ chè đeo hông" (cast.md). Không đổi nội dung kỹ thuật. Cần thu lại VO + fact-check lại.
- **v2 (2026-11-01)** — theo `fact-check.md` (v1: failed, 3 major, 6 minor):
  - **F1 / #22 (major, độ dài):** lệnh bible §6 trên v1 ra 347. Áp nguyên văn ba chỗ cắt fact-checker đã thử: nhịp 6 viết lại phần "Cái giá" (59 → 49 từ); nhịp 10 bỏ câu "Đổi lại: món đầu phải chờ gom, gói có giới hạn." (cái giá giữ trên màn hình); nhịp 13 dùng phương án dự phòng. Fact-checker đo bản có ba chỗ cắt này ra 320. Header ghi kết quả lệnh thay cho "~327 đếm tay"; phải chạy lại lệnh trên v2 khi re-check. Timeline rút từ 90s xuống 85s.
  - **F2 / #18 (major):** nhịp 13 đổi sang "máy không cần chờ lá này về mới gửi lá kia; gửi nhiều lá cùng lúc được, nhưng mở quá nhiều đường thì nơi nhận tốn sức." [S6] §9.3.2, §9.4. Sửa on-screen; visual bỏ vòng bắt tay/trao chìa, thay bằng nhiều mũi tên đi về chồng nhau bên cạnh con đò đơn lẻ.
  - **F3 / #23 (major):** bỏ mọi chỗ dẫn [S5]/RFC 8446 trong script (nhãn nhịp 13 và ghi chú). Researcher đổi S5 sang RFC 9846 trong `sources.md`.
  - **#19 (minor):** không còn áp dụng, vì nhịp 13 cũ đã bỏ.
  - **#3 (minor):** visual nhịp 2: "hòm thư" → "tráp thư" (season-2 §5).
  - **#11 (minor):** `chatty API` → `chatty I/O` (VO, on-screen, lý do chọn hook). Đến lúc viết v2, `sources.md` chưa có nguồn A dùng cụm "chatty API".
  - **#15 (minor):** câu VO "món đầu phải chờ gom" đã bỏ; on-screen nhịp 10 viết "có thể phải chờ gom".
  - **F7 / #24 (minor):** ghi chú nhịp 11 bỏ ý "DynamoDB khớp cảnh ghi rõ dòng nào thiếu"; nhãn nhịp 11 bỏ [S13]; researcher đã bổ sung S16 (Firestore `documents.batchGet`, lô **đọc** trả `found`/`missing` từng món) và S17 (Azure REST best practices: "Specify whether a batch is atomic or can partially succeed"); nhãn nhịp 11 thêm [S16][S17]. S5 nay là RFC 9846.
  - **#6 (minor):** nhãn nhịp 7 → `FACT [S2][S1]`.
- **v1 (2026-11-01)** — bản đầu, theo brief, research (S1–S15) và outline-s2 hàng 33–35.
