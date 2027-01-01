/* ============================================================
   The history engine. One valley, simulated person by person, year by
   year. Everything a reader or a window shows is looked up from the
   record this leaves behind: people (P), events (E), things (O),
   organisations (G), buildings (B), units (U), unions (N).
   ============================================================ */
const TR=['warm','temper','ambition','honest','curious','pious','gloom','wit'];
const WARM=0,TEMP=1,AMB=2,HON=3,CUR=4,PIE=5,GLO=6,WIT=7;
const MARKS=['','a white streak at the left temple','a crooked little finger','a gap between the front teeth','one green eye and one brown','a strawberry mark on the neck','the left hand','webbed toes','a habit of humming without noticing'];
const LOTN=40,LOTW=27,CELL=24,FLH=20;     // 40 lots each side of the middle; a room is 16 by 12 pixels in a 24 by 20 cell, as in the first Big Apple Sam
const SIDEW=cw=>cw===1?1:cw===2?2:4;
/* fixed places along the river: the green and its tree, the church and its yard, the inn, the mill by the creek */
const SPOT={green:[-2,0],yard:[-11,-9],church:[-8,-6],hall:[-5,-4],inn:[2,3],hold:[5,5],mill:[8,9],creek:[10,12]};

let newWorld=function(seed,cyc,prev,opt){
  const W={seed,cyc,prev:prev||null,...makePath(seed,{...opt,...(prev?{from:prev.end-1,not:prev.path}:{})}),P:[null],E:[null],O:[null],G:[null],B:[null],U:[null],N:[null],D:[null],H:[null],
    lots:[],live:[],EY:new Map(),yr:new Map(),sched:new Map(),vac:[],homeless:[],house:{},org:{},saga:[],meme:{},un:[],R:mk(hx(seed,101)),y:0,byB:new Map(),flags:{},bld:[]};
  W.y=W.EB[1];W.sh=W.EB[1]-1584;/* who came before, the oldest first: seed, future, pace, first year */W.line=prev?[...(prev.line||[]),[prev.seed,prev.path,prev.pace,prev.from]]:opt&&opt.line||[];/* it has been the same sky all along */W.sky=W.line.length?W.line[0][0]:seed;
  for(const row of[0,1])for(let i=-LOTN;i<LOTN;i++)W.lots.push({i:W.lots.length,row,n:i,x:i*LOTW,b:0,st:[],hid:[],rsv:''});
  for(const k in SPOT)for(let n=SPOT[k][0];n<=SPOT[k][1];n++)lotAt(W,0,n).rsv=k;
  for(let n=SPOT.creek[0];n<=SPOT.creek[1];n++)lotAt(W,1,n).rsv='creek';
  return W};
const lotAt=(W,row,n)=>W.lots[row*LOTN*2+n+LOTN];

/* ---------- the record ---------- */
/* Some things about the past are only worked out at the very end, after the future is known. They get numbers that were put
   aside for them on the day the futures part, so the past is numbered (and so worded, and linked to) the same in every future */
function setAside(W){W.sp={};for(const[k,n]of[['E',600],['O',80]]){W.sp[k]=[W[k].length,W[k].length+n];for(let i=0;i<n;i++)W[k].push(null)}}
function number(W,k,t){const s=W.fin&&t<W.EB[5]&&W.sp[k];return s&&s[0]<s[1]?s[0]++:W[k].length}
function ev(W,ty,t,r,o={}){
  const e={id:number(W,'E',t),ty,t,r:{},x:o.x||{},w:o.w===undefined?3:o.w,s:o.s?1:0,c:[],fx:[],o:o.o?o.o.id||o.o:0,g:o.g?o.g.id||o.g:0,b:o.b||0,lot:-1,kn:null};
  W.E[e.id]=e;const y=Math.floor(t);let a=W.EY.get(y);if(!a)W.EY.set(y,a=[]);a.push(e.id);
  for(const k in r){const p=r[k];if(!p)continue;if(Array.isArray(p)){e.r[k]=p.map(q=>q.id);for(const q of p)if(q.ev[q.ev.length-1]!==e.id)q.ev.push(e.id)}
    else{e.r[k]=p.id;if(p.ev[p.ev.length-1]!==e.id)p.ev.push(e.id)}}
  if(!e.b){const p=r.a||r.b;const q=Array.isArray(p)?p[0]:p;if(q&&q.hh&&q.hh.u)e.b=W.U[q.hh.u].b}
  if(o.lot!==undefined)e.lot=o.lot;else if(e.b)e.lot=W.B[e.b].lot;
  if(o.c)for(const c of Array.isArray(o.c)?o.c:[o.c])if(c){const ce=typeof c==='number'?W.E[c]:c;e.c.push(ce.id);ce.fx.push(e.id)}
  if(o.s){e.kn=(o.kn||[]).filter(Boolean).map(p=>p.id);e.kt=e.kn.map(()=>t);for(const p of o.kn||[])if(p)(p.sec=p.sec||[]).push(e.id)}
  if(e.lot>=0&&e.w>=3){const L=W.lots[e.lot];(L.ev=L.ev||[]).push(e.id)}
  if(e.o){const ob=W.O[e.o];if(ob)ob.ev.push(e.id)}
  if(e.g){const g=W.G[e.g];if(g)g.ev.push(e.id)}
  return e}
