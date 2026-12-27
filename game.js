(() => {
'use strict';

// ============================================================
// PALETTE (calibrated to Color Blasters: Pixel Cannon screenshots)
// ============================================================
const PALETTE = {
  K: '#ff52a1', // bubblegum magenta-pink
  R: '#ff4b5c', // coral cherry red
  O: '#ff8a2b', // juicy tangerine orange
  Y: '#ffd538', // sunny yellow
  G: '#44db4a', // bright grass green
  g: '#1ba84c', // rich emerald green
  T: '#15a89c', // deep turquoise-teal
  b: '#2cb8ff', // vivid sky cyan
  B: '#4472ff', // royal cobalt blue
  P: '#8e62ec', // soft royal purple
  W: '#f6f7fc', // crisp snow white
  C: '#f4ead3', // warm cream ivory
  N: '#935225', // warm chocolate brown
  D: '#2f3445', // charcoal slate-black
  A: '#3c6379', // slate blue-teal
  S: '#ffcca3', // warm peach
};
const KEYS = Object.keys(PALETTE);
const COL = [null, ...KEYS.map(k => PALETTE[k])];
const IDX = {}; KEYS.forEach((k, i) => { IDX[k] = i + 1; });

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbStr(r, g, b) {
  return `rgb(${Math.max(0, Math.min(255, r | 0))},${Math.max(0, Math.min(255, g | 0))},${Math.max(0, Math.min(255, b | 0))})`;
}
function mixColor(hex, tr, tg, tb, t) {
  const [r, g, b] = hexToRgb(hex);
  return rgbStr(r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t);
}
function shadeHex(hex, f) {
  let [r, g, b] = hexToRgb(hex);
  if (f < 0) {
    // Cool indigo-tinted shadow instead of muddy gray!
    const t = -f;
    r = r * (1 - t) + 18 * t * 0.45;
    g = g * (1 - t) + 14 * t * 0.45;
    b = b * (1 - t) + 52 * t * 0.65;
  } else {
    r += (255 - r) * f;
    g += (255 - g) * f;
    b += (255 - b) * f;
  }
  return rgbStr(r, g, b);
}

const SHADE_CACHE = {};
function getShades(ci) {
  if (!SHADE_CACHE[ci]) {
    const h = COL[ci];
    SHADE_CACHE[ci] = {
      base: h,
      hi: shadeHex(h, 0.48),
      topHi: mixColor(h, 255, 252, 240, 0.30),
      top: shadeHex(h, 0.16),
      rightTop: shadeHex(h, 0.04),
      right: shadeHex(h, -0.07),
      rightBot: shadeHex(h, -0.18),
      leftTop: shadeHex(h, -0.19),
      left: shadeHex(h, -0.30),
      leftBot: shadeHex(h, -0.40),
      dark: shadeHex(h, -0.48),
      rim: shadeHex(h, 0.62),
    };
  }
  return SHADE_CACHE[ci];
}

// ============================================================
// HIGH-RESOLUTION HANDCRAFTED PIXEL ARTS (18x18 & 20x20, H=10-11)
// row=0 is TOP of picture (back-left), row=D-1 is BOTTOM (front-right facing cannons)
// ============================================================
const ARTS = [
  // Level 1: School Bus on Colorful Street & Meadow (18x18, tall 10-layer 3D voxel block!)
  { name: 'Автобус', h: 10, grid: [
    'bbbbbbbbbbbbbbbbbb',
    'bbWWbbbbbbbbWWbbbb',
    'bWWWWbbbbbbWWWWbbb',
    'bbWWbbYYYYYYbbbbbb',
    'bbbbYYYYYYYYYYbbbb',
    'bbbYYYYYYYYYYYYbbb',
    'bbYYbbYYbbYYbbYYbb',
    'bbYYbbYYbbYYbbYYbb',
    'bbYYYYYYYYYYYYWWbb',
    'bbOOOOOOOOOOOOOWbb',
    'bbOOOOOOOOOOOOOObb',
    'bbYYYYYYYYYYYYYYbb',
    'bbYYDDDYYYYDDDYYbb',
    'bbYDDWDDYYDDWDDYbb',
    'bbYYDDDYYYYDDDYYbb',
    'GGGGGCCCCCCCCGGGGG',
    'gGGgCCWWCCWWCCgGGg',
    'TTGGCCCCCCCCCCGGTT',
  ]},
  // Level 2: Penguin (18x18)
  { name: 'Пингвин', h: 10, grid: [
    'bbbbbbbbbbbbbbbbbb',
    'bbbbbbDDDDDDbbbbbb',
    'bbbbbDDDDDDDDbbbbb',
    'bbbbDDDDDDDDDDbbbb',
    'bbbbDDWWDDWWDDbbbb',
    'bbbbDDWDDDWDWDbbbb',
    'bbbbDDDDDDDDDDbbbb',
    'bbbbDDDDOODDDDbbbb',
    'bbbDDDRRRRRRDDDbbb',
    'bbbDDWWWRRWWWDDbbb',
    'bbDDWWWWWWWWWWDDbb',
    'bbDDWWWWWWWWWWDDbb',
    'bbDDWWWWWWWWWWDDbb',
    'bbbDDWWWWWWWWDDbbb',
    'bbbbDDWWWWWWDDbbbb',
    'bbbbOOODDDDOOObbbb',
    'CCCCOOCCCCCOOCCCCC',
    'CCCCCCCCCCCCCCCCCC',
  ]},
  // Level 3: Hot Air Balloon over Clouds & Mountains (20x20 — Play Store #4!)
  { name: 'Воздушный шар', h: 11, grid: [
    'bbbbbbbbBBBBbbbbbbbb',
    'bbbbbbBBRRYYBBbbbbbb',
    'bbbbbBRRRYYYYBBbbbbb',
    'bbbbBBRRYYYYRRBBbbbb',
    'bbbbBWWYYYYYYWWBbbbb',
    'bbbbBWWYYWWYYWWBbbbb',
    'bbbbBWWYYWWYYWWBbbbb',
    'bbbbbBYYYYYYYYBbbbbb',
    'bbbbbbBRRYYRRBbbbbbb',
    'bbWWbbbBYYYYBbbbWWbb',
    'bWWWWbbbBNNBbbbWWWWb',
    'WWWWWbbbbNNbbbbWWWWW',
    'bbbWWbbbNNNNbbbWWbbb',
    'bbbbbbAAANNAAAbbbbbb',
    'bbbbbAAAAWWAAAAbbbbb',
    'bbbbAAAWWWWWAAAAbbbb',
    'bbbAAAAWWWWWWAAAAbbb',
    'bbAAAAAAAAAAAAAAAAbb',
    'bAAAAAAAAAAAAAAAAAAb',
    'AAAAAAAAAAAAAAAAAAAA',
  ]},
  // Level 4: Bunny on Purple & Sky (20x20 — Play Store #5!)
  { name: 'Кролик', h: 11, grid: [
    'bbbWWbbbbbbbbbbWWbbb',
    'bbWKKWbbbbbbbbWKKWbb',
    'bbWKKWbbbbbbbbWKKWbb',
    'bbWKKWbbbbbbbbWKKWbb',
    'bbWWWWbbbbbbbbWWWWbb',
    'bbbWWWWWWWWWWWWWWbbb',
    'bbWWWWWWWWWWWWWWWWbb',
    'bbWWWDWWWWWWWWDWWWbb',
    'bbWWWDWWWWWWWWDWWWbb',
    'bbWOOWWWWKKWWWWOOWbb',
    'bbWOOWWWWWWWWWWOOWbb',
    'bbbWWWWWWDDWWWWWWbbb',
    'bbbbWWWWWWWWWWWWbbbb',
    'PPPbbWWWWWWWWWWbbPPP',
    'PPPPbWWWWWWWWWWbPPPP',
    'PPPPbbWWWWWWWWbbPPPP',
    'PPPPPbbWWWWWWbbPPPPP',
    'PPPPPPPPPPPPPPPPPPPP',
    'PPPPPPPPPPPPPPPPPPPP',
    'PPPPPPPPPPPPPPPPPPPP',
  ]},
  // Level 5: Pink Retro Van (20x20 — Play Store #2!)
  { name: 'Ретро-фургон', h: 11, grid: [
    'bbbbbbbbbbbbbbbbbbbb',
    'bWWbbbbbbYYYYbbWWbbb',
    'WWWWbbbYYYYYYYYWWWWb',
    'bWWbbbYYbbYYbbYYbbbb',
    'bbbbbYYbbbYYbbbYYbbb',
    'bbbbKKKKKKKKKKKKKKbb',
    'bbbKKKKKKWWWWKKKKKKb',
    'bbbKKKKKKKKKKKKKKKKb',
    'bbbOOOOOOOOOOOOOOOObb'.slice(0, 20),
    'bbbKKKKKKKKKKKKKKKKb',
    'bbbKKDDDKKKKKKDDDKKb',
    'bbbKDDWDDKKKKDDWDDKb',
    'bbbKKDDDKKKKKKDDDKKb',
    'GGGGGGGGGGGGGGGGGGGG',
    'GGGGGGgGGGGGgGGGGGGG',
    'TTTTGGGGGGGGGGTTTTTT',
    'TTTTTTTGGGGTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTT',
  ]},
  // Level 6: Coral Reef Octopus (20x20 — Play Store #1!)
  { name: 'Осьминог', h: 11, grid: [
    'CCbbbbbbbbbbbbbbbbCC',
    'CCbbbWWbbbbbbWWbbbCC',
    'CCbbWbbWbbbbWbbWbbCC',
    'CCbbbbbbKKKKbbbbbbCC',
    'CCbbbbbKKKKKKbbbbbCC',
    'CCbbbbKKKKKKKKbbbbCC',
    'CCbbbbKKDKKDKKbbbbCC',
    'CCbbbbKKKKKKKKbbbbCC',
    'CCbbbbbKWWWWKbbbbbCC',
    'CCbbbbKKKCCKKKbbbbCC',
    'CCCbbKKbKKKKbKKbbCCC',
    'CCCbKKbbKKKKbbKKbCCC',
    'CCCKKbbbKbbKbbbKKCCC',
    'CCCKbbbbKbbKbbbbKCCC',
    'ggCCCCCCCCCCCCCCCCgg',
    'gGGCCCCCCCCCCCCCCGGg',
    'ggGTTCCCCCCCCCCCTGgg',
    'ggTTTTCCCCCCCCCTTTgg',
    'gTTTTTTCCCCCCCTTTTTg',
    'TTTTTTTTTTTTTTTTTTTT',
  ]},
  // Level 7: Ginger Cat (18x18)
  { name: 'Котик', h: 10, grid: [
    'CCDDCCCCCCCCCCDDCC',
    'CCDKDCCCCCCCCDKDCC',
    'CCDOODCCCCCCDOODCC',
    'CCDOOODDDDDDOOODCC',
    'CCDOOOOOOOOOOOODCC',
    'CDOOOOOOOOOOOOOODC',
    'CDOOOGGDOOGGDOOODC',
    'CDOOOGGDOOGGDOOODC',
    'CDOOOOOOKKOOOOOODC',
    'CDWWOOOOKKOOOOWWDC',
    'CCDWOOOOOOOOOOWDCC',
    'CCCDOOOODDOOOODCCC',
    'CCCCDOOOOOOOODCCCC',
    'CCCCCDDDDDDDDCCCCC',
    'PPCCCCCCCCCCCCCCPP',
    'PPPCCCCCCCCCCCCPPP',
    'PPPPPPPPPPPPPPPPPP',
    'PPPPPPPPPPPPPPPPPP',
  ]},
  // Level 8: Rubber Duck (18x18)
  { name: 'Уточка', h: 10, grid: [
    'bbbbbbbbbbbbbbbbbb',
    'bbbbbbYYYYYYbbbbbb',
    'bbbbbYYYYYYYYbbbbb',
    'bbbbYYYYYYYYYYbbbb',
    'bbbbYYDYYYYYYYbbbb',
    'bbOOOYYYYYYYYYbbbb',
    'bOOOOYYYYYYYYYbbbb',
    'bbbbbbYYYYYYYbbbbb',
    'bbbbbbYYYYYYYYYbbb',
    'bbbbbYYYYOOYYYYYbb',
    'bbbbYYYYYOOOYYYYYb',
    'bbbbYYYYYYYYYYYYYb',
    'bbbbbYYYYYYYYYYYbb',
    'TTTTTTYYYYYYYYTTTT',
    'TTWWTTTTYYYYTTTTWW',
    'TTTTTTTTTTTTTTTTTT',
    'TTbTTbTTbTTbTTbTTb',
    'TTTTTTTTTTTTTTTTTT',
  ]},
  // Level 9: Toadstool Mushroom (18x18)
  { name: 'Грибок', h: 10, grid: [
    'GGGGGGGGGGGGGGGGGG',
    'GGGGGRRRRRRRRGGGGG',
    'GGGRRRWWRRRRRRRGGG',
    'GGRRRWWWWRRRRRRRGG',
    'GRRRWWWWWRRRWWRRRG',
    'GRRRRWWWRRRWWWWRRG',
    'GRRRRRRRRRRWWWWRRG',
    'GRWWRRRRRRRRWWWRRG',
    'GGRWRRRRRRRRRRRRGG',
    'GGGGSSSSSSSSSSGGGG',
    'GGGGSSSDSSSDSSGGGG',
    'GGGGSSSSSSSSSSGGGG',
    'GGGGSSSKSSKSSSGGGG',
    'GGGGGSSSSSSSSGGGGG',
    'GGGGGGGGGGGGGGGGGG',
    'gGgGGgGgGGgGgGGgGg',
    'gggggggggggggggggg',
    'gggggggggggggggggg',
  ]},
  // Level 10: Space Rocket (20x20)
  { name: 'Ракета', h: 11, grid: [
    'DDDDDDDDDDDDDDDDDDDD',
    'DDYDDDDDDRRDDDDDDWDD',
    'DDDDDDDDRRRRDDDDDDDD',
    'DDDDDDDRRRRRRDDDDDDD',
    'DDDDDDWWWWWWWWDDDDDD',
    'DWDDDDWWWbbWWWDDDDDD',
    'DDDDDDWWbbbbWWDDDDDD',
    'DDDDDDWWbbbbWWDDDDDD',
    'DDDDDDWWWbbWWWDDDDYD',
    'DDDDDDWWWWWWWWDDDDDD',
    'DDDDDRRWWWWWWWRRDDDD',
    'DDDDRRRWWWWWWWRRRDDD',
    'DDDDRRWWWWWWWWWRRDDD',
    'DDDDRRDWWWWWWDRRDDDD',
    'DDDDDDDDYYYYDDDDDDDD',
    'DDDDDDDOYYYYODDDDDDD',
    'DDDDDDDOOYYOODDDDDDD',
    'DDDDDDDDOOOODDDDDDDD',
    'DDWDDDDDDOODDDDDDWDD',
    'DDDDDDDDDDDDDDDDDDDD',
  ]},
  // Level 11: Faceted Heart (18x18)
  { name: 'Сердце', h: 10, grid: [
    'CCCCCCCCCCCCCCCCCC',
    'CCCWRRRCCCCRRRCCCC',
    'CCRRRRRRCCRRRRRRCC',
    'CRRWWRRRRRRRRRRRRC',
    'CRRWWKRRRRRRRRRRRC',
    'CRRKRRRRRRRRRRRRRC',
    'CRRRRRRRRRRRRRRRRC',
    'CCRRRRRRRRRRRRRRCC',
    'CCCRRRRRRRRRRRRCCC',
    'CCCCRRRRRRRRRRCCCC',
    'CCCCCRRRRRRRRCCCCC',
    'CCCCCCRRRRRRCCCCCC',
    'CCCCCCCRRRRCCCCCCC',
    'CCCCCCCCRRCCCCCCCC',
    'CCCCCCCCCCCCCCCCCC',
    'PPCCCCCCCCCCCCCCPP',
    'PPPPPPPPPPPPPPPPPP',
    'PPPPPPPPPPPPPPPPPP',
  ]},
  // Level 12: Pepperoni Pizza (18x18)
  { name: 'Пицца', h: 10, grid: [
    'CCCCCCCCCCCCCCCCCC',
    'CCNNNNNNNNNNNNNNCC',
    'CCNOOOOOOOOOOOONCC',
    'CCNYYYYYYYYYYYYNCC',
    'CCCYYRRYYYYRRYYCCC',
    'CCCYYRRYYYYRRYYCCC',
    'CCCCYYYYGGYYYYCCCC',
    'CCCCYYYYYYYYYYCCCC',
    'CCCCCYYRRYYYYCCCCC',
    'CCCCCYYRRYYYYCCCCC',
    'CCCCCCYYYYGGCCCCCC',
    'CCCCCCYYYYYYCCCCCC',
    'CCCCCCCYYYYCCCCCCC',
    'CCCCCCCYRRCCCCCCCC',
    'CCCCCCCCYYCCCCCCCC',
    'TTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTT',
  ]},
];

// Procedural rich high-res voxel patterns after Level 12
function generateProcArt(lvl) {
  let s = (lvl * 7919 + 1337) >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const pool = ['K', 'R', 'O', 'Y', 'G', 'T', 'b', 'B', 'P', 'C', 'W', 'A'];
  const picked = [];
  while (picked.length < 5 + (lvl % 3)) {
    const k = pool[(rand() * pool.length) | 0];
    if (!picked.includes(k)) picked.push(k);
  }
  const N = 20;
  const grid = [];
  const mode = lvl % 4;
  for (let r = 0; r < N; r++) {
    let row = '';
    for (let c = 0; c < N; c++) {
      const mr = Math.min(r, N - 1 - r);
      const mc = Math.min(c, N - 1 - c);
      const d = Math.hypot(r - (N - 1) / 2, c - (N - 1) / 2);
      let idx = 0;
      if (mode === 0) idx = Math.floor(d * 0.72) % picked.length;
      else if (mode === 1) idx = (Math.floor(mr / 2) + Math.floor(mc / 2)) % picked.length;
      else if (mode === 2) idx = (Math.floor(Math.min(mr, mc) / 2) + (Math.floor((r + c) / 3) % 2)) % picked.length;
      else idx = Math.floor(Math.abs(r - c) * 0.55 + Math.floor(d * 0.35)) % picked.length;
      row += picked[idx];
    }
    grid.push(row);
  }
  return { name: `Узор #${lvl}`, h: 10, grid };
}

// ============================================================
// SEEDED RNG
// ============================================================
function makeRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// ============================================================
// AUDIO (Web Audio API — crisp playful pop/arcade foley)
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
function playTone(freq, dur, type = 'sine', vol = 0.07, slide = 0) {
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
function sfxLaunch() { playTone(340, 0.10, 'triangle', 0.10, 280); }
let lastHitSfx = 0;
function sfxHit(combo = 0) {
  if (timeSec - lastHitSfx < 0.045) return; // avoid clipping at rapid fire
  lastHitSfx = timeSec;
  const f = 440 + Math.min(combo, 24) * 16 + Math.random() * 45;
  playTone(f, 0.048, 'sine', 0.036, 95);
}
function sfxDone() {
  playTone(523, 0.11, 'triangle', 0.085, 0);
  setTimeout(() => playTone(659, 0.13, 'triangle', 0.085, 0), 50);
}
function sfxIce() { playTone(1250, 0.10, 'sine', 0.07, -520); }
function sfxBooster() {
  playTone(300, 0.15, 'triangle', 0.07, 620);
  setTimeout(() => playTone(740, 0.16, 'triangle', 0.08, 220), 65);
}
function sfxWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => playTone(f, 0.25, 'triangle', 0.09), i * 85));
}
function sfxLose() {
  [330, 294, 247, 196].forEach((f, i) => setTimeout(() => playTone(f, 0.22, 'sawtooth', 0.055), i * 105));
}
function sfxError() { playTone(165, 0.09, 'square', 0.045, -40); }

