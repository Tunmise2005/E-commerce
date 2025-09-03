const products = [
  { id: 1, name: "Sneakers", price: 50, img: "https://www.cartrollers.com/wp-content/uploads/2024/12/UNIQUE-DESIGNERS-RUNNING-SNEAKERS.jpeg" },
  { id: 2, name: "Headphones", price: 30, img: "https://headphones.com/cdn/shop/files/Focal_Bathys_MG_LIFE_1_1024x1024_62f52e37-3082-4168-9511-dd1199df279e.jpg?v=1743647803&width=1500" },
  { id: 3, name: "Smart Watch", price: 80, img: "https://rukminim2.flixcart.com/image/704/844/xif0q/smartwatch/k/r/8/49-smart-watch-t-800-orange-android-ios-satyam-traders-yes-original-imagvht9cwnpwsgw.jpeg?q=90&crop=false" },
  { id: 4, name: "Backpack", price: 40, img: "https://m.media-amazon.com/images/I/71CNbs4-ukL._AC_SL1447_.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render products if on shop page
if (document.getElementById("product-list")) {
  const productList = document.getElementById("product-list");
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product.name + " added to cart!");
}

// Render cart if on cart page
if (document.getElementById("cart-items")) {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
      total += item.price;
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price}`;
      cartItems.appendChild(li);
    });
    cartTotal.textContent = total;
  }

  renderCart();
} 
