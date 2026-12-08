// Shared UI and educational views. Business results come from the selected engine.
import { products, DEMO_CART, MAX_QUANTITY } from "./catalog.js";
import { engines } from "./engines.js";
import { productArt } from "./product-art.js";
import { buildTrace, renderTrace } from "./visualizer.js";

const modes = [
  { key: "imperative", title: "Imperative", subtitle: "Explicit control flow", color: "#40644e", detail: "Follow a loop, inspect its accumulator, and see the discount branch it takes." },
  { key: "procedural", title: "Procedural", subtitle: "Named responsibilities", color: "#ac6345", detail: "Follow the named procedures and the values they pass back to their caller." },
  { key: "oop", title: "Object-oriented", subtitle: "State meets behavior", color: "#53657a", detail: "Explore cart objects, their private state, and the discount rule selected at runtime." },
  { key: "functional", title: "Functional", subtitle: "Data in, data out", color: "#7b7847", detail: "Watch pure transformations map the cart into values and reduce them into a result." }
];
const cartIcons = {
  keyboard: '<rect x="4" y="8" width="24" height="16" rx="2"/><path d="M8 12h2m3 0h2m3 0h2m3 0h1M8 16h2m3 0h2m3 0h2m3 0h1M9 20h14"/>',
  mouse: '<rect x="9" y="3" width="14" height="26" rx="7"/><path d="M16 3v12M9 14h14M16 6v4"/>',
  headphones: '<path d="M5 18v-4a11 11 0 0 1 22 0v4"/><rect x="4" y="15" width="7" height="12" rx="3"/><rect x="21" y="15" width="7" height="12" rx="3"/>',
  monitor: '<rect x="3" y="5" width="26" height="18" rx="1"/><path d="M16 23v5M10 28h12M3 19h26"/>',
  speaker: '<rect x="8" y="3" width="16" height="26" rx="3"/><circle cx="16" cy="10" r="2.5"/><circle cx="16" cy="20" r="5"/>',
  hub: '<rect x="4" y="10" width="23" height="13" rx="2"/><path d="M27 16h3V5h-5M8 15h4v4H8zM15 15h4v4h-4zM22 15h2"/>'
};
const $ = id => document.getElementById(id);
const money = cents => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(cents / 100);
const icon = key => '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + cartIcons[key] + '</svg>';
let active = "imperative";
let cart = DEMO_CART.map(item => ({ ...item }));
let traceStep = 0;
let traceFrames = [];
let playing = false;
let playbackTimer = null;

function renderModes() {
  $("modes").innerHTML = modes.map((mode, index) =>
    '<button class="mode ' + (mode.key === active ? 'active' : '') + '" data-mode="' + mode.key + '" aria-pressed="' + (mode.key === active) + '">' +
    '<span class="mode-number">0' + (index + 1) + '</span><span><strong>' + mode.title + '</strong><small>' + mode.subtitle + '</small></span><span class="mode-indicator" aria-hidden="true">' + (mode.key === active ? '↗' : '·') + '</span></button>'
  ).join("");
  const mode = modes.find(item => item.key === active);
  $("mode-detail").innerHTML = '<span>' + mode.detail + '</span><code>scripts/' + mode.key + '.js</code>';
  $("active-engine").textContent = mode.title + ' engine ↗';
}

function renderStudio() {
  traceFrames = buildTrace(active, cart, products);
  traceStep = Math.max(0, Math.min(traceStep, traceFrames.length - 1));
  $("paradigm-visual").innerHTML = renderTrace(active, cart, products, traceStep);
  $("trace-counter").textContent = 'Step ' + String(traceStep + 1).padStart(2, '0') + ' / ' + String(traceFrames.length).padStart(2, '0');
  $("trace-progress").style.width = ((traceStep + 1) / traceFrames.length * 100) + '%';
  $("trace-prev").disabled = traceStep === 0;
  $("trace-next").disabled = traceStep === traceFrames.length - 1;
  $("trace-play").innerHTML = (playing ? 'Pause walkthrough <span aria-hidden="true">Ⅱ</span>' : 'Play walkthrough <span aria-hidden="true">▶</span>');
}

function stopPlayback() {
  if (playbackTimer !== null) clearTimeout(playbackTimer);
  playbackTimer = null;
  playing = false;
}

function schedulePlayback() {
  playbackTimer = setTimeout(() => {
    playbackTimer = null;
    traceStep++;
    if (traceStep >= traceFrames.length - 1) playing = false;
    renderStudio();
    if (playing) schedulePlayback();
  }, 1300);
}

function controlTrace(command) {
  if (command === 'play' && !playing) {
    if (traceStep >= traceFrames.length - 1) traceStep = 0;
    playing = true;
    schedulePlayback();
  } else {
    stopPlayback();
    if (command === 'prev') traceStep--;
    if (command === 'next') traceStep++;
    if (command === 'reset') traceStep = 0;
  }
  renderStudio();
}

function renderCatalog() {
  $("products").innerHTML = products.map((product, index) => {
    const full = cart.find(item => item.id === product.id)?.qty === MAX_QUANTITY;
    return '<article class="product"><div class="product-art"><span class="product-index">0' + (index + 1) + '</span>' + productArt(product.id) + '</div>' +
      '<div class="product-category">' + product.category + '</div><h3>' + product.name + '</h3><div class="product-bottom"><span class="price">' + money(product.price) + '</span>' +
      '<button class="add" data-action="add" data-id="' + product.id + '" aria-label="Add ' + product.name + '" ' + (full ? 'disabled' : '') + '>' + (full ? 'Limit reached' : 'Add to cart <span aria-hidden="true">+</span>') + '</button></div></article>';
  }).join('');
}