// ============================================================
// GAME STATE
// ============================================================
const BASE_SLOTS = 6;
const MAX_SLOTS = 7;

let level = 1;
let maxUnlocked = 1;
try {
  level = Math.max(1, parseInt(localStorage.getItem('cbv_level') || '1', 10));
  maxUnlocked = Math.max(level, parseInt(localStorage.getItem('cbv_max_level') || String(level), 10));
} catch (e) {}

// W = columns (along front-right firing wall), D = depth rows (D-1 faces cannons), H = height
let W = 18, D = 18, H = 10;
let voxels = new Uint8Array(0);
let totalVoxels = 0;
let remainingVoxels = 0;
let stars = 0;

let slots = [];
let maxSlots = BASE_SLOTS;

let qCols = 7, qRows = 4;
let queue = []; // queue[c][r], r=0 is TOP
let totalCannons = 0;
let clearedCannons = 0;

let boosters = { slot: 1, smash: 2, fan: 2 };
let bullets = [];
let particles = [];
let splashes = []; // impact glow/paint bursts on the voxel wall
let confetti = []; // victory celebration cubes

let status = 'play'; // 'play' | 'win' | 'lose'
let zoomedOut = false;
let zoomLerp = 0;
let hitCombo = 0;
let lastHitTime = 0;
let deadlockTimer = 0;
let shakeTime = 0;
let timeSec = 0;
let lastFrame = 0;
let currentArtName = '';

let layout = {};

// ============================================================
// PRE-RENDERED 3D BEVELED VOXEL SPRITE ENGINE
// ============================================================
// Asymmetric 3/4 isometric unit ratios matching original Unity camera!
const ISO_UX = 1.00;
const ISO_UY = -0.49;
const ISO_VX = 0.56;
const ISO_VY = 0.44;
const ISO_H  = 0.76;

