# Fact-check — 2026-120-swe14-n-plus-1-query-lam-api-cham

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập; tự mở lại S1–S4, tự chạy lại code)
- **Ngày:** 2026-12-10
- **Kết quả:** passed (0 blocker, 0 major, 5 minor)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "API trả về 5 bài viết, mỗi bài kèm tên tác giả… cần bao nhiêu truy vấn? Câu trả lời là 6." | VO 1 + hình "1 + 5 = 6 truy vấn" | ASSUMPTION | D1 | verified (dữ liệu giả định, đã ghi "giả định" trong VO và hình nhịp 1) | minor | "cần" nghe như bắt buộc, trong khi nhịp 5 cho thấy 1–2 là đủ. Gợi ý: "code ngây thơ sẽ chạy bao nhiêu truy vấn?" |
| 2 | 1 truy vấn lấy 5 bài, rồi mỗi bài 1 truy vấn lấy tên tác giả = 6 | VO 2 + 6 câu SQL trên hình | FACT | D1 | verified (chạy lại: 6 câu, khớp onscreen_output.txt) | — | — |
| 3 | "Lấy N bản ghi bằng 1 truy vấn, rồi mỗi bản ghi thêm 1 truy vấn, tổng N+1. Tài liệu SQLAlchemy mô tả đúng như vậy." | VO 3 | FACT | S1 | verified (S1: "for any N objects loaded, accessing their lazy-loaded attributes means there will be N+1 SELECT statements emitted"; tên "N plus one problem") | — | Ghi chú: S1 nói về lazy load của ORM, demo là SQL thuần cùng cơ chế; câu VO không nói quá, chấp nhận |
| 4 | Hình: 5 bài → 6, 20 bài → 21 | on-screen 3, 4 | FACT | D1 | verified (growth assert `[(5,6),(20,21)]`) | — | Ghi rõ "giả định" ở các khung hình này (xem mục Hook) |
| 5 | "Danh sách dài ra thì số truy vấn tăng theo." | VO 4 | FACT | D1 | verified | — | — |
| 6 | "Tài liệu Django nói, truy cập database nhiều lần cho cùng một tập dữ liệu thường kém hiệu quả hơn lấy một lần, nhất là trong vòng lặp." | VO 4 | FACT | S3 | verified (S3: "less efficient than retrieving it all in one query… particularly important… executed in a loop"). Không nói round trip, không số liệu | — | — |
| 7 | "Không đo thời gian ở video này" | on-screen 4 | FACT | D1 | verified (demo không đo thời gian) | — | — |
| 8 | JOIN: gộp bảng tác giả vào cùng truy vấn → 1 truy vấn | VO 5 | FACT | S1,S2,D1 | verified (S1 joinedload "connecting a JOIN"; D1 = 1) | — | — |
| 9 | Theo lô: 1 truy vấn bài viết + 1 truy vấn IN lấy các tác giả cần thiết = 2 | VO 5 | FACT | S2,D1 | verified (D1 = 2; S2 Pizza: "reduce to just two queries") | — | — |
| 10 | "cùng kết quả (assert trong demo)" | on-screen 5 | FACT | D1 | verified (`assert r1 == r2 == r3`, JOIN có ORDER BY) | — | — |
| 11 | "Django có select_related cho JOIN và prefetch_related cho IN." | VO 6 | FACT | S2 | verified (select_related = SQL join; prefetch_related "in most cases… IN operator"). "Phần lớn trường hợp" bị lược thành "cho IN": đơn giản hoá không thành sai | — | — |
| 12 | "SQLAlchemy có joinedload và selectinload." | VO 6 | FACT | S1 | verified (joinedload = JOIN, selectinload = SELECT … IN) | — | — |
| 13 | "Đổi lại, JOIN có thể làm kết quả lớn hơn" | VO 6 | FACT (diễn giải) | S2 | partially | minor | Xem phân tích dưới. S2 nói "much larger result set" khi join qua quan hệ "many"; ví dụ của video (bài → tác giả) là quan hệ đơn trị nên JOIN không làm tăng số dòng. Đề xuất: "JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra" hoặc "lặp dữ liệu". Câu hiện tại đúng ở mức "có thể" nên không phải major |
| 14 | "IN quá dài cũng có thể gây vấn đề riêng." | VO 6 | FACT | S2 | verified ("a large 'IN' clause… might have performance problems of its own") | — | — |
| 15 | "Hãy profile trước khi chọn." | VO 6 | FACT/lời khuyên | S2,S3 | verified ("Always profile for your use case!"; "Profile first") | — | — |
| 16 | "Theo mình, nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu." | VO 7 | OPINION | S3 (một phần) | verified là OPINION, đánh dấu đúng ("Theo mình" trong VO; nhãn OPINION trong bảng) | — | S3 chỉ nói "tìm xem mình chạy truy vấn nào" (connection.queries, debug toolbar), không nói "mỗi yêu cầu"; script đã tách rõ nên đạt. Trên hình nên có cụm "Theo mình" (hiện chỉ "Đếm truy vấn mỗi lần xử lý" — thiếu dấu hiệu ý kiến) |
| 17 | "sqlite3 có set_trace_callback để đếm từng câu SQL." | VO 7 + hình | FACT | S4 | verified (S4: gọi cho mỗi câu SQL SQLite thực sự thực thi) | minor | Docs nói thêm: callback cũng bắt câu quản lý transaction và trigger, nên "đếm từng câu SQL" đúng; không nên nói "đếm từng truy vấn SELECT". Hiện không sai |
| 18 | Tiêu đề "N+1 Query âm thầm làm API chậm" | brief/tiêu đề | FACT/hook | S3 | partially | minor | Nguồn chỉ nói "kém hiệu quả hơn", video tự nói không đo thời gian. Giữ ở mức định tính; không thêm "chậm gấp X lần" ở caption/publish |

