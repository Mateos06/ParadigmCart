// Integration test with a minimal DOM adapter. No browser dependencies.
// Exercises the actual controller's event paths and rendered summary.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

function createDOM() {
  const ids = new Map();
  const element = () => ({
    textContent: "", innerHTML: "", className: "", style: {}, disabled: false,
    classList: { toggle() {} }, focus() {}, getAttribute() { return null; }
  });
  let click;
  const document = {
    getElementById(id) {
      if (!ids.has(id)) ids.set(id, element());
      return ids.get(id);
    },
    querySelectorAll(selector) {
      return selector === ".tier-list > div" ? Array.from({ length: 3 }, element) : [];
    },
    querySelector() { return element(); },
    addEventListener(name, callback) { if (name === "click") click = callback; }
  };
  return {
    document,
    read(id) { return document.getElementById(id).textContent; },
    html(id) { return document.getElementById(id).innerHTML; },
    disabled(id) { return document.getElementById(id).disabled; },
    click(dataset = {}, id = "") {
      click({ target: { closest: () => ({
        dataset, id, disabled: false, getAttribute: () => null
      }) } });
    }
  };
}

function verify(ui) {
  assert.equal(ui.read("total"), "€162.00");
  assert.match(ui.read("agreement"), /All 4 engines agree/);
  for (const mode of ["imperative", "procedural", "oop", "functional"]) {
    ui.click({ mode });
    assert.equal(ui.read("total"), "€162.00");
    assert.match(ui.html("mode-detail"), new RegExp("scripts/" + mode + ".js"));
    assert.match(ui.html("paradigm-visual"), new RegExp("viz-scene-" + mode));
    assert.equal(ui.disabled("trace-prev"), true);
    ui.click({ trace: "next" });
    assert.match(ui.read("trace-counter"), /Step 02/);
    ui.click({ trace: "prev" });
    assert.match(ui.read("trace-counter"), /Step 01/);
    while (!ui.disabled("trace-next")) ui.click({ trace: "next" });
    assert.match(ui.html("paradigm-visual"), /data-viz-kind="result"/);
    assert.match(ui.html("paradigm-visual"), /<span>Payable<\/span><strong>€162\.00<\/strong>/);
    ui.click({ trace: "reset" });
    assert.match(ui.read("trace-counter"), /Step 01/);
    ui.click({ trace: "next" });
    ui.click({ action: "add", id: "mouse" });
    assert.match(ui.read("trace-counter"), /Step 01/);
    assert.equal(ui.read("total"), "€164.00");
    assert.equal(ui.read("rate"), "20%");
    ui.click({ action: "set", id: "mouse", qty: "2" });
    assert.equal(ui.read("total"), "€162.00");
    ui.click({ action: "remove", id: "keyboard" });
    assert.equal(ui.read("total"), "€117.00");
    ui.click({}, "clear");
    assert.equal(ui.read("total"), "€0.00");
    assert.match(ui.html("cart-items"), /Your cart is empty/);
    ui.click({}, "demo");
    assert.equal(ui.read("total"), "€162.00");
    assert.match(ui.read("agreement"), /All 4 engines agree/);
  }
}

test("shared source UI controller integrates all engines", async () => {
  const ui = createDOM();
  globalThis.document = ui.document;
  try {
    await import("../scripts/app.js");
    verify(ui);
  } finally {
    delete globalThis.document;
  }
});

test("offline demo integrates all engines", () => {
  const ui = createDOM();
  const html = readFileSync(new URL("../ParadigmCart_Demo.html", import.meta.url), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  runInNewContext(script, { document: ui.document });
  verify(ui);
});
