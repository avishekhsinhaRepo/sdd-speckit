# Implementation Plan: Cart Management

**Branch**: `002-cart-management` | **Date**: 2026-03-19 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-cart-management/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Enable users to add menu items to a shopping cart, adjust quantities (1-99), remove items, view cart contents with calculated totals, and navigate between restaurant browsing and cart views. Implementation uses vanilla TypeScript with cart state management, localStorage for persistence, automatic subtotal/total calculation with 2-decimal precision, and modular cart service layer. Cart supports items from multiple restaurants in a single session.

## Technical Context

**Language/Version**: TypeScript 5.9.3 (via Vite)  
**Primary Dependencies**: Bootstrap 5.x (CSS only), Vite 8.0.0, Vitest 4.1.0  
**Storage**: localStorage for cart persistence across page reloads, falls back to empty cart on errors  
**Testing**: Vitest for unit tests  
**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: Single-page web application (demo/educational)  
**Performance Goals**: <100ms cart updates (add/update/remove operations), instant UI feedback for all cart operations  
**Constraints**: No frameworks (React/Vue/Angular), no backend/APIs, no checkout/payment processing, cart data stored client-side only  
**Scale/Scope**: Demo application with ~10-20 cart items max, quantities 1-99 per item, single cart per browser session

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I: Simplicity Over Completeness
✅ **PASS** - Feature scope is minimal: add, view, update, remove cart items with total calculation. No checkout, payments, promo codes, or complex cart rules. Uses simple in-memory state + localStorage persistence.

### Principle II: Spec-Driven Development (NON-NEGOTIABLE)
✅ **PASS** - Complete specification created and validated (16/16 checklist items passed) before planning phase. This plan derives directly from spec.md with clear traceability to functional requirements.

### Principle III: Incremental & Independent Features
✅ **PASS** - Feature has four independently implementable user stories:
- P1: Add Items to Cart (core functionality, can be built and tested independently)
- P2: View Cart Contents (depends on P1, adds standalone value)
- P3: Update Item Quantities (enhances P2, can be tested independently)
- P4: Remove Items from Cart (enhances P2/P3, delivers independent value)

### Principle IV: Modular Architecture
✅ **PASS** - Plan follows modular structure: types/, services/, ui/ separation. Cart service handles business logic (add, update, remove, calculate), UI renders cart view, utilities handle storage and formatting. Each module has single responsibility.

### Principle V: Test Business Logic
✅ **PASS** - Testing plan focuses on cart business logic: add item (new vs existing), quantity updates, removal, subtotal/total calculations, localStorage persistence. UI rendering tests avoided per constitution. ~15 unit tests planned for cart operations.

### Technology Stack Compliance
✅ **PASS** - Uses required stack: Vite, vanilla TypeScript, Bootstrap, Vitest, mock data + localStorage only.

### Development Constraints Compliance
✅ **PASS** - Explicitly excludes all prohibited features: no checkout, payments, authentication, order submission, or backend integration.

**Gate Result**: ✅ ALL CHECKS PASSED - Proceed to Phase 0

## Project Structure

### Documentation (this feature)

```text
specs/002-cart-management/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── types/
│   ├── restaurant.ts          # Restaurant and MenuItem interfaces (existing)
│   └── cart.ts                # NEW: CartItem and Cart TypeScript interfaces
├── data/
│   └── mockRestaurants.ts     # Mock restaurant data (existing)
├── services/
│   ├── restaurantService.ts   # Restaurant data retrieval (existing)
│   └── cartService.ts         # NEW: Cart operations (add, update, remove, calculate)
├── ui/
│   ├── restaurantList.ts      # Restaurant list view (existing)
│   ├── restaurantDetail.ts    # Restaurant menu view (existing, will add "Add to Cart" buttons)
│   ├── components.ts          # Reusable UI components (existing)
│   ├── cartView.ts            # NEW: Cart view rendering
│   └── cartIndicator.ts       # NEW: Cart count badge rendering
├── utils/
│   ├── formatters.ts          # Currency/rating formatters (existing)
│   └── storage.ts             # NEW: localStorage wrapper for cart persistence
└── main.ts                    # App entry point (existing, will add cart view routing)

tests/
└── unit/
    ├── restaurantService.test.ts   # Existing tests
    ├── formatters.test.ts          # Existing tests
    ├── mockData.test.ts            # Existing tests
    ├── cartService.test.ts         # NEW: Tests for cart operations
    ├── storage.test.ts             # NEW: Tests for localStorage wrapper
    └── calculations.test.ts        # NEW: Tests for cart total calculations

public/
├── index.html                 # Main HTML (existing, will add cart nav button)
└── styles.css                 # Custom styles (existing)
```

**Structure Decision**: Single project structure (Option 1) selected. This is a simple web application with no backend. New cart-specific code follows existing modular organization: cart types in `types/`, cart business logic in `services/`, cart UI in `ui/`, storage helpers in `utils/`. This maintains Constitutional Principle IV (Modular Architecture) by keeping cart logic separate from restaurant browsing logic while reusing shared infrastructure (formatters, main app routing).

