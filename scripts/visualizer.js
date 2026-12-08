// Educational reconstructions of summarize(): deterministic values, not runtime instrumentation.
// Monetary values stay in cents, as they do in the independent cart engines.
const vizMoney = value => value == null ? "—" : new Intl.NumberFormat("en-IE", {
  style: "currency", currency: "EUR"
}).format(value / 100);
const vizEscape = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const vizLines = (cart, products) => cart.map((item, index) => {
  const product = products.find(product => product.id === item.id);
  return { ...item, index, name: product?.name || item.id, price: product?.price || 0,
    value: (product?.price || 0) * item.qty };
});
const vizRuleName = rate => rate === 20 ? "PremiumDiscount" : rate === 10 ? "StandardDiscount" : "DiscountRule";
const vizArray = values => "[" + values.join(", ") + "]";

export function buildTrace(mode, cart, products) {
  if (!["imperative", "procedural", "oop", "functional"].includes(mode)) {
    throw new RangeError("Unknown visualization mode: " + mode);
  }
  const lines = vizLines(cart, products);
  const frames = [];
  let subtotal = 0;
  let count = mode === "procedural" || mode === "functional" ? null : 0;
  let rate = null;
  let discount = null;
  let total = null;
  let selectedRule = null;
  const frame = (kind, title, detail, extra = {}) => frames.push({
    kind, title, detail, subtotal, count, rate, discount, total, selectedRule,
    lineIndex: -1, procedure: "summarize", ...extra
  });
  const setRate = () => { rate = subtotal >= 20000 ? 20 : subtotal >= 10000 ? 10 : 0; };
  const setDiscount = () => { discount = Math.round(subtotal * rate / 100); total = subtotal - discount; };
  const rateDetail = () => subtotal >= 20000
    ? `${vizMoney(subtotal)} meets the €200 threshold. Select 20%.`
    : subtotal >= 10000
      ? `${vizMoney(subtotal)} is below €200 and meets €100. Select 10%.`
      : `${vizMoney(subtotal)} is below both thresholds. Select 0%.`;

  if (mode === "imperative") {
    frame("init", "Initialize the accumulators", "Start subtotal and item count at zero before entering the outer cart loop.");
    lines.forEach((line, i) => {
      subtotal += line.value;
      count += line.qty;
      frame("loop", `Visit cart line ${i + 1}`, `The inner catalog loop finds ${line.name}. Add ${vizMoney(line.price)} × ${line.qty} to subtotal and ${line.qty} to count, then break the catalog search.`, { lineIndex: i });
    });
    setRate();
    frame("rate", "Choose a discount branch", rateDetail());
    setDiscount();
    frame("discount", "Calculate the discount", `Round ${subtotal} cents × ${rate}% to ${discount} cents, then subtract it from subtotal.`);
  } else if (mode === "procedural") {
    frame("init", "Enter summarize", "The coordinator delegates each responsibility to a named procedure.");
    frame("subtotal", "Call calculateSubtotal", "This procedure owns the subtotal loop; findProduct resolves a catalog entry for each cart line.", { procedure: "calculateSubtotal" });
    lines.forEach((line, i) => {
      subtotal += line.value;
      frame("lookup", `Resolve ${line.id}`, `findProduct returns a ${vizMoney(line.price)} product; calculateSubtotal adds ${vizMoney(line.value)}.`, { lineIndex: i, procedure: "findProduct" });
    });
    setRate();
    frame("rate", "Call getDiscountRate", rateDetail(), { procedure: "getDiscountRate" });
    setDiscount();
    frame("discount", "Call calculateDiscount", `The subtotal and rate are explicit inputs. The procedure returns ${vizMoney(discount)}.`, { procedure: "calculateDiscount" });
    count = lines.reduce((sum, line) => sum + line.qty, 0);
    frame("count", "Call countItems", `A separate loop sums quantities to ${count}. This runs while constructing the returned summary.`, { procedure: "countItems" });
  } else if (mode === "oop") {
    frame("construct", "Construct the object model", `A new ShoppingCart owns ${lines.length} CartItem object${lines.length === 1 ? "" : "s"}. Each object holds a product and its private quantity.`);
    lines.forEach((line, i) => {
      subtotal += line.value;
      count += line.qty;
      frame("loop", `Ask CartItem ${i + 1} for its total`, `${line.name}.getTotal() returns ${vizMoney(line.value)}. ShoppingCart accumulates the amount and reads the quantity.`, { lineIndex: i });
    });
    selectedRule = vizRuleName(subtotal >= 20000 ? 20 : subtotal >= 10000 ? 10 : 0);
    frame("select", "Select a discount object", `DiscountCalculator.select(${subtotal}) returns a ${selectedRule} instance.`, { procedure: "DiscountCalculator" });
    setRate();
    frame("rate", "Dispatch through the shared interface", `rule.rate() resolves to ${rate}% on ${vizRuleName(rate)}. The cart uses the same method call for every tier.`, { procedure: vizRuleName(rate) });
    setDiscount();
    frame("discount", "Ask the rule for an amount", `The inherited amount() method calls this.rate() on ${vizRuleName(rate)}, rounds the result, and returns ${vizMoney(discount)}.`, { procedure: vizRuleName(rate) });
  } else {
    frame("input", "Read the input snapshot", `Pure summary functions read ${lines.length} cart line${lines.length === 1 ? "" : "s"}; they do not change this input.`);
    frame("map", "Map each item to its line total", `map(lineTotal) produces ${vizArray(lines.map(line => line.value))} in cents. Product IDs become numeric values.`, { values: lines.map(line => line.value) });
    lines.forEach((line, i) => {
      subtotal += line.value;
      frame("reduce", `Reduce value ${i + 1} into the sum`, `The accumulator becomes ${subtotal} cents after adding ${line.value}. The reduction starts at zero.`, { lineIndex: i });
    });
    if (!lines.length) frame("reduce", "Reduce an empty array", "The initial accumulator is zero, so an empty array produces a zero subtotal.");
    setRate();
    frame("rate", "Transform subtotal into a rate", rateDetail());
    setDiscount();
    frame("discount", "Apply the curried discount function", `discountAmount(${rate}) produces a function; applying it to ${subtotal} cents returns ${discount} cents.`);
    count = lines.reduce((sum, line) => sum + line.qty, 0);
    frame("count", "Compose the quantity calculation", `map(item => item.qty) produces ${vizArray(lines.map(line => line.qty))}; sum reduces it to ${count}.`);
  }

  const summary = { subtotal, rate, discount, total, count };
  frame("result", "Return the summary", "The values match the selected cart engine. Replay the calculation or change the cart to explore another case.", { summary });
  return frames.map((entry, index) => ({ ...entry, index, progress: index / Math.max(1, frames.length - 1) }));
}

