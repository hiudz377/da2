// =======================
// LẤY & LƯU GIỎ HÀNG
// =======================
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// =======================
// CẬP NHẬT SỐ TRÊN ICON GIỎ
// =======================
function updateCartCount() {
  let cart = getCart();
  let total = cart.reduce((sum, item) => sum + item.quantity, 0);
  let el = document.getElementById("cart-count");
  if (el) el.innerText = total;
}

// =======================
// RENDER GIỎ HÀNG (CHỈ DÙNG CHO cart.html)
// =======================
function renderCart() {
  const tbody = document.getElementById("cart-items");
  const grandTotal = document.getElementById("grand-total");
  if (!tbody || !grandTotal) return;

  let cart = getCart();
  tbody.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let itemTotal = item.price * item.quantity;
    total += itemTotal;

    tbody.innerHTML += `
      <tr>
        <td><img src="${item.image}" width="80"></td>
        <td>${item.name}</td>
        <td>${item.price.toLocaleString()} đ</td>
        <td>
          <button onclick="changeQty(${index}, -1)">-</button>
          ${item.quantity}
          <button onclick="changeQty(${index}, 1)">+</button>
        </td>
        <td>${itemTotal.toLocaleString()} đ</td>
        <td>
          <button onclick="removeItem(${index})">🗑️</button>
        </td>
      </tr>
    `;
  });

  grandTotal.innerText = total.toLocaleString();
  updateCartCount();
}

// =======================
// ĐỔI SỐ LƯỢNG
// =======================
function changeQty(index, amount) {
  let cart = getCart();
  cart[index].quantity += amount;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  saveCart(cart);
  renderCart();
}

// =======================
// XÓA SẢN PHẨM
// =======================
function removeItem(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

// =======================
// THÊM VÀO GIỎ (TRANG SẢN PHẨM)
// =======================
document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();

  const addBtn = document.querySelector(".add-to-cart");

  // ✅ Chỉ gắn sự kiện nếu nút tồn tại
  if (addBtn) {
    addBtn.addEventListener("click", function () {
      let cart = getCart();

      const id = this.dataset.id;
      const name = this.dataset.name;
      const price = parseInt(this.dataset.price);
      const image = this.dataset.image;
      const quantity = parseInt(document.getElementById("quantity").value);

      let product = cart.find(item => item.id == id);

      if (product) {
        product.quantity += quantity;
      } else {
        cart.push({ id, name, price, image, quantity });
      }

      saveCart(cart);
      window.location.href = "cart.html";
    });
  }

  // ✅ LUÔN render nếu đang ở trang giỏ hàng
  if (document.getElementById("cart-items")) {
    renderCart();
  }
});
