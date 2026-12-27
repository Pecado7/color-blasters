(() => {
'use strict';

// ============================================================
// PALETTE (luminous glossy toy-plastic colors matching original)
// ============================================================
const PALETTE = {
  K: '#ff57a8', // bubblegum pink
  R: '#ff4d5e', // coral cherry red
  O: '#ff8e2b', // tangerine orange
  Y: '#ffda38', // warm sunny yellow
  G: '#3fe048', // vibrant lime-grass green
  g: '#15a84b', // rich emerald green
  T: '#12b0a4', // deep turquoise teal
  b: '#2ec0ff', // vivid sky cyan
  B: '#4674ff', // cobalt royal blue
  P: '#9064f0', // soft royal purple
  W: '#f7f8fd', // crisp pure white
  C: '#f5ebd3', // warm cream ivory
  N: '#995526', // chocolate brown
  D: '#303547', // charcoal slate
  A: '#3e6880', // mountain slate-teal
  S: '#ffd0a6', // warm peach
};
const KEYS = Object.keys(PALETTE);
const COL = [null, ...KEYS.map(k => PALETTE[k])];
const IDX = {}; KEYS.forEach((k, i) => { IDX[k] = i + 1; });

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const COL_RGB01 = [null, ...KEYS.map(k => {
  const [r, g, b] = hexToRgb(PALETTE[k]);
  return [r / 255, g / 255, b / 255];
})];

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
    const t = -f;
    r = r * (1 - t) + 24 * t * 0.45;
    g = g * (1 - t) + 18 * t * 0.45;
    b = b * (1 - t) + 64 * t * 0.65;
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
      rim: shadeHex(h, 0.62),
      hi: shadeHex(h, 0.45),
      topHi: mixColor(h, 255, 253, 245, 0.28),
      top: shadeHex(h, 0.16),
      right: shadeHex(h, -0.08),
      left: shadeHex(h, -0.28),
      leftBot: shadeHex(h, -0.40),
      dark: shadeHex(h, -0.48),
    };
  }
  return SHADE_CACHE[ci];
}

// ============================================================
// HIGH-RESOLUTION PIXEL ARTS (22x22 & 24x24, H=14-15 layers!)
// row=0 is TOP of picture (back), row=D-1 is BOTTOM (front firing wall)
// ============================================================
const ARTS = [
  // Level 1: Yellow School Bus over Colorful Street & Meadow (22x22x14)
  { name: 'Автобус', h: 14, grid: [
    'bbbbbbbbbbbbbbbbbbbbbb',
    'bbWWbbbbbbbbbbbbWWbbbb',
    'bWWWWbbbbbbbbbbWWWWbbb',
    'bbWWbbbbYYYYYYbbbbbbbb',
    'bbbbbYYYYYYYYYYYYbbbbb',
    'bbbbYYYYYYYYYYYYYYbbbb',
    'bbbYYYYYYYYYYYYYYYYbbb',
    'bbbYYbbbYYbbbYYbbYYbbb',
    'bbbYYbbbYYbbbYYbbYYbbb',
    'bbbYYYYYYYYYYYYYYWWbbb',
    'bbbYYYYYYYYYYYYYYWWbbb',
    'bbbOOOOOOOOOOOOOOOObbb',
    'bbbOOOOOOOOOOOOOOOObbb',
    'bbbYYYYYYYYYYYYYYYYbbb',
    'bbbYYDDDDYYYYDDDDYYbbb',
    'bbbYDDWWDDYYDDWWDDYbbb',
    'bbbYYDDDDYYYYDDDDYYbbb',
    'GGGGGGGGGGGGGGGGGGGGGG',
    'gGGGGCCGGGGGGGGCCGGGGg',
    'TTGGCCCCWWCCCCWWCCGGTT',
    'TTGGCCCCCCCCCCCCCCGGTT',
    'TTggCCCCCCCCCCCCCCggTT',
  ]},
  // Level 2: Cute Penguin on Snow & Ice (22x22x14)
  { name: 'Пингвин', h: 14, grid: [
    'bbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbDDDDDDDDbbbbbbb',
    'bbbbbbDDDDDDDDDDbbbbbb',
    'bbbbbDDDDDDDDDDDDbbbbb',
    'bbbbDDDDDDDDDDDDDDbbbb',
    'bbbbDDDWWDDDDWWDDDbbbb',
    'bbbbDDDWDDDDDWDDDDbbbb',
    'bbbbDDDDDDDDDDDDDDbbbb',
    'bbbbDDDDDOOOODDDDDbbbb',
    'bbbbDDDDDOOOODDDDDbbbb',
    'bbbDDDRRRRRRRRRRDDDbbb',
    'bbbDDDWWWRRRRWWWDDDbbb',
    'bbDDDWWWWWWWWWWWWDDDbb',
    'bbDDDWWWWWWWWWWWWDDDbb',
    'bbDDDWWWWWWWWWWWWDDDbb',
    'bbbDDWWWWWWWWWWWWDDbbb',
    'bbbDDDWWWWWWWWWWDDDbbb',
    'bbbbDDWWWWWWWWWWDDbbbb',
    'bbbbOOOOODDDDOOOOObbbb',
    'CCCCOOOOCCCCCCOOOOCCCC',
    'TTCCCCCCCCCCCCCCCCCCbT',
    'TTCCCCCCCCCCCCCCCCCCbT',
  ]},
  // Level 3: Hot Air Balloon over Clouds & Mountains (24x24x15 — Play Store #4!)
  { name: 'Воздушный шар', h: 15, grid: [
    'bbbbbbbbbbBBBBbbbbbbbbbb',
    'bbbbbbbbBBRRYYBBbbbbbbbb',
    'bbbbbbBBRRRYYYYBBBbbbbbb',
    'bbbbbBBRRRYYYYRRBBBbbbbb',
    'bbbbBBWWYYYYYYYYWWBBbbbb',
    'bbbbBBWWYYYWWYYYWWBBbbbb',
    'bbbbBBWWYYYWWYYYWWBBbbbb',
    'bbbbBBWWYYYYYYYYWWBBbbbb',
    'bbbbbBBRRYYYYYYRRBBbbbbb',
    'bbbbbbBBRRYYYYRRBBbbbbbb',
    'bbWWbbbBBYYYYYYBBbbbWWbb',
    'bWWWWbbbBBBNNBBBbbbWWWWb',
    'WWWWWWbbbbBNNBbbbbWWWWWW',
    'bbWWWWbbbbNNNNbbbbWWWWbb',
    'bbbbbbbbAAANNAAAbbbbbbbb',
    'bbbbbbbAAAAWWAAAAbbbbbbb',
    'bbbbbbAAAWWWWWAAAAbbbbbb',
    'bbbbbAAAAWWWWWWAAAAbbbbb',
    'bbbbAAAAWWWWWWWWAAAAbbbb',
    'bbbAAAAAAAAAAAAAAAAAAbbb',
    'bbAAAAAAAAAAAAAAAAAAAAbb',
    'bAAAAAAAAAAAAAAAAAAAAAAb',
    'bbAAAAAAAAAAAAAAAAAAAAbb',
    'bbAAAAAAAAAAAAAAAAAAAAbb',
  ]},
  // Level 4: Pixel Bunny on Sky & Purple (24x24x15 — Play Store #5!)
  { name: 'Кролик', h: 15, grid: [
    'bbbbWWbbbbbbbbbbbbWWbbbb',
    'bbbWKKWbbbbbbbbbbWKKWbbb',
    'bbbWKKWbbbbbbbbbbWKKWbbb',
    'bbbWKKWbbbbbbbbbbWKKWbbb',
    'bbbWKKWbbbbbbbbbbWKKWbbb',
    'bbbWWWWbbbbbbbbbbWWWWbbb',
    'bbbbWWWWWWWWWWWWWWWWbbbb',
    'bbbWWWWWWWWWWWWWWWWWWbbb',
    'bbbWWWDDWWWWWWWWDDWWWbbb',
    'bbbWWWDDWWWWWWWWDDWWWbbb',
    'bbbWWOOWWWWKKWWWWOOWWbbb',
    'bbbWWOOWWWWKKWWWWOOWWbbb',
    'bbbbWWWWWWWDDWWWWWWWbbbb',
    'bbbbbWWWWWWWWWWWWWWbbbbb',
    'PPPPbbWWWWWWWWWWWWbbPPPP',
    'PPPPPbbWWWWWWWWWWbbPPPPP',
    'PPPPPPbbWWWWWWWWbbPPPPPP',
    'PPPPPPPbbWWWWWWbbPPPPPPP',
    'PPPPPPPPPPPPPPPPPPPPPPPP',
    'PPPPPPPPWPPWPPPPWPPWPPPP',
    'PPPPPPPPWPPWPPPPWPPWPPPP',
    'PPPPPPPPWPPWPPPPWPPWPPPP',
    'PPPPPPPPWPPWPPPPWPPWPPPP',
    'PPPPPPPPWPPWPPPPWPPWPPPP',
  ]},
  // Level 5: Pink Retro Van on Grass & Sky (24x24x15 — Play Store #2!)
  { name: 'Ретро-фургон', h: 15, grid: [
    'bbbbbbbbbbbbbbbbbbbbbbbb',
    'bbWWbbbbbbYYYYYYbbbbWWbb',
    'bWWWWbbbbYYYYYYYYbbWWWWb',
    'bbWWbbbYYYYYYYYYYYYbWWbb',
    'bbbbbbYYbbbYYYYbbbYYbbbb',
    'bbbbbYYbbbbYYYYbbbbYYbbb',
    'bbbbKKKKKKKKKKKKKKKKbbbb',
    'bbbKKKKKKKKWWWWKKKKKKbbb',
    'bbbKKKKKKKKWWWWKKKKKKbbb',
    'bbbOOOOOOOOOOOOOOOOOObbb',
    'bbbOOOOOOOOOOOOOOOOOObbb',
    'bbbKKKKKKKKKKKKKKKKKKbbb',
    'bbbKKDDDDKKKKKKDDDDKKbbb',
    'bbbKDDWWDDKKKKDDWWDDKbbb',
    'bbbKKDDDDKKKKKKDDDDKKbbb',
    'GGGGGGGGGGGGGGGGGGGGGGGG',
    'GGGGGGgGGGGGGGGgGGGGGGGG',
    'TTTTGGGGGGGGGGGGGGbbbbbb',
    'TTTTTTGGGGGGGGGGWWbbbbbb',
    'TTTTTTTTGGGGGGCCWWbbbbbb',
    'TTTTTTTTGGGGGGCCWWbbbbbb',
    'TTTTTTTTGGGGGGCCWWbbbbbb',
    'TTTTTTTTGGGGGGCCWWbbbbbb',
    'TTTTTTTTGGGGGGCCWWbbbbbb',
  ]},
  // Level 6: Coral Reef Octopus (24x24x15 — Play Store #1!)
  { name: 'Осьминог', h: 15, grid: [
    'CCCbbbbbbbbbbbbbbbbbbCCC',
    'CCCbbbbWWbbbbbbWWbbbbCCC',
    'CCCbbbWbbWbbbbWbbWbbbCCC',
    'CCCbbbbbbbbKKbbbbbbbbCCC',
    'CCCbbbbbbKKKKKKbbbbbbCCC',
    'CCCbbbbbKKKKKKKKbbbbbCCC',
    'CCCbbbbKKKKKKKKKKbbbbCCC',
    'CCCbbbbKKDDKKDDKKbbbbCCC',
    'CCCbbbbKKKKKKKKKKbbbbCCC',
    'CCCbbbbbKKWWWWKKbbbbbCCC',
    'CCCbbbbKKKCCCCKKKbbbbCCC',
    'CCCCbbKKbbKKKKbbKKbbCCCC',
    'CCCCbKKbbbKKKKbbbKKbCCCC',
    'CCCCKKbbbKKbbKKbbbKKCCCC',
    'CCCCKbbbbKbbbbKbbbbKCCCC',
    'gggCCCCCCCCCCCCCCCCCCggg',
    'gGGGCCCCCCCCCCCCCCCCGGGg',
    'gGGDCCCCCCCCCCCCCCCCDTTg',
    'gGGDTCCCCCCCCCCCCCCCDTTg',
    'gGGDTCCCCCCCCCCCCCCCTTTg',
    'gGGDTCCCCCCCCCCCCCCCTTTg',
    'gGGDTCCCCCCCCCCCCCCCTTTg',
    'gGGDTCCCCCCCCCCCCCCCTTTg',
    'gGGDTCCCCCCCCCCCCCCCTTTg',
  ]},
  // Level 7: Ginger Cat (22x22x14)
  { name: 'Котик', h: 14, grid: [
    'CCDDDCCCCCCCCCCCCDDDCC',
    'CCDKDDCCCCCCCCCCDDKDCC',
    'CCDOODDCCCCCCCCDDOODCC',
    'CCDOOODDDDDDDDDDOOODCC',
    'CCDOOOOOOOOOOOOOOOODCC',
    'CDOOOOOOOOOOOOOOOOOODC',
    'CDOOOOGGDOOOOGGDOOOODC',
    'CDOOOOGGDOOOOGGDOOOODC',
    'CDOOOOOOOOOOOOOOOOODCC',
    'CDWWOOOOOOKKOOOOOOWWDC',
    'CCDWOOOOOOKKOOOOOOWDCC',
    'CCCDWWOOOOOOOOOOWWDCCC',
    'CCCCDOOOOODDOOOOODCCCC',
    'CCCCCDOOOOOOOOOODCCCCC',
    'CCCCCCDDDDDDDDDDCCCCCC',
    'PPPCCCCCCCCCCCCCCCCPPP',
    'PPPPCCCCCCCCCCCCCCPPPP',
    'PPPPPCCCCCCCCCCCCPPPPP',
    'PPPPPPPPPPPPPPPPPPPPPP',
    'PPPPPPCCCCCCCCCCPPPPPP',
    'PPPPPPCCCCCCCCCCPPPPPP',
    'PPPPPPCCCCCCCCCCPPPPPP',
  ]},
  // Level 8: Rubber Duck (22x22x14)
  { name: 'Уточка', h: 14, grid: [
    'bbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbYYYYYYYYbbbbbbb',
    'bbbbbbYYYYYYYYYYbbbbbb',
    'bbbbbYYYYYYYYYYYYbbbbb',
    'bbbbbYYYDDYYYYYYYbbbbb',
    'bbOOOOYYYYYYYYYYYbbbbb',
    'bOOOOOYYYYYYYYYYYbbbbb',
    'bbbbbbYYYYYYYYYYbbbbbb',
    'bbbbbbbYYYYYYYYYbbbbbb',
    'bbbbbbbYYYYYYYYYYbbbbb',
    'bbbbbbYYYYOOOYYYYYYbbb',
    'bbbbbYYYYYOOOOYYYYYYbb',
    'bbbbbYYYYYYYYYYYYYYYbb',
    'bbbbbYYYYYYYYYYYYYYbbb',
    'bbbbbbYYYYYYYYYYYYbbbb',
    'TTTTTTTYYYYYYYYYYTTTTT',
    'TTWWWTTTTYYYYYYTTTTWWW',
    'TTTTTTTTTTTTTTTTTTTTTT',
    'TTbbTTbbTTbbTTbbTTbbTT',
    'TTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTbbbbbbbbbbTTTTTT',
    'TTTTTTbbbbbbbbbbTTTTTT',
  ]},
  // Level 9: Fairytale Mushroom (22x22x14)
  { name: 'Грибок', h: 14, grid: [
    'GGGGGGGGGGGGGGGGGGGGGG',
    'GGGGGGGRRRRRRRRGGGGGGG',
    'GGGGGRRRWWRRRRRRRGGGGG',
    'GGGGRRRWWWWRRRRRRRGGGG',
    'GGGRRRWWWWWWRRWWRRRGGG',
    'GGRRRRRWWWWWRWWWWRRRGG',
    'GGRRRRRRRRRRRWWWWRRRGG',
    'GGRWWRRRRRRRRRWWWRRRGG',
    'GGRWWRRRRRRRRRRRRRRRGG',
    'GGGRRRRRRRRRRRRRRRRGGG',
    'GGGGGSSSSSSSSSSSSGGGGG',
    'GGGGGSSSSDDSSDDSSGGGGG',
    'GGGGGSSSSSSSSSSSSGGGGG',
    'GGGGGSSSKKSSKKSSSGGGGG',
    'GGGGGGSSSSSSSSSSGGGGGG',
    'GGGGGGGGGGGGGGGGGGGGGG',
    'gGGgGGgGGgGGgGGgGGgGGg',
    'gggggggggggggggggggggg',
    'TTggggGGGGGGGGGGggggTT',
    'TTggggGGGGGGGGGGggggTT',
    'TTggggGGGGGGGGGGggggTT',
    'TTggggGGGGGGGGGGggggTT',
  ]},
  // Level 10: Space Rocket (24x24x15)
  { name: 'Ракета', h: 15, grid: [
    'DDDDDDDDDDDDDDDDDDDDDDDD',
    'DDYDDDDDDDDRRDDDDDDDDWDD',
    'DDDDDDDDDDRRRRDDDDDDDDDD',
    'DDDDDDDDDRRRRRRDDDDDDDDD',
    'DDDDDDDDRRRRRRRRDDDDDDDD',
    'DDDDDDDDWWWWWWWWDDDDDDDD',
    'DWDDDDDWWWWbbWWWWDDDDDDD',
    'DDDDDDDWWWbbbbWWWDDDDDDD',
    'DDDDDDDWWWbbbbWWWDDDDDDD',
    'DDDDDDDWWWWbbWWWWDDDDYDD',
    'DDDDDDDWWWWWWWWWWDDDDDDD',
    'DDDDDDRRWWWWWWWWRRDDDDDD',
    'DDDDDRRRWWWWWWWWRRRDDDDD',
    'DDDDRRRRWWWWWWWWRRRRDDDD',
    'DDDDRRRDWWWWWWWWDRRRDDDD',
    'DDDDDDDDDDYYYYDDDDDDDDDD',
    'DDDDDDDDDOYYYYODDDDDDDDD',
    'DDDDDDDDDOOYYOODDDDDDDDD',
    'DDDDDDDDDDOOOODDDDDDDDDD',
    'DDWDDDDDDDDOODDDDDDDDWDD',
    'PPPPDDDDDDDDDDDDDDDDPPPP',
    'PPPPPPPPDDDDDDDDPPPPPPPP',
    'PPPPPPPPDDDDDDDDPPPPPPPP',
    'PPPPPPPPDDDDDDDDPPPPPPPP',
  ]},
  // Level 11: Faceted Heart (22x22x14)
  { name: 'Сердце', h: 14, grid: [
    'CCCCCCCCCCCCCCCCCCCCCC',
    'CCCCRRRRCCCCCCRRRRCCCC',
    'CCCRRRRRRRCCRRRRRRRCCc'.replace('c', 'C'),
    'CCRRWWKRRRRRRRRRRRRRCC',
    'CRRRWWKRRRRRRRRRRRRRRC',
    'CRRKRRRRRRRRRRRRRRRRRC',
    'CRRRRRRRRRRRRRRRRRRRRC',
    'CRRRRRRRRRRRRRRRRRRRRC',
    'CCRRRRRRRRRRRRRRRRRRCC',
    'CCCRRRRRRRRRRRRRRRRCCC',
    'CCCCRRRRRRRRRRRRRRCCCC',
    'CCCCCRRRRRRRRRRRRCCCCC',
    'CCCCCCRRRRRRRRRRCCCCCC',
    'CCCCCCCRRRRRRRRCCCCCCC',
    'CCCCCCCCRRRRRRCCCCCCCC',
    'CCCCCCCCCRRRRCCCCCCCCC',
    'CCCCCCCCCCRRCCCCCCCCCC',
    'CCCCCCCCCCCCCCCCCCCCCC',
    'PPPCCCCCCCCCCCCCCCCPPP',
    'PPPPPCCCCCCCCCCCCPPPPP',
    'PPPPPCCCCCCCCCCCCPPPPP',
    'PPPPPCCCCCCCCCCCCPPPPP',
  ]},
  // Level 12: Pepperoni Pizza (22x22x14)
  { name: 'Пицца', h: 14, grid: [
    'CCCCCCCCCCCCCCCCCCCCCC',
    'CCNNNNNNNNNNNNNNNNNNCC',
    'CCNOOOOOOOOOOOOOOOONCC',
    'CCNYYYYYYYYYYYYYYYYNCC',
    'CCCYYRRRYYYYYYRRRYYCCC',
    'CCCYYRRRYYYYYYRRRYYCCC',
    'CCCCYYYYYYGGYYYYYYCCCC',
    'CCCCYYYYYYYYYYYYYYCCCC',
    'CCCCCYYYRRRYYYYYYCCCCC',
    'CCCCCYYYRRRYYYYYYCCCCC',
    'CCCCCCYYYYYYGGYYYCCCCC',
    'CCCCCCYYYYYYYYYYCCCCCC',
    'CCCCCCCYYYRRRYYCCCCCCC',
    'CCCCCCCYYYRRRYYCCCCCCC',
    'CCCCCCCCYYYYYYCCCCCCCC',
    'CCCCCCCCCYYYYCCCCCCCCC',
    'CCCCCCCCCCYYCCCCCCCCCC',
    'TTTTTTTTTTTTTTTTTTTTTT',
    'TTCCCTTTTTTTTTTTTCCCTT',
    'TTCCCTTTTTTTTTTTTCCCTT',
    'TTCCCTTTTTTTTTTTTCCCTT',
    'TTCCCTTTTTTTTTTTTCCCTT',
  ]},
];

