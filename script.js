// ATELIER — Premium E-Commerce with Backend & Auth

const API_BASE = window.location.origin;

// State
let PRODUCTS = [];
let cart = JSON.parse(localStorage.getItem('atelier-cart') || '[]');
let token = localStorage.getItem('atelier-token');
let user = JSON.parse(localStorage.getItem('atelier-user') || 'null');

// Fallback products from products.js (if API unavailable)
const FALLBACK_PRODUCTS = typeof PRODUCTS !== 'undefined' ? PRODUCTS : [];

// API helpers
async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = res.ok ? await res.json().catch(() => ({})) : null;
  if (!res.ok) throw { status: res.status, data };
  return data;
}

// DOM Elements
const navCart = document.querySelector('.nav-cart');
const navAuthBtn = document.getElementById('nav-auth-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const productModal = document.getElementById('product-modal');
const modalProductEl = document.getElementById('modal-product');
const newArrivalsGrid = document.getElementById('new-arrivals-grid');
const collectionGrid = document.getElementById('collection-grid');
const authModal = document.getElementById('auth-modal');
const authError = document.getElementById('auth-error');
const loginForm = document.getElementById('auth-login-form');
const registerForm = document.getElementById('auth-register-form');

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadProducts();
  if (user && token) await loadCartFromApi();
  renderNewArrivals();
  renderCollection();
  renderCart();
  updateCartCount();
  updateAuthUI();
  initEventListeners();
  initAuthListeners();
  initNavScroll();
});

async function loadProducts() {
  try {
    PRODUCTS = await api('/api/products');
  } catch {
    PRODUCTS = FALLBACK_PRODUCTS;
  }
}

function initEventListeners() {
  navCart?.addEventListener('click', openCart);
  navAuthBtn?.addEventListener('click', () => authModal?.classList.add('open'));
  cartOverlay?.addEventListener('click', () => { closeCart(); authModal?.classList.remove('open'); });
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);
  document.querySelector('.modal-close:not(.auth-close)')?.addEventListener('click', closeModal);
  document.querySelector('.auth-close')?.addEventListener('click', () => authModal?.classList.remove('open'));
  document.querySelector('.cart-checkout')?.addEventListener('click', handleCheckout);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => filterCollection(btn.dataset.filter));
  });
}

function initAuthListeners() {
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      loginForm.classList.toggle('hidden', tab.dataset.tab !== 'login');
      registerForm.classList.toggle('hidden', tab.dataset.tab !== 'register');
      authError.textContent = '';
    });
  });

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    authError.textContent = '';
    const fd = new FormData(loginForm);
    try {
      const { token: t, user: u } = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: fd.get('email'), password: fd.get('password') }),
      });
      setAuth(t, u);
      authModal?.classList.remove('open');
      await syncLocalCartToApi();
      renderCart();
      updateCartCount();
    } catch (err) {
      authError.textContent = err.data?.error || 'Login failed';
    }
  });

  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    authError.textContent = '';
    const fd = new FormData(registerForm);
    try {
      const { token: t, user: u } = await api('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          email: fd.get('email'),
          password: fd.get('password'),
          name: fd.get('name') || undefined,
        }),
      });
      setAuth(t, u);
      authModal?.classList.remove('open');
      renderCart();
      updateCartCount();
    } catch (err) {
      authError.textContent = err.data?.error || 'Registration failed';
    }
  });
}

function setAuth(t, u) {
  token = t;
  user = u;
  if (t) localStorage.setItem('atelier-token', t);
  else localStorage.removeItem('atelier-token');
  if (u) localStorage.setItem('atelier-user', JSON.stringify(u));
  else localStorage.removeItem('atelier-user');
  updateAuthUI();
}

function logout() {
  setAuth(null, null);
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
}

function updateAuthUI() {
  if (user) {
    navAuthBtn.textContent = user.email;
    navAuthBtn.classList.add('logged-in');
    navAuthBtn.onclick = () => {
      if (confirm('Sign out?')) logout();
    };
  } else {
    navAuthBtn.textContent = 'Account';
    navAuthBtn.classList.remove('logged-in');
    navAuthBtn.onclick = () => authModal?.classList.add('open');
  }
}

