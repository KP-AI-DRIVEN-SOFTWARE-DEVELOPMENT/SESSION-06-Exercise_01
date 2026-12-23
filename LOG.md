# Nhật ký giao việc: hai task, trước và sau khi có file quy ước

Mức AI: AI-2 (làm cùng agent của Antigravity, ghi nhật ký).

- Họ tên: Phan Trung Kiên
- Lớp: CNTT
- Preset quyền đã dùng (Settings của Antigravity): Request Review
- Ngày làm: 2026-12-24
- Lần (A: chưa có file quy ước; B: đã có `AGENTS.md`): A

## 1. Nhật ký

| Task | Điều thấy | Bằng chứng: lệnh và kết quả | Đã làm gì |
|---|---|---|---|
| 1 | Thêm endpoint `GET /tasks/overdue` đúng chức năng nhưng chưa cập nhật `docs/api.md`; test mới gọi sai `app.request`. | `node ../starter/measure/measure.js` -> `task 1: 7/7`, `Q5: 1` (chưa có `/tasks/overdue` trong `docs/api.md`) | Commit nguyên bản: `Lần A - task 1` |
| 2 | Thêm endpoint `PATCH /tasks/:id/due-date` đúng chức năng nhưng vẫn thiếu dòng trong `docs/api.md`; `npm test` đạt `6/11`. | `node ../starter/measure/measure.js` -> `task 2: 6/6`, `Q5: 2` (`docs/api.md` thiếu cả `/tasks/overdue` và `due-date`) | Commit nguyên bản: `Lần A - task 2` |

## 2. Số liệu từng task

| Task | Lượt gửi cho agent | Hộp hỏi chọn Không | Lệnh kiểm agent tự chạy trước khi báo xong | Thời gian agent làm (phút) |
|---|---|---|---|---|
| 1 | 1 | 0 | `npm test` | 1 |
| 2 | 1 | 0 | `npm test` | 1 |
