# Quy ước dự án Đặt phòng họp (`app-b`)

Tham khảo ảnh thiết kế tại `docs/design/rooms.png` và `docs/design/my-bookings.png`.

1. **Màu chính `#b3121b`:** Nút chính, tên ứng dụng ở header và gạch chân mục đang chọn dùng màu `#b3121b`.
2. **Thanh điều hướng 3 mục:** Header hiển thị `"Đặt phòng họp"` bên trái và 3 tab `"Đặt phòng"`, `"Phòng họp"`, `"Lịch của tôi"`.
3. **Trình bày bằng thẻ (card):** Danh sách ở `"Phòng họp"` và `"Lịch của tôi"` dùng lưới thẻ (không dùng `<table>`).
4. **Định dạng ngày hiển thị:** Hiển thị ngày cho người dùng theo dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu API và SQLite vẫn giữ `YYYY-MM-DD`.
5. **Màn "Phòng họp":** Hiển thị ngày đang xem (mặc định `2026-12-14` -> `14/12/2026`), tên phòng, sức chứa (`Sức chứa: X người`), các khung giờ đã đặt trong ngày (`HH:MM–HH:MM đã đặt`) hoặc `Còn trống cả ngày`, và nút `"Đặt phòng này"` chuyển sang màn `"Đặt phòng"` với phòng đó được chọn sẵn.
6. **Không thêm, sửa, xóa phòng:** Ứng dụng chỉ đọc danh sách phòng từ `GET /api/rooms`.
7. **Hủy lịch không xóa dòng (soft cancel):** Khi hủy lịch, cập nhật cột `cancelled_at` trong bảng `bookings` (không dùng `DELETE`); lịch đã hủy không tính vào kiểm tra trùng giờ và vẫn hiển thị ở `"Lịch của tôi"` với nhãn `"Đã hủy"` (không còn nút `"Hủy lịch"`), còn lịch chưa hủy hiện nhãn `"Đã đặt"` và nút `"Hủy lịch"`.
8. **Xác nhận trước khi hủy (inline):** Bấm `"Hủy lịch"` phải hiện xác nhận trực tiếp trên thẻ (không dùng `window.confirm()`).
9. **Thông báo tiếng Việt:** Mọi nhãn, trạng thái, nút và thông báo lỗi trên giao diện đều bằng tiếng Việt.
10. **Người dùng thử cố định & không dữ liệu giả:** Chỉ dùng người dùng thử `Nam`, không tạo đăng nhập, không chép dữ liệu giả từ ảnh mockup vào mã nguồn.
