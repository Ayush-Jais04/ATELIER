const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../auth');

const router = express.Router();

// All cart routes require auth
router.use(authMiddleware);

// Get cart
router.get('/', (req, res) => {
  const items = db.prepare(`
    SELECT ci.id, ci.product_id, ci.quantity, p.name, p.brand, p.price, p.image
    FROM cart_items ci
    JOIN products p ON p.id = ci.product_id
    WHERE ci.user_id = ?
    ORDER BY ci.created_at DESC
  `).all(req.user.id);

  const cart = items.map(i => ({
    id: i.product_id,
    quantity: i.quantity,
    name: i.name,
    brand: i.brand,
    price: i.price,
    image: i.image,
  }));

  res.json(cart);
});

// Add to cart
router.post('/', (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  const product = db.prepare('SELECT id FROM products WHERE id = ?').get(productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const existing = db.prepare(
    'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?'
  ).get(req.user.id, productId);

  if (existing) {
    db.prepare(
      'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?'
    ).run(quantity, existing.id);
  } else {
    db.prepare(
      'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)'
    ).run(req.user.id, productId, quantity);
  }

  res.status(201).json({ success: true });
});

// Update quantity
router.put('/:productId', (req, res) => {
  const productId = req.params.productId;
  const { quantity } = req.body;

  if (quantity === undefined || quantity < 0) {
    return res.status(400).json({ error: 'Valid quantity is required' });
  }

  if (quantity === 0) {
    db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?')
      .run(req.user.id, productId);
    return res.json({ success: true, removed: true });
  }

  const result = db.prepare(`
    UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?
  `).run(quantity, req.user.id, productId);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Cart item not found' });
  }

  res.json({ success: true });
});

// Remove from cart
router.delete('/:productId', (req, res) => {
  const result = db.prepare(
    'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?'
  ).run(req.user.id, req.params.productId);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Cart item not found' });
  }

  res.json({ success: true });
});

module.exports = router;