const vizMetric = (label, value, accent = false) => `<div class="viz-metric${accent ? " viz-metric-accent" : ""}"><span>${label}</span><strong>${value == null ? "—" : value}</strong></div>`;
const vizStatus = (active, done = false) => active ? " is-current" : done ? " is-visited" : "";
const vizBranch = (state, label, value) => `<div class="viz-branch${state.rate === value ? " is-selected" : ""}"><span class="viz-branch-dot"></span><span>${label}</span><strong>${value}%</strong></div>`;

function vizImperative(lines, state) {
  const loopComplete = ["rate", "discount", "result"].includes(state.kind);
  let running = 0;
  const rows = lines.map((line, i) => {
    running += line.value;
    const done = loopComplete || (state.kind === "loop" && i <= state.lineIndex);
    const current = state.kind === "loop" && i === state.lineIndex;
    return `<div class="viz-loop-row${vizStatus(current, done)}"><span class="viz-index">${String(i).padStart(2, "0")}</span><span class="viz-line-name">${vizEscape(line.name)}<small>${vizMoney(line.price)} × ${line.qty}</small></span><strong>${vizMoney(line.value)}</strong><span class="viz-running">${done ? vizMoney(running) : "—"}</span></div>`;
  }).join("");
  return `<div class="viz-imperative"><div class="viz-loop-board"><div class="viz-board-label"><span>01 / SEQUENCE & ITERATION</span><span>cart → catalog lookup → accumulate</span></div><div class="viz-loop-head"><span>i</span><span>Cart line</span><span>Line total</span><span>Accumulator</span></div>${rows || '<div class="viz-zero">No cart lines. The loop body is skipped.</div>'}<div class="viz-loop-bottom"><span>${loopComplete ? "Loop complete" : state.kind === "init" ? "Waiting at loop entry" : `Outer loop at index ${state.lineIndex}`}</span><span class="viz-loop-indicator${state.kind === "loop" ? " is-live" : ""}"></span></div></div><div class="viz-register-board"><div class="viz-board-label">02 / LOCAL STATE</div><div class="viz-registers">${vizMetric("subtotal", vizMoney(state.subtotal))}${vizMetric("count", state.count)}</div><div class="viz-board-label viz-space-top">03 / CONDITIONAL BRANCH</div><div class="viz-branches">${vizBranch(state, "Subtotal ≥ €200", 20)}${vizBranch(state, "Else subtotal ≥ €100", 10)}${vizBranch(state, "Otherwise", 0)}</div><p class="viz-board-note">Each assignment changes local accumulators; the caller’s cart stays intact.</p></div></div>`;
}

