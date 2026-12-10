# Fact-check — 2026-112-it24-firewall-bao-ve-he-thong-the-nao

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả:** failed (0 blocker, 1 major, 3 minor)

Nguồn đã tự mở lại 2026-12-08: S1 (PDF NIST SP 800-41 Rev.1 tải về, pdftotext, đối chiếu ES, 2.1.1, 2.1.2, 2.2.1, 2.3, 4.1, 5.2.2, Phụ lục A), S2 (RFC 5737 mục 3), S3, S4 (wiki.nftables.org), S5 (man7 iptables(8)). Trang CSRC của SP 800-41 Rev.1: "09/28/09: SP 800-41 Rev.1 (Final)", Supersedes SP 800-41 (2002), **không** ghi Rev.2, không ghi withdrawn, không ghi bản thay thế (trang không cho biết có bản mới hơn sau thời điểm chụp). Gọi "hướng dẫn của NIST" là đúng; không gọi "chuẩn hiện hành".

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| C1 | Firewall áp một bộ rule lên lưu lượng để cho phép/chặn | VO nhịp 2 | FACT | S1 2.1.1 ("ruleset"), ES; S5 | verified | — | Câu "Firewall là bộ lọc lưu lượng mạng" là mô tả chức năng, không phải định nghĩa nguyên văn NIST; chấp nhận |
| C2 | Rule xét IP nguồn, IP đích, giao thức (TCP/UDP), port, chiều vào/ra | VO+hình nhịp 3 | FACT | S1 2.1.1 (source IP, destination address, protocol, ports, interface + direction) | verified | — | |
| C3 | "Trong mô hình đơn giản này, rule được xét theo thứ tự"; gói khớp thì áp hành động | VO+hình nhịp 4 | FACT + ASSUMPTION | code; S5 ("If the packet does not match, the next rule in the chain is examined"); S3 accept/drop "stop the remain rules evaluation" | verified | — | Hedge "trong mô hình đơn giản này" có trong VO và trên hình. Không có chữ nào nói mọi firewall dừng ở rule khớp đầu (S4: accept không nhất thiết là cuối) |
| C4a | "Đổi thứ tự rule, kết quả có thể đổi" (VO) | VO nhịp 4 | FACT (mô hình) | code assert `allow_first`; S1 5.2.2 chỉ nói "Some vendors have restrictions or suggestions on the order of the rules" | verified, hedge đủ ("có thể", đứng ngay sau "trong mô hình đơn giản này") | minor | Câu độc lập có thể bị cắt ra khỏi ngữ cảnh. Đề xuất: "Trong mô hình này, đổi thứ tự rule, kết quả có thể đổi." Không gắn nhãn S1 5.2.2 cho câu này |
| C4b | Hình nhịp 4: "hai rule đổi chỗ, gói 2 đổi kết quả thành CHO PHÉP" | Visual nhịp 4 | FACT (kết quả chạy) | code | **SAI / không được code chứng minh** | **major** | Chạy lại: với đúng 3 `RULES` của ví dụ, mọi hoán vị (6/6) cho gói 198.51.100.7:22 = deny và gói 443 = allow; rule 3 chỉ cho 203.0.113.0/24 nên không liên quan. Assert trong code đổi kết quả bằng cách **thêm** một rule mới "allow 22 từ 198.51.100.0/24" lên đầu, không phải đổi chỗ hai rule hiện có. Hình hiện tại hiển thị một kết quả mà dữ liệu của chính ví dụ không tạo ra. Sửa (chọn một): (a) cảnh nhỏ nói đúng: thêm rule "cho phép port 22 từ 198.51.100.0/24" lên đầu bảng, rồi gói 2 đổi thành CHO PHÉP, và ghi rõ "rule thêm vào cho minh hoạ" (khớp assert code); (b) sửa `RULES` trong code để hai rule đổi chỗ thật sự đổi kết quả (vd. thêm rule allow 22 cùng dải ở vị trí sau rule deny, chạy lại, cập nhật mọi hình); (c) bỏ cảnh nhỏ này (script đã cho phép cắt câu). Lưu ý lời đọc không sai; lỗi nằm ở cột Visual/On-screen. Cột "Nhãn" nhịp 4 cũng ghi "assert đảo thứ tự", cần đổi cho đúng thực tế |
| C5 | Gói không khớp thì theo mặc định; default deny = chặn | VO+hình nhịp 5 | FACT | S1 Phụ lục A ("Deny by Default: To block all inbound and outbound traffic that has not been expressly permitted by firewall policy"); S5 ("chain policy determines the fate"); code dòng 4 | verified | — | |
| C6 | Hướng dẫn của NIST khuyến nghị, nói chung, chặn lưu lượng chưa được cho phép rõ ràng, vì giảm rủi ro tấn công | VO+hình nhịp 5 | FACT | S1 ES: "Generally, all inbound and outbound traffic not expressly permitted ... should be blocked because such traffic is not needed by the organization. This practice reduces the risk of attack" | verified | — | "Nói chung" khớp "Generally"; gọi "hướng dẫn" khớp tiêu đề "Guidelines". "Vì giảm rủi ro tấn công" là hệ quả NIST nêu (lý do chính của NIST là lưu lượng đó tổ chức không cần; rủi ro là kết quả "this practice reduces"). Chấp nhận. Có thể ghi nguồn là "NIST SP 800-41 Rev.1 (2009)" trên hình để không hiểu là bản mới |
| C7 | Stateless không theo dõi trạng thái của luồng | VO+hình nhịp 6 | FACT | S1 2.1.1 ("do not keep track of the state of each flow of traffic") | verified | — | |
| C8 | Stateful theo dõi kết nối, chặn gói lệch khỏi trạng thái mong đợi | VO+hình nhịp 6 | FACT | S1 2.1.2 (khớp nguyên văn) | verified | — | |
| C9 | Mô hình trong video chỉ là stateless | VO+hình nhịp 6 | FACT (code) | `first_match_demo.py`: chỉ khớp thuộc tính, không có bảng trạng thái | verified | — | Giữ thẻ stateful là sơ đồ khái niệm, không gắn vào bảng rule |
| C10 | Firewall có thể chạy trên chính máy cần bảo vệ (host-based), thêm một lớp bảo vệ | VO nhịp 7 | FACT | S1 2.2.1 ("additional layer of security", "residing on the hosts they are protecting") | verified | — | |
| C11 | Firewall chỉ hiệu quả với lưu lượng nó kiểm tra được; không đọc được dữ liệu ứng dụng đã mã hoá | VO+hình nhịp 8 | FACT | S1 2.3 ("can only work effectively on traffic that they can inspect"; "cannot read application data that is encrypted, such as ... S/MIME or OpenPGP ... or files that are manually encrypted") | verified, hơi tuyệt đối | minor | NIST nêu "application data that is encrypted" với ví dụ S/MIME, OpenPGP; câu VO không có hedge nhưng bám đúng chữ. Có thể thêm "thường" hoặc "trừ khi nó được cấu hình để giải mã" nếu cần chặt; không bắt buộc. Không nói "an toàn tuyệt đối", không nói "chặn mọi tấn công": đạt |
| C12 | IP ví dụ thuộc dải dành cho tài liệu | script, hình | FACT | S2 ("192.0.2.0/24 (TEST-NET-1), 198.51.100.0/24 (TEST-NET-2), and 203.0.113.0/24 (TEST-NET-3) are provided for use in documentation") | verified | — | |
| C13 | Kết quả: 443 → cho phép (rule 2); 22 → chặn (rule 1); 3306 → chặn mặc định | hình nhịp 1, 4, 5 | FACT (chạy code) | `first_match_demo.py` | verified | — | Chạy lại, khớp từng dòng với `first_match_demo.out` |
| C14 | Hook: "Một gói tin đến port 3306 ... mà không rule nào nhắc tới ... Ví dụ giả định" | VO+hình nhịp 1 | ASSUMPTION | code | verified | — | Nhãn "giả định" có trong lời và trên hình; hook được nội dung (nhịp 5) trả lời; không clickbait. 3306 không bị gán là MySQL |
| C15 | Takeaway: xét theo rule, không khớp thì mặc định, chỉ là một lớp bảo vệ | VO nhịp 9 | FACT | S1 2.2.1, 2.3; S5 | verified | — | |

