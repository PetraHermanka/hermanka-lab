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
const lidi = (n) => `${n} ${plural(n, ['člověk', 'lidé', 'lidí'])}`;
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
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/* ---------- Stav ---------- */
const DEMO_SPEED = 360;         // ukázka: hodinová porada za 10 vteřin
const DEMO_LENGTH = 3600;       // ukázka skončí po hodině porady
const SETUP_ROLES = 8;          // kolik rolí jde přidat v nastavení
const MAX_ROLES = 12;           // … a kolik jich může být, když někdo přijde během porady

const roles = [
  { name: 'Brigádníci', rate: 250, count: 0 },
  { name: 'Tým', rate: 450, count: 4 },
  { name: 'Senioři', rate: 800, count: 2 },
  { name: 'Vedení', rate: 1500, count: 0 },
];
const state = {
  demo: false, speed: 1,
  running: false, paused: false,
  elapsed: 0, cost: 0, pending: 0,
  joined: 0, left: 0,
  startedAt: null, toastIdx: 0, hourShown: false,
};
const people = () => roles.reduce((s, r) => s + r.count, 0);
const perHour = () => roles.reduce((s, r) => s + r.count * r.rate, 0);

/* ---------- Nastavení: role ---------- */
const rolesEl = $('#roles');
function renderRoles() {
  rolesEl.innerHTML = roles.map((r, i) => `
    <div class="role${r.count ? '' : ' is-zero'}" data-i="${i}">
      <input class="role-name" value="${esc(r.name)}" aria-label="Název role" maxlength="24">
      <div class="stepper" role="group" aria-label="Počet: ${esc(r.name)}">
        <button type="button" data-d="-1" aria-label="Ubrat">−</button>
        <output>${r.count}</output>
        <button type="button" data-d="1" aria-label="Přidat">+</button>
      </div>
      <label class="role-rate">sazba <input type="number" inputmode="numeric" min="0" max="20000" step="50" value="${r.rate}" aria-label="Hodinová sazba: ${esc(r.name)}"> <span class="unit">Kč/h<br> na osobu</span></label>
      ${roles.length > 1 ? `<button type="button" class="role-del" aria-label="Odebrat roli ${esc(r.name)}" title="Odebrat roli">×</button>` : ''}
    </div>`).join('');
  $('#add-role').hidden = roles.length >= SETUP_ROLES;
  renderSummary();
}
function renderSummary() {
  const n = people();
  $('#summary').textContent = n ? `${lidi(n)} · ${kc(perHour())} za hodinu` : 'Přidejte aspoň jednoho člověka.';
  $('#start').disabled = $('#demo').disabled = n === 0;
}
rolesEl.addEventListener('click', (e) => {
  const del = e.target.closest('.role-del');
  if (del) {
    if (roles.length > 1) roles.splice(Number(del.closest('.role').dataset.i), 1);
    renderRoles();
    return;
  }
  const b = e.target.closest('[data-d]');
  if (!b) return;
  const i = Number(b.closest('.role').dataset.i);
  roles[i].count = Math.min(99, Math.max(0, roles[i].count + Number(b.dataset.d)));
  const row = b.closest('.role');
  row.querySelector('output').textContent = roles[i].count;
  row.classList.toggle('is-zero', roles[i].count === 0);
  renderSummary();
});
rolesEl.addEventListener('input', (e) => {
  const row = e.target.closest('.role');
  if (!row) return;
  const r = roles[Number(row.dataset.i)];
  if (e.target.classList.contains('role-name')) r.name = e.target.value.trim() || 'Bez názvu';
  else { const v = Number(e.target.value); r.rate = Number.isFinite(v) && v >= 0 ? Math.min(20000, v) : 0; }
  renderSummary();
});
$('#add-role').addEventListener('click', () => {
  if (roles.length >= SETUP_ROLES) return;
  roles.push({ name: 'Nová role', rate: 600, count: 1 });
  renderRoles();
  const inputs = rolesEl.querySelectorAll('.role-name');
  inputs[inputs.length - 1].select();
});

