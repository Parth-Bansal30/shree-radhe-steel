/* Shree Radhe Steel Industries — steel weight calculator.
   Theoretical weight = volume × density. Everything runs on the visitor's device; nothing is sent.
   Densities are standard reference figures (g/cm³) and sit in the <select> in index.html. */
import { t } from './i18n.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// a, b: cross-section (mm or inch). Length has its own unit. `option` is the matching choice in the quotation form.
const SHAPES = {
  Round: { product: 'Round bars', option: 'Round bars', a: ['w.dia', 'Diameter'], area: (a) => (Math.PI / 4) * a * a, d: ['50'] },
  Square: { product: 'Square bars', option: 'Square bars', a: ['w.side', 'Side'], area: (a) => a * a, d: ['50'] },
  Flat: { product: 'Flats', option: 'Flats', a: ['w.width', 'Width'], b: ['w.thick', 'Thickness'], area: (a, b) => a * b, d: ['100', '25'] },
  Plate: { product: 'Steel plates', option: 'Steel plates', a: ['w.width', 'Width'], b: ['w.thick', 'Thickness'], area: (a, b) => a * b, d: ['1250', '20'] },
  Block: { product: 'Blocks', option: 'Square & steel blocks', a: ['w.width', 'Width'], b: ['w.height', 'Height'], area: (a, b) => a * b, d: ['300', '200'] },
};
const LEN_DEFAULT = { Round: '3000', Square: '3000', Flat: '3000', Plate: '2500', Block: '400' };
const SEC_MM = { mm: 1, inch: 25.4 };
const LEN_MM = { mm: 1, m: 1000, ft: 304.8 };

const trim = (n, d) => n.toLocaleString('en-IN', { maximumFractionDigits: d });
const kg = (n) => n.toLocaleString('en-IN', { minimumFractionDigits: n < 1000 ? 2 : 1, maximumFractionDigits: n < 1000 ? 2 : 1 });
const num = (v) => { const n = Number(String(v).replace(/,/g, '').trim()); return Number.isFinite(n) && n > 0 ? n : 0; };

