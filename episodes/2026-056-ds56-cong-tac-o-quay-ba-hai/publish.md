# Publish — 2026-056-ds56-cong-tac-o-quay-ba-hai

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** (đúng `status.yaml`). Vòng 3 ngày 2026-11-11 trên script **v1.2** (concept xóm): 0 blocker · 0 major · 0 minor mới; F1–F8 (vòng 1) đã xử lý ở v1.1, N1–N2 (vòng 2) là ghi chú storyboard.
- QA: **passed** (đúng `status.yaml`: `qa: passed`, `stage: publish-ready`, cập nhật 2026-11-11). QA lần 1 (2026-11-11) trên bản MP4 MD5 **5b179b82eb2a9289cbc9dc964818b809** (khớp `exports/render-log.json`): **0 blocker, 0 major, 8 minor (M1–M8)**. Kết luận trong `qa.md` lúc đó là `pending` vì chưa ai nghe VO và bản mix. Sau đó người đã nghe và **xác nhận ổn, chấp nhận 8 minor, không dựng lại, ngày 2026-11-11** (theo `status.yaml` và lời người điều phối; agent không tự nghe được). Lưu ý: nội dung `qa.md` chưa được viết thêm dòng xác nhận này (mục "Kết luận" của nó vẫn ghi "giữ pending"); trạng thái hiện hành là `status.yaml`. Kết quả QA và xác nhận nghe chỉ áp dụng cho đúng hash trên; nếu dựng lại phải QA lại.
- `pronunciation.tsv` của tập vẫn ghi cả 11 hàng ở trạng thái `ear?` (feature flag, kill switch, release, deploy, cần gạt, gạt, đậy, nắp đậy, gỡ, bán chịu, công tắc). Người đã nghe và xác nhận ổn, nhưng file chưa được cập nhật. Không chặn đăng.
- Thời lượng thật là **76,17s** (MP4), không phải ~82s trong header script, ~84s trong cột thời gian của script, hay ~76s ước trong storyboard (đều là ước lượng, xem M8). Mốc thật lấy từ `assets/audio/vo.vi/vo.json` (tổng VO 75,67s).
- **Chưa đối chiếu** hình nhịp 1 (tấm vải phủ biển "bán chịu xóm khác", hàng 5 quầy) với ds55 nhịp 13: ds55 chưa có video/render (theo qa.md; storyboard ds56 là chuẩn). Cần đối chiếu khi ds55 xong.
- File này là bộ metadata chuẩn bị sẵn, không phải quyết định đăng. Quyết định và việc đăng là của con người.

## Điều kiện còn mở và checklist nghe tai

Không còn blocker. Danh sách dưới đây là mốc để nghe/xem lại lần cuối trước khi đăng (người đã xác nhận ổn ngày 2026-11-11). Mốc lấy từ `vo.json` của bản hiện hành (start–start+duration), khớp thứ tự nhịp trong storyboard; không chép mốc ước của script hay storyboard. Các điểm "ASR nhận lệch" lấy từ `asr_diffs` trong `vo.json`, chỉ là chỗ cần nghe, không phải kết luận TTS sai.

