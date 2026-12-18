/* Shree Radhe Steel Industries — site behaviour (v2)
   No trackers, no API keys. GSAP, ScrollTrigger and Lenis load from CDNs; everything degrades without them. */
import { FAMILIES } from './grades.js';
import { initCatalog } from './catalog.js';
import { initWeight } from './weight.js';
import { t, captureEnglish, applyLang, setLang, getLang } from './i18n.js';

const BUSINESS = {
  whatsapp: '919911194545',
  phoneDisplay: '+91 99111 94545',
  phoneTel: '+919911194545',
  email: 'shreeradhe.steel.alloys@gmail.com',
};
// Hosts that cannot receive form posts (static preview hosting). Everywhere else the form posts to
// Netlify Forms, which emails each verified submission to the business inbox.
const STATIC_HOSTS = ['github.io'];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const gsap = window.gsap;
const ST = window.ScrollTrigger;
const waLink = (t) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(t)}`;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

html.classList.add('js');
window.__srsReady = true;
if (gsap && ST) gsap.registerPlugin(ST);

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
  if (gsap && ST) {
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
function scrollToEl(el) {
  const y = el.id === 'top' ? 0 : el;
  if (lenis) lenis.scrollTo(y, { offset: el.id === 'top' ? 0 : -84, duration: 1.4 });
  else if (el.id === 'top') scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href').length < 2) return;
  const el = document.getElementById(a.getAttribute('href').slice(1));
  if (!el) return;
  e.preventDefault();
  setNav(false);
  scrollToEl(el);
  history.replaceState(null, '', a.getAttribute('href'));
});

/* ---------- Split text ---------- */
function splitWords(el, { mask = true } = {}) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          if (mask) {
            const m = document.createElement('span'); m.className = 'wm';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = part;
            m.appendChild(i); frag.appendChild(m);
          } else {
            const w = document.createElement('span'); w.className = 'w'; w.textContent = part; frag.appendChild(w);
          }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
}
captureEnglish();
applyLang();
$$('[data-split]').forEach((el) => splitWords(el));
$$('[data-fill]').forEach((el) => splitWords(el, { mask: false }));

/* ---------- English / Hinglish ---------- */
// After a swap, re-split animated headings so they stay visible and keep their word styling.
function onLangSwap(el) {
  if (el.matches('[data-split]')) splitWords(el);
  if (el.matches('[data-fill]')) { splitWords(el, { mask: false }); $$('.w', el).forEach((w) => w.classList.add('is-on')); }
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.lang === getLang()) return;
  setLang(b.dataset.lang, onLangSwap);
  updateOpenStatus();
  requestAnimationFrame(() => window.ScrollTrigger?.refresh());
}));

/* ---------- Header + nav ---------- */
const header = $('[data-header]');
const navToggle = $('[data-nav-toggle]');
const navMenu = $('[data-nav-menu]');
function setNav(open) {
  if (!navToggle) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navMenu.classList.toggle('is-open', open);
  if (lenis) open ? lenis.stop() : lenis.start();
  document.body.style.overflow = open ? 'hidden' : '';
}
navToggle?.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') { setNav(false); navToggle.focus(); } });
matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setNav(false); });
const navLinks = $$('.nav__menu a[href^="#"]');
['products', 'grades', 'weight', 'why', 'story', 'ordering', 'contact', 'quote', 'supply'].forEach((id) => {
  const el = document.getElementById(id); if (!el) return;
  new IntersectionObserver(([en]) => { if (en.isIntersecting) navLinks.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${id}`))); }, { rootMargin: '-45% 0px -50% 0px' }).observe(el);
});
let lastY = scrollY;

/* ---------- Open-now (India time) ---------- */
function updateOpenStatus() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = get('weekday'); const mins = Number(get('hour')) * 60 + Number(get('minute'));
  const open = day !== 'Sun' && mins >= 540 && mins < 1260;
  const text = open ? t('js.open', 'Open now · until 9 PM')
    : day === 'Sun' ? t('js.closedSun', 'Closed today · opens Mon 9 AM')
      : mins < 540 ? t('js.closedEarly', 'Closed · opens 9 AM today')
        : day === 'Sat' ? t('js.closedSat', 'Closed · opens Mon 9 AM') : t('js.closedNight', 'Closed · opens 9 AM tomorrow');
  $$('[data-open-status]').forEach((el) => { el.textContent = text; el.dataset.state = open ? 'open' : 'closed'; });
  $$('[data-open-dot]').forEach((el) => { el.dataset.state = open ? 'open' : 'closed'; });
}
updateOpenStatus(); setInterval(updateOpenStatus, 60000);

/* ---------- WhatsApp + quote links ---------- */
$$('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); });
$$('[data-ask]').forEach((a) => { a.href = waLink(`Hello Shree Radhe Steel, please share availability for: ${a.dataset.ask}.\nGrade: \nSize: \nQuantity: \nDelivery location: `); });
// Share: opens WhatsApp's own contact picker with the business details filled in
$$('[data-share]').forEach((a) => {
  const site = document.querySelector('link[rel="canonical"]')?.href || location.href.split(/[?#]/)[0];
  a.href = `https://wa.me/?text=${encodeURIComponent(`Shree Radhe Steel Industries, New Delhi\nAlloy steel plates, flats, round and square bars, blocks\nCall / WhatsApp: ${BUSINESS.phoneDisplay}\n${site}`)}`;
});
/* ---------- Copy GSTIN ---------- */
$$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    b.classList.add('is-copied'); b.textContent = '✓';
    setTimeout(() => { b.classList.remove('is-copied'); b.__shown = undefined; b.innerHTML = ''; applyLang(); }, 1600);
  } catch { /* clipboard blocked: the number is visible to select */ }
}));

/* ---------- Family photographs: shown only once the files exist ---------- */
$$('[data-photo]').forEach((fig) => {
  const img = new Image();
  img.decoding = 'async'; img.alt = fig.dataset.alt || '';
  img.onload = () => { fig.prepend(img); fig.classList.add('has-photo'); };
  img.src = fig.dataset.photo;
});

/* ---------- Reveals + counters ---------- */
const revealIO = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); }
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
$$('[data-reveal]').forEach((el) => {
  const sib = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
  el.style.setProperty('--delay', `${Math.min(sib.indexOf(el), 7) * 0.07}s`);
  revealIO.observe(el);
});
$$('[data-count]').forEach((el) => {
  if (reduced) return;
  const target = Number(el.dataset.count);
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return; io.disconnect();
    const t0 = performance.now();
    const tick = (now) => { const t = Math.min((now - t0) / 1600, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - t, 4))); if (t < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  io.observe(el);
});