## Code
- File: `research/code/first_match_demo.py` (+ `.out`, README). Chạy lại `python3 -I` trên Python 3.9.6: in 5 dòng + "OK: tat ca assert dat", diff với `.out` khớp nội dung.
- Khớp hình: gói 1 (443) allow rule 2; gói 2 (22) deny rule 1; gói 3 (3306) deny mặc định. Khớp.
- Phát hiện thêm (xem C4b): thử 6 hoán vị của 3 `RULES`, kết quả 443 và 22 từ 198.51.100.7 không đổi; cảnh "đổi chỗ" không tái hiện được bằng code hiện có.
- Code là mô hình đơn giản, không stateful, không phải firewall thật; script đã nói rõ.

## Hook & tiêu đề
- Hook #2 được nội dung chứng minh (nhịp 5). Tiêu đề "Firewall bảo vệ hệ thống thế nào?" không hứa quá. Đạt.

## Bảo mật, PII, ẩn danh
- [x] Không PII, không credentials, không tên công ty/khách hàng; IP/port đều giả định (RFC 5737)
- [x] Không có EXPERIENCE nên không cần ẩn danh
- [x] Nội dung SEC chỉ ở mức giáo dục & phòng thủ: không exploit, không cách vượt/né, không quét cổng, không cú pháp ufw/iptables/nftables trong VO/hình; không số liệu hiệu năng; không "an toàn tuyệt đối"/"chặn mọi tấn công"

