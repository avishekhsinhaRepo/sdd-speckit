import type { Restaurant, MenuItem } from '../types/restaurant';
import { restaurants } from '../data/mockRestaurants';

export function getAllRestaurants(): Restaurant[] {
  return restaurants;
}

export function getRestaurantById(id: string): Restaurant | undefined {
  return restaurants.find(r => r.id === id);
}

export function getMenuItems(restaurantId: string): MenuItem[] {
  const restaurant = getRestaurantById(restaurantId);
  return restaurant ? restaurant.menuItems : [];
}
