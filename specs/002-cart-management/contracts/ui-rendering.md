# UI Rendering Contracts: Cart Management

**Purpose**: Define the public API contracts for cart-related UI rendering modules

## Cart View Contract

**Module**: `src/ui/cartView.ts`

**Purpose**: Render the cart view showing all cart items, totals, and actions

### Public Functions

#### `renderCartView(cart: Cart)`

Render the complete cart view.

**Signature**:
```typescript
export function renderCartView(cart: Cart): void
```

**Parameters**:
- `cart` (Cart, required): Current cart state to render

**Returns**: void (modifies DOM)

**Behavior**:
- If `cart.items.length === 0`: Call `renderEmptyCartState()` and return
- If cart has items:
  - Render cart items list: Call `renderCartItem()` for each item
  - Render cart summary section with total
  - Render action buttons: "Continue Shopping", "Clear Cart" (optional)
  - Attach event listeners to +/- and Remove buttons
- Use Bootstrap classes for layout (`.container`, `.row`, `.col-*`, `.card`)

**DOM Target**: Replaces content of `#app` element

**Event Listeners**:
- Click on "+" button: Call `cartService.updateCartItemQuantity(id, quantity + 1)`
- Click on "-" button: Call `cartService.updateCartItemQuantity(id, quantity - 1)`
- Click on "Remove" button: Call `cartService.removeCartItem(id)`
- Click on "Continue Shopping": Navigate to restaurant list view

**Example**:
```typescript
const cart = getCart();
renderCartView(cart);
// DOM updated with cart items and controls
```

---

#### `renderCartItem(cartItem: CartItem)`

Render a single cart item row.

**Signature**:
```typescript
export function renderCartItem(cartItem: CartItem): string
```

**Parameters**:
- `cartItem` (CartItem, required): Cart item to render

**Returns**: HTML string for cart item row

**Behavior**:
- Display: `restaurantName`, `itemName`, `price`, `quantity`, `subtotal`
- Include quantity controls: `-` button, quantity display, `+` button
- Include "Remove" button
- Format price and subtotal using `formatCurrency()`
- Use data attributes: `data-cart-item-id="${cartItem.id}"`
- Use Bootstrap classes: `.list-group-item`, `.d-flex`, `.justify-content-between`

**HTML Structure** (example):
```html
<div class="list-group-item" data-cart-item-id="cart-item-001">
  <div class="d-flex justify-content-between align-items-center">
    <div>
      <h6 class="mb-1">Bella Italia - Margherita Pizza</h6>
      <small class="text-muted">$12.99 each</small>
    </div>
    <div class="d-flex align-items-center gap-3">
      <div class="btn-group" role="group">
        <button class="btn btn-sm btn-outline-secondary" data-action="decrement">-</button>
        <span class="btn btn-sm btn-outline-secondary disabled">2</span>
        <button class="btn btn-sm btn-outline-secondary" data-action="increment">+</button>
      </div>
      <strong>$25.98</strong>
      <button class="btn btn-sm btn-danger" data-action="remove">Remove</button>
    </div>
  </div>
</div>
```

**Example**:
```typescript
const html = renderCartItem(cartItem);
// Returns: "<div class='list-group-item'>...</div>"
```

---

#### `renderEmptyCartState()`

Render empty cart state with message and CTA.

**Signature**:
```typescript
export function renderEmptyCartState(): void
```

**Parameters**: None

**Returns**: void (modifies DOM)

**Behavior**:
- Display centered message: "Your cart is empty"
- Display subtext: "Add some delicious items to get started!"
- Display "Continue Shopping" button
- Use Bootstrap utilities: `.text-center`, `.py-5`
- Reuse `renderEmptyState()` component from `src/ui/components.ts`

**DOM Target**: Replaces content of `#app` element

**Example**:
```typescript
renderEmptyCartState();
// DOM shows empty state with CTA
```

---

## Cart Indicator Contract

**Module**: `src/ui/cartIndicator.ts`

**Purpose**: Render cart count badge in navigation area

### Public Functions

#### `renderCartIndicator(cart: Cart)`

Render or update cart count badge.

**Signature**:
```typescript
export function renderCartIndicator(cart: Cart): void
```

**Parameters**:
- `cart` (Cart, required): Current cart state

**Returns**: void (modifies DOM)

**Behavior**:
- If `cart.itemCount === 0`: Hide badge or show "Cart (0)"
- If `cart.itemCount > 0`: Show badge with count: "Cart (3)"
- Use Bootstrap badge component: `.badge`, `.bg-primary`
- Update existing badge if present, create if missing

**DOM Target**: Updates element with id `#cart-indicator` or similar

**Example HTML**:
```html
<button id="view-cart-btn" class="btn btn-primary">
  View Cart
  <span class="badge bg-light text-dark ms-2">3</span>
</button>
```

**Example**:
```typescript
const cart = getCart();
renderCartIndicator(cart);
// Badge updated to show current item count
```

