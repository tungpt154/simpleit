# Publish — 2026-104-it14-context-switching-co-ton-chi-phi

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `gates.fact_check: passed`: script v1.1 (lần kiểm 2), delta chữ trên hình và delta lần 2 (nhãn "SƠ ĐỒ MINH HOẠ") đều passed. Xem [fact-check](fact-check.md).
- `gates.qa: passed`: [QA lần 2](qa.md) (mục "QA lần 2"), 0 blocker, 0 major, minor còn lại m5, m6, m7. QA lần 1 (failed vì M1 nhịp 6) đã lỗi thời, chỉ dùng số đo của lần 2.
- `status.yaml` đang `stage: production`. **Chưa publish-ready**: còn chờ người nghe VO, xem trên điện thoại và chủ kênh chấp nhận độ lệch camera (xem "Việc con người làm trước khi đăng"). Không chuyển stage khi chưa xong.
- QA không nghe được âm thanh; ASR của producer chỉ sơ bộ. Mọi dòng trong `pronunciation.tsv` đều `ear?`.
- Giọng Hải Đăng (VieNeu TTS). Không có nhạc nền để so lấn lời. Khung giờ ở bảng dưới lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (tổng 71,86 s, lời kết thúc 69,06 s).

## Điều kiện còn mở và checklist nghe tai

Nghe liền toàn bộ video, mốc theo `vo.json` (đối chiếu storyboard, không dùng mốc ước lượng của script):

- [ ] 0,00–8,96 s (nhịp 1): "bốn lõi", "bốn mươi luồng", "bốn luồng", "CPU", "Không tự động", câu "Đây là ví dụ giả định." đọc rõ.
- [ ] 9,26–15,58 s (nhịp 2): "CPU phải đổi qua đổi lại giữa các luồng", "context switch" đọc tiếng Anh.
- [ ] 15,88–21,88 s (nhịp 3): "thanh ghi", "vị trí lệnh đang chạy dở" (ASR từng nghe "dở" thành "rở").
- [ ] 22,18–28,26 s (nhịp 4): "CPU không chạy code của bạn" (ASR từng nghe "code" thành "cốt").
- [ ] 28,56–45,15 s (nhịp 5, đoạn dài nhất 16,6 s): "cache" (từ lẻ trong en_check từng nghe ra "cards"/"cash"), "cache miss", **"lmbench" đọc "el em bench"** (ASR từng nghe "ben nail"; đưa lên đầu danh sách), "working set"; nhịp ngắt câu có đủ thở.
- [ ] 45,45–58,88 s (nhịp 6, dài 13,4 s): **"page table"** (mọi biến thể en_check đều FAIL, ASR nghe "patch"/"Paytable"), "TLB", "xoá TLB".
- [ ] 59,18–68,46 s (nhịp 7): **"CFS" đọc "C F S"** (không thành "C S S"), "Linux", "cache".
- [ ] 69,06–71,86 s: outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" không tiếng thừa cuối câu.
- [ ] Tick/khoá của hai dòng cuộn `CONTEXT SWITCH` (~12,5 s) và `CHI PHÍ TRỰC TIẾP` (~22 s) sau khi rút còn 0,4 s: nghe lại vì mix có đổi mà chưa ai nghe.
- [ ] Hiệu ứng giải mã ký tự rác của hai dòng chữ trên: xem ở **tốc độ thật**. QA không thấy khung chói và độ sáng không đột biến, nhưng cảnh này có thể trông như lỗi chữ trong chốc lát.

