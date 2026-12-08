# Publish — 2026-103-it13-virtual-memory-hoat-dong-the-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed` (theo "QA delta sau đổi VO 2026-12-08", phần hình/kỹ thuật), `stage: production`. Chưa chuyển `publish-ready`; việc đó chờ con người nghe VO bản mới và xem trên điện thoại (xem hai mục dưới).
- Fact-check: passed (0 blocker, 0 major, 4 minor M1–M4) và delta chữ trên hình passed (N1 minor, đã đồng bộ). Xem [fact-check](fact-check.md).
- QA: dùng mục **"QA delta sau đổi VO 2026-12-08"** (cuối [qa.md](qa.md)): PASSED có điều kiện nghe, 0 blocker, 0 major, minor mới m8, m9. Các mục trước đó ("FAILED" lần 1, "QA lần 2" và mục "Đổi cách đọc 2026-12-08" của producer) áp dụng cho bản render cũ (86,71 s) hoặc là số của producer; không dùng số đo của chúng.
- Ngày 2026-12-08 chủ kênh đổi cách đọc (`pronunciation.tsv`): 0x1000 → "zero x one thousand"; RAM → "ram" (đọc như tiếng Việt); x86-64 → "x tám sáu sáu tư"; 4 KiB → "bốn kibi byte". VO render lại, video dựng lại. Chữ trên hình, phụ đề, caption vẫn viết 0x1000, RAM, x86-64, 4 KiB.
- QA **không nghe được âm thanh**: chưa ai nghe bản VO mới. Mọi nhận xét về giọng, phát âm, nhạc, loudness chỉ từ `vo.json`, ASR và số đo. `pronunciation.tsv` toàn bộ `ear?`.
- Giọng Hải Đăng (VieNeu TTS). Thuật ngữ tiếng Anh và hình blueprint (Lemo Opuscar). Ví dụ 0x1000 / "xin chào" / "42" là **giả định**.
- Script nhịp 6 đã đồng bộ chữ "Trang chưa cần dùng → swap" (cột on-screen), nên N1 không còn là việc cần làm. Còn dòng ghi chú fact-check ở dòng 44 của script nhắc "Trang ít dùng" (QA m7, chỉ là ghi chú, không lên hình).

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (VO + outro tổng 75,36 s, lời đọc hết 71,96 s; phim 76,54 s gồm 1,2 s giữ khung cuối). Không dùng cột thời gian ước lượng của script, không dùng mốc của bản cũ (85,51 s). Nghe liền toàn bộ bản MP4 trên loa điện thoại.

- [ ] Nhịp 1, 0,00–8,96 s: "Hai chương trình cùng in ra địa chỉ **zero x one thousand**" nghe tự nhiên không (đổi 2026-12-08); câu "Đây là ví dụ giả định, còn cơ chế phía sau thì có thật" ngắt đúng, đủ rõ. Nhịp ngắt giả định: khoảng lặng 6,93–7,19 s ngay sau "giả định" và trước "còn cơ chế…" (con dấu đỏ hạ ~7,23 s): nghe xem ngắt này có tự nhiên, không bị cụt.
- [ ] Nhịp 2, 9,26–19,98 s: "virtual memory", "process", **"ram"** đọc như tiếng Việt (ASR nghe "jam/giam", cần nghe thật); ASR lẫn "ra" thành "da" ở "Địa chỉ in ra".
- [ ] Nhịp 3, 20,28–33,72 s: "ram" (hai lần); **"x tám sáu sáu tư"**; **"bốn kibi byte"**; có nghe rõ chữ "thường" trước "bốn kibi byte"; ASR lẫn "trỏ" thành "chỏ".
- [ ] Nhịp 4, 34,02–42,82 s: "x tám sáu sáu tư", "CPU", "TLB"; ASR lẫn "trong" thành "cho". Khoảng lặng 42,68–43,18 s trước nhịp 5 (bản cũ là 49,08–49,50 s): nghe xem ngắt có tự nhiên.
- [ ] Nhịp 5, 43,12–55,60 s: **"page fault"** (hai lần; en_check FAIL mọi biến thể, ASR từng nghe "PFO/PaxFold"; ưu tiên nghe), "ram", "swap"; ASR lẫn "trống" thành "chống".
- [ ] Nhịp 6, 55,90–65,02 s: "ram" (hai lần; ASR nghe "jam"), "swap", **"paging"** (en_check FAIL, ASR nghe "piecing"), "thrashing". Khoảng lặng 59,94–60,55 s nằm trong nhịp này (giữa lời, không phải khe giữa hai beat): nghe xem có thực sự lặng và tự nhiên.
- [ ] Nhịp 7, 65,32–71,96 s: "Tóm lại", "page fault", "ram" (ASR nghe "giam"; "giúp" nghe "suốt"). Lướt FIG.6 → FIG.7 bắt đầu 65,96 s, sau đầu nhịp 7 chừng 0,6 s: xem có khớp tai với lời "Tóm lại".
- [ ] Outro, 72,56–75,36 s: nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; nhãn "Giọng đọc tạo bằng TTS (AI)" hiện trên hình cùng outro (chưa đo lại mốc hiện nhãn ở bản mới).
- [ ] Toàn bộ: nhạc nền không lấn lời; loudness không "bơm" (loudnorm đúng một lần trong `mux.sh` theo qa.md; QA không chứng minh được từ file). LRA tăng lên 2,0 LU và true peak −1,7 dBTP (xem m9): chú ý đoạn to/nhỏ bất thường.

