# Script (vi) — Firewall bảo vệ hệ thống thế nào?

- **ID:** 2026-112-it24-firewall-bao-ve-he-thong-the-nao
- **Phiên bản:** v1.0 (2026-12-08)
- **Số từ (VO):** 234 từ viết (đếm theo dấu cách, chưa gồm outro cố định). Có 1 con số đọc thành lời (3306) và nhiều thuật ngữ tiếng Anh/viết tắt (NIST, TCP, UDP, IP). **Ước lượng:** 78–88 s lời đọc, bắt buộc đo lại bằng TTS (`render.py --verify 3`). Nếu quá 82 s, cắt theo thứ tự: câu "Trong mô hình này, thêm rule lên đầu bảng…" ở nhịp 4, nửa sau nhịp 5 ("vì giảm rủi ro tấn công"), nhịp 7.
- **Ý chính:** Firewall áp một bộ rule lên lưu lượng mạng để cho phép hoặc chặn; lưu lượng không khớp rule nào thì theo chính sách mặc định (thường là default deny); nó là một lớp bảo vệ có giới hạn, không phải bảo mật hoàn chỉnh.
- **Style (Lemo, gợi ý từ brief):** `security-xray`; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do.

## Phương án hook

1. "Ba gói tin đến cùng một máy chủ giả định. Một gói được qua, hai gói bị chặn. Ai quyết định?" (mở bằng tình huống, nhưng "hai gói bị chặn" gộp cả gói mặc định, mơ hồ hơn)
2. "Một gói tin đến port 3306 của máy chủ, mà không rule nào nhắc tới. Firewall cho qua hay chặn? Ví dụ giả định." (vấn đề cụ thể, được trả lời ở nhịp 5, chạy thật trong `first_match_demo.out` dòng 4)

**Chọn:** #2. Lý do: nêu đúng một câu hỏi cụ thể mà nội dung trả lời (default deny, S1), không hứa hẹn thêm, và ghi "giả định" ngay trong lời. Frame đầu hiện trọn bảng 3 gói + 3 rule để người xem thấy gói thứ ba (3306) không khớp rule nào.

## Kịch bản

