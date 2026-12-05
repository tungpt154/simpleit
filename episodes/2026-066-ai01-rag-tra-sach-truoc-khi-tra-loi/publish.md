# Publish — 2026-066-ai01-rag-tra-sach-truoc-khi-tra-loi

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 5 minor); các minor (#3, #6, #9, #14, #15, #16) đã được áp dụng nguyên văn, script lên v1.1 (316 âm tiết). Sau đó có **Delta chữ trên hình (bản whiteboard)** ngày 2026-11-30: passed, 0 blocker, 0 major, 4 minor (D1 dấu chấm thay dấu phẩy ở `Mô phỏng đơn giản,`; D2 frame 0 trống, nhãn "Ví dụ giả định" viết trong ≈ 0,2–1,6 s; D3 thẻ `VPN`; D4 nhãn "giả định" không lặp ở cảnh 5–7).
- QA: `status.yaml` ghi **passed**, dựa trên **Lần 3 (delta)** của `qa.md` (2026-11-30): 0 blocker, 0 major, 3 minor. Lần 1 và Lần 2 đều **failed** (Lần 1: vòng `RAG:` dính con bot và chưa chứng minh "≥ 4/6 khác DEMO"; Lần 2: vòng `RAG:` chạm chấm `:` và chân `R`). Hai major đó đã được sửa và đo lại ở Lần 3; số đo của Lần 1 và 2 không dùng trong tài liệu này, trừ danh sách nghe ở Lần 2/3 (giữ nguyên). Phần nghe bằng tai QA không làm được.
- `stage` trong `status.yaml` hiện ghi `fact-check` (chưa cập nhật từ 2026-11-28), giữ nguyên; **không** đặt `publish-ready`. Chỉ chuyển khi con người đã nghe hết danh sách dưới đây. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s; hai khoảng lặng thêm: 1,3 s trước nhịp 8 và 1,2 s trước outro). `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; mốc trong ngoặc ở checklist là mốc ước lượng từ `qa.md` (Whisper trên mix), người nghe tự canh trong nhịp. Cột thời gian "planned" của script (≈ 67 s) là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 5,68 | "Giả sử bạn hỏi chatbot…", ví dụ giả định, đoán |
| 2 | 5,98 | 3,76 | giới thiệu R A G: tra tài liệu trước, rồi mới trả lời |
| 3 | 10,04 | 6,24 | 3 bước, bước 1 truy xuất; không nhét vừa cả kho vào prompt |
| 4 | 16,58 | 5,92 | bước 2 ghép vào prompt, bước 3 mô hình trả lời |
| 5 | 22,80 | 6,48 | bản mô phỏng đếm từ trùng, 6 điểm; "hệ thật có thể truy xuất bằng cách khác" |
| 6 | 29,58 | 7,28 | "Giả sử… 12 ngày phép mỗi năm"; cập nhật kho, không huấn luyện lại |
| 7 | 37,16 | 11,52 | thuật ngữ từ bài báo năm 2020; hiểu rộng hơn ngày nay |
| (lặng 1) | 48,68 | 1,30 | còn tiếng phòng, có một cú foley ở ≈ 49,0 s |
| 8 | 49,98 | 14,25 | giảm bịa không triệt tiêu; nghiên cứu năm 2023; "Theo mình…" |
| 9 | 64,53 | 7,04 | tóm lại; truy xuất làm thế nào để các tập sau |
| (lặng 2) | 71,57 | 1,20 | còn tiếng phòng, có một cú foley ở ≈ 72,0 s |
| 10 (outro) | 72,77 | 2,80 | "Follow kênh…" |

Lời đọc hết 75,57 s; phim 77,08 s (đuôi hình giữ nhãn TTS tới hết).

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Các điểm dưới đây lấy từ danh sách "người phải nghe" của `qa.md` (Lần 2, giữ nguyên ở Lần 3), `asr_diffs` trong `vo.json` và ASR trên bản mix. `pronunciation.tsv` của tập có 11 mục: **5 mục còn `ear?`** (R A G, prompt, chatbot, 2020, 2023) và 6 mục `ok` (12 ngày, 6 điểm, 3 bước, Bước 1/2/3); chưa ai nghe xác nhận bằng tai. Nghe liền toàn bộ 0–75,57 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **"R A G" — ưu tiên.** Đọc từng chữ cái thật không ("rờ a gờ" hay "ây a gi", không thành "rác" hay "zag")? Whisper nghe "ZAG"/"giờ ag" ở mọi chỗ, kể cả trên VO sạch. Nghe ở ≈ 6,9–7,5 s (nhịp 2), 10,5 s (nhịp 3), 37,5 s và ≈ 44 s (nhịp 7), ≈ 50 s và ≈ 57 s (nhịp 8), ≈ 65,4 s (nhịp 9). Nếu nghe sai nghĩa thì tạo lại nhịp đó.
- [ ] **"prompt" (TTS "prom").** Có ra "prôm" tự nhiên không (≈ 14,5 s nhịp 3; ≈ 17 s nhịp 4; ≈ 47,5 s nhịp 7; ≈ 67,1 s nhịp 9). Whisper nghe "PROM".
- [ ] **"chatbot" (TTS "chat bốt").** ≈ 0,9–1,4 s (nhịp 1). Đọc "chat bốt" có ổn không.
- [ ] **Năm 2020 (≈ 39 s, nhịp 7) và 2023 (≈ 53,7–55 s, nhịp 8).** "hai nghìn không trăm hai mươi" và "…hai mươi ba": đọc có tự nhiên không. Đây là quyết định của người nghe; nếu thấy gượng thì đổi cách đọc năm rồi tạo lại nhịp.
- [ ] **"mô phỏng" (≈ 22,9–23,4 s, nhịp 5).** Whisper nghe "mô phòng" cả trên VO sạch. Có thành "phòng" không.
- [ ] **Nhạc so với lời, 25–37 s (nhịp 5–6).** Số đo phụ thuộc cách tính (−11,2 … −19,1 dB nhạc dưới lời, theo qa.md Lần 3). Lời có rõ không, và các chỗ Whisper nghe sai trên mix: ≈ 24,0 s "đếm từ trùng", ≈ 27 s "Hệ thật", ≈ 37,2–37,5 s "Thuật ngữ" (vo.json ghi thuật → phật), ≈ 41–43 s "bộ nhớ", ≈ 50–52 s "giảm bịa… triệt tiêu" (vo.json ghi "bịa chứ" → "biễn chỉ").
- [ ] **Hai nhịp lặng.** 48,68–49,98 s và 71,57–72,77 s. Theo qa.md Lần 3 đây **không** phải digital zero: là nền phòng ≈ −47…−48 dBFS (RMS cửa sổ ≈ −34,0 và −32,9 dB) cộng một cú foley ở ≈ 49,0 s và ≈ 72,0 s. Nghe có tự nhiên không, nhạc có bị tắt đột ngột không, cú foley có đúng chủ ý không.
- [ ] **67,2–67,6 s.** Hai cục tẩy cùng lúc ở góc trái trên (một cái nhỏ còn nằm cạnh `tra tài liệu trước`, cái lớn đè lên): xem có tiếng trên điện thoại, có chịu được không.
- [ ] **Hai cú chuyển cảnh nhanh.** Whip 33,4–37,2 s, kéo ra toàn cảnh 64,5–68,5 s và cú dồn vào tiêu đề 69,3–70,3 s: motion blur có chịu được trên điện thoại.
- [ ] **≈ 61,3 s (nhịp 8) "Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng."** Nghe rõ cụm "Theo mình" (câu ý kiến), không bị nuốt.
- [ ] **≈ 53–60 s (nhịp 8) câu nghiên cứu.** Nghe đủ "một nghiên cứu năm 2023 thấy, với sáu mô hình được thử" (phụ đề hiện `6 mô hình`, lời đọc "sáu"). Không được nghe thành "mọi mô hình".
- [ ] **Từ 72,77 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện từ 72,8 s, hoàn chỉnh khoảng 75,5 s.
- [ ] **Xem tắt tiếng.** Hook 0–3 s: nhãn `Ví dụ giả định` và câu hỏi chỉ đủ ở ≈ 3,0 s (frame 0 trống, QA đã chấp nhận, minor D2).

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập AI-01, tập 1/30 của series AI, đồng thời là tập 66 trong thư mục episode của dự án (chuỗi 210 tập công nghệ). Pillar Trí tuệ nhân tạo & ứng dụng thực tế, format explainer, công cụ Lemo-Opuscar, style `whiteboard`. Khái niệm: RAG là truy xuất các đoạn tài liệu liên quan, ghép cùng câu hỏi vào prompt rồi để mô hình trả lời dựa trên đó; thuật ngữ từ bài báo Lewis et al. (NeurIPS 2020); RAG giúp giảm bịa, không triệt tiêu.
- **File:** `exports/ai01-rag-tra-sach-truoc-khi-tra-loi.vi.mp4`. Số đo **theo `qa.md` Lần 3** (publisher-prep không có shell nên không tự đo; chưa lấy md5): 1080×1920, 24 fps CFR (1850 frame), H.264 yuv420p, color_range tv, bt709, AAC 48 kHz stereo, video 77,08 s (container 77,14 s); −14,1 LUFS, LRA 2,0 LU, true peak −2,3 dBTP (đạt docs/04 ≤ −1 và mục tiêu riêng ≤ −1,5). Số đo của bản trước sửa (−14,3 LUFS, −1,1 dBTP) không dùng.
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng. 24 fps là theo mặc định Lemo; cần xem preview sau khi nền tảng mã hoá lại.
- **SRT:** `exports/subtitles_vi.srt`, 32 cụm (31 cụm burned + câu outro), mỗi cụm ≤ 2 dòng, ≤ 30 ký tự/dòng, cụm ngắn nhất 1,5 s (theo qa.md). Phụ đề đã burn vào hình, trừ câu outro: **câu "Follow kênh…" chỉ có trong `.srt`, không burn lên hình** (theo thiết kế; hình chỉ hiện nhãn TTS). Chữ phụ đề viết số bằng chữ số (3, 6, 12, 2020, 2023); lời đọc vẫn là "sáu" trong "sáu mô hình" (phụ đề hiện `6 mô hình`).
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font Itim và Pangolin (SIL OFL 1.1), nhạc/foley tổng hợp và mẫu VCSL (CC0): `video/CREDITS`, `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, lấy ở 76,0 s: tiêu đề `RAG:` khoanh cam, hai dòng `tra tài liệu trước` / `rồi mới trả lời`, nhãn `Giọng đọc tạo bằng TTS (AI)`. Nền trắng giấy, không còn con bot. Đã đọc ảnh: khoanh cam không chạm chữ (QA Lần 3 đo 14,0 px tới mực, 20,0 px tới dòng dưới). Ảnh là khung định nghĩa nên **không có nhãn "Ví dụ giả định"**; nếu muốn bìa dạng câu hỏi, có thể chọn khung 3–4 s (nhãn + câu hỏi đủ) nhưng phải xem crop từng nền tảng.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), AI đăng vào **thứ 7**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP (ví dụ giả định của tập này được nói ngay trong caption). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước (bỏ S4 rồi S3, sau đó S1). Luôn giữ **ít nhất một link hạng A (S2, tài liệu AWS về RAG)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt, không có thẻ mã tập. Bộ thẻ dùng: `#rag #ai #llm #trituenhantao #laptrinh`; YouTube thêm `#Shorts`.
- **Số và tên:** viết số bằng chữ số, khớp phụ đề (3 bước, 6, 2020, 2023). Tập **không có** tên sản phẩm, hãng, phiên bản, giá, kích thước ngữ cảnh, phần trăm. Caption không thêm. Tên riêng duy nhất trên hình: `Lewis et al., NeurIPS 2020`. Tên các nguồn ở bảng dưới chỉ là trích dẫn, không đưa vào phần thân caption; nếu muốn tránh tên hãng trong nhãn nguồn, dùng "Tài liệu AWS" như bản nháp dưới đây.
- **Phần hư cấu / giả định:** ví dụ mở đầu (hỏi chatbot công ty cho nghỉ phép mấy ngày) và câu trả lời "12 ngày phép mỗi năm" là **dữ liệu bịa, ví dụ giả định**, có nhãn `Ví dụ giả định` và "Giả sử" trong lời đọc. Phần đếm điểm 6/0/2/0 là **mô phỏng đơn giản, không phải hệ RAG thật** (code đồ chơi, không gọi mô hình). Mọi caption phải nói rõ hai điều này.
- **OPINION:** duy nhất câu "Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng." (nhịp 8, cả lời đọc lẫn phụ đề). Không có EXPERIENCE. Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình".

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**; sources.md ghi các link đã mở ngày 2026-11-28. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (arXiv 2005.11401, ghi "Accepted at NeurIPS 2020") — https://arxiv.org/abs/2005.11401 | nguồn gốc thuật ngữ RAG; kết hợp bộ nhớ tham số và phi tham số; chỉ nói cho thí nghiệm của paper là "factual hơn baseline" |
| S2 | A | AWS (Amazon SageMaker AI Docs), Retrieval Augmented Generation — https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize-rag.html | mô hình huấn luyện offline nên không biết dữ liệu tạo sau đó; RAG truy xuất dữ liệu ngoài rồi thêm vào prompt; kho tri thức cập nhật không đồng bộ |
| S3 | A | LangChain Docs, Build a RAG agent — https://docs.langchain.com/oss/python/langchain/rag | bước Retrieve rồi Generate với prompt gồm câu hỏi và dữ liệu truy xuất; thường không nhét vừa cả tài liệu vào context |
| S4 | A (theo researcher) | Chen et al., "Benchmarking Large Language Models in Retrieval-Augmented Generation" (arXiv 2309.01431) — https://arxiv.org/abs/2309.01431 | RAG nhằm giảm hallucination, nhưng 6 LLM được thử còn yếu ở negative rejection, tích hợp thông tin, thông tin sai. Việc "AAAI 2024" chỉ đọc từ ô Comments của arXiv, chưa mở bản AAAI: **không in "AAAI" trong caption** |
| S5 | B | Gao et al., "Retrieval-Augmented Generation for LLMs: A Survey" (arXiv 2312.10997, preprint) — https://arxiv.org/abs/2312.10997 | bối cảnh; chỉ tham khảo, **không dùng trong caption** |
| E1 | A (tự chạy) | `research/code/rag_toy.py`, `output.txt` (Python 3.9.6, chỉ stdlib) | điểm 6/0/2/0 và prompt trên hình; không có URL |

