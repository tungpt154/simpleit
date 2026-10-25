# Brief — Hai cuốn sổ, hai con số

- **ID:** 2026-010-ds10-hai-cuon-so-hai-con-so
- **Series:** Chuyện làng Đình Sinh — tập 10/30
- **Pillar:** SYS
- **Format:** series (explainer dạng truyện ẩn dụ)
- **Level:** beginner
- **Primary language:** vi
- **Languages:** vi, en
- **Độ dài mục tiêu:** 80–90s

## Ý chính (1 câu)
> Sau khi xem, người xem hiểu: bản sao luôn chép theo bản chính một chút trễ (replication lag), nên đọc ở bản sao có thể ra số cũ; mô hình leader–follower cho một nơi duy nhất nhận ghi, và người vừa ghi nên đọc lại ở nơi chính (read-your-writes).

## Khán giả
Người không học IT lẫn kỹ sư mới vào nghề. Nối tiếp tập 9 (ba bản sổ).

## Ví dụ thực tế mở đầu
Bà Hai sáng trả nợ ở nhà ông Lành, chiều ra đình tra sổ vẫn thấy mình còn nợ.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Replication bất đồng bộ (mặc định ở PostgreSQL/MySQL) có độ trễ giữa lúc commit ở primary và lúc thấy được ở standby. [S2][S4]
2. Leader–follower: chỉ một server được sửa dữ liệu; các server khác theo dõi thay đổi và có thể phục vụ đọc. [S1][S4][S6][S7]
3. Đọc ở replica có thể ra dữ liệu cũ. [S1][S5][S8]
4. Eventual consistency: không có cập nhật mới thì cuối cùng mọi lần đọc trả về giá trị mới nhất. [S3]
5. Read-your-writes: người vừa ghi luôn thấy điều mình ghi. [S3][S8]
6. Leader có thể quá tải nếu mọi yêu cầu dồn vào nó. [S7]

## Ngoài phạm vi
Failover (tập 11), sync replication (tập 11), split brain (tập 12), CAP (tập 13). Không đi vào causal consistency, monotonic reads.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không
- Nội dung bảo mật? không
- Series / tập liên quan: tập 9, tập 11
