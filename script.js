// PRODUCT PRICES
// These are demo prices. Confirm actual prices with the owner.

let cart = [];

const products = {
  Pizza: 1200,
  Burger: 650,
  Fries: 350,
  Pasta: 750
};


// ADD ITEM TO CART

function addToCart(item) {

  if (!products[item]) {
    alert("This item is not available.");
    return;
  }

  const existing = cart.find(product => product.name === item);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: item,
      price: products[item],
      quantity: 1
    });
  }

  updateCart();

  alert(item + " added to cart!");
}


// UPDATE CART

function updateCart() {

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  document.getElementById("cart-count").textContent = count;

  const items = document.getElementById("cart-items");

  if (cart.length === 0) {
    items.innerHTML = "Your cart is empty.";
    return;
  }

  let total = 0;

  items.innerHTML = cart.map((item, index) => {

    const subtotal = item.price * item.quantity;

    total += subtotal;

    return `
      <div style="padding:12px 0; border-bottom:1px solid #ddd;">

        <strong>${item.name}</strong>

        <p>Rs. ${item.price} × ${item.quantity}</p>

        <button onclick="changeQty(${index}, -1)">−</button>

        ${item.quantity}

        <button onclick="changeQty(${index}, 1)">+</button>

        <button onclick="removeItem(${index})">Remove</button>

        <p>Subtotal: Rs. ${subtotal.toLocaleString("en-PK")}</p>

      </div>
    `;

  }).join("");

  items.innerHTML += `
    <h3 style="margin-top:20px;">
      Total: Rs. ${total.toLocaleString("en-PK")}
    </h3>
  `;
}


// CHANGE QUANTITY

function changeQty(index, amount) {

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}


// REMOVE ITEM

function removeItem(index) {

  cart.splice(index, 1);

  updateCart();
}


// OPEN AND CLOSE CART

function toggleCart() {

  const panel = document.getElementById("cart-panel");

  panel.style.display =
    panel.style.display === "block" ? "none" : "block";

  updateCart();
}


// WHATSAPP CHECKOUT

function checkout() {

  if (cart.length === 0) {
    alert("Please add items to your cart!");
    return;
  }

  // Replace with the restaurant's verified WhatsApp number.
  const phone = "92XXXXXXXXXX";

  if (phone.includes("X")) {
    alert("WhatsApp number needs to be added first.");
    return;
  }

  const order = cart.map(item =>
    `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}`
  ).join("\n");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const message =
    "Assalam-o-Alaikum! I want to place an order:\n\n" +
    order +
    "\n\nTotal: Rs. " + total;

  const whatsappURL =
    "https://wa.me/" + phone +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
}


// CATEGORY FILTER

function filterMenu(category, button) {

  const cards = document.querySelectorAll(".food-card");

  cards.forEach(card => {

    if (
      category === "all" ||
      card.classList.contains(category)
    ) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }

  });

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
}


// INITIAL CART DISPLAY

updateCart();
