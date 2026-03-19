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
