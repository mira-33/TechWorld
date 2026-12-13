/* =========================================================
   TechWorld - Electronics & Gadgets  |  script.js
   Frontend-only: all data lives in JS arrays/objects and
   (optionally) localStorage. No database or server needed.
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   1. DATA
   --------------------------------------------------------- */
const CATEGORIES = {
  phones:      { label: 'Smartphones',        icon: '📱' },
  laptops:     { label: 'Laptops & Tablets',  icon: '💻' },
  audio:       { label: 'Audio & Wearables',  icon: '🎧' },
  accessories: { label: 'Accessories',        icon: '🔌' }
};

// Sample catalogue (prices in INR, for demo only)
const PRODUCTS = [
  // ---- Smartphones ----
  { id: 1, name: 'Apple iPhone 15 (128 GB)', brand: 'Apple', cat: 'phones', type: 'Apple iPhone', price: 79900, old: 89900, rating: 4.7, reviews: 2310, stock: 25, icon: '📱', featured: true,
    desc: 'A modern all-rounder with a bright OLED display, a fast chip and a dependable dual-camera system.',
    specs: { Display: '6.1" Super Retina XDR', Chip: 'A16 Bionic', Camera: '48 MP main + 12 MP ultra-wide', Storage: '128 GB', Connector: 'USB-C' } },
  { id: 2, name: 'Samsung Galaxy S24', brand: 'Samsung', cat: 'phones', type: 'Samsung Galaxy', price: 74999, old: 84999, rating: 4.6, reviews: 1840, stock: 18, icon: '📱', featured: true,
    desc: 'Compact flagship with a vivid AMOLED screen, strong cameras and on-device AI features.',
    specs: { Display: '6.2" Dynamic AMOLED 2X, 120 Hz', Camera: '50 MP triple camera', RAM: '8 GB', Storage: '256 GB', Battery: '4000 mAh' } },
  { id: 3, name: 'Google Pixel 8', brand: 'Google', cat: 'phones', type: 'Google Pixel', price: 62999, old: 75999, rating: 4.5, reviews: 960, stock: 12, icon: '📱', featured: true,
    desc: 'Clean Android experience with class-leading computational photography.',
    specs: { Display: '6.2" OLED, 120 Hz', Chip: 'Google Tensor G3', Camera: '50 MP + 12 MP', Storage: '128 GB', Updates: '7 years of OS updates' } },
  { id: 4, name: 'OnePlus 12', brand: 'OnePlus', cat: 'phones', type: 'OnePlus', price: 64999, rating: 4.5, reviews: 1120, stock: 4, icon: '📱', featured: false,
    desc: 'Flagship performance with super-fast wired charging and a smooth LTPO display.',
    specs: { Display: '6.82" LTPO AMOLED, 120 Hz', Chip: 'Snapdragon 8 Gen 3', RAM: '12 GB', Storage: '256 GB', Charging: '100 W wired' } },
  { id: 5, name: 'Xiaomi 14', brand: 'Xiaomi', cat: 'phones', type: 'Xiaomi', price: 69999, old: 74999, rating: 4.4, reviews: 540, stock: 9, icon: '📱', featured: false,
    desc: 'Compact powerhouse with Leica-tuned cameras and a premium build.',
    specs: { Display: '6.36" AMOLED, 120 Hz', Chip: 'Snapdragon 8 Gen 3', Camera: '50 MP Leica triple camera', Storage: '256 GB', Charging: '90 W wired' } },
  { id: 6, name: 'Samsung Galaxy A55 5G', brand: 'Samsung', cat: 'phones', type: 'Samsung Galaxy', price: 39999, rating: 4.3, reviews: 2210, stock: 40, icon: '📱', featured: true,
    desc: 'Great mid-range pick with a premium design, bright display and long battery life.',
    specs: { Display: '6.6" Super AMOLED, 120 Hz', Camera: '50 MP OIS main', RAM: '8 GB', Storage: '128 GB', Battery: '5000 mAh' } },
  { id: 7, name: 'Xiaomi Redmi Note 13 Pro', brand: 'Xiaomi', cat: 'phones', type: 'Xiaomi', price: 24999, old: 28999, rating: 4.2, reviews: 3100, stock: 0, icon: '📱', featured: false,
    desc: 'Value-packed phone with a high-resolution camera and fast charging.',
    specs: { Display: '6.67" AMOLED, 120 Hz', Camera: '200 MP main', RAM: '8 GB', Storage: '256 GB', Charging: '67 W' } },

  // ---- Laptops & Tablets ----
  { id: 8, name: 'Apple MacBook Air (M2)', brand: 'Apple', cat: 'laptops', type: 'MacBook', price: 114900, old: 119900, rating: 4.8, reviews: 1530, stock: 14, icon: '💻', featured: true,
    desc: 'Thin, light and silent with all-day battery life and excellent performance for everyday work.',
    specs: { Display: '13.6" Liquid Retina', Chip: 'Apple M2', Memory: '8 GB unified', Storage: '256 GB SSD', Weight: '1.24 kg' } },
  { id: 9, name: 'Dell XPS 13', brand: 'Dell', cat: 'laptops', type: 'Dell XPS', price: 129990, rating: 4.5, reviews: 420, stock: 6, icon: '💻', featured: false,
    desc: 'Premium ultraportable with an edge-to-edge display and a machined aluminium chassis.',
    specs: { Display: '13.4" FHD+ InfinityEdge', Processor: 'Intel Core Ultra 7', Memory: '16 GB', Storage: '512 GB SSD', Weight: '1.19 kg' } },
  { id: 10, name: 'HP Spectre x360 14', brand: 'HP', cat: 'laptops', type: 'HP Spectre', price: 139999, old: 154999, rating: 4.4, reviews: 310, stock: 5, icon: '💻', featured: false,
    desc: 'Elegant 2-in-1 convertible with a gorgeous OLED touchscreen and pen support.',
    specs: { Display: '14" 2.8K OLED touch', Processor: 'Intel Core Ultra 7', Memory: '16 GB', Storage: '1 TB SSD', Form: '360° convertible' } },
  { id: 11, name: 'Apple iPad Air (M2)', brand: 'Apple', cat: 'laptops', type: 'iPad', price: 59900, rating: 4.7, reviews: 870, stock: 20, icon: '📲', featured: true,
    desc: 'Powerful, portable tablet for drawing, studying, streaming and light productivity.',
    specs: { Display: '11" Liquid Retina', Chip: 'Apple M2', Storage: '128 GB', Camera: '12 MP', Support: 'Apple Pencil Pro' } },
  { id: 12, name: 'Microsoft Surface Pro 9', brand: 'Microsoft', cat: 'laptops', type: 'Surface Pro', price: 119999, rating: 4.3, reviews: 260, stock: 3, icon: '💻', featured: false,
    desc: 'A versatile tablet-laptop hybrid with a detachable keyboard and a crisp 120 Hz display.',
    specs: { Display: '13" PixelSense Flow, 120 Hz', Processor: 'Intel Core i5 (12th Gen)', Memory: '8 GB', Storage: '256 GB SSD', OS: 'Windows 11' } },

  // ---- Audio & Wearables ----
  { id: 13, name: 'Sony WH-1000XM5 Headphones', brand: 'Sony', cat: 'audio', type: 'Headphones', price: 29990, old: 34990, rating: 4.7, reviews: 2650, stock: 22, icon: '🎧', featured: true,
    desc: 'Industry-leading noise cancellation with rich sound and comfortable, lightweight design.',
    specs: { Type: 'Over-ear wireless', ANC: 'Yes, adaptive', Battery: 'Up to 30 hours', Connectivity: 'Bluetooth 5.2, multipoint', Charging: 'USB-C fast charge' } },
  { id: 14, name: 'Apple AirPods Pro (2nd Gen)', brand: 'Apple', cat: 'audio', type: 'Earbuds', price: 24900, rating: 4.8, reviews: 3900, stock: 30, icon: '🎧', featured: true,
    desc: 'Compact earbuds with active noise cancellation, transparency mode and spatial audio.',
    specs: { Type: 'In-ear wireless', ANC: 'Yes', Battery: 'Up to 6 hours (30 with case)', Case: 'MagSafe / USB-C', Resistance: 'Sweat & water resistant' } },
  { id: 15, name: 'Samsung Galaxy Watch6', brand: 'Samsung', cat: 'audio', type: 'Smartwatches', price: 29999, old: 34999, rating: 4.4, reviews: 780, stock: 15, icon: '⌚', featured: false,
    desc: 'Stylish smartwatch with health tracking, sleep coaching and a bright AMOLED display.',
    specs: { Display: '1.5" Super AMOLED', Sensors: 'Heart rate, ECG, BIA', Battery: 'Up to 40 hours', Water: '5 ATM', OS: 'Wear OS' } },
  { id: 16, name: 'Apple Watch SE', brand: 'Apple', cat: 'audio', type: 'Smartwatches', price: 29900, rating: 4.6, reviews: 640, stock: 10, icon: '⌚', featured: false,
    desc: 'Essential Apple Watch features - fitness, safety and notifications - at a friendly price.',
    specs: { Display: 'Retina LTPO OLED', Sensors: 'Heart rate, accelerometer, gyro', Battery: 'Up to 18 hours', Water: 'Swim-proof', Features: 'Crash detection' } },
  { id: 17, name: 'JBL Flip 6 Portable Speaker', brand: 'JBL', cat: 'audio', type: 'Speakers', price: 9999, old: 12999, rating: 4.6, reviews: 5120, stock: 35, icon: '🔊', featured: true,
    desc: 'Punchy, waterproof Bluetooth speaker that sounds big and goes anywhere.',
    specs: { Output: '30 W', Battery: 'Up to 12 hours', Rating: 'IP67 waterproof & dustproof', Connectivity: 'Bluetooth 5.1', Feature: 'PartyBoost pairing' } },
  { id: 18, name: 'Xiaomi Smart Band 8', brand: 'Xiaomi', cat: 'audio', type: 'Fitness Bands', price: 2999, rating: 4.3, reviews: 4400, stock: 60, icon: '⌚', featured: false,
    desc: 'Light fitness band with a bright AMOLED screen, 150+ workout modes and long battery life.',
    specs: { Display: '1.62" AMOLED', Battery: 'Up to 16 days', Water: '5 ATM', Sensors: 'Heart rate, SpO2', Modes: '150+ sports modes' } },
  { id: 19, name: 'boAt Airdopes 141 Earbuds', brand: 'boAt', cat: 'audio', type: 'Earbuds', price: 1299, old: 2990, rating: 4.1, reviews: 12000, stock: 100, icon: '🎧', featured: false,
    desc: 'Budget true-wireless earbuds with low-latency mode and long playtime.',
    specs: { Type: 'In-ear true wireless', Battery: 'Up to 42 hours with case', Mode: 'Low-latency gaming mode', Connectivity: 'Bluetooth 5.3', Resistance: 'IPX4' } },

  // ---- Accessories ----
  { id: 20, name: 'Anker 65W GaN Fast Charger', brand: 'Anker', cat: 'accessories', type: 'Chargers & Cables', price: 2999, rating: 4.5, reviews: 1900, stock: 50, icon: '🔌', featured: true,
    desc: 'Pocket-sized GaN charger that powers a laptop, phone and tablet at the same time.',
    specs: { Output: '65 W max', Ports: '2× USB-C + 1× USB-A', Technology: 'GaN', Protection: 'Over-heat & surge safe', Compatibility: 'Phones, tablets, laptops' } },
  { id: 21, name: 'Anker PowerCore 20000 mAh Power Bank', brand: 'Anker', cat: 'accessories', type: 'Power Banks', price: 3499, old: 4499, rating: 4.4, reviews: 2300, stock: 28, icon: '🔋', featured: false,
    desc: 'High-capacity power bank that charges most phones four or more times.',
    specs: { Capacity: '20,000 mAh', Output: '20 W USB-C PD', Ports: 'USB-C + 2× USB-A', Weight: '~350 g', Feature: 'Pass-through charging' } },
  { id: 22, name: 'Spigen Tough Armor Phone Case', brand: 'Spigen', cat: 'accessories', type: 'Phone Cases', price: 1499, rating: 4.3, reviews: 800, stock: 70, icon: '🛡️', featured: false,
    desc: 'Dual-layer protection with a built-in kickstand and raised camera lip.',
    specs: { Material: 'TPU + polycarbonate', Protection: 'Drop-tested', Feature: 'Built-in kickstand', Fit: 'Model-specific', Charging: 'Wireless-charging friendly' } },
  { id: 23, name: 'Tempered Glass Screen Protector (2-pack)', brand: 'Spigen', cat: 'accessories', type: 'Screen Protectors', price: 599, rating: 4.0, reviews: 3200, stock: 150, icon: '📲', featured: false,
    desc: 'Scratch-resistant 9H glass with an easy alignment tray - two in the pack.',
    specs: { Hardness: '9H', Thickness: '0.33 mm', Coating: 'Oleophobic', Pack: '2 pieces', Install: 'Alignment tray included' } },
  { id: 24, name: 'UGREEN USB-C Hub 7-in-1', brand: 'UGREEN', cat: 'accessories', type: 'Adapters', price: 2499, rating: 4.2, reviews: 900, stock: 33, icon: '🔗', featured: false,
    desc: 'Add HDMI, USB-A, SD card reader and pass-through charging to your laptop or tablet.',
    specs: { Ports: 'HDMI 4K, 2× USB-A, SD, microSD, USB-C PD', Video: '4K @ 30 Hz', 'Power pass-through': 'Up to 100 W', Body: 'Aluminium', Compatibility: 'USB-C laptops & tablets' } },
  { id: 25, name: 'Braided USB-C Cable (1.5 m)', brand: 'Anker', cat: 'accessories', type: 'Chargers & Cables', price: 799, rating: 4.4, reviews: 2800, stock: 200, icon: '🔌', featured: false,
    desc: 'Durable nylon-braided cable for fast charging and data transfer.',
    specs: { Length: '1.5 m', Power: 'Up to 60 W', Data: 'USB 2.0', Build: 'Braided nylon', Ends: 'USB-C to USB-C' } }
];

