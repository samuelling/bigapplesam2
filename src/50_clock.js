/* ============================================================
   Growing a valley, and the clock that runs it.
   ============================================================ */
const $=id=>document.getElementById(id);
const canStore=(()=>{try{localStorage.setItem('bas2t','1');localStorage.removeItem('bas2t');return true}catch(e){return false}})();
const store=(k,v)=>{if(!canStore)return null;try{if(v===undefined)return JSON.parse(localStorage.getItem('bas2.'+k));localStorage.setItem('bas2.'+k,JSON.stringify(v))}catch(e){}return null};
/* the same, but only for this tab: it lasts through a reload, and a link opened somewhere else never sees it */
const sess=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem('bas2.'+k));sessionStorage.setItem('bas2.'+k,JSON.stringify(v))}catch(e){}return null};
/* what the Mac screen saver asked for, or null on the web (see 58_saver.js) */
const SAVER=typeof window!=='undefined'&&window.BAS2_SAVER||null;
/* Something to do in a moment. It waits for a frame, not for the browser's own timers: a screen saver's page can be taken for hidden, and
   then those all but stop. */
const WAITING=[],after=(sec,f)=>{WAITING.push([NOW+sec,f])};
function runWaiting(){if(!WAITING.length)return;const due=WAITING.filter(w=>NOW>=w[0]);if(!due.length)return;for(const w of due)WAITING.splice(WAITING.indexOf(w),1);for(const w of due)w[1]()}
let SPD=.3,PAUSE=false,READING=false,GROWING=null,NEXT=null,WSEED=5,WPATH='',WPACE='';
/* the history is worked out a few years at a time, so the page never freezes */
function grow(seed,cyc,prev,opt,onYear,done,budget=26){let stop=false;const W=newWorld(seed,cyc,prev,opt);const it=annals(W),later=SAVER?f=>after(0,f):setTimeout;if(SAVER)budget=budget>12?400:5;const step=()=>{if(stop)return;const a=performance.now();let z;do{z=it.next()}while(!z.done&&performance.now()-a<budget);if(z.done){W.ET=W.E.filter(Boolean).map(e=>e.id).sort((p,q)=>W.E[p].t-W.E[q].t);done(W);return}if(onYear)onYear(W,z.value);later(step,budget>12?0:24)};later(step,10);return{stop(){stop=true}}}
function showLoad(W,y,before){$('ldy').textContent=Math.floor(y||W.EB[0]);$('ldb').style.width=Math.round(clamp((y-W.EB[1])/(W.EB[8]-W.EB[1]),0,1)*100)+'%';$('ldt').textContent=`${before?'The valley before this one · ':''}${ERANAME[eraK(W,y||W.EB[0])]}${W.P.length>40?` · ${W.P.length.toLocaleString('en-US')} lives so far`:''}`}
/* put a finished valley on the screen */
function enter_(W,t){G=W;T=t;RYEAR=null;WSEED=W.seed;WPATH=W.path;WPACE=W.pace;makeSky(W.sky);FXS=[];liveAt=-1e9;extAt=-1e9;CCOL.clear();LOOKS.clear();ARTC.clear();bufF=-1;bufBox=null;seekEvents(t);DIR.reset();tlDirty=1}
function begin(seed,o={},t,then){if(o.prev)dated(o.prev);if(GROWING)GROWING.stop();if(NEXT&&NEXT.stop)NEXT.stop();NEXT=null;$('load').classList.remove('off');$('load').hidden=false;if(o.soft)$('load').style.background='#03040bcc';const t0=performance.now();
  /* a later valley has the one before it in the ground. A link only says which one that was, so that one is grown first */
  if(o.up&&!o.prev){GROWING=grow(o.up.seed,o.cyc-1,null,{path:o.up.path,pace:o.up.pace||undefined,from:o.up.from||undefined,line:o.up.line},(W,y)=>showLoad(W,y,1),W=>begin(seed,{...o,prev:leftovers(W)},t,then));return}
  GROWING=grow(seed,o.prev?o.cyc:1,o.prev||null,{path:o.path||undefined,pace:o.pace||undefined},showLoad,W=>{GROWING=null;const first=!G;let at=t===undefined||t===null?REAL?(W.EB[4]+W.EB[5])/2/* in the city: in real time it would be an empty forest for years */:W.EB[1]-6:t;if(at<W.EB[0]&&W.sh)at+=W.sh;/* from when every valley began in 1500 again */at=clamp(at,W.EB[0],W.EB[9]-1);enter_(W,at);const a=autoCam(T);if(first||o.jump!==0){cam.s=a.s;cam.x=a.x;cam.y=a.y;fly=null;clampCam()}$('load').classList.add('off');setTimeout(()=>{$('load').hidden=true},1200);if(first&&hands.mini){/* as it was left; on a screen with no room for it, an icon */const m=store('mini');hands.mini(m===null?innerHeight<560:!!m,1)}poke();DIR.hold=NOW+16;/* the whole valley first, before anything closer */window.__ready=Math.round(performance.now()-t0);if(!first)hash_();save_();if(then)then(W)})}
