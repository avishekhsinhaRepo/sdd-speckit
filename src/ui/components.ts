import type { Restaurant, MenuItem } from '../types/restaurant';
import { formatCurrency, formatRating, formatDeliveryTime } from '../utils/formatters';

export function renderEmptyState(message: string): string {
  return `
    <div class="alert alert-info" role="alert">
      ${message}
    </div>
  `;
}

export function renderRestaurantCard(restaurant: Restaurant): string {
  // Use restaurant image or placeholder
  const imageUrl = restaurant.imageUrl || 'https://via.placeholder.com/800x400/e9ecef/495057?text=Restaurant+Image';
  
  return `
    <div class="col-md-6 col-lg-4 mb-3">
      <div class="card restaurant-card h-100" data-restaurant-id="${restaurant.id}" style="cursor: pointer;">
        <img src="${imageUrl}" class="card-img-top" alt="${restaurant.name}" style="height: 200px; object-fit: cover;">
        <div class="card-body">
          <h5 class="card-title">${restaurant.name}</h5>
          <p class="card-text"><strong>Cuisine:</strong> ${restaurant.cuisine}</p>
          <p class="card-text"><strong>Rating:</strong> ${formatRating(restaurant.rating)}</p>
          <p class="card-text"><strong>Delivery:</strong> ${formatDeliveryTime(restaurant.deliveryTime)}</p>
        </div>
      </div>
    </div>
  `;
}

export function renderMenuItem(item: MenuItem): string {
  return `
    <div class="col-md-6 mb-3">
      <div class="card menu-item-card h-100">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text">${item.description}</p>
              <p class="card-text"><strong>${formatCurrency(item.price)}</strong></p>
            </div>
            <button 
              class="btn btn-primary btn-sm" 
              data-action="add-to-cart" 
              data-menu-item-id="${item.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}
