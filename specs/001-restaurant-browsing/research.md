# Research: Restaurant Browsing

**Date**: 2026-03-19  
**Feature**: Restaurant Browsing  
**Purpose**: Document technology decisions, best practices, and implementation patterns

## Research Areas

### 1. Vanilla TypeScript SPA Architecture

**Decision**: Use simple view-swapping pattern with manual DOM manipulation

**Rationale**: 
- No framework requirement per constitution
- Demo application doesn't need complex routing libraries
- Simple view state (`currentView: 'list' | 'detail'`) plus re-render is sufficient
- Keeps codebase accessible to developers without framework knowledge

**Alternatives Considered**:
- **Vanilla Router library** - Rejected: Adds unnecessary dependency for 2-view app
- **Hash-based routing** - Rejected: Overcomplicated for demo; view state variable simpler
- **History API routing** - Rejected: Requires server config for SPA; localStorage state sufficient

**Best Practices**:
- Keep view logic in separate modules (`ui/restaurantList.ts`, `ui/restaurantDetail.ts`)
- Use TypeScript interfaces to type DOM element references
- Centralize view-switching logic in `main.ts`
- Use data attributes for click handlers instead of inline handlers

### 2. Bootstrap Integration Strategy

**Decision**: Use Bootstrap CDN for CSS only (no JavaScript components)

**Rationale**:
- Only need styles (cards, grid, typography, spacing utilities)
- Avoiding Bootstrap JS eliminates jQuery dependency
- Vanilla TypeScript handles all interactivity
- CDN link keeps setup simple for demo

**Alternatives Considered**:
- **Bootstrap npm package** - Rejected: Unnecessary bundling for CSS-only usage
- **Bootstrap + Popper.js** - Rejected: Not using modals, tooltips, or dropdowns
- **Custom CSS** - Rejected: Wastes time reinventing grid/card patterns

**Best Practices**:
- Use Bootstrap card component for restaurant cards
- Use Bootstrap grid (`.container`, `.row`, `.col-*`) for responsive layout
- Use utility classes for spacing (`.mt-3`, `.mb-4`, etc.)
- Override Bootstrap variables minimally in custom CSS

### 3. Mock Data Organization

**Decision**: Store mock data as TypeScript constant in `src/data/mockRestaurants.ts`

**Rationale**:
- Simple to import and type-check
- No runtime data fetching/parsing overhead
- Easy to modify during development
- Models realistic API response structure for future enhancement

**Alternatives Considered**:
- **JSON file** - Rejected: Requires fetch/import, no compile-time type checking
- **localStorage** - Rejected: Unnecessary persistence; data is read-only for this feature
- **Hardcoded in UI** - Rejected: Violates separation of concerns

**Best Practices**:
- Export typed constant: `export const restaurants: Restaurant[] = [...]`
- Include realistic variety (3-5 restaurants, different cuisines)
- Each restaurant has 5-10 menu items
- Use proper typing to catch data errors early

### 4. Currency Formatting

**Decision**: Use `Intl.NumberFormat` for currency formatting

**Rationale**:
- Native browser API (no dependencies)
- Proper locale handling
- Handles decimal places correctly
- Future-proof for internationalization

**Alternatives Considered**:
- **Manual string formatting** - Rejected: Error-prone, doesn't handle edge cases
- **Third-party library** - Rejected: Overkill for simple formatting need

**Implementation**:
```typescript
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
```

### 5. Empty State Handling

**Decision**: Create reusable `renderEmptyState()` component

**Rationale**:
- Empty states needed in multiple places (no restaurants, no menu items)
- Consistent UX for empty conditions
- Easy to test independently
- Aligns with Bootstrap alert/card patterns

**Best Practices**:
- Use Bootstrap alert component for empty state styling
- Accept message as parameter for reusability
- Include actionable guidance where applicable
- Test empty states explicitly in unit tests

### 6. Testing Strategy

**Decision**: Focus tests on services and utility functions only

**Rationale**:
- Constitution principle V: test business logic, avoid UI tests
- UI rendering is simple DOM manipulation (low risk)
- Business logic (data retrieval, formatting) has higher value/risk ratio
- Vitest fast for pure function testing

**Test Coverage Areas**:
- `restaurantService.ts`: `getAllRestaurants()`, `getRestaurantById()`, `getMenuItems()`
- `formatters.ts`: `formatCurrency()`, `formatRating()`, `formatDeliveryTime()`
- Mock data validation: ensure data structure matches TypeScript interfaces

**Explicitly NOT Testing**:
- DOM rendering (brittle, low value)
- Click handlers (integration-level concern)
- Bootstrap styling (external library)

### 7. View Transition Pattern

**Decision**: Simple state variable + full re-render approach

**Rationale**:
- Minimal state to manage: `currentView` and `selectedRestaurantId`
- Full re-render acceptable for small data sets
- No performance concerns with 3-5 restaurants
- Easy to reason about and debug

**Implementation Pattern**:
```typescript
let appState = {
  currentView: 'list' as 'list' | 'detail',
  selectedRestaurantId: null as string | null,
};

function render() {
  const app = document.getElementById('app')!;
  if (appState.currentView === 'list') {
    app.innerHTML = renderRestaurantList();
  } else {
    app.innerHTML = renderRestaurantDetail(appState.selectedRestaurantId!);
  }
  attachEventListeners();
}
```

**Alternatives Considered**:
- **Virtual DOM library** - Rejected: Overkill for simple 2-view app
- **Template literals with diffing** - Rejected: Unnecessary complexity
- **Show/hide with CSS** - Rejected: Wastes memory keeping both views in DOM

## Summary of Technical Decisions

| Decision Area | Choice | Alternative Rejected | Rationale |
|---------------|--------|---------------------|-----------|
| SPA Pattern | Simple view state + re-render | Router library | 2 views don't need routing |
| Bootstrap | CDN CSS-only | npm package | Only need styles |
| Mock Data | TypeScript constant | JSON file | Type safety + simplicity |
| Currency | Intl.NumberFormat | Manual formatting | Native, robust, i18n-ready |
| Testing | Services + utils only | Include UI tests | Constitution principle V |
| View Transitions | Full re-render | Virtual DOM | Performance acceptable |

## Open Questions

None - all technical decisions finalized based on clear requirements and constitution constraints.