/* When the forest has come all the way back, something else is founded in it. The year goes on from where it was. */
function nextCycle(){if(NEXT&&NEXT.W){const W=NEXT.W,q=W.prev;NEXT=null;enter_(W,Math.max(W.EB[0],T));if(location.hash)hash_();save_();if(typeof READ_!=='undefined')READ_.clear();say_(`<b>${Math.floor(T)}</b> The forest again. That was ${esc(q.town)}${q.born?`. It was here for ${q.gone-q.born} years`:''}.`,'',9);return true}return false}
function prepNext(){if(NEXT||!G||T<G.EB[8]-20)return;const W0=G;NEXT={};const h=grow(nextSeed(W0.seed),W0.cyc+1,leftovers(W0),{pace:WPACE,path:SAVER&&PATHS[SAVER.future]?SAVER.future:undefined},null,W=>{if(G===W0)NEXT={W};else NEXT=null},6);NEXT.stop=h.stop}
let tlDirty=1,lastSave=0;const save_=()=>{if(!G||SAVER)return;/* in real time: which year here goes with this one (r), so that it is the right day when somebody comes back to it */const t=(REAL?Math.floor:Math.round)(T*10)/10,r=REAL&&RYEAR!==null?RYEAR:undefined;store('last',{s:G.seed,f:G.path,p:G.pace,t,r,c:G.cyc,b:G.prev||undefined});sess('at',{h:location.hash,t,r})};
const sameUp=(u,b)=>u.seed===b.seed&&u.path===b.path&&(!u.pace||u.pace===b.pace)&&(!u.from||u.from===b.from)&&(!u.line.length||u.line.join()===(b.line||[]).join());
/* what was on the screen last time, if that is what the address asks for (or if it asks for nothing) */
function last_(h){const l=store('last');if(!l||!l.s)return null;const b=l.c>1&&l.b&&Array.isArray(l.b.relics)?dated(l.b):null;if(h&&(h.seed!==l.s||h.path&&h.path!==l.f||h.pace&&h.pace!==l.p||(h.cyc||1)!==(b?l.c:1)||h.up&&b&&!sameUp(h.up,b)))return null;return{seed:l.s,path:l.f,pace:l.p,t:l.t,r:l.r,cyc:b?l.c:1,prev:b}}
/* one frame of time */
function tick(now,dt){if(REAL)realTick(now);else{const slow=DIR.slow();let v=PAUSE||READING||!G?0:SPD*slow;SPDNOW=v;if(v>0){const t1=T+dt*v;stepEvents(t1);T=t1;if(T>=G.EB[9]-.5){if(!nextCycle()){T=G.EB[9]-.5;SPDNOW=0}}}}prepNext();if(now-lastSave>6){lastSave=now;save_()}}
function jump(t){if(!G)return;T=clamp(t,G.EB[0],G.EB[9]-.6);if(REAL)realJump();seekEvents(T);liveAt=-1e9;extAt=-1e9;FXS=[];DIR.reset();tlDirty=1;if(READING)READ_.fresh()}
/* ---------- the strip of years ---------- */
const TLC={f:'#1f4a2e',v:'#6a5a34',t:'#7a4a34',s:'#5a4450',c:'#4a4a86',m:'#3a6a9a',y:'#a82a86',k:'#4a4440',g:'#3a8a52',h:'#4a6a46',w:'#1f7a92',z:'#8a86a8',x:'#3a3a44',e:'#a8743a'};
let tlBg=null;
/* the same strip in whole dots, for the old cards */
const TL4={f:1,v:2,t:3,s:2,c:1,m:3,y:2,k:-2,g:1,h:-1,w:1,z:3,x:-3,e:3};
function drawTLlow(){const c=$('tl'),x=c.getContext('2d'),w=Math.round(c.clientWidth/SKIN.u),h=Math.round(c.clientHeight/SKIN.u),W=G;if(!W)return;if(w<20){tlDirty=1;return}if(c.width!==w||c.height!==h){c.width=w;c.height=h}const Fw=few(),C=LOW.colors===4,K=Fw?pal[0]:'#000000',X=t=>Math.round((t-W.EB[0])/(W.EB[9]-W.EB[0])*w),now=X(T),bh=6,r=(a,b,q,z,cc)=>{x.fillStyle=cc;x.fillRect(a,b,q,z)},half=(a,b,q,z,cc)=>{x.fillStyle=cc;for(let j=b;j<b+z;j++)for(let i=a+((a+j)&1);i<a+q;i+=2)x.fillRect(i,j,1,1)};
  r(0,0,w,h,K);W.EB.slice(0,-1).forEach((y,i)=>{const k0=ERAC[W.EK[i]],k=k0==='x'&&W.path==='ash'?'x':k0,a=X(y),q=X(W.EB[i+1])-a-1;if(C){const n=TL4[k]||1;(n<0?half:r)(a,h-bh,q,bh,pal[Math.abs(n)])}else r(a,h-bh,q,bh,Fw?pal[inkOf(TLC[k]||'#888888',0)]:TLC[k]||'#444444')});
  const P_=[];let m=1;for(let i=0;i<w;i++){const t=W.EB[0]+i/w*(W.EB[9]-W.EB[0]),p=t<W.EB[1]||t>W.EB[8]?0:popTarget(W,t);P_.push(p);if(p>m)m=p}const cA=Fw?pal[C?3:14]:'#ffd070',cB=Fw?pal[C?3:6]:'#806830';P_.forEach((p,i)=>{const z=Math.round(Math.sqrt(p/m)*(h-bh-6));if(!z)return;if(i<=now||!Fw)r(i,h-bh-1-z,1,z,i<=now?cA:cB);else half(i,h-bh-1-z,1,z,cB)});
  for(const e of W.E)if(e&&(e.ty==='pub'||e.ty==='leap'))r(X(e.t),1,1,2,Fw?pal[e.ty==='leap'?(C?1:11):(C?2:12)]:e.ty==='leap'?'#5affe0':'#ff5a4a');const wh=Fw?pal[C?3:15]:'#ffffff';r(now-1,0,3,h,K);r(now,0,1,h,wh);r(now-2,0,5,1,wh);r(now-1,1,3,1,wh)}