function show(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('is-active', s.id === id));
  document.body.classList.toggle('running', id === 'run');
  document.body.classList.toggle('dark', id !== 'setup');
  document.body.classList.toggle('on-end', id === 'end');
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
  if (document.visibilityState === 'visible' && state.running && !state.paused && !state.demo) keepAwake(true);
});

function startMeeting(demo) {
  if (!people()) return;
  for (const r of roles) Object.assign(r, { start: r.count, max: r.count, cost: 0 });
  Object.assign(state, {
    demo, speed: demo ? DEMO_SPEED : 1,
    running: true, paused: false, elapsed: 0, cost: 0, pending: 0,
    joined: 0, left: 0, startedAt: new Date(), toastIdx: 0, hourShown: false,
  });
  coins.length = 0; notes.length = 0;
  noteStep = pickNote(); nextNoteAt = noteStep;
  const mode = $('#mode');
  mode.className = 'mode' + (demo ? ' is-demo' : '');
  mode.innerHTML = demo
    ? '<b>Ukázka</b> · hodinová porada za 10 vteřin'
    : '<i class="dot"></i> Měří se skutečný čas porady';
  $('#pause').textContent = 'Pauza';
  $('#pause').classList.remove('is-on');
  closeSheet();
  show('run');
  if (!demo) keepAwake(true);
  toast(demo ? 'Počítám hodinovou poradu. Účtenka bude za chvilku.' : 'Porada začala. Hodně štěstí.');
}
$('#start').addEventListener('click', () => startMeeting(false));
$('#demo').addEventListener('click', () => startMeeting(true));

/* Kdo přišel / odešel: výběr role */
let sheetMode = null;
function openSheet(mode) {
  if (sheetMode === mode) { closeSheet(); return; }
  sheetMode = mode;
  const list = roles.map((r, i) => [r, i]).filter(([r]) => mode === 'join' || r.count > 0);
  if (mode === 'leave' && people() <= 1) { toast('Někdo tu zůstat musí.'); closeSheet(); return; }
  $('#sheet-title').innerHTML = mode === 'join'
    ? 'Kdo přišel? <small>Přidá se 1 člověk.</small>'
    : 'Kdo odešel? <small>Ubere se 1 člověk.</small>';
  $('#sheet-roles').innerHTML = list.map(([r, i]) =>
    `<button type="button" data-role="${i}">${esc(r.name)} <span>teď ${r.count}</span></button>`).join('')
    + (mode === 'join' && roles.length < MAX_ROLES ? '<button type="button" id="new-role" class="new">+ Někdo jiný</button>' : '');
  $('#new-role-form').hidden = true;
  $('#sheet').hidden = false;
  $('#join').classList.toggle('is-on', mode === 'join');
  $('#leave').classList.toggle('is-on', mode === 'leave');
}
function closeSheet() {
  sheetMode = null;
  $('#sheet').hidden = true;
  $('#new-role-form').hidden = true;
  document.activeElement?.blur?.(); // na mobilu schovat klávesnici
  $('#join').classList.remove('is-on');
  $('#leave').classList.remove('is-on');
}
$('#join').addEventListener('click', () => openSheet('join'));
$('#leave').addEventListener('click', () => openSheet('leave'));
const welcome = () => toast(`Vítejte na poradě. Teď ${plural(people(), ['je tu', 'jsou tu', 'je tu'])} ${lidi(people())}.`);
$('#sheet-roles').addEventListener('click', (e) => {
  if (e.target.closest('#new-role')) { // přišel někdo z role, která na poradě zatím není
    const f = $('#new-role-form');
    f.hidden = false;
    f.elements.name.value = '';
    f.elements.rate.value = 600;
    f.elements.name.focus();
    return;
  }
  const b = e.target.closest('[data-role]');
  if (!b) return;
  const r = roles[Number(b.dataset.role)];
  if (sheetMode === 'join') {
    r.count++; r.max = Math.max(r.max, r.count); state.joined++;
    welcome();
  } else {
    r.count--; state.left++;
    toast(`Někdo musel jít. Teď ${plural(people(), ['je tu', 'jsou tu', 'je tu'])} ${lidi(people())}.`);
  }
  closeSheet();
});
$('#new-role-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.running || roles.length >= MAX_ROLES) return;
  const f = e.target;
  const v = Number(f.elements.rate.value);
  roles.push({
    name: f.elements.name.value.trim() || 'Host',
    rate: Number.isFinite(v) && v >= 0 ? Math.min(20000, v) : 0,
    count: 1, start: 0, max: 1, cost: 0,
  });
  state.joined++;
  welcome();
  closeSheet();
});

