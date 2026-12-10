# Sources — 2026-112-it24-firewall-bao-ve-he-thong-the-nao

Môi trường: Python 3.9.6 (macOS) chỉ dùng thư viện chuẩn. NIST SP 800-41 Rev.1 (2009, bản Legacy; phát hành 2009-09) đọc từ PDF đã tải và trích bằng pdftotext (nguyên văn, có số mục). Trang web khác lấy qua công cụ fetch có tóm tắt: các đoạn trong ngoặc kép do công cụ trả về; fact-checker nên mở lại đối chiếu. Lưu ý: SP 800-41 Rev.1 là bản cũ (2009); chưa kiểm tra có bản thay thế hay không, nên không nói "chuẩn hiện hành".

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | NIST SP 800-41 Rev.1 — Guidelines on Firewalls and Firewall Policy (Scarfone, Hoffman) | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf | 2026-12-08 | KĐ1, 2, 3, 4, 5; giới hạn (mục 2.3) |
| S2 | A | RFC 5737 — IPv4 Address Blocks Reserved for Documentation | https://www.rfc-editor.org/rfc/rfc5737 | 2026-12-08 | Dải 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 dùng cho tài liệu |
| S3 | A | nftables wiki — Quick reference: nftables in 10 minutes | https://wiki.nftables.org/wiki-nftables/index.php/Quick_reference-nftables_in_10_minutes | 2026-12-08 | accept/drop dừng đánh giá các quy tắc còn lại; policy drop |
| S4 | A | nftables wiki — Configuring chains | https://wiki.nftables.org/wiki-nftables/index.php/Configuring_chains | 2026-12-08 | Policy = verdict mặc định khi hết chain; accept không nhất thiết là cuối cùng giữa các chain; drop có hiệu lực ngay |
| S5 | A | iptables(8) man page (man7.org) | https://man7.org/linux/man-pages/man8/iptables.8.html | 2026-12-08 | Quy tắc xét tuần tự: không khớp thì xét quy tắc kế; hết chain thì theo policy |

## Trích dẫn nguyên văn
- S1 ES (Executive Summary): "Generally, all inbound and outbound traffic not expressly permitted by the firewall policy should be blocked because such traffic is not needed by the organization. This practice reduces the risk of attack" (KĐ3). Phụ lục A: "Deny by Default: To block all inbound and outbound traffic that has not been expressly permitted by firewall policy." Mục 4.1 (Policies Based on IP Addresses and Protocols): "deny by default policies should be used for incoming TCP and UDP traffic. Less stringent policies are generally used for outgoing" (KĐ3; chiều đi ra thường nới hơn).
- S1 ES: "A firewall policy defines how an organization's firewalls should handle inbound and outbound network traffic for specific IP addresses and address ranges, protocols, applications, and content types" (KĐ1, 2).
- S1 2.1.1 (Packet Filtering): "These devices, also known as stateless inspection firewalls, do not keep track of the state of each flow of traffic that passes though the firewall" / "Their access control functionality is governed by a set of directives referred to as a ruleset." / thuộc tính: source IP, destination address, protocol (TCP, UDP, ICMP), "session source and destination ports", "The interface being traversed by the packet, and its direction (inbound or outbound)." (KĐ2, 4). "Filtering inbound traffic is known as ingress filtering. Outgoing traffic can also be filtered, ... egress filtering."
- S1 2.1.2 (Stateful Inspection): "Stateful inspection improves on the functions of packet filters by tracking the state of connections and blocking packets that deviate from the expected state." / "stateful inspection keeps track of each connection in a state table ... typically include source IP address, destination IP address, port numbers, and connection state information." (KĐ4)
- S1 2.2.1: "Host-based firewalls for servers and personal firewalls for desktop and laptop personal computers (PC) provide an additional layer of security against network-based attacks. These firewalls are software-based, residing on the hosts they are protecting—each monitors and controls the incoming and outgoing network traffic for a single host." / "...provides protection against malicious activity from all hosts, including those on the same subnet or on other internal subnets not separated by a network firewall." (KĐ5)
- S1 2.3 (Limitations of Firewall Inspection): "Firewalls can only work effectively on traffic that they can inspect." / "Firewalls also cannot read application data that is encrypted" (SSH, TLS/IPsec, S/MIME...) / tunnel không hiểu thì không diễn giải được. (giới hạn có nguồn)
- S1 5.2.2: "Some vendors have restrictions or suggestions on the order of the rules in a ruleset." (thứ tự quy tắc có ý nghĩa; NIST KHÔNG nêu nguyên tắc "first match wins" bằng chữ.)
- S2: "The blocks 192.0.2.0/24 (TEST-NET-1), 198.51.100.0/24 (TEST-NET-2), and 203.0.113.0/24 (TEST-NET-3) are provided for use in documentation." / "Three IPv4 unicast address blocks are reserved for use in examples in specifications and other documents."
- S3: "accept: Accept the packet and stop the remain rules evaluation." / "drop: Drop the packet and stop the remain rules evaluation." / "Setting the policy to drop discards all packets that have not been accepted by the ruleset."
- S4: policy là "the default verdict that will be applied to packets reaching the end of the chain"; "drops take immediate effect, with no further rules or chains being evaluated"; "an accept verdict - be it by way of a rule or the default chain policy - isn't necessarily final."; nếu không đặt policy thì mặc định accept.
- S5: "A firewall rule specifies criteria for a packet and a target. If the packet does not match, the next rule in the chain is examined; if it does match, then the next rule is specified by the value of the target" / "the target specified by the chain policy determines the fate of the packet."

