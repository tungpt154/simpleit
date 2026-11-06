# Đăng bài — Đình Sinh #41

Bản vi. Chỉ đăng sau khi hai gate passed; con người thực hiện đăng. Giữ tối thiểu một link nguồn A và hai dòng chân mô tả trên mọi nền tảng.

## TikTok

Tiêu đề: **Sổ chỉ ghi thêm, không tẩy — Event sourcing (Đình Sinh #41)**

```text
Sổ chỉ ghi số cuối thì khó biết nợ từ đâu mà ra. Event sourcing giữ từng việc đã xảy ra, rồi phát lại theo thứ tự để suy ra trạng thái. Ghi sai thì thêm event bù; snapshot chỉ giúp tính nhanh, không thay các event. Đổi lại: phức tạp hơn và xoá hẳn dữ liệu cá nhân khó hơn, không phải không thể.

Nguồn hạng A: Microsoft Azure Architecture Center — https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #eventsourcing #systemdesign #laptrinh
```

## Facebook Reels

Tiêu đề: **Sổ chỉ ghi thêm, không tẩy — Event sourcing (Đình Sinh #41)**

```text
Sổ chỉ ghi số cuối thì khó biết nợ từ đâu mà ra. Event sourcing giữ từng việc đã xảy ra, rồi phát lại theo thứ tự để suy ra trạng thái. Ghi sai thì thêm event bù; snapshot chỉ giúp tính nhanh, không thay các event. Đổi lại: phức tạp hơn và xoá hẳn dữ liệu cá nhân khó hơn, không phải không thể.

Nguồn hạng A: Microsoft Azure Architecture Center — https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #eventsourcing #systemdesign #laptrinh
```

## YouTube Shorts

Tiêu đề: **Sổ chỉ ghi thêm, không tẩy — Event sourcing (Đình Sinh #41)**

```text
Sổ chỉ ghi số cuối thì khó biết nợ từ đâu mà ra. Event sourcing giữ từng việc đã xảy ra, rồi phát lại theo thứ tự để suy ra trạng thái. Ghi sai thì thêm event bù; snapshot chỉ giúp tính nhanh, không thay các event. Đổi lại: phức tạp hơn và xoá hẳn dữ liệu cá nhân khó hơn, không phải không thể.

Nguồn hạng A: Microsoft Azure Architecture Center — https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #eventsourcing #systemdesign #laptrinh #Shorts
```

## Nguồn đầy đủ cho mô tả dài / bình luận ghim

- S1 (A): https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing
- S2 (B), ví dụ kế toán: https://learn.microsoft.com/en-us/previous-versions/msp-n-p/jj591559(v=pandp.10)
- S3 (A): https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/event-sourcing-pattern.html
- S4 (A): https://arxiv.org/abs/2104.01146
- S5 (A), GDPR Điều 17, có điều kiện và ngoại lệ: http://publications.europa.eu/resource/celex/32016R0679
- S6 (B): https://martinfowler.com/eaaDev/EventSourcing.html

## Câu hỏi ghim

Ghi nhầm một dòng thì bạn sửa dòng cũ, hay ghi thêm một dòng đính chính?

Giải thích: Theo nguyên tắc event sourcing, giữ event gốc và thêm event bù để sửa tác động của nó. Đây là quy ước thiết kế; không có nghĩa hệ thống không thể sửa dữ liệu. Snapshot nằm ngoài dòng event, chỉ là tối ưu để tính nhanh và có thể tạo lại từ event.

## Trước khi đăng

- Kiểm gate và nghe/xem bản cuối; chú ý event sourcing, event, replay, snapshot và phép tính 5 + 6 − 1 = 10.
- Bật khai báo AI theo series/dinh-sinh/publish-notes.md và kiểm chính sách hiện hành; giữ dòng TTS.
- Xem bản nháp trên ứng dụng để kiểm crop, safe zone, phụ đề, mã hoá lại 24fps.
- Dùng captions/ds41.vi.srt nếu cần phụ đề rời; tránh hai lớp phụ đề cùng hiện.
- Số tiền là minh hoạ hư cấu. Không coi append-only là chống sửa; không coi xoá dữ liệu cá nhân là không thể.
- Tập sau: Một tin, bốn hòm thư. Không hứa ngày phát hành.
