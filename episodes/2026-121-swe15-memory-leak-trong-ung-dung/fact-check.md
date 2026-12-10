# Fact-check — 2026-121-swe15-memory-leak-trong-ung-dung

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập; tự mở lại S1–S5, S2, S3, S4 và chạy lại code)
- **Ngày:** 2026-12-10
- **Kết quả:** passed (v2; lần 1 failed vì 1 major nhịp weakref, đã cắt, xem mục "Kiểm lại v2" cuối file)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Có garbage collector mà bộ nhớ vẫn tăng mãi?" | Hook, nhịp 1 | FACT (câu hỏi) | S2, D1 | verified | — | Được demo chứng minh (số mục không giảm sau gc.collect). Giữ. |
| 2 | "Ví dụ giả định" (dịch vụ lưu hồ sơ vào dict toàn cục, không ai xoá) | VO + hình, nhịp 1–2 | ASSUMPTION | — | verified | minor | Cờ "giả định" có trong VO (nhịp 1, 2) và hình nhịp 1. Hình nhịp 2–8 chưa ghi: storyboard phải giữ huy hiệu "Ví dụ giả định" suốt thời gian hiện code (đúng ràng buộc brief). |
| 3 | "Garbage collector chỉ thu hồi object không còn truy cập được. Object trong dict toàn cục vẫn truy cập được, nên không bị thu hồi." | VO + hình, nhịp 3 | FACT | S2 | verified | — | S2: "when they become unreachable they may be garbage-collected… as long as no objects are collected that are still reachable". Đơn giản hoá chấp nhận được (CPython thu bằng đếm tham chiếu là chi tiết không cần nói). |
| 4 | "Sau 1000 người dùng khác nhau, cache có 1000 mục. Gọi gc.collect, vẫn 1000 mục. Lên 2000 người dùng, cache có 2000 mục." | VO + hình, nhịp 4 | FACT | D1, S6 | verified | — | Chạy lại: assert 1000 → gc.collect → 1000 → 2000 đều qua; onscreen_output.txt khớp. |
| 5a | "Bộ thu gom không biết bạn còn cần mục đó hay không." | VO, nhịp 5 | FACT | S5 | partially | minor | S5 (MDN): "determining whether… memory is still needed is undecidable"; GC "reduces ... 'no longer needed' to 'unreachable'". Đây là khái niệm chung của GC, không riêng JS, và S2 khẳng định chỉ unreachable mới bị thu. Chấp nhận làm nguồn khái niệm vì không dùng chi tiết riêng JS (root = global object, vòng tham chiếu). Để chặt hơn: ghi S5 là nguồn khái niệm chung; không gắn "theo Python" cho vế "không biết còn cần". |
| 5b | "Nó chỉ biết mục đó còn truy cập được." / hình "Còn cần ≠ còn truy cập được" | VO + hình, nhịp 5 | FACT | S2, S5 | verified | — | Vế này có S2 làm nguồn trực tiếp. Nhịp 5 lặp ý nhịp 3 → ứng viên cắt (xem mục độ dài). |
| 6 | "Chụp hai snapshot bằng tracemalloc, trước và sau, rồi so sánh." | VO + hình, nhịp 6 | FACT | S1 | verified | — | S1: "Compute the differences between two snapshots to detect memory leaks"; `compare_to`. Mở lại và khớp. |
| 7 | "Trong demo, cache không giới hạn tăng nhiều hơn hẳn cache có giới hạn." | VO, nhịp 6 | FACT | D1 | verified | — | Assert `d_leaky > 5 × d_bounded` qua (demo.py in True, verify.py ok). Không hiện số byte: đúng brief. |
| 8 | "lru_cache, maxsize bằng 128, cache chỉ giữ tối đa 128 mục gần nhất. Chạy 2000 người dùng, cache vẫn dừng ở 128." | VO + hình, nhịp 7 | FACT | S4, D1 | verified | — | S4: "saves up to the maxsize most recent calls"; D1 currsize == 128. "Mục" ≈ "lời gọi": chấp nhận. |
| 9 | "Nếu đặt maxsize bằng None thì cache lại lớn không giới hạn." | VO + hình, nhịp 8 | FACT | S4 | verified | — | S4: "If maxsize is set to None, the LRU feature is disabled and the cache can grow without bound." |
| 10 | "Cách thứ hai là tham chiếu yếu. Với weakref, ví dụ WeakValueDictionary, một mục không bị giữ sống chỉ vì nó nằm trong cache." | VO + hình, nhịp 9 | FACT | S3 | partially | **major** | Câu đúng theo S3 ("not be kept alive solely because it appears in a cache or mapping"; "Entries ... discarded when no strong reference to the value exists any more"). Nhưng đóng khung "Cách sửa thứ hai" ngay sau ví dụ `[user_id] * 100` gây hiểu lầm: tôi chạy thử, `WeakValueDictionary()[1] = [1]*100` ném `TypeError: cannot create weak reference to 'list' object`; với object lớp tuỳ ý, mục biến mất ngay khi không còn tham chiếu mạnh nào khác (len 1 → 0 sau gc). Nghĩa là không thay thế được cache của ví dụ vừa chiếu, và không có demo. Người xem sẽ thử và thất bại. Đề xuất (chọn một): (a) cắt hẳn nhịp 9 (cũng giải quyết độ dài; brief chỉ yêu cầu "weakref khi phù hợp"); (b) giữ nhưng thêm điều kiện và bỏ chữ "Cách sửa": "Còn nếu object đã được giữ ở nơi khác, tham chiếu yếu cho phép cache không giữ nó sống thêm; mục sẽ tự biến mất khi không còn ai dùng", kèm hình cảnh báo "không dùng được với mọi kiểu, ví dụ list" và một demo nhỏ có assert trong research/code (lớp tự định nghĩa). |
| 11 | "Theo mình, cache nào cũng nên có giới hạn hoặc cách xoá rõ ràng." | VO, nhịp 10 | OPINION | S4 (bối cảnh) | verified (đúng nhãn) | minor | Có đánh dấu "Theo mình" trong VO. Hình "Cache cần giới hạn" là câu khẳng định trần, không có dấu quan điểm: đổi thành "Theo mình: cache nên có giới hạn" (luật 3). S4 chỉ hỗ trợ ý "giới hạn kích thước giúp không phình vô hạn trong tiến trình chạy lâu", không ủng hộ "cache nào cũng". |
| 12 | "Còn bộ nhớ tăng mà dữ liệu đó thật sự cần thì chưa chắc là leak." | VO, nhịp 10 | OPINION/diễn giải | — | partially | minor | Không phải sự thật có nguồn (sources.md xác nhận không có định nghĩa chuẩn của "memory leak"; S1 dùng từ không định nghĩa). Nó đúng theo định nghĩa mô tả của chính script ("không cần nữa nhưng còn tham chiếu") và là diễn giải hợp lý, nhưng một số người định nghĩa leak theo tăng trưởng không giới hạn. Câu ở sau "Theo mình" nhưng bắt đầu bằng "Còn…", dễ bị nghe như sự thật. Đề xuất: lặp dấu quan điểm ("Và theo mình, bộ nhớ tăng mà…") hoặc rút xuống "chưa chắc là leak" làm một mệnh đề trong cùng câu; giữ nhãn OPINION cho cả nhịp. Không bắt buộc, câu này là phần có thể xoá nếu cần cắt giờ. |
| 13 | "Tóm lại, leak khi có garbage collector thường là object không cần nữa nhưng vẫn còn được tham chiếu." | VO + hình, nhịp 11 | FACT/diễn giải | S2, S5 | partially | minor | Cơ chế (unreachable bị thu, reachable thì không) có S2, S5. Chữ "thường" là khẳng định tần suất; không có nguồn (sources.md đã thừa nhận không tìm được nguồn "nguyên nhân phổ biến"; listener/vòng tham chiếu đã bị bỏ). Đề xuất: bỏ "thường": "Khi có garbage collector, leak xảy ra khi object không cần nữa nhưng vẫn còn được tham chiếu." Hoặc "một dạng leak là…". |
| 14 | Code trên hình `profile_leaky` (4 dòng) và `lru_cache(maxsize=128)` `profile_bounded` (3 dòng) | On-screen | FACT | D1 | verified | — | Chuỗi trên hình do onscreen_leak.py sinh, khớp demo.py, có assert độ dài 4 và 3 dòng. |

