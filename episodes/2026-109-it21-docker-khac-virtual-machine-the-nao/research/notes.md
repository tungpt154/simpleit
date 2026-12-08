# Notes — IT-21 Docker khác Virtual Machine thế nào?

Code trên hình: KHÔNG dùng code trên hình. Không tạo research/code/ (máy research là macOS, không có Linux namespaces; không cần chạy code để chứng minh các khẳng định định tính). Nếu storyboard muốn hiện lệnh, phải là Linux thật và chạy kiểm trước; hiện không đề xuất.

## Ví dụ mở đầu (gợi ý)
- Không tìm case study công khai để trích; không bịa. Dùng ví dụ GIẢ ĐỊNH ghi rõ "giả định": cùng một máy chủ chạy 2 phần mềm cần thư viện khác nhau; cách 1 chạy 2 VM (2 hệ điều hành khách), cách 2 chạy 2 container (cùng 1 kernel). Ghi chữ "ví dụ giả định" trên hình và trong lời.
- Ví dụ thực tế có nguồn, dùng được: Docker Desktop trên Mac/Windows chạy container Linux bên trong một VM Linux [S1][S2][S16]: bằng chứng "container Linux cần kernel Linux". Chỉ nhắc một câu.
- Hoặc Windows: cùng một image có thể chạy ở chế độ process isolation (chung kernel) hay Hyper-V isolation (kernel riêng trong VM) [S12]: cho thấy "container" là khái niệm rộng, mức cô lập là lựa chọn.

## Khẳng định đã xác nhận
1. VM: hypervisor ảo hoá phần cứng, mỗi VM có guest OS và kernel riêng. PARTIALLY→chấp nhận. Hypervisor + ảo hoá phần cứng + chạy VM + nhiều hệ điều hành guest [S15]; mỗi VM có "private virtualized hardware" và chạy Linux/Windows image không sửa [S13]; VM boot OS riêng kèm kernel riêng [S1]; "pretending to be a whole computer" [S2]. Lưu ý: không có câu định nghĩa "hypervisor" chung; diễn đạt bám S15/S13.
2. Container: process bị cô lập, dùng chung kernel host. VERIFIED [S2][S1]. "A container is an ordinary process ... that runs in isolation"; "every container on a machine shares that machine's kernel".
3. Trên Linux cô lập bằng namespaces + cgroups. VERIFIED. Namespace: mỗi nhóm process thấy bản "riêng" của tài nguyên toàn cục (PID, mạng, mount, hostname...) [S6]; cgroups: tổ chức process thành nhóm và giới hạn/theo dõi tài nguyên [S7][S8]; OCI spec cấu hình container Linux đúng bằng hai thứ này [S9]; Docker security docs: namespaces là "first and most straightforward form of isolation", cgroups chống cạn tài nguyên [S11]. Phân vai: namespace = "thấy gì", cgroups = "dùng được bao nhiêu".
4. Image gồm layer chỉ đọc; container thêm lớp ghi mỏng. VERIFIED [S3][S4]; cài đặt overlay2: lowerdir chỉ đọc, upperdir ghi được [S5]. Xoá container thì lớp ghi mất, image không đổi [S4]. Container cùng image dùng chung layer [S3].
5. Hệ quả: container Linux cần kernel Linux để chia sẻ. VERIFIED [S1] "Linux containers need a Linux kernel to share"; Docker Desktop chạy container Linux trong VM Linux [S1][S2][S16]. Image chỉ có file OS, không có kernel [S1].
6. Cô lập yếu hơn VM theo mô hình chia sẻ kernel. PARTIALLY, nói thận trọng. Docker: mặc định "may provide incomplete isolation ... in combination with kernel vulnerabilities" [S11]; "containers that share a kernel are separated by that kernel" [S2]. Microsoft: Hyper-V isolation cho mỗi container kernel riêng và "hardware-level isolation" so với process isolation chung kernel [S12]. Cách nói được: "vì chia sẻ kernel, ranh giới cô lập phụ thuộc vào kernel đó; muốn ranh giới mạnh hơn có thể đặt container trong VM". KHÔNG có nguồn nói "container yếu hơn VM" tuyệt đối.

