# Script (vi) — Người lạ trong kho lương

- **ID:** 2026-027-ds27-nguoi-la-trong-kho
- **Series:** Chuyện làng Đình Sinh — tập 27/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v2.1
- **Số âm tiết (VO):** ~329 → **Ước lượng:** ~85–90s
- **Ý chính:** "Anh là ai?" và "anh được vào đâu?" là hai câu hỏi khác nhau — phải hỏi cả hai, và chỉ cho vào đúng chỗ cần.

## Phương án hook
1. (Hình) Cửa kho lương mở hé; bóng một người lạ không rõ mặt đứng giữa các bao gạo. VO: "Người lạ vào tận kho lương… bằng một câu nói."
2. "Ông Cổng hỏi đúng một câu. Và đó là chỗ hở."
3. "Biết anh là ai — rồi sao nữa?"
**Chọn:** #1 — câu "bằng một câu nói" được chứng minh ngay ở nhịp 4–5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Người lạ vào tận kho lương… bằng một câu nói. | **Vào tận kho lương — bằng một câu nói** | Cửa kho hé mở; bóng người lạ không mặt giữa các bao gạo. | ASSUMPTION |
| 2 | 3–10s | Làng Đình Sinh, năm ấy có chín nghìn người. Sau hội, người lạ ra vào. | Cartouche: **Làng Đình Sinh · 9.000 người** | Cổng làng sau hội: cờ hội còn treo, dòng người ra vào; ông Cổng ngồi ghế tre, điếu cày. | ASSUMPTION |
| 3 | 10–17s | Ông Cổng chỉ hỏi một câu: "Anh là ai?" Làng nhỏ thì ai ông cũng biết mặt. | **Một câu hỏi: "Anh là ai?"** | Hồi tưởng: làng nhỏ, ông Cổng gật đầu chào từng người quen. | ASSUMPTION |
| 4 | 17–24s | Hôm ấy, một người lạ đáp: "Cháu là cháu cụ Bá." Ông Cổng không biết mặt, nghe tên cụ thì cho qua. | **"Cháu là cháu cụ Bá."** | Người lạ (bóng tối, không mặt) cúi chào; ông Cổng ngập ngừng rồi gật. | ASSUMPTION |
| 5 | 24–31s | Qua cổng, người ấy đi thẳng vào kho lương. Không ai hỏi thêm — "đã qua cổng rồi". | **Qua cổng = vào được mọi nơi?** | Người lạ đi qua sân đình, qua lò rèn, tới kho; chú Tào bận việc, ngẩng lên rồi lại cúi xuống. | ASSUMPTION |
| 6 | 31–46s | Cụ Bá tách thành hai câu hỏi. Một: "Có đúng là anh không?" — phải có thẻ bài, có người làng nhận mặt. Hai: "Anh được vào đâu?" — tra sổ quyền. Chú Tào được vào kho. Cháu cụ Bá thật cũng chỉ được vào nhà cụ. Cái giá: ra vào chậm hơn, sổ phải luôn đúng. | **① Có đúng là anh? → thẻ bài** · **② Anh được vào đâu? → sổ quyền** | Cụ Bá vuốt râu; thẻ bài tre khắc tên; cuốn "Sổ quyền" mở trang: "Tào — kho lương", "Thiết — lò rèn". Cửa kho có người giữ sổ thứ hai. | ASSUMPTION |
| 7 | 46–52s | *(tiếng mõ)* Trong hệ thống, câu hỏi thứ nhất là **authentication** — xác thực: kiểm tra bạn có đúng là người bạn nói không. | **AUTHENTICATION** · xác thực — "bạn là ai?" | Tờ giấy lật sang mặt sau: thẻ bài thu nhỏ thành biểu tượng cạnh ô "AuthN". | FACT [S1][S5] |
| 8 | 52–59s | Câu hỏi thứ hai là **authorization** — phân quyền: quyết định bạn được làm gì, vào đâu. Nó là bước khác, thường đến sau xác thực. | **AUTHORIZATION** · phân quyền — "bạn được làm gì?" | Cuốn sổ quyền cạnh ô "AuthZ"; mũi tên AuthN → AuthZ. | FACT [S2][S4][S6] |
| 9 | 59–66s | Người qua được bước một vẫn có thể bị từ chối ở bước hai — cháu cụ Bá thật cũng không vào được kho. | `AuthN ✓` → `AuthZ ✗` → từ chối | Biểu tượng "cháu cụ Bá thật" có thẻ bài hợp lệ, đứng trước cửa kho: dấu ✗. | FACT [S2][S4] |
| 10 | 66–73s | Mỗi người chỉ được đúng quyền cần cho việc của mình — gọi là **least privilege**, đặc quyền tối thiểu. Chưa được cấp quyền thì mặc định là không. | `least privilege` · `deny by default` | Sổ quyền: mỗi tên một ô duy nhất; ô trống mặc định khoá. | FACT [S3][S4] |
| 11 | 73–82s | Khác với làng ở chỗ: máy không nhìn mặt được ai. Ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy — nên phải giữ kỹ những thứ đó, và kiểm quyền ở mọi yêu cầu. | **Khác với làng:** máy không nhìn mặt — ai cầm đúng khoá, máy coi là người ấy · kiểm quyền ở **mọi** yêu cầu | Ông Cổng mờ đi; thay vào là nhiều cánh cửa nhỏ, cửa nào cũng có một cuốn sổ quyền. | FACT [S4][S5] |
| 12 | 82–87s | Biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi. | Cartouche đỏ son: *"Biết bạn là ai chưa có nghĩa là bạn được vào mọi nơi."* | Quay về mặt trước: cổng làng và cửa kho, mỗi nơi một người giữ sổ; con dấu đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 13 | 87–91s | Nhưng rồi… không vào được kho, kẻ gian làm giả thư trưởng làng. | **Tập sau:** Thư giả của trưởng làng | Một lá thư cuộn, nét chữ giống hệt chữ cụ Bá, đặt trên bàn chú Tào. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `authentication` (AuthN), `authorization` (AuthZ), `least privilege`, `deny by default`.

