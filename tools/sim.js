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
  window: { innerWidth: 390, innerHeight: 844, devicePixelRatio: 2, addEventListener(type, fn) { this[type] = fn; } },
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
  if (S.aircraft) {
    const gun = S.aircraft.owner.cannon;
    add(gun.color, -gun.ammo);
  }
  for (const shot of S.bullets) add(shot.color, -1);
  assert.equal(cubes, S.remainingVoxels);
  for (const [color, delta] of balance) assert.equal(delta, 0, 'ammo mismatch for color ' + color);
}

function regressions() {
  const tick = n => { for (let i = 0; i < n; i++) cb.step(0.01); };
  cb.buildLevel(4);
  const touch = (x, y = 160, id = 1) => ({
    pointerType: 'touch', pointerId: id, button: 0, clientX: x, clientY: y,
  });
  const move = (x, y, id) => { sandbox.window.pointermove(touch(x, y, id)); tick(20); };
  const zoom = () => { els.btnZoom.click({currentTarget:els.btnZoom}); tick(200); };
  els.c.pointerdown(touch(160));
  move(240);
  sandbox.window.pointerup(touch(240));
  assert.equal(cb.getState().orbitYaw, 0);
  zoom();
  assert.equal(cb.getState().zoomLerp, 1);
  els.c.pointerdown(touch(160));
  move(166);
  move(240, 160, 2);
  assert.equal(cb.getState().orbitYaw, 0);
  move(240);
  assert(cb.getState().orbitYaw > .1);
  sandbox.window.pointercancel(touch(240));
  move(60);
  assert(cb.getState().orbitYaw > .1);
  zoom();
  assert.equal(cb.getState().zoomLerp, 0);
  assert(Math.abs(cb.getState().orbitYaw) < 1e-6);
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

  // Each shot advances left-to-right across all matching columns (0 -> W-1, wrapping back to 0),
  // shaving uniform horizontal rows across the entire skyscraper rather than drilling vertical columns.
  for (const [left, right] of [[0, s.W - 1], [1, s.W - 3]]) {
    cb.buildLevel(4);
    s = cb.getState();
    const gun = s.queue[0][0];
    const middle = Math.floor(s.W / 2);
    s.columns.forEach((col, i) => {
      col.at(-1).color = [left, middle, right].includes(i) ? gun.color : gun.color + 1;
    });
    Object.assign(gun, { ice: 0, linkId: 0 });
    assert(cb.tryLaunchFromQueue(0, 0));
    const shots = new Set();
    for (let i = 0; i < 160 && shots.size < 7; i++) {
      tick(1);
      for (const b of s.bullets) shots.add(b);
    }
    assert.deepEqual(Array.from(shots, b => b.col), [left, middle, right, left, middle, right, left]);
    for (const b of shots) assert.equal(b.fy, b.ty);
  }

  // Test 3: Directional underground bunker dispenser driving hidden blasters out one-by-one into exit cell!
  cb.buildLevel(4);
  s = cb.getState();
  const tun = s.tunnels[1][2]; // (Col 1, Row 2) facing DOWN into (Col 1, Row 3)
  assert(tun && tun.dx === 0 && tun.dy === 1 && tun.stack.length === 5);
  const exC = tun.c + tun.dx, exR = tun.r + tun.dy;
  // Open corridor above (exC, exR) to row 0 (going left to col 0 so we go around the solid bunker at (1,2)!)
  for (let rr = 0; rr <= exR; rr++) s.queue[0][rr] = null;
  Object.assign(s.queue[exC][exR], { ice: 0, linkId: 0 });
  const expectedOrder = [...tun.stack];
  for (let k = 0; k < expectedOrder.length; k++) {
    const wantGun = expectedOrder[k];
    assert(cb.tryLaunchFromQueue(exC, exR));
    assert.equal(s.queue[exC][exR], wantGun);
    assert.equal(tun.stack.length, expectedOrder.length - 1 - k);
    assert(wantGun.rise > 0);
    assert(!cb.tryLaunchFromQueue(exC, exR)); // cannot tap while still driving out of ramp
    tick(35);
    assert.equal(wantGun.rise, 0);
    Object.assign(s.queue[exC][exR], { ice: 0, linkId: 0 });
    // Clear slots so we never run out of slot space during the 5-gun bunker test
    s.slots.fill(null);
  }
  assert(cb.tryLaunchFromQueue(exC, exR));
  assert.equal(s.queue[exC][exR], null);
  assert.equal(tun.stack.length, 0);

  cb.buildLevel(4);
  assert.equal(cb.getState().maxSlots, 7);
  cb.useExtraSlot();
  assert.equal(cb.getState().maxSlots, 8);
  assert(cb.tryLaunchFromQueue(1, 0));
  {
    tick(90);
    const before = cb.getState();
    assert(before.bullets.length);
    assert(cb.useSmashBooster());
    const pending = cb.getState();
    assert.equal(pending.boosters.smash, 3);
    assert(!cb.useSmashBooster());
    tick(20);
    assert.equal(cb.getState().remainingVoxels, pending.remainingVoxels);
    tick(10);
    assert.equal(cb.getState().hammer.hits, 1);
    assert.equal(cb.getState().zoomLerp, 0);
    checkBalance(cb.getState());
    tick(100);
    const after = cb.getState();
    assert(after.remainingVoxels < before.remainingVoxels);
    assert.equal(after.hammer, null);
    assert.equal(after.slots.filter(Boolean).length, 0);
    assert.equal(after.boosters.smash, 3);
    assert.equal(after.bullets.length, 0);
    checkBalance(after);
  }
  cb.buildLevel(36);
  const start = cb.getState();
  const open = start.queue.map(col => col[0]).filter(g => g && !g.ice);
  assert(open.length >= 5);
  assert(new Set(open.map(g => g.color)).size >= 4);
  assert(start.queue[7][1].mystery);
  assert(start.queue.flat().filter(g => g?.mystery).length >= 3);
  cb.useFanBooster();
  assert(cb.getState().selectingAir);
  assert(!cb.liftGun(-1, -1));
  cb.useFanBooster();
  assert.equal(start.boosters.fan, 4);
  assert(!cb.getState().selectingAir);
  const c = start.queue.findIndex(q => q.some(g => g?.ice));
  const r = start.queue[c].findIndex(g => g?.ice);
  const gun = start.queue[c][r], ammo = gun.ammo;
  cb.useFanBooster();
  assert(cb.liftGun(c, r));
  assert.equal(start.boosters.fan, 3);
  tick(60);
  assert.equal(cb.getState().remainingVoxels, start.remainingVoxels);
  assert.equal(cb.getState().zoomLerp, 0);
  assert(cb.getState().bullets.every(b => b.air && b.color === gun.color));
  checkBalance(cb.getState());
  tick(2200);
  assert(!cb.getState().aircraft);
  assert.equal(cb.getState().remainingVoxels, start.remainingVoxels - ammo);
  assert.equal(cb.getState().clearedCannons, 1);
  checkBalance(cb.getState());
  assert(cb.tryLaunchFromQueue(3,0));
  tick(60);
  cb.useFanBooster();
  assert(cb.liftGun(0,-1));
  assert(!cb.getState().slots[0]);
  assert(cb.tryLaunchFromQueue(4,0));
  assert.equal(cb.getState().queue[4][1].ice, 1);
  assert(!cb.tryLaunchFromQueue(4,1));
  assert(cb.tryLaunchFromQueue(5,0));
  assert(cb.tryLaunchFromQueue(5,1));
  assert.equal(cb.getState().queue[4][1].ice, 0);
  tick(150);
  checkBalance(cb.getState());
  tick(2200);
  checkBalance(cb.getState());
  assert(!cb.getState().aircraft);
  assert.equal(cb.getState().boosters.fan, 2);
  cb.buildLevel(4);
  for (let i = 0; i < 4; i++) {
    cb.useFanBooster();
    assert(cb.liftGun(i, 0));
    tick(2200);
    assert(!cb.getState().aircraft);
    assert.equal(cb.getState().boosters.fan, 3 - i);
    checkBalance(cb.getState());
    assert(cb.useSmashBooster());
    tick(150);
    assert.equal(cb.getState().boosters.smash, 3 - i);
    checkBalance(cb.getState());
  }
  cb.useFanBooster();
  assert(!cb.getState().selectingAir);
  assert(!cb.useSmashBooster());
  cb.buildLevel(4);
  console.log('OK: impact timing, reservations, sweep, hatches, boosters');
}
regressions();