Caption dùng S2 (bắt buộc), thêm S1 (nguồn gốc thuật ngữ) và S4 (chỗ nói về nghiên cứu năm 2023) nếu còn chỗ. S3 để ở mô tả YouTube/comment ghim. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **"RAG giúp giảm bịa, không triệt tiêu".** Giữ đúng ngữ khí này. **Không** viết "RAG hết bịa", "RAG loại bỏ hallucination", "RAG đảm bảo đúng", "chống bịa". Nguồn chỉ nói hứa hẹn/giảm trong thí nghiệm (S4, S1), không cho con số: **không** nêu phần trăm giảm bịa.
- **Nghiên cứu năm 2023 phải kèm rào.** Viết "một nghiên cứu năm 2023 thấy, với 6 mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án hoặc gặp thông tin sai". **Không** viết "các nghiên cứu cho thấy RAG vẫn sai", "mọi mô hình", "mô hình hiện nay", không nêu tên mô hình hay phần trăm, không in "AAAI".
- **Không so sánh với fine-tuning.** Video không nói. **Không** viết "RAG thay thế fine-tuning", "tốt hơn", "rẻ hơn", "không cần fine-tune". Câu "không phải huấn luyện lại mô hình" chỉ giữ ở dạng "thêm tài liệu mới chỉ cần cập nhật kho tài liệu" (đã thu hẹp trong fact-check #9).
- **Ví dụ giả định.** Nghỉ phép, 12 ngày, "tài liệu nội bộ" là bịa. Không viết như tình huống thật của một công ty. Caption nên không in con số 12, hoặc nếu in thì kèm "ví dụ giả định".
- **Mô phỏng đơn giản.** Phần đếm từ trùng, 6/0/2/0 là code đồ chơi: viết "mô phỏng đơn giản, không phải hệ RAG thật". Không khẳng định hệ thật chấm điểm bằng đếm từ. "Hệ thật có thể truy xuất bằng cách khác" là đủ; **không** nhắc embedding, vector, vector database, chunking, reranking (video không nói; để dành các tập AI-07, AI-08, AI-14 đến AI-17).
- **"Lewis et al., NeurIPS 2020"** chỉ dùng làm nguồn gốc thuật ngữ. **Không** viết "RAG ngày nay vẫn hoạt động như bài báo gốc" hay "Lewis phát minh ra tra cứu tài liệu". Câu "ngày nay RAG thường hiểu rộng hơn: đưa đoạn tìm được vào prompt của mô hình có sẵn" được phép.
- **"Tra sách" là ẩn dụ.** Không viết mô hình "đọc hiểu" hay "biết" tài liệu như người.
- **Không số liệu ngữ cảnh/chi phí/độ trễ, không tên sản phẩm hay phiên bản.** Không nhắc prompt injection (nguồn S3 có nói nhưng video không nói), không nhắc tên chatbot cụ thể.
- **Hứa hẹn "các tập sau".** Video nói "phần truy xuất làm thế nào, mình sẽ nói ở các tập sau". Caption chỉ nhắc đúng như vậy, **không hứa ngày** hay thứ tự tập.
- **Câu hỏi "ví dụ có thật không":** trả lời trung thực rằng đó là ví dụ giả định, không phải sự cố hay khách hàng thật.
- Con bot trong hình là minh hoạ chung chung (khung chat không tên sản phẩm). Caption không nhắc mascot (script ban đầu có "mascot pixel", bản dựng whiteboard là con bot vẽ tay).

## TikTok

Caption vi:

```text
Giả sử bạn hỏi chatbot công ty cho nghỉ phép mấy ngày, mà nó chưa thấy tài liệu nội bộ nên có thể đoán. Đó là ví dụ giả định. RAG xử lý bằng cách tra tài liệu trước, rồi mới trả lời: lấy các đoạn liên quan tới câu hỏi, ghép cùng câu hỏi vào prompt, để mô hình trả lời dựa trên đó.

Video có một bản mô phỏng đơn giản (không phải hệ RAG thật). RAG giúp giảm bịa, không triệt tiêu: truy xuất sai thì dễ trả lời sai.

Nguồn hạng A: AWS docs về RAG https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize-rag.html
Nguồn gốc thuật ngữ: Lewis et al., NeurIPS 2020 https://arxiv.org/abs/2005.11401

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#rag #ai #llm #trituenhantao #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **RAG là gì? Tra sách trước khi trả lời**

Biến thể: **RAG là gì? Tra sách trước khi trả lời (Ví dụ giả định)**

Hai tiêu đề đều dưới 100 ký tự (≈ 37 và ≈ 54 ký tự theo đếm tay; kiểm lại khi dán). Không có mã tập.

Mô tả vi:

```text
RAG là gì? Giả sử bạn hỏi chatbot công ty cho nghỉ phép mấy ngày, mà nó chưa thấy tài liệu nội bộ nên có thể đoán. Đây là ví dụ giả định, không phải sự việc có thật. RAG là cách xử lý: tra tài liệu trước, rồi mới trả lời. "Tra sách" chỉ là hình ảnh ví von, không có nghĩa mô hình đọc hiểu như người.

RAG làm 3 bước. Bước 1: truy xuất các đoạn tài liệu liên quan tới câu hỏi, vì thường không nhét vừa cả kho tài liệu vào prompt. Bước 2: ghép đoạn đó và câu hỏi vào prompt, tức đoạn chữ gửi cho mô hình. Bước 3: mô hình trả lời dựa trên đó. Video có một bản mô phỏng đơn giản đếm từ trùng để chọn đoạn nghỉ phép; đó không phải hệ RAG thật, và hệ thật có thể truy xuất bằng cách khác. Thêm tài liệu mới chỉ cần cập nhật kho tài liệu, mà không phải huấn luyện lại mô hình.

Thuật ngữ RAG đến từ một bài báo năm 2020 (Lewis et al., NeurIPS 2020), với ý tưởng kết hợp bộ nhớ mô hình đã học sẵn và bộ nhớ ngoài tra cứu được. Ngày nay RAG thường hiểu rộng hơn: đưa đoạn tìm được vào prompt của mô hình có sẵn.

RAG giúp giảm bịa chứ không triệt tiêu được. Một nghiên cứu năm 2023 thấy, với 6 mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án, hoặc gặp thông tin sai. Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng.

Phần truy xuất làm thế nào sẽ nói ở các tập sau.

Nguồn:
S2 — AWS docs, Retrieval Augmented Generation: https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize-rag.html
S1 — Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks: https://arxiv.org/abs/2005.11401
S3 — LangChain docs, Build a RAG agent: https://docs.langchain.com/oss/python/langchain/rag
S4 — Chen et al., Benchmarking Large Language Models in Retrieval-Augmented Generation: https://arxiv.org/abs/2309.01431
Điểm 6/0/2/0 và prompt trên hình đến từ code mô phỏng đơn giản (Python 3.9.6), không phải hệ RAG thật.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#rag #ai #llm #trituenhantao #laptrinh #Shorts
```

Ghi chú: mô tả này có 4 nguồn (S2, S1, S3, S4); nếu YouTube cắt, bỏ S4 rồi S3 trước, giữ S2 và dòng TTS. Nếu bỏ S4 thì giữ câu "một nghiên cứu năm 2023…" (vẫn đúng) hoặc bỏ luôn cả câu cho khỏi thiếu nguồn. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (`.srt` có thêm câu outro mà hình không burn). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Giả sử bạn hỏi chatbot công ty cho nghỉ phép mấy ngày, mà nó chưa thấy tài liệu nội bộ nên có thể đoán (ví dụ giả định). RAG xử lý bằng cách tra tài liệu trước, rồi mới trả lời: truy xuất đoạn liên quan, ghép vào prompt cùng câu hỏi, để mô hình trả lời dựa trên đó.

Phần đếm điểm trong video chỉ là mô phỏng đơn giản, không phải hệ RAG thật. RAG giúp giảm bịa chứ không triệt tiêu: một nghiên cứu năm 2023 thấy, với 6 mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án hoặc gặp thông tin sai.

Nguồn hạng A: AWS docs về RAG https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize-rag.html
Đọc thêm: https://arxiv.org/abs/2309.01431

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#rag #ai #llm #trituenhantao #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Nếu bạn làm chatbot hỏi đáp trên tài liệu của mình, bạn lo nhất điều gì: tìm sai đoạn tài liệu, hay mô hình diễn giải sai đoạn đã tìm được?**

Nội dung ghim:

> Tóm tắt (ví dụ nghỉ phép và con số 12 ngày trong video là giả định; phần đếm điểm là mô phỏng đơn giản, không phải hệ RAG thật): RAG là tra tài liệu trước rồi mới trả lời. Truy xuất đoạn liên quan, ghép cùng câu hỏi vào prompt, mô hình trả lời dựa trên đó. RAG giúp giảm bịa chứ không triệt tiêu: một nghiên cứu năm 2023 thấy, với 6 mô hình được thử, RAG vẫn yếu khi tài liệu không có đáp án hoặc gặp thông tin sai. Theo mình, đoạn tìm được mà sai thì câu trả lời khó mà đúng. Nguồn A: S2 https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize-rag.html ; S1 https://arxiv.org/abs/2005.11401 ; S3 https://docs.langchain.com/oss/python/langchain/rag ; S4 https://arxiv.org/abs/2309.01431

Khi trả lời comment:
- Ai hỏi "RAG có hết bịa không": không. Video nói giảm bịa, không triệt tiêu; S4 cho thấy 6 mô hình được thử còn yếu khi tài liệu không có đáp án hoặc có thông tin sai. Không đưa phần trăm, không nêu tên mô hình.
- Ai hỏi "RAG hay fine-tuning tốt hơn / rẻ hơn": video không so sánh, nguồn tập này không xác nhận ai hơn ai. Trả lời "để dành cho tập sau" (backlog có tập về fine-tuning và RAG), không khẳng định.
- Ai hỏi về embedding, vector database, chunking, hybrid search, reranking, bao nhiêu đoạn nên lấy: video chỉ nói "hệ thật có thể truy xuất bằng cách khác"; trả lời "phần truy xuất nằm ở các tập sau", không hứa ngày. Không đưa con số cỡ đoạn hay kích thước ngữ cảnh.
- Ai hỏi sản phẩm hoặc thư viện cụ thể: video không nói tên sản phẩm; không so sánh, không giới thiệu. Chỉ dẫn lại nguồn trong ghim.
- Ai hỏi "ví dụ nghỉ phép có thật không / công ty nào": đó là ví dụ giả định, 12 ngày là số bịa, không có công ty hay khách hàng thật.
- Ai hỏi "mô hình đã học tài liệu rồi hả": không; RAG tra tài liệu ngoài rồi đưa vào prompt, thêm tài liệu mới chỉ cần cập nhật kho tài liệu (S2). "Tra sách" chỉ là ví von.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** AI đăng thứ 7, nên video kế tiếp là **EXP-01 (Chủ nhật)**: **"Một dòng retry khiến hệ thống sập dây chuyền"**, đã được làm sẵn (thư mục `2026-067-exp01-mot-dong-retry-sap-day-chuyen`). Tập EXP phải thêm dòng "tình huống giả định" theo `series/tech-shorts/publish-notes.md`, không áp dụng cho tập này. Sau đó vòng mới bắt đầu lại từ ALG-02 vào thứ 2.
- **Tập kế tiếp cùng series AI:** **"LLM tạo câu trả lời như thế nào?"** (nội bộ: AI-02), dự kiến thứ 7 tuần sau. Backlog lưu ý "có hiểu hay không" là tranh luận mở, nếu nhắc phải đánh dấu là quan điểm.
- Video đã hứa phần truy xuất ở các tập sau. Trong backlog: **"Embedding là gì?"** (AI-07), **"Vector Database khác database thường?"** (AI-08), **"Chunking tài liệu thế nào cho tốt?"** (AI-14), **"Semantic Search khác Keyword Search?"** (AI-15), **"Hybrid Search có lợi ích gì?"** (AI-16), **"Reranking giúp RAG chính xác hơn?"** (AI-17). Có thể dẫn về **"Vì sao RAG vẫn trả lời sai?"** (AI-13) cho các câu hỏi về truy xuất sai. Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, ưu tiên "R A G" (6,9–7,5; 10,5; 37,5; 44; 50; 57; 65,4 s), "prompt", "chatbot", năm 2020 (≈ 39 s) và 2023 (≈ 53,7–55 s), "mô phỏng" (22,9–23,4 s), hai nhịp lặng 48,68–49,98 và 71,57–72,77 s (kể cả cú foley ≈ 49,0 và ≈ 72,0 s), nhạc so với lời 25–37 s. Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Chốt hoặc cập nhật `pronunciation.tsv` (5 mục còn `ear?`: R A G, prompt, chatbot, 2020, 2023).
3. Quyết định hai điểm minor của QA Lần 3 là chủ ý: (a) bút cam rời khung 71,6–71,7 s và bút đen viết nhãn TTS 72,7–74,7 s đi ngang qua vòng `RAG:` và dòng chữ (đạo cụ viết tay, tạm thời, QA ghi nhận); (b) khe vòng cam tới chân chữ `R` đo 13,9 px (tâm-pixel, khe trắng thực ≈ 13 px), sát ngưỡng 14 px nhưng không chạm.
4. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại; nút UI bên phải; phụ đề; safe zone. Hook 0–3 s khi tắt tiếng (câu hỏi đủ ở ≈ 3,0 s; frame 0 trống, thumbnail tự chọn của nền tảng có thể trống, nên tự chọn bìa).
5. Minor còn mở của QA (không chặn): cục tẩy kép 67,2–67,6 s; vệt tẩy 69,0–70,0 s; khung nhôm, khay, tường còn hiện ở toàn cảnh 65,5–69 s; viền hộp/bong bóng ở x 173–175 (dưới 180); prompt 9 dòng ≈ 32 px giữ 2–3 s; nhạc/lời 10–37 s; câu outro chỉ có trong `.srt`.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S2 trên mỗi caption.
7. Mở lại S2, S1, S3, S4 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không "hết bịa", không "RAG thay fine-tuning/rẻ hơn/tốt hơn", không số liệu, tên sản phẩm hay "AAAI", nghiên cứu 2023 phải có rào "6 mô hình được thử", ví dụ nghỉ phép và phần mô phỏng phải có nhãn giả định/mô phỏng.
8. Chọn bìa: `poster.jpg` (76,0 s, khung `RAG:`) hoặc khung 3–4 s. Xem crop từng nền tảng.
9. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
10. Chọn lịch đăng (AI vào thứ 7). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage (hiện `status.yaml` ghi `stage: fact-check`; chỉ chuyển `publish-ready` sau khi nghe xong). Agent không publish.
