# Fact-check — 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập; tự mở lại S1–S4, tự chạy code)
- **Ngày:** 2026-11-28
- **Kết quả:** passed (0 blocker, 0 major, 5 minor)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Giả sử bạn hỏi chatbot: công ty cho nghỉ phép mấy ngày? Nó chưa thấy tài liệu nội bộ, nên có thể đoán." | VO nhịp 1 | ASSUMPTION + FACT | S2 ("agnostic to any data created after the model was trained"), S3 | verified (nhãn "Giả sử" + chip "Ví dụ giả định" đủ) | — | Giữ |
| 2 | "Có một cách xử lý là R A G: tra tài liệu trước, rồi mới trả lời." | VO nhịp 2 | FACT | S1, S2, S3 | verified; "tra sách/tài liệu" là ẩn dụ, không nói mô hình "đọc hiểu" | — | Giữ |
| 3 | "RAG làm 3 bước. Bước 1: truy xuất đoạn liên quan… Vì không thể nhét cả kho tài liệu vào prompt." | VO nhịp 3 | FACT | S3 ("generally cannot just fit it all into the context window"), S2 ("small enough to fit into the maximum sequence length") | partially: nguồn nói "thường không", script nói tuyệt đối "không thể" | minor | "Vì thường không nhét vừa cả kho tài liệu vào prompt." |
| 4 | "Bước 2: ghép đoạn đó và câu hỏi vào prompt… Bước 3: mô hình trả lời dựa trên đó." | VO nhịp 4 | FACT | S2 ("original user prompt is then appended with relevant context"), S3 | verified. Chia "3 bước" là cách trình bày; S3 gồm Retrieve + Generate, S2 gồm 3 pha tương đương, không mâu thuẫn | — | Giữ |
| 5 | "đoạn nghỉ phép được 6 điểm, nên được chọn" + điểm 6/0/2/0 | VO + on-screen nhịp 5 | FACT (code) | code | verified: tự chạy `python3 -I`, output trùng `output.txt` từng byte; 6/0/2/0 đúng | — | Giữ |
| 6 | "Hệ thật có thể truy xuất bằng cách khác." | VO nhịp 5 | FACT | S2 (embedding + so khớp vector), S3 (similarity search) | verified; không cần nguồn riêng, mềm ("có thể"), chip "không phải hệ RAG thật" có. Nên ghi thêm S3 vào nhãn | minor | Nhãn nhịp 5: `FACT [S1][S2][S3]` |
| 7 | Prompt trên màn hình | on-screen nhịp 5 | code | code | verified: nội dung trùng `build_prompt`; chỉ ngắt dòng/rút gọn, từ ngữ giữ nguyên | — | Giữ |
| 8 | "Giả sử mô hình trả lời theo đoạn đó: 12 ngày phép mỗi năm." | VO + on-screen nhịp 6 | ASSUMPTION | — | verified: "Giả sử" + chip "Ví dụ giả định"; 12 ngày chỉ là dữ liệu bịa trong toy | — | Giữ |
| 9 | "Thêm tài liệu mới chỉ cần cập nhật kho tài liệu, không cần huấn luyện lại mô hình." | VO nhịp 6 | FACT | S2 ("update knowledge libraries and their relevant embeddings asynchronously"; mô hình nền chỉ nhận prompt đã bổ sung) | partially: S2 không viết nguyên văn "không huấn luyện lại"; đây là suy ra hợp lý, đúng cho mô hình có sẵn + kho ngoài; không tuyệt đối hoá | minor | Chấp nhận thu hẹp. Có thể đổi "…không cần huấn luyện lại mô hình" thành "…mà không phải huấn luyện lại mô hình" cho thành mô tả cách làm, không phải luật. Nhãn nhịp 6 ghi rõ "suy ra từ S2" |
| 10 | "Thuật ngữ RAG đến từ một bài báo năm 2020." | VO nhịp 7 | FACT | S1 | verified: arXiv 2005.11401 nộp 2020-05-22, abstract đặt tên "retrieval-augmented generation (RAG)" | — | Giữ |
| 11 | "Ý tưởng là kết hợp bộ nhớ mô hình đã học sẵn với bộ nhớ ngoài tra cứu được." | VO nhịp 7 | FACT | S1 ("combine pre-trained parametric and non-parametric memory") | verified (diễn đạt lại parametric/non-parametric) | — | Giữ |
| 12 | "Ngày nay, RAG thường hiểu rộng hơn: đưa đoạn tìm được vào prompt của mô hình có sẵn." | VO nhịp 7 | FACT (mô tả cách dùng) | S2 ("pass the augmented prompt to a text generation model of your choosing"), S3 (retrieve rồi đưa vào prompt) | verified, có nguồn: hai tài liệu hiện hành đều mô tả đúng cách dùng này; paper gốc thì fine-tune cả hệ, script không nói ngược. "Thường" là mức vừa phải, không cần thêm số | — | Nhãn nhịp 7 đã gồm S2/S3, giữ |
| 13 | `Lewis et al., NeurIPS 2020` | on-screen nhịp 7 | FACT | S1 | verified: trang arXiv ghi "Accepted at NeurIPS 2020"; trang proceedings.neurips.cc ghi "Advances in Neural Information Processing Systems 33 (NeurIPS 2020)", cùng tiêu đề | — | Giữ |
| 14 | "Nhưng RAG giảm bịa, không triệt tiêu." / on-screen `Giảm bịa, không hết bịa` | VO + on-screen nhịp 8 | FACT | S4 ("promising approach for mitigating the hallucination"), S1 ("more specific, diverse and factual" so với baseline, trong thí nghiệm của paper) | partially: nguồn nói "hứa hẹn giảm" / tốt hơn baseline trong thí nghiệm, chưa phải "giảm bịa" chắc chắn cho mọi hệ. Vế "không triệt tiêu" được S4 hỗ trợ. Cụm "hết bịa" chỉ xuất hiện ở dạng phủ định, không phải khẳng định, nên không vi phạm | minor | VO: "Nhưng RAG giúp giảm bịa chứ không triệt tiêu được." (giữ ngữ khí vừa). On-screen giữ phủ định nhưng ưu tiên `Giảm bịa, không triệt tiêu` nếu muốn tránh chữ "hết bịa" hoàn toàn |
| 15 | "Một nghiên cứu thấy các mô hình dùng RAG vẫn yếu khi tài liệu không có đáp án, hoặc gặp thông tin sai." | VO nhịp 8 | FACT | S4 | verified về nội dung: abstract "still struggle significantly in terms of negative rejection, information integration, and dealing with false information"; "negative rejection" = từ chối khi tài liệu không chứa đáp án. Đã mở trang arXiv, Comments ghi "Accepted to AAAI 2024". Tác giả Chen, Lin, Han, Sun. 6 LLM "representative" thử trên bộ RGB (Anh + Trung). Chưa mở PDF AAAI/DBLP/trang AAAI, vì vậy mức xác nhận AAAI là qua tác giả ghi trên arXiv (chấp nhận được vì script không in tên hội nghị trong VO/on-screen cho S4). Vấn đề dated: nghiên cứu năm 2023 trên 6 mô hình; "các mô hình dùng RAG" nghe như mọi mô hình hiện nay | minor | "Một nghiên cứu năm 2023 thấy, với sáu mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án, hoặc gặp thông tin sai." Tối thiểu: "Một nghiên cứu thấy **những mô hình được thử** vẫn yếu…" (hedge "trong nghiên cứu đó"). Không nêu tên mô hình/phần trăm là đúng |
| 16 | "Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng." | VO nhịp 8 | OPINION | diễn giải S4 + toy | verified là OPINION, có đánh dấu "Theo mình" ở VO và nhãn trong bảng. Hợp luật 3. Chữ on-screen `Truy xuất sai → trả lời sai` không có dấu hiệu quan điểm, nhưng là minh hoạ nhịp 8 | minor | Giữ VO. On-screen nên có "Theo mình:" hoặc để dạng cảnh báo mềm `Truy xuất sai → dễ trả lời sai` |
| 17 | "R A G là đưa tài liệu liên quan vào prompt trước khi mô hình trả lời. Phần truy xuất làm thế nào, mình sẽ nói ở các tập sau." | VO nhịp 9 | FACT + hứa | S2, S3 | verified. Lời hứa "các tập sau" là kế hoạch series (AI-xx), không phải khẳng định kỹ thuật; cần có tập thật trong backlog | — | Xác nhận với người sản xuất có tập về retrieval trong backlog; nếu chưa, đổi "mình sẽ nói ở các tập sau" thành "có thể nói ở tập khác" |

