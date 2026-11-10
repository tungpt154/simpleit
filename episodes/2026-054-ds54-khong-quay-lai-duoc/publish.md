# Publish — 2026-054-ds54-khong-quay-lai-duoc

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (đúng `status.yaml`). Vòng 3 ngày 2026-11-10 trên script **v1.2** (concept xóm): 0 blocker · 0 major · 0 minor mới; F1–F8 của vòng 1 đã xử lý ở v1.1, G1 (vòng 2) đã áp ở storyboard.
- QA: **passed** (đúng `status.yaml`: `qa: passed`, `stage: publish-ready`, cập nhật 2026-11-11). QA lần 1 (2026-11-10) trên bản MP4 MD5 **66b8299e60daa9758ca5fa159b5df2dd** (khớp `exports/render-log.json`): **0 blocker, 0 major, 5 minor (M1–M5)**. Gate lúc đó `pending` vì chưa ai nghe; sau đó người đã nghe VO và bản mix và **xác nhận ổn ngày 2026-11-11** (theo `status.yaml` và lời người điều phối; agent không tự nghe được). Kết quả QA và xác nhận nghe áp dụng cho đúng hash trên; nếu dựng lại thì phải QA lại.
- `pronunciation.tsv` vẫn ghi cả 6 hàng ở trạng thái `ear?` (blue-green deployment, DNS, Cụ Bá, dỡ, dãy, người chỉ lối). Người đã nghe và xác nhận ổn, nhưng file chưa được cập nhật `ear?` thành đã nghe. Việc dọn file này không chặn đăng.
- Thời lượng thật là **78,75s**, không phải ~82s trong storyboard hay ~84s trong cột thời gian của script (cả hai là ước lượng lịch sử, xem M5). Mốc thật lấy từ `assets/audio/vo.vi/vo.json` (tổng 78,26s; MP4 78,750s).
- File này là bộ metadata chuẩn bị sẵn, không phải quyết định đăng. Quyết định và việc đăng là của con người.

## Điều kiện còn mở và checklist nghe tai

Không còn blocker. Danh sách dưới đây là mốc để nghe/xem lại lần cuối trước khi đăng (người đã xác nhận ổn ngày 2026-11-11). Mốc lấy từ `vo.json` của bản hiện hành, khớp thứ tự nhịp trong storyboard. Các điểm "ASR nhận lệch" chỉ là chỗ cần nghe, không phải kết luận TTS sai.

