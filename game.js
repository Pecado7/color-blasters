(() => {
'use strict';

// ============================================================
// PALETTE (soft vibrant toy-block colors matching screenshots)
// ============================================================
const PALETTE = {
  R: '#ff4e63', // coral red
  O: '#ff9638', // tangerine orange
  Y: '#ffd93b', // sunny yellow
  G: '#44d966', // bright green
  g: '#1ea355', // forest green
  B: '#3b7bff', // royal blue
  b: '#3cc8ff', // sky cyan
  T: '#12a89d', // teal
  P: '#9a66ff', // lavender purple
  K: '#ff70b8', // bubblegum pink
  W: '#f7f8fc', // crisp white
  C: '#f5e6c8', // warm cream
  N: '#9c5c2b', // chocolate brown
  D: '#2d3345', // dark slate/black
  S: '#ffd0a6', // peach skin
  A: '#507287', // slate blue-grey
};
const KEYS = Object.keys(PALETTE);
const COL = [null, ...KEYS.map(k => PALETTE[k])];
const IDX = {}; KEYS.forEach((k, i) => { IDX[k] = i + 1; });

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function shadeHex(hex, f) {
  let [r, g, b] = hexToRgb(hex);
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
const SHADE_CACHE = {};
function getShades(ci) {
  if (!SHADE_CACHE[ci]) {
    const h = COL[ci];
    SHADE_CACHE[ci] = {
      base: h,
      top: shadeHex(h, 0.20),
      right: shadeHex(h, -0.02),
      left: shadeHex(h, -0.26),
      dark: shadeHex(h, -0.42),
      hi: shadeHex(h, 0.45),
    };
  }
  return SHADE_CACHE[ci];
}

// ============================================================
// HANDCRAFTED PIXEL ARTS (Levels 1-12, incl. Bus & Penguin!)
// ============================================================
const ARTS = [
  { name: 'Автобус', h: 5, grid: [
    'bbbbbbbbbb',
    'bYYYYYYYYb',
    'bYbbYbbYYb',
    'bYYYYYYYYb',
    'bYYYYYWWYb',
    'bOOOOOOOOO',
    'bOOOOOOOOO',
    'bDDYYYYDDb',
    'bDDbbbbDDb',
    'bbbbbbbbbb',
  ]},
  { name: 'Пингвин', h: 5, grid: [
    'bbbbbbbbbb',
    'bbbDDDDbbb',
    'bbDDDDDDbb',
    'bbDWDDWDbb',
    'bbDDWWDDbb',
    'bbDDOODDbb',
    'bDDWWWWDDb',
    'bDDWWWWDDb',
    'bbDDWWDDbb',
    'bbOODDOObb',
  ]},
  { name: 'Воздушный шар', h: 6, grid: [
    'bbbbBBBBBBBB',
    'bbbBRRYYRRBb',
    'bbBRRYYYYRRB',
    'bbBWWYYWWYYB',
    'bbBWWYYWWYYB',
    'bbbBYYYYYYBb',
    'bWWbbBYYBbbW',
    'WWWWWbNNbWWW',
    'bbAAAANNNAAA',
    'bAAAAWAAWAAA',
    'AAAAWWWWAAAA',
    'AAAAAAAAAAAA',
  ]},
  { name: 'Кролик', h: 6, grid: [
    'bbWWbbbbWWbb',
    'bWKWWbbWWKWb',
    'bWKWWbbWWKWb',
    'bbWWWWWWWWbb',
    'bWWWDWWWDWWb',
    'bWWWWKKWWWWb',
    'PWWOOOOOOWWP',
    'PPWWWWWWWWPP',
    'PPbWWWWWWbPP',
    'PPbbWWWWbbPP',
    'PPPPPPPPPPPP',
    'PPPPPPPPPPPP',
  ]},
  { name: 'Сердце', h: 5, grid: [
    'CCRRCCCCRRCC',
    'CRRRRCRRRRRC',
    'CRKRRRRRRRRC',
    'CKKRRRRRRRRC',
    'CRRRRRRRRRRC',
    'CCRRRRRRRRCC',
    'CCCRRRRRRCCC',
    'CCCCRRRRCCCC',
    'CCCCCRRCCCCC',
    'CCCCCCCCCCCC',
  ]},
  { name: 'Уточка', h: 6, grid: [
    'bbbbbbbbbbbb',
    'bbbYYYYYYbbb',
    'bbYYYYYYYYbb',
    'bbYYDYYYYYbb',
    'bOOOYYYYYYbb',
    'bbbYYYYYYYbb',
    'bbbYYYYOOYbb',
    'bbYYYYYYYYYb',
    'TTYYYYYYYYTT',
    'TTTTYYYYTTTT',
    'TTTTTTTTTTTT',
    'bbbbbbbbbbbb',
  ]},
  { name: 'Грибок', h: 6, grid: [
    'GGGGGGGGGGGG',
    'GGGGRRRRGGGG',
    'GGRRWWRRRRGG',
    'GRRWWWWRRRRG',
    'GRWWWWRRWWRG',
    'GRRRRRRRRRRG',
    'GGRRRRRRRRGG',
    'GGGSSSSSSGGG',
    'GGGSDSSDSGGG',
    'GGGSSSSSSGGG',
    'GGGGGGGGGGGG',
    'gggggggggggg',
  ]},
  { name: 'Котик', h: 6, grid: [
    'CCDDCCCCDDCC',
    'CCDODCCDODCC',
    'CCDOODDOODCC',
    'CCDOOOOOODCC',
    'CDOOGDOOGDOC',
    'CDOOOOOOOODC',
    'CDOOOKKOOODC',
    'CDWOOOOOOWDC',
    'CCDWODDOWDCC',
    'CCCDDDDDDCCC',
    'CCCCCCCCCCCC',
    'PPPPPPPPPPPP',
  ]},
  { name: 'Домик', h: 6, grid: [
    'bbbbbbbbbbbb',
    'bbbbRRRRbbbb',
    'bbbRRRRRRbbb',
    'bbRRRRRRRRbb',
    'bRRRRRRRRRRb',
    'bbCCCCCCCCbb',
    'bbCbbCCbbCbb',
    'bbCbbCCbbCbb',
    'bbCCCCNNCCbb',
    'bbCCCCNNCCbb',
    'GGGGGGGGGGGG',
    'gggggggggggg',
  ]},
  { name: 'Осьминог', h: 6, grid: [
    'bCCbbbbbbCCb',
    'CCCbKKKKbCCC',
    'CCbKKKKKKbCC',
    'CCbKDKKDKbCC',
    'CCbKKKKKKbCC',
    'CCbKCCCCKbCC',
    'bCCKbKKbKCCb',
    'TTKbKbKbKTTT',
    'TTKKbKKbKTTT',
    'TTTggggggTTT',
    'TTTTggggTTTT',
    'TTTTTTTTTTTT',
  ]},
  { name: 'Ракета', h: 6, grid: [
    'DDDDDDDDDDDD',
    'DDDDDRRDDDDD',
    'DDDDRRRRDDDD',
    'DDDDWWWWDDDD',
    'DDDDWbbWDDDD',
    'DDDDWWWWDDDD',
    'DDDDRWWWRDDD',
    'DDDRRWWWRRDD',
    'DDDRDWWWDDRD',
    'DDDDDYYDDDDD',
    'DDDDDOODDDDD',
    'DDDDDDDDDDDD',
  ]},
  { name: 'Пицца', h: 6, grid: [
    'CCCCCCCCCCCC',
    'CCNNNNNNNNCC',
    'CCNOOOOOONCC',
    'CCNYYYYYYNCC',
    'CCCYRYYRYCCC',
    'CCCYYYYYYCCC',
    'CCCCYGRYCCCC',
    'CCCCYYYYCCCC',
    'CCCCCYYCCCCC',
    'CCCCCYYCCCCC',
    'CCCCCCCCCCCC',
    'CCCCCCCCCCCC',
  ]},
];

// Procedural colorful patterns after level 12
function generateProcArt(lvl) {
  const seed = lvl * 7919 + 1337;
  let s = seed >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const pool = ['R', 'O', 'Y', 'G', 'B', 'b', 'T', 'P', 'K', 'C', 'W'];
  const picked = [];
  while (picked.length < 5 + (lvl % 2)) {
    const k = pool[(rand() * pool.length) | 0];
    if (!picked.includes(k)) picked.push(k);
  }
  const N = 12;
  const grid = [];
  const bg = picked[0];
  for (let x = 0; x < N; x++) {
    let row = '';
    for (let y = 0; y < N; y++) {
      const mx = Math.min(x, N - 1 - x);
      const my = Math.min(y, N - 1 - y);
      const d = Math.hypot(x - (N - 1) / 2, y - (N - 1) / 2);
      const mode = lvl % 3;
      let ch = bg;
      if (mode === 0) ch = picked[(Math.floor(d * 1.15)) % picked.length];
      else if (mode === 1) ch = picked[(mx + my) % picked.length];
      else ch = picked[(Math.min(mx, my) + ((x + y) % 2)) % picked.length];
      row += ch;
    }
    grid.push(row);
  }
  return { name: `Узор #${lvl}`, h: 6, grid };
}

// ============================================================
// SEEDED RNG
// ============================================================
function makeRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// ============================================================
// AUDIO (Web Audio API — zero assets, clean playful foley)
// ============================================================
let audioCtx = null;
let soundOn = true;
try { soundOn = localStorage.getItem('cbv_sound') !== '0'; } catch (e) {}

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}
function playTone(freq, dur, type = 'sine', vol = 0.08, slide = 0) {
  const ac = ensureAudio();
  if (!ac) return;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(ac.destination);
  o.start(t); o.stop(t + dur);
}
function sfxLaunch() { playTone(320, 0.11, 'triangle', 0.11, 260); }
function sfxHit(combo = 0) {
  const f = 420 + Math.min(combo, 20) * 18 + Math.random() * 40;
  playTone(f, 0.055, 'sine', 0.045, 90);
}
function sfxDone() {
  playTone(523, 0.12, 'triangle', 0.09, 0);
  setTimeout(() => playTone(659, 0.14, 'triangle', 0.09, 0), 55);
}
function sfxIce() { playTone(1200, 0.1, 'sine', 0.07, -500); }
function sfxBooster() {
  playTone(300, 0.16, 'sawtooth', 0.05, 620);
  setTimeout(() => playTone(740, 0.18, 'triangle', 0.08, 220), 70);
}
function sfxWin() {
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.28, 'triangle', 0.1), i * 90));
}
function sfxLose() {
  [330, 294, 247, 196].forEach((f, i) => setTimeout(() => playTone(f, 0.24, 'sawtooth', 0.06), i * 110));
}
function sfxError() { playTone(160, 0.1, 'square', 0.05, -40); }

