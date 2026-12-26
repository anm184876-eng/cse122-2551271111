# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables và JavaScript

Trang minh họa hai chế độ màu bằng CSS Custom Properties, nút gạt chuyển đổi và thuộc tính `transition`.

## Cấu trúc

- `index.html`: thanh tiêu đề, nút gạt, ba thẻ thông tin và dòng trạng thái.
- `css/style.css`: định nghĩa biến màu trong `:root`, hai bộ màu sáng/tối và hiệu ứng chuyển mượt.
- `js/script.js`: đổi `data-theme` trên phần tử `<html>` khi nhấn nút.

## Biến CSS

Chế độ tối dùng các biến `--nen`, `--chu`, `--the`, `--vien` và `--nhan`. Chế độ sáng ghi đè các biến này trong `:root[data-theme="light"]`.

## Chức năng

- Nút gạt chuyển hai chế độ.
- Nút trượt sang trái/phải theo chủ đề.
- Đổi màu nền, chữ và viền.
- Cập nhật dòng trạng thái ở cuối trang.

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc Live Server.