Nếu nghe thấy sai, tạo lại beat tương ứng rồi chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Mã tập nội bộ: IT-14 (chặng 2, hệ điều hành và phần cứng). Mã này **không** đưa vào tiêu đề hay caption.
- File: `exports/it14-context-switching-co-ton-chi-phi.vi.mp4` (tên theo qa.md; chưa mở thư mục `exports/` để đối chiếu lại). 1080×1920, **30 fps**, H.264 High yuv420p, AAC LC 48 kHz stereo. Video 73,27 s, container 73,35 s. Loudness I ≈ −14,0 LUFS (số của producer), LRA 1,8 LU, true peak −2,2 dBTP (theo qa.md, QA lần 2). Dung lượng: chưa đo.
- SRT: `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (32 cue, giống nhau theo `cmp` của QA). MP4 có sẵn phụ đề. Chữ "lmbench" giữ nguyên trong phụ đề; "el em bench" chỉ ở TTS.
- Ảnh bìa: `exports/poster.jpg`, 1080×1920, frame ở 5,4 s (hook: tiêu đề, nhãn giả định, 4 lõi và vòng 40 chấm, "4 lõi · 40 luồng", "Nhanh hơn 4 luồng?", "Không tự động"). Xem crop trên từng nền tảng trước khi chọn.
- Phong cách hình: Lemo Opuscar, `hologram-hud`. Cỡ chữ nhỏ nhất trên hình 30 px (nhãn giả định nhịp 1 và 7); nhãn phụ khác 34 px, nhãn "SƠ ĐỒ MINH HOẠ" 32 px.
- Khái niệm: context switch; lưu và nạp thanh ghi; chi phí trực tiếp và gián tiếp (cache miss, working set); luồng cùng tiến trình và khác tiến trình (page table, TLB, ASID); bộ lập lịch CFS của Linux. Phạm vi: luồng cấp hệ điều hành, không bàn goroutine hay async.
- Thời lượng: lời kết thúc ở 69,06 s, tổng 73,27 s, nằm trong mục tiêu 60–90 s của chuỗi.
- Nhãn AI:
  - Facebook Reels: **bật** khai báo AI.
  - TikTok: **bật** nhãn AI-generated.
  - YouTube Shorts: không bắt buộc (hoạt hình đồ hoạ), vẫn giữ dòng TTS trong mô tả; nếu Studio hỏi về giọng tổng hợp thì khai báo trung thực.
  - Kiểm lại giao diện và chính sách trước khi đăng; đây không phải đợt xác minh chính sách mới.
- Trên hình outro có nhãn "Giọng đọc tạo bằng TTS (AI)" (kiểm trong QA, tâm 539,5).
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không thêm dòng "tình huống giả định"; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** và dòng chân mô tả. Nguồn đầy đủ ở mô tả YouTube và comment ghim.
- Hashtag: 5–7 thẻ, không dấu, chữ thường, theo chủ đề tập; `#Shorts` viết hoa (chỉ YouTube). **Không tự đặt hashtag kênh** vì tên kênh chưa chốt.
- Số trong caption viết bằng chữ số, khớp phụ đề.
- Lịch đăng do người chọn, giờ Việt Nam. Agent không lên lịch hay đăng.

### Nguồn

ID/URL theo `research/sources.md` của tập 104, truy cập 2026-12-08 (người viết nguồn đã tải và trích văn bản). Chưa kiểm lại link khi chuẩn bị `publish.md` (không có công cụ web); người đăng mở lại từng link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | OSTEP ch.6 "Mechanism: Limited Direct Execution" — https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf | Lưu và nạp thanh ghi (gồm PC); chi phí đổi theo phần cứng |
| S2 | A | OSTEP ch.19 "Paging: Faster Translations (TLBs)" — https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf | Đổi tiến trình: bản dịch trong TLB chỉ đúng cho một tiến trình, xoá TLB hoặc dùng ASID |
| S3 | A | OSTEP ch.26 "Concurrency: An Introduction" — https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf | Đổi giữa hai luồng cần context switch; luồng cùng tiến trình không đổi page table |
| S4 | A | McVoy và Staelin, lmbench (USENIX 1996), mục 6.6 — https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf | Định nghĩa context switch; tổng kích thước lớn hơn cache thì mỗi lần chuyển kèm cache miss |
| S5 | A | Linux kernel docs, CFS Scheduler — https://www.kernel.org/doc/html/latest/scheduler/sched-design-CFS.html | CFS tránh "over-schedule" để khỏi "trash the cache" |

### Bám fact-check

- **Không** viết số µs/ms, "N lần", "%" hay độ chậm cụ thể. Không dùng số 6 µs năm 1996 hay "sub-microsecond" của S1.
- "4 lõi, 40 luồng" là **ví dụ giả định**, không phải đo đạc; caption phải nói rõ, không kèm thời gian. Không được nói "chậm hơn", chỉ "không tự động nhanh hơn" hoặc "chưa chắc nhanh hơn".
- Suy luận "nhiều luồng chạy được hơn số lõi thì phải đổi qua lại, và mỗi lần đổi có chi phí" là suy luận có cơ sở (S3, S4), không phải câu nguyên văn của nguồn. Nói định tính, không chốt tuyệt đối.
- Cache miss dùng "có thể". lmbench: nếu tổng vùng dữ liệu của các tiến trình đang đổi qua lại (working set) lớn hơn cache thì mỗi lần chuyển kèm cache miss; nếu vừa cache thì gần như không. Không nói "luôn flush cache".
- Luồng cùng tiến trình "thường" nhẹ hơn, vì không đổi page table. Không nêu hệ số. Đổi sang tiến trình khác: TLB không còn đúng; một cách là xoá TLB, một số phần cứng dùng ASID. Không nói "luôn flush TLB".
- "CFS" chỉ nói **bộ lập lịch CFS** theo tài liệu kernel.org, không nói "toàn bộ Linux hiện nay" hay "kernel Linux". Trang S5 ghi CFS đang nhường chỗ cho EEVDF, nên không khẳng định cho kernel mới.
- Chi phí "tuỳ phần cứng và khối lượng công việc". Không thêm "hệ điều hành" như yếu tố.
- Không bàn thuật toán lập lịch, goroutine, green thread, async, Windows hay macOS. Không nói "chuyển luồng khi chờ I/O là có lợi" (chưa có nguồn).
- Cảnh 3 (hàng thanh ghi) và cảnh 5 (ô cache) là sơ đồ minh hoạ, số hàng và số ô không đại diện CPU thật.
- Tập không có OPINION hay EXPERIENCE. Nếu thêm câu ý kiến vào caption, mở bằng "Theo mình" và gắn nhãn đúng quy ước; bản này không thêm.

