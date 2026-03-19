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
    menuItems: [mockMenuItem],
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
    expect(cart.items[0].itemName).toBe('Test Pizza');
    expect(cart.items[0].restaurantName).toBe('Test Restaurant');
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

  it('addItemToCart handles multiple different items', () => {
    const item2: MenuItem = {
      id: 'item-002',
      restaurantId: 'rest-001',
      name: 'Test Pasta',
      description: 'Delicious pasta',
      price: 14.99,
    };

    addItemToCart(mockMenuItem, mockRestaurant);
    addItemToCart(item2, mockRestaurant);
    const cart = getCart();
    
    expect(cart.items).toHaveLength(2);
    expect(cart.total).toBeCloseTo(27.98, 2);
    expect(cart.itemCount).toBe(2);
  });

  it('updateCartItemQuantity updates quantity correctly', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    const cartItemId = getCart().items[0].id;
    
    updateCartItemQuantity(cartItemId, 5);
    const cart = getCart();
    
    expect(cart.items[0].quantity).toBe(5);
    expect(cart.items[0].subtotal).toBeCloseTo(64.95, 2);
    expect(cart.total).toBeCloseTo(64.95, 2);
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
    addItemToCart(mockMenuItem, mockRestaurant);
    const item2: MenuItem = {
      id: 'item-002',
      restaurantId: 'rest-001',
      name: 'Test Salad',
      description: 'Fresh salad',
      price: 7.99,
    };
    addItemToCart(item2, mockRestaurant);
    
    const cart = getCart();
    const total = calculateCartTotal(cart);
    expect(total).toBeCloseTo(20.98, 2);
  });

  it('calculateItemCount sums quantities correctly', () => {
    addItemToCart(mockMenuItem, mockRestaurant);
    addItemToCart(mockMenuItem, mockRestaurant);
    addItemToCart(mockMenuItem, mockRestaurant);
    
    const cart = getCart();
    const count = calculateItemCount(cart);
    expect(count).toBe(3);
  });
});
