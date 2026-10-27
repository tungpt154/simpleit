# Script (vi) — Một cuốn sổ, một ngọn đèn dầu

- **ID:** 2026-009-ds09-mot-cuon-so
- **Series:** Chuyện làng Đình Sinh — tập 9/30 (xem `series/dinh-sinh/bible.md`)
- **Phiên bản:** v3
- **Số âm tiết (VO):** ~330 → **Ước lượng:** ~88–90s
- **Ý chính:** Thứ gì chỉ có một bản là điểm lỗi duy nhất (SPOF); có thêm bản dự phòng thì một bản hỏng, hệ thống vẫn phục vụ được — nhưng tốn hơn và phải giữ các bản khớp nhau.

## Phương án hook
1. (Hình) Ngọn đèn dầu đổ, lửa liếm mép cuốn sổ dày. VO: "Một ngọn đèn đổ… và cả chợ ngừng bán chịu."
2. "Cả làng Đình Sinh dừng lại — vì một cuốn sổ."
3. "Ông Lành ốm ba ngày. Ba ngày ấy, không ai biết ai nợ ai."
**Chọn:** #1 — hình ảnh tự kể chuyện kể cả khi tắt tiếng; câu hook được chứng minh ngay ở nhịp 5.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Một ngọn đèn đổ… và cả chợ ngừng bán chịu. | **Một ngọn đèn đổ — cả chợ ngừng bán chịu** | Cận cảnh đèn dầu đổ trên án thư; lửa liếm mép cuốn sổ dày; ngoài cửa, quầy bà Hai treo biển "Không bán chịu". | ASSUMPTION |
| 2 | 3–11s | Làng Đình Sinh, năm ấy đã có một nghìn người. Ai nợ ai, ai đã trả, đều nằm trong một cuốn sổ — của ông Lành, thủ bạ. | Cartouche: **Làng Đình Sinh · 1.000 người** · nhãn nhỏ: `1 cuốn sổ` | Ông Lành đeo kính, bút lông, ngồi bên cuốn sổ duy nhất; hòm thư trước nhà ông. | ASSUMPTION |
| 3 | 11–16s | Lúc năm mươi người: ông Lành nhớ hết trong đầu. Sổ chỉ để cho chắc. | **50 người — nhớ trong đầu** | Ông Lành mỉm cười, cuốn sổ mỏng gập trên bàn. | ASSUMPTION |
| 4 | 16–24s | Lúc năm trăm người: sổ dày lên. Bà Hai cho ai mua chịu cũng sai người sang hỏi ông Lành. | **500 người — mọi câu hỏi về một cuốn sổ** | Người đưa tin khăn màu chạy từ chợ tới nhà ông Lành; mũi tên từ mọi ngõ dồn về một cuốn sổ. | ASSUMPTION |
| 5 | 24–36s | Lúc một nghìn người: cả chợ bán chịu nhờ cuốn sổ ấy. Rồi một đêm, đèn dầu đổ. Sổ cháy sém. Ông Lành lại ốm. Ba ngày liền, không ai tra được, chợ ngừng bán chịu. | **1.000 người — sổ hỏng, chợ dừng** | Trang sổ cháy đen mép; ông Lành đắp chăn; hòm thư trước nhà tràn thư hỏi không ai trả lời; quầy bà Hai treo biển "Không bán chịu". | ASSUMPTION |
| 6 | 36–48s | Cụ Bá cho chép thêm hai bản: một để ở đình, một ở nhà cụ. Tối nào Cam cũng chép trang mới sang. Tốn công hơn — và ba bản phải luôn giống nhau. | **3 bản sổ — ở 3 nơi** · nhãn nhỏ: *tốn công · phải giữ cho khớp* | Ba cuốn sổ ở ba mái nhà: nhà ông Lành, đình, nhà cụ Bá; Cam chạy giữa ba nơi với trang giấy mới. | ASSUMPTION |
| 7 | 48–53s | *(tiếng mõ)* Trong hệ thống, cuốn sổ duy nhất ấy là **single point of failure** — điểm lỗi duy nhất. | **SINGLE POINT OF FAILURE** · điểm lỗi duy nhất (SPOF) | Tờ giấy lật sang mặt sau: sơ đồ mực chàm. Cuốn sổ thu nhỏ thành biểu tượng cạnh một ô `Database` duy nhất. | FACT [S1][S4] |
| 8 | 53–57s | Một chỗ mà hỏng thì cả hệ thống dừng — ví dụ một database chỉ chạy trên đúng một máy. | `1 database · 1 máy` → ✕ → cả hệ thống dừng | Mọi mũi tên dồn vào một ô; ô gạch chéo, các mũi tên tắt theo. | FACT [S1][S4] |
| 9 | 57–63s | Cách làng làm gọi là **redundancy** — dự phòng: có nhiều bản giống nhau của cùng một thành phần. | `redundancy` = nhiều bản giống nhau | Một ô nhân thành ba ô giống hệt; biểu tượng ba cuốn sổ cạnh nhãn. | FACT [S2] |
| 10 | 63–69s | Với dữ liệu, đó là sao chép — **replication**. Mỗi bản trên máy khác là một bản sao — **replica**. | sao chép = `replication` · bản sao = `replica` · `primary → replica` | Mũi tên chép từ ô `Primary` sang hai ô `Replica`; biểu tượng Cam cầm trang giấy trên mũi tên. | FACT [S5][S1] |
| 11 | 69–74s | Một máy hỏng, vẫn còn bản khác để tra, và có thể thay thế. Hệ thống vẫn có thể phục vụ — gọi là **availability**, độ sẵn sàng. | `availability` = độ sẵn sàng: hệ thống còn phục vụ được | Ô `Primary` gạch chéo; mũi tên đọc chuyển sang `Replica` vẫn sáng. | FACT [S2][S3] |
| 12 | 74–78s | Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau. | **Giá:** thêm máy · thêm tiền · giữ cho khớp | Ba ô nối nhau bằng dây; đồng xu chồng lên cạnh. | FACT [S1][S2] |
| 13 | 78–82s | Khác với làng ở chỗ: máy chép tự động, gần như liên tục. Nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp. | **Khác với làng:** chép tự động — nhưng vẫn có độ trễ | Mũi tên chép chạy liên tục, có một vạch "trễ" nhỏ. | FACT [S5][S6] |
| 14 | 82–87s | Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại. | Cartouche đỏ son: *"Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại."* | Quay về mặt trước tờ tranh: chợ mở lại; ba cuốn sổ ở ba mái nhà; con dấu đỏ đóng góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 15 | 87–90s | Nhưng rồi… bản ở đình và bản nhà ông Lành ghi khác nhau. | **Tập sau:** Hai cuốn sổ, hai con số | Hai cuốn sổ mở cạnh nhau, cùng một dòng "Bà Hai" nhưng hai con số khác nhau. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `single point of failure`, `redundancy`, `replication`, `replica`, `primary`, `availability`.