export function initWeight({ waLink, addItem, reduced }) {
  const root = $('[data-weight]'); if (!root) return;
  const f = { a: $('#w-a'), b: $('#w-b'), l: $('#w-l'), n: $('#w-n'), su: $('#w-su'), lu: $('#w-lu'), mat: $('#w-mat') };
  const out = { total: $('[data-w-total]'), each: $('[data-w-each]'), tonne: $('[data-w-tonne]'), sum: $('[data-w-sum]'), live: $('[data-w-live]') };
  const svg = $('[data-w-svg]');
  const acts = $$('[data-w-add], [data-w-wa]');
  let shape = 'Round', cur = null, shown = 0, raf = 0, liveTimer = 0;

  const unitName = () => (f.su.value === 'inch' ? 'inch' : 'mm');

  function read() {
    const s = SHAPES[shape];
    const a = num(f.a.value), b = s.b ? num(f.b.value) : 1, l = num(f.l.value), n = Math.floor(num(f.n.value));
    if (!a || !b || !l || !n) return null;
    const am = a * SEC_MM[f.su.value], bm = s.b ? b * SEC_MM[f.su.value] : am, lm = l * LEN_MM[f.lu.value];
    const density = Number(f.mat.value);
    const each = (s.area(am, bm) * lm * density) / 1e6; // mm³ × g/cm³ → kg
    const u = unitName(), lu = f.lu.value;
    const sec = shape === 'Round' ? `Ø ${trim(a, 3)}` : shape === 'Square' ? `${trim(a, 3)} × ${trim(a, 3)}` : shape === 'Plate' ? `${trim(b, 3)} × ${trim(a, 3)}` : `${trim(a, 3)} × ${trim(b, 3)}`; // plates are called thickness first
    const size = u === lu ? `${sec} × ${trim(l, 3)} ${u}` : `${sec} ${u} × ${trim(l, 3)} ${lu}`;
    return { s, a, b, l, n, am, bm, lm, density, each, total: each * n, size };
  }

  function paint(v) { out.total.textContent = kg(v); }
  function roll(to) {
    cancelAnimationFrame(raf);
    if (reduced) { shown = to; paint(to); return; }
    const from = shown, t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / 420), e = 1 - Math.pow(1 - k, 4);
      shown = from + (to - from) * e; paint(shown);
      if (k < 1) raf = requestAnimationFrame(tick); else { shown = to; paint(to); }
    };
    raf = requestAnimationFrame(tick);
  }

  function update() {
    cur = read();
    root.classList.toggle('is-empty', !cur);
    acts.forEach((b) => { if (b.tagName === 'BUTTON') b.disabled = !cur; else b.setAttribute('aria-disabled', String(!cur)); });
    if (!cur) {
      cancelAnimationFrame(raf); shown = 0; out.total.textContent = '––.––'; out.each.textContent = '–'; out.tonne.textContent = '–';
      out.sum.textContent = t('w.fill', 'Fill in every size to see the weight.');
      return;
    }
    roll(cur.total);
    out.each.textContent = `${kg(cur.each)} kg`;
    out.tonne.textContent = `${trim(cur.total / 1000, 3)} t`;
    out.sum.textContent = `${cur.size} · ${cur.n} ${cur.n === 1 ? t('w.pc', 'piece') : t('w.pcs', 'pieces')} · ${cur.density.toFixed(2)} g/cm³`;
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => { out.live.textContent = `${kg(cur?.total || 0)} kg`; }, 700);
    draw(cur);
  }

  /* ---- the drawing: the section you typed, in proportion, with its dimensions ---- */
  const LX = [0.86, -0.4], WX = [0.74, 0.38]; // screen directions of length and width; height is straight up
  function draw(c) {
    const big = Math.max(c.am, c.bm);
    const W = c.am / big, H = Math.max(0.035, c.bm / big);
    const L = Math.min(shape === 'Plate' ? 1.9 : 4.2, Math.max(0.3, c.lm / big)); // very long bars are shortened to fit
    const P = (l, w, h) => [l * LX[0] + w * WX[0], l * LX[1] + w * WX[1] - h];
    let polys, marks;
    if (shape === 'Round') {
      const ring = (l) => Array.from({ length: 56 }, (_, i) => { const q = (i / 56) * Math.PI * 2; return P(l, 0.5 + Math.cos(q) * 0.5, 0.5 + Math.sin(q) * 0.5); });
      const r0 = ring(0), r1 = ring(L);
      polys = [['body', hull([...r0, ...r1])], ['cap', r0]];
      marks = { len: [P(0, 1, 0), P(L, 1, 0)], a: [P(0, 0.5, 0), P(0, 0.5, 1)], dia: true };
    } else {
      polys = [
        ['top', [P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H)]],
        ['side', [P(0, W, 0), P(L, W, 0), P(L, W, H), P(0, W, H)]],
        ['cap', [P(0, 0, 0), P(0, W, 0), P(0, W, H), P(0, 0, H)]],
      ];
      marks = { len: [P(0, W, 0), P(L, W, 0)], a: [P(0, 0, 0), P(0, W, 0)], b: shape === 'Square' ? null : [P(0, 0, 0), P(0, 0, H)] };
    }
    const all = polys.flatMap((p) => p[1]);
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(330 / (x1 - x0), 170 / (y1 - y0), 150);
    const ox = 250 - ((x0 + x1) / 2) * k, oy = 136 - ((y0 + y1) / 2) * k;
    const T = ([x, y]) => [x * k + ox, y * k + oy];
    const pts = (a) => a.map((p) => T(p).map((v) => v.toFixed(1)).join(',')).join(' ');
    const u = unitName();
    let m = '';
    const dim = ([p, q], off, label, anchor, cls = '') => {
      const A = T(p), B = T(q), a = [A[0] + off[0], A[1] + off[1]], b = [B[0] + off[0], B[1] + off[1]];
      const mx = (a[0] + b[0]) / 2 + off[0] * 0.55, my = (a[1] + b[1]) / 2 + off[1] * 0.55 + 4;
      m += `<path class="wd ${cls}" d="M${A} L${a} M${B} L${b} M${a} L${b}"/><circle class="wdot" cx="${a[0]}" cy="${a[1]}" r="2.2"/><circle class="wdot" cx="${b[0]}" cy="${b[1]}" r="2.2"/><text class="wt" x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="${anchor}">${label}</text>`;
    };
    dim(marks.len, [13, 22], `${trim(c.l, 3)} ${f.lu.value}`, 'start');
    if (marks.dia) dim([P(0, 0, 0), P(0, 0, 1)], [-18, 0], `Ø ${trim(c.a, 3)} ${u}`, 'end');
    else {
      dim(marks.a, [-13, 20], `${trim(c.a, 3)} ${u}`, 'end');
      if (marks.b) dim(marks.b, [-18, 0], `${trim(c.b, 3)} ${u}`, 'end');
    }
    svg.innerHTML = `<ellipse class="wshadow" cx="250" cy="${(oy + y1 * k + 12).toFixed(1)}" rx="${(((x1 - x0) * k) / 2 + 12).toFixed(1)}" ry="13"/>${polys.map(([n, p]) => `<polygon class="w-${n}" points="${pts(p)}"/>`).join('')}${m}`;
  }
  // convex outline of the two bar ends (monotone chain)
  function hull(p) {
    const s = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = (arr) => { const h = []; arr.forEach((q) => { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); }); h.pop(); return h; };
    return [...half(s), ...half(s.reverse())];
  }

  function labels() {
    const s = SHAPES[shape];
    $('[data-w-la]').textContent = t(...s.a);
    if (s.b) $('[data-w-lb]').textContent = t(...s.b);
    $('[data-w-fb]').hidden = !s.b;
  }
  function setShape(next) {
    shape = next; const s = SHAPES[shape];
    // start each section from a sensible example in millimetres
    f.su.value = 'mm'; f.lu.value = 'mm'; [f.a.value, f.b.value] = [s.d[0], s.d[1] || '']; f.l.value = LEN_DEFAULT[shape];
    labels(); update();
  }
  $$('input[name="w_shape"]', root).forEach((r) => r.addEventListener('change', () => { if (r.checked) setShape(r.value); }));

  // changing a unit converts the number already typed, so the bar stays the same size
  const convert = (inputs, table, prev, next) => inputs.forEach((i) => { const v = num(i.value); if (v) i.value = String(Number(((v * table[prev]) / table[next]).toFixed(next === 'mm' ? 1 : 3))); });
  [[f.su, SEC_MM, [f.a, f.b]], [f.lu, LEN_MM, [f.l]]].forEach(([sel, table, inputs]) => {
    let prev = sel.value;
    sel.addEventListener('focus', () => { prev = sel.value; });
    sel.addEventListener('change', () => { convert(inputs, table, prev, sel.value); prev = sel.value; update(); });
  });
  [f.a, f.b, f.l, f.n].forEach((i) => i.addEventListener('input', update));
  f.mat.addEventListener('change', update);
  $$('[data-w-step]', root).forEach((b) => b.addEventListener('click', () => { f.n.value = String(Math.max(1, Math.floor(num(f.n.value)) + Number(b.dataset.wStep))); update(); }));

  const grade = () => f.mat.selectedOptions[0].dataset.grade || '';
  $('[data-w-add]').addEventListener('click', () => {
    if (!cur) return;
    addItem({ product: cur.s.product, option: cur.s.option, grade: grade(), size: cur.size, qty: `${cur.n} ${cur.n === 1 ? 'piece' : 'pieces'} (approx. ${kg(cur.total)} kg)` }, `${cur.s.product}, ${cur.size}`);
  });
  $('[data-w-wa]').addEventListener('click', (e) => {
    if (!cur) { e.preventDefault(); return; }
    e.currentTarget.href = waLink([`Hello Shree Radhe Steel, please share price and availability for:`, '', `Product: ${cur.s.product}`, `Grade: ${grade()}`, `Size: ${cur.size}`, `Quantity: ${cur.n} ${cur.n === 1 ? 'piece' : 'pieces'} (approx. ${kg(cur.total)} kg, theoretical)`, 'Delivery location: '].join('\n'));
  });
  document.addEventListener('srs:lang', () => { labels(); update(); });

  const checked = $('input[name="w_shape"]:checked', root);
  setShape(checked ? checked.value : 'Round');
}
