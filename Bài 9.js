let products = ["Laptop", "Chuột", "Bàn phím", "Màn hình", "Tai nghe"];
let quantities = [50, 120, 80, 30, 15];
let prices = [15000000, 200000, 500000, 3000000, 800000];
let loop = true;
function showHighStock() {
  let highStock = products.filter((_, i) => quantities[i] > 50);
  alert("Sản phẩm tồn kho cao (>50):\n" + (highStock.join(", ") || "Không có"));
}
function checkLowStock() {
  let hasOutOfStock = quantities.some((q) => q === 0);
  let allSafe = quantities.every((q) => q > 10);
  alert(
    `Kiểm tra:
- Có sản phẩm hết hàng: ${hasOutOfStock ? "Có" : "Không"}
- Tất cả sản phẩm > 10 cái: ${allSafe ? "Đúng" : "Sai"}`,
  );
}
function calculateTotalValue() {
  let total = quantities.reduce((sum, q, i) => sum + q * prices[i], 0);
  alert(`Tổng giá trị kho: ${total.toLocaleString()} VND`);
}
function applyDiscount() {
  prices = prices.map((price) => price * 0.9);
  alert("Đã triển khai chiến dịch: Giảm giá 10% cho toàn bộ sản phẩm!");
}
function searchProduct() {
  let keyword = prompt("Nhập tên sản phẩm cần tìm:");
  if (!keyword) return;
  keyword = keyword.toLowerCase();
  let found = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].toLowerCase().includes(keyword)) {
      found.push(
        `${products[i]} - SL: ${quantities[i]} - Giá: ${prices[i].toLocaleString()} VND`,
      );
    }
  }
  alert(
    found.length ? "Kết quả:\n" + found.join("\n") : "Không tìm thấy sản phẩm.",
  );
}
function showReport() {
  let statusReport = names.map(
    (name, i) =>
      `${name} - Trạng thái: ${stocks[i] > 0 ? "Còn hàng" : "Hết hàng"}`,
  );
}
while (loop) {
  let choice = prompt(`--- QUẢN LÝ KHO HÀNG ---
1. Sản phẩm tồn kho cao (>50)
2. Kiểm tra tình trạng kho
3. Tổng giá trị kho
4. Nhập thêm hàng
5. Tìm kiếm sản phẩm
6. Báo cáo kho
7. Thoát
Nhập lựa chọn (1-7):`);
  if (choice === null) break;
  switch (Number(choice)) {
    case 1:
      showHighStock();
      break;
    case 2:
      checkLowStock();
      break;
    case 3:
      calculateTotalValue();
      break;
    case 4:
      applyDiscount();
      break;
    case 5:
      searchProduct();
      break;
    case 6:
      showReport();
      break;
    case 7:
      loop = false;
      alert("Hẹn gặp lại!");
      break;
    default:
      alert("Lựa chọn không hợp lệ!");
  }
}