## Phân tích các điểm được yêu cầu soi
- **"JOIN có thể làm kết quả lớn hơn":** S2 (đã mở lại) chỉ nói về JOIN qua quan hệ "many"; chính Django giới hạn select_related ở quan hệ đơn trị để tránh điều này. Câu VO đặt ngay sau "select_related cho JOIN" có thể khiến người xem hiểu select_related gây kết quả lớn, trái với docs. Không sai vì có "có thể", nhưng nên thu hẹp (minor, đã nêu ở #13).
- **Nhịp 7 OPINION:** VO có "Theo mình" đúng quy tắc, nhãn script đúng. Phần FACT (set_trace_callback) tách rõ. Thiếu dấu hiệu trên hình (minor, #16).
- **Cờ "giả định":** có trong VO (nhịp 1) và hình nhịp 1. Brief yêu cầu "ghi rõ trên hình suốt thời gian hiển thị nội dung": on-screen nhịp 2–5 chưa nêu; storyboard cần giữ nhãn "Ví dụ giả định" cố định suốt các nhịp 1–5 (minor, chuyển storyboarder).
- **pronunciation.tsv (chỉ ghi nhận, người nghe quyết):** mọi thuật ngữ còn `ear?`. Các điểm rủi ro: "IN" đọc "in" dễ lẫn từ tiếng Việt "in"; "JOIN" viết thường "join" thì ổn nhưng cần nghe; "N cộng 1" trộn Việt–Anh có ý đồ; "Django" thử "jango"; "sqlite3" = "S Q Lite three"; "API" có thể cần tách chữ. Không ảnh hưởng độ chính xác nội dung.

## Code
- File: `research/code/demo.py`, `onscreen_pen.py` · Môi trường: Python 3.9.6, stdlib sqlite3 (trong bộ nhớ) · Kết quả chạy lại: exit 0; `demo.py` khớp `output.txt` (N=5: 6/1/2; N=20: 21/1/2; ba cách cùng kết quả); `onscreen_pen.py` khớp `onscreen_output.txt` (assert qua) · Khớp lời nói: có.
- SQL tham số hoá (`?`), f-string chỉ ghép dấu `?`: không có rủi ro injection trong ví dụ.
- Minor: `research/code/README.md` ghi "(S5)" cho set_trace_callback, nhưng nguồn là S4. Sửa tham chiếu.
- Lưu ý dữ liệu: 3 tác giả cho 5 bài nên các lookup lặp id 1,2 (hợp lý, nhưng IN lấy 3 tác giả, không phải 5).

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook "5 bài → 6 truy vấn" do D1 chứng minh, đã gắn giả định, không số ms. Tiêu đề "làm API chậm" chỉ ở mức định tính (S3); xem #18.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (dữ liệu giả `author1…`, `post1…`)
- [x] Không có EXPERIENCE; checklist ẩn danh không áp dụng
- [x] Không phải nội dung SEC; không có CVE/exploit

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (#1 từ "cần", #13 JOIN phình kết quả, #16 hình thiếu "Theo mình", #18 tiêu đề định tính; README tham chiếu S5; nhắc storyboard giữ cờ "giả định" suốt nhịp 1–5)
- Chưa kiểm: độ dài VO thực bằng TTS và phát âm (việc của bước TTS/người nghe).

## Áp dụng sau gate (2026-12-10, chỉ thu hẹp/làm rõ, không thêm khẳng định)
- "JOIN có thể làm kết quả lớn hơn" → "JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra".
- Hook "cần bao nhiêu truy vấn?" → "code ngây thơ sẽ chạy bao nhiêu truy vấn?".
- Chữ trên hình nhịp 7 thêm "Theo mình:". README code: S5 → S4.
- Yêu cầu cho storyboard: nhãn "Ví dụ giả định" cố định suốt nhịp 1–5; caption/publish không có số ms hay "chậm gấp X lần".

## Production — đo lời đọc và thay đổi sau gate (2026-12-10, motion-producer)
- TTS Hải Đăng (`--outro --verify 3`): `vo.json` tổng 75,6 s (render lại sau sửa phát âm; lần đầu 75,2 s); VO kết thúc 72,2 s (≤ 82 s), outro 72,8–75,6 s. **Không cắt, không sửa chữ nào của VO** sau gate.
- Phát âm (`pronunciation.tsv`, cột tts đã ghi): "N+1" đọc "N cộng 1 query"; "sqlite3" đọc "S Q Lite three"; "select_related"/"prefetch_related" đọc tách từ (PASS); "joinedload" đọc "joined load" (en_check FAIL cả hai biến thể, ASR nghe "Join Load"); "API" nay đọc nguyên chữ (render với `--local-wins`; lần đầu bị từ điển chung đọc "ây-pi-ai"). ASR kiểm lại từng nhịp: lệch ở "SQLAlchemy" (nghe "sql acme"), "joined/selectinload" (nghe "join", "selecting load"). Tất cả để người nghe quyết, xem danh sách nghe trong báo cáo production.
- Chữ mới trên hình: không có chuỗi chữ mới ngoài script; chỉ ký hiệu đồ hoạ (gạch dưới câu SQL, khoanh đỏ N+1, nét = truy vấn) và hai chỗ ngắt dòng (tiêu đề; "Theo mình: …"). Bảng đầy đủ ở `storyboard.md`, mục "Chữ trên màn hình".

## Delta fact-check chữ trên hình (2026-12-10, fact-checker, sau dựng video)
Phạm vi: chữ/ký hiệu thật trong `video/film.js` (bảng `L`, các hàm S0–S7, `buildActs`), `video/tools/make_onscreen.py`, `video/onscreen.json`, `video/TREATMENT.md`, `storyboard.md` (mục "Chữ trên màn hình"), đối chiếu `script.vi.md` và `research/sources.md`. Có xem montage `video/out/m1.jpg` (nhịp 3–5). Không sửa video/script.

| # | Chữ / ký hiệu trên hình | Đối chiếu | Verdict | Mức |
|---|---|---|---|---|
| D1 | 6 câu SQL (nhịp 2) | Chạy lại `python3 -B onscreen_pen.py`: khớp `onscreen_output.txt` (diff rỗng) và `onscreen.json`; 1 câu `SELECT id, title, author_id FROM posts` + 5 câu `SELECT name FROM authors WHERE id = 1,2,3,1,2`. `demo.py` cho N=5: 6/1/2; N=20: 21/1/2; assert qua. `make_onscreen.py` tự assert lại, film.js không gõ tay SQL/số | verified | — |
| D2 | Tiêu đề ngắt dòng "N+1 query âm thầm" / "làm API chậm" | Chỉ ngắt dòng, không đổi nghĩa. "Chậm" chỉ ở mức định tính (S3 "less efficient"). Hình không có ms, không "chậm gấp X lần", không thang thời gian; nhịp 4 còn ghi "Không đo thời gian ở video này" nên không hứa quá nguồn. "API" không có nguồn riêng nhưng chỉ là bối cảnh của ví dụ giả định | verified (giữ #18 minor, caption/publish không thêm số) | minor (đã có) |
| D3 | "Theo mình: đếm truy vấn" / "mỗi lần xử lý" | Ngắt dòng của đúng câu VO nhịp 7; dấu hiệu ý kiến "Theo mình" có trên hình; `set_trace_callback` ở dòng FACT riêng (S4) | verified | — |
| D4 | "Có đánh đổi: profile trước" | Khớp VO "Đổi lại… Hãy profile trước khi chọn"; S2 "Always profile", S3 "Profile first". Không nêu chiều nào nhanh hơn | verified | — |
| D5 | "cùng kết quả (assert trong demo)" | `demo.py` dòng 60: `assert r1 == r2 == r3` (JOIN có ORDER BY). Đúng với dữ liệu giả định của demo | verified | — |
| D6 | Nhãn "Ví dụ giả định" | `chip()` gọi ở S0–S4 = nhịp 1–5 (film.js; thấy trên montage nhịp 3, 4, 5). Nhịp 6–7 không có nhãn: nội dung là tên hàm ORM và ý kiến, không phải dữ liệu giả định | verified (đủ yêu cầu gate) | — |
| D7 | Gạch dưới từng câu SQL (nhịp 2) | Ký hiệu "câu này đã chạy" theo thứ tự lời; không chữ, không hàm ý số liệu | verified | — |
| D8 | Khoanh đỏ "N+1" (nhịp 3) | Khoanh đúng cụm "N+1" trong "N bản ghi → N+1 truy vấn" (ellipse theo toạ độ chữ); mực đỏ chỉ dùng cho việc này. Nội dung khớp S1 | verified | — |
| D9 | Cột 6 nét vs cột 21 nét (nhịp 4) | film.js: mỗi cột là n nét ngang cùng độ dài (`TICK.w` = 140), n = 6 và 21 lấy từ `ON.growth`; số 6 / 21 ghi dưới cột. Nét trong cột không khác độ dài nên không biểu diễn thời gian. Ở hook, nét đầu dài hơn 5 nét còn lại (540 vs 420 px) chỉ để phân biệt "danh sách" với "truy vấn con"; từ nhịp 4 không còn khác biệt đó. Nhịp 4 còn có chữ "Không đo thời gian" đi cùng, nên hàm ý hiệu năng được chặn. Rủi ro đọc "nét dài = truy vấn nặng hơn" ở hook là rất thấp | verified | — (gợi ý tuỳ chọn: nếu muốn tuyệt đối, cho 6 nét hook cùng độ dài; không bắt buộc) |
| D10 | Sáu nét đếm (nhịp 7) | 6 vạch ngắn bằng nhau, cùng chuỗi 6 của ví dụ; không nói 6 là mức "đúng" | verified | — |
| D11 | Nhịp 5: "N+1: 6 truy vấn" (xám), "JOIN: 1 truy vấn" + 1 nét, "IN: 2 truy vấn" + 2 nét | Khớp D1 (6/1/2) và `onscreen.json` | verified | — |
| D12 | Bảng hàm ORM nhịp 6: Django (JOIN -> select_related, IN -> prefetch_related); SQLAlchemy (JOIN -> joinedload, IN -> selectinload) | S2: select_related = SQL join; prefetch_related lookup riêng, thường IN. S1: joinedload = JOIN, selectinload = SELECT ... IN. Đúng tên hàm, đúng chữ hoa/thường. Hàng "IN" của Django là đơn giản hoá ("thường dùng IN"), không thành sai | verified | — |
| D13 | Logo / asset bên thứ ba | `film.js` không vẽ logo, thương hiệu hay ảnh ngoài; chỉ chữ + nét + dụng cụ vẽ; phông Inter, IBM Plex Mono (OFL, có `video/CREDITS`) | verified | — |
| D14 | Nhãn "Giọng đọc tạo bằng TTS (AI)" (outro) | Công khai nội dung tổng hợp, đúng tinh thần minh bạch | verified | — |

Kết luận delta: **passed**. 0 blocker, 0 major, 0 minor mới. Không có chữ hay ký hiệu sai. `gates.fact_check` giữ `passed`.

Đề xuất (không bắt buộc, không chặn):
- Việc dựng lại do sửa phát âm không đổi chữ: không cần fact-check lại, trừ khi `L`/`onscreen.json` bị sửa.
- Phụ đề burned-in và `captions/*.srt` phải giữ đúng chữ VO; nếu đổi cách viết phát âm (vd. "joined load"), chỉ đổi ở TTS, không đổi chữ hiển thị.
- Giữ các điểm minor cũ: tiêu đề/caption không thêm số ms; phát âm do người nghe quyết.
