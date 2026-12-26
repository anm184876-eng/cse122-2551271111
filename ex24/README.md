# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp

Trang bảng giá gồm ba gói Starter, Pro và Team. Gói Pro nổi bật hơn bằng viền tím và dịch chuyển lên `-10px`.

## Cấu trúc

- `index.html`: khung bảng giá và ba thẻ gói dịch vụ.
- `css/style.css`: lưới Flexbox, màu thẻ, badge, giá, nút đăng ký và giao diện đáp ứng.

## Bố cục

- `.plans`: ba thẻ cùng hàng bằng `display: flex`.
- `.plan`: thẻ 240px, căn giữa và có bóng đổ.
- `.plan.hot`: thẻ Pro nổi bật bằng viền `#4f46e5` và `transform: translateY(-10px)`.
- Khi màn hình nhỏ, ba thẻ chuyển thành bố cục dọc.

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc Live Server.