## Code
- File: `research/code/demo.py`, `verify.py`, `onscreen_leak.py`, `output.txt`, `onscreen_output.txt`.
- Môi trường: Python 3.9.6 (macOS), chuẩn thư viện. (Lưu ý: chạy với `python3 -I` sẽ lỗi import `demo` vì -I bỏ thư mục script khỏi sys.path; README ghi `python3 -B` trong thư mục, chạy theo đó thì ổn.)
- Kết quả chạy lại: demo.py in `2000 / 128 / True`; verify.py in `verify ok`; onscreen_leak.py sinh JSON trùng byte với onscreen_output.txt (diff rỗng).
- Khớp lời nói: có cho nhịp 4, 6, 7, 8 (và 3 qua assert). Nhịp 9 (weakref) không có demo; verify.py mục 4 chỉ thử `weakref.ref`, không thử `WeakValueDictionary` và không thử list.
- Phiên bản: nguồn S1 là trang 3.15, code chạy 3.9; các hành vi dùng (compare_to, lru_cache, maxsize=None) ổn định giữa hai phiên bản, không phải vấn đề.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #2 hỏi và nhịp 3–4 trả lời bằng demo. Tránh được hook #3 tuyệt đối. Ghi chú: demo chứng minh số mục không giảm; "bộ nhớ tăng" ở mức byte chỉ thể hiện tương đối ở nhịp 6 (đúng cách, không hiện số byte).

