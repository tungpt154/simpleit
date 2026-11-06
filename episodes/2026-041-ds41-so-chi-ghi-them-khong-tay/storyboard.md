# Storyboard — Đình Sinh #41

Công cụ: Lemo Opuscar, style Đông Hồ cố định. Fact-check v1.3 đã passed 2026-11-07. Timeline theo Thanh Bình trong assets/audio/vo.vi/vo.json; tổng hình 81.30s gồm đuôi .5s. 1080×1920, 24fps.

Tiêu đề x80–880, y275; art y610–1288; caption x80–880, y1300–1450, tối đa hai dòng cỡ44. Chữ chính64. Các cảnh nhiều lời chia caption tự động theo cụm và thời gian ASR, giữ nguyên chữ script.

| Nhịp | Mốc thật (s) | Visual / hành động | Chữ overlay (nguyên văn script) | Âm thanh |
|---|---|---|---|---|
| 1 | 0.00–3.26 | Chị Lái (đòn gánh, khăn mỏ quạ xanh) đứng trước bàn ông Lành (kính, bút lông), chỉ vào cuốn sổ nợ; ô "số dư" nhoè mấy lớp vết tẩy chồng lên nhau. | **“Sao nợ tôi ra số này?”** | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 2 | 3.26–6.76 | Toàn cảnh làng: xóm Chợ và bốn xóm quanh (Gốm, Chè, Chài, Lụa); thu vào nhà ông Thủ Bạ: trang sổ, mỗi người nợ một dòng, mỗi dòng một ô số dư. | Cartouche: **Năm xóm** · Sổ nợ: **một ô số dư** | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 3 | 6.76–9.94 | Chị Lái đặt ba quan tiền lên bàn; ông Lành tẩy số 10, viết số 7 đè lên. | `10` → *(tẩy)* → `7` | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 4 | 9.94–15.36 | Nhịp nhanh: chị Lái gánh hàng qua các xóm; ô số dư bị tẩy, viết, tẩy, viết; giấy mỏng dần. Cuối nhịp: chị Lái và ông Lành nhìn nhau qua ô số đã nhoè, giữa họ là dấu hỏi. | **Chỉ còn số cuối · không ai lần lại được** | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 5 | 15.36–21.50 | Ông Lành mở một cuốn sổ mới, bìa khác màu; viết từng dòng theo thứ tự, dòng sau nằm dưới dòng trước, không có ô "số dư" trên trang. Dòng `#3 Hai vay 5` (của người khác) hiện **mờ** giữa các dòng của chị Lái, để số dòng không bị nhảy và cho thấy mỗi người có các dòng riêng; giữ mờ ở nhịp 6. Bên lề, ông Lành nhẩm cộng từ dòng đầu xuống. Số theo `research/code/output.txt` (đơn vị "quan" là minh hoạ). | **Sổ nhật ký: chỉ ghi thêm** · `#1 vay 10` · `#2 trả 3` · số dư = cộng lại từ đầu | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 6 | 21.50–26.92 | Dòng #4 vẫn nguyên, không gạch, không tẩy; ông Lành viết dòng #5 ngay bên dưới, một mũi tên mảnh từ #5 chỉ ngược lên #4. | `#4 trả 4` *(ghi nhầm)* · `#5 đính chính dòng 4: trả 2, không phải 4 (+2)` | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 7 | 26.92–33.38 | Sổ dày dần; cuối tháng ông Lành ghi một dòng "chốt số dư" rồi cộng tiếp các dòng sau từ đó. **Các trang trước dòng chốt vẫn còn nguyên trong sổ** (không xé, không cất đi). Cuối nhịp: ông Lành cầm bút lưỡng lự trước một dòng cũ, các dòng sau đều dựa vào nó. | **Chốt số dư cuối tháng** · **Giá: sổ dài · tính tốn công · khó xoá hẳn một dòng** | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 8 | 33.38–39.28 | Tờ giấy lật sang mặt sau: một ô đỏ "event store" (điểm nhấn đỏ duy nhất) là một dải ô nhỏ xếp nối nhau, ô mới chỉ được thêm vào cuối; biểu tượng sổ nhật ký thu nhỏ cạnh ô đỏ. Bên cạnh, mờ hơn: một ô "current state" duy nhất bị ghi đè (biểu tượng ô số dư có vết tẩy). Không vẽ hòm thư (hòm thư = message queue). | **EVENT SOURCING** · `append-only` = chỉ ghi thêm · không chỉ lưu trạng thái cuối | Mõ chuyển Engineering, nghỉ đàn tranh ngắn |
| 9 | 39.28–45.02 | Các ô event `vay +10` · `trả −3` · … chạy lần lượt vào một ô "state", số trong ô đổi theo từng bước; biểu tượng ông Lành nhẩm cộng cạnh mũi tên. | `event` · `replay` = phát lại → `current state` | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 10 | 45.02–51.48 | Ô event `trả −4` vẫn đứng nguyên; ô `đính chính +2` được nối thêm vào cuối dải, mũi tên mảnh chỉ ngược về ô cũ. Biểu tượng cuốn sổ kế toán nhỏ ở góc. Không vẽ ổ khoá hay niêm phong trên dải event (chống sửa là ds50). | `compensating event` = event bù · event gốc vẫn còn · có sẵn lịch sử (`audit trail`) · *(dòng nhỏ)* sổ kế toán: không xoá, ghi thêm bút toán điều chỉnh | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 11 | 51.48–56.74 | Dải event dài; một ô "snapshot" cắm ở vị trí #5; mũi tên replay bắt đầu từ snapshot, chỉ chạy qua #6, #7 ra 10. **Các ô #1–#5 vẫn hiện trên dải**, không mờ, không biến mất. Không ghi tần suất chụp. Số theo E1. | `snapshot` · `#5 = 5` + phát lại `#6 vay +6` · `#7 trả −1` → `10` | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 12 | 56.74–61.12 | Ba nhãn giá xuất hiện lần lượt cạnh dải event: một mớ dây rối (phức tạp); hai ô event cùng tên nhưng khác dáng `v1` / `v2` (phiên bản); một ô event có ô dữ liệu cá nhân, mũi tên "xoá" dừng trước dải với dấu chấm hỏi. | **Giá:** phức tạp hơn · nhiều phiên bản event (`event versioning`) · xoá hẳn dữ liệu cá nhân **khó hơn**, không phải không thể (vd. GDPR Điều 17, có điều kiện, ngoại lệ) · *(dòng nhỏ)* nhiều hệ thống dùng cách lưu thường là đủ | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 13 | 61.12–69.50 | Chia đôi: bên trái (mờ, mặt trước xuyên qua) dòng "chốt số dư" của ông Lành nằm **trong** sổ nhật ký; bên phải, ô snapshot được nhấc **ra ngoài** dải event, đặt ở một khay riêng, nét đứt; từ dải event chạy ra một mũi tên dựng lại đúng ô snapshot ấy. Dải event giữ nguyên. | **Khác với làng:** snapshot **không phải một dòng** trong sổ · nằm riêng, chỉ để tính nhanh · gốc là các event · tạo lại được bất cứ lúc nào | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 14 | 69.50–73.48 | Quay về mặt trước: chị Lái và ông Lành cùng dò ngón tay theo từng dòng sổ nhật ký, chị Lái gật đầu; con ấn đỏ góc tranh. | Cartouche đỏ son: *"Giữ lại từng việc đã xảy ra thì con số cuối lúc nào cũng lần lại được."* | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 15 | 73.48–78.48 | Ở kho lương, chú Tào vừa ghi một dòng mới vào sổ kho (giá gạo đổi); Quýt, Dừa, Mít, Na (bốn màu khăn) mỗi người cầm một bản chép của cùng dòng ấy, chạy bốn ngả về bốn xóm, mồ hôi nhễ nhại (khớp hook ds42 nhịp 1–2). Không có Cam trong cảnh (Cam là giải pháp của ds42). | **Tập sau:** Một tin, bốn hòm thư | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |
| 16 | 78.48–81.30 | Con ấn đỏ; Làng hư cấu; Giọng đọc TTS; câu outro cố định. | Làng hư cấu · Giọng đọc TTS | VO Thanh Bình; đàn tranh thấp, giấy nhẹ |

## Sơ đồ kỹ thuật

```text
[vay +10] [trả −3] --replay--> state 7
[trả −4 (gốc giữ nguyên)] + [đính chính +2 (mới)]
[event #1…#5 giữ nguyên] --> snapshot #5 = 5 (nằm riêng)
[snapshot 5] + [#6 vay +6] + [#7 trả −1] --> state 10
```

Các số là minh hoạ E1. Snapshot không thay stream, không vẽ khoá hay niêm phong; append-only là quy ước. #3 Hai vay5 in nhạt, không tham gia số dư chị Lái. Camera: push nhịp1/5, pull-back nhịp7, slide nhịp2/9, khung tĩnh cho correction/snapshot.

## Metadata đăng bài (nháp)

Tiêu đề: Sổ chỉ ghi thêm, không tẩy — Event sourcing (Đình Sinh #41).

Mô tả: Event sourcing giữ từng việc đã xảy ra để dựng lại trạng thái. Sai thì thêm event bù; snapshot chỉ giúp tính nhanh. Giá: phức tạp hơn và khó xoá dữ liệu cá nhân hơn, không phải không thể. Nguồn A: https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #eventsourcing #systemdesign #laptrinh