- [ ] 0,00–4,00s, nhịp 1: “Cách bán chịu cho xóm khác đã dựng xong ở mọi quầy. Chưa quầy nào dám mở.” (ASR: “chịu”→“triều”; **nghe “bán chịu”**.) Hook hiểu được khi tắt tiếng (tiêu đề “Dựng xong · chưa ai dám mở”, hàng quầy phủ vải, bà Hai). Vải phủ trước, cần gạt hiện sau.
- [ ] 4,30–7,10s, nhịp 2: “Cách bán mới sai ở một quầy thì sửa một quầy.” (ASR khớp.)
- [ ] 7,41–11,97s, nhịp 3: “Mở cho cả chợ một lượt mà sai thì sai khắp nơi. Muốn thu lại, phải dựng lại từng quầy.” (ASR: “mở”→“ở”; **nghe “Mở cho cả chợ”**.)
- [ ] 12,27–22,35s, nhịp 4 (dài ~10s): “Bác Thiết gắn cho mỗi quầy một cần gạt, nối với nắp đậy cách bán mới. Dựng xong, nắp vẫn đậy. Bà Hai gạt mở ở quầy mình trước. Có chuyện, bà gạt đậy lại, không phải dựng lại quầy.” (ASR: “bác thiết”→“khoa thiếp”, “đậy”→“đẩy” ba lần; **nghe “Bác Thiết”, “cần gạt”, “nắp đậy”, “gạt đậy lại”**; hàng `ear?`.) Xem dòng ghi trong sổ vẫn còn sau khi gạt đậy lại (~22–23s theo qa.md, chưa kiểm hết bằng full-res).
- [ ] 22,65–27,61s, nhịp 5: “Cái giá: cần gạt đã dùng xong mà không gỡ thì quầy đầy cần gạt, không ai nhớ cái nào để làm gì.” (ASR khớp; **nghe “gỡ”**.)
- [ ] 29,23–37,47s, nhịp 6: tiếng mõ (mẫu log drum) mở nhịp quanh lúc lật giấy, rồi “Trong hệ thống, cần gạt ấy là feature flag, công tắc tính năng. Chương trình mang sẵn cả hai đường chạy; công tắc chọn đường nào chạy, lúc đang chạy.” (ASR khớp; **nghe “feature flag”, “công tắc”**; mõ không lấn lời.)
- [ ] 37,77–45,93s, nhịp 7: “Đưa tính năng lên môi trường thật gọi là deploy. Cho người dùng dùng được gọi là release. Có công tắc thì hai việc ấy tách rời, và mở được cho một nhóm nhỏ trước.” (ASR: “đưa”→“thử”, “tắc”→“tác”; **nghe “Đưa tính năng”, “deploy” đối lập “release”, “công tắc”**.)
- [ ] 46,23–52,47s, nhịp 8: “Tính năng lỗi thì tắt công tắc: từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ. Gọi là kill switch.” (ASR: “kill”→“q”; **chỗ đáng lo nhất: nghe “kill switch” tự nhiên không, và “từ lúc ấy” đủ rõ không**.) Tiêu đề “KILL SWITCH” chỉ hiện từ ~51,3s (M1).
- [ ] 52,77–57,97s, nhịp 9: “Đổi lại, thêm đường phải thử. Và công tắc mở cho mọi người rồi mà không gỡ thì dễ thành nợ kỹ thuật.” (ASR: “đổi”→“đối”; **nghe “Đổi lại”, “dễ thành”, “gỡ”**.) Kính lúp che chữ “người” ở ~54s (M3).
- [ ] 58,47–65,27s, nhịp 10: “Khác với làng ở chỗ: ở làng, nắp đậy là xong. Trong hệ thống, đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ.” (ASR: “khác”→“khắp”; **nghe “Khác với làng”, “nắp đậy”**.) Cue mở nhịp lệch +0,22s so với lời (≤ 0,25s, chấp nhận).
- [ ] 65,97–69,09s, nhịp 11: “Dựng xong chưa có nghĩa là phải mở. Mở rồi phải đóng lại được.” (ASR khớp.) Cartouche đỏ son hiện muộn ~1s (M2). Giấy lật về mặt trước.
- [ ] 69,39–72,75s, nhịp 12 (teaser): “Nhưng rồi… các xóm hỏi: Đình Sinh hứa giao hàng trong bao lâu?” (ASR khớp.) Nhãn “Tập sau: Lời hứa với xóm bên” hiện đủ. Phụ đề ngắt “Đình | Sinh” ở ~71,39s (M5).
- [ ] 73,35–75,67s, nhịp 13 (outro): nguyên văn “Follow kênh và ấn thích để không bỏ lỡ video mới!”, hai dòng disclaimer hiện đủ, con ấn giữa x=540. Phim kết ở 76,17s (đuôi ~0,5s, không cắt).

Tám minor của qa.md lần 1 (người đã nghe/xem và **chấp nhận, không dựng lại**; ghi đây để biết điểm đã nhận):

- M1 (nhịp 8, ~46,2–51,3s): tiêu đề “KILL SWITCH” chỉ hiện từ ~51,3s, lúc VO đọc “Gọi là kill switch”, không từ đầu nhịp như storyboard (D4/M4); khoảng ~5s khung tiêu đề trống, nửa dưới trống ~3s đầu. Đọc vẫn rõ nghĩa nhờ phụ đề.
- M2 (nhịp 11, ~66,2–67,2s): cartouche đỏ son câu kết hiện muộn ~1s sau khi VO bắt đầu.
- M3 (nhịp 9, ~54s): kính lúp đi qua che chữ “người” của thẻ “đã mở cho mọi người” ~1s (có chủ ý “kính lúp đi qua”).
- M4 (nhịp 5, ~25,1–27,8s): nhãn “quầy đầy cần gạt, không ai nhớ cái nào để làm gì” lặp y nguyên phụ đề ngay dưới; thừa chữ, không chồng.
- M5 (phụ đề): ngắt cue giữa cụm: “Đình | Sinh” (cue 29/30, ~69,4–71,4s), “công | tắc tính năng” (cue 12/13), “Dựng xong, | nắp vẫn đậy”; không sai chữ.
- M6 (nhịp 1, ~3,6s): bàn tay bà Hai không chạm cần gạt đúng như “tay đặt lên cần”; cần gạt quầy giữa thấp bên phải bà; chấp nhận như phương án D1(a).
- M7 (nhịp 6a ~29,2–31s, 7a ~37,8–39s): nửa dưới thân trống ngắn; hình tờ trước “mờ xuyên qua” ở mặt sau gần như không thấy.
- M8 (tài liệu): `storyboard.md` vẫn ghi mốc ước (“chưa có VO”) trong khi bản render có `vo.json` thật; ghi chú ds55 trong script lỗi thời (ds55 nay v1.3). Không ảnh hưởng nội dung đăng.