function renderCart(summary) {
  $("item-count").textContent = summary.count;
  $("clear").disabled = cart.length === 0;
  $("cart-items").innerHTML = cart.length ? cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return '<div class="cart-row"><div class="cart-art">' + icon(product.icon) + '</div><div><div class="cart-name">' + product.name + '</div><div class="cart-unit">' + money(product.price) + ' each</div>' +
      '<div class="quantity"><button class="qty" data-action="set" data-id="' + item.id + '" data-qty="' + (item.qty - 1) + '" aria-label="Decrease ' + product.name + '">−</button>' +
      '<span>' + item.qty + '</span><button class="qty" data-action="set" data-id="' + item.id + '" data-qty="' + (item.qty + 1) + '" aria-label="Increase ' + product.name + '" ' + (item.qty === MAX_QUANTITY ? 'disabled' : '') + '>+</button>' +
      '<button class="remove" data-action="remove" data-id="' + item.id + '" aria-label="Remove ' + product.name + '">Remove</button></div></div><div class="line-price">' + money(product.price * item.qty) + '</div></div>';
  }).join('') : '<div class="empty">Your cart is empty.<br>Find something for your everyday.</div>';
  $("subtotal").textContent = money(summary.subtotal);
  $("rate").textContent = summary.rate + '%';
  $("discount").textContent = '−' + money(summary.discount);
  $("total").textContent = money(summary.total);
  $("progress").style.width = Math.min(100, summary.subtotal / 200) + '%';
  $("discount-next").textContent = summary.rate === 20 ? 'Your selection has unlocked the full 20% discount.' : 'Add ' + money((summary.rate === 0 ? 10000 : 20000) - summary.subtotal) + ' to unlock ' + (summary.rate === 0 ? '10%' : '20%') + ' off.';
  document.querySelectorAll('.tier-list > div').forEach((tier, index) => tier.classList.toggle('selected', summary.rate === index * 10));
}

function renderComparison(expected) {
  let allAgree = true;
  $("comparison").innerHTML = modes.map(mode => {
    const result = engines[mode.key].summarize(cart);
    const same = Object.keys(expected).every(key => expected[key] === result[key]);
    allAgree = allAgree && same;
    const paidWidth = result.subtotal ? result.total / result.subtotal * 100 : 0;
    const discountWidth = result.subtotal ? result.discount / result.subtotal * 100 : 0;
    return '<tr class="' + (mode.key === active ? 'active-row' : '') + '"><td><div class="engine-cell" style="--engine-color:' + mode.color + '"><i aria-hidden="true"></i><strong>' + mode.title + '</strong>' + (mode.key === active ? '<small>ACTIVE</small>' : '') + '</div></td>' +
      '<td>' + money(result.subtotal) + '</td><td>' + result.rate + '% · ' + money(result.discount) + '</td><td class="result-cell"><strong>' + money(result.total) + '</strong>' +
      '<div class="result-bar" aria-hidden="true"><span style="width:' + paidWidth + '%"></span><span style="width:' + discountWidth + '%"></span></div></td><td class="result-check ' + (same ? 'pass' : 'fail') + '">' + (same ? '✓ Matches' : 'Mismatch') + '</td></tr>';
  }).join('');
  $("agreement").textContent = allAgree ? 'All 4 engines agree' : 'Results differ';
  $("agreement").className = 'agreement ' + (allAgree ? 'pass' : 'fail');
}

function render() {
  const summary = engines[active].summarize(cart);
  renderModes();
  renderStudio();
  renderCatalog();
  renderCart(summary);
  renderComparison(summary);
}

function dispatch(action) {
  stopPlayback();
  traceStep = 0;
  cart = engines[active].update(cart, action);
  render();
  const product = products.find(item => item.id === action.id);
  $("activity").textContent = action.type === 'clear' ? 'Selection cleared. Start fresh with any essential.' : product.name + ' ' + (action.type === 'remove' ? 'removed.' : action.type === 'set' ? 'quantity updated.' : 'added to your selection.');
}

function selectMode(mode) {
  if (!engines[mode]) return;
  stopPlayback();
  traceStep = 0;
  active = mode;
  render();
  document.querySelector('[data-mode="' + active + '"]').focus();
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.dataset.trace) {
    controlTrace(button.dataset.trace);
  } else if (button.dataset.mode) {
    selectMode(button.dataset.mode);
  } else if (button.dataset.action) {
    const action = { type: button.dataset.action, id: button.dataset.id, qty: Number(button.dataset.qty) };
    dispatch(action);
    const candidates = Array.from(document.querySelectorAll('[data-action="' + action.type + '"][data-id="' + action.id + '"]'));
    const next = candidates.find(candidate => candidate.getAttribute('aria-label') === button.getAttribute('aria-label'));
    if (next && !next.disabled) next.focus();
    else $("demo").focus();
  } else if (button.id === 'clear') {
    dispatch({ type: 'clear' });
    $("demo").focus();
  } else if (button.id === 'demo') {
    stopPlayback();
    traceStep = 0;
    cart = engines[active].update(cart, { type: 'clear' });
    for (const item of DEMO_CART) {
      cart = engines[active].update(cart, { type: 'add', id: item.id });
      cart = engines[active].update(cart, { type: 'set', id: item.id, qty: item.qty });
    }
    render();
    $("activity").textContent = 'Demonstration cart restored. Three essentials, four items, one shared result.';
  }
});

document.addEventListener('keydown', event => {
  const button = event.target.closest('[data-mode]');
  if (!button || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const current = modes.findIndex(mode => mode.key === active);
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? modes.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + modes.length) % modes.length;
  selectMode(modes[next].key);
});

render();
