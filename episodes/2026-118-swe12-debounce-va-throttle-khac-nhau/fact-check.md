# Fact-check — 2026-118-swe12-debounce-va-throttle-khac-nhau

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-10
- **Kết quả:** passed

Đã tự mở lại S1, S2 (MDN) và S3 (lodash 4.17.15, tải trang và trích đoạn `_.debounce`, `_.throttle`), tự chạy lại `onscreen_sim.py` và `sim.py` (đối chiếu `output.txt`, `onscreen.json`).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "debounce chạy 2 lần, còn throttle chạy 4 lần" | VO1 + màn hình | ASSUMPTION/FACT | D1 | verified (debounce 2: [1700,3600]; throttle 4: [0,500,1000,3000]) | — | Giữ nhãn "Ví dụ giả định" ngay frame đầu (đã có) |
| 2 | "13 event, cách nhau 100 ms ... thêm 2 event; wait 500" | VO2 | ASSUMPTION | D1 | verified (0..1200 = 13 event; 3000, 3100; 15 vạch) | — | — |
| 3 | "Debounce gộp các lần gọi sát nhau thành một. Chờ đến khi event ngừng đến." | VO3 | FACT | S1 | verified ("discard operations that occur too close together ... consolidate into a single invocation"; S2: "waits indefinitely until the invocations stop") | — | — |
| 4 | "Mỗi event mới làm đồng hồ đếm lại từ đầu" | VO3 + màn hình "event mới = đếm lại" | FACT (suy luận từ nguồn) | S1, S3 | verified. S3 có nguyên văn: "delays invoking func until after wait milliseconds have elapsed since the last time the debounced function was invoked". S1: "After 10 ms have elapsed from the last call ... trailing edge". Ghi chú của agent viết nói câu lodash nằm ngoài đoạn đã đọc là lỗi thời: câu này có trong docs. | — | Researcher nên bổ sung câu S3 vào sources.md; "đồng hồ" là hình ảnh hoá (xem #13) |
| 5 | "Event cuối của đợt đầu ở 1200. Yên lặng đủ 500 ms, debounce chạy ở 1700. Đợt sau chạy ở 3600." | VO4 + màn hình | FACT/ASSUMPTION | D1, S1 | verified (1200+500=1700; 3100+500=3600; không có event trong (1200,1700)) | — | — |
| 6 | "Throttle ... chỉ cho chạy tối đa một lần trong mỗi khoảng 500 ms" | VO5 | FACT | S2, S3 | verified (S3: "at most once per every wait milliseconds"; S2: "operation is still performed at a certain maximum rate") | — | — |
| 7 | "Event vẫn đến liên tục, nhưng ... event giữa nhịp bị bỏ" | VO5 / visual | FACT | S2 | verified (S2: giữ tốc độ tối đa khi lời gọi liên tục) | — | — |
| 8 | "Trong mô phỏng này, nó chạy ngay ở event đầu tiên: 0, 500 và 1000. Đợt sau chạy ở 3000." | VO6 + màn hình | ASSUMPTION/FACT | D1, S2 | verified (đúng mô hình leading-only; 3100 bị bỏ vì 100<500) | — | Cụm "Trong mô phỏng này" đã đúng chỗ; giữ |
| 9 | "Theo tài liệu MDN, ô tìm kiếm là ví dụ điển hình của debounce: chờ người dùng dừng gõ rồi mới xử lý" | VO7 | FACT | S1 | verified. MDN: "A typical use case ... responding to user input ... When the user pauses typing, we can start processing ... If the function `search` is debounced". MDN không viết nguyên cụm "search box" nhưng hàm `search` + gõ phím = ô tìm kiếm là suy ra hợp lý | minor | Có thể nói "ví dụ điển hình: người dùng đang gõ rồi tìm" để sát nguyên văn; không bắt buộc |
| 10 | "sự kiện scroll là ví dụ điển hình của throttle" | VO8 | FACT | S2 | verified (`onScrolled`, "typical use case"); lodash cũng dùng scroll cho throttle (S3) | — | — |
| 11 | "hiệu ứng vẫn cập nhật liên tục khi cuộn, nhưng không chạy nhiều hơn mức cần" | VO8 | FACT | S2 | partially. MDN nói "synchronizing with another constantly-updating state" và giới hạn "at most once every N ms" vì hàm nặng gây giật; chữ "hiệu ứng" và "mức cần" là diễn giải, không có nguyên văn. Sources.md ghi như thể trích dẫn ("Hiệu ứng vẫn được cập nhật...") là diễn giải quá | minor | Đề xuất diễn đạt sát nguồn: "scroll bắn rất dày, nên giới hạn để hàm xử lý nặng không gây giật". Chỉ đổi lời, không thêm số |
| 12 | "đây là mô hình đơn giản: debounce chỉ chạy ở cuối đợt, throttle chỉ chạy ở đầu. Lodash cho chọn đầu, cuối, hoặc cả hai, nên kết quả thư viện thật có thể khác" | VO9 + chú thích | FACT | S1, S2, S3 | verified. S1/S2 nói "usually" trailing-only/leading-only; S3: debounce leading=false trailing=true, throttle leading=true trailing=true (mặc định); throttle mặc định cả hai edge nên kết quả có thể thêm một lần chạy cuối đợt | minor | VO nói "kết quả có thể khác" nhưng chưa nói rõ throttle mặc định của lodash là cả hai edge. Đủ để không sai; nếu rút gọn VO cũng được. Chú thích chữ trên hình nên ghi "lodash mặc định: throttle cả 2 cạnh" nếu chỗ cho phép (tuỳ chọn, thêm chữ chứ không phải thêm lời). Cần "không phải lodash" hiện trên hình (đã có trong cột on-screen) |
| 13 | Hình "đồng hồ đếm ngược/đếm lại" | visual | minh hoạ | — | verified là ẩn dụ; nguồn không nói "đồng hồ". Brief/script ghi rõ là hình ảnh hoá | — | Storyboard không để chữ "timer" gợi hiểu đây là API; nếu hiện ms thì kèm nhãn giả định |
| 14 | "Chọn cái nào là tuỳ bạn cần phản hồi vào lúc nào" | VO10 | điều kiện (không phải FACT) | — | acceptable. Không xếp hạng, không nói nhanh/tốt hơn; nhãn "FACT S1·S2" trong bảng script hơi thừa cho câu này | minor | Đổi nhãn câu này thành "diễn giải/điều kiện"; không cần đổi lời |
| 15 | "Debounce: chờ yên lặng rồi chạy một lần. Throttle: tối đa một lần mỗi khoảng" | VO10 + on-screen | FACT | S1, S2, S3 | verified | — | — |
| 16 | Tiêu đề/ý chính debounce vs throttle | brief/script | FACT | S1, S2 | verified | — | — |

## Code
- File: `research/code/sim.py`, `onscreen_sim.py` (+ `onscreen.json`, `output.txt`) · Môi trường: Python 3 hệ thống, chỉ thư viện chuẩn · Kết quả chạy: `onscreen ok: debounce [1700, 3600] throttle [0, 500, 1000, 3000]`; assert qua; `sim.py` in đúng `output.txt` (diff rỗng) · Khớp lời nói: có. Code trên script giống `sim.py` (hai hàm). Ghi rõ là mô phỏng, đồng hồ giả, không phải thư viện.
- Lưu ý đúng đắn của mô hình: `debounce_runs` chạy tại t+wait khi event kế tiếp cách >= wait (đúng ngữ nghĩa trailing; biên bằng wait: dùng >=, không ảnh hưởng ví dụ vì khoảng cách là 100 hoặc 1800).

## Hook & tiêu đề
- Được nội dung chứng minh: có. "2 lần vs 4 lần" được mô phỏng sinh ra, kèm "Ví dụ giả định" ở khung đầu; nhịp 9 nói rõ số 4 chỉ đúng cho mô hình đơn giản (lodash mặc định có thể khác).
- Ghi chú: yêu cầu cờ "Ví dụ giả định" hiện suốt nhịp 1-10 (ràng buộc brief); đó là việc của storyboard/QA, script đã có nhãn từ nhịp 1.

## Độ dài VO
- Đếm lại: **264 từ** (đúng số script ghi). Có 10+ số đọc thành chữ dài ("một nghìn hai trăm", "ba nghìn sáu trăm", ...), nên thời lượng thật có thể vượt ước lượng 75-82 s; ràng buộc VO ≤ 82 s. Không phải lỗi sự thật (minor, quy trình).
- Nếu TTS đo vượt: chỉ xoá/rút, không thêm. Thứ tự đề xuất: (a) bỏ câu "Event cuối của đợt đầu ở 1200." ở nhịp 4 (số vẫn nằm trên hình), (b) rút nhịp 8 xuống "Còn sự kiện scroll là ví dụ điển hình của throttle." (đồng thời tránh diễn giải ở #11), (c) rút nhịp 10 bỏ câu "Chọn cái nào là tuỳ ...". Không xoá câu cảnh báo mô hình đơn giản ở nhịp 9 (cần để hook không gây hiểu lầm); có thể rút bớt chữ nhưng giữ "mô hình đơn giản" và "lodash có thể khác".

## Phát âm (chỉ ghi nhận)
- "debounce" đọc "dee bounce", "ms" đọc "mi li giây", "scroll" chưa chạy en_check. Trạng thái `ear?`: người nghe duyệt cuối. Không ảnh hưởng verdict.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật: không áp dụng (không phải SEC)
- Không có OPINION chưa gắn nhãn; không có số liệu benchmark/độ trễ; không nói nhanh/tốt hơn; không "wait chuẩn".

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (#9 từ ngữ, #11 diễn giải "hiệu ứng", #12/#14 nhãn và chú thích, độ dài VO)

## Áp dụng sau gate (2026-12-10, motion-producer; chỉ thu hẹp/làm rõ, không thêm khẳng định)
- (a) #14: nhãn câu "Chọn cái nào là tuỳ…" trong bảng script đổi thành DIỄN GIẢI/ĐIỀU KIỆN (không phải FACT). Lời không đổi.
- (b) #11: nhịp 8 rút còn "Còn sự kiện scroll là ví dụ điển hình của throttle." (bỏ mệnh đề "hiệu ứng vẫn cập nhật liên tục… mức cần"). Chỉ xoá. Thẻ hình: "Scroll → throttle / MDN".
- (c) #12: nhịp 9 thêm CHỮ trên hình (không thêm lời): "lodash: throttle mặc định chạy cả đầu và cuối". Giữ nguyên cảnh báo "mô hình đơn giản … lodash có thể khác" trong lời. Chữ này cần delta (S3: throttle leading=true, trailing=true mặc định).
- (d) #4: câu lodash "delays invoking func until after wait milliseconds have elapsed since the last time the debounced function was invoked" đã bổ sung vào research/sources.md (S3); ghi chú lỗi thời đã sửa.
- (e) Độ dài VO: TTS Hải Đăng (`--outro --verify 3`) cho 10 nhịp kết thúc ở 67,04 s, outro tới 70,34 s (≤ 82 s, ≤ 88 s). **Không phải cắt gì**: giữ nguyên câu "Event cuối của đợt đầu ở 1200." (nhịp 4) và "Chọn cái nào là tuỳ…" (nhịp 10); chỉ nhịp 8 đã rút theo (b). Không thêm khẳng định nào.

## Delta fact-check chữ trên hình (2026-12-10, fact-checker)
Phạm vi: các chữ N trong bảng "Chữ trên màn hình" của storyboard.md, đối chiếu `video/src/main.js` (chữ thật trong video), S1-S3, và chạy lại `python3 -I research/code/onscreen_sim.py` (in `onscreen ok: debounce [1700, 3600] throttle [0, 500, 1000, 3000]`, khớp `onscreen.json`).

| # | Chữ trên hình | Nguồn/code | Verdict | Mức |
|---|---|---|---|---|
| D1 | "DEBOUNCE" / "THROTTLE" + "n lần" | main.js: n = `DRUN.length`/`TRUN.length` (2 và 4), bộ đếm tăng theo `runsDone`; khớp output sim (2 và 4 lần) | verified | - |
| D2 | "○ MÔ PHỎNG · KHÔNG PHẢI GIỜ THẬT" | Không phải khẳng định kỹ thuật; đúng sự thật (giờ mô phỏng, đồng hồ giả, D1) và tăng độ trung thực | verified | - |
| D3 | Trạng thái CHỜ / ĐẾM / ĐẾM LẠI / CHẠY, "ms", số 500→0 | Là nhãn hình ảnh hoá của mô hình, không phải API. Logic: debounce, event mới đưa đồng hồ về 500 và nhãn "ĐẾM LẠI" (khớp S1/S3 "kể từ lần gọi cuối"); về 0 tại 1700/3600 thì "CHẠY". Throttle, đếm 500 từ lần chạy trước (khớp S2/S3 "at most once per wait ms"). Số khớp wait=500 | verified | - |
| D4 | "debounce → trailing, chạy ở cuối đợt" / "throttle → leading, chạy ở đầu đợt" | Đúng với mô hình đơn giản trong sim: debounce chạy ở t+wait sau event cuối (1700, 3600), throttle chạy ở event đầu (0, 500, 1000, 3000). S1/S2 nói "thường" trailing/leading; S3 nói lodash cho chọn. Hai hàng nằm cạnh tiêu đề "không phải lodash" nên không bị hiểu là mặc định lodash | verified | - |
| D5 | "lodash: throttle mặc định chạy cả đầu và cuối" (kèm "leading · trailing") | S3 lodash 4.17.15: throttle leading=true, trailing=true mặc định. Đúng. Lưu ý: chữ chỉ nói throttle, không nói debounce (mặc định leading=false, trailing=true) nên không gây hiểu sai | verified | - |
| D6 | Outro "Follow kênh và ấn thích / để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" | timeline.json `outroText` đúng câu cố định của kênh | verified | - |
| D7 | Outro "Mô phỏng giả định, không phải thư viện thật" | Đúng; giữ rõ rằng 2/4 lần là kết quả của mô hình | verified | - |

Chữ số 1700, 3600 / 0, 500, 1000, 3000 sinh từ `onscreen.json`, khớp output sim.

Kiểm khác: không có chữ nào nói nhanh/tốt hơn, không có số benchmark, không PII, không nội dung bảo mật, không OPINION/EXPERIENCE chưa gắn nhãn.

Ghi chú nhỏ (không phải lỗi): hàng 3 chỉ nhắc throttle mặc định của lodash; nếu muốn đủ hơn có thể thêm "debounce mặc định: chỉ cuối", tuỳ chọn. Nhãn "CHỜ" của throttle sau khi đồng hồ về 0 (chờ event kế tiếp) là hợp lý.

Kết luận delta: Blocker 0, Major 0, Minor 0. **passed**. `gates.fact_check` giữ nguyên `passed`; không sửa video/script.