const SPRITE_U = 36; // 2x-3x supersampled resolution per voxel unit
const SPRITE_PAD = 2;
const SPRITE_MIN_Y = ISO_UY * SPRITE_U; // -17.64
const SPRITE_MAX_X = (ISO_UX + ISO_VX) * SPRITE_U; // 56.16
const SPRITE_MAX_Y = (ISO_VY + ISO_H) * SPRITE_U; // 43.20
const SPRITE_W = Math.ceil(SPRITE_MAX_X) + SPRITE_PAD * 2;
const SPRITE_H = Math.ceil(SPRITE_MAX_Y - SPRITE_MIN_Y) + SPRITE_PAD * 2;
const SPRITE_OX = SPRITE_PAD;
const SPRITE_OY = SPRITE_PAD - SPRITE_MIN_Y;

const VOXEL_SPRITES = {};
let AO_TOP_SPRITE = null;
let AO_RIGHT_SPRITE = null;

function buildVoxelSprite(ci) {
  if (VOXEL_SPRITES[ci]) return VOXEL_SPRITES[ci];
  const off = document.createElement('canvas');
  off.width = SPRITE_W;
  off.height = SPRITE_H;
  const g = off.getContext('2d');
  const sh = getShades(ci);

  const ux = ISO_UX * SPRITE_U, uy = ISO_UY * SPRITE_U;
  const vx = ISO_VX * SPRITE_U, vy = ISO_VY * SPRITE_U;
  const h  = ISO_H  * SPRITE_U;

  // T0 = (ox, oy)
  const T0x = SPRITE_OX, T0y = SPRITE_OY;
  const T1x = T0x + ux, T1y = T0y + uy;
  const T2x = T0x + ux + vx, T2y = T0y + uy + vy;
  const T3x = T0x + vx, T3y = T0y + vy;
  const B0x = T0x, B0y = T0y + h;
  const B3x = T3x, B3y = T3y + h;
  const B2x = T2x, B2y = T2y + h;

  // 1. Front-Left Face (cool shadow side)
  const gLeft = g.createLinearGradient(T0x, T0y, B3x, B3y);
  gLeft.addColorStop(0, sh.leftTop);
  gLeft.addColorStop(0.55, sh.left);
  gLeft.addColorStop(1, sh.leftBot);
  g.fillStyle = gLeft;
  g.beginPath();
  g.moveTo(T0x, T0y);
  g.lineTo(T3x, T3y);
  g.lineTo(B3x, B3y);
  g.lineTo(B0x, B0y);
  g.closePath();
  g.fill();

  // Subtle recessed inner bevel on front-left
  g.strokeStyle = 'rgba(14, 9, 40, 0.24)';
  g.lineWidth = 1.6;
  g.lineJoin = 'round';
  g.stroke();

  // 2. Front-Right Face (facing cannons — rich & vibrant!)
  const gRight = g.createLinearGradient(T3x, T3y, B2x, B2y);
  gRight.addColorStop(0, sh.rightTop);
  gRight.addColorStop(0.5, sh.right);
  gRight.addColorStop(1, sh.rightBot);
  g.fillStyle = gRight;
  g.beginPath();
  g.moveTo(T3x, T3y);
  g.lineTo(T2x, T2y);
  g.lineTo(B2x, B2y);
  g.lineTo(B3x, B3y);
  g.closePath();
  g.fill();

  // Subtle inner glossy bevel highlight on front-right face
  g.fillStyle = 'rgba(255, 255, 255, 0.10)';
  g.beginPath();
  g.moveTo(T3x + 2, T3y + 2);
  g.lineTo(T2x - 2, T2y + 2);
  g.lineTo(T2x - 2, T2y + h * 0.42);
  g.lineTo(T3x + 2, T3y + h * 0.42);
  g.closePath();
  g.fill();

  g.strokeStyle = 'rgba(16, 10, 44, 0.20)';
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(T3x, T3y);
  g.lineTo(T2x, T2y);
  g.lineTo(B2x, B2y);
  g.lineTo(B3x, B3y);
  g.closePath();
  g.stroke();

  // 3. Top Face (bright warm studio lit plastic cap)
  const gTop = g.createLinearGradient(T1x, T1y, T3x, T3y);
  gTop.addColorStop(0, sh.topHi);
  gTop.addColorStop(0.65, sh.top);
  gTop.addColorStop(1, sh.base);
  g.fillStyle = gTop;
  g.beginPath();
  g.moveTo(T0x, T0y);
  g.lineTo(T1x, T1y);
  g.lineTo(T2x, T2y);
  g.lineTo(T3x, T3y);
  g.closePath();
  g.fill();

  // Inner top specular pillow cushion
  const cx = (T0x + T2x) * 0.5, cy = (T0y + T2y) * 0.5;
  g.fillStyle = 'rgba(255, 255, 255, 0.22)';
  g.beginPath();
  g.moveTo(T0x + (cx - T0x) * 0.18, T0y + (cy - T0y) * 0.18);
  g.lineTo(T1x + (cx - T1x) * 0.18, T1y + (cy - T1y) * 0.18);
  g.lineTo(T2x + (cx - T2x) * 0.28, T2y + (cy - T2y) * 0.28);
  g.lineTo(T3x + (cx - T3x) * 0.28, T3y + (cy - T3y) * 0.28);
  g.closePath();
  g.fill();

  // Crisp top seam outline
  g.strokeStyle = 'rgba(18, 12, 46, 0.18)';
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(T0x, T0y);
  g.lineTo(T1x, T1y);
  g.lineTo(T2x, T2y);
  g.lineTo(T3x, T3y);
  g.closePath();
  g.stroke();

  // 4. Crisp 3D plastic chamfer catchlights along exposed front ridges!
  g.strokeStyle = 'rgba(255, 255, 255, 0.36)';
  g.lineWidth = 1.6;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(T0x + 1.5, T0y + 1);
  g.lineTo(T3x, T3y);
  g.lineTo(T2x - 1.5, T2y + 0.5);
  g.stroke();

  g.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(T3x, T3y + 1);
  g.lineTo(B3x, B3y - 1.5);
  g.stroke();

  VOXEL_SPRITES[ci] = off;
  return off;
}

function ensureAoSprites() {
  if (AO_TOP_SPRITE) return;
  const ux = ISO_UX * SPRITE_U, uy = ISO_UY * SPRITE_U;
  const vx = ISO_VX * SPRITE_U, vy = ISO_VY * SPRITE_U;
  const h  = ISO_H  * SPRITE_U;
  const T0x = SPRITE_OX, T0y = SPRITE_OY;
  const T1x = T0x + ux, T1y = T0y + uy;
  const T2x = T0x + ux + vx, T2y = T0y + uy + vy;
  const T3x = T0x + vx, T3y = T0y + vy;
  const B3x = T3x, B3y = T3y + h;
  const B2x = T2x, B2y = T2y + h;

  // Top face AO (when shadowed inside a carved canyon)
  const topC = document.createElement('canvas');
  topC.width = SPRITE_W; topC.height = SPRITE_H;
  const gt = topC.getContext('2d');
  gt.fillStyle = 'rgba(16, 10, 48, 0.26)';
  gt.beginPath();
  gt.moveTo(T0x, T0y); gt.lineTo(T1x, T1y); gt.lineTo(T2x, T2y); gt.lineTo(T3x, T3y);
  gt.closePath();
  gt.fill();
  AO_TOP_SPRITE = topC;

  // Front-right face AO (when tucked in a recessed notch)
  const rightC = document.createElement('canvas');
  rightC.width = SPRITE_W; rightC.height = SPRITE_H;
  const gr = rightC.getContext('2d');
  gr.fillStyle = 'rgba(14, 8, 46, 0.22)';
  gr.beginPath();
  gr.moveTo(T3x, T3y); gr.lineTo(T2x, T2y); gr.lineTo(B2x, B2y); gr.lineTo(B3x, B3y);
  gr.closePath();
  gr.fill();
  AO_RIGHT_SPRITE = rightC;
}

// ============================================================
// VOXEL HELPERS
// ============================================================
// Offscreen 3D slab cache (rebuilds only when voxels or camera change -> locked 60fps!)
let slabCanvas = null;
let slabCtx = null;
let slabDirty = true;
let slabCacheKey = '';

function vIdx(c, r, z) { return (c * D + r) * H + z; }
function getV(c, r, z) {
  if (c < 0 || c >= W || r < 0 || r >= D || z < 0 || z >= H) return 0;
  return voxels[vIdx(c, r, z)];
}
function setV(c, r, z, color) {
  voxels[vIdx(c, r, z)] = color;
  slabDirty = true;
}

// Exposed on the front-right firing wall (+row facing the cannons)
function getExposedFront(c, z) {
  for (let r = D - 1; r >= 0; r--) {
    const col = getV(c, r, z);
    if (col) return { c, r, z, color: col };
  }
  return null;
}

function getExposedMap() {
  const byColor = {};
  const list = [];
  for (let c = 0; c < W; c++) {
    for (let z = 0; z < H; z++) {
      const v = getExposedFront(c, z);
      if (v) {
        list.push(v);
        if (!byColor[v.color]) byColor[v.color] = [];
        byColor[v.color].push(v);
      }
    }
  }
  return { byColor, list };
}