/* ---------- Pointer niceties ---------- */
if (finePointer && !reduced) {
  $$('[data-glow], .pcard').forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`); el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* =========================================================
   STORY: scroll progress → 3D state
   ========================================================= */
const story = $('[data-story]');
const chapters = $$('[data-chapter]', story);
const hudNum = $('[data-hud-num]'), hudLabel = $('[data-hud-label]'), hudBar = $('[data-hud-bar]');
const CH_NAMES = ['Shree Radhe Steel', 'Raw material', 'Precision', 'Grade', 'Supply', 'Loading', 'Delivery'];
const KEYS = ['cx', 'cy', 'cz', 'lx', 'ly', 'lz', 'dusk', 'heat', 'sparks', 'xray', 'dims', 'grid'];
const K_WIDE = [
  [10.5, 2.3, 15.5, -2.6, 1.25, 0, 0, 0, 0.14, 0, 0, 0],
  [8.4, 1.3, 5.6, 2.3, 0.85, 0.7, 0.12, 1, 1, 0, 0, 0],
  [0.4, 3.4, 18.5, -2.3, 1.0, 0, 0.88, 0, 0, 1, 1, 1],
  [8.9, 1.0, 2.5, 3.6, 0.86, 1.3, 0.3, 0, 0, 0, 0, 0.12],
  [6, 13, 20, -3.0, 0, -2.6, 0, 0, 0, 0, 0, 0],
  [11.5, 5.8, 17.5, -2.4, 1.9, 0.8, 0.02, 0, 0, 0, 0, 0],
  [7.5, 3.4, 16.5, -4.2, 1.5, 1, 0.05, 0, 0, 0, 0, 0],
  [-1.8, 2.5, 17.5, -5.2, 1.6, -30, 0.18, 0, 0, 0, 0, 0],
];
const K_TALL = [
  [9.5, 2.8, 18.5, 0.4, -0.9, 0, 0, 0, 0.14, 0, 0, 0],
  [8.2, 1.6, 5.4, 3.0, 0.0, 0.3, 0.12, 1, 1, 0, 0, 0],
  [0.2, 3.6, 17.5, 0.0, -0.8, 0, 0.88, 0, 0, 1, 1, 1],
  [8.6, 1.3, 0.9, 3.6, 0.2, 0.25, 0.3, 0, 0, 0, 0, 0.12],
  [14.5, 11, 19.5, -1.2, -1.6, -2.4, 0, 0, 0, 0, 0, 0],
  [9.5, 6.5, 19, -2.2, 0.6, 1.6, 0.02, 0, 0, 0, 0, 0],
  [8, 4.4, 19.5, -4.4, -0.2, 0, 0.05, 0, 0, 0, 0, 0],
  [-2.6, 3.0, 19, -5.2, 0.2, -30, 0.18, 0, 0, 0, 0, 0],
];
const state = { fill: 0.2, follow: 0, grade: 0, assemble: 0, truckIn: 0, load: 0, dismount: 0, drive: 0, exposure: 1, parallax: 1 };
KEYS.forEach((k, i) => { state[k] = K_WIDE[0][i]; });
let storyP = 0, activeCh = -1, world = null;

// Chapter centres in page coordinates, measured once per layout change (no layout reads while scrolling)
let centers = [], storyTop = 0, storyBottom = 0;
function measureStory() {
  const y = scrollY;
  centers = chapters.map((el) => { const r = el.getBoundingClientRect(); return r.top + y + r.height / 2; });
  const sr = story.getBoundingClientRect(); storyTop = sr.top + y; storyBottom = sr.bottom + y;
}
function computeStoryP() {
  if (!centers.length) measureStory();
  const y = lenis ? lenis.scroll : scrollY;
  const vc = y + innerHeight / 2;
  const c = centers, n = c.length;
  const bottom = storyBottom - y;
  let p;
  if (vc <= c[0]) p = 0;
  else if (vc >= c[n - 1]) {
    // after the last chapter's centre, run on until the story's bottom reaches the viewport bottom
    const span = Math.max(1, storyBottom - c[n - 1] - innerHeight / 2);
    p = n - 1 + clamp01((vc - c[n - 1]) / span);
  } else {
    for (let i = 0; i < n - 1; i++) if (vc >= c[i] && vc < c[i + 1]) { p = i + (vc - c[i]) / (c[i + 1] - c[i]); break; }
  }
  storyP = p;
  return { p, inStory: bottom > innerHeight * 0.35, past: bottom < 0 };
}
addEventListener('resize', () => { centers = []; }, { passive: true });
addEventListener('load', () => { centers = []; queueTick(); });
document.fonts?.ready.then(() => { centers = []; queueTick(); });
ST?.addEventListener?.('refresh', () => { centers = []; queueTick(); });

function applyState(p) {
  const K = innerWidth / innerHeight < 0.9 ? K_TALL : K_WIDE;
  const i = Math.min(K.length - 2, Math.floor(p));
  const t = smooth(0.12, 0.88, p - i);
  KEYS.forEach((k, j) => { state[k] = lerp(K[i][j], K[i + 1][j], t); });
  state.grade = 6 * smooth(2.5, 3.45, p);
  state.assemble = smooth(3.25, 3.95, p);
  state.truckIn = smooth(4.05, 4.75, p);
  state.load = clamp01((p - 4.55) / 1.15);
  state.drive = clamp01((p - 5.9) / 0.95);
  state.dismount = smooth(5.72, 5.92, p);
  state.follow = smooth(5.85, 6.5, p) * 0.9;
  state.fill = 0.2 + 0.7 * smooth(3.3, 4.0, p) - 0.35 * smooth(6.0, 6.8, p);
}

function storyTick() {
  const { p, inStory, past } = computeStoryP();
  applyState(p);
  const a = Math.min(chapters.length - 1, Math.round(p));
  if (a !== activeCh) {
    activeCh = a;
    chapters.forEach((el, i) => el.classList.toggle('is-active', i === a));
    hudNum.textContent = String(a).padStart(2, '0');
    hudLabel.textContent = CH_NAMES[a];
  }
  hudBar.style.transform = `scaleX(${Math.max(0.02, p / chapters.length)})`;
  html.classList.toggle('in-story', inStory && p > 0.35 && p < chapters.length - 0.1);
  story.classList.toggle('is-past', past);
  const off = past;
  $('[data-world]').classList.toggle('is-off', off);
  $('.world-fallback').classList.toggle('is-off', off);
  if (world) { if (off || document.hidden) world.running && world.stop(); else !world.running && world.start(); }
  // header hide on scroll down
  const y = scrollY;
  header.dataset.scrolled = String(y > 30);
  if (Math.abs(y - lastY) > 6) { header.classList.toggle('is-hidden', y > lastY && y > 700 && !navMenu.classList.contains('is-open')); lastY = y; }
}
let tickQueued = false;
const queueTick = () => { if (tickQueued) return; tickQueued = true; requestAnimationFrame(() => { tickQueued = false; storyTick(); }); };
addEventListener('scroll', queueTick, { passive: true });
addEventListener('resize', queueTick, { passive: true });
document.addEventListener('visibilitychange', queueTick);
storyTick();

// Readout (chapter 3) synced with the bar-end stamp
const dots = $('[data-readout-dots]');
for (let i = 0; i < 7; i++) dots.appendChild(document.createElement('i'));
function onGrade(g, i) {
  $('[data-readout-code]').textContent = g.code;
  $('[data-readout-fam]').textContent = FAMILIES.find((f) => f.id === g.fam)?.name || '';
  $('[data-readout-eq]').textContent = g.eq.slice(0, 3).map(([, v]) => v.split(' (')[0]).join(' · ');
  $$('i', dots).forEach((d, k) => { d.classList.toggle('is-on', k <= i); d.style.setProperty('--paint', g.paint); });
}

/* ---------- Loader + 3D world ---------- */
const loader = $('[data-loader]');
const loaderBar = $('[data-loader-bar]');
const loaderPct = $('[data-loader-pct]');
let shown = 0;
function setLoad(v) {
  shown = Math.max(shown, v);
  loaderBar.style.transform = `scaleX(${shown})`;
  loaderPct.textContent = Math.round(shown * 100);
}
let introDone = false;
function finishLoading() {
  if (introDone) return; introDone = true;
  setLoad(1);
  setTimeout(() => { loader.classList.add('is-done'); heroIntro(); }, 250);
}
setTimeout(finishLoading, 3500); // never keep a buyer waiting: the yard fades in behind the page when it is ready

function canUse3D() {
  if (reduced) return false;
  if (navigator.connection?.saveData) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 2) return false;
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

async function boot3D() {
  if (!canUse3D()) { html.classList.add('no-3d'); setLoad(0.9); finishLoading(); return; }
  const lite = innerWidth < 900 || (navigator.hardwareConcurrency || 8) <= 4;
  try {
    setLoad(0.1);
    // the bar-end stamp and the painted name board are drawn with these faces
    await Promise.race([
      Promise.all(['700 60px "JetBrains Mono"', '700 60px "Inter Tight"', '400 60px "Tiro Devanagari Hindi"'].map((f) => document.fonts?.load(f, f.includes('Tiro') ? 'श्री राधे' : 'A'))),
      new Promise((r) => setTimeout(r, 1800)),
    ]);
    const { initWorld } = await import('./scene.js');
    setLoad(0.2);
    world = await initWorld({ canvas: $('[data-world]'), state, lite, onProgress: (v) => setLoad(0.2 + v * 0.75), onGrade });
    html.classList.add('is-world');
    // dev-only hook for frame-exact review renders (local preview only, never on a public host)
    if (FORM_MODE === 'local' && new URLSearchParams(location.search).has('shot')) window.__srs = { world, state, applyState };
    storyTick();
    world.start();
    finishLoading();
  } catch (err) {
    console.warn('3D unavailable; using static backdrop.', err);
    html.classList.add('no-3d');
    finishLoading();
  }
}
boot3D();

function heroIntro() {
  const words = $$('.hero__title .wi');
  const fades = $$('.hero [data-fade]');
  if (gsap && !reduced) {
    gsap.fromTo(words, { yPercent: 115, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.25, ease: 'expo.out', stagger: 0.055, delay: 0.05 });
    gsap.to(fades, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.55 });
  } else fades.forEach((f) => { f.style.opacity = 1; f.style.transform = 'none'; });
}
if (gsap && !reduced) gsap.set($$('.hero__title .wi'), { yPercent: 115 });

/* ---------- GSAP-driven sections ---------- */
if (gsap && ST && !reduced) {
  // Titles rise word by word
  $$('[data-split]').forEach((el) => {
    if (el.closest('.hero')) return;
    const w = $$('.wi', el);
    gsap.set(w, { yPercent: 115 });
    ST.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(w, { yPercent: 0, duration: 1.15, ease: 'expo.out', stagger: 0.045 }) });
  });

  // Statement fills word by word
  $$('[data-fill]').forEach((el) => {
    ST.create({
      trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true,
      onUpdate: (s) => { const ws = $$('.w', el); const n = Math.round(s.progress * ws.length); ws.forEach((x, i) => x.classList.toggle('is-on', i < n)); },
    });
  });

  // Products: horizontal track pinned on desktop
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    html.classList.add('is-pinned-x');
    const track = $('[data-track]'); const bar = $('[data-track-bar]');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tw = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.products', pin: true, start: 'top top', end: () => `+=${dist()}`, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => { bar.style.transform = `scaleX(${Math.max(0.02, s.progress)})`; } },
    });
    return () => { html.classList.remove('is-pinned-x'); tw.scrollTrigger?.kill(); tw.kill(); gsap.set(track, { x: 0 }); };
  });

  // Ordering line
  const steps = $$('.step');
  ST.create({
    trigger: '[data-steps]', start: 'top 75%', end: 'bottom 55%', scrub: true,
    onUpdate: (s) => { $('[data-steps-line]').style.transform = `scaleX(${s.progress})`; steps.forEach((el, i) => el.classList.toggle('is-on', s.progress >= i / 3.2)); },
  });
} else {
  $$('.statement__text .w').forEach((w) => w.classList.add('is-on'));
  $$('.step').forEach((s) => s.classList.add('is-on'));
  const l = $('[data-steps-line]'); if (l) l.style.transform = 'scaleX(1)';
}
addEventListener('load', () => ST?.refresh());

/* =========================================================
   CATALOGUE: grade studio, compare, products, enquiry list
   ========================================================= */
const catalog = initCatalog({
  waLink, scrollToEl, lenis, reduced, canUse3D, BUSINESS,
  onListChange: () => document.dispatchEvent(new Event('srs:list')),
  onListToForm: () => setTimeout(() => $('#f-grade')?.focus({ preventScroll: true }), reduced ? 0 : 1300),
});
initWeight({ waLink, addItem: catalog.addItem, reduced });

/* =========================================================
   MARIGOLD PETALS (why section): a few petals drift down, as at a temple doorway.
   Paused off-screen; skipped entirely for reduced motion.
   ========================================================= */
(() => {
  const c = $('[data-petals]'); if (!c || reduced) return;
  const g = c.getContext('2d'); let w = 0, h = 0, raf = 0, dpr = 1, last = 0;
  const N = innerWidth < 700 ? 14 : 26;
  const COLS = [['#ffc444', '#f29a1c'], ['#ff9a3c', '#e8701a'], ['#ffd666', '#f4a62a'], ['#ff8a2a', '#e2620f'], ['#f29bb0', '#dc6f8c']];
  const P = Array.from({ length: N }, (_, i) => ({
    x: Math.random(), y: Math.random(), s: 0.75 + Math.random() * 0.7, v: 0.02 + Math.random() * 0.028,
    a: Math.random() * 6.28, spin: (Math.random() - 0.5) * 1.6, sway: 0.6 + Math.random() * 1.2, ph: Math.random() * 6.28,
    tilt: Math.random() * 6.28, c: COLS[i % 7 === 6 ? 4 : i % 4],
  }));
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; };
  size(); addEventListener('resize', size, { passive: true });
  const petal = (p, t) => {
    const r = 10 * p.s, flip = Math.cos(p.tilt + t * 1.3); // petals turn over as they fall
    g.save(); g.translate(p.x * w, p.y * h); g.rotate(p.a); g.scale(1, 0.35 + 0.65 * Math.abs(flip));
    const grad = g.createLinearGradient(0, -r, 0, r); grad.addColorStop(0, p.c[0]); grad.addColorStop(1, p.c[1]);
    g.fillStyle = grad; g.globalAlpha = 0.9;
    g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(r * 0.9, -r * 0.6, r * 0.75, r * 0.7, 0, r); g.bezierCurveTo(-r * 0.75, r * 0.7, -r * 0.9, -r * 0.6, 0, -r); g.fill();
    g.globalAlpha = 0.25; g.strokeStyle = '#fff3d6'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, -r * 0.7); g.lineTo(0, r * 0.7); g.stroke();
    g.restore();
  };
  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now; const t = now / 1000;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    P.forEach((p) => {
      p.y += p.v * dt * (900 / Math.max(500, h)); p.a += p.spin * dt;
      p.x += Math.sin(t * 0.7 * p.sway + p.ph) * 0.012 * dt;
      if (p.y > 1.04) { p.y = -0.04; p.x = Math.random(); }
      petal(p, t);
    });
  };
  new IntersectionObserver(([en]) => { if (en.isIntersecting && !raf) { last = 0; raf = requestAnimationFrame(draw); } else if (!en.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; } }).observe(c);
})();

/* =========================================================
   LIVE MAP (contact): the Google Maps embed loads only when the section is near,
   so visitors who never scroll that far never contact Google Maps.
   ========================================================= */
(() => {
  const box = $('[data-map-frame]'); if (!box) return;
  const load = () => {
    if (box.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = box.dataset.src; f.title = 'Map showing Shree Radhe Steel Industries, Vishnu Garden, New Delhi';
    f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
    f.addEventListener('load', () => box.classList.add('is-loaded'), { once: true });
    box.appendChild(f);
  };
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '900px 0px' });
  io.observe(box);
})();

/* =========================================================
   SUPPLY MAP (illustrative)
   ========================================================= */
const CITIES = [
  ['Srinagar', 34.08, 74.8], ['Jammu', 32.73, 74.86], ['Amritsar', 31.63, 74.87], ['Ludhiana', 30.9, 75.85], ['Chandigarh', 30.73, 76.78],
  ['Shimla', 31.1, 77.17], ['Dehradun', 30.32, 78.03], ['Bikaner', 28.02, 73.31], ['Jaipur', 26.91, 75.79], ['Jodhpur', 26.24, 73.02],
  ['Udaipur', 24.58, 73.71], ['Agra', 27.18, 78.01], ['Gwalior', 26.22, 78.18], ['Lucknow', 26.85, 80.95], ['Kanpur', 26.45, 80.33],
  ['Varanasi', 25.32, 82.97], ['Patna', 25.59, 85.14], ['Siliguri', 26.73, 88.4], ['Guwahati', 26.14, 91.74], ['Shillong', 25.58, 91.89],
  ['Imphal', 24.82, 93.94], ['Agartala', 23.83, 91.29], ['Ranchi', 23.34, 85.31], ['Jamshedpur', 22.8, 86.2], ['Durgapur', 23.52, 87.31],
  ['Kolkata', 22.57, 88.36], ['Bhubaneswar', 20.3, 85.82], ['Raipur', 21.25, 81.63], ['Bilaspur', 22.08, 82.15], ['Jabalpur', 23.18, 79.95],
  ['Bhopal', 23.26, 77.41], ['Indore', 22.72, 75.86], ['Nagpur', 21.15, 79.09], ['Ahmedabad', 23.02, 72.57], ['Rajkot', 22.3, 70.8],
  ['Vadodara', 22.31, 73.18], ['Surat', 21.17, 72.83], ['Nashik', 20.0, 73.79], ['Aurangabad', 19.88, 75.34], ['Mumbai', 19.08, 72.88],
  ['Pune', 18.52, 73.86], ['Hyderabad', 17.39, 78.49], ['Visakhapatnam', 17.69, 83.22], ['Vijayawada', 16.51, 80.65], ['Goa', 15.49, 73.83],
  ['Belagavi', 15.85, 74.5], ['Hubballi', 15.36, 75.12], ['Bengaluru', 12.97, 77.59], ['Mangaluru', 12.91, 74.86], ['Chennai', 13.08, 80.27],
  ['Puducherry', 11.94, 79.81], ['Salem', 11.66, 78.15], ['Coimbatore', 11.02, 76.96], ['Kozhikode', 11.26, 75.78], ['Tiruchirappalli', 10.79, 78.7],
  ['Madurai', 9.93, 78.12], ['Kochi', 9.93, 76.27], ['Thiruvananthapuram', 8.52, 76.94], ['Faridabad', 28.41, 77.32], ['Gurugram', 28.46, 77.03],
  ['Meerut', 28.98, 77.71], ['Bareilly', 28.37, 79.43], ['Gorakhpur', 26.76, 83.37], ['Prayagraj', 25.44, 81.85], ['Kota', 25.18, 75.83],
  ['Ajmer', 26.45, 74.64], ['Jalandhar', 31.33, 75.58], ['Panipat', 29.39, 76.97], ['Hisar', 29.15, 75.72], ['Solapur', 17.66, 75.91],
  ['Kolhapur', 16.7, 74.24], ['Nellore', 14.44, 79.99], ['Kurnool', 15.83, 78.04], ['Warangal', 17.97, 79.6], ['Cuttack', 20.46, 85.88],
  ['Rourkela', 22.26, 84.85], ['Dhanbad', 23.8, 86.43], ['Bhilai', 21.21, 81.38], ['Jhansi', 25.45, 78.57], ['Sagar', 23.84, 78.74],
  ['Akola', 20.7, 77.0], ['Bhavnagar', 21.76, 72.15], ['Jamnagar', 22.47, 70.06], ['Haridwar', 29.95, 78.16], ['Silchar', 24.83, 92.78],
  ['Dibrugarh', 27.47, 94.91], ['Port Blair', 11.62, 92.73],
];
const HUBS = ['Ludhiana', 'Ahmedabad', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Chennai', 'Kolkata', 'Guwahati'];
const HOME = ['New Delhi', 28.61, 77.21];
(function buildMap() {
  const svg = $('[data-map-svg]'); if (!svg) return;
  svg.setAttribute('viewBox', '0 0 600 660');
  const NS = 'http://www.w3.org/2000/svg';
  const proj = (lat, lon) => [28 + (lon - 68) * 0.92 * 20, 24 + (37 - lat) * 20];
  const el = (tag, attrs) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
  const defs = el('defs', {});
  defs.innerHTML = '<linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd29a"/><stop offset="1" stop-color="#ff6a1a"/></linearGradient>';
  const gDots = el('g', {}), gArcs = el('g', {}), gLabels = el('g', {}), gRun = el('g', {});
  const [hx, hy] = proj(HOME[1], HOME[2]);
  let k = 0;
  CITIES.forEach(([name, lat, lon]) => {
    const [x, y] = proj(lat, lon); const hub = HUBS.includes(name);
    gDots.appendChild(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: hub ? 3.6 : 2.1, class: hub ? 'map-hub' : 'map-dot' }));
    if (!hub) return;
    const left = ['Ahmedabad', 'Mumbai', 'Bengaluru'].includes(name);
    const lbl = el('text', { x: (left ? x - 8 : x + 8).toFixed(1), y: (y + 4).toFixed(1), class: 'map-label', 'text-anchor': left ? 'end' : 'start' });
    lbl.textContent = name; gLabels.appendChild(lbl);
    const dx = x - hx, dy = y - hy, len = Math.hypot(dx, dy), bend = Math.min(80, len * 0.22);
    const cx = (hx + x) / 2 - (dy / len) * bend, cy = (hy + y) / 2 + (dx / len) * bend;
    const d = `M${hx.toFixed(1)} ${hy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    gArcs.appendChild(el('path', { d, class: 'map-arc' }));
    if (!reduced) {
      const run = el('circle', { r: 2.2, class: 'map-run' });
      const am = el('animateMotion', { dur: `${(2.6 + len / 180).toFixed(1)}s`, repeatCount: 'indefinite', path: d, begin: `${(2 + k * 0.35).toFixed(2)}s` });
      run.appendChild(am); gRun.appendChild(run);
    }
    k++;
  });
  const home = el('g', {});
  home.appendChild(el('circle', { cx: hx, cy: hy, r: 6, class: 'map-pulse', 'stroke-width': 1.5 }));
  home.appendChild(el('circle', { cx: hx, cy: hy, r: 6, class: 'map-home' }));
  const hl = el('text', { x: hx + 12, y: hy - 8, class: 'map-label map-label--home' }); hl.textContent = 'New Delhi'; home.appendChild(hl);
  svg.append(defs, gDots, gArcs, gRun, gLabels, home);
  $$('.map-arc', svg).forEach((p, i) => { p.style.setProperty('--len', p.getTotalLength().toFixed(1)); p.style.setProperty('--d', `${0.2 + i * 0.12}s`); });
  const fig = $('[data-supply-map]');
  const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { fig.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.25 });
  io.observe(fig);
})();