async function loadCartFromApi() {
  if (!token) return;
  try {
    const items = await api('/api/cart');
    cart = items;
    renderCart();
    updateCartCount();
  } catch {
    cart = [];
  }
}

function initNavScroll() {
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// New Arrivals
function renderNewArrivals() {
  const featured = PRODUCTS.filter(p => p.featured);
  newArrivalsGrid.innerHTML = featured.map(product => createProductCard(product)).join('');
  attachProductListeners(newArrivalsGrid);
}

// Full Collection
function renderCollection(filter = 'all') {
  const products = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.brand === filter);
  collectionGrid.innerHTML = products.map(product => createProductCard(product)).join('');
  attachProductListeners(collectionGrid);
}

function filterCollection(brand) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === brand);
  });
  renderCollection(brand);
}

function createProductCard(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">$${product.price.toLocaleString()}</p>
      </div>
      <div class="product-actions">
        <button class="btn quick-view" data-id="${product.id}">View</button>
        <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
      </div>
    </article>
  `;
}

function attachProductListeners(container) {
  if (!container) return;
  container.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-to-cart')) {
        e.stopPropagation();
        addToCart(parseInt(e.target.dataset.id));
      } else if (e.target.closest('.quick-view') || !e.target.closest('.product-actions')) {
        e.stopPropagation();
        openProductModal(parseInt(card.dataset.id));
      }
    });
  });
}

// Product Modal
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  modalProductEl.innerHTML = `
    <div class="modal-product-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-product-details">
      <span class="modal-product-brand">${product.brand}</span>
      <h2 class="modal-product-name">${product.name}</h2>
      <p class="modal-product-price">$${product.price.toLocaleString()}</p>
      <p class="modal-product-description">${product.description}</p>
      <button class="btn btn-primary add-to-cart-modal" data-id="${product.id}">Add to Cart</button>
    </div>
  `;
  modalProductEl.querySelector('.add-to-cart-modal')?.addEventListener('click', () => {
    addToCart(product.id);
    closeModal();
    openCart();
  });
  productModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  productModal.classList.remove('open');
  document.body.style.overflow = '';
}

// Cart
async function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  if (token) {
    try {
      await api('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      await loadCartFromApi();
    } catch {
      addToCartLocal(product);
    }
  } else {
    addToCartLocal(product);
  }
}

function addToCartLocal(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart();
  renderCart();
  updateCartCount();
}

async function removeFromCart(productId) {
  if (token) {
    try {
      await api(`/api/cart/${productId}`, { method: 'DELETE' });
      await loadCartFromApi();
      return;
    } catch {}
  }
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
  updateCartCount();
}

function saveCart() {
  if (!token) localStorage.setItem('atelier-cart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  navCart?.querySelector('.cart-count').textContent = count;
  navCart?.classList.toggle('has-items', count > 0);
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Discover something exceptional.' + (user ? '' : '<br><small>Sign in to sync your cart.</small>') + '</p>';
    cartTotalEl.textContent = '$0';
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-image" src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <span class="cart-item-brand">${item.brand}</span>
        <p class="cart-item-price">$${item.price.toLocaleString()} × ${item.quantity}</p>
        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
      </div>
    </div>
  `).join('');
  cartTotalEl.textContent = `$${total.toLocaleString()}`;
  cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeFromCart(parseInt(btn.dataset.id));
    });
  });
}

function openCart() {
  cartSidebar?.classList.add('open');
  cartOverlay?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar?.classList.remove('open');
  cartOverlay?.classList.remove('open');
  document.body.style.overflow = '';
}

function handleCheckout() {
  if (cart.length === 0) return;
  if (!user) {
    closeCart();
    authModal?.classList.add('open');
    return;
  }
  alert('Thank you for your interest. Checkout would connect to your payment processor.');
}

// Sync local cart to API when user logs in (merge on first load)
async function syncLocalCartToApi() {
  if (!token) return;
  const localCart = [...cart];
  for (const item of localCart) {
    try {
      await api('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ productId: item.id, quantity: item.quantity }),
      });
    } catch {}
  }
  await loadCartFromApi();
  localStorage.removeItem('atelier-cart'); // clear local after sync
}

// Close modals on escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
    authModal?.classList.remove('open');
  }
});