Qa.md còn ghi chưa kiểm hết từng khung ngắn ở nhịp 2 (chấm đỏ/ván vá), 3a, 4d (dòng ghi trong sổ ông Lành vẫn còn sau khi gạt đậy lại, ⚠1), 8b; contact sheet 2s/khung và vài khung full-res. Nên xem lại khung ~22–23s (4d) và nhịp 8b khi duyệt lần cuối.

Nếu khi xem lại thấy thiếu hoặc sai chữ, thuật ngữ không rõ, tạo lại beat tương ứng, chạy lại `build.sh` (extend-pauses → align → prepare), render và QA lại hash mới, cập nhật `pronunciation.tsv`. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Tập **56/60**, mùa 2, chương IV (phát hành & vận hành), “Công tắc ở quầy bà Hai”. Khái niệm: feature flag (công tắc tính năng), một đường chạy được chọn lúc đang chạy; **deploy** (đưa lên môi trường thật) tách khỏi **release** (cho người dùng dùng được), và có thể mở cho một nhóm nhỏ trước; **kill switch**: tắt công tắc để quay về cách cũ từ lúc tắt, không phải dựng lại bản cũ; cái giá là thêm đường phải thử, và công tắc đã mở cho mọi người mà không gỡ thì dễ thành nợ kỹ thuật; ở hệ thống, đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ.
- File: `exports/2026-056-ds56-cong-tac-o-quay-ba-hai.vi.all.mp4` (tên theo quy ước các tập trước; agent chưa mở lại xác nhận tên file và không mở được nội dung; người đăng xác nhận tên và hash), MD5 `5b179b82eb2a9289cbc9dc964818b809` (khớp `exports/render-log.json`, render 2026-11-10T18:23:43Z). Theo qa.md (tự đo trên chính file, hash này) và render-log: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04` và `docs/06`, **chưa xác nhận trên từng nền tảng, nên đăng nháp trước** để xem bản nền tảng mã hoá lại), AAC LC 48 kHz stereo; video **76,167s** (audio 76,157s; ≤ 90s, lề ~13,8s); **−14,0 LUFS**, LRA **3,0 LU**, true peak **−1,6 dBFS** (volumedetect max −1,7 dB), không clip. Số đo này thuộc đúng hash trên; agent không đo lại.
- SRT: `captions/ds56.vi.srt` (cue đầu 00:00:00,000–00:00:02,880 khớp lời nhịp 1; cue cuối là câu outro), 31 cue theo qa.md, khớp từng chữ lời đọc của 12 nhịp và câu outro. Phụ đề cháy đã có. Không có bản tiếng Anh.
- VO: Thanh Bình, VieNeu-TTS v3 Turbo (Apache-2.0 theo `CREDITS.md` và `assets/LICENSES.md`); licence được chủ series xác nhận ngày 2026-10-26 trong publish-notes. Tiếng mõ nhịp 6 là mẫu log drum VSCO Community Edition (CC0), không phải bản thu mõ Việt Nam; đàn tranh, sáo, chiêng nhỏ, trống khung từ VCSL (CC0); SFX còn lại tổng hợp bằng mã; font OFL; engine Lemo Opuscar (MIT). Giấy phép đầy đủ: `CREDITS.md`, `assets/LICENSES.md`.
- Ảnh bìa: **chưa có thông tin đã xem** (agent không mở poster/frame). Con người chọn bìa và xem crop từng nền tảng; vẫn phải xem preview app thật (qa.md: khung tiêu đề, cartouche, plaque phụ đề x 138–942, đường nền hình 183–897 quanh tâm 540). Gợi ý khung hook nhịp 1 (hàng quầy phủ vải, bà Hai ở giữa, tiêu đề “Dựng xong · chưa ai dám mở”) hoặc khung sơ đồ deploy/release nhịp 7; con người quyết.
- Nhãn AI theo `series/dinh-sinh/publish-notes.md`: Facebook Reels **bật** công cụ khai báo AI; TikTok **bật AI-generated** (publish-notes ghi chưa xác minh điều kiện bắt buộc, bật là lựa chọn an toàn); YouTube Shorts theo tiêu chí hiện tại **không bắt buộc** khai báo (phim hoạt hình, không người thật hay cảnh thật bị làm giả), vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Chính sách và giao diện nền tảng chưa được xác minh mới ở lượt này; người đăng kiểm lại.
- Lịch đăng do người chọn, giờ Việt Nam; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng:

```text
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và bớt nguồn phụ trước; **giữ ít nhất một link hạng A** (S3, rồi S4) và cả hai dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- Hashtag: 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đứng đầu; riêng `#Shorts` viết hoa. (Nháp trong storyboard dùng `#DinhSinh #FeatureFlag #KillSwitch #PhatHanhPhanMem #KienTrucHeThong #CongNgheThongTin`; đã đổi sang chữ thường theo quy ước, bỏ hai thẻ rộng.)
- Không thêm vào caption: con số thời gian, “trong vài giây”, “tức thì”, “ngay lập tức”, phần trăm, tỉ lệ, số 53% của Chrome (S8), benchmark, tên sản phẩm/dịch vụ flag cụ thể, tên hãng ngoài tên tài liệu nguồn. Không viết chữ “canary” như thể flag là canary (canary thuộc ds53), không viết “blue-green” như đối thủ của flag.
- Fact-check yêu cầu đưa link hạng A vào caption với thứ tự **S3 trước, rồi S4/S5** cho deploy ≠ release và kill switch, **S8** cho nợ kỹ thuật (season-2 §2.2). **Không dùng OpenFeature (S1) làm nguồn cho ba ý chính** (deploy ≠ release, kill switch, flag debt); S1 chỉ đỡ định nghĩa flag. Đã áp ở cả ba nền tảng.