/* =========================================================
   QUOTATION FORM: three steps, a live enquiry slip, a draft kept on this device (requirement only,
   never name or phone), a reference number for every enquiry, and WhatsApp / email fallbacks.
   Without JavaScript the same form shows all three steps at once and posts normally.
   ========================================================= */
const form = $('[data-quote-form]');
const statusBox = $('[data-form-status]');
const submitBtn = $('[data-submit]');
const fileInput = $('#f-file');
const MAX_FILE = 7 * 1024 * 1024; // Netlify caps the whole request at 8 MB
const ALLOWED_EXT = ['pdf', 'png', 'jpg', 'jpeg', 'webp', 'dwg', 'dxf', 'xls', 'xlsx', 'doc', 'docx', 'csv'];
const DRAFT_KEY = 'srs-quote-draft-v1';
const DRAFT_FIELDS = ['grade', 'size', 'quantity', 'quantity_unit', 'delivery_location', 'message', 'product', 'form_type', 'cutting', 'mtc', 'delivery_mode', 'needed_by'];
const host = location.hostname;
const FORM_MODE = ['localhost', '127.0.0.1', '[::1]', ''].includes(host) || host.endsWith('.localhost') || location.protocol === 'file:' ? 'local'
  : STATIC_HOSTS.some((h) => host === h || host.endsWith(`.${h}`)) ? 'fallback' : 'netlify';
