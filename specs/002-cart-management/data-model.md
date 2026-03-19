# Data Model: Cart Management

**Date**: 2026-03-19  
**Feature**: Cart Management  
**Purpose**: Define TypeScript interfaces and data structures

## Core Entities

### CartItem

Represents a menu item that has been added to the shopping cart, including quantity and calculated subtotal.

**TypeScript Interface**:

```typescript
export interface CartItem {
  id: string;                    // Unique cart item ID (e.g., "cart-item-001")
  menuItemId: string;            // Reference to MenuItem.id
  restaurantId: string;          // Reference to Restaurant.id
  restaurantName: string;        // Denormalized restaurant name for display
  itemName: string;              // Denormalized menu item name for display
  price: number;                 // Item price in USD (copied from MenuItem)
  quantity: number;              // Quantity in cart (1-99)
  subtotal: number;              // Calculated: price × quantity
}
```

**Field Specifications**:

| Field | Type | Required | Validation | Default/Empty Behavior |
|-------|------|----------|------------|----------------------|
| `id` | string | Yes | Non-empty, unique | N/A - generated on cart add |
| `menuItemId` | string | Yes | Must reference valid MenuItem | N/A - always required |
| `restaurantId` | string | Yes | Must reference valid Restaurant | N/A - always required |
| `restaurantName` | string | Yes | Non-empty string | N/A - copied from Restaurant |
| `itemName` | string | Yes | Non-empty string | N/A - copied from MenuItem |
| `price` | number | Yes | price ≥ 0 | N/A - copied from MenuItem |
| `quantity` | number | Yes | 1 ≤ quantity ≤ 99 | Default: 1 (when first added) |
| `subtotal` | number | Yes | subtotal = price × quantity | Calculated automatically |

**Relationships**:
- References one `MenuItem` (via `menuItemId`)
- References one `Restaurant` (via `restaurantId`)
- Owned by one `Cart` (composition)

**State Transitions**:

```
New Item Added:
  quantity: 1
  subtotal: price × 1

Quantity Increased:
  quantity: quantity + 1
  subtotal: price × (quantity + 1)

Quantity Decreased:
  If quantity > 1:
    quantity: quantity - 1
    subtotal: price × (quantity - 1)
  If quantity === 1:
    Item removed from cart entirely

Explicitly Removed:
  Item deleted from cart.items array
```

**Data Denormalization Rationale**:
- `restaurantName` and `itemName` are copied (not fetched via ID) for display performance
- Avoids lookup operations when rendering cart view
- Trade-off: Cart data may become stale if restaurant/item names change (acceptable for demo)

---

### Cart

Represents the shopping cart containing all selected items and calculated totals.

**TypeScript Interface**:

```typescript
export interface Cart {
  items: CartItem[];             // Array of cart items (ordered by add time)
  total: number;                 // Calculated: sum of all item subtotals
  itemCount: number;             // Calculated: sum of all item quantities
}
```

**Field Specifications**:

| Field | Type | Required | Validation | Default/Empty Behavior |
|-------|------|----------|------------|----------------------|
| `items` | CartItem[] | Yes | Non-null array (can be empty) | Empty array `[]` when cart is empty |
| `total` | number | Yes | total ≥ 0 | 0 when cart is empty |
| `itemCount` | number | Yes | itemCount ≥ 0 | 0 when cart is empty |

**Calculated Properties**:

```typescript
// Cart total calculation
cart.total = cart.items.reduce((sum, item) => sum + item.subtotal, 0);

// Cart item count calculation
cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
```

**State Transitions**:

```
Empty Cart:
  items: []
  total: 0
  itemCount: 0

First Item Added:
  items: [cartItem1]
  total: cartItem1.subtotal
  itemCount: cartItem1.quantity

Multiple Items Added:
  items: [cartItem1, cartItem2, ...]
  total: sum(all subtotals)
  itemCount: sum(all quantities)

Last Item Removed:
  items: []
  total: 0
  itemCount: 0
```

**Singleton Behavior**:
- Only one `Cart` instance exists per browser session
- Persisted to localStorage as JSON
- Loaded on app initialization
- Synchronized on every mutation

---

## Derived Operations

### Add Item to Cart

**Operation**: `addItemToCart(menuItem: MenuItem, restaurant: Restaurant): void`

**Logic**:
1. Check if item already exists in cart (match by `menuItemId`)
2. If exists:
   - Increment `quantity` by 1
   - Recalculate `subtotal = price × quantity`
3. If new:
   - Generate unique `id` (e.g., `cart-item-${Date.now()}-${random}`)
   - Create `CartItem` with `quantity = 1`
   - Calculate `subtotal = price × 1`
   - Append to `cart.items`
