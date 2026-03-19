# Quickstart: Restaurant Browsing Implementation

**Feature**: Restaurant Browsing  
**Date**: 2026-03-19  
**Audience**: Developers implementing this feature

## Overview

This guide provides step-by-step instructions to implement the Restaurant Browsing feature from scratch. Follow the phases in order for incremental, testable progress.

---

## Prerequisites

1. **Project initialized** with Vite + TypeScript
2. **Bootstrap CDN** linked in `index.html`
3. **Vitest configured** for unit testing

---

## Phase 1: Define Types (15 minutes)

### Create `src/types/restaurant.ts`

```typescript
export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating?: number;
  deliveryTime?: string;
  menuItems: MenuItem[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
}

export interface AppState {
  currentView: 'list' | 'detail';
  selectedRestaurantId: string | null;
}
```

**Validation**: TypeScript compiles without errors

---

## Phase 2: Create Mock Data (20 minutes)

### Create `src/data/mockRestaurants.ts`

```typescript
import { Restaurant } from '../types/restaurant';

export const restaurants: Restaurant[] = [
  {
    id: 'rest-001',
    name: 'Bella Italia',
    cuisine: 'Italian',
    rating: 4.5,
    deliveryTime: '25-35 min',
    menuItems: [
      {
        id: 'item-001',
        restaurantId: 'rest-001',
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, basil, and tomato sauce',
        price: 12.99,
      },
      {
        id: 'item-002',
        restaurantId: 'rest-001',
        name: 'Spaghetti Carbonara',
        description: 'Creamy sauce with pancetta and parmesan',
        price: 14.99,
      },
      // Add 3-8 more items...
    ],
  },
  // Add 2 more restaurants with 5-10 items each...
];
```

**Validation**: 
- Import in another file successfully
- TypeScript types match interface

---

## Phase 3: Implement Utilities (15 minutes)

### Create `src/utils/formatters.ts`

```typescript
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatRating(rating: number | undefined): string {
  return rating !== undefined ? `${rating} ★` : 'No rating';
}

export function formatDeliveryTime(time: string | undefined): string {
  return time !== undefined ? time : 'Time varies';
}
```

**Validation**: Write unit tests in `tests/unit/formatters.test.ts`

```typescript
import { describe, it, expect } from 'vitest';
import { formatCurrency, formatRating, formatDeliveryTime } from '../../src/utils/formatters';

describe('formatCurrency', () => {
  it('formats price correctly', () => {
    expect(formatCurrency(12.99)).toBe('$12.99');
    expect(formatCurrency(100)).toBe('$100.00');
  });
});

describe('formatRating', () => {
  it('formats rating with star', () => {
    expect(formatRating(4.5)).toBe('4.5 ★');
  });
  
  it('handles missing rating', () => {
    expect(formatRating(undefined)).toBe('No rating');
  });
});

describe('formatDeliveryTime', () => {
  it('returns time when present', () => {
    expect(formatDeliveryTime('25-35 min')).toBe('25-35 min');
  });
  
  it('returns default when missing', () => {
    expect(formatDeliveryTime(undefined)).toBe('Time varies');
  });
});
```

**Run**: `npm run test` → All tests pass

---

## Phase 4: Implement Restaurant Service (20 minutes)

### Create `src/services/restaurantService.ts`

```typescript
import { Restaurant, MenuItem } from '../types/restaurant';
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
```

**Validation**: Write unit tests in `tests/unit/restaurantService.test.ts`

```typescript
import { describe, it, expect } from 'vitest';
import { getAllRestaurants, getRestaurantById, getMenuItems } from '../../src/services/restaurantService';

describe('getAllRestaurants', () => {
  it('returns array of restaurants', () => {
    const result = getAllRestaurants();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('getRestaurantById', () => {
  it('returns restaurant for valid ID', () => {
    const result = getRestaurantById('rest-001');
    expect(result).toBeDefined();
    expect(result?.name).toBe('Bella Italia');
  });
  
  it('returns undefined for invalid ID', () => {
    const result = getRestaurantById('invalid');
    expect(result).toBeUndefined();
  });
});

describe('getMenuItems', () => {
  it('returns menu items for valid restaurant', () => {
    const result = getMenuItems('rest-001');
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
  
  it('returns empty array for invalid restaurant', () => {
    const result = getMenuItems('invalid');
    expect(result).toEqual([]);
  });
});
```

**Run**: `npm run test` → All tests pass

---

## Phase 5: Implement UI Components (30 minutes)

### Create `src/ui/components.ts`

