# Data Model: Restaurant Browsing

**Date**: 2026-03-19  
**Feature**: Restaurant Browsing  
**Purpose**: Define TypeScript interfaces and data structures

## Core Entities

### Restaurant

Represents a food establishment that offers menu items for ordering.

**TypeScript Interface**:

```typescript
export interface Restaurant {
  id: string;                    // Unique identifier (e.g., "rest-001")
  name: string;                  // Restaurant name (required)
  cuisine: string;               // Cuisine type (e.g., "Italian", "Chinese")
  rating?: number;               // Rating 0-5 (optional)
  deliveryTime?: string;         // Estimated delivery (e.g., "25-35 min", optional)
  imageUrl?: string;             // External image URL (optional)
  menuItems: MenuItem[];         // Array of available menu items
}
```

**Field Specifications**:

| Field | Type | Required | Validation | Default/Empty Behavior |
|-------|------|----------|------------|----------------------|
| `id` | string | Yes | Non-empty string | N/A - always required |
| `name` | string | Yes | Non-empty string | N/A - always required |
| `cuisine` | string | Yes | Non-empty string | N/A - always required |
| `rating` | number | No | 0 ≤ rating ≤ 5 | Display "No rating" if undefined |
| `deliveryTime` | string | No | Non-empty string | Display "Time varies" if undefined |
| `imageUrl` | string | No | Valid URL string | Display placeholder image if undefined |
| `menuItems` | MenuItem[] | Yes | Non-null array (can be empty) | Show "No menu items available" if `length === 0` |

**Relationships**:
- Has many `MenuItem` (composition, owned by restaurant)

**State Transitions**: None - restaurants are read-only data

---

### MenuItem

Represents a dish or food item available for order from a restaurant.

**TypeScript Interface**:

```typescript
export interface MenuItem {
  id: string;                    // Unique identifier (e.g., "item-001")
  restaurantId: string;          // Parent restaurant ID (foreign key)
  name: string;                  // Item name (required)
  description: string;           // Item description (required)
  price: number;                 // Price in USD (required, e.g., 12.99)
}
```

**Field Specifications**:

| Field | Type | Required | Validation | Default/Empty Behavior |
|-------|------|----------|------------|----------------------|
| `id` | string | Yes | Non-empty string | N/A - always required |
| `restaurantId` | string | Yes | Must match parent restaurant | N/A - always required |
| `name` | string | Yes | Non-empty string | N/A - always required |
| `description` | string | Yes | Non-empty string (can be short) | N/A - always required |
| `price` | number | Yes | price ≥ 0 | N/A - always required |

**Relationships**:
- Belongs to one `Restaurant` (via `restaurantId`)

**State Transitions**: None - menu items are read-only data

---

## View State Models

### AppState

Manages current view and selected restaurant for navigation.

**TypeScript Interface**:

```typescript
export interface AppState {
  currentView: 'list' | 'detail';         // Current view mode
  selectedRestaurantId: string | null;    // ID of selected restaurant (null when on list view)
}
```

**State Transitions**:

```
Initial State:
  currentView: 'list'
  selectedRestaurantId: null

User clicks restaurant card:
  currentView: 'detail'
  selectedRestaurantId: <clicked restaurant id>

User clicks back/home:
  currentView: 'list'
  selectedRestaurantId: null
```

---

## Data Validation Rules

### Restaurant Validation

```typescript
function isValidRestaurant(restaurant: Restaurant): boolean {
  return (
    restaurant.id.length > 0 &&
    restaurant.name.length > 0 &&
    restaurant.cuisine.length > 0 &&
    (restaurant.rating === undefined || (restaurant.rating >= 0 && restaurant.rating <= 5)) &&
    Array.isArray(restaurant.menuItems)
  );
}
```

### MenuItem Validation

```typescript
function isValidMenuItem(item: MenuItem): boolean {
  return (
    item.id.length > 0 &&
    item.restaurantId.length > 0 &&
    item.name.length > 0 &&
    item.description.length > 0 &&
    item.price >= 0
  );
}
```

---

## Mock Data Structure Example

```typescript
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
      // ... more items
    ],
  },
  // ... more restaurants
];
```

---

## Data Flow

### Restaurant List View

```
Mock Data (mockRestaurants.ts)
  ↓
restaurantService.getAllRestaurants()
  ↓
UI Layer (restaurantList.ts)
  ↓
DOM (Bootstrap cards)
```

### Restaurant Detail View

```
User clicks restaurant card
  ↓
appState.selectedRestaurantId = <id>
  ↓
restaurantService.getRestaurantById(id)
  ↓
restaurantService.getMenuItems(restaurantId)
  ↓
UI Layer (restaurantDetail.ts)
  ↓
DOM (Restaurant header + menu items)
```

---

## Type Exports

All types should be exported from a single file for easy importing:

**File**: `src/types/restaurant.ts`

```typescript
export interface Restaurant { ... }
export interface MenuItem { ... }
export interface AppState { ... }
```

**Usage**:
```typescript
import { Restaurant, MenuItem, AppState } from './types/restaurant';
```

---

## Schema Notes

- **NoNull Handling**: Required fields use `string` and `number`, not `string | null`. Optional fields use `type | undefined` (TypeScript's `?` operator).
- **ID Format**: String IDs for simplicity (e.g., "rest-001", "item-001"). No numeric IDs or UUIDs needed for demo.
- **Currency**: Price stored as `number` (e.g., 12.99), formatted to `"$12.99"` only in UI layer via `formatCurrency()`.
- **Rating**: Optional `number` 0-5. UI should render as "4.5" or "4.5 ★" or "No rating" if undefined.
- **Menu Items**: Owned by restaurant (composition). No independent menu item access needed.

---

## Data Integrity

For this feature:
- **Read-only data**: No create, update, or delete operations
- **No persistence**: Changes not saved (future cart feature will add localStorage)
- **Immutable**: Mock data never modified at runtime
- **Type safety**: TypeScript interfaces prevent invalid data at compile time
