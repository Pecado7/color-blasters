(() => {
'use strict';

// ---------- Палитра ----------
const COLORS = {
  R: '#ff4d4d', O: '#ff9a3c', Y: '#ffd93d', G: '#4cd964', g: '#1f9d55', B: '#3d7bff',
  b: '#4fd1ff', P: '#a66bff', K: '#ff7eb6', W: '#f4f6fb', N: '#a0632b', D: '#3b4252',
  S: '#ffd2a8', T: '#22c3a6'
};
const KEYS = Object.keys(COLORS);
const COL = [null, ...KEYS.map(k => COLORS[k])];
const IDX = {}; KEYS.forEach((k, i) => IDX[k] = i + 1);

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

// ---------- Рисунки уровней ----------
const ARTS = [
  { name: 'Сердце', art: [
    '..RR...RR..',
    '.RRRR.RRRR.',
    'RRKRRRRRRRR',
    'RKKRRRRRRRR',
    'RRRRRRRRRRR',
    '.RRRRRRRRR.',
    '..RRRRRRR..',
    '...RRRRR...',
    '....RRR....',
    '.....R.....']},
  { name: 'Смайлик', art: [
    '....YYYY....',
    '..YYYYYYYY..',
    '.YYYYYYYYYY.',
    '.YYDYYYYDYY.',
    'YYYDYYYYDYYY',
    'YYYYYYYYYYYY',
    'YKKYYYYYYKKY',
    'YYDYYYYYYDYY',
    '.YYDDYYDDYY.',
    '.YYYYDDYYYY.',
    '..YYYYYYYY..',
    '....YYYY....']},
  { name: 'Яблоко', art: [
    '.....N......',
    '.....NGG....',
    '....NGGG....',
    '..RRRNRRR...',
    '.RRWRRRRRR..',
    'RRWRRRRRRRR.',
    'RRRRRRRRRRR.',
    'RRRRRRRRRRR.',
    'RRRRRRRRRRR.',
    '.RRRRRRRRR..',
    '.RRRRRRRRR..',
    '..RRR.RRR...']},
  { name: 'Гриб', art: [
    '....RRRR....',
    '..RRWWRRRR..',
    '.RRWWWWRRRR.',
    '.RWWWWWRRWWR',
    'RRRWWRRRWWWR',
    'RRRRRRRRRWWR',
    'RWWRRRRRRRRR',
    '.RWWRRRRRRR.',
    '...SSSSSS...',
    '...SDSSDSS..',
    '...SSSSSS...',
    '....SSSS....']},
  { name: 'Ёлка', art: [
    '.....YY.....',
    '....gGGg....',
    '...gGGGGg...',
    '..gGGRGGGg..',
    '...gGGGGg...',
    '..gGGGGBGg..',
    '.gGRGGGGGGg.',
    'gGGGGGGYGGGg',
    '.gggggggggg.',
    '.....NN.....',
    '.....NN.....',
    '....NNNN....']},
  { name: 'Рыбка', art: [
    '.....BBBB.......',
    '...BBBBBBBB...B.',
    '..BBWDBBBBBB.BB.',
    '.BBBDDBbBbBBBBB.',
    'BBBBBBbBbBbBBB..',
    'OBBBBBBbBbBBBBB.',
    '.OOBBBBBBBBB.BB.',
    '..OOOBBBBBB...B.',
    '....OOOOO.......']},
  { name: 'Котик', art: [
    '.D........D.',
    '.DD......DD.',
    '.DOD....DOD.',
    '.DOODDDDOOD.',
    '.DOOOOOOOOD.',
    'DOOGDOOGDOOD',
    'DOOGDOOGDOOD',
    'DOOOOKKOOOOD',
    'DWOOOOOOOOWD',
    '.DWOODDOOWD.',
    '..DDOOOODD..',
    '....DDDD....']},
  { name: 'Домик', art: [
    '......RR......',
    '.....RRRR.....',
    '....RRRRRR....',
    '...RRRRRRRR...',
    '..RRRRRRRRRR..',
    '.RRRRRRRRRRRR.',
    '..WWWWWWWWWW..',
    '..WbbWWWWbbW..',
    '..WbbWWWWbbW..',
    '..WWWWNNWWWW..',
    '..WWWWNNWWWW..',
    '..WWWWNYWWWW..',
    'GGGGGGNNGGGGGG']},
  { name: 'Звезда', art: [
    '.......Y.......',
    '......YYY......',
    '......YOY......',
    '.....YYOYY.....',
    'YYYYYYYOYYYYYYY',
    '.YYYYYOOOYYYYY.',
    '..YYYYOOOYYYY..',
    '...YYYYOYYYY...',
    '...YYYYYYYYY...',
    '..YYYYYYYYYYY..',
    '..YYYY...YYYY..',
    '.YYY.......YYY.',
    '.Y...........Y.']},
  { name: 'Радуга', art: [
    '.....RRRRRR.....',
    '...RROOOOOORR...',
    '..ROOYYYYYYOOR..',
    '.ROYYGGGGGGYYOR.',
    '.ROYGGBBBBGGYOR.',
    'ROYGBBPPPPBBGYOR',
    'ROYGBP....PBGYOR',
    'ROYGBP....PBGYOR',
    'WWWWWW....WWWWWW',
    '.WWWW......WWWW.']},
  { name: 'Арбуз', art: [
    'RRRRRRRRRRRRRR',
    'RRDRRRRRRRDRRR',
    'RRRRRDRRRRRRRR',
    '.RRRRRRRDRRRR.',
    '.RRDRRRRRRRDR.',
    '..RRRRRDRRRR..',
    '..WWRRRRRRWW..',
    '...WWWWWWWW...',
    '...gGGGGGGg...',
    '....gggggg....']},
  { name: 'Призрак', art: [
    '....WWWWWW....',
    '..WWWWWWWWWW..',
    '.WWWWWWWWWWWW.',
    '.WWBBWWWWBBWW.',
    'WWWBDWWWWBDWWW',
    'WWWBBWWWWBBWWW',
    'WWWWWWKKWWWWWW',
    'WWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWW',
    'WW.WWW..WWW.WW',
    'W...WW..WW...W']},
  { name: 'Цветок', art: [
    '....KKK.KKK....',
    '...KKKKKKKKK...',
    '...KKKYYYKKK...',
    '..KKKYYOYYKKK..',
    '...KKYOOOYKK...',
    '..KKKYYOYYKKK..',
    '...KKKYYYKKK...',
    '...KKKKKKKKK...',
    '....KKK.KKK....',
    '.......G.......',
    '..GG...G...GG..',
    '...GGG.G.GGG...',
    '.....GGGGG.....',
    '.......G.......']},
  { name: 'Пришелец', art: [
    '..P.......P..',
    '...P.....P...',
    '..PPPPPPPPP..',
    '.PPGPPPPPGPP.',
    'PPPGGPPPGGPPP',
    'PPPPPPPPPPPPP',
    'P.PPPPPPPPP.P',
    'P.P.......P.P',
    '...PP...PP...',
    '..BBB...BBB..']},
  { name: 'Зелье', art: [
    '.....NNN.....',
    '.....WWW.....',
    '......b......',
    '......b......',
    '....bbbbb....',
    '...bWbbbbb...',
    '..bWPPPPPPb..',
    '.bPPKPPPPPPb.',
    '.bPPPPPKPPPb.',
    '.bPPPPPPPPPb.',
    '.bPKPPPPPKPb.',
    '..bPPPPPPPb..',
    '...bbbbbbb...']},
  { name: 'Черепаха', art: [
    '.......gggg.......',
    '.....ggGGGGgg.....',
    '....gGGNNNNGGg....',
    '...gGNNGGGGNNGg..S',
    '..gGNGGNNNNGGNGgSS',
    '..gGNGNNGGNNGNGgSD',
    '..gGNGNGGGGNGNGgSS',
    '..gGGNNGGGGNNGGg..',
    '...ggggggggggggg..',
    '...SS.......SS....',
    '..SSS.......SSS...']},
  { name: 'Ракета', art: [
    '......R......',
    '.....RRR.....',
    '....RWWWR....',
    '....WWWWW....',
    '....WbbbW....',
    '....WbBbW....',
    '....WbbbW....',
    '....WWWWW....',
    '...RWWWWWR...',
    '..RRWWWWWRR..',
    '.RRRWWWWWRRR.',
    '.RR.WWWWW.RR.',
    '.....OYO.....',
    '.....YOY.....',
    '......O......']},
];

// ---------- Утилиты ----------
function rngFrom(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffle(a, rng) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function parseArt(art) {
  const H = art.length, W = Math.max(...art.map(r => r.length));
  const grid = [];
  for (let y = 0; y < H; y++) {
    const row = [];
    for (let x = 0; x < W; x++) {
      const ch = art[y][x] || '.';
      row.push(IDX[ch] || 0);
    }
    grid.push(row);
  }
  return { W, H, grid };
}

// Процедурная генерация симметричного пиксель-арта для бесконечных уровней
function genArt(level) {
  for (let attempt = 0; attempt < 20; attempt++) {
    const rng = rngFrom(level * 7919 + 13 + attempt * 101);
    const extra = Math.max(0, level - ARTS.length);
    const W = 12 + Math.min(8, Math.floor(extra / 3));
    const H = W + Math.floor(rng() * 3) - 1;
    const half = Math.ceil(W / 2);
    let m = [];
    const cx = (W - 1) / 2, cy = (H - 1) / 2;
    for (let y = 0; y < H; y++) {
      const row = new Array(W).fill(false);
      for (let x = 0; x < half; x++) {
        const d = Math.hypot((x - cx) / W, (y - cy) / H);
        const v = rng() < 1.05 - d * 1.5;
        row[x] = v; row[W - 1 - x] = v;
      }
      m.push(row);
    }
    for (let it = 0; it < 2; it++) {
      const n = m.map(r => r.slice());
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        let c = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          if (m[y + dy] && m[y + dy][x + dx]) c++;
        }
        n[y][x] = m[y][x] ? c >= 3 : c >= 5;
      }
      m = n;
    }
    let count = 0; m.forEach(r => r.forEach(v => count += v ? 1 : 0));
    if (count < W * H * 0.4) continue;

    // расстояние до края (Чебышёв) — даёт концентрические «слои»
    const dist = m.map(r => r.map(v => v ? Infinity : 0));
    const q = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!m[y][x]) q.push([x, y]);
    for (let y = -1; y <= H; y++) for (let x = -1; x <= W; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) {
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < W && ny < H && m[ny][nx] && dist[ny][nx] > 1) { dist[ny][nx] = 1; q.push([nx, ny]); }
        }
      }
    }
    for (let i = 0; i < q.length; i++) {
      const [x, y] = q[i];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < W && ny < H && dist[ny][nx] > dist[y][x] + 1) { dist[ny][nx] = dist[y][x] + 1; q.push([nx, ny]); }
      }
    }
    const k = Math.min(3 + Math.floor(extra / 6), 6);
    const pal = shuffle(KEYS.slice(), rng).slice(0, k);
    const bw = 1 + Math.floor(rng() * 2);
    const grid = m.map((r, y) => r.map((v, x) => v ? IDX[pal[Math.floor((dist[y][x] - 1) / bw) % k]] : 0));
    // симметричные «пятна»
    const spots = 2 + Math.floor(rng() * 4);
    for (let s = 0; s < spots; s++) {
      const x = Math.floor(rng() * half), y = Math.floor(rng() * H);
      if (!grid[y][x]) continue;
      const c = IDX[pal[Math.floor(rng() * k)]];
      const big = rng() < 0.5;
      for (let dy = 0; dy <= (big ? 1 : 0); dy++) for (let dx = 0; dx <= (big ? 1 : 0); dx++) {
        const yy = y + dy, xx = x + dx;
        if (yy < H && xx < half && grid[yy][xx]) { grid[yy][xx] = c; grid[yy][W - 1 - xx] = c; }
      }
    }
    return { W, H, grid };
  }
  return parseArt(ARTS[level % ARTS.length].art);
}

