# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Trang thí nghiệm 13 hiệu ứng ảnh cho ảnh hoa hồng bằng CSS Filter, CSS Transform, SVG Filter và SVG Clip Path.

## Cấu trúc

- `index.html`: khung ảnh, dòng chữ, thanh nút hiệu ứng và định nghĩa SVG Filter.
- `css/style.css`: bố cục nền tối, kiểu nút và 13 lớp hiệu ứng ảnh.
- `js/script.js`: chọn/bỏ hiệu ứng khi nhấp nút.
- `images/hoahong.gif`: ảnh hoa hồng gốc được dùng trong phòng thí nghiệm.

## 13 hiệu ứng

| Nút | Hiệu ứng |
|---|---|
| Gray | Chuyển ảnh sang thang độ xám |
| Xray | Đảo màu kết hợp thang độ xám |
| Invert | Đảo toàn bộ màu RGB |
| FlipH / FlipV | Lật ảnh theo chiều ngang hoặc dọc |
| Glow | Tạo quầng sáng vàng |
| Shadow / Bold Shadow / DropShadow | Tạo bóng đổ với mức độ khác nhau |
| Blur | Làm mờ ảnh bằng Gaussian Blur |
| Wave | Làm gợn sóng bằng SVG turbulence và displacement |
| Mask | Cắt ảnh thành hình tròn bằng SVG Clip Path |
| Alpha | Giảm độ trong suốt của ảnh |

## Cách hoạt động

Mỗi nút sẽ thêm một lớp CSS tương ứng lên thẻ `<img>`. Nhấp nút đang hoạt động lần nữa để bỏ hiệu ứng. Chỉ một hiệu ứng được áp dụng tại một thời điểm.

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc Live Server.