$('#pause').addEventListener('click', () => {
  state.paused = !state.paused;
  $('#pause').textContent = state.paused ? 'Pokračovat' : 'Pauza';
  $('#pause').classList.toggle('is-on', state.paused);
  if (state.paused) toast('Pauza. Počítadlo stojí.');
});
$('#stop').addEventListener('click', endMeeting);

window.addEventListener('beforeunload', (e) => { if (state.running && !state.demo) e.preventDefault(); });

/* Hlášky podle částky: jen konstatují, nehodnotí */
const MILESTONES = [
  [65, 'Právě to vyšlo na jednu kávu.'],
  [300, 'Teď už na oběd pro dva.'],
  [1000, 'První tisícovka.'],
  [2500, 'Dva a půl tisíce. Čas letí.'],
  [5000, 'Pět tisíc korun společného času.'],
  [10000, 'Deset tisíc. Pořádná porada.'],
  [25000, 'Dvacet pět tisíc. Tohle už je velká investice času.'],
  [50000, 'Padesát tisíc. Respekt.'],
  [100000, 'Sto tisíc. Tohle se jen tak nevidí.'],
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
  // hromada mincí smí zabrat zhruba spodní třetinu obrazovky
  maxCoins = Math.min(700, Math.floor((W * H * 0.34 * 0.82) / (Math.PI * R0 * R0)));
  for (const d of DENOMS) sprites[d] = makeSprite(d, radius(d));
  for (const d of NOTES) noteSprites[d] = makeNote(d);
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
  const perSec = (perHour() * state.speed) / 3600;
  let i = 0;
  while (i < DENOMS.length - 1 && DENOMS[i + 1] <= perSec / 3) i++;
  const roll = Math.random(); // většinou ta největší, občas drobné
  const j = Math.max(0, roll < 0.7 ? i : roll < 0.9 ? i - 1 : i - 2);
  return [DENOMS[j], DENOMS[i]];
}

