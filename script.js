/* ================================================================
   BEVMAX — Distribuidora de Bebidas | script.js
   ================================================================ */


/* ── 1. BASE DE DADOS ─────────────────────────────────────────── */

const PRODUCTS = [
  { id:1,  name:'Heineken Lager',        vol:'350ml · Caixa c/ 12',   price:89.90,  badge:'',       cat:'cerveja',      img:'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80', icon:'🍺' },
  { id:2,  name:'Corona Extra',          vol:'355ml · Pack c/ 6',     price:49.90,  badge:'OFERTA', cat:'cerveja',      img:'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&q=80', icon:'🍺' },
  { id:3,  name:'Stella Artois',         vol:'550ml · Garrafa',       price:12.90,  badge:'NOVO',   cat:'cerveja',      img:'https://images.unsplash.com/photo-1546622891-02c72c1537b6?w=400&q=80', icon:'🍺' },
  { id:4,  name:'Craft IPA Puro Malte',  vol:'473ml · Lata',          price:16.90,  badge:'NOVO',   cat:'cerveja',      img:'https://images.unsplash.com/photo-1561501878-aabd62634533?w=400&q=80', icon:'🍺' },
  { id:5,  name:'Brahma Duplo Malte',    vol:'350ml · Pack c/ 12',    price:54.90,  badge:'',       cat:'cerveja',      img:'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80', icon:'🍺' },
  { id:6,  name:"Jack Daniel's",         vol:'750ml',                  price:149.90, badge:'',       cat:'whisky',       img:'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=80', icon:'🥃' },
  { id:7,  name:'Chivas Regal 12 Anos',  vol:'750ml · Importado',     price:169.00, badge:'',       cat:'whisky',       img:'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=80', icon:'🥃' },
  { id:8,  name:'Glenfiddich 15 Anos',   vol:'750ml · Single Malt',   price:299.00, badge:'PREMIUM',cat:'whisky',       img:'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=80', icon:'🥃' },
  { id:9,  name:'Absolut Original',      vol:'750ml · Sueca',         price:89.90,  badge:'',       cat:'vodka',        img:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80', icon:'🍸' },
  { id:10, name:'Smirnoff Red',          vol:'998ml',                  price:59.90,  badge:'OFERTA', cat:'vodka',        img:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80', icon:'🍸' },
  { id:11, name:'Tanqueray London Dry',  vol:'750ml',                  price:99.90,  badge:'OFERTA', cat:'gin',          img:'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80', icon:'🌿' },
  { id:12, name:"Hendrick's Gin",        vol:'750ml · Escocês',       price:149.90, badge:'',       cat:'gin',          img:'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80', icon:'🌿' },
  { id:13, name:'Malbec Reserva',        vol:'750ml · Argentino',     price:79.90,  badge:'',       cat:'vinho',        img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80', icon:'🍷' },
  { id:14, name:'Chardonnay Branco',     vol:'750ml · Chileno',       price:59.90,  badge:'NOVO',   cat:'vinho',        img:'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80', icon:'🍾' },
  { id:15, name:'Rosé Provence',         vol:'750ml · Francês',       price:94.90,  badge:'',       cat:'vinho',        img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', icon:'🍷' },
  { id:16, name:'Cabernet Sauvignon',    vol:'750ml · Nacional',      price:49.90,  badge:'',       cat:'vinho',        img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80', icon:'🍷' },
  { id:17, name:'Red Bull Original',     vol:'250ml · Pack 4',        price:26.90,  badge:'',       cat:'energetico',   img:'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&q=80', icon:'⚡' },
  { id:18, name:'Monster Energy',        vol:'473ml · Lata',          price:11.90,  badge:'',       cat:'energetico',   img:'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&q=80', icon:'⚡' },
  { id:19, name:'Água Tônica Schweppes', vol:'350ml · Pack 6',        price:24.90,  badge:'',       cat:'nao-alcoolico',img:'https://images.unsplash.com/photo-1571036535989-4a87e3abb1d5?w=400&q=80', icon:'🥤' },
  { id:20, name:'Suco de Maçã Integral', vol:'1L · Natural',          price:18.90,  badge:'NOVO',   cat:'nao-alcoolico',img:'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=400&q=80', icon:'🍎' },
];

const SEARCH_SUGGESTIONS = [
  { text:'Cervejas artesanais', icon:'🍺' },
  { text:'Whisky importado',    icon:'🥃' },
  { text:'Vinho tinto',         icon:'🍷' },
  { text:'Gin premium',         icon:'🌿' },
  { text:'Vodka gelada',        icon:'🍸' },
  { text:'Energético',          icon:'⚡' },
  { text:'Não alcoólico',       icon:'🥤' },
];


/* ── 2. ESTADO GLOBAL ─────────────────────────────────────────── */

let cart = [];


/* ── 3. UTILITÁRIOS ───────────────────────────────────────────── */

function formatPrice(value) {
  return 'R$ ' + value.toFixed(2).replace('.', ',');
}

function escapeAttr(str) {
  return String(str).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;');
}


/* ── 4. RENDERIZAÇÃO DE PRODUTOS ──────────────────────────────── */

function buildProductCard(product) {
  const { name, vol, price, badge, cat, img, icon } = product;
  const badgeHTML = badge
    ? `<span class="product-badge ${badge === 'NOVO' ? 'new' : ''}">${badge}</span>`
    : '';
  const productData = escapeAttr(JSON.stringify({ name, price, icon, cat }));
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img class="product-img" src="${img}" alt="${name}" loading="lazy"
          onerror="this.src='https://via.placeholder.com/400x200/16161f/e8c84a?text=🍺'" />
        ${badgeHTML}
      </div>
      <div class="product-body">
        <div class="product-cat">${cat}</div>
        <div class="product-name">${name}</div>
        <div class="product-vol">${vol}</div>
        <div class="product-footer">
          <div class="product-price">${formatPrice(price)}</div>
          <button class="add-btn" aria-label="Adicionar ${name}" onclick='Cart.add(${productData})'>+</button>
        </div>
      </div>
    </article>`;
}

function renderGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = products.length
    ? products.map(buildProductCard).join('')
    : '<p class="empty-msg">Nenhum produto encontrado 😔</p>';
}

function initProductGrids() {
  renderGrid('productGrid', PRODUCTS.slice(0, 8));
  renderGrid('destGrid',    PRODUCTS.filter(p => ['whisky','vodka','gin'].includes(p.cat)));
  renderGrid('wineGrid',    PRODUCTS.filter(p => p.cat === 'vinho'));
  renderGrid('naGrid',      PRODUCTS.filter(p => ['energetico','nao-alcoolico'].includes(p.cat)));
}


/* ── 5. FILTRO POR CATEGORIA ──────────────────────────────────── */

function filterByCategory(cat, btn) {
  document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = cat === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  renderGrid('productGrid', filtered);
  document.getElementById('productSubtitle').textContent = cat === 'todos'
    ? `Mostrando todos os ${PRODUCTS.length} produtos`
    : `${filtered.length} produto(s) em "${cat}"`;
  document.getElementById('sec-cervejas').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function initCategoryFilters() {
  document.getElementById('categoryFilters').addEventListener('click', e => {
    const btn = e.target.closest('.cat-pill');
    if (btn) filterByCategory(btn.dataset.cat, btn);
  });
}


/* ── 6. PESQUISA ──────────────────────────────────────────────── */

const Search = (() => {
  let inputEl, suggestionsEl;

  function execute(term) {
    inputEl.value = term;
    suggestionsEl.classList.remove('show');
    const q = term.trim().toLowerCase();
    if (!q) { renderGrid('productGrid', PRODUCTS.slice(0,8)); document.getElementById('productSubtitle').textContent = 'Mostrando todos os produtos'; return; }
    const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
    renderGrid('productGrid', results);
    document.getElementById('productSubtitle').textContent = `${results.length} resultado(s) para "${term}"`;
    document.getElementById('sec-cervejas').scrollIntoView({ behavior: 'smooth' });
  }

  function showSuggestions(value) {
    const q = value.toLowerCase().trim();
    if (!q) { suggestionsEl.classList.remove('show'); return; }
    const all = [
      ...SEARCH_SUGGESTIONS.filter(s => s.text.toLowerCase().includes(q)),
      ...PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).map(p => ({ text: p.name, icon: p.icon }))
    ];
    const unique = [...new Map(all.map(m => [m.text, m])).values()].slice(0, 6);
    if (!unique.length) { suggestionsEl.classList.remove('show'); return; }
    suggestionsEl.innerHTML = unique.map(s => `<div class="suggestion-item" data-term="${escapeAttr(s.text)}"><span>${s.icon}</span> ${s.text}</div>`).join('');
    suggestionsEl.classList.add('show');
  }

  function init() {
    inputEl       = document.getElementById('searchInput');
    suggestionsEl = document.getElementById('suggestions');
    inputEl.addEventListener('input', () => showSuggestions(inputEl.value));
    inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') execute(inputEl.value); });
    document.getElementById('searchBtn').addEventListener('click', () => execute(inputEl.value));
    suggestionsEl.addEventListener('click', e => { const item = e.target.closest('.suggestion-item'); if (item) execute(item.dataset.term); });
    document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) suggestionsEl.classList.remove('show'); });
  }

  return { init, execute };
})();


/* ── 7. CARRINHO ──────────────────────────────────────────────── */

const Cart = (() => {
  function add(product) {
    const existing = cart.find(i => i.name === product.name);
    existing ? existing.qty++ : cart.push({ ...product, qty: 1 });
    render();
    Toast.show(`${product.icon} ${product.name} adicionado!`);
  }

  function remove(name) {
    cart = cart.filter(i => i.name !== name);
    render();
  }

  function changeQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { remove(name); return; }
    render();
  }

  function clear() { cart = []; render(); }

  function render() {
    const totalItems = cart.reduce((a, i) => a + i.qty, 0);
    const totalPrice = cart.reduce((a, i) => a + i.price * i.qty, 0);
    document.getElementById('cartCount').textContent = totalItems;
    document.getElementById('cartTotal').textContent = formatPrice(totalPrice);
    const container = document.getElementById('cartItems');
    if (!cart.length) {
      container.innerHTML = `<div class="cart-empty"><div class="empty-icon">🛒</div><p>Seu carrinho está vazio</p></div>`;
      return;
    }
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.icon}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="Cart.changeQty('${escapeAttr(item.name)}', -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.changeQty('${escapeAttr(item.name)}', 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="Cart.remove('${escapeAttr(item.name)}')">🗑</button>
      </div>`).join('');
  }

  function open()   { document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close()  { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); document.body.style.overflow = ''; }
  function toggle() { document.getElementById('cartSidebar').classList.contains('open') ? close() : open(); }

  function init() {
    document.getElementById('cartToggleBtn').addEventListener('click', toggle);
    document.getElementById('cartOverlay').addEventListener('click', close);
    document.getElementById('closeCartBtn').addEventListener('click', close);
    document.getElementById('checkoutBtn').addEventListener('click', () => {
      if (!cart.length) { Toast.show('⚠️ Seu carrinho está vazio!'); return; }
      close();
      CheckoutModal.open();
    });
    const bannerBtn = document.getElementById('bannerAddBtn');
    if (bannerBtn) {
      bannerBtn.addEventListener('click', () => add({
        name: bannerBtn.dataset.name, price: parseFloat(bannerBtn.dataset.price),
        icon: bannerBtn.dataset.icon, cat: bannerBtn.dataset.cat,
      }));
    }
  }

  return { init, add, remove, changeQty, clear, toggle };
})();


/* ── 8. TOAST ─────────────────────────────────────────────────── */

const Toast = (() => {
  let timer;
  function show(message, duration = 2500) {
    const el = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = message;
    el.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('show'), duration);
  }
  return { show };
})();


/* ── 9. MODAL DE CHECKOUT ─────────────────────────────────────── */

const CheckoutModal = (() => {
  function open()  { document.getElementById('modalOverlay').classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { document.getElementById('modalOverlay').classList.remove('open'); document.body.style.overflow = ''; Cart.clear(); }
  function init()  {
    document.getElementById('modalCloseBtn').addEventListener('click', close);
    document.getElementById('modalOkBtn').addEventListener('click', close);
    document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) close(); });
  }
  return { init, open, close };
})();


