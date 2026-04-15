/* ===================================================
   LOOAN PORTFOLIO — galeria.js (Gallery Page)
   =================================================== */
'use strict';

/* ===================================================
   TRANSLATIONS
   =================================================== */
const i18n = {
  en: {
    'nav.home': 'Home', 'nav.studio': 'Studio', 'nav.contact': 'Contact',
    'gallery.tag': '// GALLERY', 'gallery.title': 'My Works',
    'gallery.desc': 'Explore my full digital art collection',
    'gallery.back': 'Back to home',
    'gallery.stat.total': 'artworks', 'gallery.stat.categories': 'categories',
    'gallery.filter.all': 'All', 'gallery.filter.gorilla': 'Gorilla Tag',
    'gallery.filter.roblox': 'Roblox', 'gallery.filter.sprunki': 'Sprunki',
    'gallery.filter.profiles': 'Profiles', 'gallery.filter.banners': 'Banners',
    'gallery.count.of': 'of', 'gallery.count.works': 'artworks',
    'cat.gorilla-tag': 'Gorilla Tag', 'cat.roblox': 'Roblox',
    'cat.sprunki': 'Sprunki', 'cat.profile': 'Profile', 'cat.banner': 'Banner',
    'footer.copy': '© 2025 Looan. All rights reserved.',
    'theme.label': 'Theme', 'theme.cyber': 'Cyber Dark',
    'theme.purple': 'Neon Purple', 'theme.green': 'Neon Green', 'theme.light': 'Light Clean',
  },
  pt: {
    'nav.home': 'Início', 'nav.studio': 'Studio', 'nav.contact': 'Contato',
    'gallery.tag': '// GALERIA', 'gallery.title': 'Meus Trabalhos',
    'gallery.desc': 'Explore minha coleção completa de arte digital',
    'gallery.back': 'Voltar ao início',
    'gallery.stat.total': 'obras', 'gallery.stat.categories': 'categorias',
    'gallery.filter.all': 'Todos', 'gallery.filter.gorilla': 'Gorilla Tag',
    'gallery.filter.roblox': 'Roblox', 'gallery.filter.sprunki': 'Sprunki',
    'gallery.filter.profiles': 'Perfis', 'gallery.filter.banners': 'Banners',
    'gallery.count.of': 'de', 'gallery.count.works': 'obras',
    'cat.gorilla-tag': 'Gorilla Tag', 'cat.roblox': 'Roblox',
    'cat.sprunki': 'Sprunki', 'cat.profile': 'Perfil', 'cat.banner': 'Banner',
    'footer.copy': '© 2025 Looan. Todos os direitos reservados.',
    'theme.label': 'Tema', 'theme.cyber': 'Cyber Escuro',
    'theme.purple': 'Roxo Neon', 'theme.green': 'Verde Neon', 'theme.light': 'Claro Limpo',
  }
};

/* ===================================================
   ARTWORKS DATA
   =================================================== */
