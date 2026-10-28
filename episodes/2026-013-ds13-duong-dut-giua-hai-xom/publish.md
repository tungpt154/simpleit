# Publish — 2026-013-ds13-duong-dut-giua-hai-xom

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-013-ds13-duong-dut-giua-hai-xom.vi.all.mp4` (86.000s, 2064 frame, 1080x1920, **24 fps**) · phụ đề: `captions/ds13.vi.srt` (39 cue: cue 38 outro nguyên văn, cue 39 hai dòng disclaimer; xem mục "Việc con người làm trước khi đăng" #8).
- Tập 13/30, "Đường đứt giữa hai xóm" (khái niệm chính: network partition và định lý CAP; liên quan: consistency, availability, "chọn 2 trong 3" dễ gây hiểu sai, chọn theo từng thao tác, đối chiếu và bù sai sót, timeout).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS). Từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 38). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds11.
- Không nêu con số kỹ thuật (video cố ý bỏ). Không gắn nhãn CP/AP cho hệ nào, không nêu tên sản phẩm/công ty trong phần kể. Tên tác giả/tài liệu chỉ xuất hiện ở dòng "Nguồn".
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế). Chọn bìa thủ công ở khoảng **2.0s**: plaque "BÁN TIẾP / hay ngừng?", bà Hai sau quầy, hàng người dài, con đường bị nước cắt khoanh đỏ.

### Nguồn (từ `research/sources.md`, ID đúng như script; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Eric Brewer, "CAP Twelve Years Later: How the 'Rules' Have Changed", IEEE Computer 45(2), 2012 (bản PDF: https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf) | caption (cả 3), pin comment |
| S2 | B | Martin Kleppmann, "Please stop calling databases CP or AP", 2015 (https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html) | caption (YouTube, Facebook), pin comment |
| S3 | **A** | Seth Gilbert & Nancy Lynch, "Perspectives on the CAP Theorem", IEEE Computer 45(2), 2012 (bản PDF: https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf) | caption (cả 3), pin comment |

- Caption TikTok dẫn S1, S3 (hạng A, ngắn); Facebook và YouTube dẫn S1, S2, S3 (S2 là hạng B, ghi rõ). S4 (Vogels) có trong `research/sources.md` nhưng không dùng trong script, không đưa vào caption.
- Người đăng mở lại link trước khi dán (bản PDF S1 là bản lưu ở trang môn học; bản InfoQ từng trả HTTP 405).
- Bám nội dung đã fact-check (passed, re-check v2.3), không thêm khẳng định mới:
  - network partition (phân mảnh mạng): đường nối giữa hai nhóm máy bị đứt (S1, S2);
  - định lý CAP: khi đang có partition, không thể vừa luôn trả lời (availability) vừa luôn đúng như chỉ có một bản dữ liệu (consistency) (S3, S2); "C" của CAP không phải "C" của ACID (S2);
  - bên nào vẫn nhận ghi thì hai bên lệch nhau; muốn không lệch, một bên phải tạm từ chối (S1);
  - "chọn 2 trong 3" dễ gây hiểu sai; mạng đứt hay không, mình không được chọn; lúc đường thông, CAP không bắt bỏ C hay A, dù có hệ thống vẫn nới C cho nhanh (S1, S2);
  - có thể chọn khác nhau cho từng việc: mở có giới hạn hoặc dừng hẳn; đường thông thì đối chiếu, bù sai sót (S1);
  - khác với làng: máy không thấy "con nước", chỉ thấy bên kia chậm trả lời, và tự đặt hạn bao lâu thì coi là đứt (S1).
- "Ba nghìn người", "mười bao / hai mươi bao", "mỗi nhà một đấu", giờ đầu / buổi chiều / ngày thứ hai, bà Hai, Cam, cụ Bá, nước cắt đường là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Trong máy, ngưỡng "coi là đứt" do người thiết kế đặt, không phải con số cố định.
- Câu kết "Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa." là `OPINION` (câu kết series, đúng về kỹ thuật).

## TikTok
- **vi** — Caption:
  ```
  Nước cắt con đường duy nhất giữa kho gạo và quầy bà Hai: bán tiếp thì có thể bán quá số gạo trong kho, ngừng bán thì sổ đúng nhưng dân phải chờ. Trong hệ thống, đường đứt giữa hai nhóm máy gọi là network partition. Định lý CAP nói: khi đang có partition, không thể vừa luôn trả lời (availability) vừa luôn đúng như chỉ có một bản dữ liệu (consistency). Câu "chọn 2 trong 3" dễ gây hiểu sai: mạng đứt hay không, mình không được chọn. Mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn; đường thông thì đối chiếu, bù sai sót. Nguồn: Brewer, CAP Twelve Years Later (IEEE Computer, 2012); Gilbert & Lynch, Perspectives on the CAP Theorem (2012).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem #hocit
  ```
  Hashtag (6): #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem #hocit
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈80 ký tự, dưới 100): `Khi mạng bị chia cắt: định lý CAP qua chuyện bà Hai (Chuyện làng Đình Sinh #13)`
  - Ngắn hơn nếu cần: `Mạng đứt thì chọn đúng hay mở cửa? — định lý CAP`.
- Mô tả:
  ```
  Làng Đình Sinh có ba nghìn người. Kho gạo ở xóm Đông, quầy bà Hai ở xóm Chợ; bán bao nào, Cam chạy sang trừ sổ kho. Một đêm mưa, nước cắt con đường duy nhất. Bán tiếp thì có thể bán quá số gạo trong kho; ngừng bán thì sổ luôn đúng nhưng dân phải chờ. Cụ Bá quyết: tuỳ việc. Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau; giấy mua bán ruộng thì dừng, đợi thông đường. Cái giá: có nhà mua thiếu, có việc phải chờ.

  Video nói về: trong hệ thống, đường đứt giữa hai nhóm máy gọi là network partition (phân mảnh mạng: mạng bị chia cắt). Định lý CAP nói: khi đang có partition, không thể vừa luôn trả lời (availability) vừa luôn đúng như chỉ có một bản dữ liệu (consistency). Bên nào vẫn nhận ghi thì hai bên sẽ lệch nhau; muốn không lệch, một bên phải tạm từ chối. Câu "chọn 2 trong 3" dễ gây hiểu sai: mạng đứt hay không, mình đâu được chọn; và lúc đường thông, CAP không bắt mình bỏ C hay A, dù có hệ thống vẫn nới C cho nhanh. Mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn; đường thông thì đối chiếu, bù sai sót. Khác với làng ở chỗ: máy không thấy con nước, chỉ thấy bên kia chậm trả lời, và tự định chậm bao lâu thì coi là đứt.

  Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa.

  Lưu ý: số dân (ba nghìn người), "mười bao / hai mươi bao", "mỗi nhà một đấu" và câu chuyện trong phim là minh hoạ, không phải số liệu thật. Video chỉ giới thiệu khái niệm, không phải hướng dẫn thiết kế hay chọn sản phẩm; không gắn nhãn CP/AP cho hệ thống nào.

  Nguồn tham khảo (S2 là nguồn hạng B):
  - S1: Eric Brewer, CAP Twelve Years Later: How the "Rules" Have Changed, IEEE Computer, 2012: https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf
  - S3: Seth Gilbert & Nancy Lynch, Perspectives on the CAP Theorem, IEEE Computer, 2012: https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf
  - S2: Martin Kleppmann, Please stop calling databases CP or AP, 2015: https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html

  Chuyện làng Đình Sinh, tập 13/30. Tập sau: Cuốn sổ dày quá.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem #Shorts
- Phụ đề: tải `captions/ds13.vi.srt` (phụ đề cháy đã có). Cue 39 (disclaimer) cùng mốc bắt đầu 01:21,300 với cue 38 (outro), hai cue chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 39 khỏi file tải lên (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Nước cắt con đường duy nhất giữa kho gạo và quầy bà Hai. Bán tiếp thì có thể bán quá số gạo trong kho; ngừng bán thì sổ luôn đúng nhưng dân phải chờ. Cụ Bá quyết: tuỳ việc. Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau; giấy mua bán ruộng thì dừng, đợi thông đường.

  Trong hệ thống, đường đứt giữa hai nhóm máy gọi là network partition (phân mảnh mạng). Định lý CAP nói: khi đang có partition, không thể vừa luôn trả lời (availability) vừa luôn đúng như chỉ có một bản dữ liệu (consistency). Câu "chọn 2 trong 3" dễ gây hiểu sai: mạng đứt hay không, mình đâu được chọn; lúc đường thông, CAP không bắt mình bỏ C hay A. Mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn; đường thông thì đối chiếu, bù sai sót.

  Khác với làng: máy không thấy con nước, chỉ thấy bên kia chậm trả lời, và tự định chậm bao lâu thì coi là đứt.

  Tập 13/30 "Chuyện làng Đình Sinh". Số dân (ba nghìn người), "mười bao / hai mươi bao", "mỗi nhà một đấu" và câu chuyện trong làng là minh hoạ, không phải số liệu thật. Tập sau: Cuốn sổ dày quá.

  Nguồn: Brewer, CAP Twelve Years Later, IEEE Computer 2012 https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf · Gilbert & Lynch, Perspectives on the CAP Theorem, 2012 https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf · Kleppmann, Please stop calling databases CP or AP (hạng B) https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Trong hệ thống bạn đang làm, khi hai phần không nói chuyện được với nhau, từng thao tác được xử lý ra sao: vẫn nhận ghi rồi đối chiếu sau, hay tạm từ chối để giữ đúng? Có thao tác nào bạn chọn khác với phần còn lại không, và vì sao?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Brewer, CAP Twelve Years Later https://sites.cs.ucsb.edu/~rich/class/cs293b-cloud/papers/brewer-cap.pdf (S1); Gilbert & Lynch, Perspectives on the CAP Theorem https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf (S3); Kleppmann, Please stop calling databases CP or AP https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html (S2, hạng B). Số người, số bao, "mỗi nhà một đấu" và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng, và không gắn nhãn CP/AP cho sản phẩm cụ thể.)

## Gợi ý tập tiếp theo
- **Tập 14 — "Cuốn sổ dày quá"** (đúng dòng teaser cuối video "Tập sau: Cuốn sổ dày quá"). Chỉ nhắc đúng tên tập, không tiết lộ nội dung vì chưa có kịch bản đã fact-check. Đối chiếu tên/số tập với `series/dinh-sinh/outline.md` trước khi nhắc.

## Việc con người làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai** (qa.md vòng 1: PASSED có điều kiện; QA không nghe được audio, chỉ có ASR không ổn định). Nếu lỗi nghe thấy rõ thì **không đăng**, báo lại để tạo lại VO:
   - **"CAP" nhịp 8 (≈39.2s) và nhịp 10 (≈58s):** có đọc "xi-ây-pi" nhất quán không? ASR nghe nhịp 8 là "cip", nhịp 10 là "cap". Đọc thành "cap/cip" kiểu từ tiếng Anh là major: đổi `tts_text`/`pronunciation.tsv`, tạo lại nhịp, QA lại. Nghe luôn cách đọc chữ cái "C", "A" (nhịp 10 ≈58s, ASR nhiễu "C2A").
   - **"phải phải" nhịp 10 (≈53.2–53.6s):** ASR hai lần độc lập đều nghe "…3 phải phải dễ gây hiểu sai". Có lắp/lặp thật không? Nếu có là major: tạo lại nhịp 10.
   - **Đầu câu nhịp 13 (74.56–75.0s):** "Khi đường đứt" có bị nuốt/cắt đầu không (ASR: "vì đường đứt").
   - **Hình cuốn sổ dày ở teaser (77.5–80.7s):** QA thấy khối xanh lục bo tròn giống bảng xanh/màn hình hơn là cuốn sổ (qa.md lỗi #2, minor); ông Lành sát mép trái. Xem trên điện thoại: có đọc ra "cuốn sổ dày" không (plaque "Cuốn sổ dày quá" giúp giảm nhẹ). Nếu không, yêu cầu motion-producer thêm gáy đỏ + lớp trang rồi dựng lại, hoặc chấp nhận.
   - Nghe thêm: tên "Làng Đình Sinh" nhịp 2 (ASR: "Tạm Minh Sinh"), "Follow" (81.3s), "network partition", "availability", "consistency", nhịp ngắt câu, đúng một tiếng mõ ≈32.98s, nhạc không lấn lời, mốc con B8 (≈42, ≈44.3), B10, B12 khớp tiếng.
2. **Bật nhãn AI** theo mục "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật** (khung UI TikTok/Reels/Shorts): hook 3s đầu hiểu được khi tắt tiếng; lật mặt sau ≈32.8s và lật về ≈74.2s; safe zone; Cam rõ ở teaser 77.5–80.7s.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #1 (43.0–47.2s): nhãn `availability` kéo tới x ≈918, vượt biên phải 900 (chữ "y" chạm).
   - #3 (38.9–39.8s): ~1s đầu B8 chỉ có plaque + phụ đề; icon "sổ một bản" hơi giống màn hình TV nhỏ.
   - #5 (76.55–77.2s): cartouche câu kết dòng 3 hiện ngắn (~0.5s đủ 3 dòng) rồi khung gần trống ~0.25s khi trượt sang teaser.
   - #6 (53.0–54.5s): nét gạch đỏ làm chữ "CHỌN 2 TRONG 3" khó đọc hơn (chủ đích, info).
5. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md yêu cầu QA kiểm lại mô tả ở bước này (qa.md mục A).
6. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.0 LUFS, true peak -1.7 dBFS (đạt).
7. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
8. **Phụ đề SRT:** 39 cue. Cue 38 (outro) và cue 39 (disclaimer) cùng bắt đầu 01:21,300 nên chồng thời gian; cue 27 (54 ký tự) và 28 dài hơn 2 dòng cháy (qa.md lỗi #4). Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 39.
9. **Ảnh bìa:** chọn thủ công khoảng 2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
11. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
