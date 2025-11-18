const express = require('express');
const products = require('./products'); 
const app = express();
const PORT = 3000;

// Middleware to serve static files (the index.html frontend)
app.use(express.static('public'));

// --- API ENDPOINT 1: GET /products (All Products) ---
app.get('/products', (req, res) => {
  res.json(products);
});

// --- API ENDPOINT 2: GET /products/categories (Unique Categories) ---
app.get('/products/categories', (req, res) => {
  // Use map and Set to extract and deduplicate categories efficiently
  const uniqueCategories = [...new Set(products.map(p => p.category))];
  
  // Response format must be a JSON object with a 'categories' array
  res.json({ categories: uniqueCategories });
});

// --- API ENDPOINT 3: GET /products/instock (Filter by In Stock) ---
app.get('/products/instock', (req, res) => {
  // Filter for products where inStock is true
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Product Display API running at http://localhost:${PORT}`);
});