/* ── 10. CARROSSEL ────────────────────────────────────────────── */

const Carousel = (() => {
  const TOTAL  = 4;
  const DELAY  = 5000;
  let current  = 0;
  let timer;

  function buildDots() {
    const container = document.getElementById('dots');
    container.innerHTML = Array.from({ length: TOTAL }, (_, i) =>
      `<button class="dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Slide ${i+1}"></button>`
    ).join('');
    container.addEventListener('click', e => { const d = e.target.closest('.dot'); if (d) goTo(+d.dataset.index); });
  }

  function goTo(n) {
    const slidesEl = document.getElementById('slides');
    slidesEl.querySelectorAll('.slide')[current].classList.remove('active');
    document.querySelectorAll('.dot')[current].classList.remove('active');
    current = ((n % TOTAL) + TOTAL) % TOTAL;
    slidesEl.querySelectorAll('.slide')[current].classList.add('active');
    document.querySelectorAll('.dot')[current].classList.add('active');
    slidesEl.style.transform = `translateX(-${current * 100}%)`;
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    const bar = document.getElementById('progressBar');
    bar.style.animation = 'none';
    void bar.offsetHeight;
    bar.style.animation = '';
    timer = setInterval(() => goTo(current + 1), DELAY);
  }

  function init() {
    buildDots();
    document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
    document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', resetTimer);
    let touchStartX = 0;
    carousel.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    carousel.addEventListener('touchend',   e => { const diff = touchStartX - e.changedTouches[0].screenX; if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1)); }, { passive: true });
    resetTimer();
  }

  return { init };
})();


/* ── 11. INICIALIZAÇÃO ────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  initProductGrids();
  initCategoryFilters();
  Search.init();
  Cart.init();
  CheckoutModal.init();
  Carousel.init();
});