### Nguồn

ID/URL theo `research/sources.md` của tập 56, chép nguyên văn. **Chưa kiểm lại link trong lượt chuẩn bị này** (agent không dùng công cụ web). Fact-check đã tự mở lại S1, S3, S4, S5, S8, S9, S10, S11 ngày 2026-11-01 (S6, S7 qua curl) và vòng 3 (2026-11-11) không mở lại vì phần kỹ thuật không đổi so với v1.1; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | OpenFeature Specification, Glossary — https://openfeature.dev/specification/glossary | **Chỉ** định nghĩa feature flag (đường chạy chọn lúc chạy) và targeting. Không nói về deploy ≠ release, kill switch hay flag debt |
| S2 | A | OpenFeature Specification, Flag Evaluation API — https://openfeature.dev/specification/sections/flag-evaluation | Không dùng trong lời đọc hay caption |
| S3 | A | Microsoft Learn, “Progressive experimentation with feature flags” — https://learn.microsoft.com/en-us/devops/operate/progressive-experimentation-feature-flags | Deploy tách khỏi exposure; mở cho một người, một nhóm nhỏ hoặc mọi người; tắt nhanh để về hành vi tin cậy mà không redeploy; flag cũ có thể gỡ khi đã mở cho mọi người, có flag dài hạn; mã sau flag cần được thử và giữ cho tới khi gỡ |
| S4 | A | Microsoft Learn, “Understand feature management using Azure App Configuration” — https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-feature-management | Tách release khỏi code deployment; bật/tắt, nhắm theo người dùng; tên “kill switch” (mô tả khả năng của một dịch vụ, không dùng “trong vài giây” như quy tắc chung) |
| S5 | A | Google Cloud, “App Lifecycle Manager feature flags overview” — https://docs.cloud.google.com/app-lifecycle-manager/flags/flags-overview | Đưa mã lên môi trường thật với tính năng tắt mặc định; tắt flag để không phải rollback binary; đổi cấu hình flag cũng là một thay đổi |
| S6 | A | AWS Well-Architected, DevOps Guidance DL.ADS.4 — https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/dl.ads.4-implement-incremental-feature-release-techniques.html | Bổ trợ: flag là một trong nhiều kỹ thuật phát hành từng bước (không thay canary) |
| S7 | A | AWS AppConfig User Guide, “What is AWS AppConfig?” — https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html | Bổ trợ (mô tả sản phẩm cụ thể); không dùng “ngay” |
| S8 | A | Rahman et al., “Feature toggles: practitioner practices and a case study”, MSR 2016, doi:10.1145/2901739.2901745 — https://users.encs.concordia.ca/~pcr/paper/Rahman2016MSR.pdf (bản ACM: https://dl.acm.org/doi/10.1145/2901739.2901745) | Toggle giúp tắt tính năng lỗi nhanh hơn việc revert; cũng đem lại nợ kỹ thuật và công bảo trì; nhiều release toggle còn tồn tại lâu (chỉ một dự án, **không dùng số liệu**) |
| S9 | A | Android Open Source Project, “Test code within feature launch flags” — https://source.android.com/docs/setup/build/feature-flagging/test-with-flags | Chính sách của một dự án: test phải phủ cả hành vi bật và tắt của flag (chỉ là ví dụ, không phải luật chung) |
| S10 | A | Microsoft Learn (.NET), “Feature flags” — https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/feature-flags | Đưa tính năng mới lên môi trường thật nhưng hạn chế khả dụng; flag là một đối tượng quyết định bật/tắt bọc một khối mã |
| S11 | B | Pete Hodgson, “Feature Toggles (aka Feature Flags)”, martinfowler.com — https://martinfowler.com/articles/feature-toggles.html | **Chỉ bổ trợ**: tách release khỏi deployment; kill switch dài hạn; flag như hàng tồn có chi phí giữ; thử cả hai trạng thái (không cần thử mọi tổ hợp) |

