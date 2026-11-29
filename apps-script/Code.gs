/**
 * KIỀU THƯ SHOP - Nhận đơn hàng từ website và gửi thông báo qua Gmail.
 * Dán toàn bộ mã này vào Google Apps Script, sau đó triển khai dưới dạng Web App.
 */
const ORDER_NOTIFICATION_EMAIL = "thushopdochoinguoilon18@gmail.com";

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    const buyerName = clean_(p.buyerName, 120);
    const buyerPhone = clean_(p.buyerPhone, 30);
    const buyerAddress = clean_(p.buyerAddress, 500);
    const product = clean_(p.product, 300);
    const maskName = p.maskName ? "Có" : "Không";
    const deliveryNote = clean_(p.deliveryNote, 500);

    if (!buyerName || !buyerPhone || !buyerAddress || !product) {
      return response_(false, "Thiếu thông tin bắt buộc. Vui lòng kiểm tra lại biểu mẫu.");
    }
    if (!/^[0-9]{10,11}$/.test(buyerPhone)) {
      return response_(false, "Số điện thoại không hợp lệ. Vui lòng nhập 10–11 chữ số.");
    }

    const submittedAt = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      "dd/MM/yyyy HH:mm:ss"
    );

    const subject = "ĐƠN HÀNG MỚI - KIỀU THƯ SHOP";
    const body = [
      "SHOP VỪA NHẬN ĐƯỢC MỘT ĐƠN HÀNG MỚI",
      "",
      "Họ tên / biệt danh: " + buyerName,
      "Số điện thoại: " + buyerPhone,
      "Địa chỉ giao hàng: " + buyerAddress,
      "Sản phẩm: " + product,
      "Che tên sản phẩm trên hóa đơn: " + maskName,
      "Ghi chú giao hàng: " + (deliveryNote || "(Không có)"),
      "",
      "Thời gian đặt hàng: " + submittedAt,
      "",
      "Vui lòng liên hệ khách để xác nhận đơn."
    ].join("\n");

    MailApp.sendEmail({
      to: ORDER_NOTIFICATION_EMAIL,
      subject: subject,
      body: body,
      name: "Kiều Thư Shop - Đơn hàng website"
    });

    return response_(true, "Đơn hàng đã được gửi đến shop.");
  } catch (error) {
    console.error(error);
    return response_(false, "Hệ thống chưa gửi được đơn hàng. Vui lòng gọi shop để được hỗ trợ.");
  }
}

function clean_(value, maxLength) {
  return String(value || "").replace(/[\\u0000-\\u001F\\u007F]/g, " ").trim().slice(0, maxLength);
}

function response_(success, message) {
  const payload = JSON.stringify({
    type: "KIEUTHU_ORDER_RESULT",
    success: success,
    message: message
  });
  const safePayload = payload.replace(/</g, "\\u003c");
  const html = "<!doctype html><html><head><meta charset='utf-8'></head><body>" +
    "<script>window.top.postMessage(" + safePayload + ", '*');</script>" +
    "</body></html>";
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