- [ ] 0,00–2,64s, nhịp 1: “Quầy mới trục trặc. Quầy cũ thì đã dỡ rồi.” Hook hiểu được cả khi tắt tiếng (tiêu đề “Quầy mới trục trặc · quầy cũ đã dỡ”, nền đất trống bên phải). Nghe “dỡ” (ASR không lệch ở nhịp này).
- [ ] 2,94–6,46s, nhịp 2: “Mỗi lần đổi quầy, làng dỡ dãy cũ rồi dựng dãy mới ngay chỗ ấy.” (ASR: “dãy”→“giấy”; nghe “dỡ”, “dãy”.)
- [ ] 6,87–12,23s, nhịp 3: “Lần này quầy mới có chỗ lỗi. Muốn bán như cũ, phải dựng lại dãy cũ từ đầu. Cả chợ ngồi chờ.” (ASR: “dãy”→“giáy”.)
- [ ] 12,56–22,16s, nhịp 4: “Cụ Bá ra lệ: dựng dãy mới ngay cạnh dãy cũ. … người chỉ lối ở đầu chợ dẫn khách sang. Dãy cũ cứ để nguyên, có chuyện thì dẫn khách về.” (ASR: bốn lần “dãy”→“giấy”; **nghe “Cụ Bá”, “người chỉ lối”, “dãy”**; hàng `ear?` của pronunciation.tsv.)
- [ ] 22,46–26,70s, nhịp 5: “Cái giá: phải nuôi hai dãy quầy một thời gian. Chắc ổn rồi mới dỡ dãy cũ.” (ASR khớp.)
- [ ] 27,47–33,87s, nhịp 6: “Có điều hai dãy dùng chung một cuốn sổ. Sổ mà đổi kiểu bỏ ô, dãy cũ đọc không nổi. Dẫn khách về cũng vô ích.” (ASR: “mà đổi kiểu”→“ông ma đồi kiều”; **nghe “Sổ mà đổi kiểu bỏ ô”**.) Nghe bút lông sột soạt khi gạch ô.
- [ ] 34,17–42,17s, nhịp 7: đúng một tiếng mõ (mẫu log drum) mở nhịp quanh lúc lật mặt sau, rồi **nghe “blue-green deployment”** (ASR khớp), “hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới. Thử xong thì chuyển lưu lượng sang.” Mõ không lấn lời. Hàng `ear?` của pronunciation.tsv.
- [ ] 42,47–47,51s, nhịp 8: “Có chuyện thì chuyển ngược về. Nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ.” (ASR khớp; **nghe “miễn là bên cũ chưa bị dỡ”**.) Dòng ⚠ hiện đủ.
- [ ] 47,96–51,64s, nhịp 9: “Thường giữ bên cũ một thời gian rồi mới dỡ. Giá: tốn thêm một môi trường.” (ASR: “dỡ”→“rỡ”; **nghe “dỡ”**.)
- [ ] 52,61–58,85s, nhịp 10: “Chỗ khó là dữ liệu thường dùng chung. Đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được. Nên đổi sao cho bản cũ vẫn dùng được.” (ASR khớp.) Nghe chuông nhỏ, không hù doạ; dòng “thường” cạnh đèn xanh nhạt hiện đủ.
- [ ] 59,62–67,38s, nhịp 11: “Khác với làng ở chỗ: người chỉ lối giơ tay là khách sang ngay. Chuyển qua DNS thì có thể còn phiên dính bên cũ, nên chuyển, cả chuyển ngược, không tức thì.” (Lời TTS thu là “đi-en-ét” cho DNS, ASR nhận “dns”; “giơ”→“dơ”; **nghe “giơ tay” và “DNS”**; hàng `ear?`.) Chữ trong khung hệ thống rất nhỏ (M3), xem trên điện thoại.
- [ ] 67,68–70,88s, nhịp 12: “Muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới.” (ASR khớp.) Nghe giấy lật về mặt trước.
- [ ] 71,18–75,34s, nhịp 13 (teaser): “Nhưng rồi… muốn thêm ô "xóm" vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ.” (ASR: “nhưng”→“đúng”, “dãy quầy”→“giấy quẩy”; **nghe “Nhưng rồi”, “dãy quầy”**, “xóm”.) Nhãn “Tập sau: Đổi mẫu sổ khi chợ đang mở” hiện đủ.
- [ ] 75,94–78,26s, nhịp 14 (outro): nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, hai dòng disclaimer hiện đủ, con ấn giữa x=540. Phim kết ở 78,75s (đuôi ~0,25s sau cue outro, không cắt).

Minor của qa.md lần 1 (chỉ xem bằng mắt, không bắt buộc sửa; cả 5 đều đã nằm trong kết quả `passed`):

- M1 (nhịp 4c ~18–20s, 4d ~21–22s, nhịp 12 ~69–71s): tay người chỉ lối chạm/chồm lên đầu và vai khách, đám khách chen sát và đè lên khung quầy; cảnh “chen chúc” có chủ ý, không che chữ. QA đề nghị nới 8–12 px nếu còn thời gian dựng.
- M2 (nhịp 6c ~33–34s): người chỉ lối, khách dãy cũ chồng khít lên nhau và lên khung quầy; đọc được nhưng chật.
- M3 (nhịp 11 ~60–67s): chữ trong khung “hệ thống” rất nhỏ (`blue`/`green` ~22–24 px, “dùng đến ngày…” ~20 px ở 1080 px), khó đọc trên điện thoại; ý chính vẫn có ở dòng nhỏ y 1190–1270 và phụ đề.
- M4 (nhịp 8 ~43–44s): khoảng ngắn chỉ có tiêu đề “Chuyển ngược về (rollback)” và thân trống khi nhịp VO đang mở; chấp nhận được.
- M5 (tài liệu): `storyboard.md` vẫn ghi mốc ước (~82s, “chưa có VO”) trong khi bản render 78,75s có `vo.json` thật. Không ảnh hưởng nội dung đăng.

