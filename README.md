# ATELIER — Premium Luxury Fashion E-Commerce

A full-stack e-commerce website with backend, database, and authentication. Features premium clothing brands including Gucci, Prada, Balenciaga, Saint Laurent, Bottega Veneta, and Loewe.

## Features

- **Backend API** — Node.js + Express REST API
- **Database** — SQLite with products, users, and cart
- **Authentication** — JWT-based sign up / sign in
- **User cart** — Cart synced to database when logged in
- **Hero & New Arrivals** — Editorial-style landing
- **Full collection** — Filterable product catalog
- **Product modal** — Quick view and add to cart
- **Shopping cart** — Slide-out sidebar (local when guest, DB when signed in)
- **Responsive design** — Desktop, tablet, mobile

## Tech Stack

- **Frontend:** HTML, CSS, vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** SQLite (sql.js)
- **Auth:** JWT, bcrypt
- **Fonts:** Cormorant Garamond, Outfit (Google Fonts)

## Getting Started

### 1. Install dependencies

```bash
cd server
npm install
```

### 2. Initialize the database

```bash
npm run init-db
```

### 3. Start the server

```bash
npm start
```

### 4. Open the app

Visit **http://localhost:3001**

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/products` | No | List products |
| GET | `/api/products/:id` | No | Product by ID |
| GET | `/api/cart` | Yes | Get cart |
| POST | `/api/cart` | Yes | Add to cart |
| PUT | `/api/cart/:productId` | Yes | Update quantity |
| DELETE | `/api/cart/:productId` | Yes | Remove from cart |

## Project Structure

```
├── index.html
├── styles.css
├── script.js
├── products.js          # Fallback data (optional)
├── server/
│   ├── server.js        # Express app
│   ├── db.js            # SQLite connection
│   ├── auth.js          # JWT middleware
│   ├── init-db.js       # Schema + seed
│   ├── atelier.db       # SQLite database (created by init-db)
│   └── routes/
│       ├── auth.js
│       ├── products.js
│       └── cart.js
└── README.md
```

## Environment

- `PORT` — Server port (default: 3001)
- `JWT_SECRET` — Secret for JWT signing (set in production)