## TikTok

Tiêu đề: **Context Switching có tốn chi phí?**

Caption vi:

```text
Máy 4 lõi mà chạy 40 luồng (ví dụ giả định): nhanh hơn 4 luồng không? Không tự động. Mỗi lần CPU đổi luồng, hệ điều hành lưu và nạp lại thanh ghi, và cache có thể phải nạp lại từ bộ nhớ. Chi phí tuỳ phần cứng và khối lượng công việc.

Nguồn hạng A: lmbench (USENIX 1996) https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#hedieuhanh #contextswitch #cpu #cache #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Context Switching có tốn chi phí?** (33 ký tự)

Biến thể: **Context switch có tốn chi phí? Vì sao 40 luồng chưa chắc nhanh hơn 4** (kiểm độ dài khi dán, dưới 100 ký tự)

Mô tả vi:

```text
Giả sử một máy có 4 lõi và bạn cho chạy 40 luồng tính toán (ví dụ giả định, không có số đo thời gian). Có nhanh hơn 4 luồng không? Không tự động.

Khi số luồng chạy được nhiều hơn số lõi, CPU phải đổi qua đổi lại giữa các luồng; mỗi lần đổi gọi là context switch. Hệ điều hành lưu thanh ghi của luồng cũ (gồm vị trí lệnh đang chạy dở) rồi nạp thanh ghi của luồng mới. Đó là chi phí trực tiếp: lúc ấy CPU không chạy code của bạn.

Chi phí thứ hai khó thấy hơn là cache. Cache còn dữ liệu của luồng cũ nên luồng mới có thể phải nạp lại từ bộ nhớ (cache miss). Theo bài đo lmbench, nếu tổng vùng dữ liệu của các tiến trình đang đổi qua lại (working set) lớn hơn cache thì mỗi lần chuyển đều kèm cache miss; nếu vừa cache thì gần như không.

Đổi giữa các luồng cùng một tiến trình thường nhẹ hơn vì dùng chung không gian địa chỉ, không cần đổi page table. Đổi sang tiến trình khác thì bản dịch địa chỉ trong TLB không còn đúng; một cách xử lý là xoá TLB, một số phần cứng dùng ASID để giữ lại. Bộ lập lịch CFS của Linux cũng chủ ý tránh đổi quá dày để khỏi làm hỏng cache.

Vì vậy 40 luồng chưa chắc nhanh hơn 4; chi phí tuỳ phần cứng và khối lượng công việc. Video nói về luồng cấp hệ điều hành, không bàn goroutine hay async. Sơ đồ chỉ để minh hoạ, không đại diện CPU thật.

Nguồn:
S1 — OSTEP ch.6: https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf
S2 — OSTEP ch.19 (TLB): https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf
S3 — OSTEP ch.26: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf
S4 — lmbench (USENIX 1996): https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf
S5 — Linux kernel docs, CFS Scheduler: https://www.kernel.org/doc/html/latest/scheduler/sched-design-CFS.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#hedieuhanh #contextswitch #cpu #cache #laptrinh #Shorts
```

Upload `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề (MP4 đã có phụ đề cháy). Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Tiêu đề: **Đổi luồng có tốn chi phí không?**

Caption vi:

