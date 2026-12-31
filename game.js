(() => {
'use strict';

// ============================================================
// PALETTE (luminous glossy toy-plastic colors matching original)
// ============================================================
const PALETTE = {
  K: '#f16ada', // orchid pink
  R: '#ed3017', // vermilion
  O: '#f17b24',
  Y: '#f4b245', // amber
  G: '#43bc42',
  g: '#008624',
  T: '#189793',
  b: '#18c4f5',
  B: '#476ff0',
  P: '#9752d4',
  W: '#ebe9e2',
  C: '#ffe2b2',
  N: '#964522',
  D: '#292c2c',
  A: '#696766',
  S: '#ffb9c9', // blush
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
// Staggered stained-glass tiles. Each depth slice cuts the diamonds differently.
function lanternMosaic() {
  const bands = ['KWBbDg', 'YbDRWB', 'gRWBbK', 'BDgKYW'];
  const grid = [];
  for (let y = 0; y < 52; y++) {
    const row = [];
    const band = Math.floor(y / 13);
    const colors = bands[band];
    for (let x = 0; x < 40; x++) {
      const u = x + (band % 2) * 5;
      const dx = Math.abs(u % 10 - 4.5);
      const dy = Math.abs(y % 13 - 6);
      const tile = Math.floor(u / 10);
      const ring = dx + dy * 0.75;
      const tone = ring < 1.6 ? 1 : ring < 3.6 ? 3 : ring < 4.6 ? 0 : ring < 6 ? 2 : 4;
      row.push(colors[(tone + tile + band) % colors.length]);
    }
    grid.push(row.join(''));
  }
  return { name: 'Витражи', h: 17, grid };
}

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
  lanternMosaic(),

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
  // Level 13: Pixel Bunny on Sky & Purple (24x24x15 — Play Store #5!)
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
];

// EPX / Scale2x pixel-art upscaler: doubles horizontal X & Z resolution while smoothing diagonal corners
function upscaleGrid2x(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const at = (r, c) => grid[Math.max(0, Math.min(rows - 1, r))][Math.max(0, Math.min(cols - 1, c))];
  const out = [];
  for (let r = 0; r < rows; r++) {
    let topRow = '', botRow = '';
    for (let c = 0; c < cols; c++) {
      const P = at(r, c);
      const A = at(r - 1, c);
      const B = at(r, c + 1);
      const C = at(r, c - 1);
      const D = at(r + 1, c);
      const p0 = (C === A && C !== D && A !== B) ? A : P;
      const p1 = (A === B && A !== C && B !== D) ? B : P;
      const p2 = (D === C && D !== B && C !== A) ? C : P;
      const p3 = (B === D && B !== A && D !== C) ? D : P;
      topRow += p0 + p1;
      botRow += p2 + p3;
    }
    out.push(topRow, botRow);
  }
  return out;
}

// Build a rich W x D pixel-art canvas (default 32x52) with crisp EPX edges and vibrant multi-stripe front rows!
function buildSkyscraperGrid(rawGrid, targetW = 32, targetD = 52, seed = 1) {
  let g = rawGrid.length <= 26 ? upscaleGrid2x(rawGrid) : rawGrid;
  const srcD = g.length;
  const srcW = g[0].length;

  // Resample width to targetW without cropping the subject
  const scaledW = [];
  for (let r = 0; r < srcD; r++) {
    let row = '';
    for (let c = 0; c < targetW; c++) {
      const sc = Math.min(srcW - 1, Math.floor((c + 0.5) * srcW / targetW));
      row += g[r][sc];
    }
    scaledW.push(row);
  }

  // Keep 1:1 square proportions for the main illustration in the front rows,
  // and extend scenic mosaic bands in the back rows so a deep 52-row skyscraper slides into view!
  const mainRows = Math.min(targetD, Math.round(targetW * (srcD / srcW)));
  const extraRows = Math.max(0, targetD - mainRows);
  const out = [];

  // Back scenic header tapestry (slides down-right into view mid-level!)
  const paletteUsed = Array.from(new Set(scaledW.join('').split('')));
  for (let r = 0; r < extraRows; r++) {
    let row = '';
    const band = Math.floor(r / 4);
    for (let c = 0; c < targetW; c++) {
      if (r >= extraRows - 4) {
        // Smooth transition into top of artwork
        row += scaledW[0][c];
      } else {
        const tile = Math.floor((c + (band % 2) * 3) / 3);
        const idx = (tile * 3 + band * 5 + seed) % paletteUsed.length;
        row += paletteUsed[idx];
      }
    }
    out.push(row);
  }

  // Main pixel-art illustration
  for (let r = 0; r < mainRows; r++) {
    const sr = Math.min(srcD - 1, Math.floor((r + 0.5) * srcD / mainRows));
    out.push(scaledW[sr]);
  }

  // Short, staggered bands at the base. The first colors recur behind
  // contrasting seams, so a waiting gun can resume several moves later.
  const tones = [...paletteUsed];
  for (const key of 'BKWDTbYgRSN') {
    if (tones.length >= (seed < 3 ? 8 : 10)) break;
    if (!tones.includes(key)) tones.push(key);
  }
  const width = seed === 1 ? 5 : 4;
  const depth = seed === 1 ? 6 : 10;
  const random = makeRng(seed * 3571);
  for (let i = tones.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [tones[i], tones[j]] = [tones[j], tones[i]];
  }
  // The van's interior introduces six more colors behind the base.
  if (seed === 5) tones.length = width;
  for (let z = 0; z < depth; z++) {
    let row = '';
    for (let x = 0; x < targetW; x++) {
      const seam = 2 + (Math.floor(x / 3) + seed) % 3;
      const band = z < seam ? 0 : z < seam + 3 ? 1 : 2;
      const stripe = Math.floor((x + band * 3) / 3);
      const index = (stripe * 3 + Math.floor(stripe / 4) + band) % width;
      row += tones[(index + band * width) % tones.length];
    }
    out[targetD - z - 1] = row;
  }
  // Offset strips interrupt long runs deeper in the image. Leave openings
  // between them so that clearing one lane can reveal a color before its neighbors.
  if (seed === 8 || seed === 11) {
    for (let z = depth + 3; z < targetD - 3; z += 18) {
      const strip = Math.floor(z / 9);
      for (let x = 0; x < targetW; x++) {
        const group = Math.floor((x + strip) / 4);
        if ((group + strip) % 3 === 0) continue;
        const color = tones[(group + 3 * strip + seed) % tones.length];
        const y = targetD - 1 - z - (group % 2);
        out[y] = out[y].slice(0, x) + color + out[y].slice(x + 1);
      }
    }
  }
  return out;
}

function generateProcArt(lvl) {
  let s = (lvl * 7919 + 1337) >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const pool = ['K', 'R', 'O', 'Y', 'G', 'g', 'T', 'b', 'B', 'P', 'C', 'W', 'N', 'D'];
  const picked = [];
  while (picked.length < 7 + (lvl % 3)) {
    const k = pool[(rand() * pool.length) | 0];
    if (!picked.includes(k)) picked.push(k);
  }
  const cols = 32, rows = 52;
  const grid = [];
  const mode = lvl % 4;
  for (let r = 0; r < rows; r++) {
    let row = '';
    for (let c = 0; c < cols; c++) {
      const bx = Math.floor(c / 2), by = Math.floor(r / 2);
      const d = Math.hypot(bx - 7.5, (by % 16) - 7.5);
      let idx = 0;
      if (mode === 0) idx = (Math.floor(d * 0.9) + Math.floor(by / 8)) % picked.length;
      else if (mode === 1) idx = (Math.floor(bx / 2) * 3 + Math.floor(by / 3) * 2) % picked.length;
      else if (mode === 2) idx = (Math.abs((bx % 8) - 4) + Math.floor(by / 2)) % picked.length;
      else idx = (Math.floor(Math.abs(bx - (by % 16)) * 0.6) + Math.floor(d * 0.5)) % picked.length;
      row += picked[idx];
    }
    grid.push(row);
  }
  return { name: `Узор #${lvl}`, h: 10, grid };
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
const BASE_SLOTS = 7;
const MAX_SLOTS = 8;

let level = 1;
let maxUnlocked = 1;
try {
  level = Math.max(1, parseInt(localStorage.getItem('cbv_level') || '1', 10));
  maxUnlocked = Math.max(level, parseInt(localStorage.getItem('cbv_max_level') || String(level), 10));
} catch (e) {}

let W = 32, D = 52, H = 10;
// columns[c] = array of { color, h } from back (0) to front (len - 1), ALWAYS flushed to r = D - 1!
let columns = [];
let colSlide = []; // smooth 3D slide offset (-1..0) along Z when front pillar finishes!
let colDrop = [];  // smooth vertical gravity settle offset (+1..0) along Y when bottom cube is shot out horizontally!
let totalVoxels = 0;
let remainingVoxels = 0;
let stars = 0;

let slots = [];
let maxSlots = BASE_SLOTS;

let qCols = 8, qRows = 7;
let queue = [];
let buried = [];  // legacy compatibility mirror of tunnel stacks
let tunnels = []; // tunnels[c][r] = { c, r, dx, dy, dirIdx, stack: [cannon, ...] } | null
let totalCannons = 0;
let clearedCannons = 0;

let boosters = { slot: 1, smash: 2, fan: 2 };
let hammer = null;
let aircraft = null, selectingAir = false;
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

  // Unity URP-grade glossy beveled micro-voxel shader (fract(vUV) renders 30+ stacked cubes per single quad!)
  const fsrc = `
    precision mediump float;
    uniform vec3 uCamPos;
    uniform float uMaxH;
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
      float shade = topW * 1.12 + frontW * 0.95 + leftW * 0.67 + rightW * 0.86 + backW * 0.66;

      // Crisp procedural 3D micro-bevel on every 1x1 micro-cube via fract(vUV)
      vec2 cellUV = fract(vUV);
      float ex = min(cellUV.x, 1.0 - cellUV.x);
      float ey = min(cellUV.y, 1.0 - cellUV.y);
      float edge = min(ex, ey);
      float seam = mix(0.75, 1.0, smoothstep(0.0, 0.135, edge));
      float bevelHi = smoothstep(0.24, 0.07, min(1.0 - cellUV.y, cellUV.x)) * smoothstep(0.0, 0.095, edge);
      float pillow = max(0.0, 1.0 - length(cellUV - vec2(0.5, 0.5)) * 1.12);
      float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.16;

      // Lush cool royal-indigo shadow tint (never muddy gray/brown)
      vec3 coolShadow = vec3(0.20, 0.16, 0.48);
      vec3 baseCol = mix(coolShadow, vColor, mix(0.74, 1.0, clamp(shade, 0.0, 1.0)));

      float aoFactor = mix(0.65, 1.0, vAO);
      vec3 col = baseCol * shade * seam * aoFactor;
      col += vec3(1.0, 0.99, 0.96) * (bevelHi * 0.12 + pillow * 0.045 * (0.45 + topW * 0.55) + spec);
      col *= (0.92 + clamp(vPos.y / max(16.0, uMaxH), 0.0, 1.0) * 0.10);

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
  glProg.uMaxH   = gl.getUniformLocation(glProg, 'uMaxH');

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
    nx, ny, nz, r, g, b,
    u0 = 0, v0 = 0, u1 = 1, v1 = 1
  ) {
    ensureCap(6);
    // Triangle 1: 0, 1, 2
    meshBuf[ptr++] = x0; meshBuf[ptr++] = y0; meshBuf[ptr++] = z0;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = u0; meshBuf[ptr++] = v0; meshBuf[ptr++] = ao0;

    meshBuf[ptr++] = x1; meshBuf[ptr++] = y1; meshBuf[ptr++] = z1;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = u1; meshBuf[ptr++] = v0; meshBuf[ptr++] = ao1;

    meshBuf[ptr++] = x2; meshBuf[ptr++] = y2; meshBuf[ptr++] = z2;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = u1; meshBuf[ptr++] = v1; meshBuf[ptr++] = ao2;

    // Triangle 2: 0, 2, 3
    meshBuf[ptr++] = x0; meshBuf[ptr++] = y0; meshBuf[ptr++] = z0;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = u0; meshBuf[ptr++] = v0; meshBuf[ptr++] = ao0;

    meshBuf[ptr++] = x2; meshBuf[ptr++] = y2; meshBuf[ptr++] = z2;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = u1; meshBuf[ptr++] = v1; meshBuf[ptr++] = ao2;

    meshBuf[ptr++] = x3; meshBuf[ptr++] = y3; meshBuf[ptr++] = z3;
    meshBuf[ptr++] = nx; meshBuf[ptr++] = ny; meshBuf[ptr++] = nz;
    meshBuf[ptr++] = r;  meshBuf[ptr++] = g;  meshBuf[ptr++] = b;
    meshBuf[ptr++] = u0; meshBuf[ptr++] = v1; meshBuf[ptr++] = ao3;
  }

  const halfW = W * 0.5;
  const halfD = D * 0.5;

  for (let c = 0; c < W; c++) {
    const col = columns[c];
    if (!col || col.length === 0) continue;
    const startR = D - col.length;
    const slideZ = colSlide[c] || 0;
    const frontDrop = colDrop[c] || 0;
    const x0 = c - halfW;
    const x1 = x0 + 1;

    for (let k = 0; k < col.length; k++) {
      const p = col[k];
      const h = p.h;
      if (h <= 0) continue;
      const isFrontPillar = k === col.length - 1;
      const dropY = isFrontPillar ? frontDrop : 0;
      const yBot = dropY;
      const yTop = h + dropY;
      const rIdx = startR + k;
      const z0 = rIdx - halfD + slideZ;
      const z1 = z0 + 1;
      const rgb = COL_RGB01[p.color];
      const cr = rgb[0], cg = rgb[1], cb = rgb[2];

      // 1. TOP FACE (+Y)
      const aoTL = (heightAt(c - 1, rIdx) > h || heightAt(c, rIdx - 1) > h) ? 0.58 : 1.0;
      const aoTR = (heightAt(c + 1, rIdx) > h || heightAt(c, rIdx - 1) > h) ? 0.58 : 1.0;
      const aoBL = (heightAt(c - 1, rIdx) > h || heightAt(c, rIdx + 1) > h) ? 0.58 : 1.0;
      const aoBR = (heightAt(c + 1, rIdx) > h || heightAt(c, rIdx + 1) > h) ? 0.58 : 1.0;
      pushQuad(
        x0, yTop, z1, aoBL,
        x1, yTop, z1, aoBR,
        x1, yTop, z0, aoTR,
        x0, yTop, z0, aoTL,
        0, 1, 0, cr, cg, cb,
        0, 0, 1, 1
      );

      // Neighbor heights for visible wall culling (disable culling along sliding/dropping seams so no gap peeks!)
      const slideDiffL = c > 0 && (Math.abs((colSlide[c - 1] || 0) - slideZ) > 0.01 || (colDrop[c - 1] || 0) > 0.01 || dropY > 0.01);
      const slideDiffR = c + 1 < W && (Math.abs((colSlide[c + 1] || 0) - slideZ) > 0.01 || (colDrop[c + 1] || 0) > 0.01 || dropY > 0.01);
      const frontNeighborDropping = (k + 1 === col.length - 1) && frontDrop > 0.01;
      const hFront = (k + 1 < col.length && !frontNeighborDropping) ? col[k + 1].h : 0;
      const hBack  = (k > 0 && dropY <= 0.01) ? col[k - 1].h : 0;
      const hLeft  = slideDiffL ? 0 : heightAt(c - 1, rIdx);
      const hRight = slideDiffR ? 0 : heightAt(c + 1, rIdx);

      // 2. FRONT-RIGHT WALL (+Z, facing machine guns!) — single quad with tiled fract(vUV) micro-cubes!
      const wy0F = Math.max(yBot, hFront);
      if (yTop > wy0F) {
        const occL = heightAt(c - 1, rIdx + 1);
        const occR = heightAt(c + 1, rIdx + 1);
        const aoL = occL > wy0F ? 0.72 : 1.0;
        const aoR = occR > wy0F ? 0.72 : 1.0;
        const botAO = wy0F <= 0.05 ? 0.86 : 1.0;
        pushQuad(
          x0, wy0F, z1, aoL * botAO,
          x1, wy0F, z1, aoR * botAO,
          x1, yTop, z1, aoR,
          x0, yTop, z1, aoL,
          0, 0, 1, cr, cg, cb,
          0, wy0F - yBot, 1, yTop - yBot
        );
      }

      // 3. FRONT-LEFT WALL (-X)
      const wy0L = Math.max(yBot, hLeft);
      if (yTop > wy0L) {
        const occB = heightAt(c - 1, rIdx - 1);
        const occF = heightAt(c - 1, rIdx + 1);
        const aoB = occB > wy0L ? 0.74 : 1.0;
        const aoF = occF > wy0L ? 0.74 : 1.0;
        const botAO = wy0L <= 0.05 ? 0.86 : 1.0;
        pushQuad(
          x0, wy0L, z0, aoB * botAO,
          x0, wy0L, z1, aoF * botAO,
          x0, yTop, z1, aoF,
          x0, yTop, z0, aoB,
          -1, 0, 0, cr, cg, cb,
          0, wy0L - yBot, 1, yTop - yBot
        );
      }

      // 4. RIGHT WALL (+X)
      const wy0R = Math.max(yBot, hRight);
      if (yTop > wy0R) {
        const botAO = wy0R <= 0.05 ? 0.88 : 1.0;
        pushQuad(
          x1, wy0R, z1, botAO,
          x1, wy0R, z0, botAO,
          x1, yTop, z0, 1.0,
          x1, yTop, z1, 1.0,
          1, 0, 0, cr, cg, cb,
          0, wy0R - yBot, 1, yTop - yBot
        );
      }

      // 5. BACK WALL (-Z)
      const wy0B = Math.max(yBot, hBack);
      if (yTop > wy0B) {
        const botAO = wy0B <= 0.05 ? 0.88 : 1.0;
        pushQuad(
          x1, wy0B, z0, botAO,
          x0, wy0B, z0, botAO,
          x0, yTop, z0, 1.0,
          x1, yTop, z0, 1.0,
          0, 0, -1, cr, cg, cb,
          0, wy0B - yBot, 1, yTop - yBot
        );
      }
    }
  }

  glVertCount = ptr / 12;
  gl.bindBuffer(gl.ARRAY_BUFFER, glVbo);
  gl.bufferData(gl.ARRAY_BUFFER, meshBuf.subarray(0, ptr), gl.DYNAMIC_DRAW);

  // Update ground shadow quad proportional to skyscraper footprint
  const pad = Math.max(2.5, W * 0.085);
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

// Shared 3D geometry metrics matching original video scale (32-col front wall + 8 plump cat-eared blasters!)
function slotWorldSpan() {
  const xStart = -W * 0.53;
  const xEnd   =  W * 0.25;
  const zPos   =  D * 0.5 + W * 0.175;
  const stepW  = (xEnd - xStart) / Math.max(1, MAX_SLOTS - 1);
  return { xStart, xEnd, zPos, stepW };
}

function cannonMetrics() {
  const { stepW } = slotWorldSpan();
  const baseS = stepW * 0.35;
  return {
    stepW,
    baseS,
    padHW: stepW * 0.44,
    padHD: stepW * 0.48,
    muzzleY: 0.05 + baseS * 0.96,
    muzzleDist: baseS * 2.05,
    badgeY: 0.05 + baseS * 0.42,
    badgeZ: baseS * 1.05,
  };
}

// Render a large, beefy 3D glossy vinyl machine-gun blaster aiming strictly in the horizontal plane!
function draw3DCannon(wx, wy, wz, aimYaw, colorIdx, recoil = 0, landBounce = 0, bob = 0, scaleMul = 1.0) {
  const rgb = COL_RGB01[colorIdx];
  const darkRgb = [rgb[0] * 0.68, rgb[1] * 0.68, rgb[2] * 0.72];
  const hiRgb = [Math.min(1, rgb[0] * 1.15 + 0.08), Math.min(1, rgb[1] * 1.15 + 0.08), Math.min(1, rgb[2] * 1.15 + 0.08)];
  const boreRgb = [0.09, 0.05, 0.19];

  const cm = cannonMetrics();
  const baseS = cm.baseS * scaleMul;
  const bounce = Math.sin(landBounce * Math.PI);
  const sqX = 1.0 + recoil * 0.07 + bounce * 0.15;
  const sqY = 1.0 - recoil * 0.05 - bounce * 0.13;
  const sqZ = 1.0 - recoil * 0.08 + bounce * 0.12;

  // Horizontal-plane recoil kick straight back along barrel axis
  const rx = wx + Math.sin(aimYaw) * recoil * (baseS * 0.18);
  const rz = wz + Math.cos(aimYaw) * recoil * (baseS * 0.18);
  const ry = wy + baseS * 1.04 + Math.sin(bob) * (baseS * 0.025);

  const cosA = Math.cos(aimYaw), sinA = Math.sin(aimYaw);
  const toW = (lx, ly, lz) => [
    rx + (lx * cosA + lz * sinA) * baseS,
    ry + ly * baseS,
    rz + (-lx * sinA + lz * cosA) * baseS,
  ];

  // 1. Large plump 3D armored vinyl torso
  drawToyPart(TOY_MESH.body, makeModelMat(rx, ry, rz, aimYaw, baseS * 1.18 * sqX, baseS * 1.02 * sqY, baseS * 1.15 * sqZ), rgb, 1.0);

  // 2. 4 sturdy 3D grip paws on the pad
  const pawCoords = [[-0.72, -0.92, -0.60], [0.72, -0.92, -0.60], [-0.72, -0.92, 0.60], [0.72, -0.92, 0.60]];
  for (const [lx, ly, lz] of pawCoords) {
    const [px, py, pz] = toW(lx, ly, lz);
    drawToyPart(TOY_MESH.sphere, makeModelMat(px, py, pz, aimYaw, baseS * 0.36, baseS * 0.29, baseS * 0.36), darkRgb, 0.85);
  }

  // 3. 2 chunky 3D vinyl ears/crests on upper back corners
  const earCoords = [[-0.70, 1.02, 0.24], [0.70, 1.02, 0.24]];
  for (const [lx, ly, lz] of earCoords) {
    const [ex, ey, ez] = toW(lx, ly, lz);
    drawToyPart(TOY_MESH.sphere, makeModelMat(ex, ey, ez, aimYaw, baseS * 0.36, baseS * 0.48, baseS * 0.34), rgb, 1.0);
  }

  // 4. Heavy-duty horizontal machine-gun barrel assembly (mantlet collar + twin gatling barrels + heavy muzzle brake)
  const recoilShift = recoil * 0.16;
  const [cx, cy, cz] = toW(0, -0.08, -0.82 + recoilShift * 0.5);
  drawToyPart(TOY_MESH.barrel, makeModelMat(cx, cy, cz, aimYaw, baseS * 0.74, baseS * 0.64, baseS * 0.38), darkRgb, 0.95);

  // Main heavy horizontal barrel + twin side machine-gun cooling/gatling tubes
  const [bx, by, bz] = toW(0, -0.08, -0.95 + recoilShift);
  drawToyPart(TOY_MESH.barrel, makeModelMat(bx, by, bz, aimYaw, baseS * 0.60, baseS * 0.56, baseS * 1.12), rgb, 1.08);
  for (const side of [-0.36, 0.36]) {
    const [sx, sy, sz] = toW(side, -0.06, -0.92 + recoilShift);
    drawToyPart(TOY_MESH.barrel, makeModelMat(sx, sy, sz, aimYaw, baseS * 0.22, baseS * 0.22, baseS * 1.04), hiRgb, 1.1);
  }

  // Flared front muzzle brake collar & deep dark recessed bore
  const [fx, fy, fz] = toW(0, -0.08, -1.84 + recoilShift);
  drawToyPart(TOY_MESH.barrel, makeModelMat(fx, fy, fz, aimYaw, baseS * 0.68, baseS * 0.64, baseS * 0.28), hiRgb, 1.15);
  const [mx, my, mz] = toW(0, -0.08, -2.14 + recoilShift);
  drawToyPart(TOY_MESH.sphere, makeModelMat(mx, my, mz, aimYaw, baseS * 0.44, baseS * 0.40, baseS * 0.14), boreRgb, 0.1);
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
    gl.uniform1f(glProg.uMaxH, H);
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

    // 3b. Crisp glowing 3D bullet orbs streaming horizontally into the skyscraper base!
    const bulletR = Math.max(0.28, W * 0.0105);
    for (const b of bullets) {
      if (b.air) continue;
      const t = Math.min(1, b.t);
      const wx = b.fx + (b.tx - b.fx) * t;
      const wy = b.fy + (b.ty - b.fy) * t;
      const wz = b.fz + (b.tz - b.fz) * t;
      const rgb = COL_RGB01[b.color];
      drawToyPart(TOY_MESH.sphere, makeModelMat(wx, wy, wz, b.yaw || 0, bulletR, bulletR, bulletR), rgb, 1.25);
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

// Pure horizontal row-by-row sweep (exact 1:1 original video mechanic!):
// Each blaster scans left-to-right across the entire skyscraper (0 -> 1 -> ... -> W-1, wrapping back to 0),
// firing ONLY 1 bullet at each matching front column and immediately advancing sweepC = (c + 1) % W.
// Previewing the aim (advance = false) does not advance the horizontal cursor.
function findHorizontalTarget(slot, advance = false) {
  const color = slot.cannon.color;
  const start = ((Math.round(slot.sweepC ?? 0) % W) + W) % W;
  for (let k = 0; k < W; k++) {
    const c = (start + k) % W;
    const front = columns[c]?.at(-1);
    if (front && front.color === color && front.h > (front.reserved || 0)) {
      if (advance) {
        slot.sweepC = (c + 1) % W;
      }
      return c;
    }
  }
  return -1;
}

// Consume 1 micro-cube from the BOTTOM horizontal row of column c (upper rows settle down by 1 cube!)
function chipColumn(c, spawnFx = true) {
  const col = columns[c];
  if (!col || col.length === 0) return null;
  const front = col[col.length - 1];
  if (!front || front.h <= 0) return null;

  const color = front.color;
  front.h--;
  remainingVoxels--;
  meshDirty = true;

  const slideZ = colSlide[c] || 0;
  const wx = c - W * 0.5 + 0.5;
  const wz = D * 0.5 + slideZ;
  const hitY = Math.min(0.84, cannonMetrics().muzzleY);

  let slid = false;
  if (front.h <= 0) {
    col.pop();
    colDrop[c] = 0;
    if (col.length > 0) {
      // Smoothly glide the entire remaining column forward horizontally by 1 micro-cube!
      colSlide[c] = Math.max(-1.8, (colSlide[c] || 0) - 1.0);
      slid = true;
    }
  } else {
    // Crisp 1-row gravity step creating a smooth left-to-right horizontal domino wave!
    colDrop[c] = Math.min(0.54, (colDrop[c] || 0) + 0.46);
  }

  if (spawnFx) {
    const pt = project3D(wx, hitY, wz);
    spawnLiquidSplash(pt.x, pt.y, color, slid ? 5 : 3);
  }
  return { wx, wy: hitY, wz, color, slid };
}

// ============================================================
// LEVEL BUILDER (Exact 1:1 Video Proportions: 32x52x10, multiples-of-10 ammo, 8x7 grid + directional underground bunkers!)
// ============================================================
const ICE_SIDES = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// A seed fixes both the tower and the queue on retry. Indexed from level 36.
// Per-level queue adjustments. Cell numbers run left to right, starting at zero.
const QUEUE_ORDER = {
  36: [48,30,16,6,39,13,4,7,19,18,10,11,12,1,2,15,51,17,5,3,20,21,22,23,28,25,9,53,8,44,49,31,27,26,14,24,50,37,38,32,29,0,42,43,41,34,46,47,35,54,40,36,52,45,33,55],
  37: [23,0,21,6,42,24,29,30,8,9,5,3,4,13,14,16,33,27,18,2,20,17,12,10,39,25,26,43,15,22,7,1,50,31,34,35,19,37,38,11,40,41,28,32,44,45,53,36,47,51,48,49,54,46,55,52],
  38: [23,21,8,9,4,5,35,28,0,15,36,12,6,13,14,1,16,17,55,19,7,3,11,10,30,25,26,27,20,2,22,18,24,32,29,34,31,37,38,39,44,40,45,54,42,53,46,47,48,49,41,51,52,50,43,33],
  39: [25,3,2,11,0,35,17,4,22,1,20,41,12,46,14,15,10,9,18,19,21,31,13,23,7,6,26,27,28,30,42,8,40,33,34,16,29,37,38,39,43,51,36,47,24,50,48,32,44,45,5,49,52,53,54,55],
  40: [11,7,41,3,4,5,32,9,1,28,33,0,24,27,6,26,8,17,40,2,13,21,22,23,14,25,12,10,19,15,30,20,36,29,34,35,18,37,38,48,49,31,42,43,44,55,46,47,50,39,45,51,52,53,54,16],
  41: [11,36,7,2,23,29,34,5,8,9,48,10,54,6,15,1,16,17,18,22,12,3,14,4,40,27,26,19,21,49,0,13,32,33,47,31,25,37,38,28,55,41,42,20,24,45,46,39,51,44,43,35,52,53,50,30],
  42: [23,2,34,36,35,24,27,1,6,0,5,15,12,13,4,7,11,17,14,22,39,16,3,10,20,25,19,29,53,33,30,31,26,51,18,21,9,37,38,8,32,44,42,43,55,45,46,28,48,49,54,40,41,52,50,47],
  43: [19,6,25,31,23,43,3,22,20,1,13,12,36,7,9,24,21,0,18,40,8,4,10,15,17,14,26,27,28,30,2,11,5,33,34,29,53,37,38,16,51,41,42,35,54,45,46,32,48,49,44,39,47,52,55,50],
  44: [16,1,20,51,21,5,15,23,31,9,10,33,6,13,14,18,43,17,8,32,27,2,4,19,44,25,12,26,7,0,3,24,30,28,11,35,36,37,38,42,40,41,34,29,39,45,46,47,50,49,48,22,52,53,54,55],
  45: [0,1,2,4,29,5,42,33,8,9,10,11,27,7,23,19,17,16,18,6,13,14,20,12,41,24,26,22,21,28,30,31,40,53,34,35,15,37,38,39,52,50,3,44,25,49,47,46,32,45,51,36,43,48,54,55],
  46: [52,5,4,16,30,27,2,3,8,9,7,11,12,19,1,10,13,17,6,15,20,21,0,18,32,25,35,31,28,22,14,39,40,50,42,23,34,37,38,41,49,26,51,43,44,45,46,47,33,24,29,53,48,55,36,54],
  47: [8,5,19,46,17,24,31,0,14,1,10,9,3,29,39,7,45,2,18,11,4,21,22,12,23,6,26,28,50,20,16,15,27,33,34,36,44,37,38,30,25,41,13,43,47,42,40,35,48,49,32,51,52,53,54,55],
  48: [6,9,2,0,36,5,13,7,11,10,4,23,44,14,3,16,1,17,18,19,39,21,22,51,24,25,8,12,29,20,30,31,27,49,15,34,28,37,38,48,26,43,42,33,35,41,46,47,40,55,54,32,52,53,45,50],
  49: [47,22,3,32,11,28,29,6,46,9,1,7,4,13,17,15,0,10,18,5,20,21,8,19,24,25,26,23,44,48,14,12,27,35,53,31,43,37,38,16,33,41,42,39,40,36,30,2,34,50,49,51,52,45,54,55],
  50: [3,48,30,6,27,4,24,14,20,9,10,1,5,21,8,2,31,17,15,12,43,0,22,7,29,25,26,18,11,23,34,13,32,33,19,35,36,37,38,28,40,39,16,44,51,50,46,47,41,42,45,53,52,49,54,55],
  51: [31,16,7,33,19,2,30,5,29,9,10,11,12,47,46,0,15,13,18,54,20,21,49,4,1,6,26,45,28,34,27,3,23,14,43,48,25,37,38,8,22,41,42,35,40,53,50,24,39,17,32,51,52,36,44,55],
  52: [7,1,2,6,24,39,10,30,8,31,11,0,34,21,14,15,47,17,18,19,4,3,12,13,16,25,26,27,28,29,9,20,52,42,43,35,36,37,38,22,40,41,32,23,44,55,33,5,48,49,50,46,51,53,54,45],
  53: [0,1,7,3,4,5,6,2,8,22,10,11,12,13,14,15,16,17,18,19,20,21,9,23,24,25,26,27,36,55,30,31,32,29,34,35,33,37,38,39,40,41,42,43,44,45,46,47,49,48,50,51,52,54,53,28],
  54: [6,1,2,46,30,15,4,0,14,19,10,11,24,16,7,5,3,17,13,18,12,21,22,35,9,25,26,27,8,47,23,40,20,28,48,29,36,37,38,31,32,34,49,43,44,55,45,39,33,52,50,51,54,41,42,53],
  55: [10,17,11,20,2,25,29,36,8,9,27,4,5,3,14,15,39,19,18,13,0,21,28,31,24,16,26,7,1,6,22,30,32,53,34,35,12,37,38,23,40,41,42,43,44,52,49,33,50,46,51,48,45,47,54,55],
  56: [16,5,19,12,13,6,26,24,9,7,10,11,3,1,14,15,4,17,30,44,2,21,22,23,8,25,34,27,28,43,32,0,36,47,31,18,53,37,38,20,35,48,42,45,46,54,40,29,39,49,50,51,52,55,41,33],
  57: [1,31,50,3,47,5,10,24,15,16,30,2,12,13,11,40,14,21,18,23,9,8,7,25,22,39,26,27,28,33,0,19,17,20,52,34,36,37,38,4,43,41,42,51,44,45,35,6,53,48,49,32,29,46,54,55],
  58: [3,5,36,12,20,35,1,24,7,0,10,11,8,30,4,9,31,17,18,19,2,21,22,15,29,25,26,27,16,6,13,14,39,40,48,23,28,37,38,34,54,42,55,51,47,45,46,43,41,49,50,44,53,32,33,52],
  59: [31,39,16,15,5,7,0,2,8,20,10,11,12,13,4,14,29,30,18,21,6,25,22,23,9,44,26,17,1,19,40,3,27,24,54,35,36,37,38,28,32,41,42,50,33,55,46,47,34,52,48,49,45,43,51,53],
  60: [14,26,50,30,3,47,6,0,10,35,48,16,11,9,2,55,8,17,18,19,20,21,4,7,1,25,36,53,28,29,5,15,13,33,34,27,49,37,38,22,32,24,44,43,51,45,46,41,40,23,12,31,54,39,42,52],
  61: [5,19,21,3,25,36,2,12,1,9,10,4,20,16,11,0,8,51,18,6,53,45,15,13,17,31,26,7,28,29,30,14,32,33,34,35,24,37,38,22,48,52,23,43,44,39,46,27,47,49,55,40,50,42,54,41],
  62: [2,5,8,47,39,13,6,35,0,12,16,27,40,21,14,18,3,17,15,19,26,23,7,20,36,25,1,9,28,29,22,34,32,33,10,4,31,37,38,24,46,41,42,43,44,45,53,11,55,54,50,51,52,48,49,30],
  63: [43,8,0,35,31,6,27,1,30,5,7,29,49,13,14,11,16,17,18,28,3,2,22,23,48,45,26,55,15,12,10,9,32,33,39,4,20,37,38,36,53,50,25,19,21,42,34,24,54,44,40,51,52,46,47,41],
  64: [3,1,2,29,27,5,51,44,11,8,7,50,6,13,14,35,24,17,52,19,20,21,22,23,55,25,10,31,12,30,9,4,32,33,53,18,40,37,38,0,45,42,43,28,16,39,46,47,49,54,36,15,26,34,48,41],
  65: [7,2,17,42,0,41,24,28,40,9,10,11,12,6,14,15,23,8,18,52,1,3,50,22,21,13,26,5,4,29,30,33,47,48,55,16,19,37,38,31,36,34,35,25,27,45,46,39,51,43,20,53,44,32,49,54],
  66: [10,11,8,3,32,23,16,47,19,18,9,7,12,13,1,6,27,17,2,15,4,40,33,24,39,25,14,5,0,29,30,31,36,48,34,35,20,37,38,44,26,41,42,28,21,51,55,43,52,49,50,46,22,53,54,45],
  67: [25,5,20,3,27,13,22,47,39,9,10,11,12,1,0,35,19,4,18,23,40,14,15,24,34,2,26,8,28,29,7,6,30,32,17,36,33,37,38,16,21,41,42,55,44,45,46,43,31,48,50,51,52,53,54,49],
  68: [6,19,14,18,22,31,5,34,7,9,2,27,16,30,1,49,33,17,4,32,8,3,0,11,48,25,12,54,28,29,15,10,47,21,23,35,36,37,38,26,39,50,20,43,44,45,46,41,13,40,24,51,52,55,53,42],
  69: [15,0,23,3,48,22,6,24,28,7,10,11,42,39,4,1,13,2,18,55,30,16,5,36,31,9,26,52,19,17,12,8,27,14,25,20,29,37,38,35,40,41,21,43,32,45,46,33,47,49,50,51,44,53,54,34],
  70: [10,3,8,2,13,39,36,6,9,4,45,7,11,35,15,0,5,17,18,19,16,31,14,23,46,25,26,27,21,29,30,12,32,33,24,44,52,37,38,1,40,41,54,47,43,28,22,20,42,55,51,48,34,53,50,49],
  71: [51,11,39,3,22,28,53,7,10,15,16,6,23,31,8,1,35,5,18,19,20,12,4,2,42,21,26,25,17,29,30,9,43,24,48,34,47,37,38,0,40,41,36,54,44,45,13,14,52,49,50,46,55,33,27,32],
  72: [6,1,22,3,4,19,39,5,9,54,10,11,32,13,14,7,16,17,46,20,27,12,15,0,23,25,26,30,28,29,18,2,36,33,34,44,24,37,38,8,43,49,40,41,21,31,35,47,52,48,50,51,53,45,55,42],
  73: [3,23,7,19,35,15,32,2,1,21,5,16,30,13,14,9,4,29,18,27,28,22,40,55,0,12,26,39,31,6,17,11,8,33,34,24,36,37,38,20,10,41,42,43,47,45,46,25,48,49,51,54,52,53,44,50],
  74: [6,34,3,54,0,42,35,4,8,30,44,41,12,13,14,2,1,17,26,7,5,27,22,23,11,25,18,15,28,29,50,31,20,32,9,10,47,37,38,39,21,36,33,43,24,53,19,46,48,49,40,51,52,16,45,55],
  75: [0,1,5,23,6,43,22,51,2,7,31,11,12,20,16,24,3,9,18,50,25,8,14,15,4,17,26,27,28,13,21,32,10,33,34,35,36,37,38,49,41,29,19,42,40,44,46,47,39,53,55,30,52,54,45,48],
  76: [5,21,19,0,1,14,40,2,8,9,10,11,28,36,22,7,30,17,31,18,26,12,3,4,49,25,54,15,27,44,20,6,55,33,34,23,13,37,38,16,47,39,53,41,42,45,46,35,29,24,43,51,52,48,50,32],
  77: [53,4,47,15,22,24,6,23,14,9,10,11,20,0,1,3,44,5,18,7,16,12,8,17,30,31,26,27,28,25,2,13,32,33,34,35,29,37,38,21,40,41,46,51,19,43,52,45,55,49,50,36,54,42,48,39],
  78: [26,21,2,35,3,36,23,8,12,20,7,4,1,5,14,15,9,17,11,19,6,13,22,0,40,25,10,27,28,18,30,31,45,33,34,29,44,37,38,48,50,41,42,32,16,43,24,54,39,47,49,51,52,53,46,55],
  79: [10,25,2,47,1,15,43,54,7,0,27,11,12,53,4,14,3,13,18,28,21,17,19,22,5,6,26,8,9,29,30,16,32,33,34,20,46,37,38,31,40,41,51,35,36,55,45,52,48,49,42,23,24,39,44,50],
  80: [3,28,39,4,24,46,6,7,2,31,10,11,13,18,26,5,16,17,55,29,15,21,22,14,54,25,19,8,12,27,23,9,32,20,34,35,0,37,38,33,47,41,42,43,44,45,50,30,1,36,48,51,52,49,40,53],
  81: [16,15,17,23,13,35,3,2,33,8,14,11,12,52,7,5,1,4,18,19,20,9,0,21,22,6,26,25,27,28,30,31,10,51,46,42,29,37,38,44,36,53,45,34,24,43,40,41,32,49,50,47,48,39,54,55],
  82: [14,4,0,28,31,41,15,3,11,7,10,9,12,13,18,2,22,17,24,8,20,5,1,6,23,25,26,27,21,29,30,45,16,19,33,49,36,37,38,39,42,34,32,43,44,52,46,47,35,40,50,53,48,51,54,55],
  83: [29,14,2,8,39,3,34,31,15,4,10,11,13,5,7,20,19,9,18,12,0,21,22,23,24,25,26,27,28,1,16,6,32,46,40,36,49,37,38,17,33,41,42,51,54,53,30,43,35,47,55,48,44,45,52,50],
  84: [31,4,6,39,5,1,18,30,16,13,8,11,12,9,44,28,15,17,7,19,20,0,10,29,47,25,26,21,23,2,14,3,55,33,41,35,36,37,38,22,53,40,42,43,27,34,24,32,48,49,50,51,45,46,52,54],
  85: [0,1,50,23,7,17,42,2,12,21,43,22,4,25,9,10,6,11,18,19,20,30,28,39,3,15,26,27,5,13,8,31,32,33,34,35,29,37,38,16,40,41,36,45,24,55,46,47,44,48,51,52,49,53,54,14],
  86: [13,22,12,20,47,8,3,39,2,9,10,11,4,6,7,14,36,17,19,18,24,34,1,46,33,25,26,27,16,15,5,0,55,54,23,35,21,37,38,44,40,41,42,43,28,30,31,29,48,45,50,51,52,49,53,32],
  87: [15,1,0,7,27,3,20,14,8,9,17,5,16,13,2,39,6,10,18,11,12,4,21,40,24,25,26,46,19,29,30,36,32,33,53,44,22,37,38,50,45,34,31,43,28,23,42,35,49,55,47,51,52,41,54,48],
  88: [50,20,4,3,8,12,10,45,31,23,21,11,6,7,14,0,16,17,18,19,5,22,15,1,24,25,42,27,28,13,2,9,26,33,34,32,29,37,38,30,40,41,54,36,44,51,46,47,52,39,35,49,43,53,48,55],
  89: [5,6,10,23,20,19,0,28,1,15,9,8,14,7,13,2,16,17,18,43,12,21,22,3,24,49,26,4,11,39,30,31,41,36,25,29,27,37,38,40,42,55,34,48,35,53,46,47,54,45,50,51,33,32,44,52],
  90: [2,14,23,3,31,5,13,7,8,9,18,1,33,36,21,4,6,17,11,15,55,39,10,12,0,25,16,28,42,49,29,22,19,27,34,35,26,37,38,30,40,41,32,43,44,45,46,47,52,54,20,51,50,24,53,48],
  91: [5,55,1,6,28,4,25,39,13,9,10,42,27,3,17,11,14,22,18,30,12,0,2,21,8,23,26,31,29,16,7,20,19,41,47,35,36,37,38,51,24,15,48,33,32,45,46,52,40,49,50,34,43,53,54,44],
  92: [16,1,4,2,31,47,7,12,8,9,0,6,5,11,14,15,30,17,23,19,20,10,3,24,27,25,18,44,28,29,13,22,45,36,34,35,21,37,38,26,39,41,40,53,32,33,42,46,55,49,50,48,43,54,52,51],
  93: [6,10,3,48,24,50,23,4,5,0,2,11,12,17,9,7,8,31,18,28,20,21,43,15,16,22,26,47,25,29,30,14,1,44,40,34,45,37,38,13,27,41,42,32,33,36,35,19,39,46,49,51,52,53,54,55],
  94: [27,9,20,4,26,8,22,3,13,14,28,11,12,55,5,1,0,17,18,19,15,10,7,6,2,25,42,21,43,29,30,31,23,33,34,35,36,37,38,47,32,16,40,49,44,45,53,48,54,24,39,46,50,41,51,52],
  95: [22,1,2,7,16,3,54,25,8,9,0,5,35,11,14,15,20,6,18,21,44,4,12,23,10,24,26,42,28,19,29,31,27,13,33,51,36,37,38,17,40,41,34,32,30,43,45,47,48,49,55,39,52,53,50,46],
  96: [0,1,35,6,23,36,2,24,3,9,10,29,41,16,14,8,7,17,20,19,15,11,5,22,13,25,43,55,42,12,4,31,32,33,40,39,34,37,38,21,30,45,26,27,46,54,44,28,48,49,50,51,52,53,47,18],
  97: [19,20,5,4,45,13,39,3,31,1,0,11,12,43,6,7,16,17,18,10,8,21,23,15,25,47,26,27,28,30,14,22,33,52,34,35,24,37,38,2,40,41,29,51,32,44,46,9,53,50,36,42,49,48,54,55],
  98: [7,20,12,18,34,19,13,2,16,27,46,24,9,23,14,15,4,17,28,29,21,5,41,0,11,25,52,43,30,6,1,8,32,33,53,35,36,37,38,31,10,47,45,42,26,3,22,39,44,40,50,51,49,48,54,55],
  99: [25,15,27,29,2,33,11,3,30,19,14,4,6,12,9,0,16,17,18,31,13,36,5,7,44,24,26,22,1,21,20,28,32,35,34,51,8,37,38,23,40,41,42,43,10,45,46,39,52,49,50,47,48,53,54,55],
  100: [12,31,41,11,3,19,18,5,28,51,10,0,7,13,14,4,16,17,35,6,1,21,22,8,23,25,26,24,20,29,30,15,33,48,32,52,27,37,38,2,9,42,53,43,44,45,46,39,36,49,50,54,40,55,34,47],
};

const MOSAIC_SEEDS = [
  13, 21, 3, 16, 10, 1, 15, 8, 15, 1,
  5, 11, 32, 7, 8, 1, 21, 17, 21, 11,
  21, 5, 2, 10, 29, 8, 32, 19, 3, 21,
  1, 14, 28, 21, 37, 1, 18, 4, 2, 19,
  14, 27, 11, 4, 17, 16, 13, 30, 19, 16,
  12, 14, 15, 14, 34, 43, 18, 1, 21, 15,
  1, 10, 13, 19, 17,
];

// Authored ice requirements for the mosaic layouts. A tunnel refill
// never counts twice. All required neighbours are reachable before thaw.
const FROST = {
  36: '011 412 511 022 323 333 431 534 141 241 344 442 541 052 451 552 163 361 462 562 662 762', 37: '311 411 712 022 122 222 524 721 033 333 431 631 041 441 542 741 351 651 751 062 562 663', 38: '111 712 223 422 521 721 533 631 732 244 342 441 542 151 353 261 561 762',
  39: '012 212 314 411 021 121 521 131 534 632 042 441 154 351 552 062 161 363', 40: '513 611 021 223 421 031 132 331 532 633 142 542 052 553 062 262', 41: '214 312 511 222 421 522 723 033 534 631 242 442 541 051 452 652 062 261 662',
  42: '011 311 711 221 322 423 523 621 031 333 041 144 341 441 152 454 361 762', 43: '012 311 511 713 022 121 323 421 621 131 442 543 351 751 261 361 463 562 762', 44: '312 411 521 722 231 332 431 632 041 142 251 162 361 462',
  45: '414 511 711 022 222 521 622 032 331 041 441 542 052 251 551 652 751 062 162 262 361 562', 46: '201 601 211 611 712 322 033 433 531 732 042 143 243 443 051 162 261 562 663 761', 47: '311 511 614 023 121 321 422 131 331 434 341 542 152 453 552 751',
  48: '102 601 011 414 513 611 423 331 041 241 441 742 051 253 352 552 061 262 361 661 762', 49: '412 512 611 021 121 721 331 534 631 041 242 441 542 453 551 751 061 161 263', 50: '311 511 711 223 424 721 331 432 531 731 241 151 251 553 062 161 262 363 563',
  51: '012 513 614 323 623 332 431 534 631 142 343 441 552 653 161 261 563 661', 52: '301 012 112 212 413 524 721 032 632 242 542 353 553 362 462', 53: '032 042 103 122 162 223 242 262 302 322 363 413 432 442 502 512 533 553 632 663 701 712 722',
  54: '113 413 511 711 321 534 731 242 343 152 254 552 162 463 562 661 762', 55: '213 311 023 321 423 622 722 131 432 144 542 741 552 653 062 162 563', 56: '011 511 711 222 234 534 041 143 051 153 351 653 751 062 561',
  57: '212 611 713 021 421 621 722 133 533 041 241 344 543 741 051 351 162 263 462', 58: '011 411 421 721 031 533 043 143 242 441 741 052 454 751 461 663', 59: '111 411 513 321 422 031 332 531 633 731 141 451 552 061 163 262 362 461 662 762',
  60: '701 011 213 411 511 713 621 721 031 132 334 041 341 443 052 252 353 454 161 262 361 661', 61: '011 413 611 711 123 222 321 424 523 622 031 331 731 052 152 062 161 263 461 561 662 762', 62: '113 312 513 711 421 722 033 331 631 732 342 051 351 751 163 563',
  63: '013 312 414 711 321 521 032 133 432 242 342 441 053 451 061 162 562 762', 64: '011 211 314 411 712 223 321 131 231 531 632 731 052 151 251 451 553 061 261 363 561', 65: '512 121 222 421 521 721 032 043 142 442 151 251 751 163 461 563 762',
  66: '011 113 212 611 221 423 524 132 232 331 731 041 441 351 653 262 363 761', 67: '612 121 321 621 722 033 731 141 342 443 354 453 751 061 163 761', 68: '011 211 414 512 611 021 323 421 521 621 032 231 542 741 251 261 563 761',
  69: '013 412 513 711 021 122 324 522 723 531 631 241 442 542 251 452 751 061 162', 70: '111 214 311 513 611 523 622 033 431 731 241 444 253 352 651 162 362 663', 71: '011 212 411 612 121 222 621 033 332 141 242 444 252 751 062 361 463 661 762',
  72: '011 413 321 522 721 233 633 731 342 441 051 254 451 163 463 562 661 762', 73: '011 211 311 413 021 322 521 623 131 332 432 531 631 041 242 442 454 751 363', 74: '111 312 021 321 523 731 041 144 242 341 543 251 453 652 562 661',
  75: '013 214 712 022 221 323 521 031 531 632 732 041 542 051 153 351 452 553 061 162 263 663', 76: '401 514 321 424 521 721 032 131 234 534 632 441 051 254 351 452 062 561 761', 77: '011 413 023 222 321 422 523 721 631 441 741 254 352 451 552 651 462 662',
  78: '111 411 511 221 323 522 623 721 032 532 043 442 542 741 551 651 062 162 663', 79: '011 112 611 221 324 421 721 132 731 444 541 253 452 554 652 461 661 762', 80: '011 112 512 614 711 421 033 231 534 631 441 051 551 653 162 562',
  81: '111 211 514 021 223 521 722 131 431 532 041 142 242 441 152 351 451 552 561', 82: '011 111 614 711 222 521 431 732 041 344 442 742 052 151 552 061 163 463', 83: '011 413 511 121 222 321 632 143 241 443 541 453 554 652 061 562',
  84: '211 511 614 711 521 721 031 133 331 631 731 043 243 052 451 553 751 662', 85: '011 113 214 312 514 611 711 121 222 622 031 332 632 731 452 552 062 161 262 362', 86: '011 511 611 321 424 523 621 723 132 431 531 043 242 342 551 651 062 161 563 662 761',
  87: '301 411 021 122 222 322 622 723 431 731 243 341 051 352 651 062 162 262 562 663', 88: '111 513 422 521 721 531 633 731 341 442 741 254 351 552 262 462 562 663', 89: '101 201 011 114 312 611 711 324 421 133 431 241 342 441 542 051 354 451 554 062 161 461 561 762',
  90: '213 311 512 321 621 721 031 132 233 632 041 442 741 351 061 163 361 663 761', 91: '314 413 711 021 222 323 521 723 031 331 533 241 542 151 253 452', 92: '211 411 512 221 522 621 132 334 731 142 441 543 741 052 451 062 363 461 563 661 761',
  93: '211 511 124 323 721 131 332 731 041 144 444 051 152 254 352 552 161', 94: '011 111 214 711 521 722 031 331 434 732 542 052 253 552 652 752 062 161 261 463 661', 95: '212 511 121 322 423 521 722 333 431 632 732 042 241 343 253 552 651 752 263 662',
  96: '414 512 711 222 421 522 621 233 334 433 631 241 441 051 352 554 652', 97: '111 211 514 612 422 133 531 633 731 141 441 741 251 452 552 751 061 363', 98: '112 214 221 322 422 624 132 432 532 244 052 352 451 551 651 062 461 562',
  99: '013 211 311 611 711 222 324 523 723 331 534 631 731 141 344 451 751 062 261 362 462 563', 100: '113 211 223 132 332 731 441 543 051 363 461 662',
};

// Indexed from level 36. Negative seeds shift only scattered strips.
const STRIP_SEEDS = [
  -3623, -3716, -3834, 3905, -4022, -4151, 0, -4324, -4468, -4528, 4604, 0, 4807,
  -4927, 0, 0, 5210, -5337, -5429, -5534, 5602, -5738, -5825, 5909, -6020, -6122,
  -6213, -6332, -6414, 6504, -6631, 0, 6802, 6902, 7002, 0, 7204, 0, 0,
  -7543, -7613, 7707, -7814, 0, 0, -8128, 8204, 8305, -8415, -8530, 0, 8709,
  -8815, 8908, 9001, -9130, -9215, 9302, 9411, 0, 0, -9713, -9835, -9925, 10012,
];

function staggerLayers(lanes, seed) {
  if (!seed) return;
  const sparse = seed < 0;
  const rand = makeRng(Math.abs(seed) * 7919);
  // Shift contiguous strips together. Keep the visible face and every
  // lane's colour totals, moving later colours in front of early repeats.
  for (let x = 0; x < lanes.length;) {
    const width = 1 + Math.floor(rand() * 3);
    const cut = 1 + Math.floor(rand() * 8);
    const gap = sparse ? 3 + Math.floor(rand() * 10) : 6 + Math.floor(rand() * 16);
    const size = 1 + Math.floor(rand() * 4);
    if (sparse && rand() < .72) { x += width; continue; }
    for (const lane of lanes.slice(x, x + width)) {
      const strip = lane.splice(lane.length - cut - gap - size, size);
      lane.splice(lane.length - cut, 0, ...strip);
    }
    x += width;
  }
}

function buildMosaic(lvl, seed) {
  const rand = makeRng(lvl * 173 + seed * 7919);
  const colors = [...'KWDBbRTNSGgY'];
  for (let i = colors.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [colors[i], colors[j]] = [colors[j], colors[i]];
  }
  // Each lane changes at its own depth. The five active colours rotate
  // every eight layers, making earlier blasters useful again much later.
  const rows = Array(72).fill('');
  for (let c = 0; c < 32;) {
    const width = Math.min(32 - c, 1 + Math.floor(rand() * 3));
    let previous = -1;
    for (let z = 0; z < rows.length;) {
      const start = Math.floor(z / 8);
      let k = start + Math.floor(rand() * 5);
      if (k === previous) k = start + (k - start + 1) % 5;
      // Some front strips disappear until their colour enters the active set.
      if (z === 0 && c % 5 < 2) k = seed <= 12 ? 7 + (c % 2) : 7;
      previous = k;
      const stop = Math.min(rows.length, z + 1 + Math.floor(rand() * 4));
      while (z < stop) rows[rows.length - 1 - z++] += colors[k % colors.length].repeat(width);
    }
    c += width;
  }
  return rows;
}

function buildLevel(requestedLevel) {
  level = requestedLevel;
  // Keep advanced layouts after 100. Step through all 65 before repeating.
  const lvl = level <= 100 ? level : 36 + ((level - 101) * 17 + 23) % 65;
  const mosaicSeed = MOSAIC_SEEDS[lvl - 36];
  const art = lvl <= ARTS.length ? ARTS[lvl - 1] : generateProcArt(lvl);
  currentArtName = art.name;
  const targetW = lvl === 1 ? 26 : lvl === 2 ? 30 : 32;
  const targetD = lvl === 1 ? 34 : lvl === 2 ? 44 : 52;
  const grid = mosaicSeed ? buildMosaic(lvl, mosaicSeed)
    : (art.grid[0].length === targetW && art.grid.length === targetD)
      ? art.grid
      : buildSkyscraperGrid(art.grid, targetW, targetD, lvl);

  D = grid.length;
  W = grid[0].length;
  H = 10; // Exact 10-cube vertical skyscraper height from reference footage!

  columns = Array.from({ length: W }, () => []);
  colSlide = new Float32Array(W);
  colDrop = new Float32Array(W);
  totalVoxels = 0;
  const colorTotals = {};
  const colorPillars = {};
  const colorDepthSum = {};
  const colorMaxRow = {};

  for (let c = 0; c < W; c++) {
    for (let r = 0; r < D; r++) {
      const ch = grid[r][c] || 'C';
      const ci = IDX[ch] || IDX.C;
      columns[c].push({ color: ci, h: H });
      totalVoxels += H;
      colorTotals[ci] = (colorTotals[ci] || 0) + H;
      colorPillars[ci] = (colorPillars[ci] || 0) + 1;
      colorDepthSum[ci] = (colorDepthSum[ci] || 0) + r * H;
      if (colorMaxRow[ci] === undefined || r > colorMaxRow[ci]) colorMaxRow[ci] = r;
    }
  }
  if (mosaicSeed) staggerLayers(columns, STRIP_SEEDS[lvl - 36]);
  remainingVoxels = totalVoxels;

  // Queue grid + underground tunnel bunkers active RIGHT FROM LEVEL 1!
  qCols = lvl === 1 ? 7 : 8;
  qRows = lvl === 1 ? 6 : lvl === 2 ? 6 : 7;
  const tunnelSpecs = lvl === 1
    ? [{ stackSize: 4 }, { stackSize: 4 }]
    : lvl === 2
      ? [{ stackSize: 4 }, { stackSize: 4 }]
      : lvl === 3
        ? [{ stackSize: 4 }, { stackSize: 4 }]
        : [{ stackSize: 5 }, { stackSize: 5 }]; // Lv4+: 56 cells - 2 tunnel cells + 10 hidden = 64 total cannons!

  const openGridCells = qCols * qRows - tunnelSpecs.length;
  const hiddenTotal = tunnelSpecs.reduce((s, t) => s + t.stackSize, 0);
  const targetCannons = openGridCells + hiddenTotal;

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
    const pillars = colorPillars[ci];
    const desired = Math.max(1, Math.round((colorTotals[ci] / totalVoxels) * targetCannons));
    const count = Math.min(pillars, desired);
    rawPerColor.push({ ci, pillars, tot: colorTotals[ci], count });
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
      if (rc.pillars >= rc.count + 1 && (!best || rc.pillars / rc.count > best.pillars / best.count)) best = rc;
    }
    if (!best) break;
    best.count++;
    totalChunks++;
  }

  // Build per-color magazines in whole pillars * 10 with natural variety (100..550 in steps of 10, exact parity!)
  const buckets = {};
  let nextId = 1;
  for (const rc of rawPerColor) {
    const baseP = Math.floor(rc.pillars / rc.count);
    let remP = rc.pillars - baseP * rc.count;
    const pArr = [];
    for (let i = 0; i < rc.count; i++) {
      pArr.push(baseP + (remP > 0 ? 1 : 0));
      if (remP > 0) remP--;
    }
    // Redistribute whole pillars within the same color so we get authentic 100..550 magazines like the original!
    for (let swaps = 0; swaps < rc.count * 2; swaps++) {
      if (pArr.length < 2) break;
      const a = (rng() * pArr.length) | 0;
      const b = (rng() * pArr.length) | 0;
      if (a === b) continue;
      const maxShift = Math.min(pArr[a] - 8, 56 - pArr[b]);
      if (maxShift >= 3) {
        const shift = 2 + ((rng() * Math.min(16, maxShift - 1)) | 0);
        pArr[a] -= shift;
        pArr[b] += shift;
      }
    }
    // Larger early magazines span several reveals. Keep the exact ammo budget per color.
    pArr.sort((a, b) => b - a);
    if (mosaicSeed) {
      // Move whole pillars into the first magazine, never taking from the last 100 rounds.
      for (let i = pArr.length - 1; i > 0 && pArr[0] < 52; i--) {
        const transfer = Math.min(52 - pArr[0], Math.max(0, pArr[i] - 10));
        pArr[0] += transfer;
        pArr[i] -= transfer;
      }
    }
    buckets[rc.ci] = [];
    for (let i = 0; i < rc.count; i++) {
      const ammo = pArr[i] * H;
      buckets[rc.ci].push({
        id: nextId++,
        color: rc.ci,
        ammo,
        maxAmmo: ammo,
        wave: 0,
        priority: 0,
        mystery: false,
        ice: 0,
        maxIce: 0,
        linkId: 0,
      });
    }
  }

  // Trace actual front-to-back (r = D-1 -> 0) exposure wave
  const seenVox = {};
  const emittedIdx = {};
  let waveStep = 0;
  for (const rc of rawPerColor) { seenVox[rc.ci] = 0; emittedIdx[rc.ci] = 0; }

  const allCannons = [];
  for (let r = D - 1; r >= 0; r--) {
    const colOrder = Array.from({ length: W }, (_, i) => i);
    for (let i = W - 1; i > 0; i--) {
      const j = (rng() * (i + 1)) | 0;
      [colOrder[i], colOrder[j]] = [colOrder[j], colOrder[i]];
    }
    for (const c of colOrder) {
      const ci = IDX[grid[r][c]] || IDX.C;
      seenVox[ci] += H;
      const list = buckets[ci];
      while (emittedIdx[ci] < list.length) {
        const idxInColor = emittedIdx[ci];
        let prevSum = 0;
        for (let k = 0; k < idxInColor; k++) prevSum += list[k].ammo;
        const triggerAt = prevSum + list[idxInColor].ammo * 0.35;
        if (seenVox[ci] >= triggerAt || r === 0) {
          const cn = list[idxInColor];
          cn.wave = waveStep++;
          cn.priority = -cn.wave + (rng() - 0.5) * (qCols * 1.15);
          allCannons.push(cn);
          emittedIdx[ci]++;
        } else {
          break;
        }
      }
    }
  }
  for (const rc of rawPerColor) {
    const list = buckets[rc.ci];
    while (emittedIdx[rc.ci] < list.length) {
      const cn = list[emittedIdx[rc.ci]++];
      cn.wave = waveStep++;
      cn.priority = -cn.wave;
      allCannons.push(cn);
    }
  }

  // Vary the order within a few rows of the expected exposure depth.
  // Keep the same puzzle on retry. Only increase pressure on tested layouts.
  const queueSeeds = [19, 11, 2, 33, 11, 5, 2, 9, 2, 2, 11, 8, 11];
  const harderQueue = {
    39: 4, 40: 10, 42: 4, 43: 4, 44: 2, 52: 4, 53: 5,
    62: 19, 70: 23, 75: 13, 80: 10, 82: 21, 83: 2, 85: 7,
    87: 14, 91: 8, 94: 10, 99: 1, 100: 8,
  }[lvl];
  const queueSeed = harderQueue || mosaicSeed || queueSeeds[lvl - 1];
  if (queueSeed) {
    const shuffle = makeRng(queueSeed * 7919 + lvl);
    const spread = qCols * (lvl < 4 ? 2 : harderQueue ? 3.2 : mosaicSeed ? 1.6 : 3);
    for (const gun of allCannons) gun.priority = -gun.wave + (shuffle() - 0.5) * spread;
  }
  allCannons.sort((a, b) => b.priority - a.priority);

  queue = Array.from({ length: qCols }, () => Array(qRows).fill(null));
  tunnels = Array.from({ length: qCols }, () => Array(qRows).fill(null));
  buried = Array.from({ length: qCols }, () => Array.from({ length: qRows }, () => []));

  // Place directional underground tunnel bunkers inside the mosaic (e.g. Lv4: (1,2) facing DOWN & (6,4) facing LEFT!)
  // dirIdx: 0 = DOWN (0,1), 1 = LEFT (-1,0), 2 = UP (0,-1), 3 = RIGHT (1,0)
  const DIRS = [[0, 1], [-1, 0], [0, -1], [1, 0]];
  const candidates = lvl === 4
    ? [[1, 2, 0], [6, 4, 1]]
    : [
        [1, 2, 0], [qCols - 2, Math.min(qRows - 2, 4), 1],
        [2, Math.min(qRows - 2, 3), 2], [qCols - 3, 2, 3],
      ];

  const placedTunnels = [];
  for (let ti = 0; ti < tunnelSpecs.length; ti++) {
    const pick = candidates[(ti + (lvl % 2)) % candidates.length];
    let tc = Math.max(1, Math.min(qCols - 2, pick[0]));
    let tr = Math.max(1, Math.min(qRows - 2, pick[1]));
    let dIdx = pick[2];
    if (tunnels[tc][tr]) { tc = qCols - 2 - ti; tr = Math.min(qRows - 2, 2 + ti); }
    let [dx, dy] = DIRS[dIdx];
    if (tc + dx < 0 || tc + dx >= qCols || tr + dy < 0 || tr + dy >= qRows || tunnels[tc + dx]?.[tr + dy]) {
      dIdx = 0; [dx, dy] = DIRS[0];
    }
    const tun = { c: tc, r: tr, dx, dy, dirIdx: dIdx, stack: [] };
    tunnels[tc][tr] = tun;
    placedTunnels.push(tun);
  }

  // Reserve mid-to-late wave cannons for underground bunkers so they drive out one-by-one when needed!
  const visibleCannons = allCannons.slice(0, openGridCells);
  const hiddenPool = allCannons.slice(openGridCells);
  let hPtr = 0;
  for (const tun of placedTunnels) {
    const want = tunnelSpecs[placedTunnels.indexOf(tun)].stackSize;
    for (let k = 0; k < want && hPtr < hiddenPool.length; k++) {
      const cn = hiddenPool[hPtr++];
      cn.riseDir = tun.dirIdx;
      tun.stack.push(cn);
    }
    buried[tun.c][tun.r] = tun.stack; // keep reference for balance checks
  }

  let idx = 0;
  for (let r = 0; r < qRows && idx < visibleCannons.length; r++) {
    const freeCols = [];
    for (let c = 0; c < qCols; c++) if (!tunnels[c][r]) freeCols.push(c);
    const rowItems = [];
    for (let k = 0; k < freeCols.length && idx < visibleCannons.length; k++) {
      rowItems.push(visibleCannons[idx++]);
    }
    for (let i = rowItems.length - 1; i > 0; i--) {
      const j = (rng() * (i + 1)) | 0;
      [rowItems[i], rowItems[j]] = [rowItems[j], rowItems[i]];
    }
    for (let k = 0; k < rowItems.length; k++) {
      queue[freeCols[k]][r] = rowItems[k];
    }
  }

  // Special mechanics active from Level 1: Mystery '?', Golden Linked Pairs, and Glowing Frozen Ice Blasters!
  const isTunnelExit = (c, r) => placedTunnels.some(t => t.c + t.dx === c && t.r + t.dy === r);
  {
    const mystCount = Math.min(7, 2 + Math.floor(lvl * 0.7));
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < mystCount; tries++) {
      const c = (rng() * qCols) | 0;
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const cn = queue[c][r];
      if (cn && !cn.mystery && cn.ice === 0) { cn.mystery = true; placed++; }
    }
  }
  {
    const linkPairs = mosaicSeed ? 5 : Math.min(3, 1 + Math.floor(lvl / 2));
    let nextLink = 1;
    let placed = 0;
    for (let tries = 0; tries < 80 && placed < linkPairs; tries++) {
      const r = 1 + ((rng() * Math.max(1, qRows - 1)) | 0);
      const c = (rng() * (qCols - 1)) | 0;
      const a = queue[c][r], b = queue[c + 1][r];
      if (a && b && !isTunnelExit(c, r) && !isTunnelExit(c + 1, r) &&
          !a.linkId && !b.linkId && !a.mystery && !b.mystery && a.ice === 0 && b.ice === 0) {
        a.linkId = nextLink; b.linkId = nextLink; nextLink++; placed++;
      }
    }
  }
  {
    // Extra ice still requires removable neighbors and a clear tunnel exit.
    const iceCount = mosaicSeed ? 0 : Math.min(4, 2 + Math.floor(lvl / 2));
    let placed = 0;
    for (let tries = 0; tries < 100 && placed < iceCount; tries++) {
      const r = 1 + ((rng() * Math.max(1, qRows - 2)) | 0);
      const c = (rng() * qCols) | 0;
      const cn = queue[c][r];
      if (cn && !isTunnelExit(c, r) && cn.ice === 0 && !cn.linkId && !cn.mystery && cn.wave >= qCols) {
        // Bunkers cannot be removed. Keep ice blocks apart so none depends on another.
        const neighbors = ICE_SIDES.map(([dx, dy]) => queue[c + dx]?.[r + dy]).filter(Boolean);
        if (neighbors.length < 2 || neighbors.some(n => n.ice)) continue;
        cn.maxIce = neighbors.length === 4 && placed % 2 ? 3 : 2;
        cn.ice = cn.maxIce;
        cn.iceSides = 0;
        cn.iceVisual = 1;
        placed++;
      }
    }
  }

  for (let c = 0; c < qCols; c++) {
    if (queue[c][0] && queue[c][0].mystery) queue[c][0].mystery = false;
  }
  // Each triple is column, row, and the required number of distinct neighbours.
  if (mosaicSeed) {
    for (const cell of FROST[lvl].split(' ')) {
      if (!cell) continue;
      const [c, r, depth] = [...cell].map(Number);
      const gun = queue[c][r];
      gun.ice = gun.maxIce = depth;
      gun.iceSides = 0;
      gun.iceVisual = 1;
    }
  }
  // Horizontal pairs must leave together, so reserve two pads before tapping.
  const extraPairs = {
    38: '40', 40: '40 36', 44: '55', 45: '10', 52: '10 06 56', 54: '10',
    55: '66', 64: '10', 67: '56', 72: '30', 75: '00', 77: '16',
    78: '46', 80: '60 52', 82: '66', 84: '34', 85: '00', 92: '16',
    95: '10', 96: '00', 97: '66', 100: '16',
  }[lvl];
  if (extraPairs) {
    for (const [i, cell] of extraPairs.split(' ').entries()) {
      const [c, r] = [...cell].map(Number);
      queue[c][r].linkId = queue[c + 1][r].linkId = 10 + i;
    }
  }
  // Move the magazines as a permutation. Ice, pairs and exits belong to the cells.
  const order = QUEUE_ORDER[lvl];
  if (order) {
    const cells = order.map((_, p) => queue[p % qCols][Math.floor(p / qCols)]);
    const payload = cells.map(g => g && ({
      id: g.id, color: g.color, ammo: g.ammo, maxAmmo: g.maxAmmo,
      wave: g.wave, priority: g.priority,
    }));
    order.forEach((source, p) => {
      if (cells[p]) Object.assign(cells[p], payload[source]);
    });
  }
  // Hide one useful preview per inner row. Do this after generation so the
  // normal random sequence, ice, pairs and tunnel contents stay intact.
  if (mosaicSeed) {
    const front = getExposedMap().byColor;
    for (let r = 1; r < qRows - 1; r++) {
      let best = null, bestScore = -1;
      for (let c = 0; c < qCols; c++) {
        const gun = queue[c][r];
        if (!gun || gun.mystery || gun.linkId || gun.ice || isTunnelExit(c, r)) continue;
        const supply = (front[gun.color] || []).reduce((sum, p) => sum + p.h, 0);
        const score = supply / gun.ammo;
        if (score > bestScore) { best = gun; bestScore = score; }
      }
      if (best) best.mystery = true;
    }
  }
  if (level > 100) {
    // Recolour every pillar and its matching ammo, including buried magazines.
    const palette = [...'KWDBbRTNSGgY'].map(k => IDX[k]);
    const rand = makeRng(level * 7919);
    const shuffled = palette.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const colors = new Map(palette.map((c, i) => [c, shuffled[i]]));
    for (const lane of columns) for (const pillar of lane) pillar.color = colors.get(pillar.color);
    for (const gun of allCannons) gun.color = colors.get(gun.color);
  }
  pumpTunnels(false);
  revealAccessibleMysteries(false);

  totalCannons = allCannons.length;
  clearedCannons = 0;
  stars = 0;
  maxSlots = BASE_SLOTS;
  slots = Array(MAX_SLOTS).fill(null);
  boosters = { slot: 1, smash: 2, fan: 2 };
  hammer = null;
  aircraft = null;
  selectingAir = false;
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
  zoomLerp = 0;
  draggingOrbit = false;
  orbitYaw = 0;
  targetOrbitYaw = 0;
  meshDirty = true;

  const bz = document.getElementById('btnZoom');
  if (bz) bz.classList.remove('active');

  updateHud(art.name);
  hideOverlay();
  hideHint();
}

function isCellBlocked(c, r) {
  return !!(queue[c]?.[r] || tunnels[c]?.[r]);
}

// Automatically drive out the next hidden cannon from any underground bunker whose exit cell just opened!
function pumpTunnels(withFx = true) {
  let moved = false;
  for (let c = 0; c < qCols; c++) {
    for (let r = 0; r < qRows; r++) {
      const tun = tunnels[c]?.[r];
      if (!tun || !tun.stack.length) continue;
      const tc = c + tun.dx, tr = r + tun.dy;
      if (tc < 0 || tc >= qCols || tr < 0 || tr >= qRows) continue;
      if (!queue[tc][tr] && !tunnels[tc][tr]) {
        const next = tun.stack.shift();
        next.mystery = false;
        next.rise = withFx ? 0.30 : 0;
        next.riseDur = 0.30;
        next.riseDir = tun.dirIdx; // drives out along bunker direction!
        queue[tc][tr] = next;
        moved = true;
        if (withFx) sfxSlide();
      }
    }
  }
  return moved;
}

// 4-directional accessibility map: a cannon is reachable if it is in row 0
// OR orthogonally adjacent to any empty-cell corridor connected to row 0 (tunnels act as solid bunkers)!
function computeAccessible() {
  const acc = Array.from({ length: qCols }, () => Array(qRows).fill(false));
  const vis = Array.from({ length: qCols }, () => Array(qRows).fill(false));
  const q = [];

  for (let c = 0; c < qCols; c++) {
    if (!tunnels[c]?.[0]) acc[c][0] = true;
    if (!isCellBlocked(c, 0)) {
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
      if (!tunnels[nx]?.[ny]) acc[nx][ny] = true;
      if (!isCellBlocked(nx, ny) && !vis[nx][ny]) {
        vis[nx][ny] = true;
        q.push([nx, ny]);
      }
    }
  }
  return acc;
}

// Shortest 4-directional exit path from (startC, startR) through empty cells (around bunkers!) to row 0
function findExitPath(startC, startR) {
  if (tunnels[startC]?.[startR]) return null;
  if (startR === 0) return [[startC, 0]];
  const prev = Array.from({ length: qCols }, () => Array(qRows).fill(null));
  const vis = Array.from({ length: qCols }, () => Array(qRows).fill(false));
  const q = [[startC, startR]];
  vis[startC][startR] = true;

  const dirs = [[0, -1], [-1, 0], [1, 0], [0, 1]];
  let head = 0;
  while (head < q.length) {
    const [cx, cy] = q[head++];
    for (const [dx, dy] of dirs) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || nx >= qCols || ny < 0 || ny >= qRows) continue;
      if (vis[nx][ny] || isCellBlocked(nx, ny)) continue;
      vis[nx][ny] = true;
      prev[nx][ny] = [cx, cy];
      if (ny === 0) {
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

function hasAnyLegalQueueMove() {
  const free = countFreeSlots();
  if (free <= 0) return false;
  const acc = computeAccessible();
  for (let c = 0; c < qCols; c++) {
    for (let r = 0; r < qRows; r++) {
      const cn = queue[c][r];
      if (!cn || cn.ice > 0 || (cn.rise || 0) > 0) continue;
      if (cn.linkId) {
        const partner = findLinkedPartner(c, r, cn.linkId);
        if (partner) {
          if (free >= 2 && partner.cannon.ice === 0 && (acc[c][r] || acc[partner.col][partner.row])) return true;
          continue;
        }
      }
      if (acc[c][r]) return true;
    }
  }
  return false;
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

// ============================================================
// INTERACTION: Launching exact tapped cannon (supports side & top corridors!)
// ============================================================
function tryLaunchFromQueue(col, row) {
  if (hammer) return false;
  if (status !== 'play') return false;
  if (col < 0 || col >= qCols || row < 0 || row >= qRows) return false;
  const tun = tunnels[col]?.[row];
  if (tun) {
    sfxError();
    if (tun.stack.length > 0) {
      showHint(`Подземный бункер (${tun.stack.length}): освободи клетку перед выездом!`);
    }
    return false;
  }
  const cn = queue[col][row];
  if (!cn) return false;
  if ((cn.rise || 0) > 0) return false;

  if (cn.ice > 0) {
    cn.shake = 0.24;
    sfxError();
    showHint(`Сними соседей по сторонам · ещё ${cn.ice}`);
    return false;
  }

  if (cn.linkId) {
    const partner = findLinkedPartner(col, row, cn.linkId);
    if (partner) {
      if (partner.cannon.ice > 0 || (partner.cannon.rise || 0) > 0) {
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

function crackNeighborIce(col, row) {
  let cracked = false;
  for (const [side, [dx, dy]] of ICE_SIDES.entries()) {
    const nx = col + dx, ny = row + dy;
    const nb = queue[nx]?.[ny];
    // A bunker may refill the same cell. Only its first opening counts.
    const bit = 1 << side;
    if (nb && nb.ice > 0 && !(nb.iceSides & bit)) {
      nb.iceSides |= bit;
      nb.ice--;
      cracked = true;
      if (layout.tileSize) {
        const p = cellCenter(nx, ny);
        spawnSparkles(p.x, p.y, '#7ce8ff', nb.ice === 0 ? 14 : 7);
      }
    }
  }
  if (cracked) { hideHint(); sfxIce(); }
}

function releaseQueueCell(col, row) {
  const reserve = (!tunnels[col]?.[row]) && buried[col]?.[row];
  const next = reserve && reserve.shift();
  queue[col][row] = next || null;
  if (next) { next.rise = 0.30; next.riseDur = 0.30; }
  crackNeighborIce(col, row);
  pumpTunnels(true);
}

function launchSingle(col, row, pathCells) {
  const cn = queue[col][row];
  const si = firstFreeSlot();
  if (!cn || si < 0) return;

  queue[col][row] = null;
  cn.mystery = false;
  cn.linkId = 0;

  // Build smooth screen-space corridor waypoints BEFORE pumping underground bunker into (col, row)
  const waypoints = (pathCells && pathCells.length ? pathCells : [[col, row]]).map(([pc, pr]) => cellCenter(pc, pr));
  const exitTop = waypoints[waypoints.length - 1];
  if (pathCells && pathCells.length > 1) {
    waypoints.push({ x: exitTop.x, y: layout.gridY - layout.tileSize * 0.28 });
  }
  const dur = Math.min(0.36, 0.20 + Math.max(0, waypoints.length - 1) * 0.032);

  // Now let any adjacent underground bunker drive its next hidden cannon into (col, row)!
  releaseQueueCell(col, row);

  // Stagger initial horizontal cursor when a second blaster of the same color enters slots
  let initSweepC = 0;
  const sameColorPeer = slots.find(s => s && s.cannon.color === cn.color);
  if (sameColorPeer) {
    initSweepC = ((Math.round(sameColorPeer.sweepC ?? 0) + Math.floor(W * 0.5)) % W + W) % W;
  }

  slots[si] = {
    cannon: cn,
    recoil: 0,
    muzzleFlash: 0,
    aimYaw: 0,
    targetAimYaw: 0,
    sweepC: initSweepC,
    shotParity: 0,
    cd: 0.02,
    orbSkip: 0,
    inFlight: 0,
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
    showHint('8-й слот уже открыт!');
    return;
  }
  maxSlots = MAX_SLOTS;
  boosters.slot = 0;
  deadlockTimer = 0;
  sfxBooster();
  const p = slotScreenCenter(MAX_SLOTS - 1);
  spawnSparkles(p.x, p.y, '#ffe052', 18);
  showHint('Открыт 8-й слот!');
}

// Each strike consumes only matching ammunition. Ground fire pauses until
// the last strike so planned targets cannot change underneath the hammer.
const SWING = 0.38, CONTACT = 0.25;
function useSmashBooster() {
  if (status !== 'play' || hammer || selectingAir || aircraft) return false;
  if (!boosters.smash) { sfxError(); showHint('Молотки закончились'); return false; }
  settleInFlight();
  if (!remainingVoxels) { triggerWin(); return false; }

  const { byColor, list } = getExposedMap();
  const loaded = slots.filter(s => s && s.cannon.ammo > 0);
  const owner = loaded.find(s => !byColor[s.cannon.color]) || loaded[0];
  const color = owner ? owner.cannon.color : list.reduce((best, p) =>
    byColor[p.color].length > byColor[best.color].length ? p : best).color;
  let left = owner ? owner.cannon.ammo : Math.round(W * H * 0.46);
  const targets = [];
  // Visit the nearest layer in every lane before looking deeper.
  for (let d = 0; d < D && left; d++) {
    for (let c = 0; c < W && left; c++) {
      const pillar = columns[c].at(-1 - d);
      if (pillar?.color !== color) continue;
      const amount = Math.min(left, pillar.h);
      targets.push({ c, pillar, amount });
      left -= amount;
    }
  }
  if (!targets.length) return false;
  boosters.smash--;
  draggingOrbit = false;
  hammer = { owner, color, targets, hits: 0, age: 0, destroyed: 0,
    swings: Math.min(3, targets.length), point: null };
  deadlockTimer = 0;
  sfxBooster();
  return true;
}

function hammerPoint({ c, pillar }) {
  const lane = columns[c];
  return { x: c + 0.5 - W / 2, y: pillar.h,
    z: D / 2 - lane.length + lane.indexOf(pillar) + 0.5 };
}

function stepHammer(dt) {
  const h = hammer;
  h.age += dt;
  if (h.hits < h.swings && h.age >= h.hits * SWING + CONTACT) {
    const n = Math.ceil(h.targets.length / (h.swings - h.hits));
    h.point = hammerPoint(h.targets[0]);
    let damage = 0;
    for (const target of h.targets.splice(0, n)) {
      const { c, pillar, amount } = target;
      const lane = columns[c], k = lane.indexOf(pillar);
      const point = hammerPoint(target);
      spawn3DDebris(point.x, point.y, point.z, h.color, 3);
      pillar.h -= amount;
      if (!pillar.h) lane.splice(k, 1);
      damage += amount;
    }
    h.hits++;
    h.destroyed += damage;
    remainingVoxels -= damage;
    meshDirty = true;
    const flash = boosterPoint(h.point.x, h.point.y, h.point.z);
    spawnSparkles(flash.x, flash.y, '#ffde54', 9);
    spawnSparkles(flash.x, flash.y, COL[h.color], 6);
    haptic(24);
    playTone(190, 0.13, 'triangle', 0.12, -145);
    if (h.owner) {
      h.owner.cannon.ammo -= damage;
      if (!h.owner.cannon.ammo) finishSlot(slots.indexOf(h.owner));
    } else {
      reconcileAmmo({ [h.color]: damage });
    }
    if (!remainingVoxels) { hammer = null; triggerWin(); return; }
  }
  if (h.age >= SWING * h.swings) {
    hammer = null;
    deadlockTimer = 0;
    showHint('Разбито ' + h.destroyed + ' куб.');
  }
}

// Keep the view fixed. When a hit lies beyond the crop, show its effect on
// the visible part of that same lane, leaving the actual target untouched.
function boosterPoint(x, y, z) {
  const p = project3D(x, y, z);
  const margin = Math.min(46, cw * 0.12);
  const top = Math.min(148, layout.gridY * 0.32);
  const near = project3D(x, H, D / 2 - 0.5);
  let t = 0;
  if (p.y < top && near.y > p.y) t = (top - p.y) / (near.y - p.y);
  if (p.x < margin && near.x > p.x) t = Math.max(t, (margin - p.x) / (near.x - p.x));
  if (p.x > cw - margin && near.x < p.x) t = Math.max(t, (p.x - cw + margin) / (p.x - near.x));
  t = Math.min(1, t);
  return {
    x: Math.max(margin, Math.min(cw - margin, p.x + t * (near.x - p.x))),
    y: Math.max(top, p.y + t * (near.y - p.y)),
  };
}

function drawHammer() {
  const h = hammer;
  if (!h) return;
  const elapsed = h.age % SWING;
  const hit = h.hits > Math.floor(h.age / SWING);
  const point = hit ? h.point : hammerPoint(h.targets[0]);
  const p = boosterPoint(point.x, point.y, point.z);
  const strike = hit ? (elapsed - CONTACT) / (SWING - CONTACT) : 0;
  const wind = Math.min(1, elapsed / CONTACT);
  const lift = hit ? Math.sin(strike * 1.57) * 0.45 : 1 - wind ** 3;
  const size = Math.max(25, Math.min(38, layout.tileSize * 0.83));
  const side = p.x > cw * 0.6 ? -1 : 1;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(size * side, size);
  ctx.fillStyle = 'rgba(31,14,65,0.28)';
  ctx.beginPath();
  ctx.ellipse(0,0,0.55,0.18,0,0,2*Math.PI);
  ctx.fill();
  if (hit) {
    ctx.save();
    ctx.globalAlpha = 1 - strike;
    ctx.lineWidth = 0.1;
    ctx.strokeStyle = '#fff4ac';
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.55 + strike, 0.2 + strike * 0.48, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fff6af';
    for (let i=0; i<10; i++) {
      ctx.rotate(Math.PI/5);
      ctx.fillRect(0.44+strike*0.76, -0.045, 0.38, 0.09);
    }
    ctx.restore();
  }
  // Interpolate between strike positions during the backswing.
  if (!hit && h.point) {
    const from = boosterPoint(h.point.x,h.point.y,h.point.z);
    const u = (1-wind)**3;
    ctx.translate((from.x-p.x)*u*side/size, (from.y-p.y)*u/size);
  }
  ctx.translate(0.52 * lift, -1.64 * lift);
  ctx.rotate(-0.32 + 1.02*lift);
  const part = (x,y,w,height,fill) => {
    drawRoundedRect(x,y,w,height,0.09);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#48203d';
    ctx.lineWidth = 0.046;
    ctx.stroke();
  };
  const gloss = (y, height, colors) => {
    const grad = ctx.createLinearGradient(0,y,0,y+height);
    colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color));
    return grad;
  };
  part(0,-0.71,1.65,0.36,gloss(-0.71,0.36,['#fee699','#db7621','#892e21']));
  for(let i=0;i<4;i++) part(0.96+i*0.16,-0.75,0.17,0.44,gloss(-0.75,0.44,['#bd9bff','#6849c5','#39265e']));
  const gold = gloss(-1.12,1.12,['#fff7bf','#ffd539','#ff8f0b','#ad4409']);
  part(-0.44,-0.99,0.88,0.9,gold);
  part(-0.56,-1.14,1.12,0.25,gloss(-1.14,0.25,['#fffde2','#ffa11b']));
  part(-0.56,-0.24,1.12,0.25,gloss(-0.24,0.25,['#fff687','#f58211']));
  ctx.translate(0,-0.56);
  ctx.rotate(Math.PI/4);
  part(-0.2,-0.2,0.4,0.4,getShades(h.color).base);
  ctx.fillStyle = '#ffffffb0';
  ctx.fillRect(-0.14,-0.14,0.21,0.07);
  ctx.restore();
}

function useFanBooster() {
  if (hammer) return;
  if (status !== 'play' || aircraft) return;
  if (boosters.fan <= 0) { sfxError(); return; }
  selectingAir = !selectingAir;
  draggingOrbit = false;
  hideHint();
}

// A grid pick bypasses path and ice checks. A pad pick carries the same
// owner object so shots already travelling still settle normally.
function liftGun(c, r) {
  if (status !== 'play' || !selectingAir || aircraft || !boosters.fan) return false;
  const pad = r === -1;
  const gun = pad ? slots[c]?.cannon : queue[c]?.[r];
  if (!gun || gun.ammo <= 0) return false;
  const origin = pad ? slotScreenCenter(c) : cellCenter(c, r);
  const owner = pad ? slots[c] : { cannon: gun, inFlight: 0 };
  if (pad) slots[c] = null;
  else {
    const partner = gun.linkId && findLinkedPartner(c, r, gun.linkId);
    if (partner) partner.cannon.linkId = 0;
    gun.linkId = gun.ice = gun.rise = 0;
    gun.mystery = false;
    releaseQueueCell(c, r);
    revealAccessibleMysteries(true);
  }
  aircraft = { owner, origin, age: 0, cd: 0, cursor: 0 };
  selectingAir = false;
  boosters.fan--;
  deadlockTimer = 0;
  sfxBooster();
  return true;
}

function airPosition(a) {
  const t = Math.min(1, a.age / 0.55);
  const ease = 1 - (1 - t) ** 3;
  const x = cw / 2 + Math.sin(a.age * 1.6) * Math.min(72, cw * 0.15);
  const y = Math.max(106, layout.gridY * 0.22) + 4 * Math.cos(a.age * 3);
  return { x: a.origin.x + (x - a.origin.x) * ease, y: a.origin.y + (y - a.origin.y) * ease };
}

function stepAircraft(dt) {
  const a = aircraft;
  if (!a) return;
  const owner = a.owner, gun = owner.cannon;
  a.age += dt;
  if (!gun.ammo && !owner.inFlight) {
    const p = airPosition(a);
    aircraft = null;
    awardGun(p, gun);
    return;
  }
  if (a.age < 0.55 || !gun.ammo) return;
  a.cd -= dt;
  while (a.cd <= 0 && gun.ammo) {
    // Search from the front, across a row at a time, including covered colours.
    let target;
    for (let d = 0; d < D && !target; d++) {
      for (let j = 0; j < W; j++) {
        const c = (a.cursor + j) % W;
        const pillar = columns[c].at(-1 - d);
        if (pillar && pillar.color === gun.color && pillar.h > (pillar.reserved || 0)) {
          target = { col: c, pillar, tx: c - W / 2 + 0.5, ty: pillar.h, tz: D / 2 - d - 0.5 };
          break;
        }
      }
    }
    if (!target) { a.cd = 0; break; }
    a.cursor = (target.col + 1) % W;
    target.pillar.reserved = (target.pillar.reserved || 0) + 1;
    gun.ammo--;
    owner.inFlight++;
    bullets.push({ ...target, air: true, owner, color: gun.color, from: airPosition(a),
      t: Math.min(0.8, -a.cd / 0.19), dur: 0.19 });
    a.cd += 0.032;
  }
}

function drawRotor(x, y, size, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.lineCap = 'round';
  ctx.lineWidth = 0.16;
  ctx.strokeStyle = '#233358';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 0.43); ctx.stroke();
  ctx.scale(1, 0.24);
  ctx.rotate(angle);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = i % 2 ? '#3fbbff' : '#213f87';
    ctx.fillRect(0, -0.13, 1, 0.26);
    ctx.fillStyle = '#ffcd42'; ctx.fillRect(0.8, -0.13, 0.2, 0.26);
  }
  ctx.restore();
}

function drawAir() {
  if (selectingAir) {
    const {boostX, boostY, boostSize, boostGap} = layout;
    ctx.save();
    ctx.strokeStyle = '#ffdb45'; ctx.lineWidth = 3;
    drawRoundedRect(boostX + 2 * (boostGap + boostSize), boostY, boostSize, boostSize, 12);
    ctx.stroke();
    const size = Math.min(16, cw / 20);
    const top = Math.max(72, layout.gridY * 0.22);
    ctx.fillStyle = 'rgba(28,19,68,0.9)';
    drawRoundedRect(cw / 2 - size * 6.5, top, size * 13, size * 3.4, 14);
    ctx.fill();
    drawOutlinedText('Выбери пулемёт', cw / 2, top + size * 1.15, size, '#fff', '#282050', 3);
    drawOutlinedText('Ещё раз — отмена', cw / 2, top + size * 2.45, size * 0.78, '#ffed94', '#282050', 3);
    ctx.restore();
  }
  if (!aircraft) return;
  const a = aircraft, gun = a.owner.cannon;
  const p = airPosition(a), s = getShades(gun.color);
  const size = Math.min(52, Math.max(34, layout.tileSize));
  const firing = a.age >= 0.55 && gun.ammo > 0;
  for (const b of bullets) if (b.air) {
    const to = boosterPoint(b.tx,b.ty,b.tz);
    const x = b.from.x + (to.x - b.from.x) * b.t;
    const y = b.from.y + size * 0.36 + (to.y - b.from.y - size * 0.36) * b.t;
    ctx.fillStyle = s.dark;
    ctx.beginPath(); ctx.arc(x,y,3.7,0,2*Math.PI); ctx.fill();
    ctx.fillStyle = s.base;
    ctx.beginPath(); ctx.arc(x,y,3,0,2*Math.PI); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x-1,y-1,1.1,0,2*Math.PI); ctx.fill();
  }
  ctx.save();
  ctx.translate(p.x,p.y);
  ctx.scale(size/44,size/44);
  ctx.rotate(0.09 * Math.cos(a.age*1.6));
  ctx.fillStyle = 'rgba(18,9,44,0.26)';
  ctx.beginPath(); ctx.ellipse(1,21,18,4,0,0,Math.PI*2); ctx.fill();
  const piece = (x,y,w,h,r,fill) => {
    drawRoundedRect(x,y,w,h,r);
    ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = 1.4; ctx.strokeStyle = '#211b4c'; ctx.stroke();
  };
  for (const x of [-7,1]) {
    const kick = firing && (gun.ammo % 2 === 0) === (x<0);
    piece(x,6,6,kick?10:13,2,'#525983');
    piece(x-1,kick?13:16,8,4,1.5,'#9da5c7');
    if (kick) {
      ctx.fillStyle = '#fff39a';
      ctx.beginPath();ctx.moveTo(x-1,17);ctx.lineTo(x+7,17);ctx.lineTo(x+3,24);ctx.fill();
    }
  }
  piece(-22,-8,44,14,6,s.left);
  const body = ctx.createRadialGradient(-6,-11,2,0,-5,23);
  body.addColorStop(0,s.rim);body.addColorStop(0.54,s.base);body.addColorStop(1,s.leftBot);
  piece(-16,-16,32,29,10,body);
  piece(-12,-10,24,17,7,'#242247');
  drawOutlinedText(String(gun.ammo),0,-2,10,'#fff','#120d38',1.5);
  ctx.fillStyle='#ffffffaa';
  ctx.beginPath();ctx.ellipse(-5,-13,6,1.5,-0.08,0,2*Math.PI);ctx.fill();
  ctx.fillStyle='rgba(221,249,255,0.42)';
  ctx.beginPath();ctx.ellipse(0,-22,35,5,0,0,2*Math.PI);ctx.fill();
  drawRotor(0,-22,33,a.age*23);
  ctx.restore();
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
    // Reserve cannons also own ammunition. Use late buried magazines first
    // so a booster cannot leave phantom voxels or invisible surplus ammo.
    for (let r = qRows - 1; r >= 0 && left > 0; r--) {
      for (let c = 0; c < qCols && left > 0; c++) {
        const rs = buried[c]?.[r] || [];
        for (let k = rs.length - 1; k >= 0 && left > 0; k--) {
          const cn = rs[k];
          if (cn.color !== color) continue;
          const take = Math.min(left, cn.ammo);
          cn.ammo -= take; left -= take;
          if (cn.ammo <= 0) { rs.splice(k, 1); clearedCannons++; stars += 2; }
        }
      }
    }
    for (let r = qRows - 1; r >= 0 && left > 0; r--) {
      for (let c = 0; c < qCols && left > 0; c++) {
        let cn = queue[c][r];
        while (cn && cn.color === color && cn.ammo > 0 && left > 0) {
          const take = Math.min(left, cn.ammo);
          cn.ammo -= take; left -= take;
          if (cn.ammo > 0) break;
          releaseQueueCell(c, r); clearedCannons++; stars += 2;
          revealAccessibleMysteries(true);
          cn = queue[c][r];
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
  if (debris3D.length > 160) return;
  for (let i = 0; i < count; i++) {
    debris3D.push({
      x: wx + (Math.random() - 0.5) * 0.85,
      y: Math.max(0.32, Math.min(1.30, wy + (Math.random() - 0.5) * 0.45)),
      z: wz + 0.35,
      vx: (Math.random() - 0.5) * 14.0,
      vy: 1.6 + Math.random() * 3.8,
      vz: 4.5 + Math.random() * 9.5,
      rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
      vrx: (Math.random() - 0.5) * 14, vry: (Math.random() - 0.5) * 14, vrz: (Math.random() - 0.5) * 14,
      size: 0.52 + Math.random() * 0.38,
      color,
      life: 0.34 + Math.random() * 0.22,
      maxLife: 0.58,
    });
  }
}

function finishSlot(i) {
  const s = slots[i];
  if (!s) return;
  const p = slotScreenCenter(i);
  slots[i] = null;
  awardGun(p, s.cannon);
}

function awardGun(p, gun) {
  spawnSparkles(p.x, p.y - 6, COL[gun.color], 16);
  // Launch 2 golden stars zipping up to the top-left star pill!
  for (let k = 0; k < 2; k++) {
    flyingStars.push({
      sx: p.x + (k - 0.5) * 14,
      sy: p.y - 10,
      t: -k * 0.14,
      dur: 0.52,
    });
  }
  clearedCannons++;
  stars += 2; // Exact original formula: 2 stars per cleared cannon (28/64 -> 56, 33/64 -> 66!)
  sfxDone();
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

function offerSlot() {
  useExtraSlot();
}

function triggerLose() {
  if (status !== 'play') return;
  status = 'lose';
  sfxLose();
  const full = countFreeSlots() === 0;
  const pct = Math.floor(100 * (totalVoxels - remainingVoxels) / totalVoxels);
  const choices = [];
  if (full && maxSlots < MAX_SLOTS) {
    choices.push({ label: '+1 слот (продолжить)', cls: 'alt', onClick: () => {
      status = 'play';
      hideOverlay();
      useExtraSlot();
    } });
  }
  if (boosters.smash > 0) {
    choices.push({ label: 'Применить молоток', cls: 'alt', onClick: () => {
      status = 'play';
      hideOverlay();
      deadlockTimer = 0;
      useSmashBooster();
    } });
  }
  choices.push({ label: 'Заново', onClick: () => buildLevel(level) });
  showOverlay(full ? 'Слоты заполнены!' : 'Нет доступных ходов',
    `На передней стене нет подходящих цветов.\nРазрушено ${pct}%`, choices, '😅');
  const meter = document.getElementById('ovProgress');
  meter.value = pct;
  meter.classList.remove('hidden');
}

const gameVersion = document.currentScript ? new URL(document.currentScript.src).searchParams.get('v') : null;

function openMenu() {
  if (status !== 'play') return;
  status = 'menu';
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
    [{ label: 'Продолжить', cls: 'gray', onClick: () => { status = 'play'; hideOverlay(); } }],
    '🎨',
    true,
    true
  );
  if (gameVersion) document.getElementById('ovText').textContent += `\nВерсия v${gameVersion}`;
}

// ============================================================
// SIMULATION STEP
// ============================================================
function resolveImpact(b, visual = true) {
  const s = b.owner;
  if (!s || !b.pillar) return;
  const front = columns[b.col]?.at(-1);
  if (b.air && front !== b.pillar) {
    const lane = columns[b.col], k = lane.indexOf(b.pillar);
    if (k < 0) throw new Error('Missing reserved air target');
    b.pillar.reserved--;
    b.pillar.h--;
    remainingVoxels--;
    if (!b.pillar.h) lane.splice(k, 1);
    meshDirty = true;
    if (visual) {
      spawn3DDebris(b.tx, b.ty, b.tz, b.color, 1);
      const impact = boosterPoint(b.tx,b.ty,b.tz);
      spawnSparkles(impact.x, impact.y, COL[b.color], 2);
    }
  } else if (front === b.pillar && front.color === b.color && front.h > 0 && front.reserved > 0) {
    front.reserved--;
    const hit = chipColumn(b.col, false);
    if (hit && hit.slid) sfxSlide();
    if (visual && b.fxBurst !== false) {
      const pt = project3D(b.tx, b.ty, b.tz);
      spawnSparkles(pt.x, pt.y, COL[b.color], 2);
      spawn3DDebris(b.tx, b.ty, b.tz, b.color, 1);
    }
  } else {
    // Defensive refund if a board change invalidated a reservation.
    if (b.pillar.reserved > 0) b.pillar.reserved--;
    s.cannon.ammo++;
  }
  s.inFlight = Math.max(0, (s.inFlight || 0) - 1);
}

function settleInFlight() {
  // Boosters affect the current board; settle earlier shots, in launch order,
  // before subtracting their own ammunition or changing the exposed pillars.
  for (const b of bullets) resolveImpact(b, false);
  bullets.length = 0;
}

function step(dt) {
  if (status === 'menu' || status === 'offer' || status === 'lose' || status === 'retry') return;
  timeSec += dt;
  const zoomTarget = zoomedOut ? 1 : 0;
  zoomLerp += (zoomTarget - zoomLerp) * Math.min(1, dt * 8.0);
  if (Math.abs(zoomTarget - zoomLerp) < 0.0001) zoomLerp = zoomTarget;
  if (!draggingOrbit && !zoomedOut) targetOrbitYaw *= Math.pow(0.05, dt);
  orbitYaw += (targetOrbitYaw - orbitYaw) * Math.min(1, dt * 10.0);

  // Decay blocked-cannon wiggle feedback
  for (let c = 0; c < qCols; c++) {
    for (let r = 0; r < qRows; r++) {
      const cn = queue[c][r];
      if (cn && cn.iceVisual > 0) {
        cn.iceVisual = Math.max(cn.ice / cn.maxIce, cn.iceVisual - dt * 2.4);
      }
      if (cn && cn.shake > 0) cn.shake = Math.max(0, cn.shake - dt);
      if (cn && cn.rise > 0) cn.rise = Math.max(0, cn.rise - dt);
    }
  }

  // Smoothly slide forward any columns whose front pillar was just cleared,
  // and drop upper micro-cubes vertically by gravity as the bottom horizontal plane is shot out!
  let anyVoxelAnim = false;
  const slideDecay = Math.exp(-12.0 * dt);
  for (let c = 0; c < W; c++) {
    if (colSlide[c] < -0.002) {
      colSlide[c] *= slideDecay;
      if (colSlide[c] > -0.005) colSlide[c] = 0;
      anyVoxelAnim = true;
    }
    if (colDrop[c] > 0.002) {
      colDrop[c] = Math.max(0, colDrop[c] - dt * 11.5);
      anyVoxelAnim = true;
    }
  }
  if (anyVoxelAnim) meshDirty = true;

  if (status === 'play' && hammer) stepHammer(dt);
  if (status === 'play') stepAircraft(dt);
  let activeOccupied = 0;
  let anyCanFire = false;
  const anyInFlight = bullets.length > 0;
  const cm = cannonMetrics();

  if (status === 'play' && !hammer) {
    for (let i = 0; i < maxSlots; i++) {
      const s = slots[i];
      if (!s) continue;
      activeOccupied++;
      s.bob += dt * 4.8;
      if (s.recoil > 0) s.recoil = Math.max(0, s.recoil - dt * 10.0);
      if (s.muzzleFlash > 0) s.muzzleFlash = Math.max(0, s.muzzleFlash - dt * 14.0);
      if (s.landBounce > 0) s.landBounce = Math.max(0, s.landBounce - dt * 5.5);

      if (s.arriving > 0) {
        s.arriving = Math.max(0, s.arriving - dt);
        if (s.arriving === 0) {
          s.landBounce = 1;
          const initCol = findHorizontalTarget(s, false);
          if (initCol >= 0) {
            const sw = slotWorldPos(i);
            s.aimYaw = s.targetAimYaw = Math.atan2(sw.x - (initCol - W * 0.5 + 0.5), sw.z - D * 0.5);
          }
        }
        anyCanFire = true;
        continue;
      }

      if (s.cannon.ammo <= 0) {
        if (!s.inFlight) finishSlot(i);
        else anyCanFire = true;
        continue;
      }

      const tgtCol = findHorizontalTarget(s);
      s.stuck = tgtCol < 0;
      const slotW = slotWorldPos(i);
      if (tgtCol >= 0) {
        const tgtWx = tgtCol - W * 0.5 + 0.5;
        const tgtWz = D * 0.5;
        // Smoothly pan 3D machine-gun barrel strictly in the horizontal plane across the skyscraper base!
        s.targetAimYaw = Math.atan2(slotW.x - tgtWx, slotW.z - tgtWz);
      } else {
        s.targetAimYaw = 0;
      }
      s.aimYaw = (s.aimYaw || 0) + ((s.targetAimYaw || 0) - (s.aimYaw || 0)) * Math.min(1, dt * 28);

      if (tgtCol >= 0) {
        anyCanFire = true;
        s.cd -= dt;
        // Reference footage: ~15.6 shots/sec per blaster, sweeping horizontally 1 cube per column per pass!
        const fireInterval = 0.064;
        const bulletDur = 0.22;
        const fireY = Math.min(0.84, cm.muzzleY);
        let safety = 0;
        while (s.cd <= 0 && s.cannon.ammo > 0 && safety++ < 5) {
          const tc = findHorizontalTarget(s, true);
          if (tc < 0) { s.cd = 0; break; }
          const front = columns[tc].at(-1);
          if (!front || front.h <= (front.reserved || 0)) break;
          const subElapsed = -s.cd;
          s.cd += fireInterval;
          s.recoil = 0.92;
          s.muzzleFlash = 1.0;
          front.reserved = (front.reserved || 0) + 1;
          s.cannon.ammo--;
          s.inFlight = (s.inFlight || 0) + 1;
          const tx = tc - W * 0.5 + 0.5, tz = D * 0.5 + (colSlide[tc] || 0);
          const yaw = Math.atan2(slotW.x - tx, slotW.z - tz);
          s.targetAimYaw = yaw;
          s.shotParity = (s.shotParity || 0) ^ 1;
          const sideOff = (s.shotParity ? 1 : -1) * cm.baseS * 0.16;
          const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
          bullets.push({
            fx: slotW.x - sinY * cm.muzzleDist + cosY * sideOff,
            fy: fireY, fz: slotW.z - cosY * cm.muzzleDist - sinY * sideOff,
            tx, ty: fireY, tz, yaw,
            col: tc, pillar: front, owner: s,
            fxBurst: s.shotParity === 0, color: s.cannon.color,
            t: Math.min(0.8, Math.max(0, subElapsed / bulletDur)), dur: bulletDur,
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

    const emerging = !anyCanFire && !anyInFlight && queue.some(col => col.some(cn => cn && cn.rise > 0));
    if (!selectingAir && !aircraft && !emerging && !anyCanFire && !anyInFlight && remainingVoxels > 0 && (activeOccupied >= maxSlots || !hasAnyLegalQueueMove())) {
      deadlockTimer += dt;
      if (deadlockTimer > 1.1) triggerLose();
    } else {
      deadlockTimer = 0;
    }
  }

  // Bullets (horizontal-plane impacts right along the base of the skyscraper!)
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.t += dt / b.dur;
    if (b.t >= 1) {
      const now = timeSec;
      if (now - lastHitTime < 0.24) hitCombo++; else hitCombo = 0;
      lastHitTime = now;
      sfxHit(hitCombo);
      resolveImpact(b, true);
      bullets.splice(i, 1);
    }
  }

  // 3D tumbling micro-cube debris physics (with crisp ground-floor bounce!)
  for (let i = debris3D.length - 1; i >= 0; i--) {
    const d = debris3D[i];
    d.life -= dt;
    if (d.life <= 0) { debris3D.splice(i, 1); continue; }
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.z += d.vz * dt;
    d.vy -= 46 * dt;
    if (d.y < d.size * 0.5) {
      d.y = d.size * 0.5;
      d.vy = Math.abs(d.vy) * 0.42;
    }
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
    const pct = totalVoxels ? (1 - remainingVoxels / totalVoxels) * 100 : 0;
    elP.parentElement?.classList.toggle("hidden", !clearedCannons);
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
  const { xStart, xEnd, zPos } = slotWorldSpan();
  const t = MAX_SLOTS > 1 ? i / (MAX_SLOTS - 1) : 0.5;
  return {
    x: xStart + (xEnd - xStart) * t,
    y: 0,
    z: zPos,
  };
}

function slotScreenCenter(i) {
  const wp = slotWorldPos(i);
  return project3D(wp.x, wp.y, wp.z);
}

function computeLayout() {
  const padX = Math.max(6, Math.min(14, cw * 0.018));
  const maxGridW = Math.min(cw - padX * 2, 476);
  const gridMaxH = ch * 0.36;
  const gap = 2; // razor-sharp dark ceramic grid lines like the original!
  const tileSize = Math.floor(Math.min(
    (maxGridW - (qCols - 1) * gap) / qCols,
    (gridMaxH - (qRows - 1) * gap) / qRows,
    58
  ));
  const gridW = qCols * tileSize + (qCols - 1) * gap;
  const gridH = qRows * tileSize + (qRows - 1) * gap;
  const gridX = Math.round((cw - gridW) / 2);
  const gridY = Math.round(ch - gridH - Math.max(10, ch * 0.015));

  // Right-aligned 3 glossy booster cards tucked in the diagonal pocket!
  const boostSize = Math.round(Math.min(48, Math.max(38, tileSize * 0.94)));
  const boostGap = 8;
  const boostTotalW = boostSize * 3 + boostGap * 2;
  const boostX = Math.round(gridX + gridW - boostTotalW - 2);
  const boostY = Math.round(gridY - boostSize - 9);

  // True 3D Perspective Camera with exact projected bounding-box solver (accounting for LARGE foreground machine guns!)
  const aspect = cw / Math.max(1, ch);
  const portrait = aspect < 0.65 ? 1 - zoomLerp : 0;
  const fovY = (30 - 16 * portrait) * Math.PI / 180;
  const tanHalfY = Math.tan(fovY * 0.5);
  const tanHalfX = tanHalfY * aspect;
  const proj = mat4Perspective(fovY, aspect, 1.0, 1600.0);

  // Elevated 3/4 camera framing panoramic front firing line & tall micro-voxel skyscraper
  const yaw = 0.60 + 0.055 * portrait + orbitYaw;
  const pitch = 0.61;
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

  // Measure front active zone of skyscraper (front ~30 rows) when zoomed in so the 32-col front wall
  // stretches edge-to-edge across the mobile screen while deeper rows extend off top-left just like the video!
  const hw = W * 0.5, hd = D * 0.5;
  const visDepth = W * 0.92 + (D - W * 0.92) * zoomLerp;
  const zBackBound = Math.max(-hd, hd - visDepth);
  const cm = cannonMetrics();
  const measureBounds = (m) => {
    let sMinX = Infinity, sMaxX = -Infinity, sMinY = Infinity, sMaxY = -Infinity;
    for (const sx of [-hw, hw]) {
      for (const sy of [0, H]) {
        for (const sz of [zBackBound, hd]) {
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
      for (const ox of [-cm.padHW, cm.padHW]) {
        for (const oz of [-cm.padHD, cm.padHD]) {
          const p = project3D(wp.x + ox, 0, wp.z + oz, m);
          if (p.x < slMinX) slMinX = p.x;
          if (p.x > slMaxX) slMaxX = p.x;
          if (p.y < slMinY) slMinY = p.y;
          if (p.y > slMaxY) slMaxY = p.y;
        }
      }
      const pTop = project3D(wp.x, cm.baseS * 2.15, wp.z, m);
      if (pTop.y < slMinY) slMinY = pTop.y;
    }
    // Front firing wall left/right corners (x = -hw..+hw at z = +hd)
    const fl = project3D(-hw, 0, hd, m);
    const fr = project3D(hw, H * 0.5, hd, m);
    return {
      sMinX, sMaxX, sMinY, sMaxY,
      slMinX, slMaxX, slMinY, slMaxY,
      flX: fl.x, frX: fr.x,
      allMinX: Math.min(sMinX, slMinX),
      allMaxX: Math.max(sMaxX, slMaxX),
      allMinY: Math.min(sMinY, slMinY),
      allMaxY: Math.max(sMaxY, slMaxY),
    };
  };

  // Step 1: Scale-invariant probe
  let tx = 0, ty = H * 0.45, tz = hd - W * 0.28 * (1 - zoomLerp);
  const d0 = Math.max(180, W * 6.5);
  const probe = measureBounds(makeMvp(d0, tx, ty, tz).m);
  const frontSpanPx = Math.max(10, probe.frX - probe.flX);
  const probeW = Math.max(10, probe.allMaxX - probe.allMinX);
  const probeH = Math.max(10, probe.allMaxY - probe.allMinY);

  const topMargin = (aspect < 0.65 ? -36 : 10) + zoomLerp * 56;
  const botLimit = gridY - 12;
  const availH = Math.max(180, botLimit - topMargin);

  let dist;
  if (aspect < 0.65 && zoomLerp < 0.5) {
    // Exact mobile portrait scale from video: front 32-column wall spans ~94% of screen width (x ≈ 3%..97%)!
    const wantFrontSpan = cw * (0.94 - zoomLerp * 0.26);
    dist = d0 * (frontSpanPx / wantFrontSpan);
  } else {
    const targetW = cw * (0.92 - zoomLerp * 0.20);
    const targetH = availH * (0.96 - zoomLerp * 0.16);
    dist = d0 * Math.max(probeW / targetW, probeH / targetH);
  }

  // Step 2: Anchor front firing wall & all 8 diagonal pads right above boosters and queue grid!
  let res = makeMvp(dist, tx, ty, tz);
  for (let iter = 0; iter < 8; iter++) {
    const b = measureBounds(res.m);
    const worldPerPxX = (2 * dist * tanHalfX) / cw;
    const worldPerPxY = (2 * dist * tanHalfY) / ch;

    const curMidX = portrait > 0.5 ? (b.flX + b.frX) * 0.5 : (b.allMinX + b.allMaxX) * 0.5;
    let errX = curMidX - cw * 0.50;
    if (b.slMaxX > cw - 10) errX = (b.slMaxX - (cw - 10)) * 1.12;
    else if (b.slMinX < 10) errX = -(10 - b.slMinX) * 1.12;

    tx += errX * worldPerPxX * Math.cos(yaw) * 0.85;
    tz += errX * worldPerPxX * Math.sin(yaw) * 0.85;

    let worstOverY = 0;
    let bestGapY = Infinity;
    for (let i = 0; i < MAX_SLOTS; i++) {
      const wp = slotWorldPos(i);
      const sp = project3D(wp.x, 0, wp.z + cm.padHD, res.m);
      const spC = project3D(wp.x, 0, wp.z, res.m);
      const overBoost = spC.x + 22 > boostX && spC.x - 22 < boostX + boostTotalW;
      const ceiling = overBoost ? (boostY - 12) : (gridY - 16);
      if (sp.y > ceiling) worstOverY = Math.max(worstOverY, sp.y - ceiling);
      bestGapY = Math.min(bestGapY, ceiling - sp.y);
    }

    if (worstOverY > 1.0) {
      ty -= worstOverY * worldPerPxY * 0.95;
    } else if (portrait > 0.5 && bestGapY > 6) {
      // Pull skyscraper + 8 slots snugly down toward the lower action zone like in the original video!
      ty += Math.min(bestGapY - 4, 40) * worldPerPxY * 0.75;
    } else if (portrait <= 0.5) {
      const curMidY = (b.allMinY + b.allMaxY) * 0.5;
      const wantMidY = topMargin + availH * 0.50;
      ty -= (curMidY - wantMidY) * worldPerPxY * 0.72;
    }

    if (b.slMaxX - b.slMinX > cw - 16) dist *= 1.035;

    res = makeMvp(dist, tx, ty, tz);
  }

  mvpMatrix = res.m;
  camEye = res.eye;

  // Measure projected slot spacing for enlarged cannon sizing
  const s0 = slotScreenCenter(0);
  const s1 = slotScreenCenter(1);
  const slotStepPx = Math.hypot(s1.x - s0.x, s1.y - s0.y);

  layout = {
    gridX, gridY, gridW, gridH, tileSize, gap,
    boostX, boostY, boostSize, boostGap, boostTotalW,
    slotUnit: Math.min(62, Math.max(30, slotStepPx * 1.04)),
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
    // Larger, bolder 3D machine-gun character filling ~85% of the white ceramic tile!
    ctx.fillStyle = 'rgba(30, 22, 74, 0.17)';
    drawRoundedRect(-18.2, -9.5, 36.4, 28.5, 8.2);
    ctx.fill();

    // Beefy twin-ribbed machine-gun barrel assembly at top center
    ctx.fillStyle = s.dark;
    drawRoundedRect(-9.2, -19.2, 3.2, 7.5, 1.5);
    ctx.fill();
    drawRoundedRect(6.0, -19.2, 3.2, 7.5, 1.5);
    ctx.fill();

    const sg = ctx.createLinearGradient(-7.5, -20.5, 7.5, -12);
    sg.addColorStop(0, s.hi);
    sg.addColorStop(0.58, s.base);
    sg.addColorStop(1, s.left);
    ctx.fillStyle = sg;
    drawRoundedRect(-7.6, -20.4, 15.2, 10.0, 4.4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.48)';
    drawRoundedRect(-4.8, -19.1, 9.6, 2.6, 1.3);
    ctx.fill();

    // Chunky rounded ear crests
    ctx.fillStyle = s.top;
    ctx.beginPath();
    ctx.ellipse(-12.4, -14.8, 3.5, 4.4, -0.22, 0, Math.PI * 2);
    ctx.ellipse(12.4, -14.8, 3.5, 4.4, 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Thick 3D front vertical bevel skirt
    const skirtG = ctx.createLinearGradient(0, 4, 0, 18.5);
    skirtG.addColorStop(0, s.right);
    skirtG.addColorStop(1, s.leftBot);
    ctx.fillStyle = skirtG;
    drawRoundedRect(-18.2, -7.2, 36.4, 25.4, 8.2);
    ctx.fill();

    // Glossy domed top face
    const faceG = ctx.createLinearGradient(0, -15, 0, 12);
    faceG.addColorStop(0, s.topHi);
    faceG.addColorStop(0.45, s.base);
    faceG.addColorStop(1, s.right);
    ctx.fillStyle = faceG;
    drawRoundedRect(-18.2, -15.0, 36.4, 27.2, 8.2);
    ctx.fill();

    // Top glossy cushion highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    drawRoundedRect(-14.2, -12.4, 28.4, 7.6, 3.8);
    ctx.fill();

    ctx.strokeStyle = 'rgba(28, 20, 68, 0.20)';
    ctx.lineWidth = 1.25;
    drawRoundedRect(-18.2, -15.0, 36.4, 33.2, 8.2);
    ctx.stroke();

    if (opts.readyGlow) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(opts.readyGlow * 0.22).toFixed(2)})`;
      drawRoundedRect(-16.2, -13.5, 32.4, 11, 5);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ============================================================
// 3D PERSPECTIVE FLOOR SLOTS & LARGE ACTIVE MACHINE GUNS
// ============================================================
function drawFiringSlots() {
  const cm = cannonMetrics();
  const hw = cm.padHW;
  const hd = cm.padHD;

  // 1. Perspective-projected 3D glass floor pads
  for (let i = 0; i < MAX_SLOTS; i++) {
    const wp = slotWorldPos(i);
    const isLockedExtra = i >= maxSlots;
    // The overlay is above WebGL. Keep occupied pads from masking the gun.
    const occupied = gl && slots[i] && !slots[i].arriving;

    ctx.save();
    traceProjectedPad(wp.x, wp.z, hw, hd, 0.32, 3);
    ctx.fillStyle = 'rgba(12, 7, 38, 0.36)';
    if (!occupied) ctx.fill();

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
      if (!occupied) ctx.fill();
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
      // Show bold ammo counter while driving along white corridor too (exact match to video 13:02 & 16:36!)
      if (p < 0.45 && s.cannon.ammo > 0) {
        drawOutlinedText(String(s.cannon.ammo), drawX, drawY + layout.slotUnit * 0.28, 14, '#ffffff', '#1e1345', 4.5);
      }
    } else if (!gl) {
      // Fallback 2D cannon only if WebGL is unavailable
      drawCannonMascot(to.x, to.y - layout.slotUnit * 0.25 + Math.sin(s.bob) * 1.2, layout.slotUnit * 1.12, s.cannon.color, s.cannon.ammo, {
        facingSlab: true,
        recoil: s.recoil,
        muzzleFlash: s.muzzleFlash,
        landBounce: s.landBounce,
      });
    } else {
      // Crisp horizontal-plane muzzle flash + bold high-capacity ammo counter over the large 3D WebGL machine gun!
      if (s.muzzleFlash > 0.1) {
        const yaw = s.aimYaw || 0;
        const mf = project3D(wp.x - Math.sin(yaw) * cm.muzzleDist, cm.muzzleY, wp.z - Math.cos(yaw) * cm.muzzleDist);
        ctx.save();
        ctx.globalAlpha = s.muzzleFlash * 0.9;
        ctx.fillStyle = '#fff9d6';
        ctx.beginPath();
        ctx.arc(mf.x, mf.y, 4 * s.muzzleFlash, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(mf.x, mf.y, 2 * s.muzzleFlash, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (s.cannon.ammo > 0) {
        const numPt = project3D(wp.x, cm.badgeY, wp.z + cm.badgeZ);
        const txt = String(s.cannon.ammo);
        const ratio = txt.length >= 4 ? 0.285 : txt.length === 3 ? 0.325 : 0.36;
        const fs = Math.round(Math.max(11.5, Math.min(17.5, layout.slotUnit * ratio)));
        drawOutlinedText(txt, numPt.x, numPt.y, fs, '#ffffff', '#1e1345', 4.8);
      }

      if (s.stuck) {
        const topPt = project3D(wp.x + cm.baseS * 0.65, cm.baseS * 2.15, wp.z);
        const pulse = 0.72 + Math.sin(timeSec * 6 + i) * 0.28;
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = '#ffd93b';
        ctx.strokeStyle = '#291e5e';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.arc(topPt.x, topPt.y, 4.6, 0, Math.PI * 2);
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
    const disabled = !!hammer || b.locked || b.count <= 0 || (aircraft && i > 0) || (selectingAir && i !== 2);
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
      drawRotor(0, -r * 0.54, r * 1.15, selectingAir ? timeSec * 16 : 0.25);
      ctx.fillStyle = '#143980';
      drawRoundedRect(-r * 0.84, -r * 0.2, r * 1.68, r, r * 0.45);
      ctx.fill();
      ctx.fillStyle = '#36bafa';
      drawRoundedRect(-r * 0.68, -r * 0.09, r * 1.32, r * 0.62, r * 0.25);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(-r * 0.45, 0, r * 0.35, r * 0.23);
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
  const exposed = level === 1 ? getExposedMap().byColor : null;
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

  // Draw directional underground bunker tunnels (matching high-res video frames f_lv3.png & f_lv4_start.png!)
  for (let r = 0; r < qRows; r++) {
    for (let c = 0; c < qCols; c++) {
      const tun = tunnels[c]?.[r];
      if (!tun) continue;
      const p = cellCenter(c, r);
      const hs = tileSize * 0.5;
      ctx.save();
      ctx.translate(p.x, p.y);
      // dirIdx: 0 = DOWN (+Y), 1 = LEFT (-X -> rot +PI/2), 2 = UP (-Y -> rot PI), 3 = RIGHT (+X -> rot -PI/2)
      const rotMap = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
      ctx.rotate(rotMap[tun.dirIdx] || 0);

      // 1. Vivid sky-blue 3D arched garage portal & underground sloped ramp opening toward +Y
      ctx.fillStyle = '#3b95f6';
      drawRoundedRect(-hs + 1.5, -hs + 1.5, tileSize - 3, tileSize - 3, 7);
      ctx.fill();

      // White inner portal trim
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 1.8;
      drawRoundedRect(-hs + 3, -hs * 0.16, tileSize - 6, hs * 1.08, 5.5);
      ctx.stroke();

      // Deep underground tunnel ramp interior
      const rg = ctx.createLinearGradient(0, -hs * 0.16, 0, hs * 0.92);
      rg.addColorStop(0, '#162c69');
      rg.addColorStop(0.55, '#2b59b5');
      rg.addColorStop(1, '#7fc2ff');
      ctx.fillStyle = rg;
      drawRoundedRect(-hs + 4, -hs * 0.14, tileSize - 8, hs * 1.02, 5);
      ctx.fill();

      // 2. Peek of the next hidden blaster (with ears & snout!) waiting inside the underground tunnel mouth!
      if (tun.stack.length > 0) {
        const nextSh = getShades(tun.stack[0].color);
        ctx.fillStyle = nextSh.dark;
        drawRoundedRect(-hs * 0.58, hs * 0.04, hs * 1.16, hs * 0.64, 4.5);
        ctx.fill();
        ctx.fillStyle = nextSh.base;
        drawRoundedRect(-hs * 0.58, -hs * 0.04, hs * 1.16, hs * 0.56, 4.5);
        ctx.fill();
        // Little ears peeking in tunnel
        ctx.beginPath();
        ctx.arc(-hs * 0.38, -hs * 0.06, hs * 0.13, 0, Math.PI * 2);
        ctx.arc(hs * 0.38, -hs * 0.06, hs * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.50)';
        drawRoundedRect(-hs * 0.40, 0.5, hs * 0.80, hs * 0.18, 2);
        ctx.fill();
      }

      // 3. Glossy 3D white/ice-lavender arched bunker roof covering the back 54% of the cell
      ctx.fillStyle = '#6d9cf2';
      drawRoundedRect(-hs + 1.5, -hs + 1.5, tileSize - 3, tileSize * 0.56, 7);
      ctx.fill();
      const hg = ctx.createLinearGradient(0, -hs + 2, 0, hs * 0.04);
      hg.addColorStop(0, '#ffffff');
      hg.addColorStop(0.68, '#f1f6ff');
      hg.addColorStop(1, '#cfe0ff');
      ctx.fillStyle = hg;
      drawRoundedRect(-hs + 2.5, -hs + 2, tileSize - 5, tileSize * 0.50, 6);
      ctx.fill();

      // Animated white directional exit chevron on the ramp floor
      const pulseOff = Math.sin(timeSec * 5.5) * 1.4;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1b3b82';
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, hs * 0.86 + pulseOff);
      ctx.lineTo(-5.5, hs * 0.63 + pulseOff);
      ctx.lineTo(5.5, hs * 0.63 + pulseOff);
      ctx.closePath();
      ctx.stroke();
      ctx.fill();
      ctx.restore();

      // 4. Crisp high-contrast WHITE digit with dark-navy outline on the bunker roof (exact match to f_lv3.png '5' & '4'!)
      if (tun.stack.length > 0) {
        const offMap = [[0, -tileSize * 0.22], [tileSize * 0.20, 0], [0, tileSize * 0.22], [-tileSize * 0.20, 0]];
        const [ox, oy] = offMap[tun.dirIdx] || [0, 0];
        drawOutlinedText(String(tun.stack.length), p.x + ox, p.y + oy, Math.round(tileSize * 0.42), '#ffffff', '#1e2c66', 4.2);
      }
    }
  }

  // Draw cannons, mystery '?', glassy cracking ice cubes, and golden linked pairs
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
        // Confetti-dotted pastel mystery tile + bold violet '?' matching original screenshots!
        drawCannonMascot(p.x + wiggleX, p.y + 2.2, tileSize * 0.96, IDX.W, null, { facingSlab: false });
        const dots = [['#ff6fb5', -9, -6], ['#3cc8ff', 10, -5], ['#ffd93b', -8, 8], ['#44db4a', 9, 7]];
        for (const [dc, dx, dy] of dots) {
          ctx.fillStyle = dc;
          ctx.beginPath();
          ctx.arc(p.x + wiggleX + dx * (tileSize / 46), p.y + dy * (tileSize / 46), 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
        drawOutlinedText('?', p.x + wiggleX, p.y + 1.5, Math.round(tileSize * 0.54), '#8a5cf5', '#ffffff', 4.0);
      } else {
        const isReady = exposed && unlocked && !cn.ice && freeSlot && exposed[cn.color] && exposed[cn.color].length > 0;
        const readyGlow = isReady ? (0.5 + 0.5 * Math.sin(timeSec * 5.2 + c + r)) : 0;
        const bobY = isReady ? -Math.sin(timeSec * 4.6 + c + r) * 1.1 : 0;
        const rise = (cn.rise || 0) / Math.max(0.001, cn.riseDur || 1);
        // Slide smoothly out of the adjacent underground bunker along riseDir!
        const axes = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        const [rx, ry] = axes[cn.riseDir || 0];
        const yOff = (unlocked ? 1.6 : 2.4) + bobY + ry * rise * (tileSize + gap) * 0.82;
        const riseX = rx * rise * (tileSize + gap) * 0.82;

        drawCannonMascot(p.x + wiggleX + riseX, p.y + yOff, tileSize * (0.97 - rise * 0.14), cn.color, cn.ammo, {
          facingSlab: false,
          readyGlow,
        });
      }

      if (cn.iceVisual * tileSize > 6) {
        ctx.save();
        const iceH = (tileSize - 3) * cn.iceVisual;
        if (!cn.ice) ctx.globalAlpha = cn.iceVisual * cn.maxIce;
        const iceY = y + tileSize - 1.5 - iceH;

        // Neon cyan outer frost glow halo (signature look from f_lv3.png!)
        ctx.shadowColor = 'rgba(54, 224, 255, 0.88)';
        ctx.shadowBlur = 7;
        ctx.fillStyle = 'rgba(42, 178, 248, 0.22)';
        drawRoundedRect(x + 1 + wiggleX, iceY + 1.5, tileSize - 2, iceH, 7.5);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Translucent frosted cyan glass body letting the blaster color glow through
        const ig = ctx.createLinearGradient(x, iceY, x + tileSize, iceY + iceH);
        ig.addColorStop(0, 'rgba(205, 248, 255, 0.64)');
        ig.addColorStop(0.48, 'rgba(102, 214, 255, 0.32)');
        ig.addColorStop(1, 'rgba(48, 170, 248, 0.48)');
        ctx.fillStyle = ig;
        drawRoundedRect(x + 1.5 + wiggleX, iceY, tileSize - 3, iceH, 7);
        ctx.fill();

        // Crisp crystalline diagonal glass highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
        ctx.beginPath();
        ctx.moveTo(x + 5 + wiggleX, iceY + 2.5);
        ctx.lineTo(x + tileSize * 0.50 + wiggleX, iceY + 2.5);
        ctx.lineTo(x + 5 + wiggleX, iceY + iceH * 0.52);
        ctx.closePath();
        ctx.fill();

        // Fracture crack lines when partially thawed
        if (cn.ice < cn.maxIce) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x + tileSize * 0.26 + wiggleX, iceY + 1);
          ctx.lineTo(x + tileSize * 0.44 + wiggleX, iceY + iceH * 0.36);
          ctx.lineTo(x + tileSize * 0.64 + wiggleX, iceY + iceH * 0.22);
          ctx.stroke();
        }

        // Bright neon-cyan & white double crystal border
        ctx.strokeStyle = '#5ee7ff';
        ctx.lineWidth = 2.6;
        drawRoundedRect(x + 1.5 + wiggleX, iceY + 0.5, tileSize - 3, iceH - 1, 7);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 1.2;
        drawRoundedRect(x + 3 + wiggleX, iceY + 2, tileSize - 6, iceH - 4, 5.5);
        ctx.stroke();
        // Keep the snowflake on the receding ice surface.
        if (cn.ice > 0) {
          ctx.translate(p.x + wiggleX, iceY + iceH * 0.5);
          const radius = Math.min(iceH * 0.40, tileSize * 0.24);
          ctx.beginPath();
          for (let arm = 0; arm < 6; arm++) {
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -radius);
            ctx.moveTo(-radius * .28, -radius * .45);
            ctx.lineTo(0, -radius * .70);
            ctx.lineTo(radius * .28, -radius * .45);
            ctx.rotate(Math.PI / 3);
          }
          ctx.lineCap = 'round';
          ctx.strokeStyle = '#167da9';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.strokeStyle = '#f7ffff';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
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
  // WebGL already draws each projectile as a sphere.
  if (!gl) for (const b of bullets) {
    if (b.air) continue;
    const t = Math.min(1, b.t);
    const pt = project3D(b.fx + (b.tx - b.fx) * t, b.fy, b.fz + (b.tz - b.fz) * t);
    const sh = getShades(b.color);
    const radius = Math.max(1.5, layout.slotUnit * 0.055);
    const orb = ctx.createRadialGradient(pt.x - radius / 3, pt.y - radius / 3, 0, pt.x, pt.y, radius);
    orb.addColorStop(0, sh.hi);
    orb.addColorStop(0.65, sh.base);
    orb.addColorStop(1, sh.left);
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fill();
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
  drawAir();
  drawHammer();
}

// ============================================================
// INPUT HANDLING (Taps + Gentle 3D Drag-Orbit Peek!)
// ============================================================
function onPointerDown(e) {
  if (hammer) return;
  ensureAudio();
  if (status !== 'play') return;
  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  if (selectingAir) {
    const { gridX, gridY, tileSize, gap, boostX, boostY, boostSize, boostGap } = layout;
    if (py >= gridY && px >= gridX) {
      liftGun(Math.floor((px-gridX)/(tileSize+gap)), Math.floor((py-gridY)/(tileSize+gap)));
      return;
    }
    if (Math.abs(px-(boostX+2*(boostGap+boostSize)+boostSize/2)) < boostSize*0.64 &&
        Math.abs(py-boostY-boostSize/2) < boostSize*0.64) { useFanBooster(); return; }
    let nearest = -1, radius = layout.slotUnit * 0.78;
    for (let i = 0; i < maxSlots; i++) {
      const p = slotScreenCenter(i);
      const dist = Math.hypot(px-p.x, py-p.y+layout.slotUnit*0.2);
      if (slots[i] && dist < radius) { nearest = i; radius = dist; }
    }
    if (nearest >= 0) liftGun(nearest, -1);
    return;
  }

  // 1. Extra '+' slot on 3D floor pad
  if (maxSlots < MAX_SLOTS) {
    const sp = slotScreenCenter(MAX_SLOTS - 1);
    if (Math.hypot(px - sp.x, py - sp.y) <= layout.slotUnit * 0.72) {
      offerSlot();
      return;
    }
  }

  // 2. Right-aligned glossy booster buttons
  const { boostX, boostY, boostSize, boostGap } = layout;
  if (py >= boostY - 4 && py <= boostY + boostSize + 6) {
    for (let i = 0; i < 3; i++) {
      const bx = boostX + i * (boostSize + boostGap);
      if (px >= bx - 3 && px <= bx + boostSize + 3) {
        if (i === 0) offerSlot();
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
  const label = document.getElementById('levelLabel');
  if (label) label.textContent = 'Lv.' + level;
}

function showOverlay(title, text, buttons, badge = '', showGrid = false, showActions = false) {
  document.getElementById('ovProgress').classList.add('hidden');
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
  // Keep firing cadence stable on slower displays without replaying a background tab.
  const dt = Math.min(0.2, Math.max(0.001, (ts - lastFrame) / 1000));
  lastFrame = ts;
  const steps = Math.ceil(dt / 0.04);
  for (let i = 0; i < steps; i++) step(dt / steps);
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

// Expose headless test hook for tools/sim.js verification
if (typeof window !== 'undefined') {
  window.__cb = {
    buildLevel,
    step,
    tryLaunchFromQueue,
    useExtraSlot, offerSlot,
    useSmashBooster,
    useFanBooster, liftGun, cellCenter, slotScreenCenter,
    getExposedMap,
    computeAccessible,
    getState: () => ({
      level, W, D, H, totalVoxels, remainingVoxels,
      qCols, qRows, queue, buried, tunnels, slots, maxSlots, bullets, status, stars, totalCannons, clearedCannons,
      columns, aircraft, hammer, selectingAir, boosters, layout, zoomedOut, zoomLerp,
    }),
  };
}

})();