## Tổng kết
- Blocker: 0 · Major: 1 (C4b, hình nhịp 4 "đổi chỗ" không khớp code) · Minor: 3 (C4a thêm "trong mô hình này" cho câu độc lập; C11 hơi tuyệt đối; nhãn nhịp 4 trong script cần đổi)
- `gates.fact_check: failed` cho tới khi sửa C4b. Sau khi sửa, chỉ cần fact-checker đọc lại nhịp 4 (và chạy lại code nếu chọn phương án b).

---

# Lần kiểm 2 (delta) — 2026-12-08

**Kết quả: passed (0 blocker, 0 major, 0 minor còn mở).** Lần 1 (failed, C4b) giữ nguyên ở trên làm lịch sử.

## Đã làm
- Chạy lại `python3 -I research/code/first_match_demo.py`: 5 dòng + "OK: tat ca assert dat", diff với `.out` khớp.
- Kiểm `allow_first` (dòng 49–51): là `[allow in tcp 198.51.100.0/24 -> 192.0.2.10/32 :22] + RULES`, tức thêm rule lên đầu, không hoán vị. Assert: 198.51.100.7:22 = allow với `allow_first`, = deny với `RULES`.
- Chạy thêm 5 gói mẫu với `RULES` và `allow_first`: chỉ gói 198.51.100.7:22 đổi deny → allow; 443 (allow), 203.0.113.5:22 (allow), 3306 (deny), udp 53 (deny) không đổi.

## Đối chiếu chữ mới
| ID | Nội dung | Verdict |
|---|---|---|
| C4a | VO nhịp 4: "Trong mô hình này, thêm rule lên đầu bảng, kết quả có thể đổi." Khớp `allow_first`, có hedge "trong mô hình này" và "có thể", tự đủ khi bị cắt rời | verified |
| C4b | Hình nhịp 4: thêm rule "cho phép port 22 từ 198.51.100.0/24" lên đầu bảng → gói 2 CHO PHÉP, nhãn "rule thêm vào để minh hoạ", ghi rõ không phải đổi chỗ. Khớp code | verified (lỗi lần 1 đã khắc phục) |
| C3 | VO "Trong mô hình này, rule xét theo thứ tự: gói đầu khớp rule cho phép, gói hai khớp rule chặn" khớp output dòng 1–2 | verified |
| C6 | Hình nhịp 5 ghi "NIST SP 800-41 Rev.1 (2009)", "nói chung": khớp S1 (CSRC: 09/28/09, Final) | verified |
| C11 | Nhịp 8 đã thêm "thường": hedge khớp NIST 2.3 | verified |