const at=(W,t,fn)=>{const y=Math.floor(t);let a=W.sched.get(y);if(!a)W.sched.set(y,a=[]);a.push([t,a.length,fn])};
/* everybody who goes away has a list of when, and of when they came back */
const awayAt=(p,t)=>{const g=p.gone;if(!g)return false;for(let i=0;i<g.length;i++)if(g[i][0]<=t&&g[i][1]>t)return true;return false};
/* when somebody left for good, or 0 */
const leftFor=p=>{const g=p.gone&&p.gone[p.gone.length-1];return g&&g[1]===Infinity?g[0]:0};
/* the last moment, up to t, that somebody was here */
const lastHere=(p,t)=>{const z=Math.min(t,p.d-.05);const g=p.gone&&p.gone.find(g=>g[0]<=z&&g[1]>z);return g?g[0]-.05:z};
const alive=(p,t)=>p&&p.b<=t&&p.d>t&&!awayAt(p,t);
const here=p=>p&&p._i>=0;                       // in town, right now in the simulation
const age=(W,p)=>W.y-p.b;
const full=p=>p.l?p.f+' '+p.l:p.f;

/* ---------- people ---------- */
function person(W,o){
  const r=W.R,p={id:W.P.length,f:o.f,l:o.l||'',bl:o.l||'',g:o.g,b:o.b,d:Infinity,d0:0,ma:o.ma?o.ma.id:0,pa:o.pa?o.pa.id:0,ra:o.ra?o.ra.id:0,sp:[],ch:[],tr:o.tr,look:o.look,
    cl:o.cl||0,job:'',org:0,jobs:[],homes:[],ev:[],rel:[],lit:0,wr:0,obj:[],hh:null,_i:-1,arr:0,left:0,or:0,folk:o.folk||null,star:0,keep:0,want:null,cause:'',hs:o.hs||''};
  p.or=r.p(.055)?1:r.p(.03)?2:0;W.P.push(p);
  let a=W.byB.get(Math.floor(o.b));if(!a)W.byB.set(Math.floor(o.b),a=[]);a.push(p);
  if(o.ma)o.ma.ch.push(p.id);if(o.pa)o.pa.ch.push(p.id);
  return p}
function enter(W,p,t){if(p._i>=0)return;p._i=W.live.length;W.live.push(p);if(p.b<t-.01&&!p.arr)p.arr=t}
function exit(W,p){if(p._i<0)return;const q=W.live.pop();if(q!==p){W.live[p._i]=q;q._i=p._i}p._i=-1}
function newTraits(r,a,b){const t=[];for(let i=0;i<8;i++){const base=a&&b?(a.tr[i]+b.tr[i])/2:a?a.tr[i]:50;t.push(clamp(Math.round(base*.55+22+(r.b()-.5)*78),3,97))}return t}
function newLook(r,a,b,folk,sib){
  if(a){const bb=b||a,mk1=[];for(const q of[a,bb])if(q.look.mg)mk1.push([q.look.mg,q.look.mk?.55:.34]);
    let mg=0,mkx=0;for(const[m,c]of mk1)if(!mg&&r()<c){mg=m;if(r()<.78)mkx=m}
    if(!mg&&mk1.length&&r()<.25)mg=mk1[0][0];
    return{sk:clamp(Math.round((a.look.sk+bb.look.sk)/2+(r.b()-.5)*1.6),0,8),hr:r()<.44?a.look.hr:r()<.8?bb.look.hr:r.i(4),ey:r()<.5?a.look.ey:bb.look.ey,bd:r()<.6?(r()<.5?a:bb).look.bd:r.i(3),mg,mk:mkx,s:r.i(1e6)}}
  const f=folk||FOLK[0];return{sk:r.n(f[7][0],f[7][1]),hr:f[7][0]>2?0:r.n(f[8][0],f[8][1]),ey:f[7][0]>2?0:r.i(4),bd:r.i(3),mg:0,mk:0,s:r.i(1e6)}}
