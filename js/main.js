/* =========================================================
   RAÍZ — Sitio informativo · interacciones
   ========================================================= */

const SITE = {
  whatsapp: '5215512345678',
  whatsappDisplay: '+52 55 1234 5678',
  email: 'hola@raiz-mesas.mx',
  address: 'Coyoacán 142, CDMX',
  instagram: 'https://instagram.com/raiz.mesas',
  facebook: 'https://facebook.com/raiz.mesas',
  pinterest: 'https://pinterest.com/raiz.mesas'
};
const waLink = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ----- Header scroll state ----- */
const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 30);
  lastScroll = y;
}, { passive: true });

/* ----- Mobile nav ----- */
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navToggle.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ----- Reveal on scroll ----- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ----- Servicios accordion ----- */
document.querySelectorAll('.service-item').forEach(item => {
  const trigger = item.querySelector('.service-trigger');
  if (!trigger) return;
  trigger.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.service-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ----- Lightbox ----- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const tiles = Array.from(document.querySelectorAll('.gallery .tile'));
let currentTile = 0;

function openLightbox(idx) {
  currentTile = idx;
  const src = tiles[idx].dataset.full || tiles[idx].querySelector('img').src;
  lightboxImg.src = src;
  lightbox.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('show');
  document.body.style.overflow = '';
}
function nextTile(dir) {
  currentTile = (currentTile + dir + tiles.length) % tiles.length;
  const src = tiles[currentTile].dataset.full || tiles[currentTile].querySelector('img').src;
  lightboxImg.src = src;
}
tiles.forEach((t, i) => t.addEventListener('click', () => openLightbox(i)));
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => nextTile(-1));
document.getElementById('lb-next').addEventListener('click', () => nextTile(1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('show')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextTile(1);
  if (e.key === 'ArrowLeft') nextTile(-1);
});

/* ----- Forms ----- */
function bindForm(formId, successId) {
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    success.style.display = 'block';
  });
}
bindForm('medida-form', 'medida-success');
bindForm('contact-form', 'contact-success');

/* ----- WhatsApp links ----- */
document.querySelectorAll('[data-wa]').forEach(el => {
  el.href = waLink(el.dataset.wa || 'Hola RAÍZ, vengo del sitio web');
});

/* ----- Toast helper (no usado por defecto pero disponible) ----- */
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}