function vizProcedureNode(name, label, value, state, children = "") {
  const current = state.kind !== "result" && (state.procedure === name || name === "calculateSubtotal" && state.kind === "lookup");
  const completeAfter = {
    calculateSubtotal: ["rate", "discount", "count", "result"],
    findProduct: ["rate", "discount", "count", "result"],
    getDiscountRate: ["discount", "count", "result"],
    calculateDiscount: ["count", "result"],
    countItems: ["result"]
  };
  const done = (completeAfter[name] || ["result"]).includes(state.kind);
  return `<div class="viz-procedure${vizStatus(current, done)}"><div class="viz-procedure-top"><span class="viz-node-dot"></span><strong>${name}</strong><span>${current ? "active" : done ? "returned" : "queued"}</span></div><p>${label}</p><div class="viz-procedure-value">${value}</div>${children}</div>`;
}

function vizProcedural(lines, state) {
  const subtotalReady = ["rate", "discount", "count", "result"].includes(state.kind);
  const find = `<div class="viz-nested-procedure"><span class="viz-tree-caption">calls once per cart line</span>${vizProcedureNode("findProduct", "Resolve an ID to catalog data", state.kind === "lookup" ? vizEscape(lines[state.lineIndex]?.id || "") : `${lines.length} lookup${lines.length === 1 ? "" : "s"}`, state)}<div class="viz-lookup-chips">${lines.map((line, i) => `<span class="${state.kind === "lookup" && state.lineIndex === i ? "is-current" : ""}">${vizEscape(line.id)}</span>`).join("") || '<span>No lookups needed</span>'}</div></div>`;
  return `<div class="viz-call-tree"><div class="viz-coordinator"><div class="viz-board-label">COORDINATOR</div><strong>summarize(cart)</strong><span>${state.kind === "result" ? "All procedures returned" : "Delegate, collect, return"}</span></div><div class="viz-call-trunk" aria-hidden="true"></div><div class="viz-procedure-grid">${vizProcedureNode("calculateSubtotal", "Own the pricing loop", subtotalReady || state.kind === "lookup" ? vizMoney(state.subtotal) : "subtotal", state, find)}${vizProcedureNode("getDiscountRate", "Select the tier from subtotal", state.rate == null ? "rate" : state.rate + "%", state)}${vizProcedureNode("calculateDiscount", "Round the discount in cents", vizMoney(state.discount), state)}${vizProcedureNode("countItems", "Sum quantities independently", ["count", "result"].includes(state.kind) ? state.count + " units" : "count", state)}</div><div class="viz-board-note viz-call-note"><span class="viz-node-dot"></span> The highlighted procedure is the current teaching step. Calls run sequentially; the branches show delegation, not parallel execution.</div></div>`;
}

function vizOOP(lines, state) {
  const selected = ["select", "rate", "discount", "result"].includes(state.kind);
  const rule = selected ? state.selectedRule : null;
  return `<div class="viz-object-layout"><div class="viz-object-cart"><div class="viz-object-header"><div><span class="viz-board-label">INSTANCE · COMPOSITION</span><strong>ShoppingCart</strong></div><span class="viz-private">#items</span></div><div class="viz-ownership"><span>owns ${lines.length} CartItem object${lines.length === 1 ? "" : "s"}</span></div><div class="viz-items-grid">${lines.map((line, i) => `<article class="viz-item-object${vizStatus(state.kind === "loop" && state.lineIndex === i, state.kind === "loop" && state.lineIndex > i || selected)}"><div class="viz-object-type"><span class="viz-node-dot"></span>CartItem <small>${String(i + 1).padStart(2, "0")}</small></div><strong>${vizEscape(line.name)}</strong><div class="viz-object-fields"><span>product.price</span><b>${vizMoney(line.price)}</b><span>#qty <small>private</small></span><b>${line.qty}</b></div><div class="viz-object-method"><span>getTotal()</span><strong>${vizMoney(line.value)}</strong></div></article>`).join("") || '<div class="viz-zero">#items is empty. No CartItem objects to visit.</div>'}</div><div class="viz-object-summary"><span>summarize() accumulates object results</span><strong>${vizMoney(state.subtotal)}</strong></div></div><div class="viz-dispatch"><div class="viz-board-label">INHERITANCE & POLYMORPHISM</div><div class="viz-calculator${state.kind === "select" ? " is-current" : ""}"><span>DiscountCalculator</span><strong>select(subtotal)</strong></div><div class="viz-inheritance"><div class="viz-rule-base${rule === "DiscountRule" ? " is-selected" : ""}"><strong>DiscountRule</strong><span>rate() → 0%</span></div><div class="viz-rule-children">${[ ["StandardDiscount", 10], ["PremiumDiscount", 20] ].map(([name, rate]) => `<div class="viz-rule-child${rule === name ? " is-selected" : ""}"><strong>${name}</strong><span>rate() → ${rate}%</span></div>`).join("")}</div></div><div class="viz-dispatch-result"><span class="viz-board-label">SAME INTERFACE, SELECTED BEHAVIOR</span><strong>${rule || "Awaiting subtotal"}</strong><div><span>rule.rate()</span><b>${state.rate == null ? "—" : state.rate + "%"}</b></div><div><span>rule.amount(subtotal)</span><b>${vizMoney(state.discount)}</b></div></div><p class="viz-board-note">Child rules override rate(); amount() is inherited and dispatches through this.rate().</p></div></div>`;
}