const artworks = [
  /* ── Gorilla Tag ── */
  { id:  1, category: 'gorilla-tag', title: 'Gorilla Tag',          img: 'imagens/thumbnails/Gorilla Tag/Gorillatag.png' },
  { id:  2, category: 'gorilla-tag', title: 'Gorilla Ouro',         img: 'imagens/thumbnails/Gorilla Tag/Gorilla ouro.png' },
  { id:  3, category: 'gorilla-tag', title: 'Gorilla Meteoro',      img: 'imagens/thumbnails/Gorilla Tag/GORILLA METEORO.png' },
  { id:  4, category: 'gorilla-tag', title: 'Gorilla 25',           img: 'imagens/thumbnails/Gorilla Tag/Gorilla 25.png' },
  { id:  5, category: 'gorilla-tag', title: 'Easy Win',             img: 'imagens/thumbnails/Gorilla Tag/Gorilla easy win.png' },
  { id:  6, category: 'gorilla-tag', title: 'Gorilla Fake',         img: 'imagens/thumbnails/Gorilla Tag/Gorilla fake.png' },
  { id:  7, category: 'gorilla-tag', title: 'Famoso na Escola',     img: 'imagens/thumbnails/Gorilla Tag/Gorilla famoso escola.png' },
  { id:  8, category: 'gorilla-tag', title: 'Cryptik Best Moments', img: 'imagens/thumbnails/Gorilla Tag/Cryptik best moments.png' },
  { id:  9, category: 'gorilla-tag', title: 'Gorilla Hacks',        img: 'imagens/thumbnails/Gorilla Tag/gorilla hackcs.png' },
  { id: 10, category: 'gorilla-tag', title: 'Parkour',              img: 'imagens/thumbnails/Gorilla Tag/Gorilla parkur.png' },
  { id: 11, category: 'gorilla-tag', title: 'Terror',               img: 'imagens/thumbnails/Gorilla Tag/Gorilla terror4.png' },
  { id: 12, category: 'gorilla-tag', title: 'Gorilla 30',           img: 'imagens/thumbnails/Gorilla Tag/gorilla 30.png' },
  { id: 13, category: 'gorilla-tag', title: 'Gorilla 26',           img: 'imagens/thumbnails/Gorilla Tag/Gorilla26.png' },
  { id: 14, category: 'gorilla-tag', title: 'Gorilla 35',           img: 'imagens/thumbnails/Gorilla Tag/Gorilla35.png' },
  { id: 15, category: 'gorilla-tag', title: 'Crypt nos Espinhos',   img: 'imagens/thumbnails/Gorilla Tag/Crypt nos espinhos.png' },
  { id: 16, category: 'gorilla-tag', title: 'Vermelho Terror',      img: 'imagens/thumbnails/Gorilla Tag/Gorilla vermelho terror.png' },
  { id: 17, category: 'gorilla-tag', title: 'Day 4',                img: 'imagens/thumbnails/Gorilla Tag/Gorilla day 4 deitado.png' },
  { id: 18, category: 'gorilla-tag', title: '5 People Left',        img: 'imagens/thumbnails/Gorilla Tag/gorilla 5 people left.png' },
  { id: 19, category: 'gorilla-tag', title: 'Encurralado',          img: 'imagens/thumbnails/Gorilla Tag/gorilla encuralado.png' },
  { id: 20, category: 'gorilla-tag', title: 'Minecraft Space',      img: 'imagens/thumbnails/Gorilla Tag/gorilla minecraft space.png' },

  /* ── Roblox ── */
  { id: 30, category: 'roblox', title: 'Big Noise',         img: 'imagens/thumbnails/Roblox/Big noise.png' },
  { id: 31, category: 'roblox', title: 'Car',               img: 'imagens/thumbnails/Roblox/Car.png' },
  { id: 32, category: 'roblox', title: 'Faux Money',        img: 'imagens/thumbnails/Roblox/Faux Money.png' },
  { id: 33, category: 'roblox', title: 'Wash Machine',      img: 'imagens/thumbnails/Roblox/Reckless Wash machine.png' },
  { id: 34, category: 'roblox', title: 'Desenhando',        img: 'imagens/thumbnails/Roblox/Reckless desenhando.png' },
  { id: 35, category: 'roblox', title: 'Simon Says',        img: 'imagens/thumbnails/Roblox/Reckless simon say.png' },
  { id: 36, category: 'roblox', title: 'Run Brainrot',      img: 'imagens/thumbnails/Roblox/Run brainrot.png' },
  { id: 37, category: 'roblox', title: 'Snake',             img: 'imagens/thumbnails/Roblox/Snake.png' },
  { id: 38, category: 'roblox', title: 'Panda',             img: 'imagens/thumbnails/Roblox/panda.png' },
  { id: 39, category: 'roblox', title: 'Run with Space',    img: 'imagens/thumbnails/Roblox/Run with space.png' },
  { id: 40, category: 'roblox', title: 'Brainrot',          img: 'imagens/thumbnails/Roblox/brainrot.jpg' },
  { id: 41, category: 'roblox', title: 'Doors',             img: 'imagens/thumbnails/Roblox/Doors.jpg' },
  { id: 42, category: 'roblox', title: 'Avião',             img: 'imagens/thumbnails/Roblox/Avion.jpg' },
  { id: 43, category: 'roblox', title: 'Copos',             img: 'imagens/thumbnails/Roblox/Copos.jpg' },
  { id: 44, category: 'roblox', title: 'Elefante',          img: 'imagens/thumbnails/Roblox/Elefante.jpg' },
  { id: 45, category: 'roblox', title: 'Escada Brainrot',   img: 'imagens/thumbnails/Roblox/Escada brainrot.jpg' },
  { id: 46, category: 'roblox', title: 'Jetpack',           img: 'imagens/thumbnails/Roblox/Jetpack2.jpg' },
  { id: 47, category: 'roblox', title: 'MAX AURA',          img: 'imagens/thumbnails/Roblox/MAX AURA.jpg' },
  { id: 48, category: 'roblox', title: 'Patins',            img: 'imagens/thumbnails/Roblox/Patins.jpg' },
  { id: 49, category: 'roblox', title: 'Bank',              img: 'imagens/thumbnails/Roblox/bank.jpg' },

  /* ── Sprunki ── */
  { id: 60, category: 'sprunki', title: 'Sprunki 01', img: 'imagens/thumbnails/Sprunki/01.png' },
  { id: 61, category: 'sprunki', title: 'Sprunki 02', img: 'imagens/thumbnails/Sprunki/02.png' },
  { id: 62, category: 'sprunki', title: 'Sprunki 03', img: 'imagens/thumbnails/Sprunki/03.png' },
  { id: 63, category: 'sprunki', title: 'Sprunki 04', img: 'imagens/thumbnails/Sprunki/04.png' },
  { id: 64, category: 'sprunki', title: 'Sprunki 05', img: 'imagens/thumbnails/Sprunki/05.png' },
  { id: 65, category: 'sprunki', title: 'Sprunki 06', img: 'imagens/thumbnails/Sprunki/06.png' },
  { id: 66, category: 'sprunki', title: 'Sprunki 07', img: 'imagens/thumbnails/Sprunki/07.png' },
  { id: 67, category: 'sprunki', title: 'Sprunki 08', img: 'imagens/thumbnails/Sprunki/08.png' },
  { id: 68, category: 'sprunki', title: 'Sprunki 12', img: 'imagens/thumbnails/Sprunki/12.png' },
  { id: 69, category: 'sprunki', title: 'Sprunki 14', img: 'imagens/thumbnails/Sprunki/14.png' },
  { id: 70, category: 'sprunki', title: 'Sprunki 15', img: 'imagens/thumbnails/Sprunki/15.png' },
  { id: 71, category: 'sprunki', title: 'Sprunki 16', img: 'imagens/thumbnails/Sprunki/16.png' },
  { id: 72, category: 'sprunki', title: 'Sprunki 18', img: 'imagens/thumbnails/Sprunki/18.png' },
  { id: 73, category: 'sprunki', title: 'Sprunki 19', img: 'imagens/thumbnails/Sprunki/19.png' },

  /* ── Profiles ── */
  { id: 80, category: 'profile', title: 'Bug',           img: 'imagens/profiles/Bug.png' },
  { id: 81, category: 'profile', title: 'Brando',        img: 'imagens/profiles/Brando pfp.png' },
  { id: 82, category: 'profile', title: 'Brando CS',     img: 'imagens/profiles/Brando pfp cs.png' },
  { id: 83, category: 'profile', title: 'Chosen',        img: 'imagens/profiles/Chosen unbox.png' },
  { id: 84, category: 'profile', title: 'Cowboi',        img: 'imagens/profiles/Cowboi profile.png' },
  { id: 85, category: 'profile', title: 'DD',            img: 'imagens/profiles/dd.png' },
  { id: 86, category: 'profile', title: 'M3deiros',      img: 'imagens/profiles/m3deiros avatar.png' },
  { id: 87, category: 'profile', title: 'Meeks',         img: 'imagens/profiles/Meeks mascara pro lado.png' },
  { id: 88, category: 'profile', title: 'PFP Chill',     img: 'imagens/profiles/PFP Chill.png' },
  { id: 89, category: 'profile', title: 'Perfil',        img: 'imagens/profiles/Perifl.png' },
  { id: 90, category: 'profile', title: 'Souza',         img: 'imagens/profiles/Souza.png' },
  { id: 91, category: 'profile', title: 'Thumbmaker',    img: 'imagens/profiles/Thumbmaker.png' },
  { id: 92, category: 'profile', title: 'Webster2K',     img: 'imagens/profiles/Webster2K.png' },
  { id: 93, category: 'profile', title: 'Wobby',         img: 'imagens/profiles/Wobby logo.png' },
  { id: 94, category: 'profile', title: 'Zecas',         img: 'imagens/profiles/Zecas.png' },
  { id: 95, category: 'profile', title: 'Esqueleto Tom', img: 'imagens/profiles/Esqueleetom.png' },
  { id: 96, category: 'profile', title: 'Emote',         img: 'imagens/profiles/Emote thumbmaker.png' },
  { id: 97, category: 'profile', title: 'Ilustração',    img: 'imagens/profiles/Ilustração.png' },

  /* ── Banners ── */
  { id:110, category: 'banner', title: 'Banner Bug',      img: 'imagens/Banners/Banner Bug.png' },
  { id:111, category: 'banner', title: 'Reckless Spray',  img: 'imagens/Banners/Banner Reckless2 spray.png' },
  { id:112, category: 'banner', title: 'M3deiros 2.0',    img: 'imagens/Banners/Banner m3deiros 2.0.png' },
  { id:113, category: 'banner', title: 'M3deiros',        img: 'imagens/Banners/Banner m3deiros.png' },
  { id:114, category: 'banner', title: 'Banner Rosa',     img: 'imagens/Banners/Banner rosa.png' },
  { id:115, category: 'banner', title: 'Tom',             img: 'imagens/Banners/Banner tom.png' },
  { id:116, category: 'banner', title: 'Brando Slots',    img: 'imagens/Banners/Brando Slots.png' },
  { id:117, category: 'banner', title: 'Chosen Slots',    img: 'imagens/Banners/Chosen banner slots.png' },
  { id:118, category: 'banner', title: 'Lambo Slots',     img: 'imagens/Banners/Lambo Slots.png' },
  { id:119, category: 'banner', title: 'Souza',           img: 'imagens/Banners/Souza banner.png' },
  { id:120, category: 'banner', title: 'Wobby Header',    img: 'imagens/Banners/Wobby Header.png' },
  { id:121, category: 'banner', title: 'Thumbmaker',      img: 'imagens/Banners/banner Thumbmaker.png' },
  { id:122, category: 'banner', title: 'Thumbmaker 2',    img: 'imagens/Banners/banner Thumbmaker2.png' },
  { id:123, category: 'banner', title: 'Brando',          img: 'imagens/Banners/banner brando.png' },
  { id:124, category: 'banner', title: 'Medeiros',        img: 'imagens/Banners/banner medeiros.png' },
  { id:125, category: 'banner', title: 'Twitter',         img: 'imagens/Banners/banner twitter.png' },
  { id:126, category: 'banner', title: 'Vituuhhh',        img: 'imagens/Banners/banner vituuhhh.png' },
];