const BRANDS = [...new Set(PRODUCTS.map(p => p.brand))].sort();
const MAX_PRICE = 150000;
const MAX_PER_ITEM = 10;
const COUPONS = { TECH10: 0.10 };
const STAGES = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];
const STAGE_SECONDS = 30; // simulated tracking: moves one stage every 30 s

const SEED_REVIEWS = {
  1:  [{ user: 'Karthik S.', rating: 5, text: 'Camera is superb and USB-C finally makes life easier.', date: '2026-10-02' }],
  13: [{ user: 'Divya M.',   rating: 5, text: 'Noise cancellation is unreal on flights. Very comfortable.', date: '2026-09-18' },
       { user: 'Arjun P.',   rating: 4, text: 'Great sound, case is a bit bulky.', date: '2026-11-04' }]
};

/* ---------------------------------------------------------
   2. HELPERS
   --------------------------------------------------------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const getP = id => PRODUCTS.find(p => p.id === Number(id));
const discountPct = p => (p.old ? Math.round((1 - p.price / p.old) * 100) : 0);
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const maxQty = p => Math.min(p.stock, MAX_PER_ITEM);
const RE = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, phone: /^[6-9]\d{9}$/, pin: /^\d{6}$/, upi: /^[\w.\-]{2,}@[a-zA-Z]{2,}$/ };

function load(key, fallback) {
  try { const v = localStorage.getItem('techworld_' + key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function save(key) {
  try { localStorage.setItem('techworld_' + key, JSON.stringify(state[key])); } catch (e) { /* storage unavailable - keep in memory */ }
}

