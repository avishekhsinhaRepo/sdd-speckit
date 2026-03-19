import { describe, it, expect } from 'vitest';
import { restaurants } from '../../src/data/mockRestaurants';
import { Restaurant, MenuItem } from '../../src/types/restaurant';

describe('Mock Data Validation', () => {
  it('has at least 3 restaurants', () => {
    expect(restaurants.length).toBeGreaterThanOrEqual(3);
  });

  it('all restaurants have valid structure', () => {
    restaurants.forEach((restaurant: Restaurant) => {
      // Required fields
      expect(restaurant.id).toBeTruthy();
      expect(typeof restaurant.id).toBe('string');
      
      expect(restaurant.name).toBeTruthy();
      expect(typeof restaurant.name).toBe('string');
      
      expect(restaurant.cuisine).toBeTruthy();
      expect(typeof restaurant.cuisine).toBe('string');
      
      expect(Array.isArray(restaurant.menuItems)).toBe(true);
      
      // Optional fields
      if (restaurant.rating !== undefined) {
        expect(typeof restaurant.rating).toBe('number');
        expect(restaurant.rating).toBeGreaterThanOrEqual(0);
        expect(restaurant.rating).toBeLessThanOrEqual(5);
      }
      
      if (restaurant.deliveryTime !== undefined) {
        expect(typeof restaurant.deliveryTime).toBe('string');
        expect(restaurant.deliveryTime).toBeTruthy();
      }
    });
  });

  it('each restaurant has menu items', () => {
    restaurants.forEach(restaurant => {
      expect(restaurant.menuItems.length).toBeGreaterThan(0);
      expect(restaurant.menuItems.length).toBeGreaterThanOrEqual(5);
    });
  });

  it('all menu items have valid structure', () => {
    restaurants.forEach(restaurant => {
      restaurant.menuItems.forEach((item: MenuItem) => {
        expect(item.id).toBeTruthy();
        expect(typeof item.id).toBe('string');
        
        expect(item.restaurantId).toBe(restaurant.id);
        
        expect(item.name).toBeTruthy();
        expect(typeof item.name).toBe('string');
        
        expect(item.description).toBeTruthy();
        expect(typeof item.description).toBe('string');
        
        expect(typeof item.price).toBe('number');
        expect(item.price).toBeGreaterThanOrEqual(0);
      });
    });
  });

  it('all restaurant IDs are unique', () => {
    const ids = restaurants.map(r => r.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('all menu item IDs are unique', () => {
    const allMenuItemIds: string[] = [];
    restaurants.forEach(restaurant => {
      restaurant.menuItems.forEach(item => {
        allMenuItemIds.push(item.id);
      });
    });
    const uniqueIds = new Set(allMenuItemIds);
    expect(uniqueIds.size).toBe(allMenuItemIds.length);
  });
});
