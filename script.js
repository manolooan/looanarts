/* ===================================================
   LOOAN PORTFOLIO — script.js (Main Page)
   =================================================== */
'use strict';

/* ===================================================
   TRANSLATIONS
   =================================================== */
const i18n = {
  en: {
    'nav.home': 'Home', 'nav.gallery': 'Gallery', 'nav.studio': 'Studio', 'nav.contact': 'Contact',
    'hero.tag': 'DOODLE ARTIST', 'hero.subtitle': 'Arts & Illustrations',
    'hero.desc': 'Creating visual worlds through digital art — thumbnails, profiles, banners and more.',
    'hero.cta.gallery': 'View Gallery', 'hero.cta.contact': 'Get in Touch',
    'hero.scroll': 'Scroll to explore',
    'hero.stat.artworks': 'Artworks', 'hero.stat.categories': 'Categories', 'hero.stat.creativity': 'Creativity',
    'gallery.tag': '// GALLERY', 'gallery.title': 'My Works', 'gallery.desc': 'Explore my digital art collection',
    'gallery.filter.profiles': 'Profiles', 'gallery.filter.banners': 'Banners',
    'gallery.cta': 'View Full Gallery',
    'cat.gorilla-tag': 'Gorilla Tag', 'cat.roblox': 'Roblox', 'cat.sprunki': 'Sprunki',
    'cat.profile': 'Profile', 'cat.banner': 'Banner',
    'studio.tag': '// STUDIO', 'studio.title': 'Studio Doodling',
    'studio.desc': 'A collective of passionate digital artists',
    'studio.body': "I'm a proud member of Studio Doodling, a creative collective dedicated to high-quality digital art. As a Doodle Artist, I work alongside talented artists to bring unique visual concepts to life — from thumbnails and profiles to full illustrations.",
    'studio.cta': 'Join our Discord', 'studio.badge': 'Doodle Artist',
    'studio.heading.part1': "I'm part of",
    'payment.tag': '// PAYMENT', 'payment.title': 'Payment Methods', 'payment.desc': 'Accepted methods for commissions',
    'payment.paypal.desc': 'International payments via PayPal',
    'payment.wise.desc': 'Global transfers via Wise',
    'payment.pix.desc': 'Instant Brazilian payments via PIX',
    'faq.tag': '// FAQ', 'faq.title': 'Frequently Asked Questions',
    'faq.desc': 'Everything you need to know before commissioning',
    'faq.q1': 'How much does it cost?',
    'faq.a1': "Pricing depends on the type of art and the complexity of the idea. There's no fixed price — each commission is unique! Open a ticket on the Studio Doodling Discord so we can discuss your idea and get a quote.",
    'faq.q2': 'How do I order?',
    'faq.a2': "Simple! Join the Studio Doodling Discord server, open a ticket, and describe your idea. We'll talk through the details and get started.",
    'faq.q3': 'What types of art do you make?',
    'faq.a3': 'I specialize in thumbnails (Gorilla Tag, Roblox, Sprunki), profile pictures, channel banners, and digital illustrations. If you have a different idea, feel free to ask!',
    'faq.q4': 'How long does it take?',
    'faq.a4': "Delivery time varies based on complexity and the current queue. Simpler pieces can be done in 1–2 days, while more complex work may take up to a week.",
    'faq.q5': 'Which payment methods are accepted?',
    'faq.a5': "We accept PayPal, Wise, and PIX. Payment is usually made upfront or split — we'll agree on the terms when opening the ticket.",
    'faq.q6': 'Can I request revisions?',
    'faq.a6': "Yes! We include revision rounds depending on the type of commission. Details are discussed when you open your ticket.",
    'contact.tag': '// CONTACT', 'contact.title': 'Get In Touch', 'contact.desc': 'Find me on social media',
    'contact.note': 'Interested in a commission or collaboration? Reach out through any of the platforms above!',
    'footer.copy': '© 2025 Looan. All rights reserved.',
    'theme.label': 'Theme', 'theme.cyber': 'Cyber Dark', 'theme.purple': 'Neon Purple',
    'theme.green': 'Neon Green', 'theme.light': 'Light Clean',
  },
  pt: {
    'nav.home': 'Início', 'nav.gallery': 'Galeria', 'nav.studio': 'Studio', 'nav.contact': 'Contato',
    'hero.tag': 'DOODLE ARTIST', 'hero.subtitle': 'Artes & Ilustrações',
    'hero.desc': 'Criando mundos visuais através da arte digital — thumbnails, perfis, banners e muito mais.',
    'hero.cta.gallery': 'Ver Galeria', 'hero.cta.contact': 'Entre em Contato',
    'hero.scroll': 'Role para explorar',
    'hero.stat.artworks': 'Artes', 'hero.stat.categories': 'Categorias', 'hero.stat.creativity': 'Criatividade',
    'gallery.tag': '// GALERIA', 'gallery.title': 'Meus Trabalhos', 'gallery.desc': 'Explore minha coleção de arte digital',
    'gallery.filter.profiles': 'Perfis', 'gallery.filter.banners': 'Banners',
    'gallery.cta': 'Ver Galeria Completa',
    'cat.gorilla-tag': 'Gorilla Tag', 'cat.roblox': 'Roblox', 'cat.sprunki': 'Sprunki',
    'cat.profile': 'Perfil', 'cat.banner': 'Banner',
    'studio.tag': '// STUDIO', 'studio.title': 'Studio Doodling',
    'studio.desc': 'Um coletivo de artistas digitais apaixonados',
    'studio.body': 'Sou membro do Studio Doodling, um coletivo criativo dedicado à arte digital de alta qualidade. Como Doodle Artist, trabalho ao lado de artistas talentosos para dar vida a conceitos visuais únicos — de thumbnails e perfis a ilustrações completas.',
    'studio.cta': 'Entrar no Discord', 'studio.badge': 'Doodle Artist',
    'studio.heading.part1': 'Faço parte do',
    'payment.tag': '// PAGAMENTO', 'payment.title': 'Formas de Pagamento', 'payment.desc': 'Métodos aceitos para comissões',
    'payment.paypal.desc': 'Pagamentos internacionais via PayPal',
    'payment.wise.desc': 'Transferências globais via Wise',
    'payment.pix.desc': 'Pagamentos instantâneos via PIX',
    'faq.tag': '// FAQ', 'faq.title': 'Perguntas Frequentes',
    'faq.desc': 'Tudo que você precisa saber antes de encomendar',
    'faq.q1': 'Qual é o preço?',
    'faq.a1': 'O preço depende do tipo de arte e da complexidade da ideia. Não existe um valor fixo — cada comissão é única! Abra um ticket no servidor do Studio Doodling no Discord para conversarmos sobre a sua ideia e fazermos o orçamento.',
    'faq.q2': 'Como faço para encomendar?',
    'faq.a2': 'É simples! Entre no servidor do Studio Doodling no Discord, abra um ticket e descreva a sua ideia. Vamos conversar sobre os detalhes e dar início ao trabalho.',
    'faq.q3': 'Que tipos de arte você faz?',
    'faq.a3': 'Me especializo em thumbnails (Gorilla Tag, Roblox, Sprunki), fotos de perfil, banners de canal e ilustrações digitais. Se tiver uma ideia diferente, é só perguntar!',
    'faq.q4': 'Quanto tempo leva?',
    'faq.a4': 'O prazo varia conforme a complexidade e a fila atual. Peças mais simples ficam prontas em 1–2 dias, já trabalhos mais complexos podem levar até uma semana.',
    'faq.q5': 'Quais formas de pagamento são aceitas?',
    'faq.a5': 'Aceitamos PayPal, Wise e PIX. O pagamento geralmente é feito antecipado ou dividido — combinamos os termos na hora de abrir o ticket.',
    'faq.q6': 'Posso pedir revisões?',
    'faq.a6': 'Sim! Incluímos rodadas de revisão dependendo do tipo de comissão. Os detalhes são combinados ao abrir o ticket.',
    'contact.tag': '// CONTATO', 'contact.title': 'Entre em Contato', 'contact.desc': 'Me encontre nas redes sociais',
    'contact.note': 'Interessado em uma comissão ou colaboração? Me encontre em qualquer plataforma acima!',
    'footer.copy': '© 2025 Looan. Todos os direitos reservados.',
    'theme.label': 'Tema', 'theme.cyber': 'Cyber Escuro', 'theme.purple': 'Roxo Neon',
    'theme.green': 'Verde Neon', 'theme.light': 'Claro Limpo',
  }
};

