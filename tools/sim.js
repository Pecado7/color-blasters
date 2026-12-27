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
  children: [],
  addEventListener(type, fn) { this[type] = fn; },
  appendChild(child) { this.children.push(child); },
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }),
  set innerHTML(v) { this.children = []; },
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

const assert = require('node:assert/strict');

function checkBalance(S) {
  const balance = new Map();
  const add = (color, n) => balance.set(color, (balance.get(color) || 0) + n);
  let cubes = 0;
  for (const col of S.columns) for (const pillar of col) {
    add(pillar.color, pillar.h);
    cubes += pillar.h;
  }
  for (const gun of [...S.queue.flat(), ...S.buried.flat(2)]) if (gun) add(gun.color, -gun.ammo);
  for (const slot of S.slots) if (slot) add(slot.cannon.color, -slot.cannon.ammo);
  for (const shot of S.bullets) add(shot.color, -1);
  assert.equal(cubes, S.remainingVoxels);
  for (const [color, delta] of balance) assert.equal(delta, 0, 'ammo mismatch for color ' + color);
}

function regressions() {
  const tick = n => { for (let i = 0; i < n; i++) cb.step(0.01); };
  cb.buildLevel(4);
  let s = cb.getState();
  const color = s.queue[0][0].color;
  // A single two-cube target for two guns. No third shot can reserve it.
  for (const col of s.columns) col.at(-1).color = color + 1;
  const target = s.columns[0].at(-1);
  target.color = color;
  target.h = 2;
  for (let c = 0; c < 2; c++) {
    s.queue[c][0].color = color;
    assert(cb.tryLaunchFromQueue(c, 0));
  }
  for (let i = 0; i < 120 && s.bullets.length < 2; i++) tick(1);
  tick(7);
  assert.equal(s.bullets.length, 2);
  assert.equal(new Set(s.bullets.map(b => b.owner)).size, 2);
  assert.equal(target.reserved, 2);
  assert.equal(target.h, 2);
  assert.equal(cb.getState().remainingVoxels, s.totalVoxels);
  tick(17);
  assert.equal(target.h, 0);
  assert.equal(target.reserved, 0);
  assert.equal(cb.getState().remainingVoxels, s.totalVoxels - 2);

  cb.buildLevel(4);
  s = cb.getState();
  const ends = [0, 2, s.W - 1];
  s.columns.forEach((col, i) => { col.at(-1).color = s.queue[0][0].color + (ends.includes(i) ? 0 : 1); });
  assert(cb.tryLaunchFromQueue(0, 0));
  for (let i = 0; i < 120 && s.bullets.length < 4; i++) tick(1);
  assert.deepEqual(Array.from(s.bullets, b => b.col), [0, 2, s.W - 1, 2]);

  cb.buildLevel(4);
  s = cb.getState();
  const r = s.qRows - 1;
  // Move a second real reserve under this hatch and give it an open corridor.
  const reserve = s.buried[0][r];
  reserve.push(s.buried[1][r].shift());
  const order = [...reserve];
  s.queue[0].fill(null, 0, r);
  Object.assign(s.queue[0][r], { ice: 0, linkId: 0 });
  for (const gun of order) {
    assert(cb.tryLaunchFromQueue(0, r));
    assert.equal(s.queue[0][r], gun);
    assert(gun.rise > 0);
    assert(!cb.tryLaunchFromQueue(0, r));
    tick(36);
    assert.equal(gun.rise, 0);
    assert(cb.computeAccessible()[0][r]);
  }
  assert(cb.tryLaunchFromQueue(0, r));
  assert.equal(s.queue[0][r], null);

  cb.buildLevel(4);
  assert.equal(cb.getState().maxSlots, 7);
  cb.useExtraSlot();
  assert.equal(cb.getState().maxSlots, 8);
  assert(cb.tryLaunchFromQueue(0, 0));
  for (const boost of [cb.useFanBooster, cb.useSmashBooster]) {
    tick(90);
    const before = cb.getState();
    assert(before.bullets.length);
    boost();
    const after = cb.getState();
    assert(after.remainingVoxels < before.remainingVoxels);
    assert.equal(after.bullets.length, 0);
    checkBalance(after);
  }
  console.log('OK: impact timing, reservations, sweep, hatches, boosters');
}
regressions();