IP trong ví dụ thuộc dải tài liệu RFC 5737 [S2]; mọi IP/port là **giả định**, nhãn "Ví dụ giả định, mô hình đơn giản" hiện suốt phim.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Một gói tin đến port 3306 của máy chủ, mà không rule nào nhắc tới. Firewall cho qua hay chặn? Ví dụ giả định. | máy chủ 192.0.2.10 / gói: 203.0.113.5 → port 3306 / ? CHO QUA hay CHẶN / "Ví dụ giả định, mô hình đơn giản" | Frame đầu hiện trọn: máy chủ ở giữa, bảng 3 rule và 3 gói tin chờ; gói thứ ba (3306) nhấp nháy dấu "?" | ASSUMPTION (ví dụ do mình viết, IP dải RFC 5737) · FACT [S2] (dải IP dùng cho tài liệu) |
| 2 | 8–15s | Firewall là bộ lọc lưu lượng mạng. Nó áp một bộ rule để cho phép hoặc chặn. | FIREWALL = bộ lọc lưu lượng / bộ rule → cho phép / chặn | Lưu lượng chạy qua một "cổng soi" có danh sách rule; kết quả hiện hai nhánh cho phép/chặn | FACT [S1 2.1.1, ES] |
| 3 | 15–25s | Mỗi rule có thể xét IP nguồn, IP đích, giao thức như TCP hay UDP, port, và chiều đi, vào hay ra. | RULE xét: IP nguồn · IP đích · giao thức · port · chiều (vào / ra) | Một dòng rule được tách thành các ô thuộc tính, mỗi ô sáng lần lượt; hai mũi tên "vào" và "ra" | FACT [S1 2.1.1] |
| 4 | 25–36s | Trong mô hình này, rule xét theo thứ tự: gói đầu khớp rule cho phép, gói hai khớp rule chặn. Trong mô hình này, thêm rule lên đầu bảng, kết quả có thể đổi. | Gói 1: 198.51.100.7 → port 443 ⇒ CHO PHÉP (rule 2) / Gói 2: 198.51.100.7 → port 22 ⇒ CHẶN (rule 1) / "mô hình đơn giản, rule xét theo thứ tự" / cảnh nhỏ: "rule thêm vào để minh hoạ" | Gói chạy xuống danh sách rule từ trên xuống, dừng ở rule khớp đầu tiên trong mô hình này. Cảnh nhỏ: thêm rule "cho phép port 22 từ 198.51.100.0/24" lên đầu bảng → gói 2 đổi thành CHO PHÉP; ghi rõ "rule thêm vào để minh hoạ" (không phải đổi chỗ hai rule có sẵn) | FACT (kết quả chạy `first_match_demo.py`, assert `allow_first`: thêm rule allow 22 lên đầu bảng) · FACT [S5] (quy tắc xét tuần tự) · ASSUMPTION (mô hình) |
| 5 | 36–50s | Gói thứ ba không khớp rule nào, nên theo mặc định: default deny, tức là chặn. Hướng dẫn của NIST khuyến nghị, nói chung, chặn mọi lưu lượng chưa được cho phép rõ ràng, vì giảm rủi ro tấn công. | Gói 3: 203.0.113.5 → port 3306 ⇒ không rule nào khớp ⇒ CHẶN (mặc định) / DEFAULT DENY / NIST SP 800-41 Rev.1 (2009): "nói chung", chặn thứ chưa được cho phép rõ ràng | Gói 3 chạy hết danh sách, không khớp, rơi vào ô "mặc định: chặn"; thẻ NIST hiện kèm chữ "nói chung" | FACT [S1 ES, Phụ lục A] · FACT (kết quả chạy `first_match_demo.out` dòng 4) |
| 6 | 50–62s | Có hai kiểu. Stateless không theo dõi trạng thái của luồng. Stateful thì theo dõi kết nối, và chặn gói lệch khỏi trạng thái mong đợi. Mô hình này chỉ là stateless. | STATELESS: không theo dõi trạng thái luồng / STATEFUL: theo dõi kết nối, chặn gói lệch trạng thái / "Mô hình trong video: stateless" | Hai thẻ cạnh nhau. Thẻ stateful chỉ là sơ đồ khái niệm (bảng trạng thái), không gắn vào bảng rule của ví dụ; ví dụ giữ nguyên là khớp thuộc tính, không có dấu hiệu theo dõi kết nối | FACT [S1 2.1.1, 2.1.2] · ASSUMPTION (mô hình ví dụ là stateless) |
| 7 | 62–69s | Firewall còn chạy được ngay trên máy cần bảo vệ, gọi là host-based firewall, thêm một lớp bảo vệ. | FIREWALL TRÊN MÁY (host-based) / thêm một lớp bảo vệ | Máy chủ có vòng lọc bao quanh bên trong, ngoài vòng là firewall mạng | FACT [S1 2.2.1] |
| 8 | 69–77s | Nhưng firewall chỉ hiệu quả với lưu lượng nó kiểm tra được, và thường không đọc được dữ liệu ứng dụng đã mã hoá. | GIỚI HẠN: chỉ hiệu quả với lưu lượng kiểm tra được / không đọc được dữ liệu ứng dụng đã mã hoá | Gói tin có khoá mã hoá: lớp "soi" nhìn được phần đầu nhưng phần dữ liệu mờ đi | FACT [S1 2.3] |
| 9 | 77–84s | Nhớ nhé: firewall xét lưu lượng theo rule, không khớp thì theo mặc định, và nó chỉ là một lớp bảo vệ. | RULE → khớp thì theo rule / không khớp → mặc định / một lớp bảo vệ | Sơ đồ ba bước gọn lại; sau đó outro cố định tự nối | FACT [S1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Ghi chú hình thức: không có `OPINION`/`EXPERIENCE`/`[UNVERIFIED]` trong tập này. Thời điểm là ước lượng, cần đo lại sau TTS. Không nói "mọi firewall khớp rule đầu tiên thì dừng", không nói "có firewall là an toàn", không số liệu hiệu năng, không cú pháp ufw/iptables, không cách vượt/né firewall.

## Code trên màn hình
Không bắt buộc hiện code. Nếu hiện: chỉ bảng `RULES` và các dòng kết quả từ `research/code/first_match_demo.py` (Python 3.9.6, assert đạt, output `first_match_demo.out`), kèm nhãn "mô hình đơn giản, dữ liệu giả định". Hình không được gợi ý theo dõi kết nối (code không stateful). Output/kết quả trên hình phải lấy từ code, không gõ tay.

## Takeaway (1 câu)
Firewall xét lưu lượng theo rule, không khớp thì theo mặc định, và nó chỉ là một lớp bảo vệ.

## Khẳng định cần fact-check

| ID | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Firewall áp một bộ rule lên lưu lượng để cho phép hoặc chặn | S1 2.1.1, ES; S5 | verified |
| C2 | Rule có thể xét IP nguồn, IP đích, giao thức (TCP/UDP), port, chiều vào/ra | S1 2.1.1 | verified |
| C3 | "Trong mô hình này, rule xét theo thứ tự"; gói khớp rule thì áp hành động của rule đó (đúng cho mô hình code, không khái quát mọi firewall) | code `first_match_demo.py`; S5 (xét tuần tự) | verified cho mô hình; VO có giới hạn "mô hình đơn giản" |
| C4a | "Trong mô hình này, thêm rule lên đầu bảng, kết quả có thể đổi" (VO, tự đủ hedge khi bị cắt rời; không gắn NIST) | code (assert `allow_first`) | verified cho mô hình |
| C4b | Hình nhịp 4: thêm rule "cho phép port 22 từ 198.51.100.0/24" lên đầu bảng → gói 198.51.100.7:22 đổi từ CHẶN thành CHO PHÉP; ghi "rule thêm vào để minh hoạ" (không phải đổi chỗ hai rule có sẵn: 6/6 hoán vị không đổi kết quả) | code (`allow_first` + 2 assert dòng 50–51) | verified cho mô hình |
| C5 | Gói không khớp rule nào thì theo mặc định; default deny = chặn thứ chưa cho phép rõ ràng | S1 Phụ lục A; S5 (policy); code dòng 4 | verified |
| C6 | Hướng dẫn của NIST khuyến nghị "nói chung" chặn mọi lưu lượng chưa được cho phép rõ ràng, vì giảm rủi ro tấn công | S1 ES ("Generally...This practice reduces the risk of attack") | verified (NIST SP 800-41 Rev.1, 2009; không gọi "chuẩn hiện hành") |
| C7 | Stateless không theo dõi trạng thái của luồng | S1 2.1.1 | verified |
| C8 | Stateful theo dõi kết nối và chặn gói lệch khỏi trạng thái mong đợi | S1 2.1.2 | verified |
| C9 | Mô hình trong video chỉ là stateless (khớp thuộc tính, không theo dõi kết nối) | code `first_match_demo.py` | verified |
| C10 | Firewall có thể chạy trên chính máy cần bảo vệ (host-based), là thêm một lớp bảo vệ | S1 2.2.1 | verified |
| C11 | Firewall chỉ hiệu quả với lưu lượng nó kiểm tra được; thường không đọc được dữ liệu ứng dụng đã mã hoá | S1 2.3 | verified |
| C12 | IP ví dụ thuộc dải dùng cho tài liệu (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) | S2 | verified |
| C13 | Kết quả 3 gói: 443 → cho phép (rule 2); 22 → chặn (rule 1); 3306 → chặn mặc định | `first_match_demo.out` dòng 1, 2, 4 | verified (chạy thật 3.9.6) |

## Cần fact-check chú ý
- **Nhịp 4 (C3, C4):** "rule được xét theo thứ tự" chỉ nói cho mô hình đơn giản; hình có chữ "trong mô hình đơn giản". Không có chữ nào khẳng định mọi firewall khớp rule đầu tiên rồi dừng (S4: accept ở một chain không nhất thiết cuối cùng). Câu "thêm rule lên đầu bảng, kết quả có thể đổi" dựa trên assert `allow_first` của code (thêm rule mới, không phải đổi chỗ); không gắn NIST.
- **Nhịp 5 (C6):** "nói chung" là hedge bắt buộc (S1 nói "Generally"); đã bỏ câu "chiều ra thường nới hơn" để không khái quát. Gọi "hướng dẫn của NIST", không gọi chuẩn hiện hành; chưa kiểm có Rev.2 hay không.
- **Nhịp 6 (C7–C9):** stateful chỉ là khái niệm (sơ đồ), hình không được gợi ý code theo dõi kết nối. Ví dụ ở nhịp 4–5 là stateless.
- **Nhịp 8 (C11):** chỉ dùng giới hạn có nguồn S1 2.3; không nói "chặn mọi tấn công", không nói "an toàn tuyệt đối".
- **Ví dụ giả định (C12, C13):** mọi IP/port thuộc dải RFC 5737 hoặc giả định; nhãn "giả định" trong lời (nhịp 1) và trên hình.
- Nguồn S3–S5 qua công cụ fetch có tóm tắt (ghi ở sources.md); nên mở lại đối chiếu S5 cho "xét tuần tự".
- Không có số liệu hiệu năng, không có sản phẩm/nhà cung cấp, không có cú pháp ufw/iptables, không có cách vượt/né.

## Danh sách thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu ASR không ổn. Người nghe duyệt cuối.

| Thuật ngữ | Đề xuất ghi ban đầu (tts) | Ghi chú |
|---|---|---|
| firewall | firewall | |
| rule | rule | |
| port | port | |
| default deny | default deny | đọc cả cụm |
| stateless | stateless | cần nghe |
| stateful | stateful | cần nghe |
| host-based firewall | host based firewall | bỏ gạch nối |
| NIST | N I S T hoặc "nist" | thử biến thể, chắc chắn cần nghe |
| IP | I P | tách chữ cái |
| TCP | T C P | tách chữ cái |
| UDP | U D P | tách chữ cái |

Số trong VO: `3306` (nhịp 1) → `pronunciation.tsv` chuyển thành "ba nghìn ba trăm linh sáu" (hoặc "ba ba không sáu"; chọn bằng tai). IP/số khác nằm trên hình, VO không đọc.
