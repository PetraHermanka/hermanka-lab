'use strict';

/* Kolik stojí tahle porada? Celé to běží v prohlížeči, nic se neodesílá. */

const $ = (s) => document.querySelector(s);
const money2 = new Intl.NumberFormat('cs-CZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 0 });
const kc = (n) => money0.format(Math.round(n)) + ' Kč';

// České tvary: 1 káva, 2 kávy, 5 káv
function plural(n, [one, few, many]) {
  if (n === 1) return one;
  if (n >= 2 && n <= 4) return few;
  return many;
}
function clock(sec) {
  const s = Math.floor(sec), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
function duration(sec) {
  const min = Math.max(1, Math.round(sec / 60));
  if (min < 60) return `${min} ${plural(min, ['minutu', 'minuty', 'minut'])}`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} h ${m} min` : `${h} ${plural(h, ['hodinu', 'hodiny', 'hodin'])}`;
}

/* ---------- Stav ---------- */
const state = {
  people: 6, rate: 450, speed: 1,
  running: false, paused: false,
  elapsed: 0, cost: 0, pending: 0,
  joined: 0, left: 0, maxPeople: 6,
  startedAt: null, toastIdx: 0, hourShown: false,
  stamped: false,
};

/* ---------- Nastavení ---------- */
const peopleOut = $('#people-out');
const rateIn = $('#rate');
document.querySelectorAll('[data-step]').forEach((b) =>
  b.addEventListener('click', () => {
    state.people = Math.min(200, Math.max(1, state.people + Number(b.dataset.step)));
    peopleOut.textContent = state.people;
  }));
document.querySelectorAll('[data-rate]').forEach((b) =>
  b.addEventListener('click', () => {
    rateIn.value = b.dataset.rate;
    markChip();
  }));
rateIn.addEventListener('input', markChip);
function markChip() {
  document.querySelectorAll('[data-rate]').forEach((b) => b.classList.toggle('is-on', b.dataset.rate === rateIn.value));
}

function show(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('is-active', s.id === id));
  document.body.classList.toggle('running', id === 'run');
}

/* ---------- Porada ---------- */
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { /* nevadí, jen nepůjde držet displej rozsvícený */ }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.running && !state.paused) keepAwake(true);
});

$('#start').addEventListener('click', () => {
  const r = Number(rateIn.value);
  state.rate = Number.isFinite(r) && r > 0 ? Math.min(20000, r) : 450;
  state.speed = $('#demo').checked ? 60 : 1;
  Object.assign(state, {
    running: true, paused: false, elapsed: 0, cost: 0, pending: 0,
    joined: 0, left: 0, maxPeople: state.people, startedAt: new Date(),
    toastIdx: 0, hourShown: false, stamped: false,
  });
  coins.length = 0;
  $('#speed-badge').hidden = state.speed === 1;
  $('#pause').textContent = 'Pauza';
  $('#pause').classList.remove('is-on');
  show('run');
  keepAwake(true);
  toast('Porada začala. Peníze tečou.');
});

$('#join').addEventListener('click', () => {
  state.people++; state.joined++;
  state.maxPeople = Math.max(state.maxPeople, state.people);
  toast(plural(state.joined, ['Někdo přišel pozdě. Vítej.', 'Další opozdilec.', 'Už je to spíš konference.']));
});
$('#leave').addEventListener('click', () => {
  if (state.people <= 1) return;
  state.people--; state.left++;
  toast('Někdo utekl. Šťastlivec.');
});
$('#pause').addEventListener('click', () => {
  state.paused = !state.paused;
  $('#pause').textContent = state.paused ? 'Pokračovat' : 'Pauza';
  $('#pause').classList.toggle('is-on', state.paused);
  if (state.paused) toast('Pauza na kafe. Počítadlo stojí.');
});
$('#stop').addEventListener('click', endMeeting);

window.addEventListener('beforeunload', (e) => { if (state.running) e.preventDefault(); });

/* Hlášky podle utracené částky */
const MILESTONES = [
  [65, 'Právě jste propili jednu kávu.'],
  [300, 'Tohle už by byl oběd pro dva.'],
  [1000, 'První tisícovka. Někdo pořád sdílí špatnou obrazovku.'],
  [2500, 'Kdo vlastně svolal tuhle poradu?'],
  [5000, 'Pět tisíc. Zápis z porady by měl být hodně dobrý.'],
  [10000, 'Deset tisíc. A pořád jste u bodu 2.'],
  [25000, 'Tahle porada by si zasloužila vlastní rozpočtovou kapitolu.'],
  [50000, 'Padesát tisíc. Gratuluju, tohle už je investiční akce.'],
  [100000, 'Sto tisíc. Možná zkusit e-mail?'],
];
let toastTimer;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}

/* ---------- Mince (jednoduchá fyzika) ---------- */
const canvas = $('#coins');
const ctx = canvas.getContext('2d');
const DENOMS = [1, 2, 5, 10, 20, 50];
const DIAM = { 1: 20, 2: 21.5, 5: 23, 10: 24.5, 20: 26, 50: 27.5 }; // skutečné průměry v mm
const METAL = {
  steel: ['#f1f2f4', '#c3c7cd', '#7f848c'],
  copper: ['#f3bd95', '#c47a4b', '#7d4322'],
  brass: ['#f7e6a6', '#d1ac52', '#866720'],
};
const LOOK = { 1: ['steel'], 2: ['steel'], 5: ['steel'], 10: ['copper'], 20: ['brass'], 50: ['brass', 'copper'] };

let W = 0, H = 0, DPR = 1, R0 = 14, maxCoins = 300;
const coins = [];
const sprites = {};

function resize() {
  const oldR0 = R0;
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  R0 = Math.max(10, Math.min(22, W / 34));
  // pila mincí smí zabrat zhruba spodní třetinu obrazovky
  maxCoins = Math.min(700, Math.floor((W * H * 0.34 * 0.82) / (Math.PI * R0 * R0)));
  for (const d of DENOMS) sprites[d] = makeSprite(d, radius(d));
  const k = R0 / oldR0;
  for (const c of coins) { c.r *= k; c.x = Math.min(W - c.r, c.x); c.px = c.x; }
}
const radius = (d) => R0 * DIAM[d] / 24.5;

function makeSprite(d, r) {
  const size = Math.ceil(r * 2 * DPR) + 2;
  const off = document.createElement('canvas');
  off.width = off.height = size;
  const g = off.getContext('2d');
  g.scale(DPR, DPR);
  const c = size / DPR / 2;
  const [outer, inner = outer] = LOOK[d].map((m) => METAL[m]);
  const fill = (rad, [light, base, dark]) => {
    const grad = g.createRadialGradient(c - rad * 0.35, c - rad * 0.4, rad * 0.1, c, c, rad);
    grad.addColorStop(0, light); grad.addColorStop(0.55, base); grad.addColorStop(1, dark);
    g.fillStyle = grad;
    g.beginPath(); g.arc(c, c, rad, 0, Math.PI * 2); g.fill();
  };
  fill(r, outer);
  g.strokeStyle = outer[2]; g.lineWidth = Math.max(1, r * 0.08);
  g.beginPath(); g.arc(c, c, r * 0.9, 0, Math.PI * 2); g.stroke();
  if (inner !== outer) fill(r * 0.68, inner);
  g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1;
  g.beginPath(); g.arc(c, c, r * 0.72, 0, Math.PI * 2); g.stroke();
  g.fillStyle = 'rgba(0,0,0,.55)';
  g.font = `700 ${Math.round(r * 0.78)}px ui-monospace, Consolas, monospace`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(d), c, c + r * 0.04);
  return { img: off, half: size / DPR / 2 };
}

function spawn(d) {
  const r = radius(d);
  const x = r + Math.random() * (W - 2 * r);
  const y = -r - Math.random() * 40;
  coins.push({ x, y, px: x - (Math.random() - 0.5) * 3, py: y - 2, r, d, a: Math.random() * 6.28 });
  if (coins.length > maxCoins) coins.shift();
}

// Jakou minci pustit: tak, aby jich padalo zhruba 3 za vteřinu
function pickDenom() {
  const perSec = (state.people * state.rate * state.speed) / 3600;
  let i = 0;
  while (i < DENOMS.length - 1 && DENOMS[i + 1] <= perSec / 3) i++;
  const roll = Math.random(); // většinou ta největší, občas drobné
  const j = Math.max(0, roll < 0.7 ? i : roll < 0.9 ? i - 1 : i - 2);
  return [DENOMS[j], DENOMS[i]];
}

const GRAV = 2200, STEP = 1 / 120;
let acc = 0;
function physics(dt) {
  acc = Math.min(acc + dt, STEP * 4);
  while (acc >= STEP) { substep(); acc -= STEP; }
}
function substep() {
  const g = GRAV * STEP * STEP;
  for (const c of coins) {
    const vx = (c.x - c.px) * 0.996, vy = (c.y - c.py) * 0.996;
    c.px = c.x; c.py = c.y;
    c.x += vx; c.y += vy + g;
    c.a += vx / c.r;
  }
  const cell = R0 * 2.4;
  for (let it = 0; it < 3; it++) {
    const grid = new Map();
    for (let i = 0; i < coins.length; i++) {
      const c = coins[i];
      const key = Math.floor(c.x / cell) + ',' + Math.floor(c.y / cell);
      let arr = grid.get(key);
      if (!arr) grid.set(key, (arr = []));
      arr.push(i);
    }
    for (let i = 0; i < coins.length; i++) {
      const a = coins[i];
      const gx = Math.floor(a.x / cell), gy = Math.floor(a.y / cell);
      for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
        const arr = grid.get((gx + ox) + ',' + (gy + oy));
        if (!arr) continue;
        for (const j of arr) {
          if (j <= i) continue;
          const b = coins[j];
          const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2), push = (min - d) / d * 0.5;
          a.x -= dx * push; a.y -= dy * push;
          b.x += dx * push; b.y += dy * push;
        }
      }
    }
    for (const c of coins) {
      if (c.y > H - c.r) { c.y = H - c.r; c.px = c.x - (c.x - c.px) * 0.85; }
      if (c.x < c.r) { c.x = c.r; } else if (c.x > W - c.r) { c.x = W - c.r; }
    }
  }
}

function draw() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  for (const c of coins) {
    const s = sprites[c.d];
    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(c.a);
    ctx.drawImage(s.img, -s.half, -s.half, s.half * 2, s.half * 2);
    ctx.restore();
  }
}

/* ---------- Hlavní smyčka ---------- */
const amountEl = $('#amount'), metaEl = $('#meta');
let last = performance.now();
function frame(now) {
  const dt = Math.min(5 * 3600, (now - last) / 1000); // i po návratu ze zamčeného telefonu
  last = now;

  if (state.running && !state.paused) {
    const meet = dt * state.speed;
    const spent = meet * state.people * state.rate / 3600;
    state.elapsed += meet; state.cost += spent; state.pending += spent;

    const [d, dMax] = pickDenom();
    state.pending = Math.min(state.pending, dMax * 30);
    let n = 0;
    while (state.pending >= d && n < 4) { spawn(d); state.pending -= d; n++; }

    amountEl.textContent = money2.format(state.cost) + ' Kč';
    const perMin = state.people * state.rate / 60;
    metaEl.textContent = `${clock(state.elapsed)} · ${state.people} ${plural(state.people, ['člověk', 'lidi', 'lidí'])} · ${kc(perMin)}/min`;

    while (state.toastIdx < MILESTONES.length && state.cost >= MILESTONES[state.toastIdx][0]) {
      toast(MILESTONES[state.toastIdx][1]); state.toastIdx++;
    }
    if (!state.hourShown && state.elapsed >= 3600) { state.hourShown = true; toast('Hodina. Káva už došla.'); }
  }

  physics(Math.min(dt, 0.1));
  draw();
  requestAnimationFrame(frame);
}

/* ---------- Účtenka ---------- */
const THINGS = [ // orientační ceny
  [65, ['káva', 'kávy', 'káv']],
  [250, ['pizza', 'pizzy', 'pizz']],
  [1200, ['nákup na týden', 'nákupy na týden', 'nákupů na týden']],
  [8000, ['víkend na horách', 'víkendy na horách', 'víkendů na horách']],
];
const OUTROS = [
  'Zápis pošle ten, kdo poradu svolal.',
  'Děkujeme, že jste přišli. Příště stačí e-mail?',
  'Akční body: 0. Další porada: příští týden.',
  'Tato porada mohla být jedna zpráva v chatu.',
];

function compare(cost) {
  const out = [];
  const coffee = Math.floor(cost / THINGS[0][0]);
  if (coffee >= 1) out.push(`${money0.format(coffee)} ${plural(coffee, THINGS[0][1])}`);
  for (let i = THINGS.length - 1; i > 0; i--) {
    const n = Math.floor(cost / THINGS[i][0]);
    if (n >= 1) { out.push(`${money0.format(n)} ${plural(n, THINGS[i][1])}`); break; }
  }
  return out;
}

let receiptLines = [];
function buildLines() {
  const s = state;
  const date = s.startedAt.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' });
  const time = s.startedAt.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });
  const L = [
    { t: 'title', text: 'ÚČTENKA ZA PORADU' },
    { t: 'center', text: `${date} · začátek ${time}` },
    { t: 'hr' },
    { t: 'row', l: 'Účastníci', r: String(s.maxPeople) },
  ];
  if (s.joined) L.push({ t: 'row', l: 'Přišli pozdě', r: String(s.joined) });
  if (s.left) L.push({ t: 'row', l: 'Utekli dřív', r: String(s.left) });
  L.push({ t: 'row', l: 'Sazba na osobu', r: `${money0.format(s.rate)} Kč/h` });
  L.push({ t: 'row', l: 'Délka', r: clock(s.elapsed) });
  L.push({ t: 'hr' });
  L.push({ t: 'total', l: 'CELKEM', r: kc(s.cost) });
  L.push({ t: 'hr' });
  const cmp = compare(s.cost);
  if (cmp.length) {
    L.push({ t: 'text', text: `To je jako ${cmp[0]}` });
    if (cmp[1]) L.push({ t: 'text', text: `nebo ${cmp[1]}.` });
  } else {
    L.push({ t: 'text', text: 'Ani na kafe. Krátká porada je dobrá porada.' });
  }
  L.push({ t: 'note', text: 'Ceny jsou orientační, sazba je odhad.' });
  if (s.speed > 1) L.push({ t: 'note', text: `Čas zrychlený ${s.speed}×, jen zkouška.` });
  L.push({ t: 'gap' });
  L.push({ t: 'center', text: OUTROS[Math.floor(Math.random() * OUTROS.length)] });
  return L;
}

function esc(s) { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function renderReceipt() {
  const html = receiptLines.map((x) => {
    switch (x.t) {
      case 'title': return `<h2>${esc(x.text)}</h2>`;
      case 'center': return `<div class="c">${esc(x.text)}</div>`;
      case 'hr': return '<hr>';
      case 'row': return `<div class="row"><span>${esc(x.l)}</span><span>${esc(x.r)}</span></div>`;
      case 'total': return `<div class="row total"><span>${esc(x.l)}</span><b>${esc(x.r)}</b></div>`;
      case 'text': return `<div>${esc(x.text)}</div>`;
      case 'note': return `<div class="note">${esc(x.text)}</div>`;
      case 'gap': return '<div>&nbsp;</div>';
      default: return '';
    }
  }).join('');
  $('#receipt').innerHTML = html + (state.stamped ? '<div class="stamp">Mohl to být<br>e-mail</div>' : '');
}

function endMeeting() {
  state.running = false;
  keepAwake(false);
  $('#toast').classList.remove('show');
  receiptLines = buildLines();
  state.stamped = false;
  $('#stamp').textContent = 'Orazítkovat: Mohl to být e-mail';
  renderReceipt();
  const r = $('#receipt');
  r.style.animation = 'none'; void r.offsetWidth; r.style.animation = '';
  show('end');
}

$('#stamp').addEventListener('click', () => {
  state.stamped = !state.stamped;
  $('#stamp').textContent = state.stamped ? 'Sundat razítko' : 'Orazítkovat: Mohl to být e-mail';
  renderReceipt();
  if (state.stamped && navigator.vibrate) navigator.vibrate(30);
});

$('#again').addEventListener('click', () => { coins.length = 0; show('setup'); });

function shareUrl() {
  return location.protocol.startsWith('http') ? location.origin + location.pathname : '';
}
function shareText() {
  const cmp = compare(state.cost);
  let t = `Tahle porada trvala ${duration(state.elapsed)} a stála ${kc(state.cost)}.`;
  if (cmp.length) t += ` To je jako ${cmp[0]}.`;
  if (state.stamped) t += ' Mohl to být e-mail.';
  const url = shareUrl();
  if (url) t += `\n\nSpočítej si tu svoji: ${url}`;
  return t.replace(/ /g, ' ');
}

$('#copy').addEventListener('click', async () => {
  const text = shareText();
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  flash($('#copy'), 'Zkopírováno');
});

function flash(btn, text) {
  const old = btn.textContent;
  btn.textContent = text;
  setTimeout(() => { btn.textContent = old; }, 1600);
}

/* Obrázek účtenky 1080×1350 (formát na výšku pro LinkedIn) */
function receiptImage() {
  const IW = 1080, IH = 1350;
  const c = document.createElement('canvas');
  c.width = IW; c.height = IH;
  const g = c.getContext('2d');
  g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, IW, IH);

  // mince z obrazovky jako pozadí
  if (W && H) {
    const k = Math.max(IW / W, IH / H);
    g.drawImage(canvas, (IW - W * k) / 2, IH - H * k, W * k, H * k);
  }

  const mono = 'Consolas, "Cascadia Mono", Menlo, ui-monospace, monospace';
  const serif = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';
  g.fillStyle = '#1d1b17';
  g.font = `700 76px ${serif}`;
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText('Kolik stojí', 90, 150);
  g.fillText('tahle porada?', 90, 232);

  const lh = 46, rw = 760, rx = (IW - rw) / 2, pad = 48;
  const heights = { title: 54, hr: 34, total: 74, gap: 26, note: 38 };
  let rh = pad * 2;
  for (const x of receiptLines) rh += heights[x.t] || lh;
  const ry = Math.max(290, (IH - rh) / 2 + 60);

  // papír se zubatým spodkem
  g.save();
  g.shadowColor = 'rgba(29,27,23,.22)'; g.shadowBlur = 40; g.shadowOffsetY = 14;
  g.fillStyle = '#fffdf8';
  g.beginPath();
  g.moveTo(rx, ry); g.lineTo(rx + rw, ry); g.lineTo(rx + rw, ry + rh);
  const zz = 20;
  for (let x = rx + rw; x > rx; x -= zz) { g.lineTo(x - zz / 2, ry + rh - zz / 2); g.lineTo(x - zz, ry + rh); }
  g.closePath(); g.fill();
  g.restore();

  let y = ry + pad;
  const L = rx + pad, R = rx + rw - pad, C = rx + rw / 2;
  for (const x of receiptLines) {
    const h = heights[x.t] || lh;
    g.fillStyle = '#1d1b17';
    if (x.t === 'title') { g.font = `700 36px ${mono}`; g.textAlign = 'center'; g.fillText(x.text, C, y + 36); }
    else if (x.t === 'center') { g.font = `26px ${mono}`; g.fillStyle = '#6b655a'; g.textAlign = 'center'; g.fillText(x.text, C, y + 32, rw - pad * 2); }
    else if (x.t === 'hr') {
      g.strokeStyle = '#d8d0bf'; g.lineWidth = 3; g.setLineDash([10, 8]);
      g.beginPath(); g.moveTo(L, y + h / 2); g.lineTo(R, y + h / 2); g.stroke(); g.setLineDash([]);
    } else if (x.t === 'row') {
      g.font = `30px ${mono}`; g.textAlign = 'left'; g.fillText(x.l, L, y + 34);
      g.textAlign = 'right'; g.fillText(x.r, R, y + 34);
    } else if (x.t === 'total') {
      g.font = `700 30px ${mono}`; g.textAlign = 'left'; g.fillText(x.l, L, y + 54);
      g.font = `700 60px ${mono}`; g.textAlign = 'right'; g.fillText(x.r, R, y + 56);
    } else if (x.t === 'text') { g.font = `30px ${mono}`; g.textAlign = 'left'; g.fillText(x.text, L, y + 34, rw - pad * 2); }
    else if (x.t === 'note') { g.font = `24px ${mono}`; g.fillStyle = '#6b655a'; g.textAlign = 'left'; g.fillText(x.text, L, y + 28); }
    y += h;
  }

  if (state.stamped) {
    g.save();
    g.translate(C, ry + rh * 0.55); g.rotate(-14 * Math.PI / 180);
    g.globalAlpha = 0.85; g.strokeStyle = g.fillStyle = '#c8321d';
    g.lineWidth = 9; g.strokeRect(-250, -95, 500, 190);
    g.font = '800 66px system-ui, "Segoe UI", sans-serif'; g.textAlign = 'center';
    g.fillText('MOHL TO BÝT', 0, -12); g.fillText('E-MAIL', 0, 62);
    g.restore();
  }

  g.fillStyle = '#f4f0e6'; g.fillRect(0, IH - 84, IW, 84);
  g.fillStyle = '#6b655a'; g.font = `24px ${mono}`; g.textAlign = 'center';
  const host = location.protocol.startsWith('http') ? location.host + location.pathname.replace(/index\.html$/, '') : '';
  g.fillText(host ? `Spočítej si svoji: ${host}` : 'Kolik stojí tahle porada?', IW / 2, IH - 40);
  return new Promise((res) => c.toBlob(res, 'image/png'));
}

$('#share').addEventListener('click', async () => {
  const btn = $('#share');
  const blob = await receiptImage();
  if (!blob) return;
  const file = new File([blob], 'uctenka-za-poradu.png', { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], text: shareText() }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  flash(btn, 'Obrázek uložen');
});

/* ---------- Start ---------- */
resize();
window.addEventListener('resize', resize);
requestAnimationFrame(frame);
