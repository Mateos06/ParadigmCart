<div align="center">

# 🛒 ParadigmCart

### One cart. Four ways to code.

A shopping cart and discount system built four times in JavaScript.<br>
Switch the programming style. Keep the cart. Compare the results.

![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?logo=javascript&logoColor=171717)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-417E38?logo=nodedotjs&logoColor=white)
![Dependencies](https://img.shields.io/badge/Dependencies-0-2768B5)

**[Try it online](https://paradigmcart.netlify.app/) · [Try it locally](#run-it) · [Follow the data](#follow-the-data) · [Compare the code](#four-approaches-one-contract) · [Explore the discounts](#discounts-you-can-see)**

</div>

| Build your setup | Listen, work, play |
|:---:|:---:|
| <img src="https://images.unsplash.com/photo-1723201977801-788506bb8d99?auto=format&fit=crop&w=900&h=440&q=80" width="460" alt="Desk setup with a monitor, speaker, headphones and keyboard"> | <img src="https://images.unsplash.com/photo-1613732814108-dbbd3dfce162?auto=format&fit=crop&w=900&h=440&q=80" width="460" alt="Headphones beside a keyboard and mouse on a desk"> |

<sub>Illustrative photography, not application screenshots. Photos by [Lasse Jensen](https://unsplash.com/photos/a-computer-desk-with-a-monitor-keyboard-mouse-and-headphones-YhKpsFyH4AY) and [Nubelson Fernandes](https://unsplash.com/photos/black-headphones-on-black-computer-keyboard-OwkVgNw4oD4) on Unsplash. The application uses its own offline SVG product illustrations.</sub>

## What is the experiment?

Can four different programming styles solve the same problem and still agree on every result? ParadigmCart makes that comparison visible through a shared interface and four independent cart engines.

- **Shop:** browse six products, add items, adjust quantities, remove products or clear the cart.
- **Switch:** move between imperative, procedural, object-oriented and functional implementations without losing cart data.
- **Explore:** step through four distinct visual models of the current cart calculation in the Engine room.
- **Watch:** totals, discount tiers, comparison bars and the progress indicator update as the cart changes.
- **Compare:** a live table recalculates the current cart with all four engines and reports whether their summaries match.

The interface uses a warm ivory, forest and clay palette, with detailed product illustrations and responsive layouts. Built with HTML, CSS and native JavaScript modules, with no external packages to install.

## Run it

Requires **Node.js 20+** and a modern browser. From the project directory:

```bash
npm start
```

Open **[localhost:8000](http://localhost:8000)**.

**Prefer an offline presentation?** Download [ParadigmCart_Demo.html](ParadigmCart_Demo.html) and double-click it to open in your browser. The modular source needs a local HTTP server; the standalone demo does not.

## Follow the data

[![Animated flow: a cart action reaches the selected engine, updates the cart and feeds four independent summary calculations before comparison](https://mermaid.ink/svg/pako:eJx1lE2PmzAQQP-K5VxalagJOCRwqLrJKlKkSol2e2t6MPaQ0PoDGbPbKsp_34EQUA5cEOM3bzweYS5UWAk0pbmy7-LMnSc_10dDyNOvI32SknwlDrR9A3ypwONTKODuSH8TmH-fTr-RNSa-ggLhQRIwp8JASupScg-fBNYLCBe-sOYzOk3hNYGwFTeNiDui1uSRyvCyOlvf5W0IRG3eDvN2ugTHffEGA2UtPSA9OCtA1o6rgS5auke6z_5gc1PrCjDY45AStylbTNnWpu2xL7AjsGzpC9KN1SW2SXJbO1LVWnMsVZEvOBkjwXXKgcDqpjTRnkAyRFsc1mwIcXIXwk2hebNpSiqcPbm2JBwl0Shho2QxSuJRshwlq1GSjBI89ggSilfVM-REQs5r5UleKJVO8jhnkAeVd_YvpJMkTmQSBsIq69JJyFgUrTo4fS-kP6dh-e-hXKZq6GoBAwGsr9XZD7UeVK4zcPc-Qoil6N1sEQvG7-5yxkSUPLhl7UrVb5xBIqGXlzEeKrrLi4jlUfwgnxyAubuQz2XWu_F8GbHF3Y0kg2jWu_idNscd4sPtDMPCvmtsWNkGL7f9aEA1OM0LSdML9WfQzX_AQO3xIiHs_wgNPnutfvAMVEXTnKsKrteA8trb1_9G0NS7GgJ6u_XPBT85rm-L1w_8eG3i?bgColor=!ffffff)](https://mermaid.live/edit#pako:eJx1lE2PmzAQQP-K5VxalagJOCRwqLrJKlKkSol2e2t6MPaQ0PoDGbPbKsp_34EQUA5cEOM3bzweYS5UWAk0pbmy7-LMnSc_10dDyNOvI32SknwlDrR9A3ypwONTKODuSH8TmH-fTr-RNSa-ggLhQRIwp8JASupScg-fBNYLCBe-sOYzOk3hNYGwFTeNiDui1uSRyvCyOlvf5W0IRG3eDvN2ugTHffEGA2UtPSA9OCtA1o6rgS5auke6z_5gc1PrCjDY45AStylbTNnWpu2xL7AjsGzpC9KN1SW2SXJbO1LVWnMsVZEvOBkjwXXKgcDqpjTRnkAyRFsc1mwIcXIXwk2hebNpSiqcPbm2JBwl0Shho2QxSuJRshwlq1GSjBI89ggSilfVM-REQs5r5UleKJVO8jhnkAeVd_YvpJMkTmQSBsIq69JJyFgUrTo4fS-kP6dh-e-hXKZq6GoBAwGsr9XZD7UeVK4zcPc-Qoil6N1sEQvG7-5yxkSUPLhl7UrVb5xBIqGXlzEeKrrLi4jlUfwgnxyAubuQz2XWu_F8GbHF3Y0kg2jWu_idNscd4sPtDMPCvmtsWNkGL7f9aEA1OM0LSdML9WfQzX_AQO3xIiHs_wgNPnutfvAMVEXTnKsKrteA8trb1_9G0NS7GgJ6u_XPBT85rm-L1w_8eG3i)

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
    classDef imperative fill:#e4ece4,stroke:#244338,color:#244338
    classDef procedural fill:#f2e6dc,stroke:#b56c4a,color:#704c39
    classDef oop fill:#ebe9de,stroke:#766f43,color:#534f36
    classDef functional fill:#eef1db,stroke:#617345,color:#3d4e30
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

## Engine room

The visualization follows **your current cart**, rather than a fixed code sample. Select an engine, then use **Play walkthrough**, **Previous step**, **Next step** or **Reset walkthrough** to inspect the calculation.

| Engine | What you see |
|---|---|
| **Imperative** | The current line in a loop, the running subtotal and item count, then the discount branch. |
| **Procedural** | A call hierarchy of named procedures, their inputs and the values they return. |
| **Object-oriented** | A `ShoppingCart` composed of `CartItem` objects, with the selected discount rule and its behavior. |
| **Functional** | Data flowing through pure transformations: line totals, reduction, discount selection and final summary. |

These are source-informed educational reconstructions of `summarize(cart)`, not an instrumented debugger or performance benchmark. The live comparison separately runs the actual engine functions and checks their results.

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
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#e4ece4","primaryTextColor":"#244338","primaryBorderColor":"#8a9b87","lineColor":"#687d6e"}}}%%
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
%%{init: {"theme":"base","themeVariables":{"xyChart":{"plotColorPalette":"#244338"}}}}%%
xychart-beta
    title "What you pay after the discount"
    x-axis "Cart subtotal (EUR)" ["90", "100", "180", "200", "205", "300"]
    y-axis "Final price (EUR)" 0 --> 300
    bar [90, 90, 162, 160, 164, 240]
```

Each bar shows the final price for the subtotal below it. The discount applies to the **whole subtotal**, so crossing €200 can lower the final price even as the subtotal increases.

Prices use integer cents; discount amounts round to the nearest cent. Quantities range from **1 to 99**; setting a quantity to **0** removes the item. Invalid product IDs and invalid quantity changes are ignored.

### A one-minute walkthrough

The app opens with the demo cart already loaded. Use **Restore demonstration cart** to restore it at any time.

[![Animated discount walkthrough: EUR180 subtotal gives EUR162 after 10 percent off; adding a mouse raises the subtotal to EUR205 and unlocks 20 percent off for a EUR164 final price](https://mermaid.ink/svg/pako:eJx9kk9PwzAMxb-KFcSJTrRp2o0KTewPnBCHIU6MQ5q4W0WaTGnKQNO-O13bdUIwjvZ7_vlZ8o4II5EkJFNmK9bcOnhcLDXA5HVJ5lgYEHUvgfuXBQQjH8oqdcZxdZva63HgX4LMS2EqXVtK_oGdr1Efcs1VNxnTJXkDDO4GgzFMa_RESjAaoTBViY39qnHSqDYe9k8BaeOe1e4n3PabWyL1o2aK_h2BBb8jsI5cp9gB13nBXW50PVRfDvtGoecUoXhZzjGDVFUIWa5UcoEMBTKvdNa8Y3JBGQvDkSeMMravWnGwzaVbJ3Tz-YO1soj6CMMskGkPi4NhyKIjLJQMQ_9_GC9StB0soxhL0cPSKBaMH2FDn4nw5jwMJs2Rp3rask-NWZuceKRAW_BckmRH3BqLwx9prJzliuw9witnnr-0IImzFXqk2kjucJ7zleVF29x_A1OAzoQ?bgColor=!ffffff)](https://mermaid.live/edit#pako:eJx9kk9PwzAMxb-KFcSJTrRp2o0KTewPnBCHIU6MQ5q4W0WaTGnKQNO-O13bdUIwjvZ7_vlZ8o4II5EkJFNmK9bcOnhcLDXA5HVJ5lgYEHUvgfuXBQQjH8oqdcZxdZva63HgX4LMS2EqXVtK_oGdr1Efcs1VNxnTJXkDDO4GgzFMa_RESjAaoTBViY39qnHSqDYe9k8BaeOe1e4n3PabWyL1o2aK_h2BBb8jsI5cp9gB13nBXW50PVRfDvtGoecUoXhZzjGDVFUIWa5UcoEMBTKvdNa8Y3JBGQvDkSeMMravWnGwzaVbJ3Tz-YO1soj6CMMskGkPi4NhyKIjLJQMQ_9_GC9StB0soxhL0cPSKBaMH2FDn4nw5jwMJs2Rp3rask-NWZuceKRAW_BckmRH3BqLwx9prJzliuw9witnnr-0IImzFXqk2kjucJ7zleVF29x_A1OAzoQ)

*Follow the animated arrows, or click to explore this sequence in the interactive diagram editor.*

| Try this | Subtotal | Discount | Final price |
|---|---:|---:|---:|
| Start with 1 keyboard, 2 mice and 1 pair of headphones | €180 | 10% · €18 | **€162** |
| Add one more mouse | €205 | 20% · €41 | **€164** |
| Switch through all four engines | €205 | 20% · €41 | **€164** |
| Clear the cart | €0 | 0% · €0 | **€0** |

Watch the discount progress indicator and engine agreement status as you go. Then open the **Engine room** and compare how the same cart is calculated in each style.

## Check the results

```bash
npm test
```

The automated suite covers engine behavior, discount boundaries, invalid actions, quantity limits, unchanged input snapshots, cross-engine equivalence, visual trace calculations, and controller integration for both the source and offline demo.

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

The application and standalone demo work without external assets. The README's photos and animated diagrams use external services; its text and native Mermaid diagrams remain available if those images cannot load.

</details>

---

**Metropolitan University of Tirana · Programming Languages Paradigms**<br>
**Team:** Mateos Sharka & Renato Zotaj · **Professor:** Erion Selimi

An educational comparison of programming styles, scoped to cart behavior and discounts. No real payments, authentication or database.