function checkLocalThaw() {
  cb.buildLevel(4);
  const s = cb.getState();
  const frozen = s.queue[6][1];
  const distant = s.queue[3][5];
  assert.equal(frozen.ice, 2);
  assert.equal(distant.ice, 3);
  // Empty a diagonal blaster. Neither launching it nor finishing it should thaw ice.
  const diagonal = s.queue[7][0];
  diagonal.ammo = 1;
  assert(cb.tryLaunchFromQueue(7, 0));
  for (let n = 0; n < 100; n++) cb.step(.01);
  assert.equal(cb.getState().clearedCannons, 1);
  assert.equal(frozen.ice, 2);
  assert(cb.tryLaunchFromQueue(6, 0));
  for (let n = 0; n < 30; n++) cb.step(.01);
  assert.equal(frozen.ice, 1);
  assert.equal(frozen.iceVisual, .5);
  assert(!cb.tryLaunchFromQueue(6, 1));
  assert(cb.tryLaunchFromQueue(7, 1));
  assert.equal(frozen.ice, 0);
  assert.equal(distant.ice, 3);
  assert(cb.tryLaunchFromQueue(6, 1));
  cb.buildLevel(4);
  assert.equal(cb.getState().queue[6][1].ice, 2);
  console.log('OK: local ice, diagonal, remote completion, thaw, launch and reset');
}
checkLocalThaw();