const SIZE_HINT = { Round: 'e.g. Ø 60 mm × 3000 mm', Square: 'e.g. 50 × 50 mm × 3000 mm', Flat: 'e.g. 25 × 100 mm × 3000 mm', Plate: 'e.g. 20 mm thick × 1250 × 2500 mm', Block: 'e.g. 100 × 300 × 400 mm', Other: 'Thickness or diameter × width × length' };

// Put a translated element back to the current language after we have written into it
function refreshT(el) { el.__shown = undefined; el.innerHTML = ''; applyLang(); }
const val = (name) => {
  const el = form.elements[name];
  if (!el) return '';
  if (el instanceof RadioNodeList) return el.value || '';
  return (el.value || '').trim();
};
const checkedRadio = (name) => form.querySelector(`input[name="${name}"]:checked`);
const radioText = (name) => checkedRadio(name)?.closest('label')?.querySelector('b, span')?.textContent.trim() || '';

/* ---- reference number: SRS-YYMMDD-XXXX, made in the browser so it can be quoted on the phone ---- */
function newRef() {
  const d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', year: '2-digit', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const g = (t) => d.find((p) => p.type === t).value;
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const r = new Uint8Array(4); crypto.getRandomValues(r);
  return `SRS-${g('year')}${g('month')}${g('day')}-${[...r].map((x) => abc[x % abc.length]).join('')}`;
}
let ref = newRef();
const refField = $('[data-ref-field]');
function showRef() { refField.value = ref; $$('[data-slip-ref]').forEach((el) => { el.textContent = ref; }); }
showRef();