// ============================================================
// GAME STATE
// ============================================================
const BASE_SLOTS = 6;
const MAX_SLOTS = 7;

let level = 1;
try { level = Math.max(1, parseInt(localStorage.getItem('cbv_level') || '1', 10)); } catch (e) {}

let W = 10, D = 10, H = 5;
let voxels = []; // flat Uint8Array size W*D*H: (x*D + y)*H + z
let totalVoxels = 0;
let remainingVoxels = 0;
let stars = 0;

let slots = []; // array of slot objects { cannon, recoil, cd, lastTarget }
let maxSlots = BASE_SLOTS;

let qCols = 6, qRows = 4;
let queue = []; // queue[c][r], r=0 is TOP (front/accessible)
let totalCannons = 0;
let clearedCannons = 0;

let boosters = { fan: 2, pick: 2, slot: 1 };
let bullets = [];
let particles = [];
let floatingPop = [];
let flyingCannons = [];

let status = 'play'; // 'play' | 'win' | 'lose'
let zoomedOut = false;
let zoomLerp = 0;
let hitCombo = 0;
let lastHitTime = 0;
let deadlockTimer = 0;
let shakeTime = 0;
let timeSec = 0;
let lastFrame = 0;

let layout = {};

// ============================================================
// VOXEL HELPERS
// ============================================================
function vIdx(x, y, z) { return (x * D + y) * H + z; }
function getV(x, y, z) {
  if (x < 0 || x >= W || y < 0 || y >= D || z < 0 || z >= H) return 0;
  return voxels[vIdx(x, y, z)];
}
function setV(x, y, z, c) { voxels[vIdx(x, y, z)] = c; }

// Exposed on the front-right face (+y facing the cannons)
function getExposedFront(x, z) {
  for (let y = D - 1; y >= 0; y--) {
    const c = getV(x, y, z);
    if (c) return { x, y, z, c };
  }
  return null;
}

function getExposedMap() {
  const byColor = {};
  const list = [];
  for (let x = 0; x < W; x++) {
    for (let z = 0; z < H; z++) {
      const v = getExposedFront(x, z);
      if (v) {
        list.push(v);
        if (!byColor[v.c]) byColor[v.c] = [];
        byColor[v.c].push(v);
      }
    }
  }
  return { byColor, list };
}

function findBestTarget(color, slotIdx) {
  // Prefer exposed voxels near the slot's x position and higher z for juicy top-down peeling
  const targetX = (W - 1) - (slotIdx / Math.max(1, maxSlots - 1)) * (W - 1);
  let best = null;
  let bestScore = Infinity;
  for (let x = 0; x < W; x++) {
    for (let z = H - 1; z >= 0; z--) {
      const v = getExposedFront(x, z);
      if (v && v.c === color) {
        // Favor closest y (front-most) + aligned x + slightly higher z
        const score = (D - 1 - v.y) * 2.4 + Math.abs(x - targetX) * 0.9 + (H - 1 - z) * 0.25;
        if (score < bestScore) {
          bestScore = score;
          best = v;
        }
      }
    }
  }
  return best;
}

