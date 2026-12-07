# Script (vi) — RAG là gì? Tra sách trước khi trả lời

- **ID:** 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi
- **Phiên bản:** v1.1 (2026-11-28: áp dụng nguyên văn các minor của fact-check ở nhịp 3, 5, 6, 8)
- **Số từ (VO):** 316 âm tiết (9 nhịp; số/từ tiếng Anh tính như đọc: "R A G" = 3, "2020" = 7, "2023" = 7, "chatbot" = 2) → **Ước lượng:** ≈ 70 s ở 270 âm tiết/phút (chưa gồm outro cố định ~3 s)
- **Ý chính:** RAG là truy xuất các đoạn tài liệu liên quan rồi đưa cùng câu hỏi vào mô hình, để câu trả lời dựa trên tài liệu đó thay vì chỉ dựa vào kiến thức đã học lúc huấn luyện.

## Phương án hook
1. "Giả sử bạn hỏi chatbot: công ty cho nghỉ phép mấy ngày? Nó chưa thấy tài liệu nội bộ, nên có thể đoán." (tình huống giả định, nội dung nhịp 3–6 chứng minh)
2. "Mô hình chưa từng đọc tài liệu công ty bạn. Làm sao nó trả lời đúng?" (nhịp 3–6 trả lời trực tiếp)
3. "RAG nghe cao siêu, nhưng ý chính chỉ là tra tài liệu trước rồi mới trả lời." (nhịp 2–4 chứng minh; ít cụ thể hơn)
**Chọn:** #1 — lý do: mở bằng tình huống cụ thể trong 3 giây đầu (luật "ví dụ > trừu tượng"), có nhãn "Giả sử" nên không bị hiểu thành case thật, và không hứa điều nội dung không làm.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–5s | Giả sử bạn hỏi chatbot: công ty cho nghỉ phép mấy ngày? Nó chưa thấy tài liệu nội bộ, nên có thể đoán. | `Ví dụ giả định` / tin nhắn: `Công ty cho nghỉ phép` / `mấy ngày?` | Khung ứng dụng chat chung chung (không tên sản phẩm), thấy trọn hai mép từ frame đầu. Nhãn "Ví dụ giả định" ở góc trên khung. Tin nhắn người dùng hiện ra, ô trả lời của bot hiện dấu "..." và một bong bóng mờ có dấu "?" (đang đoán). Mascot pixel đứng im cạnh ô nhập. | ASSUMPTION (kịch bản) + FACT [S2][S3] (mô hình không có dữ liệu riêng/tạo sau huấn luyện) |
| 2 | 5–9s | Có một cách xử lý là R A G: tra tài liệu trước, rồi mới trả lời. | `RAG: tra tài liệu trước` / `rồi mới trả lời` | Mascot pixel cầm kính lúp/xách giỏ chạy sang bên cạnh, tiêu đề hiện ở giữa. Trạng thái "đang tìm" (thanh xoay nhỏ) trong ô chat. Ẩn dụ "tra sách" chỉ là hình ảnh, không vẽ mô hình "đọc hiểu" như người. | FACT [S1][S2][S3] (định nghĩa); "tra sách" là ẩn dụ |
| 3 | 9–15s | RAG làm 3 bước. Bước 1: truy xuất đoạn liên quan tới câu hỏi. Vì thường không nhét vừa cả kho tài liệu vào prompt. | `1. Truy xuất đoạn liên quan` | Mascot vào "kho tài liệu": danh sách 4 tài liệu (nghỉ phép, VPN, mật khẩu, hỗ trợ) hiện dạng thẻ. Mascot chạy qua danh sách, một thẻ sáng lên. Một ngăn kéo quá nhỏ, không đựng hết cả danh sách (minh hoạ giới hạn prompt). | FACT [S2][S3] |
| 4 | 15–21s | Bước 2: ghép đoạn đó và câu hỏi vào prompt, tức đoạn chữ gửi cho mô hình. Bước 3: mô hình trả lời dựa trên đó. | `2. Ghép vào prompt` / `3. Mô hình trả lời` | Thẻ sáng bay vào hộp prompt (hộp soạn tin chung), nối với dòng câu hỏi. Rồi nút "gửi" chung bấm, trạng thái "đang trả lời" hiện. Hai dòng chữ hiện lần lượt, mỗi lần một chuyển động chính. | FACT [S2][S3] |
| 5 | 21–27s | Bản mô phỏng đơn giản này đếm từ trùng: đoạn nghỉ phép được 6 điểm, nên được chọn. Hệ thật có thể truy xuất bằng cách khác. | `Mô phỏng đơn giản,` / `không phải hệ RAG thật` / danh sách điểm (xem mục Code) | Danh sách tài liệu hiện điểm bên phải: 6 / 0 / 2 / 0; dòng "Nghi phep" được tô, các dòng khác mờ. Sau khi thông tin hiện trọn mới được phóng vừa phải. Ô prompt hiện đoạn prompt đã ghép (xem Code). | FACT [S1][S2][S3] + chạy thực `research/code/output.txt` |
| 6 | 27–34s | Giả sử mô hình trả lời theo đoạn đó: 12 ngày phép mỗi năm. Thêm tài liệu mới chỉ cần cập nhật kho tài liệu, mà không phải huấn luyện lại mô hình. | `Ví dụ giả định` / bong bóng trả lời: `12 ngày phép mỗi năm` | Bong bóng trả lời của bot hiện, dòng "nguồn: đoạn Nghỉ phép" chung chung. Sau đó một thẻ tài liệu mới thả vào danh sách, trọng số/mô hình không đổi (biểu tượng khối mô hình đứng yên). | ASSUMPTION (12 ngày là dữ liệu bịa cho demo); FACT [S2] (cập nhật kho, không huấn luyện lại) |
| 7 | 34–46s | Thuật ngữ RAG đến từ một bài báo năm 2020. Ý tưởng là kết hợp bộ nhớ mô hình đã học sẵn với bộ nhớ ngoài tra cứu được. Ngày nay, RAG thường hiểu rộng hơn: đưa đoạn tìm được vào prompt của mô hình có sẵn. | `Lewis et al., NeurIPS 2020` | Cửa sổ ứng dụng chuyển sang trạng thái "danh sách tài liệu tham khảo": một thẻ giấy ghi tiêu đề bài báo. Hai hộp "đã học sẵn" và "tra cứu ngoài" nối nhau, rồi thu nhỏ về hộp prompt. | FACT [S1][S2][S3] |
| 8 | 46–60s | Nhưng RAG giúp giảm bịa chứ không triệt tiêu được. Một nghiên cứu năm 2023 thấy, với sáu mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án, hoặc gặp thông tin sai. Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng. | `Giảm bịa, không triệt tiêu` / `Truy xuất sai →` / `dễ trả lời sai` | Mascot mang nhầm thẻ (VPN) vào hộp prompt; bong bóng bot trả lời trôi chảy nhưng sai, dấu ✗. Cảnh báo nhẹ, không phóng đại. | FACT [S1][S4] (giảm bịa, còn yếu); OPINION (câu "Theo mình...", diễn giải từ S4 + toy) |
| 9 | 60–67s | Tóm lại, R A G là đưa tài liệu liên quan vào prompt trước khi mô hình trả lời. Phần truy xuất làm thế nào, mình sẽ nói ở các tập sau. | `RAG: tra tài liệu trước` / `rồi mới trả lời` | Về cảnh ứng dụng chat gọn: mascot ngồi cạnh ô chat, bong bóng "1 → 2 → 3" mờ dần. Giữ căn giữa x=540 để nối sang outro cố định (không viết outro). | FACT [S2][S3] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

