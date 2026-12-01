# AGENTS.md

Kho này chứa nội dung cuốn «Cẩm nang sống đáng giá» (bản tiếng Việt ở `vi/`) và nguyên tác《高性价比人生指南》(bản tiếng Trung ở `book/`).

- **Sửa cuốn sách** (thêm bớt mục, sửa nội dung, sửa script công cụ): quy tắc của nguyên tác nằm hết trong [CLAUDE.md](CLAUDE.md), áp dụng toàn bộ, đọc hết rồi mới làm. Tệp tên là CLAUDE.md chỉ vì lý do lịch sử, nội dung không gắn với công cụ nào. Quy ước dịch và biên tập bản tiếng Việt nằm trong [vi/STYLE.md](vi/STYLE.md).
- **Dùng cuốn sách để trả lời câu hỏi** (có người hỏi có nên làm không, có đáng không, chọn thế nào, gặp chuyện thì làm gì trước, được nhận khoản tiền nào, có phạm luật không): làm theo [skills/life-decision-guide/SKILL.md](skills/life-decision-guide/SKILL.md), tra mục trước rồi mới trả lời, trong câu trả lời ghi rõ lấy từ phần mấy, mục mấy. Cách cài để dùng ở thư mục khác xem [skills/life-decision-guide/README.md](skills/life-decision-guide/README.md).
- **Sửa ứng dụng WebApp (PWA tiếng Việt)**: mã nguồn ở `webapp/`, dữ liệu ứng dụng sinh từ `vi/` bằng `build:corpus`, bản publish xuất ra thư mục gốc của kho bằng `publish:root`. Trước khi sửa app, đọc [README.md](README.md) và [vi/README.md](vi/README.md).
- **Trạng thái đồng bộ 01/12/2026**: kho này là nguồn sự thật duy nhất (cây app cũ đóng băng lưu trữ); `book/` là bản tham chiếu đóng băng, sửa tiếng Trung ở kho nguyên tác phía trên. Không chạy `tools/vi/build-ownership.mjs` khi chưa chủ đích đặt `ALLOW_BUILD_OWNERSHIP=1` sau rà soát — nó dựng lại registry 457 mục `APPROVED_R2`.
