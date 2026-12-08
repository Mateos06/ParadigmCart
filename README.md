# ParadigmCart

**Shopping Cart & Discount System — Four JavaScript Programming Paradigms**

Programming Languages Paradigms · Metropolitan University of Tirana

**Team:** Mateos Sharka, Renato Zotaj  
**Professor:** Erion Selimi

[Open the standalone offline demo](ParadigmCart_Demo.html) (download and double-click in a browser).

## Purpose

A single shopping cart application, implemented using four different programming styles. All versions operate on the same data, support the same actions and produce the same results. The focus is the programming approach rather than a complex e-commerce platform.

## Run locally

Requirements: Node.js 20+ and a browser. There are no external packages to install.

```bash
npm start
```

Open http://localhost:8000. To run the automated tests:

```bash
npm test
```

Alternatively, serve the project with VS Code Live Server. Use a local HTTP server because the scripts use ES modules. For a no-install presentation, open ParadigmCart_Demo.html directly; regenerate it after editing the source using `npm run build:demo`.

## Features

- Six products in a shared catalog.
- Add products, increase/decrease quantities, remove items, clear cart.
- Automatic tier-based discounts and final price.
- Switch between the four paradigms without losing the cart.
- Live result comparison against the other implementations.
- Demo cart to reproduce the presentation example.

## Architecture and development pipeline

```mermaid
flowchart TD
  A["Catalog + shared UI"] --> B["User selects engine and cart action"]
  B --> C["Imperative"]
  B --> D["Procedural"]
  B --> E["Object-oriented"]
  B --> F["Functional"]
  C --> G["Updated cart + summary"]
  D --> G
  E --> G
  F --> G
  G --> H["Render UI + compare all engines"]
```

| Step | Work | Result |
|---|---|---|
| 1 | Define catalog, actions, discount tiers | Shared contract |
| 2 | Implement HTML/CSS interface | Common shop and cart |
| 3 | Implement imperative and procedural scripts | Explicit flow and reusable procedures |
| 4 | Implement OOP and functional scripts | Classes and pure transformations |
| 5 | Connect engines with UI selector | Interchangeable implementations |
| 6 | Validate individual scenarios and compare engines | Verified identical behavior |
| 7 | Document differences and demonstrate | Final presentation |

## File structure

```text
ParadigmCart/
├── index.html             # Shared interface
├── style.css              # Responsive visual design
├── package.json           # Start and test commands
├── server.js              # Local HTTP server
├── build-preview.js       # Generates offline HTML from the source
├── ParadigmCart_Demo.html # Self-contained demo
├── scripts/
│   ├── catalog.js         # Shared immutable product data
│   ├── imperative.js      # Direct control flow
│   ├── procedural.js      # Reusable procedures
│   ├── oop.js             # Classes and discount polymorphism
│   ├── functional.js      # Pure functions and composition
│   ├── engines.js         # Registry of implementations
│   └── app.js             # UI controller
├── tests/
│   ├── cart.test.js       # Automated logic and equivalence tests
│   └── ui.test.js         # Controller and offline integration tests
├── docs/
│   └── RESULT.md          # Test results and presentation scenario
└── README.md
```

All core cart operations and discount calculations are implemented independently in each of the four engine files. The registry only imports them. The app script connects the shared user interface to whichever engine is selected; it also displays the independently calculated summaries.

## Business rules

| Subtotal | Discount |
|---|---:|
| Less than €100 | 0% |
| €100 to €199.99 | 10% |
| €200 or more | 20% |

Prices and totals are stored in integer cents. Discounts round to the nearest cent. Cart quantities are integers from 1 to 99; setting quantity to 0 removes an item. Adding an existing product increases quantity up to 99. Invalid product IDs and invalid quantities are ignored; clearing returns an empty cart.

## Four independent implementations

Each engine exports the same two functions:

- `update(cart, action)` → returns the next cart snapshot.
- `summarize(cart)` → returns subtotal, discount rate, discount amount, final price and item count.

A cart item is `{ id: "mouse", qty: 2 }`. Actions are `add`, `remove`, `set` and `clear`. Each engine preserves the caller's previous snapshot so switching implementations cannot corrupt the shared UI state.

| Paradigm | Core technique | Important concepts to defend |
|---|---|---|
| Imperative | Explicit loops and assignments | Sequence, selection, iteration, local mutable state |
| Procedural | Small named procedures | Modularity, reusability, separation of responsibilities |
| OOP | CartItem, ShoppingCart and DiscountRule classes | Encapsulation, inheritance, composition, polymorphism |
| Functional | Immutable array transformations | Pure functions, higher-order functions, map/filter/reduce, currying, composition |

Procedural programming is a subtype of imperative programming; functional programming is generally declarative. The distinction here is the primary style emphasized. OOP and procedural code may still use imperative control flow.

### OOP class relationships

```mermaid
classDiagram
  ShoppingCart "1" *-- "*" CartItem
  ShoppingCart --> DiscountCalculator
  DiscountCalculator --> DiscountRule
  DiscountRule <|-- StandardDiscount
  DiscountRule <|-- PremiumDiscount
  class ShoppingCart {
      -items
      addProduct()
      removeProduct()
      changeQuantity()
      summarize()
  }
  class CartItem {
      -qty
      product
      getTotal()
  }
  class DiscountRule {
      rate()
      amount(subtotal)
  }
```

The cart encapsulates its items, and each CartItem validates its quantity. Discount subclasses override rate(), allowing the cart to use the same method regardless of the selected discount tier.

### Proposed team division

| Member | Work |
|---|---|
| Mateos Sharka | Imperative and functional engines, equivalence tests |
| Renato Zotaj | Procedural and object-oriented engines, integration |
| Both | Shared interface, documentation, review, final demonstration |

## Demo

Load the demo cart: keyboard (€50 × 1), mouse (€25 × 2), headphones (€80 × 1).

- Subtotal: €180
- Discount: 10% (€18)
- Final: €162

Add another mouse to reach €205, which unlocks 20% off (final €164). Switch between all four modes and verify the displayed result stays the same. Clear the cart to show the zero-total case.

See [results](docs/RESULT.md) for automated verification.

## Academic scope

No real payments, authentication, database or backend business logic. This is an educational comparison of programming paradigms using a realistic but simple scenario.
