// Run the actual inline game against a minimal, in-memory DOM. No browser APIs
// are patched in index.html. Canvas pixels and layout are tested separately.
import { createContext, Script } from 'node:vm';
import assert from 'node:assert/strict';

function game(source, sandbox = false) {
  const noop = () => {};
  const elements = new Map();
  const context2d = { lineWidth: 0 };
  function element(tag = 'div') {
    return {
      tagName: tag.toUpperCase(), style: { setProperty: noop }, firstElementChild: {},
      width: 560, height: 320, clientWidth: 900, children: [], textContent: '', innerHTML: '',
      append(...nodes) { this.children.push(...nodes); },
      appendChild(node) { this.append(node); },
      prepend: noop, insertBefore: noop, after: noop, remove: noop,
      insertAdjacentHTML(pos, text) { this.innerHTML += text; },
      replaceChildren() { this.children = []; },
      getContext: () => context2d, querySelectorAll: () => [],
      querySelector(sel) {
        return ['.heroes80', '.nav91', 'h1', '.menu50', '.guide94'].includes(sel) ? null : element();
      },
      setAttribute: noop, getAttribute: () => '', removeAttribute: noop,
      addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
      dataset: {}, getBoundingClientRect: () => ({ top: 500, left: 0, width: 150, height: 50 }),
      contains: () => false
    };
  }
  function lookup(key) {
    if (!elements.has(key)) elements.set(key, element());
    return elements.get(key);
  }
  function storage() {
    return {
      getItem(k) { return this[k] ?? null; },
      setItem(k, v) { this[k] = String(v); },
      removeItem(k) { delete this[k]; }
    };
  }
  const localStorage = storage(), sessionStorage = storage();
  localStorage.nightCoins = '17';
  if (sandbox) sessionStorage.nightSandbox119 = '1';
  const world = createContext({
    assert, performance, innerHeight: 720, innerWidth: 1280, devicePixelRatio: 1,
    navigator: { getGamepads: () => [] },
    document: {
      body: element(), documentElement: element(), querySelector: lookup,
      querySelectorAll: () => [], getElementById: id => lookup('#' + id),
      createElement: element, addEventListener: noop
    },
    localStorage, sessionStorage, location: { reload: noop },
    requestAnimationFrame: noop, matchMedia: () => ({ matches: false, addEventListener: noop }),
    addEventListener: noop, setInterval: noop, setTimeout: noop, clearTimeout: noop,
    HTMLInputElement: class {}, AudioContext: class { resume() {} }
  });
  world.window = world;
  const run = (code, filename = 'gameplay-tests') =>
    new Script(code, { filename }).runInContext(world, { timeout: 10000 });
  run('let randomSeedTest = 42; Math.random = () => ((randomSeedTest = (Math.imul(randomSeedTest,1664525)+1013904223)>>>0)/4294967296)');
  run(source, 'index.html');
  run('tone=()=>{}; guideSkip94=true; music=false;');
  return run;
}