### Bám fact-check

- Tập kể: feature flag là một đường chạy được chọn lúc đang chạy (S1, S10); deploy là đưa lên môi trường thật, release là cho người dùng dùng được, có công tắc thì hai việc tách rời và mở được cho một nhóm nhỏ trước (S3, S4, S5, S10; S1 Targeting). Tính năng lỗi thì tắt công tắc, từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ (S3, S4, S5, S8); gọi là kill switch (S4; S11 bổ trợ). Cái giá: thêm đường phải thử (S3; S9 và S11 bổ trợ, ở dạng nhẹ), và công tắc đã mở cho mọi người mà không gỡ thì **dễ** thành nợ kỹ thuật (S8, S3). Đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ (S1, S3, S10).
- **Không được viết:** “tắt công tắc là tức thì / ngay lập tức / trong vài giây” (S4, S7 chỉ là mô tả sản phẩm; S1 cho thấy client có thể giữ bản đánh giá đệm); “tắt công tắc hoàn tác việc đã xảy ra lúc đang mở” (chỉ quay về hành vi từ lúc tắt; không nguồn nào nói hoàn tác); “mọi feature flag đều thành nợ” hoặc “công tắc luôn phải gỡ” (có flag dài hạn có chủ đích, S3, S8); số 53% hay mọi con số về flag (chỉ một dự án); “phải thử mọi tổ hợp công tắc” (S11 nói ngược lại); “phải thử cả hai đường” như luật chung của ngành (chỉ là thực hành khuyến nghị; video dùng “thêm đường phải thử”); “mã chưa mở thì vô hại” (S3: vẫn có việc bảo mật/bảo trì); “feature flag thay thế canary / blue-green / thử nghiệm” (S6 nói flag là một trong nhiều kỹ thuật); mở dần theo tỉ lệ hay so số đo (đó là canary, ds53); “kill switch luôn đủ để quay lại” (nhắc ds54: dữ liệu/schema đã đổi thì quay lại không trọn); dùng OpenFeature (S1) làm nguồn cho deploy ≠ release, kill switch hay flag debt; tên sản phẩm flag (chỉ có thể xuất hiện trong tên tài liệu nguồn).
- S8 và S9 là bài/chính sách của một dự án: dùng làm bằng chứng cho hiện tượng, không làm “luật chung”. S11 là hạng B: chỉ bổ trợ, không đứng một mình trong caption.
- Khẳng định kỹ thuật FACT chỉ ở nhịp 6–10. Nhịp 8 “từ lúc ấy quay về cách cũ” là quay về hành vi, không phải hoàn tác việc đã xảy ra; hình giữ dòng ghi lúc đang mở vẫn nằm trong sổ (chỉ bằng hình, không nói bằng lời).
- Chuyện quầy, chợ, bà Hai, bác Thiết, ông Lành, chị Lái, ba trưởng xóm (ông Sành, bà Thơm, ông Kình) và tấm vải/nắp đậy là ASSUMPTION/hư cấu (nhịp 1–5 và 12). “Cần gạt/công tắc” là ẩn dụ cho feature flag.
- Câu kết “Dựng xong chưa có nghĩa là phải mở. Mở rồi phải đóng lại được.” là OPINION của series (đúng về kỹ thuật nếu “đóng lại” hiểu là quay về hành vi cũ, không hoàn tác). Trong caption mở bằng “Theo mình”.
- An toàn nội dung: không PII, không tên khách hàng/công ty, không exploit hay CVE; không có EXPERIENCE; không bàn việc kẻ gian đổi công tắc.

