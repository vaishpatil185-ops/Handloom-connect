const cart = [];
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");
const toast = document.querySelector(".toast");
const weaverModal = document.querySelector(".weaver-modal");
const weaverForm = document.querySelector(".weaver-form");

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function openWeaverSignup() {
  closeCart();
  weaverModal.classList.add("open");
  weaverModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  window.setTimeout(() => weaverForm.querySelector("input").focus(), 250);
}

function closeWeaverSignup() {
  weaverModal.classList.remove("open");
  weaverModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartTotal.textContent = formatPrice(cart.reduce((sum, item) => sum + item.price, 0));

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for something beautiful.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div><strong>${item.name}</strong><br><small>${formatPrice(item.price)}</small></div>
      <button class="remove-item" data-index="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
}

document.querySelectorAll(".add-cart").forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    renderCart();
    openCart();
    showToast("Added to your bag");
  });
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.index), 1);
  renderCart();
});

document.querySelector(".cart-toggle").addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", () => {
  closeCart();
  closeWeaverSignup();
});
document.querySelectorAll(".weaver-signup-open").forEach((button) => {
  button.addEventListener("click", openWeaverSignup);
});
document.querySelector(".weaver-modal-close").addEventListener("click", closeWeaverSignup);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeWeaverSignup();
});

weaverForm.addEventListener("submit", (event) => {
  event.preventDefault();
  weaverForm.querySelector(".form-success").classList.add("show");
  weaverForm.querySelector("button[type='submit']").textContent = "Application received";
  weaverForm.reset();
});

document.querySelectorAll(".heart").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    button.textContent = button.classList.contains("active") ? "♥" : "♡";
  });
});

document.querySelectorAll(".product-filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".product-filters .active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "All" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;
    const matchingFilter = [...document.querySelectorAll(".product-filters button")]
      .find((button) => button.dataset.filter === category);
    if (matchingFilter) matchingFilter.click();
  });
});

const searchPanel = document.querySelector(".search-panel");
document.querySelector(".search-toggle").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.querySelector("input").focus();
});
document.querySelector(".search-close").addEventListener("click", () => searchPanel.classList.remove("open"));

document.querySelector(".menu-button").addEventListener("click", () => {
  document.querySelector(".nav").classList.toggle("open");
});

document.querySelector(".announcement button").addEventListener("click", (event) => {
  event.currentTarget.parentElement.remove();
});

document.querySelector(".newsletter form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Welcome to the Weave circle");
  event.currentTarget.reset();
});

document.querySelector(".checkout").addEventListener("click", () => {
  if (!cart.length) showToast("Your bag is empty");
  else showToast("Checkout is ready for your details");
});