function vizPipelineStage(label, title, content, active, visited = false) {
  return `<div class="viz-pipe-stage${vizStatus(active, visited)}"><span class="viz-board-label">${label}</span><strong>${title}</strong><div class="viz-pipe-value">${content}</div></div>`;
}

function vizFunctional(lines, state) {
  const order = ["input", "map", "reduce", "rate", "discount", "count", "result"];
  const at = order.indexOf(state.kind);
  const chips = lines.map(line => `<span>${vizEscape(line.id)}<b>×${line.qty}</b></span>`).join("") || "<span>empty cart</span>";
  const totals = lines.map((line, i) => `<span class="${state.kind === "reduce" && state.lineIndex === i ? "is-current" : ""}">${vizMoney(line.value)}</span>`).join("") || "<span>[]</span>";
  return `<div class="viz-functional"><div class="viz-purity-line"><span class="viz-preserved-mark">✓</span><strong>Input preserved</strong><span>New values flow forward; no input assignment.</span></div><div class="viz-pipeline">${vizPipelineStage("01 / INPUT", "Cart snapshot", `<div class="viz-array-chips">${chips}</div>`, at === 0, at > 0)}<span class="viz-pipe-arrow" aria-hidden="true">→</span>${vizPipelineStage("02 / MAP", "lineTotal", `<div class="viz-array-chips">${totals}</div><small>new array · ${vizArray(lines.map(line => line.value))} cents</small>`, at === 1, at > 1)}<span class="viz-pipe-arrow" aria-hidden="true">→</span>${vizPipelineStage("03 / REDUCE", "sum", `<span class="viz-big-number">${at >= 2 ? vizMoney(state.subtotal) : "—"}</span><small>initial accumulator: 0</small>`, at === 2, at > 2)}<span class="viz-pipe-arrow" aria-hidden="true">→</span>${vizPipelineStage("04 / TRANSFORM", "discountRate", `<span class="viz-big-number">${state.rate == null ? "—" : state.rate + "%"}</span><small>subtotal → tier</small>`, at === 3, at > 3)}</div><div class="viz-functional-branches"><div class="viz-curry${vizStatus(state.kind === "discount", at > 4)}"><span class="viz-board-label">CURRYING / TWO APPLICATIONS</span><div><span>discountAmount</span><b>${state.rate == null ? "rate" : state.rate + "%"}</b><span class="viz-curry-arrow">→ function →</span><b>${at >= 4 ? vizMoney(state.subtotal) : "subtotal"}</b><span>→</span><strong>${vizMoney(state.discount)}</strong></div><p>The first call captures the rate. The returned function receives the subtotal and rounds to cents.</p></div><div class="viz-count-pipe${vizStatus(state.kind === "count", at > 5)}"><span class="viz-board-label">COMPOSITION / COUNT ITEMS</span><div><span>cart</span><span>→</span><b>map(qty)</b><span>→</span><span>${vizArray(lines.map(line => line.qty))}</span><span>→</span><b>sum</b><strong>${at >= 5 ? state.count : "—"}</strong></div></div></div></div>`;
}

export function renderTrace(mode, cart, products, step = 0) {
  const frames = buildTrace(mode, cart, products);
  const state = frames[Math.max(0, Math.min(frames.length - 1, Math.trunc(step) || 0))];
  const lines = vizLines(cart, products);
  const renderers = { imperative: vizImperative, procedural: vizProcedural, oop: vizOOP, functional: vizFunctional };
  return `<div class="viz-scene viz-scene-${mode}" data-viz-kind="${state.kind}"><div class="viz-step-heading"><span class="viz-step-number">${String(state.index + 1).padStart(2, "0")}</span><div><h3>${vizEscape(state.title)}</h3><p>${vizEscape(state.detail)}</p></div></div>${renderers[mode](lines, state)}<div class="viz-output-strip">${vizMetric("Subtotal", vizMoney(state.subtotal))}${vizMetric("Units", state.count)}${vizMetric("Rate", state.rate == null ? "—" : state.rate + "%")}${vizMetric("Savings", vizMoney(state.discount))}${vizMetric("Payable", vizMoney(state.total), true)}</div><p class="viz-disclaimer">Teaching model of the current cart’s summary calculation. Values are reconstructed from the algorithm; this is not a runtime debugger.</p></div>`;
}