/* ===================================================
   PREVIEW DATA (3 per category for main page)
   =================================================== */
const preview = {
  'gorilla-tag': [
    { id:1, category:'gorilla-tag', title:'Gorilla Tag',     img:'imagens/thumbnails/Gorilla Tag/Gorillatag.png' },
    { id:2, category:'gorilla-tag', title:'Gorilla Meteoro', img:'imagens/thumbnails/Gorilla Tag/GORILLA METEORO.png' },
    { id:3, category:'gorilla-tag', title:'Gorilla Ouro',    img:'imagens/thumbnails/Gorilla Tag/Gorilla ouro.png' },
  ],
  'roblox': [
    { id:4, category:'roblox', title:'Big Noise',    img:'imagens/thumbnails/Roblox/Big noise.png' },
    { id:5, category:'roblox', title:'Faux Money',   img:'imagens/thumbnails/Roblox/Faux Money.png' },
    { id:6, category:'roblox', title:'Run Brainrot', img:'imagens/thumbnails/Roblox/Run brainrot.png' },
  ],
  'sprunki': [
    { id:7, category:'sprunki', title:'Sprunki 01', img:'imagens/thumbnails/Sprunki/01.png' },
    { id:8, category:'sprunki', title:'Sprunki 06', img:'imagens/thumbnails/Sprunki/06.png' },
    { id:9, category:'sprunki', title:'Sprunki 08', img:'imagens/thumbnails/Sprunki/08.png' },
  ],
  'profile': [
    { id:10, category:'profile', title:'Bug',    img:'imagens/profiles/Bug.png' },
    { id:11, category:'profile', title:'Cowboi', img:'imagens/profiles/Cowboi profile.png' },
    { id:12, category:'profile', title:'Brando', img:'imagens/profiles/Brando pfp.png' },
    { id:13, category:'profile', title:'Chosen', img:'imagens/profiles/Chosen unbox.png' },
  ],
  'banner': [
    { id:14, category:'banner', title:'Banner Bug',   img:'imagens/Banners/Banner Bug.png' },
    { id:15, category:'banner', title:'Chosen Slots', img:'imagens/Banners/Chosen banner slots.png' },
  ],
};