/* ===================================================
   STATE
   =================================================== */
let currentLang   = localStorage.getItem('lang')  || 'pt';
let currentTheme  = localStorage.getItem('theme') || 'neon-purple';
let currentFilter = 'all';
let lightboxId    = null;

/* ===================================================
   HELPERS
   =================================================== */
function t(key) { return (i18n[currentLang] && i18n[currentLang][key]) || key; }
function safeImg(path) { return encodeURI(path); }

/* ===================================================
   LANGUAGE
   =================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key] !== undefined) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  renderGallery(currentFilter, false);
  localStorage.setItem('lang', lang);
}
document.querySelectorAll('.lang-btn').forEach(btn =>
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang))
);

/* ===================================================
   THEME
   =================================================== */
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('.theme-option').forEach(o => o.classList.toggle('active', o.dataset.theme === theme));
  refreshParticleColors();
  localStorage.setItem('theme', theme);
}
document.querySelectorAll('.theme-option').forEach(opt =>
  opt.addEventListener('click', () => {
    applyTheme(opt.dataset.theme);
    document.getElementById('themePicker').classList.remove('open');
  })
);
const themePicker = document.getElementById('themePicker');
document.getElementById('themeBtn').addEventListener('click', e => { e.stopPropagation(); themePicker.classList.toggle('open'); });
document.addEventListener('click', () => themePicker.classList.remove('open'));
themePicker.addEventListener('click', e => e.stopPropagation());