Nếu nghe thấy thuật ngữ sai hoặc không rõ, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- File: `exports/it13-virtual-memory-hoat-dong-the-nao.vi.mp4` (tên thực tế trong thư mục `exports/`). Thông số **theo qa.md, QA delta sau đổi VO 2026-12-08**: 1080×1920, H.264 + AAC 48 kHz, **24 fps**, 76,542 s (video) / 76,530 s (audio) (~76,5 s), −14,1 LUFS, LRA 2,0 LU, true peak −1,7 dBFS (ngưỡng −1,5; biên chỉ 0,2 dB, xem m9). Các thông số 86,708 s, LRA 1,7, −2,2 dBFS là của bản cũ, không dùng. Dung lượng chưa ghi trong qa.md, chưa đo trong lượt này. 24 fps là quy ước thư viện Lemo, chưa thử đăng nháp lại trên từng nền tảng.
- SRT: `captions/subtitles_vi.srt`, 33 cue (bản cũ 35), trùng `exports/subtitles_vi.srt` (theo qa.md). Phụ đề cháy đã có sẵn trong MP4. Không có bản tiếng Anh.
- Ảnh bìa: `exports/poster.jpg` (tạo lại 2026-12-08 ở frame 9,0 s; đã xem: FIG.1 với hai thẻ Process A/B cùng 0x1000 → "xin chào" / "42", thẻ "Ví dụ giả định", con dấu đỏ "VÍ DỤ GIẢ ĐỊNH", NOTE "còn cơ chế phía sau thì có thật." — đủ thông tin hook). Xem crop trên từng nền tảng trước khi chọn.
- Nội bộ: chuỗi 210 tập, series IT, tập 13. Mã tập không đưa vào tiêu đề hay caption.
- Khái niệm: virtual memory, địa chỉ ảo, bảng trang, TLB, page fault, swap, thrashing. Không có code trên hình.
- Mốc trên video (theo vo.json): 00:00 câu hỏi hai chương trình cùng địa chỉ; 00:09 địa chỉ ảo; 00:20 bảng trang và 4 KiB; 00:34 MMU và TLB; 00:43 page fault; 00:56 swap và thrashing; 01:05 tóm lại.
- Nhãn AI (dự án dùng giọng TTS): Facebook Reels **bật**; TikTok **bật AI-generated**; YouTube Shorts không bắt buộc, vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện trước đăng; đây không phải đợt xác minh chính sách mới.
- Lịch đăng do người chọn (giờ Việt Nam); agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (series này không dùng dòng "làng hư cấu"; không phải tập EXP nên không có dòng tình huống giả định của EXP):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S6) và dòng chân mô tả. Danh sách nguồn đầy đủ ở mô tả YouTube/comment ghim.
- Hashtag: 5–7 thẻ, không dấu, chữ thường; `#Shorts` viết hoa (chỉ YouTube). Không tự đặt hashtag kênh.
- Không thêm con số tốc độ/độ trễ, "chậm gấp N lần", benchmark hay tên sản phẩm/hệ điều hành cụ thể như thể video có so sánh.