// ============================================================
// LEVEL BUILDER (Guaranteed exact ammo + fair queue ordering)
// ============================================================
function buildLevel(lvl) {
  const art = lvl <= ARTS.length ? ARTS[lvl - 1] : generateProcArt(lvl);
  const grid = art.grid;
  W = grid.length;
  D = grid[0].length;
  H = art.h || 5;
  voxels = new Uint8Array(W * D * H);

  totalVoxels = 0;
  const colorTotals = {};
  // Also track average y-depth (higher y = closer to front = earlier exposed!)
  const colorDepthSum = {};

  for (let x = 0; x < W; x++) {
    const row = grid[x];
    for (let y = 0; y < D; y++) {
      const ch = row[y];
      const ci = IDX[ch] || IDX.C;
      for (let z = 0; z < H; z++) {
        setV(x, y, z, ci);
        totalVoxels++;
        colorTotals[ci] = (colorTotals[ci] || 0) + 1;
        colorDepthSum[ci] = (colorDepthSum[ci] || 0) + y;
      }
    }
  }
  remainingVoxels = totalVoxels;

  // Build cannons per color with exact ammo matching totalVoxels
  const rng = makeRng(lvl * 48271 + 911);
  const colors = Object.keys(colorTotals).map(Number);

  // Sort colors by how front-exposed they are (avg y desc)
  colors.sort((a, b) => (colorDepthSum[b] / colorTotals[b]) - (colorDepthSum[a] / colorTotals[a]));

  // Target total number of cannons depending on level
  const targetCannons = Math.min(42, Math.max(18, Math.round(totalVoxels / (lvl <= 2 ? 22 : 24))));
  const allCannons = [];
  let nextId = 1;

  // First, split each color into well-sized chunks
  const rawPerColor = [];
  let totalChunks = 0;
  for (const ci of colors) {
    const tot = colorTotals[ci];
    const desired = Math.max(1, Math.round((tot / totalVoxels) * targetCannons));
    rawPerColor.push({ ci, tot, count: Math.min(tot, desired) });
    totalChunks += Math.min(tot, desired);
  }
  // Cap/trim to fit nicely in grid
  const maxGridCols = lvl <= 2 ? 6 : 7;
  const maxRows = lvl <= 2 ? 4 : lvl <= 5 ? 5 : 6;
  const maxCells = maxGridCols * maxRows;
  while (totalChunks > maxCells) {
    let best = rawPerColor[0];
    for (const rc of rawPerColor) if (rc.count > best.count) best = rc;
    if (best.count <= 1) break;
    best.count--;
    totalChunks--;
  }

  for (const rc of rawPerColor) {
    const base = Math.floor(rc.tot / rc.count);
    let rem = rc.tot - base * rc.count;
    for (let i = 0; i < rc.count; i++) {
      const ammo = base + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
      // Earlier chunks have higher priority weight (front-most)
      const priority = (rc.ci && colorDepthSum[rc.ci] / colorTotals[rc.ci]) - i * 0.4 + (rng() - 0.5) * 1.8;
      allCannons.push({
        id: nextId++,
        color: rc.ci,
        ammo,
        maxAmmo: ammo,
        priority,
        mystery: false,
        ice: 0,
        linkId: 0,
      });
    }
  }

  // Sort by priority desc (front-most colors go toward top rows)
  allCannons.sort((a, b) => b.priority - a.priority);

  qCols = maxGridCols;
  qRows = Math.max(3, Math.ceil(allCannons.length / qCols));
  queue = Array.from({ length: qCols }, () => Array(qRows).fill(null));

  // Fill row by row from top (r=0 is accessible) with slight horizontal shuffle per row
  let idx = 0;
  for (let r = 0; r < qRows && idx < allCannons.length; r++) {
    const rowItems = [];
    for (let c = 0; c < qCols && idx < allCannons.length; c++) {
      rowItems.push(allCannons[idx++]);
    }
    // Shuffle within row so colors look natural & varied
    for (let i = rowItems.length - 1; i > 0; i--) {
      const j = (rng() * (i + 1)) | 0;
      [rowItems[i], rowItems[j]] = [rowItems[j], rowItems[i]];
    }
    for (let c = 0; c < rowItems.length; c++) {
      queue[c][r] = rowItems[c];
    }
  }

  // Add special mechanics starting Level 2+ (faithful to Color Blasters!)
  // 1. Mystery '?' cannons (in non-top rows; reveal when reaching top of column)
  if (lvl >= 2) {
    const mystCount = Math.min(8, 1 + Math.floor(lvl * 0.8));
    let placed = 0;
    for (let tries = 0; tries < 60 && placed < mystCount; tries++) {
      const c = (rng() * qCols) | 0;
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const cn = queue[c][r];
      if (cn && !cn.mystery && cn.ice === 0) {
        cn.mystery = true;
        placed++;
      }
    }
  }

  // 2. Link cannons (adjacent horizontal pairs bound by orange bracket)
  if (lvl >= 3) {
    const linkPairs = Math.min(3, Math.floor((lvl - 1) / 2));
    let nextLink = 1;
    let placed = 0;
    for (let tries = 0; tries < 60 && placed < linkPairs; tries++) {
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const c = (rng() * (qCols - 1)) | 0;
      const a = queue[c][r];
      const b = queue[c + 1][r];
      if (a && b && !a.linkId && !b.linkId && !a.mystery && !b.mystery && a.ice === 0 && b.ice === 0) {
        a.linkId = nextLink;
        b.linkId = nextLink;
        nextLink++;
        placed++;
      }
    }
  }

  // 3. Frozen / Iced cannons (with countdown 1..4)
  if (lvl >= 3) {
    const iceCount = Math.min(5, Math.floor((lvl - 1) / 2) + 1);
    let placed = 0;
    for (let tries = 0; tries < 60 && placed < iceCount; tries++) {
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const c = (rng() * qCols) | 0;
      const cn = queue[c][r];
      if (cn && cn.ice === 0 && !cn.linkId && !cn.mystery) {
        cn.ice = 1 + ((rng() * Math.min(4, 1 + Math.floor(lvl / 2))) | 0);
        placed++;
      }
    }
  }

  // Guarantee top row reveals nothing hidden
  for (let c = 0; c < qCols; c++) {
    const t = getTopCell(c);
    if (t && t.cannon.mystery) t.cannon.mystery = false;
  }

  totalCannons = allCannons.length;
  clearedCannons = 0;
  stars = 0;
  maxSlots = BASE_SLOTS;
  slots = Array(MAX_SLOTS).fill(null);
  boosters = { fan: 2, pick: 2, slot: 1 };
  bullets = [];
  particles = [];
  floatingPop = [];
  flyingCannons = [];
  status = 'play';
  deadlockTimer = 0;
  hitCombo = 0;
  zoomedOut = false;

  updateHud(art.name);
  hideOverlay();
  hideHint();
}

function getTopCell(col) {
  for (let r = 0; r < qRows; r++) {
    if (queue[col][r]) return { col, row: r, cannon: queue[col][r] };
  }
  return null;
}

function findLinkedPartner(col, row, linkId) {
  if (!linkId) return null;
  if (col > 0 && queue[col - 1][row] && queue[col - 1][row].linkId === linkId) {
    return { col: col - 1, row, cannon: queue[col - 1][row] };
  }
  if (col + 1 < qCols && queue[col + 1][row] && queue[col + 1][row].linkId === linkId) {
    return { col: col + 1, row, cannon: queue[col + 1][row] };
  }
  return null;
}

function countFreeSlots() {
  let n = 0;
  for (let i = 0; i < maxSlots; i++) if (!slots[i]) n++;
  return n;
}
function firstFreeSlot() {
  for (let i = 0; i < maxSlots; i++) if (!slots[i]) return i;
  return -1;
}

function uncoverColumn(col) {
  const top = getTopCell(col);
  if (top && top.cannon.mystery) {
    top.cannon.mystery = false;
    const p = cellCenter(col, top.row);
    spawnSparkles(p.x, p.y, COL[top.cannon.color], 10);
  }
}

function decrementIce() {
  let shattered = false;
  for (let c = 0; c < qCols; c++) {
    for (let r = 0; r < qRows; r++) {
      const cn = queue[c][r];
      if (cn && cn.ice > 0) {
        cn.ice--;
        if (cn.ice === 0) {
          shattered = true;
          const p = cellCenter(c, r);
          spawnSparkles(p.x, p.y, '#9be8ff', 14);
        }
      }
    }
  }
  if (shattered) sfxIce();
}

// ============================================================
// INTERACTION: Launching cannons & boosters
// ============================================================
function tryLaunchFromQueue(col) {
  if (status !== 'play') return false;
  const top = getTopCell(col);
  if (!top) return false;
  const cn = top.cannon;

  if (cn.ice > 0) {
    sfxError();
    showHint(`Лёд растает через ${cn.ice} ${cn.ice === 1 ? 'пушку' : 'пушки'}`);
    return false;
  }

  // Linked cannon handling
  if (cn.linkId) {
    const partner = findLinkedPartner(col, top.row, cn.linkId);
    if (partner) {
      const partnerTop = getTopCell(partner.col);
      if (!partnerTop || partnerTop.row !== partner.row) {
        sfxError();
        showHint('Сначала освободи соседнюю пушку в связке!');
        return false;
      }
      if (partner.cannon.ice > 0) {
        sfxError();
        showHint('Вторая пушка в связке ещё заморожена!');
        return false;
      }
      if (countFreeSlots() < 2) {
        sfxError();
        showHint('Для связки нужно 2 свободных слота!');
        return false;
      }
      launchSingle(col, top.row);
      launchSingle(partner.col, partner.row);
      sfxLaunch();
      return true;
    }
  }

  if (countFreeSlots() < 1) {
    sfxError();
    showHint('Нет свободных слотов! Нажми «+» или усилитель');
    return false;
  }
  launchSingle(col, top.row);
  sfxLaunch();
  return true;
}

function launchSingle(col, row) {
  const cn = queue[col][row];
  const si = firstFreeSlot();
  if (!cn || si < 0) return;

  queue[col][row] = null;
  cn.mystery = false;
  cn.linkId = 0;

  const from = cellCenter(col, row);
  const to = slotCenter(si);

  // Reserve slot immediately so rapid taps don't collide
  slots[si] = {
    cannon: cn,
    recoil: 0,
    cd: 0.08,
    arriving: 0.22,
    fromX: from.x,
    fromY: from.y,
    bob: Math.random() * Math.PI * 2,
    stuck: false,
  };
  uncoverColumn(col);
  deadlockTimer = 0;
}