---

## Restaurant Detail View Extension Contract

**Module**: `src/ui/restaurantDetail.ts` (existing, to be modified)

**Purpose**: Add "Add to Cart" buttons to menu items

### Modified Function

#### `renderRestaurantDetail(restaurant: Restaurant)`

Render restaurant menu with "Add to Cart" buttons.

**Signature**:
```typescript
export function renderRestaurantDetail(restaurant: Restaurant): void
```

**Parameters**:
- `restaurant` (Restaurant, required): Restaurant to display

**Returns**: void (modifies DOM)

**Changes from Original**:
- Add "Add to Cart" button to each menu item card
- Attach click event listener to call `cartService.addItemToCart(menuItem, restaurant)`
- Update cart indicator after adding item
- Optionally show "Added!" feedback (brief notification)

**Button HTML** (added to each menu item):
```html
<button 
  class="btn btn-primary btn-sm" 
  data-action="add-to-cart" 
  data-menu-item-id="item-001">
  Add to Cart
</button>
```

**Event Listener** (in main.ts or restaurantDetail.ts):
```typescript
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  if (target.dataset.action === 'add-to-cart') {
    const menuItemId = target.dataset.menuItemId;
    const menuItem = getMenuItemById(menuItemId);
    const restaurant = getCurrentRestaurant();
    addItemToCart(menuItem, restaurant);
    renderCartIndicator(getCart()); // Update badge
  }
});
```

---

## Main App Integration Contract

**Module**: `src/main.ts` (existing, to be modified)

**Purpose**: Add cart view routing and initialization

### Changes Required

1. **Update AppState**:
```typescript
interface AppState {
  currentView: 'list' | 'detail' | 'cart'; // Add 'cart' view
  selectedRestaurantId: string | null;
}
```

2. **Add Cart View Routing**:
```typescript
function navigateToCart() {
  appState.currentView = 'cart';
  const cart = getCart();
  renderCartView(cart);
}
```

3. **Initialize Cart on Load**:
```typescript
// On app initialization
const cart = loadCart();
if (cart) {
  // Cart loaded from localStorage
  renderCartIndicator(cart);
} else {
  // Initialize empty cart
  clearCart();
}
```

4. **Add Cart Navigation Button**:
```html
<!-- In index.html or dynamically rendered -->
<button id="view-cart-btn" class="btn btn-outline-primary">
  View Cart <span id="cart-count-badge" class="badge">0</span>
</button>
```

5. **Event Delegation for Cart Actions**:
```typescript
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  
  // Navigate to cart
  if (target.id === 'view-cart-btn') {
    navigateToCart();
  }
  
  // Cart item actions (when in cart view)
  if (target.dataset.action === 'increment') {
    const cartItemId = target.closest('[data-cart-item-id]').dataset.cartItemId;
    const cartItem = getCart().items.find(item => item.id === cartItemId);
    updateCartItemQuantity(cartItemId, cartItem.quantity + 1);
    renderCartView(getCart()); // Re-render cart
    renderCartIndicator(getCart()); // Update badge
  }
  
  // Similar handlers for decrement, remove, continue shopping
});
```

---

## Testing Requirements

### Manual Acceptance Tests

**Test Scenario 1: Add Item to Cart**
1. Navigate to restaurant detail view
2. Click "Add to Cart" on a menu item
3. Verify cart indicator shows "1"
4. Click same item again
5. Verify cart indicator shows "2" (quantity incremented)

**Test Scenario 2: View Cart**
1. Add items to cart
2. Click "View Cart" button
3. Verify all items displayed with correct details
4. Verify total is calculated correctly

**Test Scenario 3: Update Quantity**
1. Open cart view with items
2. Click "+" button on an item
3. Verify quantity increases, subtotal updates, total recalculates
4. Click "-" button
5. Verify quantity decreases, subtotal updates, total recalculates

**Test Scenario 4: Remove Item**
1. Open cart view with multiple items
2. Click "Remove" on an item
3. Verify item disappears from cart
4. Verify total updates correctly

**Test Scenario 5: Empty Cart**
1. Remove all items from cart
2. Verify empty state displays: "Your cart is empty"
3. Click "Continue Shopping"
4. Verify navigates back to restaurant list

**Test Scenario 6: Cart Persistence**
1. Add items to cart
2. Refresh page
3. Verify cart indicator still shows correct count
4. Open cart view
5. Verify all items persisted correctly

---

## UI Components Reused from Feature 001

- `renderEmptyState()` from `src/ui/components.ts` - Used for empty cart state
- `formatCurrency()` from `src/utils/formatters.ts` - Used for price/total display
- Bootstrap card and list-group components - Used for cart item layout

## New UI Components Created

- `renderCartView()` - Main cart view
- `renderCartItem()` - Individual cart item row
- `renderEmptyCartState()` - Empty cart message
- `renderCartIndicator()` - Cart count badge