function drawTL(){if(LOW)return drawTLlow();const c=$('tl');if(c.width!==784){c.width=784;c.height=92}const x=c.getContext('2d'),w=c.width,h=c.height,W=G;if(!W)return;const X=t=>(t-W.EB[0])/(W.EB[9]-W.EB[0])*w;
  if(!tlBg||tlBg.W!==W){const b=canvasOf(w,h),q=b.getContext('2d');q.fillStyle='#070914';q.fillRect(0,0,w,h);W.EB.slice(0,-1).forEach((y,i)=>{const k=ERAC[W.EK[i]],a=X(y),z=X(W.EB[i+1]);q.fillStyle=TLC[k==='x'&&W.path==='ash'?'x':k]||'#444';q.fillRect(a,h-20,z-a-1,20);q.globalAlpha=.16;q.fillRect(a,0,z-a-1,h-20);q.globalAlpha=1});
    let m=0;const P_=[];for(let i=0;i<w;i+=2){const t=W.EB[0]+i/w*(W.EB[9]-W.EB[0]),p=t<W.EB[1]||t>W.EB[8]?0:popTarget(W,t);P_.push(p);if(p>m)m=p}P_.forEach((p,i)=>{const z=Math.round(Math.sqrt(p/m)*(h-34));q.fillStyle='#ffd070';q.fillRect(i*2,h-20-z,2,z);q.fillStyle='#fff4d0';if(z)q.fillRect(i*2,h-20-z,2,2)});
    for(const e of W.E)if(e&&(e.ty==='pub'||e.ty==='leap')){q.fillStyle=e.ty==='leap'?'#5affe0':'#ff5a4a';q.fillRect(X(e.t)-1,2,3,7)}tlBg=b;tlBg.W=W}
  x.drawImage(tlBg,0,0);const a=X(T);x.fillStyle='#000000';x.globalAlpha=.42;x.fillRect(a,0,w-a,h);x.globalAlpha=1;x.fillStyle='#ffffff';x.fillRect(Math.round(a)-2,0,4,h);x.beginPath();x.moveTo(a-9,0);x.lineTo(a+9,0);x.lineTo(a,12);x.fill()}
/* ---------- the year in the little window ---------- */
let hudAt=-1;function drawHud(now){if(now-hudAt<.12)return;hudAt=now;if(!G)return;const y=Math.floor(T);if($('clk').textContent!==String(y))$('clk').textContent=y;const n=T<G.EB[1]||T>=G.EB[8]&&!LIVE.length?0:Math.max(LIVE.length,0);const en=ERANAME[eraK(G,T)];const who=n?n.toLocaleString('en-US')+(n===1?' person':' people'):T<G.EB[1]?'nobody yet':'nobody',s=REAL?`${en}, ${who}<br>${whenText()}`:`${en}${G.cyc>1?` (${ORD(G.cyc)} time)`:''}<br>${who}`;if(hudS!==s){hudS=s;$('era').innerHTML=s}if(Math.abs(tlT-T)>.25||tlDirty){tlT=T;tlDirty=0;drawTL();$('tl').setAttribute('aria-valuenow',y);$('tl').setAttribute('aria-valuemin',Math.floor(G.EB[0]));$('tl').setAttribute('aria-valuemax',Math.floor(G.EB[9]));$('tl').setAttribute('aria-valuetext',y+', '+en)}}
let hudS='',tlT=-1e9;