function useExtraSlot() {
  if (status !== 'play') return;
  if (maxSlots >= MAX_SLOTS) {
    showHint('Дополнительный слот уже открыт!');
    return;
  }
  maxSlots = MAX_SLOTS;
  boosters.slot = 0;
  deadlockTimer = 0;
  sfxBooster();
  const p = slotCenter(MAX_SLOTS - 1);
  spawnSparkles(p.x, p.y, '#ffd93b', 18);
  showHint('Открыт 7-й слот!');
}

function useFanBooster() {
  if (status !== 'play') return;
  if (boosters.fan <= 0) {
    sfxError();
    showHint('Усилитель закончился');
    return;
  }
  const { list } = getExposedMap();
  if (!list.length) return;

  boosters.fan--;
  sfxBooster();
  shakeTime = 0.25;

  // Destroy up to 24 exposed front voxels (prioritizing colors blocking waiting cannons!)
  const waitingColors = new Set();
  for (let i = 0; i < maxSlots; i++) {
    if (slots[i] && slots[i].stuck) waitingColors.add(slots[i].cannon.color);
  }
  // Sort so we carve out blocking layers first
  const targets = list.slice(0, 26);
  let destroyed = 0;
  const colorUsed = {};
  for (const v of targets) {
    if (getV(v.x, v.y, v.z)) {
      destroyVoxel(v.x, v.y, v.z, v.c, true);
      colorUsed[v.c] = (colorUsed[v.c] || 0) + 1;
      destroyed++;
    }
  }
  // Keep total ammo mathematically consistent by deducting from matching active/queued cannons!
  reconcileAmmo(colorUsed);
  deadlockTimer = 0;
  showHint(`Веер сдул ${destroyed} вокселей!`);
}

function usePickBooster() {
  if (status !== 'play') return;
  if (boosters.pick <= 0) {
    sfxError();
    showHint('Усилитель закончился');
    return;
  }
  // Pick the most urgent color: waiting cannon in a slot, or most common exposed color
  let targetColor = 0;
  for (let i = 0; i < maxSlots; i++) {
    if (slots[i] && slots[i].cannon.ammo > 0) {
      if (slots[i].stuck) { targetColor = slots[i].cannon.color; break; }
      if (!targetColor) targetColor = slots[i].cannon.color;
    }
  }
  const { byColor } = getExposedMap();
  if (!targetColor) {
    let bestLen = 0;
    for (const c of Object.keys(byColor)) {
      if (byColor[c].length > bestLen) { bestLen = byColor[c].length; targetColor = +c; }
    }
  }
  if (!targetColor) return;

  boosters.pick--;
  sfxBooster();
  shakeTime = 0.22;

  // Blast up to 22 voxels of targetColor anywhere in the slab (peeling from front-right!)
  let blasted = 0;
  const maxBlast = 22;
  for (let y = D - 1; y >= 0 && blasted < maxBlast; y--) {
    for (let x = 0; x < W && blasted < maxBlast; x++) {
      for (let z = H - 1; z >= 0 && blasted < maxBlast; z--) {
        if (getV(x, y, z) === targetColor) {
          destroyVoxel(x, y, z, targetColor, true);
          blasted++;
        }
      }
    }
  }
  if (blasted > 0) {
    reconcileAmmo({ [targetColor]: blasted });
    deadlockTimer = 0;
    showHint(`Прицел убрал ${blasted} блоков!`);
  }
}

// Deduct booster-destroyed voxels from matching cannons (slots first, then queue) so total ammo stays exact
function reconcileAmmo(colorUsed) {
  for (const ck of Object.keys(colorUsed)) {
    const color = +ck;
    let left = colorUsed[ck];
    // 1. Active slots
    for (let i = 0; i < maxSlots && left > 0; i++) {
      const s = slots[i];
      if (s && s.cannon.color === color && s.cannon.ammo > 0) {
        const take = Math.min(left, s.cannon.ammo);
        s.cannon.ammo -= take;
        left -= take;
        if (s.cannon.ammo <= 0) finishSlot(i);
      }
    }
    // 2. Queue (bottom to top)
    for (let r = qRows - 1; r >= 0 && left > 0; r--) {
      for (let c = 0; c < qCols && left > 0; c++) {
        const cn = queue[c][r];
        if (cn && cn.color === color && cn.ammo > 0) {
          const take = Math.min(left, cn.ammo);
          cn.ammo -= take;
          left -= take;
          if (cn.ammo <= 0) {
            queue[c][r] = null;
            clearedCannons++;
            uncoverColumn(c);
          }
        }
      }
    }
  }
  if (remainingVoxels <= 0) triggerWin();
}

function destroyVoxel(x, y, z, color, big = false) {
  setV(x, y, z, 0);
  remainingVoxels--;
  stars++;

  const pt = isoToScreen(x + 0.5, y + 0.5, z + 0.5);
  const hex = COL[color];
  const n = big ? 7 : 4;
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = (big ? 90 : 55) + Math.random() * 110;
    particles.push({
      x: pt.x + (Math.random() - 0.5) * 6,
      y: pt.y + (Math.random() - 0.5) * 6,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 65 - Math.random() * 50,
      size: 3 + Math.random() * 4.5,
      color: i === 0 ? shadeHex(hex, 0.35) : hex,
      life: 0.35 + Math.random() * 0.25,
      maxLife: 0.6,
      cube: i < 2,
    });
  }
}

function spawnSparkles(x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const spd = 45 + Math.random() * 85;
    particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 20,
      size: 3 + Math.random() * 4,
      color,
      life: 0.4 + Math.random() * 0.25,
      maxLife: 0.65,
      cube: false,
    });
  }
}

function finishSlot(i) {
  const s = slots[i];
  if (!s) return;
  const p = slotCenter(i);
  spawnSparkles(p.x, p.y, COL[s.cannon.color], 14);
  slots[i] = null;
  clearedCannons++;
  sfxDone();
  decrementIce();
}

// ============================================================
// WIN / LOSE
// ============================================================
function triggerWin() {
  if (status !== 'play') return;
  status = 'win';
  sfxWin();
  level++;
  try { localStorage.setItem('cbv_level', String(level)); } catch (e) {}
  setTimeout(() => {
    showOverlay(
      'Уровень пройден!',
      `Все блоки уничтожены!\nСобрано звёзд: ${stars} ★`,
      [
        { label: `Уровень ${level} →`, cls: '', onClick: () => buildLevel(level) },
        { label: 'Переиграть', cls: 'alt', onClick: () => { level--; buildLevel(level); } },
      ]
    );
  }, 420);
}

function triggerLose() {
  if (status !== 'play') return;
  status = 'lose';
  sfxLose();
  showOverlay(
    'Слоты заполнены!',
    'Ни одна пушка не может дотянуться до блоков своего цвета.\nИспользуй усилитель или попробуй снова.',
    [
      ...(maxSlots < MAX_SLOTS ? [{
        label: '+1 слот (бесплатно)', cls: 'alt', onClick: () => {
          status = 'play';
          hideOverlay();
          useExtraSlot();
        }
      }] : []),
      { label: 'Заново', cls: '', onClick: () => buildLevel(level) },
    ]
  );
}

