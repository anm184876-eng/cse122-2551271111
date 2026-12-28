# Bài 25 — Khám phá Việt Nam

Trang giới thiệu ba điểm đến: Vịnh Hạ Long, Thác Bản Giốc và Fansipan. Giao diện sử dụng Bootstrap 6.0.0-alpha.2 qua CDN cùng CSS riêng để khớp bố cục mẫu.

## Cấu trúc

- `index.html`: navbar, hero, lưới thẻ điểm đến và footer.
- `css/style.css`: màu sắc, kích thước ảnh, drawer và breakpoint responsive.
- `js/main.js`: mở/đóng drawer trên màn hình nhỏ bằng JavaScript module.
- `images/`: ba ảnh địa danh dùng trong thẻ.

## Responsive

- Từ 1024px trở lên: hiển thị thanh điều hướng ngang.
- Dưới 1024px: ẩn liên kết ngang và hiện nút mở drawer.
- Từ 768px trở lên: ba thẻ dùng lưới `md:col-4`; dưới 768px các thẻ xếp dọc.
- Ảnh thẻ cao 180px và được cắt vừa khung bằng `object-fit: cover`.
- Khoảng cách hero dùng tiện ích `py-7` của Bootstrap 6.

Drawer có thể đóng bằng nút đóng, nút nền, liên kết điều hướng hoặc phím `Escape`.

## Chạy trang

Mở `index.html` bằng trình duyệt hoặc chạy thư mục qua Live Server. Cần kết nối Internet để tải Bootstrap CSS từ jsDelivr.