function checkLevelFour() {
  cb.buildLevel(4);
  const start = cb.getState();
  const front = start.columns.map(col => col.at(-1).color);
  assert.equal(start.totalCannons, 64);
  assert.equal(start.buried.flat(2).length, 8);
  assert(new Set(front).size >= 5);
  assert(front.filter((color, i) => color !== front[i - 1]).length >= 10);
  assert(start.columns.every(col => new Set(col.map(p => p.color)).size >= 5));
  assert(start.queue.flat().some(g => g.mystery));
  assert(start.queue.flat().some(g => g.linkId));
  assert(start.queue.flat().some(g => g.ice === 5));
  assert(cb.tryLaunchFromQueue(6, 0));
  for (let n = 0; n < 100; n++) cb.step(.01);
  const gun = start.slots[0].cannon;
  for (let sec = 0; sec < 4; sec++) {
    const initial = gun.ammo;
    for (let n = 0; n < 100; n++) cb.step(.01);
    assert([15, 16].includes(initial - gun.ammo));
    checkBalance(cb.getState());
  }
  cb.offerSlot();
  const paused = gun.ammo;
  for (let n = 0; n < 60; n++) cb.step(.04);
  assert.equal(gun.ammo, paused);
  els.ovBtns.children[1].click();
  assert.equal(cb.getState().maxSlots, 7);
  assert.equal(cb.getState().status, 'play');

  // Reach a real dead end with legal taps, without editing ammo or the board.
  function lose() {
    cb.buildLevel(4);
    const moves = new Map([[0,[0,0]], [6,[0,1]], [12,[2,0]], [18,[6,0]],
      [24,[1,0]], [30,[1,1]], [36,[5,0]], [912,[2,1]], [948,[1,2]]]);
    for (let n = 0; n < 2000; n++) {
      if (moves.has(n)) assert(cb.tryLaunchFromQueue(...moves.get(n)));
      const state = cb.getState();
      const moving = state.bullets.length || state.slots.some(s => s && (s.arriving || !s.stuck));
      cb.step(.04);
      if (moving || n <= 948) assert.equal(cb.getState().status, 'play');
      if (cb.getState().status === 'lose') break;
    }
    const blocked = cb.getState();
    assert.equal(blocked.status, 'lose');
    assert.equal(blocked.bullets.length, 0);
    assert.equal(blocked.slots.filter(s => s && s.stuck).length, 7);
    assert.equal(els.ovProgress.value, Math.floor(100 * (1 - blocked.remainingVoxels / blocked.totalVoxels)));
    checkBalance(blocked);
  }
  lose();
  els.ovBtns.children[0].click();
  assert.equal(cb.getState().status, 'play');
  assert.equal(cb.getState().maxSlots, 8);
  checkBalance(cb.getState());
  lose();
  els.ovBtns.children.at(-1).click();
  assert.equal(cb.getState().status, 'retry');
  els.ovBtns.children[0].click();
  const reset = cb.getState();
  assert.equal(reset.level, 4);
  assert.equal(reset.status, 'play');
  assert.equal(reset.maxSlots, 7);
  assert.equal(reset.remainingVoxels, start.totalVoxels);
  assert.equal(reset.buried.flat(2).length, 8);
  assert.equal(reset.slots.filter(Boolean).length, 0);
  checkBalance(reset);
  console.log('OK: Lv4 mosaic, 15-16 shots/s, pause, deadlock, continue and retry');
}
checkLevelFour();

const N = +process.argv[2] || 15;
const firstLevel = +process.argv[3] || 1;
let wins = 0, loses = 0;

for (let lv = firstLevel; lv < firstLevel + N; lv++) {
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
      const guns = [S.queue[c][r], ...(S.buried?.[c]?.[r] || [])].filter(Boolean);
      for (const cn of guns) {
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
  while (S.status === 'play' && ticks < 36000) {
    ticks++;
    if (ticks % 4 === 0) {
      const acc = cb.computeAccessible();
      const exp = cb.getExposedMap().byColor;
      let launched = false;
      // 1st priority: launch an accessible cannon whose color is currently exposed on the front wall
      for (let r = 0; r < S.qRows && !launched; r++) {
        for (let c = 0; c < S.qCols && !launched; c++) {
          const cn = S.queue[c][r];
          if (cn && !cn.rise && acc[c][r] && cn.ice === 0 && exp[cn.color] && exp[cn.color].length > 0) {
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
        if (S.maxSlots < 8) cb.useExtraSlot();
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
    if (ticks % 120 === 0) checkBalance(S);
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
