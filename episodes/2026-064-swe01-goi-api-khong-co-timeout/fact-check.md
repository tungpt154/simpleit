# Fact-check — 2026-064-swe01-goi-api-khong-co-timeout

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập; tự mở lại S1–S4, tự chạy lại code)
- **Ngày:** 2026-11-28
- **Kết quả:** passed (0 blocker, 0 major, 6 minor)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Dòng code này chạy đã 8 giây mà vẫn chưa xong. Không lỗi, không log" | VO 1, on-screen `Sau 8 giây: vẫn chờ` | FACT | S5 | verified (chạy lại: còn chờ sau 8,0 s, child không in gì) | minor | Số 8 là mốc kill của demo, đồng hồ là dựng hình. Thêm nhãn nhỏ "server cục bộ · mô phỏng" (xem mục Hook) |
| 2 | "Server này nhận kết nối nhưng không trả lời" | VO 2 | FACT (thiết lập demo) | S5 `silent_server.py` | verified | — | — |
| 3 | "mặc định thư viện này [requests] không có timeout" | VO 2 | FACT | S1, S2 | verified. S2: "By default, requests do not time out unless a timeout value is set explicitly"; S1: "If no timeout is specified explicitly, requests do not time out." | — | — |
| 4 | `Không timeout = chờ mãi` | on-screen 2 | FACT | S1, S2 | partially: tuyệt đối hơn nguồn. S1 "may hang indefinitely", S2 "may hang for minutes or more"; HĐH/TCP có thể ngắt sớm | minor | `Không timeout = có thể chờ rất lâu` (cho khớp VO nhịp 3 vốn đã hedge) |
| 5 | "gần như mọi request ở production đều nên đặt timeout… có thể treo rất lâu, thậm chí vô hạn" | VO 3 | FACT | S1, S2 | verified. Tự mở Quickstart#timeouts: "Nearly all production code should use this parameter in nearly all requests. Failure to do so can cause your program to hang indefinitely". Câu này nằm ở **Quickstart**, không phải Advanced (Advanced: "Most requests to external servers should have a timeout attached… may hang for minutes or more") | — | — |
| 6 | "…Failure to do so can cause your program to hang indefinitely" (trích EN trên hình, tag S1) | on-screen 3 | FACT | S1 | verified nguyên văn (cắt đầu bằng "…") | — | Giữ nhãn "Quickstart" |
| 7 | "Một request đang chờ vẫn giữ luồng và kết nối của bạn… tài nguyên cạn dần" | VO 4 | FACT | S3, S2 docs "Blocking or non-blocking" | verified. S3: "When a client is waiting longer than usual for a request to complete, it also holds on to the resources…"; "When a number of requests hold on to resources for a long time, the server can run out of those resources." requests là blocking IO (Advanced, "Blocking Or Non-Blocking?") nên "giữ luồng" đúng cho code đồng bộ | — | — |
| 8 | "lỗi có thể lan ra cả hệ thống" | VO 4 | FACT (hedge "có thể") | S4 | verified ở mức hedge. S4: "A cascading failure is a failure that grows over time as a result of positive feedback."; "Thread starvation can directly cause errors…"; "Running out of a resource can result in higher latency, elevated error rates…". S4 không nói riêng "thiếu timeout gây cascading" nhưng nói deadline quá cao gây tiêu tốn tài nguyên tầng trên | minor | on-screen `Cạn luồng, lỗi lan ra` bỏ hedge: đổi `Cạn luồng → lỗi có thể lan ra` |
| 9 | "Thử với 3 luồng và 6 việc… Ở giây thứ 2, mới có 3 việc được chạy… 3 việc còn lại phải xếp hàng" | VO 5 | FACT (demo) | S5 | verified: chạy lại 3/6 bắt đầu ở giây 2; cả 6 xong 10,0 s. Lưu ý demo dùng `timeout=(3, 5)` (mỗi việc giữ ~5 s) còn nhịp 5 đứng trước nhịp sửa, người xem dễ hiểu là "không timeout". Ở giây 2 hai trường hợp giống nhau nên câu nói vẫn đúng | minor | Đổi nhãn hình `đo trên một máy` thành `mô phỏng, đo trên một máy`; giữ ghi chú hiện tại "chỉ minh hoạ". Không nói "sập" |
| 10 | "Đó là cách một request chờ lâu kéo theo cả những việc khác" | VO 5 | FACT/diễn giải | S5 | partially: đúng cho pool nhỏ giả lập 3 luồng; hợp lệ là minh hoạ, không phải số liệu thực tế. Chấp nhận | — | Có thể nói "Đó là cách một request chờ lâu có thể kéo theo…" |
| 11 | "timeout bằng (3, 5). Số đầu là thời gian chờ kết nối. Số sau là thời gian chờ server gửi dữ liệu" | VO 6 | FACT | S2 | verified. S2: connect = chờ thiết lập kết nối; read = "the number of seconds the client will wait for the server to send a response… wait *between* bytes"; tuple để đặt riêng ("Specify a tuple if you would like to set the values separately") | minor | Nhịp 8 giải thích "giữa các byte" nên chấp nhận; tuỳ chọn: "thời gian chờ server gửi dữ liệu (giữa các byte)" |
| 12 | "sau khoảng 5 giây, requests ném ra ReadTimeout" | VO 7 | FACT | S5, S1 | verified: chạy lại `demo.py` 5,02 s; `onscreen.py` 5,0 s (lần trước 5,03 s); `ReadTimeout` là con của `Timeout` (MRO in ra). "Đo trên một máy" có trên VO và hình | — | — |
| 13 | "Chương trình biết có chuyện và xử lý được, thay vì đứng im" | VO 7 | FACT (diễn giải) | S1 "a Timeout exception is raised" | verified (ngoại lệ bắt được bằng try/except) | — | — |
| 14 | "timeout không phải giới hạn tổng thời gian. Thời gian chờ đọc tính giữa các byte" | VO 8 | FACT | S1, S2 | verified. S1 Note: "`timeout` is not a time limit on the entire response download… if no bytes have been received on the underlying socket for `timeout` seconds"; S2 "Neither the connect nor read timeouts are wall clock" | — | — |
| 15 | "Server nhỏ giọt mỗi 2 giây một byte thì không lỗi, dù cả request chạy tới 10 giây" | VO 8 | FACT (demo) | S5 | verified: chạy lại, status 200, body `'xxxxx'`, tổng 10,0 s, không lỗi | — | — |
| 16 | "Truyền None thì cũng chờ mãi" / `timeout=None = chờ mãi` | VO 8, on-screen | FACT | S2 | verified. S2: "you can tell Requests to wait forever for a response, by passing None as a timeout value". Chạy `onscreen.py`: `timeout=None` vẫn chờ sau 4 s (tương đương không đặt). Script đã ghi rõ chỉ có nguồn + kiểm 4 s, không hơn | — | — |
| 17 | "Số (3, 5) chỉ là ví dụ, giá trị đúng tuỳ dịch vụ" | VO 9, on-screen | ASSUMPTION có cơ sở | S2 (ví dụ 3.05/27), S3 (giá trị dựa vào latency dịch vụ) | verified: không đưa số "chuẩn" nào; docs cũng chỉ ví dụ | — | — |
| 18 | "với mỗi lời gọi mạng, hãy đặt timeout rõ ràng" | VO 9 | FACT (khuyến nghị có nguồn) | S3, S1 | verified. S3: "A best practice in Amazon is to set a timeout on any remote call, and generally on any call across processes" (xác nhận qua mở lại trang; công cụ chỉ cho trích ≤125 ký tự nên chỉ so được phần đầu câu) | — | Nếu nêu nguồn trên hình: "Theo AWS Builders' Library" — hiện VO không gán nhãn nên không cần |
| 19 | "đừng để code chờ mãi mà không ai hay" | VO 9 | OPINION nhẹ (khuyến nghị) | — | không bị nhãn nhưng là lời khuyên, không phải khẳng định thực tế | minor | Chấp nhận như lời kết khuyến nghị; không cần `[OPINION]` |
| 20 | Code `requests.get(url)`, `requests.get(url,\n    timeout=(3, 5))`, `timeout=None  # = chờ mãi` | on-screen | code | S5 | verified bằng `onscreen.py` + `demo.py`; `url` rút gọn đã khai báo. Dòng ≤ 27 ký tự | — | — |

