import type { Cart } from '../types/cart';

export function renderCartIndicator(cart: Cart): void {
  const badge = document.getElementById('cart-count-badge');
  if (!badge) return;

  if (cart.itemCount === 0) {
    badge.textContent = '0';
    badge.style.display = 'none';
  } else {
    badge.textContent = cart.itemCount.toString();
    badge.style.display = 'inline';
  }
}
