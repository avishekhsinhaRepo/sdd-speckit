import { describe, it, expect } from 'vitest';
import { getAllRestaurants, getRestaurantById, getMenuItems } from '../../src/services/restaurantService';

describe('getAllRestaurants', () => {
  it('returns array of restaurants', () => {
    const result = getAllRestaurants();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it('returns at least 3 restaurants', () => {
    const result = getAllRestaurants();
    expect(result.length).toBeGreaterThanOrEqual(3);
  });

  it('never returns null', () => {
    const result = getAllRestaurants();
    expect(result).not.toBeNull();
    expect(result).toBeDefined();
  });

  it('each restaurant has required fields', () => {
    const result = getAllRestaurants();
    result.forEach(restaurant => {
      expect(restaurant).toHaveProperty('id');
      expect(restaurant).toHaveProperty('name');
      expect(restaurant).toHaveProperty('cuisine');
      expect(restaurant).toHaveProperty('menuItems');
      expect(restaurant.id).toBeTruthy();
      expect(restaurant.name).toBeTruthy();
      expect(restaurant.cuisine).toBeTruthy();
      expect(Array.isArray(restaurant.menuItems)).toBe(true);
    });
  });
});

describe('getRestaurantById', () => {
  it('returns restaurant for valid ID', () => {
    const result = getRestaurantById('rest-001');
    expect(result).toBeDefined();
    expect(result?.id).toBe('rest-001');
    expect(result?.name).toBe('Bella Italia');
  });

  it('returns undefined for invalid ID', () => {
    const result = getRestaurantById('invalid-id');
    expect(result).toBeUndefined();
  });

  it('returns restaurant with all properties', () => {
    const result = getRestaurantById('rest-001');
    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('name');
    expect(result).toHaveProperty('cuisine');
    expect(result).toHaveProperty('menuItems');
  });
});

describe('getMenuItems', () => {
  it('returns menu items for valid restaurant', () => {
    const result = getMenuItems('rest-001');
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it('returns empty array for invalid restaurant', () => {
    const result = getMenuItems('invalid-id');
    expect(result).toEqual([]);
    expect(Array.isArray(result)).toBe(true);
  });

  it('each menu item has required fields', () => {
    const result = getMenuItems('rest-001');
    result.forEach(item => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('restaurantId');
      expect(item).toHaveProperty('name');
      expect(item).toHaveProperty('description');
      expect(item).toHaveProperty('price');
      expect(item.id).toBeTruthy();
      expect(item.restaurantId).toBe('rest-001');
      expect(item.name).toBeTruthy();
      expect(item.description).toBeTruthy();
      expect(typeof item.price).toBe('number');
      expect(item.price).toBeGreaterThanOrEqual(0);
    });
  });
});