/* how long someone born now would live if nothing happened to them */
function lifespan(W,r,b,cl){const k=eraK(W,Math.max(b,W.EB[1]));
  const [kid,lo,hi]={village:[.15,30,76],town:[.14,32,80],smallcity:[.1,36,84],city:[.022,50,94],mega:[.004,58,99],cyber:[.02,46,92],collapse:[.15,24,68],after:[.2,20,60],forest:[.15,30,76]}[kb(k)];
  if(r()<kid*(cl>2?.6:1.1))return r()*r()*9+.02;
  let L=lo+(hi-lo)*(.18+.82*r.b()*1.28);if(r()<.05)L=17+r()*24;if(k==='cyber'&&cl>=3)L+=16;return Math.min(L,hi+14)}
function baby(W,ma,pa,t,o={}){
  const r=W.R,y=Math.floor(can(W,t)),g=r()<.5?'f':'m',real=o.ra||pa,fk=(pa&&pa.folk)||(ma&&ma.folk);
  const sibs=new Set(ma?ma.ch.map(i=>W.P[i].f):[]);
  let f=o.f;if(!f){f=firstName(r,g,y,r()<.5?(ma&&ma.folk):(pa&&pa.folk),sibs);
    /* children named for grandparents and for people the town remembers */
    const elders=[];for(const q of[ma,pa])if(q)for(const i of[q.ma,q.pa])if(i&&W.P[i].g===g&&!sibs.has(W.P[i].f))elders.push(W.P[i]);
    if(elders.length&&r()<(y<1830?.34:y<1950?.2:y<2168?.09:.4)){const q=r.k(elders);f=q.f;o.nf=q.id}
    else{const fm=W.famous&&W.famous.filter(q=>q.g===g&&!sibs.has(q.f));if(fm&&fm.length&&r()<.05){const q=r.k(fm);f=q.f;o.nf=q.id}}}
  let l=o.l;if(l===undefined){l=pa?pa.l:ma?ma.l:'';if(ma&&pa&&ma.l!==pa.l){if(ma.hs&&(ma.keep||ma.knm)&&r()<.88)l=ma.l;else if(y>1985&&r()<.36)l=ma.l;}}
  const p=person(W,{f,l,g,b:t,ma,pa,ra:o.ra||null,tr:newTraits(r,ma||real,real||ma),look:newLook(r,ma||real,real||ma),cl:pa?pa.cl:ma?ma.cl:0,folk:fk,hs:(ma&&ma.hs)||(pa&&pa.hs)||''});
  if(o.nf)p.nf=o.nf;
  p.d0=t+lifespan(W,r,t,p.cl);p.lit=litAt(W,p,r);enter(W,p,t);
  const hh=(ma&&here(ma)&&ma.hh)||(pa&&here(pa)&&pa.hh);if(hh)joinHH(W,p,hh,t);
  return p}
