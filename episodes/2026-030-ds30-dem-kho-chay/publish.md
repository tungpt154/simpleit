# Publish — 2026-030-ds30-dem-kho-chay

> Agent chỉ chuẩn bị. Con người kiểm tra lại và tự đăng. Chưa đăng; `status.yaml > published` để trống.
> Chỉ bản **vi**. Bản **en**: tạm dừng (xem docs/03), không soạn.
> Điều kiện đầu vào: `gates.fact_check: passed` (script v2.1, changelog v2.1); `gates.qa: passed` **có điều kiện** (qa.md vòng 1, 2026-10-29: 0 blocker, 0 major, 6 minor, 7 mục cần người nghe tai, 6 info, 3 điểm chủ series quyết Q1-Q3).

## BLOCKER: nhãn "MÙA 2" — chủ series quyết TRƯỚC KHI ĐĂNG
- Trong video có plaque **"HẾT MÙA 1 / 50 → 10.000 người"** (nhịp 14, ≈75.9s) và plaque teaser **"MÙA 2 / Làng bắt đầu buôn bán với các làng khác…"** (nhịp 15, ≈79.5-81.67s). Hai plaque này tạo **cam kết ngầm về mùa 2** với người xem.
- Nhưng **không có chữ "Mùa 2"** trong `series/` hay `docs/` (qa.md đã tìm "Mùa 2 / mùa sau / mùa tiếp / mùa thứ hai": 0 kết quả). Outline chỉ ghi "(Kết mùa 1) Làng bắt đầu buôn bán với các làng khác…". Script v2.1 tự thêm nhãn "Mùa 2:" (qa.md Q1).
- **Quyết định cần có:**
  - Nếu **chưa xác nhận có kế hoạch mùa 2: KHÔNG đăng** bản video hiện tại. Cần dựng lại hình để đổi nhãn thành "Tiếp theo:" hoặc bỏ chữ "Mùa 2" (**không cần tạo lại VO**: lời đọc "Nhưng rồi… làng bắt đầu buôn bán với các làng khác…" không có chữ "mùa 2"). Cân nhắc cả plaque "HẾT MÙA 1" (đúng với outline "mùa 1", nhưng cũng ngầm có mùa tiếp).
  - Nếu chủ series **xác nhận có kế hoạch mùa 2** và giữ nhãn: ghi lại xác nhận (vào `series/dinh-sinh/` hoặc `status.yaml`) rồi mới đăng.
- **Ràng buộc cho mọi caption/mô tả/pin comment dưới đây:** KHÔNG hứa mùa 2, KHÔNG nêu ngày, nội dung hay tên tập của mùa 2. Chỉ nhắc đúng những gì video thể hiện (tập cuối mùa 1; từ 50 đến 10.000 người). Nếu người đăng quyết giữ nhãn "Mùa 2", chỉ được nhắc **nguyên văn** câu teaser trong video, không thêm gì khác; mặc định các bản dưới đây **không nhắc**.

## Điều kiện QA: checklist nghe tai (làm sau khi blocker trên được giải quyết)
QA không nghe được audio (Whisper medium chỉ là proxy, không ổn định). Nghe thấy lỗi rõ thì **không đăng**, báo lại để tạo lại VO nhịp tương ứng.
- [ ] **QUAN TRỌNG: "ar-pi-ô" (RPO) và "ar-ti-ô" (RTO)** nhịp 10 (≈51s, ≈54.5s, ≈58s): Whisper nghe "Apo" cả ba lần, không phân biệt. Tai phải nghe **rõ hai thuật ngữ khác nhau** (p và t). **Nếu nghe giống nhau: major, phải tạo lại nhịp 10 với cách đọc khác (qa.md Q3), không đăng.**
- [ ] **"replica"** nhịp 8 (≈38s, ≈42s), **"backup"** (nhịp 7, 8, 9), **"disaster recovery"** nhịp 7 (≈33s): ASR nghe đúng, vẫn cần tai nghe tự nhiên.
- [ ] **"Trong hệ thống"** nhịp 7 (≈31.5s, **ngay sau tiếng mõ**): câu dẫn cố định của series (bible §5).
- [ ] **"Follow kênh và ấn thích để không bỏ lỡ video mới!"** (≈82.4s): nghe "Follow" tự nhiên, đúng câu outro.
- [ ] **"Làng Đình Sinh"** nhịp 2 (ASR "Lạng Bình Sinh"; phải nghe ra "Làng Đình Sinh"), **"Cụ Bá"** nhịp 6 (ASR "Búc bã"; phải nghe ra "Cụ Bá").
- [ ] **"cháy cả"** nhịp 4 (ASR "cháy cả sang xà"): kiểm không có âm thừa ở ranh giới nhịp. **"ghi nhầm"** nhịp 8 (ASR "Nghi nhầm"): phải nghe "ghi nhầm".
- [ ] **Đúng một tiếng mõ** ở 31.30s (lúc lật sang mặt sau); ngắt nhịp ở dấu "—" (nhịp 4, 6, 8, 9, 11) tự nhiên; **nhạc không lấn lời** (đặc biệt nhịp 6 và nhịp 14).
- [ ] Mốc con hình/phụ đề căn bằng silencedetect, chưa kiểm bằng tai: B6 (ba chặng), B8 (xoá, replica xoá theo), B10 (RPO/RTO), B12 (dải mốc).