function checkColorLayers() {
  cb.buildLevel(4);
  const s = cb.getState();
  const face = cb.getExposedMap().byColor;
  const ready = s.queue.filter(col => face[col[0].color]).length;
  assert(ready === 6);
  const gun = s.queue[1][0];
  assert(cb.tryLaunchFromQueue(1, 0));
  const advance = () => { for (let i = 0; i < 600; i++) cb.step(.04); };
  advance();
  assert(s.slots[0].stuck && gun.ammo > 0 && gun.ammo < gun.maxAmmo);
  const waiting = gun.ammo;
  advance();
  assert.equal(gun.ammo, waiting);
  for (const [col, row] of [[0, 0], [1, 1]]) {
    assert(cb.tryLaunchFromQueue(col, row));
    advance();
    checkBalance(cb.getState());
  }
  assert.equal(s.slots[0].cannon, gun);
  assert(gun.ammo < waiting);
  console.log('OK: layered colors, first row ready', ready, 'of 8, ammo', gun.maxAmmo, waiting, gun.ammo);
}
checkColorLayers();

function checkLevelFour() {
  cb.buildLevel(4);
  const start = cb.getState();
  const front = start.columns.map(col => col.at(-1).color);
  assert.equal(start.H, 10);
  assert.equal(start.totalCannons, 64);
  assert.equal(start.buried.flat(2).length, 10);
  // Every blaster starts with an exact multiple of 10 ammo (like 150, 220, 420, 550 in the videos!)
  for (const g of [...start.queue.flat(), ...start.buried.flat(2)]) {
    if (g) assert.equal(g.ammo % 10, 0, `non-multiple-of-10 initial ammo: ${g.ammo}`);
  }
  assert.equal(start.W, 45);
  assert.equal(new Set(front).size, 6);
  assert(new Set(start.columns.flat().map(p => p.color)).size >= 9);
  assert(front.filter((color, i) => color !== front[i - 1]).length >= 9);
  assert(start.columns.every(col => new Set(col.map(p => p.color)).size >= 5));
  assert(start.queue.flat().some(g => g && g.mystery));
  assert(start.queue.flat().some(g => g && g.linkId));
  assert(start.queue.flat().some(g => g && g.ice === 2));
  // Launch a row-0 cannon whose color is currently exposed on the front wall
  const exp0 = cb.getExposedMap().byColor;
  let startCol = 0;
  for (let c = 0; c < start.qCols; c++) {
    const g = start.queue[c][0];
    if (g && !g.linkId && exp0[g.color] && g.ammo >= 100) { startCol = c; break; }
  }
  assert(cb.tryLaunchFromQueue(startCol, 0));
  for (let n = 0; n < 100; n++) cb.step(.01);
  const gun = start.slots[0].cannon;
  for (let sec = 0; sec < 3; sec++) {
    const initial = gun.ammo;
    for (let n = 0; n < 100; n++) cb.step(.01);
    assert([15, 16].includes(initial - gun.ammo));
    checkBalance(cb.getState());
  }
  cb.offerSlot();
  assert.equal(cb.getState().maxSlots, 8);
  assert.equal(cb.getState().status, 'play');

  assert.equal(cb.getState().boosters.slot, 2);
  for (const expected of [9, 10, 10]) {
    cb.offerSlot();
    assert.equal(cb.getState().maxSlots, expected);
    assert.equal(cb.getState().boosters.slot, 10 - expected);
  }
  assert.equal(cb.getState().slots.length, 10);
  assert.equal(cb.getState().slots[0].cannon, gun);

  // Replay the observed order with approximate tap times, including a
  // second blue magazine while the first is still on the rack.
  cb.buildLevel(4);
  const taps = [1,0,9,10,18,8,5,11,26,27,25];
  const seconds = [0,1,5,9,16,18,23,49,62,74,98];
  let next = 0;
  for (let i = 0; i < 12500; i++) {
    if (i === seconds[next] * 100) {
      const p = taps[next++];
      assert(cb.tryLaunchFromQueue(p % 8, p >> 3));
    }
    cb.step(.01);
  }
  const stalled = cb.getState();
  assert.equal(stalled.status, 'lose');
  assert.equal(stalled.clearedCannons, 4);
  assert.equal(Math.floor(100 * (1 - stalled.remainingVoxels / stalled.totalVoxels)), 11);
  checkBalance(stalled);

  // Test deadlock overlay -> continue (+1 slot) -> retry flow
  function lose() {
    cb.buildLevel(4);
    const st = cb.getState();
    // A real opening mistake: filling the rack left-to-right leaves every gun waiting.
    for (let c = 0; c < st.maxSlots; c++) assert(cb.tryLaunchFromQueue(c, 0));
    for (let n = 0; n < 1400 && cb.getState().status === 'play'; n++) cb.step(.04);
    assert.equal(cb.getState().clearedCannons, 0);
    const blocked = cb.getState();
    assert.equal(blocked.status, 'lose');
    assert.equal(blocked.bullets.length, 0);
    assert.equal(blocked.slots.filter(s => s && s.stuck).length, 7);
    checkBalance(blocked);
  }
  lose();
  els.ovBtns.children[0].click();
  assert.equal(cb.getState().status, 'play');
  assert.equal(cb.getState().maxSlots, 8);
  checkBalance(cb.getState());
  // The loss dialog must offer a real escape even when the colour is buried.
  lose();
  const blockedAmmo = cb.getState().slots[0].cannon.ammo;
  const prior = cb.getState().remainingVoxels;
  els.ovBtns.children[1].click();
  assert(cb.getState().hammer);
  for (let i = 0; i < 120; i++) {
    cb.step(.01);
    if (i % 10 === 0) checkBalance(cb.getState());
  }
  const rescued = cb.getState();
  assert.equal(rescued.status, 'play');
  assert.equal(rescued.maxSlots, 7);
  assert.equal(rescued.slots.filter(Boolean).length, 6);
  assert.equal(rescued.remainingVoxels, prior - blockedAmmo);
  assert.equal(rescued.boosters.smash, 3);
  checkBalance(rescued);
  lose();
  const airButton = () => els.ovBtns.children.find(btn => btn.textContent.startsWith('Вертолёт'));
  airButton().click();
  assert(cb.getState().selectingAir);
  for (let i = 0; i < 60; i++) cb.step(.04);
  assert.equal(cb.getState().status, 'play');
  cb.useFanBooster();
  for (let i = 0; i < 40; i++) cb.step(.04);
  assert.equal(cb.getState().status, 'lose');
  assert.equal(cb.getState().boosters.fan, 4);
  airButton().click();
  assert(cb.liftGun(0, -1));
  assert.equal(cb.getState().boosters.fan, 3);
  assert(!cb.getState().slots[0]);
  checkBalance(cb.getState());
  lose();
  els.ovBtns.children.at(-1).click();
  const reset = cb.getState();
  assert.equal(reset.level, 4);
  assert.equal(reset.boosters.fan, 4);
  assert.equal(reset.boosters.smash, 4);
  assert.equal(reset.status, 'play');
  assert.equal(reset.maxSlots, 7);
  assert.equal(reset.boosters.slot, 3);
  assert.equal(reset.remainingVoxels, start.totalVoxels);
  assert.equal(reset.buried.flat(2).length, 10);
  assert.equal(reset.slots.filter(Boolean).length, 0);
  checkBalance(reset);
  console.log('OK: Lv4 45x64x10, 64 cannons (2x5 underground bunkers), 15-16 shots/s, edge-to-edge sweep, deadlock & retry');
}
checkLevelFour();