function litAt(W,p,r){const y=can(W,p.b+10),q=y<1690?[.06,.16,.45,.9,1][p.cl]:y<1828?[.28,.45,.75,.98,1][p.cl]:y<1912?.88:y<2168?.99:.5;return r()<q*(p.g==='f'&&y<1800?.72:1)?1:0}
function arrival(W,t,o={}){                    // someone from outside
  const r=W.R,y=Math.floor(can(W,t)),fk=o.folk||folkFor(r,y),g=o.g||(r()<.5?'f':'m'),a=o.age||r.r(18,34);
  const p=person(W,{f:o.f||firstName(r,g,Math.floor(y-a),fk),l:o.l!==undefined?o.l:r.k(fk[6]),g,b:t-a,tr:newTraits(r),look:newLook(r,null,null,fk),cl:o.cl!==undefined?o.cl:r.w([[0,3],[1,5],[2,3],[3,.8],[4,.1]]),folk:fk,hs:o.hs||''});
  p.d0=Math.max(t+4+r()*14,p.b+lifespan(W,r,p.b,2));while(p.d0<t+3)p.d0+=9;
  p.lit=litAt(W,p,r);p.arr=t;enter(W,p,t);if(a>=15)takeJob(W,p,t);return p}

/* ---------- households and homes ---------- */
function household(W,ps,t){const h={id:W.H.length,ms:[],u:0,t};W.H.push(h);for(const p of ps)joinHH(W,p,h,t);W.homeless.push(h);return h}
function joinHH(W,p,h,t){if(p.hh===h)return;if(p.hh)leaveHH(W,p,t);p.hh=h;h.ms.push(p);if(h.u)occupy(W,p,h.u,t)}
function leaveHH(W,p,t){const h=p.hh;if(!h)return;h.ms.splice(h.ms.indexOf(p),1);p.hh=null;vacate(W,p,t);if(!h.ms.length&&h.u){const u=W.U[h.u];u.hh=null;h.u=0;if(W.B[u.b].y1===Infinity)W.vac.push(u.id)}}
function occupy(W,p,u,t){p.homes.push([u,t,Infinity]);W.U[u].occ.push([p.id,t,Infinity])}
function vacate(W,p,t){const h=p.homes[p.homes.length-1];if(h&&h[2]===Infinity){h[2]=t;const oc=W.U[h[0]].occ;for(let i=oc.length-1;i>=0;i--)if(oc[i][0]===p.id&&oc[i][2]===Infinity){oc[i][2]=t;break}}}
function moveHH(W,h,uid,t){if(h.u){const u=W.U[h.u];for(const p of h.ms)vacate(W,p,t);u.hh=null;if(W.B[u.b].y1===Infinity)W.vac.push(u.id)}
  h.u=uid;const u=W.U[uid];u.hh=h;const i=W.vac.indexOf(uid);if(i>=0){W.vac[i]=W.vac[W.vac.length-1];W.vac.pop()}for(const p of h.ms)occupy(W,p,uid,t)}
const homeB=(W,p)=>p.hh&&p.hh.u?W.B[W.U[p.hh.u].b]:null;
const homeU=(W,p)=>p.hh&&p.hh.u?W.U[p.hh.u]:null;

/* ---------- death and leaving ---------- */
let kill=function(W,p,t,cause,o={}){
  if(p._i<0||p.d<Infinity)return null;const r=W.R;p.d=Math.max(t,p.b+.002);p.cause=cause;
  const e=ev(W,'died',p.d,{a:p,k:o.by},{x:{cause},w:o.w!==undefined?o.w:(ageAt(p,t)<12?1.5:2),c:o.c,s:o.s,kn:o.kn,lot:o.lot});p.de=e.id;
  for(const uid of p.sp){const u=W.N[uid];if(u.end===Infinity){u.end=t;u.how='death'}}
  const hh=p.hh,hb=homeB(W,p);
  estate(W,p,t,e);
  exit(W,p);if(hh){leaveHH(W,p,t);orphans(W,hh,t,p)}
  if(p.keep)for(const k in W.house)if(W.house[k].cur===p.id)succeed(W,k,t);
  for(const g of p.runs||[])orgPass(W,W.G[g],t);
  return e};
function orphans(W,hh,t,dead){               // children left without a grown-up go to kin, or to somebody kind
  if(!hh.ms.length||hh.ms.some(q=>t-q.b>=16))return;const r=W.R,kids=hh.ms.slice();
  let to=null;for(const k of kids){for(const q of kin(W,k))if(here(q)&&t-q.b>=17&&q.hh&&q.hh!==hh){to=q;break}if(to)break}
  let kinOf=!!to;if(!to){const c=[];for(let i=0;i<40;i++){const q=r.k(W.live);if(q&&q.hh&&q.hh!==hh&&!q.cam&&t-q.b>20&&t-q.b<62)c.push(q)}c.sort((a,b)=>b.tr[WARM]-a.tr[WARM]);to=c[0]}
  if(!to)return;const e=ev(W,'orphan',t+.03,{a:kids[0],b:to,kids:kids.length>1?kids.slice(1):null},{x:{n:kids.length,kin:kinOf?1:0},w:4,c:dead&&dead.de});
  for(const k of kids){bond(W,k,to,'raised',8,t,e);joinHH(W,k,to.hh,t+.03)}}
