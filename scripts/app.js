// Shared presentation layer: no discount or cart business logic here.
import { products, DEMO_CART, MAX_QUANTITY } from "./catalog.js";
import { engines } from "./engines.js";

const modes = [
  { key: "imperative", title: "Imperative", subtitle: "Step by step", color: "#2768b5", bg: "#e7f1ff", detail: "Explicit loops, conditionals and mutable local variables." },
  { key: "procedural", title: "Procedural", subtitle: "Reusable functions", color: "#a85b13", bg: "#fff0df", detail: "Smaller procedures for adding, removing, pricing and discounts." },
  { key: "oop", title: "Object-oriented", subtitle: "Objects & classes", color: "#6546c5", bg: "#eee8ff", detail: "ShoppingCart and CartItem classes, private fields and polymorphic discount rules." },
  { key: "functional", title: "Functional", subtitle: "Pure transformations", color: "#137c60", bg: "#e1f5ec", detail: "Pure functions, immutable updates, higher-order functions, composition and currying." }
];
const art = {
  keyboard: ["#eaf0fc", "#536eb4", '<rect x="4" y="8" width="24" height="16" rx="3"/><path d="M8 12h2m3 0h2m3 0h2m3 0h1M8 16h2m3 0h2m3 0h2m3 0h1M9 20h14"/>'],
  mouse: ["#f0edfb", "#7965b7", '<rect x="9" y="3" width="14" height="26" rx="7"/><path d="M16 3v12M9 14h14"/><path d="M16 6v4" stroke-width="2.5"/>'],
  headphones: ["#e6f4ef", "#418f79", '<path d="M5 18v-4a11 11 0 0 1 22 0v4"/><rect x="4" y="15" width="7" height="12" rx="3"/><rect x="21" y="15" width="7" height="12" rx="3"/>'],
  monitor: ["#e7edf8", "#536c9c", '<rect x="3" y="5" width="26" height="18" rx="2"/><path d="M16 23v5M10 28h12M3 19h26"/>'],
  speaker: ["#fff1de", "#b37a31", '<rect x="8" y="3" width="16" height="26" rx="4"/><circle cx="16" cy="10" r="2.5"/><circle cx="16" cy="20" r="5"/>'],
  hub: ["#f1eaf9", "#895ca9", '<rect x="4" y="10" width="23" height="13" rx="3"/><path d="M27 16h3V5h-5M8 15h4v4H8zM15 15h4v4h-4zM22 15h2"/>']
};
const $ = id => document.getElementById(id);
const money = cents => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(cents / 100);
const icon = key => '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + art[key][2] + '</svg>';
const artStyle = key => '--art:' + art[key][0] + ';--art-ink:' + art[key][1];
let active = "imperative";
let cart = DEMO_CART.map(item => ({ ...item }));

function renderModes() {
  $("modes").innerHTML = modes.map(mode =>
    '<button class="mode ' + (mode.key === active ? "active" : "") + '" data-mode="' + mode.key +
    '" aria-pressed="' + (mode.key === active) + '" style="--mode:' + mode.color + ';--mode-bg:' + mode.bg + '">' +
    '<span class="mode-number">' + String(modes.indexOf(mode) + 1).padStart(2, "0") + '</span><span><strong>' + mode.title +
    '</strong><small>' + mode.subtitle + '</small></span></button>').join("");
  const mode = modes.find(item => item.key === active);
  $("mode-detail").innerHTML = '<span><strong>Active approach:</strong> ' + mode.detail + '</span><code>scripts/' + mode.key + '.js</code>';
}

function renderCatalog() {
  $("products").innerHTML = products.map(product => {
    const full = cart.find(item => item.id === product.id)?.qty === MAX_QUANTITY;
    return '<article class="product"><div class="product-art" style="' + artStyle(product.icon) + '">' + icon(product.icon) +
      '</div><div class="category">' + product.category + '</div><h3>' + product.name + '</h3><div class="product-bottom"><span class="price">' +
      money(product.price) + '</span><button class="add" data-action="add" data-id="' + product.id + '" aria-label="Add ' + product.name +
      '" ' + (full ? "disabled" : "") + '>+ Add</button></div></article>';
  }).join("");
}

