# Publish — 2026-106-it16-mutex-va-semaphore-khac-nhau

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed`, `stage: production`. **Chưa publish-ready.** Không đổi stage cho tới khi người nghe xong VO (xem checklist).
- Fact-check: passed, 0 blocker, 0 major, 5 minor, kèm delta chữ trên hình (1 minor mới: vòng nét đứt nhịp 8). Xem [fact-check](fact-check.md).
- QA: lần 1 failed (M1, M2), **QA lần 2 (mới nhất) passed**, 0 major, minor m3, m7–m10 còn mở. Xem [qa, mục "QA lần 2"](qa.md). QA không nghe được âm thanh; mọi nhận định về giọng đọc là ASR và số đo máy.
- `pronunciation.tsv`: toàn bộ dòng còn `ear?`, chưa ai nghe.
- Mốc phụ đề lấy từ Whisper medium cũ, chưa chạy lại align sau lần dựng cuối (qa.md).
- Cỡ chữ code 30 px (thấp hơn 34–36 px của docs/04) đang chờ chủ kênh duyệt; chưa xem trên điện thoại.
- 24 fps theo quy ước Lemo trong docs/04, chưa thử trên từng nền tảng.

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` (VO 69,0 s, phim 70,2 s), đối chiếu storyboard. Nghe liền toàn bộ bản MP4 hiện hành trên loa điện thoại:

- [ ] 0,00–8,72 s (nhịp 1): "một người", "ba máy in", "ba người", "mutex và semaphore"; "giả định" nghe rõ.
- [ ] 9,02–16,06 s (nhịp 2): "mutex", "loại trừ tương hỗ" (ASR nghe "chứ"), "code" (ASR nghe "cốt").
- [ ] **16,36–23,48 s (nhịp 3), rủi ro lớn nhất: "POSIX" ở khoảng 17,3–18,2 s.** ASR nghe "failxex"/"failsex" và "mưu text" cho "mutex". Nếu nghe sai, tạo lại beat 3, chạy lại timing, render và QA. Không sửa phụ đề cho khớp lời đọc sai.
- [ ] 23,78–29,70 s (nhịp 4): "Python", **"with lock" khoảng 26 s** (ASR nghe "quiz log"/"QuickLog", `pronunciation.tsv` ghi ASR dính "WitLock"), "bốn luồng", "bốn trăm nghìn". Khoảng lặng 26,41–26,90 s.
- [ ] 30,00–37,68 s (nhịp 5): "semaphore", **"a-quire" hai lần** (nghe ra "acquire", không "aquire"), "release", "về không", "Semaphore ba", "ba chỗ".
- [ ] 37,98–42,86 s (nhịp 6): "tám luồng", "ba máy in giả định", "đỉnh là ba, không vượt".
- [ ] 43,16–49,08 s (nhịp 7): "database server", "Tài liệu của Python".
- [ ] 49,38–58,42 s (nhịp 8): "nhị phân" (ASR nghe "nghị"), "khởi tạo" (ASR nghe "tạ"), "bằng một", "thường nó không có chủ sở hữu", "Lock của Python cũng không có", "tuỳ thư viện". Khoảng lặng 48,92–49,46 s và 58,32–58,80 s.
- [ ] 58,72–65,60 s (nhịp 9): **"N"** phải nghe là chữ cái ("en"/"nờ" đều chưa xác nhận), "mutex cho một luồng", "đọc tài liệu thư viện bạn dùng".
- [ ] 66,20–69,00 s (outro): nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", nhãn "Giọng đọc tạo bằng TTS (AI)", hiệu ứng tắt CRT cuối phim.
- [ ] Nhạc nền không lấn lời (QA không xác định được nếu không nghe).

## Thông tin chung

