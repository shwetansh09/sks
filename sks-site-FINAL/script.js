/* ===================================================================
   SHARAD KUMAR SAHU & BRO. — Site script
   - Loads products.json and renders New Arrivals cards
   - Handles header scroll state, mobile nav, reveal animations, counters
   =================================================================== */

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- Header scroll state ---------------- */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ---------------- Get Directions → highlight address block ---------------- */
document.querySelectorAll('.btn-directions').forEach(btn => {
  btn.addEventListener('click', () => {
    const block = document.querySelector('.address-block');
    if (!block) return;
    setTimeout(() => {
      block.scrollIntoView({ behavior: 'smooth', block: 'center' });
      block.classList.add('highlight');
      setTimeout(() => block.classList.remove('highlight'), 1800);
    }, 320);
  });
});

/* ---------------- Active nav link on scroll ---------------- */
const navAnchors = document.querySelectorAll('#navLinks a[href^="#"]');
const sections = Array.from(navAnchors).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
function updateActiveNav() {
  const scrollY = window.scrollY + 160;
  let current = sections[0];
  sections.forEach(sec => { if (scrollY >= sec.offsetTop) current = sec; });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current.id);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ---------------- Mobile nav toggle ---------------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------- Reveal on scroll ---------------- */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

/* ---------------- Animated stat counters ---------------- */
const statEls = document.querySelectorAll('[data-count]');
function animateCount(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString('en-IN') + (progress >= 1 ? '+' : '');
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
statEls.forEach(el => statObserver.observe(el));

/* ===================================================================
   NEW ARRIVALS — loaded from products.json
   Store owner only needs to edit products.json (image, name, description)
   and the new product appears here automatically.
   =================================================================== */
const productGrid = document.getElementById('productGrid');

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderProducts(products) {
  if (!Array.isArray(products) || products.length === 0) {
    productGrid.innerHTML = `<div class="empty-state">New arrivals are being added soon. Please check back, or visit our store to see what's fresh today.</div>`;
    return;
  }

  productGrid.innerHTML = products.map(p => `
    <div class="product-card reveal visible">
      <div class="product-thumb">
        <span class="new-tag">New</span>
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy"
             onerror="this.closest('.product-thumb').innerHTML='<span class=\\'new-tag\\'>New</span><div style=\\'color:#94a3b8;font-size:13px;\\'>Image coming soon</div>'">
      </div>
      <div class="product-info">
        <h3>${escapeHTML(p.name)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <div class="visit-line">Available in store →</div>
      </div>
    </div>
  `).join('');
}

const FALLBACK_PRODUCTS = [
  { "image": "images/amul.jpg", "name": "Amul Protein Blueberry Shake", "description": "20g protein, no added sugar, low fat — a healthy on-the-go shake fresh at our store." },
  { "image": "images/but.jpg", "name": "Amul Butter Cookies", "description": "Made with real Amul butter, no added vegetable oil — rich, crumbly, and utterly delicious." },
  { "image": "images/choco.jpg", "name": "Sunfeast Dark Fantasy Big Choco Fills", "description": "Generous dark chocolate filling inside a golden biscuit — a favourite for chocolate lovers." },
  { "image": "images/her.jpg", "name": "Hershey's Cookies 'N' Creme", "description": "Classic white chocolate with cookie crumbles — now with even more cookies in every bar." },
  { "image": "images/pea.jpg", "name": "MyFitness Chocolate Peanut Butter Crispy", "description": "Dark chocolate, rice crisps & premium roasted peanuts — no artificial flavour or colour." },
  { "image": "images/pintola.jpg", "name": "Pintola High Protein Oats – Chocolate", "description": "26% protein, 10% fibre, 0% refined sugar — sweetened with jaggery, no cooking required." }
];

fetch('products.json')
  .then(res => {
    if (!res.ok) throw new Error('products.json not found');
    return res.json();
  })
  .then(products => renderProducts(products))
  .catch(() => {
    // Falls back to a built-in list if the page is opened directly
    // (file://) instead of through a local/web server.
    renderProducts(FALLBACK_PRODUCTS);
  });