function kin(W,p){const o=[],s=new Set([p.id]);const add=i=>{if(i&&!s.has(i)){s.add(i);o.push(W.P[i])}};
  add(p.ma);add(p.pa);for(const i of[p.ma,p.pa])if(i)for(const c of W.P[i].ch)add(c);for(const i of[p.ma,p.pa])if(i){const q=W.P[i];add(q.ma);add(q.pa);for(const j of[q.ma,q.pa])if(j)for(const c of W.P[j].ch)add(c)}
  for(const c of p.ch)add(c);return o}
function related(W,a,b){const A=new Set();const up=(i,n,f)=>{if(!i||n<0)return;f(i);const q=W.P[i];up(q.ma,n-1,f);up(q.pa,n-1,f);if(q.ra)up(q.ra,n-1,f)};up(a.id,3,i=>A.add(i));let hit=false;up(b.id,3,i=>{if(A.has(i))hit=true});return hit}
function depart(W,p,t,why,o={}){if(p._i<0)return null;const e=ev(W,'left',t,{a:p},{x:{why,to:o.to||''},w:o.w||2,c:o.c,s:o.s,kn:o.kn});p.left=t;(p.gone=p.gone||[]).push([t,Infinity]);p.lw=why;p.de=e.id;
  for(const uid of p.sp){const u=W.N[uid];if(u.end===Infinity&&!o.together){u.end=t;u.how='left'}}
  const hh=p.hh;exit(W,p);if(hh){leaveHH(W,p,t);orphans(W,hh,t,p)}
  for(const g of p.runs||[])orgPass(W,W.G[g],t);
  if(!o.takes)for(const oid of p.obj.slice())if(W.O[oid].tie){const h=heir(W,p,t);if(h)give(W,W.O[oid],h,'left behind',t+.01)}
  if(p.keep)for(const k in W.house)if(W.house[k].cur===p.id)succeed(W,k,t);return e}

/* ---------- things ---------- */
function thing(W,k,nm,t,by,o={}){const ob={id:number(W,'O',t),k,nm,t,by:by?by.id:0,x:o.x||{},ch:[],ev:[],at:null,tie:o.tie?1:0,gone:0,saga:o.saga||''};W.O[ob.id]=ob;if(o.to)give(W,ob,o.to,'made',t,o);return ob}
/* the chain of hands: [t, holder id or 0, how, event id, place text/lot] */
function give(W,ob,to,how,t,o={}){const cur=ob.at;if(cur&&cur.p){const q=W.P[cur.p],i=q.obj.indexOf(ob.id);if(i>=0)q.obj.splice(i,1)}
  if(cur&&cur.lot!==undefined){const L=W.lots[cur.lot],i=L.hid.findIndex(h=>h.o===ob.id);if(i>=0)L.hid.splice(i,1)}
  if(to&&to.obj){to.obj.push(ob.id);ob.at={p:to.id}}else ob.at=to||{lost:1};
  ob.ch.push([t,to&&to.obj?to.id:0,how,o.e?o.e.id:0,ob.at.lot!==undefined?ob.at.lot:-1,ob.at.g||0]);return ob}