/* ---- validation helpers ---- */
function normalisePhone(v) {
  const d = v.replace(/\D/g, '');
  if (d.length === 10) return d;
  if (d.length === 12 && d.startsWith('91')) return d.slice(2);
  if (d.length === 11 && d.startsWith('0')) return d.slice(1);
  return null;
}
function validGSTIN(v) {
  const s = v.toUpperCase();
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(s)) return false;
  const c = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'; let sum = 0;
  for (let i = 0; i < 14; i++) { const p = c.indexOf(s[i]) * (i % 2 ? 2 : 1); sum += Math.floor(p / 36) + (p % 36); }
  return c[(36 - (sum % 36)) % 36] === s[14];
}
function setError(input, msg) {
  const field = input.closest('.field'); const err = field.querySelector('.field__error');
  field.classList.toggle('has-error', !!msg);
  if (input.matches('[role="radiogroup"]')) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  else input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) err.textContent = msg || '';
}
const productGroup = $('[data-product-choice]');
const waSame = $('[data-wa-same]');
function validateStep(n) {
  const errors = [];
  const check = (input, msg) => { setError(input, msg); if (msg) errors.push(input); };
  if (n === 1) check(productGroup, !checkedRadio('product') && !catalog.count ? t('e.product', 'Choose a product, or “Other / not sure”.') : '');
  if (n === 2) {
    const f = fileInput.files[0]; let fm = '';
    if (f) {
      const ext = f.name.split('.').pop().toLowerCase();
      if (!ALLOWED_EXT.includes(ext)) fm = t('e.fileType', 'Please upload a PDF, image, DWG/DXF, Excel or Word file.');
      else if (f.size > MAX_FILE) fm = t('e.fileBig', 'This file is {mb} MB. The limit is 7 MB. Send larger drawings on WhatsApp or by email.', { mb: (f.size / 1048576).toFixed(1) });
    }
    check(fileInput, fm);
  }
  if (n === 3) {
    const name = $('#f-name'), phone = $('#f-phone'), wa = $('#f-wa'), email = $('#f-email'), gst = $('#f-gst');
    check(name, name.value.trim().length < 2 ? t('e.name', 'Please enter your name.') : '');
    check(phone, !phone.value.trim() ? t('e.phone', 'Please enter a phone number so we can reply.') : !normalisePhone(phone.value) ? t('e.phoneBad', 'Enter a 10-digit Indian mobile or landline number.') : '');
    check(wa, !waSame.checked && wa.value.trim() && !normalisePhone(wa.value) ? t('e.wa', 'Enter a valid 10-digit WhatsApp number, or leave blank.') : '');
    check(email, email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? t('e.email', 'That email address looks incomplete.') : '');
    check(gst, gst.value.trim() && !validGSTIN(gst.value.trim()) ? t('e.gst', 'A GSTIN has 15 characters, like 07ABCDE1234F1Z5. Please check it, or leave it blank.') : '');
  }
  return errors;
}
const focusTarget = (el) => (el.matches('[role="radiogroup"]') ? el.querySelector('input') : el);

