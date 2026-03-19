# Feature Specification: Cart Management

**Feature Branch**: `002-cart-management`  
**Created**: 2026-03-19  
**Status**: Draft  
**Input**: User description: "Allow users to add menu items to a cart, update quantities, remove items, and view the total before checkout."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add Items to Cart (Priority: P1)

As a user, I want to add menu items to my shopping cart so that I can collect items before placing an order.

**Why this priority**: This is the core cart functionality that enables users to select items for purchase. Without the ability to add items, no ordering workflow can proceed. This is the foundation for all cart operations.

**Independent Test**: Can be fully tested by viewing a restaurant's menu, clicking "Add to Cart" buttons, and verifying items appear in the cart. Delivers immediate value by letting users build their order.

**Acceptance Scenarios**:

1. **Given** a user is viewing a restaurant's menu, **When** the user clicks "Add to Cart" on a menu item, **Then** the item is added to the cart with quantity 1
2. **Given** a user has an item in the cart, **When** the user adds the same item again, **Then** the item quantity increases by 1 instead of creating a duplicate entry
3. **Given** a user adds items to the cart, **When** the cart is updated, **Then** a cart indicator shows the total number of items (e.g., "Cart (3)")
4. **Given** a user is on the restaurant menu page, **When** the cart has items, **Then** a visible cart icon or button allows navigation to the cart view

---

### User Story 2 - View Cart Contents (Priority: P2)

As a user, I want to view all items in my cart with details and the total price so that I can review my order before proceeding.

**Why this priority**: After adding items, users need to see what they've selected and the total cost. This provides transparency and allows users to verify their order is correct before checkout.

**Independent Test**: Can be tested by adding items to the cart, navigating to the cart view, and verifying all items and the total are displayed correctly. Delivers standalone value as an order summary.

**Acceptance Scenarios**:

1. **Given** items are in the cart, **When** the user navigates to the cart view, **Then** all cart items are displayed with name, price, quantity, and subtotal
2. **Given** the cart view is displayed, **When** the user views the cart, **Then** the total price (sum of all item subtotals) is shown at the bottom
3. **Given** the cart is empty, **When** the user navigates to the cart view, **Then** an empty state message is shown: "Your cart is empty"
4. **Given** the user is in the cart view, **When** the user wants to continue shopping, **Then** a "Continue Shopping" button returns to the restaurant list

---

### User Story 3 - Update Item Quantities (Priority: P3)

As a user, I want to increase or decrease the quantity of items in my cart so that I can adjust my order without removing and re-adding items.

**Why this priority**: Users frequently need to adjust quantities. This improves usability by providing direct quantity control rather than requiring users to remove and re-add items multiple times.

**Independent Test**: Can be tested by adding items to the cart, clicking +/- buttons, and verifying quantities and totals update correctly. Delivers value through improved order adjustment workflow.

**Acceptance Scenarios**:

1. **Given** an item is in the cart, **When** the user clicks the "+" button next to the item, **Then** the quantity increases by 1 and the subtotal updates
2. **Given** an item has quantity > 1, **When** the user clicks the "-" button, **Then** the quantity decreases by 1 and the subtotal updates
3. **Given** an item has quantity 1, **When** the user clicks the "-" button, **Then** the item is removed from the cart entirely
4. **Given** quantities are updated, **When** any quantity changes, **Then** the cart total recalculates automatically

---

### User Story 4 - Remove Items from Cart (Priority: P4)

As a user, I want to remove items from my cart entirely so that I can delete items I no longer want without decrementing quantity to zero.

**Why this priority**: While quantity adjustment can remove items, having an explicit "Remove" action provides clearer intent and faster deletion for items with high quantities.

**Independent Test**: Can be tested by adding items to the cart, clicking "Remove" buttons, and verifying items disappear immediately. Delivers value through efficient cart cleanup.

**Acceptance Scenarios**:

1. **Given** items are in the cart, **When** the user clicks "Remove" on an item, **Then** the item is immediately removed from the cart
2. **Given** the last item is removed, **When** the cart becomes empty, **Then** the empty cart state is displayed
3. **Given** an item is removed, **When** the cart updates, **Then** the cart total recalculates without the removed item

---

### Edge Cases