## Các ràng buộc lead đã yêu cầu
- Không có "hết bịa" như khẳng định; chỉ có `không hết bịa` trên hình (xem #14). Không có "RAG = fine-tuning", không có "RAG không bao giờ huấn luyện". Không có tên sản phẩm, phiên bản, giá, con số context, phần trăm. OK.
- "Tra sách" là ẩn dụ, không nói mô hình "hiểu/đọc" như người. OK.
- Không so sánh RAG với fine-tuning. OK.

## Code
- File: `research/code/rag_toy.py` · Môi trường: macOS, `python3 -I` (chỉ stdlib `re`) · Kết quả chạy: điểm 6/0/2/0; prompt gồm đúng một đoạn "Nghi phep…"; diff với `output.txt` không khác · Khớp lời nói: có ("đếm từ trùng", "6 điểm", đoạn nghỉ phép được chọn). Tự đếm tay: tập từ câu hỏi giao với đoạn nghỉ phép = {moi, nam, duoc, nghi, bao.. } thực tế 6 từ (nghi, phep, duoc, ngay, moi, nam); đoạn mật khẩu = {moi, ngay} = 2.
- Toy không gọi LLM, ghi rõ trong code và trên hình ("Mô phỏng đơn giản, không phải hệ RAG thật"). Không có "đáp án mô hình" thật: 12 ngày được gắn "Ví dụ giả định".

## Phát âm / chữ số (pronunciation.tsv)
- "2020" → hai nghìn không trăm hai mươi (7 âm tiết, trùng cách tính của script); "R A G"; "12 ngày", "6 điểm", "3 bước", "Bước 1/2/3" đều có dòng khớp. "prompt" → prom và "chatbot" → chat bốt đang `ear?`, cần nghe thử ở production (không phải lỗi fact).
- Nhịp 7 (56 âm tiết ≈ 12 s): dài hơn các nhịp khác nhưng không gây nhầm nội dung; không flag.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook "Giả sử…" mô tả tình huống, nhịp 2–6 trả lời trực tiếp; nhãn "Ví dụ giả định" trên hình ở frame đầu. Tiêu đề "RAG là gì? Tra sách trước khi trả lời": không hứa quá mức.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (dữ liệu toy giả định, không tên công ty/khách hàng/sản phẩm)
- [x] Không có EXPERIENCE nên không cần ẩn danh
- [x] Không phải tập SEC; không có exploit/payload. Không nhắc prompt injection trong VO

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (#3, #6, #9, #14, #15; thêm gợi ý nhỏ #16, #17)
## Theo dõi sau gate (2026-11-28)
Đã áp dụng nguyên văn các đề xuất minor, không thay đổi nội dung nào khác; `status.yaml` không đụng tới. Script lên v1.1, tổng 301 → 316 âm tiết (dưới ngưỡng 340). (Dòng "Nguồn đã tự mở" ở cuối file thuộc phần Tổng kết gốc.)
- #3 (nhịp 3 VO): "Vì thường không nhét vừa cả kho tài liệu vào prompt."
- #6 (nhãn nhịp 5): `FACT [S1][S2][S3]`.
- #9 (nhịp 6 VO): "…chỉ cần cập nhật kho tài liệu, mà không phải huấn luyện lại mô hình."
- #14 (nhịp 8): VO "Nhưng RAG giúp giảm bịa chứ không triệt tiêu được."; on-screen "Giảm bịa, không hết bịa" → "Giảm bịa, không triệt tiêu" (26 ký tự).
- #15 (nhịp 8 VO): "Một nghiên cứu năm 2023 thấy, với sáu mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án, hoặc gặp thông tin sai."
- #16 (nhịp 8 on-screen): `Truy xuất sai → dễ trả lời sai`, chia 2 dòng (`Truy xuất sai →` / `dễ trả lời sai`) vì nguyên dòng dài 31 ký tự, vượt 27.
- #17: "ở các tập sau" giữ nguyên (backlog có AI-07, AI-08, AI-14 đến AI-17 về retrieval). Nhịp 7 giữ nguyên.
- `pronunciation.tsv`: thêm dòng "2023" (VO mới có năm 2023), status `ear?`.

- Nguồn đã tự mở: S1 (arXiv + trang NeurIPS proceedings), S2, S3, S4 (arXiv, Comments "Accepted to AAAI 2024"). Chưa mở: PDF AAAI/DBLP/aaai.org (không bắt buộc cho VO hiện tại), S5 (không dùng làm căn cứ).

## Ghi chú sau sửa lỗi render (2026-11-28)
Đối chiếu `vo.json` sau khi sửa `pronunciation.tsv`/`lib.py`: nhịp 6 "12 ngày" -> "mười hai ngày" (ASR khớp); năm 2020, 2023 đọc đúng; "3 bước", "6 điểm", "sáu mô hình" đúng. Gate giữ nguyên.

## Delta chữ trên hình (bản whiteboard)
Ngày 2026-11-30. Phạm vi: chữ trên hình của `exports/ai01-rag-tra-sach-truoc-khi-tra-loi.vi.mp4` (đối chiếu `storyboard.md` mục "Chữ trên màn hình"). Không kiểm lại nguồn, không đụng script/video.

**Đã chạy/đối chiếu**
- `python3 -I research/code/rag_toy.py`: output trùng `output.txt` (điểm 6/0/2/0; prompt 9 dòng).
- Trích frame ≥ 1/cảnh (0,2–76 s) và đọc chữ: điểm 6/0/2/0 (khoanh cam ở 6), tên thẻ (Nghi phep, VPN, Mat khau, Ho tro), prompt 9 dòng không dấu, `Ví dụ giả định`, `12 ngày phép mỗi năm`, `Lewis et al.,` / `NeurIPS 2020`, `đã học sẵn` + `tra cứu ngoài` + `prompt`, `Giảm bịa,` / `không triệt tiêu`, `Truy xuất sai →` / `dễ trả lời sai`, `RAG:` / `tra tài liệu trước` / `rồi mới trả lời`, `Giọng đọc tạo bằng TTS (AI)`.
- Dấu thanh và ă â đ ê ô ơ ư: không thấy glyph sai/thiếu (đã đọc: giả, định, nghỉ, phép, mấy, ngày, Truy xuất, đoạn, liên quan, Ghép, Mô hình, trả lời, giản, đã học sẵn, cứu, ngoài, Giảm bịa, triệt tiêu, dễ, Giọng đọc tạo bằng). Phần không dấu (Nghi phep, Mat khau...) đúng bản chạy.
- `exports/subtitles_vi.srt`: 32 cụm, ghép lại = cột VO của script (chuẩn hoá "R A G"→"RAG") + dòng outro; không lệch chữ.
- Không có tên hãng/sản phẩm/phiên bản/giá/context-size. Không có "RAG = fine-tuning", không "hết bịa". "Lewis et al., NeurIPS 2020" chỉ xuất hiện đúng ở cảnh nguồn thuật ngữ (S1, có trong fact-check gốc). "Giảm bịa, không triệt tiêu" và "Truy xuất sai → dễ trả lời sai" đúng như đã duyệt (mũi tên → hiển thị đúng, không thành dấu gạch).

| # | Mức | Phát hiện | Đề xuất |
|---|---|---|---|
| D1 | minor | Cảnh 6 ghi chú hiện `Mô phỏng đơn giản.` (dấu CHẤM, đọc như hai câu) trong khi bảng/script là dấu phẩy | Sửa glyph thành `Mô phỏng đơn giản,` / `không phải hệ RAG thật` |
| D2 | minor | Frame 0 trống; nhãn `Ví dụ giả định` được viết trong ~0,2–1,6 s, trước bong bóng câu hỏi (không có nội dung nào hiện mà thiếu nhãn; VO "Giả sử" đọc ngay từ 0 s). Fact-check gốc ghi "nhãn ở frame đầu" nên cần chỉnh cho đúng thực tế | Chấp nhận (viết nhãn trước tiên), hoặc dùng sẵn nhãn ở frame 0 nếu muốn khớp chữ tuyệt đối; sửa lại câu trong fact-check gốc thành "nhãn hiện trong 2 s đầu, trước câu hỏi" |
| D3 | minor | Bảng storyboard cảnh 11 liệt kê thẻ `VPN`, nhưng render chỉ thấy thẻ `Nghi phep` ở trái + biểu tượng thẻ không nhãn trong ô prompt; không thấy thẻ VPN nhầm vào prompt | Sửa bảng storyboard (bỏ `VPN` khỏi cảnh 11) hoặc thêm nhãn `VPN` lên thẻ nhầm cho khớp lời "đoạn tìm được mà sai" |
| D4 | minor | Cảnh 1 thẻ nghỉ phép trong prompt và `12 ngày` là dữ liệu bịa; nhãn `Ví dụ giả định` có ở cảnh 1, 8 và 12/13 (lặp lại), nhưng cảnh 5–7 (prompt/điểm) chỉ có ghi chú "Mô phỏng đơn giản", không nhãn giả định | Chấp nhận (VO nhịp 6 "Giả sử"); không bắt buộc sửa |

**Tổng kết delta:** Blocker 0 · Major 0 · Minor 4 (D1–D4). Verdict: PASS, `status.yaml: gates.fact_check` giữ `passed`.
