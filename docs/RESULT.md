# Implementation results

## Test status

55 automated tests ran successfully (0 failures).

| Test group | Tests passed |
|---|---:|
| Imperative engine | 13 |
| Procedural engine | 13 |
| Object-oriented engine | 13 |
| Functional engine | 13 |
| Cross-engine action sequence | 1 |
| Source controller integration (DOM adapter) | 1 |
| Offline HTML controller integration (DOM adapter) | 1 |
| **Total** | **55** |

The local server returned HTTP 200 for the application and JavaScript source. The controller tests simulate click events and verify rendered summaries; they are not a full browser layout test. A real-browser visual check was unavailable in the build environment.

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
- Test the original controller and the self-contained HTML demo.

## Conclusion

The implementations produce identical results for the tested scenarios. They differ in code organization, state management and use of language features. The application demonstrates that no single paradigm must be used for every problem, and that the choice depends on readability, reuse, abstraction and maintainability.

Run `npm test` in the project directory to reproduce the results.
