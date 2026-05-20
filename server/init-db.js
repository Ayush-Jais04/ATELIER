const db = require('./db');
const { PRODUCTS } = require('./sample-data');

const forceReseed = process.argv.includes('--force');

async function main() {
  await db.init();

  const schema = `
-- Users
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price REAL NOT NULL,
  category TEXT,
  image TEXT,
  featured INTEGER DEFAULT 0,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Cart items (linked to user)
CREATE TABLE IF NOT EXISTS cart_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE(user_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_cart_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
`;

  db.exec(schema);

  const insertProduct = db.prepare(`
    INSERT INTO products (name, brand, price, category, image, featured, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const count = db.prepare('SELECT COUNT(*) as c FROM products').get();

  if (count.c === 0 || forceReseed) {
    if (forceReseed && count.c > 0) {
      db.exec('DELETE FROM cart_items');
      db.exec('DELETE FROM products');
      console.log('Cleared existing products for reseed.');
    }
    db.transaction(() => {
      for (const p of PRODUCTS) {
        insertProduct.run(p.name, p.brand, p.price, p.category, p.image, p.featured, p.description);
      }
    });
    console.log('Database seeded with', PRODUCTS.length, 'products.');
  } else {
    console.log('Database already has products. Skipping seed. Use --force to reseed.');
  }

  console.log('Database initialized successfully.');
}

main().catch(err => { console.error(err); process.exit(1); });