function generateProcArt(lvl) {
  let s = (lvl * 7919 + 1337) >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const pool = ['K', 'R', 'O', 'Y', 'G', 'T', 'b', 'B', 'P', 'C', 'W', 'A'];
  const picked = [];
  while (picked.length < 5 + (lvl % 3)) {
    const k = pool[(rand() * pool.length) | 0];
    if (!picked.includes(k)) picked.push(k);
  }
  const N = 24;
  const grid = [];
  const mode = lvl % 4;
  for (let r = 0; r < N; r++) {
    let row = '';
    for (let c = 0; c < N; c++) {
      const mr = Math.min(r, N - 1 - r);
      const mc = Math.min(c, N - 1 - c);
      const d = Math.hypot(r - (N - 1) / 2, c - (N - 1) / 2);
      let idx = 0;
      if (mode === 0) idx = Math.floor(d * 0.65) % picked.length;
      else if (mode === 1) idx = (Math.floor(mr / 2) + Math.floor(mc / 2)) % picked.length;
      else if (mode === 2) idx = (Math.floor(Math.min(mr, mc) / 2) + (Math.floor((r + c) / 3) % 2)) % picked.length;
      else idx = Math.floor(Math.abs(r - c) * 0.5 + Math.floor(d * 0.3)) % picked.length;
      row += picked[idx];
    }
    grid.push(row);
  }
  return { name: `Узор #${lvl}`, h: 14, grid };
}

// ============================================================
// SEEDED RNG & WEB AUDIO FOLEY
// ============================================================
function makeRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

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
function playTone(freq, dur, type = 'sine', vol = 0.065, slide = 0) {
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
function haptic(ms) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}
const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
function sfxLaunch() {
  haptic(10);
  playTone(340, 0.09, 'triangle', 0.095, 310);
  playTone(680, 0.06, 'sine', 0.04, 180);
}
let lastHitSfx = 0;
function sfxHit(combo = 0) {
  if (timeSec - lastHitSfx < 0.044) return;
  lastHitSfx = timeSec;
  // Warm ASMR pentatonic marimba/bubble pop climbing smoothly!
  const base = PENTA[combo % PENTA.length] * (combo >= 8 ? 1.12 : 1.0);
  playTone(base, 0.055, 'sine', 0.038, 65);
  playTone(base * 0.5, 0.04, 'triangle', 0.022, 30);
}
function sfxSlide() { playTone(250, 0.055, 'triangle', 0.026, 120); }
function sfxDone() {
  haptic(18);
  playTone(587.33, 0.11, 'triangle', 0.085, 0);
  setTimeout(() => playTone(783.99, 0.13, 'triangle', 0.085, 0), 48);
  setTimeout(() => playTone(1046.5, 0.15, 'sine', 0.07, 0), 96);
}
function sfxIce() { haptic(14); playTone(1320, 0.11, 'sine', 0.07, -560); }
function sfxBooster() {
  haptic(22);
  playTone(310, 0.15, 'triangle', 0.075, 620);
  setTimeout(() => playTone(740, 0.16, 'triangle', 0.085, 240), 65);
}
function sfxWin() {
  haptic([20, 35, 25, 35, 45]);
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => setTimeout(() => playTone(f, 0.26, 'triangle', 0.09), i * 82));
}
function sfxLose() {
  haptic([30, 40, 40]);
  [330, 294, 247, 196].forEach((f, i) => setTimeout(() => playTone(f, 0.22, 'sawtooth', 0.05), i * 105));
}
function sfxError() { haptic(12); playTone(165, 0.085, 'triangle', 0.055, -45); }

// ============================================================
// GAME STATE (Shifting Pillar Columns — Exact Original Mechanic!)
// ============================================================
const BASE_SLOTS = 6;
const MAX_SLOTS = 7;

let level = 1;
let maxUnlocked = 1;
try {
  level = Math.max(1, parseInt(localStorage.getItem('cbv_level') || '1', 10));
  maxUnlocked = Math.max(level, parseInt(localStorage.getItem('cbv_max_level') || String(level), 10));
} catch (e) {}

let W = 22, D = 22, H = 14;
// columns[c] = array of { color, h } from back (0) to front (len - 1), ALWAYS flushed to r = D - 1!
let columns = [];
let colSlide = []; // smooth 3D slide offset (-1..0) along Z when front pillar finishes!
let totalVoxels = 0;
let remainingVoxels = 0;
let stars = 0;

let slots = [];
let maxSlots = BASE_SLOTS;

let qCols = 7, qRows = 4;
let queue = [];
let totalCannons = 0;
let clearedCannons = 0;

let boosters = { slot: 1, smash: 2, fan: 2 };
let bullets = [];
let particles = [];
let debris3D = []; // true 3D tumbling WebGL voxel shards!
let splashes = [];
let drips = [];
let flyingStars = []; // golden stars zipping up to the top-left star pill!
let confetti = [];

let status = 'play';
let zoomedOut = false;
let zoomLerp = 0;
let orbitYaw = 0;
let targetOrbitYaw = 0;
let draggingOrbit = false;
let dragLastX = 0;

let hitCombo = 0;
let lastHitTime = 0;
let deadlockTimer = 0;
let shakeTime = 0;
let timeSec = 0;
let lastFrame = 0;
let currentArtName = '';
let meshDirty = true;

let layout = {};

// ============================================================
// 3D MATH & CAMERA PROJECTION
// ============================================================
function mat4Perspective(fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy * 0.5);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4LookAt(ex, ey, ez, tx, ty, tz, ux, uy, uz) {
  let zx = ex - tx, zy = ey - ty, zz = ez - tz;
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;

  let xx = uy * zz - uz * zy;
  let xy = uz * zx - ux * zz;
  let xz = ux * zy - uy * zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len; xy /= len; xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * ex + xy * ey + xz * ez),
    -(yx * ex + yy * ey + yz * ez),
    -(zx * ex + zy * ey + zz * ez),
    1,
  ]);
}

