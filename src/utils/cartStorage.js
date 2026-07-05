const CART_KEY = "keyverse-cart";

export function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product) {
  const cart = getCart();

  const alreadyInCart = cart.some((item) => item.id === product.id);

  if (alreadyInCart) {
    return false;
  }

  const updatedCart = [...cart, product];
  saveCart(updatedCart);
  window.dispatchEvent(new Event("cartUpdated"));
  return true;
}

export function removeFromCart(productId) {
  const updatedCart = getCart().filter((item) => item.id !== productId);
  saveCart(updatedCart);
  window.dispatchEvent(new Event("cartUpdated"));
  return updatedCart;
}

export function clearCart() {
  saveCart([]);
  window.dispatchEvent(new Event("cartUpdated"));
}