// The advanced layouts must continue beyond 100 without changing the saved level.
for (const lv of [101, 165, 166, 300]) {
  cb.buildLevel(lv);
  const state = cb.getState();
  assert.equal(state.level, lv);
  assert.equal(state.D, 64);
  assert.equal(state.maxSlots, 7);
  assert(state.queue.flat().filter(g => g?.ice).length >= 3);
  assert(state.columns.flat().every(p => Number.isInteger(p.color)));
  checkBalance(state);
}

// Replay recorded touch coordinates against the real game loop at 33 ms per tick.
if (process.argv[2] === '--replay') {
  const records = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  assert(records.length);
  for (const {level, moves} of records) {
    cb.buildLevel(level);
    let i = 0;
    for (let tick = 1; tick <= 30000; tick++) {
      const m = moves[i];
      if (m && m[0] === tick) {
        assert(cb.tryLaunchFromQueue(m[1], m[2]), 'Launch failed at level ' + level + ', tick ' + tick);
        i++;
      }
      cb.step(.033);
      if (tick % 120 === 0) {
        const state = cb.getState();
        checkBalance(state);
        if (state.status !== 'play') break;
      }
    }
    assert.equal(i, moves.length);
    assert.equal(cb.getState().maxSlots, 7);
    assert.equal(cb.getState().status, 'win', 'Level ' + level);
  }
  console.log('Unassisted wins:', records.length);
  process.exit(0);
}