function findBestTarget(color, slotIdx) {
  // Align slot 0 -> left side of front-right wall (c=0), slot max -> right side (c=W-1)
  const targetC = (slotIdx / Math.max(1, maxSlots - 1)) * (W - 1);
  let best = null;
  let bestScore = Infinity;
  for (let c = 0; c < W; c++) {
    for (let z = H - 1; z >= 0; z--) {
      const v = getExposedFront(c, z);
      if (v && v.color === color) {
        // Prioritize front-most layer (high r), aligned column, and top-down peeling (high z)!
        const score = (D - 1 - v.r) * 3.0 + Math.abs(c - targetC) * 0.65 + (H - 1 - z) * 0.22;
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
// LEVEL BUILDER (Exact ammo parity + fair front-exposed queue!)
// ============================================================
function buildLevel(lvl) {
  const art = lvl <= ARTS.length ? ARTS[lvl - 1] : generateProcArt(lvl);
  currentArtName = art.name;
  const grid = art.grid;
  D = grid.length;
  W = grid[0].length;
  H = art.h || 10;
  voxels = new Uint8Array(W * D * H);

  totalVoxels = 0;
  const colorTotals = {};
  const colorDepthSum = {};
  const colorMaxRow = {};

  for (let r = 0; r < D; r++) {
    const rowStr = grid[r];
    for (let c = 0; c < W; c++) {
      const ch = rowStr[c] || 'C';
      const ci = IDX[ch] || IDX.C;
      for (let z = 0; z < H; z++) {
        setV(c, r, z, ci);
        totalVoxels++;
        colorTotals[ci] = (colorTotals[ci] || 0) + 1;
        colorDepthSum[ci] = (colorDepthSum[ci] || 0) + r;
        if (colorMaxRow[ci] === undefined || r > colorMaxRow[ci]) colorMaxRow[ci] = r;
      }
    }
  }
  remainingVoxels = totalVoxels;

  // Grid dimensions matching original mosaic density (7x4 -> 7x5 -> 8x6)
  qCols = lvl <= 3 ? 7 : 8;
  const desiredRows = lvl <= 2 ? 4 : lvl <= 5 ? 5 : 6;
  const targetCannons = qCols * desiredRows;

  const rng = makeRng(lvl * 48271 + 911);
  const colors = Object.keys(colorTotals).map(Number);

  // Sort colors by front-most exposure (maxRow desc, then avgRow desc)
  colors.sort((a, b) => {
    const dr = (colorMaxRow[b] || 0) - (colorMaxRow[a] || 0);
    if (dr !== 0) return dr;
    return (colorDepthSum[b] / colorTotals[b]) - (colorDepthSum[a] / colorTotals[a]);
  });

  // Allocate cannon counts proportionally per color
  const rawPerColor = [];
  let totalChunks = 0;
  for (const ci of colors) {
    const tot = colorTotals[ci];
    const desired = Math.max(1, Math.round((tot / totalVoxels) * targetCannons));
    const count = Math.min(tot, desired);
    rawPerColor.push({ ci, tot, count });
    totalChunks += count;
  }
  while (totalChunks > targetCannons) {
    let best = rawPerColor[0];
    for (const rc of rawPerColor) if (rc.count > best.count) best = rc;
    if (best.count <= 1) break;
    best.count--;
    totalChunks--;
  }
  while (totalChunks < targetCannons) {
    let best = null;
    for (const rc of rawPerColor) {
      if (rc.tot / (rc.count + 1) >= 24 && (!best || rc.tot / rc.count > best.tot / best.count)) best = rc;
    }
    if (!best) break;
    best.count++;
    totalChunks++;
  }

  const allCannons = [];
  let nextId = 1;
  for (const rc of rawPerColor) {
    const base = Math.floor(rc.tot / rc.count);
    let rem = rc.tot - base * rc.count;
    const isFront = colorMaxRow[rc.ci] === D - 1;
    const avgDepth = colorDepthSum[rc.ci] / rc.tot;
    for (let i = 0; i < rc.count; i++) {
      const ammo = base + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
      // Earlier chunks of front-exposed colors float cleanly toward top rows!
      const frontBonus = isFront ? (i === 0 ? 12 : i === 1 ? 6 : 2) : 0;
      const priority = frontBonus + avgDepth - i * 1.15 + (rng() - 0.5) * 2.4;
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

  allCannons.sort((a, b) => b.priority - a.priority);

  qRows = Math.max(4, Math.ceil(allCannons.length / qCols));
  queue = Array.from({ length: qCols }, () => Array(qRows).fill(null));

  let idx = 0;
  for (let r = 0; r < qRows && idx < allCannons.length; r++) {
    const rowItems = [];
    for (let c = 0; c < qCols && idx < allCannons.length; c++) {
      rowItems.push(allCannons[idx++]);
    }
    for (let i = rowItems.length - 1; i > 0; i--) {
      const j = (rng() * (i + 1)) | 0;
      [rowItems[i], rowItems[j]] = [rowItems[j], rowItems[i]];
    }
    for (let c = 0; c < rowItems.length; c++) {
      queue[c][r] = rowItems[c];
    }
  }

  // Special mechanics matching original screenshots!
  // 1. Mystery '?' tiles (Level 2+)
  if (lvl >= 2) {
    const mystCount = Math.min(8, 2 + Math.floor(lvl * 0.7));
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < mystCount; tries++) {
      const c = (rng() * qCols) | 0;
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const cn = queue[c][r];
      if (cn && !cn.mystery && cn.ice === 0) {
        cn.mystery = true;
        placed++;
      }
    }
  }

  // 2. Linked golden pairs (Level 2+ — iconic in every screenshot!)
  if (lvl >= 2) {
    const linkPairs = Math.min(3, 1 + Math.floor((lvl - 1) / 2));
    let nextLink = 1;
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < linkPairs; tries++) {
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

  // 3. Frozen glassy ice cannons with countdown (Level 3+)
  if (lvl >= 3) {
    const iceCount = Math.min(5, Math.floor((lvl - 1) / 2) + 1);
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < iceCount; tries++) {
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const c = (rng() * qCols) | 0;
      const cn = queue[c][r];
      if (cn && cn.ice === 0 && !cn.linkId && !cn.mystery) {
        cn.ice = 1 + ((rng() * Math.min(4, 1 + Math.floor(lvl / 2))) | 0);
        placed++;
      }
    }
  }

  // Never hide top-row cannons
  for (let c = 0; c < qCols; c++) {
    const t = getTopCell(c);
    if (t && t.cannon.mystery) t.cannon.mystery = false;
  }

  totalCannons = allCannons.length;
  clearedCannons = 0;
  stars = 0;
  maxSlots = BASE_SLOTS;
  slots = Array(MAX_SLOTS).fill(null);
  boosters = { slot: 1, smash: 2, fan: 2 };
  bullets = [];
  particles = [];
  splashes = [];
  confetti = [];
  status = 'play';
  deadlockTimer = 0;
  hitCombo = 0;
  zoomedOut = false;
  const bz = document.getElementById('btnZoom');
  if (bz) bz.classList.remove('active');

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
    spawnSparkles(p.x, p.y, COL[top.cannon.color], 12);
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
          spawnSparkles(p.x, p.y, '#a4ecff', 14);
        }
      }
    }
  }
  if (shattered) sfxIce();
}

// ============================================================
// INTERACTION: Launching cannons & Boosters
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
  slots[si] = {
    cannon: cn,
    recoil: 0,
    muzzleFlash: 0,
    cd: 0.05,
    arriving: 0.22,
    landBounce: 0,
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
    showHint('7-й слот уже открыт!');
    return;
  }
  maxSlots = MAX_SLOTS;
  boosters.slot = 0;
  deadlockTimer = 0;
  sfxBooster();
  const p = slotCenter(MAX_SLOTS - 1);
  spawnSparkles(p.x, p.y, '#ffe052', 18);
  showHint('Открыт 7-й слот!');
}

function useSmashBooster() {
  if (status !== 'play') return;
  if (boosters.smash <= 0) {
    sfxError();
    showHint('Усилитель закончился');
    return;
  }
  // Pick waiting cannon color first, or most abundant exposed color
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

  boosters.smash--;
  sfxBooster();
  shakeTime = 0.22;

  let blasted = 0;
  const maxBlast = Math.min(85, Math.max(45, Math.round(totalVoxels * 0.035)));
  for (let r = D - 1; r >= 0 && blasted < maxBlast; r--) {
    for (let c = 0; c < W && blasted < maxBlast; c++) {
      for (let z = H - 1; z >= 0 && blasted < maxBlast; z--) {
        if (getV(c, r, z) === targetColor) {
          destroyVoxel(c, r, z, targetColor, blasted % 3 === 0);
          blasted++;
        }
      }
    }
  }
  if (blasted > 0) {
    reconcileAmmo({ [targetColor]: blasted });
    deadlockTimer = 0;
    showHint(`Удар убрал ${blasted} вокселей!`);
  }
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

  const maxClear = Math.min(90, Math.max(50, Math.round(totalVoxels * 0.038)));
  const targets = list.slice(0, maxClear);
  let destroyed = 0;
  const colorUsed = {};
  for (const v of targets) {
    if (getV(v.c, v.r, v.z)) {
      destroyVoxel(v.c, v.r, v.z, v.color, destroyed % 3 === 0);
      colorUsed[v.color] = (colorUsed[v.color] || 0) + 1;
      destroyed++;
    }
  }
  reconcileAmmo(colorUsed);
  deadlockTimer = 0;
  showHint(`Веер сдул ${destroyed} вокселей!`);
}

function reconcileAmmo(colorUsed) {
  for (const ck of Object.keys(colorUsed)) {
    const color = +ck;
    let left = colorUsed[ck];
    for (let i = 0; i < maxSlots && left > 0; i++) {
      const s = slots[i];
      if (s && s.cannon.color === color && s.cannon.ammo > 0) {
        const take = Math.min(left, s.cannon.ammo);
        s.cannon.ammo -= take;
        left -= take;
        if (s.cannon.ammo <= 0) finishSlot(i);
      }
    }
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

function destroyVoxel(c, r, z, color, spawnFx = true) {
  setV(c, r, z, 0);
  remainingVoxels--;
  stars++;
  if (!spawnFx) return;

  const pt = isoToScreen(c + 0.5, r + 0.85, z + 0.5);
  spawnImpactSplash(pt.x, pt.y, color, 4);
}

function spawnImpactSplash(x, y, color, count = 4) {
  const hex = COL[color];
  const sh = getShades(color);
  splashes.push({ x, y, color: hex, hi: sh.hi, life: 0.20, maxLife: 0.20, r: 4 + Math.random() * 4 });
  if (particles.length > 260) return;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 48 + Math.random() * 105;
    particles.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 6,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 62 - Math.random() * 42,
      size: 2.8 + Math.random() * 4.2,
      color: i === 0 ? sh.hi : (i === 1 ? sh.top : hex),
      life: 0.28 + Math.random() * 0.26,
      maxLife: 0.54,
      cube: i < 2,
      rot: Math.random() * 6,
      vrot: (Math.random() - 0.5) * 14,
    });
  }
}

function spawnSparkles(x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const spd = 45 + Math.random() * 88;
    particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 24,
      size: 3.2 + Math.random() * 4.2,
      color,
      life: 0.36 + Math.random() * 0.24,
      maxLife: 0.60,
      cube: false,
      rot: 0,
      vrot: 0,
    });
  }
}

function spawnVictoryConfetti() {
  const palette = ['#ff52a1', '#ffd538', '#44db4a', '#2cb8ff', '#9c6bff', '#ff8a2b', '#ffffff'];
  for (let i = 0; i < 65; i++) {
    confetti.push({
      x: cw * (0.1 + Math.random() * 0.8),
      y: -15 - Math.random() * 160,
      vx: (Math.random() - 0.5) * 90,
      vy: 90 + Math.random() * 150,
      size: 6 + Math.random() * 6,
      color: palette[(Math.random() * palette.length) | 0],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 9,
      life: 2.8 + Math.random() * 1.4,
    });
  }
}

function finishSlot(i) {
  const s = slots[i];
  if (!s) return;
  const p = slotCenter(i);
  spawnSparkles(p.x, p.y - 6, COL[s.cannon.color], 15);
  slots[i] = null;
  clearedCannons++;
  sfxDone();
  decrementIce();
}

// ============================================================
// WIN / LOSE / LEVEL SELECTOR
// ============================================================
function triggerWin() {
  if (status !== 'play') return;
  status = 'win';
  sfxWin();
  spawnVictoryConfetti();
  const completedLvl = level;
  level++;
  if (level > maxUnlocked) maxUnlocked = level;
  try {
    localStorage.setItem('cbv_level', String(level));
    localStorage.setItem('cbv_max_level', String(maxUnlocked));
  } catch (e) {}
  setTimeout(() => {
    showOverlay(
      'Уровень пройден!',
      `«${currentArtName}» полностью разобран!\nСобрано звёзд: ${stars} ★`,
      [
        { label: `Уровень ${level} →`, cls: '', onClick: () => buildLevel(level) },
        { label: 'Переиграть', cls: 'alt', onClick: () => { level = completedLvl; buildLevel(level); } },
      ],
      '🏆'
    );
  }, 460);
}

