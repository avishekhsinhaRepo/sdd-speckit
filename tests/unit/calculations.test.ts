import { describe, it, expect } from 'vitest';
import { calculateCartTotal, calculateItemCount } from '../../src/services/cartService';
import type { Cart } from '../../src/types/cart';

describe('cart calculations', () => {
  it('calculateCartTotal sums subtotals correctly', () => {
    const cart: Cart = {
      items: [
        { id: '1', menuItemId: 'm1', restaurantId: 'r1', restaurantName: 'R1', itemName: 'Item1', price: 12.99, quantity: 2, subtotal: 25.98 },
        { id: '2', menuItemId: 'm2', restaurantId: 'r2', restaurantName: 'R2', itemName: 'Item2', price: 14.99, quantity: 1, subtotal: 14.99 },
        { id: '3', menuItemId: 'm3', restaurantId: 'r3', restaurantName: 'R3', itemName: 'Item3', price: 3.00, quantity: 1, subtotal: 3.00 },
      ],
      total: 0,
      itemCount: 0,
    };
    
    const total = calculateCartTotal(cart);
    expect(total).toBe(43.97);
  });

  it('calculateCartTotal returns 0 for empty cart', () => {
    const cart: Cart = { items: [], total: 0, itemCount: 0 };
    const total = calculateCartTotal(cart);
    expect(total).toBe(0);
  });

  it('calculateItemCount sums quantities correctly', () => {
    const cart: Cart = {
      items: [
        { id: '1', menuItemId: 'm1', restaurantId: 'r1', restaurantName: 'R1', itemName: 'Item1', price: 12.99, quantity: 2, subtotal: 25.98 },
        { id: '2', menuItemId: 'm2', restaurantId: 'r2', restaurantName: 'R2', itemName: 'Item2', price: 14.99, quantity: 3, subtotal: 44.97 },
        { id: '3', menuItemId: 'm3', restaurantId: 'r3', restaurantName: 'R3', itemName: 'Item3', price: 3.00, quantity: 1, subtotal: 3.00 },
      ],
      total: 0,
      itemCount: 0,
    };
    
    const count = calculateItemCount(cart);
    expect(count).toBe(6);
  });

  it('calculateItemCount returns 0 for empty cart', () => {
    const cart: Cart = { items: [], total: 0, itemCount: 0 };
    const count = calculateItemCount(cart);
    expect(count).toBe(0);
  });

  it('handles floating-point precision correctly', () => {
    const cart: Cart = {
      items: [
        { id: '1', menuItemId: 'm1', restaurantId: 'r1', restaurantName: 'R1', itemName: 'Item1', price: 3.33, quantity: 3, subtotal: 9.99 },
      ],
      total: 0,
      itemCount: 0,
    };
    
    const total = calculateCartTotal(cart);
    expect(total).toBe(9.99);
  });
});