// Порядок «снятия слоёв» снаружи внутрь — для разумной очереди пушек
function peelLayers(grid, W, H) {
  const g = grid.map(r => r.slice());
  const layer = grid.map(r => r.map(() => -1));
  let remaining = 0; g.forEach(r => r.forEach(v => remaining += v ? 1 : 0));
  let L = 0;
  while (remaining > 0 && L < 500) {
    const vis = new Set();
    for (let x = 0; x < W; x++) {
      for (let y = 0; y < H; y++) if (g[y][x]) { vis.add(y * W + x); break; }
      for (let y = H - 1; y >= 0; y--) if (g[y][x]) { vis.add(y * W + x); break; }
    }
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) if (g[y][x]) { vis.add(y * W + x); break; }
      for (let x = W - 1; x >= 0; x--) if (g[y][x]) { vis.add(y * W + x); break; }
    }
    for (const id of vis) { const x = id % W, y = (id / W) | 0; layer[y][x] = L; g[y][x] = 0; remaining--; }
    L++;
  }
  return layer;
}

function makeCannons(grid, W, H, lvl, rng) {
  const layer = peelLayers(grid, W, H);
  const byColor = {};
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = grid[y][x];
    if (c) (byColor[c] = byColor[c] || []).push(layer[y][x]);
  }
  const chunks = lvl < 3 ? [20, 25, 30] : lvl < 10 ? [10, 15, 20] : lvl < 20 ? [5, 10, 15, 20] : [5, 10, 10, 15];
  const noise = Math.min(7, 0.6 + lvl * 0.2);
  const list = [];
  let id = 0;
  for (const c in byColor) {
    const arr = byColor[c].sort((a, b) => a - b);
    let i = 0;
    while (i < arr.length) {
      let sz = chunks[Math.floor(rng() * chunks.length)];
      if (arr.length - i - sz < 4) sz = arr.length - i;
      const part = arr.slice(i, i + sz);
      const t = part.reduce((s, v) => s + v, 0) / part.length;
      list.push({ id: id++, color: +c, ammo: sz, t: t + rng() * noise });
      i += sz;
    }
  }
  list.sort((a, b) => a.t - b.t);
  let nl = lvl < 2 ? 2 : lvl < 8 ? 3 : 4;
  nl = Math.max(1, Math.min(nl, list.length));
  const lanes = Array.from({ length: nl }, () => []);
  list.forEach((c, i) => lanes[i % nl].push(c));
  return lanes;
}

