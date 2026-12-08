import { products, MAX_QUANTITY } from "./catalog.js";

// Procedural: solve the problem through small, reusable procedures.
function findProduct(id) {
  for (const product of products) if (product.id === id) return product;
}

function findIndex(cart, id) {
  for (let i = 0; i < cart.length; i++) if (cart[i].id === id) return i;
  return -1;
}

function addProduct(cart, id) {
  const index = findIndex(cart, id);
  if (index === -1) cart.push({ id, qty: 1 });
  else if (cart[index].qty < MAX_QUANTITY) cart[index].qty++;
}

function removeProduct(cart, id) {
  const index = findIndex(cart, id);
  if (index !== -1) cart.splice(index, 1);
}

function changeQuantity(cart, id, qty) {
  if (!Number.isInteger(qty) || qty < 0 || qty > MAX_QUANTITY) return;
  const index = findIndex(cart, id);
  if (index === -1) return;
  if (qty === 0) removeProduct(cart, id);
  else cart[index].qty = qty;
}

export function update(cart, action) {
  const next = [];
  for (const item of cart) next.push({ ...item });
  if (action.type === "clear") return [];
  if (!findProduct(action.id)) return next;

  switch (action.type) {
    case "add": addProduct(next, action.id); break;
    case "remove": removeProduct(next, action.id); break;
    case "set": changeQuantity(next, action.id, action.qty); break;
  }
  return next;
}

function calculateSubtotal(cart) {
  let subtotal = 0;
  for (const item of cart) subtotal += findProduct(item.id).price * item.qty;
  return subtotal;
}

function countItems(cart) {
  let count = 0;
  for (const item of cart) count += item.qty;
  return count;
}

function getDiscountRate(subtotal) {
  if (subtotal >= 20000) return 20;
  if (subtotal >= 10000) return 10;
  return 0;
}

function calculateDiscount(subtotal, rate) {
  return Math.round(subtotal * rate / 100);
}

export function summarize(cart) {
  const subtotal = calculateSubtotal(cart);
  const rate = getDiscountRate(subtotal);
  const discount = calculateDiscount(subtotal, rate);
  return { subtotal, rate, discount, total: subtotal - discount, count: countItems(cart) };
}
