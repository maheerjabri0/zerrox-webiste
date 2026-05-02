// Product details page logic
// This script fetches the product by ID from ma.json and renders it, with add to cart functionality

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

fetch("./ma.json")
  .then((response) => response.json())
  .then((products) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      document.querySelector("main").innerHTML = "<h2>Product not found</h2>";
      return;
    }
    document.getElementById("product-img").src = product.img;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-desc").textContent = product.discription;
    document.getElementById("product-categary").textContent = product.categary;
    document.getElementById("product-price").textContent =
      `Price: Rs. ${product.price}`;
    document.getElementById("product-stock").textContent = product.stock;

    let quantity = 1;
    const quantityElem = document.getElementById("product-quantity");
    document.getElementById("increment").onclick = () => {
      if (quantity < product.stock) quantity++;
      quantityElem.textContent = quantity;
    };
    document.getElementById("decrement").onclick = () => {
      if (quantity > 1) quantity--;
      quantityElem.textContent = quantity;
    };
    document.getElementById("addtocartbtn").onclick = () => {
      let cart = JSON.parse(localStorage.getItem("cartproductLS")) || [];
      // Check if product already in cart
      const idx = cart.findIndex((item) => item.id === product.id);
      if (idx > -1) {
        cart[idx].quantity += quantity;
      } else {
        cart.push({ id: product.id, quantity, price: product.price });
      }
      localStorage.setItem("cartproductLS", JSON.stringify(cart));
      alert("Added to cart!");
    };
  });