function buildPath(W, H) {
  const p = [{ c: 'BL' }];
  for (let x = 0; x < W; x++) p.push({ side: 'B', k: x });
  p.push({ c: 'BR' });
  for (let y = H - 1; y >= 0; y--) p.push({ side: 'R', k: y });
  p.push({ c: 'TR' });
  for (let x = W - 1; x >= 0; x--) p.push({ side: 'T', k: x });
  p.push({ c: 'TL' });
  for (let y = 0; y < H; y++) p.push({ side: 'L', k: y });
  return p;
}
const ANG = { B: -Math.PI / 2, R: Math.PI, T: Math.PI / 2, L: 0, BL: -Math.PI / 4, BR: -3 * Math.PI / 4, TR: 3 * Math.PI / 4, TL: Math.PI / 4 };

// ---------- Состояние ----------
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const $ = id => document.getElementById(id);
let DPR = 1, VW = 0, VH = 0;
const L = {};
let S = null;
let hits = [];
const BELT_CAP = 5;
let soundOn = localStorage.getItem('cb_sound') !== '0';
let level = parseInt(localStorage.getItem('cb_level') || '0', 10) || 0;
let time = 0;

function loadLevel(lv) {
  level = lv;
  localStorage.setItem('cb_level', String(lv));
  const rng = rngFrom(lv * 31 + 7);
  const isArt = lv < ARTS.length;
  const data = isArt ? parseArt(ARTS[lv].art) : genArt(lv);
  const grid = data.grid;
  let total = 0; grid.forEach(r => r.forEach(v => total += v ? 1 : 0));
  S = {
    W: data.W, H: data.H, grid, total, remaining: total,
    name: isArt ? ARTS[lv].name : 'Пиксель-арт',
    lanes: makeCannons(grid, data.W, data.H, lv, rng),
    slots: new Array(5).fill(null),
    belt: [], bullets: [], particles: [], popups: [],
    path: buildPath(data.W, data.H),
    status: 'play', continued: false, toast: null, winT: 0,
  };
  S.speed = Math.max(9, S.path.length / 6.5);
  $('lvl').textContent = `Уровень ${lv + 1} · ${S.name}`;
  updateProgress();
  hideOverlay();
  resize();
  showToast(`Уровень ${lv + 1}`);
}