/* ---- steps ---- */
const stepSets = $$('[data-qstep]', form);
const stepTabs = $$('[data-qstep-tab]', form);
let step = 1;
const attempted = new Set();
form.classList.add('is-stepped');
function goStep(n, { focus = true } = {}) {
  step = n;
  stepSets.forEach((fs) => { fs.hidden = Number(fs.dataset.qstep) !== n; });
  stepTabs.forEach((li) => {
    const k = Number(li.dataset.qstepTab);
    if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    li.classList.toggle('is-done', k < n);
  });
  $('[data-qbar]').style.transform = `scaleX(${(n - 1) / 2})`;
  renderSlip();
  if (focus) {
    const top = form.getBoundingClientRect().top;
    if (top < 70 || top > innerHeight * 0.6) { if (lenis) lenis.scrollTo(form, { offset: -96, duration: 0.9 }); else form.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
    const first = stepSets[n - 1].querySelector('.qstep__legend');
    first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true });
  }
  ST?.refresh();
}
goStep(1, { focus: false });
form.addEventListener('click', (e) => {
  if (e.target.closest('[data-qnext]')) {
    attempted.add(step);
    const errs = validateStep(step);
    if (errs.length) { focusTarget(errs[0]).focus(); return; }
    goStep(step + 1);
  } else if (e.target.closest('[data-qback]')) goStep(step - 1);
});
stepTabs.forEach((li) => li.addEventListener('click', () => { const k = Number(li.dataset.qstepTab); if (k < step) goStep(k); }));

/* ---- smart helpers ---- */
const sizeInput = $('[data-size]');
let autoForm = null; // the section chip we chose for the visitor (so we don't override their own pick)
function syncSizeHint() { const ft = checkedRadio('form_type')?.value; sizeInput.placeholder = SIZE_HINT[ft] || 'e.g. Ø 60 mm × 3000 mm'; }
form.addEventListener('change', (e) => {
  if (e.target.name === 'product') {
    const hint = e.target.dataset.formHint; const cur = checkedRadio('form_type');
    if (hint && (!cur || cur === autoForm)) { autoForm = form.querySelector(`input[name="form_type"][value="${hint}"]`); autoForm.checked = true; }
  }
  if (e.target.name === 'form_type' && e.target !== autoForm) autoForm = null;
  if (e.target.name === 'form_type' || e.target.name === 'product') syncSizeHint();
});
$$('[data-grade-pick]').forEach((b) => b.addEventListener('click', () => { const g = $('#f-grade'); g.value = b.dataset.gradePick; g.dispatchEvent(new Event('input', { bubbles: true })); }));
$('[data-gst]').addEventListener('input', (e) => { const p = e.target.selectionStart; e.target.value = e.target.value.toUpperCase().replace(/\s/g, ''); e.target.setSelectionRange(p, p); });
waSame.addEventListener('change', () => { $('[data-wa-field]').hidden = waSame.checked; if (!waSame.checked) $('#f-wa').focus(); });

