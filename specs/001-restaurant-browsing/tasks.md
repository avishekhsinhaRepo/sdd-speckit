---
description: "Task list for Restaurant Browsing feature implementation"
---

# Tasks: Restaurant Browsing

**Input**: Design documents from `/specs/001-restaurant-browsing/`
**Prerequisites**: plan.md (required), spec.md (required), data-model.md, contracts/, quickstart.md

**Tests**: Per constitution principle V, tests focus on business logic (services, utilities) only. No UI tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `- [ ] [ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- Single project structure: `src/`, `tests/` at repository root
- Paths follow plan.md structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic HTML structure

- [ ] T001 Update index.html with Bootstrap CDN link and app mount point in public/index.html
- [ ] T002 Initialize Vitest configuration in vite.config.ts if not already present
- [ ] T003 Create directory structure: src/types/, src/data/, src/services/, src/ui/, src/utils/, tests/unit/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core type definitions and utilities that MUST be complete before ANY user story implementation

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 [P] Define Restaurant interface in src/types/restaurant.ts (id, name, cuisine, rating?, deliveryTime?, imageUrl?, menuItems[])
- [ ] T005 [P] Define MenuItem interface in src/types/restaurant.ts (id, restaurantId, name, description, price)
- [ ] T006 [P] Define AppState interface in src/types/restaurant.ts (currentView: 'list' | 'detail', selectedRestaurantId: string | null)
- [ ] T007 [P] Implement formatCurrency() function in src/utils/formatters.ts using Intl.NumberFormat
- [ ] T008 [P] Implement formatRating() function in src/utils/formatters.ts (handles undefined → "No rating")
- [ ] T009 [P] Implement formatDeliveryTime() function in src/utils/formatters.ts (handles undefined → "Time varies")
- [ ] T010 Write unit tests for formatCurrency() in tests/unit/formatters.test.ts
- [ ] T011 Write unit tests for formatRating() and formatDeliveryTime() in tests/unit/formatters.test.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Restaurant List (Priority: P1) 🎯 MVP

**Goal**: Display a list of restaurant cards on the home page showing restaurant image at top, followed by name, cuisine, rating, and delivery time

**Independent Test**: Load the home page → Verify at least 3 restaurant cards displayed with images and all required information

**Spec Mapping**: FR-001, FR-002, FR-003, FR-004, FR-005, FR-011 | Acceptance Scenarios 1-5 from US1

### Data & Business Logic

- [ ] T012 [US1] Create mock restaurant data array in src/data/mockRestaurants.ts with at least 3 restaurants
- [X] T013 [US1] Add external image URLs (href to external websites) for each restaurant in src/data/mockRestaurants.ts
- [ ] T014 [US1] Add 5-10 menu items per restaurant in src/data/mockRestaurants.ts
- [ ] T015 [US1] Implement getAllRestaurants() service function in src/services/restaurantService.ts
- [ ] T016 [US1] Write unit tests for getAllRestaurants() in tests/unit/restaurantService.test.ts (verify returns array, non-null)
- [ ] T017 [US1] Write validation tests for mock data structure in tests/unit/mockData.test.ts (type compliance, verify imageUrl included)

### UI Components

- [ ] T018 [P] [US1] Implement renderEmptyState(message) component in src/ui/components.ts (Bootstrap alert)
- [X] T019 [P] [US1] Implement renderRestaurantCard(restaurant) component in src/ui/components.ts (Bootstrap card with image at top, full width, followed by card body with data-restaurant-id attribute)
- [X] T020 [US1] Add image rendering to restaurant card in src/ui/components.ts (use imageUrl if provided, show placeholder if missing)
- [ ] T021 [US1] Implement renderRestaurantList() function in src/ui/restaurantList.ts (calls getAllRestaurants(), handles empty state)
- [ ] T022 [US1] Add formatters to restaurant card rendering (formatRating, formatDeliveryTime) in src/ui/components.ts

### Main App Integration

- [ ] T023 [US1] Initialize appState object in src/main.ts (currentView: 'list', selectedRestaurantId: null)
- [ ] T024 [US1] Implement render() function in src/main.ts (renders list view when currentView === 'list')
- [ ] T025 [US1] Call initial render() on page load in src/main.ts

**Story 1 Acceptance Verification**:
- [ ] Home page displays at least 3 restaurant cards
- [ ] Each card shows restaurant image at the top (full card width)
- [ ] Each card shows name, cuisine, rating, delivery time below the image
- [ ] Cards with missing imageUrl display placeholder image
- [ ] Empty state shows "No restaurants available" when data is empty

---

## Phase 4: User Story 2 - View Restaurant Menu (Priority: P2)

**Goal**: Allow users to click a restaurant card and view its full menu with item descriptions and prices

**Independent Test**: Click any restaurant card → Verify detail view displays with menu items → Click back → Return to list

**Spec Mapping**: FR-006, FR-007, FR-008, FR-009, FR-013 | Acceptance Scenarios 1-4 from US2

### Business Logic

- [ ] T026 [US2] Implement getRestaurantById(id) service function in src/services/restaurantService.ts (returns Restaurant | undefined)
- [ ] T027 [US2] Implement getMenuItems(restaurantId) service function in src/services/restaurantService.ts (returns MenuItem[], empty array if not found)
- [ ] T028 [US2] Write unit tests for getRestaurantById() in tests/unit/restaurantService.test.ts (valid ID, invalid ID)
- [ ] T029 [US2] Write unit tests for getMenuItems() in tests/unit/restaurantService.test.ts (valid ID, invalid ID)

### UI Components

- [ ] T030 [P] [US2] Implement renderMenuItem(item) component in src/ui/components.ts (Bootstrap card with name, description, price)
- [ ] T031 [US2] Implement renderRestaurantDetail(restaurantId) function in src/ui/restaurantDetail.ts (includes back button, restaurant info, menu items)
- [ ] T032 [US2] Handle restaurant not found case in renderRestaurantDetail() in src/ui/restaurantDetail.ts (show error + back button)
- [ ] T033 [US2] Handle empty menu case in renderRestaurantDetail() in src/ui/restaurantDetail.ts (show "No menu items available")
- [ ] T034 [US2] Apply formatCurrency() to menu item prices in renderMenuItem() in src/ui/components.ts

### Navigation & Event Handling

- [ ] T035 [US2] Update render() function to handle detail view in src/main.ts (check currentView === 'detail')
- [ ] T036 [US2] Implement handleRestaurantClick() function in src/main.ts (updates appState, calls render())
- [ ] T037 [US2] Implement handleBackClick() function in src/main.ts (resets appState to list view, calls render())
- [ ] T038 [US2] Attach event listeners using event delegation in src/main.ts (restaurant cards, back button)
- [ ] T039 [US2] Ensure event listeners reattached after each render() in src/main.ts

**Story 2 Acceptance Verification**:
- [ ] Clicking restaurant card navigates to detail view
- [ ] Detail view shows restaurant name and menu items
- [ ] Menu items display name, description, formatted price
- [ ] Back button returns to restaurant list
- [ ] Empty menu shows "No menu items available"
- [ ] Invalid restaurant ID shows error message

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final touches, edge cases, and documentation

- [ ] T040 Add custom CSS overrides in public/styles.css if needed (pointer cursor for cards, spacing adjustments, image aspect ratio)
- [ ] T041 Test empty state: Temporarily empty mockRestaurants array → Verify "No restaurants available" displays
- [ ] T042 Test empty menu: Create restaurant with empty menuItems → Verify "No menu items available" displays
- [ ] T043 Test missing optional fields: Remove rating, deliveryTime, and imageUrl from one restaurant → Verify defaults display ("No rating", "Time varies", placeholder image)
- [ ] T044 Test image loading: Verify external images load correctly on restaurant cards
- [ ] T045 Verify all TypeScript compiles without errors (npm run build)
- [ ] T046 Run all unit tests and verify 100% pass (npm run test)
- [ ] T047 Manual testing: Complete full user flow (view list → verify images → select restaurant → view menu → back → repeat)

---

## Dependencies & Execution Order

### Story Completion Order (by Priority)

1. **Phase 1-2 (Setup + Foundational)** → MUST complete first
2. **Phase 3 (US1: View Restaurant List)** → Can implement and test independently (MVP)
3. **Phase 4 (US2: View Restaurant Menu)** → Depends on US1 being complete
4. **Phase 5 (Polish)** → After US1 and US2 both complete

### Parallel Execution Opportunities

**Within Phase 2 (Foundational)**:
- T004-T006 (type definitions) can be done in parallel
- T007-T009 (formatters) can be done in parallel after types complete
- T010-T011 (formatter tests) can be done immediately after corresponding formatters

**Within Phase 3 (US1)**:
- T018-T019 (components) can be done in parallel after T015 (service) completes
- T016-T017 (tests) can be done in parallel with UI tasks (T018-T022)

**Within Phase 4 (US2)**:
- T030 (renderMenuItem) can be done in parallel with T026-T027 (services)
- T028-T029 (tests) can be done in parallel with UI tasks (T031-T034)

**Between Stories**:
- US1 and US2 cannot be parallelized (US2 depends on US1 for app state and navigation setup)

---

## Implementation Strategy

### MVP Scope (User Story 1 Only)

For fastest value delivery, implement just Phase 1-3:
- Home page displays restaurant list
- Cards show all required information
- Empty state handled
- ~1-1.5 hours implementation time

### Full Feature (Both Stories)

Complete Phases 1-5:
- All acceptance criteria met
- Navigation between views working
- All edge cases handled
- ~2-3 hours implementation time

---

## Testing Summary

**Unit Tests** (Per Constitution Principle V):
- ✅ `formatters.test.ts` - Currency, rating, delivery time formatting
- ✅ `restaurantService.test.ts` - getAllRestaurants, getRestaurantById, getMenuItems
- ✅ `mockData.test.ts` - Data structure validation

**Manual Tests** (Per spec acceptance criteria):
- ✅ User Story 1: View restaurant list, verify cards, test empty state
- ✅ User Story 2: Click restaurant, view menu, navigate back, test edge cases

**Not Tested** (Per Constitution):
- ❌ UI rendering (avoided per principle V: "avoid UI-heavy testing")
- ❌ DOM manipulation
- ❌ Bootstrap styling

---

## Task Summary

- **Total Tasks**: 47
- **Setup (Phase 1)**: 3 tasks
- **Foundational (Phase 2)**: 8 tasks
- **User Story 1 (Phase 3)**: 14 tasks (includes image rendering)
- **User Story 2 (Phase 4)**: 14 tasks
- **Polish (Phase 5)**: 8 tasks

**Parallel Opportunities**: 16 tasks marked with [P] can run in parallel with other tasks in their phase

**Estimated Effort**:
- MVP (Phase 1-3): 1.5-2 hours (includes image implementation)
- Full Feature (Phase 1-5): 2.5-3.5 hours
- Per-task average: 3-5 minutes per task

---

## Success Metrics

**From Spec Success Criteria**:
- SC-001: Restaurant list loads in <1s ✓ (client-side rendering)
- SC-002: Menu view loads in <1s ✓ (client-side rendering)
- SC-003: 100% restaurants display required fields ✓ (tested via T017, T043)
- SC-004: 100% restaurant cards display image ✓ (imageUrl or placeholder via T019, T020)
- SC-005: Single-page navigation ✓ (no page refresh, state management in main.ts)
- SC-006: Prices formatted correctly ✓ (formatCurrency utility + tests)
- SC-007: Empty states clear and informative ✓ (renderEmptyState component)

**Implementation Complete When**:
- ✅ All 47 tasks checked off
- ✅ All unit tests pass (npm run test)
- ✅ TypeScript compiles without errors
- ✅ Manual acceptance verification passes for both user stories
- ✅ Restaurant images display correctly from external URLs
- ✅ Edge cases handled gracefully (empty data, missing fields, missing images)