function updateProgress() {
  $('prog').style.width = (100 * (1 - S.remaining / S.total)).toFixed(1) + '%';
}

function showToast(text) { S.toast = { text, t: 1.6 }; }

// ---------- Звук ----------
let actx = null;
function beep(freq, dur = 0.06, type = 'square', vol = 0.04) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    const t = actx.currentTime;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(actx.destination);
    o.start(t); o.stop(t + dur);
  } catch (e) { /* ignore */ }
}
function vibrate(ms) { if (soundOn && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

// ---------- Раскладка ----------
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 3);
  VW = window.innerWidth; VH = window.innerHeight;
  canvas.width = Math.round(VW * DPR); canvas.height = Math.round(VH * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (S) computeLayout();
}

function computeLayout() {
  const hudH = 70, pad = 10;
  const slotN = S.slots.length;
  const unit = Math.max(34, Math.min(62, (VW - 2 * pad) / Math.max(slotN, 5) - 10, VH * 0.075));
  L.unit = unit;
  L.lanesH = 3 * (unit * 0.85 + 6) + 24;
  L.slotsH = unit + 22;
  const boardTop = hudH;
  const boardBottom = VH - L.lanesH - L.slotsH - 8;
  const availH = boardBottom - boardTop, availW = VW - 2 * pad;
  const m = Math.max(20, unit * 0.62);
  let c = Math.floor(Math.min((availW - 2 * m) / S.W, (availH - 2 * m) / S.H));
  c = Math.max(4, Math.min(c, 40));
  L.cell = c; L.m = m;
  L.bw = c * S.W; L.bh = c * S.H;
  L.bx = Math.round((VW - L.bw) / 2);
  L.by = Math.round(boardTop + m + (availH - 2 * m - L.bh) / 2);
  L.slotsY = boardBottom + 10;
  L.lanesY = L.slotsY + L.slotsH;
}

function nodeXY(i) {
  const n = S.path[i % S.path.length];
  const l = L.bx - L.m, r = L.bx + L.bw + L.m, t = L.by - L.m, b = L.by + L.bh + L.m, c = L.cell;
  switch (n.c) {
    case 'BL': return [l, b];
    case 'BR': return [r, b];
    case 'TR': return [r, t];
    case 'TL': return [l, t];
  }
  switch (n.side) {
    case 'B': return [L.bx + (n.k + 0.5) * c, b];
    case 'R': return [r, L.by + (n.k + 0.5) * c];
    case 'T': return [L.bx + (n.k + 0.5) * c, t];
    default: return [l, L.by + (n.k + 0.5) * c];
  }
}
function beltXY(s) {
  const i = Math.floor(s), f = s - i;
  const a = nodeXY(i), b = nodeXY(i + 1);
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
function beltAngle(s) {
  const n = S.path[Math.floor(s) % S.path.length];
  return ANG[n.c || n.side];
}
function cellCenter(x, y) { return [L.bx + (x + 0.5) * L.cell, L.by + (y + 0.5) * L.cell]; }

// ---------- Логика ----------
function firstHit(side, k) {
  const g = S.grid;
  if (side === 'B') { for (let y = S.H - 1; y >= 0; y--) if (g[y][k] > 0) return [k, y]; }
  else if (side === 'T') { for (let y = 0; y < S.H; y++) if (g[y][k] > 0) return [k, y]; }
  else if (side === 'R') { for (let x = S.W - 1; x >= 0; x--) if (g[k][x] > 0) return [x, k]; }
  else { for (let x = 0; x < S.W; x++) if (g[k][x] > 0) return [x, k]; }
  return null;
}

function canLaunch() {
  if (S.status !== 'play') return false;
  if (S.belt.length >= BELT_CAP) { showToast('Конвейер заполнен!'); beep(140, 0.12, 'sawtooth', 0.04); return false; }
  for (const b of S.belt) if (b.s < 1.3) return false;
  return true;
}

function launch(cannon, fromXY) {
  S.belt.push({ c: cannon, s: 0, last: 0, fx: fromXY[0], fy: fromXY[1], age: 0, recoil: 0 });
  beep(520, 0.08, 'triangle', 0.06);
  vibrate(8);
}

function tryFire(b, node) {
  const hit = firstHit(node.side, node.k);
  if (!hit) return;
  const [x, y] = hit;
  if (S.grid[y][x] !== b.c.color) return;
  S.grid[y][x] = -b.c.color;
  b.c.ammo--;
  b.recoil = 1;
  const [px, py] = beltXY(b.s);
  const [tx, ty] = cellCenter(x, y);
  const d = Math.hypot(tx - px, ty - py);
  S.bullets.push({ x0: px, y0: py, cx: x, cy: y, t: 0, dur: Math.min(0.28, Math.max(0.05, d / 1500)), color: b.c.color });
  beep(700 + Math.random() * 300, 0.04, 'square', 0.025);
  if (b.c.ammo <= 0) {
    b.dead = true;
    burst(px, py, COL[b.c.color], 14, 1.4);
    beep(300, 0.12, 'triangle', 0.05);
  }
}

function burst(x, y, color, n, power = 1) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (60 + Math.random() * 180) * power;
    S.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: 0, max: 0.4 + Math.random() * 0.4, color, size: 2 + Math.random() * Math.max(2, L.cell * 0.3) });
  }
}