function mat4Mul(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
    out[c * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

let mvpMatrix = new Float32Array(16);
let camEye = [0, 30, 50];

function project3D(x, y, z, m = mvpMatrix) {
  const cx = m[0] * x + m[4] * y + m[8]  * z + m[12];
  const cy = m[1] * x + m[5] * y + m[9]  * z + m[13];
  const cw4 = m[3] * x + m[7] * y + m[11] * z + m[15];
  const invW = 1 / (cw4 || 1);
  return {
    x: (cx * invW * 0.5 + 0.5) * cw,
    y: (0.5 - cy * invW * 0.5) * ch,
    w: cw4,
  };
}

// ============================================================
// WEBGL 3D VOXEL MONUMENT RENDERER (Procedural Bevels + Baked AO!)
// ============================================================
const glCanvas = document.getElementById('gl');
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let gl = null;
let glProg = null;
let glToyProg = null;
let glVbo = null;
let glShadowVbo = null;
let glShadowProg = null;
let glVertCount = 0;
let TOY_MESH = null;
let meshBuf = new Float32Array(120000 * 12); // reusable zero-GC buffer!

function makeModelMat(tx, ty, tz, rotY, sx, sy, sz, rotX = 0, rotZ = 0) {
  const cy = Math.cos(rotY), syr = Math.sin(rotY);
  const cx = Math.cos(rotX), sxr = Math.sin(rotX);
  const cz = Math.cos(rotZ), szr = Math.sin(rotZ);
  // R = Ry * Rx * Rz, scaled by (sx, sy, sz)
  const r00 = cy * cz + syr * sxr * szr;
  const r10 = cx * szr;
  const r20 = -syr * cz + cy * sxr * szr;
  const r01 = -cy * szr + syr * sxr * cz;
  const r11 = cx * cz;
  const r21 = syr * szr + cy * sxr * cz;
  const r02 = syr * cx;
  const r12 = -sxr;
  const r22 = cy * cx;
  return new Float32Array([
    r00 * sx, r10 * sx, r20 * sx, 0,
    r01 * sy, r11 * sy, r21 * sy, 0,
    r02 * sz, r12 * sz, r22 * sz, 0,
    tx, ty, tz, 1,
  ]);
}

function createToyMesh(verts) {
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  return { buf, count: verts.length / 6 };
}

// Procedural smooth 3D rounded cube (superellipsoid) & sphere & cylinder for real 3D vinyl cannons!
function buildSuperEllipsoid(exp = 0.56, segU = 14, segV = 10) {
  const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
  const pt = (u, v) => {
    const phi = (v - 0.5) * Math.PI;
    const th = u * Math.PI * 2;
    const cp = Math.cos(phi), sp = Math.sin(phi);
    const ct = Math.cos(th), st = Math.sin(th);
    const x = spow(cp, exp) * spow(ct, exp);
    const y = spow(sp, exp);
    const z = spow(cp, exp) * spow(st, exp);
    // Analytic surface normal for superellipsoid
    let nx = spow(cp, 2 - exp) * spow(ct, 2 - exp);
    let ny = spow(sp, 2 - exp);
    let nz = spow(cp, 2 - exp) * spow(st, 2 - exp);
    const l = Math.hypot(nx, ny, nz) || 1;
    return [x, y, z, nx / l, ny / l, nz / l];
  };
  const out = [];
  for (let iv = 0; iv < segV; iv++) {
    const v0 = iv / segV, v1 = (iv + 1) / segV;
    for (let iu = 0; iu < segU; iu++) {
      const u0 = iu / segU, u1 = (iu + 1) / segU;
      const a = pt(u0, v0), b = pt(u1, v0), c = pt(u1, v1), d = pt(u0, v1);
      // Outward CCW winding
      out.push(...a, ...c, ...b, ...a, ...d, ...c);
    }
  }
  return createToyMesh(out);
}

function buildCylinderZ(segs = 14) {
  const out = [];
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const x0 = Math.cos(a0), y0 = Math.sin(a0);
    const x1 = Math.cos(a1), y1 = Math.sin(a1);
    // Side wall from z=0 to z=-1
    out.push(
      x0, y0, 0,  x0, y0, 0,
      x0, y0, -1, x0, y0, 0,
      x1, y1, -1, x1, y1, 0,
      x0, y0, 0,  x0, y0, 0,
      x1, y1, -1, x1, y1, 0,
      x1, y1, 0,  x1, y1, 0
    );
    // Front bevel lip cap at z=-1
    out.push(
      0, 0, -1,   0, 0, -1,
      x1, y1, -1, 0, 0, -1,
      x0, y0, -1, 0, 0, -1
    );
  }
  return createToyMesh(out);
}

function buildUnitCube() {
  const faces = [
    [[0,0,1],[1,0,1],[1,1,1],[0,1,1],[0,0,1]],
    [[1,0,0],[0,0,0],[0,1,0],[1,1,0],[0,0,-1]],
    [[0,1,1],[1,1,1],[1,1,0],[0,1,0],[0,1,0]],
    [[0,0,0],[1,0,0],[1,0,1],[0,0,1],[0,-1,0]],
    [[1,0,1],[1,0,0],[1,1,0],[1,1,1],[1,0,0]],
    [[0,0,0],[0,0,1],[0,1,1],[0,1,0],[-1,0,0]],
  ];
  const out = [];
  for (const [a, b, c, d, n] of faces) {
    const p = (v) => [v[0] - 0.5, v[1] - 0.5, v[2] - 0.5, n[0], n[1], n[2]];
    out.push(...p(a), ...p(b), ...p(c), ...p(a), ...p(c), ...p(d));
  }
  return createToyMesh(out);
}

function initGL() {
  if (!glCanvas) return;
  gl = glCanvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return;

  const vsrc = `
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec3 aColor;
    attribute vec2 aUV;
    attribute float aAO;
    uniform mat4 uMVP;
    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec2 vUV;
    varying float vAO;
    varying vec3 vPos;
    void main() {
      gl_Position = uMVP * vec4(aPos, 1.0);
      vNormal = aNormal;
      vColor = aColor;
      vUV = aUV;
      vAO = aAO;
      vPos = aPos;
    }
  `;

  // Unity URP-grade glossy beveled plastic voxel shader with Blinn-Phong specular!
  const fsrc = `
    precision mediump float;
    uniform vec3 uCamPos;
    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec2 vUV;
    varying float vAO;
    varying vec3 vPos;
    void main() {
      vec3 N = normalize(vNormal);
      vec3 L = normalize(vec3(0.28, 0.88, 0.38));
      vec3 V = normalize(uCamPos - vPos);
      vec3 H = normalize(L + V);

      // Crisp 3-face Unity toy studio lighting: bright luminous top, vivid front, deep cool left
      float topW = max(N.y, 0.0);
      float frontW = max(N.z, 0.0);
      float leftW = max(-N.x, 0.0);
      float rightW = max(N.x, 0.0);
      float backW = max(-N.z, 0.0);
      float shade = topW * 1.12 + frontW * 0.94 + leftW * 0.67 + rightW * 0.86 + backW * 0.66;

      // Crisp procedural 3D micro-bevel on every 1x1 voxel face
      float ex = min(vUV.x, 1.0 - vUV.x);
      float ey = min(vUV.y, 1.0 - vUV.y);
      float edge = min(ex, ey);
      float seam = mix(0.82, 1.0, smoothstep(0.0, 0.085, edge));
      float bevelHi = smoothstep(0.18, 0.06, min(1.0 - vUV.y, vUV.x)) * smoothstep(0.0, 0.06, edge);
      float pillow = max(0.0, 1.0 - length(vUV - vec2(0.42, 0.60)) * 0.92);
      float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.16;

      // Lush cool royal-indigo shadow tint (never muddy gray/brown)
      vec3 coolShadow = vec3(0.20, 0.16, 0.48);
      vec3 baseCol = mix(coolShadow, vColor, mix(0.74, 1.0, clamp(shade, 0.0, 1.0)));

      float aoFactor = mix(0.65, 1.0, vAO);
      vec3 col = baseCol * shade * seam * aoFactor;
      col += vec3(1.0, 0.99, 0.96) * (bevelHi * 0.11 + pillow * 0.045 * (0.45 + topW * 0.55) + spec);
      col *= (0.93 + clamp(vPos.y / 16.0, 0.0, 1.0) * 0.09);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  glProg = gl.createProgram();
  gl.attachShader(glProg, compile(gl.VERTEX_SHADER, vsrc));
  gl.attachShader(glProg, compile(gl.FRAGMENT_SHADER, fsrc));
  gl.linkProgram(glProg);

  glProg.aPos    = gl.getAttribLocation(glProg, 'aPos');
  glProg.aNormal = gl.getAttribLocation(glProg, 'aNormal');
  glProg.aColor  = gl.getAttribLocation(glProg, 'aColor');
  glProg.aUV     = gl.getAttribLocation(glProg, 'aUV');
  glProg.aAO     = gl.getAttribLocation(glProg, 'aAO');
  glProg.uMVP    = gl.getUniformLocation(glProg, 'uMVP');
  glProg.uCamPos = gl.getUniformLocation(glProg, 'uCamPos');

  // Smooth glossy 3D Vinyl Toy Shader (for real 3D cannons, 3D glowing orbs & 3D tumbling debris!)
  const tvsrc = `
    attribute vec3 aPos;
    attribute vec3 aNormal;
    uniform mat4 uMVP;
    uniform mat4 uModel;
    varying vec3 vWPos;
    varying vec3 vWNorm;
    void main() {
      vec4 wp = uModel * vec4(aPos, 1.0);
      vWPos = wp.xyz;
      vWNorm = normalize((uModel * vec4(aNormal, 0.0)).xyz);
      gl_Position = uMVP * wp;
    }
  `;
  const tfsrc = `
    precision mediump float;
    uniform vec3 uColor;
    uniform vec3 uCamPos;
    uniform float uGloss;
    varying vec3 vWPos;
    varying vec3 vWNorm;
    void main() {
      vec3 N = normalize(vWNorm);
      vec3 L = normalize(vec3(0.30, 0.88, 0.45));
      vec3 V = normalize(uCamPos - vWPos);
      vec3 H = normalize(L + V);

      float diff = max(dot(N, L), 0.0);
      float hemi = N.y * 0.5 + 0.5;
      float spec = pow(max(dot(N, H), 0.0), 26.0) * 0.48 * uGloss;
      float rim  = pow(1.0 - max(dot(N, V), 0.0), 2.5) * 0.28 * uGloss;

      vec3 coolShadow = vec3(0.18, 0.14, 0.46);
      vec3 base = mix(coolShadow, uColor, 0.50 + 0.50 * (diff * 0.65 + hemi * 0.35));
      vec3 col = base * (0.76 + diff * 0.34 + hemi * 0.16);
      col += vec3(1.0, 0.99, 0.96) * spec;
      col += mix(uColor, vec3(1.0), 0.68) * rim;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;
  glToyProg = gl.createProgram();
  gl.attachShader(glToyProg, compile(gl.VERTEX_SHADER, tvsrc));
  gl.attachShader(glToyProg, compile(gl.FRAGMENT_SHADER, tfsrc));
  gl.linkProgram(glToyProg);
  glToyProg.aPos    = gl.getAttribLocation(glToyProg, 'aPos');
  glToyProg.aNormal = gl.getAttribLocation(glToyProg, 'aNormal');
  glToyProg.uMVP    = gl.getUniformLocation(glToyProg, 'uMVP');
  glToyProg.uModel  = gl.getUniformLocation(glToyProg, 'uModel');
  glToyProg.uColor  = gl.getUniformLocation(glToyProg, 'uColor');
  glToyProg.uCamPos = gl.getUniformLocation(glToyProg, 'uCamPos');
  glToyProg.uGloss  = gl.getUniformLocation(glToyProg, 'uGloss');

  // Soft ground shadow shader
  const svsrc = `
    attribute vec3 aPos;
    attribute vec2 aUV;
    uniform mat4 uMVP;
    varying vec2 vUV;
    void main() {
      gl_Position = uMVP * vec4(aPos, 1.0);
      vUV = aUV;
    }
  `;
  const sfsrc = `
    precision mediump float;
    varying vec2 vUV;
    void main() {
      vec2 d = abs(vUV - 0.5) * 2.0;
      float edge = max(d.x, d.y);
      float a = (1.0 - smoothstep(0.76, 1.0, edge)) * 0.42;
      gl_FragColor = vec4(0.06 * a, 0.03 * a, 0.19 * a, a);
    }
  `;
  glShadowProg = gl.createProgram();
  gl.attachShader(glShadowProg, compile(gl.VERTEX_SHADER, svsrc));
  gl.attachShader(glShadowProg, compile(gl.FRAGMENT_SHADER, sfsrc));
  gl.linkProgram(glShadowProg);
  glShadowProg.aPos = gl.getAttribLocation(glShadowProg, 'aPos');
  glShadowProg.aUV  = gl.getAttribLocation(glShadowProg, 'aUV');
  glShadowProg.uMVP = gl.getUniformLocation(glShadowProg, 'uMVP');

  glVbo = gl.createBuffer();
  glShadowVbo = gl.createBuffer();

  // Build reusable 3D toy meshes once!
  TOY_MESH = {
    body:   buildSuperEllipsoid(0.56, 14, 10),
    sphere: buildSuperEllipsoid(1.0,  12, 8),
    barrel: buildCylinderZ(14),
    cube:   buildUnitCube(),
  };

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
}

// Helper: query height of voxel at column c, depth row r (accounting for flush-front!)
function pillarAt(c, r) {
  if (c < 0 || c >= W) return null;
  const col = columns[c];
  if (!col) return null;
  const idx = r - (D - col.length);
  if (idx < 0 || idx >= col.length) return null;
  return col[idx];
}
function heightAt(c, r) {
  const p = pillarAt(c, r);
  return p ? p.h : 0;
}

function buildVoxelMesh() {
  if (!gl) return;
  let ptr = 0;

  function ensureCap(extraVerts) {
    if (ptr + extraVerts * 12 <= meshBuf.length) return;
    const next = new Float32Array(meshBuf.length * 2);
    next.set(meshBuf);
    meshBuf = next;
  }

  function pushQuad(
    x0, y0, z0, ao0,
    x1, y1, z1, ao1,
    x2, y2, z2, ao2,
    x3, y3, z3, ao3,
    nx, ny, nz, r, g, b
  ) {
    ensureCap(6);
    // Triangle 1: 0, 1, 2
    meshBuf[ptr++] = x0; meshBuf[ptr++] = y0; meshBuf[ptr++] = z0;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = 0;  meshBuf[ptr++] = 0;  meshBuf[ptr++] = ao0;

    meshBuf[ptr++] = x1; meshBuf[ptr++] = y1; meshBuf[ptr++] = z1;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = 1;  meshBuf[ptr++] = 0;  meshBuf[ptr++] = ao1;

    meshBuf[ptr++] = x2; meshBuf[ptr++] = y2; meshBuf[ptr++] = z2;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = 1;  meshBuf[ptr++] = 1;  meshBuf[ptr++] = ao2;

    // Triangle 2: 0, 2, 3
    meshBuf[ptr++] = x0; meshBuf[ptr++] = y0; meshBuf[ptr++] = z0;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = 0;  meshBuf[ptr++] = 0;  meshBuf[ptr++] = ao0;

    meshBuf[ptr++] = x2; meshBuf[ptr++] = y2; meshBuf[ptr++] = z2;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = 1;  meshBuf[ptr++] = 1;  meshBuf[ptr++] = ao2;

    meshBuf[ptr++] = x3; meshBuf[ptr++] = y3; meshBuf[ptr++] = z3;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = 0;  meshBuf[ptr++] = 1;  meshBuf[ptr++] = ao3;
  }

  const halfW = W * 0.5;
  const halfD = D * 0.5;

  for (let c = 0; c < W; c++) {
    const col = columns[c];
    if (!col || col.length === 0) continue;
    const startR = D - col.length;
    const slideZ = colSlide[c] || 0;
    const x0 = c - halfW;
    const x1 = x0 + 1;

    for (let k = 0; k < col.length; k++) {
      const p = col[k];
      const h = p.h;
      if (h <= 0) continue;
      const rIdx = startR + k;
      const z0 = rIdx - halfD + slideZ;
      const z1 = z0 + 1;
      const rgb = COL_RGB01[p.color];
      const cr = rgb[0], cg = rgb[1], cb = rgb[2];

      // 1. TOP FACE (+Y, CCW when viewed from +Y: (x0,h,z1) -> (x1,h,z1) -> (x1,h,z0) -> (x0,h,z0))
      const aoTL = (heightAt(c - 1, rIdx) > h || heightAt(c, rIdx - 1) > h) ? 0.58 : 1.0;
      const aoTR = (heightAt(c + 1, rIdx) > h || heightAt(c, rIdx - 1) > h) ? 0.58 : 1.0;
      const aoBL = (heightAt(c - 1, rIdx) > h || heightAt(c, rIdx + 1) > h) ? 0.58 : 1.0;
      const aoBR = (heightAt(c + 1, rIdx) > h || heightAt(c, rIdx + 1) > h) ? 0.58 : 1.0;
      pushQuad(
        x0, h, z1, aoBL,
        x1, h, z1, aoBR,
        x1, h, z0, aoTR,
        x0, h, z0, aoTL,
        0, 1, 0, cr, cg, cb
      );

      // Neighbor heights for visible wall culling!
      // Note: if adjacent column is actively sliding, draw full side so no gap ever shows!
      const slideDiffL = c > 0 && Math.abs((colSlide[c - 1] || 0) - slideZ) > 0.01;
      const slideDiffR = c + 1 < W && Math.abs((colSlide[c + 1] || 0) - slideZ) > 0.01;
      const hFront = k + 1 < col.length ? col[k + 1].h : 0;
      const hBack  = k > 0 ? col[k - 1].h : 0;
      const hLeft  = slideDiffL ? 0 : heightAt(c - 1, rIdx);
      const hRight = slideDiffR ? 0 : heightAt(c + 1, rIdx);

      // 2. FRONT-RIGHT WALL (+Z, facing cannons!) — emit 1x1 voxel cubes for crisp bevel lines!
      if (h > hFront) {
        const occL = heightAt(c - 1, rIdx + 1);
        const occR = heightAt(c + 1, rIdx + 1);
        for (let y = hFront; y < h; y++) {
          const aoL = occL > y ? 0.62 : 1.0;
          const aoR = occR > y ? 0.62 : 1.0;
          const botAO = y === 0 ? 0.86 : 1.0;
          pushQuad(
            x0, y,     z1, aoL * botAO,
            x1, y,     z1, aoR * botAO,
            x1, y + 1, z1, aoR,
            x0, y + 1, z1, aoL,
            0, 0, 1, cr, cg, cb
          );
        }
      }

      // 3. FRONT-LEFT WALL (-X)
      if (h > hLeft) {
        const occB = heightAt(c - 1, rIdx - 1);
        const occF = heightAt(c - 1, rIdx + 1);
        for (let y = hLeft; y < h; y++) {
          const aoB = occB > y ? 0.64 : 1.0;
          const aoF = occF > y ? 0.64 : 1.0;
          const botAO = y === 0 ? 0.86 : 1.0;
          pushQuad(
            x0, y,     z0, aoB * botAO,
            x0, y,     z1, aoF * botAO,
            x0, y + 1, z1, aoF,
            x0, y + 1, z0, aoB,
            -1, 0, 0, cr, cg, cb
          );
        }
      }

      // 4. RIGHT WALL (+X, visible when peeking or in stepped canyons!)
      if (h > hRight) {
        for (let y = hRight; y < h; y++) {
          const botAO = y === 0 ? 0.88 : 1.0;
          pushQuad(
            x1, y,     z1, botAO,
            x1, y,     z0, botAO,
            x1, y + 1, z0, 1.0,
            x1, y + 1, z1, 1.0,
            1, 0, 0, cr, cg, cb
          );
        }
      }

      // 5. BACK WALL (-Z, visible in stepped canyons)
      if (h > hBack) {
        for (let y = hBack; y < h; y++) {
          const botAO = y === 0 ? 0.88 : 1.0;
          pushQuad(
            x1, y,     z0, botAO,
            x0, y,     z0, botAO,
            x0, y + 1, z0, 1.0,
            x1, y + 1, z0, 1.0,
            0, 0, -1, cr, cg, cb
          );
        }
      }
    }
  }

  glVertCount = ptr / 12;
  gl.bindBuffer(gl.ARRAY_BUFFER, glVbo);
  gl.bufferData(gl.ARRAY_BUFFER, meshBuf.subarray(0, ptr), gl.DYNAMIC_DRAW);

  // Update ground shadow quad
  const pad = 2.0;
  const shVerts = new Float32Array([
    -halfW - pad, -0.04,  halfD + pad, 0, 1,
     halfW + pad, -0.04,  halfD + pad, 1, 1,
     halfW + pad, -0.04, -halfD - pad, 1, 0,
    -halfW - pad, -0.04,  halfD + pad, 0, 1,
     halfW + pad, -0.04, -halfD - pad, 1, 0,
    -halfW - pad, -0.04, -halfD - pad, 0, 0,
  ]);
  gl.bindBuffer(gl.ARRAY_BUFFER, glShadowVbo);
  gl.bufferData(gl.ARRAY_BUFFER, shVerts, gl.STATIC_DRAW);

  meshDirty = false;
}

function drawToyPart(mesh, modelMat, rgb, gloss = 1.0) {
  gl.uniformMatrix4fv(glToyProg.uModel, false, modelMat);
  gl.uniform3f(glToyProg.uColor, rgb[0], rgb[1], rgb[2]);
  gl.uniform1f(glToyProg.uGloss, gloss);
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
  gl.enableVertexAttribArray(glToyProg.aPos);
  gl.vertexAttribPointer(glToyProg.aPos, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(glToyProg.aNormal);
  gl.vertexAttribPointer(glToyProg.aNormal, 3, gl.FLOAT, false, 24, 12);
  gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
}

// Render a true 3D glossy vinyl cannon character standing on its 3D perspective floor pad!
function draw3DCannon(wx, wy, wz, aimYaw, colorIdx, recoil = 0, landBounce = 0, bob = 0, scaleMul = 1.0) {
  const rgb = COL_RGB01[colorIdx];
  const darkRgb = [rgb[0] * 0.72, rgb[1] * 0.72, rgb[2] * 0.74];
  const boreRgb = [0.11, 0.06, 0.22];

  const baseS = (W * 0.82) / (MAX_SLOTS - 1) * 0.34 * scaleMul;
  const bounce = Math.sin(landBounce * Math.PI);
  const sqX = 1.0 + recoil * 0.08 + bounce * 0.16;
  const sqY = 1.0 - recoil * 0.07 - bounce * 0.14;
  const sqZ = 1.0 - recoil * 0.09 + bounce * 0.12;

  // Recoil slides slightly backward along its facing vector
  const rx = wx + Math.sin(aimYaw) * recoil * 0.45;
  const rz = wz + Math.cos(aimYaw) * recoil * 0.45;
  const ry = wy + baseS * 1.15 + Math.sin(bob) * 0.08;

  const cosA = Math.cos(aimYaw), sinA = Math.sin(aimYaw);
  const toW = (lx, ly, lz) => [
    rx + (lx * cosA + lz * sinA) * baseS,
    ry + ly * baseS,
    rz + (-lx * sinA + lz * cosA) * baseS,
  ];

  // 1. Plump 3D rounded cube torso
  drawToyPart(TOY_MESH.body, makeModelMat(rx, ry, rz, aimYaw, baseS * 1.15 * sqX, baseS * 1.02 * sqY, baseS * 1.12 * sqZ), rgb, 1.0);

  // 2. 4 cute 3D stubby paws underneath
  const pawCoords = [[-0.68, -0.92, -0.58], [0.68, -0.92, -0.58], [-0.68, -0.92, 0.58], [0.68, -0.92, 0.58]];
  for (const [lx, ly, lz] of pawCoords) {
    const [px, py, pz] = toW(lx, ly, lz);
    drawToyPart(TOY_MESH.sphere, makeModelMat(px, py, pz, aimYaw, baseS * 0.34, baseS * 0.28, baseS * 0.34), darkRgb, 0.85);
  }

  // 3. 2 cute 3D rounded vinyl ears on upper back corners
  const earCoords = [[-0.68, 1.02, 0.24], [0.68, 1.02, 0.24]];
  for (const [lx, ly, lz] of earCoords) {
    const [ex, ey, ez] = toW(lx, ly, lz);
    drawToyPart(TOY_MESH.sphere, makeModelMat(ex, ey, ez, aimYaw, baseS * 0.34, baseS * 0.46, baseS * 0.32), rgb, 1.0);
  }

  // 4. Protruding 3D cylindrical cannon snout pointing straight toward the voxel wall (-Z local)
  const [bx, by, bz] = toW(0, 0.08, -0.82);
  drawToyPart(TOY_MESH.barrel, makeModelMat(bx, by, bz, aimYaw, baseS * 0.56, baseS * 0.56, baseS * 0.85), rgb, 1.05);
  // Dark recessed barrel bore
  const [mx, my, mz] = toW(0, 0.08, -1.68);
  drawToyPart(TOY_MESH.sphere, makeModelMat(mx, my, mz, aimYaw, baseS * 0.36, baseS * 0.36, baseS * 0.14), boreRgb, 0.1);
}

function renderGL() {
  if (!gl) return;
  if (meshDirty) buildVoxelMesh();

  gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

  // 1. Soft ground shadow quad (blended)
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  gl.useProgram(glShadowProg);
  gl.uniformMatrix4fv(glShadowProg.uMVP, false, mvpMatrix);
  gl.bindBuffer(gl.ARRAY_BUFFER, glShadowVbo);
  gl.enableVertexAttribArray(glShadowProg.aPos);
  gl.vertexAttribPointer(glShadowProg.aPos, 3, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(glShadowProg.aUV);
  gl.vertexAttribPointer(glShadowProg.aUV, 2, gl.FLOAT, false, 20, 12);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
  gl.depthMask(true);
  gl.disable(gl.BLEND);

  // 2. Glossy 3D Voxel Monument
  if (glVertCount > 0) {
    gl.useProgram(glProg);
    gl.uniformMatrix4fv(glProg.uMVP, false, mvpMatrix);
    gl.uniform3f(glProg.uCamPos, camEye[0], camEye[1], camEye[2]);
    gl.bindBuffer(gl.ARRAY_BUFFER, glVbo);
    const stride = 48;
    gl.enableVertexAttribArray(glProg.aPos);
    gl.vertexAttribPointer(glProg.aPos, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(glProg.aNormal);
    gl.vertexAttribPointer(glProg.aNormal, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(glProg.aColor);
    gl.vertexAttribPointer(glProg.aColor, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(glProg.aUV);
    gl.vertexAttribPointer(glProg.aUV, 2, gl.FLOAT, false, stride, 36);
    gl.enableVertexAttribArray(glProg.aAO);
    gl.vertexAttribPointer(glProg.aAO, 1, gl.FLOAT, false, stride, 44);
    gl.drawArrays(gl.TRIANGLES, 0, glVertCount);
  }

  // 3. Real 3D Glossy Vinyl Cannons, 3D Glowing Bullet Orbs & 3D Tumbling Voxel Shards!
  if (glToyProg && TOY_MESH) {
    gl.useProgram(glToyProg);
    gl.uniformMatrix4fv(glToyProg.uMVP, false, mvpMatrix);
    gl.uniform3f(glToyProg.uCamPos, camEye[0], camEye[1], camEye[2]);

    // 3a. Active 3D cannons standing on the diagonal perspective pads
    for (let i = 0; i < maxSlots; i++) {
      const s = slots[i];
      if (!s || s.arriving > 0) continue;
      const wp = slotWorldPos(i);
      draw3DCannon(wp.x, 0.05, wp.z, s.aimYaw || 0, s.cannon.color, s.recoil, s.landBounce, s.bob, 1.0);
    }

    // 3b. True 3D glossy spherical bullet orbs flying into the voxel wall!
    for (const b of bullets) {
      const t = Math.min(1, b.t);
      const wx = b.fx + (b.tx - b.fx) * t;
      const wy = b.fy + (b.ty - b.fy) * t + Math.sin(t * Math.PI) * 1.45;
      const wz = b.fz + (b.tz - b.fz) * t;
      const rgb = COL_RGB01[b.color];
      drawToyPart(TOY_MESH.sphere, makeModelMat(wx, wy, wz, 0, 0.44, 0.44, 0.44), rgb, 1.35);
    }

    // 3c. True 3D tumbling voxel debris cubes bursting off the wall!
    for (const d of debris3D) {
      const s = Math.max(0.15, (d.life / d.maxLife) * d.size);
      const rgb = COL_RGB01[d.color];
      drawToyPart(TOY_MESH.cube, makeModelMat(d.x, d.y, d.z, d.ry, s, s, s, d.rx, d.rz), rgb, 0.9);
    }
  }
}

// ============================================================
// TARGETING & EXPOSED FRONT PILLARS
// ============================================================
function getExposedMap() {
  const byColor = {};
  const list = [];
  for (let c = 0; c < W; c++) {
    const col = columns[c];
    if (!col || col.length === 0) continue;
    const front = col[col.length - 1];
    if (front && front.h > 0) {
      const item = { c, color: front.color, h: front.h };
      list.push(item);
      if (!byColor[front.color]) byColor[front.color] = [];
      byColor[front.color].push(item);
    }
  }
  return { byColor, list };
}

function findBestTarget(color, slotIdx) {
  const targetC = (slotIdx / Math.max(1, maxSlots - 1)) * (W - 1);
  let bestC = -1;
  let bestScore = Infinity;
  for (let c = 0; c < W; c++) {
    const col = columns[c];
    if (!col || col.length === 0) continue;
    const front = col[col.length - 1];
    if (front && front.color === color && front.h > 0) {
      // Favor pillars already partially chipped so we finish & slide them cleanly, plus aligned columns!
      const partialBonus = front.h < H ? -3.5 : 0;
      const score = Math.abs(c - targetC) * 0.8 + partialBonus + (D - col.length) * 0.08;
      if (score < bestScore) {
        bestScore = score;
        bestC = c;
      }
    }
  }
  return bestC;
}

// Consume 1 voxel from the front pillar of column c (slides column forward when h hits 0!)
function chipColumn(c, spawnFx = true) {
  const col = columns[c];
  if (!col || col.length === 0) return null;
  const front = col[col.length - 1];
  if (!front || front.h <= 0) return null;

  const color = front.color;
  const hitY = front.h - 0.5;
  front.h--;
  remainingVoxels--;
  meshDirty = true;

  const slideZ = colSlide[c] || 0;
  const wx = c - W * 0.5 + 0.5;
  const wz = D * 0.5 + slideZ;

  let slid = false;
  if (front.h <= 0) {
    col.pop();
    if (col.length > 0) {
      // Smoothly glide the entire remaining column forward by 1 voxel!
      colSlide[c] = Math.max(-1.6, (colSlide[c] || 0) - 1.0);
      slid = true;
    }
  }

  if (spawnFx) {
    const pt = project3D(wx, hitY, wz);
    spawnLiquidSplash(pt.x, pt.y, color, slid ? 5 : 3);
  }
  return { wx, wy: hitY, wz, color, slid };
}

// ============================================================
// LEVEL BUILDER (Exact ammo parity + front-exposed queue!)
// ============================================================
function buildLevel(lvl) {
  const art = lvl <= ARTS.length ? ARTS[lvl - 1] : generateProcArt(lvl);
  currentArtName = art.name;
  const grid = art.grid;
  D = grid.length;
  W = grid[0].length;
  H = art.h || 14;

  columns = Array.from({ length: W }, () => []);
  colSlide = new Float32Array(W);
  totalVoxels = 0;
  const colorTotals = {};
  const colorDepthSum = {};
  const colorMaxRow = {};

  for (let c = 0; c < W; c++) {
    for (let r = 0; r < D; r++) {
      const ch = grid[r][c] || 'C';
      const ci = IDX[ch] || IDX.C;
      columns[c].push({ color: ci, h: H });
      totalVoxels += H;
      colorTotals[ci] = (colorTotals[ci] || 0) + H;
      colorDepthSum[ci] = (colorDepthSum[ci] || 0) + r * H;
      if (colorMaxRow[ci] === undefined || r > colorMaxRow[ci]) colorMaxRow[ci] = r;
    }
  }
  remainingVoxels = totalVoxels;

  // Mosaic grid size matching Play Store screenshots (7x4 -> 7x5 -> 8x6)
  qCols = lvl <= 3 ? 7 : 8;
  const desiredRows = lvl <= 2 ? 4 : lvl <= 5 ? 5 : 6;
  const targetCannons = qCols * desiredRows;

  const rng = makeRng(lvl * 48271 + 911);
  const colors = Object.keys(colorTotals).map(Number);

  colors.sort((a, b) => {
    const dr = (colorMaxRow[b] || 0) - (colorMaxRow[a] || 0);
    if (dr !== 0) return dr;
    return (colorDepthSum[b] / colorTotals[b]) - (colorDepthSum[a] / colorTotals[a]);
  });

  const rawPerColor = [];
  let totalChunks = 0;
  for (const ci of colors) {
    const tot = colorTotals[ci];
    const desired = Math.max(1, Math.round((tot / totalVoxels) * targetCannons));
    const count = Math.min(Math.max(1, Math.floor(tot / H)), desired);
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
      if (rc.tot / (rc.count + 1) >= H * 2 && (!best || rc.tot / rc.count > best.tot / best.count)) best = rc;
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
      const frontBonus = isFront ? (i === 0 ? 14 : i === 1 ? 7 : 2.5) : 0;
      const priority = frontBonus + avgDepth - i * 1.25 + (rng() - 0.5) * 2.4;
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

  // Special mechanics matching Play Store screenshots
  if (lvl >= 2) {
    const mystCount = Math.min(8, 2 + Math.floor(lvl * 0.7));
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < mystCount; tries++) {
      const c = (rng() * qCols) | 0;
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const cn = queue[c][r];
      if (cn && !cn.mystery && cn.ice === 0) { cn.mystery = true; placed++; }
    }
  }
  if (lvl >= 2) {
    const linkPairs = Math.min(3, 1 + Math.floor((lvl - 1) / 2));
    let nextLink = 1;
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < linkPairs; tries++) {
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const c = (rng() * (qCols - 1)) | 0;
      const a = queue[c][r], b = queue[c + 1][r];
      if (a && b && !a.linkId && !b.linkId && !a.mystery && !b.mystery && a.ice === 0 && b.ice === 0) {
        a.linkId = nextLink; b.linkId = nextLink; nextLink++; placed++;
      }
    }
  }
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

  for (let c = 0; c < qCols; c++) {
    if (queue[c][0] && queue[c][0].mystery) queue[c][0].mystery = false;
  }
  revealAccessibleMysteries(false);

  totalCannons = allCannons.length;
  clearedCannons = 0;
  stars = 0;
  maxSlots = BASE_SLOTS;
  slots = Array(MAX_SLOTS).fill(null);
  boosters = { slot: 1, smash: 2, fan: 2 };
  bullets = [];
  particles = [];
  debris3D = [];
  splashes = [];
  drips = [];
  flyingStars = [];
  confetti = [];
  status = 'play';
  deadlockTimer = 0;
  hitCombo = 0;
  zoomedOut = false;
  orbitYaw = 0;
  targetOrbitYaw = 0;
  meshDirty = true;

  const bz = document.getElementById('btnZoom');
  if (bz) bz.classList.remove('active');

  updateHud(art.name);
  hideOverlay();
  hideHint();
}

// 4-directional accessibility map: a cannon is reachable if it is in row 0
// OR orthogonally adjacent to any empty-cell corridor connected to row 0!
function computeAccessible() {
  const acc = Array.from({ length: qCols }, () => Array(qRows).fill(false));
  const vis = Array.from({ length: qCols }, () => Array(qRows).fill(false));
  const q = [];

  for (let c = 0; c < qCols; c++) {
    acc[c][0] = true;
    if (!queue[c][0]) {
      vis[c][0] = true;
      q.push([c, 0]);
    }
  }

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let head = 0;
  while (head < q.length) {
    const [cx, cy] = q[head++];
    for (const [dx, dy] of dirs) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || nx >= qCols || ny < 0 || ny >= qRows) continue;
      acc[nx][ny] = true;
      if (!queue[nx][ny] && !vis[nx][ny]) {
        vis[nx][ny] = true;
        q.push([nx, ny]);
      }
    }
  }
  return acc;
}

// Shortest 4-directional exit path from (startC, startR) through empty cells to row 0
function findExitPath(startC, startR) {
  if (startR === 0) return [[startC, 0]];
  const prev = Array.from({ length: qCols }, () => Array(qRows).fill(null));
  const vis = Array.from({ length: qCols }, () => Array(qRows).fill(false));
  const q = [[startC, startR]];
  vis[startC][startR] = true;

  // Prefer moving upward first, then sideways, then downward
  const dirs = [[0, -1], [-1, 0], [1, 0], [0, 1]];
  let head = 0;
  while (head < q.length) {
    const [cx, cy] = q[head++];
    for (const [dx, dy] of dirs) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || nx >= qCols || ny < 0 || ny >= qRows) continue;
      if (vis[nx][ny] || queue[nx][ny]) continue; // can only travel through empty cells!
      vis[nx][ny] = true;
      prev[nx][ny] = [cx, cy];
      if (ny === 0) {
        // Reconstruct path from (startC, startR) -> ... -> (nx, 0)
        const path = [[nx, 0]];
        let cur = prev[nx][0];
        while (cur) {
          path.push(cur);
          cur = prev[cur[0]][cur[1]];
        }
        path.reverse();
        return path;
      }
      q.push([nx, ny]);
    }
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

function revealAccessibleMysteries(withFx = true) {
  const acc = computeAccessible();
  for (let c = 0; c < qCols; c++) {
    for (let r = 0; r < qRows; r++) {
      const cn = queue[c][r];
      if (cn && cn.mystery && acc[c][r]) {
        cn.mystery = false;
        if (withFx && layout.tileSize) {
          const p = cellCenter(c, r);
          spawnSparkles(p.x, p.y, COL[cn.color], 12);
        }
      }
    }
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
// INTERACTION: Launching exact tapped cannon (supports side & top corridors!)
// ============================================================
function tryLaunchFromQueue(col, row) {
  if (status !== 'play') return false;
  if (col < 0 || col >= qCols || row < 0 || row >= qRows) return false;
  const cn = queue[col][row];
  if (!cn) return false;

  if (cn.ice > 0) {
    cn.shake = 0.24;
    sfxError();
    showHint(`Лёд растает через ${cn.ice} ${cn.ice === 1 ? 'пушку' : 'пушки'}`);
    return false;
  }

  if (cn.linkId) {
    const partner = findLinkedPartner(col, row, cn.linkId);
    if (partner) {
      if (partner.cannon.ice > 0) {
        cn.shake = 0.24;
        partner.cannon.shake = 0.24;
        sfxError();
        showHint('Вторая пушка в связке ещё заморожена!');
        return false;
      }
      const pathA = findExitPath(col, row);
      const pathB = findExitPath(partner.col, partner.row);
      if (!pathA && !pathB) {
        cn.shake = 0.24;
        partner.cannon.shake = 0.24;
        sfxError();
        showHint('Путь к связке перекрыт! Освободи проход сверху или сбоку');
        return false;
      }
      if (countFreeSlots() < 2) {
        sfxError();
        showHint('Для связки нужно 2 свободных слота!');
        return false;
      }
      const finalPathA = pathA || [[col, row], ...pathB];
      const finalPathB = pathB || [[partner.col, partner.row], ...pathA];
      launchSingle(col, row, finalPathA);
      launchSingle(partner.col, partner.row, finalPathB);
      revealAccessibleMysteries(true);
      sfxLaunch();
      return true;
    }
  }

  const path = findExitPath(col, row);
  if (!path) {
    cn.shake = 0.24;
    sfxError();
    showHint('Путь перекрыт! Освободи проход сверху или сбоку');
    return false;
  }

  if (countFreeSlots() < 1) {
    sfxError();
    showHint('Нет свободных слотов! Нажми «+» или усилитель');
    return false;
  }
  launchSingle(col, row, path);
  revealAccessibleMysteries(true);
  sfxLaunch();
  return true;
}

function launchSingle(col, row, pathCells) {
  const cn = queue[col][row];
  const si = firstFreeSlot();
  if (!cn || si < 0) return;

  queue[col][row] = null;
  cn.mystery = false;
  cn.linkId = 0;

  // Build smooth screen-space corridor waypoints (sideways/up through open white cells, then hop to slot!)
  const waypoints = (pathCells && pathCells.length ? pathCells : [[col, row]]).map(([pc, pr]) => cellCenter(pc, pr));
  const exitTop = waypoints[waypoints.length - 1];
  if (pathCells && pathCells.length > 1) {
    waypoints.push({ x: exitTop.x, y: layout.gridY - layout.tileSize * 0.28 });
  }
  const dur = Math.min(0.36, 0.20 + Math.max(0, waypoints.length - 1) * 0.032);

  slots[si] = {
    cannon: cn,
    recoil: 0,
    muzzleFlash: 0,
    aimYaw: 0,
    targetAimYaw: 0,
    cd: 0.04,
    orbSkip: 0,
    arriving: dur,
    arriveDur: dur,
    waypoints,
    landBounce: 0,
    fromX: waypoints[0].x,
    fromY: waypoints[0].y,
    bob: Math.random() * Math.PI * 2,
    stuck: false,
  };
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
  const p = slotScreenCenter(MAX_SLOTS - 1);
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
  shakeTime = 0.24;

  // Remove up to ~160 voxels of targetColor from front-most occurrences across columns!
  let blasted = 0;
  const maxBlast = Math.min(220, Math.max(120, H * 10));
  for (let pass = 0; pass < 4 && blasted < maxBlast; pass++) {
    for (let c = 0; c < W && blasted < maxBlast; c++) {
      const col = columns[c];
      for (let k = col.length - 1; k >= 0 && blasted < maxBlast; k--) {
        if (col[k].color === targetColor) {
          const take = Math.min(col[k].h, maxBlast - blasted);
          const wx = c - W * 0.5 + 0.5;
          const wz = (D - col.length + k) - D * 0.5 + 0.5;
          const pt = project3D(wx, col[k].h * 0.6, wz);
          spawnLiquidSplash(pt.x, pt.y, targetColor, 4);

          col[k].h -= take;
          remainingVoxels -= take;
          blasted += take;
          if (col[k].h <= 0) {
            col.splice(k, 1);
            if (col.length > 0) colSlide[c] = Math.max(-1.6, (colSlide[c] || 0) - 0.8);
          }
          meshDirty = true;
          break;
        }
      }
    }
  }

  if (blasted > 0) {
    reconcileAmmo({ [targetColor]: blasted });
    deadlockTimer = 0;
    showHint(`Молот разбил ${blasted} вокселей!`);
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
  shakeTime = 0.26;

  // Sweep the ENTIRE front wall across ~10-12 columns!
  const colorUsed = {};
  let destroyed = 0;
  const maxCols = Math.min(W, 12);
  let swept = 0;
  for (let c = 0; c < W && swept < maxCols; c++) {
    const col = columns[c];
    if (!col || col.length === 0) continue;
    const front = col[col.length - 1];
    if (front && front.h > 0) {
      const h = front.h;
      const color = front.color;
      const pt = project3D(c - W * 0.5 + 0.5, h * 0.65, D * 0.5);
      spawnLiquidSplash(pt.x, pt.y, color, 5);
      col.pop();
      if (col.length > 0) colSlide[c] = Math.max(-1.6, (colSlide[c] || 0) - 1.0);
      remainingVoxels -= h;
      colorUsed[color] = (colorUsed[color] || 0) + h;
      destroyed += h;
      swept++;
      meshDirty = true;
    }
  }

  if (destroyed > 0) {
    reconcileAmmo(colorUsed);
    deadlockTimer = 0;
    showHint(`Веер сдул ${destroyed} вокселей!`);
  }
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
            stars += 2;
            revealAccessibleMysteries(true);
          }
        }
      }
    }
  }
  if (remainingVoxels <= 0) triggerWin();
}

// ============================================================
// JUICY LIQUID PAINT SPLASHES, DRIPS & VOXEL SHARDS
// ============================================================
function spawnLiquidSplash(x, y, color, count = 4) {
  const hex = COL[color];
  const sh = getShades(color);
  if (splashes.length < 48) {
    splashes.push({
      x, y, color: hex, hi: sh.hi,
      life: 0.22, maxLife: 0.22,
      r: 5 + Math.random() * 5,
      seed: Math.random() * 6.28,
    });
  }
  // Occasional glossy paint drip sliding down the carved vertical wall (Play Store signature look!)
  if (drips.length < 36 && Math.random() < 0.48) {
    drips.push({
      x: x + (Math.random() - 0.5) * 10,
      y: y + 2,
      vy: 36 + Math.random() * 44,
      r: 2.2 + Math.random() * 2.4,
      color: hex,
      hi: sh.hi,
      life: 0.42 + Math.random() * 0.28,
      maxLife: 0.70,
    });
  }
  if (particles.length > 260) return;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 48 + Math.random() * 112;
    particles.push({
      x: x + (Math.random() - 0.5) * 7,
      y: y + (Math.random() - 0.5) * 7,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 65 - Math.random() * 45,
      size: 2.8 + Math.random() * 4.4,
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
  const palette = ['#ff57a8', '#ffda38', '#3fe048', '#2ec0ff', '#9064f0', '#ff8e2b', '#ffffff'];
  for (let i = 0; i < 70; i++) {
    confetti.push({
      x: cw * (0.1 + Math.random() * 0.8),
      y: -15 - Math.random() * 180,
      vx: (Math.random() - 0.5) * 95,
      vy: 95 + Math.random() * 155,
      size: 6 + Math.random() * 6,
      color: palette[(Math.random() * palette.length) | 0],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 9,
      life: 3.0 + Math.random() * 1.4,
    });
  }
}

function spawn3DDebris(wx, wy, wz, color, count = 2) {
  if (debris3D.length > 90) return;
  for (let i = 0; i < count; i++) {
    debris3D.push({
      x: wx + (Math.random() - 0.5) * 0.6,
      y: wy + (Math.random() - 0.5) * 0.4,
      z: wz + 0.25,
      vx: (Math.random() - 0.5) * 8.5,
      vy: 3.5 + Math.random() * 6.5,
      vz: 2.5 + Math.random() * 6.5,
      rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
      vrx: (Math.random() - 0.5) * 12, vry: (Math.random() - 0.5) * 12, vrz: (Math.random() - 0.5) * 12,
      size: 0.45 + Math.random() * 0.35,
      color,
      life: 0.42 + Math.random() * 0.26,
      maxLife: 0.68,
    });
  }
}

function finishSlot(i) {
  const s = slots[i];
  if (!s) return;
  const p = slotScreenCenter(i);
  spawnSparkles(p.x, p.y - 6, COL[s.cannon.color], 16);
  // Launch 2 golden stars zipping up to the top-left star pill!
  for (let k = 0; k < 2; k++) {
    flyingStars.push({
      sx: p.x + (k - 0.5) * 14,
      sy: p.y - 10,
      t: -k * 0.14,
      dur: 0.52,
    });
  }
  slots[i] = null;
  clearedCannons++;
  stars += 2; // Exact original formula: 2 stars per cleared cannon (28/64 -> 56, 33/64 -> 66!)
  sfxDone();
  decrementIce();
}

// ============================================================
// WIN / LOSE / LEVEL PICKER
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
  }, 480);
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

function openMenu() {
  const actEl = document.getElementById('ovActions');
  actEl.innerHTML = '';

  const btnSnd = document.createElement('button');
  btnSnd.className = 'act-chip' + (soundOn ? '' : ' off');
  btnSnd.textContent = soundOn ? '🔊 Звук: ВКЛ' : '🔇 Звук: ВЫКЛ';
  btnSnd.addEventListener('click', () => {
    soundOn = !soundOn;
    try { localStorage.setItem('cbv_sound', soundOn ? '1' : '0'); } catch (e) {}
    btnSnd.className = 'act-chip' + (soundOn ? '' : ' off');
    btnSnd.textContent = soundOn ? '🔊 Звук: ВКЛ' : '🔇 Звук: ВЫКЛ';
  });

  const btnRes = document.createElement('button');
  btnRes.className = 'act-chip';
  btnRes.textContent = '↻ Заново';
  btnRes.addEventListener('click', () => { ensureAudio(); buildLevel(level); });

  actEl.appendChild(btnSnd);
  actEl.appendChild(btnRes);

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
    `Уровень ${level} · ${currentArtName}`,
    'Выбери любую 3D-фигуру или переиграй текущий уровень — без рекламы!',
    [{ label: 'Продолжить', cls: 'gray', onClick: hideOverlay }],
    '🎨',
    true,
    true
  );
}

// ============================================================
// SIMULATION STEP
// ============================================================
function step(dt) {
  timeSec += dt;
  zoomLerp += ((zoomedOut ? 1 : 0) - zoomLerp) * Math.min(1, dt * 8.0);
  if (!draggingOrbit && !zoomedOut) targetOrbitYaw *= Math.pow(0.05, dt);
  orbitYaw += (targetOrbitYaw - orbitYaw) * Math.min(1, dt * 10.0);
  if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

  // Decay blocked-cannon wiggle feedback
  for (let c = 0; c < qCols; c++) {
    for (let r = 0; r < qRows; r++) {
      const cn = queue[c][r];
      if (cn && cn.shake > 0) cn.shake = Math.max(0, cn.shake - dt);
    }
  }

  // Smoothly slide forward any columns whose front pillar was just cleared!
  let anySlide = false;
  const slideDecay = Math.exp(-11.0 * dt);
  for (let c = 0; c < W; c++) {
    if (colSlide[c] < -0.002) {
      colSlide[c] *= slideDecay;
      if (colSlide[c] > -0.005) colSlide[c] = 0;
      anySlide = true;
    }
  }
  if (anySlide) meshDirty = true;

  let activeOccupied = 0;
  let anyCanFire = false;
  const anyInFlight = bullets.length > 0;

  if (status === 'play') {
    for (let i = 0; i < maxSlots; i++) {
      const s = slots[i];
      if (!s) continue;
      activeOccupied++;
      s.bob += dt * 4.8;
      if (s.recoil > 0) s.recoil = Math.max(0, s.recoil - dt * 8.0);
      if (s.muzzleFlash > 0) s.muzzleFlash = Math.max(0, s.muzzleFlash - dt * 12.0);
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

      const tgtCol = findBestTarget(s.cannon.color, i);
      s.stuck = tgtCol < 0;
      const slotW = slotWorldPos(i);
      if (tgtCol >= 0) {
        const tgtWx = tgtCol - W * 0.5 + 0.5;
        const tgtWz = D * 0.5;
        // Smoothly rotate 3D cannon barrel toward the exact targeted column!
        s.targetAimYaw = Math.max(-0.85, Math.min(0.85, Math.atan2(slotW.x - tgtWx, slotW.z - tgtWz)));
      } else {
        s.targetAimYaw = 0;
      }
      s.aimYaw = (s.aimYaw || 0) + ((s.targetAimYaw || 0) - (s.aimYaw || 0)) * Math.min(1, dt * 14);

      if (tgtCol >= 0) {
        anyCanFire = true;
        s.cd -= dt;
        // High-speed hypnotic chewing (~56 voxels/sec per cannon!) with crisp spaced orb stream!
        while (s.cd <= 0 && s.cannon.ammo > 0) {
          const tc = findBestTarget(s.cannon.color, i);
          if (tc < 0) break;
          s.cd += 0.018;
          s.recoil = 0.85;
          s.muzzleFlash = 1.0;

          const hit = chipColumn(tc, false);
          if (!hit) break;
          s.cannon.ammo--;
          if (hit.slid) sfxSlide();

          // Emit 1 crisp 3D glossy orb every 2 voxels so the stream is clean & dotted (4-5 orbs in air!)
          s.orbSkip = (s.orbSkip + 1) % 2;
          if (s.orbSkip === 0 || s.cannon.ammo === 0 || hit.slid) {
            const yaw = s.aimYaw || 0;
            bullets.push({
              fx: slotW.x - Math.sin(yaw) * 1.4,
              fy: 1.45,
              fz: slotW.z - Math.cos(yaw) * 1.4,
              tx: hit.wx,
              ty: hit.wy,
              tz: hit.wz,
              color: s.cannon.color,
              t: 0,
              dur: 0.16,
            });
          }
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
      const pt = project3D(b.tx, b.ty, b.tz);
      spawnLiquidSplash(pt.x, pt.y, b.color, 3);
      spawn3DDebris(b.tx, b.ty, b.tz, b.color, 2);
      bullets.splice(i, 1);
    }
  }

  // 3D tumbling voxel debris physics
  for (let i = debris3D.length - 1; i >= 0; i--) {
    const d = debris3D[i];
    d.life -= dt;
    if (d.life <= 0) { debris3D.splice(i, 1); continue; }
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.z += d.vz * dt;
    d.vy -= 26 * dt;
    d.rx += d.vrx * dt;
    d.ry += d.vry * dt;
    d.rz += d.vrz * dt;
  }

  // Floating golden stars zipping to top-left pill
  for (let i = flyingStars.length - 1; i >= 0; i--) {
    const fs = flyingStars[i];
    fs.t += dt / fs.dur;
    if (fs.t >= 1) {
      flyingStars.splice(i, 1);
      const pill = document.getElementById('pillStars');
      if (pill) {
        pill.classList.add('bump');
        setTimeout(() => pill.classList.remove('bump'), 150);
      }
    }
  }

  // Splashes
  for (let i = splashes.length - 1; i >= 0; i--) {
    splashes[i].life -= dt;
    if (splashes[i].life <= 0) splashes.splice(i, 1);
  }

  // Liquid paint drips running down the carved voxel wall
  for (let i = drips.length - 1; i >= 0; i--) {
    const d = drips[i];
    d.life -= dt;
    if (d.life <= 0) { drips.splice(i, 1); continue; }
    d.y += d.vy * dt;
    d.vy *= 0.96;
  }

  // Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 380 * dt;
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

  // Live HUD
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
// LAYOUT & 3D CAMERA FRAMING (Monumental Play Store Proportions!)
// ============================================================
let cw = 390, ch = 844, dpr = 1;

function resize() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  cw = window.innerWidth;
  ch = window.innerHeight;
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (glCanvas) {
    glCanvas.width = Math.round(cw * dpr);
    glCanvas.height = Math.round(ch * dpr);
  }
  computeLayout();
}

function slotWorldPos(i) {
  const xStart = -W * 0.48;
  const xEnd   =  W * 0.34;
  const t = MAX_SLOTS > 1 ? i / (MAX_SLOTS - 1) : 0.5;
  return {
    x: xStart + (xEnd - xStart) * t,
    y: 0,
    z: D * 0.5 + 5.2,
  };
}

function slotScreenCenter(i) {
  const wp = slotWorldPos(i);
  return project3D(wp.x, wp.y, wp.z);
}

function computeLayout() {
  const padX = Math.max(8, Math.min(16, cw * 0.024));
  const maxGridW = Math.min(cw - padX * 2, 460);
  const gridMaxH = ch * 0.365;
  const gap = 2; // razor-sharp dark ceramic grid lines like the original!
  const tileSize = Math.floor(Math.min(
    (maxGridW - (qCols - 1) * gap) / qCols,
    (gridMaxH - (qRows - 1) * gap) / qRows,
    54
  ));
  const gridW = qCols * tileSize + (qCols - 1) * gap;
  const gridH = qRows * tileSize + (qRows - 1) * gap;
  const gridX = Math.round((cw - gridW) / 2);
  const gridY = Math.round(ch - gridH - Math.max(12, ch * 0.018));

  // Right-aligned 3 glossy booster cards tucked in the diagonal pocket!
  const boostSize = Math.round(Math.min(48, Math.max(38, tileSize * 0.94)));
  const boostGap = 8;
  const boostTotalW = boostSize * 3 + boostGap * 2;
  const boostX = Math.round(gridX + gridW - boostTotalW - 2);
  const boostY = Math.round(gridY - boostSize - 10);

  // True 3D Perspective Camera with exact projected bounding-box solver!
  const aspect = cw / Math.max(1, ch);
  const fovY = 30 * Math.PI / 180;
  const tanHalfY = Math.tan(fovY * 0.5);
  const tanHalfX = tanHalfY * aspect;
  const proj = mat4Perspective(fovY, aspect, 1.0, 800.0);

  // Elevated 3/4 camera matching Play Store Unity framing (yaw ~31°, pitch ~37° + peek drag)
  const yaw = 0.54 + orbitYaw;
  const pitch = 0.645;
  const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
  const dirX = -Math.sin(yaw) * cosP;
  const dirY = sinP;
  const dirZ = Math.cos(yaw) * cosP;

  const makeMvp = (d, targetX, targetY, targetZ) => {
    const ex = targetX + dirX * d;
    const ey = targetY + dirY * d;
    const ez = targetZ + dirZ * d;
    return { m: mat4Mul(proj, mat4LookAt(ex, ey, ez, targetX, targetY, targetZ, 0, 1, 0)), eye: [ex, ey, ez] };
  };

  const hw = W * 0.5, hd = D * 0.5;
  const measureBounds = (m) => {
    let sMinX = Infinity, sMaxX = -Infinity, sMinY = Infinity, sMaxY = -Infinity;
    for (const sx of [-hw, hw]) {
      for (const sy of [0, H]) {
        for (const sz of [-hd, hd]) {
          const p = project3D(sx, sy, sz, m);
          if (p.x < sMinX) sMinX = p.x;
          if (p.x > sMaxX) sMaxX = p.x;
          if (p.y < sMinY) sMinY = p.y;
          if (p.y > sMaxY) sMaxY = p.y;
        }
      }
    }
    let slMinX = Infinity, slMaxX = -Infinity, slMinY = Infinity, slMaxY = -Infinity;
    for (let i = 0; i < MAX_SLOTS; i++) {
      const wp = slotWorldPos(i);
      const p = project3D(wp.x, wp.y, wp.z, m);
      if (p.x < slMinX) slMinX = p.x;
      if (p.x > slMaxX) slMaxX = p.x;
      if (p.y < slMinY) slMinY = p.y;
      if (p.y > slMaxY) slMaxY = p.y;
    }
    return {
      sMinX, sMaxX, sMinY, sMaxY,
      slMinX, slMaxX, slMinY, slMaxY,
      allMinX: Math.min(sMinX, slMinX),
      allMaxX: Math.max(sMaxX, slMaxX),
      allMinY: Math.min(sMinY, slMinY),
      allMaxY: Math.max(sMaxY, slMaxY),
    };
  };

  // Step 1: Probe at d0=140 to get exact projected size of the monument + 3D slots
  let tx = 0, ty = H * 0.35, tz = 1.2;
  const d0 = 140;
  const probe = measureBounds(makeMvp(d0, tx, ty, tz).m);
  const probeW = Math.max(10, probe.allMaxX - probe.allMinX);
  const probeH = Math.max(10, probe.allMaxY - probe.allMinY);

  // Monumental Play Store framing: huge close-up towering high near top edge on tall phones!
  const topMargin = (aspect < 0.65 ? -8 : 10) + zoomLerp * 62;
  const botLimit = gridY - 26;
  const availH = Math.max(180, botLimit - topMargin);
  const targetW = cw * ((aspect < 0.65 ? 1.16 : 0.94) - zoomLerp * 0.30);
  const targetH = availH * (0.98 - zoomLerp * 0.18);

  let dist = d0 * Math.max(probeW / targetW, probeH / targetH);

  // Step 2: Anchor monument boldly high & keep all 7 3D floor slots strictly inside margins!
  let res = makeMvp(dist, tx, ty, tz);
  for (let iter = 0; iter < 6; iter++) {
    const b = measureBounds(res.m);
    const curMidX = (b.allMinX + b.allMaxX) * 0.5;
    const curMidY = (b.allMinY + b.allMaxY) * 0.5;
    const wantMidX = cw * 0.5;
    const wantMidY = topMargin + availH * (0.47 + zoomLerp * 0.04);

    const worldPerPxX = (2 * dist * tanHalfX) / cw;
    const worldPerPxY = (2 * dist * tanHalfY) / ch;

    let errX = curMidX - wantMidX;
    if (b.slMaxX > cw - 30) errX = (b.slMaxX - (cw - 30)) * 1.15;
    else if (b.slMinX < 30) errX = -(30 - b.slMinX) * 1.15;

    tx += errX * worldPerPxX * Math.cos(yaw) * 0.85;
    tz += errX * worldPerPxX * Math.sin(yaw) * 0.85;

    let worstOverY = 0;
    for (let i = 0; i < MAX_SLOTS; i++) {
      const wp = slotWorldPos(i);
      const sp = project3D(wp.x, wp.y, wp.z, res.m);
      const overBoost = sp.x + 22 > boostX && sp.x - 22 < boostX + boostTotalW;
      const ceiling = overBoost ? (boostY - 26) : (gridY - 28);
      if (sp.y > ceiling) worstOverY = Math.max(worstOverY, sp.y - ceiling);
    }

    if (worstOverY > 2) {
      ty -= worstOverY * worldPerPxY * 0.95;
      if (b.sMinY < topMargin - 16) dist *= 1.04;
    } else {
      const errY = curMidY - wantMidY;
      ty -= errY * worldPerPxY * 0.72;
    }

    if (b.slMaxX - b.slMinX > cw - 52) dist *= 1.05;

    res = makeMvp(dist, tx, ty, tz);
  }

  // Apply gentle camera shake on booster impact
  if (shakeTime > 0) {
    const mag = shakeTime * 0.85;
    res = makeMvp(dist, tx, ty + (Math.random() - 0.5) * mag, tz);
  }

  mvpMatrix = res.m;
  camEye = res.eye;

  // Measure projected slot spacing for cannon sizing
  const s0 = slotScreenCenter(0);
  const s1 = slotScreenCenter(1);
  const slotStepPx = Math.hypot(s1.x - s0.x, s1.y - s0.y);

  layout = {
    gridX, gridY, gridW, gridH, tileSize, gap,
    boostX, boostY, boostSize, boostGap, boostTotalW,
    slotUnit: Math.min(44, Math.max(22, slotStepPx * 0.86)),
    camDist: dist,
  };
}

function cellCenter(c, r) {
  return {
    x: layout.gridX + c * (layout.tileSize + layout.gap) + layout.tileSize / 2,
    y: layout.gridY + r * (layout.tileSize + layout.gap) + layout.tileSize / 2,
  };
}

// ============================================================
// 2D CANVAS RENDERING HELPERS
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

function drawOutlinedText(txt, x, y, size, fill = '#fff', stroke = '#1e1447', lw = 4) {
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

// Project a 3D rounded pad on the ground plane (y=0) into exact perspective screen coordinates!
function traceProjectedPad(wx, wz, hw, hd, cornerFrac = 0.30, yOff = 0) {
  const pts = [
    project3D(wx - hw, 0, wz - hd),
    project3D(wx + hw, 0, wz - hd),
    project3D(wx + hw, 0, wz + hd),
    project3D(wx - hw, 0, wz + hd),
  ];
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const prev = pts[(i + 3) % 4];
    const curr = pts[i];
    const next = pts[(i + 1) % 4];
    const ax = curr.x + (prev.x - curr.x) * cornerFrac;
    const ay = curr.y + (prev.y - curr.y) * cornerFrac + yOff;
    const bx = curr.x + (next.x - curr.x) * cornerFrac;
    const by = curr.y + (next.y - curr.y) * cornerFrac + yOff;
    if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
    ctx.quadraticCurveTo(curr.x, curr.y + yOff, bx, by);
  }
  ctx.closePath();
}

// ============================================================
// PLUSH 3D VINYL CANNON MASCOTS
// ============================================================
function drawCannonMascot(x, y, size, colorIdx, ammo, opts = {}) {
  const s = getShades(colorIdx);
  const scale = size / 44;
  ctx.save();
  ctx.translate(x, y);

  if (opts.recoil) {
    ctx.translate(opts.recoil * 2.8 * scale, opts.recoil * 2.4 * scale);
    ctx.scale(1 + opts.recoil * 0.06, 1 - opts.recoil * 0.06);
  }
  if (opts.landBounce) {
    const b = Math.sin(opts.landBounce * Math.PI);
    ctx.scale(1 + b * 0.14, 1 - b * 0.12);
  }
  ctx.scale(scale, scale);

  if (opts.facingSlab) {
    // 3/4 glossy vinyl cannon sitting on 3D perspective floor pad
    ctx.fillStyle = 'rgba(12, 7, 38, 0.44)';
    ctx.beginPath();
    ctx.ellipse(2, 12.5, 16.5, 7.0, -0.36, 0, Math.PI * 2);
    ctx.fill();

    // 4 cute stubby vinyl paws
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

    // Back-left rounded ear
    ctx.fillStyle = s.left;
    ctx.beginPath();
    ctx.ellipse(-6.5, -13.5, 4.6, 6.2, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Cylindrical cannon snout aiming up-left toward the 3D voxel wall
    ctx.save();
    ctx.translate(-10.5, -7.5);
    ctx.rotate(-0.62);
    const bg = ctx.createLinearGradient(0, -7, 0, 7);
    bg.addColorStop(0, s.hi);
    bg.addColorStop(0.45, s.base);
    bg.addColorStop(1, s.left);
    ctx.fillStyle = bg;
    drawRoundedRect(-11, -6.5, 15, 13, 5.5);
    ctx.fill();
    ctx.fillStyle = s.hi;
    ctx.beginPath();
    ctx.ellipse(-10.2, 0, 4.2, 6.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b1136';
    ctx.beginPath();
    ctx.ellipse(-10.6, 0, 2.5, 4.3, 0, 0, Math.PI * 2);
    ctx.fill();
    if (opts.muzzleFlash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${(opts.muzzleFlash * 0.92).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(-13, 0, 4.6 * opts.muzzleFlash, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Plump 3D rounded body
    const bodyG = ctx.createRadialGradient(-3, -9, 2, 2, 2, 23);
    bodyG.addColorStop(0, s.rim);
    bodyG.addColorStop(0.28, s.hi);
    bodyG.addColorStop(0.62, s.base);
    bodyG.addColorStop(1, s.left);
    ctx.fillStyle = bodyG;
    drawRoundedRect(-14.5, -13.5, 30, 24.5, 11);
    ctx.fill();

    // Front-right rounded vinyl ear
    const earG = ctx.createRadialGradient(5.5, -17, 1, 7, -14, 7.5);
    earG.addColorStop(0, s.rim);
    earG.addColorStop(0.55, s.base);
    earG.addColorStop(1, s.left);
    ctx.fillStyle = earG;
    ctx.beginPath();
    ctx.ellipse(7.5, -14, 4.6, 6.4, 0.30, 0, Math.PI * 2);
    ctx.fill();

    // Gloss specular sheen
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.ellipse(1.5, -9, 7.5, 3.0, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
    ctx.beginPath();
    ctx.arc(-6.5, -7.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(24, 14, 58, 0.20)';
    ctx.lineWidth = 1.2;
    drawRoundedRect(-14.5, -13.5, 30, 24.5, 11);
    ctx.stroke();

    // Bold Play Store ammo counter right at lower front!
    if (ammo != null && ammo > 0) {
      const txt = String(ammo);
      const fs = txt.length >= 3 ? 14 : 15.5;
      drawOutlinedText(txt, 1, 8, fs, '#ffffff', '#22174a', 4.8);
    }
  } else {
    // Crisp plump 3D cannon sitting cleanly inside pure white ceramic tile
    ctx.fillStyle = 'rgba(30, 22, 74, 0.16)';
    drawRoundedRect(-16, -8.5, 32, 26, 7.5);
    ctx.fill();

    // Cute rounded barrel nub at top center
    const sg = ctx.createLinearGradient(-6, -19, 6, -12);
    sg.addColorStop(0, s.hi);
    sg.addColorStop(0.6, s.base);
    sg.addColorStop(1, s.left);
    ctx.fillStyle = sg;
    drawRoundedRect(-6.5, -18.5, 13, 8.5, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    drawRoundedRect(-4, -17.3, 8, 2.4, 1.2);
    ctx.fill();

    // Cute rounded ear bumps
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.ellipse(-10.5, -14, 3.1, 4.0, -0.22, 0, Math.PI * 2);
    ctx.ellipse(10.5, -14, 3.1, 4.0, 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Thick 3D front vertical bevel skirt
    const skirtG = ctx.createLinearGradient(0, 4, 0, 17);
    skirtG.addColorStop(0, s.right);
    skirtG.addColorStop(1, s.leftBot);
    ctx.fillStyle = skirtG;
    drawRoundedRect(-16, -6.5, 32, 23, 7.5);
    ctx.fill();

    // Glossy domed top face
    const faceG = ctx.createLinearGradient(0, -14, 0, 11);
    faceG.addColorStop(0, s.topHi);
    faceG.addColorStop(0.45, s.base);
    faceG.addColorStop(1, s.right);
    ctx.fillStyle = faceG;
    drawRoundedRect(-16, -14, 32, 25, 7.5);
    ctx.fill();

    // Top glossy cushion highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    drawRoundedRect(-12.5, -11.5, 25, 7, 3.5);
    ctx.fill();

    ctx.strokeStyle = 'rgba(28, 20, 68, 0.18)';
    ctx.lineWidth = 1.2;
    drawRoundedRect(-16, -14, 32, 30.5, 7.5);
    ctx.stroke();

    if (opts.readyGlow) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(opts.readyGlow * 0.20).toFixed(2)})`;
      drawRoundedRect(-14.5, -12.5, 29, 10, 4.5);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ============================================================
// 3D PERSPECTIVE FLOOR SLOTS & ACTIVE CANNONS
// ============================================================
function drawFiringSlots() {
  const stepW = (W * 0.82) / (MAX_SLOTS - 1);
  const hw = stepW * 0.41;
  const hd = stepW * 0.45;

  // 1. Perspective-projected 3D glass floor pads
  for (let i = 0; i < MAX_SLOTS; i++) {
    const wp = slotWorldPos(i);
    const isLockedExtra = i >= maxSlots;

    ctx.save();
    traceProjectedPad(wp.x, wp.z, hw, hd, 0.32, 3);
    ctx.fillStyle = 'rgba(12, 7, 38, 0.36)';
    ctx.fill();

    traceProjectedPad(wp.x, wp.z, hw, hd, 0.32, 0);
    if (isLockedExtra) {
      const sp = project3D(wp.x, 0, wp.z);
      const pg = ctx.createLinearGradient(sp.x - 16, sp.y - 12, sp.x + 16, sp.y + 12);
      pg.addColorStop(0, 'rgba(255, 255, 255, 0.30)');
      pg.addColorStop(1, 'rgba(195, 185, 255, 0.14)');
      ctx.fillStyle = pg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Perspective-projected 3D chunky '+' emblem lying right on the pad!
      const pL = project3D(wp.x - hw * 0.56, 0, wp.z);
      const pR = project3D(wp.x + hw * 0.56, 0, wp.z);
      const pB = project3D(wp.x, 0, wp.z - hd * 0.56);
      const pF = project3D(wp.x, 0, wp.z + hd * 0.56);
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#332578';
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y);
      ctx.moveTo(pB.x, pB.y); ctx.lineTo(pF.x, pF.y);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y);
      ctx.moveTo(pB.x, pB.y); ctx.lineTo(pF.x, pF.y);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(22, 15, 62, 0.44)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(210, 204, 255, 0.65)';
      ctx.lineWidth = 2.0;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2. Active cannons:
  //    - When arriving from the grid along corridor: draw sleek 2D animated sprite zipping into slot
  //    - Once landed on the 3D floor pad: real 3D WebGL cannon is rendered in renderGL(),
  //      and here we overlay crisp razor-sharp ammo numbers + muzzle flash + waiting dot!
  for (let i = maxSlots - 1; i >= 0; i--) {
    const s = slots[i];
    if (!s) continue;
    const wp = slotWorldPos(i);
    const to = slotScreenCenter(i);

    if (s.arriving > 0) {
      const dur = s.arriveDur || 0.22;
      const p = 1 - s.arriving / dur;
      const pts = s.waypoints && s.waypoints.length > 1 ? s.waypoints : null;
      let drawX = to.x, drawY = to.y - layout.slotUnit * 0.25;
      if (pts && p < 0.48) {
        const cp = p / 0.48;
        const segTotal = pts.length - 1;
        const segFloat = cp * segTotal;
        const idx = Math.min(segTotal - 1, Math.floor(segFloat));
        const frac = segFloat - idx;
        drawX = pts[idx].x + (pts[idx + 1].x - pts[idx].x) * frac;
        drawY = pts[idx].y + (pts[idx + 1].y - pts[idx].y) * frac;
      } else {
        const startPt = pts ? pts[pts.length - 1] : { x: s.fromX, y: s.fromY };
        const hp = pts ? (p - 0.48) / 0.52 : p;
        const ease = 1 - Math.pow(1 - Math.max(0, Math.min(1, hp)), 3);
        drawX = startPt.x + (to.x - startPt.x) * ease;
        drawY = startPt.y + (drawY - startPt.y) * ease - Math.sin(hp * Math.PI) * 38;
      }
      drawCannonMascot(drawX, drawY, layout.slotUnit * 1.08, s.cannon.color, s.cannon.ammo, {
        facingSlab: p >= 0.45,
        recoil: 0,
        muzzleFlash: 0,
        landBounce: 0,
      });
    } else if (!gl) {
      // Fallback 2D cannon only if WebGL is unavailable
      drawCannonMascot(to.x, to.y - layout.slotUnit * 0.25 + Math.sin(s.bob) * 1.2, layout.slotUnit * 1.12, s.cannon.color, s.cannon.ammo, {
        facingSlab: true,
        recoil: s.recoil,
        muzzleFlash: s.muzzleFlash,
        landBounce: s.landBounce,
      });
    } else {
      // Crisp muzzle flash + razor-sharp Play Store ammo number directly over the real 3D WebGL cannon!
      if (s.muzzleFlash > 0.1) {
        const yaw = s.aimYaw || 0;
        const mf = project3D(wp.x - Math.sin(yaw) * 1.45, 1.45, wp.z - Math.cos(yaw) * 1.45);
        ctx.save();
        ctx.globalAlpha = s.muzzleFlash * 0.85;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(mf.x, mf.y, 4.8 * s.muzzleFlash, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (s.cannon.ammo > 0) {
        const numPt = project3D(wp.x, 0.55, wp.z + 1.15);
        const txt = String(s.cannon.ammo);
        const fs = Math.round(Math.max(11, Math.min(16, layout.slotUnit * (txt.length >= 3 ? 0.36 : 0.40))));
        drawOutlinedText(txt, numPt.x, numPt.y, fs, '#ffffff', '#22174a', 4.6);
      }

      if (s.stuck) {
        const topPt = project3D(wp.x + 0.9, 2.2, wp.z);
        const pulse = 0.72 + Math.sin(timeSec * 6 + i) * 0.28;
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = '#ffd93b';
        ctx.strokeStyle = '#291e5e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(topPt.x, topPt.y, 4.0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }
  }
}

// ============================================================
// RIGHT-ALIGNED GLOSSY BOOSTER BUTTONS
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
    ctx.fillStyle = 'rgba(12, 7, 40, 0.42)';
    drawRoundedRect(x, y + 6, boostSize, boostSize, 13);
    ctx.fill();

    ctx.fillStyle = disabled ? '#8d86b2' : '#c0b9e4';
    drawRoundedRect(x, y + 4, boostSize, boostSize, 13);
    ctx.fill();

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

    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    drawRoundedRect(x + 6, y + 3.5, boostSize - 12, boostSize * 0.24, 6);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy - 0.5);
    ctx.globalAlpha = disabled ? 0.42 : 1;

    if (b.id === 'slot') {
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
      ctx.rotate(-0.45);
      const hg = ctx.createLinearGradient(-r * 0.2, 0, r * 0.2, r * 1.1);
      hg.addColorStop(0, '#ffd452');
      hg.addColorStop(1, '#e68300');
      ctx.fillStyle = hg;
      drawRoundedRect(-r * 0.22, -r * 0.1, r * 0.44, r * 1.15, r * 0.18);
      ctx.fill();
      ctx.strokeStyle = '#8c4b00'; ctx.lineWidth = 1.5; ctx.stroke();
      const mg = ctx.createLinearGradient(-r * 0.85, -r * 0.8, r * 0.85, 0);
      mg.addColorStop(0, '#fff280');
      mg.addColorStop(0.5, '#ffbe1a');
      mg.addColorStop(1, '#ff8800');
      ctx.fillStyle = mg;
      drawRoundedRect(-r * 0.86, -r * 0.82, r * 1.72, r * 0.84, r * 0.30);
      ctx.fill();
      ctx.strokeStyle = '#8c4b00'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      drawRoundedRect(-r * 0.62, -r * 0.68, r * 1.24, r * 0.24, r * 0.12);
      ctx.fill();
    } else {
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
// PURE CRISP WHITE CERAMIC QUEUE BOARD (Exact Play Store Mosaic!)
// ============================================================
function drawQueueGrid() {
  const { gridX, gridY, gridW, gridH, tileSize, gap } = layout;
  const exposed = getExposedMap().byColor;
  const freeSlot = countFreeSlots() > 0;

  // Clean crisp dark-indigo backing creating razor-sharp 2px grid separators!
  ctx.save();
  ctx.fillStyle = 'rgba(14, 9, 42, 0.55)';
  drawRoundedRect(gridX - 2, gridY + 2, gridW + 4, gridH + 5, 10);
  ctx.fill();
  ctx.fillStyle = '#241a52';
  drawRoundedRect(gridX - 2, gridY - 2, gridW + 4, gridH + 4, 9);
  ctx.fill();
  ctx.restore();

  // Pure bright white ceramic cells (no murky gray drop-shadows between rows!)
  for (let r = 0; r < qRows; r++) {
    for (let c = 0; c < qCols; c++) {
      const x = gridX + c * (tileSize + gap);
      const y = gridY + r * (tileSize + gap);
      const tg = ctx.createLinearGradient(0, y, 0, y + tileSize);
      tg.addColorStop(0, '#ffffff');
      tg.addColorStop(0.88, '#fbfaff');
      tg.addColorStop(1, '#f0edf9');
      ctx.fillStyle = tg;
      drawRoundedRect(x, y, tileSize, tileSize, 5.5);
      ctx.fill();
    }
  }

  // Draw cannons, mystery '?', glassy ice cubes, and golden linked pairs
  const accessible = computeAccessible();
  const drawnLinks = new Set();
  for (let r = 0; r < qRows; r++) {
    for (let c = 0; c < qCols; c++) {
      const cn = queue[c][r];
      if (!cn) continue;
      let unlocked = accessible[c][r];
      if (!unlocked && cn.linkId) {
        const partner = findLinkedPartner(c, r, cn.linkId);
        if (partner && accessible[partner.col][partner.row]) unlocked = true;
      }
      const p = cellCenter(c, r);
      const x = gridX + c * (tileSize + gap);
      const y = gridY + r * (tileSize + gap);
      const wiggleX = cn.shake > 0 ? Math.sin(cn.shake * 55) * 4.5 : 0;

      if (cn.mystery) {
        // Cute pale-ivory 3D cannon silhouette + bold Play Store '?' (1:1 original!)
        drawCannonMascot(p.x + wiggleX, p.y + 1.8, tileSize * 0.92, IDX.W, null, { facingSlab: false });
        drawOutlinedText('?', p.x + wiggleX, p.y + 1.5, Math.round(tileSize * 0.54), '#ffffff', '#2c2452', 4.4);
      } else {
        const isReady = unlocked && !cn.ice && freeSlot && exposed[cn.color] && exposed[cn.color].length > 0;
        const readyGlow = isReady ? (0.5 + 0.5 * Math.sin(timeSec * 5.2 + c + r)) : 0;
        const bobY = isReady ? -Math.sin(timeSec * 4.6 + c + r) * 1.1 : 0;
        const yOff = (unlocked ? 1.2 : 2.2) + bobY;

        // Keep ALL cannons 100% rich & vivid like the Play Store jewel-box grid!
        drawCannonMascot(p.x + wiggleX, p.y + yOff, tileSize * 0.92, cn.color, cn.ammo, {
          facingSlab: false,
          readyGlow,
        });
      }

      if (cn.ice > 0) {
        // Chunky 3D glossy frosted crystal ice cube matching Play Store #3/#4/#5!
        ctx.save();
        // Thick icy cyan 3D bottom lip
        ctx.fillStyle = 'rgba(46, 152, 238, 0.82)';
        drawRoundedRect(x + 2 + wiggleX, y + 4.5, tileSize - 4, tileSize - 5.5, 7);
        ctx.fill();
        // Translucent frosty sky-blue top cube face
        const ig = ctx.createLinearGradient(x, y + 1, x + tileSize, y + tileSize - 2);
        ig.addColorStop(0, 'rgba(205, 246, 255, 0.78)');
        ig.addColorStop(0.5, 'rgba(116, 212, 255, 0.62)');
        ig.addColorStop(1, 'rgba(66, 168, 248, 0.76)');
        ctx.fillStyle = ig;
        drawRoundedRect(x + 2 + wiggleX, y + 1.5, tileSize - 4, tileSize - 6, 7);
        ctx.fill();

        // Crisp crystalline diagonal glass glints
        ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
        ctx.beginPath();
        ctx.moveTo(x + 5 + wiggleX, y + 3);
        ctx.lineTo(x + tileSize * 0.46 + wiggleX, y + 3);
        ctx.lineTo(x + 5 + wiggleX, y + tileSize * 0.44);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = 2.0;
        drawRoundedRect(x + 2.5 + wiggleX, y + 2, tileSize - 5, tileSize - 6.5, 6.5);
        ctx.stroke();

        drawOutlinedText(String(cn.ice), p.x + wiggleX, p.y + 0.5, Math.round(tileSize * 0.46), '#ffffff', '#154d96', 4.4);
        ctx.restore();
      }

      if (cn.linkId && !drawnLinks.has(cn.linkId)) {
        const partner = findLinkedPartner(c, r, cn.linkId);
        if (partner && partner.col > c) {
          drawnLinks.add(cn.linkId);
          ctx.save();
          const lw = tileSize * 2 + gap;
          ctx.strokeStyle = '#ff981a';
          ctx.lineWidth = 4.5;
          drawRoundedRect(x + 1, y + 1, lw - 2, tileSize - 2, 8);
          ctx.stroke();
          ctx.strokeStyle = '#ffe566';
          ctx.lineWidth = 1.6;
          drawRoundedRect(x + 1, y + 1, lw - 2, tileSize - 2, 8);
          ctx.stroke();
          const bx = x + tileSize - 3.5;
          const by = y + tileSize * 0.25;
          const bw = gap + 7;
          const bh = tileSize * 0.50;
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
// 3D-PROJECTED ORB STREAMS, LIQUID SPLASHES & CONFETTI
// ============================================================
function drawBulletsAndParticles() {
  // 1. Dotted luminous trail beads + soft halos around the real 3D WebGL sphere orbs!
  for (const b of bullets) {
    const t = Math.min(1, b.t);
    const wx = b.fx + (b.tx - b.fx) * t;
    const wy = b.fy + (b.ty - b.fy) * t + Math.sin(t * Math.PI) * 1.45;
    const wz = b.fz + (b.tz - b.fz) * t;
    const pt = project3D(wx, wy, wz);
    const t0 = Math.max(0, t - 0.10);
    const pt0 = project3D(
      b.fx + (b.tx - b.fx) * t0,
      b.fy + (b.ty - b.fy) * t0 + Math.sin(t0 * Math.PI) * 1.45,
      b.fz + (b.tz - b.fz) * t0
    );
    const sh = getShades(b.color);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.46)';
    ctx.beginPath();
    ctx.arc(pt0.x, pt0.y, 2.0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = sh.base;
    ctx.globalAlpha = 0.24;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    if (!gl) {
      const og = ctx.createRadialGradient(pt.x - 1.6, pt.y - 1.6, 0.5, pt.x, pt.y, 4.8);
      og.addColorStop(0, '#ffffff');
      og.addColorStop(0.35, sh.hi);
      og.addColorStop(0.82, sh.base);
      og.addColorStop(1, sh.left);
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 1b. Golden stars zipping up to the top-left star pill!
  for (const fs of flyingStars) {
    if (fs.t < 0) continue;
    const p = Math.min(1, fs.t);
    const ease = p * p * (3 - 2 * p);
    const tx = 38, ty = 52;
    const x = fs.sx + (tx - fs.sx) * ease + Math.sin(p * Math.PI) * 28;
    const y = fs.sy + (ty - fs.sy) * ease - Math.sin(p * Math.PI) * 42;
    const sz = 16 * (1 - p * 0.25);
    drawOutlinedText('★', x, y, Math.round(sz), '#ffe138', '#9c5500', 3);
  }

  // 2. Glossy liquid paint drips running down the carved voxel wall
  for (const d of drips) {
    const a = Math.max(0, d.life / d.maxLife);
    ctx.save();
    ctx.globalAlpha = a * 0.92;
    ctx.fillStyle = d.color;
    ctx.beginPath();
    ctx.ellipse(d.x, d.y, d.r * 0.85, d.r * 1.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = d.hi;
    ctx.beginPath();
    ctx.arc(d.x - d.r * 0.25, d.y - d.r * 0.35, d.r * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 3. Multi-lobe liquid paint splashes on impact
  for (const sp of splashes) {
    const a = Math.max(0, sp.life / sp.maxLife);
    const rad = sp.r * (1.8 - a * 0.8);
    ctx.save();
    ctx.globalAlpha = a * 0.85;
    ctx.fillStyle = sp.color;
    for (let k = 0; k < 4; k++) {
      const ang = sp.seed + k * 1.57;
      ctx.beginPath();
      ctx.arc(sp.x + Math.cos(ang) * rad * 0.45, sp.y + Math.sin(ang) * rad * 0.45, rad * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = sp.hi;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, rad * 0.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = a * 0.9;
    ctx.beginPath();
    ctx.arc(sp.x - 1, sp.y - 1, rad * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4. Tumbling 3D voxel chips & paint droplets
  for (const p of particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    if (p.cube) {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.fillStyle = 'rgba(255,255,255,0.38)';
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.36);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 5. Confetti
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
  computeLayout();
  renderGL();

  ctx.clearRect(0, 0, cw, ch);
  drawFiringSlots();
  drawBulletsAndParticles();
  drawBoosters();
  drawQueueGrid();
}

// ============================================================
// INPUT HANDLING (Taps + Gentle 3D Drag-Orbit Peek!)
// ============================================================
function onPointerDown(e) {
  ensureAudio();
  if (status !== 'play') return;
  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  // 1. Extra '+' slot on 3D floor pad
  if (maxSlots < MAX_SLOTS) {
    const sp = slotScreenCenter(MAX_SLOTS - 1);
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

  // 3. Bottom white queue grid (exact tapped cell — works with side & top open corridors!)
  const { gridX, gridY, tileSize, gap } = layout;
  if (px >= gridX - 4 && px <= gridX + layout.gridW + 4 && py >= gridY - 4 && py <= gridY + layout.gridH + 4) {
    const col = Math.floor((px - gridX) / (tileSize + gap));
    const row = Math.floor((py - gridY) / (tileSize + gap));
    if (col >= 0 && col < qCols && row >= 0 && row < qRows) {
      tryLaunchFromQueue(col, row);
      return;
    }
  }

  // 4. Dragging in the upper 3D area gently rotates the 3D camera to peek around the voxel sculpture!
  if (py < gridY - 20) {
    draggingOrbit = true;
    dragLastX = px;
  }
}

function onPointerMove(e) {
  if (!draggingOrbit) return;
  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const dx = px - dragLastX;
  dragLastX = px;
  targetOrbitYaw = Math.max(-0.42, Math.min(0.42, targetOrbitYaw + dx * 0.0055));
}

function onPointerUp() {
  draggingOrbit = false;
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
  if (artName) currentArtName = artName;
}

function showOverlay(title, text, buttons, badge = '', showGrid = false, showActions = false) {
  const bEl = document.getElementById('ovBadge');
  if (badge) { bEl.textContent = badge; bEl.classList.remove('hidden'); }
  else bEl.classList.add('hidden');

  document.getElementById('ovTitle').textContent = title;
  document.getElementById('ovText').textContent = text;
  document.getElementById('ovGrid').classList.toggle('hidden', !showGrid);
  const aEl = document.getElementById('ovActions');
  if (aEl) aEl.classList.toggle('hidden', !showActions);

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
window.addEventListener('pointermove', onPointerMove);
window.addEventListener('pointerup', onPointerUp);
window.addEventListener('pointercancel', onPointerUp);
window.addEventListener('resize', resize);

document.getElementById('btnZoom').addEventListener('click', (e) => {
  zoomedOut = !zoomedOut;
  e.currentTarget.classList.toggle('active', zoomedOut);
  if (!zoomedOut) targetOrbitYaw = 0;
});
document.getElementById('btnMenu').addEventListener('click', () => {
  ensureAudio();
  openMenu();
});
document.getElementById('progBtn').addEventListener('click', () => {
  ensureAudio();
  openMenu();
});

initGL();
resize();
buildLevel(level);
requestAnimationFrame(loop);

})();