### Nguồn

ID/URL theo `research/sources.md` của tập này. Chưa kiểm link trong lượt chuẩn bị này (không có công cụ web); sources.md ghi đã mở các nguồn ngày 2026-12-08, người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S6 | A | Linux kernel docs, Concepts overview — https://docs.kernel.org/admin-guide/mm/concepts.html | Virtual memory trừu tượng hoá bộ nhớ vật lý, bảng trang, TLB; kích thước trang phụ thuộc kiến trúc |
| S7 | A | Linux kernel docs, Page Tables — https://docs.kernel.org/mm/page_tables.html | Trang 4KB là cỡ thường gặp |
| S8 | A | Intel 64 and IA-32 SDM, Vol.3A ch.5 — https://cdrdv2.intel.com/v1/dl/getContent/671200 | x86-64 (4-level paging): mỗi PTE ánh xạ trang 4 KByte; P=0 gây page-fault |
| S1, S2, S3, S4, S5 | B | OSTEP ch.13, 18, 19, 21, 22 (pages.cs.wisc.edu/~remzi/OSTEP/) | Không gian địa chỉ riêng, bảng trang, TLB, page fault/swap, thrashing. Hạng B, không đưa vào caption |
| S9, S10, S11 | A | man7.org sysconf(3), getrusage(2), mmap(2) | Chỉ phục vụ code minh hoạ không dùng trên hình; không đưa vào caption |

Caption dùng S6 (chính), S7 và S8 khi đủ chỗ.

### Bám fact-check

- Ví dụ hai process cùng in 0x1000 với "xin chào" / "42" là **giả định**, không gắn với hệ điều hành hay ngôn ngữ cụ thể; cơ chế phía sau là có thật. Không nói như thể có hai chương trình thật in 0x1000. Trên Linux, địa chỉ thấp như vậy thường không ánh xạ được cho chương trình người dùng (fact-check M4); vì vậy luôn giữ cờ giả định.
- "Trên x86-64, trang **thường** là 4 KiB": giữ chữ "thường". Không viết "luôn", "mặc định", "cố định" 4 KiB. Kích thước trang phụ thuộc kiến trúc (S6).
- Bảng trang trên hình là mô hình đơn giản hoá; thực tế nhiều tầng. Không mô tả nhiều tầng như điều video giải thích.
- "Phần cứng tự dịch" chỉ nói trong ngữ cảnh x86-64; hệ điều hành lập bảng và xử lý page fault. Không nói "OS dịch từng địa chỉ".
- Page fault với truy cập **hợp lệ** không có nghĩa chương trình sai. Không nói mọi page fault là bình thường; truy cập không hợp lệ vẫn có thể là bug.
- Nhịp 5 là rút gọn (fact-check M2): không nói OS chỉ nạp từ swap; trang có thể nạp từ file hoặc cấp trang mới. Không hứa mô tả đủ mọi trường hợp.
- Thrashing chỉ nói định tính ("chậm rõ rệt"). **Không có con số tốc độ**: không "chậm gấp N lần", không so RAM/SSD/đĩa, không số độ trễ page fault hay TLB.
- Không nói video có code, không nói đã chạy demo. Demo `research/code/page_fault_demo.py` chạy trên macOS arm64 (trang 16 KiB), không dùng trên hình và mâu thuẫn với con số 4 KiB x86-64, nên không viết 16 KiB hay nhắc demo.
- Không dùng: Windows/macOS pagefile, huge page, NUMA, `id()` Python.
- Phần giả định: ví dụ nhịp 1 (và thẻ nhỏ ở nhịp 3). Không có OPINION hay EXPERIENCE nào trong video; nếu thêm câu ý kiến vào caption phải mở bằng "Theo mình".

## TikTok

Tiêu đề: **Virtual Memory hoạt động thế nào?**

Caption vi:

```text
Hai chương trình cùng in địa chỉ 0x1000 (ví dụ giả định) nhưng dữ liệu khác nhau. Lý do: mỗi process có không gian địa chỉ ảo riêng, bảng trang ánh xạ sang RAM, và page fault giúp nạp trang khi cần. Trên x86-64, trang thường là 4 KiB.

Nguồn hạng A: https://docs.kernel.org/admin-guide/mm/concepts.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#virtualmemory #hedieuhanh #pagefault #laptrinh #congnghe
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Virtual Memory hoạt động thế nào?**

Biến thể: **Hai chương trình cùng địa chỉ 0x1000, sao không đè nhau? (ví dụ giả định)**

Mô tả vi:

```text
Hai chương trình cùng in ra địa chỉ 0x1000 nhưng dữ liệu khác nhau. Đây là ví dụ giả định để dẫn vào cơ chế có thật: virtual memory.

Mỗi process thấy một không gian địa chỉ ảo riêng. Bộ nhớ được chia thành trang; mỗi process có bảng trang ghi trang ảo nằm ở khung RAM nào, nên cùng địa chỉ ảo vẫn có thể trỏ tới hai khung RAM khác nhau. Trên x86-64, trang thường là 4 KiB (kích thước trang phụ thuộc kiến trúc). Bảng trang trong video là mô hình đơn giản hoá; thực tế bảng trang nhiều tầng.

Khi truy cập, trên x86-64 phần cứng tự dịch địa chỉ, còn hệ điều hành lập bảng; TLB là bộ nhớ đệm các bản dịch gần đây. Nếu trang chưa nằm trong RAM, phần cứng báo page fault và giao cho hệ điều hành, rồi lệnh được chạy lại. Với truy cập hợp lệ, page fault không có nghĩa là chương trình sai. Nhờ swap, tổng bộ nhớ ảo có thể lớn hơn RAM; nếu nhu cầu vượt RAM, hệ thống liên tục paging (thrashing) và chậm rõ rệt.

Nguồn:
S6 — Linux kernel docs, Concepts overview: https://docs.kernel.org/admin-guide/mm/concepts.html
S7 — Linux kernel docs, Page Tables: https://docs.kernel.org/mm/page_tables.html
S8 — Intel 64 and IA-32 SDM, Vol.3A ch.5: https://cdrdv2.intel.com/v1/dl/getContent/671200

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#virtualmemory #hedieuhanh #pagefault #laptrinh #congnghe #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; MP4 đã có phụ đề cháy, xem preview để tránh hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Tiêu đề: **Hai chương trình cùng địa chỉ 0x1000, sao không đè nhau?**

Caption vi:

