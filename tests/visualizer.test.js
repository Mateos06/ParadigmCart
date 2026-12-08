import test from "node:test";
import assert from "node:assert/strict";
import { buildTrace, renderTrace } from "../scripts/visualizer.js";
import { engines } from "../scripts/engines.js";
import { products, DEMO_CART } from "../scripts/catalog.js";

const carts = [
  [], DEMO_CART,
  [{ id: "keyboard", qty: 2 }],
  [{ id: "keyboard", qty: 4 }],
  [{ id: "speaker", qty: 3 }],
  [{ id: "mouse", qty: 99 }, { id: "monitor", qty: 99 }]
];
for (const [mode, engine] of Object.entries(engines)) {
  test(mode + " teaching trace agrees with the actual engine for empty, boundary and large carts", () => {
    for (const cart of carts) {
      const snapshot = structuredClone(cart);
      const frames = buildTrace(mode, cart, products);
      assert.deepEqual(frames.at(-1).summary, engine.summarize(cart));
      assert.equal(frames.at(-1).kind, "result");
      assert.equal(frames[0].progress, 0);
      assert.equal(frames.at(-1).progress, 1);
      assert.deepEqual(cart, snapshot);
      assert.match(renderTrace(mode, cart, products, frames.length - 1), /not a runtime debugger/);
    }
  });
}
test("imperative trace follows the real cumulative subtotal and quantity loop", () => {
  const loop = buildTrace("imperative", DEMO_CART, products).filter(frame => frame.kind === "loop");
  assert.deepEqual(loop.map(frame => [frame.lineIndex, frame.subtotal, frame.count]), [
    [0, 5000, 1], [1, 10000, 3], [2, 18000, 4]
  ]);
});
test("procedural teaching trace keeps countItems after the discount procedure", () => {
  const calls = buildTrace("procedural", DEMO_CART, products).map(frame => frame.procedure);
  assert.ok(calls.indexOf("calculateDiscount") < calls.indexOf("countItems"));
});
test("procedure and function counts stay unknown until their count calculation", () => {
  for (const mode of ["procedural", "functional"]) {
    const frames = buildTrace(mode, DEMO_CART, products);
    const countIndex = frames.findIndex(frame => frame.kind === "count");
    assert.ok(frames.slice(0, countIndex).every(frame => frame.count === null));
    assert.equal(frames[countIndex].count, 4);
    const initialHTML = renderTrace(mode, DEMO_CART, products, 0);
    assert.match(initialHTML, /<span>Units<\/span><strong>—<\/strong>/);
    assert.doesNotMatch(initialHTML, /<strong>null<\/strong>/);
  }
  for (const mode of ["imperative", "oop"]) {
    assert.equal(buildTrace(mode, DEMO_CART, products)[0].count, 0);
  }
});
test("object trace chooses the real discount subclass at both boundaries", () => {
  const standard = buildTrace("oop", [{ id: "keyboard", qty: 2 }], products);
  const premium = buildTrace("oop", [{ id: "keyboard", qty: 4 }], products);
  assert.equal(standard.find(frame => frame.kind === "rate").procedure, "StandardDiscount");
  assert.equal(premium.find(frame => frame.kind === "rate").procedure, "PremiumDiscount");
});
test("object rule selection precedes the rate method result", () => {
  for (const [cart, name, rate] of [
    [[], "DiscountRule", 0],
    [[{ id: "keyboard", qty: 2 }], "StandardDiscount", 10],
    [[{ id: "keyboard", qty: 4 }], "PremiumDiscount", 20]
  ]) {
    const frames = buildTrace("oop", cart, products);
    const selectIndex = frames.findIndex(frame => frame.kind === "select");
    assert.equal(frames[selectIndex].selectedRule, name);
    assert.equal(frames[selectIndex].rate, null);
    assert.equal(frames[selectIndex + 1].kind, "rate");
    assert.equal(frames[selectIndex + 1].rate, rate);
    assert.match(renderTrace("oop", cart, products, selectIndex), new RegExp(name));
  }
});
test("functional trace exposes the mapped cent values before reducing", () => {
  const frames = buildTrace("functional", DEMO_CART, products);
  assert.deepEqual(frames.find(frame => frame.kind === "map").values, [5000, 5000, 8000]);
  assert.deepEqual(frames.filter(frame => frame.kind === "reduce").map(frame => frame.subtotal), [5000, 10000, 18000]);
});
test("teaching render escapes catalog content and clamps replay positions", () => {
  const catalog = [{ id: "test", name: '<img src=x onerror="alert(1)">', price: 100 }];
  const cart = [{ id: "test", qty: 1 }];
  for (const mode of Object.keys(engines)) {
    const html = renderTrace(mode, cart, catalog, 1000);
    assert.doesNotMatch(html, /<img src=x/);
    assert.match(html, /data-viz-kind="result"/);
    assert.match(renderTrace(mode, cart, catalog, -1), /viz-step-number">01</);
  }
});