function hide(W,ob,lot,t,how,by,o={}){give(W,ob,{lot,wall:how},how,t,o);W.lots[lot].hid.push({o:ob.id,t,by:by?by.id:0,how,b:W.lots[lot].b})}
function estate(W,p,t,e){const r=W.R;if(!p.obj.length)return;const h=heir(W,p,t);
  for(const oid of p.obj.slice()){const ob=W.O[oid],q=r();
    if(ob.k==='diary'&&(!h||q<.5)){const u=homeU(W,p);if(u){hide(W,ob,W.B[u.b].lot,t,'left in the wall',p);continue}}
    if(!h){const n=r.k(W.live);if(n&&q<.5&&n!==p)give(W,ob,n,'bought at the sale of the effects',t+.05);else{const u=homeU(W,p);if(u)hide(W,ob,W.B[u.b].lot,t,'left behind',p);else give(W,ob,null,'lost',t)}continue}
    if(!ob.tie&&q<.06){give(W,ob,{grave:p.id},'buried with '+(p.g==='f'?'her':'him'),t+.01);continue}
    if(!ob.tie&&q<.14&&p.cl<2){const n=r.k(W.live);if(n&&n!==p){give(W,ob,n,'sold to pay for the burial',t+.05);continue}}
    give(W,ob,h,'inherited',t+.02,{e})}}
/* who comes next: children, grandchildren, brothers and sisters, their children, a pupil, a friend */
function heir(W,p,t,ok){const f=q=>here(q)&&q!==p&&q.d0>t&&(!ok||ok(q));const kids=p.ch.map(i=>W.P[i]).filter(f);const grown=kids.filter(q=>t-q.b>=15);
  if(grown.length)return grown[0];if(kids.length)return kids[0];
  const sp=p.sp.map(i=>W.N[i]).filter(u=>u.end>=t-.01).map(u=>W.P[u.a===p.id?u.b:u.a]).filter(f);if(sp.length&&!ok)return sp[0];
  for(const i of p.ch)for(const j of W.P[i].ch){const q=W.P[j];if(f(q))return q}
  const sib=[];for(const i of[p.ma,p.pa])if(i)for(const j of W.P[i].ch){const q=W.P[j];if(f(q))sib.push(q)}if(sib.length)return sib[0];
  for(const i of[p.ma,p.pa])if(i)for(const j of W.P[i].ch)for(const k of W.P[j].ch){const q=W.P[k];if(f(q))return q}
  if(sp.length)return sp[0];
  for(const x of p.rel)if((x.k==='pupil'||x.k==='raised')&&f(W.P[x.q]))return W.P[x.q];
  for(const x of p.rel)if((x.k==='friend'||x.k==='best')&&f(W.P[x.q]))return W.P[x.q];return null}

/* ---------- ties ---------- */
function bond(W,a,b,k,w,t,e,back){if(a===b||!a||!b)return;const add=(p,q,kk)=>{for(const x of p.rel)if(x.q===q.id&&x.k===kk){x.w=Math.min(12,x.w+w*.5);return}
    p.rel.push({q:q.id,k:kk,w,t,e:e?e.id:0});if(p.rel.length>22){let m=0;for(let i=1;i<p.rel.length;i++)if(p.rel[i].w<p.rel[m].w)m=i;(p.relx||(p.relx=[])).push(p.rel[m]);p.rel.splice(m,1)}};
  add(a,b,k);add(b,a,back||({mentor:'pupil',pupil:'mentor',saved:'savedby',savedby:'saved',raised:'raised',owes:'owed',owed:'owes'}[k]||k))}
function relTo(p,q,k){for(const x of p.rel)if(x.q===q.id&&(!k||x.k===k))return x;return null}
const ties=(W,p,ks)=>p.rel.filter(x=>ks.includes(x.k)).map(x=>W.P[x.q]).filter(here);
/* people near someone: same building, next lots, same work */
function near(W,p,n=10){const r=W.R,o=[];const b=homeB(W,p);if(b){for(const u of b.us){const h=W.U[u].hh;if(h&&h!==p.hh)for(const q of h.ms)o.push(q);if(o.length>26)break}
    if(o.length<n){const L=W.lots[b.lot];for(const d of[-1,1,-2,2,-3,3,-4,4]){const l=W.lots[L.i+d];if(!l||l.row!==L.row||!l.b||l.b===b.id)continue;for(const u of W.B[l.b].us){const h=W.U[u].hh;if(h)for(const q of h.ms)o.push(q);if(o.length>40)break}if(o.length>n*2)break}}}
  if(p.org){const g=W.G[p.org];if(g&&g.st)for(let i=0;i<4&&g.st.length;i++){const q=W.P[r.k(g.st)];if(here(q)&&q!==p)o.push(q)}}
  return o}