## Câu hỏi riêng của yêu cầu

- Câu "Nearly all production code…" ở Quickstart: **đúng, Quickstart**, không phải Advanced.
- Tuple, connect/read, "không phải giới hạn tổng": khớp S1/S2 (đối chiếu trực tiếp ở trên).
- Nguồn S3/S4: mở lại, công cụ chỉ cho trích ≤125 ký tự mỗi đoạn. Đối chiếu được: S3 "A best practice in Amazon is to set a timeout on any remote call"; "Timeouts are the maximum amount of time that a client waits for a request to complete."; "When a number of requests hold on to resources for a long time, the server can run out of those resources."; "…it also holds on to the resources". S4 "A cascading failure is a failure that grows over time as a result of positive feedback."; "Thread starvation can directly cause errors or lead to health check failures."; "It's usually wise to set a deadline."; "High deadlines can result in resource consumption". Không có chỗ nào lệch với `sources.md`. Cascading chỉ xuất hiện với "có thể" trong VO: đạt.
- Nhịp 5 dùng demo 3 luồng làm minh hoạ: **chấp nhận** với nhãn "mô phỏng/đo trên một máy" và không nói "sập" (minor #9).
- Khẳng định về thư viện khác: **không có** (script chỉ nói `requests`).
- Số timeout "chuẩn": **không có** ((3, 5) được gọi là ví dụ).

## Code
- File: `research/code/demo.py`, `onscreen.py`, `silent_server.py`, `child_no_timeout.py`, `output.txt` · Môi trường: `.venv/bin/python` Python 3.9.6, requests 2.32.5, urllib3 2.6.3, macOS arm64 (kèm NotOpenSSLWarning vô hại do LibreSSL).
- Chạy lại: `onscreen.py` → `requests.get(url)` vẫn chờ sau 4 s; `timeout=None` vẫn chờ sau 4 s; `timeout=(3, 5)` → ReadTimeout sau 5,0 s. `demo.py` → 1) vẫn chờ sau 8,0 s (kill); 2) ReadTimeout 5,02 s (output.txt: 5,03 s); 3) 3/6 việc bắt đầu ở giây 2, xong 10,0 s; 4) nhỏ giọt không lỗi, 200, 10,0 s.
- Khớp lời nói: có (làm tròn "~5 giây", "10 giây" đều đúng, có nhãn "đo trên một máy").