/* ---------------------------------------------------------
   3. STATE
   --------------------------------------------------------- */
const state = {
  cart:      load('cart', []),         // [{id, qty}]
  wish:      load('wish', []),         // [productId]
  users:     load('users', []),        // [{name,email,phone,password}]  (demo only!)
  session:   load('session', null),    // logged-in email
  orders:    load('orders', []),
  reviews:   load('reviews', SEED_REVIEWS),
  addresses: load('addresses', {}),    // { email: [address] }
  coupon:    load('coupon', null),
  redirect:  null,
  filters:   { q: '', cat: '', brands: [], maxPrice: MAX_PRICE, minRating: 0, sort: 'featured' }
};
state.cart = state.cart.filter(c => getP(c.id));

// Built-in demo account so reviewers can log in without registering (demo only)
if (!state.users.some(u => u.email === 'demo@techworld.com')) {
  state.users.push({ name: 'Demo User', email: 'demo@techworld.com', phone: '9876543210', password: 'demo123' });
  save('users');
}
let current = { page: 'home', arg: '' };

const currentUser = () => state.users.find(u => u.email === state.session) || null;

function ratingOf(p) {
  const rs = state.reviews[p.id] || [];
  if (!rs.length) return { avg: p.rating, count: p.reviews };
  const sum = rs.reduce((s, r) => s + r.rating, 0);
  return { avg: (p.rating * p.reviews + sum) / (p.reviews + rs.length), count: p.reviews + rs.length };
}

/* ---------------------------------------------------------
   4. UI PRIMITIVES (toast, badges, messages)
   --------------------------------------------------------- */
function toast(msg, type = 'ok') {
  const t = document.createElement('div');
  t.className = 'toast' + (type === 'error' ? ' error' : '');
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 350); }, 2600);
}
function setMsg(id, text, ok = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('ok', ok);
}
function updateBadges() {
  const n = totals().count;
  const cc = $('#cartCount'), wc = $('#wishCount');
  cc.textContent = n; cc.dataset.n = n;
  wc.textContent = state.wish.length; wc.dataset.n = state.wish.length;
  const u = currentUser();
  $('#accountLabel').textContent = u ? u.name.split(' ')[0] : 'Login';
}
function stockBadge(p) {
  if (p.stock === 0) return '<span class="stock out">● Out of stock</span>';
  if (p.stock <= 5)  return `<span class="stock low">● Only ${p.stock} left</span>`;
  return '<span class="stock in">● In stock</span>';
}

/* ---------------------------------------------------------
   5. CART LOGIC
   --------------------------------------------------------- */
function totals() {
  let subtotal = 0, count = 0;
  state.cart.forEach(c => { const p = getP(c.id); subtotal += p.price * c.qty; count += c.qty; });
  const discount = state.coupon && COUPONS[state.coupon] ? Math.round(subtotal * COUPONS[state.coupon]) : 0;
  const shipping = subtotal === 0 ? 0 : (subtotal - discount >= 999 ? 0 : 99);
  return { subtotal, discount, shipping, total: subtotal - discount + shipping, count };
}

function addToCart(id, qty = 1) {
  const p = getP(id);
  if (!p) return;
  if (p.stock <= 0) return toast('Sorry, this item is out of stock', 'error');
  const item = state.cart.find(c => c.id === p.id);
  const cur = item ? item.qty : 0;
  const next = Math.min(cur + qty, maxQty(p));
  if (next === cur) return toast(`Maximum quantity (${maxQty(p)}) reached for this item`, 'error');
  if (item) item.qty = next; else state.cart.push({ id: p.id, qty: next });
  save('cart'); updateBadges();
  toast(`✔ ${p.name} added to cart`);
}
function setQty(id, qty) {
  const p = getP(id);
  const item = state.cart.find(c => c.id === Number(id));
  if (!item) return;
  if (qty <= 0) state.cart = state.cart.filter(c => c !== item);
  else item.qty = Math.min(qty, maxQty(p));
  save('cart'); updateBadges(); renderCart();
}
function toggleWish(id) {
  id = Number(id);
  const i = state.wish.indexOf(id);
  if (i > -1) { state.wish.splice(i, 1); toast('Removed from wishlist'); }
  else { state.wish.push(id); toast('♥ Added to wishlist'); }
  save('wish'); updateBadges(); updateWishButtons();
  if (current.page === 'wishlist') renderWishlist();
  if (current.page === 'account' && current.arg === 'wishlist') renderAccount();
}
function updateWishButtons() {
  $$('[data-action="wish"]').forEach(b => {
    const on = state.wish.includes(Number(b.dataset.id));
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
    b.textContent = b.classList.contains('wish-lg') ? (on ? '♥ In wishlist' : '♡ Add to wishlist') : (on ? '♥' : '♡');
  });
}

/* ---------------------------------------------------------
   6. PRODUCT CARD / LISTS
   --------------------------------------------------------- */
function productCard(p) {
  const out = p.stock === 0;
  const on = state.wish.includes(p.id);
  const r = ratingOf(p);
  return `
  <article class="card">
    ${p.old ? `<span class="badge sale">-${discountPct(p)}%</span>` : ''}
    <button class="wish ${on ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${on}" aria-label="Toggle wishlist for ${esc(p.name)}">${on ? '♥' : '♡'}</button>
    <a class="card-img cat-${p.cat}" href="#/product/${p.id}" aria-label="View ${esc(p.name)}"><span>${p.icon}</span></a>
    <div class="card-body">
      <small class="brand">${esc(p.brand)}</small>
      <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
      <div class="stars" aria-label="Rated ${r.avg.toFixed(1)} out of 5">${stars(r.avg)}<span>(${r.count.toLocaleString('en-IN')})</span></div>
      <div class="price"><strong>${fmt(p.price)}</strong>${p.old ? `<del>${fmt(p.old)}</del>` : ''}</div>
      ${stockBadge(p)}
      <button class="btn btn-primary btn-sm" data-action="add" data-id="${p.id}" ${out ? 'disabled' : ''}>${out ? 'Out of stock' : '🛒 Add to cart'}</button>
    </div>
  </article>`;
}
const emptyBox = (icon, title, text, btn = '') =>
  `<div class="empty"><span class="big">${icon}</span><h3>${title}</h3><p>${text}</p>${btn}</div>`;