- File: `exports/it16-mutex-va-semaphore-khac-nhau.vi.mp4`. Theo qa.md (QA lần 2): 1080×1920, H.264/AAC 48 kHz stereo, **24 fps**, 70,167 s video / 70,2 s audio, **−14,1 LUFS**, LRA 2,1 LU, true peak **−2,3 dBTP**. Dung lượng file chưa đo trong lượt này; chưa so với giới hạn tải của từng nền tảng.
- SRT: `captions/subtitles_vi.srt` (33 cụm, giống hệt `exports/subtitles_vi.srt` theo qa.md; cụm ngắn nhất 1,52 s, mọi dòng ≤ 30 ký tự). MP4 đã có phụ đề cháy; xem preview để tránh hiện hai lớp phụ đề. Cụm 33 (outro) không hiện trên hình vì thẻ outro thay thế.
- Giọng Hải Đăng (TTS cục bộ). Phong cách: microgame, công cụ Lemo-Opuscar. Giấy phép asset: xem `assets/LICENSES.md` và `video/CREDITS` của tập (chưa đối chiếu lại trong lượt này).
- Ảnh bìa: `exports/poster.jpg` (1080×1920, đúng frame hook theo qa.md): tiêu đề, "Ví dụ giả định", "CHỌN CÔNG CỤ!", hai khối "Phòng họp 1 chỗ → mutex" và "3 máy in 3 chỗ → semaphore". Xem crop từng nền tảng trước đăng.
- Chuỗi: IT, chặng 2 "Hệ điều hành và phần cứng". Khái niệm: mutex (loại trừ tương hỗ, vùng găng, chủ sở hữu), semaphore (bộ đếm acquire/release, giới hạn đồng thời), semaphore nhị phân. Mã tập chỉ để nội bộ, không đưa vào tiêu đề hay caption.
- Nhãn AI theo `series/tech-shorts/publish-notes.md` và docs/04: Facebook Reels **bật**; TikTok **bật AI-generated**; YouTube Shorts giữ dòng TTS trong mô tả, trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện trước đăng; đây không phải đợt xác minh chính sách mới.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không thêm dòng giả định của EXP):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** và dòng TTS. Nguồn đầy đủ ở YouTube hoặc comment ghim.
- Hashtag: 5–7 thẻ, không dấu, chữ thường; `#Shorts` viết hoa; không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không thêm benchmark, số liệu hiệu năng ("mutex nhanh hơn"), tên sản phẩm hay mô tả cài đặt theo hệ điều hành lên caption. Các số 1/3/4/8/400000 là kết quả ví dụ giả định chạy trên Python 3.9.6, không phải phép đo hệ thống.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.

### Nguồn

ID/URL theo `research/sources.md` của tập này; ngày truy cập ghi trong file đó là 2026-12-08. **Chưa kiểm link trong lượt chuẩn bị này** (không có công cụ web); người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A/B | OSTEP ch.31 "Semaphores" — https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf | Semaphore là đối tượng có giá trị nguyên, wait/post; semaphore làm khoá là binary semaphore, khởi tạo 1 |
| S2 | A/B | OSTEP ch.28 "Locks" — https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf | POSIX gọi lock là mutex, loại trừ tương hỗ |
| S3 | A | Python docs, threading — https://docs.python.org/3/library/threading.html | Lock không thuộc về luồng cụ thể; Semaphore là bộ đếm; ví dụ giới hạn kết nối database server |
| S4 | A | POSIX.1-2017, pthread_mutex_unlock — https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_mutex_unlock.html | Mutex POSIX có chủ sở hữu; mở khoá khi không phải chủ: không xác định hoặc lỗi tuỳ loại |

Nguồn chọn cho caption: S3 (hạng A, chính), S1 và S4 khi còn chỗ. S5, S6 (sem_wait, sem_post) có trong sources.md, không dùng ở caption.

### Bám fact-check

- Phòng họp 1 chỗ và 3 máy in là **tình huống giả định**; hình có cờ "Ví dụ giả định" (hook, nhịp 4–6) và VO nói "giả định". Không viết như thể có thật.
- Mutex POSIX: luồng khoá là chủ sở hữu (S4). Luồng khác mở khoá thì "không xác định, hoặc báo lỗi, tuỳ loại"; **không viết** "mở khoá bởi luồng khác luôn báo lỗi" hay "NORMAL = lỗi".
- Python `threading.Lock` **không** có chủ sở hữu: luồng bất kỳ release được (S3). Vì vậy không nói tuyệt đối "mutex luôn có chủ sở hữu"; câu đúng là "có hay không tuỳ thư viện".
- Semaphore nhị phân (khởi tạo 1) dùng được như khoá (S1); "thường không có chủ sở hữu" là suy luận có hedge. **Không viết** "Semaphore(1) tương đương Lock của Python".
- Ví dụ database của docs Python: chỉ nói "5 ô"/giới hạn số kết nối; **không viết** `Semaphore(5)` (docs dùng `BoundedSemaphore`, `maxconnections = 5`).
- Không hứa "không có lock thì ra số sai", không nói về thứ tự đánh thức, condition variable, monitor, lock-free, priority inversion.
- Câu về "biến đếm đỉnh cần thêm lock riêng" đã bị xoá khỏi VO sau fact-check; không đưa vào caption.
- Không có OPINION hay EXPERIENCE trong tập. Nếu thêm câu ý kiến vào caption, mở bằng "Theo mình" (hiện không dùng).