function triggerLose() {
  if (status !== 'play') return;
  status = 'lose';
  sfxLose();
  showOverlay(
    'Слоты заполнены!',
    'Ни одна пушка не достаёт до блоков своего цвета.\nОткрой 7-й слот или попробуй снова.',
    [
      ...(maxSlots < MAX_SLOTS ? [{
        label: '+1 слот (бесплатно)', cls: 'alt', onClick: () => {
          status = 'play';
          hideOverlay();
          useExtraSlot();
        }
      }] : []),
      { label: 'Заново', cls: '', onClick: () => buildLevel(level) },
    ],
    '😅'
  );
}

function openLevelPicker() {
  const gridEl = document.getElementById('ovGrid');
  gridEl.innerHTML = '';
  const totalShow = Math.max(ARTS.length, maxUnlocked);
  for (let i = 1; i <= totalShow; i++) {
    const btn = document.createElement('button');
    btn.className = 'lvl-chip' + (i === level ? ' cur' : '');
    const nm = i <= ARTS.length ? ARTS[i - 1].name : `Узор #${i}`;
    btn.innerHTML = `Ур. ${i}<span>${nm}</span>`;
    btn.addEventListener('click', () => {
      ensureAudio();
      level = i;
      try { localStorage.setItem('cbv_level', String(level)); } catch (e) {}
      buildLevel(level);
    });
    gridEl.appendChild(btn);
  }
  showOverlay(
    'Выбор уровня',
    'Все 12 фигур и бесконечные узоры открыты сразу — без рекламы!',
    [{ label: 'Продолжить', cls: 'gray', onClick: hideOverlay }],
    '🎨',
    true
  );
}

// ============================================================
// SIMULATION STEP
// ============================================================
function step(dt) {
  timeSec += dt;
  zoomLerp += ((zoomedOut ? 1 : 0) - zoomLerp) * Math.min(1, dt * 8.5);
  if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

  let activeOccupied = 0;
  let anyCanFire = false;
  const anyInFlight = bullets.length > 0;

  if (status === 'play') {
    for (let i = 0; i < maxSlots; i++) {
      const s = slots[i];
      if (!s) continue;
      activeOccupied++;
      s.bob += dt * 4.8;
      if (s.recoil > 0) s.recoil = Math.max(0, s.recoil - dt * 7.5);
      if (s.muzzleFlash > 0) s.muzzleFlash = Math.max(0, s.muzzleFlash - dt * 11);
      if (s.landBounce > 0) s.landBounce = Math.max(0, s.landBounce - dt * 5.5);

      if (s.arriving > 0) {
        s.arriving = Math.max(0, s.arriving - dt);
        if (s.arriving === 0) s.landBounce = 1;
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
        // Rapid hypnotic stream (~28 shots/sec, 4-5 glowing orbs in flight per cannon!)
        while (s.cd <= 0 && s.cannon.ammo > 0) {
          const tgt = findBestTarget(s.cannon.color, i);
          if (!tgt) break;
          s.cd += 0.036;
          s.recoil = 1;
          s.muzzleFlash = 1;
          const from = slotCenter(i);
          const to = isoToScreen(tgt.c + 0.5, tgt.r + 0.85, tgt.z + 0.5);

          setV(tgt.c, tgt.r, tgt.z, 0);
          s.cannon.ammo--;
          remainingVoxels--;
          stars++;

          bullets.push({
            fx: from.x - layout.slotUnit * 0.22,
            fy: from.y - layout.slotUnit * 0.36,
            tx: to.x,
            ty: to.y,
            color: s.cannon.color,
            t: 0,
            dur: 0.14 + Math.hypot(to.x - from.x, to.y - from.y) * 0.00024,
          });
        }
      }
    }

    if (remainingVoxels <= 0 && bullets.length === 0) {
      for (let i = 0; i < maxSlots; i++) {
        if (slots[i] && slots[i].cannon.ammo <= 0) finishSlot(i);
      }
      triggerWin();
    }

    if (activeOccupied >= maxSlots && !anyCanFire && !anyInFlight && remainingVoxels > 0) {
      deadlockTimer += dt;
      if (deadlockTimer > 1.1) triggerLose();
    } else {
      deadlockTimer = 0;
    }
  }

  // Bullets
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.t += dt / b.dur;
    if (b.t >= 1) {
      const now = timeSec;
      if (now - lastHitTime < 0.24) hitCombo++; else hitCombo = 0;
      lastHitTime = now;
      sfxHit(hitCombo);
      spawnImpactSplash(b.tx, b.ty, b.color, 3);
      bullets.splice(i, 1);
    }
  }

  // Impact splashes
  for (let i = splashes.length - 1; i >= 0; i--) {
    splashes[i].life -= dt;
    if (splashes[i].life <= 0) splashes.splice(i, 1);
  }

  // Debris particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 360 * dt;
    p.rot += p.vrot * dt;
  }

  // Confetti
  for (let i = confetti.length - 1; i >= 0; i--) {
    const cf = confetti[i];
    cf.life -= dt;
    if (cf.life <= 0 || cf.y > ch + 20) { confetti.splice(i, 1); continue; }
    cf.x += cf.vx * dt;
    cf.y += cf.vy * dt;
    cf.rot += cf.vrot * dt;
  }

  // Live HUD updates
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
// LAYOUT & ASYMMETRIC 3/4 ISOMETRIC PROJECTION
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
  const padX = Math.max(10, Math.min(18, cw * 0.028));
  const topSafe = 54;

  // 1. Tight crisp white ceramic bottom queue grid (matching original mosaic!)
  const maxGridW = Math.min(cw - padX * 2, 460);
  const gridMaxH = ch * 0.36;
  const gap = 2.5;
  const tileSize = Math.floor(Math.min(
    (maxGridW - (qCols - 1) * gap) / qCols,
    (gridMaxH - (qRows - 1) * gap) / qRows,
    54
  ));
  const gridW = qCols * tileSize + (qCols - 1) * gap;
  const gridH = qRows * tileSize + (qRows - 1) * gap;
  const gridX = Math.round((cw - gridW) / 2);
  const gridY = Math.round(ch - gridH - Math.max(14, ch * 0.020));

  // 2. 3 Glossy Boosters RIGHT-ALIGNED directly above the right side of the grid!
  //    (Tucked naturally into the triangular pocket beneath the rising diagonal slots,
  //     just like Play Store screenshots #1 & #2!)
  const boostSize = Math.round(Math.min(48, Math.max(38, tileSize * 0.94)));
  const boostGap = 8;
  const boostTotalW = boostSize * 3 + boostGap * 2;
  const boostX = Math.round(gridX + gridW - boostTotalW - 2);
  const boostY = Math.round(gridY - boostSize - 11);

  // 3. Monumental 3D Voxel Slab (asymmetric 3/4 isometric camera!)
  // Total spans in voxel unit `u`:
  const spanW = ISO_UX * W + ISO_VX * D;
  const spanH = (-ISO_UY) * W + ISO_VY * D + ISO_H * H;

  // Available height from top of screen down to slot 0 clearance above grid
  const topAnchor = topSafe * (0.20 + zoomLerp * 0.90);
  const availH = (gridY - 72) - topAnchor;
  const availW = cw * (1.02 - zoomLerp * 0.22);

  let u = Math.min(availW / spanW, (availH * 0.84) / spanH);
  u = Math.max(5.5, u) * (1 - zoomLerp * 0.20);

  const ux = ISO_UX * u, uy = ISO_UY * u;
  const vx = ISO_VX * u, vy = ISO_VY * u;
  const vz = -ISO_H * u;

  // Screen bounds of slab relative to origin (c=0, r=0, z=0):
  const slabW = spanW * u;
  const slabH = spanH * u;
  const originX = (cw - slabW) * 0.5;
  let topY = topAnchor + Math.max(0, (availH - slabH) * 0.14);
  let originY = topY - (uy * W + vz * H);

  // 4. Diagonal Isometric Firing Slots strictly parallel to Front-Right Edge!
  const botX = originX + vx * D;
  const botY = originY + vy * D;
  const rightX = originX + ux * W + vx * D;
  const rightY = originY + uy * W + vy * D;

  // Generous firing lane so glowing orb streams clearly arc up into the voxel wall!
  const firingDist = Math.max(58, u * 4.8) * (1 - zoomLerp * 0.16);
  const dirLen = Math.hypot(ISO_VX, ISO_VY);
  const shiftX = (ISO_VX / dirLen) * firingDist;
  const shiftY = (ISO_VY / dirLen) * firingDist;

  // Span the 7 slots neatly along the front-right face
  const insetStart = 0.03;
  const insetEnd = 0.93;
  let slotStartX = botX + (rightX - botX) * insetStart + shiftX - u * 0.8;
  let slotStartY = botY + (rightY - botY) * insetStart + shiftY;
  let slotEndX   = botX + (rightX - botX) * insetEnd + shiftX;
  let slotEndY   = botY + (rightY - botY) * insetEnd + shiftY;

  // Clamp horizontally inside screen margins while preserving exact isometric slope!
  const marginX = 32;
  if (slotEndX > cw - marginX) {
    const excess = slotEndX - (cw - marginX);
    slotEndX -= excess;
    slotEndY -= excess * (ISO_UY / ISO_UX);
  }
  if (slotStartX < marginX) {
    const deficit = marginX - slotStartX;
    slotStartX += deficit;
    slotStartY += deficit * (ISO_UY / ISO_UX);
  }

  // Guarantee ZERO overlap between slots and the white grid OR right-aligned boosters!
  const slotLen = Math.hypot(slotEndX - slotStartX, slotEndY - slotStartY);
  const slotUnit = Math.min(46, Math.max(24, slotLen / 6.75));
  const slotPadClear = slotUnit * 0.44;

  let maxOverlap = 0;
  for (let i = 0; i < MAX_SLOTS; i++) {
    const t = i / (MAX_SLOTS - 1);
    const sx = slotStartX + (slotEndX - slotStartX) * t;
    const sy = slotStartY + (slotEndY - slotStartY) * t;
    const overBoostX = sx + slotUnit * 0.48 > boostX - 4 && sx - slotUnit * 0.48 < boostX + boostTotalW + 4;
    const ceiling = overBoostX ? (boostY - slotPadClear - 12) : (gridY - slotPadClear - 12);
    if (sy > ceiling) maxOverlap = Math.max(maxOverlap, sy - ceiling);
  }

  if (maxOverlap > 0) {
    slotStartY -= maxOverlap;
    slotEndY -= maxOverlap;
    originY -= maxOverlap * 0.92;
  } else {
    // Settle slab+slots gracefully down into the upper-middle space so there is NO dead purple void!
    let minGapBelow = Infinity;
    for (let i = 0; i < MAX_SLOTS; i++) {
      const t = i / (MAX_SLOTS - 1);
      const sx = slotStartX + (slotEndX - slotStartX) * t;
      const sy = slotStartY + (slotEndY - slotStartY) * t;
      const overBoostX = sx + slotUnit * 0.48 > boostX - 4 && sx - slotUnit * 0.48 < boostX + boostTotalW + 4;
      const ceiling = overBoostX ? (boostY - slotPadClear - 12) : (gridY - slotPadClear - 12);
      minGapBelow = Math.min(minGapBelow, ceiling - sy);
    }
    if (minGapBelow > 18 && minGapBelow < 320) {
      const nudge = minGapBelow * 0.68;
      slotStartY += nudge;
      slotEndY += nudge;
      originY += nudge * 0.72;
    }
  }

  layout = {
    u, ux, uy, vx, vy, vz, originX, originY,
    gridX, gridY, gridW, gridH, tileSize, gap,
    boostX, boostY, boostSize, boostGap, boostTotalW,
    slotStartX, slotStartY, slotEndX, slotEndY,
    slotLen, slotUnit,
  };
}