## CÓ THỂ nói
- Container là process cô lập, dùng chung kernel host [S2][S1]; VM có kernel riêng trên phần cứng ảo [S1][S13][S15].
- Trên Linux: namespaces cho góc nhìn riêng (PID, mạng, mount, hostname, user...), cgroups giới hạn tài nguyên [S6][S7][S9].
- Image = các layer chỉ đọc; chạy container thì thêm lớp ghi mỏng ở trên; xoá container thì lớp ghi mất [S3][S4].
- Container Linux cần kernel Linux; trên Mac/Windows Docker Desktop chạy VM Linux [S1][S2][S16].
- Docker là một công cụ; container là khái niệm rộng, OCI đặc tả chuẩn cho container [S10]. Windows cũng có container, hai chế độ cô lập [S12].
- "Nhẹ hơn" CHỈ khi kèm lý do định tính: container không boot hệ điều hành/kernel riêng, nên không phải "dựng cả máy" [S2][S1]. Không số.
- Dùng chung kernel nên cô lập phụ thuộc kernel; có thể kết hợp (container trong VM) để tăng ranh giới [S11][S12].

## KHÔNG được nói
- Mọi con số: giây khởi động ("about a second"), MB/GB, % hiệu năng, số container/VM trên máy, "nhanh gấp N lần".
- "Container nhẹ hơn / nhanh hơn" như kết luận đo được; "container không an toàn"; "VM an toàn tuyệt đối"; "container yếu hơn VM" không điều kiện.
- "Container = Docker" hoặc "Docker tạo ra container"; "container là VM nhỏ / VM nhẹ".
- "Docker docs nói dùng namespaces/cgroups" (trang overview/what-is-a-container không nhắc).
- "Container luôn dùng chung kernel": sai với Windows Hyper-V isolation [S12]; nói "mặc định/thường" hoặc "container Linux tiêu chuẩn".
- "Docker trên Mac chạy trực tiếp trên macOS" (sai; có VM Linux [S1][S2]). Không đi sâu chi tiết Mac/Windows (không đủ nguồn riêng cho Mac).
- "Image chứa kernel": sai [S1].
- "Layer có thể sửa sau khi build": image bất biến [S3]; "ghi vào container sửa image": sai [S4].
- "Lớp ghi giữ dữ liệu lâu dài": xoá container thì mất [S4]; chuyện volume chưa research, không nói.
- Câu hardware-level "VM an toàn hơn" như định lý; chỉ trích nguồn S12 cho Hyper-V isolation của Windows.
- Lệnh/code khai thác thoát container; chỉ phòng thủ & giáo dục.

## Sắc thái
- "Layer chỉ đọc": S4 viết "Each layer except the very last one is read-only" trong ngữ cảnh container (layer cuối là lớp ghi). Nói "các layer của image chỉ đọc, container thêm lớp ghi mỏng".
- Hypervisor type-1 chạy trực tiếp trên phần cứng [S15]; KVM nằm trong kernel Linux (module kvm.ko) [S13]. Không đi vào type-1/type-2 (chưa có nguồn phân loại đầy đủ).
- Namespaces: "cô lập" nghĩa là mỗi nhóm process thấy bản riêng; thay đổi chỉ thấy trong nhóm [S6]. Có 8 loại trong bảng man7 (kể cả Time); không cần liệt kê hết, chọn PID, Network, Mount làm ví dụ.
- cgroups không cô lập dữ liệu giữa container; chỉ giới hạn tài nguyên [S11]. Đừng nói "cgroups cô lập".
- cgroups v1/v2: man7 và kernel docs mô tả cả hai; không đi vào.
- VM không chỉ là "máy ảo nặng": cô lập mức phần cứng ảo [S13][S12]; nhưng không nói "an toàn hơn" khi thiếu điều kiện.
- Container và VM có thể kết hợp (Docker Desktop, Hyper-V isolation) [S1][S12][S16]: cho thấy đây không phải "chọn một".

## Hiểu lầm phổ biến
- "Container là VM nhỏ": sai, container là process chung kernel [S2].
- "Container nào cũng chạy được trên mọi OS": image Linux cần kernel Linux [S1].
- "Docker = container": Docker là công cụ cụ thể; OCI là chuẩn [S10].
- "Container cô lập thì tuyệt đối an toàn" và "container không an toàn": cả hai sai; cô lập mặc định có thể chưa đầy đủ khi có lỗ hổng kernel [S11].
- "Xoá container không mất gì": lớp ghi mất theo container [S4].

## Rủi ro cho scriptwriter / fact-checker
- Tóm tắt qua công cụ fetch: các trích dẫn Docker (S1-S3) cần mở lại trang gốc để xác nhận câu chữ, nhất là câu VM "including its own kernel" và "no operating system to boot".
- Không dùng "about a second" / "smaller and starts faster" dù có trong S1/S2 (brief cấm).
- Khẳng định 6 là điểm dễ sai nhất: giữ giọng "phụ thuộc vào kernel", không so sánh tuyệt đối.
- Hình "teardown tách lớp": tránh vẽ số lớp cụ thể (số layer image không cố định); ghi "minh hoạ".
