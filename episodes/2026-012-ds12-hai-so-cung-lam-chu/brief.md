# Brief — Hai cuốn sổ cùng làm chủ

- **ID:** 2026-012-ds12-hai-so-cung-lam-chu
- **Series:** Chuyện làng Đình Sinh — tập 12/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner → intermediate
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: khi hai nơi cùng nghĩ mình là chủ (split brain), dữ liệu sẽ lệch; đòi phải được quá nửa phiếu (quorum) thì mỗi "khoá" chỉ có tối đa một chủ, và số khoá tăng dần (term/epoch) giúp từ chối chủ cũ (fencing).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 11 (failover).

## Ví dụ thực tế mở đầu
Nước rút, ông Lành về ghi tiếp vào sổ cũ, trong khi đình vẫn đang làm sổ chính: nợ nhà bác Thiết mỗi nơi một số.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Split brain: khi mạng bị chia cắt, hai nhóm cùng cố làm chủ và cùng ghi → hỏng dữ liệu. [S6][S5]
2. Majority quorum: cần quá nửa (n/2+1); 5 thì cần 3. [S2][S1]
3. Hai nhóm quá nửa luôn có ít nhất một thành viên chung; mỗi server chỉ bầu một lần mỗi term → mỗi term tối đa một leader. [S1]
4. Consensus: nhiều máy hoạt động như một nhóm thống nhất, chịu được hỏng một số thành viên; Raft là một thuật toán consensus. [S1]
5. Term/epoch/generation tăng đơn điệu sau mỗi lần bầu; yêu cầu mang term cũ bị từ chối; fencing token. [S1][S3][S4]
6. Cái giá: phải chờ đủ phiếu; không đủ quá nửa thì không có chủ / nhóm thiểu số ngừng phục vụ. [S1][S2][S6]

## Ngoài phạm vi
Chi tiết thuật toán Raft (log matching, commit index), Paxos, lease, thay đổi thành viên cụm. CAP (tập 13).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 11 (mầm), tập 13