/* All artworks for lightbox navigation on main page */
const allPreviewItems = Object.values(preview).flat();

/* ===================================================
   STATE
   =================================================== */
let currentLang  = localStorage.getItem('lang')  || 'pt';
let currentTheme = localStorage.getItem('theme') || 'neon-purple';
let lightboxId   = null;
let lightboxList = [];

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
   GALLERY PREVIEW RENDER
   =================================================== */
function renderPreview() {
  const targets = {
    'gorilla-tag': 'previewGorilla',
    'roblox':      'previewRoblox',
    'sprunki':     'previewSprunki',
    'profile':     'previewProfiles',
    'banner':      'previewBanners',
  };

  Object.entries(targets).forEach(([cat, elId]) => {
    const container = document.getElementById(elId);
    if (!container) return;
    container.innerHTML = '';
    (preview[cat] || []).forEach((art, idx) => {
      const item = document.createElement('div');
      item.className = `gallery-item ${art.category}`;
      item.style.animationDelay = `${idx * 0.07}s`;
      item.innerHTML = `
        <img src="${safeImg(art.img)}" alt="${art.title}" loading="lazy" />
        <div class="gallery-overlay">
          <div class="overlay-zoom"><i class="fas fa-expand-alt"></i></div>
          <div class="overlay-title">${art.title}</div>
          <div class="overlay-cat">${t('cat.' + art.category)}</div>
        </div>
      `;
      item.addEventListener('click', () => {
        lightboxList = preview[cat];
        openLightbox(art.id);
      });
      container.appendChild(item);
    });
  });
}

/* ===================================================
   LIGHTBOX
   =================================================== */
function openLightbox(id) {
  const art = lightboxList.find(a => a.id === id);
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
  const idx = lightboxList.findIndex(a => a.id === lightboxId);
  openLightbox(lightboxList[(idx + dir + lightboxList.length) % lightboxList.length].id);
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
   FAQ ACCORDION
   =================================================== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-answer').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ===================================================
   SCROLL REVEAL
   =================================================== */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===================================================
   HEADER + BACK TO TOP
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
    this.size = Math.random() * 1.6 + 0.4;
    this.vx = (Math.random() - 0.5) * 0.35; this.vy = (Math.random() - 0.5) * 0.35;
    this.a = Math.random() * 0.45 + 0.08;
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
  const n = Math.min(Math.floor(canvas.width * canvas.height / 14000), 90);
  particles = Array.from({ length: n }, () => new Particle());
}
function drawLines() {
  for (let i = 0; i < particles.length; i++)
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
      const d  = Math.hypot(dx, dy);
      if (d < 140) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = pColor + ((1 - d / 140) * 0.12) + ')';
        ctx.lineWidth = 0.5; ctx.stroke();
      }
    }
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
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
  renderPreview();
  spawnParticles();
  animateParticles();
})();