const GRAV = 2200, STEP = 1 / 120;
let acc = 0;
function physics(dt) {
  acc = Math.min(acc + dt, STEP * 12); // i na pomalém telefonu padají mince plnou rychlostí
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

/* ---------- Bankovky: padají jako list, při každé další „stovce“ (podle velikosti porady) ---------- */
const NOTES = [100, 200, 500, 1000, 2000, 5000];
const NOTE_COLOR = { // stylizované, v barvách brandu (šalvěj a broskev), žádné skutečné motivy bankovek
  100: '#cfe3dc', 200: '#ffb38a', 500: '#cfe3dc', 1000: '#ffb38a', 2000: '#cfe3dc', 5000: '#ffb38a',
};
const NOTE_INK = '#0f3d3e', NOTE_PAPER = '#fff4ea';
const notes = [];
const noteSprites = {};
let noteStep = 100, nextNoteAt = 100;

function noteSize() { return { w: R0 * 5.4, h: R0 * 2.6 }; }
function makeNote(d) {
  const { w, h } = noteSize();
  const off = document.createElement('canvas');
  off.width = Math.ceil(w * DPR); off.height = Math.ceil(h * DPR);
  const g = off.getContext('2d');
  g.scale(DPR, DPR);
  const col = NOTE_COLOR[d];
  g.fillStyle = col; g.fillRect(0, 0, w, h);
  g.fillStyle = NOTE_PAPER; g.fillRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
  g.strokeStyle = NOTE_INK; g.globalAlpha = 0.18; g.lineWidth = 1;
  for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(w * 0.3, h / 2, h * 0.12 + i * h * 0.05, h * 0.3, 0, 0, Math.PI * 2); g.stroke(); }
  g.globalAlpha = 1;
  g.fillStyle = NOTE_INK;
  g.font = `800 ${Math.round(h * 0.42)}px "Bricolage Grotesque", system-ui, sans-serif`;
  g.textAlign = 'right'; g.textBaseline = 'alphabetic';
  g.fillText(String(d), w - h * 0.2, h * 0.58);
  g.font = `700 ${Math.round(h * 0.2)}px Inter, system-ui, sans-serif`;
  g.fillText('KČ', w - h * 0.2, h * 0.82);
  return off;
}
function pickNote() {
  // velikost bankovky podle porady: zhruba 30 bankovek za hodinu
  const target = perHour() / 30;
  return NOTES.find((n) => n >= target) || NOTES[NOTES.length - 1];
}
function spawnNote(d) {
  const { w } = noteSize();
  notes.push({
    d, x: w / 2 + Math.random() * (W - w), y: -60, phase: Math.random() * 6.28,
    speed: 170 + Math.random() * 90, tilt: (Math.random() - 0.5) * 0.6, settled: false, a: 0,
  });
  if (notes.length > 40) notes.shift();
}
function surfaceAt(x, halfW) {
  let top = H;
  // jen mince, které už leží (ne ty, co zrovna padají)
  for (const c of coins) if (Math.abs(c.y - c.py) < 0.6 && Math.abs(c.x - x) < halfW + c.r && c.y - c.r < top && c.y > H * 0.3) top = c.y - c.r;
  return top;
}
function updateNotes(dt) {
  const { w, h } = noteSize();
  for (const n of notes) {
    const floor = surfaceAt(n.x, w * 0.35) - h * 0.25;
    if (!n.settled) {
      n.phase += dt * 2.2;
      n.x += Math.sin(n.phase) * 70 * dt;
      n.y += n.speed * dt;
      n.a = n.tilt + Math.sin(n.phase) * 0.45;
      n.x = Math.max(w / 2, Math.min(W - w / 2, n.x));
      if (n.y >= floor) { n.settled = true; n.y = floor; n.a = n.tilt; }
    } else {
      n.y = Math.min(n.y + 120 * dt, floor); // leží na hromadě a stoupá s ní
    }
  }
}
function drawNotes() {
  const { w, h } = noteSize();
  for (const n of notes) {
    ctx.save();
    ctx.translate(n.x, n.y); ctx.rotate(n.a);
    ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
    ctx.drawImage(noteSprites[n.d], -w / 2, -h / 2, w, h);
    ctx.restore();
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
  drawNotes();
}

/* ---------- Hlavní smyčka ---------- */
const amountEl = $('#amount'), metaEl = $('#meta');
let last = performance.now();
function frame(now) {
  const dt = Math.min(5 * 3600, (now - last) / 1000); // i po návratu ze zamčeného telefonu
  last = now;

  if (state.running && !state.paused) {
    let meet = dt * state.speed;
    if (state.demo) meet = Math.min(meet, DEMO_LENGTH - state.elapsed);
    let spent = 0;
    for (const r of roles) { const c = meet * r.count * r.rate / 3600; r.cost += c; spent += c; }
    state.elapsed += meet; state.cost += spent; state.pending += spent;

    const [d, dMax] = pickDenom();
    state.pending = Math.min(state.pending, dMax * 30);
    let n = 0;
    while (state.pending >= d && n < 4) { spawn(d); state.pending -= d; n++; }
    if (state.cost >= nextNoteAt) {
      noteStep = pickNote();
      const k = NOTES.indexOf(noteStep); // pro pestrost občas i menší bankovka
      spawnNote(k > 0 && Math.random() < 0.4 ? NOTES[k - 1] : noteStep);
      nextNoteAt = (Math.floor(state.cost / noteStep) + 1) * noteStep;
    }

    amountEl.textContent = money2.format(state.cost) + ' Kč';
    metaEl.textContent = `${clock(state.elapsed)} · ${lidi(people())} · ${kc(perHour() / 60)}/min`;

    while (!state.demo && state.toastIdx < MILESTONES.length && state.cost >= MILESTONES[state.toastIdx][0]) {
      toast(MILESTONES[state.toastIdx][1]); state.toastIdx++;
    }
    if (!state.demo && !state.hourShown && state.elapsed >= 3600) { state.hourShown = true; toast('Hodina za vámi.'); }
    if (state.demo && state.elapsed >= DEMO_LENGTH) endMeeting();
  }

  physics(Math.min(dt, 0.1));
  updateNotes(Math.min(dt, 0.1));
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
  'Děkujeme za společný čas.',
  'Čas je taky rozpočet.',
  'Účtenku si uschovejte pro plánování příští porady.',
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
    { t: 'title', text: s.demo ? 'UKÁZKOVÁ ÚČTENKA' : 'ÚČTENKA ZA PORADU' },
    { t: 'center', text: s.demo ? 'hodinová porada, zrychleně' : `${date} · začátek ${time}` },
    { t: 'hr' },
  ];
  for (const r of roles) {
    if (!r.max) continue;
    L.push({ t: 'row', l: `${r.max}× ${r.name}`, r: kc(r.cost) });
    L.push({ t: 'sub', text: `${money0.format(r.rate)} Kč/h na osobu` });
  }
  if (s.joined) L.push({ t: 'row', l: 'Přišli během porady', r: String(s.joined) });
  if (s.left) L.push({ t: 'row', l: 'Odešli dřív', r: String(s.left) });
  L.push({ t: 'row', l: 'Délka', r: clock(s.elapsed) });
  L.push({ t: 'hr' });
  L.push({ t: 'total', l: 'CELKEM', r: kc(s.cost) });
  L.push({ t: 'hr' });
  const cmp = compare(s.cost);
  if (cmp.length) {
    L.push({ t: 'text', text: `To je jako ${cmp[0]}` });
    if (cmp[1]) L.push({ t: 'text', text: `nebo ${cmp[1]}.` });
  } else {
    L.push({ t: 'text', text: 'Ani na kafe. Rychlá porada.' });
  }
  L.push({ t: 'note', text: 'Ceny jsou orientační, sazby jsou odhad.' });
  L.push({ t: 'gap' });
  L.push({ t: 'center', text: OUTROS[Math.floor(Math.random() * OUTROS.length)] });
  return L;
}
const stampText = () => (state.demo ? 'UKÁZKA' : 'ZAPLACENO');

