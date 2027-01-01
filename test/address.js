// the address bar, reloads, and links out of a second valley. Needs Playwright:  NODE_PATH=… node test/address.js
const{chromium}=require('playwright'),path=require('path'),U='file://'+path.resolve(__dirname,'../index.html');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader']});let bad=0;const er=[];
const ok=(c,l,x)=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',l,x===undefined?'':typeof x==='string'?x:JSON.stringify(x))};
const tab=async ctx=>{const pg=await ctx.newPage();pg.on('pageerror',e=>er.push(String(e.stack).slice(0,300)));return pg};
const ready=pg=>pg.waitForFunction('window.__ready&&G&&!GROWING',null,{timeout:120000});
const st=pg=>pg.evaluate(()=>({h:location.hash,seed:G.seed,path:G.path,pace:G.pace,cyc:G.cyc,T:Math.round(T*10)/10,town:G.town,prev:G.prev&&G.prev.town,n:G.E.length,cur:READING?READ_.cur:'',title:READING?document.getElementById('wTitle').textContent:''}));
const A=await b.newContext({viewport:{width:1100,height:700}});let pg=await tab(A),s;
// a bare address stays bare, and carries on where it was
await pg.goto(U);await ready(pg);s=await st(pg);ok(s.h===''&&s.seed===5,'bare address stays bare',s.h);
await pg.evaluate(()=>{setPause(true);jump(1733)});await pg.reload();await ready(pg);s=await st(pg);ok(Math.abs(s.T-1733)<1,'and a reload carries on',s.T);
// another future: the address follows
await pg.evaluate(()=>{setPause(true);jump(1990);futDialog(false)});await pg.click('.futs button[data-k="garden"]');await pg.waitForFunction("G.path==='garden'",null,{timeout:60000});s=await st(pg);ok(s.h==='#5.garden.steady.1990','another future changes the address',s.h);
// years pass, then a reload
await pg.evaluate(()=>{jump(2100)});await pg.reload();await ready(pg);s=await st(pg);ok(s.path==='garden'&&Math.abs(s.T-2100)<1,'a reload comes back to the year it was, not the year in the address',s);
// the same link in another tab means the year it says
let p2=await tab(A);await p2.goto(U+'#5.garden.steady.1990');await ready(p2);s=await st(p2);ok(Math.floor(s.T)===1990,'the same link in a new tab opens the year it says',s.T);await p2.close();
// run over the end into the second valley
await pg.evaluate(()=>{jump(G.EB[9]-3);setPause(false);setSpeed(.3)});await pg.waitForFunction('NEXT&&NEXT.W',null,{timeout:120000});await pg.evaluate(()=>{setSpeed(8);setWatch(false)});await pg.waitForFunction('G.cyc===2',null,{timeout:120000});await pg.evaluate(()=>setPause(true));s=await st(pg);const two=s;ok(/^#\d+\.\w+\.\w+\.\d+\.2\.5\.garden\.steady$/.test(s.h),'the second valley has an address that says what came before it',s.h);
const rel=await pg.evaluate(()=>{const e=G.E.filter(e=>e&&e.ty==='relic');jump(G.EB[6]);READ_.open('e'+e[1].id);return{n:e.length,id:'e'+e[1].id,tx:document.getElementById('pg').textContent.replace(/\s+/g,' ').slice(0,200)}});s=await st(pg);const link=s.h;ok(rel.n>5,'things from the first valley turn up in the second',rel);
await pg.reload();await ready(pg);await pg.waitForFunction('READING',null,{timeout:5000});s=await st(pg);ok(s.cyc===2&&s.seed===two.seed&&s.n===two.n&&s.cur===rel.id,'a reload stays in the second valley, on the same page',s);
await pg.evaluate(()=>{READ_.close();jump(1980);futDialog(false)});const other=two.path==='tide'?'ash':'tide';await pg.click(`.futs button[data-k="${other}"]`);await pg.waitForFunction(`G.path==='${other}'`,null,{timeout:60000});s=await st(pg);ok(s.cyc===2&&s.prev===two.prev,'another future of the second valley is still the second valley',s);
// somebody else opens the link
const B=await b.newContext({viewport:{width:390,height:800}});const q=await tab(B);const seen=new Set();await q.goto(U+link);const lt=setInterval(async()=>{try{seen.add(await q.evaluate(()=>document.getElementById('ldt').textContent.replace(/[\d,]+/g,'#')))}catch(e){}},60);await ready(q);clearInterval(lt);await q.waitForFunction('READING',null,{timeout:5000});s=await st(q);const tx=await q.evaluate(()=>document.getElementById('pg').textContent.replace(/\s+/g,' ').slice(0,200));ok(s.cyc===2&&s.n===two.n&&tx===rel.tx,'somebody else opens that link and reads the same page',s);console.log('     while it grew:',[...seen].slice(0,4).join(' / '));
// bad addresses
for(const h of['#5.neon.steady.1990/%','#5.zzz.qqq.99999/p99999999','#hello','#5.neon.steady.1990.2.zz.neon.steady','#0','#820527246.enough.steady.1700/e999999','#5..','#5.neon.steady.1990/%3Cimg%20src=x%20onerror=window.__x=1%3E']){const C=await b.newContext();const r=await tab(C);const n=er.length;await r.goto(U+h);await ready(r);await r.waitForTimeout(150);s=await st(r);const x=await r.evaluate(()=>window.__x);ok(er.length===n&&!x&&s.T>=1400,'survives '+h,[s.seed,s.path,Math.floor(s.T),s.cur,s.title]);await C.close()}
console.log(er.length?er:'no page errors',bad,'bad');await b.close();process.exit(bad||er.length?1:0)})();
