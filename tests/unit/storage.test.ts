import { describe, it, expect, beforeEach } from 'vitest';
import { saveCart, loadCart, clearCartStorage } from '../../src/utils/storage';
import type { Cart } from '../../src/types/cart';

describe('storage utilities', () => {
  beforeEach(() => {
    clearCartStorage();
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