function freeSlot() { return S.slots.indexOf(null); }

function update(dt) {
  time += dt;
  if (S.toast) { S.toast.t -= dt; if (S.toast.t <= 0) S.toast = null; }

  if (S.status === 'play') {
    const P = S.path.length;
    for (const b of S.belt) {
      if (S.status !== 'play') break;
      if (b.dead) continue;
      b.age += dt;
      b.recoil = Math.max(0, b.recoil - dt * 8);
      b.s += S.speed * dt;
      const node = Math.min(Math.floor(b.s), P);
      while (b.last < node && !b.dead) {
        b.last++;
        if (b.last < P) { const n = S.path[b.last]; if (n.side) tryFire(b, n); }
      }
      if (!b.dead && b.s >= P) {
        b.done = true;
        const i = freeSlot();
        if (i >= 0) { S.slots[i] = b.c; beep(330, 0.08, 'triangle', 0.05); }
        else { S.lostCannon = b.c; lose(); }
      }
    }
    S.belt = S.belt.filter(b => !b.dead && !b.done);
  }

  for (const bl of S.bullets) {
    bl.t += dt;
    if (bl.t >= bl.dur && !bl.hit) {
      bl.hit = true;
      S.grid[bl.cy][bl.cx] = 0;
      S.remaining--;
      const [x, y] = cellCenter(bl.cx, bl.cy);
      burst(x, y, COL[bl.color], 6);
    }
  }
  if (S.bullets.some(b => b.hit)) { S.bullets = S.bullets.filter(b => !b.hit); updateProgress(); }

  for (const p of S.particles) {
    p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.vx *= 0.98;
  }
  S.particles = S.particles.filter(p => p.life < p.max);

  if (S.status === 'play' && S.remaining === 0 && S.bullets.length === 0) win();
  if (S.status === 'win') {
    S.winT += dt;
    if (Math.random() < 0.5) {
      S.particles.push({ x: Math.random() * VW, y: -10, vx: (Math.random() - 0.5) * 80, vy: 100 + Math.random() * 150, life: 0, max: 2.5, color: COL[1 + Math.floor(Math.random() * (COL.length - 1))], size: 5 + Math.random() * 5 });
    }
  }
}

