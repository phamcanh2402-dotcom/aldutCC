# Kết nối email nhận đơn hàng - Kiều Thư Shop

## Những gì đã được chuẩn bị
- Website giữ nguyên giao diện hiện tại.
- Biểu mẫu gửi các trường tên/biệt danh, số điện thoại, địa chỉ, sản phẩm, lựa chọn che tên và ghi chú.
- Khi máy chủ gửi email thành công, website mới hiển thị thông báo đã tiếp nhận đơn.
- Mã Google Apps Script nằm tại `apps-script/Code.gs`.

## Việc chủ shop cần làm một lần để cấp quyền Gmail
1. Đăng nhập đúng tài khoản Google nhận đơn: **thushopdochoinguoilon18@gmail.com**.
2. Mở https://script.google.com/ và chọn **Dự án mới**.
3. Xóa nội dung mẫu trong tệp `Code.gs`, sau đó mở tệp `apps-script/Code.gs` trong repository này, sao chép toàn bộ mã và dán vào Apps Script.
4. Nhấn **Lưu**.
5. Chọn **Triển khai** → **Lần triển khai mới**.
6. Bấm biểu tượng bánh răng ở mục loại triển khai và chọn **Ứng dụng web**.
7. Chọn:
   - **Thực thi với tư cách:** Tôi (tài khoản chủ shop)
   - **Ai có quyền truy cập:** Bất kỳ ai
8. Nhấn **Triển khai**. Google sẽ yêu cầu cấp quyền gửi email; chọn tài khoản chủ shop và chấp thuận quyền cần thiết.
9. Sao chép URL Ứng dụng web kết thúc bằng `/exec`.
10. Mở `code.html` trong repository, tìm dòng `const ORDER_EMAIL_WEB_APP_URL = ...`, thay phần `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` bằng URL vừa sao chép (giữ nguyên dấu ngoặc kép), rồi lưu.

## Kiểm tra trước khi quảng bá
- Mở website, gửi thử một đơn bằng số điện thoại của chính shop.
- Kiểm tra hộp thư đến và thư rác của **thushopdochoinguoilon18@gmail.com**.
- Chỉ khi email thử nghiệm đến thành công mới coi biểu mẫu hoạt động hoàn chỉnh.

**Lưu ý:** Không đưa mật khẩu Gmail, mã OTP hoặc mã bí mật vào HTML/GitHub. Apps Script gửi email dưới quyền tài khoản đã triển khai. URL Web App là địa chỉ endpoint công khai nên cần giữ nguyên kiểm tra dữ liệu ở phía máy chủ.
