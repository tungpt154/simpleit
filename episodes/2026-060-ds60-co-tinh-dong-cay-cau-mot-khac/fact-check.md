# Fact-check — 2026-060-ds60-co-tinh-dong-cay-cau-mot-khac

- **Lưu ý 2026-11-03:** script đã đổi sang v1.2 (concept xóm: bỏ "thị trấn", "vùng", số dân; VO nhịp 2 và 13 đổi). Kết luận kỹ thuật không đổi; các trích dẫn cũ giữ làm lịch sử. Cần fact-check lại bản v1.2.
- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 9 minor)

## Phương pháp (mình tự mở lại nguồn, không dựa vào tóm tắt của researcher)

Tải về thư mục tạm ngoài repo (`/private/var/folders/xd/zgc3m4b52fsbp6cf70w3qptc0000gp/T/opencode/fc60/`), không commit.

- **S1** (Basiri et al., arXiv:1702.05843): tải PDF, `pdftotext`, nối dòng, bỏ dấu gạch nối mềm rồi grep từng câu. Có nguyên văn: định nghĩa ("Specifically, Chaos Engineering is the discipline of experimenting on a distributed system in order to build confidence in its capability to withstand turbulent conditions in production"), "more subtle than simply "break things in production"", bốn bước (mục "Running a Chaos experiment"), "steady state … visible at the boundary of the system", "number of completed purchases per second", "We identify a small percentage of Netflix users…", "We may even conclude an experiment early…", "make trade-offs between the realism of the events and the potential risk of harm", "our confidence in the results of past experiments decreases over time", "will ultimately need to be automated", "simulate the event instead of inject it", "a weakness has been uncovered and suggests a path for improvement". Ví dụ bookmark là "hypothetical example" (đúng như researcher ghi) và **không** được script dùng. Thông tin xuất bản đối chiếu bằng Crossref API: *IEEE Software* 33(3), tr. 35–41, 05/2016, DOI 10.1109/MS.2016.60, 7 tác giả khớp, 11 tài liệu tham khảo.
- **S2** (principlesofchaos.org, "Last Update: 2019 March"): tải HTML, có nguyên văn định nghĩa, bốn bước, "retry storms from improperly tuned timeouts", "Minimize Blast Radius … allowance for some short-term negative impact … minimized and contained", "labor-intensive and ultimately unsustainable", "Automate experiments and run them continuously", "The harder it is to disrupt the steady state…". Đếm toàn văn: **không có** "stop condition", "rollback", "abort"; chỉ có "blast radius" (một lần, làm tiêu đề nguyên tắc).
- **S3** (AWS REL12-BP04): có nguyên văn "If you know that the workload will fail, do not run the experiment", "carefully planned, have a clear scope of impact, and provide a rollback mechanism", "Establish stop conditions to stop an experiment if it reaches a threshold on a guardrail metric", "restore the workload … back to the original known-good state", "verify that all responsible parties are well-informed", "Steady state does not necessarily mean no impact", "faults should be simulated first on a non-production environment", mẫu giả thuyết, "run the experiment again", "Combine both chaos engineering and resilience testing". Từ "blast radius" **không xuất hiện** trong S3 (S3 dùng "minimize the scope … impact").
- **S4** (AWS FIS stop conditions): có nguyên văn định nghĩa stop condition, "You cannot resume a stopped experiment", "first define the steady state". **S5** (AWS REL12-BP05): có nguyên văn "informed in advance about the date, time, and simulated scenarios", "they roll back the test", hai anti-pattern.
- **Nguồn độc lập mình tìm thêm:** Owotogbe, Kumara, van den Heuvel, Tamburri, "Chaos Engineering: A Multi-Vocal Literature Review", ACM Computing Surveys, 2025 (DOI 10.1145/3777375; bản arXiv 2412.01416v2, mình đọc qua webfetch). 96 nguồn (49 học thuật + 47 grey); xác nhận "2016 là năm các nguyên tắc được Basiri et al. trình bày chính thức"; các hoạt động lõi gồm steady state → giả thuyết → thí nghiệm → kiểm/sửa/lặp; mục "Apply Safety Mechanisms": "automatic abort thresholds that halt experiments…", "Rollback protocols…", "blast radius limits…"; "Notify Stakeholders During Experiment Lifecycle". Đây là nguồn A độc lập (tổng quan phản biện), xác nhận điều kiện dừng, rollback, báo các bên và blast radius là **thực hành phổ biến**, chưa phải định nghĩa.
- **Độ dài:** chạy đúng lệnh bible §6 trong thư mục tập, locale mặc định: `awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **303**, ≤ 330. Khớp header. Dùng `LC_ALL=en_US.UTF-8` cũng ra 303. Ước lượng ≈ 83s ở 220 âm tiết/phút, cộng outro ≈ 3s, dưới 90s. Số âm tiết theo từng nhịp: 10 · 37 · 14 · 29 · 24 · 25 · 16 · 29 · 36 · 24 · 24 · 13 · 10.
- **Liên tục:** đối chiếu script ds05, ds08, ds13, ds23, ds29, ds31, ds32, ds36, ds38, ds47, ds53, ds54–ds59 (mốc dân số và teaser ds59) và `series/dinh-sinh/{bible,season-2,outline-s2,cast}.md`.

## Quyết định phân hạng nguồn (researcher để lại cho fact-checker)

| Nguồn | Hạng researcher | Quyết định | Lý do và phạm vi dùng |
|---|---|---|---|
| S1 Basiri et al., *IEEE Software* 2016 | A | **Giữ A** | Là nguồn gốc của định nghĩa và bốn bước (do chính nhóm đặt thuật ngữ công bố). IEEE Computer Society công bố chính sách: bài khoa học trong tạp chí/magazine của họ được ít nhất hai chuyên gia phản biện (chuyên mục/departments thì không). Bài này có abstract, 11 tài liệu tham khảo, 7 trang, Crossref ghi `journal-article`, nên rất có khả năng là bài feature được phản biện. **Mình không xác nhận được riêng bài này** (IEEE Xplore không tải được), nên ghi rõ giới hạn. Dùng cho định nghĩa, nguyên tắc, luận điểm "niềm tin giảm theo thời gian"; **không** dùng làm bằng chứng đo lường. Tác giả là kỹ sư Netflix tự mô tả thực hành của mình; mọi câu script dựa vào S1 đều là định nghĩa/nguyên tắc. Nguồn độc lập (MLR ở trên) xác nhận vai trò "trình bày chính thức" của bài. Lưu ý: văn bản đã kiểm là **bản tác giả trên arXiv** ("Published as…"), không phải bản đã chế bản của nhà xuất bản. |
| S2 principlesofchaos.org | B | **Giữ B** | Văn bản cộng đồng/nhóm thực hành, tự xuất bản, không phải tiêu chuẩn/RFC, không có số phiên bản. Dùng cho: tên nguyên tắc "Minimize Blast Radius" (thuật ngữ chỉ có ở S2 và MLR trong bộ nguồn này), "labor-intensive", "retry storms", "automate". Mọi giải pháp dựa vào S2 đều có thêm nguồn A (S1, S3 hoặc MLR). Không nâng A. |
| S3, S4, S5 (AWS) | A | **Giữ A, hẹp phạm vi** | Đúng loại "docs chính thức" của docs/07, nhưng đây là **hướng dẫn của một nhà cung cấp** (S3 gắn "Level of risk exposed if this best practice is not established: Medium"), không phải tiêu chuẩn chung. Chỉ dùng cho khẳng định dạng "AWS khuyến nghị / thực hành tốt": điều kiện dừng, rollback, báo các bên, khôi phục. Không dùng định nghĩa chaos engineering từ S3–S5. Script đã trình bày đúng theo hướng này ("nên có", dòng nhỏ "khuyến nghị thực hành, không phải một phần của định nghĩa"). S4 là tài liệu sản phẩm (FIS) chỉ được dùng cho **khái niệm**, không tên sản phẩm trên video (đúng). |
| **Đề xuất thêm S6** | — | **Thêm, hạng A** | Owotogbe et al., ACM Computing Surveys 2025, DOI 10.1145/3777375. Giải quyết ghi chú "chưa có nguồn độc lập" của researcher (xem lỗi M8). |

Kết luận §2.1 season-2 ("mỗi giải pháp ≥ 1 nguồn A"): **đạt.** Định nghĩa, bốn bước, giới hạn phạm vi, "kết thúc sớm", cái giá, "khác với làng" đều có S1 (A); điều kiện dừng/đường lui/báo trước có S3–S5 (A, vendor) và S1; riêng **từ "blast radius"** chỉ có ở S2 (B) + MLR, còn **khái niệm** giữ phạm vi nhỏ có S1 và S3 (A). Chấp nhận.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Không ai ép. Cụ Bá tự cho đóng cây cầu." · cartouche **Cụ Bá tự cho đóng cây cầu** | Nhịp 1 (hook) | ASSUMPTION | — | Hình nối đúng ds59 nhịp 13 (cầu sang xóm Chài, cụ Bá vuốt râu, chưa vẽ đóng cầu). Hook được nhịp 4–7 chứng minh (có giả thuyết, số đo, người đứng sẵn, tìm ra chỗ hỏng). Không hứa "làng không bao giờ gãy". | — | Visual "dân hai bên ngơ ngác" hơi lệch với nhịp 4 "báo cả năm xóm" (xem M6). |
| 2 | [bản cũ, đã đổi 2026-11-03] "Thị trấn Đình Sinh năm ấy có hai mươi nghìn người, buôn với bốn xóm." · "20.000 người · bốn xóm buôn bán" → nay: "Làng giờ có năm xóm." (không số dân) | Nhịp 2 | ASSUMPTION | season-2 §3 | Khớp mốc chương IV (ds60 ≈ 20.000). Không đi lùi: ds53 17.500 → ds54, ds55 18.000 → ds56 gần 19.000 → ds57–ds59 19.000 → ds60 20.000. | — | — |
| 3 | "Làng đã đặt nhiều lệ cho lúc cầu gãy: giờ hẹn, gửi lại giãn cách, cầu dao, cách bán khi đường đứt." + bốn hình nhắc lại | Nhịp 2 | ASSUMPTION | script ds05, ds08, ds13, ds23 | Khớp từng hình: mặt trời giờ Ngọ trên mái chợ (ds05 nhịp 12) · ống thăm giấy cuộn (ds08 nhịp 6) và nắm hạt gạo trên bảng luật (ds08 nhịp 10) · thẻ "TẠM HẾT" (ds23 nhịp 6) · quầy bà Hai, biển "Mỗi nhà 1 đấu" (ds13 nhịp 6). Khớp bốn lệ trong outline hàng 60. | — | — |
| 4 | "Nhưng chưa lệ nào chạy thật. Đợi cầu tự gãy mới biết, thì đắt." | Nhịp 3 | ASSUMPTION (thực chất là nhận định) | (S2 "identify weaknesses before they … affect our customers") | Nối đúng teaser ds59 ("chờ có chuyện mới học thì đắt"). "Thì đắt" là nhận định có lý, không số liệu, không nói "đắt bao nhiêu". Nhãn chỉ ghi ASSUMPTION. | minor (M4) | Ghi nhãn `ASSUMPTION / OPINION`. |
| 5 | "Cụ Bá chọn một ngày, báo cả năm xóm." · "Báo trước cả năm xóm" | Nhịp 4 | ASSUMPTION | S3, S5 | Truyện báo cả năm xóm; VO không khái quát "chaos engineering luôn báo người dùng cuối". S3/S5 chỉ nói báo các bên liên quan. | — | — |
| 6 | "Số đo bình thường: đơn chợ chốt xong mỗi khắc. Cụ đoán: cầu đóng, số đơn vẫn gần như thường." · "giả thuyết: cầu đóng → số đơn gần như thường" | Nhịp 4 | ASSUMPTION (ánh xạ S1/S3) | S1, S3 | Khớp "number of completed purchases per second" (S1): số đo ở biên hệ thống, không phải chỉ số bên trong. "Gần như thường" khớp S3 ("steady state does not necessarily mean no impact"). Giả thuyết gắn với một số đo cụ thể (đúng notes §5 #4). Chữ "đoán" hơi nhẹ so với "giả thuyết có cơ sở" (S3: vì đã thiết kế biện pháp), nhưng nhịp 2–3 đã cho cơ sở (các lệ đã đặt). | — | Có thể đổi "Cụ đoán" → "Cụ dự đoán" (tuỳ scriptwriter). |
| 7 | "Chỉ đóng cầu sang xóm Chài, chỉ một khắc. Số đơn tụt quá mức đã định thì mở lại ngay. Có người đứng sẵn." | Nhịp 5 | ASSUMPTION (ánh xạ S1/S3/S4/S5) | S1, S3, S4, S5 | Khớp: phạm vi nhỏ (S1, S3), ngưỡng dừng định **trước** thí nghiệm (S3, S4), có người sẵn sàng rút lại (S5). Không có con số ngưỡng. | — | Visual nhịp 5 có chi tiết cần chỉnh (M6). |
| 8 | "Cầu đóng. Giờ hẹn chạy, cầu dao ngắt, chợ vẫn bán. Nhưng một quầy gửi lại dồn dập, số đơn tụt. Anh Tuần mở cầu." | Nhịp 6 | ASSUMPTION | (S2 "retry storms from improperly tuned timeouts") | Kịch bản hợp lý: giả thuyết bị bác ở một chỗ. Nối đúng ds08 (retry storm, bốc thăm). Không câu nào nói mọi thí nghiệm đều tìm ra lỗi hay phải dừng (xem M9). Kẻ gian không có, người thiện lương. | — | Visual "ba hình đầu ✓" không khớp thứ tự nhịp 2 (M6). |
| 9 | "Cả làng ghi lại chỗ hỏng để sửa. Giá: tốn công, và rủi ro là thật." · "Giá: tốn công · rủi ro thật" | Nhịp 7 | ASSUMPTION (nhãn) / có nội dung FACT | S2, S1, S3 | Nội dung đúng và có nguồn: "labor-intensive" (S2), "potential to cause unnecessary customer pain … allowance for some short-term negative impact" (S2), "trade-offs between realism … and potential risk of harm" (S1). Hai điểm: (a) S2 nói "labor-intensive" về chạy **thủ công**; "tốn công" nói chung còn dựa vào S3 (lập kế hoạch, rollback, playbook, giám sát). (b) Nhãn chỉ ghi ASSUMPTION, trong khi câu "tốn công, rủi ro thật" là phát biểu chung. Bible §7.3 đã đạt (cái giá có nêu). | minor (M4) | Gắn nhãn `ASSUMPTION; "Giá: tốn công, rủi ro thật" = FACT [S2][S1][S3]`. |
| 10 | "Trong hệ thống, đây là chaos engineering: thí nghiệm để xây niềm tin rằng hệ thống chịu nổi sự cố khi chạy thật." | Nhịp 8 | FACT | S1, S2 | **verified.** Khớp định nghĩa ("build confidence … withstand turbulent conditions in production"). Không nói "chứng minh an toàn". "Chạy thật" = "in production" nói về **mục tiêu** niềm tin, không khuyên nơi chạy thí nghiệm (S2 ưa production, S3 khuyên thử ngoài production trước). | — | — |
| 11 | "Không phải phá bừa." · "⚠ không phải phá bừa" | Nhịp 8 | FACT | S1, S3 | **verified.** S1 "more subtle than simply 'break things in production'"; S3 "If you know that the workload will fail, do not run the experiment". S1 không nói "ngẫu nhiên/bừa" mà nói "tinh tế hơn nhiều", S3 nói thí nghiệm phải "fail-safe"; "bừa" là diễn đạt hợp lý của hai điều đó, không bị thổi phồng. | — | Ký hiệu ⚠ là dấu hiệu nội bộ của outline; storyboard quyết có hiện nguyên ký tự lên màn hình không. |
| 12 | "Một: chọn số đo bình thường, gọi là steady state." · `1` **steady state** | Nhịp 9 | FACT | S1, S2 | **verified.** "measurable output of a system that indicates normal behavior". | — | — |
| 13 | "Hai: đặt giả thuyết nó giữ nguyên." · `2` **hypothesis** | Nhịp 9 | FACT | S1, S2 | **partially (đơn giản hoá chấp nhận được).** Nguồn: giữ nguyên "ở cả nhóm đối chứng và nhóm thử nghiệm". VO và hình bỏ nhóm đối chứng; truyện so với đường đo thường ngày và vạch đã định, không có nhóm đối chứng. Câu vẫn đúng (S3 cũng viết giả thuyết không nói nhóm), nhưng người xem có thể nghĩ chaos engineering chỉ so với quá khứ. | minor (M3) | Giữ VO. Thêm một dòng ở caption/comment ghim: "nguồn gốc còn so với nhóm đối chứng". |
| 14 | "Ba: gây sự cố giống thật, như đường mạng bị cắt." | Nhịp 9 | FACT | S1, S2 | **verified.** "variables that reflect real world events like … network connections that are severed". | — | — |
| 15 | "Bốn: tìm chỗ giả thuyết sai." · `4` tìm chỗ giả thuyết **sai** | Nhịp 9 | FACT | S1, S2 | **verified.** "Try to disprove the hypothesis by looking for a difference in steady state". | — | — |
| 16 | "Giữ tác động nhỏ, gọi là blast radius." · **blast radius** · tác động **nhỏ** | Nhịp 10 | FACT | S2, S1, S3 | **partially (diễn đạt).** Nguyên tắc có thật ("Minimize Blast Radius" S2; nhóm nhỏ người dùng S1; "minimize the scope" S3). Nhưng "giữ tác động nhỏ, gọi là blast radius" có thể đọc là "blast radius = hành động giữ nhỏ". Blast radius là **phạm vi lan của hậu quả**; hành động là *giảm* nó. Hình (vòng đỏ nhỏ quanh một khối) thì đúng. | minor (M1) | Ví dụ: "Giữ phạm vi ảnh hưởng thật nhỏ, tức là thu hẹp blast radius." Hoặc on-screen: `blast radius` = phạm vi ảnh hưởng · giữ **nhỏ**. |
| 17 | "Nên có điều kiện dừng và đường lui." | Nhịp 10 | FACT | S3, S4, S5, S1; (MLR) | **verified (là khuyến nghị).** S3 "Establish stop conditions"; "provide a rollback mechanism"; S4; S5 "roll back the test"; S1 chỉ có "conclude an experiment early". MLR liệt kê abort thresholds và rollback là cơ chế an toàn phổ biến. "Nên" phù hợp (AWS dùng "must", VO yếu hơn, không sai). | — | — |
| 18 | Dòng nhỏ: "điều kiện dừng và đường lui là khuyến nghị thực hành, không phải một phần của định nghĩa." | Nhịp 10 (on-screen) | FACT | S1, S2 (định nghĩa); S3, S4 | **verified.** Mình đếm toàn văn: S1 và S2 không có "stop condition", "rollback", "abort" (S1 chỉ có "conclude an experiment early"; S2 có nguyên tắc blast radius nhưng không có điều kiện dừng). Câu chỉ nói về điều kiện dừng và đường lui, không phủ nhận blast radius. | — | — |
| 19 | "Thấy chỗ yếu thì sửa, rồi thử lại." | Nhịp 10 | FACT | S1, S2, S3 | **verified.** "a weakness has been uncovered and suggests a path for improvement" (S1), "target for improvement" (S2), "run the experiment again" (S3). Vòng lặp "sửa → quay về bước 3" là đơn giản hoá đúng (chạy lại bước 3–4 với cùng steady state). | — | — |
| 20 | "Khác với làng ở chỗ: hệ thống đổi liên tục, nên thử một lần chưa đủ. Phải thử lại…" | Nhịp 11 | FACT | S1, S2 | **verified với một chỗ khái quát.** S1: "Our system at Netflix changes continuously … our confidence in the results of past experiments decreases over time". Nhưng S1 nói về hệ thống của họ; "hệ thống đổi liên tục" khẳng định chung cho mọi hệ thống. Hệ thống không phát hành thường xuyên (vd. hiếm khi đổi) thì ít đúng hơn. Hình "dấu ✓ nhạt dần" là cách vẽ định tính, không có số. | minor (M2) | "hệ thống thường đổi liên tục" hoặc "hệ thống hay đổi". |
| 21 | "…về sau nên tự động." | Nhịp 11 | FACT | S1, S2 | **verified.** S1 "ultimately need to be automated" (và "a new experiment will first be run manually"), S2 "Automate experiments and run them continuously". "Nên" đúng mức. | — | — |
| 22 | "Đừng đợi cây cầu tự gãy mới biết làng có chịu được không." | Nhịp 12 | OPINION | — | Câu kết của series, nhãn đúng. Không nói "chỉ chaos engineering mới làm được" (S3: dùng cùng resilience testing). Đúng về kỹ thuật. | — | — |
| 23 | [bản cũ, đã đổi 2026-11-03] "Từ một làng năm mươi người đến vùng năm xóm." · "Từ 50 người đến vùng năm xóm · Hết mùa 2" → nay: "Từ một làng đến năm xóm." · "Từ một làng đến năm xóm · Hết mùa 2" + loạt hình nhìn lại | Nhịp 13 | ASSUMPTION | ds01, ds31, ds32, ds36, ds38, ds47, ds53 | "Năm mươi người" khớp ds01 nhịp 2; "năm xóm" khớp ds31 nhịp 2. Năm hình đầu của loạt nhìn lại khớp: Cam trước trạm thư (ds31 nhịp 2) · ông Sành chép sổ (ds32 nhịp 2) · trạm ở cổng Đình Sinh (ds36 nhịp 6) · hai trống hai sổ (ds38) · hòm giữ chìa (ds47 nhịp 7). Hình thứ sáu **không khớp**: "ba quầy cùng đặt quả cân mới (ds53)", trong khi ds53 là **năm chợ** cùng đổi cân (nhịp 1–2) và chỉ **một** quầy nhỏ dùng thử (nhịp 4–5). Không có chữ về mùa sau. | minor (M5) | Đổi thành "năm chợ cùng đặt quả cân mới (ds53)" hoặc "một quầy thử quả cân mới". |
| 24 | Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" | Đuôi tập | — | outro.vi.txt | Đúng nguyên văn, không tính vào số âm tiết, đúng bible §5. | — | — |

## Danh sách lỗi và đề xuất sửa

| # | Mức độ | Nhịp | Vấn đề | Đề xuất sửa (scriptwriter quyết câu chữ) |
|---|---|---|---|---|
| M1 | minor | 10 (VO + on-screen) | "Giữ tác động nhỏ, gọi là blast radius" đồng nhất hành động giữ nhỏ với tên của thứ được giữ nhỏ. | "Giữ phạm vi ảnh hưởng thật nhỏ, tức là thu hẹp blast radius." Hoặc on-screen: `blast radius` = phạm vi ảnh hưởng · giữ **nhỏ**. Nhớ còn dư ≈ 27 âm tiết dưới trần. |
| M2 | minor | 11 | "hệ thống đổi liên tục" nói chung cho mọi hệ thống, nguồn (S1) chỉ nói về hệ thống của họ. Bible §7.4 tránh tuyệt đối hoá. | "hệ thống thường đổi liên tục". |
| M3 | minor | 9 | Bỏ nhóm đối chứng (đơn giản hoá, chấp nhận được). Truyện cũng không có nhóm đối chứng. | Giữ VO. Caption/comment ghim ghi thêm "nguồn gốc còn so với nhóm đối chứng" (publisher-prep). |
| M4 | minor | 3, 7 (nhãn) | Nhịp 3 "thì đắt" là nhận định, nhịp 7 "Giá: tốn công, rủi ro thật" là phát biểu chung; cả hai chỉ ghi ASSUMPTION. "Labor-intensive" của S2 nói về chạy thủ công. | Nhịp 3: `ASSUMPTION / OPINION`. Nhịp 7: `ASSUMPTION; "Giá: tốn công, rủi ro thật" = FACT [S2][S1][S3]`. |
| M5 | minor (liên tục) | 13 (visual) | "ba quầy cùng đặt quả cân mới (ds53)" sai so với ds53 (năm chợ; một quầy thử). | Sửa như bảng, hoặc bỏ hình ds53 khỏi loạt. Script đã tự nêu "chỉ dùng nếu storyboard xác nhận". Storyboard nhớ đối chiếu lại ds47/ds53 khi script ds47/ds53 đổi. |
| M6 | minor (visual) | 1, 4, 5, 6 | (a) Nhịp 5: "bốn đường vẫn sáng" — xóm Chợ nối bốn xóm, đóng cầu Chài thì còn **ba**. (b) Nhịp 6: "ba hình đầu ✓, riêng ống thăm ✗" — ống thăm là hình **thứ hai** ở nhịp 2. (c) Nhịp 4: "cầm tờ báo" dễ hiểu thành tờ báo giấy. (d) Nhịp 1: dân "ngơ ngác" trong khi nhịp 4 đã "báo cả năm xóm". | (a) "các đường khác vẫn sáng" hoặc "ba đường còn lại". (b) "ba hình ✓, riêng ống thăm ✗". (c) "tờ thông báo" hoặc "tờ lệnh" (như ds53). (d) "xì xào, ngạc nhiên" thay "ngơ ngác" hoặc ghi chú: ngạc nhiên vì lý do, không phải vì không biết. |
| M7 | minor (ghi chú) | Ghi chú fact-checker | Script viết `"dấu" không xuất hiện` nhưng "dấu hỏi", "dấu ✓", "dấu ✗" có trong visual nhịp 3, 6, 11 (chính ghi chú dòng 57 cũng dùng). Không xung đột ẩn dụ (không phải chữ ký số), chỉ là ghi chú không chính xác. | Sửa ghi chú: "'dấu' theo nghĩa chữ ký số không xuất hiện; ✓/✗ là dấu tích". |
| M8 | minor (nguồn) | sources.md | (a) Chưa có nguồn độc lập; (b) S3–S5 là hướng dẫn của một nhà cung cấp, cần ghi phạm vi; (c) S1 là bản tác giả arXiv; (d) "blast radius" chỉ có ở S2 (B). | Thêm S6 (Owotogbe et al., ACM Computing Surveys 2025, DOI 10.1145/3777375, A) cho điều kiện dừng/rollback/báo các bên/blast radius. Ghi "S3–S5: AWS khuyến nghị" và "S1: bản tác giả". Publisher-prep: giữ **link S1 (DOI)** trong caption (season-2 §2.2). Cập nhật cột nguồn "(B)" của outline hàng 60 cho khớp. |
| M9 | minor | 6–10 | Truyện và VO chỉ kể nhánh "tìm ra chỗ hỏng". Nhánh "thêm niềm tin" (S1, S2: kết quả có thể là không thấy khác biệt) không có. Không sai, nhưng người xem có thể nghĩ thí nghiệm nào cũng thất bại. | Tuỳ chọn: thêm ngắn ở nhịp 10, ví dụ "Không thấy chỗ yếu thì thêm niềm tin", hoặc để caption. Còn dư ≈ 27 âm tiết. |

## Kiểm từng ⚠ (season-2 §2.5 và outline hàng 60)

| ⚠ / yêu cầu | Ở đâu trong script | Kết quả |
|---|---|---|
| 60: "chaos engineering có kiểm soát, không phá bừa": phải có đủ **số đo/steady state · giả thuyết · giới hạn tác động · điều kiện dừng** | VO nhịp 4 (số đo, giả thuyết), nhịp 5 (một cầu, một khắc, mở lại ngay), nhịp 6 (ngưỡng chạm → mở), nhịp 8 ("Không phải phá bừa"), nhịp 9 (steady state, giả thuyết), nhịp 10 (blast radius, điều kiện dừng, đường lui) | **Đạt.** Cả bốn nằm trong **lời đọc**, không chỉ trong hình hay ghi chú. Thêm: báo trước (nhịp 4) và người đứng sẵn (nhịp 5). |
| **Điều kiện dừng/rollback là khuyến nghị (AWS), không nằm trong định nghĩa gốc** | VO nhịp 10 "Nên có …"; dòng nhỏ on-screen nhịp 10 | **Đạt, đã tự kiểm.** S1 và S2 không có "stop condition/rollback/abort"; chỉ S3, S4, S5 (AWS) nêu (S1 có "conclude an experiment early"). MLR (A, độc lập) xác nhận là thực hành phổ biến. VO dùng "nên", không nói "luôn". |
| Không nói "chứng minh hệ thống an toàn" (notes §8) | Nhịp 8 "xây niềm tin" | **Đạt.** |
| Không chỉ nơi chạy thí nghiệm (production vs ngoài production) | Nhịp 8 "khi chạy thật" | **Đạt.** Nói về mục tiêu của niềm tin, không khuyên chạy ở production. |
| Báo trước ≠ luôn báo người dùng cuối | Nhịp 4 | **Đạt.** |
| Không con số ngưỡng/tỉ lệ, không tên công cụ/công ty | Toàn tập | **Đạt.** Không "Netflix", "AWS", "Chaos Monkey". Ví dụ bookmark của S1 không dùng. Không còn số dân (bỏ 2026-11-03). |
| Nhịp "Khác với làng ở chỗ…" có nguồn (K1) | Nhịp 11 | **Đạt** (S1, S2); xem M2. |
| Các ⚠ của tập cũ được nhắc lại chỉ bằng hình | Nhịp 2, 3, 6 | **Đạt.** Không câu nào nói "timeout = thất bại", "retry vô hạn", "cầu dao luôn đúng". |

## Quy ước ẩn dụ

- "Cầu dao" = circuit breaker (ds23) ✓. "Giờ hẹn" = timeout ✓. "Cầu" = đường mạng (bible §4) nên "đóng cầu" = cắt đường mạng ✓, khớp S1 "network connections that are severed". "Đóng cây cầu có báo trước = chaos engineering" khớp bảng season-2 §5.
- Không có: "thẻ tre", "mã tóm tắt", "hòm thư", "số hiệu", "bảng giá" ✓. "Bảng đếm" (ds29) và "bảng luật" (ds08) là hình đã dùng, không dùng cho cache/pub-sub ✓. Tiếng mõ chỉ ở nhịp 8 ✓. Bác Thiết, bà Hai chỉ xuất hiện bằng đồ vật/biển, không thoại ✓. Ông Kình (nón chàm, lưới vắt vai), anh Tuần (gậy tre, đèn lồng) đúng cast/season-2 §4 ✓. Không có kẻ gian.
- "Dấu" chỉ còn xuất hiện như dấu hỏi/dấu tích, không phải chữ ký (xem M7).

## Code
- Không có code trên màn hình. `research/code/README.md` ghi rõ. Không có gì để chạy lại. Thuật ngữ trên màn hình là tên khái niệm: `chaos engineering`, `steady state`, `hypothesis`, `blast radius` (đúng chính tả gốc).

## Hook & tiêu đề
- Hook #1 ("Không ai ép. Cụ Bá tự cho đóng cây cầu.") được nhịp 4–7 chứng minh. Tiêu đề "Cố tình đóng cây cầu một khắc" khớp nhịp 5 ("chỉ một khắc"). Không hứa "không bao giờ gãy", không clickbait. Hook #2/#3 (không chọn) cũng không sai.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII. Không tên người thật, công ty, sản phẩm nội bộ. Nhân vật hư cấu.
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Checklist bảo mật: không phải nội dung an ninh mạng; không exploit, không hướng dẫn tấn công. Nội dung vận hành và độ tin cậy, mức khái niệm, có phần khắc phục rõ (điều kiện dừng, đường lui, báo trước, cái giá). Không có hướng dẫn chạy thí nghiệm từng bước trên hệ thống thật.

## Liên tục series
- **ds59 → ds60:** teaser ds59 ("Nhưng rồi… chờ có chuyện mới học thì đắt. Sao không tự tạo chuyện nhỏ?" · "Tập sau: Cố tình đóng cây cầu một khắc") khớp tên tập và nhịp 3; hình cầu sang xóm Chài, cụ Bá vuốt râu khớp hook. ✓
- **Dân số:** đã bỏ 2026-11-03 (concept xóm).
- **ds05, ds08, ds13, ds23, ds29:** mọi hình nhắc lại đều có thật trong script tương ứng ✓. Riêng cảnh "cầu tre gãy" ở nhịp 3 lấy từ ds08 (cầu sang xóm Chợ); script ghi "nhắc ds08", chấp nhận được.
- **ds31–ds53 (nhịp 13):** năm hình khớp, một hình lệch (M5).

## Việc cần con người quyết (không tính lỗi, không chặn gate)

1. **Teaser Mùa 3:** cố ý không có (chỉ đạo + season-2 §6). Hai tài liệu mâu thuẫn: season-2 §6 viết "chủ series quyết **trước khi viết** script ds60", outline hàng 60 viết "chủ series quyết". Cần chủ series quyết và sửa tài liệu cho khớp. Nếu thêm teaser: phải thêm nhịp mới và **fact-check lại** nhịp đó (và đo lại số âm tiết).
2. **Chữ "Hết mùa 2"** trên màn hình (nhịp 13): có cơ sở (chủ series duyệt mùa 2 ngày 2026-11-01, tương tự ds30 "Hết mùa 1"), nhưng cùng loại với QA ds30 Q1. Nên ghi quyết định vào `qa.md` của tập này trước khi đăng.
3. Tập này không có nhịp "Nhưng rồi…" (bible §6 nhịp 8) và outro sẽ đọc ngay sau nhịp 13: đúng như chủ ý, cần QA/storyboard biết để không coi là thiếu.

## Ghi chú cho bước sau (không phải lỗi kiểm chứng)

- **Phát âm:** `series/dinh-sinh/pronunciation.tsv` chưa có `chaos engineering`, `steady state`, `hypothesis`, `blast radius`. Cần thêm và nghe lại ở bước TTS/QA (bible §8).
- **Nhịp 2 dày:** 37 âm tiết trong khung 3–10s (≈ 5,3 âm tiết/giây, nhanh hơn tốc độ trung bình ≈ 3,7–4,2 âm tiết/giây của 220–250/phút). Khung thời gian chỉ là ước lượng; tổng 303 âm tiết vẫn dưới 90s. Storyboard/QA bấm giờ bằng Thanh Bình và dời mốc nếu cần.
- **Hình nhắc lại tập khác (ds47, ds53, ds54–ds59):** storyboard đối chiếu lại nếu script các tập này còn sửa.
- **Mô tả video:** season-2 §2.2 yêu cầu ≥ 1 link hạng A trong caption: dùng link S1 (DOI 10.1109/MS.2016.60) và nếu thêm S6 thì link S6.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 9
- Kết quả: **passed.** Gate fact_check được đặt `passed`. Các lỗi minor (M1–M9) nên được scriptwriter xử lý, nhưng không chặn sang storyboard.

---

# Vòng 2 — kiểm lại script v1.1 (sau khi sửa M1–M9)

- **Script đã kiểm:** script.vi.md (v1.1) · **Người/agent kiểm:** fact-checker (độc lập) · **Ngày:** 2026-11-01
- **Kết quả:** **passed** (0 blocker · 0 major · 3 minor mới: N1–N3; M1–M9 đều đã xử lý)

## 1. Độ dài (chạy nguyên văn lệnh bible §6, trong thư mục tập, locale mặc định)
`awk -F'|' '/^\| [0-9]/{print $4}' script.vi.md | wc -w` → **317** (cũng 317 với `LC_ALL=en_US.UTF-8`). Khớp header v1.1 (317), ≤ 330. Theo từng nhịp (đếm từng dòng bằng `wc -w`): 10 · 39 · 15 · 31 · 26 · 25 · 17 · 29 · 36 · 37 · 26 · 14 · 12 (tổng 317). 317/220 ≈ 86s, cộng outro ≈ 3s ≈ 89–90s: sát trần 90s (xem N3).

## 2. M1–M9 đã sửa đúng chưa
| M | Kết quả | Bằng chứng |
|---|---|---|
| M1 | ✓ | Nhịp 10 VO "Giữ phạm vi ảnh hưởng thật nhỏ, tức là thu hẹp blast radius"; on-screen `blast radius` = phạm vi ảnh hưởng · giữ **nhỏ**. Blast radius là phạm vi lan, "thu hẹp" đúng nghĩa; không còn đồng nhất hành động với tên thuật ngữ. |
| M2 | ✓ (còn sót ở Takeaway, N1) | Nhịp 11 VO + on-screen: "hệ thống **thường** đổi liên tục". |
| M3 | ✓ | Giữ VO; ghi chú publisher-prep về nhóm đối chứng (ghi chú fact-checker). |
| M4 | ✓ | Nhịp 3 `ASSUMPTION / OPINION`; nhịp 7 có `"Giá: tốn công, rủi ro thật" = FACT [S2][S1][S3]`. |
| M5 | ✓ | Nhịp 13: "một quầy nhỏ thử quả cân mới cạnh quầy cân cũ, thầy Phúc bắt mạch (ds53)". Đối chiếu ds53 nhịp 4 (một quầy nhỏ cạnh quầy cân cũ, thầy Phúc bắt mạch) và nhịp 1–2 (năm chợ). Hòm giữ chìa (ds47 nhịp 7) khớp. |
| M6 | ✓ | (a) nhịp 5 "ba đường còn lại" (5 làng, đóng Chài còn 3 ✓); (b) nhịp 6 ba hình ✓, ống thăm (hình thứ hai) ✗, thứ tự khớp nhịp 2 (giờ hẹn, ống thăm, cầu dao/TẠM HẾT, cách bán/biển 1 đấu); (c) nhịp 4 "tờ thông báo (tờ lệnh cuộn, như ds53)", ds53 có "tờ lệnh cuộn" ✓; (d) nhịp 1 + hook #1 "xì xào, ngạc nhiên". |
| M7 | ✓ | Ghi chú nay viết '"dấu" theo nghĩa chữ ký số không xuất hiện (✓/✗ là dấu tích, "dấu hỏi" là ký hiệu)'. |
| M8 | ✓ | `sources.md` có S6 (hạng A), ghi phạm vi S1/S3–S5, cập nhật mục phân hạng. Outline hàng 60 (cột nguồn) đã ghi "A có điều kiện — đọc bản tác giả arXiv", principlesofchaos (B), AWS, Owotogbe 2025 và ⚠ khuyến nghị. |
| M9 | ✓ | Nhịp 10 thêm "Không thấy chỗ yếu thì thêm niềm tin" (VO + on-screen), nhãn FACT [S1][S2]. S1: "we either have more confidence … or a weakness has been uncovered"; S2: "The harder it is to disrupt the steady state, the more confidence we have". Nói "thêm niềm tin", không nói "chứng minh an toàn" ✓. |

## 3. Nguồn S6 — tự mở lại (arXiv:2412.01416v2, PDF tải về thư mục tạm ngoài repo, `pdftotext`, nối dòng, grep)
- Có **nguyên văn** (khớp câu trích trong `sources.md`): "Apply Safety Mechanisms … These include automatic abort thresholds that halt experiments if system performance degrades beyond acceptable levels … Rollback protocols ensure the system can return to a known steady state, while blast radius limits prevent faults from affecting critical components"; "Notify Stakeholders During Experiment Lifecycle … Key stakeholders are informed at defined checkpoints (start, progress, and end of experiment) to facilitate oversight, enable timely intervention …"; "Define Steady-State Behavior", "Formulate Testable Hypotheses"; "96 … sources published between January 2016 and April 2024" (47 grey + 49 academic); "2016 … when chaos engineering principles were first formally articulated by Basiri et al".
- Cụm "stop condition" **không** có trong S6 (đếm = 0); S6 dùng "abort thresholds". Script không trích S6 cho cụm "stop condition", chỉ dùng S6 như nguồn xác nhận cơ chế an toàn. Chấp nhận.
- Metadata: văn bản là bản tác giả ("Manuscript submitted to ACM", mẫu DOI giả `nnnnnnn`, 19/06/2025). Crossref: *ACM Computing Surveys* 58(7), `journal-article`, 2025-12-10, DOI 10.1145/3777375, 4 tác giả khớp. Trang ACM (dl.acm.org) trả 403 (Cloudflare) nên không mở được bản đã chế bản.
- **Quyết hạng: S6 = A**, có điều kiện: tạp chí ACM CSUR có phản biện, tác giả độc lập với Netflix/AWS; nhưng văn bản đã đọc là bản tác giả (v2), có thể khác bản xuất bản. Chỉ dùng cho khẳng định "đây là thực hành được tổng hợp trong tài liệu" (điều kiện dừng/rollback/blast radius limit/báo các bên), không dùng cho định nghĩa hay số liệu. Script đúng phạm vi này (nhãn nhịp 10 + ghi chú).

## 4. Lỗi mới do chỉnh sửa gây ra
| # | Mức độ | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| N1 | minor | Takeaway (dòng "Takeaway (1 câu)") | Vẫn viết "vì hệ thống **luôn** đổi", trong khi nhịp 11 đã đổi thành "**thường**" (M2). Takeaway không đọc lên, nhưng mâu thuẫn nội bộ và có thể bị copy vào caption. | Đổi "luôn đổi" → "thường đổi". |
| N2 | minor | `sources.md` mục "Báo trước các bên liên quan → S3, S5, S6" | S6 chỉ nói báo các bên "tại các mốc (bắt đầu, tiến triển, kết thúc)", không nói "trước". Script không sai (ghi chú trong script chỉ nói S6 "liệt kê báo các bên là thực hành phổ biến"), nhưng dòng ánh xạ trong sources.md hơi vượt. | Ghi "báo các bên (S6: tại các mốc bắt đầu/tiến triển/kết thúc; S3, S5: báo trước)". |
| N3 | minor (nhịp/QA) | Nhịp 10 và bảng thời điểm | Nhịp 10 có 37 âm tiết trong khung 7s (~5,3/s, nhanh hơn trung bình ~3,7–4,2/s) cùng nhịp 2 (39 trong 7s). Bảng thời điểm chạy đến 90s, cộng outro ~3s sẽ ~93s nếu bám khung; ước lượng header (~86s + 3s) đúng hơn. Không phải lỗi sự thật. | Bấm giờ bằng Thanh Bình ở QA, dời mốc nhịp 2/10 nếu cần; storyboard cân nhắc on-screen nhịp 10 (nhiều dòng). |

Kiểm riêng ba điểm lo ngại:
- **"thu hẹp blast radius"**: đúng. "Blast radius" là phạm vi ảnh hưởng của thí nghiệm; thu hẹp nó = giữ nhỏ (S2 "minimized and contained", S6 "blast radius limits"). Không thổi phồng.
- **"hệ thống thường đổi liên tục"**: đã giảm khái quát, đủ theo S1 ("Our system at Netflix changes continuously"); còn "Takeaway" (N1).
- **"Không thấy chỗ yếu thì thêm niềm tin"**: đúng S1/S2, không ngụ ý "an toàn tuyệt đối"; ghép với "sửa → thử lại" nên không sai logic (không thấy yếu ≠ không có yếu; VO nói "thêm niềm tin").

## 5. Liên tục, ẩn dụ, PII
- **ds53/ds47:** hình nhịp 13 khớp (xem M5). **ds59:** nhịp 13 ds59 "Nhưng rồi… chờ có chuyện mới học thì đắt. Sao không tự tạo chuyện nhỏ?" + "Tập sau: Cố tình đóng cây cầu một khắc" khớp tên tập, nhịp 3 và hook ds60 (cầu sang xóm Chài, cụ Bá vuốt râu). (Số dân đã bỏ 2026-11-03.)
- **Quy ước ẩn dụ:** không có "thẻ tre", "mã tóm tắt", "hòm thư", "số hiệu", "bảng giá"; "dấu" chỉ là dấu hỏi/✓/✗; tiếng mõ chỉ nhịp 8; cầu dao = circuit breaker, giờ hẹn = timeout, cầu = đường mạng đúng bible.
- **PII/bảo mật:** không có tên người thật/công ty/công cụ/số ngưỡng; không có exploit; không có EXPERIENCE. Không teaser Mùa 3 là chủ ý (chờ chủ series); các việc cần con người quyết (teaser, "Hết mùa 2", pronunciation.tsv) ở Vòng 1 vẫn còn hiệu lực.

## Tổng kết vòng 2
- Blocker: 0 · Major: 0 · Minor mới: 3 (N1–N3), không chặn. **passed.** `status.yaml`: `stage: fact-check`, `gates.fact_check: passed`.

---

## Vòng mới (2026-11-11) — script v1.3 (concept xóm 2026-11-03 + câu chốt nhịp 13)

Phạm vi: chỉ các chỗ đổi (nhịp 2, nhịp 13, header, ghi chú, lịch sử sửa) và tính nhất quán với `season-2.md`. Nguồn kỹ thuật chaos engineering (nhịp 3–11) không đổi, không kiểm lại.

### Đã kiểm
| Hạng mục | Kết quả |
|---|---|
| Lệnh bible §6 chạy lại trên v1.3 | **301** (header ghi 301) ≤ 330. Khớp. |
| Cấm của `season-2.md` §1 ("thị trấn", "vùng", "làng khác/làng bên", số dân) | grep script: không còn. "dân hai bên" (nhịp 1) là người dân, không phải số dân. OK. |
| Nhịp 2 "Làng giờ có năm xóm" | Đúng §1/§3 (một làng, năm xóm). Cartouche "Đình Sinh · năm xóm", bản đồ xóm Chợ giữa + Gốm/Chè/Chài/Lụa khớp bảng §3. OK. |
| Nhịp 13 "Năm xóm, một chợ chung. Chợ vẫn mở." | Không hứa điều sai: là chi tiết truyện, nhãn ASSUMPTION; không khẳng định kỹ thuật, không "làng không bao giờ gãy". "Chợ chung không được dừng" khớp §1; "chợ chung" khớp tên chương IV outline-s2. Không dùng "từ một làng đến năm xóm" nữa. OK. |
| Teaser Mùa 3 | Không có "Nhưng rồi…", không có chữ về mùa sau (nhịp 13 ghi rõ). Đúng §6 (chưa quyết). "Hết mùa 2" có cơ sở (mùa 2 đã duyệt 2026-11-01, tương tự ds30). OK. |
| Hình nhắc lại nhịp 13 (ds31, 36, 38, 47, 53) | Không đổi so với vòng 2. OK. |
| ⚠ chính (chaos có kiểm soát), nguồn S1–S6 | Không đổi, không chạm tới. Giữ kết luận vòng 1–2. |

### Phát hiện mới
| # | Mức | Vị trí | Vấn đề | Đề xuất |
|---|---|---|---|---|
| V1 | minor | "Ghi chú cho fact-checker", mục Hư cấu (dòng 49) và mục KẾT MÙA (dòng 50) | Còn mô tả cũ: "nhịp 13 là dòng nhìn lại 'từ một làng đến năm xóm'" / "nhìn lại từ một làng đến năm xóm". Lệch với VO v1.3 và với chính lý do đổi (v1.3 nói đây là cách nói sai ngữ cảnh). Không ảnh hưởng lời đọc. | Đổi thành "dòng kết mùa 'Năm xóm, một chợ chung. Chợ vẫn mở.'". |
| V2 | minor | Nhịp 13 "một chợ chung" so với ds53 | ds53 dùng "năm chợ", "chợ cả năm xóm" (mỗi xóm một chợ). "Một chợ chung" có thể bị đọc là mâu thuẫn. Hiểu được là "chợ chung" = mạng lưới chợ chung của năm xóm (outline chương IV), nhưng chưa nêu trong ghi chú. | Thêm một dòng ghi chú: "chợ chung" = hoạt động buôn bán chung của năm xóm (ẩn dụ vận hành chương IV), không phủ nhận "năm chợ" của ds53. Hoặc chủ series chọn từ khác. |
| V3 | minor | `season-2.md` §6 (ngoài tập) | Vẫn viết "ds60 kết mùa bằng nhìn lại từ một làng đến năm xóm", cùng cụm đã bị coi là sai ngữ cảnh ở v1.3. | Chủ series/owner sửa tài liệu cho khớp. Không sửa trong tập này. |
| N1 | minor (còn từ vòng 2) | Takeaway | Vẫn "vì hệ thống luôn đổi", lệch nhịp 11 "thường đổi". | Đổi "luôn" thành "thường". |

Việc cần con người quyết (không chặn gate): teaser Mùa 3; câu "Chợ vẫn mở." giữ hay bỏ (không sai, chỉ là lựa chọn truyện).
Cần thu lại VO nhịp 13 (v1.3) và nhịp 2 (v1.2) trước production, như lịch sử sửa đã ghi.

### Tổng kết vòng mới
- Blocker: 0 · Major: 0 · Minor: 4 (V1, V2, V3, N1), không chặn. **passed.** `status.yaml`: `stage: fact-check`, `gates.fact_check: passed`.