function isoToScreen(c, r, z) {
  return {
    x: layout.originX + c * layout.ux + r * layout.vx,
    y: layout.originY + c * layout.uy + r * layout.vy + z * layout.vz,
  };
}

function slotCenter(i) {
  const t = MAX_SLOTS > 1 ? i / (MAX_SLOTS - 1) : 0.5;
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
// RENDERING HELPERS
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

function drawOutlinedText(txt, x, y, size, fill = '#fff', stroke = '#1c1342', lw = 4) {
  ctx.font = `900 ${size}px "Trebuchet MS", "Segoe UI Rounded", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.strokeText(txt, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(txt, x, y);
}

// Draw an isometric rounded pad lying flat on the 3D ground plane!
function drawIsoPadPath(cx, cy, wUnits, dUnits, cornerFrac = 0.28) {
  // Basis aligned with ground plane
  const ux = ISO_UX * wUnits, uy = ISO_UY * wUnits;
  const vx = ISO_VX * dUnits, vy = ISO_VY * dUnits;
  const p = [
    { x: cx - ux - vx, y: cy - uy - vy }, // back-left
    { x: cx + ux - vx, y: cy + uy - vy }, // back-right
    { x: cx + ux + vx, y: cy + uy + vy }, // front-right
    { x: cx - ux + vx, y: cy - uy + vy }, // front-left
  ];
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const prev = p[(i + 3) % 4];
    const curr = p[i];
    const next = p[(i + 1) % 4];
    const ax = curr.x + (prev.x - curr.x) * cornerFrac;
    const ay = curr.y + (prev.y - curr.y) * cornerFrac;
    const bx = curr.x + (next.x - curr.x) * cornerFrac;
    const by = curr.y + (next.y - curr.y) * cornerFrac;
    if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
    ctx.quadraticCurveTo(curr.x, curr.y, bx, by);
  }
  ctx.closePath();
}

// ============================================================
// PLUSH 3D VINYL-TOY CANNON MASCOTS (1:1 Original Toy Style!)
// ============================================================
function drawCannonMascot(x, y, size, colorIdx, ammo, opts = {}) {
  const s = getShades(colorIdx);
  const scale = size / 44;
  ctx.save();
  ctx.translate(x, y);

  if (opts.recoil) {
    // Recoil down-right away from the voxel slab
    ctx.translate(opts.recoil * 3.2 * scale, opts.recoil * 2.6 * scale);
    ctx.scale(1 + opts.recoil * 0.06, 1 - opts.recoil * 0.06);
  }
  if (opts.landBounce) {
    const b = Math.sin(opts.landBounce * Math.PI);
    ctx.scale(1 + b * 0.14, 1 - b * 0.12);
  }
  ctx.scale(scale, scale);

  if (opts.facingSlab) {
    // === 3/4 GLOSSY VINYL-TOY CANNON ON DIAGONAL SLOT ===
    // Ground ambient shadow
    ctx.fillStyle = 'rgba(14, 8, 42, 0.42)';
    ctx.beginPath();
    ctx.ellipse(2, 12.5, 16.5, 7.2, -0.38, 0, Math.PI * 2);
    ctx.fill();

    // 4 cute stubby round vinyl paws underneath
    const paws = [[-9, 10], [-1, 13], [8.5, 10.5], [13, 6]];
    for (const [px, py] of paws) {
      const pg = ctx.createRadialGradient(px - 1.2, py - 1.5, 0.5, px, py, 4.8);
      pg.addColorStop(0, s.base);
      pg.addColorStop(1, s.dark);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Back-left rounded vinyl ear (behind body)
    ctx.fillStyle = s.left;
    ctx.beginPath();
    ctx.ellipse(-6.5, -13.5, 4.5, 6.2, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Cylindrical protruding cannon barrel/snout pointing UP-LEFT at slab
    ctx.save();
    ctx.translate(-11, -7.5);
    ctx.rotate(-0.62);
    // Barrel tube
    const bg = ctx.createLinearGradient(0, -7, 0, 7);
    bg.addColorStop(0, s.hi);
    bg.addColorStop(0.45, s.base);
    bg.addColorStop(1, s.left);
    ctx.fillStyle = bg;
    drawRoundedRect(-11, -6.5, 15, 13, 5.5);
    ctx.fill();
    // Glowing beveled muzzle rim
    ctx.fillStyle = s.hi;
    ctx.beginPath();
    ctx.ellipse(-10.2, 0, 4.2, 6.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Deep barrel bore
    ctx.fillStyle = '#1d1238';
    ctx.beginPath();
    ctx.ellipse(-10.6, 0, 2.5, 4.3, 0, 0, Math.PI * 2);
    ctx.fill();
    // Muzzle firing glow!
    if (opts.muzzleFlash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${(opts.muzzleFlash * 0.9).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(-13, 0, 4.5 * opts.muzzleFlash, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Plump 3D rounded cube-pill torso (multi-stop studio shading, NO heavy black border!)
    const bodyG = ctx.createRadialGradient(-3, -9, 2, 2, 2, 23);
    bodyG.addColorStop(0, s.rim);
    bodyG.addColorStop(0.28, s.hi);
    bodyG.addColorStop(0.62, s.base);
    bodyG.addColorStop(1, s.left);
    ctx.fillStyle = bodyG;
    drawRoundedRect(-14.5, -13.5, 30, 24.5, 11);
    ctx.fill();

    // Soft bottom-right ambient bounce shading
    ctx.fillStyle = 'rgba(20, 12, 54, 0.14)';
    ctx.beginPath();
    ctx.ellipse(3, 8.5, 11, 3.2, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Plump rounded front-right vinyl ear
    const earG = ctx.createRadialGradient(5.5, -17, 1, 7, -14, 7.5);
    earG.addColorStop(0, s.rim);
    earG.addColorStop(0.55, s.base);
    earG.addColorStop(1, s.left);
    ctx.fillStyle = earG;
    ctx.beginPath();
    ctx.ellipse(7.5, -14, 4.6, 6.4, 0.30, 0, Math.PI * 2);
    ctx.fill();

    // Glossy vinyl specular sheen pill on top
    ctx.fillStyle = 'rgba(255, 255, 255, 0.44)';
    ctx.beginPath();
    ctx.ellipse(1.5, -9, 7.5, 3.0, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.arc(-6.5, -7.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Crisp subtle rim contour (very delicate, like rendered 3D clay!)
    ctx.strokeStyle = 'rgba(24, 14, 58, 0.20)';
    ctx.lineWidth = 1.2;
    drawRoundedRect(-14.5, -13.5, 30, 24.5, 11);
    ctx.stroke();

    // Bold crisp white-outlined ammo counter right at lower front (identical to Play Store 650/637/640!)
    if (ammo != null && ammo > 0) {
      const txt = String(ammo);
      const fs = txt.length >= 3 ? 13.5 : 15;
      drawOutlinedText(txt, 1, 7.5, fs, '#ffffff', '#22184a', 4.6);
    }
  } else {
    // === ULTRA-CLEAN 3D GLOSSY CANNON BLOCK INSIDE WHITE CERAMIC TILE ===
    // Ground contact shadow on white tile
    ctx.fillStyle = 'rgba(34, 26, 78, 0.20)';
    drawRoundedRect(-16.5, -9.5, 33, 27, 8.5);
    ctx.fill();

    // Cute rounded snout/barrel peeking cleanly upward from top edge
    const sg = ctx.createLinearGradient(-6, -20, 6, -12);
    sg.addColorStop(0, s.hi);
    sg.addColorStop(0.6, s.base);
    sg.addColorStop(1, s.left);
    ctx.fillStyle = sg;
    drawRoundedRect(-6.5, -19.5, 13, 9, 4.5);
    ctx.fill();
    // Little top highlight on barrel
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    drawRoundedRect(-4, -18.2, 8, 2.5, 1.2);
    ctx.fill();

    // Tiny plump rounded ears flanking the barrel
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.ellipse(-10.5, -14.5, 3.2, 4.2, -0.25, 0, Math.PI * 2);
    ctx.ellipse(10.5, -14.5, 3.2, 4.2, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Chunky 3D vertical front skirt (gives thick tactile block height!)
    const skirtG = ctx.createLinearGradient(0, 4, 0, 17);
    skirtG.addColorStop(0, s.right);
    skirtG.addColorStop(1, s.leftBot);
    ctx.fillStyle = skirtG;
    drawRoundedRect(-16.5, -7, 33, 23.5, 8);
    ctx.fill();

    // Main glossy pillowed top cube face
    const faceG = ctx.createLinearGradient(0, -14.5, 0, 11.5);
    faceG.addColorStop(0, s.topHi);
    faceG.addColorStop(0.45, s.base);
    faceG.addColorStop(1, s.right);
    ctx.fillStyle = faceG;
    drawRoundedRect(-16.5, -14.5, 33, 25.5, 8);
    ctx.fill();

    // Soft bright inner top cushion sheen
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    drawRoundedRect(-13, -12, 26, 7.5, 4);
    ctx.fill();

    // Subtle specular glint dot
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-9.5, -9, 2.5, 1.4, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Crisp rim outline (keeps crisp white/cream cannons distinct on white tiles!)
    ctx.strokeStyle = 'rgba(30, 22, 70, 0.18)';
    ctx.lineWidth = 1.25;
    drawRoundedRect(-16.5, -14.5, 33, 31, 8);
    ctx.stroke();

    // Gentle glossy shimmer when unlocked & color is immediately exposed on the slab
    if (opts.readyGlow) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(opts.readyGlow * 0.22).toFixed(2)})`;
      drawRoundedRect(-15, -13, 30, 11, 5);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ============================================================
// 3D VOXEL SLAB RENDERER (Offscreen cached beveled sprites + Canyon AO!)
// ============================================================
function drawVoxelSlab() {
  ensureAoSprites();
  const key = `${cw}x${ch}x${dpr}|${layout.u.toFixed(2)}|${layout.originX.toFixed(1)}|${layout.originY.toFixed(1)}`;
  if (!slabCanvas || slabCanvas.width !== canvas.width || slabCanvas.height !== canvas.height) {
    slabCanvas = document.createElement('canvas');
    slabCanvas.width = canvas.width;
    slabCanvas.height = canvas.height;
    slabCtx = slabCanvas.getContext('2d');
    slabDirty = true;
  }

  if (slabDirty || slabCacheKey !== key) {
    slabCacheKey = key;
    slabDirty = false;

    slabCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    slabCtx.clearRect(0, 0, cw, ch);

    const scale = layout.u / SPRITE_U;
    const drawW = SPRITE_W * scale;
    const drawH = SPRITE_H * scale;
    const offX = SPRITE_OX * scale;
    const offY = SPRITE_OY * scale;

    // Soft dramatic ambient floor shadow beneath the entire 3D block
    const p00 = isoToScreen(0, 0, 0);
    const p10 = isoToScreen(W, 0, 0);
    const p11 = isoToScreen(W, D, 0);
    const p01 = isoToScreen(0, D, 0);
    slabCtx.fillStyle = 'rgba(12, 7, 38, 0.42)';
    slabCtx.beginPath();
    slabCtx.moveTo(p00.x - 6, p00.y + 8);
    slabCtx.lineTo(p10.x + 8, p10.y + 8);
    slabCtx.lineTo(p11.x + 12, p11.y + 16);
    slabCtx.lineTo(p01.x, p01.y + 20);
    slabCtx.closePath();
    slabCtx.fill();

    // Strict back-to-front painter's order for asymmetric 3/4 camera
    const maxDiag = W + D - 2;
    for (let diag = 0; diag <= maxDiag; diag++) {
      const cMax = Math.min(W - 1, W - 1 - Math.max(0, diag - (D - 1)));
      const cMin = Math.max(0, W - 1 - diag);
      for (let c = cMax; c >= cMin; c--) {
        const r = diag - (W - 1 - c);
        for (let z = 0; z < H; z++) {
          const ci = getV(c, r, z);
          if (!ci) continue;

          const showTop   = z === H - 1 || !getV(c, r, z + 1);
          const showLeft  = c === 0     || !getV(c - 1, r, z);
          const showRight = r === D - 1 || !getV(c, r + 1, z);
          if (!showTop && !showLeft && !showRight) continue;

          const spr = buildVoxelSprite(ci);
          const T0 = isoToScreen(c, r, z + 1);
          const dx = T0.x - offX;
          const dy = T0.y - offY;
          slabCtx.drawImage(spr, dx, dy, drawW, drawH);

          // Dynamic Canyon Ambient Occlusion!
          if (showTop && z < H - 1) {
            if (getV(c + 1, r, z + 1) || getV(c, r - 1, z + 1)) {
              slabCtx.drawImage(AO_TOP_SPRITE, dx, dy, drawW, drawH);
            }
          }
          if (showRight && r < D - 1) {
            if (getV(c - 1, r + 1, z) || getV(c + 1, r + 1, z)) {
              slabCtx.drawImage(AO_RIGHT_SPRITE, dx, dy, drawW, drawH);
            }
          }
        }
      }
    }
  }

  ctx.drawImage(slabCanvas, 0, 0, cw, ch);
}

// ============================================================
// ISOMETRIC 3D DIAGONAL FIRING SLOTS
// ============================================================
function drawFiringSlots() {
  const wU = layout.slotUnit * 0.41;
  const dU = layout.slotUnit * 0.56;

  // 1. Isometric floor pads lying flat on the 3D ground plane
  for (let i = 0; i < MAX_SLOTS; i++) {
    const pt = slotCenter(i);
    const isLockedExtra = i >= maxSlots;

    ctx.save();
    // Subtle dark drop shadow beneath pad rim
    drawIsoPadPath(pt.x, pt.y + 3, wU, dU, 0.32);
    ctx.fillStyle = 'rgba(12, 7, 38, 0.36)';
    ctx.fill();

    // Main isometric glass pad
    drawIsoPadPath(pt.x, pt.y, wU, dU, 0.32);
    if (isLockedExtra) {
      const pg = ctx.createLinearGradient(pt.x - 16, pt.y - 12, pt.x + 16, pt.y + 12);
      pg.addColorStop(0, 'rgba(255, 255, 255, 0.30)');
      pg.addColorStop(1, 'rgba(195, 185, 255, 0.14)');
      ctx.fillStyle = pg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Chunky isometric-aligned glossy '+' emblem!
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.transform(ISO_UX, ISO_UY, ISO_VX, ISO_VY, 0, 0);
      const pr = layout.slotUnit * 0.28;
      const pw = pr * 0.44;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#332578';
      ctx.lineWidth = 2.2;
      drawRoundedRect(-pr, -pw / 2, pr * 2, pw, pw * 0.35);
      ctx.fill(); ctx.stroke();
      drawRoundedRect(-pw / 2, -pr, pw, pr * 2, pw * 0.35);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-pr + 1.5, -pw / 2 + 1.2, pr * 2 - 3, pw - 2.4);
      ctx.restore();
    } else {
      ctx.fillStyle = 'rgba(22, 15, 60, 0.44)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(205, 198, 255, 0.62)';
      ctx.lineWidth = 2.0;
      ctx.stroke();
      // Subtle top inner glass highlight
      drawIsoPadPath(pt.x, pt.y - 0.5, wU * 0.86, dU * 0.84, 0.30);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2. Active cannons drawn back-to-front (from right-most high slot down to left-most low slot!)
  for (let i = maxSlots - 1; i >= 0; i--) {
    const s = slots[i];
    if (!s) continue;
    const to = slotCenter(i);
    let drawX = to.x, drawY = to.y - layout.slotUnit * 0.24;
    if (s.arriving > 0) {
      const p = 1 - s.arriving / 0.22;
      const ease = 1 - Math.pow(1 - p, 3);
      drawX = s.fromX + (to.x - s.fromX) * ease;
      drawY = s.fromY + (drawY - s.fromY) * ease - Math.sin(p * Math.PI) * 38;
    } else {
      drawY += Math.sin(s.bob) * (s.stuck ? 0.5 : 1.3);
    }

    drawCannonMascot(drawX, drawY, layout.slotUnit * 1.12, s.cannon.color, s.cannon.ammo, {
      facingSlab: true,
      recoil: s.recoil,
      muzzleFlash: s.muzzleFlash,
      landBounce: s.landBounce,
    });

    // Subtle waiting indicator if cannon is waiting for its color to become exposed
    if (s.stuck && s.arriving <= 0) {
      const pulse = 0.72 + Math.sin(timeSec * 6 + i) * 0.28;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#ffd93b';
      ctx.strokeStyle = '#291e5e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(drawX + layout.slotUnit * 0.34, drawY - layout.slotUnit * 0.32, 4.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
}

// ============================================================
// RIGHT-ALIGNED GLOSSY BOOSTER BUTTONS (Play Store #1 & #2 style!)
// ============================================================
function drawBoosters() {
  const { boostX, boostY, boostSize, boostGap } = layout;
  const items = [
    { id: 'slot',  count: maxSlots < MAX_SLOTS ? 1 : 0, locked: maxSlots >= MAX_SLOTS },
    { id: 'smash', count: boosters.smash, locked: false },
    { id: 'fan',   count: boosters.fan,   locked: false },
  ];

  items.forEach((b, i) => {
    const x = boostX + i * (boostSize + boostGap);
    const y = boostY;
    const disabled = b.locked || b.count <= 0;
    const cx = x + boostSize / 2;
    const cy = y + boostSize / 2;
    const r = boostSize * 0.29;

    ctx.save();
    // Soft shadow
    ctx.fillStyle = 'rgba(12, 7, 40, 0.42)';
    drawRoundedRect(x, y + 6, boostSize, boostSize, 13);
    ctx.fill();

    // Thick lavender-white 3D ceramic lip
    ctx.fillStyle = disabled ? '#8d86b2' : '#c0b9e4';
    drawRoundedRect(x, y + 4, boostSize, boostSize, 13);
    ctx.fill();

    // Glossy white rounded-square face (clean cohesive Apple-Arcade look!)
    const fg = ctx.createLinearGradient(0, y, 0, y + boostSize);
    if (disabled) {
      fg.addColorStop(0, '#cec9e6');
      fg.addColorStop(1, '#b1abd1');
    } else {
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.68, '#f4f2ff');
      fg.addColorStop(1, '#e3dff7');
    }
    ctx.fillStyle = fg;
    drawRoundedRect(x, y, boostSize, boostSize, 13);
    ctx.fill();

    ctx.strokeStyle = disabled ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.96)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Glossy top sheen pill
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    drawRoundedRect(x + 6, y + 3.5, boostSize - 12, boostSize * 0.24, 6);
    ctx.fill();

    // Custom glossy vector icons matching Play Store screenshots
    ctx.save();
    ctx.translate(cx, cy - 0.5);
    ctx.globalAlpha = disabled ? 0.42 : 1;

    if (b.id === 'slot') {
      // Glossy emerald '+1' slot icon
      const g = ctx.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, '#8ff768');
      g.addColorStop(0.55, '#3fd13e');
      g.addColorStop(1, '#239e2b');
      ctx.fillStyle = g;
      drawRoundedRect(-r * 0.84, -r * 0.30, r * 1.68, r * 0.60, r * 0.22);
      ctx.fill();
      drawRoundedRect(-r * 0.30, -r * 0.84, r * 0.60, r * 1.68, r * 0.22);
      ctx.fill();
      ctx.strokeStyle = '#186b20';
      ctx.lineWidth = 1.6;
      drawRoundedRect(-r * 0.84, -r * 0.30, r * 1.68, r * 0.60, r * 0.22);
      ctx.stroke();
      drawRoundedRect(-r * 0.30, -r * 0.84, r * 0.60, r * 1.68, r * 0.22);
      ctx.stroke();
      ctx.fillStyle = g;
      ctx.fillRect(-r * 0.72, -r * 0.20, r * 1.44, r * 0.40);
    } else if (b.id === 'smash') {
      // Glossy golden smash mallet / lightning wand (matching screenshot #2 yellow tool!)
      ctx.rotate(-0.45);
      // Handle
      const hg = ctx.createLinearGradient(-r * 0.2, 0, r * 0.2, r * 1.1);
      hg.addColorStop(0, '#ffd452');
      hg.addColorStop(1, '#e68300');
      ctx.fillStyle = hg;
      drawRoundedRect(-r * 0.22, -r * 0.1, r * 0.44, r * 1.15, r * 0.18);
      ctx.fill();
      ctx.strokeStyle = '#8c4b00'; ctx.lineWidth = 1.5; ctx.stroke();
      // Glossy golden head
      const mg = ctx.createLinearGradient(-r * 0.85, -r * 0.8, r * 0.85, 0);
      mg.addColorStop(0, '#fff280');
      mg.addColorStop(0.5, '#ffbe1a');
      mg.addColorStop(1, '#ff8800');
      ctx.fillStyle = mg;
      drawRoundedRect(-r * 0.86, -r * 0.82, r * 1.72, r * 0.84, r * 0.30);
      ctx.fill();
      ctx.strokeStyle = '#8c4b00'; ctx.lineWidth = 1.6; ctx.stroke();
      // Sheen
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      drawRoundedRect(-r * 0.62, -r * 0.68, r * 1.24, r * 0.24, r * 0.12);
      ctx.fill();
    } else {
      // Glossy 3-blade cyan propeller fan (1:1 Play Store screenshot #1 & #2!)
      for (let k = 0; k < 3; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI * 2) / 3 - 0.3);
        const pg = ctx.createLinearGradient(0, -r * 1.15, 0, 0);
        pg.addColorStop(0, '#85e8ff');
        pg.addColorStop(0.55, '#2bb2ff');
        pg.addColorStop(1, '#1576e8');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.62, r * 0.45, r * 0.62, 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1152a3';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1152a3'; ctx.lineWidth = 1.7; ctx.stroke();
    }
    ctx.restore();

    // Glossy cyan-blue circular count badge (1:1 Play Store bottom-right corner!)
    if (!disabled) {
      const bx = x + boostSize - 3;
      const by = y + boostSize - 3;
      ctx.fillStyle = 'rgba(14, 9, 44, 0.32)';
      ctx.beginPath(); ctx.arc(bx, by + 2, 10, 0, Math.PI * 2); ctx.fill();
      const cg = ctx.createLinearGradient(bx, by - 10, bx, by + 10);
      cg.addColorStop(0, '#55d1ff');
      cg.addColorStop(1, '#1a8cff');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11px "Trebuchet MS", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(b.count), bx, by + 0.5);
    }
    ctx.restore();
  });
}