function renderReceipt() {
  const html = receiptLines.map((x) => {
    switch (x.t) {
      case 'title': return `<h2>${esc(x.text)}</h2>`;
      case 'center': return `<div class="c">${esc(x.text)}</div>`;
      case 'hr': return '<hr>';
      case 'row': return `<div class="row"><span>${esc(x.l)}</span><span>${esc(x.r)}</span></div>`;
      case 'sub': return `<div class="sub">${esc(x.text)}</div>`;
      case 'total': return `<div class="row total"><span>${esc(x.l)}</span><b>${esc(x.r)}</b><span class="stamp">${stampText()}</span></div>`;
      case 'text': return `<div>${esc(x.text)}</div>`;
      case 'note': return `<div class="note">${esc(x.text)}</div>`;
      case 'gap': return '<div>&nbsp;</div>';
      default: return '';
    }
  }).join('');
  $('#receipt').innerHTML = html;
}

function endMeeting() {
  if (!state.running) return;
  state.running = false;
  keepAwake(false);
  closeSheet();
  $('#toast').classList.remove('show');
  receiptLines = buildLines();
  renderReceipt();
  const r = $('#receipt');
  r.style.animation = 'none'; void r.offsetWidth; r.style.animation = '';
  // po ukázce: „naostro“ rovnou spustí skutečnou poradu se stejnými lidmi, druhé tlačítko vrátí do nastavení na další ukázku
  $('#try-real').hidden = !state.demo;
  $('#again').textContent = state.demo ? 'Upravit lidi a zkusit další ukázku' : 'Nová porada';
  show('end');
}

