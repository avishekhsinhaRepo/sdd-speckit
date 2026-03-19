# Service Contracts: Restaurant Browsing

**Purpose**: Define the public API contracts for service layer modules

## Restaurant Service Contract

**Module**: `src/services/restaurantService.ts`

**Purpose**: Provide access to restaurant and menu item data

### Public Functions

#### `getAllRestaurants()`

Retrieve all available restaurants.

**Signature**:
```typescript
export function getAllRestaurants(): Restaurant[]
```

**Parameters**: None

**Returns**: Array of all restaurants with their menu items

**Behavior**:
- Returns complete restaurant list from mock data
- Never returns null (returns empty array if no data)
- Each restaurant includes its `menuItems` array
- Order is not guaranteed (display order as-defined in mock data)

**Error Handling**: Never throws (mock data assumed valid)

**Example**:
```typescript
const restaurants = getAllRestaurants();
// Returns: [{ id: 'rest-001', name: 'Bella Italia', ... }, ...]
```

---

#### `getRestaurantById(id: string)`

Retrieve a single restaurant by ID.

**Signature**:
```typescript
export function getRestaurantById(id: string): Restaurant | undefined
```

**Parameters**:
- `id` (string, required): Restaurant unique identifier

**Returns**: 
- Restaurant object if found
- `undefined` if restaurant with given ID does not exist

**Behavior**:
- Searches mock data for matching restaurant ID
- Returns complete restaurant including `menuItems` array
- Case-sensitive ID matching

**Error Handling**: Returns `undefined` for invalid/missing ID (never throws)

**Example**:
```typescript
const restaurant = getRestaurantById('rest-001');
// Returns: { id: 'rest-001', name: 'Bella Italia', ... }

const notFound = getRestaurantById('invalid-id');
// Returns: undefined
```

---

#### `getMenuItems(restaurantId: string)`

Retrieve menu items for a specific restaurant.

**Signature**:
```typescript
export function getMenuItems(restaurantId: string): MenuItem[]
```

**Parameters**:
- `restaurantId` (string, required): Restaurant unique identifier

**Returns**:
- Array of menu items for the restaurant
- Empty array if restaurant not found or has no menu items

**Behavior**:
- Finds restaurant by ID and returns its `menuItems` array
- Returns empty array (not `undefined`) if restaurant not found
- Menu items returned in order defined in mock data

**Error Handling**: Returns empty array for invalid ID (never throws)

**Example**:
```typescript
const menuItems = getMenuItems('rest-001');
// Returns: [{ id: 'item-001', name: 'Margherita Pizza', ... }, ...]

const noItems = getMenuItems('invalid-id');
// Returns: []
```

---

## Contract Guarantees

1. **No Exceptions**: Service functions never throw exceptions; use return values (`undefined`, empty arrays) to indicate missing data
2. **Immutability**: Returned data is read-only; modifying returned objects does not affect mock data (future: could use deep clones if needed)
3. **Type Safety**: All functions strictly typed; TypeScript compiler enforces contract
4. **Deterministic**: Functions return same results for same inputs (no randomness, no side effects)
5. **Synchronous**: All functions execute synchronously (no Promises, no async/await needed for mock data)

---

## Usage Examples

### Render Restaurant List
```typescript
import { getAllRestaurants } from './services/restaurantService';

const restaurants = getAllRestaurants();
if (restaurants.length === 0) {
  // Show empty state
} else {
  // Render restaurant cards
}
```

### Render Restaurant Detail
```typescript
import { getRestaurantById, getMenuItems } from './services/restaurantService';

const restaurant = getRestaurantById(selectedId);
if (!restaurant) {
  // Show error: restaurant not found
  return;
}

const menuItems = getMenuItems(selectedId);
if (menuItems.length === 0) {
  // Show empty menu state
} else {
  // Render menu items
}
```

---

## Testing Contract

Tests must verify:
- ✅ `getAllRestaurants()` returns array
- ✅ `getAllRestaurants()` never returns null
- ✅ `getRestaurantById()` returns restaurant for valid ID
- ✅ `getRestaurantById()` returns undefined for invalid ID
- ✅ `getMenuItems()` returns array for valid restaurant
- ✅ `getMenuItems()` returns empty array for invalid restaurant
- ✅ All returned objects match TypeScript interfaces

---

## Future Extensions

When additional features are added:

- **Filtering**: `getRestaurantsByCuisine(cuisine: string): Restaurant[]`
- **Search**: `searchRestaurants(query: string): Restaurant[]`
- **Sorting**: `getSortedRestaurants(sortBy: 'rating' | 'deliveryTime'): Restaurant[]`

These extensions would follow the same contract principles (no exceptions, immutability, type safety).
