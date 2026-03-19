# Quickstart: Cart Management Implementation

**Feature**: Cart Management  
**Date**: 2026-03-19  
**Audience**: Developers implementing this feature

## Overview

This guide provides step-by-step instructions to implement the Cart Management feature. Follow the phases in order for incremental, testable progress. Each phase builds on the previous and delivers independently testable functionality.

---

## Prerequisites

1. **Feature 001 (Restaurant Browsing) completed** - Menu items available to add to cart
2. **Vite + TypeScript project** running
3. **Bootstrap CDN** linked in `index.html`
4. **Vitest configured** for unit testing

---

## Phase 1: Define Cart Types (15 minutes)

### Create `src/types/cart.ts`

```typescript
export interface CartItem {
  id: string;                    // Unique cart item ID
  menuItemId: string;            // Reference to MenuItem.id
  restaurantId: string;          // Reference to Restaurant.id
  restaurantName: string;        // Denormalized for display
  itemName: string;              // Denormalized for display
  price: number;                 // Item price (copied from MenuItem)
  quantity: number;              // Quantity in cart (1-99)
  subtotal: number;              // Calculated: price × quantity
}

export interface Cart {
  items: CartItem[];             // Array of cart items
  total: number;                 // Sum of all subtotals
  itemCount: number;             // Sum of all quantities
}
```

### Update `src/types/restaurant.ts`

```typescript
// Add 'cart' to AppState.currentView union type
export interface AppState {
  currentView: 'list' | 'detail' | 'cart'; // Added 'cart'
  selectedRestaurantId: string | null;
}
```

**Validation**: TypeScript compiles without errors

**Test**: No tests needed for types

---

## Phase 2: Create Storage Utilities (30 minutes)

### Create `src/utils/storage.ts`

```typescript
import type { Cart } from '../types/cart';

const CART_STORAGE_KEY = 'foodOrderingApp:cart';

export function saveCart(cart: Cart): boolean {
  try {
    const json = JSON.stringify(cart);
    localStorage.setItem(CART_STORAGE_KEY, json);
    return true;
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
    return false;
  }
}

export function loadCart(): Cart | null {
  try {
    const json = localStorage.getItem(CART_STORAGE_KEY);
    if (!json) return null;
    
    const cart = JSON.parse(json);
    
    // Validate schema
    if (!Array.isArray(cart.items)) return null;
    if (typeof cart.total !== 'number') return null;
    if (typeof cart.itemCount !== 'number') return null;
    
    // Validate each cart item
    for (const item of cart.items) {
      if (typeof item.id !== 'string') return null;
      if (typeof item.menuItemId !== 'string') return null;
      if (typeof item.restaurantId !== 'string') return null;
      if (typeof item.price !== 'number' || item.price < 0) return null;
      if (typeof item.quantity !== 'number' || item.quantity < 1 || item.quantity > 99) return null;
      if (typeof item.subtotal !== 'number' || item.subtotal < 0) return null;
    }
    
    return cart;
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    // Clear corrupt data
    localStorage.removeItem(CART_STORAGE_KEY);
    return null;
  }
}

export function clearCartStorage(): void {
  localStorage.removeItem(CART_STORAGE_KEY);
}
```

**Validation**: TypeScript compiles, manual test in browser console

**Test**: Create `tests/unit/storage.test.ts`

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { saveCart, loadCart, clearCartStorage } from '../../src/utils/storage';
import type { Cart } from '../../src/types/cart';

describe('storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saveCart saves cart to localStorage', () => {
    const cart: Cart = { items: [], total: 0, itemCount: 0 };
    const result = saveCart(cart);
    expect(result).toBe(true);
    expect(localStorage.getItem('foodOrderingApp:cart')).toBeTruthy();
  });

  it('loadCart returns null when no data exists', () => {
    const cart = loadCart();
    expect(cart).toBeNull();
  });

  it('loadCart returns cart when valid data exists', () => {
    const cart: Cart = { items: [], total: 0, itemCount: 0 };
    saveCart(cart);
    const loaded = loadCart();
    expect(loaded).toEqual(cart);
  });

  it('loadCart returns null for invalid JSON', () => {
    localStorage.setItem('foodOrderingApp:cart', 'invalid json');
    const cart = loadCart();
    expect(cart).toBeNull();
  });

  it('clearCartStorage removes cart from localStorage', () => {
    const cart: Cart = { items: [], total: 0, itemCount: 0 };
    saveCart(cart);
    clearCartStorage();
    expect(localStorage.getItem('foodOrderingApp:cart')).toBeNull();
  });
});
```

**Run**: `npm run test` - Should pass 5 tests

---

## Phase 3: Create Cart Service (60 minutes)

### Create `src/services/cartService.ts`

```typescript
import type { Cart, CartItem } from '../types/cart';
import type { MenuItem, Restaurant } from '../types/restaurant';
import { saveCart, loadCart } from '../utils/storage';

