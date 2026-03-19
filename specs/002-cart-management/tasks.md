# Tasks: Cart Management

**Feature Branch**: `002-cart-management`  
**Date**: 2026-03-19  
**Input**: Design documents from `/specs/002-cart-management/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `- [ ] [ID] [P?] [Story?] Description with file path`

- **Checkbox**: `- [ ]` (markdown checkbox) - REQUIRED for all tasks
- **Task ID**: T001, T002, T003... (sequential execution order) - REQUIRED
- **[P] marker**: Include ONLY if task is parallelizable (different files, no dependencies)
- **[Story] label**: [US1], [US2], [US3], [US4] - REQUIRED for user story phase tasks
- **Description**: Clear action with exact file path

## Path Conventions

All paths relative to repository root:
- Source: `src/types/`, `src/services/`, `src/ui/`, `src/utils/`
- Tests: `tests/unit/`
- Public: `index.html`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize cart-related types and utilities that all user stories depend on

- [X] T001 Create CartItem and Cart TypeScript interfaces in src/types/cart.ts
- [X] T002 Update AppState interface to include 'cart' view in src/types/restaurant.ts
- [X] T003 [P] Create localStorage wrapper utilities in src/utils/storage.ts (saveCart, loadCart, clearCartStorage functions)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core cart service infrastructure that MUST be complete before user stories can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Create cart service singleton with initializeCart() and getCart() in src/services/cartService.ts
- [X] T005 Implement calculateCartTotal() function in src/services/cartService.ts
- [X] T006 Implement calculateItemCount() function in src/services/cartService.ts
- [X] T007 [P] Write unit tests for storage utilities (saveCart, loadCart, schema validation) in tests/unit/storage.test.ts
- [X] T008 [P] Write unit tests for cart calculation functions in tests/unit/calculations.test.ts

**Checkpoint**: Foundation ready - cart state management and calculations working, user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Add Items to Cart (Priority: P1) 🎯 MVP

**Goal**: Enable users to add menu items to their shopping cart with automatic quantity increment for duplicate items and cart indicator updates

**Independent Test**: View restaurant menu, click "Add to Cart" buttons, verify items appear in cart and cart indicator badge shows correct count

### Implementation for User Story 1

- [X] T009 [US1] Implement addItemToCart() function in src/services/cartService.ts with duplicate detection logic
- [X] T010 [US1] Add cart indicator rendering function in src/ui/cartIndicator.ts
- [X] T011 [US1] Add "Add to Cart" button to menu item cards in src/ui/restaurantDetail.ts
- [X] T012 [US1] Add cart navigation button with count badge to index.html navigation area
- [X] T013 [US1] Initialize cart from localStorage on app start in src/main.ts
- [X] T014 [US1] Add click handler for "Add to Cart" buttons in src/main.ts event delegation
- [X] T015 [US1] Update cart indicator after adding items in src/main.ts
- [X] T016 [US1] Write unit tests for addItemToCart() with new items in tests/unit/cartService.test.ts
- [X] T017 [US1] Write unit tests for addItemToCart() with duplicate items in tests/unit/cartService.test.ts
- [X] T018 [US1] Write unit tests for cart total and item count calculations in tests/unit/cartService.test.ts

**Checkpoint**: At this point, users can add items to cart, see cart indicator update, and cart persists to localStorage. User Story 1 is fully functional and independently testable.

---

## Phase 4: User Story 2 - View Cart Contents (Priority: P2)

**Goal**: Enable users to view all cart items with details (name, restaurant, price, quantity, subtotal) and see the total price

**Independent Test**: Add items to cart, navigate to cart view, verify all items and total are displayed correctly with empty state when cart is empty

### Implementation for User Story 2

- [X] T019 [US2] Create renderCartView() function in src/ui/cartView.ts for displaying cart items and total
- [X] T020 [US2] Create renderCartItem() function in src/ui/cartView.ts for individual cart item rows
- [X] T021 [US2] Create renderEmptyCartState() function in src/ui/cartView.ts using existing renderEmptyState component
- [X] T022 [US2] Add cart view routing to navigateToCart() in src/main.ts
- [X] T023 [US2] Add click handler for "View Cart" button in src/main.ts event delegation
- [X] T024 [US2] Add click handler for "Continue Shopping" button in src/main.ts event delegation to return to restaurant list
- [ ] T025 [US2] Test cart view displays all items with correct restaurant names, item names, prices, quantities, and subtotals
- [ ] T026 [US2] Test cart view displays correct total (sum of all subtotals) with currency formatting
- [ ] T027 [US2] Test empty cart state displays "Your cart is empty" message with "Continue Shopping" button

**Checkpoint**: At this point, users can view complete cart contents with all details, see accurate totals, and navigate back to shopping. User Story 2 is fully functional and independently testable.

---

## Phase 5: User Story 3 - Update Item Quantities (Priority: P3)

**Goal**: Enable users to increase/decrease cart item quantities with automatic subtotal/total recalculation and item removal when quantity reaches zero

**Independent Test**: Open cart view, click +/- buttons on items, verify quantities change, subtotals update, totals recalculate correctly, and items are removed at quantity 0

### Implementation for User Story 3

- [X] T028 [US3] Implement updateCartItemQuantity() function with quantity clamping (1-99) in src/services/cartService.ts
- [X] T029 [US3] Handle quantity 0 as item removal in updateCartItemQuantity() function in src/services/cartService.ts
- [X] T030 [US3] Add data-action="increment" click handler in src/main.ts event delegation
- [X] T031 [US3] Add data-action="decrement" click handler in src/main.ts event delegation
- [X] T032 [US3] Update cart view and indicator after quantity changes in src/main.ts
- [X] T033 [US3] Write unit tests for updateCartItemQuantity() increasing quantity in tests/unit/cartService.test.ts
- [X] T034 [US3] Write unit tests for updateCartItemQuantity() decreasing quantity in tests/unit/cartService.test.ts
- [X] T035 [US3] Write unit tests for quantity clamping to 1-99 range in tests/unit/cartService.test.ts
- [X] T036 [US3] Write unit tests for quantity 0 removal behavior in tests/unit/cartService.test.ts
- [ ] T037 [US3] Test subtotal recalculation (price × quantity) after quantity changes
- [ ] T038 [US3] Test cart total recalculation after quantity changes

**Checkpoint**: At this point, users can adjust item quantities with live updates to subtotals and totals, and items are automatically removed when decremented to zero. User Story 3 is fully functional and independently testable.

---

## Phase 6: User Story 4 - Remove Items from Cart (Priority: P4)

**Goal**: Enable users to remove cart items immediately with a dedicated "Remove" button, triggering total recalculation and empty state display when last item removed

**Independent Test**: Open cart view with items, click "Remove" buttons, verify items disappear immediately, totals update, and empty state displays when cart becomes empty

### Implementation for User Story 4

- [X] T039 [US4] Implement removeCartItem() function in src/services/cartService.ts
- [X] T040 [US4] Add data-action="remove" click handler in src/main.ts event delegation
- [X] T041 [US4] Update cart view and indicator after item removal in src/main.ts
- [X] T042 [US4] Write unit tests for removeCartItem() in tests/unit/cartService.test.ts
- [X] T043 [US4] Write unit tests for removing last item returns empty cart state in tests/unit/cartService.test.ts
- [ ] T044 [US4] Test cart total recalculates correctly after item removal

**Checkpoint**: At this point, users can remove items with one click, see immediate updates, and empty cart state displays when all items removed. User Story 4 is fully functional and independently testable.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Edge case handling, validation, error scenarios, and final integration testing

- [X] T045 [P] Implement clearCart() function for resetting cart state in src/services/cartService.ts
- [ ] T046 [P] Add console logging for cart operations (add, update, remove) in src/services/cartService.ts
- [ ] T047 Test localStorage quota exceeded scenario (graceful fallback to in-memory cart)
- [ ] T048 Test corrupt localStorage data handling (auto-clear and initialize empty cart)
- [ ] T049 Test cart persistence across page reloads (refresh page, verify cart contents restored)
- [ ] T050 Test multi-restaurant cart support (add items from different restaurants, verify all displayed)
- [ ] T051 Test floating-point precision for currency (e.g., 3 × $3.33 = $9.99)
- [ ] T052 Test large quantity calculations (e.g., 99 × $99.99 = $9899.01)
- [ ] T053 Test cart indicator updates synchronously with all operations (add, update, remove)
- [ ] T054 Test "Add to Cart" button shows brief "Added!" feedback (optional enhancement)
- [ ] T055 Verify all acceptance criteria from spec.md are met (16 functional requirements)

---

## Dependencies Summary

**User Story Independence**:
- ✅ US1 (Add Items) - Can be implemented and tested after Phase 2 (foundational)
- ✅ US2 (View Cart) - Depends on US1 (needs items in cart) but adds standalone value
- ✅ US3 (Update Quantities) - Depends on US2 (needs cart view) but independently testable
- ✅ US4 (Remove Items) - Depends on US2 (needs cart view) but independently testable

**Sequential Dependencies**:
```
Phase 1 (Setup) → Phase 2 (Foundational) → Phases 3-6 (User Stories) → Phase 7 (Polish)
                                          ↓
                                    US1 is MVP baseline
                                    US2, US3, US4 can proceed independently after US1
