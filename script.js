// import { showproductscontainer } from "./homeproductscards";
const productcontainer = document.querySelector(".productcontainer");
const shoptemplate = document.querySelector("#shop-template");

fetch("./ma.json")
  .then((response) => response.json())
  .then((products) => {
    console.log(products);
    if (!products) {
      return;
    }
    products.forEach((product) => {
      const clone = document.importNode(shoptemplate.content, true);
      clone.querySelector("#cardvalue").setAttribute("id", `card${product.id}`);
      clone.querySelector(".product-img").src = product.img;
      clone.querySelector(".product-name").textContent = product.name;
      clone.querySelector(".product-desc").textContent = product.discription;
      clone.querySelector(".product-price").textContent = product.price;
      clone.querySelector(".product-stock").textContent = product.stock;
      clone.querySelector(".product-categary").textContent = product.categary;
      clone.querySelector(".product-link").href =
        `product.html?id=${product.id}`;

      clone
        .querySelector(".stockelement")
        .addEventListener("click", (event) => {
          homequantitytoggle(event, product.id, product.stock);
        });
      clone
        .querySelector(".addtocartbtn")
        .addEventListener("click", (event) => {
          addtocart(event, product.id, product.stock);
        });

      productcontainer.appendChild(clone);
    });

    const homequantitytoggle = (event, id, stock) => {
      const currcardelement = document.querySelector(`#card${id}`);
      const productquantity =
        currcardelement.querySelector(".product-quantity");
      console.log(productquantity);
      let quantity =
        parseInt(productquantity.getAttribute("data-quantity")) || 1;
      if (event.target.className === "increment") {
        {
          if (quantity < stock) quantity += 1;
          productquantity.textContent = quantity;
        }
      } else if (event.target.className === "decrement") {
        if (quantity > 1) {
          quantity -= 1;
        }
      }
      productquantity.setAttribute("data-quantity", quantity);
      productquantity.innerHTML = quantity;
      return quantity;
    };
    addtocart = (event, id, stock) => {
      let localstoragecart = getcartLS();
      const currproductelement = document.querySelector(`#card${id}`);
      let quantity =
        currproductelement.querySelector(".product-quantity").innerText;
      let price = currproductelement.querySelector(".product-price").innerText;

      price = price * quantity;
      localstoragecart.push(id, quantity, price);
      quantity = Number(quantity);
      console.log(quantity);
      console.log(price);
      localStorage.setItem("cartproductLS", JSON.stringify(localstoragecart));
    };
    const getcartLS = () => {
      let cartsproduct = localStorage.getItem("cartproductLS");
      if (!cartsproduct) {
        return [];
      } else {
        cartsproduct = JSON.parse(cartsproduct);
        return cartsproduct;
      }
    };
  })
  .catch((error) => {
    console.error("Error loading JSON:", error);
  });

document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const sidebarMenu = document.getElementById("sidebar-menu");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const closeSidebar = document.getElementById("close-sidebar");

  if (!mobileMenuButton || !sidebarMenu || !sidebarOverlay || !closeSidebar) {
    console.error("One or more menu elements not found");
    return;
  }

  // Open sidebar
  mobileMenuButton.addEventListener("click", function () {
    sidebarMenu.classList.add("active");
    sidebarOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  // Close sidebar functions
  function closeSidebarMenu() {
    sidebarMenu.classList.remove("active");
    sidebarOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeSidebar.addEventListener("click", closeSidebarMenu);
  sidebarOverlay.addEventListener("click", closeSidebarMenu);

  // Initialize Swiper if it exists
  if (typeof Swiper !== "undefined") {
    const swiper = new Swiper(".swiper", {
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      scrollbar: {
        el: ".swiper-scrollbar",
      },
      autoplay: {
        delay: 5000,
      },
      loop: true,
    });
  }
});