// ============================================================
// SIMULATION STEP
// ============================================================
function step(dt) {
  timeSec += dt;
  zoomLerp += ((zoomedOut ? 1 : 0) - zoomLerp) * Math.min(1, dt * 8);
  if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

  // Update active slots & firing
  let activeOccupied = 0;
  let anyCanFire = false;
  let anyInFlight = bullets.length > 0;

  if (status === 'play') {
    for (let i = 0; i < maxSlots; i++) {
      const s = slots[i];
      if (!s) continue;
      activeOccupied++;
      s.bob += dt * 4.5;
      if (s.recoil > 0) s.recoil = Math.max(0, s.recoil - dt * 5);

      if (s.arriving > 0) {
        s.arriving = Math.max(0, s.arriving - dt);
        anyCanFire = true;
        continue;
      }

      if (s.cannon.ammo <= 0) {
        finishSlot(i);
        continue;
      }

      const target = findBestTarget(s.cannon.color, i);
      s.stuck = !target;
      if (target) {
        anyCanFire = true;
        s.cd -= dt;
        if (s.cd <= 0) {
          // Rapid satisfying stream!
          s.cd = 0.068;
          s.recoil = 1;
          const from = slotCenter(i);
          const to = isoToScreen(target.x + 0.5, target.y + 0.5, target.z + 0.5);
          // Reserve the voxel immediately via hit on arrival or instant visual lock?
          // Better: shoot bullet targeting exact voxel; deduct voxel when hit or reserve it
          setV(target.x, target.y, target.z, 0); // reserve so 2 bullets don't waste ammo on same voxel
          s.cannon.ammo--;
          remainingVoxels--;
          stars++;

          bullets.push({
            fx: from.x - 8,
            fy: from.y - 10,
            tx: to.x,
            ty: to.y,
            vx: target.x,
            vy: target.y,
            vz: target.z,
            color: s.cannon.color,
            t: 0,
            dur: 0.14 + Math.hypot(to.x - from.x, to.y - from.y) * 0.00028,
            slotIdx: i,
          });
          if (s.cannon.ammo <= 0) {
            // Wait slightly for final bullet visual feel, finish next tick
          }
        }
      }
    }

    // Check win
    if (remainingVoxels <= 0 && bullets.length === 0) {
      for (let i = 0; i < maxSlots; i++) {
        if (slots[i] && slots[i].cannon.ammo <= 0) finishSlot(i);
      }
      triggerWin();
    }

    // Check deadlock (all slots full, none can fire, no bullets flying)
    if (activeOccupied >= maxSlots && !anyCanFire && !anyInFlight && remainingVoxels > 0) {
      deadlockTimer += dt;
      if (deadlockTimer > 1.1) triggerLose();
    } else {
      deadlockTimer = 0;
    }
  }

  // Update bullets
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.t += dt / b.dur;
    if (b.t >= 1) {
      // Impact particles
      const hex = COL[b.color];
      const now = timeSec;
      if (now - lastHitTime < 0.22) hitCombo++; else hitCombo = 0;
      lastHitTime = now;
      sfxHit(hitCombo);

      for (let k = 0; k < 4; k++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 90;
        particles.push({
          x: b.tx,
          y: b.ty,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 55,
          size: 3 + Math.random() * 3.8,
          color: k === 0 ? shadeHex(hex, 0.35) : hex,
          life: 0.28 + Math.random() * 0.22,
          maxLife: 0.5,
          cube: k < 2,
        });
      }
      bullets.splice(i, 1);
    }
  }

  // Update particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 320 * dt;
  }

  // Update HUD counters live
  const elC = document.getElementById('cntCannons');
  const elS = document.getElementById('cntStars');
  const elP = document.getElementById('progFill');
  if (elC) elC.textContent = `${clearedCannons}/${totalCannons}`;
  if (elS) elS.textContent = `${stars}`;
  if (elP) {
    const pct = totalVoxels > 0 ? ((totalVoxels - remainingVoxels) / totalVoxels) * 100 : 0;
    elP.style.width = `${pct.toFixed(1)}%`;
  }
}

// ============================================================
// LAYOUT & ISOMETRIC PROJECTION
// ============================================================
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let cw = 390, ch = 844, dpr = 1;

function resize() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  cw = window.innerWidth;
  ch = window.innerHeight;
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  computeLayout();
}

function computeLayout() {
  const padX = Math.max(12, cw * 0.04);
  const topSafe = 68;

  // Bottom queue grid region
  const gridMaxH = ch * 0.34;
  const maxGridW = Math.min(cw - padX * 2, 460);
  const tileSize = Math.floor(Math.min((maxGridW - (qCols - 1) * 5) / qCols, (gridMaxH - (qRows - 1) * 5) / qRows, 54));
  const gap = 5;
  const gridW = qCols * tileSize + (qCols - 1) * gap;
  const gridH = qRows * tileSize + (qRows - 1) * gap;
  const gridX = (cw - gridW) / 2;
  const gridY = ch - gridH - Math.max(16, ch * 0.025);

  // Boosters row right above the grid (aligned slightly right like screenshot #1)
  const boostSize = Math.min(48, Math.max(40, tileSize * 0.96));
  const boostGap = 10;
  const boostY = gridY - boostSize - 14;
  const boostTotalW = boostSize * 3 + boostGap * 2;
  const boostX = (cw - boostTotalW) / 2;

  // 3D Isometric Voxel Slab region (top half — fill generously like the original!)
  const slabAvailH = boostY - topSafe - 86;
  const slabAvailW = cw * 0.94;
  const zoomScale = 1 - zoomLerp * 0.30;

  // Isometric basis:
  // x goes down-left, y goes down-right, z goes up
  const spanIsoW = (W + D); // in halfW units
  const spanIsoH = (W + D); // in halfH units
  let halfW = Math.min(slabAvailW / (spanIsoW + 0.6), (slabAvailH * 0.78) / (spanIsoH * 0.54 + H * 0.76));
  halfW = Math.max(9, halfW) * zoomScale;
  const halfH = halfW * 0.54;
  const voxelH = halfW * 0.78;

  const slabCenterX = cw / 2;
  const slabTotalH = (W + D) * halfH + H * voxelH;
  const originX = slabCenterX + (W - D) * halfW * 0.5;
  const originY = topSafe + H * voxelH + Math.max(8, (slabAvailH - slabTotalH) * 0.48);

  // Diagonal firing slots strictly parallel to the FRONT-RIGHT face:
  // Bottom corner (W, D, 0) -> Right corner (0, D, 0), shifted cleanly below the face!
  const botX = originX + (D - W) * halfW;
  const botY = originY + (W + D) * halfH;
  const rightX = originX + D * halfW;
  const rightY = originY + D * halfH;

  // Push slots comfortably down-right away from the voxel slab (zero overlap!)
  const gapDown = Math.max(38, halfH * 2.8 + 18) * (1 - zoomLerp * 0.15);
  const gapRight = halfW * 0.35;
  let slotStartX = botX + gapRight - halfW * 0.8;
  let slotStartY = botY + gapDown;
  let slotEndX = rightX + gapRight + halfW * 0.35;
  let slotEndY = rightY + gapDown;

  // Keep slots clamped horizontally inside screen margins
  const marginX = 28;
  if (slotStartX < marginX) {
    const dx = marginX - slotStartX;
    slotStartX += dx;
  }
  if (slotEndX > cw - marginX) {
    const dx = slotEndX - (cw - marginX);
    slotEndX -= dx;
  }

  // Keep the lowest slot nicely above the boosters row
  const maxAllowedSlotY = boostY - 34;
  if (slotStartY > maxAllowedSlotY) {
    const shift = slotStartY - maxAllowedSlotY;
    slotStartY -= shift;
    slotEndY -= shift;
    // Also shift slab up slightly so the clearance stays wide!
    layout = { halfW, halfH, voxelH, originX, originY: originY - shift * 0.92 };
  } else {
    // Center the pair (slab + slots) vertically inside the space above boosters
    const spare = maxAllowedSlotY - slotStartY;
    const nudge = spare * 0.36;
    slotStartY += nudge;
    slotEndY += nudge;
    layout = { halfW, halfH, voxelH, originX, originY: originY + nudge * 0.55 };
  }

  const slotLen = Math.hypot(slotEndX - slotStartX, slotEndY - slotStartY);
  layout = {
    ...layout,
    gridX, gridY, gridW, gridH, tileSize, gap,
    boostX, boostY, boostSize, boostGap,
    slotStartX, slotStartY, slotEndX, slotEndY,
    slotLen,
    slotSize: Math.min(46, Math.max(22, slotLen / 6.8)),
  };
}

function isoToScreen(x, y, z) {
  return {
    x: layout.originX + (y - x) * layout.halfW,
    y: layout.originY + (x + y) * layout.halfH - z * layout.voxelH,
  };
}