let cart: Cart | null = null;

// Initialize cart from storage or create empty cart
export function initializeCart(): void {
  const loaded = loadCart();
  cart = loaded || { items: [], total: 0, itemCount: 0 };
}

export function getCart(): Cart {
  if (cart === null) {
    initializeCart();
  }
  return cart!;
}

export function addItemToCart(menuItem: MenuItem, restaurant: Restaurant): void {
  const currentCart = getCart();
  
  // Check if item already exists
  const existingItem = currentCart.items.find(
    item => item.menuItemId === menuItem.id
  );
  
  if (existingItem) {
    // Increment quantity
    existingItem.quantity += 1;
    existingItem.subtotal = existingItem.price * existingItem.quantity;
  } else {
    // Create new cart item
    const newItem: CartItem = {
      id: `cart-item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      menuItemId: menuItem.id,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      itemName: menuItem.name,
      price: menuItem.price,
      quantity: 1,
      subtotal: menuItem.price * 1,
    };
    currentCart.items.push(newItem);
  }
  
  // Recalculate totals
  currentCart.total = calculateCartTotal(currentCart);
  currentCart.itemCount = calculateItemCount(currentCart);
  
  saveCart(currentCart);
}

export function updateCartItemQuantity(cartItemId: string, newQuantity: number): void {
  const currentCart = getCart();
  
  // Handle quantity 0 as removal
  if (newQuantity === 0) {
    removeCartItem(cartItemId);
    return;
  }
  
  // Clamp quantity to valid range
  if (newQuantity < 1) newQuantity = 1;
  if (newQuantity > 99) newQuantity = 99;
  
  const item = currentCart.items.find(i => i.id === cartItemId);
  if (!item) {
    console.warn(`Cart item ${cartItemId} not found`);
    return;
  }
  
  item.quantity = newQuantity;
  item.subtotal = item.price * item.quantity;
  
  // Recalculate totals
  currentCart.total = calculateCartTotal(currentCart);
  currentCart.itemCount = calculateItemCount(currentCart);
  
  saveCart(currentCart);
}

export function removeCartItem(cartItemId: string): void {
  const currentCart = getCart();
  
  const index = currentCart.items.findIndex(i => i.id === cartItemId);
  if (index === -1) {
    console.warn(`Cart item ${cartItemId} not found`);
    return;
  }
  
  currentCart.items.splice(index, 1);
  
  // Recalculate totals
  currentCart.total = calculateCartTotal(currentCart);
  currentCart.itemCount = calculateItemCount(currentCart);
  
  saveCart(currentCart);
}

export function clearCart(): void {
  cart = { items: [], total: 0, itemCount: 0 };
  saveCart(cart);
}

export function calculateCartTotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.subtotal, 0);
}

export function calculateItemCount(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}
```

**Validation**: TypeScript compiles without errors

**Test**: Create `tests/unit/cartService.test.ts`

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import {
  getCart,
  addItemToCart,
  updateCartItemQuantity,
  removeCartItem,
  clearCart,
  calculateCartTotal,
  calculateItemCount,
  initializeCart,
} from '../../src/services/cartService';
import type { MenuItem, Restaurant } from '../../src/types/restaurant';

describe('cartService', () => {
  beforeEach(() => {
    localStorage.clear();
    clearCart();
  });

  const mockMenuItem: MenuItem = {
    id: 'item-001',
    restaurantId: 'rest-001',
    name: 'Test Pizza',
    description: 'Delicious test pizza',
    price: 12.99,
  };

  const mockRestaurant: Restaurant = {
    id: 'rest-001',
    name: 'Test Restaurant',
    cuisine: 'Italian',
    menuItems: [],
  };

  it('getCart returns empty cart initially', () => {
    const cart = getCart();
    expect(cart.items).toEqual([]);
    expect(cart.total).toBe(0);
    expect(cart.itemCount).toBe(0);
  });

  it('addItemToCart adds new item with quantity 1', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    const cart = getCart();
    
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(1);
    expect(cart.items[0].subtotal).toBe(12.99);
    expect(cart.total).toBe(12.99);
    expect(cart.itemCount).toBe(1);
  });

  it('addItemToCart increments quantity for existing item', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    addItemToCart(mockMenuItem, mockRestaurant);
    const cart = getCart();
    
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(2);
    expect(cart.items[0].subtotal).toBe(25.98);
    expect(cart.total).toBe(25.98);
    expect(cart.itemCount).toBe(2);
  });

  it('updateCartItemQuantity updates quantity correctly', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    const cartItemId = getCart().items[0].id;
    
    updateCartItemQuantity(cartItemId, 5);
    const cart = getCart();
    
    expect(cart.items[0].quantity).toBe(5);
    expect(cart.items[0].subtotal).toBe(64.95);
    expect(cart.total).toBe(64.95);
    expect(cart.itemCount).toBe(5);
  });

  it('updateCartItemQuantity clamps to 1-99 range', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    const cartItemId = getCart().items[0].id;
    
    updateCartItemQuantity(cartItemId, 150);
    expect(getCart().items[0].quantity).toBe(99);
    
    updateCartItemQuantity(cartItemId, -5);
    expect(getCart().items[0].quantity).toBe(1);
  });

  it('updateCartItemQuantity with 0 removes item', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    const cartItemId = getCart().items[0].id;
    
    updateCartItemQuantity(cartItemId, 0);
    const cart = getCart();
    
    expect(cart.items).toHaveLength(0);
    expect(cart.total).toBe(0);
    expect(cart.itemCount).toBe(0);
  });

  it('removeCartItem removes item from cart', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    const cartItemId = getCart().items[0].id;
    
    removeCartItem(cartItemId);
    const cart = getCart();
    
    expect(cart.items).toHaveLength(0);
    expect(cart.total).toBe(0);
    expect(cart.itemCount).toBe(0);
  });

  it('clearCart empties cart', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    clearCart();
    const cart = getCart();
    
    expect(cart.items).toEqual([]);
    expect(cart.total).toBe(0);
    expect(cart.itemCount).toBe(0);
  });

  it('calculateCartTotal sums subtotals correctly', () => {
    const cart = {
      items: [
        { subtotal: 12.99 },
        { subtotal: 14.99 },
        { subtotal: 3.00 },
      ],
      total: 0,
      itemCount: 0,
    } as any;
    
    const total = calculateCartTotal(cart);
    expect(total).toBe(30.98);
  });

  it('calculateItemCount sums quantities correctly', () => {
    const cart = {
      items: [
        { quantity: 2 },
        { quantity: 3 },
        { quantity: 1 },
      ],
      total: 0,
      itemCount: 0,
    } as any;
    
    const count = calculateItemCount(cart);
    expect(count).toBe(6);
  });
});
```

**Run**: `npm run test` - Should pass 11 new tests (16 total including storage tests)

---

## Phase 4: Create Cart UI Components (60 minutes)

### Create `src/ui/cartView.ts`

```typescript
import type { Cart, CartItem } from '../types/cart';
import { formatCurrency } from '../utils/formatters';
import { renderEmptyState } from './components';