4. Recalculate `cart.total` and `cart.itemCount`
5. Save cart to localStorage

**Validation**:
- Ensure `menuItem.price >= 0`
- Ensure `restaurant.id` is valid

---

### Update Item Quantity

**Operation**: `updateCartItemQuantity(cartItemId: string, newQuantity: number): void`

**Logic**:
1. Find `CartItem` by `id`
2. Validate `newQuantity`:
   - If `newQuantity < 1`: Clamp to 1
   - If `newQuantity > 99`: Clamp to 99
   - If `newQuantity === 0`: Call `removeCartItem()` instead
3. Update `quantity = newQuantity`
4. Recalculate `subtotal = price × quantity`
5. Recalculate `cart.total` and `cart.itemCount`
6. Save cart to localStorage

**Edge Cases**:
- Cart item not found: Log warning, no-op
- Invalid quantity: Clamp to valid range

---

### Remove Item from Cart

**Operation**: `removeCartItem(cartItemId: string): void`

**Logic**:
1. Find index of `CartItem` by `id`
2. If found:
   - Remove from `cart.items` array using `splice()` or `filter()`
3. Recalculate `cart.total` and `cart.itemCount`
4. Save cart to localStorage

**Edge Cases**:
- Cart item not found: Log warning, no-op
- Last item removed: Cart becomes empty state

---

### Calculate Cart Total

**Operation**: `calculateCartTotal(cart: Cart): number`

**Logic**:
```typescript
return cart.items.reduce((sum, item) => sum + item.subtotal, 0);
```

**Precision**: Returns raw number (e.g., `25.97`), formatted to 2 decimals in UI layer

---

### Calculate Item Count

**Operation**: `calculateItemCount(cart: Cart): number`

**Logic**:
```typescript
return cart.items.reduce((sum, item) => sum + item.quantity, 0);
```

**Behavior**: Counts total quantity (e.g., 3 pizzas + 2 drinks = 5 items), not unique items

---

## Persistence Schema

### localStorage Key

**Key**: `"foodOrderingApp:cart"`

**Format**: JSON string

**Example**:
```json
{
  "items": [
    {
      "id": "cart-item-1710849600000-abc123",
      "menuItemId": "item-001",
      "restaurantId": "rest-001",
      "restaurantName": "Bella Italia",
      "itemName": "Margherita Pizza",
      "price": 12.99,
      "quantity": 2,
      "subtotal": 25.98
    },
    {
      "id": "cart-item-1710849605000-def456",
      "menuItemId": "item-015",
      "restaurantId": "rest-002",
      "restaurantName": "Dragon Wok",
      "itemName": "Kung Pao Chicken",
      "price": 14.99,
      "quantity": 1,
      "subtotal": 14.99
    }
  ],
  "total": 40.97,
  "itemCount": 3
}
```

### Validation Rules

On load from localStorage:
1. Check if data is valid JSON
2. Verify `items` is an array
3. Verify each item has required fields: `id`, `menuItemId`, `restaurantId`, `restaurantName`, `itemName`, `price`, `quantity`, `subtotal`
4. Verify `price`, `quantity`, `subtotal` are numbers ≥ 0
5. Verify `quantity` is in range 1-99
6. If validation fails: Clear corrupt data, return empty cart

### Error Handling

- **localStorage disabled**: Log error, use in-memory cart only (no persistence)
- **localStorage quota exceeded**: Log error, continue with current cart state
- **JSON parse error**: Clear corrupt data, initialize empty cart
- **Schema mismatch**: Clear corrupt data, initialize empty cart

---

## Data Flow Diagram

```
User Action: Click "Add to Cart"
  ↓
UI Layer: Extract menuItem and restaurant from click event
  ↓
Service Layer: cartService.addItemToCart(menuItem, restaurant)
  ↓
Check if item exists in cart.items (by menuItemId)
  ↓
[If exists]                        [If new]
  Increment quantity                 Create new CartItem with quantity=1
  Recalculate subtotal               Calculate subtotal
  ↓                                  ↓
Recalculate cart.total and cart.itemCount
  ↓
Save cart to localStorage (storageUtils.saveCart)
  ↓
UI Layer: Re-render cart indicator and cart view (if open)
  ↓
User sees updated cart count badge
```

---

## Type Imports

**Module**: `src/types/cart.ts`

**Exports**:
```typescript
export interface CartItem { ... }
export interface Cart { ... }
```

**Usage in other modules**:
```typescript
import type { CartItem, Cart } from './types/cart';
```

**Note**: Use `import type` syntax for TypeScript verbatimModuleSyntax compliance
