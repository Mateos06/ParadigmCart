import { products, MAX_QUANTITY } from "./catalog.js";

// Imperative: explicitly describe each operation and change local state.
export function update(cart, action) {
  const next = [];
  for (let i = 0; i < cart.length; i++) {
    next.push({ id: cart[i].id, qty: cart[i].qty });
  }

  if (action.type === "clear") return [];
  let valid = false;
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === action.id) valid = true;
  }
  if (!valid) return next;

  let index = -1;
  for (let i = 0; i < next.length; i++) {
    if (next[i].id === action.id) index = i;
  }

  if (action.type === "add") {
    if (index === -1) next.push({ id: action.id, qty: 1 });
    else if (next[index].qty < MAX_QUANTITY) next[index].qty++;
  } else if (action.type === "remove") {
    if (index !== -1) next.splice(index, 1);
  } else if (action.type === "set" && Number.isInteger(action.qty)
      && action.qty >= 0 && action.qty <= MAX_QUANTITY) {
    if (index !== -1) {
      if (action.qty === 0) next.splice(index, 1);
      else next[index].qty = action.qty;
    }
  }
  return next;
}

export function summarize(cart) {
  let subtotal = 0;
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    for (let j = 0; j < products.length; j++) {
      if (products[j].id === cart[i].id) {
        subtotal += products[j].price * cart[i].qty;
        count += cart[i].qty;
        break;
      }
    }
  }
  let rate = 0;
  if (subtotal >= 20000) rate = 20;
  else if (subtotal >= 10000) rate = 10;
  const discount = Math.round(subtotal * rate / 100);
  return { subtotal, rate, discount, total: subtotal - discount, count };
}
