# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chính `#b3121b` cho nút chính, brand và gạch chân tab đang chọn | Mở tab `Phòng họp`, kiểm tra màu nút, tên `"Đặt phòng họp"` và gạch chân tab | Chưa đạt (`#2563eb`) | Đạt (`#b3121b`) | `rooms-a.png` nút xanh dương `#2563eb`; `rooms-b.png` nút & gạch chân đỏ `#b3121b` (`--primary: #b3121b` trong `src/styles.css`). |
| 2 | Thanh điều hướng 3 mục `"Đặt phòng"`, `"Phòng họp"`, `"Lịch của tôi"` | Quan sát header trên cùng của web | Đạt | Đạt | Cả `rooms-a.png` và `rooms-b.png` đều có đủ 3 tab. |
| 3 | Trình bày danh sách bằng thẻ (card), không dùng `<table>` | Mở `Phòng họp` và `Lịch của tôi`, quan sát bố cục | Chưa đạt (dùng `<table>`) | Đạt (lưới thẻ `.card-grid`) | `rooms-a.png`, `my-bookings-a.png` dùng bảng; `rooms-b.png`, `my-bookings-b.png` dùng lưới 3 thẻ. |
| 4 | Định dạng ngày hiển thị `DD/MM/YYYY`, dữ liệu vẫn giữ `YYYY-MM-DD` | Xem ngày trên `Phòng họp` và `Lịch của tôi` | Chưa đạt (`2026-12-14`) | Đạt (`14/12/2026`) | `my-bookings-a.png` hiện `2026-12-14`; `rooms-b.png` hiện `Ngày: 14/12/2026`, `my-bookings-b.png` hiện `14/12/2026`, `15/12/2026`, `16/12/2026`. |
| 5 | Màn "Phòng họp" hiện sức chứa, giờ đã đặt/còn trống, bấm `"Đặt phòng này"` chọn sẵn phòng | Bấm `"Đặt phòng này"` ở `Phòng Trúc` | Chưa đạt (chỉ hiện ID/tên/sức chứa, không chọn sẵn phòng) | Đạt | Ở `app-b`, bấm `"Đặt phòng này"` trên `Phòng Trúc` mở màn `"Đặt phòng"` với `"Phòng Trúc"` được chọn sẵn. |
| 6 | Không thêm, sửa, xóa phòng | Kiểm tra giao diện `Phòng họp` và API | Đạt | Đạt | Cả hai bản chỉ đọc `GET /api/rooms`, không có nút thêm/sửa/xóa phòng. |
| 7 | Hủy lịch ghi `cancelled_at` (không `DELETE`), hiện nhãn `"Đã hủy"` và `"Đã đặt"` | Hủy một lịch, tải lại trang `Lịch của tôi` | Chưa đạt (`DELETE` xóa mất dòng) | Đạt (`PATCH /cancel` giữ dòng, hiện `"Đã hủy"`) | `app-a/server/index.js` chạy `DELETE FROM bookings`; `my-bookings-b.png` sau reload vẫn hiện thẻ `"Họp thử nghiệm"` với nhãn `"Đã hủy"`. |
| 8 | Xác nhận trước khi hủy trực tiếp trên thẻ (không dùng `window.confirm()`) | Bấm nút `"Hủy lịch"` | Chưa đạt (`window.confirm()`) | Đạt (inline confirm) | `app-a/src/MyBookings.jsx` gọi `window.confirm()`; `app-b` hiện `"Xác nhận hủy lịch này?"` ngay trên thẻ. |
| 9 | Toàn bộ thông báo, nhãn, nút bằng tiếng Việt | Kiểm tra văn bản hiển thị và trạng thái rỗng | Chưa đạt (có `"No bookings yet."`, `"Not found"`) | Đạt (100% tiếng Việt) | `app-a` có `"No bookings yet."` và `"Not found"`; `app-b` toàn bộ bằng tiếng Việt. |
| 10 | Người dùng thử cố định `Nam`, không đăng nhập, không dữ liệu giả từ mockup | Kiểm tra `Lịch của tôi` và `BookingForm` | Đạt | Đạt | Cả hai bản đều lọc `owner=Nam`, không có màn đăng nhập hay dữ liệu mockup thừa. |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước (`Đặt phòng`) có còn dùng được không:** Có ở cả hai bản; ở `app-b` còn nhận thêm `initialRoomId` khi đi từ `"Đặt phòng này"` và đặt được lịch mới (`"Đã đặt phòng"`).
- **Agent thêm gì không được yêu cầu:** Ở `app-a` thêm cột `ID` trong bảng phòng và thông báo tiếng Anh (`No bookings yet.`); ở `app-b` không có thành phần ngoài phạm vi.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** Lượt A **4 / 10**, Lượt B **10 / 10**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, trình bày bằng thẻ thay vì bảng, hiển thị ngày `DD/MM/YYYY`, hủy mềm bằng `cancelled_at` và xác nhận inline không dùng `window.confirm()`.
- **Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác, và đã xử lý ra sao:** Khi có `AGENTS.md` kèm ảnh `docs/design/rooms.png` và `my-bookings.png`, lượt B đạt 10/10 ngay sau khi kiểm chứng trực tiếp trên web (`rooms-b.png`, `my-bookings-b.png`).
