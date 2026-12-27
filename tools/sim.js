// Безголовый прогон 3D микро-воксельной логики: проверка баланса пуль, кубов и горизонтального расстрела
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');

const ctxStub = new Proxy({}, {
  get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() {} })),
  set: (t, k, v) => (t[k] = v, true),
});
const el = () => ({
  textContent: '',
  style: {},
  classList: { add() {}, remove() {}, toggle() {} },
  addEventListener() {},
  appendChild() {},
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }),
  set innerHTML(v) {},
  getContext: (kind) => kind === 'webgl' ? null : ctxStub,
  width: 390,
  height: 844,
});
const els = {};
const store = {};
const sandbox = {
  document: { getElementById: id => els[id] || (els[id] = el()), createElement: el },
  window: { innerWidth: 390, innerHeight: 844, devicePixelRatio: 2, addEventListener() {} },
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => (store[k] = v) },
  navigator: {},
  performance: { now: () => 0 },
  requestAnimationFrame() {},
  setTimeout: () => 0,
  clearTimeout() {},
  Float32Array,
  Math,
  console,
};
sandbox.window.__proto__ = sandbox;
vm.createContext(sandbox);
vm.runInContext(src.replace('window.__cb =', 'globalThis.__cb ='), sandbox);
const cb = sandbox.__cb;

const N = +process.argv[2] || 15;
let wins = 0, loses = 0;

for (let lv = 1; lv <= N; lv++) {
  cb.buildLevel(lv);
  let S = cb.getState();

  // 1. Verify exact cube-to-bullet parity across the entire skyscraper
  const voxByColor = {}, ammoByColor = {};
  let minAmmo = Infinity, maxAmmo = 0;
  for (let c = 0; c < S.W; c++) {
    for (const p of S.columns[c]) {
      voxByColor[p.color] = (voxByColor[p.color] || 0) + p.h;
    }
  }
  for (let c = 0; c < S.qCols; c++) {
    for (let r = 0; r < S.qRows; r++) {
      const cn = S.queue[c][r];
      if (cn) {
        ammoByColor[cn.color] = (ammoByColor[cn.color] || 0) + cn.ammo;
        if (cn.ammo < minAmmo) minAmmo = cn.ammo;
        if (cn.ammo > maxAmmo) maxAmmo = cn.ammo;
      }
    }
  }
  for (const k of Object.keys(voxByColor)) {
    if (voxByColor[k] !== ammoByColor[k]) {
      throw new Error(`Level ${lv}: parity mismatch for color ${k}: voxels=${voxByColor[k]} vs ammo=${ammoByColor[k]}`);
    }
  }

  // 2. Verify horizontal bullet plane (fy === ty) and play level with smart bot
  let ticks = 0;
  let maxBulletsInAir = 0;
  while (S.status === 'play' && ticks < 6000) {
    ticks++;
    if (ticks % 4 === 0) {
      const acc = cb.computeAccessible();
      const exp = cb.getExposedMap().byColor;
      let launched = false;
      // 1st priority: launch an accessible cannon whose color is currently exposed on the front wall
      for (let r = 0; r < S.qRows && !launched; r++) {
        for (let c = 0; c < S.qCols && !launched; c++) {
          const cn = S.queue[c][r];
          if (cn && acc[c][r] && cn.ice === 0 && exp[cn.color] && exp[cn.color].length > 0) {
            const visibleSupply = exp[cn.color].reduce((sum, x) => sum + x.h, 0);
            const alreadyAssigned = S.slots.reduce((sum, s) => sum + (s && s.cannon.color === cn.color ? s.cannon.ammo : 0), 0);
            if (alreadyAssigned < visibleSupply) {
              launched = cb.tryLaunchFromQueue(c, r);
            }
          }
        }
      }
      S = cb.getState();
      const activeCount = S.slots.filter(Boolean).length;
      const anyFiring = S.slots.some(s => s && !s.stuck);
      // 2nd priority: if nothing is currently firing and we have spare slots, open a corridor above an exposed color!
      if (!launched && !anyFiring && activeCount < S.maxSlots) {
        let bestCell = null, bestRow = 99;
        for (let c = 0; c < S.qCols; c++) {
          for (let r = 0; r < S.qRows; r++) {
            const cn = S.queue[c][r];
            if (cn && cn.ice === 0) {
              // Check if launching (c, r) unblocks a deeper exposed color in same column
              let hasDeepMatch = false;
              for (let rr = r + 1; rr < S.qRows; rr++) {
                if (S.queue[c][rr] && exp[S.queue[c][rr].color]) { hasDeepMatch = true; break; }
              }
              const score = (hasDeepMatch ? 0 : 10) + r;
              if (acc[c][r] && score < bestRow) { bestRow = score; bestCell = [c, r]; }
            }
          }
        }
        if (bestCell) launched = cb.tryLaunchFromQueue(bestCell[0], bestCell[1]);
        if (!launched) {
          for (let r = 0; r < S.qRows && !launched; r++) {
            for (let c = 0; c < S.qCols && !launched; c++) {
              if (S.queue[c][r]) launched = cb.tryLaunchFromQueue(c, r);
            }
          }
        }
      }
      S = cb.getState();
      if (!launched && !S.slots.some(s => s && !s.stuck) && S.bullets.length === 0) {
        if (S.maxSlots < 7) cb.useExtraSlot();
        else {
          const before = S.remainingVoxels;
          cb.useSmashBooster();
          if (cb.getState().remainingVoxels === before) cb.useFanBooster();
        }
      }
    }
    cb.step(0.033);
    S = cb.getState();
    if (S.bullets.length > maxBulletsInAir) maxBulletsInAir = S.bullets.length;
    for (const b of S.bullets) {
      if (Math.abs(b.fy - b.ty) > 1e-6) {
        throw new Error(`Level ${lv}: non-horizontal bullet detected! fy=${b.fy}, ty=${b.ty}`);
      }
    }
  }
  if (S.status === 'win') wins++; else loses++;
  const avgAmmo = Math.round(S.totalVoxels / S.totalCannons);
  console.log(`Lv${String(lv).padStart(2, ' ')}: ${S.W}x${S.D}x${S.H} = ${S.totalVoxels} cubes | guns=${S.totalCannons} | ammo=${minAmmo}..${maxAmmo} (avg ${avgAmmo}) | peakBullets=${maxBulletsInAir} -> ${S.status} (${(ticks * 0.033).toFixed(1)}s)`);
}
console.log({ wins, loses });
if (loses > 0) process.exitCode = 1;
