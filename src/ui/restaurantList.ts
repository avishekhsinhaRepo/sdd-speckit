import { getAllRestaurants } from '../services/restaurantService';
import { renderRestaurantCard, renderEmptyState } from './components';

export function renderRestaurantList(): string {
  const restaurants = getAllRestaurants();
  
  if (restaurants.length === 0) {
    return `
      <div class="container mt-4">
        <h1 class="mb-4">Restaurants</h1>
        ${renderEmptyState('No restaurants available')}
      </div>
    `;
  }
  
  const cards = restaurants.map(r => renderRestaurantCard(r)).join('');
  
  return `
    <div class="container mt-4">
      <h1 class="mb-4">Restaurants</h1>
      <div class="row">
        ${cards}
      </div>
    </div>
  `;
}