## Hook & tiêu đề
- Được nội dung chứng minh: có. "8 giây vẫn chưa xong, không lỗi, không log" tái lập được; câu hỏi "chuyện gì đang xảy ra?" được trả lời ở nhịp 2–3 (server im, requests mặc định không timeout). Hình đủ từ frame 0 (rule 1).
- Đồng hồ "8 giây" là dựng hình của một sự kiện có thật (kill ở 8,0 s), trung thực nếu không ngụ ý "8 giây là mức treo". Đề xuất minor: nhãn nhỏ "server cục bộ" hoặc "mô phỏng" ở hook (nhịp 2 đã nói "server cục bộ" nên đủ cho người nghe tới cuối; nhãn giúp người chỉ xem 3 giây đầu). Tiêu đề "nguy hiểm thế nào?" được chứng minh ở mức: có thể treo, giữ tài nguyên; không hứa "sập hệ thống".

## Phát âm / chữ số (so `pronunciation.tsv`)
- Mọi chữ số trong VO (8, 3, 6, 2, 5, 10, (3, 5), "giây thứ 2", "mỗi 2 giây") đều có dòng ánh xạ; `timeout`, `ReadTimeout`, `requests`, `request`, `None`, `byte`, `production`, `server`, `log`, `code` có dòng. Không thiếu mục. Nhiều mục còn `ear?` (cần nghe lại trước production): không phải lỗi fact.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (server `127.0.0.1` cục bộ, `url` rút gọn)
- [x] Không có EXPERIENCE; checklist ẩn danh không áp dụng
- [x] Không phải nội dung tấn công; demo cục bộ, không payload

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 6 (#1 nhãn hook, #4 on-screen tuyệt đối, #8 on-screen bỏ "có thể", #9 nhãn "mô phỏng", #10/#11 diễn đạt tuỳ chọn)
- Gate: **passed**. Scriptwriter nên xử lý minor #1, #4, #8, #9 khi sửa nhẹ; không bắt buộc để qua gate.

## Theo dõi sau gate (2026-11-28)
Đã áp dụng nguyên văn 6 đề xuất minor vào `script.vi.md` (v1 → v1.1), không đổi nội dung nào khác:
1. Nhịp 1, on-screen: thêm nhãn nhỏ "server cục bộ · mô phỏng" cạnh bộ đếm "8 giây".
2. Nhịp 2, on-screen: `Không timeout = chờ mãi` → `Không timeout =` / `có thể chờ rất lâu` (tách 2 dòng, mỗi dòng ≤ 27 ký tự).
3. Nhịp 4, on-screen: `Cạn luồng, lỗi lan ra` → `Cạn luồng →` / `lỗi có thể lan ra` (tách 2 dòng, ≤ 27 ký tự).
4. Nhịp 5, on-screen: nhãn → `mô phỏng, đo trên một máy`.
5. Nhịp 5, VO: "Đó là cách một request chờ lâu có thể kéo theo cả những việc khác".
6. Nhịp 6, VO: "…thời gian chờ server gửi dữ liệu, tính giữa các byte".
Mục "Code trên màn hình" ghi thêm: mọi dòng đã kiểm bằng `research/code/onscreen.py`. Số âm tiết VO: 315 → 321 (≤ 340). `pronunciation.tsv` không cần đổi (các từ mới đã có dòng: byte, request, timeout). Không đụng `status.yaml`.

## Theo dõi sau gate — rút gọn (2026-11-28)
Script v1.1 → v1.2, lý do: TTS đo thực cho VO kết thúc 88,2 s (tổng 91,6 s kèm outro), mục tiêu VO ≤ 82–84 s. Chỉ xoá/rút ngắn; không thêm khẳng định hay số mới; không đổi on-screen, nhãn, 9 nhịp. Mọi hedge, câu "timeout không phải tổng thời gian" (nhịp 8), khuyến nghị Quickstart (nhịp 3), nhãn "đo trên một máy"/"mô phỏng" và "(3, 5) chỉ là ví dụ" (nhịp 9) giữ nguyên. Số âm tiết VO: 321 → 296.
- Nhịp 1: xoá "không log," (còn "Không lỗi, chỉ có vòng quay xoay mãi"). Khẳng định #1 vẫn đúng (không lỗi); on-screen không đổi.
- Nhịp 2: xoá "cho nó"; xoá "cục bộ" (nhãn "server cục bộ · mô phỏng" vẫn trên hình nhịp 1); "Server này nhận kết nối nhưng không trả lời" → gộp: "một server nhận kết nối nhưng không trả lời"; "Còn requests thì cứ" → "Còn requests cứ"; "mặc định thư viện này không có timeout" → "mặc định không có timeout" (chủ ngữ vẫn là requests, khẳng định #3 không đổi phạm vi); "không có giới hạn thời gian chờ" → "không giới hạn thời gian chờ".
- Nhịp 4: xoá "của bạn"; xoá câu "Một cái thì chưa sao."; "Một request đang chờ" → "Request đang chờ"; "Nhưng nhiều request" → "Nhiều request". "có thể lan ra cả hệ thống" giữ nguyên.
- Nhịp 5: "đều đang bị giữ" → "đều bị giữ"; "phải xếp hàng" → "xếp hàng". Giữ "có thể kéo theo…" (khẳng định #10).
- Nhịp 3, 6, 7, 8, 9: không đổi.
- Còn lại: `pronunciation.tsv` bỏ dòng `log` (không còn trong VO). Cột thời điểm trong script cập nhật theo ước lượng từ `vo.json` (VO kết thúc ≈ 82 s). Cần chạy lại TTS để xác nhận số đo. Không đụng `status.yaml`; gate fact-check giữ nguyên `passed` vì chỉ xoá/rút ngắn.

## Delta rút gọn (2026-11-28, fact-checker độc lập)
Đối chiếu danh sách cắt (v1.1 → v1.2) với `script.vi.md` v1.2. Lưu ý: `assets/audio/vo.vi/vo.json` hiện là bản v1.1 CHƯA tổng hợp lại (91,56 s; vẫn còn "không log", "cục bộ", "Một cái thì chưa sao", "của bạn"), nên không phản ánh bản rút; cần render lại rồi mới đối chiếu âm thanh.
- Cột VO của script v1.2: mọi chỗ khác v1.1 đều nằm trong danh sách cắt (nhịp 1, 2, 4, 5); nhịp 3, 6, 7, 8, 9 trùng từng chữ với `vo.json`. Không có câu mới hay diễn đạt lại ngoài rút ngắn.
- Hedge/cờ còn đủ: "có thể treo rất lâu, thậm chí vô hạn" (nhịp 3); "lỗi có thể lan ra cả hệ thống" (nhịp 4); "có thể kéo theo cả những việc khác" (nhịp 5); "tính giữa các byte" (nhịp 6, 8); "timeout không phải giới hạn tổng thời gian" (nhịp 8); "Số (3, 5) chỉ là ví dụ, giá trị đúng tuỳ dịch vụ" (nhịp 9); "Con số này mình đo trên một máy" (nhịp 7); "mô phỏng, đo trên một máy" (on-screen nhịp 5).
- "mặc định không có timeout" (nhịp 2): chủ ngữ vẫn là requests ("Còn requests cứ ngồi chờ, vì mặc định không có timeout"), phạm vi không rộng ra thư viện khác. Chấp nhận được.
- Bỏ "cục bộ" khỏi VO nhịp 2: nhãn "server cục bộ · mô phỏng" vẫn ở hình nhịp 1; không ảnh hưởng độ chính xác.
- Rủi ro render (không thuộc script): trong `vo.json` bản cũ, trường `text`/`tts_text` còn chứa số đếm âm tiết như "(26)", "(42)" ở cuối mỗi nhịp. Nếu số đếm này bị TTS đọc thành lời thì sẽ có số lạ chen vào VO. Khi render lại, cần xác nhận số đếm bị loại khỏi `tts_text` (script v1.2 để chúng trong `*(n)*`).
- Kết luận: phần rút gọn không có lỗi blocker/major. `status.yaml: gates.fact_check` giữ `passed`; chặn ở bước render/QA cho đến khi `vo.json` được tạo lại và không còn số đếm trong lời đọc.

## Ghi chú sau sửa lỗi render (2026-11-28)
Đối chiếu `vo.json` sau khi sửa `lib.py`: không còn marker "(NN)" trong `text`/`tts_text`; "(3, 5)" -> "ba, năm"; 8 giây, 3 luồng/6 việc, giây thứ 2, 5 giây, 2 giây, 10 giây đọc đúng. ASR nhịp 6 khớp. Gate giữ nguyên.

## Delta chữ trên hình (bản living-screencast) — 2026-11-30, fact-checker độc lập
Phạm vi: chữ trên hình của `exports/swe01-goi-api-khong-co-timeout.vi.mp4` (1080×1920, 30 fps, 83,63 s). Không kiểm lại nguồn. Đã chạy lại `research/code/onscreen.py` bằng `.venv/bin/python` và trích 25 frame (t = 0, 3, 5, 8, 10, 12, 17, 20, 26, 29, 33, 38, 41, 46, 55, 58, 61, 63, 65, 67, 68, 69, 70, 75, 81 s) rồi đọc từng frame.

**Verdict: PASSED, 0 blocker, 0 major, 4 minor, 3 ghi chú.** `status.yaml: gates.fact_check` giữ `passed`.

### (a) Chữ trên hình so với script
| Chữ trên hình | Khớp script/fact-check | Verdict |
|---|---|---|
| Frame 0: `requests.get(url)`, vòng quay, `8 giây`, `Sau 8 giây: vẫn chờ`, `server cục bộ · mô phỏng` | Có (nhịp 1; nhãn đúng bản v1.1) | OK |
| Nhịp 2: `Server im.` / `Code đứng yên.`; nút `Server…` | Có (dấu "…" đúng mô tả visual) | OK |
| Nhịp 3: `Tài liệu requests (Quickstart)` + `…Failure to do so can cause your program / to hang indefinitely` | Có; đúng như S1 đã duyệt | OK |
| Nhịp 4: `Chờ lâu = giữ luồng`, `Cạn luồng →` / `lỗi có thể lan ra` | Có; hedge "có thể" còn | OK |
| Nhịp 5: `giây 1/2`, `3 luồng bị giữ`, `3 việc xếp hàng`, `mô phỏng, đo trên một máy` | Có | OK |
| Nhịp 6: `requests.get(url,` / `timeout=(3, 5))`, `(kết nối, đọc)` | Có | OK (xem m2) |
| Nhịp 7: `5 giây`, `ReadTimeout sau ~5 giây`, `đo trên một máy` | Có | OK |
| Nhịp 8: `Không phải tổng thời gian`, `10 giây mà không lỗi`, `timeout=None # = chờ mãi` (xám, gạch ngang), `mô phỏng, đo trên một máy` | Có | OK (xem m3) |
| Nhịp 9: `Giá trị: tuỳ dịch vụ`, `Lời gọi mạng cần timeout` | Có | OK |
| Outro: `Follow kênh và ấn thích để / không bỏ lỡ video mới!`, `Giọng đọc tạo bằng TTS (AI)` | Outro cố định + nhãn TTS | OK |

Chữ không có trong bảng script (chrome giao diện), đánh giá có đưa ra khẳng định kỹ thuật không:
- `app.py`, số dòng 1–7, `Terminal`, `$ python app.py`, nút chạy ▶: tên chung của trình soạn code. Không ám chỉ sản phẩm thật nào. Chấp nhận.
- Tab `Mạng` / `Luồng` / `Byte`, nút `Server` / `Code`: nhãn trung tính cho ba cảnh minh hoạ. Không nêu chế độ nào không tồn tại. Chấp nhận.
- `Luồng 1–3`, `giây 0/1/2`, chip `4 5 6`, trục `0–10`: đều là phần minh hoạ của số đã đo (3 luồng, 6 việc, 10 s) và đi cùng nhãn "mô phỏng, đo trên một máy". Chấp nhận.
- `▶▶ 2×`: đã kiểm bộ đếm. Từ t = 65 đến 67 s (2 s video) bộ đếm đi 3 → 7 giây (4 s mô phỏng), tức đúng 2×. Nhãn trung thực, không làm sai lệch số đo. Khoảng 10 s mô phỏng được chiếu trong ~5 s video, đúng với nhãn. Chấp nhận.
- Không có chữ nào trên hình nằm ngoài bảng "Chữ trên màn hình" trong `storyboard.md`. Các hình pixel (`?`, `!`, `z`, đồng hồ báo thức, con trỏ) không có chữ.

### (b) Code và số đo
- `onscreen.py` chạy lại hôm nay: `requests.get(url)` vẫn chờ sau 4 s; `timeout=None` vẫn chờ sau 4 s; `timeout=(3, 5)` ReadTimeout sau 5,0 s. Khớp lời đọc và chữ trên hình. Mục "chưa chạy `timeout=None`" trong ghi chú cũ của script nay đã được `onscreen.py` phủ.
- Code trên hình: `requests.get(url)` (17 ký tự), `requests.get(url,` (17), `timeout=(3, 5))` (15; 19 nếu tính 4 dấu cách thụt), `timeout=None # = chờ mãi` (24). Tất cả ≤ 27. Cú pháp đúng, chạy được.
- Số đo so với `research/code/output.txt`: 8 s (bị kill khi còn chờ) ✔; ReadTimeout 5,03 s hiển thị `~5 giây` ✔; 3 luồng, 6 việc, 3 việc bắt đầu ở giây thứ 2 ✔ (hình không nêu "xong ≈ 10 s", nên không có số nào ngoài output); nhỏ giọt 1 byte / 2 s, 10,0 s, không lỗi ✔. Nhãn: nhịp 1 "server cục bộ · mô phỏng"; nhịp 5 và 8 "mô phỏng, đo trên một máy"; nhịp 7 "đo trên một máy". Đủ nhãn cho mọi số đo.

### (c) Frame
- Frame 0: thấy trọn dòng `requests.get(url)`, vòng quay, `8 giây`, `Sau 8 giây: vẫn chờ`, `server cục bộ · mô phỏng`; hai mép cửa sổ đều nằm trong khung. Đạt.
- Đã đọc ít nhất một frame mỗi nhịp 1–9 và outro. Các frame bị đẩy cận (spotlight ở t ≈ 55 s, `pp.py` / `erminal` cắt ở mép) là ngoại lệ có chủ ý đã ghi trong storyboard; thông tin đầy đủ đã hiện ở frame ×1 ngay trước và sau (t = 58 s).

### (d) Câu chữ đã duyệt
- `timeout=None  # = chờ mãi`: có, xám và gạch ngang, không dùng màu nhấn, đúng yêu cầu script (xem m3 về khả năng đọc).
- "Số (3, 5) chỉ là ví dụ" nằm trong VO và phụ đề (cụm 30), trên hình là `Giá trị: tuỳ dịch vụ`. Đúng bản đã duyệt.
- "Không timeout = có thể chờ rất lâu": không thấy dòng lint hiện trọn ở các frame lấy mẫu (t = 8, 10, 12; bảng Mạng chỉ hiện `Server im. / Code đứng yên.`). Storyboard ghi lint hiện ở nhịp 2. Không phát hiện chữ nào mạnh hơn bản đã duyệt. Cần người xem lại khoảng 9–13 s (xem m4).

### (e) fps
30 fps (đúng `STYLE.md` của living-screencast); phần còn lại của series dùng 24. Chỉ ghi chú, không phải lỗi nội dung.

### (f) Phụ đề
`exports/subtitles_vi.srt`: 33 cụm, đọc trọn từng cụm, khớp từng chữ với VO của `script.vi.md` v1.2 (nhịp 1–9) cộng câu outro cố định. Số viết bằng chữ số. Không có chữ dư hay số lạ. Đạt.

### Lỗi và đề xuất (đều minor)
- m1 (minor, nhịp 2–6): thẻ terminal giữ nguyên `8 giây` / `Sau 8 giây: vẫn chờ` suốt các nhịp 2–6. Ở nhịp 5 có đồng hồ riêng `giây 1/2`, ở nhịp 6 dòng đã có `timeout=(3, 5)` mà terminal vẫn ghi "8 giây: vẫn chờ", nên có thể bị hiểu là bản có timeout cũng chờ 8 s. Đề xuất: làm mờ hẳn hoặc đổi thành `$ python app.py` + dấu `…` từ nhịp 5, hoặc ghi `lần chạy trước` cạnh `8 giây`. Không bắt buộc sửa.
- m2 (minor, nhịp 6): dòng 5 hiển thị `timeout=(3, 5))` không thụt 4 dấu cách, trong khi script ghi thụt. Vẫn là Python hợp lệ trong ngoặc. Đề xuất: thụt 4 dấu cách cho đúng với mục "Code trên màn hình".
- m3 (minor, nhịp 8): `timeout=None # = chờ mãi` chỉ hiện ở cuối nhịp (thấy ở t = 70 s, không thấy ở 65–69 s), chữ xám có gạch ngang nên khó đọc. Gạch ngang còn có thể bị hiểu là "None không chờ mãi". Đề xuất: hiện sớm hơn khi VO nói "Truyền None" (t ≈ 69 s), xám đậm hơn; thay gạch ngang bằng nhãn nhỏ `không giới hạn`, hoặc giữ nguyên nếu đã chấp nhận ở bản duyệt.
- m4 (minor, nhịp 2): trong các frame lấy mẫu (t = 8, 10, 12 s) chưa thấy dòng lint `Không timeout = / có thể chờ rất lâu`. Đề xuất: người làm storyboard/QA xem lại khoảng 9–13,7 s; nếu dòng không hiện thì VO "không giới hạn thời gian chờ" vẫn đủ, nhưng cần bỏ dòng này khỏi bảng chữ trên hình để bảng khớp với video.
- Ghi chú 1: ở nhịp 5 và 8, nhãn `mô phỏng, đo trên một máy` nằm sát chữ tab `Byte`, trông như một phần thanh tab. Vẫn đọc được, chỉ là bố cục.
- Ghi chú 2: header `script.vi.md` còn `Style dự kiến: Lemo dark-keynote`, trong khi bản dựng dùng `living-screencast` (storyboard đã ghi). Chỉ là sai lệch tài liệu, không phải lỗi nội dung. Đề xuất: đổi header thành `Lemo living-screencast`.
- Ghi chú 3: storyboard ghi "bảng nhịp 2: `Server im.`"; hình có `Server…` ở nút. Khớp với visual trong script.