export function checkGameplay(source) {
  const run = game(source);
  run(`
    const press = code => onkeydown({code, key: code.startsWith('Key') ? 'ц' : code==='ShiftLeft'?'Shift':code, preventDefault(){}});
    const near = (a,b) => assert(Math.abs(a-b)<1e-6, a+' != '+b);
    const signature = () => {
      const rows = [];
      hero112((str,x,y) => rows.push([str, Math.round(x-p.x), Math.round(y-p.y)]));
      return JSON.stringify(rows);
    };
    assert(!sandbox119);
    for(let i=0;i<10;i++){
      start(i);
      assert.equal(state,'play');
      assert.equal(p.w.filter(Boolean).length,1);
      const views = new Set();
      for(const [d,codes] of ['D','DS','S','AS','A','AW','W','DW'].entries()){
        keys={}; p.x=p.y=0; p.gait112=0;
        for(const letter of codes) press('Key'+letter);
        walk120(.05,160);
        assert.equal(p.facing120,d);
        near(p.x,8*Math.cos(d*Math.PI/4)); near(p.y,8*Math.sin(d*Math.PI/4));
        views.add(signature());
        keys={}; walk120(.05,160); assert.equal(p.facing120,d);
      }
      assert.equal(views.size,8,'Hero '+i+' needs eight distinct views');
      p.xp=p.need;level();
      assert(offer.every(o=>o.i>=20||allowed116(o.i)));
      assert(offer.some(o=>o.i<20&&p.w[o.i]===0));
      const pick=offer[0];choose(pick.i,pick.r);choose(pick.i,pick.r);
      assert.equal(p.level,2);
      for(let j=0;j<90;j++)update(1/30);
      assert(Number.isFinite(p.hp)&&Number.isFinite(p.x)&&Number.isFinite(p.y));
      menu();
    }
    start(1);
    pointer91=12;move91={x:-.65,y:-.74};walk120(.01,160);
    assert.equal(p.facing120,5);
    pointer91=null;padMove97={x:.9,y:-.7};walk120(.01,160);
    assert.equal(p.facing120,7);padMove97={x:0,y:0};
    press('ArrowUp');walk120(.01,160);assert.equal(p.facing120,6);
    E=[{x:p.x+50,y:p.y,hp:500}];beginCut116();assert(p.cut116);
    assert.equal(p.facing120,6,'Auto-attacks should not turn a walking hero');
    const walls=blocked;blocked=()=>false;
    for(const hz of [20,30,60,120,165]){
      start(1);p.x=p.y=0;
      press('KeyW');press('KeyD');press('ShiftLeft');
      keys={};
      for(let i=0;i<hz;i++)walk120(1/hz,160);
      near(Math.hypot(p.x,p.y),620*.19);near(p.x,-p.y);
      G=[{x:p.x-74,y:p.y,v:3}];p.xp=0;keys={d:true};
      for(let j=0;j<hz&&!G[0].got;j++){walk120(1/hz,220);collect120(1/hz,220)}
      assert.equal(p.xp,3,'A running hero must collect the gem at '+hz+' Hz');
    }
    p.x=p.y=0;G=[{x:-80,y:0,v:1}];blocked=(x,y)=>x>-60&&x<-20;
    for(let n=0;n<40;n++)collect120(.05,160);
    assert(!G[0].got&&G[0].x<=-60);
    blocked=walls;
    start(0);t=120;update(.02);assert.equal(E.filter(e=>e.boss).length,1);
    t=300;update(.02);assert.equal(E.filter(e=>e.boss).length,1);
    const boss=E.find(e=>e.boss);hit(boss,1e8);update(.02);
    assert.equal(E.filter(e=>e.boss).length,0);
    t+=9;update(.02);assert.equal(E.filter(e=>e.boss).length,1);
  `);
  run(`
    start(0);
    const targetTest=(x,y)=>({x:p.x+x,y:p.y+y,hp:500,max:500,kind:0,cd:5,flash:0});
    for(const rank of [0,1,5]){
      camera117(rank);
      const above=targetTest(0,-H/2-1),below=targetTest(0,H/2+1);
      const right=targetTest(W/2+1,0),left=targetTest(-W/2-1,0);
      E=[above,below,left,right];
      assert.equal(nearest(p.x,p.y),null);
      p.w.fill(1);p.cd.fill(0);autoFire121(.02);
      assert.equal(B.length+fields.length+mines.length+extraZones.length,0);
      assert(p.cd.every((v,i)=>i===5||v===0));
      const edge=targetTest(W/2-1,H/2-1);
      E.push(edge);
      assert.equal(nearest(p.x,p.y),edge);
      assert.equal(nearestWithin53({x:above.x,y:above.y+4},190,new Set()),null);
      p.w.fill(0);p.w[0]=1;autoFire121(.02);
      assert.equal(B.length,1);assert(B[0].vx>0&&B[0].vy>0);
      B=[];
    }
    camera117(0);
    const far=targetTest(0,390),inside=targetTest(480,0);
    E=[far,inside];p.w.fill(0);p.w[14]=p.w[16]=1;p.cd.fill(0);
    autoFire121(.02);assert.equal(B.length,1);assert.equal(fields.length,1);
    near(B[0].vy,0);assert.equal(fields[0].x,inside.x);
    camera117(2);
    assert.equal(nearest(p.x,p.y),far);
    camera117(0);
    E=[targetTest(0,350),far];p.w.fill(0);p.w[3]=1;p.cd.fill(0);
    autoFire121(.02);assert(E[0].hp<500);assert.equal(far.hp,500);
    menu();
  `);
  game(source,true)(`
    assert(sandbox119);
    start(0);assert.equal(p.w.filter(n=>n===5).length,20);
    assert.equal(relics.length,relicNames.length);
    assert.equal(localStorage.nightCoins,'17');assert(!localStorage.nightLore111);
  `);
  console.log('Movement, targeting, combat, progression and sandbox tests passed.');
}