/* ---------------------------------------------------------
   7. PAGE RENDERERS
   --------------------------------------------------------- */
/* ----- Home ----- */
function renderHome() {
  $('#featuredGrid').innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 8).map(productCard).join('');
  $('#dealsGrid').innerHTML = PRODUCTS.filter(p => p.old && p.stock > 0)
    .sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 4).map(productCard).join('');
}

/* ----- Shop (listing + filters) ----- */
function renderShop(params) {
  const f = state.filters;
  f.q = (params.get('q') || '').trim();
  f.cat = CATEGORIES[params.get('cat')] ? params.get('cat') : '';
  f.brands = []; f.maxPrice = MAX_PRICE; f.minRating = 0; f.sort = 'featured';

  $('#fCategory').value = f.cat;
  $('#fPrice').value = MAX_PRICE;
  $('#fRating').value = '0';
  $('#sortSelect').value = 'featured';
  drawBrandFilters();
  drawShopGrid();
}
function drawBrandFilters() {
  const f = state.filters;
  const list = [...new Set(PRODUCTS.filter(p => !f.cat || p.cat === f.cat).map(p => p.brand))].sort();
  $('#brandFilters').innerHTML = list.map(b =>
    `<label><input type="checkbox" value="${esc(b)}" ${f.brands.includes(b) ? 'checked' : ''}> ${esc(b)}</label>`).join('');
}
function filteredProducts() {
  const f = state.filters;
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter(p => {
    if (f.cat && p.cat !== f.cat) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    if (p.price > f.maxPrice) return false;
    if (ratingOf(p).avg < f.minRating) return false;
    if (words.length) {
      const hay = `${p.name} ${p.brand} ${p.type} ${CATEGORIES[p.cat].label}`.toLowerCase();
      if (!words.every(w => hay.includes(w))) return false;
    }
    return true;
  });
  const sorts = {
    'featured':   (a, b) => (b.featured - a.featured) || (ratingOf(b).avg - ratingOf(a).avg),
    'price-asc':  (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'rating':     (a, b) => ratingOf(b).avg - ratingOf(a).avg,
    'discount':   (a, b) => discountPct(b) - discountPct(a),
    'name':       (a, b) => a.name.localeCompare(b.name)
  };
  return list.sort(sorts[f.sort] || sorts.featured);
}
function drawShopGrid() {
  const f = state.filters;
  const list = filteredProducts();
  const title = f.q ? `Results for “${esc(f.q)}”` : (f.cat ? CATEGORIES[f.cat].label : 'All Products');
  $('#shopTitle').innerHTML = title;
  $('#shopCrumb').textContent = f.cat ? CATEGORIES[f.cat].label : 'Shop';
  $('#fPriceVal').textContent = fmt(f.maxPrice);
  $('#resultCount').textContent = `${list.length} product${list.length === 1 ? '' : 's'} found`;
  $('#activeQuery').innerHTML = f.q
    ? `<span class="chip">Search: <b>${esc(f.q)}</b> <a href="#/shop${f.cat ? '?cat=' + f.cat : ''}" aria-label="Clear search">✕</a></span>` : '';
  $('#productGrid').innerHTML = list.length
    ? list.map(productCard).join('')
    : emptyBox('🔍', 'No products found', 'Try a different search or clear some filters.',
        '<button class="btn btn-primary" data-action="clear-filters">Clear filters</button>');
}

/* ----- Product detail ----- */
function renderProduct(id) {
  const p = getP(id);
  const box = $('#productDetail');
  if (!p) {
    box.innerHTML = emptyBox('😕', 'Product not found', 'The product you are looking for does not exist.', '<a class="btn btn-primary" href="#/shop">Back to shop</a>');
    $('#reviewsBox').innerHTML = ''; $('#relatedGrid').innerHTML = '';
    return;
  }
  document.title = `${p.name} | TechWorld`;
  const r = ratingOf(p);
  const on = state.wish.includes(p.id);
  const out = p.stock === 0;
  box.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/home">Home</a> / <a href="#/shop?cat=${p.cat}">${CATEGORIES[p.cat].label}</a> / ${esc(p.name)}</nav>
    <div class="detail">
      <div class="gallery"><div class="main-img cat-${p.cat}"><span>${p.icon}</span></div></div>
      <div class="info">
        <span class="brand">${esc(p.brand)} · ${esc(p.type)}</span>
        <h1>${esc(p.name)}</h1>
        <div class="stars">${stars(r.avg)} <span>${r.avg.toFixed(1)} · ${r.count.toLocaleString('en-IN')} ratings</span></div>
        <div class="price">
          <strong>${fmt(p.price)}</strong>
          ${p.old ? `<del>${fmt(p.old)}</del><span class="off">${discountPct(p)}% off</span>` : ''}
        </div>
        <p>${stockBadge(p)}</p>
        <p class="desc">${esc(p.desc)}</p>
        <table class="specs"><tbody>
          ${Object.entries(p.specs).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
        </tbody></table>
        <div class="buy-row">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-action="detail-dec" aria-label="Decrease quantity" ${out ? 'disabled' : ''}>−</button>
            <input type="number" id="detailQty" value="1" min="1" max="${maxQty(p)}" ${out ? 'disabled' : ''} aria-label="Quantity">
            <button type="button" data-action="detail-inc" aria-label="Increase quantity" ${out ? 'disabled' : ''}>+</button>
          </div>
          <button class="btn btn-primary btn-lg" data-action="add-detail" data-id="${p.id}" ${out ? 'disabled' : ''}>🛒 Add to cart</button>
          <button class="btn btn-dark btn-lg" data-action="buy-now" data-id="${p.id}" ${out ? 'disabled' : ''}>Buy now</button>
          <button class="wish-lg ${on ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${on}">${on ? '♥ In wishlist' : '♡ Add to wishlist'}</button>
        </div>
      </div>
    </div>`;
  renderReviews(p);
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 4);
  $('#relatedGrid').innerHTML = related.map(productCard).join('');
}
function renderReviews(p) {
  const list = state.reviews[p.id] || [];
  const r = ratingOf(p);
  const u = currentUser();
  $('#reviewsBox').innerHTML = `
    <div class="reviews">
      <h2>Ratings &amp; Reviews</h2>
      <div class="rev-summary"><div class="score">${r.avg.toFixed(1)}</div><div><div class="stars">${stars(r.avg)}</div><small>${r.count.toLocaleString('en-IN')} ratings</small></div></div>
      ${list.length ? list.map(v => `
        <div class="review"><header><b>${esc(v.user)}</b><span class="stars">${stars(v.rating)}</span><small>${esc(v.date)}</small></header><p>${esc(v.text)}</p></div>`).join('')
        : '<p class="hint">No written reviews yet - be the first to share your experience.</p>'}
      ${u ? `
        <form id="reviewForm" class="review-form form" data-id="${p.id}" novalidate>
          <h3>Write a review</h3>
          <div class="field"><label for="rvRating">Your rating</label>
            <select id="rvRating"><option value="5">5 - Excellent</option><option value="4">4 - Good</option><option value="3">3 - Average</option><option value="2">2 - Poor</option><option value="1">1 - Terrible</option></select></div>
          <div class="field"><label for="rvText">Your review</label><textarea id="rvText" rows="3" maxlength="400" required></textarea></div>
          <p class="form-msg" id="reviewMsg" role="alert"></p>
          <button class="btn btn-primary" type="submit">Submit review</button>
        </form>`
        : '<p><a href="#/auth" data-action="need-login">Log in</a> to write a review.</p>'}
    </div>`;
}

/* ----- Wishlist ----- */
function wishlistHTML() {
  const items = state.wish.map(getP).filter(Boolean);
  return items.length
    ? `<div class="grid">${items.map(productCard).join('')}</div>`
    : emptyBox('💔', 'Your wishlist is empty', 'Tap the heart on any product to save it here.', '<a class="btn btn-primary" href="#/shop">Browse products</a>');
}
function renderWishlist() { $('#wishContent').innerHTML = wishlistHTML(); }

/* ----- Cart ----- */
function cartRow(c) {
  const p = getP(c.id);
  return `
  <div class="cart-row">
    <a class="thumb cat-${p.cat}" href="#/product/${p.id}" aria-hidden="true" tabindex="-1">${p.icon}</a>
    <div class="cr-info">
      <a class="cr-name" href="#/product/${p.id}">${esc(p.name)}</a>
      <small>${esc(p.brand)} · ${fmt(p.price)} each</small>
      ${stockBadge(p)}
    </div>
    <div class="qty" role="group" aria-label="Quantity for ${esc(p.name)}">
      <button data-action="dec" data-id="${p.id}" aria-label="Decrease quantity">−</button>
      <span aria-live="polite">${c.qty}</span>
      <button data-action="inc" data-id="${p.id}" aria-label="Increase quantity" ${c.qty >= maxQty(p) ? 'disabled' : ''}>+</button>
    </div>
    <strong class="cr-total">${fmt(p.price * c.qty)}</strong>
    <button class="icon-x" data-action="remove" data-id="${p.id}" aria-label="Remove ${esc(p.name)}">✕</button>
  </div>`;
}
function summaryRows(t) {
  return `
    <div class="sum-row"><span>Subtotal (${t.count} item${t.count === 1 ? '' : 's'})</span><span>${fmt(t.subtotal)}</span></div>
    ${t.discount ? `<div class="sum-row disc"><span>Coupon ${esc(state.coupon)}</span><span>− ${fmt(t.discount)}</span></div>` : ''}
    <div class="sum-row"><span>Shipping</span><span>${t.shipping ? fmt(t.shipping) : 'FREE'}</span></div>
    <div class="sum-row total"><span>Total</span><span>${fmt(t.total)}</span></div>`;
}
function renderCart() {
  const box = $('#cartContent');
  if (!state.cart.length) {
    box.innerHTML = emptyBox('🛒', 'Your cart is empty', 'Looks like you haven\'t added anything yet.', '<a class="btn btn-primary" href="#/shop">Start shopping</a>');
    return;
  }
  const t = totals();
  box.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${state.cart.map(cartRow).join('')}</div>
      <aside class="summary">
        <h3>Order Summary</h3>
        ${summaryRows(t)}
        <form id="couponForm" class="coupon">
          <input type="text" id="couponInput" placeholder="Coupon code (TECH10)" aria-label="Coupon code" value="${esc(state.coupon || '')}">
          <button class="btn btn-outline btn-sm" type="submit">Apply</button>
        </form>
        <a class="btn btn-primary btn-block btn-lg" href="#/checkout">Proceed to Checkout</a>
        <p class="hint" style="margin-top:.8rem">Free shipping on orders of ₹999 and above.</p>
      </aside>
    </div>`;
}

/* ----- Checkout ----- */
function renderCheckout() {
  const u = currentUser();
  if (!state.cart.length) {
    $('#checkoutContent').innerHTML = emptyBox('🛒', 'Nothing to check out', 'Add some products to your cart first.', '<a class="btn btn-primary" href="#/shop">Shop now</a>');
    return;
  }
  const t = totals();
  const addrs = state.addresses[u.email] || [];
  $('#checkoutContent').innerHTML = `
    <form id="checkoutForm" class="checkout-layout" novalidate>
      <div>
        <div class="panel">
          <h3>1. Shipping address</h3>
          ${addrs.length ? `<div class="field"><label for="savedAddr">Use a saved address</label>
            <select id="savedAddr"><option value="">- Select -</option>${addrs.map(a => `<option value="${a.id}">${esc(a.name)} - ${esc(a.address)}, ${esc(a.city)}</option>`).join('')}</select></div>` : ''}
          <div class="field-row">
            <div class="field"><label for="shipName">Full name</label><input id="shipName" type="text" value="${esc(u.name)}" autocomplete="name"></div>
            <div class="field"><label for="shipPhone">Mobile number</label><input id="shipPhone" type="tel" inputmode="numeric" maxlength="10" value="${esc(u.phone || '')}" autocomplete="tel"></div>
          </div>
          <div class="field"><label for="shipAddress">Address</label><input id="shipAddress" type="text" placeholder="House no., street, area" autocomplete="street-address"></div>
          <div class="field-row">
            <div class="field"><label for="shipCity">City</label><input id="shipCity" type="text" autocomplete="address-level2"></div>
            <div class="field"><label for="shipState">State</label><input id="shipState" type="text" autocomplete="address-level1"></div>
          </div>
          <div class="field"><label for="shipPin">PIN code</label><input id="shipPin" type="text" inputmode="numeric" maxlength="6" autocomplete="postal-code"></div>
          <label class="check"><input type="checkbox" id="saveAddr" checked> Save this address for next time</label>
        </div>

        <div class="panel">
          <h3>2. Payment method</h3>
          <div class="test-note">🧪 <b>Payment gateway simulation.</b> No real payment is taken - never enter real card details. Test card: <code>4242 4242 4242 4242</code>, any future expiry, any CVV. Test UPI: <code>demo@upi</code>.</div>
          <div class="pay-options" role="radiogroup" aria-label="Payment method">
            <label class="pay-option"><input type="radio" name="pay" value="card" checked> 💳 Credit / Debit card</label>
            <label class="pay-option"><input type="radio" name="pay" value="upi"> 📲 UPI</label>
            <label class="pay-option"><input type="radio" name="pay" value="cod"> 💵 Cash on delivery</label>
          </div>
          <div id="payCard">
            <div class="field"><label for="cardName">Name on card</label><input id="cardName" type="text" autocomplete="cc-name"></div>
            <div class="field"><label for="cardNumber">Card number</label><input id="cardNumber" type="text" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" autocomplete="cc-number"></div>
            <div class="field-row">
              <div class="field"><label for="cardExp">Expiry (MM/YY)</label><input id="cardExp" type="text" inputmode="numeric" maxlength="5" placeholder="MM/YY" autocomplete="cc-exp"></div>
              <div class="field"><label for="cardCvv">CVV</label><input id="cardCvv" type="password" inputmode="numeric" maxlength="4" autocomplete="cc-csc"></div>
            </div>
          </div>
          <div id="payUpi" hidden><div class="field"><label for="upiId">UPI ID</label><input id="upiId" type="text" placeholder="name@bank"></div></div>
          <div id="payCod" hidden><p class="hint">Pay in cash when your order arrives.</p></div>
        </div>
        <p class="form-msg" id="checkoutMsg" role="alert"></p>
      </div>

      <aside class="summary">
        <h3>Order Summary</h3>
        ${state.cart.map(c => { const p = getP(c.id); return `<div class="mini-item"><span>${esc(p.name)} × ${c.qty}</span><b>${fmt(p.price * c.qty)}</b></div>`; }).join('')}
        <div style="margin-top:1rem">${summaryRows(t)}</div>
        <button class="btn btn-primary btn-block btn-lg" type="submit">Place order · ${fmt(t.total)}</button>
        <p class="hint" style="margin-top:.8rem"><a href="#/cart">← Back to cart</a></p>
      </aside>
    </form>`;
}
function luhn(num) {
  let sum = 0, alt = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let n = Number(num[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
}
function validateAddress(a) {
  if (a.name.trim().length < 2) return 'Please enter the recipient name.';
  if (!RE.phone.test(a.phone)) return 'Enter a valid 10-digit mobile number.';
  if (a.address.trim().length < 5) return 'Please enter your full address.';
  if (!a.city.trim() || !a.state.trim()) return 'Please enter city and state.';
  if (!RE.pin.test(a.pin)) return 'Enter a valid 6-digit PIN code.';
  return '';
}
function placeOrder() {
  const u = currentUser();
  const val = id => $(id).value.trim();
  const address = { id: Date.now(), name: val('#shipName'), phone: val('#shipPhone'), address: val('#shipAddress'), city: val('#shipCity'), state: val('#shipState'), pin: val('#shipPin') };
  let err = validateAddress(address);
  const method = $('input[name="pay"]:checked').value;
  let payment = 'Cash on Delivery';

  if (!err && method === 'card') {
    const num = val('#cardNumber').replace(/\s/g, '');
    const [mm, yy] = val('#cardExp').split('/').map(Number);
    const now = new Date(), cy = now.getFullYear() % 100, cm = now.getMonth() + 1;
    if (val('#cardName').length < 2) err = 'Enter the name on the card.';
    else if (!/^\d{16}$/.test(num) || !luhn(num)) err = 'Enter a valid 16-digit card number (try the test card).';
    else if (!(mm >= 1 && mm <= 12) || yy < cy || (yy === cy && mm < cm)) err = 'Enter a valid, future expiry date (MM/YY).';
    else if (!/^\d{3,4}$/.test(val('#cardCvv'))) err = 'Enter a valid CVV.';
    else payment = `Card ending ${num.slice(-4)}`;
  } else if (!err && method === 'upi') {
    if (!RE.upi.test(val('#upiId'))) err = 'Enter a valid UPI ID (e.g. name@bank).';
    else payment = `UPI (${val('#upiId')})`;
  }
  if (err) { setMsg('checkoutMsg', err); toast(err, 'error'); return; }
  setMsg('checkoutMsg', '');

  if ($('#saveAddr').checked) {
    const list = state.addresses[u.email] || (state.addresses[u.email] = []);
    const dup = list.some(a => a.address === address.address && a.pin === address.pin);
    if (!dup) { list.push(address); save('addresses'); }
  }

  // Simulated payment gateway
  const overlay = $('#payOverlay');
  $('#payMsg').textContent = method === 'cod' ? 'Placing your order…' : 'Processing payment…';
  overlay.hidden = false;
  setTimeout(() => {
    const t = totals();
    const order = {
      id: 'TW' + Date.now().toString().slice(-8),
      email: u.email,
      date: new Date().toISOString(),
      items: state.cart.map(c => { const p = getP(c.id); return { id: p.id, name: p.name, icon: p.icon, price: p.price, qty: c.qty }; }),
      totals: t, address, payment
    };
    state.orders.unshift(order);
    state.cart = []; state.coupon = null;
    save('orders'); save('cart'); save('coupon');
    updateBadges();
    overlay.hidden = true;
    location.hash = '#/success/' + order.id;
  }, 1800);
}

/* ----- Order success ----- */
function renderSuccess(orderId) {
  const o = state.orders.find(x => x.id === orderId && x.email === state.session);
  const box = $('#successContent');
  if (!o) { box.innerHTML = emptyBox('📦', 'Order not found', '', '<a class="btn btn-primary" href="#/account/orders">View my orders</a>'); return; }
  box.innerHTML = `
    <div class="success-card">
      <div class="tick" aria-hidden="true">✓</div>
      <h1>Thank you, order placed!</h1>
      <p>Your order <b>#${esc(o.id)}</b> has been confirmed (simulated). Total paid: <b>${fmt(o.totals.total)}</b> via ${esc(o.payment)}.</p>
      <div style="max-width:420px;margin:1.2rem auto">
        ${o.items.map(i => `<div class="mini-item"><span>${esc(i.name)} × ${i.qty}</span><b>${fmt(i.price * i.qty)}</b></div>`).join('')}
      </div>
      <p class="hint">Shipping to ${esc(o.address.name)}, ${esc(o.address.address)}, ${esc(o.address.city)} - ${esc(o.address.pin)}</p>
      <div class="success-actions">
        <a class="btn btn-primary" href="#/account/orders">Track my order</a>
        <a class="btn btn-outline" href="#/shop">Continue shopping</a>
      </div>
    </div>`;
}

/* ----- Auth ----- */
function renderAuth(tab) {
  state.authTab = tab === 'register' ? 'register' : 'login';
  const isLogin = state.authTab === 'login';
  $('#loginForm').hidden = !isLogin;
  $('#registerForm').hidden = isLogin;
  $('#tabLogin').classList.toggle('active', isLogin);
  $('#tabRegister').classList.toggle('active', !isLogin);
  $('#tabLogin').setAttribute('aria-selected', isLogin);
  $('#tabRegister').setAttribute('aria-selected', !isLogin);
  setMsg('loginMsg', ''); setMsg('registerMsg', '');
}
function afterAuth() {
  updateBadges();
  const dest = state.redirect || 'account';
  state.redirect = null;
  location.hash = '#/' + dest;
}
function login(email, pass) {
  const u = state.users.find(x => x.email === email.toLowerCase());
  if (!u || u.password !== pass) return setMsg('loginMsg', 'Incorrect email or password.');
  state.session = u.email; save('session');
  toast(`Welcome back, ${u.name.split(' ')[0]}!`);
  afterAuth();
}
function register(f) {
  const name = f.name.trim(), email = f.email.trim().toLowerCase();
  if (name.length < 2) return setMsg('registerMsg', 'Please enter your full name.');
  if (!RE.email.test(email)) return setMsg('registerMsg', 'Please enter a valid email address.');
  if (f.phone && !RE.phone.test(f.phone)) return setMsg('registerMsg', 'Enter a valid 10-digit mobile number (or leave blank).');
  if (f.pass.length < 6) return setMsg('registerMsg', 'Password must be at least 6 characters.');
  if (f.pass !== f.pass2) return setMsg('registerMsg', 'Passwords do not match.');
  if (state.users.some(u => u.email === email)) return setMsg('registerMsg', 'An account with this email already exists.');
  // NOTE: demo only - a real site must hash passwords on a server.
  state.users.push({ name, email, phone: f.phone, password: f.pass });
  state.session = email;
  save('users'); save('session');
  toast('Account created - welcome to TechWorld!');
  afterAuth();
}
function logout() {
  state.session = null; save('session');
  updateBadges();
  toast('You have been logged out');
  location.hash = '#/home';
}

/* ----- Account ----- */
const ACCOUNT_TABS = ['profile', 'orders', 'addresses', 'wishlist'];
function stageIdx(o) { return Math.min(STAGES.length - 1, Math.floor((Date.now() - new Date(o.date)) / 1000 / STAGE_SECONDS)); }
function orderCard(o) {
  const idx = stageIdx(o);
  return `
  <article class="order">
    <header>
      <div><strong>Order #${esc(o.id)}</strong><small>${new Date(o.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>
      <span class="pill ${idx === STAGES.length - 1 ? 'ok' : ''}">${STAGES[idx]}</span>
    </header>
    <ul class="order-items">${o.items.map(i => `<li><span>${i.icon} ${esc(i.name)} × ${i.qty}</span><span>${fmt(i.price * i.qty)}</span></li>`).join('')}</ul>
    <ol class="tracker" aria-label="Order tracking">
      ${STAGES.map((s, i) => `<li class="${i <= idx ? 'done' : ''} ${i === idx ? 'current' : ''}"><span></span>${s}</li>`).join('')}
    </ol>
    <footer>Total <b>${fmt(o.totals.total)}</b> · ${esc(o.payment)} · Ship to ${esc(o.address.city)}</footer>
  </article>`;
}
function renderAccount() {
  const u = currentUser();
  if (!u) return;
  const tab = ACCOUNT_TABS.includes(current.arg) ? current.arg : 'profile';
  current.arg = tab;
  const myOrders = state.orders.filter(o => o.email === u.email);
  const addrs = state.addresses[u.email] || [];
  let body = '';

  if (tab === 'profile') {
    body = `
      <form id="profileForm" class="panel form" novalidate>
        <h3>Profile details</h3>
        <div class="field"><label for="pfName">Full name</label><input id="pfName" type="text" value="${esc(u.name)}"></div>
        <div class="field"><label for="pfEmail">Email</label><input id="pfEmail" type="email" value="${esc(u.email)}" disabled></div>
        <div class="field"><label for="pfPhone">Mobile number</label><input id="pfPhone" type="tel" inputmode="numeric" maxlength="10" value="${esc(u.phone || '')}"></div>
        <p class="form-msg" id="profileMsg" role="alert"></p>
        <button class="btn btn-primary" type="submit">Save changes</button>
      </form>`;
  } else if (tab === 'orders') {
    body = `<div class="panel"><h3>Order history &amp; tracking</h3>
      ${myOrders.length ? myOrders.map(orderCard).join('') + `<p class="hint">Tracking is simulated - status advances every ${STAGE_SECONDS} seconds.</p>`
        : emptyBox('📦', 'No orders yet', 'When you place an order it will show up here.', '<a class="btn btn-primary" href="#/shop">Start shopping</a>')}</div>`;
  } else if (tab === 'addresses') {
    body = `
      <div class="panel"><h3>Saved addresses</h3>
        ${addrs.length ? addrs.map(a => `
          <div class="addr"><p><b>${esc(a.name)}</b> · ${esc(a.phone)}<br>${esc(a.address)}, ${esc(a.city)}, ${esc(a.state)} - ${esc(a.pin)}</p>
          <button class="btn btn-outline btn-sm" data-action="del-addr" data-id="${a.id}">Delete</button></div>`).join('')
          : '<p class="hint">You have no saved addresses.</p>'}
      </div>
      <form id="addressForm" class="panel form" novalidate>
        <h3>Add a new address</h3>
        <div class="field-row">
          <div class="field"><label for="adName">Full name</label><input id="adName" type="text" value="${esc(u.name)}"></div>
          <div class="field"><label for="adPhone">Mobile number</label><input id="adPhone" type="tel" inputmode="numeric" maxlength="10" value="${esc(u.phone || '')}"></div>
        </div>
        <div class="field"><label for="adAddress">Address</label><input id="adAddress" type="text"></div>
        <div class="field-row">
          <div class="field"><label for="adCity">City</label><input id="adCity" type="text"></div>
          <div class="field"><label for="adState">State</label><input id="adState" type="text"></div>
        </div>
        <div class="field"><label for="adPin">PIN code</label><input id="adPin" type="text" inputmode="numeric" maxlength="6"></div>
        <p class="form-msg" id="addressMsg" role="alert"></p>
        <button class="btn btn-primary" type="submit">Save address</button>
      </form>`;
  } else {
    body = `<div class="panel"><h3>My wishlist</h3>${wishlistHTML()}</div>`;
  }

  $('#accountContent').innerHTML = `
    <div class="account-layout">
      <aside class="side-menu">
        <div class="who"><div class="avatar">${esc(u.name.charAt(0).toUpperCase())}</div><b>${esc(u.name)}</b><br><small>${esc(u.email)}</small></div>
        <a href="#/account/profile" class="${tab === 'profile' ? 'active' : ''}">👤 Profile</a>
        <a href="#/account/orders" class="${tab === 'orders' ? 'active' : ''}">📦 Orders (${myOrders.length})</a>
        <a href="#/account/addresses" class="${tab === 'addresses' ? 'active' : ''}">📍 Addresses</a>
        <a href="#/account/wishlist" class="${tab === 'wishlist' ? 'active' : ''}">♥ Wishlist (${state.wish.length})</a>
        <button class="logout" data-action="logout">⎋ Logout</button>
      </aside>
      <div>${body}</div>
    </div>`;
}

/* ---------------------------------------------------------
   8. ROUTER
   --------------------------------------------------------- */
const PAGES = ['home', 'shop', 'product', 'wishlist', 'cart', 'checkout', 'success', 'account', 'auth', 'about', 'contact'];
const TITLES = { home: 'Home', shop: 'Shop', wishlist: 'Wishlist', cart: 'Cart', checkout: 'Checkout', success: 'Order Confirmed', account: 'My Account', auth: 'Login / Register', about: 'About Us', contact: 'Contact Us' };

function router() {
  const raw = location.hash.replace(/^#\/?/, '') || 'home';
  const [path, qs] = raw.split('?');
  const [name, arg = ''] = path.split('/');
  const params = new URLSearchParams(qs || '');
  const page = PAGES.includes(name) ? name : 'home';

  // Route guards
  if ((page === 'checkout' || page === 'account' || page === 'success') && !currentUser()) {
    state.redirect = page === 'success' ? 'account' : page;
    toast('Please log in to continue', 'error');
    location.hash = '#/auth';
    return;
  }
  if (page === 'auth' && currentUser()) { location.hash = '#/account'; return; }

  current = { page, arg };
  $$('.page').forEach(s => { s.hidden = s.id !== 'page-' + page; });
  document.title = (TITLES[page] ? TITLES[page] + ' | ' : '') + 'TechWorld - Electronics & Gadgets';

  switch (page) {
    case 'home':     renderHome(); break;
    case 'shop':     renderShop(params); break;
    case 'product':  renderProduct(arg); break;
    case 'wishlist': renderWishlist(); break;
    case 'cart':     renderCart(); break;
    case 'checkout': renderCheckout(); break;
    case 'success':  renderSuccess(arg); break;
    case 'account':  renderAccount(); break;
    case 'auth':     renderAuth(arg); break;
  }

  // Active nav link
  $$('.nav a').forEach(a => a.classList.remove('active'));
  const key = page === 'shop' && state.filters.cat ? 'cat-' + state.filters.cat : page;
  $$(`.nav a[data-nav="${key}"]`).forEach(a => a.classList.add('active'));

  closeMenu();
  window.scrollTo({ top: 0, behavior: 'auto' });
}
function closeMenu() {
  $('#nav').classList.remove('open');
  $('#hamburger').setAttribute('aria-expanded', 'false');
}

/* ---------------------------------------------------------
   9. EVENTS
   --------------------------------------------------------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const id = Number(el.dataset.id);
  switch (el.dataset.action) {
    case 'add':      addToCart(id); break;
    case 'wish':     toggleWish(id); break;
    case 'inc':      setQty(id, (state.cart.find(c => c.id === id) || {}).qty + 1); break;
    case 'dec':      setQty(id, (state.cart.find(c => c.id === id) || {}).qty - 1); break;
    case 'remove':   setQty(id, 0); toast('Item removed from cart'); break;
    case 'detail-inc': case 'detail-dec': {
      const input = $('#detailQty');
      const p = getP(current.arg);
      const v = Number(input.value) + (el.dataset.action === 'detail-inc' ? 1 : -1);
      input.value = Math.max(1, Math.min(v, maxQty(p)));
      break;
    }
    case 'add-detail': case 'buy-now': {
      const p = getP(id);
      const q = Math.max(1, Math.min(Number($('#detailQty').value) || 1, maxQty(p)));
      addToCart(id, q);
      if (el.dataset.action === 'buy-now') location.hash = '#/checkout';
      break;
    }
    case 'auth-tab':   location.hash = '#/auth/' + el.dataset.tab; break;
    case 'need-login': state.redirect = 'product/' + current.arg; break;
    case 'logout':     logout(); break;
    case 'del-addr': {
      const u = currentUser();
      state.addresses[u.email] = (state.addresses[u.email] || []).filter(a => a.id !== id);
      save('addresses'); renderAccount(); toast('Address deleted');
      break;
    }
    case 'clear-filters': location.hash = '#/shop'; break;
  }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const val = id => $(id).value.trim();
  switch (e.target.id) {
    case 'searchForm': {
      const q = $('#searchInput').value.trim();
      location.hash = q ? '#/shop?q=' + encodeURIComponent(q) : '#/shop';
      break;
    }
    case 'couponForm': {
      const code = val('#couponInput').toUpperCase();
      if (!code) { state.coupon = null; save('coupon'); renderCart(); return; }
      if (!COUPONS[code]) return toast('Invalid coupon code', 'error');
      state.coupon = code; save('coupon'); renderCart(); toast(`Coupon ${code} applied!`);
      break;
    }
    case 'checkoutForm': placeOrder(); break;
    case 'loginForm':    login(val('#loginEmail'), $('#loginPass').value); break;
    case 'registerForm':
      register({ name: val('#regName'), email: val('#regEmail'), phone: val('#regPhone'), pass: $('#regPass').value, pass2: $('#regPass2').value });
      break;
    case 'reviewForm': {
      const u = currentUser();
      const text = val('#rvText');
      if (text.length < 5) return setMsg('reviewMsg', 'Please write at least 5 characters.');
      const pid = Number(e.target.dataset.id);
      (state.reviews[pid] = state.reviews[pid] || []).unshift({
        user: u.name, rating: Number($('#rvRating').value), text, date: new Date().toISOString().slice(0, 10)
      });
      save('reviews'); renderProduct(pid); toast('Thanks for your review!');
      break;
    }
    case 'profileForm': {
      const u = currentUser();
      const name = val('#pfName'), phone = val('#pfPhone');
      if (name.length < 2) return setMsg('profileMsg', 'Please enter your name.');
      if (phone && !RE.phone.test(phone)) return setMsg('profileMsg', 'Enter a valid 10-digit mobile number.');
      u.name = name; u.phone = phone; save('users'); updateBadges(); renderAccount(); toast('Profile updated');
      break;
    }
    case 'addressForm': {
      const u = currentUser();
      const a = { id: Date.now(), name: val('#adName'), phone: val('#adPhone'), address: val('#adAddress'), city: val('#adCity'), state: val('#adState'), pin: val('#adPin') };
      const err = validateAddress(a);
      if (err) return setMsg('addressMsg', err);
      (state.addresses[u.email] = state.addresses[u.email] || []).push(a);
      save('addresses'); renderAccount(); toast('Address saved');
      break;
    }
    case 'contactForm': {
      if (val('#cName').length < 2) return setMsg('contactMsg', 'Please enter your name.');
      if (!RE.email.test(val('#cEmail'))) return setMsg('contactMsg', 'Please enter a valid email.');
      if (val('#cMessage').length < 10) return setMsg('contactMsg', 'Message should be at least 10 characters.');
      e.target.reset();
      setMsg('contactMsg', '✔ Thanks! Your message has been sent (simulated). We\'ll reply within 24 hours.', true);
      break;
    }
  }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'fPrice') { state.filters.maxPrice = Number(t.value); drawShopGrid(); }
  else if (t.id === 'cardNumber') t.value = t.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  else if (t.id === 'cardExp') {
    let v = t.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    t.value = v;
  }
  else if (['shipPhone', 'shipPin', 'regPhone', 'pfPhone', 'adPhone', 'adPin', 'cardCvv'].includes(t.id)) t.value = t.value.replace(/\D/g, '');
});

document.addEventListener('change', e => {
  const t = e.target;
  const f = state.filters;
  if (t.id === 'fCategory') location.hash = '#/shop' + (t.value || f.q ? '?' : '') + [t.value && 'cat=' + t.value, f.q && 'q=' + encodeURIComponent(f.q)].filter(Boolean).join('&');
  else if (t.closest('#brandFilters')) { f.brands = $$('#brandFilters input:checked').map(i => i.value); drawShopGrid(); }
  else if (t.id === 'fRating') { f.minRating = Number(t.value); drawShopGrid(); }
  else if (t.id === 'sortSelect') { f.sort = t.value; drawShopGrid(); }
  else if (t.name === 'pay') {
    $('#payCard').hidden = t.value !== 'card';
    $('#payUpi').hidden = t.value !== 'upi';
    $('#payCod').hidden = t.value !== 'cod';
  }
  else if (t.id === 'savedAddr') {
    const u = currentUser();
    const a = (state.addresses[u.email] || []).find(x => String(x.id) === t.value);
    if (a) {
      $('#shipName').value = a.name; $('#shipPhone').value = a.phone; $('#shipAddress').value = a.address;
      $('#shipCity').value = a.city; $('#shipState').value = a.state; $('#shipPin').value = a.pin;
    }
  }
  else if (t.id === 'detailQty') {
    const p = getP(current.arg);
    t.value = Math.max(1, Math.min(Number(t.value) || 1, maxQty(p)));
  }
});

$('#fClear').addEventListener('click', () => { location.hash = '#/shop'; if (current.page === 'shop') renderShop(new URLSearchParams()); });
$('#filterToggle').addEventListener('click', e => {
  const open = $('#filters').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});
$('#hamburger').addEventListener('click', e => {
  const open = $('#nav').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});
// close mobile menu when a leaf link is chosen
$('#nav').addEventListener('click', e => { if (e.target.closest('a') && !e.target.closest('.dropdown-toggle')) closeMenu(); });

// Keep the order-tracking simulation live while the Orders tab is open
setInterval(() => { if (current.page === 'account' && current.arg === 'orders') renderAccount(); }, 5000);

/* ---------------------------------------------------------
   10. INIT
   --------------------------------------------------------- */
$('#year').textContent = new Date().getFullYear();
window.addEventListener('hashchange', router);
updateBadges();
router();
