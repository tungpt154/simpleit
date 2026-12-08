# Notes — IT-24 Firewall bảo vệ hệ thống thế nào?

## Ví dụ mở đầu (GIẢ ĐỊNH, ghi rõ "giả định" trên hình và trong lời)
Máy chủ giả định 192.0.2.10 (dải tài liệu RFC 5737 [S2]); ba gói đến: 198.51.100.7 vào cổng 443 -> cho qua; 198.51.100.7 vào cổng 22 -> chặn; 203.0.113.5 vào cổng 3306 -> không quy tắc nào khớp -> chặn theo mặc định. Chạy thật: code/first_match_demo.py (Python 3.9.6, assert đạt, output code/first_match_demo.out). Không tìm/không dùng case study hay sự cố công khai (không cần, tránh bịa); không có câu chuyện kinh nghiệm cá nhân.

## CÓ THỂ nói (đã kiểm chứng)
1. Firewall áp một bộ quy tắc (ruleset) lên lưu lượng để cho phép hoặc chặn. [S1 2.1.1, ES]; trong Linux, quy tắc có "criteria + target" [S5].
2. Một quy tắc có thể xét: IP nguồn, IP đích, giao thức (TCP/UDP/ICMP), cổng nguồn/đích, và giao diện + chiều (vào/ra). [S1 2.1.1]. Chặn chiều vào gọi là ingress filtering, chiều ra là egress filtering. [S1]
3. Default deny: chặn mọi lưu lượng chưa được cho phép rõ ràng; NIST khuyến nghị "generally", lý do giảm rủi ro tấn công. [S1 ES, Phụ lục A]. Với TCP/UDP chiều vào nên deny by default; chiều ra thường nới hơn. [S1 4.1]
4. Stateless (packet filter): không theo dõi trạng thái từng luồng, nên không liên kết được nhiều yêu cầu trong cùng phiên. Stateful: theo dõi kết nối trong bảng trạng thái (IP nguồn/đích, cổng, trạng thái kết nối), chặn gói lệch trạng thái mong đợi. [S1 2.1.1, 2.1.2]
5. Firewall mạng vs trên máy: host-based chạy trên chính máy được bảo vệ, kiểm soát lưu lượng vào/ra của một máy, có thể chi tiết hơn; bảo vệ cả trước máy cùng mạng con không qua firewall mạng. [S1 2.2.1]
6. Quy tắc xét theo thứ tự: không khớp thì xét quy tắc kế, hết chain thì theo policy [S5]; nftables: accept/drop dừng việc xét các quy tắc còn lại [S3]; policy drop loại mọi gói chưa được ruleset chấp nhận [S3].
7. Giới hạn (có nguồn): firewall chỉ hiệu quả với lưu lượng nó kiểm tra được; không đọc được dữ liệu ứng dụng đã mã hoá; traffic tunnel không hiểu thì không diễn giải được. [S1 2.3]. Host-based/personal firewall là "additional layer of security". [S1 2.2.1]
8. Dải IP tài liệu 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 dành cho ví dụ trong tài liệu. [S2]

## KHÔNG được nói
- "Có firewall là an toàn" / "firewall chặn mọi tấn công" / chặn được mã độc nói chung (không nguồn cho cách nói tuyệt đối).
- "Mọi firewall khớp quy tắc đầu tiên rồi dừng": nftables có nhiều chain/hook, accept ở một chain không nhất thiết cuối cùng; drop thì có hiệu lực ngay [S4]. Nói "trong mô hình đơn giản này" hoặc "nhiều bộ lọc xét theo thứ tự".
- "Default allow" như thuật ngữ NIST: NIST không dùng; chỉ nói chính sách ngược lại là cho qua mọi thứ trừ cái bị chặn (diễn giải, nêu là cách hiểu chung), hoặc nêu nftables mặc định accept nếu không đặt policy [S4].
- "Default deny luôn tốt nhất cho mọi chiều": NIST nói "generally", chiều ra thường nới hơn [S1].
- Số liệu hiệu năng/độ trễ/tỷ lệ chặn; so sánh sản phẩm/nhà cung cấp; cú pháp lệnh cụ thể của ufw/iptables (không dùng, tránh rủi ro sai).
- Mọi cách vượt/né firewall, quét cổng, payload.
- "Code là firewall": nó chỉ là mô hình đơn giản, không stateful, không xử lý gói thật.
- "Ví dụ IP/cổng là thật": là giả định (RFC 5737).

## Sắc thái
- Stateless "không nhớ" nghĩa là không theo dõi trạng thái luồng; NIST: ít firewall bán hiện nay chỉ làm stateless thuần, nhưng packet filtering là lõi của hầu hết firewall hiện đại [S1 2.1.1]. Ví dụ stateless thuần: router dùng ACL.
- Stateful trong mô hình code: KHÔNG được mô phỏng; code chỉ là stateless khớp thuộc tính. Đừng để hình gợi ý code là stateful.
- Thứ tự quan trọng: đảo quy tắc "allow 22 cho dải A" lên trước "deny 22 dải A" đổi kết quả (assert trong code). Chỉ minh hoạ mô hình; tài liệu NIST chỉ nói một số nhà cung cấp có hạn chế/gợi ý về thứ tự [S1 5.2.2].
- Chiều đi: ingress/egress là hai chiều lọc khác nhau [S1]. Tên "inbound/outbound" tính theo giao diện bị đi qua.
- Quy tắc cổng: cổng đích thường chỉ định dịch vụ nghe trên máy đích; nhưng "cổng 443 = HTTPS" là quy ước, không nên nói như ép buộc (S1 nêu ví dụ TCP 80 cho web server).
- NIST SP 800-41 Rev.1 phát hành 2009 (bản Legacy); các khái niệm cơ bản vẫn nền tảng nhưng không nói tới tính năng mới (không khẳng định gì về firewall thế hệ mới). Chưa kiểm xem có Rev.2 hay không: nếu nhắc, nói "hướng dẫn của NIST" không nói "bản mới nhất".
- Python 3.9.6 đã chạy; mã chỉ dùng `ipaddress` (có từ 3.3), không khác biệt theo phiên bản.

## Hiểu lầm phổ biến
- "Firewall = bảo mật hoàn chỉnh": sai, nó là một lớp bổ sung và không đọc được dữ liệu mã hoá [S1 2.2.1, 2.3].
- "Firewall chỉ nằm ở rìa mạng": có cả firewall trên từng máy [S1 2.2.1].
- "Firewall chỉ lọc lưu lượng vào": còn lọc chiều ra (egress) [S1].
- "Chặn theo cổng là đủ": quy tắc stateless không biết gói thuộc kết nối nào; stateful khắc phục phần đó [S1 2.1.1-2.1.2].

## Ghi chú cho scriptwriter
- Brief cấm số liệu không nguồn: trong video chỉ dùng số gói giả định từ code.
- Nếu hiện code: chỉ phần RULES + output do code sinh; ghi "mô hình đơn giản, dữ liệu giả định".

## Không tìm được nguồn
Xem cuối sources.md (first-match tuyệt đối, "an toàn tuyệt đối", định nghĩa một câu, số liệu hiệu năng).