## TikTok

Tiêu đề (nếu app cho nhập): Mutex và Semaphore khác nhau?

Caption vi:

```text
Mutex cho 1 luồng vào vùng găng. Semaphore là bộ đếm cho tối đa N luồng cùng dùng một tài nguyên. Ví dụ giả định: phòng họp 1 chỗ và 3 máy in, kèm 2 đoạn Python chạy thử. Mutex POSIX có chủ sở hữu, còn Lock của Python thì không, nên chuyện này tuỳ thư viện.

Nguồn hạng A: Python docs https://docs.python.org/3/library/threading.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#mutex #semaphore #laptrinh #hedieuhanh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Mutex và Semaphore khác nhau?** (23 ký tự, < 100)

Biến thể: **Mutex và Semaphore khác nhau ở đâu? Ví dụ 1 chỗ và 3 chỗ** (< 100 ký tự)

Mô tả vi:

```text
Hai tình huống giả định: phòng họp chỉ 1 người mỗi lần, và 3 máy in dùng chung cho tối đa 3 người. Video dùng chúng để so sánh mutex và semaphore.

Mutex là khoá loại trừ tương hỗ: khi một luồng ở trong vùng găng, các luồng khác bị chặn ở ngoài. Semaphore là một bộ đếm: acquire làm đếm giảm, release làm đếm tăng, về 0 thì acquire phải chờ. Hai ví dụ Python chạy thử: 4 luồng cộng bộ đếm dưới with lock ra 400000, và 8 luồng giành Semaphore(3) cho đỉnh đồng thời là 3.

Về chủ sở hữu: với mutex của POSIX, luồng khoá là chủ sở hữu; luồng khác mở khoá thì hành vi không xác định hoặc báo lỗi, tuỳ loại. Lock của Python thì không có chủ sở hữu. Semaphore nhị phân (khởi tạo 1) dùng được như khoá, nhưng thường không có chủ sở hữu. Có hay không là tuỳ thư viện, nên hãy đọc tài liệu thư viện bạn dùng. Tài liệu Python cũng nêu ví dụ dùng semaphore để giới hạn số kết nối tới database server.

Nguồn:
S3 — Python docs, threading: https://docs.python.org/3/library/threading.html
S1 — OSTEP ch.31 Semaphores: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf
S4 — POSIX.1-2017 pthread_mutex_unlock: https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_mutex_unlock.html

Phòng họp, máy in và các con số trong ví dụ là minh hoạ giả định, không phải phép đo hệ thống thật. Mã Python ví dụ chạy thử trên Python 3.9.6.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#mutex #semaphore #laptrinh #hedieuhanh #python #Shorts
```

Upload `captions/subtitles_vi.srt` nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio. Bản en tạm dừng.

## Facebook Reels

Tiêu đề: Khi nào dùng mutex, khi nào dùng semaphore?

Caption vi:

```text
Phòng họp chỉ 1 người mỗi lần thì cần mutex. 3 máy in cho tối đa 3 người thì cần semaphore. Cả hai là tình huống giả định, kèm 2 ví dụ Python chạy thử. Mutex POSIX có chủ sở hữu; Lock của Python thì không. Có hay không là tuỳ thư viện, nên hãy đọc tài liệu thư viện bạn dùng.

Nguồn hạng A: Python docs https://docs.python.org/3/library/threading.html
Đọc thêm: POSIX pthread_mutex_unlock https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_mutex_unlock.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#mutex #semaphore #laptrinh #hedieuhanh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong code của bạn, chỗ nào chỉ nên cho 1 luồng vào, chỗ nào cần cho tối đa N luồng cùng dùng?**

