# UI Contracts: Restaurant Browsing

**Purpose**: Define the public API contracts for UI rendering modules

## Restaurant List UI Contract

**Module**: `src/ui/restaurantList.ts`

**Purpose**: Render the restaurant list view

### Public Functions

#### `renderRestaurantList()`

Generate HTML for the restaurant list view.

**Signature**:
```typescript
export function renderRestaurantList(): string
```

**Parameters**: None (retrieves data internally via `restaurantService`)

**Returns**: HTML string containing restaurant list view

**Generated HTML Structure**:
```html
<div class="container">
  <h1>Restaurants</h1>
  <div class="row">
    <!-- Restaurant cards (Bootstrap .col-md-4) -->
  </div>
</div>
```

**Behavior**:
- Calls `getAllRestaurants()` internally
- Renders each restaurant as Bootstrap card
- Shows empty state if no restaurants available
- Includes data attributes for click handling: `data-restaurant-id="rest-001"`

**Example Output**:
```html
<div class="container mt-4">
  <h1 class="mb-4">Restaurants</h1>
  <div class="row">
    <div class="col-md-4">
      <div class="card restaurant-card" data-restaurant-id="rest-001">
        <div class="card-body">
          <h5 class="card-title">Bella Italia</h5>
          <p class="card-text">Cuisine: Italian</p>
          <p class="card-text">Rating: 4.5 ★</p>
          <p class="card-text">Delivery: 25-35 min</p>
        </div>
      </div>
    </div>
    <!-- More cards... -->
  </div>
</div>
```

---

## Restaurant Detail UI Contract

**Module**: `src/ui/restaurantDetail.ts`

**Purpose**: Render the restaurant detail/menu view

### Public Functions

#### `renderRestaurantDetail(restaurantId: string)`

Generate HTML for the restaurant detail view showing menu items.

**Signature**:
```typescript
export function renderRestaurantDetail(restaurantId: string): string
```

**Parameters**:
- `restaurantId` (string, required): ID of restaurant to display

**Returns**: HTML string containing restaurant detail view

**Generated HTML Structure**:
```html
<div class="container">
  <button id="back-btn">← Back to Restaurants</button>
  <h1>Restaurant Name</h1>
  <div class="menu-items">
    <!-- Menu item cards -->
  </div>
</div>
```

**Behavior**:
- Calls `getRestaurantById()` and `getMenuItems()` internally
- Shows error message if restaurant not found
- Shows empty menu state if no menu items
- Includes back button with id `back-btn` for navigation
- Each menu item rendered as Bootstrap card

**Example Output (Valid Restaurant)**:
```html
<div class="container mt-4">
  <button id="back-btn" class="btn btn-secondary mb-3">← Back to Restaurants</button>
  <h1 class="mb-4">Bella Italia</h1>
  <p class="text-muted">Italian • Rating: 4.5 ★ • Delivery: 25-35 min</p>
  
  <h2 class="mt-4">Menu</h2>
  <div class="row">
    <div class="col-md-6">
      <div class="card menu-item-card mb-3">
        <div class="card-body">
          <h5 class="card-title">Margherita Pizza</h5>
          <p class="card-text">Fresh mozzarella, basil, and tomato sauce</p>
          <p class="card-text"><strong>$12.99</strong></p>
        </div>
      </div>
    </div>
    <!-- More menu items... -->
  </div>
</div>
```

**Example Output (Restaurant Not Found)**:
```html
<div class="container mt-4">
  <button id="back-btn" class="btn btn-secondary mb-3">← Back to Restaurants</button>
  <div class="alert alert-danger">
    Restaurant not found. Please return to the restaurant list.
  </div>
</div>
```

---

## Shared Components Contract

**Module**: `src/ui/components.ts`

**Purpose**: Provide reusable UI components

### Public Functions

#### `renderEmptyState(message: string)`

Generate HTML for empty state display.

**Signature**:
```typescript
export function renderEmptyState(message: string): string
```

**Parameters**:
- `message` (string, required): Message to display

**Returns**: HTML string for Bootstrap alert component

**Example Output**:
```html
<div class="alert alert-info" role="alert">
  No restaurants available
</div>
```

---

#### `renderRestaurantCard(restaurant: Restaurant)`

Generate HTML for a single restaurant card.

**Signature**:
```typescript
export function renderRestaurantCard(restaurant: Restaurant): string
```

**Parameters**:
- `restaurant` (Restaurant, required): Restaurant data object

**Returns**: HTML string for Bootstrap card component

**Behavior**:
- Handles optional fields (rating, deliveryTime) with defaults
- Includes `data-restaurant-id` attribute for click handling
- Formats rating with star symbol if present

**Example Output**:
```html
<div class="card restaurant-card" data-restaurant-id="rest-001">
  <div class="card-body">
    <h5 class="card-title">Bella Italia</h5>
    <p class="card-text">Cuisine: Italian</p>
    <p class="card-text">Rating: 4.5 ★</p>
    <p class="card-text">Delivery: 25-35 min</p>
  </div>
</div>
```

---

#### `renderMenuItem(item: MenuItem)`

Generate HTML for a single menu item card.

**Signature**:
```typescript
export function renderMenuItem(item: MenuItem): string
```

**Parameters**:
- `item` (MenuItem, required): Menu item data object

**Returns**: HTML string for Bootstrap card component

**Behavior**:
- Formats price using `formatCurrency()` utility

**Example Output**:
```html
<div class="card menu-item-card">
  <div class="card-body">
    <h5 class="card-title">Margherita Pizza</h5>
    <p class="card-text">Fresh mozzarella, basil, and tomato sauce</p>
    <p class="card-text"><strong>$12.99</strong></p>
  </div>
</div>
```

---

## Contract Guarantees

1. **Pure Functions**: All rendering functions are pure (no side effects, no DOM manipulation)
2. **String Returns**: Functions return HTML strings, not DOM elements
3. **Bootstrap Compliance**: Generated HTML uses Bootstrap classes correctly
4. **Accessibility**: Generated HTML includes semantic elements and ARIA attributes where appropriate
5. **Data Attributes**: Clickable elements include `data-*` attributes for event handler attachment
6. **No Inline Handlers**: No `onclick` attributes; event delegation used instead

---

## Event Handling Contract

UI modules generate HTML only. Event handling is centralized in `main.ts`:

### Expected Event Handlers

**Restaurant Card Click**:
```typescript
document.addEventListener('click', (e) => {
  const card = (e.target as HTMLElement).closest('[data-restaurant-id]');
  if (card) {
    const restaurantId = card.getAttribute('data-restaurant-id')!;
    // Navigate to detail view
  }
});
```

**Back Button Click**:
```typescript
document.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).id === 'back-btn') {
    // Navigate back to list view
  }
});
```

---

## Testing Contract

Tests must verify:
- ✅ `renderRestaurantList()` returns valid HTML string
- ✅ Empty state shown when no restaurants
- ✅ Restaurant cards include `data-restaurant-id` attributes
- ✅ `renderRestaurantDetail()` handles invalid restaurant ID
- ✅ `renderRestaurantDetail()` shows empty menu state correctly
- ✅ Back button always present in detail view
- ✅ Component functions render expected HTML structure
- ✅ Formatters applied correctly (currency, rating)