Nếu khi xem lại thấy thiếu hoặc sai chữ, thuật ngữ không rõ, tạo lại beat tương ứng, chạy lại `build.sh` (extend-pauses → align → prepare), render và QA lại hash mới, cập nhật `pronunciation.tsv`. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **54/60**, mùa 2, chương IV (phát hành & vận hành), “Không quay lại được”. Khái niệm: blue-green deployment (hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới; thử xong mới chuyển lưu lượng sang); rollback là chuyển ngược về, nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ; cái giá là tốn thêm một môi trường trong lúc giữ cả hai; chỗ khó là dữ liệu thường dùng chung (đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được, quay lại không trọn); chuyển qua DNS có thể còn phiên dính bên cũ nên không tức thì.
- File: `exports/2026-054-ds54-khong-quay-lai-duoc.vi.all.mp4` (tồn tại; agent không mở được nội dung), MD5 `66b8299e60daa9758ca5fa159b5df2dd` (khớp `exports/render-log.json`). Theo qa.md (tự đo trên chính file, hash này): H.264 yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04` và `docs/06`, **chưa xác nhận trên từng nền tảng, nên đăng nháp trước** để xem bản nền tảng mã hoá lại), AAC 48 kHz stereo; video **78,750s** (audio 78,749s; ≤ 90s, lề 11,25s); **−14,0 LUFS**, LRA 2,8 LU, true peak **−1,7 dBFS**, không clip. Số đo này thuộc đúng hash trên; agent không đo lại.
- SRT: `captions/ds54.vi.srt` (tồn tại; cue đầu 0,000–2,880s khớp lời nhịp 1), 33 cue theo qa.md, khớp từng chữ lời đọc của 13 nhịp và câu outro. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo (Apache-2.0 theo `assets/LICENSES.md`); licence được chủ series xác nhận ngày 2026-10-26 trong publish-notes. Tiếng mõ nhịp 7 là mẫu log drum VSCO Community Edition (CC0), không phải bản thu mõ Việt Nam; đàn tranh, sáo, chiêng nhỏ, trống khung từ VCSL (CC0); SFX còn lại tổng hợp bằng mã. Giấy phép đầy đủ: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: **chưa có thông tin đã xem** (agent không mở poster). Con người chọn bìa và xem crop từng nền tảng (cụm hình chính nằm trong x ≈ 184–896 theo qa.md; vẫn phải xem preview app thật). Gợi ý khung hook nhịp 1 (dãy quầy mới đông khách, nền đất và cột gỗ bên phải, bà Hai ở giữa) hoặc khung hai khối `blue`/`green` nhịp 7; con người quyết.
- Nhãn AI theo `series/dinh-sinh/publish-notes.md`: Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated** (publish-notes ghi chưa xác minh điều kiện bắt buộc, bật là lựa chọn an toàn); YouTube Shorts theo tiêu chí hiện tại **không bắt buộc** khai báo (phim hoạt hình, không người thật hay cảnh thật bị làm giả), vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách và giao diện nền tảng chưa được xác minh mới ở lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S3, rồi S1) và cả hai dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp trong storyboard dùng `#DinhSinh #BlueGreenDeployment #Rollback #KienTrucHeThong #PhatHanhPhanMem`; đã đổi sang chữ thường theo quy ước.)
- Không thêm vào caption: con số thời gian, chi phí, tỉ lệ, “gấp N lần”, “gấp đôi”, “zero downtime”, benchmark, tên sản phẩm/dịch vụ cụ thể, tên hãng ngoài tên tài liệu nguồn. Không viết chữ “canary” (thuộc ds53).
- Fact-check yêu cầu đưa link hạng A vào caption với thứ tự **S3 trước, rồi S1/S7** (season-2 §2.2). Đã áp ở cả ba nền tảng.

### Nguồn