function backToSetup() {
  for (const r of roles) r.count = r.start ?? r.count; // vrátit složení ze začátku porady
  coins.length = 0; notes.length = 0;
  renderRoles();
  show('setup');
}
$('#again').addEventListener('click', backToSetup);
$('#try-real').addEventListener('click', () => { backToSetup(); startMeeting(false); });

function shareUrl() {
  return location.protocol.startsWith('http') ? location.origin + location.pathname : '';
}
function shareText() {
  const cmp = compare(state.cost);
  let t = state.demo
    ? `Hodinová porada s ${lidi(people())} by stála ${kc(state.cost)}.`
    : `Tahle porada trvala ${duration(state.elapsed)} a stála ${kc(state.cost)}.`;
  if (cmp.length) t += ` To je jako ${cmp[0]}.`;
  const url = shareUrl();
  if (url) t += `\n\nSpočítejte si tu svoji: ${url}`;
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
function cssVar(name, el = document.body) { return getComputedStyle(el).getPropertyValue(name).trim(); }
function receiptImage() {
  const IW = 1080, IH = 1350;
  const C = {
    bg: cssVar('--bg'), head: cssVar('--ink'), foot: cssVar('--muted'),
    ink: cssVar('--ink', $('#receipt')), muted: cssVar('--muted', $('#receipt')),
    line: cssVar('--line', $('#receipt')), paper: cssVar('--receipt'), stamp: cssVar('--stamp'),
  };
  const c = document.createElement('canvas');
  c.width = IW; c.height = IH;
  const g = c.getContext('2d');
  g.fillStyle = C.bg; g.fillRect(0, 0, IW, IH);

  // mince z obrazovky jako pozadí
  if (W && H) {
    const k = Math.max(IW / W, IH / H);
    g.drawImage(canvas, (IW - W * k) / 2, IH - H * k, W * k, H * k);
  }

  const mono = cssVar('--mono');
  const head = cssVar('--head');
  g.fillStyle = C.head;
  g.font = `800 80px ${head}`;
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText('Kolik stojí', 90, 150);
  g.fillText('tahle porada?', 90, 232);

  const lh = 46, rw = 760, rx = (IW - rw) / 2, pad = 48;
  const heights = { title: 54, hr: 34, total: 74, gap: 26, note: 38, sub: 34 };
  let rh = pad * 2;
  for (const x of receiptLines) rh += heights[x.t] || lh;
  const ry = Math.max(290, (IH - rh) / 2 + 60);

  // papír se zubatým spodkem
  g.save();
  g.shadowColor = 'rgba(0,0,0,.2)'; g.shadowBlur = 40; g.shadowOffsetY = 14;
  g.fillStyle = C.paper;
  g.beginPath();
  g.moveTo(rx, ry); g.lineTo(rx + rw, ry); g.lineTo(rx + rw, ry + rh);
  const zz = 20;
  for (let x = rx + rw; x > rx; x -= zz) { g.lineTo(x - zz / 2, ry + rh - zz / 2); g.lineTo(x - zz, ry + rh); }
  g.closePath(); g.fill();
  g.restore();

  let y = ry + pad, totalY = ry + rh / 2;
  const L = rx + pad, R = rx + rw - pad, CX = rx + rw / 2;
  for (const x of receiptLines) {
    const h = heights[x.t] || lh;
    g.fillStyle = C.ink;
    if (x.t === 'title') { g.font = `700 36px ${mono}`; g.textAlign = 'center'; g.fillText(x.text, CX, y + 36); }
    else if (x.t === 'center') { g.font = `26px ${mono}`; g.fillStyle = C.muted; g.textAlign = 'center'; g.fillText(x.text, CX, y + 32, rw - pad * 2); }
    else if (x.t === 'hr') {
      g.strokeStyle = C.line; g.lineWidth = 3; g.setLineDash([10, 8]);
      g.beginPath(); g.moveTo(L, y + h / 2); g.lineTo(R, y + h / 2); g.stroke(); g.setLineDash([]);
    } else if (x.t === 'row') {
      g.font = `30px ${mono}`; g.textAlign = 'right'; g.fillText(x.r, R, y + 34);
      const rWidth = g.measureText(x.r).width;
      g.textAlign = 'left'; g.fillText(x.l, L, y + 34, R - L - rWidth - 24);
    } else if (x.t === 'sub') { g.font = `24px ${mono}`; g.fillStyle = C.muted; g.textAlign = 'left'; g.fillText(x.text, L, y + 22); }
    else if (x.t === 'total') {
      totalY = y + 40;
      g.font = `700 30px ${mono}`; g.textAlign = 'left'; g.fillText(x.l, L, y + 54);
      g.font = `700 60px ${mono}`; g.textAlign = 'right'; g.fillText(x.r, R, y + 56);
    } else if (x.t === 'text') { g.font = `30px ${mono}`; g.textAlign = 'left'; g.fillText(x.text, L, y + 34, rw - pad * 2); }
    else if (x.t === 'note') { g.font = `24px ${mono}`; g.fillStyle = C.muted; g.textAlign = 'left'; g.fillText(x.text, L, y + 28); }
    y += h;
  }

  // razítko
  g.save();
  g.font = `800 44px ${head}`;
  const sw = g.measureText(stampText()).width + 44;
  g.translate(R - sw / 2 - 18, totalY + 96); g.rotate(-10 * Math.PI / 180);
  g.globalAlpha = 0.85; g.strokeStyle = g.fillStyle = C.stamp;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 6; g.strokeRect(-sw / 2, -36, sw, 72);
  g.fillText(stampText(), 0, 3);
  g.restore();

  g.fillStyle = C.bg; g.fillRect(0, IH - 84, IW, 84);
  g.fillStyle = C.foot; g.font = `600 26px ${cssVar('--sans')}`; g.textAlign = 'center';
  const host = location.protocol.startsWith('http') ? location.host + location.pathname.replace(/index\.html$/, '') : '';
  g.fillText(host ? `Spočítejte si svoji: ${host}` : 'Kolik stojí tahle porada?', IW / 2, IH - 40);
  return new Promise((res) => c.toBlob(res, 'image/png'));
}

$('#share').addEventListener('click', async () => {
  const btn = $('#share');
  if (document.fonts) await document.fonts.ready;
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

/* ---------- Kontakt: adresa se skládá až v prohlížeči, aby ji nesbíraly spamovací roboty ---------- */
const MAIL = ['petra.hermanova.handlova', 'gmail.com'];
document.querySelectorAll('a.mail').forEach((a) => {
  a.href = `mailto:${MAIL.join('@')}?subject=${encodeURIComponent('Kolik stojí porada – ozývám se')}`;
  a.title = MAIL.join('@');
});

/* ---------- Start ---------- */
renderRoles();
resize();
window.addEventListener('resize', resize);
requestAnimationFrame(frame);