## Độ dài VO
- Đếm lại phần "Lời đọc liền mạch": **268 từ** (không phải 295; script ghi ~295, nên sửa số trong header). Nhịp theo từ: 1:16, 2:28, 3:27, 4:27, 5:21, 6:29, 7:33, 8:14, 9:24, 10:30, 11:19.
- 1000/2000/128 đọc thành nhiều âm tiết (nhịp 4 và 7 có ~7 số) nên số âm tiết thực lớn hơn 268. Ước tính ~80–92 s, dễ vượt 82 s. Phải đo bằng TTS thật; tôi không đo được.
- Đề xuất chỉ xoá/rút ngắn, theo thứ tự ưu tiên: **(1) cắt nhịp 9** (24 từ; cũng sửa lỗi major ở trên); **(2) cắt nhịp 8** (14 từ; hình "maxsize=None" có thể giữ làm cảnh báo nếu storyboard còn chỗ); (3) nếu vẫn >82 s: cắt nhịp 5 (21 từ; ý đã nằm ở nhịp 3 và nhịp 11, đồng thời giải quyết lưu ý về S5), rồi vế "Còn bộ nhớ tăng mà…" của nhịp 10 (14 từ). Cắt 9+8 còn ~230 từ, kỳ vọng dưới 82 s. Script nên ghi lại thứ tự cắt này thay vì "cắt 8 rồi 5" (cắt 5 mà giữ 9 vẫn còn lỗi major).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (user_id là số giả 0..n).
- [x] Không có EXPERIENCE; mọi câu chuyện là ví dụ giả định, có cờ. Không có nội dung SEC.

## Tổng kết
- Blocker: 0 · Major: 1 (khẳng định 10, nhịp 9 weakref) · Minor: 5 (5a, 11, 12, 13, độ dài VO / header "~295 từ", cờ "giả định" trên hình nhịp 2–8)
- Gate: **failed**. Điều kiện qua: cắt nhịp 9 hoặc sửa theo phương án (b) có demo; sửa "thường" và nhãn hình nhịp 10 nên làm cùng lượt. Phát âm thuật ngữ (pronunciation.tsv đều "ear?") chỉ ghi nhận, người nghe duyệt.

## Sửa sau lần fact-check 1 (2026-12-10) — chờ kiểm lại
Chỉ xoá/rút ngắn: cắt nhịp 8 cũ (maxsize=None) và nhịp 9 cũ (weakref — major); "Cách sửa thứ nhất" → "Cách sửa"; bỏ "thường" ở nhịp chốt; nhịp OPINION thêm "Theo mình" cho cả hai vế, chữ hình "Theo mình: cache nên có giới hạn". Storyboard giữ huy hiệu "Ví dụ giả định" suốt thời gian hiện code.

## Kiểm lại v2 (2026-12-10, fact-checker độc lập)