function win() {
  S.status = 'win';
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.18, 'triangle', 0.06), i * 110));
  vibrate(40);
  localStorage.setItem('cb_level', String(level + 1));
  setTimeout(() => {
    if (S.status !== 'win') return;
    showOverlay('Отлично! 🎉', `Уровень ${level + 1} пройден`, [
      { label: 'Дальше ▶', fn: () => loadLevel(level + 1) },
    ]);
  }, 900);
}

function lose() {
  if (S.status !== 'play') return;
  S.status = 'lose';
  beep(200, 0.25, 'sawtooth', 0.05); setTimeout(() => beep(140, 0.35, 'sawtooth', 0.05), 200);
  vibrate([30, 40, 30]);
  const btns = [];
  if (!S.continued) btns.push({ label: '+1 слот и продолжить', cls: 'alt', fn: continueGame });
  btns.push({ label: 'Начать заново', fn: () => loadLevel(level) });
  setTimeout(() => showOverlay('Нет места!', 'Пушке с зарядами некуда вернуться — все слоты заняты.', btns), 500);
}

function continueGame() {
  S.continued = true;
  S.slots.push(S.lostCannon || null);
  S.lostCannon = null;
  S.status = 'play';
  computeLayout();
  hideOverlay();
}

// ---------- Отрисовка ----------
function rrect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function drawCannon(x, y, size, color, ammo, ang, recoil = 0, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  const hex = COL[color];
  const s = size;
  // ствол
  ctx.save();
  ctx.rotate(ang);
  const bl = s * 0.62 - recoil * s * 0.15;
  ctx.fillStyle = shade(hex, -0.45);
  rrect(0, -s * 0.15, bl, s * 0.3, s * 0.08); ctx.fill();
  ctx.fillStyle = shade(hex, -0.25);
  rrect(bl - s * 0.1, -s * 0.19, s * 0.14, s * 0.38, s * 0.05); ctx.fill();
  ctx.restore();
  // корпус
  ctx.fillStyle = 'rgba(0,0,0,.3)';
  rrect(-s / 2, -s / 2 + s * 0.08, s, s, s * 0.28); ctx.fill();
  ctx.fillStyle = shade(hex, -0.3);
  rrect(-s / 2, -s / 2, s, s, s * 0.28); ctx.fill();
  ctx.fillStyle = hex;
  rrect(-s / 2 + s * 0.06, -s / 2 + s * 0.04, s * 0.88, s * 0.84, s * 0.24); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.28)';
  rrect(-s / 2 + s * 0.14, -s / 2 + s * 0.1, s * 0.72, s * 0.22, s * 0.11); ctx.fill();
  // число
  ctx.font = `900 ${Math.round(s * 0.44)}px system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(2, s * 0.09); ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineJoin = 'round';
  ctx.strokeText(String(ammo), 0, s * 0.04);
  ctx.fillStyle = '#fff';
  ctx.fillText(String(ammo), 0, s * 0.04);
  ctx.restore();
}

function render() {
  ctx.clearRect(0, 0, VW, VH);
  hits = [];
  const c = L.cell;

  // конвейер
  const l = L.bx - L.m, t = L.by - L.m, w = L.bw + 2 * L.m, h = L.bh + 2 * L.m;
  ctx.lineWidth = L.m * 1.05;
  ctx.strokeStyle = '#141833';
  rrect(l, t, w, h, L.m * 0.5); ctx.stroke();
  ctx.lineWidth = L.m * 0.82;
  ctx.strokeStyle = '#2a3168';
  rrect(l, t, w, h, L.m * 0.5); ctx.stroke();
  ctx.save();
  ctx.setLineDash([4, 12]);
  ctx.lineDashOffset = -time * S.speed * c * 0.6;
  ctx.lineWidth = L.m * 0.55;
  ctx.strokeStyle = 'rgba(255,255,255,.07)';
  rrect(l, t, w, h, L.m * 0.5); ctx.stroke();
  ctx.restore();

  // подложка поля
  ctx.fillStyle = 'rgba(0,0,0,.25)';
  rrect(L.bx - 4, L.by - 4, L.bw + 8, L.bh + 8, 8); ctx.fill();

  // пиксели
  const gap = c >= 10 ? 1 : 0;
  for (let y = 0; y < S.H; y++) for (let x = 0; x < S.W; x++) {
    const v = S.grid[y][x];
    if (!v) continue;
    const col = COL[Math.abs(v)];
    const px = L.bx + x * c, py = L.by + y * c;
    ctx.fillStyle = col;
    ctx.fillRect(px + gap, py + gap, c - gap * 2, c - gap * 2);
    if (c >= 8) {
      ctx.fillStyle = 'rgba(255,255,255,.22)';
      ctx.fillRect(px + gap, py + gap, c - gap * 2, Math.max(1, c * 0.18));
      ctx.fillStyle = 'rgba(0,0,0,.18)';
      ctx.fillRect(px + gap, py + c - gap - Math.max(1, c * 0.16), c - gap * 2, Math.max(1, c * 0.16));
    }
    if (v < 0) { ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(px, py, c, c); }
  }

  // счётчик конвейера
  const [sx, sy] = nodeXY(0);
  ctx.font = `800 ${Math.round(L.m * 0.42)}px system-ui, sans-serif`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = S.belt.length >= BELT_CAP ? '#ff7676' : 'rgba(255,255,255,.55)';
  ctx.fillText(`${S.belt.length}/${BELT_CAP}`, sx + L.m * 0.6, sy + L.m * 0.02);

  // пушки на конвейере
  const bs = L.m * 0.9;
  for (const b of S.belt) {
    let [x, y] = beltXY(b.s);
    const k = Math.min(1, b.age / 0.15);
    if (k < 1) { const e = 1 - Math.pow(1 - k, 3); x = b.fx + (x - b.fx) * e; y = b.fy + (y - b.fy) * e; }
    drawCannon(x, y, bs, b.c.color, b.c.ammo, beltAngle(b.s), b.recoil);
  }

  // снаряды
  for (const bl of S.bullets) {
    const [tx, ty] = cellCenter(bl.cx, bl.cy);
    const k = Math.min(1, bl.t / bl.dur);
    const x = bl.x0 + (tx - bl.x0) * k, y = bl.y0 + (ty - bl.y0) * k;
    const r = Math.max(3, c * 0.3);
    ctx.fillStyle = shade(COL[bl.color], -0.4);
    ctx.beginPath(); ctx.arc(x, y, r + 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COL[bl.color];
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  // слоты
  const u = L.unit, n = S.slots.length, sg = 8;
  const slotW = Math.min(u, (VW - 20 - (n - 1) * sg) / n);
  let x0 = (VW - (n * slotW + (n - 1) * sg)) / 2;
  const slotY = L.slotsY;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (slotW + sg);
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    rrect(x, slotY, slotW, slotW, slotW * 0.25); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 2;
    rrect(x + 1, slotY + 1, slotW - 2, slotW - 2, slotW * 0.25); ctx.stroke();
    const cn = S.slots[i];
    if (cn) {
      drawCannon(x + slotW / 2, slotY + slotW / 2, slotW * 0.8, cn.color, cn.ammo, -Math.PI / 2);
      hits.push({ x, y: slotY, w: slotW, h: slotW, kind: 'slot', i, cx: x + slotW / 2, cy: slotY + slotW / 2 });
    }
  }

  // очереди
  const nl = S.lanes.length;
  const laneW = Math.min(VW / nl, u * 1.9);
  const lx0 = (VW - laneW * nl) / 2;
  const top = L.lanesY;
  ctx.fillStyle = 'rgba(255,255,255,.04)';
  for (let j = 0; j < nl; j++) {
    rrect(lx0 + j * laneW + 4, top - 4, laneW - 8, VH - top + 20, 14); ctx.fill();
  }
  for (let j = 0; j < nl; j++) {
    const lane = S.lanes[j];
    const cx = lx0 + j * laneW + laneW / 2;
    let y = top + 4;
    for (let k = 0; k < Math.min(3, lane.length); k++) {
      const sz = k === 0 ? u * 0.95 : u * 0.72;
      const cy = y + sz / 2;
      drawCannon(cx, cy, sz, lane[k].color, lane[k].ammo, -Math.PI / 2, 0, k === 0 ? 1 : 0.55);
      if (k === 0) hits.push({ x: cx - laneW / 2, y: y - 6, w: laneW, h: sz + 12, kind: 'lane', i: j, cx, cy });
      y += sz + 6;
    }
    if (lane.length > 3) {
      ctx.font = `700 ${Math.round(u * 0.28)}px system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.fillText(`+${lane.length - 3}`, cx, y - 2);
    }
  }

  // частицы
  for (const p of S.particles) {
    ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // тост
  if (S.toast) {
    const a = Math.min(1, S.toast.t * 3);
    ctx.globalAlpha = a;
    ctx.font = `900 ${Math.round(Math.min(30, VW * 0.07))}px system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineJoin = 'round';
    const ty = L.by + L.bh / 2;
    ctx.strokeText(S.toast.text, VW / 2, ty);
    ctx.fillStyle = '#fff'; ctx.fillText(S.toast.text, VW / 2, ty);
    ctx.globalAlpha = 1;
  }
}

// ---------- Ввод ----------
canvas.addEventListener('pointerdown', e => {
  if (!S || S.status !== 'play') return;
  const x = e.clientX, y = e.clientY;
  for (const h of hits) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      if (!canLaunch()) return;
      if (h.kind === 'lane') {
        const cn = S.lanes[h.i].shift();
        if (cn) launch(cn, [h.cx, h.cy]);
      } else {
        const cn = S.slots[h.i];
        if (cn) { S.slots[h.i] = null; launch(cn, [h.cx, h.cy]); }
      }
      return;
    }
  }
});

$('btnRestart').addEventListener('click', () => {
  if (S.status === 'win') return;
  loadLevel(level);
});
function syncSoundBtn() { $('btnSound').textContent = soundOn ? '🔊' : '🔇'; }
$('btnSound').addEventListener('click', () => {
  soundOn = !soundOn; localStorage.setItem('cb_sound', soundOn ? '1' : '0'); syncSoundBtn();
});
syncSoundBtn();

// ---------- Оверлей ----------
function showOverlay(title, text, buttons) {
  $('ovTitle').textContent = title;
  $('ovText').textContent = text;
  const box = $('ovBtns'); box.innerHTML = '';
  for (const b of buttons) {
    const el = document.createElement('button');
    el.textContent = b.label; if (b.cls) el.className = b.cls;
    el.addEventListener('click', b.fn);
    box.appendChild(el);
  }
  $('overlay').classList.remove('hidden');
}
function hideOverlay() { $('overlay').classList.add('hidden'); }

// ---------- Цикл ----------
window.addEventListener('resize', resize);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}
loadLevel(level);
requestAnimationFrame(frame);

// для отладки
window.__cb = { get S() { return S; }, loadLevel, tick: dt => update(dt) };
})();
