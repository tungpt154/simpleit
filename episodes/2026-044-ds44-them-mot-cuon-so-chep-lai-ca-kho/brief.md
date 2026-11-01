# Brief — Thêm một cuốn sổ, chép lại cả kho

- **ID:** 2026-044-ds44-them-mot-cuon-so-chep-lai-ca-kho
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 44/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 44)
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi (bản EN tạm dừng)
- **Độ dài mục tiêu:** 70–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: chia khoá kiểu 'hash rồi lấy dư theo số máy' (mod N) làm phần lớn khoá phải dời chỗ khi thêm một máy; consistent hashing đặt máy và khoá trên một vòng tròn nên thêm máy chỉ dời trung bình khoảng 1/(N+1) số khoá; virtual nodes giúp chia đều hơn.

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Không bắt buộc đã xem các tập trước.

## Ví dụ thực tế mở đầu
Sổ chia hộ theo 'tên chủ hộ → tính ra một số → chia cho số sổ, lấy phần dư' (nhắc ds15); từ 5 lên 6 sổ, phần lớn hộ đổi sang sổ khác, phải chép lại gần hết.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Hash mod N: khi N đổi, đa số khoá được ánh xạ sang node khác.
2. Consistent hashing (Karger et al. 1997): node và khoá băm lên cùng một vòng; khoá thuộc node đầu tiên theo chiều kim đồng hồ.
3. Thêm/bớt một node chỉ ảnh hưởng các khoá của khoảng kề nó — trung bình khoảng K/N khoá.
4. Ít node thì phân bố không đều → mỗi node đặt nhiều điểm (virtual nodes) (Dynamo 2007).
5. Vẫn phải chuyển dữ liệu của phần bị dời.

## Tiêu chuẩn mùa 2 (season-2.md §2)
- Mỗi giải pháp → ít nhất **một nguồn hạng A** đã mở và đọc; nhịp "Khác với làng ở chỗ…" cũng có nguồn.
- Kiểm các ⚠ của tập này trong `outline-s2.md` (hàng 44 + "Ghi chú cho người viết").
- Độ dài: lệnh bible §6 nguyên văn ≤ 330 (đếm tay thường thấp hơn 20–30).
- Quy ước ẩn dụ: "dấu" = chữ ký số; "mã tóm tắt" = hash; "bảng" = cache; "hòm thư" = message queue; "tráp thư" = thư được TLS bảo vệ; "thẻ bài" = xác thực; "thẻ tre" = rate limit; "người lạ" = kẻ gian; tiếng mõ chỉ là tín hiệu chuyển phần Engineering.

## Ngoài phạm vi
Rendezvous hashing, jump hash, sản phẩm cụ thể.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: ds14 (sharding), ds15 (hot partition, hash), ds45 (chương III)

## Ghi chú sau research (2026-11-01)
- Karger 1997 dùng đoạn [0,1]/bucket gần nhất; "vòng" + "chiều kim đồng hồ" dẫn Chord (S3) / Dynamo (S4).
- K/(N+1) là **trung bình**; "chỉ khoảng kề" chỉ đúng khi mỗi máy một điểm và không có bản sao.
- **Không** nói "ít sổ mới lệch" (lên VO = major): lệch vì mỗi sổ chỉ một điểm ngẫu nhiên. Virtual nodes không bắt đầu từ Dynamo.
- Không có nguồn nguyên văn cho "5/6 hộ đổi sổ" → VO nói "phần lớn / gần hết"; nếu hiện số phải gắn nhãn minh hoạ.
- Không nêu tên sản phẩm; không số virtual node "nên dùng".
- "Khác với làng": khuyến nghị K1.