## Takeaway (1 câu)
Thứ gì chỉ có một bản là điểm lỗi duy nhất; thêm bản dự phòng giúp hệ thống đứng vững khi một bản hỏng — đổi lại phải trả tiền và công giữ các bản cho khớp.

## Ghi chú cho fact-checker
- Các mốc 50 / 500 / 1.000 người, "ba ngày" là **minh hoạ**.
- Không có nguồn A/B định nghĩa nguyên văn "single point of failure" trong một câu; nhịp 8 là định nghĩa diễn giải, dựa trên S1 ("avoid having single points of failure… When a subsystem fails, will the application fail over to something else?") và S4 ("avoid single points of failure, including the underlying physical infrastructure"). Ví dụ "một database chỉ chạy trên đúng một máy" là minh hoạ.
- Nhịp 11 cố ý nói "để tra, và để thay thế" chứ **không** nói các bản còn lại tự động nhận ghi ngay: trong mô hình primary/standby, standby phục vụ đọc (hot standby, S3) và phải được *chuyển lên* làm primary (failover) — đó là nội dung tập 11. Ở làng, trong ba ngày ông Lành ốm, dân chỉ cần **tra**; chuyện ai được ghi để tập 10–11.
- Nhịp 13: "thường" vì replication trong PostgreSQL và MySQL **mặc định là bất đồng bộ** (S5, S6); có chế độ đồng bộ (tập 11). Đây là mầm của tập 10.
- Sắc thái với tập 30: tập này **không** nói replica thay được backup. Ba bản ở ba mái nhà khác nhau phù hợp S4 (tách vị trí để tránh hỏng cùng lúc), nhưng không khẳng định "an toàn tuyệt đối". Tập 30 sẽ cho thấy bản ở đình vẫn cháy cùng kho, và replica chép theo cả lỗi — không mâu thuẫn với tập này.
- Hình ảnh tiến hoá: hòm thư (tập 3) trước nhà ông Lành, người đưa tin (tập 1–2) chạy hỏi sổ, Cam chép sổ.
- Thuật ngữ theo `docs/glossary.md`: "điểm lỗi duy nhất (SPOF)", "sao chép (replication)", "bản sao (replica)".

## Lịch sử sửa
- **v2 (2026-10-26)** — theo `fact-check.md` v1 (passed, 3 minor): hook đổi "ngừng bán" → "ngừng bán chịu" cho khớp nhịp 5 (VO, on-screen, visual); "điểm hỏng duy nhất" → "điểm lỗi duy nhất (SPOF)" theo glossary; nhịp 10 dùng "sao chép / bản sao" theo glossary; nhịp 11 nói "có thể thay thế", "vẫn có thể phục vụ" và định nghĩa `availability` = độ sẵn sàng; dồn mốc thời gian để kết thúc ≤ 90s.
- **v3 (2026-10-27)** — theo bible §5: câu dẫn nhịp 7 "Trong phần mềm" → "Trong hệ thống" (không đổi nội dung kỹ thuật). VO cần TTS lại; fact-check cần re-check phần thay đổi.
