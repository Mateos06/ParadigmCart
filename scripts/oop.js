import { products, MAX_QUANTITY } from "./catalog.js";

// OOP: objects own data and behavior. Private fields protect the cart state.
class CartItem {
  #qty;
  constructor(product, qty) {
    this.product = product;
    this.#qty = qty;
  }
  get id() { return this.product.id; }
  get qty() { return this.#qty; }
  set qty(value) {
    if (Number.isInteger(value) && value >= 1 && value <= MAX_QUANTITY) this.#qty = value;
  }
  getTotal() { return this.product.price * this.#qty; }
  toJSON() { return { id: this.id, qty: this.qty }; }
}

// Inheritance and polymorphism: each discount rule implements rate().
class DiscountRule {
  rate() { return 0; }
  amount(subtotal) { return Math.round(subtotal * this.rate() / 100); }
}
class StandardDiscount extends DiscountRule {
  rate() { return 10; }
}
class PremiumDiscount extends DiscountRule {
  rate() { return 20; }
}
class DiscountCalculator {
  static select(subtotal) {
    if (subtotal >= 20000) return new PremiumDiscount();
    if (subtotal >= 10000) return new StandardDiscount();
    return new DiscountRule();
  }
}

class ShoppingCart {
  #items;
  constructor(items) {
    this.#items = items.map(item =>
      new CartItem(products.find(product => product.id === item.id), item.qty));
  }
  #find(id) { return this.#items.find(item => item.id === id); }

  addProduct(id) {
    const product = products.find(product => product.id === id);
    if (!product) return;
    const item = this.#find(id);
    if (item) item.qty++;
    else this.#items.push(new CartItem(product, 1));
  }
  removeProduct(id) {
    this.#items = this.#items.filter(item => item.id !== id);
  }
  changeQuantity(id, qty) {
    const item = this.#find(id);
    if (!item || !Number.isInteger(qty) || qty < 0 || qty > MAX_QUANTITY) return;
    if (qty === 0) this.removeProduct(id);
    else item.qty = qty;
  }
  clear() { this.#items = []; }
  snapshot() { return this.#items.map(item => item.toJSON()); }

  summarize() {
    let subtotal = 0;
    let count = 0;
    for (const item of this.#items) {
      subtotal += item.getTotal();
      count += item.qty;
    }
    const rule = DiscountCalculator.select(subtotal);
    const rate = rule.rate();             // Polymorphic method call.
    const discount = rule.amount(subtotal);
    return { subtotal, rate, discount, total: subtotal - discount, count };
  }
}

export function update(cart, action) {
  const model = new ShoppingCart(cart);
  switch (action.type) {
    case "add": model.addProduct(action.id); break;
    case "remove": model.removeProduct(action.id); break;
    case "set": model.changeQuantity(action.id, action.qty); break;
    case "clear": model.clear(); break;
  }
  return model.snapshot();
}
export function summarize(cart) {
  return new ShoppingCart(cart).summarize();
}