- **Kết quả:** passed (0 blocker, 0 major).
- Đối chiếu bản v2: nhịp weakref và nhịp maxsize=None đã xoá khỏi VO, bảng và ghi chú. Không có khẳng định mới: chỉ còn nhịp 1–9 (cũ 1–7, 10, 11), toàn bộ đã verified ở lần 1. Code và `research/code` không đổi (đã chạy lại ở lần 1: demo 2000/128/True, verify ok, onscreen khớp).
- Khẳng định 10 (weakref): đã xoá, major được giải quyết. Khẳng định "maxsize=None": đã xoá, không còn rủi ro.
- Khẳng định 11–12 (nhịp 8 mới): "Theo mình" ở cả hai vế VO, chữ hình "Theo mình: cache nên có giới hạn". Đạt, đúng luật tách quan điểm.
- Khẳng định 13 (nhịp 9 mới): đã bỏ "thường". Còn minor: "leak khi có garbage collector là object không cần nữa nhưng vẫn còn được tham chiếu" đọc như một định nghĩa, không có nguồn định nghĩa chuẩn (sources.md đã ghi). Chấp nhận vì khớp với nhịp 8 (vế OPINION) và mô tả cơ chế S2/S5; tuỳ chọn mềm hơn: "leak khi có GC xảy ra khi…".
- **Độ dài VO:** đếm lại "Lời đọc liền mạch" v2 = **229 từ** (không phải ~271 như điều phối viên nêu, không phải ~295 như header ghi). Từ theo nhịp: 16, 28, 27, 27, 21, 29, 31, 32, 18. Ước tính ~65–78 s kể cả số đọc dài; kỳ vọng ≤ 82 s nhưng vẫn phải đo bằng TTS thật. Nếu vượt, cắt nhịp 5 (21 từ) rồi vế sau nhịp 8.
- **Minor còn lại (không chặn, scriptwriter nên dọn):** header script còn ghi "Số từ ~295 … CÓ THỂ QUÁ 82s", dòng "Ý chính" còn nhắc "weakref khi hợp" (đã cắt), ghi chú "Nhịp 10 là OPINION" (nay là nhịp 8), dòng cuối mục lời đọc còn "cắt nhịp 8 rồi 5". Storyboard giữ huy hiệu "Ví dụ giả định" suốt thời gian hiện code. Nhịp 5 vẫn dựa S5 làm nguồn khái niệm (chấp nhận, minor). Phát âm chỉ ghi nhận.
- **Tổng kết v2:** Blocker 0 · Major 0 · Minor 4–5 (như trên). Gate: **passed**.

## Độ dài VO sau TTS thật (production, 2026-12-10)
- `scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`: lời đọc nhịp 1–9 kết thúc ở **63,58 s**, outro 63,88–66,68 s, tổng **66,68 s** (≤ 82 s). **Không cắt gì**; không có cụm bị xoá/rút ngắn sau gate (các chữ weakref và maxsize=None vẫn vắng).
- Phát âm (chỉ ghi nhận cho người nghe): xem `pronunciation.tsv`; cache/maxsize/dict/malloc/lru_cache chưa có biến thể ASR sạch.

## Delta fact-check chữ trên hình (2026-12-10, fact-checker độc lập)

Nguồn đối chiếu: chữ thật trong `video/film.js` (bảng `L`, các `txt(...)` literal, `onscreen.json`), `video/TREATMENT.md`, `script.vi.md` v2. Không sửa video/script.

