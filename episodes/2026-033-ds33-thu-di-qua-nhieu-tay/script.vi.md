# Script (vi) — Thư đi qua nhiều tay

- **ID:** 2026-033-ds33-thu-di-qua-nhieu-tay
- **Series:** Chuyện làng Đình Sinh — mùa 2, tập 33/60 (xem `series/dinh-sinh/bible.md`, `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` hàng 33)
- **Phiên bản:** v3 (2026-11-03, concept xóm)
- **Số âm tiết (VO):** lệnh bible §6 (`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w`, locale mặc định) cho v3 ra **318** (đo 2026-11-03 sau khi đổi sang xóm; v2: 325; trần ≤ 330). Chưa gồm outro. Cần bấm giờ bằng Thanh Bình ở QA (timeline cũ kết thúc 88s).
- **Ý chính:** TLS giữ cho người trên đường không đọc được thư, sửa thì bị phát hiện, và giúp biết chắc đang nói với đúng bên — nhưng không bảo đảm thư tới nơi và không lo máy ở hai đầu.

## Phương án hook
1. (Hình) Lá thư hỏi giá chuyền qua nhiều trạm; chữ "10 quan" trên thư bị bàn tay người lạ sửa thành "15". VO: "Lá thư hỏi giá qua mấy tay… tới nơi, giá đã khác." — chứng minh ở nhịp 3, được giải ở nhịp 9 (sửa thì bị phát hiện).
2. "Người mang thư có tốt bụng hay không… hoá ra chẳng quan trọng." — chứng minh ở nhịp 4, 9 và câu kết nhịp 13.
3. "Ai cũng mang được thư. Không ai trên đường đọc được thư." — chứng minh ở nhịp 4 và nhịp 8–9.
**Chọn:** #1 — hình ảnh tự kể chuyện khi tắt tiếng; "giá đã khác" là chuyện có thật trong truyện (nhịp 3) và được trả lời đúng mức ở nhịp 9: TLS **phát hiện** chứ không ngăn được việc sửa.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–3s | Lá thư hỏi giá qua mấy tay… tới nơi, giá đã khác. | **Qua mấy tay — tới nơi, giá đã khác** | Cận lá thư cuộn giấy dó; chữ "10 quan" bị một bàn tay không mặt (người lạ) sửa thành "15 quan". | ASSUMPTION |
| 2 | 3–10s | Làng giờ có năm xóm. Bà Hai hỏi giá xóm Gốm, thư qua lái đò, qua trạm xóm Chài. | Cartouche: **Làng Đình Sinh · 5 xóm** · `Bà Hai → lái đò → trạm xóm Chài → quầy xóm Gốm` | Bà Hai (khăn đen) trao thư cho lái đò ở bến; đò qua sông; trạm xóm Chài ven đầm; bên kia là các lò gốm. Lái đò và người ở trạm là người tốt, chỉ là nơi thư đi qua. | ASSUMPTION |
| 3 | 10–16s | Qua một tay: bị đọc trộm. Qua hai tay: "mười quan" thành "mười lăm". Có lá vào tay kẻ giả quầy Gốm. | **1 tay: bị đọc trộm** · **2 tay: bị sửa giá** · **Kẻ giả quầy nhận thay** | Ba nhịp hình, **mọi hành vi xấu đều là của người lạ mặt trống** (không phải lái đò, không phải người xóm Chài): lúc thư nằm chờ ở bến, bàn tay người lạ hé thư đọc; ở góc trạm, bàn tay người lạ sửa chữ; cuối cùng người lạ đứng ở chỗ quầy vừa đóng (nối ds32) đưa tay nhận thư. | ASSUMPTION |
| 4 | 16–24s | Cam bày cách: trước khi làm ăn, mỗi bên gửi một phần, ghép ra một chìa chung khoá tráp thư. Người mang thấy hết, vẫn không ghép được. | **Hai bên cùng góp → một chìa chung** · *người mang: thấy hết, không ghép được* | Cam (đã lớn, khăn đỏ, túi vải chàm) đứng ở trạm thư. Bà Hai và quầy Gốm mỗi bên viết một lá ngắn; thư qua tay lái đò. Rồi **mỗi bên tự hiện ra trong tay** một chiếc chìa giống hệt nhau — chìa **không** nằm trong thư, không ai mang chìa qua sông. Lái đò cầm cả hai lá, tay kia trống, dấu hỏi trên đầu. Từ đó thư bỏ vào tráp có khoá. | ASSUMPTION |
| 5 | 24–35s | Xóm Gốm đưa giấy chứng nhận có dấu người bảo chứng bà Hai tin, rồi đóng dấu riêng lên lần trao đổi này. Bà Hai kiểm hai dấu, và tên trên giấy đúng là xóm Gốm. | **Bà Hai kiểm 3 thứ:** ① dấu người bảo chứng ② dấu riêng xóm Gốm trên lần trao đổi này ③ tên trên giấy = "xóm Gốm" | Ông Sành (tạp dề đen–đỏ, tay dính đất) giơ tờ giấy chứng nhận có con ấn đỏ của người bảo chứng; rồi đóng con dấu riêng của xóm Gốm lên chính tập thư vừa trao đổi. Bà Hai cầm cuốn sổ nhỏ "người bảo chứng tôi tin" đối chiếu, đánh ba dấu tích. Góc khung: người lạ cầm bản chép tờ giấy nhưng không có con dấu riêng → bị gạch chéo. | ASSUMPTION |
| 6 | 35–39s | Cái giá: thêm một lượt đi về lúc đầu; thư vẫn có thể bị giữ lại. | **Cái giá:** +1 lượt đi về lúc bắt đầu · thư vẫn có thể bị giữ lại | Đò đi rồi về thêm một chuyến trước lá thư hỏi giá đầu tiên; một tráp thư nằm kẹt ở góc bến, người lạ ngồi đè lên (không mở được). | ASSUMPTION |
| 7 | 39–43s | *(tiếng mõ)* Trong hệ thống, đây là **TLS**: bảo vệ dữ liệu trên đường truyền. | **TLS** · Transport Layer Security · bảo vệ dữ liệu trên đường truyền | Tờ giấy lật sang mặt sau: hai ô `client` (biểu tượng bà Hai) và `server` (biểu tượng quầy Gốm), giữa là một "đường ống" mực chàm đi qua nhiều trạm. | FACT [S1] |
| 8 | 43–49s | Lúc bắt tay, handshake, hai bên góp phần tạo khoá chung. Kẻ nghe hết đường mạng vẫn không suy ra được khoá. | `handshake` · mỗi bên gửi một phần → cùng một khoá phiên · *mỗi lần bắt tay một khoá mới* | Hai mũi tên ngắn đi về giữa `client` và `server`; ở mỗi đầu hiện một biểu tượng chìa giống nhau; ở giữa, biểu tượng người lạ áp tai nghe hai mũi tên nhưng không có chìa. | FACT [S1] |
| 9 | 49–55s | Sau đó, chỉ hai đầu đọc được nội dung, confidentiality. Sửa trên đường thì bên nhận phát hiện, cắt kết nối, integrity. | `confidentiality` = chỉ hai đầu đọc được nội dung · `integrity` = bị sửa → phát hiện → cắt kết nối | Tráp khoá trên đường ống; một bàn tay cạy sửa → tráp chuyển **đỏ** (điểm nhấn đỏ duy nhất), đường ống bị cắt. | FACT [S1] |
| 10 | 55–62s | Server đưa certificate có chữ ký CA, rồi ký lên lần bắt tay. Máy bạn kiểm như bà Hai, theo danh sách CA mình tin. | `certificate` (chữ ký của `CA`) · khoá riêng của server → chỉ để **ký** lên handshake · kiểm: CA có trong danh sách máy bạn tin · chữ ký khớp · tên đúng nơi cần tới | Biểu tượng tờ giấy chứng nhận có con ấn cạnh ô `certificate`; con dấu riêng xóm Gốm thu nhỏ cạnh nhãn "khoá riêng → ký"; cuốn sổ nhỏ của bà Hai cạnh nhãn "danh sách CA máy bạn tin". | FACT [S1][S3][S4] |
| 11 | 62–69s | TLS không bảo đảm thư tới nơi, không lo máy ở hai đầu. Cái giá: một lượt đi về khi mở kết nối, không phải mỗi yêu cầu. | ⚠ **Không bảo đảm tới nơi** · **Không lo máy ở hai đầu** · **Cái giá:** +1 lượt đi về / **kết nối** (không phải / yêu cầu) | Tráp bị giữ ở góc bến (từ nhịp 6) cạnh ô "không bảo đảm tới"; nhà bà Hai mở cửa, tráp đã mở cạnh ô "hai đầu: ngoài phạm vi TLS"; một mũi tên đi về đánh dấu "mở kết nối", sau đó nhiều thư đi trên cùng một đường ống. | FACT [S1][S5][S6] |
| 12 | 69–76s | Khác với làng ở chỗ: chìa không ghép từ mảnh. Mỗi bên giữ kín một phần; người mang thiếu nó, không tính ra chìa. | **Khác với làng:** mỗi bên giữ kín một phần · trên đường chỉ có phần công khai | Một lá thư mở ra: bên trong **không có** mảnh chìa, chỉ có vài nét ký hiệu (phần công khai); ở mỗi đầu, bà Hai và ông Sành mỗi người nắm một mảnh tối trong tay, không đưa ra; hai chìa giống nhau hiện ở hai đầu; người lạ ở giữa cầm các lá thư, tay trống. | FACT [S1] |
| 13 | 76–83s | Thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay. | Cartouche đỏ son: *"Thư an toàn không phải vì người mang tốt bụng, mà vì người mang không đọc được, và sửa thì bị lộ ngay."* | Quay về mặt trước: lái đò chèo đò, tráp khoá trên mũi đò; bà Hai và ông Sành hai bờ sông; con ấn đỏ góc tranh. | OPINION (câu kết của series, đúng về kỹ thuật) |
| 14 | 83–88s | Nhưng rồi… bà Hai đặt một trăm món gốm, mỗi món một lá thư, một chuyến đò. | **Tập sau:** Một trăm lá thư cho một trăm cái bát | Bến đò: một con đò đi đi về về nhiều chuyến (không vẽ nhiều đò song song — khớp ds34) chở từng lá thư một; bà Hai đứng đếm trên đầu ngón tay. | ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` (hư cấu / minh hoạ)

**Outro (ds≥05, không đánh số nhịp):** sau nhịp 14, khi hiện `disclaimer_fiction` + `disclaimer_tts`, giọng kể đọc nguyên văn `series/dinh-sinh/outro.vi.txt`: "Follow kênh và ấn thích để không bỏ lỡ video mới!" — `scripts/tts/render.py` tự thêm (`kind: "outro"`), nên **không** thêm hàng vào bảng (tránh đọc trùng). Không gắn nhãn FACT/OPINION.

## Code trên màn hình
Không có code. Thuật ngữ trên màn hình: `TLS`, `handshake`, `confidentiality`, `integrity`, `certificate`, `CA` (cùng hai ô sơ đồ `client`, `server`). Khái niệm chính: TLS; khái niệm liên quan (bible §6, 2–4): handshake, confidentiality, integrity, certificate/CA. "Khoá riêng" và "danh sách CA máy bạn tin" viết bằng tiếng Việt, là nhãn phụ trong sơ đồ.

## Takeaway (1 câu)
TLS làm cho người trên đường không đọc được và không sửa được mà không bị lộ, nhờ hai bên cùng tạo khoá chung và server chứng minh danh tính bằng certificate có chữ ký của CA mà máy bạn tin — nhưng nó không bảo đảm thư tới nơi và không bảo vệ dữ liệu ở hai đầu.

## Ghi chú cho fact-checker
- **Nguồn chính: RFC 9846** (TLS 1.3, tháng 7/2026, "obsoletes RFC 8446") [S1] — fact-checker đã xác nhận 2026-11-01; RFC 8446 [S2] chỉ dẫn bổ trợ ("trước đây: RFC 8446").
- Mốc "năm xóm", "10 quan / 15 quan", nhân vật, tráp thư là hư cấu (`ASSUMPTION`).
- **Kiểm từng ⚠ của tập 33 (outline-s2):**
  - *Phát hiện sửa, không ngăn sửa* — nhịp 9: "bên nhận phát hiện, cắt kết nối" [S1 §1; §5.2 "MUST terminate the connection with a 'bad_record_mac' alert"]. Câu kết "sửa thì bị lộ ngay" theo notes §2.1 (kiểm từng record khi nhận, S1 F.2).
  - *Không bảo đảm thư tới* — nhịp 6 (truyện) và nhịp 11. **Suy ra từ nhiều nguồn A**, không có một câu nguyên văn trong RFC TLS: S1 §1 chỉ hứa ba tính chất và giao việc chuyển cho tầng dưới; S6 §3 "remove, change, or inject"; S6 §6.1.3 "none … provides any real protection against denial of service". Fact-check v1 (#13) chấp nhận làm FACT. Không dùng chữ "làm chậm"; truyện dùng "giữ lại".
  - *Không bảo vệ dữ liệu ở hai đầu* — nhịp 11 [S1 §1 "only visible to the endpoints"; S6 §3].
  - *(⚠ ds34) Bắt tay theo kết nối* — nhịp 11 [S1 §2 Figure 1, §1.2; S5 §9.3, §9.7]. Teaser nhịp 14 nói về số chuyến đi về của **câu hỏi**, không phải handshake.
- **Ẩn dụ khoá:** không dùng hình "ổ khoá của bên nhận khoá thư". Truyện (nhịp 4) cho hai bên cùng góp phần; visual dặn rõ chìa không nằm trong thư. Khoá riêng của server chỉ để **ký** lên handshake (CertificateVerify) [S1 §2; F.1] — on-screen nhịp 10. Nhịp 8 (v2) "Kẻ **nghe hết** đường mạng vẫn không suy ra được khoá" theo S1 F.1 ("Secrecy of the session keys"); đổi từ "nắm cả" để không ngụ ý riêng việc góp khoá đã chống được kẻ chủ động đứng giữa — phần chống kẻ giả do nhịp 10 lo. "Mỗi lần bắt tay một khoá mới" theo F.1 ("distinct, unrelated session keys").
- **Nhịp "Khác với làng" (nhịp 12, v2):** theo gợi ý (b) của fact-check #M2, rút gọn. Chỗ ẩn dụ gãy: trong làng, "phần góp" giống mảnh chìa vật lý đi trong thư, nên việc người mang "thấy hết mà không ghép được" (nhịp 4) chỉ là phép màu; trong hệ thống, mỗi bên **giữ kín một phần ở máy mình**, thứ đi trên đường chỉ là phần công khai, thiếu phần kín thì không tính ra khoá [S1 §2 key_share, "The combination of the ClientHello and the ServerHello determines the shared keys"; F.1 "private keys corresponding to key shares", "Secrecy of the session keys"]. Câu đúng cho cả DH lẫn KEM (fact-check #M2); **không** nói "không có gì bí mật đi trên đường". On-screen "trên đường chỉ có phần công khai" lấy từ đề xuất của fact-check #M2. Ý "khoá riêng chỉ để ký" không lặp ở nhịp 12 (đã có ở on-screen nhịp 10), nên vấn đề "dấu chỉ" (m3) không còn.
- **Người bảo chứng là người mỗi bên tự tin**: nhịp 5 "người bảo chứng bà Hai tin", nhịp 10 "theo danh sách CA mình tin" [S3 §6; S4].
- **Kiểm ba thứ** (nhịp 5, 10): VO v2 nói "kiểm hai dấu, và tên trên giấy" (rút gọn theo #M1); on-screen vẫn đánh số ①②③. (i) dấu người bảo chứng [S3 §3.1, §6.1]; (ii) dấu riêng xóm Gốm trên lần trao đổi này [S1 §2 CertificateVerify]; (iii) tên đúng nơi cần tới [S4 §4.3.4]. Visual: người lạ cầm **bản chép** tờ giấy bị gạch [S3 §3.1 "certificates can be distributed via untrusted communications"]. Đơn giản hoá: một người bảo chứng thay cho chuỗi certificate [S3 §3.2]. VO nói "máy bạn kiểm", không nói "TLS kiểm" [S1 §4.5.1.3].
- **Nối ds32:** kẻ giả quầy bị chặn vì kiểm certificate chống cả kẻ "controls name resolution" [S4]; chỉ thể hiện bằng hình (nhịp 3, 5).
- **Confidentiality là bí mật nội dung:** v2 thêm "nội dung" vào VO nhịp 9 (m2; vẫn ≤ 330) [S1 §1, F.3].
- **Cái giá:** chỉ nói "một lượt đi về" (có nguồn); không nói "tốn tính toán".
- **Quy ước series:** "dấu" chỉ dùng cho chữ ký số. Không nhắc MAC/Finished/hash. "Tráp thư" thay "hòm thư" — fact-checker đã xác nhận. Tiếng mõ chỉ ở nhịp 7.
- **Nhắc ds28 bằng hình:** con dấu xóm Gốm và con ấn người bảo chứng vẽ theo hình con dấu đỏ ds28.
- **Bảo mật (luật 9):** chỉ nói TLS bảo vệ gì / không bảo vệ gì. Không mô tả cách chặn, cách làm giả certificate, công cụ. Mọi hành vi xấu trong truyện là của **người lạ mặt trống**; lái đò và trạm xóm Chài chỉ là nơi thư đi qua (v2 sửa visual nhịp 3, 6, 8, 11). DigiNotar [S7] không đưa vào video.
- **TTS:** kiểm `series/dinh-sinh/pronunciation.tsv` cho `TLS`, `CA`, `handshake`, `confidentiality`, `integrity`, `certificate`, `server` trước khi render; chưa kiểm ở bước này.

## Ghi chú cho publish (publisher-prep)
- Ý "TLS không bảo đảm thư tới nơi" là suy ra từ nhiều nguồn: trong mô tả dẫn **S1 §1 + S6 §3** cùng nhau cho ý này (fact-check m6).
- Caption giữ ít nhất link **S1 (RFC 9846)** — https://www.rfc-editor.org/rfc/rfc9846.txt — theo season-2 §2.2; danh sách đầy đủ (S1, S3, S4, S5, S6) ở mô tả YouTube / comment ghim.

## Lịch sử sửa
- **v3 (2026-11-03)**: đổi concept xóm (season-2 §1). VO nhịp 2: "Vùng Đình Sinh, năm ấy có năm làng. Bà Hai…" → "Làng giờ có năm xóm. Bà Hai…"; cartouche nhịp 2 "Vùng Đình Sinh · 5 làng" → "Làng Đình Sinh · 5 xóm"; brief/notes/fact-check: "cả vùng tin" → "cả làng tin", "trạm làng khác" → "trạm xóm khác". Các VO còn lại không đổi chữ nghĩa (chỉ "làng Gốm" → "xóm Gốm" nơi có). Không đổi nội dung kỹ thuật. Cần thu lại VO + fact-check lại.
- **v2 (2026-11-01)** — theo `fact-check.md` (v1, gate failed: 0 blocker · 2 major · 6 minor; không FACT nào sai):
  - **M1 (major):** VO 348 → **325**. Cắt theo đề xuất có đếm của fact-checker: nhịp 4 (38 → 30: "mỗi bên gửi một phần", bỏ "hai bên gửi nhau vài lá thư" và "cùng"), nhịp 5 (43 → 39: "Bà Hai kiểm hai dấu, và tên trên giấy…", bỏ "chính"), nhịp 2 (28 → 26: "Bà Hai hỏi giá xóm Gốm, thư qua…"), nhịp 3 (26 → 24: "Qua một tay: bị đọc trộm", "Có lá vào tay…"), nhịp 12 (34 → 25). Giữ câu mốc, câu kết, teaser và mọi FACT bắt buộc. Header ghi số đo từng nhịp. Dồn timeline: kết thúc 88s (v1: 92s) — sửa luôn m5.
  - **M2 (major):** viết lại nhịp 12 theo gợi ý (b): "Khác với làng ở chỗ: chìa không ghép từ mảnh. Mỗi bên giữ kín một phần; người mang thiếu nó, không tính ra chìa." On-screen: "mỗi bên giữ kín một phần · trên đường chỉ có phần công khai". Visual thêm mảnh tối giữ trong tay mỗi bên.
  - **m1:** nhịp 8 "Kẻ nắm cả đường mạng" → "Kẻ nghe hết đường mạng".
  - **m2:** nhịp 9 thêm "nội dung" vào VO.
  - **m3:** câu "Dấu chỉ chứng minh…" đã bỏ khỏi nhịp 12 (theo M2) nên không còn chỗ nghe nhầm.
  - **m4:** bỏ `trust anchors` (nhịp 10 → "danh sách CA máy bạn tin") và `key_share` (nhịp 8 → "mỗi bên gửi một phần"); `private key` ở nhịp 10 viết thành "khoá riêng của server". Còn TLS + 4 khái niệm liên quan.
  - **m6:** thêm mục "Ghi chú cho publish" (S1 §1 + S6 §3; caption giữ link RFC 9846).
  - **Storyboard / luật nhân vật:** visual nhịp 3 — bàn tay đọc trộm và sửa thư là của **người lạ**, không phải lái đò; nhịp 2 ghi rõ lái đò, trạm xóm Chài là người tốt; nhịp 6, 11 đổi "kẹt ở trạm" → "kẹt ở góc bến"; nhịp 8 đổi biểu tượng giữa đường thành người lạ.
- **v1 (2026-11-01)** — bản đầu theo brief, `research/notes.md` (phương án A cho nhịp 12) và outline-s2 hàng 33.