```

**Parallel Execution Opportunities**:

Within Phase 1:
- T001, T002, T003 can all run in parallel (different files)

Within Phase 2:
- T007 (storage tests) || T008 (calculation tests)

Within US1:
- T016, T017, T018 (unit tests can be written in parallel)

Within Phase 7:
- T045 (clearCart) || T046 (logging) can be implemented in parallel
- T047-T054 (all tests can run in parallel)

---

## Testing Strategy

**Unit Tests** (Vitest):
- Cart service: 11 tests (add, update, remove, calculate operations)
- Storage utilities: 5 tests (save, load, validation, error handling)
- Calculation precision: 2 tests (floating-point edge cases)
- **Total**: ~18 unit tests across 2 test files

**Manual Acceptance Tests** (per user story):
- US1: Add items, verify cart indicator, check localStorage persistence
- US2: Navigate to cart, verify display, test empty state
- US3: Click +/- buttons, verify quantity/total updates, test boundary conditions
- US4: Click Remove, verify immediate deletion, test empty state transition

**Edge Case Tests**:
- Empty cart scenarios
- Quantity limits (1-99 clamping)
- localStorage errors (disabled, quota exceeded, corrupt data)
- Multi-restaurant cart
- Floating-point precision

---

## Implementation Estimate

**Total Tasks**: 55 tasks across 7 phases

**Breakdown by Phase**:
- Phase 1 (Setup): 3 tasks
- Phase 2 (Foundational): 5 tasks
- Phase 3 (US1): 10 tasks
- Phase 4 (US2): 9 tasks
- Phase 5 (US3): 11 tasks
- Phase 6 (US4): 6 tasks
- Phase 7 (Polish): 11 tasks

**Files to Create**: 7 new files (5 source + 2 test)  
**Files to Modify**: 3 existing files  
**Estimated Effort**: 4-6 hours for experienced TypeScript developer

**MVP Scope** (Minimal Viable Product):
- Phase 1 (Setup): Required
- Phase 2 (Foundational): Required
- Phase 3 (US1 - Add Items): Required - This is the MVP baseline
- Phase 4-7: Incremental enhancements (can be delivered separately)

---

## Acceptance Criteria Mapping

All 16 functional requirements from spec.md mapped to tasks:

| Requirement | Task(s) | Status |
|-------------|---------|--------|
| FR-001: Add to Cart buttons | T011 | US1 |
| FR-002: Add items to cart | T009 | US1 |
| FR-003: Increment quantity for duplicates | T009, T017 | US1 |
| FR-004: Cart indicator | T010, T015 | US1 |
| FR-005: Navigate to cart | T012, T022, T023 | US1, US2 |
| FR-006: Display cart items | T019, T020 | US2 |
| FR-007: Display cart total | T019 | US2 |
| FR-008: +/- buttons | T030, T031 | US3 |
| FR-009: Remove at quantity 0 | T029, T036 | US3 |
| FR-010: Remove button | T040 | US4 |
| FR-011: Auto-recalculate | T005, T006, T032, T037, T038 | All |
| FR-012: Empty cart state | T021, T027 | US2 |
| FR-013: In-memory persistence | T003, T004, T013 | Setup/US1 |
| FR-014: Quantity 1-99 | T028, T035 | US3 |
| FR-015: Multi-restaurant support | T050 | Polish |
| FR-016: No checkout | N/A | Out of scope |

---

## Next Steps

1. **Start with Phase 1**: Create types and storage utilities
2. **Complete Phase 2**: Build cart service foundation
3. **Implement US1 (MVP)**: Add items to cart functionality
4. **Iterate on US2-US4**: Add view, update, remove capabilities
5. **Polish with Phase 7**: Edge cases and final testing

**Ready to begin implementation**: All design artifacts complete, tasks clearly defined, dependencies mapped.