function slotCenter(i) {
  const count = MAX_SLOTS;
  const t = count > 1 ? i / (count - 1) : 0.5;
  return {
    x: layout.slotStartX + (layout.slotEndX - layout.slotStartX) * t,
    y: layout.slotStartY + (layout.slotEndY - layout.slotStartY) * t,
  };
}

function cellCenter(c, r) {
  return {
    x: layout.gridX + c * (layout.tileSize + layout.gap) + layout.tileSize / 2,
    y: layout.gridY + r * (layout.tileSize + layout.gap) + layout.tileSize / 2,
  };
}

// ============================================================
// RENDERING
// ============================================================
function drawRoundedRect(x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function drawOutlinedText(txt, x, y, size, fill = '#fff', stroke = '#1f163f', lw = 4) {
  ctx.font = `900 ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.strokeText(txt, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(txt, x, y);
}

// Draw cute chubby 3D pig/cat-style cannon character (faithful to screenshots!)
function drawCannonMascot(x, y, size, colorIdx, ammo, opts = {}) {
  const s = getShades(colorIdx);
  const scale = size / 44;
  ctx.save();
  ctx.translate(x, y);
  if (opts.recoil) {
    ctx.translate(opts.recoil * 4 * scale, opts.recoil * 2.5 * scale);
  }
  ctx.scale(scale, scale);

  const facingSlab = !!opts.facingSlab;

  if (facingSlab) {
    // 3/4 view pointing up-left toward the voxel cube
    // Shadow
    ctx.fillStyle = 'rgba(18,12,48,0.38)';
    ctx.beginPath();
    ctx.ellipse(2, 13, 18, 7, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Stubby feet
    ctx.fillStyle = s.dark;
    ctx.beginPath();
    ctx.arc(-10, 11, 4.5, 0, Math.PI * 2);
    ctx.arc(0, 13, 4.5, 0, Math.PI * 2);
    ctx.arc(11, 9, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Barrel / snout pointing up-left
    ctx.save();
    ctx.translate(-12, -5);
    ctx.rotate(-0.55);
    ctx.fillStyle = s.left;
    drawRoundedRect(-12, -7, 15, 14, 5);
    ctx.fill();
    ctx.fillStyle = '#1b1433';
    ctx.beginPath();
    ctx.ellipse(-11, 0, 3.2, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Rounded body
    const grad = ctx.createRadialGradient(-4, -9, 2, 0, 0, 22);
    grad.addColorStop(0, s.hi);
    grad.addColorStop(0.55, s.base);
    grad.addColorStop(1, s.left);
    ctx.fillStyle = grad;
    drawRoundedRect(-16, -13, 33, 25, 12);
    ctx.fill();

    // Tiny ears on top
    ctx.fillStyle = s.base;
    ctx.beginPath();
    ctx.moveTo(-4, -12); ctx.lineTo(-9, -20); ctx.lineTo(1, -14); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(6, -13); ctx.lineTo(12, -21); ctx.lineTo(13, -11); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.arc(-5, -14, 2, 0, Math.PI * 2);
    ctx.arc(10, -15, 2, 0, Math.PI * 2);
    ctx.fill();

    // Gloss highlight
    ctx.fillStyle = 'rgba(255,255,255,0.34)';
    ctx.beginPath();
    ctx.ellipse(3, -8, 8, 3.5, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Subtle dark border
    ctx.strokeStyle = 'rgba(20,12,42,0.32)';
    ctx.lineWidth = 1.6;
    drawRoundedRect(-16, -13, 33, 25, 12);
    ctx.stroke();

    // Ammo number badge
    if (ammo != null && ammo > 0) {
      drawOutlinedText(String(ammo), 1, 1, ammo >= 100 ? 13 : 15, '#fff', '#1d143d', 4.5);
    }
  } else {
    // Queue grid top-down/front icon inside white tray
    // Small barrel peeking upward
    ctx.fillStyle = s.left;
    drawRoundedRect(-7, -18, 14, 10, 4);
    ctx.fill();
    ctx.fillStyle = s.dark;
    ctx.fillRect(-4, -17, 8, 3);

    // Body bottom shadow (3D thickness)
    ctx.fillStyle = s.left;
    drawRoundedRect(-15, -8, 30, 22, 8);
    ctx.fill();

    // Body main face
    const g2 = ctx.createLinearGradient(0, -13, 0, 10);
    g2.addColorStop(0, s.hi);
    g2.addColorStop(0.5, s.base);
    g2.addColorStop(1, s.right);
    ctx.fillStyle = g2;
    drawRoundedRect(-15, -13, 30, 22, 8);
    ctx.fill();

    // Tiny ears
    ctx.fillStyle = s.base;
    ctx.beginPath();
    ctx.moveTo(-12, -11); ctx.lineTo(-14, -17); ctx.lineTo(-6, -12); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, -11); ctx.lineTo(14, -17); ctx.lineTo(6, -12); ctx.closePath();
    ctx.fill();

    // Glossy top sheen
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    drawRoundedRect(-11, -10, 22, 6, 3);
    ctx.fill();

    if (opts.unlocked && ammo != null) {
      drawOutlinedText(String(ammo), 0, 0, ammo >= 100 ? 11 : 13, '#fff', '#1d143d', 3.5);
    }
  }
  ctx.restore();
}

function drawVoxelSlab() {
  const { halfW, halfH, voxelH } = layout;

  // Soft shadow pedestal under slab
  const bot = isoToScreen(W, D, 0);
  const left = isoToScreen(W, 0, 0);
  const right = isoToScreen(0, D, 0);
  const top = isoToScreen(0, 0, 0);
  ctx.fillStyle = 'rgba(15,10,40,0.34)';
  ctx.beginPath();
  ctx.moveTo(top.x, top.y + 10);
  ctx.lineTo(right.x + 8, right.y + 14);
  ctx.lineTo(bot.x, bot.y + 18);
  ctx.lineTo(left.x - 8, left.y + 14);
  ctx.closePath();
  ctx.fill();

  // Back-to-front painter's order: ascending (x + y), then ascending z
  const maxSum = W + D - 2;
  ctx.lineWidth = Math.max(0.45, Math.min(1.0, halfW * 0.055));

  for (let sum = 0; sum <= maxSum; sum++) {
    const xStart = Math.max(0, sum - (D - 1));
    const xEnd = Math.min(W - 1, sum);
    for (let x = xStart; x <= xEnd; x++) {
      const y = sum - x;
      for (let z = 0; z < H; z++) {
        const c = getV(x, y, z);
        if (!c) continue;

        // Visible-face culling
        const showTop = z === H - 1 || !getV(x, y, z + 1);
        const showLeft = x === W - 1 || !getV(x + 1, y, z);
        const showRight = y === D - 1 || !getV(x, y + 1, z);
        if (!showTop && !showLeft && !showRight) continue;

        const sh = getShades(c);
        const p = isoToScreen(x, y, z);
        const px = p.x, py = p.y;
        const pyTop = py - voxelH;

        // Top face
        if (showTop) {
          ctx.fillStyle = sh.top;
          ctx.beginPath();
          ctx.moveTo(px, pyTop);
          ctx.lineTo(px + halfW, pyTop + halfH);
          ctx.lineTo(px, pyTop + halfH * 2);
          ctx.lineTo(px - halfW, pyTop + halfH);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.12)';
          ctx.stroke();
        }

        // Front-left face (+x)
        if (showLeft) {
          ctx.fillStyle = sh.left;
          ctx.beginPath();
          ctx.moveTo(px - halfW, pyTop + halfH);
          ctx.lineTo(px, pyTop + halfH * 2);
          ctx.lineTo(px, py + halfH * 2);
          ctx.lineTo(px - halfW, py + halfH);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.16)';
          ctx.stroke();
        }

        // Front-right face (+y, facing the cannons!)
        if (showRight) {
          ctx.fillStyle = sh.right;
          ctx.beginPath();
          ctx.moveTo(px, pyTop + halfH * 2);
          ctx.lineTo(px + halfW, pyTop + halfH);
          ctx.lineTo(px + halfW, py + halfH);
          ctx.lineTo(px, py + halfH * 2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.14)';
          ctx.stroke();
        }
      }
    }
  }
}

function drawFiringSlots() {
  const angle = Math.atan2(layout.slotEndY - layout.slotStartY, layout.slotEndX - layout.slotStartX);
  const slotW = layout.slotSize * 0.96;
  const slotH = layout.slotSize * 0.68;

  // Empty slot trays first
  for (let i = 0; i < MAX_SLOTS; i++) {
    const pt = slotCenter(i);
    const isLockedExtra = i >= maxSlots;
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(angle);
    if (isLockedExtra) {
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2.2;
      drawRoundedRect(-slotW / 2, -slotH / 2, slotW, slotH, 9);
      ctx.fill(); ctx.stroke();
      ctx.rotate(-angle);
      drawOutlinedText('+', 0, 1, 22, '#fff', '#2c2559', 4);
    } else {
      ctx.fillStyle = 'rgba(20,14,52,0.34)';
      ctx.strokeStyle = 'rgba(255,255,255,0.58)';
      ctx.lineWidth = 1.8;
      drawRoundedRect(-slotW / 2, -slotH / 2, slotW, slotH, 9);
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  // Active cannons in slots (back-to-front right-to-left)
  for (let i = 0; i < maxSlots; i++) {
    const s = slots[i];
    if (!s) continue;
    const to = slotCenter(i);
    let drawX = to.x, drawY = to.y - 6;
    if (s.arriving > 0) {
      const p = 1 - s.arriving / 0.22;
      const ease = 1 - Math.pow(1 - p, 3);
      drawX = s.fromX + (to.x - s.fromX) * ease;
      drawY = s.fromY + (to.y - 6 - s.fromY) * ease - Math.sin(p * Math.PI) * 32;
    } else {
      drawY += Math.sin(s.bob) * (s.stuck ? 0.6 : 1.5);
    }
    drawCannonMascot(drawX, drawY, layout.slotSize * 1.05, s.cannon.color, s.cannon.ammo, {
      facingSlab: true,
      recoil: s.recoil,
    });
    // Tiny indicator if waiting for its color to be exposed
    if (s.stuck && s.arriving <= 0) {
      ctx.fillStyle = 'rgba(255,217,59,0.92)';
      ctx.beginPath();
      ctx.arc(drawX + 14, drawY - 14, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawBoosters() {
  const { boostX, boostY, boostSize, boostGap } = layout;
  const items = [
    { id: 'fan', count: boosters.fan, locked: false, rim: '#4cc3ff', bevel: '#b9c8e8', badge: '#2998ff' },
    { id: 'pick', count: boosters.pick, locked: false, rim: '#ffb92e', bevel: '#c9c2e0', badge: '#ff8a1f' },
    { id: 'slot', count: maxSlots < MAX_SLOTS ? 1 : 0, locked: maxSlots >= MAX_SLOTS, rim: '#5ce052', bevel: '#c3d9c5', badge: '#37b83c' },
  ];

  items.forEach((b, i) => {
    const x = boostX + i * (boostSize + boostGap);
    const y = boostY;
    const disabled = b.locked || b.count <= 0;
    const cx = x + boostSize / 2;
    const cy = y + boostSize / 2;
    const r = boostSize * 0.28;

    ctx.save();
    // Drop shadow
    ctx.fillStyle = 'rgba(14, 9, 44, 0.36)';
    drawRoundedRect(x, y + 6, boostSize, boostSize, 14);
    ctx.fill();

    // 3D bottom lip bevel
    ctx.fillStyle = disabled ? '#9690b8' : b.bevel;
    drawRoundedRect(x, y + 4, boostSize, boostSize, 14);
    ctx.fill();

    // Main glossy ceramic button face
    const fg = ctx.createLinearGradient(0, y, 0, y + boostSize);
    if (disabled) {
      fg.addColorStop(0, '#c8c4de');
      fg.addColorStop(1, '#a9a4c4');
    } else {
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.7, '#f5f3ff');
      fg.addColorStop(1, '#e1ddf5');
    }
    ctx.fillStyle = fg;
    drawRoundedRect(x, y, boostSize, boostSize, 14);
    ctx.fill();

    // Crisp colored rim
    ctx.strokeStyle = disabled ? 'rgba(255,255,255,0.45)' : b.rim;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Top sheen
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    drawRoundedRect(x + 6, y + 4, boostSize - 12, boostSize * 0.26, 7);
    ctx.fill();

    // Custom vector icon
    ctx.save();
    ctx.translate(cx, cy - 1);
    ctx.globalAlpha = disabled ? 0.42 : 1;

    if (b.id === 'fan') {
      // Glossy 3-blade cyan propeller fan (matching Play Store screenshot #1!)
      for (let k = 0; k < 3; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI * 2) / 3 - 0.35);
        const pg = ctx.createLinearGradient(0, -r * 1.15, 0, 0);
        pg.addColorStop(0, '#6be0ff');
        pg.addColorStop(1, '#1c8fff');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.62, r * 0.44, r * 0.62, 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#125ba8';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#125ba8'; ctx.lineWidth = 1.8; ctx.stroke();
    } else if (b.id === 'pick') {
      // Glossy coral/gold target reticle
      ctx.fillStyle = '#ff4f6a';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#a81e3b'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.64, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffbe2e';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2); ctx.fill();
      // Little dart/sparkle arrow
      ctx.strokeStyle = '#292056'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(r * 0.22, -r * 0.22); ctx.lineTo(r * 0.95, -r * 0.95); ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-r * 0.14, -r * 0.14, r * 0.13, 0, Math.PI * 2); ctx.fill();
    } else {
      // Chunky glossy green '+' extra slot icon
      const g = ctx.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, '#85f261');
      g.addColorStop(1, '#2db830');
      ctx.fillStyle = g;
      drawRoundedRect(-r * 0.85, -r * 0.32, r * 1.7, r * 0.64, r * 0.22);
      ctx.fill();
      drawRoundedRect(-r * 0.32, -r * 0.85, r * 0.64, r * 1.7, r * 0.22);
      ctx.fill();
      ctx.strokeStyle = '#1b7a21';
      ctx.lineWidth = 1.6;
      drawRoundedRect(-r * 0.85, -r * 0.32, r * 1.7, r * 0.64, r * 0.22);
      ctx.stroke();
      drawRoundedRect(-r * 0.32, -r * 0.85, r * 0.64, r * 1.7, r * 0.22);
      ctx.stroke();
    }
    ctx.restore();

    // Glossy circular count badge
    if (!disabled) {
      const bx = x + boostSize - 4;
      const by = y + boostSize - 4;
      ctx.fillStyle = 'rgba(15,10,45,0.28)';
      ctx.beginPath(); ctx.arc(bx, by + 2, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = b.badge;
      ctx.beginPath(); ctx.arc(bx, by, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = '900 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(b.count), bx, by + 0.5);
    }
    ctx.restore();
  });
}

function drawQueueGrid() {
  const { gridX, gridY, tileSize, gap } = layout;
  const exposed = getExposedMap().byColor;

  // Soft tray backing behind the whole white keycap grid
  ctx.save();
  ctx.fillStyle = 'rgba(18, 12, 52, 0.30)';
  drawRoundedRect(gridX - 7, gridY - 6, layout.gridW + 14, layout.gridH + 16, 16);
  ctx.fill();
  ctx.restore();

  // Draw chunky 3D white ceramic keycap tiles
  for (let r = 0; r < qRows; r++) {
    for (let c = 0; c < qCols; c++) {
      const x = gridX + c * (tileSize + gap);
      const y = gridY + r * (tileSize + gap);
      // 3D bottom lip
      ctx.fillStyle = '#c5bfe0';
      drawRoundedRect(x, y + 3.5, tileSize, tileSize, 10);
      ctx.fill();
      // Main white face
      const tg = ctx.createLinearGradient(0, y, 0, y + tileSize);
      tg.addColorStop(0, '#ffffff');
      tg.addColorStop(0.75, '#f6f4fc');
      tg.addColorStop(1, '#e6e2f5');
      ctx.fillStyle = tg;
      drawRoundedRect(x, y, tileSize, tileSize, 10);
      ctx.fill();
      // Inner subtle sheen
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  // Draw cannons inside trays
  const drawnLinks = new Set();
  for (let r = 0; r < qRows; r++) {
    for (let c = 0; c < qCols; c++) {
      const cn = queue[c][r];
      if (!cn) continue;
      const top = getTopCell(c);
      const unlocked = top && top.row === r;
      const p = cellCenter(c, r);
      const x = gridX + c * (tileSize + gap);
      const y = gridY + r * (tileSize + gap);

      // Subtle glow ring if unlocked AND its color is currently exposed on slab!
      if (unlocked && !cn.ice && exposed[cn.color] && exposed[cn.color].length > 0 && countFreeSlots() > 0) {
        const pulse = 0.55 + Math.sin(timeSec * 5 + c) * 0.25;
        ctx.strokeStyle = `rgba(82, 229, 82, ${pulse.toFixed(2)})`;
        ctx.lineWidth = 3;
        drawRoundedRect(x - 1, y - 1, tileSize + 2, tileSize + 2, 10);
        ctx.stroke();
      }

      if (cn.mystery) {
        // Mystery '?' tile
        ctx.fillStyle = '#e8e6f7';
        drawRoundedRect(x + 4, y + 4, tileSize - 8, tileSize - 8, 7);
        ctx.fill();
        drawOutlinedText('?', p.x, p.y + 1, Math.round(tileSize * 0.52), '#fff', '#2c2559', 4);
      } else {
        ctx.save();
        if (!unlocked) ctx.globalAlpha = 0.88;
        drawCannonMascot(p.x, p.y + 2, tileSize * 0.94, cn.color, cn.ammo, {
          facingSlab: false,
          unlocked: unlocked || cn.ice > 0,
        });
        ctx.restore();
      }

      // Ice overlay
      if (cn.ice > 0) {
        ctx.save();
        ctx.fillStyle = 'rgba(130, 218, 255, 0.58)';
        drawRoundedRect(x + 2, y + 2, tileSize - 4, tileSize - 4, 8);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Diagonal ice shine
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.moveTo(x + 6, y + 4); ctx.lineTo(x + 18, y + 4);
        ctx.lineTo(x + 6, y + 18); ctx.closePath();
        ctx.fill();
        drawOutlinedText(String(cn.ice), p.x, p.y + 1, Math.round(tileSize * 0.42), '#fff', '#15599e', 4);
        ctx.restore();
      }

      // Linked connector bracket (drawn once per pair)
      if (cn.linkId && !drawnLinks.has(cn.linkId)) {
        const partner = findLinkedPartner(c, r, cn.linkId);
        if (partner && partner.col > c) {
          drawnLinks.add(cn.linkId);
          ctx.save();
          ctx.strokeStyle = '#ff9d2e';
          ctx.lineWidth = 4;
          drawRoundedRect(x + 1, y + 1, tileSize * 2 + gap - 2, tileSize - 2, 10);
          ctx.stroke();
          // Gold bridge bar in center
          ctx.fillStyle = '#ffd93b';
          drawRoundedRect(x + tileSize - 3, y + tileSize / 2 - 5, gap + 6, 10, 4);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }
}

function drawBulletsAndParticles() {
  // Dotted glossy sphere pellets
  for (const b of bullets) {
    const t = Math.min(1, b.t);
    const x = b.fx + (b.tx - b.fx) * t;
    const y = b.fy + (b.ty - b.fy) * t - Math.sin(t * Math.PI) * 14;
    const hex = COL[b.color];

    // Faint dotted trail
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.arc(x - (b.tx - b.fx) * 0.08, y - (b.ty - b.fy) * 0.08, 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Main pellet sphere
    ctx.fillStyle = hex;
    ctx.beginPath();
    ctx.arc(x, y, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(x - 1.6, y - 1.6, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Paint splatter & mini falling cube particles
  for (const p of particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    if (p.cube) {
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function render() {
  ctx.clearRect(0, 0, cw, ch);
  computeLayout();

  ctx.save();
  if (shakeTime > 0) {
    const mag = shakeTime * 16;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  drawVoxelSlab();
  drawFiringSlots();
  drawBulletsAndParticles();
  drawBoosters();
  drawQueueGrid();

  ctx.restore();
}

// ============================================================
// INPUT HANDLING
// ============================================================
function onPointerDown(e) {
  ensureAudio();
  if (status !== 'play') return;
  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  // 1. Extra '+' slot check
  if (maxSlots < MAX_SLOTS) {
    const sp = slotCenter(MAX_SLOTS - 1);
    if (Math.hypot(px - sp.x, py - sp.y) <= layout.slotSize * 0.72) {
      useExtraSlot();
      return;
    }
  }

  // 2. Booster buttons
  const { boostX, boostY, boostSize, boostGap } = layout;
  if (py >= boostY && py <= boostY + boostSize) {
    for (let i = 0; i < 3; i++) {
      const bx = boostX + i * (boostSize + boostGap);
      if (px >= bx && px <= bx + boostSize) {
        if (i === 0) useFanBooster();
        else if (i === 1) usePickBooster();
        else useExtraSlot();
        return;
      }
    }
  }

  // 3. Queue grid taps (allow tapping any cell in a column to launch its accessible top cannon,
  // or exact top cell for ice/link feedback)
  const { gridX, gridY, tileSize, gap } = layout;
  if (px >= gridX - 4 && px <= gridX + layout.gridW + 4 && py >= gridY - 4 && py <= gridY + layout.gridH + 4) {
    const col = Math.floor((px - gridX) / (tileSize + gap));
    const row = Math.floor((py - gridY) / (tileSize + gap));
    if (col >= 0 && col < qCols && row >= 0 && row < qRows) {
      tryLaunchFromQueue(col);
      return;
    }
  }
}

// ============================================================
// UI HELPERS
// ============================================================
let hintTimer = null;
function showHint(text) {
  const el = document.getElementById('hintBanner');
  if (!el) return;
  el.textContent = text;
  el.classList.remove('hidden');
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => el.classList.add('hidden'), 2000);
}
function hideHint() {
  const el = document.getElementById('hintBanner');
  if (el) el.classList.add('hidden');
}

function updateHud(artName) {
  const l = document.getElementById('lvlLabel');
  if (l && artName) l.textContent = `Ур. ${level} · ${artName}`;
  const on = document.getElementById('icoSoundOn');
  const off = document.getElementById('icoSoundOff');
  if (on && off) {
    on.classList.toggle('hidden', !soundOn);
    off.classList.toggle('hidden', soundOn);
  }
}

function showOverlay(title, text, buttons) {
  document.getElementById('ovTitle').textContent = title;
  document.getElementById('ovText').textContent = text;
  const wrap = document.getElementById('ovBtns');
  wrap.innerHTML = '';
  for (const cfg of buttons) {
    const btn = document.createElement('button');
    btn.textContent = cfg.label;
    if (cfg.cls) btn.className = cfg.cls;
    btn.addEventListener('click', () => { ensureAudio(); cfg.onClick(); });
    wrap.appendChild(btn);
  }
  document.getElementById('overlay').classList.remove('hidden');
}
function hideOverlay() {
  document.getElementById('overlay').classList.add('hidden');
}

// ============================================================
// MAIN LOOP & BOOT
// ============================================================
function loop(ts) {
  if (!lastFrame) lastFrame = ts;
  const dt = Math.min(0.05, Math.max(0.001, (ts - lastFrame) / 1000));
  lastFrame = ts;
  step(dt);
  render();
  requestAnimationFrame(loop);
}

canvas.addEventListener('pointerdown', onPointerDown);
window.addEventListener('resize', resize);

document.getElementById('btnRestart').addEventListener('click', () => { ensureAudio(); buildLevel(level); });
document.getElementById('btnSound').addEventListener('click', () => {
  soundOn = !soundOn;
  try { localStorage.setItem('cbv_sound', soundOn ? '1' : '0'); } catch (e) {}
  updateHud();
});
document.getElementById('btnZoom').addEventListener('click', (e) => {
  zoomedOut = !zoomedOut;
  e.currentTarget.classList.toggle('active', zoomedOut);
});

resize();
buildLevel(level);
requestAnimationFrame(loop);

})();