const fileWrap = fileInput.closest('.file'); const fileName = $('[data-file-name]');
function syncFileName() {
  const f = fileInput.files[0]; fileWrap.classList.toggle('has-file', !!f);
  if (f) fileName.textContent = `${f.name} · ${(f.size / 1048576).toFixed(1)} MB`;
  else refreshT(fileName);
}
fileInput.addEventListener('change', syncFileName);
['dragenter', 'dragover'].forEach((ty) => fileWrap.addEventListener(ty, () => fileWrap.classList.add('is-drag')));
['dragleave', 'drop'].forEach((ty) => fileWrap.addEventListener(ty, () => fileWrap.classList.remove('is-drag')));

/* ---- add another item: the current material goes into the enquiry list and the fields clear ---- */
$('[data-add-item]').addEventListener('click', () => {
  const p = checkedRadio('product');
  if (!p) { attempted.add(1); setError(productGroup, t('s.needProduct', 'Choose a product first.')); focusTarget(productGroup).focus(); return; }
  const ft = checkedRadio('form_type')?.value;
  const qty = val('quantity');
  const product = ft && !p.value.toLowerCase().includes(ft.toLowerCase()) ? `${p.value} (${ft})` : p.value;
  catalog.addItem({ product, grade: val('grade'), size: val('size'), qty: qty ? `${qty} ${val('quantity_unit')}` : '' }, product);
  [...form.querySelectorAll('input[name="product"], input[name="form_type"]')].forEach((r) => { r.checked = false; });
  ['grade', 'size', 'quantity'].forEach((n) => { form.elements[n].value = ''; });
  autoForm = null; syncSizeHint(); setError(productGroup, ''); saveDraft(); renderSlip();
  focusTarget(productGroup).focus({ preventScroll: true });
});

/* ---- live slip ---- */
function slipRows() {
  const qty = val('quantity');
  const phone = normalisePhone(val('phone'));
  const rows = [
    [t('r.material', 'Material'), checkedRadio('product')?.value || ''],
    [t('r.grade', 'Grade'), val('grade')],
    [t('r.section', 'Section'), radioText('form_type')],
    [t('r.size', 'Size'), val('size')],
    [t('r.qty', 'Quantity'), qty ? `${qty} ${val('quantity_unit')}` : ''],
    [t('r.cut', 'Cutting'), radioText('cutting')],
    [t('r.mtc', 'Mill certificate'), radioText('mtc')],
    [t('r.list', 'From your list'), catalog.count ? catalog.listLines() : ''],
    [t('r.mode', 'Delivery'), radioText('delivery_mode')],
    [t('r.where', 'Where'), val('delivery_location')],
    [t('r.when', 'Needed'), radioText('needed_by')],
    [t('r.file', 'Drawing'), fileInput.files[0]?.name || ''],
    [t('r.from', 'From'), [val('name'), val('company')].filter(Boolean).join(', ')],
    [t('r.reply', 'Reply'), phone ? [radioText('reply_via'), `+91 ${phone.replace(/(\d{5})(\d{5})/, '$1 $2')}`].filter(Boolean).join(' · ') : ''],
  ];
  return rows.filter((r) => (Array.isArray(r[1]) ? r[1].length : r[1]));
}
function renderSlip() {
  const rows = slipRows();
  $$('[data-slip-rows]').forEach((dl) => {
    dl.replaceChildren(...rows.map(([k, v]) => {
      const d = document.createElement('div'); const dt = document.createElement('dt'); const dd = document.createElement('dd');
      dt.textContent = k;
      if (Array.isArray(v)) { const ol = document.createElement('ol'); v.forEach((l) => { const li = document.createElement('li'); li.textContent = l.replace(/^\d+\.\s*/, ''); ol.append(li); }); dd.append(ol); } else dd.textContent = v;
      d.append(dt, dd); return d;
    }));
  });
  $$('[data-slip]').forEach((s) => s.classList.toggle('has-rows', rows.length > 0));
  $$('[data-slip-empty]').forEach((p) => { p.hidden = rows.length > 0; });
}

/* ---- draft (requirement only; never name, phone, email or GSTIN) ---- */
const draftNote = $('[data-draft-note]');
let draftTimer = 0;
function saveDraft() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    const d = {}; DRAFT_FIELDS.forEach((n) => { const v = val(n); if (v) d[n] = v; });
    const any = Object.keys(d).some((k) => k !== 'quantity_unit');
    try { if (any) localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); else localStorage.removeItem(DRAFT_KEY); draftNote.hidden = !any; } catch { /* storage blocked */ }
  }, 400);
}
(function restoreDraft() {
  let d = null; try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch { d = null; }
  if (!d || typeof d !== 'object') return;
  DRAFT_FIELDS.forEach((n) => {
    if (typeof d[n] !== 'string') return;
    const el = form.elements[n]; if (!el) return;
    if (el instanceof RadioNodeList) { const r = [...el].find((x) => x.value === d[n]); if (r) r.checked = true; } else el.value = d[n].slice(0, 2000);
  });
  syncSizeHint(); draftNote.hidden = false;
}());
function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch { /* storage blocked */ } draftNote.hidden = true; }

form.addEventListener('input', () => { saveDraft(); renderSlip(); if (attempted.has(step)) validateStep(step); });
form.addEventListener('change', () => { saveDraft(); renderSlip(); if (attempted.has(step)) validateStep(step); });
document.addEventListener('srs:list', renderSlip);
renderSlip();

