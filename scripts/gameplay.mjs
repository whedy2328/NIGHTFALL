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
  run(`
    start(0);
    E=[targetTest(72,0)];p.w[0]=1;attack(0);
    assert.equal(B[0].col,'#ffdc42');
    coins=100;equip33(0,0,0);buildMenu();
    assert(!p.smith122);assert(!box.innerHTML.includes('onclick="workshop122()'));
    order122(null,0,0);assert.equal(coins,100);assert.equal(enchant33[0],0);
    resume();
    const findTrader122=rare=>{
      for(let x=9;x<1609;x+=16)for(let y=7;y<1607;y+=16){
        if(!merchantTile(x,y)||blocked(x*40,y*40)||(hash(x+137,y-81)<.25)!==rare)continue;
        p.x=x*40;p.y=y*40;return x+','+y;
      }
      throw Error('Missing trader');
    };
    const click122=prefix=>{
      const actions=[...box.innerHTML.matchAll(/onclick="([^"]+)"/g)].map(m=>m[1]);
      const action=actions.find(a=>a.startsWith(prefix));
      assert(action,'Missing button '+prefix);
      for(const code of actions)new Function(code);
      new Function(action)();
    };
    const k122=findTrader122(false);
    press('KeyE');assert(atTrader122(k122));assert(box.innerHTML.includes('Мастерская'));
    assert.equal(wares122(stock34.get(k122)).map(q=>q[1]).join(','),'6,12,18,20,8');
    assert(box.innerHTML.includes('20 мон.'));
    trade34(k122,0);trade34(k122,4);assert.equal(coins,100,'Do not sell wasted heals or resets');
    trade34(k122,1);trade34(k122,1);assert.equal(coins,88,'Buy an item once');
    click122('workshop122(');click122('order122(');assert.equal(coins,57);assert.equal(enchant33[0],1);
    order122(k122,0,1);assert.equal(coins,57,'Wait for confirmation');
    click122('workshop122(');assert.equal(enchant33[0],1);assert.equal(coins,57);
    order122(k122,0,1);
    const confirm122=document.getElementById('accept122');
    box.contains=el=>el===confirm122;
    confirm122.onclick();confirm122.onclick();
    assert.equal(coins,47);assert.equal(enchant33[0],0);assert.notEqual(aff33[0],0);
    box.contains=()=>false;
    stock34.get(k122).used=[0,1,2,3,4];aff33[0]=5;
    trader34(k122);order122(k122,0,1);
    assert.equal(coins,27);assert(aff33[0]>=0&&!cursed123(aff33[0]));
    resume();order122(k122,0,0);assert.equal(coins,27);
    const rare122=findTrader122(true);trader34(rare122);
    assert.equal(wares122(stock34.get(rare122))[3][1],28);
    coins=27;click122('inspect122(');assert(box.innerHTML.includes('Не хватает 1 мон.'));
    assert.equal(coins,27);trade34(rare122,3);assert.equal(coins,27);assert(!stock34.get(rare122).used.length);
    coins=28;click122('trader34(');click122('inspect122(');assert.equal(coins,28);
    assert(box.innerHTML.includes('Купить за 28 мон.'));
    click122('trade34(');assert.equal(coins,0);assert.equal(state,'gear');
    resume();coins=35;occultMenu39('17,19');occultBuy39('17,19');assert.equal(coins,35);
    coins=36;click122('occultBuy39(');assert.equal(coins,0);assert.equal(state,'gear');
    start(0);coins=41;equip33(0,0,0);
    let drops122=0;
    for(seed=1;seed<=100000;seed++)if(smithRoll122(2))drops122++;
    assert(drops122>800&&drops122<1200,'Legendary offer probability');
    p.xp=p.need;
    while(smithRoll122(2))seed++;
    level();choose(-2,3);assert(!p.smith122);assert.equal(p.level,1);
    while(!smithRoll122(2))seed++;
    level();assert.equal(p.smithOffer122,2);level();assert.equal(p.smithOffer122,2);
    choose(-2,3);assert(p.smith122);assert.equal(p.level,2);assert.equal(p.xp,0);
    buildMenu();assert(box.innerHTML.includes('onclick="workshop122()'));
    click122('workshop122(');click122('order122(');assert.equal(coins,12);assert.equal(enchant33[0],1);
    order122(null,0,0);assert.equal(coins,12,'Do not overspend');
    p.xp=p.need;level();assert(!p.smithOffer122);
    start(0);assert(!p.smith122,'No persistent crafting unlock');
  `);
  run(`
    // A hook must visibly travel to its own target. Crossing a wall or losing
    // the target breaks the chain before any damage is applied.
    start(1);const solid123=blocked;blocked=()=>false;
    p.w[18]=1;const a123=targetTest(210,0),b123=targetTest(216,15);
    E=[a123,b123];attack(18);assert.equal(p.hooks123.length,1);
    stepHooks123(.05);assert.equal(a123.hp,500);assert.equal(b123.hp,500);
    a123.y+=48;stepHooks123(.05);assert(p.hooks123[0].y>0);assert.equal(a123.hp,500);
    for(let i=0;i<8;i++)stepHooks123(.04);
    assert(a123.hp<500);assert(a123.x<210);assert.equal(b123.hp,500);
    const after123=a123.hp;
    for(let i=0;i<20;i++)stepHooks123(.05);
    assert.equal(a123.hp,after123);assert.equal(p.hooks123.length,0);
    E=[b123];attack(18);blocked=(x,y)=>x>115&&x<145;
    for(let j=0;j<20;j++)stepHooks123(.04);
    assert.equal(b123.hp,500);
    blocked=()=>false;attack(18);b123.x=W+1;stepHooks123(.05);
    assert.equal(b123.hp,500);blocked=solid123;
    // Statistical tiers, strict exclusion, per-item prices and ability changes.
    const rolls123=[0,0,0,0];
    for(let j=0;j<50000;j++){
      const old=j%16,n=rollProperty123(old);
      assert(n!==old&&!cursed123(n));rolls123[grade123(n)]++;
    }
    [.72,.22,.05,.01].forEach((n,j)=>assert(Math.abs(rolls123[j]/50000-n)<.008));
    for(let h=0;h<10;h++){
      start(h);equip33(0,0,6);equip33(2,0,2);equip33(4,0,7);equip33(30,0,3);equip33(33,0,1);
      assert.equal(gearSlots30.join(','),'0,2,4,30,33');buildMenu();assert(box.innerHTML.includes(skills123[h][1]));
      assert(box.innerHTML.includes(kits123[h][1]));
      equip33(1,0,0);assert.equal(hand123(h),2);
      assert(gearInfo123(1).includes(kits123[h][5]));
    }
    start(1);equip33(0,0,6);equip33(31,0,7);
    E=[targetTest(100,0)];beginCut116();assert(!p.cut116.thrust);const broad123=p.cut116.r;
    equip33(1,0,9);beginCut116();assert(p.cut116.thrust);assert(p.cut116.r>broad123);
    p.smith122=true;buildMenu();coins=300;
    for(const price of [8,14,22,32]){
      assert.equal(service122(0,1,null).cost,price);
      service122(0,1,null).apply();
    }
    assert.equal(service122(3,1,null).cost,8);
    equip33(6,0,6);assert.equal(reforges123[0],0);
    for(const price of [26,48,78]){
      assert.equal(service122(0,0,null).cost,price);
      order122(null,0,0);
    }
    assert.equal(coins,148);assert(!service122(0,0,null));
    // World positions are fixed before discovery. Entering a new band should
    // reveal only visited stones, and travelling must charge the previewed fare.
    start(0);assert.equal(stoneWorld123.size,9);assert.equal(stones41.size,0);
    assert(scribe123&&npc35(scribe123.x,scribe123.y));
    for(const [k,s] of stoneWorld123){
      const x=s.x/40,y=s.y/40;
      assert.equal(k,band115(x,0)+','+band115(y,1));assert(!site123(x,y));assert(clearSite123(x,y));
    }
    const home123=stoneWorld123.get('0,0'),dest123=stoneWorld123.get('1,0');
    Object.assign(p,{x:home123.x,y:home123.y});surveyTick41();assert.equal(stones41.size,1);
    Object.assign(p,{x:dest123.x,y:dest123.y});surveyTick41();assert.equal(stones41.size,2);
    const fareTest123=fare123(home123);assert(fareTest123>=12);
    coins=fareTest123-1;openStones115();travel41('0,0');assert(state==='shop');
    coins++;travel41('0,0');assert.equal(coins,0);assert.equal(p.x,home123.x);assert.equal(p.y,home123.y);
    // Each wave requires real kills. No reward for waiting out the timer.
    const find123=(predicate,offsetX,offsetY,step)=>{
      for(let x=offsetX;x<2600;x+=step)for(let y=offsetY;y<2600;y+=step)if(predicate(x,y)){
        p.x=x*40;p.y=y*40;return [x,y]
      }
      throw Error('Missing world landmark');
    };
    start(0);const siteA123=find123(obeliskAt,12,12,24);
    press('KeyE');assert(box.innerHTML.includes('ОБЕЛИСК БЕЗДНЫ'));
    acceptObelisk(...siteA123);t=1;obeliskTick();assert.equal(abyss123.wave,1);
    t=20;obeliskTick();assert.equal(abyss123.wave,1);
    const payout123=coins;
    t=curseUntil+1;obeliskTick();assert(!abyss123);assert.equal(coins,payout123);
    start(1);const siteB123=find123(obeliskAt,12,12,24);abyssMenu123(...siteB123);
    acceptObelisk(...siteB123);
    for(let w=1;w<=3;w++){
      t+=3;obeliskTick();assert.equal(abyss123.wave,w);
      for(const e of E.slice())if(e.enc123===abyss123)hit(e,1e6);
    }
    const before123=coins;obeliskTick();assert.equal(coins,before123+24);assert(!abyss123);
    assert(gearDrops30.some(a=>a.r>=2));assert(p.xp>=p.need);
    start(1);const siteS123=find123(sanctuaryTile,11,13,24);
    assert(enterSanctuary());beginExpedition(...siteS123);assert(expedition);
    p.x+=180;expeditionTick(1);assert.equal(expedition.left,18);p.x-=180;
    for(let i=0;i<18;i++){t++;expeditionTick(1)}
    assert(!expedition);assert.equal(coins,8);assert(gearDrops30.some(a=>a.r===1));
    start(0);p.x=scribe123.x*40;p.y=scribe123.y*40;press('KeyE');acceptScribe123();
    assert(hunt35);kills+=24;update(.02);
    for(let n=0;n<3;n++){p.x=hunt35.next.x;p.y=hunt35.next.y;update(.02)}
    assert(hunt35.guard);hit(hunt35.guard,1e6);assert(huntDone35&&p.page123);
    p.hp=0;end(false);assert(!p.page123&&p.hp>0&&state==='play');
    start(1);assert(!p.page123);assert(!hunt35);
    function visit124(owner,index){
      const group=owner<3?36:37, check=group===36?npc36:npc37;
      const coords=find123((x,y)=>check(x,y)&&contact124(x,y,group)===contacts124[owner],...(group===36?[9,17,29]:[13,7,31]));
      const k=coords.join(',');
      shop();assert(box.innerHTML.includes(contacts124[owner][0].toUpperCase()));
      (group===36?begin36:begin37)(k,index);resume();
      const q=rescue36||encounter37;
      assert(q&&q.job===contacts124[owner][3][index]);return q
    }
    const camp123=visit124(0,1);
    assert.equal(camp123.bags.length,3);
    for(const bag of camp123.bags){
      p.x=bag.x;p.y=bag.y;update(.02);assert(!camp123.back);
      for(let j=0;j<25;j++)requestTick124(camp123,.05)
    }
    assert(rescue36&&camp123.back);p.x=camp123.x;p.y=camp123.y;update(.02);
    assert(!rescue36&&done36.has(camp123.k));assert.equal(coins,3);assert.equal(gearDrops30.length,0);
    finishRequest124(camp123,true);assert.equal(coins,3);
    start(0);assert.equal(jobs115.length,18);
    const failed124=visit124(0,0);p.x+=300;update(.02);assert(!rescue36);
    assert(!done36.has(failed124.k));assert.equal(coins,0);
    for(let i=0;i<5;i++)for(let j=0;j<2;j++){
      start(0);const q=visit124(i,j),initial=coins;
      assert(cryptRunActive41());
      for(let step=0;step<800&&(rescue36||encounter37);step++){
        t+=.05;
        const goal=q.back?q:q.bags?.[q.found]||q;
        p.x=goal.x;p.y=goal.y;assert(!blocked(p.x,p.y));
        if(q.id==='marks')for(const e of q.marks)e.hp=0;
        if(q.id==='rush')p.afterDash123=q.burst+6;
        if(q.id==='hunt')kills=q.base+20;
        requestTick124(q,.05)
      }
      assert(!rescue36&&!encounter37&& (done36.has(q.k)||cleared37.has(q.k)),q.id);
      assert.equal(coins-initial,q.job[3]);assert.equal(gearDrops30[0]?.r??-1,q.job[4]);
      assert(!E.some(e=>e.enc123===q)&&!warnings.some(w=>w.enc123===q));
      if(q.id==='camp'){assert.equal(q.waves,4);assert(t>=18&&coins>3)}
    }
    start(0);
    const near124=nearestQuest124();assert(near124&&questButton124().includes(near124.name));
    const u124=near124.x/40,v124=near124.y/40;
    assert(npc36(u124,v124)||npc37(u124,v124));
    (npc36(u124,v124)?done36:cleared37).add(u124+','+v124);
    assert(dist(near124,nearestQuest124())>0);
    assert(!questButton124().includes('undefined'));
    const say124={nodeType:3,data:'Проклятый алтарь · 18 с'};
    setLanguage124('en');localize124(say124);
    assert.equal(say124.data,'Cursed Altar · 18s');
    assert.equal(localStorage.nightLanguage124,'en');
    assert.equal(document.documentElement.lang,'en');
    assert.equal(tr124('Летопись'),'Chronicles');
    assert.equal(tr124('ПАУЗА'),'PAUSE');
    assert.equal(tr124('3 мон. · 15% опыта'),'3 coins · 15% XP');
    for(const [name,,story,jobs] of contacts124){
      assert(!russian124.test(tr124(name+' · '+story)));
      for(const job of jobs)assert(!russian124.test(tr124(job[1]+' · '+payText124(job))));
    }
    for(const [label,desc] of jobs115)assert(!russian124.test(tr124(label+' · '+desc)));
    for(let j=0;j<20;j++)assert(!russian124.test(tr124(skillText123(j))));
    for(let j=0;j<4;j++){settingsPage92(j);assert(!russian124.test(tr124(box.innerHTML)))}
    pause94();assert(tr124(box.innerHTML).includes('Resume game'));
    const saved124=p;setLanguage124('ru');localize124(say124);
    assert(p===saved124&&state==='pause');assert.equal(say124.data,'Проклятый алтарь · 18 с');
    assert.equal(localStorage.nightLanguage124,'ru');
    resume();
    for(let id=1;id<=3;id++){
      const point={x:p.x,y:p.y,r:0,job:id,until:t+38,count:0,progress:0,next:t,home:{x:p.x,y:p.y}};
      phenomenon86=point;
      for(let j=0;j<4;j++){
        p.x=point.x;p.y=point.y;fieldStep123(point,.02);
        for(const e of E)if(e.hp>0&&e.enc123===point)hit(e,1e6);
        t+=2;if(point.progress>=2)break
      }
      assert.equal(point.progress,2);
    }
  `);
  game(source)(`
    start(1);pause94();beginDrill125(1);assert(!p.drill125);
    // Run each attack on the same open patch and move after the wind-up starts.
    const input125 = code => onkeydown({code, key: code==='Space'?' ':'й', preventDefault(){}});
    const names125 = new Set(), art125 = new Set(), attacks125 = new Set();
    start(1); t=1; spawn=500;
    const floor125=blocked;
    const curve=bossOrder.map(bossVitality125);
    assert(curve.every((hp,i)=>!i||curve[i-1]<hp));
    difficulty=0;assert(bossVitality125(4)<curve.at(-1));difficulty=1;
    mode=3;assert(bossVitality125(4)<curve.at(-1));mode=0;
    blocked=()=>false;
    for(const id of bossOrder){
      enemy(id);const boss=E.find(e=>e.boss===id);
      Object.assign(boss,{x:-145,y:0,cd:0});
      names125.add(newBoss[id][0]);art125.add(newBoss[id][2].join(''));
      for(let phase=1;phase<=(id===4?3:2);phase++){
        boss.hp=boss.max*[1,1,.48,.21][phase];
        for(let turn=0;turn<2;turn++){
          E=[boss];B=[];warnings=[];p.x=p.y=0;p.hp=p.max;p.hurt=0;
          Object.assign(boss,{x:-145,y:0,cd:0,run125:null,rest125:0,beams125:null});
          assert(bossStep125(boss,145,.01));
          const q=boss.plan125;
          assert.equal(q.phase,phase);attacks125.add(q.title);
          assert(q.total>=.75);
          const emitted=[];
          const print=(s,x,y)=>{assert(Number.isFinite(x+y));emitted.push(s)};
          preview125(boss,print);assert(emitted.length>0);
          bossArt125(boss,print);
          const frozen=JSON.stringify([q.shots,q.rays,q.marks,q.charge]);
          p.y=140;bossStep125(boss,200,q.total-.02);
          assert.equal(JSON.stringify([q.shots,q.rays,q.marks,q.charge]),frozen);
          assert(!B.length&&!warnings.length);assert.equal(p.hp,p.max);
          bossStep125(boss,200,.03);
          assert(!boss.plan125);assert.equal(B.length,q.shots.length);
          for(let j=0;j<B.length;j++){
            const b=B[j],spec=q.shots[j];
            assert.equal(b.boss125,boss);assert.equal(b.x,spec.x);
            assert(Math.abs(b.vx-spec.speed*Math.cos(spec.a))<1e-6);
            assert(Math.abs(b.vy-spec.speed*Math.sin(spec.a))<1e-6);
          }
          assert.equal(warnings.length,q.marks.length);
          for(let j=0;j<q.marks.length;j++){
            const m=q.marks[j],w=warnings[j];
            assert(w.x===m.x&&w.y===m.y&&w.r===m.r&&w.boss125===boss);
          }
          if(q.charge){
            for(let j=0;j<30&&boss.run125;j++)bossStep125(boss,150,.025);
            assert(!boss.run125&&boss.rest125>t);assert.equal(p.hp,p.max);
            assert.equal(boss.x,q.charge.x+q.charge.length*q.charge.dx);
          }
          if(id===1&&turn===1)assert.equal(B.length,9+phase*3-2);
        }
      }
    }
    assert.equal(names125.size,8);assert.equal(art125.size,8);assert.equal(attacks125.size,16);
    blocked=(x,y)=>x>=60&&x<100;
    const ray=line125(0,0,0,250);
    assert(ray.length<60&&inLine125(ray,{x:40,y:8},18));
    assert(!inLine125(ray,{x:108,y:0},18));
    assert(!inLine125(ray,{x:32,y:20},18));
    blocked=()=>false;
    // Companions flank a large target without piling on its face.
    start(3);spawn=500;enemy(1);const anchor125=E[0];
    Object.assign(anchor125,{x:185,y:0,hp:1e6,max:1e6});
    allies=Array.from({length:8},(_,phase)=>({x:0,y:0,cd:0,phase}));
    for(let i=0;i<180;i++){t+=.02;updateAllies(.02)}
    assert(anchor125.hp<anchor125.max);
    for(const a of allies){
      assert(dist(a,anchor125)>60&&dist(a,anchor125)<85);
      for(const b of allies)if(a!==b)assert(dist(a,b)>30);
    }
    // The full dash may cross several projectiles. Only the first gives a counter.
    for(const hz of [20,60,144]){
      start(0);spawn=500;skill=6;p.w.fill(0);
      enemy(1);Object.assign(E[0],{x:210,y:0,cd:8});
      input125('Space');
      for(const x of [51,60,81])shoot(x,0,Math.PI,180,13,'red',true);
      for(let j=0;j<Math.ceil(.19*hz);j++)update(1/hz);
      assert.equal(p.counters125,1);assert.equal(p.hp,p.max);
      assert.equal(B.filter(b=>b.counter125).length,1);
      assert(!B.some(b=>b.hostile));assert(skill>4.7&&skill<4.82);
    }
    blocked=floor125;
    start(1);spawn=500;skill=.4;enemy(1);
    const stray={boss125:E[0],life:.5,d:10};E[0].x=p.x+W;dashBlock125(stray);
    assert.equal(stray.life,0);assert.equal(B.length,0);assert.equal(skill,0);
    // An event gets to finish before a scheduled boss can join.
    start(1);spawn=500;trial={until:172,left:8};t=121;
    update(.02);assert(!E.some(e=>e.boss));trial=null;
    update(.02);assert(E.some(e=>e.boss===1));
    const first125=E.find(e=>e.boss);
    Object.assign(first125,{x:p.x,y:p.y});
    assert(dist(gearPoint125(first125),first125)>=45);
    const attack125=planBoss125(first125);
    releaseBoss125(first125,attack125);
    hit(first125,1e8);assert(chests.some(c=>c.echo125===1));
    assert(!lore111.y1);assert(lore111.b1);
    assert(!pages111()[4].rows.some(row=>row.includes(echoes125[1][1])));
    update(.02);assert.equal(p.echo125,1);
    assert(pages111()[4].rows.some(row=>row.includes(echoes125[1][1])));
    assert(lore111.y1&&!lore111.y2);assert(!B.some(b=>b.boss125===first125));
    gainEcho125(1);assert.equal(p.echoes125.length,1);
    gainEcho125(2);assert.equal(p.echo125,1);
    buildMenu();assert(box.innerHTML.includes('selectEcho125(2)'));
    selectEcho125(7);assert.equal(p.echo125,1);
    selectEcho125(2);assert.equal(p.echo125,2);resume();
    triggerEcho125(true);assert(p.ward125>t);
    buildMenu();selectEcho125(1);assert(!p.ward125);
    start(0);assert(!p.echo125&&!p.echoes125&&lore111.y1);
    // Exercise every echo with live objects, including the endless-only final drop.
    for(const id of bossOrder){
      start(1);p.w.fill(0);spawn=500;t=2;
      enemy();const enemy125=E[0];
      Object.assign(enemy125,{x:p.x+70,y:p.y,hp:500,max:500,speed:0});
      gainEcho125(id);p.hp-=25;
      const hp=p.hp;
      if(id===4)shoot(p.x+40,p.y,Math.PI,100,10,'red',true);
      if(id===1)input125('KeyQ');
      else triggerEcho125([2,3,5,8].includes(id));
      drawEcho125((s,x,y)=>assert(Number.isFinite(x+y)));
      stepEcho125();
      if(id===1)assert(B.some(b=>b.echo125));
      if(id===2){
        shoot(p.x,p.y,0,0,10,'red',true);
        update(.01);assert(!p.ward125);assert.equal(p.hp,hp);
        shoot(p.x,p.y,0,0,10,'red',true);update(.01);assert(p.hp<hp);
      }
      if(id===3){assert.equal(B.length,0);t+=.71;stepEcho125();stepEcho125();assert.equal(B.filter(b=>b.echo125).length,3)}
      if(id===4)assert(B[0].life===0&&p.hurt>=2);
      if(id===5)assert(enemy125.slow>t);
      if(id===6)assert(enemy125.stasis120>t&&enemy125.hp<500);
      if(id===7)assert(p.hp===hp+2&&enemy125.hp<500);
      if(id===8){assert.equal(enemy125.hp,500);t+=.81;stepEcho125();assert(enemy125.hp<500)}
    }
    setLanguage124('en');
    for(const id of bossOrder){
      gainEcho125(id);
      for(const piece of [...bosses125[id].slice(0,6),...echoes125[id]])assert(!russian124.test(tr124(piece)),piece);
    }
    assert(!russian124.test(tr124(echoPanel125())));
  `);
  game(source,true)(`
    assert(sandbox119);
    start(1);pause94();drillMenu125();
    assert(box.innerHTML.includes('beginDrill125(4)'));
    assert.equal(p.w.filter(n=>n===5).length,20);
    const originalFloor=blocked;
    blocked=()=>false;
    beginDrill125(4);
    const drill=p.drill125,foe=drill.enemy;
    allies=[{x:0,y:0,cd:0,phase:0}];updateAllies(.05);assert.equal(allies[0].x,0);
    hit(foe,1e9);assert.equal(foe.hp,foe.max);
    assert.equal(state,'play');
    const seenPhases=[];
    for(let i=0;i<720&&p.drill125;i++){
      update(.05);
      if(foe.plan125&&seenPhases.length<foe.turn125)seenPhases.push(foe.plan125.phase);
    }
    blocked=originalFloor;
    assert.equal(seenPhases.join(','),'1,1,2,2,3,3');
    assert.equal(p.drill125,null);
    assert(!E.includes(foe)&&!B.some(b=>b.boss125===foe)&&!warnings.some(w=>w.boss125===foe));
    assert(!chests.length&&!bosses.length);
    assert(p.log115[0].includes('Парирования'));
    pause94();beginDrill125(5);assert(p.drill125);
    pause94();finishDrill125();assert(!p.drill125);
    assert.equal(p.w.filter(n=>n===5).length,20);
    start(0);assert.equal(p.echoes125.length,8);assert(p.smith122);assert.equal(p.w.filter(n=>n===5).length,20);
    assert.equal(relics.length,relicNames.length);
    assert(!aff33.some(cursed123));
    buildMenu();order122(null,0,1);
    const reforgeMythic=document.getElementById('accept122');
    box.contains=el=>el===reforgeMythic;
    reforgeMythic.onclick();assert(!mythic69(0));assert.equal(enchant33[0],0);
    for(let i=0;i<3;i++)order122(null,0,0);
    forge66();assert(box.innerHTML.includes('awaken67(0)'));
    awaken67(0);awaken67(0);assert(mythic69(0));
    assert.equal(localStorage.nightCoins,'17');assert(!localStorage.nightLore111);
  `);
  console.log('Movement, targeting, combat, bosses, parries, echoes, progression, merchant, crafting, class gear, hooks, landmarks, quests, Russian/English and sandbox tests passed.');
}
