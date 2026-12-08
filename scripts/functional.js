import { products, MAX_QUANTITY } from "./catalog.js";

// FP: pure transformations, immutable updates, higher-order functions,
// composition and currying. No input mutation or application state.
const findProduct = id => products.find(product => product.id === id);
const removeProduct = id => cart => cart.filter(item => item.id !== id);
const validQty = qty => Number.isInteger(qty) && qty >= 0 && qty <= MAX_QUANTITY;

const addProduct = id => cart =>
  !findProduct(id) ? cart :
  cart.some(item => item.id === id)
    ? cart.map(item => item.id === id
      ? { ...item, qty: Math.min(MAX_QUANTITY, item.qty + 1) } : item)
    : [...cart, { id, qty: 1 }];

const changeQuantity = (id, qty) => cart =>
  !validQty(qty) ? cart :
  qty === 0 ? removeProduct(id)(cart) :
  cart.map(item => item.id === id ? { ...item, qty } : item);

export const update = (cart, action) => {
  const operations = {
    add: addProduct(action.id),
    remove: removeProduct(action.id),
    set: changeQuantity(action.id, action.qty),
    clear: () => []
  };
  // Return a fresh snapshot, even for an unrecognized operation.
  const operation = Object.hasOwn(operations, action.type) ? operations[action.type] : items => items;
  return operation(cart).map(item => ({ ...item }));
};

const pipe = (...functions) => input =>
  functions.reduce((value, fn) => fn(value), input);
const lineTotal = item => findProduct(item.id).price * item.qty;
const sum = values => values.reduce((total, value) => total + value, 0);
const calculateSubtotal = pipe(cart => cart.map(lineTotal), sum);
const countItems = pipe(cart => cart.map(item => item.qty), sum);
const discountRate = subtotal => subtotal >= 20000 ? 20 : subtotal >= 10000 ? 10 : 0;
const discountAmount = rate => subtotal => Math.round(subtotal * rate / 100);

export const summarize = cart => {
  const subtotal = calculateSubtotal(cart);
  const rate = discountRate(subtotal);
  const discount = discountAmount(rate)(subtotal);
  return { subtotal, rate, discount, total: subtotal - discount, count: countItems(cart) };
};