- **Empty cart**: Display clear empty state with "Your cart is empty" message and "Continue Shopping" button
- **Large quantities**: Support quantities up to 99 per item (reasonable maximum for demo)
- **Cart persistence**: Cart contents persist when navigating between views (in-memory during session)
- **Price calculation accuracy**: Ensure floating-point arithmetic doesn't cause rounding errors (e.g., 3 × $3.33 = $9.99, not $10.00)
- **Adding items from different restaurants**: Support adding items from multiple restaurants in a single cart (simplified demo behavior - real apps may restrict this)
- **Cart indicator synchronization**: Cart count badge updates immediately when items are added, removed, or quantity changes

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide an "Add to Cart" button on each menu item in the restaurant detail view
- **FR-002**: System MUST add menu items to the cart when the "Add to Cart" button is clicked
- **FR-003**: System MUST increment item quantity when the same item is added multiple times instead of creating duplicates
- **FR-004**: System MUST display a cart indicator showing the total number of items in the cart
- **FR-005**: System MUST provide a way to navigate to the cart view from any page
- **FR-006**: Cart view MUST display all cart items with: item name, restaurant name, price, quantity, and subtotal (price × quantity)
- **FR-007**: Cart view MUST display the cart total (sum of all item subtotals) formatted as currency
- **FR-008**: System MUST provide "+" and "-" buttons to adjust item quantities in the cart view
- **FR-009**: System MUST remove an item from the cart when quantity is decremented to zero
- **FR-010**: System MUST provide a "Remove" button for each cart item to delete it immediately
- **FR-011**: System MUST recalculate subtotals and cart total automatically when quantities change
- **FR-012**: System MUST handle empty cart state with appropriate message and navigation options
- **FR-013**: System MUST persist cart contents in memory during the session (no localStorage required in this iteration)
- **FR-014**: System MUST support quantities from 1 to 99 per item
- **FR-015**: System MUST handle items from multiple restaurants in a single cart
- **FR-016**: System MUST NOT include checkout, payment, or order submission functionality in this iteration

### Key Entities *(include if feature involves data)*

- **CartItem**: Represents an item added to the cart. Key attributes include menu item reference (id), restaurant reference (id), item name, item price, quantity (1-99), and calculated subtotal (price × quantity).
- **Cart**: Represents the shopping cart. Key attributes include array of CartItem objects and calculated total (sum of all CartItem subtotals). The cart is a singleton - only one cart exists per session.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add an item to the cart in one click (single "Add to Cart" button press)
- **SC-002**: Cart updates appear instantly (<100ms) without noticeable delay
- **SC-003**: Cart total calculations are accurate to 2 decimal places with no rounding errors
- **SC-004**: Users can adjust quantities and remove items without leaving the cart view
- **SC-005**: Cart indicator updates synchronously with all cart operations (add, update quantity, remove)
- **SC-006**: Empty cart state provides clear guidance to continue shopping
- **SC-007**: Cart contents persist when navigating between restaurant list, menu, and cart views

### Assumptions

- **A-001**: Cart data is stored in memory only (in-memory state management, not localStorage)
- **A-002**: Cart persists during the browser session but is lost on page refresh
- **A-003**: Maximum quantity per item is 99 (adequate for demo purposes)
- **A-004**: Users can add items from multiple restaurants to the same cart (demo behavior - no cross-restaurant validation)
- **A-005**: Prices are stored and calculated using numbers (not strings) to 2 decimal precision
- **A-006**: Cart indicator shows item count, not unique item count (e.g., 3 pizzas = "3 items", not "1 item")
- **A-007**: "Add to Cart" buttons will be added to existing menu item cards in restaurant detail view
- **A-008**: Cart view is a separate view accessible via navigation (similar to restaurant list and detail views)

### Out of Scope

The following features are explicitly excluded from this specification:

- Checkout process or order submission
- Payment processing or financial transactions
- User authentication or account management
- Order history or past purchases
- Promo codes, discounts, or coupons
- Delivery address selection or validation
- Scheduled delivery or pickup times
- Cart persistence across browser sessions (localStorage will be added in future iteration if needed)
- Cart sharing or exporting
- Restaurant-specific cart validation (e.g., minimum order amounts, availability checks)
- Item customization or special instructions
- Estimated delivery time calculation based on cart contents

## Data Requirements

### TypeScript Models

**CartItem Interface**:
```typescript
interface CartItem {
  id: string;              // Unique cart item ID (e.g., "cart-item-001")
  menuItemId: string;      // Reference to MenuItem.id
  restaurantId: string;    // Reference to Restaurant.id
  restaurantName: string;  // Denormalized for display
  itemName: string;        // Denormalized for display
  price: number;           // Item price (copied from MenuItem)
  quantity: number;        // Quantity in cart (1-99)
  subtotal: number;        // Calculated: price × quantity
}
```

**Cart Interface**:
```typescript
interface Cart {
  items: CartItem[];       // Array of cart items
  total: number;           // Calculated: sum of all item subtotals
  itemCount: number;       // Calculated: sum of all item quantities
}
```

### Calculation Rules

- **Subtotal**: `cartItem.subtotal = cartItem.price * cartItem.quantity`
- **Cart Total**: `cart.total = sum(cartItem.subtotal for all items)`
- **Item Count**: `cart.itemCount = sum(cartItem.quantity for all items)`
- **Precision**: All currency calculations use 2 decimal places, rounded to nearest cent

