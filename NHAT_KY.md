# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (thực hiện cùng Codex theo yêu cầu của chủ repo).

- Họ tên: Chủ repo
- Lớp: chưa cung cấp
- Bản Claude Code (`claude --version`): không dùng Claude Code
- Chế độ đã dùng: Codex (theo ủy quyền của chủ repo)
- Ngày làm: 2026-12-08

## 1. Nhật ký

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | App ban đầu triển khai cùng các tính năng bắt buộc; không thấy chỗ hỏng theo test lần 0. | `node starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0 | Giữ: qua 8/8 test nền |
| 1 | Lệnh rename đổi đúng tên, giữ nguyên trạng thái và từ chối tên rỗng hoặc số không có. | `node starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0 | Giữ: qua 12/12 test tích lũy |
| 2 | Hạn kiểm tra ngày lịch thực, không lệch ngày giữa UTC, Việt Nam và New York; sửa/hoàn tất cùng app. | `node starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0 | Giữ: qua 19/19 test tích lũy |
| 3 | Delete giữ nguyên số, từ chối xóa lặp; app hoàn tất đủ tính năng bắt buộc. | `node starter/kiem_thu/chay.js 3`: # tests 25, # pass 25, # fail 0 | Giữ: qua 25/25 test tích lũy |

## 2. Số liệu từng lần

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`NHAT_KY.md`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`NHAT_KY.md`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 (`NHAT_KY.md`) | 25 / 25 | 25 / 25 | 1 | 0 |