/* ---- messages for WhatsApp / email ---- */
function enquiryLines() {
  // English labels for the business, whatever language the visitor uses
  const qty = val('quantity');
  const en = [
    ['Reference', ref], ['Name', val('name')], ['Company', val('company')], ['Phone', val('phone')], ['GSTIN', val('buyer_gstin')],
    ['Product', checkedRadio('product')?.value || ''], ['Grade / spec', val('grade')], ['Section', checkedRadio('form_type')?.value || ''],
    ['Size', val('size')], ['Quantity', qty ? `${qty} ${val('quantity_unit')}` : ''], ['Cutting', checkedRadio('cutting')?.value || ''], ['Mill certificate', checkedRadio('mtc')?.value || ''],
    ['Delivery', checkedRadio('delivery_mode')?.value || ''], ['Delivery location', val('delivery_location')], ['Needed', checkedRadio('needed_by')?.value || ''],
    ['Message', val('message')],
  ].filter((l) => l[1]).map((l) => `${l[0]}: ${l[1]}`);
  if (catalog.count) en.push('', 'Items:', ...catalog.listLines());
  if (fileInput.files[0]) en.push('', 'I will share my drawing / specification in this chat.');
  return en;
}
const composeWhatsApp = () => waLink(['Hello Shree Radhe Steel, I would like a quotation.', '', ...enquiryLines()].join('\n'));
const composeEmail = () => `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Steel enquiry ${ref}`)}&body=${encodeURIComponent(['Hello Shree Radhe Steel,', '', 'I would like a quotation.', '', ...enquiryLines()].join('\n'))}`;
$('[data-wa-from-form]').addEventListener('click', (e) => { e.preventDefault(); window.open(composeWhatsApp(), '_blank', 'noopener'); });

/* ---- status box ---- */
function showStatus(type, title, body, actions = []) {
  statusBox.hidden = false; statusBox.dataset.type = type; statusBox.replaceChildren();
  const h = document.createElement('h3'); h.textContent = title;
  const p = document.createElement('p'); p.textContent = body;
  statusBox.append(h, p);
  if (actions.length) {
    const wrap = document.createElement('div'); wrap.className = 'status__actions';
    actions.forEach(({ cls, href, text, blank, onClick }) => {
      const a = document.createElement(href ? 'a' : 'button'); a.className = `btn ${cls} btn--sm`; a.textContent = text;
      if (href) { a.href = href; if (blank) { a.target = '_blank'; a.rel = 'noopener'; } } else { a.type = 'button'; a.addEventListener('click', onClick); }
      wrap.append(a);
    });
    statusBox.append(wrap);
  }
  statusBox.focus({ preventScroll: true });
  if (lenis) lenis.scrollTo(statusBox, { offset: -innerHeight / 3 }); else statusBox.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
}
const fallbackActions = () => [
  { cls: 'btn--wa', href: composeWhatsApp(), text: t('s.sendWa', 'Send on WhatsApp'), blank: true },
  { cls: 'btn--line', href: composeEmail(), text: t('s.sendMail', 'Send by email') },
  { cls: 'btn--line', href: `tel:${BUSINESS.phoneTel}`, text: `${t('s.callUs', 'Call')} ${BUSINESS.phoneDisplay}` },
];
function setBusy(b) {
  submitBtn.setAttribute('aria-busy', String(b)); submitBtn.disabled = b;
  const l = $('[data-submit-label]'); if (b) l.textContent = t('s.sending', 'Sending…'); else refreshT(l);
}

function startOver() {
  form.reset(); syncFileName(); attempted.clear(); clearDraft(); autoForm = null;
  ref = newRef(); showRef();
  $('[data-wa-field]').hidden = true;
  form.classList.remove('is-sent'); $$('[data-slip]').forEach((s) => s.classList.remove('is-stamped'));
  statusBox.hidden = true; goStep(1);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  for (const n of [1, 2, 3]) {
    attempted.add(n);
    const errs = validateStep(n);
    if (errs.length) {
      if (step !== n) goStep(n, { focus: false });
      showStatus('error', t('s.checkTitle', 'Please check the highlighted fields'), errs.length === 1 ? t('s.checkOne', 'One field needs attention before we can send your enquiry.') : t('s.checkMany', '{n} fields need attention before we can send your enquiry.', { n: errs.length }));
      focusTarget(errs[0]).focus(); return;
    }
  }
  if (form.company_website.value) { startOver(); return; }
  const name = val('name').split(' ')[0];
  const phone = normalisePhone(val('phone'));
  if (FORM_MODE !== 'netlify') {
    showStatus('info', FORM_MODE === 'local' ? t('s.localTitle', 'Preview mode: enquiry not sent') : t('s.fbTitle', 'Send your enquiry in one tap'),
      FORM_MODE === 'local' ? t('s.localBody', 'This local copy isn\'t connected to the enquiry inbox. You can still send it on WhatsApp or by email now.')
        : t('s.fbBody', 'This preview site isn\'t connected to the enquiry inbox yet. Your details are ready to send on WhatsApp or by email, with nothing to retype.'), fallbackActions());
    return;
  }
  setBusy(true);
  // Inbox subject: reference, what is wanted and by whom, so enquiries can be scanned at a glance
  const what = [checkedRadio('product')?.value || (catalog.count ? `${catalog.count} item list` : ''), val('grade')].filter(Boolean).join(' · ');
  form.subject.value = `${ref}: ${what || 'Steel enquiry'} from ${val('name')}`.slice(0, 140);
  $('[data-lang-field]').value = getLang() === 'hg' ? 'Hinglish' : 'English';
  if (waSame.checked) $('#f-wa').value = 'Same as phone';
  const data = new FormData(form);
  if (!fileInput.files[0]) data.delete('attachment'); // never send an empty file part
  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 40000); // uploads may take up to 30 s
  try {
    const res = await fetch('/', { method: 'POST', body: data, signal: ctrl.signal, headers: { Accept: 'text/html' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const sentRef = ref; const waAgain = waLink(`Hello Shree Radhe Steel, I have sent enquiry ${sentRef} from your website.`);
    clearDraft(); form.classList.add('is-sent');
    $$('[data-slip]').forEach((s) => s.classList.add('is-stamped')); $$('[data-slip-stampref]').forEach((el) => { el.textContent = sentRef; });
    showStatus('success', t('s.okTitle', 'Enquiry received. Thank you, {name}.', { name }),
      t('s.okBody', 'Your reference is {ref}. We\'ll reply on {phone} during business hours (Mon–Sat, 9 AM–9 PM). If it\'s urgent, call {call}.', { ref: sentRef, phone: phone.replace(/(\d{5})(\d{5})/, '$1 $2'), call: BUSINESS.phoneDisplay }),
      [{ cls: 'btn--wa', href: waAgain, text: t('s.okWa', 'Also send on WhatsApp'), blank: true }, { cls: 'btn--line', text: t('s.another', 'New enquiry'), onClick: startOver }]);
  } catch {
    if (waSame.checked) $('#f-wa').value = '';
    showStatus('error', t('s.failTitle', 'Your enquiry couldn\'t be sent'), t('s.failBody', 'This may be a connection problem. Your details are still in the form, so you can try again, or send the same requirement on WhatsApp in one tap.'), fallbackActions());
  } finally { clearTimeout(timer); setBusy(false); }
});
document.addEventListener('srs:lang', () => { renderSlip(); attempted.forEach((n) => { if (n === step) validateStep(n); }); if (fileInput.files[0]) syncFileName(); });

$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