### Data Flow

1. **Add to Cart**: User clicks "Add to Cart" → Retrieve MenuItem details → Check if item exists in cart:
   - If exists: Increment quantity, recalculate subtotal
   - If new: Create CartItem with quantity 1, calculate subtotal
   - Update cart total and item count

2. **Update Quantity**: User clicks +/- → Update CartItem.quantity → Recalculate CartItem.subtotal → Update cart.total and cart.itemCount

3. **Remove Item**: User clicks "Remove" → Remove CartItem from cart.items array → Recalculate cart.total and cart.itemCount

4. **View Cart**: Retrieve cart → Display all CartItems with current subtotals → Display cart.total

## User Flow

### Flow 1: Add Item to Cart

1. User is viewing restaurant menu (restaurant detail view)
2. User sees menu items with "Add to Cart" buttons
3. User clicks "Add to Cart" on desired item
4. System adds item to cart (or increments quantity if already present)
5. Cart indicator updates to show new item count
6. User can continue browsing menu or navigate to cart

### Flow 2: View and Manage Cart

1. User clicks cart icon/button from any view
2. System navigates to cart view
3. Cart view displays all items with quantities and subtotals
4. User can:
   - Increase quantity: Click "+" button
   - Decrease quantity: Click "-" button
   - Remove item: Click "Remove" button
   - Continue shopping: Click "Continue Shopping"
5. System updates subtotals and total automatically
6. If cart becomes empty, show empty state with "Continue Shopping"

### Flow 3: Navigate with Cart Persistence

1. User adds items to cart from Restaurant A menu
2. User navigates back to restaurant list
3. Cart indicator shows item count from previous additions
4. User selects Restaurant B and views menu
5. User adds items from Restaurant B
6. Cart indicator updates to show combined count
7. User navigates to cart view
8. Cart displays all items from both restaurants with correct total

## Testing Strategy

### Unit Tests (Vitest)

**Cart Service Tests**:
- `addItemToCart()` - adds new item with quantity 1
- `addItemToCart()` - increments quantity for existing item
- `updateItemQuantity()` - increases quantity correctly
- `updateItemQuantity()` - decreases quantity correctly
- `updateItemQuantity()` - removes item when quantity reaches 0
- `removeItemFromCart()` - removes item immediately
- `calculateSubtotal()` - calculates price × quantity correctly
- `calculateCartTotal()` - sums all subtotals correctly
- `getCartItemCount()` - sums all quantities correctly
- Empty cart operations handle gracefully

**Calculation Tests**:
- Verify floating-point precision (e.g., 3 × $3.33 = $9.99)
- Verify large totals (e.g., 99 × $99.99)
- Verify rounding to 2 decimal places

**Edge Case Tests**:
- Adding item to empty cart
- Removing last item from cart
- Quantity boundaries (1, 99)
- Multiple items from same restaurant
- Multiple items from different restaurants

### Manual Acceptance Tests

- **US1**: Add items from menu → Verify cart indicator updates → Verify cart contains items
- **US2**: Navigate to cart → Verify all items displayed → Verify total is correct
- **US3**: Click +/- buttons → Verify quantities change → Verify totals update
- **US4**: Click Remove → Verify item disappears → Verify total updates

## Acceptance Criteria Mapping

| Requirement | Implementation | Test Coverage |
|-------------|----------------|---------------|
| FR-001: Add to Cart button | `<button>Add to Cart</button>` in menu item card | Manual test |
| FR-002: Add items to cart | `cartService.addItemToCart()` | Unit test |
| FR-003: Increment existing items | `addItemToCart()` checks for duplicates | Unit test |
| FR-004: Cart indicator | Cart item count badge in UI | Manual test |
| FR-005: Navigate to cart | Cart button/link in navigation | Manual test |
| FR-006: Display cart items | `renderCartView()` with item details | Manual test |
| FR-007: Display cart total | `cart.total` displayed with formatting | Unit + manual test |
| FR-008: +/- quantity buttons | `updateItemQuantity(+1/-1)` | Unit test |
| FR-009: Remove at quantity 0 | `updateItemQuantity()` removes when qty=0 | Unit test |
| FR-010: Remove button | `removeItemFromCart()` | Unit test |
| FR-011: Auto-recalculate | All cart operations update totals | Unit test |
| FR-012: Empty cart state | `renderEmptyCart()` component | Manual test |
| FR-013: Memory persistence | AppState.cart object | Integration test |
| FR-014: Quantity limits | Validation in `updateItemQuantity()` | Unit test |
| FR-015: Multi-restaurant support | No restaurant restrictions in cart | Unit test |