/* ===================================================
   MOBILE MENU
   =================================================== */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');
hamburger.addEventListener('click', () => { hamburger.classList.toggle('open'); navMenu.classList.toggle('open'); });
navMenu.querySelectorAll('a').forEach(l => l.addEventListener('click', () => { hamburger.classList.remove('open'); navMenu.classList.remove('open'); }));

/* ===================================================
   GALLERY RENDER
   =================================================== */
function renderGallery(filter = 'all', animate = true) {
  currentFilter = filter;
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';

  const list = filter === 'all' ? artworks : artworks.filter(a => a.category === filter);

  list.forEach((art, idx) => {
    const item = document.createElement('div');
    item.className = `gallery-item ${art.category}`;
    item.dataset.id = art.id;
    if (animate) item.style.animationDelay = `${idx * 0.03}s`;

    item.innerHTML = `
      <img src="${safeImg(art.img)}" alt="${art.title}" loading="lazy" />
      <div class="gallery-overlay">
        <div class="overlay-zoom"><i class="fas fa-expand-alt"></i></div>
        <div class="overlay-title">${art.title}</div>
        <div class="overlay-cat">${t('cat.' + art.category)}</div>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(art.id));
    grid.appendChild(item);
  });

  // Update counters
  const visEl = document.getElementById('visibleCount');
  const totEl = document.getElementById('totalCount');
  const statEl = document.getElementById('statTotal');
  if (visEl) visEl.textContent = list.length;
  if (totEl) totEl.textContent = artworks.length;
  if (statEl) statEl.textContent = artworks.length;
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

/* ===================================================
   LIGHTBOX
   =================================================== */
function filteredList() {
  return currentFilter === 'all' ? artworks : artworks.filter(a => a.category === currentFilter);
}
function openLightbox(id) {
  const art = artworks.find(a => a.id === id);
  if (!art) return;
  lightboxId = id;
  document.getElementById('lbImg').src = safeImg(art.img);
  document.getElementById('lbImg').alt = art.title;
  document.getElementById('lbTitle').textContent = art.title;
  document.getElementById('lbCat').textContent   = t('cat.' + art.category);
  document.getElementById('lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
  lightboxId = null;
}
function navigateLightbox(dir) {
  const list = filteredList();
  const idx  = list.findIndex(a => a.id === lightboxId);
  openLightbox(list[(idx + dir + list.length) % list.length].id);
}
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => navigateLightbox(-1));
document.getElementById('lbNext').addEventListener('click', () => navigateLightbox(1));
document.getElementById('lightboxOverlay').addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

/* ===================================================
   SCROLL
   =================================================== */
const header  = document.getElementById('siteHeader');
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===================================================
   PARTICLE CANVAS
   =================================================== */
const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];
let pColor = 'rgba(0,212,255,';
const THEME_COLORS = {
  'cyber-dark': 'rgba(0,212,255,', 'neon-purple': 'rgba(217,70,239,',
  'neon-green': 'rgba(0,255,136,', 'light-clean': 'rgba(99,102,241,',
};
function refreshParticleColors() { pColor = THEME_COLORS[currentTheme] || THEME_COLORS['cyber-dark']; }
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
class Particle {
  constructor() { this.init(); }
  init() {
    this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.4 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3;
    this.a = Math.random() * 0.35 + 0.06;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height)  this.vy *= -1;
  }
  draw() {
    ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = pColor + this.a + ')'; ctx.fill();
  }
}
function spawnParticles() {
  const n = Math.min(Math.floor(canvas.width * canvas.height / 18000), 70);
  particles = Array.from({ length: n }, () => new Particle());
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
window.addEventListener('resize', () => { resizeCanvas(); spawnParticles(); });

/* ===================================================
   INIT
   =================================================== */
(function init() {
  resizeCanvas();
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  renderGallery('all');
  spawnParticles();
  animateParticles();
})();