ID/URL theo `research/sources.md` của tập 54, chép nguyên văn. **Chưa kiểm lại link trong lượt chuẩn bị này** (agent không dùng công cụ web). Fact-check đã tự mở lại S1, S3, S7, S8 ngày 2026-11-01 và spot-check S1, S3 ngày 2026-11-10; người đăng mở lại trước khi dán. Không có RFC hay chuẩn độc lập nào định nghĩa blue-green; các nguồn hạng A ở đây là tài liệu chính thức của nhà cung cấp (fact-check chấp nhận có điều kiện).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | AWS Whitepaper, *Blue/Green Deployments on AWS* (2021-09-29; **trên tài liệu có ghi “for historical reference only”**, chỉ dùng phần nguyên lý) — https://docs.aws.amazon.com/pdfs/whitepapers/latest/blue-green-deployments/blue-green-deployments.pdf | Định nghĩa hai môi trường giống nhau; chuyển lưu lượng sau khi thử; chuyển ngược về bên cũ; so với cài lại bản cũ từ đầu; cái giá khi cấp thêm tài nguyên; dữ liệu dùng chung, thay đổi cấu trúc kiểu thêm và kiểu bỏ bớt, tương thích ngược; DNS TTL và phiên còn dính bên cũ |
| S2 | B | Martin Fowler, “bliki: Blue Green Deployment” — https://martinfowler.com/bliki/BlueGreenDeployment.html | Chỉ bổ trợ: hai môi trường giống nhau, chuyển router, cách quay lui nhanh, vai đổi qua mỗi đợt, cơ sở dữ liệu là thách thức |
| S3 | A | AWS CodeDeploy User Guide, “What is CodeDeploy?” — https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html | Dựng bản mới cạnh bản cũ rồi mới chuyển lưu lượng; quay lại nhanh và đáng tin hơn miễn là bản gốc chưa bị dỡ (câu này nói riêng nền EC2/On-Premises, F7) |
| S4 | A | AWS CodeDeploy API Reference, *BlueInstanceTerminationOption* — https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_BlueInstanceTerminationOption.html | Dỡ bên cũ sau một thời gian chờ, hoặc giữ chạy (KEEP_ALIVE) |
| S5 | A | Microsoft Learn, *Set up staging environments in Azure App Service* — https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots | Cùng hướng (đổi chỗ lại để về bản cũ); script không dẫn |
| S6 | A | Argo Rollouts, *BlueGreen Deployment Strategy* — https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/ | Chờ rồi mới thu bản cũ; độ trễ lan truyền khi đổi bộ chọn |
| S7 | A | AWS Elastic Beanstalk Developer Guide, *Blue/Green deployments with Elastic Beanstalk* — https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html | Không dỡ môi trường cũ cho đến khi thay đổi DNS lan truyền và bản ghi cũ hết hạn; máy chủ DNS không phải lúc nào cũng xoá cache theo TTL |
| S8 | A | RFC 1035 §3.2.1 — https://www.rfc-editor.org/rfc/rfc1035.txt | Nghĩa của TTL: khoảng thời gian bản ghi có thể được lưu cache |

### Bám fact-check

- Tập kể: blue-green deployment là giữ hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới, thử xong mới chuyển lưu lượng sang (S1, S3; S2 bổ trợ). Có chuyện thì chuyển ngược về, nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ (S1, S3). Thường giữ bên cũ một thời gian rồi mới dỡ (S4, S6, S1); cái giá là tốn thêm một môi trường (S1). Chỗ khó là dữ liệu thường dùng chung: đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được, nên đổi sao cho bản cũ vẫn dùng được (S1; S2 bổ trợ). Chuyển qua DNS thì có thể còn phiên dính bên cũ nên chuyển, cả chuyển ngược, không tức thì (S1, S7, S8).
- **Không được viết:** “blue-green không dùng được với cơ sở dữ liệu”; “tốn gấp đôi”; “rollback luôn an toàn” hoặc “quay lại tức thì”; “không ngừng chợ chút nào / zero downtime tuyệt đối” (S1 chỉ nói “near zero-downtime”); “nhanh gấp N lần” hay mọi con số thời gian, chi phí; “luôn dùng chung dữ liệu” (VO nói “thường”); “thêm ô thì bản cũ chắc chắn vẫn chạy” (S1 cảnh báo thay đổi thêm vẫn có thể làm sập bản cũ; video dùng “thường” và đèn xanh nhạt); “mọi cách chuyển lưu lượng đều không tức thì” (vế không tức thì chỉ nói về DNS); “`blue` luôn là bên đang phục vụ” (chỉ là vai lúc đầu, vai đổi qua mỗi đợt, F5); “bên cũ phải giữ để còn quay lại” gán cho `scaleDownDelaySeconds` (S6 giải thích lý do là chờ lan truyền); đưa canary hay thử với một phần khách thật vào đây (bán thử ở dãy mới là người làng/người nhà, khác canary của ds53, F4); nguồn gốc hay tên người đặt ra thuật ngữ blue-green.
- S1 là whitepaper tự ghi “for historical reference only”: caption chỉ dựa vào phần nguyên lý, và ở nơi liệt kê nguồn đầy đủ (YouTube, comment ghim) có nhắc ghi chú này. S3 (còn hiện hành) đặt trước.
- Khẳng định kỹ thuật FACT chỉ ở nhịp 7–11. Nhịp 8 “nhanh hơn cài lại bản cũ” là so với cài lại từ đầu, không hứa tức thì; có điều kiện “miễn là bên cũ chưa bị dỡ”.
- Chuyện quầy, chợ, cụ Bá, bà Hai, ông Lành, người chỉ lối, cuốn sổ, và teaser ô “xóm” là ASSUMPTION/hư cấu (nhịp 1–6 và 13). “Cuốn sổ” là ẩn dụ cho database.
- Câu kết “Muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới.” là OPINION của series (đúng về kỹ thuật, không hứa “đảm bảo quay lại”). Trong caption mở bằng “Theo mình”.
- An toàn nội dung: không PII, không tên khách hàng/công ty, không exploit hay CVE; không có EXPERIENCE.