function renderCart(summary) {
  $("item-count").textContent = summary.count;
  $("clear").disabled = cart.length === 0;
  $("cart-items").innerHTML = cart.length ? cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return '<div class="cart-row"><div class="cart-art" style="' + artStyle(product.icon) + '">' + icon(product.icon) +
      '</div><div><div class="cart-name">' + product.name + '</div><div class="cart-unit">' + money(product.price) +
      ' each</div><div class="quantity"><button class="qty" data-action="set" data-id="' + item.id + '" data-qty="' + (item.qty - 1) +
      '" aria-label="Decrease ' + product.name + '">−</button><span>' + item.qty + '</span><button class="qty" data-action="set" data-id="' +
      item.id + '" data-qty="' + (item.qty + 1) + '" aria-label="Increase ' + product.name + '" ' + (item.qty === MAX_QUANTITY ? "disabled" : "") +
      '>+</button><button class="remove" data-action="remove" data-id="' + item.id +
      '" aria-label="Remove ' + product.name + '">Remove</button></div></div><div class="line-price">' + money(product.price * item.qty) + '</div></div>';
  }).join("") : '<div class="empty">Your cart is empty.<br>Add a product to get started.</div>';
  $("subtotal").textContent = money(summary.subtotal);
  $("rate").textContent = summary.rate + "%";
  $("discount").textContent = "−" + money(summary.discount);
  $("total").textContent = money(summary.total);
  $("progress").style.width = Math.min(100, summary.subtotal / 200) + "%";
  $("discount-next").textContent = summary.rate === 20 ? "Maximum discount unlocked!" :
    "Add " + money((summary.rate === 0 ? 10000 : 20000) - summary.subtotal) + " to unlock " + (summary.rate === 0 ? "10%" : "20%") + " off.";
  document.querySelectorAll(".tier-list > div").forEach((tier, i) =>
    tier.classList.toggle("selected", summary.rate === i * 10));
}

function renderComparison(expected) {
  let allAgree = true;
  $("comparison").innerHTML = modes.map(mode => {
    const result = engines[mode.key].summarize(cart);
    const same = Object.keys(expected).every(key => expected[key] === result[key]);
    allAgree = allAgree && same;
    return '<tr class="' + (mode.key === active ? "active-row" : "") + '"><td><strong>' + mode.title +
      '</strong>' + (mode.key === active ? ' <span class="muted">· active</span>' : '') + '</td><td>' +
      money(result.subtotal) + '</td><td>' + result.rate + '% · ' + money(result.discount) +
      '</td><td><strong>' + money(result.total) + '</strong></td><td class="' + (same ? "pass" : "fail") +
      '">' + (same ? "Matches" : "Mismatch") + '</td></tr>';
  }).join("");
  $("agreement").textContent = allAgree ? "✓ All 4 engines agree" : "⚠ Results differ";
  $("agreement").className = "tag " + (allAgree ? "pass" : "fail");
}

function render() {
  const summary = engines[active].summarize(cart);
  renderModes();
  renderCatalog();
  renderCart(summary);
  renderComparison(summary);
}

function dispatch(action) {
  cart = engines[active].update(cart, action);
  render();
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  if (button.dataset.mode) {
    active = button.dataset.mode;
    render();
    document.querySelector('[data-mode="' + active + '"]').focus();
  } else if (button.dataset.action) {
    const action = { type: button.dataset.action, id: button.dataset.id, qty: Number(button.dataset.qty) };
    dispatch(action);
    // Preserve focus when the catalog/cart is rebuilt.
    const candidates = Array.from(document.querySelectorAll('[data-action="' + action.type + '"][data-id="' + action.id + '"]'));
    const next = candidates.find(candidate => candidate.getAttribute("aria-label") === button.getAttribute("aria-label"));
    if (next && !next.disabled) next.focus();
    else $("demo").focus();
  } else if (button.id === "clear") {
    dispatch({ type: "clear" });
    $("demo").focus();
  } else if (button.id === "demo") {
    dispatch({ type: "clear" });
    for (const item of DEMO_CART) {
      cart = engines[active].update(cart, { type: "add", id: item.id });
      cart = engines[active].update(cart, { type: "set", id: item.id, qty: item.qty });
    }
    render();
  }
});

render();
