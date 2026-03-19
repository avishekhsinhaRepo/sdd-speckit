# Service Contracts: Cart Management

**Purpose**: Define the public API contracts for cart-related service layer modules

## Cart Service Contract

**Module**: `src/services/cartService.ts`

**Purpose**: Provide cart operations and state management

### Public Functions

#### `getCart()`

Retrieve the current cart state.

**Signature**:
```typescript
export function getCart(): Cart
```

**Parameters**: None

**Returns**: Current cart object with items, total, and itemCount

**Behavior**:
- Returns singleton cart instance
- If cart not initialized, loads from localStorage first
- If localStorage empty or invalid, returns empty cart: `{ items: [], total: 0, itemCount: 0 }`
- Never returns null/undefined

**Error Handling**: Never throws (returns empty cart on errors)

**Example**:
```typescript
const cart = getCart();
// Returns: { items: [...], total: 40.97, itemCount: 3 }
```

---

#### `addItemToCart(menuItem: MenuItem, restaurant: Restaurant)`

Add a menu item to the cart or increment quantity if already present.

**Signature**:
```typescript
export function addItemToCart(menuItem: MenuItem, restaurant: Restaurant): void
```

**Parameters**:
- `menuItem` (MenuItem, required): The menu item to add
- `restaurant` (Restaurant, required): The restaurant owning the menu item

**Returns**: void (mutates cart state)

**Behavior**:
- Check if item with same `menuItemId` exists in cart
- If exists: Increment `quantity` by 1, recalculate `subtotal`
- If new: Create `CartItem` with `quantity = 1`, generate unique `id`, add to `cart.items`
- Recalculate `cart.total` and `cart.itemCount`
- Save cart to localStorage
- Log operation to console (debug mode)

**Validation**:
- `menuItem.id` must be non-empty
- `menuItem.price` must be ≥ 0
- `restaurant.id` must be non-empty

**Error Handling**: 
- Invalid parameters: Log error, no-op
- localStorage save failure: Log error, continue (cart still in memory)

**Example**:
```typescript
const item = { id: 'item-001', name: 'Margherita Pizza', price: 12.99, ... };
const restaurant = { id: 'rest-001', name: 'Bella Italia', ... };
addItemToCart(item, restaurant);
// Cart now contains item with quantity 1 or incremented quantity
```

---

#### `updateCartItemQuantity(cartItemId: string, newQuantity: number)`

Update the quantity of a cart item.

**Signature**:
```typescript
export function updateCartItemQuantity(cartItemId: string, newQuantity: number): void
```

**Parameters**:
- `cartItemId` (string, required): Unique ID of the cart item
- `newQuantity` (number, required): New quantity value (will be clamped to 1-99)

**Returns**: void (mutates cart state)

**Behavior**:
- Find `CartItem` by `id` in `cart.items`
- Clamp `newQuantity` to range [1, 99]:
  - If `newQuantity < 1`: Set to 1
  - If `newQuantity > 99`: Set to 99
- Update `quantity` field
- Recalculate `subtotal = price × quantity`
- Recalculate `cart.total` and `cart.itemCount`
- Save cart to localStorage

**Special Cases**:
- If `newQuantity === 0`: Call `removeCartItem(cartItemId)` instead
- If `cartItemId` not found: Log warning, no-op

**Error Handling**: 
- Invalid cartItemId: Log warning, no-op
- Invalid quantity: Clamp to valid range
- localStorage save failure: Log error, continue

**Example**:
```typescript
updateCartItemQuantity('cart-item-001', 5);
// CartItem quantity updated to 5, subtotal recalculated
```

---

#### `removeCartItem(cartItemId: string)`

Remove a cart item entirely.

**Signature**:
```typescript
export function removeCartItem(cartItemId: string): void
```

**Parameters**:
- `cartItemId` (string, required): Unique ID of the cart item to remove

**Returns**: void (mutates cart state)

**Behavior**:
- Filter out `CartItem` with matching `id` from `cart.items`
- Recalculate `cart.total` and `cart.itemCount`
- If cart becomes empty, totals set to 0
- Save cart to localStorage

**Error Handling**: 
- Invalid cartItemId: Log warning, no-op
- localStorage save failure: Log error, continue

**Example**:
```typescript
removeCartItem('cart-item-001');
// CartItem removed from cart.items, totals recalculated
```

---

#### `clearCart()`

Remove all items from the cart.

**Signature**:
```typescript
export function clearCart(): void
```

**Parameters**: None

**Returns**: void (mutates cart state)

**Behavior**:
- Set `cart.items = []`
- Set `cart.total = 0`
- Set `cart.itemCount = 0`
- Save empty cart to localStorage

**Use Case**: Reset cart after order submission (future feature), or manual cart clear

**Error Handling**: Never throws