## TikTok

Caption vi:

```text
Cách bán chịu mới đã dựng xong ở mọi quầy mà chưa quầy nào dám mở: mở cả chợ một lượt mà sai thì sai khắp nơi, muốn thu lại phải dựng lại từng quầy. Bác Thiết gắn cho mỗi quầy một cần gạt; bà Hai mở ở quầy mình trước, có chuyện thì gạt đậy lại, không phải dựng lại quầy.

Trong hệ thống, cần gạt ấy là feature flag (công tắc tính năng). Đưa tính năng lên môi trường thật (deploy) và cho người dùng dùng được (release) là hai việc tách rời, và mở được cho một nhóm nhỏ trước. Tính năng lỗi thì tắt công tắc, từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ (kill switch). Cái giá: thêm đường phải thử, và công tắc đã mở cho mọi người mà không gỡ thì dễ thành nợ kỹ thuật.

Theo mình: dựng xong chưa có nghĩa là phải mở; mở rồi phải đóng lại được.

Nguồn hạng A: Microsoft Learn, Progressive experimentation with feature flags
https://learn.microsoft.com/en-us/devops/operate/progressive-experimentation-feature-flags

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #featureflag #killswitch #phathanhphanmem
```

Bật nhãn AI-generated. Chuyện quầy và cần gạt là hư cấu. Bản en tạm dừng. Đăng nháp trước để xem bản 24 fps sau khi nền tảng mã hoá lại.

## YouTube Shorts