## Kiểm các điểm được hỏi
- "Đổi chỗ"/"đảo thứ tự": grep script.vi.md chỉ còn 1 lần, trong dấu ngoặc phủ định ở Visual nhịp 4 ("không phải đổi chỗ hai rule có sẵn"). Không còn trong VO hay On-screen. Đạt. Trong fact-check.md lần 1 các cụm này chỉ là mô tả lỗi.
- "Mô hình này" (VO) và "mô hình đơn giản" (On-screen + nhãn suốt phim): nhất quán chấp nhận được, cùng chỉ một mô hình, nhãn trên hình giải nghĩa "mô hình này" là mô hình đơn giản. Không phải lỗi.
- Không phát sinh vấn đề mới: không cách vượt/né, không cú pháp ufw/iptables, không số liệu hiệu năng, không PII; IP thuộc RFC 5737; không khẳng định mọi firewall dừng ở rule khớp đầu.

## Ghi chú không chặn
- Ước lượng thời lượng 78–88 s vượt khung nếu quá 82 s: script đã nêu thứ tự cắt, bắt buộc đo lại bằng TTS. Thuộc QA/production, không phải lỗi fact.
- Cột Nhãn nhịp 4 đã đổi từ "đảo thứ tự" thành "thêm rule allow 22 lên đầu bảng": đạt.

`status.yaml: gates.fact_check = passed`.

---

# Delta fact-check chữ trên hình (sau dựng) — 2026-12-08

**Kết quả: passed (0 blocker, 0 major; 3 minor tuỳ chọn, không bắt buộc đổi hình).** `gates.fact_check` giữ `passed`.

## Đã làm
- Chạy `python3 -I research/code/onscreen_xray.py`: assert đạt, JSON ra khớp bảng. Rules: 1 CHẶN 198.51.100.0/24 :22 · 2 CHO PHÉP bất kỳ :443 · 3 CHO PHÉP 203.0.113.0/24 :22. Gói: 198.51.100.7:443 CHO PHÉP rule 2; 198.51.100.7:22 CHẶN rule 1; 203.0.113.5:3306 CHẶN mặc định. `added`: CHO PHÉP 198.51.100.0/24 :22, kết quả CHO PHÉP. Khớp `first_match_demo.py`/`.out`.
- Đọc `video/film.js` để xem chữ và hình thực tế vẽ (chuỗi từ `onscreen.json`; chuỗi tĩnh trong code). Grep film.js/main.js/index.html: không có ufw, iptables, "đổi chỗ", "an toàn tuyệt đối", "chặn mọi tấn công", cách vượt/né.
- Chưa xem frame render; kết luận dựa trên mã dựng và storyboard, QA nên xem frame.