## Thông tin chung
- File đăng: `exports/2026-030-ds30-dem-kho-chay.vi.all.mp4` (87.0s, 2088 frame, 1080x1920, **24 fps**, -14.0 LUFS, true peak -1.6 dBFS) · phụ đề: `captions/ds30.vi.srt` (45 cue: cue 44 outro nguyên văn, cue 45 disclaimer; xem "Việc con người làm trước khi đăng" #9). **Nếu dựng lại hình để xử lý blocker, mọi số đo trên (độ dài, mốc thời gian) phải kiểm lại.**
- Tập 30/30, "Đêm kho lương cháy" (tập cuối mùa 1; khái niệm chính: backup và disaster recovery; liên quan: replica không phải backup, RPO, RTO, test restore).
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
- Câu chốt kênh "Follow kênh và ấn thích để không bỏ lỡ video mới!" đã có trong lời đọc, phụ đề cháy và SRT (cue 44). Không lặp lại trong caption.
- Giới hạn ký tự caption TikTok/Facebook chưa xác minh (docs/04). Bản TikTok giữ ngắn nhất; tiêu đề YouTube < 100 ký tự. Nếu bị cắt: bỏ phần nguồn trước, **không bao giờ bỏ chân mô tả bắt buộc**.
- Lịch đăng dự kiến: _do người quyết định_ (YYYY-MM-DD HH:MM giờ VN), sau khi blocker được giải quyết.
- Hashtag viết không dấu, chữ thường như ds05-ds28. Nháp storyboard gồm 9 thẻ (#ChuyenLangDinhSinh #SystemDesign #Backup #DisasterRecovery #RPO #RTO #KienTrucPhanMem #Backend #HocIT); rút còn 5-6 thẻ cho gọn. Người đăng có thể đổi.
- Không nêu tên sản phẩm/công ty trong caption (video không có). Tên AWS/NIST/Google chỉ xuất hiện trong tiêu đề nguồn ở mô tả YouTube/pin comment. **Không nêu số liệu kỹ thuật:** không đưa giá trị hay đơn vị cho RPO/RTO, không nêu tần suất sao lưu khuyến nghị, không nêu số bản sao. RPO/RTO chỉ giải thích đúng như script: RPO là được phép mất tối đa bao nhiêu dữ liệu, tính từ bản sao cuối; RTO là ngừng tối đa bao lâu. Caption không lặp lại các số minh hoạ trong chuyện làng (10 ngày, 3 ngày); chỉ dùng "10.000 người" và "50" trong dòng nhìn lại mùa (đều có trên hình, ASSUMPTION).
- **Ảnh bìa / thumbnail:** khung hook (plaque "HAI CUỐN SỔ KHO / cháy trong một đêm" hiện từ ≈0.25s; kho và gian đình cháy, hai kính tròn chứa hai cuốn sổ bắt lửa ≈2.3-2.75s; khung 0.0 là trời đêm + viền vẽ dở theo thiết kế). Nên chọn bìa thủ công ở khoảng **2.5-3.0s** (cả hai sổ cháy), xem trong khung UI nền tảng.

### Nguồn (từ `research/sources.md`, ID đúng như research của tập này; truy cập lần cuối 2026-10-26)
| ID | Hạng | Nguồn | Dùng trong |
|----|------|-------|------------|
| S2 | **A** | AWS Whitepaper, "Disaster Recovery of Workloads on AWS: Business Continuity Plan (BCP)" (https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) | caption (cả 3), pin comment (định nghĩa RPO/RTO) |
| S3 | **A** | AWS Whitepaper, "Disaster Recovery of Workloads on AWS: Disaster recovery options in the cloud" (https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) | caption (cả 3), YouTube, pin comment |
| S4 | **A** | NIST SP 800-34 Rev. 1, "Contingency Planning Guide for Federal Information Systems", §3.4.2 (https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) | YouTube, pin comment (cất ngoài nơi chính) |
| S1 | B | Google SRE Book, ch. 26 "Data Integrity: What You Read Is What You Wrote" (https://sre.google/sre-book/data-integrity/) | YouTube, pin comment (replica, test restore) |

- **Lưu ý đánh số:** ID theo `research/sources.md` của **tập này** (S2, S3, S4 hạng A; S1 hạng B). Không chép ID từ tập khác.
- Người đăng mở lại link trước khi dán (kiểm tra còn mở được).
- Bám nội dung đã fact-check (passed, v2 + changelog v2.1), không thêm khẳng định mới:
  - backup và disaster recovery: sao lưu, và khôi phục sau thảm hoạ (S2, S3);
  - replica không phải backup: ghi nhầm, xoá nhầm, sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện; để cùng chỗ thì hỏng cùng lúc (S1, S3, S4);
  - backup là bản sao theo từng thời điểm (point-in-time), cất đủ xa để không chung một tai hoạ (offsite) (S3, S4);
  - RPO / RTO như mô tả ở trên; sao lưu càng thưa, càng khó giữ RPO nhỏ (S2, S3);
  - phải thử khôi phục thật (test restore) (S1, S3);
  - khác với làng: máy có thể sao lưu gần như liên tục, nhưng dữ liệu hỏng hay xoá nhầm thì vẫn phải lùi về một mốc trước lúc hỏng, và dựng lại luôn tốn thời gian (S3);
  - câu kết "Bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng." là `OPINION` (câu kết series, đúng về kỹ thuật); trong caption luôn mở bằng "Theo mình".
  - **Không** viết replica thay được backup; **không** nêu giá trị RPO/RTO chuẩn; **không** nêu nhà cung cấp hay công cụ cụ thể; **không** nhắc nội dung mùa 2.
- 10.000 người, 50 người, 10 ngày, 3 ngày, cụ Bá, chú Tào, kho lương, gian đình, làng bên là **minh hoạ/hư cấu** (ASSUMPTION), không phải số liệu thật. Độ dài hai ngoặc RPO/RTO trên trục thời gian chỉ là hình, không mang ý nghĩa tỉ lệ.

## TikTok
- **vi** — Caption:
  ```
  Kho lương cháy, bản chép để ngay cạnh cũng cháy theo. Cụ Bá lập lệ: cất bản sao ở làng bên, định rõ mất tối đa bao nhiêu và mở lại trong bao lâu, mỗi mùa thử dựng lại sổ. Trong hệ thống, đó là backup và disaster recovery. Replica không phải backup: ghi nhầm, xoá nhầm, sớm muộn replica cũng chép theo. RPO là được phép mất tối đa bao nhiêu dữ liệu, RTO là ngừng tối đa bao lâu. Theo mình, bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng. Nguồn: AWS Disaster Recovery Whitepaper (RPO, RTO).

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #backup #disasterrecovery #rpo #rto
  ```
  Hashtag (6): #chuyenlangdinhsinh #systemdesign #backup #disasterrecovery #rpo #rto
- Nhãn AI: **bật** AI-generated.
- **en** — tạm dừng.

## YouTube Shorts
- **vi** — Tiêu đề (≈75 ký tự, dưới 100): `Đêm kho lương cháy — backup khác replica thế nào? RPO, RTO và test restore`
  - Có nhãn series nếu muốn: `Backup khác replica thế nào? Đêm kho lương cháy (Đình Sinh #30)` (≈63 ký tự).
- Mô tả:
  ```
  Ở làng Đình Sinh, kho lương cháy trong một đêm, lửa bén sang gian đình cạnh đó. Sổ chính và bản chép cùng cháy, sáng ra không ai biết kho còn bao nhiêu, ai đã nhận gạo. Cụ Bá lập lệ: cứ mười ngày chép một bản sao, cất ở làng bên; định rõ mất tối đa mười ngày ghi chép, ba ngày phải mở lại kho; mỗi mùa thử dựng lại sổ. Cái giá: tốn công, tốn đường, mười ngày cuối vẫn có thể mất.

  Trong hệ thống, đây là backup và disaster recovery: sao lưu, và khôi phục sau thảm hoạ. Bản chép chạy theo sổ chính là replica, không phải backup: ghi nhầm, xoá nhầm, sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện; để cùng chỗ thì hỏng cùng lúc. Backup là bản sao theo từng thời điểm (point-in-time), cất đủ xa (offsite) để không chung một tai hoạ. RPO: được phép mất tối đa bao nhiêu dữ liệu, tính từ bản sao cuối. RTO: ngừng tối đa bao lâu. Sao lưu càng thưa, càng khó giữ RPO nhỏ. Và phải thử khôi phục thật (test restore). Khác với làng: máy có thể sao lưu gần như liên tục, nhưng dữ liệu hỏng hay xoá nhầm thì vẫn phải lùi về một mốc trước lúc hỏng, và dựng lại luôn tốn thời gian.

  Theo mình, bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng.

  Lưu ý: số dân (mười nghìn người), "mười ngày", "ba ngày" và câu chuyện trong làng đều là minh hoạ, không phải số liệu thật; video không đưa ra giá trị RPO/RTO khuyến nghị. Video chỉ giới thiệu ý tưởng, không phải hướng dẫn cấu hình sao lưu cho hệ thống của bạn.

  Nguồn tham khảo:
  - S2: AWS Whitepaper, Disaster Recovery of Workloads on AWS, Business Continuity Plan (RPO, RTO): https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html
  - S3: AWS Whitepaper, Disaster recovery options in the cloud (backup, point-in-time, test): https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - S4: NIST SP 800-34 Rev. 1, Contingency Planning Guide, mục 3.4.2 (cất bản sao offsite): https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
  - S1: Google SRE Book, ch. 26, Data Integrity: https://sre.google/sre-book/data-integrity/

  Chuyện làng Đình Sinh, tập 30/30, tập cuối mùa 1: từ năm mươi đến mười nghìn người, mỗi lần làng lớn, một chuyện mới.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #backup #disasterrecovery #rpo #Shorts
  ```
  Hashtag (6, gồm #Shorts): #chuyenlangdinhsinh #systemdesign #backup #disasterrecovery #rpo #Shorts
- Phụ đề: tải `captions/ds30.vi.srt` (phụ đề cháy đã có). Cue 44 (outro) và cue 45 (disclaimer) cùng bắt đầu 1:22.4, chồng thời gian; nếu YouTube Studio báo lỗi hoặc hiển thị chồng thì bỏ cue 45 (disclaimer đã có cháy trên hình và trong mô tả).
- Nhãn AI: không bắt buộc theo tiêu chí hiện tại; trả lời trung thực nếu Studio hỏi.
- **en** — tạm dừng.

## Facebook Reels
- **vi** — Caption:
  ```
  Kho lương cháy trong một đêm, lửa bén sang gian đình cạnh đó. Sổ chính và bản chép cùng cháy, sáng ra không ai biết kho còn bao nhiêu, ai đã nhận gạo. Cụ Bá lập lệ: cất bản sao ở làng bên, định rõ mất tối đa bao nhiêu và mở lại trong bao lâu, mỗi mùa thử dựng lại sổ. Cái giá: tốn công, tốn đường.

  Trong hệ thống, đây là backup và disaster recovery: sao lưu, và khôi phục sau thảm hoạ. Bản chép chạy theo sổ chính là replica, không phải backup: ghi nhầm, xoá nhầm, sớm muộn replica cũng chép theo, thường trước khi kịp phát hiện. Backup là bản sao theo từng thời điểm, cất đủ xa để không chung một tai hoạ. RPO là được phép mất tối đa bao nhiêu dữ liệu, tính từ bản sao cuối; RTO là ngừng tối đa bao lâu. Và phải thử khôi phục thật (test restore).

  Theo mình, bản sao chưa từng được thử mở lại chỉ là một niềm hy vọng.

  Tập 30/30 "Chuyện làng Đình Sinh", tập cuối mùa 1. Số dân, số ngày và câu chuyện trong làng là minh hoạ, không phải số liệu thật.

  Nguồn: AWS Whitepaper, Disaster Recovery of Workloads on AWS, Business Continuity Plan https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html · AWS Whitepaper, Disaster recovery options in the cloud https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

  #chuyenlangdinhsinh #systemdesign #backup #disasterrecovery #kientrucphanmem
  ```
  Hashtag (5): #chuyenlangdinhsinh #systemdesign #backup #disasterrecovery #kientrucphanmem
- Nhãn AI: **bật** công cụ khai báo AI khi đăng.
- **en** — tạm dừng.

## Câu hỏi gợi thảo luận (pin comment)
> Bản sao lưu của hệ thống bạn đang làm được cất ở đâu, cùng nơi hay khác nơi với dữ liệu chính? Và lần gần nhất bạn thử khôi phục thật từ bản sao là khi nào?

Nội dung ghim kèm (tuỳ nền tảng cho phép):
> Đọc thêm: AWS Whitepaper, Business Continuity Plan https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html (S2, hạng A; định nghĩa RPO, RTO); AWS Whitepaper, Disaster recovery options in the cloud https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html (S3, hạng A); NIST SP 800-34 Rev. 1, Contingency Planning Guide https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final (S4, hạng A); Google SRE Book, ch. 26 Data Integrity https://sre.google/sre-book/data-integrity/ (S1, hạng B). Số người, số ngày và câu chuyện trong phim chỉ là minh hoạ; video không đưa ra giá trị RPO/RTO khuyến nghị.

(Lưu ý: nếu ai kể chuyện thực tế ở comment, người quản lý kênh không trích tên công ty/khách hàng; không nêu số liệu của hệ thống cụ thể như một sự thật chung. **Không trả lời comment hỏi về mùa 2 bằng bất kỳ cam kết nào** cho tới khi chủ series quyết xong blocker ở đầu file.)

## Gợi ý tập tiếp theo
- Đây là **tập cuối (30/30) của mùa 1**: không có tập kế tiếp để đề xuất. Caption không nhắc tên tập, ngày hay nội dung nào sau tập này. Mọi thông tin về mùa sau (nếu có) do chủ series quyết, xem BLOCKER ở đầu file.
- Gợi ý nhẹ cho người quản lý kênh (không phải nội dung đăng): sau khi đăng có thể ghim danh sách phát 30 tập của mùa 1.

## Việc con người làm trước khi đăng
1. **[BLOCKER] Chủ series quyết nhãn "Mùa 2"** (xem đầu file). Chưa quyết thì không đăng. Nếu đổi nhãn: dựng lại hình nhịp 15 (và xem lại plaque nhịp 14), không cần tạo lại VO, rồi cập nhật lại số đo ở "Thông tin chung" và nhờ QA kiểm lại phần đã đổi.
2. **[ĐIỀU KIỆN QA] Nghe tai** theo checklist. Lỗi nghe thấy rõ thì không đăng. Riêng nhịp 10: nếu "ar-pi-ô" và "ar-ti-ô" nghe giống nhau là major, phải tạo lại nhịp 10 với cách đọc khác.
3. **Bật nhãn AI** theo "Thông tin chung": Facebook Reels bật; TikTok bật; YouTube Shorts không bắt buộc, khai báo trung thực nếu Studio hỏi. Kiểm lại giao diện từng nền tảng vì chính sách thay đổi (docs/04 chưa xác minh điều kiện TikTok).
4. **Xem chạy liền trên điện thoại thật, trong khung UI TikTok/Reels/Shorts:** hook 3s đầu hiểu được khi tắt tiếng; mặt sau (B7-B12, ≈31.5-71.5s); lật sang mặt sau ≈31.3s (một tiếng mõ) và lật về ≈72s; safe zone phụ đề (y ≈1305-1465).
5. **Minor/info còn mở trong qa.md** (không chặn theo kết quả QA `passed`; người quyết định chấp nhận hay yêu cầu dựng lại nhỏ, không cần tạo lại VO; QA gợi ý một lần dựng lại nhỏ cho #3, #1, #2, và #5, #6 nếu tiện, có thể gộp với việc xử lý blocker nhãn Mùa 2):
   - **#1 (B6 20.0-22.0s):** phụ đề nhịp 6 nằm ngay trên đáy cây cầu; từ ≈21.0 vòm cầu và nước chạy vào/ra sau hộp phụ đề, cầu và phụ đề đè nhau ≈30-40px. Đọc được nhưng rối. Đề xuất: nâng cầu ≈50px hoặc thu nhỏ.
   - **#2 (B8 38-46s):** dấu `≠` ở plaque "REPLICA ≠ Backup" nhỏ (≈28px), gạch chéo lệch phải, thoạt nhìn giống "=/". Ý "không phải backup" vẫn có trong VO và phụ đề. Đề xuất: phóng to dấu ≠ hoặc in "REPLICA ≠ BACKUP" cùng dòng tiêu đề. (Liên quan trực tiếp đến thông điệp chính "replica không phải backup"; nên ưu tiên sửa nếu dựng lại.)
   - **#3 (B12 62.6-64.9s):** mở nhịp 12 có ≈0.3s giấy trắng; dải mốc dày và chip "sao lưu gần như liên tục" hiện chậm ≈0.5-0.8s so với câu VO. Đề xuất: bắt đầu dải dày/chip sớm ≈0.6s.
   - **#4 (B14 78.3-79.0s):** 11 ô trong 3.1s (≈0.26s/ô), từng ô không đọc kịp (đúng ý "nhanh" của script), chỉ lưới đầy đủ thấy ≈0.7s. **Q2: chủ series quyết** giữ hay kéo dài/thu bớt ô.
   - **#5 (B7 31.48-32.0s):** ≈0.5s đầu nhịp 7 còn ghost mờ của cảnh trước (mái đình, X) trước khi plaque "BACKUP & DISASTER RECOVERY" lên rõ; người xem tắt tiếng thấy nền giấy mờ.
   - **#6 (B6, 24-31s):** plaque B6 chỉ ghi "BẢN SAO 10 NGÀY/LẦN", thiếu "→ cất ở làng bên" (ý này có ở VO, phụ đề và hình cầu).
   - **Info #7:** ô thứ 6 (bảng giá), 7 (ba mái) và 9 (hòm + ấn) ở nhịp 14 nhỏ và trừu tượng khi tách khỏi ngữ cảnh.
   - **Info #8:** nhãn mono `replica`, `offsite`, `restore` ≈34-40px (nhỏ hơn quy ước 44px), `database` ≈30px; vẫn đọc được nhưng nhỏ trên điện thoại.
   - **Info #9 (SRT cue 44/45):** outro (1:22.4-1:24.8) và disclaimer (1:22.4-1:26.94) bắt đầu cùng lúc, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời.
   - **Info #10:** `assets/LICENSES.md` dòng "Toàn bộ hình" ghi "tám khung nhìn lại mùa" trong khi video có **11** ô (storyboard đúng: 11). Chỉ lệch tài liệu, nên sửa cho khớp.
   - **Info #11 (B10 55-57s):** hai ngoặc RPO và RTO dài xấp xỉ nhau, người xem có thể hiểu "RPO ≈ RTO". Hình chỉ là minh hoạ, VO/chữ không nêu độ dài. **Không bình luận hay trả lời comment theo hướng RPO bằng RTO.**
   - **Info #12 (3.4s):** chuyển hook sang B2 đột ngột từ trời đen sang ngày sáng (một bước nhảy sáng), không gây nhấp nháy.
   - Info khác: header `script.vi.md` còn ghi "~90-93s" và mốc thời gian tới 93s, trong khi VO thật 84.72s (hình hết 87.0s); tài liệu lịch sử, không dùng con số 93s trong caption. Header fact-check còn "(v1)".
6. **Kiểm caption sau khi dán** còn đủ **chân mô tả bắt buộc** (hai dòng "làng hư cấu" và TTS) trên cả ba nền tảng, và **không có** chữ "mùa 2" ở bất kỳ caption/mô tả/comment nào (trừ khi chủ series đã quyết khác). qa.md yêu cầu QA kiểm lại mô tả khi có `publish.md`; việc này chưa được QA thực hiện, chuyển cho QA/người kiểm.
7. **24 fps chưa xác nhận trên nền tảng thật** (docs/04). Đăng **nháp/riêng tư** trước (TikTok draft, YouTube Shorts Private/Unlisted, Facebook Reels bản nháp), kiểm tra độ mượt sau khi nền tảng re-encode, rồi mới công khai.
8. **Safe zone** chưa xác minh với từng app: xem preview trên TikTok/Reels/Shorts (đặc biệt chip ở B10, B12 và nhãn mono nhỏ, Info #8).
9. **Phụ đề SRT:** 45 cue; xem Info #9. Sau khi upload xem nền tảng hiển thị đúng chưa; nếu lỗi, bỏ cue 45.
10. **Ảnh bìa:** chọn thủ công khoảng 2.5-3.0s (xem "Thông tin chung").
11. Mở lại các link nguồn (S1-S4) trước khi dán. Nếu muốn caption gọn, bỏ dòng "Nguồn" khỏi TikTok/Facebook và chỉ giữ ở pin comment.
12. Chọn lịch đăng; sau khi đăng, người điền URL vào `status.yaml > published`.