| # | Chữ/hình trên màn hình | Vị trí | Đối chiếu | Verdict | Mức |
|---|---|---|---|---|---|
| D1 | Nhãn "không giới hạn" (cột xanh, 12 gạch) và "có giới hạn" (cột xanh lá, 2 gạch) | nhịp 6, film.js `L.unl`/`L.lim` | Khớp VO "cache không giới hạn tăng nhiều hơn hẳn cache có giới hạn" và demo D1 (`profile_leaky` dict trần vs `lru_cache(maxsize=128)`). Chạy lại: chênh tracemalloc leaky 1.836.723 B vs bounded 130.336 B, tỉ lệ ~14,1× (assert > 5× qua). Hai cột không in số byte, không in tỉ lệ. | verified | — |
| D2 | Khay 48 → 96 gạch | nhịp 4 | Gạch là ký hiệu: 48 gạch ứng "1000", 96 ứng "2000" (tỉ lệ 1:2 đúng với 1000:2000), thẻ số 1000/2000 do `onscreen.json` sinh. Không có chữ "48/96" nào trên hình. Không có nhãn "minh hoạ", nhưng huy hiệu "Ví dụ giả định" đang hiện, và 1 gạch ≠ 1 mục không được khẳng định ở đâu. Không gây hiểu sai. | verified | minor (tuỳ chọn) |
| D3 | Hai cột 12 so với 2 viên | nhịp 6 | Tỉ lệ hình 6:1 so với thực đo ~14:1: hình nhỏ hơn thực tế, không phóng đại, nhất quán với "nhiều hơn hẳn" (>5×). Không có số, nên không bị đọc như số byte. Không gắn nhãn minh hoạ, chỉ có VO "Trong demo". Rủi ro: người xem đếm 12:2 thành "6 lần"; vẫn đúng chiều và nằm dưới 14×. | verified | minor (tuỳ chọn) |
| D4 | Huy hiệu "Ví dụ giả định" | khung 0 đến hết nhịp 9 | `badge(t)` vẽ ở toạ độ màn hình (x=540) khi `t < beat10` và `z === 1`; TREATMENT nêu rõ khung 0 đến hết nhịp 9. Phủ nhịp 1–9 gồm hai thẻ code (nhịp 2 và 7). Biến mất từ outro (đúng: outro không phải ví dụ). | verified | — |
| D5 | "Theo mình:" / "cache nên có giới hạn" | nhịp 8 | `L.op`, hai dòng, khớp script nhịp 8 và nhãn OPINION. | verified | — |
| D6 | Code `profile_leaky` (4 dòng) và `@functools.lru_cache(maxsize=128)` / `profile_bounded` (3 dòng) | nhịp 2, 7 | `onscreen.json` trùng từng dòng với khối code trong script và `demo.py`. `onscreen_leak.py` (python3 -B) in JSON khớp `onscreen_output.txt`; demo.py in 2000 / 128 / True; verify.py in `verify ok`. | verified | — |
| D7 | Không còn weakref / maxsize=None | toàn bộ | grep film.js, onscreen.json, events.json: 0 kết quả. SEC có 10 cảnh, không cảnh nào cho hai nội dung này. | verified | — |
| D8 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" | nhịp 10 | `outro_words` khớp storyboard dòng 10 và câu outro cố định; không có khẳng định kỹ thuật. Nhãn TTS có. | verified | — |
| D9 | Chữ còn lại: hook "Có GC vẫn tăng / bộ nhớ?", "Không còn truy cập được → thu hồi", "Còn truy cập được → giữ lại", "Còn cần ≠ còn truy cập được", "tracemalloc / snapshot trước / snapshot sau / compare_to", "2000 → 128", "Không cần nữa + còn tham chiếu = leak", "cache_global" | nhịp 1,3,5,6,7,9 | Khớp bảng script và S1/S2/S4/S5 đã verified ở lần 1/2. | verified | — |

Ghi chú:
- Nhịp 6: tracemalloc đo `size_diff` theo filename gồm cả phần nhỏ ngoài cache; chỉ dùng so sánh tương đối, không số tuyệt đối, đúng ràng buộc.
- Đề xuất tuỳ chọn (không chặn): khi QA xem frame nhịp 4 và 6, nếu muốn chặt hơn thì thêm nhãn nhỏ "minh hoạ, không theo tỉ lệ" hoặc giữ nguyên vì huy hiệu "Ví dụ giả định" đã phủ.
- Phát âm TTS vẫn là việc của người nghe (không đổi).

**Kết luận delta:** 0 blocker, 0 major, 2 minor tuỳ chọn (D2, D3). Chữ trên hình không sai. `gates.fact_check` giữ **passed**.

- Cập nhật 2026-12-10 (sau QA): đổi cách đọc `dict` từ "dick t" sang "D I C T" (chỉ cách phát âm, VO/phụ đề/hình giữ nguyên chữ "dict"); render lại TTS, tổng 67,00 s (outro 64,20–67,00 s). Không cắt, không thêm khẳng định.