const N = +process.argv[2] || 15;
const firstLevel = +process.argv[3] || 1;
const unassisted = process.argv.includes('--no-boosters');
let wins = 0, loses = 0;

for (let lv = firstLevel; lv < firstLevel + N; lv++) {
  cb.buildLevel(lv);
  let S = cb.getState();

  // Verify underground hidden bunkers AND frozen blasters exist on EVERY level starting from Level 1!
  const tunnelList = S.tunnels.flat().filter(Boolean);
  assert(tunnelList.length >= 2, `Lv${lv} expected >= 2 underground bunkers`);
  assert(tunnelList.reduce((sum, t) => sum + t.stack.length, 0) >= 8, `Lv${lv} expected >= 8 hidden underground blasters`);
  assert(S.queue.flat().some(g => g && g.ice > 0), `Lv${lv} expected frozen blasters`);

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
                if (S.queue[c][rr] && !S.queue[c][rr].mystery && exp[S.queue[c][rr].color]) { hasDeepMatch = true; break; }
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
      if (!unassisted && !S.hammer && !S.aircraft && !launched && !S.slots.some(s => s && !s.stuck) && S.bullets.length === 0) {
        if (S.boosters.slot > 0) cb.useExtraSlot();
        else {
          if (!cb.useSmashBooster() && S.boosters.fan) {
            const pad = S.slots.findIndex(s => s && s.cannon.ammo > 0);
            if (pad >= 0) { cb.useFanBooster(); cb.liftGun(pad, -1); }
          }
        }
      }
    }
    cb.step(0.033);
    S = cb.getState();
    if (S.bullets.length > maxBulletsInAir) maxBulletsInAir = S.bullets.length;
    if (ticks % 120 === 0) checkBalance(S);
    for (const b of S.bullets) {
      if (!b.air && Math.abs(b.fy - b.ty) > 1e-6) {
        throw new Error(`Level ${lv}: non-horizontal bullet detected! fy=${b.fy}, ty=${b.ty}`);
      }
    }
  }
  if (unassisted) assert.equal(S.maxSlots, 7);
  if (S.status === 'win') wins++; else loses++;
  const avgAmmo = Math.round(S.totalVoxels / S.totalCannons);
  console.log(`Lv${String(lv).padStart(2, ' ')}: ${S.W}x${S.D}x${S.H} = ${S.totalVoxels} cubes | guns=${S.totalCannons} | ammo=${minAmmo}..${maxAmmo} (avg ${avgAmmo}) | peakBullets=${maxBulletsInAir} -> ${S.status} (${(ticks * 0.033).toFixed(1)}s)`);
}
console.log({ wins, loses });
if (loses > 0) process.exitCode = 1;
