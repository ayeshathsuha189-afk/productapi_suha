const products = [
  // Category 1: Electronics
  { id: 1, name: "Laptop Pro", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone X", category: "Electronics", price: 25000, inStock: true },
  // Category 2: Furniture
  { id: 3, name: "Office Chair", category: "Furniture", price: 7500, inStock: true },
  { id: 4, name: "Desk Lamp", category: "Furniture", price: 1500, inStock: false }, // Out of stock
  // Category 3: Accessories
  { id: 5, name: "Wireless Mouse", category: "Accessories", price: 500, inStock: true },
  { id: 6, name: "USB-C Hub", category: "Accessories", price: 2000, inStock: false } // Out of stock
];

module.exports = products;