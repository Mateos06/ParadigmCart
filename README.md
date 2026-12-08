<div align="center">

# 🛒 ParadigmCart

### One cart. Four ways to code.

A shopping cart and discount system built four times in JavaScript.<br>
Switch the programming style. Keep the cart. Compare the results.

![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?logo=javascript&logoColor=171717)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-417E38?logo=nodedotjs&logoColor=white)
![Dependencies](https://img.shields.io/badge/Dependencies-0-2768B5)

**[Try it locally](#run-it) · [Follow the data](#follow-the-data) · [Compare the code](#four-approaches-one-contract) · [Explore the discounts](#discounts-you-can-see)**

</div>

| Build your setup | Listen, work, play |
|:---:|:---:|
| <img src="https://images.unsplash.com/photo-1723201977801-788506bb8d99?auto=format&fit=crop&w=900&h=440&q=80" width="460" alt="Desk setup with a monitor, speaker, headphones and keyboard"> | <img src="https://images.unsplash.com/photo-1613732814108-dbbd3dfce162?auto=format&fit=crop&w=900&h=440&q=80" width="460" alt="Headphones beside a keyboard and mouse on a desk"> |

<sub>Illustrative photography, not application screenshots. Photos by [Lasse Jensen](https://unsplash.com/photos/a-computer-desk-with-a-monitor-keyboard-mouse-and-headphones-YhKpsFyH4AY) and [Nubelson Fernandes](https://unsplash.com/photos/black-headphones-on-black-computer-keyboard-OwkVgNw4oD4) on Unsplash. The application uses SVG product icons.</sub>

## What is the experiment?

Can four different programming styles solve the same problem and still agree on every result? ParadigmCart makes that comparison visible through a shared interface and four independent cart engines.

- **Shop:** browse six products, add items, adjust quantities, remove products or clear the cart.
- **Switch:** move between imperative, procedural, object-oriented and functional implementations without losing cart data.
- **Watch:** totals, discount tiers and the progress indicator update as the cart changes.
- **Compare:** a live table recalculates the current cart with all four engines and reports whether their summaries match.

Built with HTML, CSS and native JavaScript modules, with no external packages to install.

## Run it

Requires **Node.js 20+** and a modern browser. From the project directory:

```bash
npm start
```

Open **[localhost:8000](http://localhost:8000)**.

**Prefer an offline presentation?** Download [ParadigmCart_Demo.html](ParadigmCart_Demo.html) and double-click it to open in your browser. The modular source needs a local HTTP server; the standalone demo does not.

## Follow the data

[![Animated flow: a cart action reaches the selected engine, updates the cart and feeds four independent summary calculations before comparison](https://mermaid.ink/svg/pako:eJx1lE2PmzAQhv_KyHtpVaLwET6WQ7VfihSpUqLd3mAPgz3e0BqMjNm0ivLfK0gCzYHj-JnnnfHBPjKuBbGUSaUPfI_Gws-nvAZ4zHL2KAQswVClPwmW0JKFJXBFaHL2DuQ9LBbf4SnL2Rsp4pYEUP1R1pRC1wi09IWjsQ4gt6Wuv-bsvQ9-AvIH8bkX92hIQN8HbY1Nu9f20vcMFAx9myxnm6ohg7b8pImuBrrLcrYzmpPoDKqJhgPdZjnbFr-I24U2JdWWxNQSDS3rLGfrrh52HAM2QPFAX7OcPeuqQUMgdWeg7aoKTUktfANDtSBzUXZAyVnpqy3Q_VStgTx3Ksl7OALWZYX90BRapQ9wGog_S4JZspol4SyJZkk8S5JZcj9LPHcOcYVt-0ISBEnslAVZKpXeyVDGsnBaa_RvSu8Sfl8gOVwrbdI7Lwri8AoXh1LYfeo3f27iCtXRJYti6Uk5ZvlxlBThbdaNilVB5rqHlK6YXEzCwguubuwHhctv3KYzjRoHEyX_DY7CVcTHwSvfxyS6kT8MUX11PRkSH10viHnkXl23CN1AjC5shutO9e58h-lge1lsOlk7r-d5zGEVmQpLwdIjs3uq-n-gps4aVMyZfoQe722lfmBBqmWpRNXS6eQw7Kx--1tzllrTkcPOr_6lxA-D1fnw9A_wf28e?bgColor=!ffffff)](https://mermaid.live/edit#pako:eJx1lE2PmzAQhv_KyHtpVaLwET6WQ7VfihSpUqLd3mAPgz3e0BqMjNm0ivLfK0gCzYHj-JnnnfHBPjKuBbGUSaUPfI_Gws-nvAZ4zHL2KAQswVClPwmW0JKFJXBFaHL2DuQ9LBbf4SnL2Rsp4pYEUP1R1pRC1wi09IWjsQ4gt6Wuv-bsvQ9-AvIH8bkX92hIQN8HbY1Nu9f20vcMFAx9myxnm6ohg7b8pImuBrrLcrYzmpPoDKqJhgPdZjnbFr-I24U2JdWWxNQSDS3rLGfrrh52HAM2QPFAX7OcPeuqQUMgdWeg7aoKTUktfANDtSBzUXZAyVnpqy3Q_VStgTx3Ksl7OALWZYX90BRapQ9wGog_S4JZspol4SyJZkk8S5JZcj9LPHcOcYVt-0ISBEnslAVZKpXeyVDGsnBaa_RvSu8Sfl8gOVwrbdI7Lwri8AoXh1LYfeo3f27iCtXRJYti6Uk5ZvlxlBThbdaNilVB5rqHlK6YXEzCwguubuwHhctv3KYzjRoHEyX_DY7CVcTHwSvfxyS6kT8MUX11PRkSH10viHnkXl23CN1AjC5shutO9e58h-lge1lsOlk7r-d5zGEVmQpLwdIjs3uq-n-gps4aVMyZfoQe722lfmBBqmWpRNXS6eQw7Kx--1tzllrTkcPOr_6lxA-D1fnw9A_wf28e)

*Animated architecture — click the diagram to open its interactive Mermaid editor, where you can zoom, pan and explore it.*

An action goes through the selected engine's `update()` function. The resulting cart is then passed to **all four** `summarize()` functions, and the interface compares their outputs. Switching engines changes which implementation handles the next action while preserving the cart.

<details>
<summary><strong>Expand the architecture diagram</strong></summary>

```mermaid
flowchart TD
    A["Add / remove / change quantity / clear"] --> U["Selected engine: update(cart, action)"]
    U --> C["Updated cart snapshot"]
    C --> I["Imperative<br/>summarize(cart)"]
    C --> P["Procedural<br/>summarize(cart)"]
    C --> O["Object-oriented<br/>summarize(cart)"]
    C --> F["Functional<br/>summarize(cart)"]
    I --> R["Render totals + compare summaries"]
    P --> R
    O --> R
    F --> R
    classDef imperative fill:#e7f1ff,stroke:#2768b5,color:#183957
    classDef procedural fill:#fff0df,stroke:#a85b13,color:#694018
    classDef oop fill:#eee8ff,stroke:#6546c5,color:#413078
    classDef functional fill:#e1f5ec,stroke:#137c60,color:#15513f
    class I imperative
    class P procedural
    class O oop
    class F functional
```

The interface compares summaries for the current cart. Automated tests additionally check that all four engines produce matching cart states after the same sequence of actions.

</details>

## Four approaches, one contract

| Approach | How it solves the problem | Explore the implementation |
|---|---|---|
| **Imperative** | Explicit loops, conditions and assignments describe each step. | [imperative.js](scripts/imperative.js) |
| **Procedural** | Small, named procedures separate adding, removing, pricing and discounts. | [procedural.js](scripts/procedural.js) |
| **Object-oriented** | Objects own state and behavior; discount subclasses provide different rates. | [oop.js](scripts/oop.js) |
| **Functional** | Pure functions transform immutable snapshots using `map`, `filter`, `reduce`, currying and composition. | [functional.js](scripts/functional.js) |

These styles overlap: procedural programming is a form of imperative programming, and object methods can use imperative control flow. Each version emphasizes a different way to organize the same behavior.

### Same action, four styles

Starting with `[{ id: "mouse", qty: 1 }]`, each engine handles `{ type: "add", id: "mouse" }` and returns `[{ id: "mouse", qty: 2 }]`. These shortened excerpts focus on the add operation; each engine also validates input and preserves the original cart snapshot.

| Approach | Example of adding one mouse |
|---|---|
| **Imperative** | `if (index === -1) next.push({ id: "mouse", qty: 1 });`<br>`else if (next[index].qty < MAX_QUANTITY) next[index].qty++;` |
| **Procedural** | `addProduct(next, "mouse");`<br>The named procedure finds the item and changes or adds it. |
| **Object-oriented** | `model.addProduct("mouse");`<br>The `ShoppingCart` object owns the cart items and updates them. |
| **Functional** | `addProduct("mouse")(cart);`<br>The curried function returns a new cart using immutable array transformations. |

The result is the same in every row. The comparison is about where the logic lives and how each style expresses the change.

<details>
<summary><strong>Explore the shared engine API</strong></summary>

Every engine exports two functions and preserves the caller's previous cart snapshot:

```js
update(cart, action) // Returns the next cart snapshot
summarize(cart)     // Returns subtotal, rate, discount, total and count
```

```js
// Cart: an array of product IDs and quantities
const cart = [{ id: "mouse", qty: 2 }];

// Supported actions
const actions = [
  { type: "add", id: "mouse" },
  { type: "set", id: "mouse", qty: 3 },
  { type: "remove", id: "mouse" },
  { type: "clear" }
];

// summarize(cart) returns this (€25 × 2), with money in cents
const summary = {
  subtotal: 5000, rate: 0, discount: 0, total: 5000, count: 2
};
```

The [registry](scripts/engines.js) imports the implementations. The [UI controller](scripts/app.js) connects them to the interface; each engine implements its own cart and discount logic.

</details>

<details>
<summary><strong>Look inside the object-oriented engine</strong></summary>

```mermaid
classDiagram
    ShoppingCart "1" *-- "0..*" CartItem : contains
    ShoppingCart ..> DiscountCalculator : selects a rule
    DiscountCalculator ..> DiscountRule : returns a rule
    DiscountRule <|-- StandardDiscount
    DiscountRule <|-- PremiumDiscount
    class ShoppingCart {
        -items
        addProduct(id)
        removeProduct(id)
        changeQuantity(id, qty)
        summarize()
    }
    class CartItem {
        -qty
        getTotal()
    }
    class DiscountRule {
        rate()
        amount(subtotal)
    }
    class StandardDiscount {
        rate()
    }
    class PremiumDiscount {
        rate()
    }
```

`ShoppingCart` encapsulates its items. `DiscountCalculator` selects a rule based on the subtotal, and the cart calls the same `rate()` and `amount()` methods for every tier: a concrete example of polymorphism. `DiscountRule` gives 0%, `StandardDiscount` gives 10%, and `PremiumDiscount` gives 20%.

</details>

## Discounts you can see

| Cart subtotal | Discount | Example |
|---|---:|---|
| Below €100 | **0%** | €90 → €90 |
| €100–€199.99 | **10%** | €180 → €162 |
| €200 or more | **20%** | €205 → €164 |

```mermaid
xychart-beta
    title "What you pay after the discount"
    x-axis "Cart subtotal (EUR)" ["90", "100", "180", "200", "205", "300"]
    y-axis "Final price (EUR)" 0 --> 300
    bar [90, 90, 162, 160, 164, 240]
```

Each bar shows the final price for the subtotal below it. The discount applies to the **whole subtotal**, so crossing €200 can lower the final price even as the subtotal increases.

Prices use integer cents; discount amounts round to the nearest cent. Quantities range from **1 to 99**; setting a quantity to **0** removes the item. Invalid product IDs and invalid quantity changes are ignored.

### A one-minute walkthrough

The app opens with the demo cart already loaded. Use **Load demo cart** to restore it at any time.

[![Animated discount walkthrough: EUR180 subtotal gives EUR162 after 10 percent off; adding a mouse raises the subtotal to EUR205 and unlocks 20 percent off for a EUR164 final price](https://mermaid.ink/svg/pako:eJx9kk9PwzAMxb-KlYkTnWjSdZ0ihNgYnBCHIU4rh_xxWEWaoDRloGnfHdF1mxCMo_2ef36WvCHKayScGOvXaiVChPtF6QCmy5LMsfagRIgcbp8WQCcpNK2MPgp7KcPFFU3PQFeN8q2LHBrxjr2vU-8qJ2w_OWYleQak18PhFcyWJZlqDd4h1L5tsLOfd06Wl-T5e_8MkHXum2VJHnB92LwjsjTvptjfEUb0d4RRT0Z6vQHhqlrEyjsOjfVr2HYKO6UoK5pmjgakbRFMZS0fYGGoMUkTg39FPmDFeCLzRHnrAx_QcVbksheH60rHFWdvHz9YLwHR7WHU5KgOMJoVapzuYanM00z_DxO1xNDDjDGpPiYTk1zSbA8rWCZTdRoG0-7IYz3bsY-Nm11ykpAaQy0qTfiGxBXW33_ksI1BWLJNiGijf_x0ivAYWkxI-6ZFxHklXoKod83tF95tzw4?bgColor=!ffffff)](https://mermaid.live/edit#pako:eJx9kk9PwzAMxb-KlYkTnWjSdZ0ihNgYnBCHIU4rh_xxWEWaoDRloGnfHdF1mxCMo_2ef36WvCHKayScGOvXaiVChPtF6QCmy5LMsfagRIgcbp8WQCcpNK2MPgp7KcPFFU3PQFeN8q2LHBrxjr2vU-8qJ2w_OWYleQak18PhFcyWJZlqDd4h1L5tsLOfd06Wl-T5e_8MkHXum2VJHnB92LwjsjTvptjfEUb0d4RRT0Z6vQHhqlrEyjsOjfVr2HYKO6UoK5pmjgakbRFMZS0fYGGoMUkTg39FPmDFeCLzRHnrAx_QcVbksheH60rHFWdvHz9YLwHR7WHU5KgOMJoVapzuYanM00z_DxO1xNDDjDGpPiYTk1zSbA8rWCZTdRoG0-7IYz3bsY-Nm11ykpAaQy0qTfiGxBXW33_ksI1BWLJNiGijf_x0ivAYWkxI-6ZFxHklXoKod83tF95tzw4)

*Follow the animated arrows, or click to explore this sequence in the interactive diagram editor.*

| Try this | Subtotal | Discount | Final price |
|---|---:|---:|---:|
| Start with 1 keyboard, 2 mice and 1 pair of headphones | €180 | 10% · €18 | **€162** |
| Add one more mouse | €205 | 20% · €41 | **€164** |
| Switch through all four engines | €205 | 20% · €41 | **€164** |
| Clear the cart | €0 | 0% · €0 | **€0** |

Watch the discount progress indicator and the **All 4 engines agree** status as you go. This is the interactive part of the project: run the app to try the controls yourself.

## Check the results

```bash
npm test
```

The suite covers **55 tests**: individual engine behavior, discount boundaries, invalid actions, quantity limits, unchanged input snapshots, cross-engine equivalence, and controller integration for both the source and offline demo.

See [implementation results](docs/RESULT.md) for the scenario breakdown. Controller integration tests use a DOM adapter; they do not replace a full browser layout check.

<details>
<summary><strong>Find your way around the project</strong></summary>

```text
ParadigmCart/
├── index.html               Shared interface
├── style.css                Responsive layout and visual design
├── scripts/
│   ├── catalog.js           Shared products and demo cart
│   ├── imperative.js        Explicit control flow
│   ├── procedural.js        Reusable procedures
│   ├── oop.js               Classes and discount rules
│   ├── functional.js        Pure transformations
│   ├── engines.js           Engine registry
│   └── app.js               UI controller and live comparison
├── tests/                   Engine and controller tests
├── docs/RESULT.md           Verification details
├── server.js                Local HTTP server
├── build-preview.js         Offline demo builder
└── ParadigmCart_Demo.html    Standalone presentation
```

After changing the application source, rebuild the offline version with:

```bash
npm run build:demo
```

The README's photos and animated diagram load from external services. Its text and native Mermaid diagrams remain available if those images cannot load; some Markdown viewers display Mermaid source instead of rendering it.

</details>

---

**Metropolitan University of Tirana · Programming Languages Paradigms**<br>
**Team:** Mateos Sharka & Renato Zotaj · **Professor:** Erion Selimi

An educational comparison of programming styles, scoped to cart behavior and discounts. No real payments, authentication or database.