```text
Máy 4 lõi, 40 luồng tính toán (ví dụ giả định): chưa chắc nhanh hơn 4 luồng. Mỗi lần đổi luồng, hệ điều hành phải lưu và nạp lại trạng thái, và cache có thể bị nguội nên luồng mới phải nạp lại từ bộ nhớ. Đổi giữa các luồng cùng tiến trình thường nhẹ hơn vì không đổi page table. Chi phí tuỳ phần cứng và khối lượng công việc.

Nguồn hạng A: lmbench https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf
Đọc thêm: OSTEP ch.26 https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#hedieuhanh #contextswitch #cpu #cache #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Máy có 4 lõi mà chạy 40 luồng tính toán thì có nhanh hơn 4 luồng không? Bạn nghĩ chi phí nào sẽ tăng lên đầu tiên?**

Nội dung ghim:

> Chưa chắc. Khi số luồng chạy được nhiều hơn số lõi, CPU phải đổi qua đổi lại giữa các luồng, và mỗi lần đổi có chi phí trực tiếp (hệ điều hành lưu và nạp thanh ghi) lẫn gián tiếp (cache có thể phải nạp lại từ bộ nhớ). Mức độ tuỳ phần cứng và khối lượng công việc, nên video không đưa con số; 4 lõi và 40 luồng chỉ là ví dụ giả định. Nguồn A: S4 https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf ; S3 https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf ; S5 https://www.kernel.org/doc/html/latest/scheduler/sched-design-CFS.html .

Lưu ý trả lời comment:

- Giữ giọng định tính. Không đưa con số µs/ms, "N lần" hay % khi chưa có nguồn hoặc phép đo của chính bạn. Nếu người xem nêu số của họ, nói rõ đó là số trên máy và khối lượng của họ.
- Không nói "CFS là cách Linux hiện nay làm" hay "luôn flush TLB/cache". Nếu được hỏi về EEVDF, goroutine, async: nói tập chưa bàn và chưa có nguồn trong video.
- Nếu người xem kể trường hợp công việc thật, không trích tên công ty, khách hàng hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Gợi ý, chưa sản xuất, không hứa ngày phát hành. Theo backlog (chặng 2 của series IT): sau IT-14 là **IT-15 "Deadlock xảy ra khi nào?"** (các tiến trình chờ tài nguyên của nhau và không thể tiến tiếp), nối tiếp mạch process, thread và đồng bộ. Theo lịch luân phiên (§9), ngày kế sau thứ 6 (IT) là thứ 7 (AI), nên người chọn lịch cần quyết định đăng IT-15 theo tuần sau hay AI trước. [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất)

## Việc con người làm trước khi đăng

1. Nghe liền toàn bộ video theo checklist ở trên, đặc biệt "el em bench", "C F S", "cache", "page table", "TLB", "code", "bốn"/"bốn mươi", nhịp ngắt câu ở nhịp 5 (16,6 s) và nhịp 6 (13,4 s). Ghi kết quả vào `qa.md`; dòng nào còn `ear?` trong `pronunciation.tsv` thì cập nhật sau khi nghe.
2. Xem trên điện thoại từng ứng dụng (TikTok, Shorts, Reels): hook khi tắt tiếng, safe zone, phụ đề không bị che, cỡ chữ nhỏ nhất 30 px (nhãn giả định) và nhãn phụ 34 px có đọc được không.
3. Xem hiệu ứng glitch giải mã của `CONTEXT SWITCH` (~12,5–15 s) và `CHI PHÍ TRỰC TIẾP` (~21–22 s) ở tốc độ thật; xác nhận không gây khó chịu hay trông như lỗi chữ.
4. **Camera yaw lệch tạm có chủ ý (luật 10)**: nhịp 4 (23–28 s) tâm 539–545,5 và nhịp 5a (28,5–35,5 s) thanh "bộ nhớ" trôi từ tâm 494 qua 540,5 (~32,5 s) đến 562. Storyboard đã ghi chỗ lệch này, nhưng chủ kênh cần **chấp nhận** theo luật 10 (QA lần 2 xếp minor m6; có thể nâng thành major nếu áp luật nghiêm, kể cả camera). Chưa chấp nhận thì quay lại motion-producer làm yaw đối xứng.
5. Minor còn mở trong qa.md, không chặn đăng: m5 (~59 s, bệ 4 lõi nhỏ, phía dưới trống ~1 s đầu nhịp 7), m7 (~66 s, các hộp chữ nhịp 7 xếp sát nhau và sát phụ đề, cách 11 px, không chạm).
6. Xác nhận các nhãn trong hình giữ đúng cờ: `VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian)` ở 0–9,0 s và 59,0–68,75 s; `SƠ ĐỒ MINH HOẠ` ở 15,75–22,0 s và 28,25–45,25 s.
7. Mở lại S1–S5, đối chiếu từng caption không thêm số liệu, hệ số hay khẳng định tuyệt đối; đặc biệt câu CFS chỉ nói bộ lập lịch CFS và nêu nguồn kernel.org.
8. Đo dung lượng file `exports/it14-context-switching-co-ton-chi-phi.vi.mp4` và so với giới hạn tải của từng nền tảng (chưa đo, chưa kiểm). Kiểm bản sau khi nền tảng mã hoá lại 30 fps.
9. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả TTS và ít nhất một link nguồn hạng A trên mỗi caption.
10. Chọn bìa (`exports/poster.jpg`, frame 5,4 s), xem crop ba nền tảng. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