## Takeaway (1 câu)
Xác thực trả lời "bạn là ai", phân quyền trả lời "bạn được làm gì" — kiểm cả hai ở mọi yêu cầu, và chỉ cấp đúng quyền cần dùng.

## Ghi chú cho fact-checker
- Nội dung bảo mật: chỉ ở mức phòng thủ. Không mô tả cách giả danh hay vượt kiểm soát; người lạ chỉ "xưng tên" — đây là lỗi thiết kế của làng (tin lời khai, không kiểm), không phải hướng dẫn tấn công. Người lạ không mặt, không gắn vùng miền/nhóm người (bible §3).
- 9.000 người là minh hoạ (ASSUMPTION).
- Nhịp 7: định nghĩa theo S1 ("Verifying the identity of a user, process, or device…") và S5 ("verifying that an individual, entity, or website is who or what it claims to be").
- Nhịp 8: "khác xác thực" theo S4; "thường đến sau xác thực" theo S6 ("Normally, authorization is granted only after the execution of a successful identity authentication service") — chữ "thường" giữ đúng sắc thái "Normally".
- Nhịp 10: "least privilege" theo S3/S4; "mặc định là không" theo S4 ("deny access by default").
- Nhịp 11 (v2): "mật khẩu, khoá, mã" là ví dụ authenticator, gần với danh sách S5 ("passwords, fingerprints, or security tokens"); máy xác thực bằng việc kiểm authenticator có hợp lệ không (S5), nên ai cầm được authenticator hợp lệ thì máy coi là chủ của nó. "Kiểm quyền ở mọi yêu cầu" theo S4 ("Permission should be validated correctly on every request") — v2 bỏ chữ "nên" nối hai vế thành quan hệ nhân quả.
- Thẻ bài + người làng nhận mặt ở phần làng gợi ý dùng hơn một bằng chứng; video **không** gọi tên MFA để giữ ≤ 2 thuật ngữ mới.
- Ẩn dụ "Người gác cổng ↔ authentication / authorization" khớp bảng ẩn dụ bible §4.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` (v1):
  - #8 (minor): viết lại nhịp 11 — hệ quả đúng của "máy không nhìn mặt" là "ai đưa đúng mật khẩu, khoá hay mã thì máy coi là người ấy", nên phải giữ kỹ chúng và kiểm quyền ở mọi yêu cầu; bỏ vế "không chỉ một lần ở cổng" vì làng (nhịp 6) đã có người giữ sổ ở cửa kho.
  - Cắt vài chữ ở nhịp 2, 5 để giữ VO ≤ ~330.
- **v2.1 (2026-10-29)** — nhịp 7: "Trong phần mềm" → "Trong hệ thống" theo bible §5 (câu dẫn cố định). Chỉ đổi cách dẫn, không đổi khẳng định kỹ thuật. Tạo lại VO (thêm nhịp outro).
