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
    ui.click({ action: "add", id: "mouse" });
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