## Complexity Tracking

No constitutional violations - this section is empty per design.

---

## Phase 0: Research Complete

✅ **Research document created**: [research.md](research.md)

**Key Technical Decisions**:
1. Cart state management: Singleton in-memory + localStorage sync
2. Persistence: JSON serialization with schema validation
3. Currency calculation: Native JavaScript numbers with toFixed(2)
4. Cart indicator: Bootstrap badge with item count
5. Multi-restaurant: Allowed (simplified demo behavior)
6. Quantity limits: 1-99 range with clamping
7. Empty state: Dedicated component with CTA

**All NEEDS CLARIFICATION items resolved**: None present in Technical Context

---

## Phase 1: Design Complete

✅ **Data model defined**: [data-model.md](data-model.md)
- CartItem interface (8 fields)
- Cart interface (3 fields)
- Derived operations documented

✅ **Service contracts defined**: [contracts/cart-service.md](contracts/cart-service.md)
- Cart service: 7 public functions
- Storage utilities: 3 functions
- Test requirements: ~15 unit tests

✅ **UI contracts defined**: [contracts/ui-rendering.md](contracts/ui-rendering.md)
- Cart view rendering: 3 functions
- Cart indicator: 1 function
- Restaurant detail extension: Add to Cart buttons
- Main app integration: View routing + event handlers

✅ **Quickstart guide created**: [quickstart.md](quickstart.md)
- 8 implementation phases
- Step-by-step code examples
- Testing checklist

✅ **Agent context updated**: GitHub Copilot context file updated with Cart Management technologies

---

## Constitution Check: Post-Design Re-Evaluation

*GATE: Re-check after Phase 1 design.*

### Principle I: Simplicity Over Completeness
✅ **PASS** - Design maintains simplicity:
- No complex state management (simple singleton cart object)
- No external libraries (uses native JavaScript + localStorage)
- No overengineering (direct cart operations, no repository pattern)
- Clear separation of concerns (types, services, UI, utilities)

### Principle II: Spec-Driven Development (NON-NEGOTIABLE)
✅ **PASS** - Design fully derived from spec:
- All 16 functional requirements mapped to implementation
- Data models match spec TypeScript interfaces
- Service functions align with acceptance criteria
- No scope creep (checkout/payment excluded per spec)

### Principle III: Incremental & Independent Features
✅ **PASS** - Implementation plan supports incremental delivery:
- Phase structure allows building P1→P2→P3→P4 independently
- Each phase is testable in isolation
- Core functionality (add to cart) deliverable before enhancements (update/remove)

### Principle IV: Modular Architecture
✅ **PASS** - Design enforces modular structure:
- New modules: `cart.ts`, `cartService.ts`, `cartView.ts`, `cartIndicator.ts`, `storage.ts`
- Clear responsibilities: types (data), services (business logic), UI (rendering), utils (persistence)
- No circular dependencies
- Reuses existing infrastructure (formatters, components)

### Principle V: Test Business Logic
✅ **PASS** - Testing plan targets business logic:
- 11 cartService tests (add, update, remove, calculate)
- 5 storage tests (save, load, validation)
- Calculation precision tests (floating-point edge cases)
- UI rendering tests avoided per constitution

### Technology Stack Compliance
✅ **PASS** - Design uses required stack:
- TypeScript for all new modules
- Bootstrap for cart UI styling
- Vitest for unit tests
- localStorage for persistence (no backend)

### Development Constraints Compliance
✅ **PASS** - Design respects constraints:
- No frameworks used (vanilla TypeScript)
- No backend/APIs (localStorage only)
- No prohibited features (checkout, payments, auth)
- Simple, demo-friendly implementation

**Gate Result**: ✅ ALL CHECKS PASSED - Design approved, ready for `/speckit.tasks`

---

## Plan Summary

**Status**: ✅ COMPLETE  
**Branch**: `002-cart-management`  
**Artifacts Generated**:
- ✅ plan.md (this file)
- ✅ research.md (Phase 0)
- ✅ data-model.md (Phase 1)
- ✅ contracts/cart-service.md (Phase 1)
- ✅ contracts/ui-rendering.md (Phase 1)
- ✅ quickstart.md (Phase 1)
- ✅ Agent context updated

**Next Command**: `/speckit.tasks` to generate task breakdown for implementation

**Implementation Estimate**: 
- New Files: 7 (cart.ts, cartService.ts, storage.ts, cartView.ts, cartIndicator.ts + 3 test files)
- Modified Files: 3 (main.ts, restaurantDetail.ts, index.html)
- Unit Tests: ~16 tests across 3 test files
- Estimated Effort: 4-6 hours for experienced TypeScript developer

**Key Design Highlights**:
- Simple singleton cart with automatic persistence
- Modular service layer (add, update, remove, calculate operations)
- localStorage with graceful error handling
- Bootstrap-styled cart UI with quantity controls
- Cart indicator badge with live updates
- Supports multi-restaurant cart (demo behavior)
- Quantity clamping (1-99 range)
- Floating-point precision handling for currency