## Từng nhãn
| Nhãn | Verdict | Ghi chú / đề xuất |
|---|---|---|
| Hàng rule 1–3 (hành động, nguồn, port) | verified | Khớp `RULES`. "bất kỳ" = `src None` đúng. Hướng vào/TCP/đích 192.0.2.10 ngầm; hàng không gợi ý cú pháp ufw/iptables. Minor (tuỳ chọn): bảng không ghi cột "nguồn"/"port đích"; nếu muốn rõ, tiêu đề bảng có thể thêm "nguồn · port đích". Không bắt buộc |
| Hàng chèn `+ CHO PHÉP 198.51.100.0/24 :22` | verified | Khớp `allow_first`; "+" không đánh số nên không xung đột "rule 1"; hàng cũ giữ số 1–3. Không có chữ "đổi chỗ" |
| Nhịp 4: thêm rule lên đầu → gói 198.51.100.7:22 CHẶN → CHO PHÉP, nhãn "rule thêm vào để minh hoạ" | verified | Đúng assert dòng 50–51 của code. Hàng chèn hiện lên đầu, gói quét lại; không có hoán vị |
| "⇒ CHO PHÉP (rule 2)", "⇒ CHẶN (rule 1)" | verified | Khớp `.out` dòng 1, 2 |
| "⇒ CHO PHÉP" sau khi thêm rule (không số rule) | verified | Khớp assert `allow_first`. Không ghi "(rule 1)" nên không nhầm với rule CHẶN có sẵn |
| Sau nhịp 4: hàng chèn rút, gói 2 về CHẶN | verified | Khớp `decide(…, RULES)` = deny |
| Nhịp 5: ✗ ✗ ✗ rồi hàng "mặc định: chặn" kèm ✓ đỏ; "⇒ không rule nào khớp ⇒ CHẶN (mặc định)"; DEFAULT DENY | verified, minor | Khớp `.out` dòng 4. ✓ đỏ theo cùng quy ước đã dùng ở nhịp 4 (✓ = áp dụng/khớp, màu = phán quyết; hàng rule 1 CHẶN cũng ✓ đỏ), kèm chữ "CHẶN" và viền đứt nét phân biệt với rule. Nguy cơ hiểu nhầm thấp. Đề xuất tuỳ chọn: với hàng mặc định dùng mũi tên con trỏ dừng thay vì ✓ để không đọc là "khớp một rule" |
| "NIST SP 800-41 Rev.1 (2009):" / "nói chung", / chặn thứ chưa được cho phép rõ ràng | verified, minor | Khớp S1 ES ("Generally… not expressly permitted… reduces the risk of attack"); đã bỏ "mọi", hedge "nói chung" có. Dấu nháy quanh "nói chung" là bản dịch, có thể bị đọc là trích nguyên văn; đề xuất tuỳ chọn bỏ nháy hoặc giữ vì chỉ một cụm hedge. Không gọi "chuẩn hiện hành": đạt |
| Thẻ STATELESS / STATEFUL | verified | Chữ khớp S1 2.1.1, 2.1.2. Sơ đồ stateful: bảng trạng thái ba dòng + gói lệch gạch chéo, không chữ, tách khỏi bảng rule; không có code/dòng theo dõi kết nối trong cảnh rule |
| "Mô hình trong video: stateless" | verified | Khớp C9 (code chỉ khớp thuộc tính) |
| "Ví dụ giả định, mô hình đơn giản" (suốt phim) | verified | Nhãn đúng bản chất; là cờ nhịp 1 trong script |
| IP 198.51.100.7, 203.0.113.5, 192.0.2.10 | verified | Cả ba thuộc TEST-NET-2/3/1 (S2), cùng cờ "giả định". Không PII |
| FIREWALL TRÊN MÁY (host-based) / thêm một lớp bảo vệ | verified | S1 2.2.1 |
| GIỚI HẠN: chỉ hiệu quả với lưu lượng kiểm tra được / không đọc được dữ liệu ứng dụng đã mã hoá; ✓ ở đầu gói, dữ liệu đen + ổ khoá | verified, minor | Khớp S1 2.3 ("cannot read application data that is encrypted"). "Đen = không xuyên qua", phần đầu gói vẫn thấy (✓): đúng nghĩa. Hedge "thường": CÓ trong lời và phụ đề (srt dòng 112), KHÔNG có trên chữ hình. Chữ hình bám đúng câu nguồn không hedge nên không sai; nếu muốn đồng nhất, đề xuất chữ hình "thường không đọc được dữ liệu ứng dụng đã mã hoá". Tuỳ chọn |
| "RULE → khớp thì theo rule · không khớp → mặc định · một lớp bảo vệ" | verified | Khớp tóm tắt, không khái quát quá |
| "Giọng đọc tạo bằng TTS (AI)" | verified | Nhãn công khai, không khẳng định kỹ thuật; khớp thực tế (TTS Hải Đăng) |
| Chữ cấm (ufw/iptables, vượt/né, "an toàn tuyệt đối", "chặn mọi tấn công") | verified | Không có trong film.js/main.js/index.html |

## Kết luận
Không có lỗi buộc đổi hình. Ba đề xuất tuỳ chọn (thêm "thường" trên hình nhịp 8; bỏ dấu nháy quanh "nói chung"; không dùng ✓ cho hàng mặc định) chỉ để giảm nguy cơ hiểu nhầm, producer/QA tự quyết. `gates.fact_check = passed`.