```text
Ví dụ giả định: hai chương trình cùng in địa chỉ 0x1000 nhưng dữ liệu khác nhau. Mỗi process có không gian địa chỉ ảo riêng; bảng trang riêng ánh xạ trang ảo sang khung RAM, nên hai địa chỉ giống nhau có thể trỏ tới hai khung RAM khác nhau. Trên x86-64, trang thường là 4 KiB. Khi trang chưa nằm trong RAM sẽ có page fault, và với truy cập hợp lệ thì đó không có nghĩa chương trình sai.

Nguồn hạng A: https://docs.kernel.org/admin-guide/mm/concepts.html
Đọc thêm: https://docs.kernel.org/mm/page_tables.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#virtualmemory #hedieuhanh #pagefault #laptrinh #congnghe
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn từng gặp page fault hay swap làm máy chậm đi chưa? Bạn thấy nó qua dấu hiệu nào?**

Nội dung ghim:

> Ví dụ 0x1000 trong video là giả định; cơ chế thì có thật: mỗi process có không gian địa chỉ ảo riêng, bảng trang ánh xạ sang khung RAM, và với truy cập hợp lệ thì page fault không có nghĩa chương trình sai. Trên x86-64, trang thường là 4 KiB (kích thước phụ thuộc kiến trúc), còn bảng trang trong video là mô hình đơn giản hoá. Nguồn A: S6 https://docs.kernel.org/admin-guide/mm/concepts.html ; S7 https://docs.kernel.org/mm/page_tables.html ; S8 https://cdrdv2.intel.com/v1/dl/getContent/671200

Lưu ý khi trả lời comment: không đưa con số tốc độ hay độ trễ; không nói "luôn 4 KiB"; không khẳng định mọi page fault là bình thường hay mọi page fault là lỗi; phân biệt hệ điều hành cụ thể nếu người xem hỏi về Windows/macOS (video không nói tới). Nếu người xem kể sự cố thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Theo lịch luân phiên (`backlog/ke_hoach_210_video_cong_nghe.md`, §9), sau IT-13 (thứ 6) là AI-13 (thứ 7): "Vì sao RAG vẫn trả lời sai?". Chỉ là gợi ý lịch, chưa sản xuất. Tập tiếp theo cùng series IT là IT-14, "Context Switching có tốn chi phí?" (thư mục `2026-104-it14-...` đã tồn tại trong repo, chưa qua publish). Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO bản mới (chưa ai nghe) theo checklist ở trên; đặc biệt "zero x one thousand", "x tám sáu sáu tư", "bốn kibi byte", "ram" (đọc như tiếng Việt), "page fault", "paging", và các khoảng lặng 6,93 / 42,68 / 59,94 s. Ghi kết quả vào `pronunciation.tsv` (hiện toàn `ear?`) và qa.md; sai thì tạo lại beat.
2. Xem trên điện thoại ở tốc độ bình thường, hook khi tắt tiếng, safe zone, phụ đề; xem preview khung dọc trên từng app. Đối chiếu khung lướt FIG.6 → FIG.7 (65,96 s) với lời "Tóm lại", và nhãn "chậm rõ rệt" hiện trọn (đứng yên ~64,75–65,92 s, chỉ ~1,1 s, xem m8).
3. Kiểm nếp giấy mép phải (x≈1020–1040) và các nếp ngang (y≈1690–1700 ở 41–55 s), cùng dải sáng đáy, có nằm trong vùng UI nền tảng không (QA m5, chỉ là nền, không có chữ).
4. Cỡ chữ nhãn ≥ ~30 px (phụ đề 40 px): chờ chủ kênh chốt cỡ 30–34 px; xem đọc được trên điện thoại.
5. Minor còn mở từ qa.md, không chặn đăng: m3 (0–10 s nửa dưới khung hook trống hơn sau khi bỏ "Sao không đè lên nhau?" trên hình, còn ở phụ đề); m4 (nay là khoảng lặng thật 42,68–43,18 s trước page fault, chỉ là nghỉ ngắn); m5 (nếp giấy, mục 3); m6 (hai nhánh đối xứng của đường "chạy lại lệnh" ở FIG.5 có thể gợi hai luồng); m7 (script dòng 44 còn chữ "ít dùng", chỉ là ghi chú); **m8** (~64,75–65,96 s nhãn "chậm rõ rệt" đứng yên chỉ ~1,1 s trước khi lướt FIG.7, không phải 1,25 s như producer báo; thông điệp còn ở phụ đề tới 65,28 s; nếu dựng lại thì dời lướt +0,2–0,3 s); **m9** (true peak −1,7 dBTP chỉ cách ngưỡng −1,5 là 0,2 dB, LRA 1,7 → 2,0; nếu muốn dư địa, dùng `LOUDNORM_TP=-2.5` như lần trước).
6. Bật nhãn AI theo từng nền tảng (Facebook, TikTok bật; YouTube giữ dòng TTS). Giữ nguyên dòng chân mô tả và tối thiểu một link nguồn A trên mỗi caption; không cắt hết nguồn.
7. Kiểm bản nháp sau khi nền tảng mã hoá lại 24 fps; quy ước 24 fps của repo chưa được thử đăng nháp trên cả ba app. Xem dung lượng file so với giới hạn tải (chưa đo).
8. Chọn bìa, xem crop `exports/poster.jpg` (frame 9,0 s tạo lại; hook đầy đủ + con dấu giả định); kiểm SRT hiển thị đúng và không thêm lớp phụ đề che nội dung.
9. Mở lại S6/S7/S8 (chưa kiểm link trong lượt này); đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối.
10. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
