import { getRestaurantById, getMenuItems } from '../services/restaurantService';
import { renderMenuItem, renderEmptyState } from './components';
import { formatRating, formatDeliveryTime } from '../utils/formatters';

export function renderRestaurantDetail(restaurantId: string): string {
  const restaurant = getRestaurantById(restaurantId);
  
  if (!restaurant) {
    return `
      <div class="container mt-4">
        <button id="back-btn" class="btn btn-secondary mb-3">← Back to Restaurants</button>
        ${renderEmptyState('Restaurant not found')}
      </div>
    `;
  }
  
  const menuItems = getMenuItems(restaurantId);
  const menuContent = menuItems.length === 0
    ? renderEmptyState('No menu items available')
    : `<div class="row">${menuItems.map(item => renderMenuItem(item)).join('')}</div>`;
  
  return `
    <div class="container mt-4">
      <button id="back-btn" class="btn btn-secondary mb-3">← Back to Restaurants</button>
      <h1 class="mb-2">${restaurant.name}</h1>
      <p class="text-muted mb-4">
        ${restaurant.cuisine} • Rating: ${formatRating(restaurant.rating)} • 
        Delivery: ${formatDeliveryTime(restaurant.deliveryTime)}
      </p>
      <h2 class="mt-4 mb-3">Menu</h2>
      ${menuContent}
    </div>
  `;
}