## Code trên màn hình
Lấy nguyên văn từ output của `research/code/rag_toy.py` (đã chạy, `research/code/output.txt`). Trình bày: ngắt dòng ≤ 27 ký tự và rút gọn nhãn tài liệu cho vừa khung; nội dung từ ngữ không đổi. Không thêm code mới.

Danh sách điểm (nhịp 5):
```text
6 | Nghi phep
0 | VPN
2 | Mat khau
0 | Ho tro
```

Prompt đã ghép (nhịp 5, ngắt dòng cho vừa):
```text
Chi tra loi dua tren tai
lieu sau. Neu khong co,
noi khong biet.
Tai lieu:
- Nghi phep: nhan vien
  duoc nghi 12 ngay phep
  moi nam.
Cau hoi: Moi nam duoc nghi
  bao nhieu ngay phep?
```
Ghi chú: các dòng có nhãn tài liệu không dấu vì code toy tách từ bằng regex; đây chỉ là dữ liệu giả định. Hiển thị `Ví dụ giả định` và `Mô phỏng đơn giản, không phải hệ RAG thật`. Dòng "Cau hoi: Moi nam duoc nghi" dài 26 ký tự, đạt giới hạn.

## Takeaway (1 câu)
RAG là tra tài liệu liên quan trước, ghép vào prompt rồi mới để mô hình trả lời; nó giảm bịa chứ không triệt tiêu.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá:
  - "Có một cách xử lý là RAG" (nhịp 2) dựa trên S2/S3 cho vai trò RAG; không so sánh với fine-tuning, không nói "tốt hơn".
  - Nhịp 3 "thường không nhét vừa cả kho tài liệu vào prompt" lấy từ S3 (không nêu con số context).
  - Nhịp 6 "không cần huấn luyện lại" đã thu hẹp thành "thêm tài liệu mới chỉ cần cập nhật kho" (suy ra từ S2). Đã tránh nói tuyệt đối "RAG không cần huấn luyện lại".
  - Nhịp 7: "bộ nhớ đã học sẵn" = bộ nhớ tham số; "bộ nhớ ngoài tra cứu được" = bộ nhớ phi tham số (S1). Câu "ngày nay thường hiểu rộng hơn" là sắc thái trong notes; paper gốc fine-tune cả hệ, video không nói mọi hệ hiện nay làm đúng như paper. "Lewis et al., NeurIPS 2020": trang arXiv ghi accepted NeurIPS 2020 (S1).
  - Nhịp 8: S4 nói RAG nhằm giảm hallucination; "giảm bịa, không triệt tiêu" là tóm tắt. "Một nghiên cứu thấy các mô hình dùng RAG vẫn yếu khi tài liệu không có đáp án, hoặc gặp thông tin sai" ≈ negative rejection + counterfactual trong S4. Không nêu số mô hình/phần trăm. Chưa mở bản AAAI, cần xác nhận.
  - Câu "Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng" là OPINION (diễn giải), không có nguồn trực tiếp.
  - Không dùng "hết bịa" ở đâu trên hình hay VO; trên hình là "Giảm bịa, không triệt tiêu".
  - Nhịp 9: "ở các tập sau" giữ nguyên vì backlog có AI-07, AI-08, AI-14 đến AI-17 về retrieval.
  - Ví dụ nghỉ phép, 12 ngày, tài liệu nội bộ đều giả định, gắn nhãn "Ví dụ giả định" trên hình và "Giả sử" trong VO (nhịp 1, 6).
  - Ứng dụng chat trong video là minh hoạ chung chung, không tên sản phẩm; mọi nút/chế độ chỉ là biểu tượng chung (gửi, đang tìm, danh sách tài liệu).
- Chỗ chưa chắc:
  - Cách đọc TTS "R A G", "prompt", "chatbot" chưa nghe thử (`pronunciation.tsv`, status `ear?`).
  - Nhịp 5 "Hệ thật có thể truy xuất bằng cách khác": dựa notes (từ khoá, vector hoặc kết hợp; S1 dùng chỉ mục vector); không nhắc embedding/vector DB trong VO.
  - "Giảm bịa" ở mức nguồn: S1 chỉ nói "factual hơn baseline" trong thí nghiệm của paper; video nói chung "giảm bịa" kèm giới hạn.
  - Tên đầy đủ "Retrieval-Augmented Generation" không được đọc/hiện trong video (hạn chế độ dài).