## TikTok

Caption vi:

```text
Quầy mới trục trặc mà quầy cũ đã dỡ rồi: muốn bán như cũ phải dựng lại dãy cũ từ đầu, cả chợ ngồi chờ. Cụ Bá ra lệ: dựng dãy mới cạnh dãy cũ, bán thử cho vài người làng, ổn rồi mới dẫn khách sang, dãy cũ cứ để nguyên. Nhưng hai dãy dùng chung một cuốn sổ, sổ đổi kiểu bỏ ô thì dãy cũ đọc không nổi.

Trong hệ thống, đây là blue-green deployment: hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới; thử xong mới chuyển lưu lượng sang. Có chuyện thì chuyển ngược về, nhanh hơn cài lại bản cũ, miễn là bên cũ chưa bị dỡ. Cái giá là tốn thêm một môi trường. Chỗ khó là dữ liệu thường dùng chung.

Theo mình: muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới.

Nguồn hạng A: AWS CodeDeploy User Guide
https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #bluegreen #rollback #phathanhphanmem
```

Bật nhãn AI-generated. Chuyện quầy và cuốn sổ là hư cấu. Bản en tạm dừng. Đăng nháp trước để xem bản 24 fps sau khi nền tảng mã hoá lại.

## YouTube Shorts

