import test from "node:test";
import assert from "node:assert/strict";
import { engines } from "../scripts/engines.js";
import { DEMO_CART } from "../scripts/catalog.js";

const expectedDemo = { subtotal: 18000, rate: 10, discount: 1800, total: 16200, count: 4 };
const cases = [
  ["empty cart", [], { subtotal: 0, rate: 0, discount: 0, total: 0, count: 0 }],
  ["below 100", [{ id: "speaker", qty: 1 }, { id: "mouse", qty: 1 }], { subtotal: 9000, rate: 0, discount: 0, total: 9000, count: 2 }],
  ["exactly 100", [{ id: "keyboard", qty: 2 }], { subtotal: 10000, rate: 10, discount: 1000, total: 9000, count: 2 }],
  ["demo cart", DEMO_CART, expectedDemo],
  ["below 200", [{ id: "speaker", qty: 3 }], { subtotal: 19500, rate: 10, discount: 1950, total: 17550, count: 3 }],
  ["exactly 200", [{ id: "keyboard", qty: 4 }], { subtotal: 20000, rate: 20, discount: 4000, total: 16000, count: 4 }],
  ["above 200", [{ id: "monitor", qty: 2 }], { subtotal: 30000, rate: 20, discount: 6000, total: 24000, count: 2 }]
];
for (const [name, engine] of Object.entries(engines)) {
  for (const [scenario, cart, expected] of cases) {
    test(name + ": " + scenario, () => {
      assert.deepEqual(engine.summarize(cart), expected);
    });
  }
  test(name + ": adds product and increments existing quantity", () => {
    let cart = engine.update([], { type: "add", id: "mouse" });
    cart = engine.update(cart, { type: "add", id: "mouse" });
    assert.deepEqual(cart, [{ id: "mouse", qty: 2 }]);
  });
  test(name + ": quantity changes and zero removes", () => {
    let cart = engine.update(DEMO_CART, { type: "set", id: "mouse", qty: 3 });
    assert.equal(cart[1].qty, 3);
    cart = engine.update(cart, { type: "set", id: "mouse", qty: 0 });
    assert.equal(cart.some(item => item.id === "mouse"), false);
  });
  test(name + ": remove and clear", () => {
    const cart = engine.update(DEMO_CART, { type: "remove", id: "keyboard" });
    assert.deepEqual(cart, DEMO_CART.slice(1));
    assert.deepEqual(engine.update(cart, { type: "clear" }), []);
  });
  test(name + ": rejects invalid actions", () => {
    for (const action of [
      { type: "add", id: "missing" }, { type: "remove", id: "missing" },
      { type: "set", id: "mouse", qty: -1 }, { type: "set", id: "mouse", qty: 1.5 },
      { type: "set", id: "mouse", qty: 100 }, { type: "set", id: "mouse", qty: "2" },
      { type: "set", id: "monitor", qty: 2 }, { type: "unknown" }
    ]) assert.deepEqual(engine.update(DEMO_CART, action), DEMO_CART);
  });
  test(name + ": quantity cap", () => {
    const cart = [{ id: "mouse", qty: 99 }];
    assert.deepEqual(engine.update(cart, { type: "add", id: "mouse" }), cart);
  });
  test(name + ": input stays unchanged", () => {
    const input = Object.freeze([Object.freeze({ id: "mouse", qty: 1 })]);
    const next = engine.update(input, { type: "add", id: "mouse" });
    assert.equal(input[0].qty, 1);
    assert.equal(next[0].qty, 2);
    assert.notEqual(next[0], input[0]);
  });
}
test("all engines agree throughout the same sequence", () => {
  const states = Object.fromEntries(Object.keys(engines).map(name => [name, []]));
  const actions = [
    { type: "add", id: "keyboard" }, { type: "add", id: "mouse" },
    { type: "set", id: "mouse", qty: 2 }, { type: "add", id: "headphones" },
    { type: "add", id: "monitor" }, { type: "remove", id: "keyboard" },
    { type: "set", id: "monitor", qty: 0 }, { type: "clear" }
  ];
  for (const action of actions) {
    for (const [name, engine] of Object.entries(engines)) states[name] = engine.update(states[name], action);
    for (const [name, engine] of Object.entries(engines)) {
      assert.deepEqual(states[name], states.imperative);
      assert.deepEqual(engine.summarize(states[name]), engines.imperative.summarize(states.imperative));
    }
  }
});
