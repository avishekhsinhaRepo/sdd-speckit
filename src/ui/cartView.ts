import type { Cart, CartItem } from '../types/cart';
import { formatCurrency } from '../utils/formatters';
import { renderEmptyState } from './components';

export function renderCartView(cart: Cart): string {
  if (cart.items.length === 0) {
    return renderEmptyCartState();
  }

  const itemsHtml = cart.items.map(item => renderCartItem(item)).join('');

  return `
    <div class="container mt-4">
      <h2>Your Cart</h2>
      <div class="list-group mt-3">
        ${itemsHtml}
      </div>
      <div class="card mt-4">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center">
            <h4>Total:</h4>
            <h4>${formatCurrency(cart.total)}</h4>
          </div>
          <div class="text-muted">
            ${cart.itemCount} item${cart.itemCount !== 1 ? 's' : ''} in cart
          </div>
        </div>
      </div>
      <div class="mt-3">
        <button id="continue-shopping-btn" class="btn btn-secondary">
          Continue Shopping
        </button>
      </div>
    </div>
  `;
}

export function renderCartItem(cartItem: CartItem): string {
  return `
    <div class="list-group-item" data-cart-item-id="${cartItem.id}">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h6 class="mb-1">${cartItem.restaurantName} - ${cartItem.itemName}</h6>
          <small class="text-muted">${formatCurrency(cartItem.price)} each</small>
        </div>
        <div class="d-flex align-items-center gap-3">
          <div class="btn-group" role="group">
            <button class="btn btn-sm btn-outline-secondary" data-action="decrement">-</button>
            <span class="btn btn-sm btn-outline-secondary disabled">${cartItem.quantity}</span>
            <button class="btn btn-sm btn-outline-secondary" data-action="increment">+</button>
          </div>
          <strong style="min-width: 80px; text-align: right;">${formatCurrency(cartItem.subtotal)}</strong>
          <button class="btn btn-sm btn-danger" data-action="remove">Remove</button>
        </div>
      </div>
    </div>
  `;
}

export function renderEmptyCartState(): string {
  return `
    <div class="container mt-4">
      <div class="text-center py-5">
        ${renderEmptyState('Your cart is empty')}
        <p class="mt-2">Add some delicious items to get started!</p>
        <button id="continue-shopping-btn" class="btn btn-primary mt-3">
          Continue Shopping
        </button>
      </div>
    </div>
  `;
}
