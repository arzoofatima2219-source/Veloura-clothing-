function getCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  return cart.map((item) => ({
    ...item,
    img: normalizeImagePath(item.img)
  }));
}

function normalizeImagePath(img) {
  if (!img || img.startsWith("http") || img.startsWith("assets/")) return img;
  return `assets/images/${img}`;
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(name, price, img) {
  const cart = getCart();
  const existing = cart.find((item) => item.name === name && item.img === img);

  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ name, price, img, quantity: 1 });
  }

  saveCart(cart);
  alert(`${name} added to bag.`);
}

function updateCartItem(index, quantity) {
  const cart = getCart();
  const nextQuantity = Math.max(1, Number(quantity) || 1);

  if (cart[index]) {
    cart[index].quantity = nextQuantity;
    saveCart(cart);
  }
}

function removeCartItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCartCount();
}

function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  if (!count) return;

  const totalItems = getCart().reduce((total, item) => total + (item.quantity || 1), 0);
  count.innerText = totalItems;
}

function toggleWishlist(button) {
  const article = button.closest("article");
  const name = article?.querySelector("h3")?.textContent?.trim() || "This item";
  const img = article?.querySelector("img")?.getAttribute("src") || "";
  const wishlist = getWishlist();
  const existingIndex = wishlist.findIndex((item) => item.name === name && item.img === img);
  const icon = button.querySelector(".material-symbols-outlined");

  if (existingIndex >= 0) {
    wishlist.splice(existingIndex, 1);
    button.classList.remove("bg-black", "text-white");
    button.classList.add("bg-white/90");
    if (icon) icon.style.fontVariationSettings = "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24";
    alert(`${name} removed from wishlist.`);
  } else {
    wishlist.push({ name, img });
    button.classList.remove("bg-white/90");
    button.classList.add("bg-black", "text-white");
    if (icon) icon.style.fontVariationSettings = "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24";
    alert(`${name} added to wishlist.`);
  }

  saveWishlist(wishlist);
}

function setupWishlistButtons() {
  const wishlist = getWishlist();

  document.querySelectorAll('button[aria-label="Add to wishlist"]').forEach((button) => {
    const article = button.closest("article");
    const name = article?.querySelector("h3")?.textContent?.trim();
    const img = article?.querySelector("img")?.getAttribute("src");
    const icon = button.querySelector(".material-symbols-outlined");
    const isSaved = wishlist.some((item) => item.name === name && item.img === img);

    if (isSaved) {
      button.classList.remove("bg-white/90");
      button.classList.add("bg-black", "text-white");
      if (icon) icon.style.fontVariationSettings = "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24";
    }

    button.addEventListener("click", () => toggleWishlist(button));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  setupWishlistButtons();
});
