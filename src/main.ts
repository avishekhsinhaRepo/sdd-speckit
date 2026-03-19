import type { AppState } from './types/restaurant';
import { renderRestaurantList } from './ui/restaurantList';
import { renderRestaurantDetail } from './ui/restaurantDetail';
import { renderCartView } from './ui/cartView';
import { getCart, addItemToCart, updateCartItemQuantity, removeCartItem, initializeCart } from './services/cartService';
import { getRestaurantById } from './services/restaurantService';
import { renderCartIndicator } from './ui/cartIndicator';

// App state
let appState: AppState = {
  currentView: 'list',
  selectedRestaurantId: null,
};

// Initialize cart on app start
initializeCart();
renderCartIndicator(getCart());

// Render function
function render() {
  const app = document.getElementById('app')!;
  
  if (appState.currentView === 'list') {
    app.innerHTML = renderRestaurantList();
  } else if (appState.currentView === 'detail' && appState.selectedRestaurantId) {
    app.innerHTML = renderRestaurantDetail(appState.selectedRestaurantId);
  } else if (appState.currentView === 'cart') {
    app.innerHTML = renderCartView(getCart());
  }
  
  attachEventListeners();
}

// Event listeners
function attachEventListeners() {
  // Remove old listeners to prevent duplicates
  document.removeEventListener('click', handleClick);
  document.addEventListener('click', handleClick);
}

function handleClick(e: Event) {
  const target = e.target as HTMLElement;
  
  // Handle restaurant card clicks
  const card = target.closest('[data-restaurant-id]');
  if (card) {
    const restaurantId = card.getAttribute('data-restaurant-id')!;
    appState.currentView = 'detail';
    appState.selectedRestaurantId = restaurantId;
    render();
    return;
  }
  
  // Handle back button clicks
  if (target.id === 'back-btn' || target.closest('#back-btn')) {
    appState.currentView = 'list';
    appState.selectedRestaurantId = null;
    render();
    return;
  }
  
  // Handle "Add to Cart" button clicks
  if (target.dataset.action === 'add-to-cart') {
    const menuItemId = target.dataset.menuItemId;
    if (!menuItemId || !appState.selectedRestaurantId) return;
    
    const restaurant = getRestaurantById(appState.selectedRestaurantId);
    const menuItem = restaurant?.menuItems.find(item => item.id === menuItemId);
    
    if (menuItem && restaurant) {
      addItemToCart(menuItem, restaurant);
      renderCartIndicator(getCart());
      
      // Optional: Show brief "Added!" feedback
      target.textContent = 'Added!';
      setTimeout(() => {
        target.textContent = 'Add to Cart';
      }, 1000);
    }
    return;
  }
  
  // Handle "View Cart" button clicks
  if (target.id === 'view-cart-btn' || target.closest('#view-cart-btn')) {
    appState.currentView = 'cart';
    render();
    return;
  }
  
  // Handle "Continue Shopping" button clicks
  if (target.id === 'continue-shopping-btn' || target.closest('#continue-shopping-btn')) {
    appState.currentView = 'list';
    appState.selectedRestaurantId = null;
    render();
    return;
  }
  
  // Handle cart item quantity increment
  if (target.dataset.action === 'increment') {
    const cartItemId = target.closest('[data-cart-item-id]')?.getAttribute('data-cart-item-id');
    if (cartItemId) {
      const cart = getCart();
      const item = cart.items.find(i => i.id === cartItemId);
      if (item) {
        updateCartItemQuantity(cartItemId, item.quantity + 1);
        renderCartIndicator(getCart());
        appState.currentView = 'cart'; // Stay on cart view
        render();
      }
    }
    return;
  }
  
  // Handle cart item quantity decrement
  if (target.dataset.action === 'decrement') {
    const cartItemId = target.closest('[data-cart-item-id]')?.getAttribute('data-cart-item-id');
    if (cartItemId) {
      const cart = getCart();
      const item = cart.items.find(i => i.id === cartItemId);
      if (item) {
        updateCartItemQuantity(cartItemId, item.quantity - 1);
        renderCartIndicator(getCart());
        appState.currentView = 'cart'; // Stay on cart view
        render();
      }
    }
    return;
  }
  
  // Handle cart item remove
  if (target.dataset.action === 'remove') {
    const cartItemId = target.closest('[data-cart-item-id]')?.getAttribute('data-cart-item-id');
    if (cartItemId) {
      removeCartItem(cartItemId);
      renderCartIndicator(getCart());
      appState.currentView = 'cart'; // Stay on cart view
      render();
    }
    return;
  }
}

// Initial render
render();