Tiêu đề chính: **Không quay lại được: blue-green deployment là gì? (Đình Sinh #54)**

Biến thể: **Quầy cũ đã dỡ thì quay lại thế nào? Blue-green deployment (Đình Sinh #54)**

Hai tiêu đề đều dưới 100 ký tự (khoảng 66 và 74 ký tự; người đăng đếm lại trong Studio).

Mô tả vi:

```text
Quầy mới trục trặc mà quầy cũ đã dỡ rồi. Muốn bán như cũ, làng phải dựng lại dãy cũ từ đầu, cả chợ ngồi chờ. Cụ Bá ra lệ: dựng dãy mới ngay cạnh dãy cũ, bán thử cho vài người làng; ổn rồi, người chỉ lối ở đầu chợ dẫn khách sang. Dãy cũ cứ để nguyên, có chuyện thì dẫn khách về. Có điều hai dãy dùng chung một cuốn sổ: sổ mà đổi kiểu bỏ ô thì dãy cũ đọc không nổi, dẫn khách về cũng vô ích.

Trong hệ thống, đây là blue-green deployment: hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới. Thử xong thì chuyển lưu lượng sang. Có chuyện thì chuyển ngược về, nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ. (Tên `blue`/`green` chỉ là vai lúc đầu, trước khi chuyển; vai đổi qua mỗi đợt.)

Thường giữ bên cũ một thời gian rồi mới dỡ. Cái giá: tốn thêm một môi trường trong lúc giữ cả hai.

Chỗ khó là dữ liệu thường dùng chung. Đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được, quay lại không trọn; nên đổi sao cho bản cũ vẫn dùng được. Đổi kiểu thêm thì thường bản cũ vẫn chạy, nhưng không phải lúc nào cũng vậy.

Khác với làng, nơi người chỉ lối giơ tay là khách sang ngay: chuyển qua DNS thì có thể còn phiên dính bên cũ (do bản ghi còn được lưu cache theo TTL), nên chuyển, cả chuyển ngược, không tức thì.

Theo mình, muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới.

Nguồn:
S3 — AWS CodeDeploy User Guide, What is CodeDeploy?: https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html
S1 — AWS Whitepaper, Blue/Green Deployments on AWS (tài liệu tự ghi "for historical reference only", chỉ dùng phần nguyên lý): https://docs.aws.amazon.com/pdfs/whitepapers/latest/blue-green-deployments/blue-green-deployments.pdf
S7 — AWS Elastic Beanstalk, Blue/Green deployments (DNS và TTL): https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html
S8 — RFC 1035 §3.2.1 (nghĩa của TTL): https://www.rfc-editor.org/rfc/rfc1035.txt
S2 — Martin Fowler, BlueGreenDeployment (hạng B, bổ trợ): https://martinfowler.com/bliki/BlueGreenDeployment.html

Chuyện làng Đình Sinh, tập 54/60, mùa 2. Chuyện quầy chợ, cụ Bá, ông Lành và cuốn sổ là minh hoạ hư cấu.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #bluegreen #rollback #phathanhphanmem #Shorts
```

Upload SRT `ds54.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Theo publish-notes, YouTube không bắt buộc bật nhãn AI vì là hoạt hình; giữ dòng TTS trong mô tả và khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Quầy mới trục trặc mà quầy cũ đã dỡ rồi: muốn bán như cũ phải dựng lại dãy cũ từ đầu, cả chợ ngồi chờ. Cụ Bá ra lệ: dựng dãy mới cạnh dãy cũ, bán thử cho vài người làng, ổn rồi mới dẫn khách sang, dãy cũ cứ để nguyên. Nhưng hai dãy dùng chung một cuốn sổ, sổ đổi kiểu bỏ ô thì dãy cũ đọc không nổi.

Trong hệ thống, đây là blue-green deployment: hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới; thử xong mới chuyển lưu lượng sang. Có chuyện thì chuyển ngược về, nhanh hơn cài lại bản cũ, miễn là bên cũ chưa bị dỡ. Thường giữ bên cũ một thời gian rồi mới dỡ; cái giá là tốn thêm một môi trường. Chỗ khó là dữ liệu thường dùng chung: đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được, quay lại không trọn. Chuyển qua DNS thì có thể còn phiên dính bên cũ nên không tức thì.

Theo mình: muốn quay lại được thì đừng dỡ đường cũ khi chưa chắc đường mới.

Nguồn hạng A: AWS CodeDeploy User Guide
https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html
Đọc thêm: AWS Whitepaper, Blue/Green Deployments on AWS (tài liệu tự ghi "for historical reference only", chỉ dùng phần nguyên lý)
https://docs.aws.amazon.com/pdfs/whitepapers/latest/blue-green-deployments/blue-green-deployments.pdf

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #bluegreen #rollback #phathanhphanmem
```

Bật công cụ khai báo AI khi đăng. Chuyện quầy và cuốn sổ là hư cấu. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khi bản mới trục trặc, hệ thống của bạn còn bản cũ chạy sẵn để quay lại không, hay đã dỡ rồi? Và dữ liệu dùng chung có cho bản cũ đọc được không?**

Nội dung ghim:

> Blue-green deployment: giữ hai môi trường giống nhau, một cái đang phục vụ, một cái dựng sẵn bản mới; thử xong mới chuyển lưu lượng sang (S1, S3). Chuyển ngược về thường nhanh hơn cài lại bản cũ từ đầu, miễn là bên cũ chưa bị dỡ (S1, S3; câu “nhanh và đáng tin hơn” của S3 nói riêng nền EC2/On-Premises). Cái giá là tốn thêm một môi trường trong lúc giữ cả hai (S1). Chỗ khó là dữ liệu thường dùng chung: đổi cấu trúc kiểu bỏ bớt thì bản cũ không chạy được; nên đổi tương thích ngược để bản cũ vẫn dùng được (S1). Chuyển qua DNS thì có thể còn phiên dính bên cũ vì bản ghi còn được lưu cache theo TTL, nên chuyển, cả chuyển ngược, không tức thì (S1, S7, S8). Nguồn A: S3 https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html ; S1 https://docs.aws.amazon.com/pdfs/whitepapers/latest/blue-green-deployments/blue-green-deployments.pdf (tài liệu tự ghi “for historical reference only”, chỉ dùng phần nguyên lý) ; S7 https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html . Chuyện quầy chợ và cuốn sổ là minh hoạ hư cấu.

Khi trả lời comment: giữ đúng “thường nhanh hơn, miễn là bên cũ chưa bị dỡ”, “chỗ khó là dữ liệu thường dùng chung”, “chuyển qua DNS có thể còn phiên dính bên cũ”. Không hứa rollback luôn an toàn hay tức thì; không nói blue-green “không dùng được với database” hay “tốn gấp đôi”; không đưa con số thời gian, chi phí hay tỉ lệ. Không nhập canary vào blue-green (canary là ds53, thử với một phần khách thật). Nếu người xem hỏi đổi cấu trúc từng bước, trả lời rằng tập sau mở chủ đề đó, đừng tự giảng chi tiết khi chưa có nguồn. Không quảng cáo hay khẳng định một sản phẩm/dịch vụ cụ thể có hành vi nào khi chưa kiểm tài liệu của sản phẩm. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 55 — **Đổi mẫu sổ khi chợ đang mở**, theo teaser nhịp 13 (ông Lành muốn thêm ô “xóm” vào sổ nợ, mà hai dãy quầy dùng chung một cuốn sổ) và `outline-s2.md` hàng 55 (tên khớp nhãn on-screen “Tập sau: Đổi mẫu sổ khi chợ đang mở” theo fact-check vòng 3). Hình teaser chỉ cho bút lông dừng trên ô “xóm” còn trống, chưa chạm. Không hứa ngày phát hành; không nói trước kết luận kỹ thuật của ds55.

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 `66b8299e60daa9758ca5fa159b5df2dd` của MP4 với `exports/render-log.json`; xác nhận `status.yaml`: fact_check passed, qa passed, stage publish-ready. Nếu dựng lại video thì phải QA lại và cập nhật hash trong file này.
2. Xem lại toàn bộ 0,00–78,75s một lượt cuối theo checklist ở trên (đã xác nhận ổn ngày 2026-11-11). Ưu tiên các điểm ASR từng lệch: nhịp 4 (12,56s: “Cụ Bá”, “người chỉ lối”, “dãy”), nhịp 13 (71,18s: “Nhưng rồi”, “dãy quầy”), nhịp 6 (27,47s: “Sổ mà đổi kiểu bỏ ô”), nhịp 11 (59,62s: “giơ tay”, “DNS”), nhịp 7 (34,17s: “blue-green deployment”), nhịp 9 (47,96s: “dỡ”).
3. Nghe các âm hiệu: tiếng mõ/log drum chỉ ở nhịp 7 (~34,2s) và không lấn lời; chuông nhỏ không hù doạ ở nhịp 10; giấy lật nhịp 7 và 12; nhạc đàn tranh/sáo, ồn chợ nhịp 1, 3, 4 không che lời.
4. Xem lại 5 minor của qa.md và quyết định có sửa không (không bắt buộc): M1 tay người chỉ lối chạm khách (nhịp 4c ~18–20s, 4d ~21–22s, nhịp 12 ~69–71s); M2 chật ở nhịp 6c (~33–34s); M3 chữ nhỏ trong khung hệ thống nhịp 11 (~60–67s), xem kỹ trên điện thoại thật; M4 khoảng ngắn chỉ có tiêu đề ở nhịp 8 (~43–44s); M5 đồng bộ mốc ước trong `storyboard.md` (~82s) với bản thật 78,75s.
5. Xem preview trên ba app: hook 0–3s khi tắt tiếng, safe zone, phụ đề không bị UI che, không chồng lớp phụ đề. Kiểm tâm bố cục x=540 trên khung 1080×1920.
6. **Đăng nháp trước** để kiểm bản 24 fps sau khi nền tảng mã hoá lại (quy ước 24 fps của repo chưa xác nhận trên cả ba app); video 78,75s nằm dưới trần 90s, kiểm giới hạn từng nền tảng.
7. Bật nhãn AI theo từng nền tảng như phần Thông tin chung (Facebook bật, TikTok bật, YouTube giữ dòng TTS và khai báo trung thực nếu Studio hỏi). Giữ nguyên hai dòng chân mô tả và tối thiểu một link hạng A (S3) trên mỗi caption. Không cắt hết nguồn.
8. Mở lại S3, S1, S7, S8 (chưa kiểm link ở lượt này) và đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối; giữ ghi chú “historical reference only” của S1 khi dán link.
9. Chọn bìa (`exports/poster.jpg` nếu có; chưa xem ở lượt này) và crop; xác nhận tên file MP4 và SRT (`captions/ds54.vi.srt`) đúng phiên bản.
10. Tuỳ chọn: cập nhật 6 hàng `ear?` trong `pronunciation.tsv` thành đã nghe sau khi xác nhận.
11. Chọn lịch đăng; con người tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml` mục `published`. Agent không publish.
