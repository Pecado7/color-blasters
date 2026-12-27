// Безголовый прогон логики: заглушки DOM + простой бот
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
const ctxStub = new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => {}), set: (t, k, v) => (t[k] = v, true) });
const el = () => ({ textContent: '', style: {}, classList: { add() {}, remove() {} }, addEventListener() {}, appendChild() {}, set innerHTML(v) {}, getContext: () => ctxStub, width: 0, height: 0 });
const els = {};
const store = {};
const sandbox = {
  document: { getElementById: id => els[id] || (els[id] = el()), createElement: el },
  window: { innerWidth: 400, innerHeight: 800, devicePixelRatio: 1, addEventListener() {} },
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => store[k] = v },
  navigator: {}, performance: { now: () => 0 }, requestAnimationFrame() {}, setTimeout: (f) => 0, Math, console,
};
sandbox.window.__proto__ = sandbox;
vm.createContext(sandbox);
vm.runInContext(src.replace('window.__cb', 'globalThis.__cb'), sandbox);
const cb = sandbox.__cb;

// бот, имитирующий клики: функции из замыкания недоступны, поэтому повторяем логику запуска
function visibleColors(S) {
  const set = new Set();
  for (const side of ['B', 'T']) for (let k = 0; k < S.W; k++) hit(S, side, k, set);
  for (const side of ['L', 'R']) for (let k = 0; k < S.H; k++) hit(S, side, k, set);
  return set;
}
function hit(S, side, k, set) {
  const g = S.grid;
  if (side === 'B') { for (let y = S.H - 1; y >= 0; y--) if (g[y][k] > 0) return set.add(g[y][k]); }
  else if (side === 'T') { for (let y = 0; y < S.H; y++) if (g[y][k] > 0) return set.add(g[y][k]); }
  else if (side === 'R') { for (let x = S.W - 1; x >= 0; x--) if (g[k][x] > 0) return set.add(g[k][x]); }
  else { for (let x = 0; x < S.W; x++) if (g[k][x] > 0) return set.add(g[k][x]); }
}

let results = { win: 0, lose: 0, stuck: 0 };
const N = +process.argv[2] || 40;
for (let lv = 0; lv < N; lv++) {
  cb.loadLevel(lv);
  const S = cb.S;
  // проверка баланса зарядов
  const cnt = {}, ammo = {};
  S.grid.forEach(r => r.forEach(v => v && (cnt[v] = (cnt[v] || 0) + 1)));
  S.lanes.flat().forEach(c => ammo[c.color] = (ammo[c.color] || 0) + c.ammo);
  for (const k in cnt) if (cnt[k] !== ammo[k]) throw new Error(`lv${lv} ammo mismatch color ${k}`);
  // симулируем через события: подменяем вызов pointerdown нельзя — используем внутренний update через кадры
  let steps = 0; const ncan = S.lanes.flat().length;
  while (S.status === 'play' && steps < 20000) {
    steps++;
    // бот: каждые 0.2с пытается запустить подходящую пушку
    if (steps % 4 === 0 && S.belt.length < 5 && !S.belt.some(b => b.s < 1.3)) {
      const vis = visibleColors(S);
      let pick = null;
      S.slots.forEach((c, i) => { if (!pick && c && vis.has(c.color)) pick = { kind: 'slot', i }; });
      S.lanes.forEach((l, i) => { if (!pick && l[0] && vis.has(l[0].color)) pick = { kind: 'lane', i }; });
      if (!pick && S.belt.length === 0) {
        const i = S.lanes.findIndex(l => l.length);
        if (i >= 0 && S.slots.includes(null)) pick = { kind: 'lane', i };
        else { const j = S.slots.findIndex(c => c); if (j >= 0) pick = { kind: 'slot', i: j }; }
      }
      if (pick) {
        let c;
        if (pick.kind === 'lane') c = S.lanes[pick.i].shift(); else { c = S.slots[pick.i]; S.slots[pick.i] = null; }
        S.belt.push({ c, s: 0, last: 0, fx: 0, fy: 0, age: 0, recoil: 0 });
      }
    }
    cb.tick(0.05);
  }
  if (S.status === 'win') results.win++; else if (S.status === 'lose') results.lose++; else results.stuck++;
  console.log(`lv${lv + 1} ${S.W}x${S.H} cells=${S.total} cannons=${ncan} lanes=${S.lanes.length} -> ${S.status} (${(steps * 0.05).toFixed(0)}s)`);
}
console.log(results);
