# Implementation results

## Test status

66 automated tests ran successfully (0 failures).

| Test group | Tests passed |
|---|---:|
| Imperative engine | 13 |
| Procedural engine | 13 |
| Object-oriented engine | 13 |
| Functional engine | 13 |
| Cross-engine action sequence | 1 |
| Source controller integration (DOM adapter) | 1 |
| Offline HTML controller integration (DOM adapter) | 1 |
| Visual trace parity and intermediate-state checks | 10 |
| Visualization escaping and playback position bounds | 1 |
| **Total** | **66** |

The controller tests simulate click events and verify rendered summaries. They exercise controller behavior using a minimal DOM adapter; browser layout verification is a separate check.

## Browser verification

Checked in headless Google Chrome at desktop width (1440px) and mobile widths (390px and 320px):

- All six product illustrations render, with no page-wide horizontal overflow at mobile widths.
- Each paradigm's walkthrough supports play, pause, previous/next and reset, and reaches the expected final price.
- Cart edits restart the walkthrough; switching engines stops playback and preserves the cart.
- Arrow-key engine selection works. Adding a mouse changes the demo total from €162 to €164 and selects the 20% tier.
- The standalone HTML supports the same cart and walkthrough controls with zero HTTP requests.
- No browser console errors or uncaught page errors occurred in the final checks.

Desktop, mobile and the object-oriented and functional diagrams were also reviewed visually. These checks cover Chrome; they are not a cross-browser compatibility certification.

## Example result

All four engines independently produced the following values for the same demo cart.

| Paradigm | Subtotal | Discount rate | Discount amount | Final price |
|---|---:|---:|---:|---:|
| Imperative | €180.00 | 10% | €18.00 | €162.00 |
| Procedural | €180.00 | 10% | €18.00 | €162.00 |
| Object-oriented | €180.00 | 10% | €18.00 | €162.00 |
| Functional | €180.00 | 10% | €18.00 | €162.00 |

## Verified scenarios

- Empty cart: €0 and no discount.
- Subtotal €90: 0% discount, €90 final price.
- Subtotal exactly €100: 10% discount, €90 final price.
- Subtotal €195: 10% discount, €175.50 final price.
- Subtotal exactly €200: 20% discount, €160 final price.
- Subtotal €300: 20% discount, €240 final price.
- Add, increase, decrease, remove, clear and quantity cap.
- Reject unknown product IDs and invalid quantities.
- Preserve the previous input snapshot.
- Compare the cart states and summaries after the same sequence of actions.
- Switch the active engine and verify the total stays unchanged.
- Test the source controller and the self-contained HTML demo.
- Match each teaching trace's final summary to its engine for empty, threshold, demo and large-quantity carts.
- Check loop accumulators, procedural call order, mapped functional values and discount subclass selection.
- Keep unit counts unknown until their calculation, and distinguish selecting a discount object from calling its rate method.
- Escape catalog text in visualization HTML and clamp out-of-range walkthrough positions.

## Visual models

The Engine room visualizes the current cart calculation in four ways:

- **Imperative:** line-by-line accumulation of the subtotal and item count, followed by a discount branch.
- **Procedural:** named calculation procedures and the values passed between them.
- **Object-oriented:** cart composition, item state and the selected polymorphic discount rule.
- **Functional:** arrays transformed into line totals, reduced into a subtotal and composed into a summary.

These are educational reconstructions of the source algorithms. The application does not instrument JavaScript execution, collect timings or compare engine performance. The comparison panel independently calls the actual engines and checks their current summaries.

## Conclusion

The implementations produce identical results for the tested scenarios. They differ in code organization, state management and use of language features. The application demonstrates that no single paradigm must be used for every problem, and that the choice depends on readability, reuse, abstraction and maintainability.

Run `npm run build:demo` to regenerate the standalone HTML from the current source, then `npm test` to reproduce automated verification.
