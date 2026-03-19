# Research: Cart Management

**Date**: 2026-03-19  
**Feature**: Cart Management  
**Purpose**: Document technology decisions, best practices, and implementation patterns

## Research Areas

### 1. Cart State Management Strategy

**Decision**: Use singleton cart object in memory with automatic localStorage sync

**Rationale**: 
- Simple state container: `{ items: CartItem[], total: number, itemCount: number }`
- No complex state management library needed (aligns with constitution)
- In-memory state ensures fast (<100ms) operations
- localStorage sync on every mutation provides persistence across page reloads
- Singleton pattern prevents multiple cart instances

**Alternatives Considered**:
- **Redux/Zustand** - Rejected: Over-engineered for demo app, violates "no frameworks" constraint
- **Observable pattern** - Rejected: Unnecessary complexity for synchronous operations
- **Session storage** - Rejected: Lost when tab closes; localStorage preferred for better UX

**Best Practices**:
- Initialize cart from localStorage on app start
- Save to localStorage after every cart mutation (add, update, remove)
- Handle localStorage exceptions gracefully (quota exceeded, disabled storage)
- Validate cart data structure when loading from storage
- Keep cart state immutable during operations (create new arrays, don't mutate)

---

### 2. localStorage Persistence Strategy

**Decision**: JSON serialization with error handling and schema validation

**Rationale**:
- `localStorage.setItem('cart', JSON.stringify(cart))` for writes
- `JSON.parse(localStorage.getItem('cart'))` for reads with try-catch
- Validate loaded data matches CartItem[] schema before using
- Fall back to empty cart on parse errors or invalid schema
- Clear corrupted data automatically to prevent repeated errors

**Alternatives Considered**:
- **IndexedDB** - Rejected: Overcomplicated for simple cart array storage
- **Cookies** - Rejected: 4KB limit too small, sent with every request (inefficient)
- **No persistence** - Rejected: Poor UX (cart lost on refresh)

**Best Practices**:
- Wrap localStorage in utility module (`src/utils/storage.ts`)
- Export `saveCart(cart: Cart)` and `loadCart(): Cart | null`
- Never throw from storage utilities (always return success/failure)
- Log storage errors to console for debugging
- Test storage quota exceeded scenario (rare but possible)
- Validate data types: ensure `items` is array, `price`/`quantity` are numbers

---

### 3. Floating-Point Currency Calculation

**Decision**: Use native JavaScript numbers with `toFixed(2)` rounding for display

**Rationale**:
- Subtotal: `price * quantity` (direct multiplication)
- Total: `items.reduce((sum, item) => sum + item.subtotal, 0)`
- Round only for display: `total.toFixed(2)` in formatters
- JavaScript numbers provide ~15 digits precision (sufficient for demo prices)
- No need for Decimal.js or BigNumber libraries (over-engineering)

**Alternatives Considered**:
- **Store prices as cents (integer)** - Rejected: Complicates mock data, unnecessary for demo
- **Decimal.js library** - Rejected: Adds dependency, overkill for small cart totals
- **String arithmetic** - Rejected: Error-prone and slow

**Best Practices**:
- Store prices as `number` type (e.g., `12.99`, not `"12.99"`)
- Calculate subtotals immediately when quantity changes
- Avoid repeated rounding (round only for final display)
- Test edge cases: `3 * 3.33 === 9.99`, `99 * 99.99 === 9899.01`
- Use existing `formatCurrency()` utility from `src/utils/formatters.ts`

**Known Limitations**:
- May have rounding errors for extreme values (e.g., $999,999.99 × 99)
- Acceptable for demo application (real apps would use server-side calculation)

---

### 4. Cart Indicator UI Pattern

**Decision**: Badge component showing total item count, positioned in navigation area

**Rationale**:
- Display `cart.itemCount` (sum of all quantities, not unique items)
- Use Bootstrap badge component: `<span class="badge bg-primary">3</span>`
- Position near "View Cart" button or as overlay on cart icon
- Update synchronously after every cart operation (no delayed refresh)
- Hide badge when cart is empty (cleaner UI)

**Alternatives Considered**:
- **Show unique item count** - Rejected: "3 pizzas" should show "3", not "1"
- **Separate add notification** - Rejected: Over-complicated for demo
- **Animated badge** - Rejected: Unnecessary polish for MVP

**Best Practices**:
- Create `renderCartIndicator(cart: Cart)` function in `src/ui/cartIndicator.ts`
- Call after every cart mutation to keep UI in sync
- Use `cart.itemCount` directly (pre-calculated in cart state)
- Bootstrap classes: `.badge`, `.bg-primary`, `.rounded-pill` for styling

---

### 5. Multi-Restaurant Cart Support

**Decision**: Allow items from multiple restaurants in single cart (simplified demo behavior)

**Rationale**:
- Real food delivery apps often restrict to single restaurant per order
- For demo purposes, allowing multi-restaurant simplifies implementation
- No complex validation rules needed
- Users can add items from any restaurant at any time
- Display restaurant name with each cart item for clarity

**Alternatives Considered**:
- **Single restaurant restriction** - Rejected: Requires more UI logic, error messages, confirmation dialogs
- **Multiple carts (one per restaurant)** - Rejected: Over-complicated state management
- **Merge orders at checkout** - Rejected: Checkout not in scope for this feature

**Best Practices**:
- Include `restaurantId` and `restaurantName` in CartItem interface
- Display restaurant name prominently in cart view (e.g., "Bella Italia - Margherita Pizza")
- No validation against mixing restaurants (intentionally simplified)
- Document this as demo behavior in code comments

**Future Consideration**:
- If checkout were added, could group cart items by restaurant and create separate orders

---

### 6. Quantity Limits and Validation

**Decision**: Enforce 1-99 quantity range with client-side validation

**Rationale**:
- Lower bound: 1 (quantity 0 triggers item removal instead)
- Upper bound: 99 (reasonable maximum for demo, prevents accidental large orders)
- Validate in `cartService.updateQuantity()` before state mutation
- Clamp invalid values to range (e.g., 150 → 99, -5 → 1)
- No server-side validation (client-only demo)

**Alternatives Considered**:
- **No upper limit** - Rejected: Allows unrealistic quantities (e.g., 9999 pizzas)
- **Lower limit 0** - Rejected: Confusing UX (0 quantity vs removed item)
- **Throw errors on invalid quantity** - Rejected: Silent clamping is more user-friendly

**Best Practices**:
- Validate in service layer: `if (quantity < 1) quantity = 1; if (quantity > 99) quantity = 99;`
- Disable +/- buttons at boundaries (UI affordance)
- Display validation feedback if clamping occurs (optional)

---

### 7. Empty Cart State Handling

**Decision**: Dedicated empty state component with "Continue Shopping" CTA

**Rationale**:
- Show when `cart.items.length === 0`
- Clear message: "Your cart is empty"
- Primary action: "Continue Shopping" button → navigates to restaurant list
- Use Bootstrap empty state pattern (centered text + icon)
- Better UX than showing empty list or undefined state

**Alternatives Considered**:
- **Show disabled checkout button** - Rejected: Checkout not in scope
- **No empty state** - Rejected: Confusing when cart view is blank
- **Remove empty cart view entirely** - Rejected: User should be able to access cart view even when empty

**Best Practices**:
- Reuse `renderEmptyState()` function from `src/ui/components.ts`
- Customize message: "Your cart is empty. Add some delicious items!"
- Provide clear navigation back to shopping experience

---

## Summary of Decisions

| Decision Area | Choice | Key Reason |
|--------------|--------|------------|
| State Management | Singleton in-memory cart + localStorage | Simple, fast, persistent |
| Persistence | JSON in localStorage with validation | Standard web approach, no dependencies |
| Currency Calculation | JavaScript numbers + toFixed(2) | Sufficient precision for demo |
| Cart Indicator | Badge with item count | Standard UI pattern, clear feedback |
| Multi-Restaurant | Allow mixed restaurants | Simplifies demo implementation |
| Quantity Limits | 1-99 range with clamping | Prevents errors, reasonable bounds |
| Empty State | Dedicated component with CTA | Better UX than blank view |

**Open Questions**: None - all technical decisions finalized

**Dependencies on Research**: No external libraries required; uses existing project infrastructure (Bootstrap, TypeScript, Vitest)