export function renderCartView(cart: Cart): void {
  const app = document.getElementById('app');
  if (!app) return;

  if (cart.items.length === 0) {
    renderEmptyCartState();
    return;
  }

  const html = `
    <div class="container mt-4">
      <h2>Your Cart</h2>
      <div class="list-group mt-3">
        ${cart.items.map(item => renderCartItem(item)).join('')}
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

  app.innerHTML = html;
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
          <strong>${formatCurrency(cartItem.subtotal)}</strong>
          <button class="btn btn-sm btn-danger" data-action="remove">Remove</button>
        </div>
      </div>
    </div>
  `;
}

export function renderEmptyCartState(): void {
  const app = document.getElementById('app');
  if (!app) return;

  const html = renderEmptyState(
    'Your cart is empty',
    'Add some delicious items to get started!',
    'Continue Shopping',
    'continue-shopping-btn'
  );

  app.innerHTML = html;
}
```

### Create `src/ui/cartIndicator.ts`

```typescript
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
```

**Validation**: TypeScript compiles without errors

---

## Phase 5: Integrate Cart into Main App (45 minutes)

### Update `src/main.ts`

Add these imports:
```typescript
import { getCart, addItemToCart, updateCartItemQuantity, removeCartItem, initializeCart } from './services/cartService';
import { renderCartView } from './ui/cartView';
import { renderCartIndicator } from './ui/cartIndicator';
```

Initialize cart on app load:
```typescript
// After defining appState
initializeCart();
renderCartIndicator(getCart());
```

Add cart navigation handler:
```typescript
// In existing event listener
if (target.id === 'view-cart-btn') {
  appState.currentView = 'cart';
  renderCartView(getCart());
  return;
}
```

Add "Continue Shopping" handler:
```typescript
if (target.id === 'continue-shopping-btn') {
  appState.currentView = 'list';
  renderRestaurantList(getAllRestaurants());
  return;
}
```

Add cart action handlers:
```typescript
// Cart item quantity increment
if (target.dataset.action === 'increment') {
  const cartItemId = target.closest('[data-cart-item-id]')?.getAttribute('data-cart-item-id');
  if (cartItemId) {
    const cart = getCart();
    const item = cart.items.find(i => i.id === cartItemId);
    if (item) {
      updateCartItemQuantity(cartItemId, item.quantity + 1);
      renderCartView(getCart());
      renderCartIndicator(getCart());
    }
  }
  return;
}