## Kết quả kiểm theo khẳng định brief
| # | Khẳng định | Kết quả | Nguồn |
|---|-----------|---------|-------|
| 1 | Firewall áp quy tắc để cho phép/chặn lưu lượng | Xác nhận | S1 (2.1.1, ES), S5 |
| 2 | Quy tắc xét địa chỉ, cổng, giao thức, chiều đi | Xác nhận (nguồn, đích, giao thức, cổng, giao diện + chiều) | S1 2.1.1 |
| 3 | Default deny vs default allow | Default deny: xác nhận (S1, S3). "Cho phép mọi thứ trừ cái chặn" như một chính sách đối lập: S1 chỉ nêu "Less stringent policies" cho chiều ra; S4 cho biết policy mặc định của base chain nftables là accept nếu không đặt. KHÔNG có câu nào của NIST đặt tên "default allow". | S1, S3, S4 |
| 4 | Stateless vs stateful | Xác nhận | S1 2.1.1, 2.1.2 |
| 5 | Firewall mạng vs trên máy | Xác nhận (host-based nằm trên chính máy, kiểm soát lưu lượng của một máy) | S1 2.2.1 |
| 6 | Bộ khớp "khớp quy tắc đầu tiên thắng" bằng Python | Code chạy, có assert. Nguyên tắc xét tuần tự có nguồn (S5) nhưng "first match wins" tuyệt đối KHÔNG đúng với mọi firewall (S4). Chỉ nói là mô hình đơn giản. | S5, S3, S4, code |

## Không tìm được nguồn / BỎ khỏi script
- "Mọi firewall đều khớp quy tắc đầu tiên thắng": BỎ (S4 chứng minh accept không nhất thiết cuối cùng; NIST không nêu). Chỉ nói "nhiều firewall xét quy tắc theo thứ tự" hoặc "trong mô hình này".
- "Có firewall là an toàn": BỎ. Có thể nói firewall là "additional layer" (S1) và có giới hạn (S1 2.3).
- Khẳng định "firewall chặn được mọi tấn công / chặn được mã độc": không có nguồn, BỎ.
- Số liệu về tỷ lệ tấn công bị chặn, hiệu năng, độ trễ: không tìm, BỎ.
- Định nghĩa "firewall" một câu nguyên văn trong S1 chưa trích được từ đoạn đã đọc (chỉ có mô tả chức năng); dùng mô tả từ 2.1.1/2.2.1 thay vì trích "định nghĩa".
- Sản phẩm/nhà cung cấp, tên công cụ: không so sánh (brief cấm). Ufw: không dùng.
- Cách vượt/né firewall: không thu thập (theo yêu cầu).