Tiêu đề chính: **Công tắc ở quầy bà Hai: feature flag là gì? (Đình Sinh #56)**

Biến thể: **Dựng xong chưa có nghĩa là phải mở: feature flag (Đình Sinh #56)**

Hai tiêu đề đều dưới 100 ký tự (khoảng 59 và 64 ký tự; người đăng đếm lại trong Studio).

Mô tả vi:

```text
Cách bán chịu mới đã dựng xong ở mọi quầy mà chưa quầy nào dám mở. Mở cả chợ một lượt mà sai thì sai khắp nơi, muốn thu lại phải dựng lại từng quầy. Bác Thiết gắn cho mỗi quầy một cần gạt, nối với nắp đậy cách bán mới. Bà Hai gạt mở ở quầy mình trước; có chuyện, bà gạt đậy lại, không phải dựng lại quầy.

Trong hệ thống, cần gạt ấy là feature flag, công tắc tính năng: chương trình mang sẵn cả hai đường chạy, công tắc chọn đường nào chạy, lúc đang chạy.

Đưa tính năng lên môi trường thật gọi là deploy. Cho người dùng dùng được gọi là release. Có công tắc thì hai việc ấy tách rời, và mở được cho một nhóm nhỏ trước.

Tính năng lỗi thì tắt công tắc: từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ. Gọi là kill switch.

Cái giá: thêm đường phải thử. Công tắc đã mở cho mọi người mà không gỡ thì dễ thành nợ kỹ thuật (technical debt); không phải công tắc nào cũng tạm, có công tắc được giữ dài hạn có chủ đích.

Khác với làng, nơi nắp đậy là xong: trong hệ thống, đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ.

Theo mình, dựng xong chưa có nghĩa là phải mở; mở rồi phải đóng lại được.

Nguồn:
S3 — Microsoft Learn, Progressive experimentation with feature flags: https://learn.microsoft.com/en-us/devops/operate/progressive-experimentation-feature-flags
S4 — Microsoft Learn, Understand feature management using Azure App Configuration: https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-feature-management
S5 — Google Cloud, App Lifecycle Manager feature flags overview: https://docs.cloud.google.com/app-lifecycle-manager/flags/flags-overview
S8 — Rahman et al., Feature toggles: practitioner practices and a case study, MSR 2016 (doi:10.1145/2901739.2901745; số liệu của một dự án, không dùng trong video): https://users.encs.concordia.ca/~pcr/paper/Rahman2016MSR.pdf
S1 — OpenFeature Specification, Glossary (chỉ cho định nghĩa feature flag): https://openfeature.dev/specification/glossary
S9 — Android Open Source Project, Test code within feature launch flags (chính sách của một dự án, chỉ là ví dụ): https://source.android.com/docs/setup/build/feature-flagging/test-with-flags
S11 — Pete Hodgson, Feature Toggles (aka Feature Flags) (hạng B, bổ trợ): https://martinfowler.com/articles/feature-toggles.html

Chuyện làng Đình Sinh, tập 56/60, mùa 2. Chuyện quầy chợ, bà Hai, bác Thiết và cần gạt là minh hoạ hư cấu.

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #featureflag #killswitch #phathanhphanmem #Shorts
```

Upload SRT `ds56.vi.srt` nếu cần phụ đề rời; xem preview để tránh hiển thị hai lớp phụ đề. Theo publish-notes, YouTube không bắt buộc bật nhãn AI vì là hoạt hình; giữ dòng TTS trong mô tả và khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Cách bán chịu mới đã dựng xong ở mọi quầy mà chưa quầy nào dám mở: mở cả chợ một lượt mà sai thì sai khắp nơi, muốn thu lại phải dựng lại từng quầy. Bác Thiết gắn cho mỗi quầy một cần gạt; bà Hai mở ở quầy mình trước, có chuyện thì gạt đậy lại, không phải dựng lại quầy.

Trong hệ thống, cần gạt ấy là feature flag (công tắc tính năng). Đưa tính năng lên môi trường thật (deploy) và cho người dùng dùng được (release) là hai việc tách rời, và mở được cho một nhóm nhỏ trước. Tính năng lỗi thì tắt công tắc, từ lúc ấy quay về cách cũ, không phải dựng lại bản cũ (kill switch). Cái giá: thêm đường phải thử, và công tắc đã mở cho mọi người mà không gỡ thì dễ thành nợ kỹ thuật. Đường đang tắt vẫn nằm trong chương trình, vẫn phải thử và giữ.

Theo mình: dựng xong chưa có nghĩa là phải mở; mở rồi phải đóng lại được.

Nguồn hạng A: Microsoft Learn, Progressive experimentation with feature flags
https://learn.microsoft.com/en-us/devops/operate/progressive-experimentation-feature-flags
Đọc thêm: Microsoft Learn, Understand feature management using Azure App Configuration
https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-feature-management

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #featureflag #killswitch #phathanhphanmem
```

Bật công cụ khai báo AI khi đăng. Chuyện quầy và cần gạt là hư cấu. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Ở chỗ bạn, tính năng mới có thể dựng lên rồi mà chưa mở cho ai không? Và những công tắc cũ đã mở cho mọi người rồi, có ai dọn không?**

Nội dung ghim:

> Feature flag: chương trình mang sẵn cả hai đường chạy, công tắc chọn đường nào chạy lúc đang chạy (S1, S10). Deploy là đưa tính năng lên môi trường thật, release là cho người dùng dùng được; có công tắc thì hai việc tách rời và mở được cho một nhóm nhỏ trước (S3, S4, S5). Tính năng lỗi thì tắt công tắc để quay về hành vi cũ mà không phải dựng lại bản cũ, gọi là kill switch (S3, S4, S5, S8). Cái giá: thêm đường phải thử (S3; S9, S11 bổ trợ). Công tắc đã mở cho mọi người mà không gỡ thì dễ thành nợ kỹ thuật (S8, S3), nhưng không phải công tắc nào cũng tạm, có công tắc được giữ dài hạn có chủ đích (S3, S8). Nguồn A: S3 https://learn.microsoft.com/en-us/devops/operate/progressive-experimentation-feature-flags ; S4 https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-feature-management ; S5 https://docs.cloud.google.com/app-lifecycle-manager/flags/flags-overview ; S8 https://users.encs.concordia.ca/~pcr/paper/Rahman2016MSR.pdf (doi:10.1145/2901739.2901745; dữ liệu của một dự án). Chuyện quầy chợ và cần gạt là minh hoạ hư cấu.

Khi trả lời comment: giữ đúng “tắt công tắc để quay về cách cũ từ lúc tắt, không phải dựng lại bản cũ”, “thêm đường phải thử” (thực hành khuyến nghị, không phải luật), “dễ thành nợ kỹ thuật” (không phải mọi công tắc). Không hứa tắt công tắc là tức thì hay trong vài giây; không nói tắt công tắc hoàn tác được việc đã xảy ra lúc đang mở (nguồn chỉ nói quay về hành vi cũ). Không nói feature flag thay canary hay blue-green; nếu hỏi mở dần theo tỉ lệ và so số đo, đó là canary (tập 53), đừng tự giảng chi tiết khi chưa có nguồn. Không đưa con số 53% hay mọi số liệu về flag. Không quảng cáo hay khẳng định một sản phẩm/dịch vụ cụ thể có hành vi nào khi chưa kiểm tài liệu của sản phẩm. Không dùng OpenFeature làm nguồn cho deploy ≠ release, kill switch hay flag debt. Nếu người xem kể sự cố thật, không trích tên khách hàng/công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Tập 57 — **Lời hứa với xóm bên**, theo teaser nhịp 12 (các xóm hỏi “Đình Sinh hứa giao hàng trong bao lâu?”) và `outline-s2.md` hàng 57 (tên khớp nhãn on-screen “Tập sau: Lời hứa với xóm bên”). Khái niệm của ds57 theo outline: SLI / SLO / SLA & error budget. Không hứa ngày phát hành; không nói trước kết luận kỹ thuật của ds57 (⚠ riêng của ds57 do ds57 kiểm).

## Việc con người làm trước khi đăng

1. Đối chiếu MD5 `5b179b82eb2a9289cbc9dc964818b809` của MP4 với `exports/render-log.json`; xác nhận `status.yaml`: fact_check passed, qa passed, stage publish-ready. Nếu dựng lại video thì phải QA lại và cập nhật hash trong file này.
2. Xem lại toàn bộ 0,00–76,17s một lượt cuối theo checklist ở trên (đã xác nhận ổn ngày 2026-11-11). Ưu tiên điểm ASR từng lệch: nhịp 8 (46,23s: “kill switch”, “từ lúc ấy”), nhịp 4 (12,27s: “Bác Thiết”, “nắp đậy”, “gạt đậy lại”), nhịp 7 (37,77s: “Đưa tính năng”, “deploy”/“release”), nhịp 1 (0,00s: “bán chịu”), nhịp 3 (7,41s: “Mở cho cả chợ”), nhịp 9 (52,77s: “Đổi lại”), nhịp 10 (58,47s: “Khác với làng”).
3. Nghe các âm hiệu: tiếng mõ/log drum chỉ ở nhịp 6 (~29,2s) và không lấn lời; giấy lật nhịp 6 và 11; nhạc đàn tranh/sáo, ồn chợ nhịp 1, 3, 4, 5, 11 không che lời.
4. Xem lại 8 minor đã chấp nhận (không bắt buộc sửa): M1 nhịp 8 tiêu đề “KILL SWITCH” hiện muộn (~46,2–51,3s); M2 nhịp 11 cartouche hiện muộn (~66,2–67,2s); M3 kính lúp che chữ “người” (~54s); M4 nhãn nhịp 5 lặp phụ đề (~25,1–27,8s); M5 ngắt cue “Đình | Sinh” (~69,4–71,4s), “công | tắc tính năng”; M6 bà Hai không chạm cần ở ~3,6s; M7 nửa dưới trống ngắn (~29,2–31s, ~37,8–39s); M8 đồng bộ mốc ước trong `storyboard.md` với bản thật 76,17s.
5. Xem khung ~22–23s (nhịp 4d, dòng ghi trong sổ vẫn còn sau khi gạt đậy lại) và nhịp 8b (⚠1), vì qa.md ghi chưa kiểm hết từng khung ngắn.
6. Xem preview trên ba app: hook 0–3s khi tắt tiếng, safe zone, phụ đề không bị UI che, không chồng lớp phụ đề. Kiểm tâm bố cục x=540 trên khung 1080×1920.
7. **Đăng nháp trước** để kiểm bản 24 fps sau khi nền tảng mã hoá lại (quy ước 24 fps của repo chưa xác nhận trên cả ba app); video 76,17s nằm dưới trần 90s, kiểm giới hạn từng nền tảng.
8. Bật nhãn AI theo từng nền tảng như phần Thông tin chung (Facebook bật, TikTok bật, YouTube giữ dòng TTS và khai báo trung thực nếu Studio hỏi). Giữ nguyên hai dòng chân mô tả và tối thiểu một link hạng A (S3) trên mỗi caption. Không cắt hết nguồn.
9. Mở lại S3, S4, S5, S8 (và S1, S9, S11 nếu dán vào mô tả YouTube; chưa kiểm link ở lượt này) và đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối.
10. Chọn bìa (`exports/poster.jpg` nếu có; chưa xem ở lượt này) và crop; xác nhận tên file MP4 và SRT (`captions/ds56.vi.srt`) đúng phiên bản.
11. Đối chiếu hình nhịp 1 (tấm vải phủ biển, hàng 5 quầy) với ds55 nhịp 13 khi ds55 có video (hiện chưa có).
12. Tuỳ chọn: cập nhật 11 hàng `ear?` trong `pronunciation.tsv` thành đã nghe, và ghi dòng xác nhận nghe vào `qa.md` nếu muốn lưu vết.
13. Chọn lịch đăng; con người tự đăng. Chỉ sau khi đăng mới ghi URL thật vào `status.yaml` mục `published`. Agent không publish.