**Example**:
```typescript
clearCart();
// Cart reset to empty state
```

---

#### `calculateCartTotal(cart: Cart)`

Calculate the total price of all items in the cart.

**Signature**:
```typescript
export function calculateCartTotal(cart: Cart): number
```

**Parameters**:
- `cart` (Cart, required): Cart object to calculate total for

**Returns**: Total price as number (e.g., `40.97`)

**Behavior**:
- Sum all `CartItem.subtotal` values
- Return raw number (format to 2 decimals in UI layer)
- Return 0 if cart is empty

**Error Handling**: Never throws (returns 0 if cart.items is invalid)

**Example**:
```typescript
const total = calculateCartTotal(cart);
// Returns: 40.97
```

---

#### `calculateItemCount(cart: Cart)`

Calculate the total number of items in the cart (sum of quantities).

**Signature**:
```typescript
export function calculateItemCount(cart: Cart): number
```

**Parameters**:
- `cart` (Cart, required): Cart object to calculate count for

**Returns**: Total item count as number (sum of quantities, not unique items)

**Behavior**:
- Sum all `CartItem.quantity` values
- Return 0 if cart is empty
- Example: 3 pizzas + 2 drinks = 5 items total

**Error Handling**: Never throws (returns 0 if cart.items is invalid)

**Example**:
```typescript
const count = calculateItemCount(cart);
// Returns: 5 (if cart has items with quantities 3 and 2)
```

---

## Storage Utilities Contract

**Module**: `src/utils/storage.ts`

**Purpose**: Handle localStorage persistence for cart data

### Public Functions

#### `saveCart(cart: Cart)`

Save cart to localStorage.

**Signature**:
```typescript
export function saveCart(cart: Cart): boolean
```

**Parameters**:
- `cart` (Cart, required): Cart object to save

**Returns**: `true` if save successful, `false` if error occurred

**Behavior**:
- Serialize cart to JSON: `JSON.stringify(cart)`
- Save to localStorage with key: `"foodOrderingApp:cart"`
- Catch and log localStorage errors (quota exceeded, disabled storage)

**Error Handling**: 
- Never throws
- Returns `false` on failure (quota, disabled storage)
- Logs error to console

**Example**:
```typescript
const success = saveCart(cart);
if (!success) console.warn('Failed to save cart');
```

---

#### `loadCart()`

Load cart from localStorage.

**Signature**:
```typescript
export function loadCart(): Cart | null
```

**Parameters**: None

**Returns**: 
- `Cart` object if valid data found
- `null` if no data or invalid data

**Behavior**:
- Read from localStorage key: `"foodOrderingApp:cart"`
- Parse JSON string
- Validate schema (items is array, fields have correct types)
- Return parsed cart if valid
- Return `null` if not found, parse error, or validation failure

**Validation**:
- `items` is array
- Each item has: `id`, `menuItemId`, `restaurantId`, `restaurantName`, `itemName`, `price`, `quantity`, `subtotal`
- `price`, `quantity`, `subtotal` are numbers ≥ 0
- `quantity` is in range 1-99

**Error Handling**: 
- Never throws
- Returns `null` on any error
- Clears corrupt data from localStorage
- Logs error to console

**Example**:
```typescript
const cart = loadCart();
if (cart === null) {
  console.log('No saved cart, initializing empty cart');
}
```

---

## Testing Requirements

### Unit Tests (Vitest)

**Test File**: `tests/unit/cartService.test.ts`

**Test Cases**:
1. `addItemToCart()` - adds new item with quantity 1
2. `addItemToCart()` - increments quantity for existing item
3. `updateCartItemQuantity()` - updates quantity correctly
4. `updateCartItemQuantity()` - clamps quantity to 1-99 range
5. `updateCartItemQuantity()` - removes item when quantity = 0
6. `removeCartItem()` - removes item from cart
7. `clearCart()` - empties cart completely
8. `calculateCartTotal()` - sums subtotals correctly
9. `calculateItemCount()` - sums quantities correctly
10. Empty cart operations (add to empty, remove last item)

**Test File**: `tests/unit/storage.test.ts`

**Test Cases**:
1. `saveCart()` - serializes and saves cart
2. `loadCart()` - deserializes and validates cart
3. `loadCart()` - returns null for invalid JSON
4. `loadCart()` - returns null for invalid schema
5. `loadCart()` - returns null when no saved data
6. localStorage disabled scenario

**Test File**: `tests/unit/calculations.test.ts`

**Test Cases**:
1. Subtotal calculation: `12.99 × 2 = 25.98`
2. Total calculation: multiple items sum correctly
3. Floating-point edge case: `3 × 3.33 = 9.99`
4. Large quantity: `99 × 99.99 = 9899.01`
5. Empty cart: total = 0, itemCount = 0