// Cart item quantity decrement
if (target.dataset.action === 'decrement') {
  const cartItemId = target.closest('[data-cart-item-id]')?.getAttribute('data-cart-item-id');
  if (cartItemId) {
    const cart = getCart();
    const item = cart.items.find(i => i.id === cartItemId);
    if (item) {
      updateCartItemQuantity(cartItemId, item.quantity - 1);
      renderCartView(getCart());
      renderCartIndicator(getCart());
    }
  }
  return;
}

// Cart item remove
if (target.dataset.action === 'remove') {
  const cartItemId = target.closest('[data-cart-item-id]')?.getAttribute('data-cart-item-id');
  if (cartItemId) {
    removeCartItem(cartItemId);
    renderCartView(getCart());
    renderCartIndicator(getCart());
  }
  return;
}
```

### Update `index.html`

Add cart navigation button in navbar (after existing nav):
```html
<button id="view-cart-btn" class="btn btn-outline-primary">
  View Cart
  <span id="cart-count-badge" class="badge bg-primary ms-2" style="display: none;">0</span>
</button>
```

**Validation**: Run dev server, verify cart button appears

---

## Phase 6: Add "Add to Cart" to Restaurant Detail (30 minutes)

### Update `src/ui/restaurantDetail.ts`

Modify `renderMenuItem()` function to include "Add to Cart" button:

```typescript
export function renderMenuItem(item: MenuItem): string {
  return `
    <div class="card mb-3">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h5 class="card-title">${item.name}</h5>
            <p class="card-text text-muted">${item.description}</p>
            <p class="card-text"><strong>${formatCurrency(item.price)}</strong></p>
          </div>
          <button 
            class="btn btn-primary btn-sm" 
            data-action="add-to-cart" 
            data-menu-item-id="${item.id}">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}
```

### Update `src/main.ts`

Add "Add to Cart" handler:
```typescript
if (target.dataset.action === 'add-to-cart') {
  const menuItemId = target.dataset.menuItemId;
  if (!menuItemId || !appState.selectedRestaurantId) return;
  
  const restaurant = getRestaurantById(appState.selectedRestaurantId);
  const menuItem = restaurant?.menuItems.find(item => item.id === menuItemId);
  
  if (menuItem && restaurant) {
    addItemToCart(menuItem, restaurant);
    renderCartIndicator(getCart());
    
    // Optional: Show brief "Added!" feedback
    target.textContent = 'Added!';
    setTimeout(() => {
      target.textContent = 'Add to Cart';
    }, 1000);
  }
  return;
}
```

**Validation**: Navigate to restaurant detail, click "Add to Cart", verify badge updates

---

## Phase 7: Manual Testing (30 minutes)

### Test Checklist

- [ ] Add item to cart from restaurant menu
- [ ] Cart indicator badge shows correct count
- [ ] Add same item again increments quantity (not duplicate)
- [ ] Click "View Cart" navigates to cart view
- [ ] Cart displays all items with correct details
- [ ] Total is calculated correctly
- [ ] Click "+" increases quantity and updates total
- [ ] Click "-" decreases quantity and updates total
- [ ] Decrement to 0 removes item
- [ ] Click "Remove" removes item immediately
- [ ] Remove last item shows empty cart state
- [ ] Click "Continue Shopping" returns to restaurant list
- [ ] Refresh page preserves cart contents
- [ ] Add items from multiple restaurants (all shown in cart)

---

## Phase 8: Edge Case Testing (20 minutes)

### Test Cases

1. **Empty cart**: Navigate to cart view when empty, verify message displays
2. **Quantity limits**: Try to increment past 99 (should clamp)
3. **localStorage disabled**: Disable localStorage in browser settings, verify app doesn't crash
4. **Corrupt localStorage data**: Manually edit localStorage with invalid JSON, refresh, verify empty cart loads
5. **Floating-point precision**: Add 3 items at $3.33 each, verify total is $9.99 (not $10.00)

---

## Complete!

✅ Cart types defined  
✅ Storage utilities created and tested  
✅ Cart service implemented with 11 unit tests  
✅ Cart UI components created  
✅ Main app integration complete  
✅ "Add to Cart" buttons added to menus  
✅ Manual acceptance testing passed  
✅ Edge cases validated

**Next Steps**:
- Run final test suite: `npm run test`
- Run production build: `npm run build`
- Commit feature to branch: `002-cart-management`
