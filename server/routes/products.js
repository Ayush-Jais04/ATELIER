const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all products
router.get('/', (req, res) => {
  const products = db.prepare(`
    SELECT id, name, brand, price, category, image, featured, description
    FROM products
    ORDER BY featured DESC, id ASC
  `).all();

  const formatted = products.map(p => ({
    ...p,
    featured: Boolean(p.featured),
  }));
  res.json(formatted);
});

// Get single product
router.get('/:id', (req, res) => {
  const product = db.prepare(`
    SELECT id, name, brand, price, category, image, featured, description
    FROM products WHERE id = ?
  `).get(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  product.featured = Boolean(product.featured);
  res.json(product);
});

module.exports = router;