// ============================================================
// CRISP CERAMIC WHITE QUEUE BOARD (1:1 Play Store Mosaic!)
// ============================================================
function drawQueueGrid() {
  const { gridX, gridY, gridW, gridH, tileSize, gap } = layout;
  const exposed = getExposedMap().byColor;
  const freeSlot = countFreeSlots() > 0;

  // Deep navy frame behind the crisp ceramic tiles (creates those razor-sharp dark grid lines!)
  ctx.save();
  ctx.fillStyle = '#18113f';
  drawRoundedRect(gridX - 3, gridY - 3, gridW + 6, gridH + 9, 12);
  ctx.fill();
  ctx.restore();

  // Draw crisp glossy white ceramic cells
  for (let r = 0; r < qRows; r++) {
    for (let c = 0; c < qCols; c++) {
      const x = gridX + c * (tileSize + gap);
      const y = gridY + r * (tileSize + gap);

      // Subtle 3D bottom lip
      ctx.fillStyle = '#cbc5e2';
      drawRoundedRect(x, y + 2.5, tileSize, tileSize, 7);
      ctx.fill();

      // Bright pure white face
      const tg = ctx.createLinearGradient(0, y, 0, y + tileSize);
      tg.addColorStop(0, '#ffffff');
      tg.addColorStop(0.8, '#f8f7fd');
      tg.addColorStop(1, '#ebe8f7');
      ctx.fillStyle = tg;
      drawRoundedRect(x, y, tileSize, tileSize, 7);
      ctx.fill();
    }
  }

  // Draw cannons, mystery '?', glassy ice cubes, and golden linked pairs!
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

      if (cn.mystery) {
        // Crisp ivory Mystery '?' tile (identical to Play Store screenshots!)
        const mg = ctx.createLinearGradient(0, y + 3, 0, y + tileSize - 3);
        mg.addColorStop(0, '#fffdf7');
        mg.addColorStop(1, '#e7e3f5');
        ctx.fillStyle = mg;
        drawRoundedRect(x + 3, y + 3, tileSize - 6, tileSize - 6, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(40, 32, 86, 0.14)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        drawOutlinedText('?', p.x, p.y + 1, Math.round(tileSize * 0.54), '#ffffff', '#2d2654', 4.2);
      } else {
        const isReady = unlocked && !cn.ice && freeSlot && exposed[cn.color] && exposed[cn.color].length > 0;
        const readyGlow = isReady ? (0.5 + 0.5 * Math.sin(timeSec * 5.2 + c)) : 0;
        const bobY = isReady ? -Math.sin(timeSec * 4.5 + c) * 1.1 : 0;
        const yOff = (unlocked ? 1.5 : 2.5) + bobY;

        ctx.save();
        if (!unlocked) ctx.globalAlpha = 0.94;
        drawCannonMascot(p.x, p.y + yOff, tileSize * 0.91, cn.color, cn.ammo, {
          facingSlab: false,
          readyGlow,
        });
        ctx.restore();
      }

      // Glossy translucent 3D Ice Cube overlay (identical to Play Store screenshots!)
      if (cn.ice > 0) {
        ctx.save();
        const ig = ctx.createLinearGradient(x, y, x + tileSize, y + tileSize);
        ig.addColorStop(0, 'rgba(180, 238, 255, 0.72)');
        ig.addColorStop(0.5, 'rgba(110, 206, 255, 0.58)');
        ig.addColorStop(1, 'rgba(72, 168, 245, 0.74)');
        ctx.fillStyle = ig;
        drawRoundedRect(x + 1.5, y + 1.5, tileSize - 3, tileSize - 3, 7);
        ctx.fill();

        // Frosty diagonal crystalline reflections
        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.beginPath();
        ctx.moveTo(x + 5, y + 3);
        ctx.lineTo(x + tileSize * 0.45, y + 3);
        ctx.lineTo(x + 5, y + tileSize * 0.45);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.beginPath();
        ctx.moveTo(x + tileSize * 0.62, y + 3);
        ctx.lineTo(x + tileSize * 0.80, y + 3);
        ctx.lineTo(x + tileSize * 0.26, y + tileSize - 3);
        ctx.lineTo(x + tileSize * 0.10, y + tileSize - 3);
        ctx.closePath();
        ctx.fill();

        // Bright frosty bevel border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 2.0;
        drawRoundedRect(x + 2, y + 2, tileSize - 4, tileSize - 4, 6.5);
        ctx.stroke();

        // Crisp blue-outlined ice countdown badge
        drawOutlinedText(String(cn.ice), p.x, p.y + 1, Math.round(tileSize * 0.44), '#ffffff', '#19569c', 4.2);
        ctx.restore();
      }

      // Glossy 3D Golden-Orange Linked Pair Frame (1:1 Play Store screenshots!)
      if (cn.linkId && !drawnLinks.has(cn.linkId)) {
        const partner = findLinkedPartner(c, r, cn.linkId);
        if (partner && partner.col > c) {
          drawnLinks.add(cn.linkId);
          ctx.save();
          const lw = tileSize * 2 + gap;
          // Outer warm orange-gold stadium border
          ctx.strokeStyle = '#ff981a';
          ctx.lineWidth = 4.5;
          drawRoundedRect(x + 1, y + 1, lw - 2, tileSize - 2, 9);
          ctx.stroke();
          // Inner bright yellow-gold highlight line
          ctx.strokeStyle = '#ffe566';
          ctx.lineWidth = 1.6;
          drawRoundedRect(x + 1, y + 1, lw - 2, tileSize - 2, 9);
          ctx.stroke();
          // Metallic white-and-gold double clasp joining the two tiles
          const bx = x + tileSize - 3.5;
          const by = y + tileSize * 0.26;
          const bw = gap + 7;
          const bh = tileSize * 0.48;
          ctx.fillStyle = '#ff981a';
          drawRoundedRect(bx, by, bw, bh, 4);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          drawRoundedRect(bx + 2, by + 2.5, bw - 4, bh - 5, 2.5);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }
}

// ============================================================
// GLOWING ORB STREAMS, PAINT SPLASHES & CONFETTI
// ============================================================
function drawBulletsAndParticles() {
  // 1. Rapid dotted stream of glowing color-matched energy orbs
  for (const b of bullets) {
    const t = Math.min(1, b.t);
    const x = b.fx + (b.tx - b.fx) * t;
    const y = b.fy + (b.ty - b.fy) * t - Math.sin(t * Math.PI) * 10;
    const sh = getShades(b.color);

    // Subtle luminous trail dot
    const px = b.fx + (b.tx - b.fx) * Math.max(0, t - 0.08);
    const py = b.fy + (b.ty - b.fy) * Math.max(0, t - 0.08) - Math.sin(Math.max(0, t - 0.08) * Math.PI) * 10;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.arc(px, py, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Soft colored aura
    ctx.fillStyle = sh.base;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.arc(x, y, 7.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Glossy 3D orb pellet
    const og = ctx.createRadialGradient(x - 1.8, y - 1.8, 0.6, x, y, 5.2);
    og.addColorStop(0, '#ffffff');
    og.addColorStop(0.35, sh.hi);
    og.addColorStop(0.8, sh.base);
    og.addColorStop(1, sh.left);
    ctx.fillStyle = og;
    ctx.beginPath();
    ctx.arc(x, y, 4.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Juicy wall impact paint splashes
  for (const sp of splashes) {
    const a = Math.max(0, sp.life / sp.maxLife);
    const rad = sp.r * (1.85 - a * 0.85);
    ctx.save();
    ctx.globalAlpha = a * 0.72;
    ctx.fillStyle = sp.hi;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = a * 0.92;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, rad * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 3. Tumbling 3D voxel chips & paint droplets
  for (const p of particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    if (p.cube) {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.35);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Victory confetti
  for (const cf of confetti) {
    ctx.save();
    ctx.translate(cf.x, cf.y);
    ctx.rotate(cf.rot);
    ctx.fillStyle = cf.color;
    ctx.fillRect(-cf.size / 2, -cf.size * 0.32, cf.size, cf.size * 0.64);
    ctx.restore();
  }
}

function render() {
  ctx.clearRect(0, 0, cw, ch);
  computeLayout();

  ctx.save();
  if (shakeTime > 0) {
    const mag = shakeTime * 15;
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

  // 1. Extra '+' slot on diagonal pad
  if (maxSlots < MAX_SLOTS) {
    const sp = slotCenter(MAX_SLOTS - 1);
    if (Math.hypot(px - sp.x, py - sp.y) <= layout.slotUnit * 0.72) {
      useExtraSlot();
      return;
    }
  }

  // 2. Right-aligned glossy booster buttons
  const { boostX, boostY, boostSize, boostGap } = layout;
  if (py >= boostY - 4 && py <= boostY + boostSize + 6) {
    for (let i = 0; i < 3; i++) {
      const bx = boostX + i * (boostSize + boostGap);
      if (px >= bx - 3 && px <= bx + boostSize + 3) {
        if (i === 0) useExtraSlot();
        else if (i === 1) useSmashBooster();
        else useFanBooster();
        return;
      }
    }
  }

  // 3. Bottom white queue grid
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

function showOverlay(title, text, buttons, badge = '', showGrid = false) {
  const bEl = document.getElementById('ovBadge');
  if (badge) { bEl.textContent = badge; bEl.classList.remove('hidden'); }
  else bEl.classList.add('hidden');

  document.getElementById('ovTitle').textContent = title;
  document.getElementById('ovText').textContent = text;
  document.getElementById('ovGrid').classList.toggle('hidden', !showGrid);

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
document.getElementById('lvlLabel').addEventListener('click', () => {
  ensureAudio();
  openLevelPicker();
});

resize();
buildLevel(level);
requestAnimationFrame(loop);

})();