function cast(W,f,n=60,score){const r=W.R;let best=null,bs=-1;for(let i=0;i<n&&W.live.length;i++){const p=W.live[r.i(W.live.length)];if(p.cam&&W.dark||!f(p))continue;if(!score)return p;const s=score(p)+r()*.6;if(s>bs){bs=s;best=p}}return best}
const adult=(W,p)=>W.y-p.b>=17;
const spouse=(W,p)=>{for(const i of p.sp){const u=W.N[i];if(u.end===Infinity){const q=W.P[u.a===p.id?u.b:u.a];if(here(q))return q}}return null};

/* ---------- work and organisations ---------- */
function org(W,k,t,head,o={}){const g={id:W.G.length,k,t,end:Infinity,nm:o.nm||'',sur:head?head.l:'',fr:head?head.id:0,heads:[],st:[],ev:[],b:0,x:o.x||{},hs:o.hs||''};W.G.push(g);if(head)orgHead(W,g,head,t);return g}
function orgHead(W,g,p,t){const c=g.heads[g.heads.length-1];if(c&&c[2]===Infinity){c[2]=t;const q=W.P[c[0]];if(q.runs)q.runs=q.runs.filter(i=>i!==g.id)}g.heads.push([p.id,t,Infinity]);(p.runs=p.runs||[]).push(g.id);p.org=g.id;if(p.cl<2)p.cl=2;setJob(W,p,ORGJOB[g.k]||'keeper',t,g)}
const ORGJOB={mill:'miller',inn:'innkeeper',bakery:'baker',forge:'smith',church:'parson',press:'printer',school:'schoolmaster',healer:'midwife',shop:'shopkeeper',bank:'banker',theater:'impresario',ghost:'ghost merchant',hall:'mayor',rail:'stationmaster',police:'constable',fire:'fire captain',library:'librarian'};
const orgCur=(W,g)=>{const h=g.heads[g.heads.length-1];return h&&h[2]===Infinity?W.P[h[0]]:null};
const orgHeadAt=(W,g,t)=>{for(let i=g.heads.length-1;i>=0;i--)if(g.heads[i][1]<=t)return g.heads[i][2]>=t-1?W.P[g.heads[i][0]]:null;return null};
function orgPass(W,g,t){if(!g||g.end<Infinity)return;const cur=g.heads[g.heads.length-1];if(!cur||cur[2]<Infinity)return;cur[2]=t;const old=W.P[cur[0]];if(old.runs)old.runs=old.runs.filter(i=>i!==g.id);
  if(g.hs)return;                                 // the founding houses pass on by succession
  let h=(g.k==='shop'||g.k==='inn'||g.k==='bakery'||g.k==='forge')?heir(W,old,t,q=>t-q.b>=17&&t-q.b<62&&!q.runs):null;
  if(!h){const st=g.st.map(i=>W.P[i]).filter(q=>here(q)&&t-q.b>=22&&t-q.b<62&&!(q.runs&&q.runs.length)&&q!==old);if(st.length)h=W.R.k(st)}
  if(!h)h=cast(W,q=>t-q.b>=24&&t-q.b<56&&!(q.runs&&q.runs.length)&&q.cl>=1&&!q.keep,40,q=>q.tr[AMB]/60);
  if(h&&(g.k!=='shop'||W.R()<.62)){orgHead(W,g,h,t+.04);if(g.k!=='shop')ev(W,'takesover',t+.04,{a:h,b:old},{g,w:g.k==='shop'?1.5:3})}
  else{g.end=t+.1;ev(W,'closed',t+.1,{a:old},{g,w:2})}}
function setJob(W,p,j,t,g){const c=p.jobs[p.jobs.length-1];if(c&&c[2]===Infinity)c[2]=t;if(p.org&&(!g||g.id!==p.org)){const og=W.G[p.org];if(og){const i=og.st.indexOf(p.id);if(i>=0)og.st.splice(i,1)}}
  p.job=j;p.org=g?g.id:0;if(g&&!g.st.includes(p.id))g.st.push(p.id);if(j)p.jobs.push([j,t,Infinity,p.org])}
