// Shared input data only. Each engine independently implements business logic.
// Prices are integer cents to avoid floating-point errors.
export const products = Object.freeze([
  { id: "keyboard", name: "Mechanical keyboard", price: 5000, category: "Accessories", icon: "keyboard" },
  { id: "mouse", name: "Wireless mouse", price: 2500, category: "Accessories", icon: "mouse" },
  { id: "headphones", name: "Studio headphones", price: 8000, category: "Audio", icon: "headphones" },
  { id: "monitor", name: "Desk monitor", price: 15000, category: "Displays", icon: "monitor" },
  { id: "speaker", name: "Portable speaker", price: 6500, category: "Audio", icon: "speaker" },
  { id: "hub", name: "USB-C hub", price: 3500, category: "Accessories", icon: "hub" }
].map(Object.freeze));

export const MAX_QUANTITY = 99;
export const DEMO_CART = Object.freeze([
  { id: "keyboard", qty: 1 }, { id: "mouse", qty: 2 }, { id: "headphones", qty: 1 }
].map(Object.freeze));
