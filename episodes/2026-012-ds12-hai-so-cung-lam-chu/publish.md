# Publish — 2026-012-ds12-hai-so-cung-lam-chu

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.

## Thông tin chung
- File đăng: `exports/2026-012-ds12-hai-so-cung-lam-chu.vi.all.mp4` (80.208s, 1925 frame, 1080x1920, **24 fps**; qa.md) · phụ đề: `captions/ds12.vi.srt` (36 cue, tuần tự, không chồng: cue 35 outro nguyên văn, cue 36 hai dòng disclaimer; xem mục "Việc con người cần làm" #6)
- Tập 12/30, "Hai cuốn sổ cùng làm chủ" (khái niệm chính: split brain; liên quan: quorum, consensus/Raft, term, fencing).
- Nhãn nội dung AI cần bật: **có** (giọng đọc TTS) — chi tiết từng nền tảng:
  - Facebook Reels: **BẬT** công cụ khai báo AI ("realistic-sounding audio digitally created") — docs/04.
  - TikTok: **BẬT** nhãn AI-generated (điều kiện bắt buộc chưa xác minh; chọn phương án an toàn) — publish-notes.
  - YouTube Shorts: theo tiêu chí hiện tại **không bắt buộc** (phim hoạt hình, không người/cảnh thật bị làm giả); vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực. (Bật thêm cũng không sai.)
- Cả ba nền tảng cho phép nội dung AI; licence TTS VieNeu v3 Turbo được phép (người làm xác nhận 2026-10-26, `series/dinh-sinh/publish-notes.md`).
- **Chân mô tả bắt buộc** (dòng "làng hư cấu" + ghi chú giọng TTS; chèn nguyên văn, cả 3 nền tảng):
  ```
  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 35). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN).
- Hashtag viết không dấu, theo quy ước ds05–ds11.
- **Không nêu con số thời gian** của máy, không nêu tên sản phẩm/công ty trong phần kể (video không có). Không nói witness, STONITH, CP/AP, cách hợp nhất dữ liệu đã lệch. Tên tác giả/nhà xuất bản tài liệu chỉ xuất hiện ở dòng "Nguồn".
- **Ảnh bìa / thumbnail:** khung 0.0s là nét phác (theo thiết kế). Chọn bìa thủ công ở khoảng **2.0s** (qa.md: hook đạt từ 1s): plaque "HAI SỔ CHÍNH", hai nhà với hai biển "Sổ chính", hai ấn đỏ, ông Lành giơ bút.

### Nguồn (từ `research/sources.md`, ID đúng như script; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S1 | **A** | Ongaro & Ousterhout — In Search of an Understandable Consensus Algorithm (Raft paper) | caption (cả 3), pin comment |
| S2 | B | Unmesh Joshi (martinfowler.com) — Patterns of Distributed Systems: Majority Quorum | caption (cả 3), pin comment |
| S3 | B | Unmesh Joshi (martinfowler.com) — Patterns of Distributed Systems: Generation Clock | caption Facebook, YouTube, pin comment |
| S4 | B | Martin Kleppmann — How to do distributed locking (fencing token) | YouTube, pin comment |
| S5 | **A** | PostgreSQL 18 Docs — 26.3 Failover (tài liệu về primary cũ không biết mình đã mất vai) | YouTube, pin comment |
| S6 | **A** | Microsoft Learn — Understand cluster and pool quorum (quorum ngăn split-brain) | YouTube, pin comment |

- Caption TikTok chỉ dẫn S1, S2 (ngắn); Facebook dẫn S1, S2, S3; YouTube và pin comment dẫn đủ S1–S6. Hạng B (S2, S3, S4) được ghi rõ trong mô tả YouTube.
- Người đăng mở lại link trước khi dán.
- Bám nội dung đã fact-check (passed, re-check v2.2), không thêm khẳng định mới:
  - split brain: hai nơi cùng tưởng mình là chính, hay xảy ra khi mạng bị chia cắt (S6, S5);
  - quorum: ở đây là quá nửa số phiếu, năm thì cần ba (S2, S1); hai nhóm quá nửa luôn có ít nhất một người chung; mỗi người chỉ bầu một lần mỗi khoá nên mỗi khoá có nhiều nhất một chủ (S1);
  - consensus (đồng thuận): nhiều máy cùng đi tới một quyết định; ở Raft, máy không bầu cho máy có log cũ hơn mình (S1);
  - term: số khoá, tăng sau mỗi lần bầu; nơi nhận soi term, lệnh mang term cũ bị từ chối = fencing (nghĩa rộng; S1, S3, S4);
  - cái giá: mất quá nửa thì không bầu được ai, phần còn lại ngừng nhận ghi (S1, S6);
  - khác với làng: trong Raft mỗi dòng ghi cũng phải chép tới quá nửa số máy mới tính là xong (S1).
- "Thiếu dòng hơn" là cách nói gọn (nit fact-check v2.1): Raft so term và index của entry cuối, không đếm dòng (S1). Mô tả YouTube/Facebook có câu ghi chú này.
- "Hai nghìn người", ngày 1/3/10, năm người giữ sổ, ông Lành, bác Thiết, Cam, nợ là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật.
- Câu kết "Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ." là `OPINION` (câu kết series, đúng về kỹ thuật).

## TikTok
- **vi** — Caption:
  ```
  Ông Lành về nhà, cầm bút lên, và làng có hai sổ chính. Trong hệ thống, chuyện hai nơi cùng tưởng mình là chính gọi là split brain. Cách chống là đa số (quorum), ở đây là quá nửa số phiếu: năm thì cần ba. Hai nhóm quá nửa luôn có ít nhất một người chung, và mỗi người chỉ bầu một lần mỗi khoá, nên mỗi khoá có nhiều nhất một chủ. Số khoá là term; nơi nhận từ chối lệnh mang term cũ (fencing). Cái giá: mất quá nửa thì không bầu được ai, phần còn lại ngừng nhận ghi. Nguồn: Raft paper (Ongaro & Ousterhout) https://raft.github.io/raft.pdf ; Majority Quorum (martinfowler.com) https://martinfowler.com/articles/patterns-of-distributed-systems/quorum.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #splitbrain #quorum #raft #systemdesign #kysuphanmem
  ```
  Hashtag (6): #chuyenlangdinhsinh #splitbrain #quorum #raft #systemdesign #kysuphanmem
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈77 ký tự, dưới 100): `Hai cuốn sổ cùng làm chủ — split brain và quorum (Chuyện làng Đình Sinh #12)`
  - Ngắn hơn nếu cần: `Hai sổ chính, một chủ — split brain và quorum`.
- Mô tả:
  ```
  Làng Đình Sinh có hai nghìn người. Nước rút, ông Lành về nhà cầm bút lên ghi tiếp sổ cũ, trong khi ở đình đã có người ghi sổ chính. Không ai báo ông Lành. Mười ngày sau, nợ bác Thiết mỗi sổ một số. Làng giữ năm bản sổ, năm người giữ; muốn làm sổ chính phải được ba trong năm người bầu, sổ ai thiếu dòng hơn sổ mình thì không bầu; mỗi lần bầu, bìa sổ ghi số khoá mới và trang mang khoá cũ bị trả về. Cái giá: phải chờ đủ ba phiếu.

  Video nói về: trong hệ thống, chuyện hai nơi cùng tưởng mình là chính gọi là split brain. Cách chống là đa số (quorum), ở đây là quá nửa số phiếu: năm thì cần ba. Hai nhóm quá nửa luôn có ít nhất một người chung, và mỗi người chỉ bầu một lần mỗi khoá, nên mỗi khoá có nhiều nhất một chủ. Nhiều máy cùng đi tới một quyết định như thế gọi là consensus (đồng thuận); ở Raft, máy không bầu cho máy có log cũ hơn mình. Số khoá chính là term, tăng sau mỗi lần bầu; nơi nhận soi term và từ chối lệnh mang term cũ, đó là fencing. Cái giá: mất quá nửa thì không bầu được ai, phần còn lại phải ngừng nhận ghi. Khác với làng ở chỗ: trong Raft, mỗi dòng ghi cũng phải chép tới quá nửa số máy mới tính là xong.

  Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ.

  Lưu ý: số dân (hai nghìn người), ngày 1/3/10, năm người giữ sổ và câu chuyện trong phim là minh hoạ, không phải số liệu thật. "Thiếu dòng hơn" là cách nói gọn: Raft so term và index của entry cuối trong log, không đếm số dòng. Video chỉ giới thiệu khái niệm, không phải hướng dẫn cấu hình hay chọn sản phẩm.

  Nguồn tham khảo (S2, S3, S4 là nguồn hạng B):
  - Ongaro & Ousterhout, In Search of an Understandable Consensus Algorithm (Raft paper): https://raft.github.io/raft.pdf
  - Unmesh Joshi, Patterns of Distributed Systems: Majority Quorum: https://martinfowler.com/articles/patterns-of-distributed-systems/quorum.html
  - Unmesh Joshi, Patterns of Distributed Systems: Generation Clock: https://martinfowler.com/articles/patterns-of-distributed-systems/generation.html
  - Martin Kleppmann, How to do distributed locking (fencing token): https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html
  - PostgreSQL 18 Docs, 26.3 Failover: https://www.postgresql.org/docs/current/warm-standby-failover.html
  - Microsoft Learn, Understand cluster and pool quorum: https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/quorum

  Chuyện làng Đình Sinh, tập 12/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #splitbrain #quorum #raft #systemdesign #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #splitbrain #quorum #raft #systemdesign #Shorts
- Phụ đề: tải `captions/ds12.vi.srt` (phụ đề cháy đã có). Cue 36 (disclaimer) hiện ghi 78.12–80.148 nhưng trên hình disclaimer hiện từ ≈75.8 (qa.md lỗi #3); cue 35 và 36 tuần tự, không chồng. Nếu muốn khớp hình, người sửa mốc cue 36 thành start ≈75.80 trước khi tải lên (không làm trong bước này).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Ông Lành về nhà, cầm bút lên, và làng có hai sổ chính. Không ai báo ông Lành rằng sổ chính giờ ở đình; mười ngày sau, nợ bác Thiết mỗi sổ một số. Làng giữ năm bản sổ, muốn làm sổ chính phải được ba trong năm người bầu, sổ ai thiếu dòng hơn sổ mình thì không bầu. Cái giá: phải chờ đủ ba phiếu.

  Trong hệ thống, chuyện hai nơi cùng tưởng mình là chính gọi là split brain. Cách chống là đa số (quorum), ở đây là quá nửa số phiếu: năm thì cần ba. Hai nhóm quá nửa luôn có ít nhất một người chung, và mỗi người chỉ bầu một lần mỗi khoá, nên mỗi khoá có nhiều nhất một chủ. Ở Raft, máy không bầu cho máy có log cũ hơn mình. Số khoá là term; nơi nhận từ chối lệnh mang term cũ, đó là fencing. Mất quá nửa thì không bầu được ai, phần còn lại ngừng nhận ghi. Khác với làng: trong Raft, mỗi dòng ghi cũng phải chép tới quá nửa số máy mới tính là xong.

  Tập 12/30 "Chuyện làng Đình Sinh". Số dân (hai nghìn người), ngày 1/3/10 và câu chuyện trong làng là minh hoạ, không phải số liệu thật; "thiếu dòng hơn" là cách nói gọn (Raft so term và index của entry cuối).

  Nguồn: Raft paper (Ongaro & Ousterhout) https://raft.github.io/raft.pdf · Majority Quorum, martinfowler.com https://martinfowler.com/articles/patterns-of-distributed-systems/quorum.html · Generation Clock, martinfowler.com https://martinfowler.com/articles/patterns-of-distributed-systems/generation.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #splitbrain #quorum #raft #systemdesign
  ```
  Hashtag (5): #chuyenlangdinhsinh #splitbrain #quorum #raft #systemdesign
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Hệ thống bạn đang làm có chỗ nào hai nơi cùng nhận ghi không? Nếu có, bạn chặn "hai chủ" bằng cách nào: bầu theo đa số (quorum), đánh số khoá và từ chối số cũ (fencing), hay cách khác? Vì sao?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: Raft paper https://raft.github.io/raft.pdf (S1); Majority Quorum https://martinfowler.com/articles/patterns-of-distributed-systems/quorum.html (S2, hạng B); Generation Clock https://martinfowler.com/articles/patterns-of-distributed-systems/generation.html (S3, hạng B); Kleppmann, fencing token https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html (S4, hạng B); PostgreSQL, Failover https://www.postgresql.org/docs/current/warm-standby-failover.html (S5); Microsoft Learn, quorum https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/quorum (S6). Số người, ngày 1/3/10 và câu chuyện trong phim chỉ là minh hoạ.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng.)

## Gợi ý tập tiếp theo
- **Tập 13 — "Đường đứt giữa hai xóm"** (đúng dòng teaser trên hình "Tập sau: Đường đứt giữa hai xóm" và `series/dinh-sinh/outline.md` hàng 13). Chỉ nhắc đúng tên tập, không tiết lộ nội dung/khái niệm vì chưa nằm trong tập này. Có thể thêm cuối pin comment: "Tập sau: Đường đứt giữa hai xóm". Đối chiếu tên/số tập với outline trước khi nhắc.

## Việc con người cần làm trước khi đăng
1. **[ĐIỀU KIỆN QA] Nghe tai trước khi đăng** (qa.md "CHƯA kiểm được" #1; QA không nghe được audio, chỉ có ASR Whisper không ổn định):
   - **"term"** (nhịp 11, ≈53–56s, 3 lần): ASR nghe "thơm" 3/3 lần ở cả bản mix và bản sạch (vo.json `asr_diffs` cũng ghi vậy), dù `pronunciation.tsv` ghi ok. Nếu nghe sai: đổi `tts_text` / `pronunciation.tsv`, tạo lại nhịp 11, dựng lại, QA lại phần đó.
   - **"log"** (nhịp 10, ≈49–52s): ASR nghe "lóc"; tsv ghi `ear-ok` (người đã chọn cách đọc 1). Nghe lại trong ngữ cảnh "máy có log cũ hơn mình". Nếu lạ tai: tạo lại nhịp 10.
   - **"Khác với làng ở chỗ"** (nhịp 13, ≈63.4–65.7s): ASR không ổn định (bản sạch không ra cụm này; bản mix thêm "Khi" ở đầu). Có tiếng ở 0–2s đầu nhịp; xác nhận đọc đúng cụm, không có tiếng thừa. Nếu sai: tạo lại nhịp 13.
   - Nghe nhanh để xác nhận: split brain, quorum, consensus, Raft, fencing, "Follow" (outro 75.66s); nhịp ngắt câu; **một** tiếng mõ ở 30.33s (đúng một lần); nhạc không lấn lời; SFX không gắt.
   - Nếu thuật ngữ bị đọc lệch rõ rệt thì **không đăng**, báo lại để TTS lại.
2. **Bật nhãn AI** khi đăng theo mục "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
3. **Xem chạy liền trên điện thoại thật** (khung UI TikTok/Reels/Shorts): QA mới xem khung 1s và khung dày, chưa xem chuyển động; kiểm lật mặt sau ≈30.1–30.6s và lật về ≈68.5–69.0s, safe zone, hook 3s đầu hiểu được khi tắt tiếng, teaser (xóm Đông, xóm Chợ, dòng nước cắt đường, Cam) rõ ở 74–75s.
4. **Minor còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu sửa):
   - #1 (27.3–28.4s, B6d): nhãn "Khoá 1" trên tab trang bị trả về chồng lên áo người giữ sổ đình, chữ đen trên áo đen khó đọc ~1s; chip "trang "Khoá 1" → trả về" đã nói đủ ý.
   - #2 (69.0–72.0s, B14): cartouche câu kết ngắt 3 dòng ("Hai người cùng làm / chủ một cuốn sổ thì / cuốn sổ không còn chủ."), trái storyboard (2 dòng); tiền lệ ds11 được chấp nhận.
   - #3: mốc cue 36 trong SRT (xem mục YouTube Shorts).
   - #4 (43.7–45.4s, B9): chip "1 khoá → tối đa 1 chủ" xếp sát chip phía trên và phụ đề (chật nhưng đọc được).
   - #5 (67.2–68.3s, B13): dấu ✓ "xong" hiện muộn so với lời "mới tính là xong" (~0.6s).
   - info B (24–24.8s, B6): ô so sổ của ông Lành vẽ 5 vạch / ~4 vạch (storyboard yêu cầu 5/3) và có dấu "=" khi kết quả ✕; vẫn đọc được nhờ ✕ và lời đọc.
5. **Nhắc về đơn giản hoá "thiếu dòng hơn"**: đã được fact-check chấp nhận ở mức beginner (nit); mô tả YouTube và Facebook có câu ghi chú. Không xoá câu này nếu rút gọn caption, trừ khi bị giới hạn ký tự.
6. **Phụ đề SRT:** 36 cue; cue 35 (outro, 75.66–78.08) và cue 36 (disclaimer, 78.12–80.148) tuần tự. Sau khi upload, xem nền tảng hiển thị đúng chưa.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai. Loudness -14.0 LUFS, true peak -1.7 dBTP (đạt).
8. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts.
9. **Ảnh bìa:** chọn thủ công khoảng 2.0s (xem "Thông tin chung").
10. Mở lại các link nguồn trước khi dán (truy cập lần cuối 2026-10-26). Nếu muốn kênh không nêu tên tác giả/tài liệu trong caption thì bỏ dòng nguồn khỏi caption và chỉ giữ ở pin comment.
11. Kiểm caption sau khi dán còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng. qa.md (info A) yêu cầu QA kiểm lại mô tả ở bước này: `publish.md` này là bản chính thức để QA đối chiếu.
12. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
13. (Nit, không ảnh hưởng video) `fact-check.md` header vẫn ghi "script v1" (các mục re-check v2, v2.1, v2.2 đã có bên dưới); dòng đầu `script.vi.md` ghi "~321 âm tiết" (fact-check v2.1 ghi 322).