function takeJob(W,p,t){const r=W.R,k=eraK(W,t),A=JOBS[k==='after'?'collapse':k==='forest'?'village':k]||JOBS[kb(k)];
  if(k==='village'&&r()<.45){const q=W.P[p.g==='f'?p.ma:p.pa]||null;if(q&&q.job&&A.some(x=>x[0]===q.job)){const x=A.find(x=>x[0]===q.job);const g=x[3]&&W.org[x[3]]?W.org[x[3]]:null;return setJob(W,p,q.job,t,g)}}
  const j=r.w(A.map(x=>[x,x[2]*[1,.55,.2,.06,.02][Math.abs(x[1]-p.cl)]*(p.tr[AMB]>66&&x[1]>p.cl?2:1)]));
  let g=null;if(j[3]){g=W.org[j[3]]||null;if(g&&g.end<Infinity)g=null}
  setJob(W,p,j[0],t,g);p.cl=clamp(p.cl+(j[1]>p.cl&&r()<.7?1:j[1]<p.cl&&r()<.3?-1:0),0,4)}

/* ---------- the founding houses ---------- */
function succeed(W,k,t){const h=W.house[k],old=W.P[h.cur],c=h.heads[h.heads.length-1];c[2]=t;old.keep=0;
  const fit=q=>!q.keep&&t-q.b<70;let n=heir(W,old,t,q=>fit(q)&&t-q.b>=12)||heir(W,old,t,fit),how='blood';
  if(!n){n=descIn(W,W.P[h.heads[0][0]],fit);how='cousin'}
  if(!n){n=cast(W,q=>fit(q)&&t-q.b>=16&&t-q.b<45,60,q=>(q.org&&h.org&&q.org===h.org?2:0)+q.tr[HON]/60);how='chosen'}
  if(!n){n=W.live.find(q=>fit(q))||W.live[0];how='chosen'}
  if(!n){h.end=t;h.cur=0;return}
  h.cur=n.id;h.heads.push([n.id,t,Infinity]);n.keep=1;if(!n.hs)n.hs=k;if(n.d0<t+7)n.d0=t+7+W.R()*20;
  if(how!=='blood'){const e=ev(W,'housepass',t+.03,{a:n,b:old},{x:{h:k,how},w:5});if(how==='chosen'&&t-n.b<24&&W.R()<.5){(n.nh=n.nh||[[n.b,n.l]]).push([t,h.sur]);n.l=h.sur}}
  if(h.org){const g=W.G[h.org];if(g&&g.end===Infinity){if(t-n.b>=14)orgHead(W,g,n,t+.02);else{const reg=W.P[n.ma]&&here(W.P[n.ma])?W.P[n.ma]:null;if(reg&&!(reg.runs&&reg.runs.length))orgHead(W,g,reg,t+.02);const ng=n;at(W,n.b+16,()=>{if(here(ng)&&W.house[k].cur===ng.id&&g.end===Infinity)orgHead(W,g,ng,W.y+.5)})}}}
  if(h.home!==undefined&&W.B[h.home]&&W.B[h.home].y1===Infinity){const u=W.U[W.B[h.home].us[0]];if(u&&n.hh&&n.hh.u!==u.id){const move=()=>{if(!here(n)||!n.hh)return;if(u.hh&&u.hh!==n.hh){for(const q of n.hh.ms.slice())joinHH(W,q,u.hh,t+.05)}else if(!u.hh)moveHH(W,n.hh,u.id,t+.05)};if(k==='orchard'||W.R()<.5)move()}}}
function descIn(W,p,f){/* any living descendant in town, nearest generation first */let q=[p.id];const seen=new Set(q);for(let g=0;g<40&&q.length;g++){const n=[];for(const i of q)for(const c of W.P[i].ch)if(!seen.has(c)){seen.add(c);n.push(c);const x=W.P[c];if(here(x)&&(!f||f(x)))return x}q=n}return null}
function descAll(W,p,f,cap=400){const o=[];let q=[p.id];const seen=new Set(q);for(let g=1;g<40&&q.length;g++){const n=[];for(const i of q)for(const c of W.P[i].ch)if(!seen.has(c)){seen.add(c);n.push(c);const x=W.P[c];if(!f||f(x))o.push([x,g]);if(o.length>=cap)return o}q=n}return o}
const guard=(W,p,t)=>{if(p&&p.cam)return;if(p&&p.d0<t)p.d0=t+W.R()*9};