```typescript
import { Restaurant, MenuItem } from '../types/restaurant';
import { formatCurrency, formatRating, formatDeliveryTime } from '../utils/formatters';

export function renderEmptyState(message: string): string {
  return `
    <div class="alert alert-info" role="alert">
      ${message}
    </div>
  `;
}

export function renderRestaurantCard(restaurant: Restaurant): string {
  return `
    <div class="col-md-4 mb-3">
      <div class="card restaurant-card" data-restaurant-id="${restaurant.id}" style="cursor: pointer;">
        <div class="card-body">
          <h5 class="card-title">${restaurant.name}</h5>
          <p class="card-text">Cuisine: ${restaurant.cuisine}</p>
          <p class="card-text">Rating: ${formatRating(restaurant.rating)}</p>
          <p class="card-text">Delivery: ${formatDeliveryTime(restaurant.deliveryTime)}</p>
        </div>
      </div>
    </div>
  `;
}

export function renderMenuItem(item: MenuItem): string {
  return `
    <div class="col-md-6 mb-3">
      <div class="card menu-item-card">
        <div class="card-body">
          <h5 class="card-title">${item.name}</h5>
          <p class="card-text">${item.description}</p>
          <p class="card-text"><strong>${formatCurrency(item.price)}</strong></p>
        </div>
      </div>
    </div>
  `;
}
```

---

### Create `src/ui/restaurantList.ts`

```typescript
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
```

---

### Create `src/ui/restaurantDetail.ts`

```typescript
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
```

---

## Phase 6: Implement Main App Logic (20 minutes)

### Update `src/main.ts`

```typescript
import { AppState } from './types/restaurant';
import { renderRestaurantList } from './ui/restaurantList';
import { renderRestaurantDetail } from './ui/restaurantDetail';

// App state
let appState: AppState = {
  currentView: 'list',
  selectedRestaurantId: null,
};

// Render function
function render() {
  const app = document.getElementById('app')!;
  
  if (appState.currentView === 'list') {
    app.innerHTML = renderRestaurantList();
  } else if (appState.currentView === 'detail' && appState.selectedRestaurantId) {
    app.innerHTML = renderRestaurantDetail(appState.selectedRestaurantId);
  }
  
  attachEventListeners();
}

// Event listeners
function attachEventListeners() {
  // Restaurant card clicks
  document.addEventListener('click', handleRestaurantClick);
  
  // Back button clicks
  document.addEventListener('click', handleBackClick);
}

function handleRestaurantClick(e: Event) {
  const card = (e.target as HTMLElement).closest('[data-restaurant-id]');
  if (card) {
    const restaurantId = card.getAttribute('data-restaurant-id')!;
    appState.currentView = 'detail';
    appState.selectedRestaurantId = restaurantId;
    render();
  }
}

function handleBackClick(e: Event) {
  if ((e.target as HTMLElement).id === 'back-btn') {
    appState.currentView = 'list';
    appState.selectedRestaurantId = null;
    render();
  }
}

// Initial render
render();
```

---

## Phase 7: Setup HTML (10 minutes)

### Update `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Food Ordering App</title>
  
  <!-- Bootstrap CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.ts"></script>
</body>
</html>
```

---

## Testing Checklist

Run through these manual tests:

### User Story 1: View Restaurant List
- [ ] Open app → See restaurant list
- [ ] All restaurant cards display name, cuisine, rating, delivery time
- [ ] At least 3 restaurants visible

### User Story 2: View Restaurant Menu
- [ ] Click any restaurant card → Navigate to detail view
- [ ] Restaurant name and info displayed
- [ ] Menu items show name, description, price
- [ ] Click "Back to Restaurants" → Return to list

### Edge Cases
- [ ] Empty state: Comment out mock data → See "No restaurants available"
- [ ] Empty menu: Remove menuItems from one restaurant → See "No menu items available"
- [ ] Invalid restaurant: Navigate with invalid ID → See error message

---

## Performance Validation

- [ ] Restaurant list loads in < 1 second
- [ ] Restaurant detail loads in < 1 second
- [ ] Navigation feels instant (no visible lag)

---

## Next Steps

After implementing Restaurant Browsing:

1. **Run all tests**: `npm run test` → Verify all pass
2. **Run dev server**: `npm run dev` → Manual testing
3. **Commit code**: Follow spec-driven commit messages
4. **Proceed to next feature**: Shopping Cart (separate spec)

---

## Troubleshooting

**Issue**: TypeScript errors on imports  
**Fix**: Check `tsconfig.json` has correct `moduleResolution` and `target`

**Issue**: Bootstrap styles not applying  
**Fix**: Verify Bootstrap CDN link in `index.html`

**Issue**: Click handlers not working  
**Fix**: Ensure event listeners attached after each render

**Issue**: Tests failing  
**Fix**: Check import paths, ensure Vitest configured correctly in `vite.config.ts`