Nội dung ghim:

> Mutex dùng khi chỉ 1 luồng được vào vùng găng; semaphore dùng khi cho tối đa N luồng cùng dùng một tài nguyên, ví dụ giới hạn số kết nối tới database server (tài liệu Python có ví dụ này). Về chủ sở hữu: mutex POSIX có, Lock của Python thì không (luồng nào cũng release được), nên có hay không là tuỳ thư viện. Phòng họp và 3 máy in trong video là giả định. Nguồn: S3 https://docs.python.org/3/library/threading.html ; S4 https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_mutex_unlock.html ; S1 https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf

Lưu ý trả lời comment: giữ hedge "thường", "tuỳ loại", "tuỳ thư viện"; không nói tuyệt đối "mutex luôn có chủ sở hữu" hay "Semaphore(1) giống hệt Lock của Python"; không so tốc độ mutex với semaphore. Nếu người xem hỏi về deadlock, dẫn sang tập về deadlock đã làm. Nếu người xem kể sự cố thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- Liên hệ nội dung: IT-15 "Deadlock xảy ra khi nào?" (đã có trong `episodes/2026-105-it15-deadlock-xay-ra-khi-nao/`, status: fact_check và qa passed, stage production). Hai tập cùng chủ đề đồng bộ luồng; có thể nhắc chéo khi khoá không được giải phóng đúng cách, nhưng không hứa nội dung IT-15 trong caption của tập này.
- Theo lịch xoay vòng (backlog §9: Thứ 6 = IT, Thứ 7 = AI), sau tập IT thì ngày kế tiếp là series AI. Tập AI cụ thể chưa xác định từ thư mục `episodes/` hiện có; người điều phối chọn theo backlog. Tập IT kế tiếp theo thứ tự backlog là IT-17 "CPU Cache nhanh đến mức nào?" (lưu ý backlog: chỉ nói theo bậc độ lớn có nguồn).
- Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Nghe liền toàn bộ MP4 hiện hành theo checklist (đặc biệt POSIX ở ~17,3–18,2 s, with lock ở ~26 s, a-quire, mutex, semaphore, N ở nhịp 9, ba khoảng lặng, outro). Ghi kết quả vào `pronunciation.tsv` (thay `ear?`) và `qa.md`. Có lỗi phát âm thì tạo lại beat, chạy lại align, render và QA delta.
2. Xem video trên điện thoại thật, kiểm hook khi tắt tiếng, safe zone, phụ đề và độ đọc của code 30 px (chủ kênh duyệt hay tăng cỡ).
3. Minor còn mở từ QA lần 2: m3 (hook 3,0–7,3 s, ba ô máy in sát nhau ~10 px); m7 (cờ "Ví dụ giả định" tắt ở nhịp 2, 3, 7, 8, 9 theo treatment, giữ nguyên); m8 (39,1–42,2 s, hàng luồng chờ nhịp 6 lệch tạm tối đa +35 px trong ~0,2 s, 5 lần: 39,12; 39,67; 40,21; 41,17; 41,92 s; đã ghi storyboard); m9 (29,5–29,9 s, hai dấu ✓ đối xứng hơi thừa, lựa chọn thiết kế); m10 (57–58 s, hai thẻ dồn lên trên, nửa dưới TV trống). Người duyệt quyết định giữ hay sửa.
4. Mốc phụ đề chưa chạy lại Whisper: xem SRT lệch lời đọc (đặc biệt nhịp 9, qa.md ghi "Tóm" ở 58,22 trước khi giọng nói 58,80).
5. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube Shorts giữ dòng TTS. Giữ nguyên dòng chân mô tả và tối thiểu một link hạng A trên mỗi caption.
6. Kiểm bản sau khi nền tảng mã hoá lại; 24 fps là quy ước repo, chưa xác nhận trên cả ba app. Kiểm dung lượng file với giới hạn tải.
7. Chọn bìa, xem crop `poster.jpg` trên từng nền tảng; kiểm SRT hiển thị đúng.
8. Mở lại S3, S1, S4 (chưa kiểm link) và đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối.
9. Chọn lịch đăng; con người tự đăng. Sau đăng mới ghi URL vào `status.yaml`. Agent không publish.
