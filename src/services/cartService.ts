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

export function calculateCartTotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.subtotal, 0);
}

export function calculateItemCount(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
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
