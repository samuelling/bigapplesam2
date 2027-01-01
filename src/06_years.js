/* ---------- the year loop ---------- */
function townName(W,t){const k=eraK(W,t),n=W.town;switch(k){case'forest':return'';case'village':return W.townV;case'mega':return'Greater '+n;case'cyber':return n.toUpperCase().replace(/(?!^)[AEIOU]/g,'');
  case'collapse':{const r=mk(hx(W.seed,77));return n.split('').map((c,i)=>i&&r()<.28?'\u00a0':c).join('')}case'after':return'';default:return n}}
const CAUSE={
 village:[['a fever','the lung sickness','a cut that went bad','the ague','a fall from a roof','an ox','the ford','a tree that fell wrong','the flux'],['old age','the winter','a bad chest','a long illness']],
 town:[['consumption','a fever','a fall from a horse','the smallpox','drink','a cart in the high street','a bad tooth','the dropsy','a chill'],['old age','an apoplexy','a long illness','the winter']],
 smallcity:[['consumption','typhoid','a fall at the works','the railway','pneumonia','drink','blood poisoning','a gas leak','diphtheria'],['old age','heart failure','pneumonia','a long illness']],
 city:[['pneumonia','a car accident','cancer','an accident at work','a heart attack','a fall','a burst appendix'],['a heart attack','cancer','a stroke','old age','a long illness']],
 mega:[['cancer','a heart attack','the heat','a drone collision','a new flu','a fall','an allergic reaction'],['old age','cancer','a stroke','dementia','the heat']],
 cyber:[['coolant lung','organ rejection','an unpatched implant','the heat','a fall from Level 30','a bad batch','a lift that kept going'],['old age, out of warranty','heart failure','coolant lung','a lapsed subscription']],
 collapse:[['a fever','bad water','the cold','a fall through a floor','an infected cut','hunger','the dogs'],['the cold','old age','hunger','a bad chest']]};
CAUSE.after=CAUSE.collapse;CAUSE.forest=CAUSE.village;
function deathCause(W,p,t){const r=W.R,a=t-p.b,k=kb(eraK(W,t));if(a<1)return'the cradle';if(a<9)return r.k({village:['a fever','the croup','the summer flux','the ford'],town:['the croup','a fever','the smallpox','the scarlet fever'],smallcity:['diphtheria','scarlet fever','the croup','typhoid'],city:['polio','leukemia','a car','a fever'],mega:['a rare illness','the heat','a new flu'],cyber:['coolant lung','a recalled vaccine','the heat'],collapse:['a fever','the cold','bad water']}[k]||['a fever']);
  return r.k(CAUSE[k][a>62?1:0])}
const MET={village:['harvest','the well','a lambing','the mill','church','a wake','the ford','shearing'],town:['market day','a dance at the hall','the mill','church','a sleigh ride','the printer\'s window','a quarrel over a hat','the ferry'],smallcity:['the skating pond','a church supper','the works','the railway platform','a boarding house table','a lecture on electricity','the fire','choir practice'],
  city:['a stuck elevator','the laundromat','a blackout','the night shift','a rooftop party','a wrong number','jury duty','the diner','a union meeting','the bus'],mega:['an app','the building chat','an evacuation','a bike lane argument','a work call with the camera left on','the dog run','a support group','the flood shelter'],cyber:['a debt queue','a shared dream lease','the noodle bar','a lift failure','the undernet','a memory swap','a rooftop during the black rain'],collapse:['the water line','the fire','a salvage run','the road','the last radio','the seed store']};

function found(W){
  const r=W.R,t=W.EB[1]+.27;W.y=W.EB[1];W.famous=[];
  const tn=makeTown(r);W.townV=tn[0];W.town=tn[1];
  const marks=r.sh([1,2,3,4,5,6,7,8]),used=new Set();let mi=0;
  const sur=k=>{let s;do s=r.k(HOUSEN[k]);while(used.has(s));used.add(s);return s};
  const all=[];
  for(const k of['mill','orchard','word','heal','hearth','forge']){
    const s=sur(k),m=marks[mi++],a0=r.r(29,46),hf=k==='heal'?r()<.85:r()<.3;
    const A=person(W,{f:firstName(r,hf?'f':'m',1540,null,used),l:s,g:hf?'f':'m',b:t-a0,tr:newTraits(r),look:{...newLook(r,null,null,FOLK[0]),mg:m,mk:m},cl:k==='mill'||k==='word'?2:1,folk:FOLK[0],hs:k});used.add(A.f);
    const B=person(W,{f:firstName(r,hf?'m':'f',1540,null,used),l:s,g:hf?'m':'f',b:t-a0+r.r(-3,7),tr:newTraits(r),look:newLook(r,null,null,FOLK[0]),cl:A.cl,folk:FOLK[0],hs:''});used.add(B.f);B.bl=r.k(FOLK[0][6]);
    for(const p of[A,B]){p.d0=Math.max(t+14+r()*22,p.b+44+r()*30);p.arr=t;enter(W,p,t);p.lit=k==='word'?1:p===A&&k==='mill'?1:r()<.12?1:0}
    const u=union(W,A,B,A.b+22,'wed',null);
    const fam=[A,B];const n=1+r.i(3);for(let i=0;i<n;i++){const ag=r.r(1,Math.min(15,a0-21));const c=person(W,{f:firstName(r,r()<.5?'f':'m',1570,null,used),l:s,g:'x',b:t-ag,ma:hf?A:B,pa:hf?B:A,tr:newTraits(r,A,B),look:newLook(r,A,B),cl:A.cl,folk:FOLK[0],hs:k});
      c.g=FN[0][2].includes(c.f)?'f':'m';used.add(c.f);c.arr=t;c.d0=c.b+(r()<.9?40+r()*34:14);c.lit=k==='word'?1:litAt(W,c,r);enter(W,c,t);fam.push(c)}
    W.house[k]={k,sur:s,mark:m,heads:[[A.id,t,Infinity]],cur:A.id,org:0,first:A.id};A.keep=1;
    setJob(W,A,{mill:'miller',orchard:'farmer',word:'parson',heal:'midwife',hearth:'baker',forge:'smith'}[k],t);setJob(W,B,r.k(['farmer','spinner','weaver','shepherd','brewer']),t);
    for(const c of fam.slice(2))if(t-c.b>=14)takeJob(W,c,t);
    const hh=household(W,fam,t);const b=construct(W,'hut',0,k==='orchard'?SPOT.hold[0]:siteNear(W),t+.02,{by:A,w:0});moveHH(W,hh,b.us[0],t+.02);W.homeless=W.homeless.filter(h=>h!==hh);
    if(k==='orchard'){b.keep=1;W.house[k].home=b.id;W.holdLot=lotAt(W,0,SPOT.hold[0]).i}
    all.push(...fam)}
  W.house.stray={k:'stray',sur:sur('stray'),mark:marks[mi++],heads:[],cur:0,org:0,first:0};
  /* the green, and the lot next to the tree, never get built on; the orchard house keeps lot 5 */
  lotAt(W,0,SPOT.hold[0]).rsv='hold';
  W.found=ev(W,'founded',t,{a:all[0],all:all},{w:9,x:{n:all.length},lot:lotAt(W,0,0).i});
  W.founders=all}
function siteNear(W){return site(W,1,0,W.y,1,{empty:1,jit:9})}

/* ---------- pairing off ---------- */
function union(W,a,b,t,k,e){const u={id:W.N.length,a:a.id,b:b.id,t,k,end:Infinity,how:'',e:e?e.id:0};W.N.push(u);a.sp.push(u.id);b.sp.push(u.id);W.un.push(u);return u}
function wed(W,a,b,t,o={}){
  const r=W.R,k=kb(eraK(W,t)),ct=can(W,t),same=a.g===b.g,kind=same&&ct<2004?'companions':(k==='mega'||k==='cyber')&&r()<.35?'partners':'wed';
  if(a.g==='f'&&!same){const c=a;a=b;b=c}if(a.keep&&!b.keep&&b.g==='m'&&a.g==='f'){/* a house keeps its name through a daughter */}
  const e=ev(W,'wed',t,{a,b},{x:{kind,met:o.met||r.k(MET[k]||MET.village)},w:o.w||2,c:o.c});const u=union(W,a,b,t,kind,e);e.x.u=u.id;
  bond(W,a,b,'love',9,t,e);
  if(!same){const takes=ct<1974?1:ct<2016?.5:.2;if(b.hs&&(b.keep||keepsName(W,b))&&r()<.8)b.knm=1;else if(r()<takes&&!(b.keep&&b.hs)&&b.l!==a.l){(b.nh=b.nh||[[b.b,b.l]]).push([t,a.l]);b.l=a.l;b.mn=1}}
  const ha=a.hh,hb=b.hh,ownsA=ha&&(a.keep||!ha.ms.some(q=>q.id===a.ma||q.id===a.pa)),ownsB=hb&&(b.keep||!hb.ms.some(q=>q.id===b.ma||q.id===b.pa));
  const kidsOf=p=>p.hh?p.hh.ms.filter(q=>(q.ma===p.id||q.pa===p.id)&&t-q.b<17):[];
  if(ownsA&&ha.u&&!(ownsB&&b.keep)){for(const c of kidsOf(b))joinHH(W,c,ha,t);joinHH(W,b,ha,t)}
  else if(ownsB&&hb.u){for(const c of kidsOf(a))joinHH(W,c,hb,t);joinHH(W,a,hb,t)}
  else{const ks=[...kidsOf(a),...kidsOf(b)];household(W,[a,b,...ks],t)}
  return e}
/* the child who will take over a founding house keeps its name when she marries */
function keepsName(W,p){const h=W.house[p.hs];if(!h||!h.cur)return false;const c=h.cur;return p.ma===c||p.pa===c}
function part(W,u,t,how,e){u.end=t;u.how=how;const a=W.P[u.a],b=W.P[u.b];const x=W.R()<.5&&!a.keep?a:b.keep?a:b;if(here(x)&&x.hh&&x.hh===(x===a?b:a).hh)household(W,[x],t);
  bond(W,a,b,'ex',4,t,e)}
const single=(W,p)=>{for(const i of p.sp)if(W.N[i].end===Infinity)return false;return true};
const PWED={village:.2,town:.17,smallcity:.14,city:.13,mega:.085,cyber:.06,collapse:.12};
function pairings(W,t0){
  const r=W.R,y=W.y,k=eraK(W,y),M=[],F=[],S=[];
  for(const p of W.live){const a=y-p.b;if(a<18||a>(p.keep?52:44)||p.nowed||!single(W,p)||p.d0<y+1)continue;if(p.or===1)S.push(p);else if(p.g==='f')F.push(p);else M.push(p)}
  const pw=PWED[k]||.1;const done=new Set();
  const go=(A,B,q)=>{for(const p of A){if(done.has(p.id)||r()>q*(p.keep?2.2:1)*(y-p.b>30?.75:1))continue;let best=null,bs=-9;
      for(let i=0;i<11&&B.length;i++){const c=B[r.i(B.length)];if(c===p||done.has(c.id)||!here(c))continue;const da=Math.abs(p.b-c.b);if(da>11||related(W,p,c))continue;
        let s=r()*1.6-da*.08-Math.abs(p.cl-c.cl)*.45;if(p.folk&&c.folk&&p.folk===c.folk&&p.folk[0]!=='hill')s+=y-p.b-0<0?0:.7;
        const x=relTo(p,c);if(x)s+=x.k==='friend'?1:x.k==='enemy'?-3:.2;if(p.org&&p.org===c.org)s+=.6;const hb=homeB(W,p);if(hb&&hb===homeB(W,c))s+=.6;
        if(W.feudOf&&W.feudOf(p,c))s-=5;if(s>bs){bs=s;best=c}}
      if(best&&bs>-1.4){done.add(p.id);done.add(best.id);const t=y+.1+r()*.85;wed(W,p,best,t)}}};
  go(F,M,pw);go(S,S,pw*.5)}
function births(W){
  const r=W.R,y=W.y,k=kb(eraK(W,y)),cy=can(W,y),P0={village:.33,town:.31,smallcity:.24,city:.125,mega:.075,cyber:.05,collapse:.24}[k]||.2,mx={village:9,town:8,smallcity:6,city:4,mega:3,cyber:2,collapse:3}[k]||4;
  const act=[];for(const u of W.un){if(u.end<Infinity)continue;act.push(u);const a=W.P[u.a],b=W.P[u.b];if(!here(a)||!here(b)||a.cam)continue;const f=a.g==='f'?a:b;if(a.g===b.g){if(cy>1978&&f.ch.length<2&&y-f.b<46&&r()<.035){adopt(W,a,b,y+r())}continue}
    const ag=y-f.b;if(ag<18||ag>43)continue;const n=f.ch.length;if(n>=mx)continue;const last=n?W.P[f.ch[n-1]].b:0;if(y-last<1.3)continue;
    let q=P0*(ag>36?.45:1)*(n===0?1.35:n>=2&&(k==='city'||k==='mega'||k==='cyber')?.35:1);if((a.keep||b.keep)&&n<2)q=Math.max(q,.34);
    if(r()>=q)continue;const t=y+.05+r()*.9;if(t>=f.d0)continue;
    const pa=a.g==='f'?b:a;let ra=null;if(f.lov&&here(W.P[f.lov.q])&&r()<.55){ra=W.P[f.lov.q]}
    const c=baby(W,f,pa,t,{ra});const e=ev(W,'born',t,{a:c,ma:f,pa},{w:1,x:{nf:c.nf||0}});c.be=e.id;
    if(ra){const s=ev(W,'secretchild',t+.002,{a:f,b:ra,c,d:pa},{s:1,kn:[f],w:6,c:f.lov.e});f.lov.c=c.id;c.osec=s.id;if(r()<.45){s.kn.push(ra.id);s.kt.push(s.t)}}
    if(r()<.012&&n<mx-1){const c2=baby(W,f,pa,t+.0008);const e2=ev(W,'born',t+.0008,{a:c2,ma:f,pa},{w:3,x:{twin:c.id}});c2.be=e2.id;c.tw=c2.id;c2.tw=c.id}
    if(cy<1935&&r()<(cy<1828?.013:.006)&&!f.keep){kill(W,f,t+.006,'childbed',{w:4,c:e})}}
  W.un=act}
function adopt(W,a,b,t,o={}){const r=W.R,cy=can(W,W.y),g=r()<.5?'f':'m',fk=folkFor(r,cy),p=person(W,{f:firstName(r,g,cy-3,fk),l:a.l,g,b:t-r()*6,tr:newTraits(r),look:newLook(r,null,null,fk),cl:a.cl,folk:fk,hs:a.hs||b.hs});
  a.ch.push(p.id);b.ch.push(p.id);p.ma=a.g==='f'?a.id:b.id;p.pa=a.g==='f'?b.id:a.id;p.ad=1;p.d0=p.b+lifespan(W,r,p.b,2)+8;p.lit=1;p.arr=t;enter(W,p,t);joinHH(W,p,a.hh,t);ev(W,'adopted',t,{a:p,ma:a,pa:b},{w:3});return p}

/* ---------- coming and going ---------- */
const FROM={village:['over the hills','the low farms','the coast','a village that burned','the salt road','down the river'],town:['the coast','upriver','the next valley','the hill farms','across the water','the capital'],smallcity:['the old country','the farms','across the water','the south','the canal towns','the mines'],
  city:['the south','the old country','the farms','the islands','across the water','a town with one stoplight','a camp','the mill towns'],mega:['the drowned coast','the heat belt','the delta','the islands','a city that no longer has water','the old country','a refugee ship'],cyber:['the drowned coast','the outer stacks','a debt colony','offshore','the heat belt'],collapse:['the road','the river','nowhere they would talk about']};
const WHY={village:['a hard winter','debts','a quarrel','land'],town:['work','a bad harvest','an uncle\'s letter','a warrant'],smallcity:['work at the mill','hunger','a letter from a cousin','conscription'],city:['work','a war','a cousin\'s couch','a scholarship','a divorce','the music'],mega:['the water','work','an algorithm','the fires','a resettlement lottery'],cyber:['a labor contract','a bad debt','the flood','a new identity'],collapse:['hunger','the smoke','a rumor of clean water']};
const KEEPS={village:['pot','knife','shawl'],town:['bible','clock','spoon'],smallcity:['icon','fiddle','shawl','pot'],city:['photograph','radio','shawl','icon'],mega:['phone','photograph','pot'],cyber:['chip','photograph'],collapse:['jar','knife']};
function newcomers(W,n,o={}){
  const r=W.R,y=W.y,cy=can(W,y),k=eraK(W,y);let left=n;
  while(left>0){const t=y+.05+r()*.9,fk=folkFor(r,cy),q=r(),ps=[];
    if(q<.4||left<2){ps.push(arrival(W,t,{folk:fk}))}
    else{const l=r.k(fk[6]),A=arrival(W,t,{folk:fk,g:'m',l,age:r.r(22,37)}),B=arrival(W,t,{folk:fk,g:'f',l,age:r.r(20,35)});ps.push(A,B);union(W,A,B,t-r()*4,'wed',null);bond(W,A,B,'love',8,t);
      if(q>.7){const m=1+r.i(3);for(let i=0;i<m;i++){const ag=r()*Math.min(12,y-B.b-18);if(ag<.2)continue;const c=person(W,{f:firstName(r,'x',Math.floor(cy-ag),fk),l,g:'m',b:t-ag,ma:B,pa:A,tr:newTraits(r,A,B),look:newLook(r,A,B),cl:A.cl,folk:fk});
        c.g=sexOf(c.f,fk,cy);c.d0=Math.max(t+2,c.b+lifespan(W,r,c.b,A.cl));c.lit=litAt(W,c,r);c.arr=t;enter(W,c,t);ps.push(c)}}}
    household(W,ps,t);const e=ev(W,'arrived',t,{a:ps[0],b:ps[1]||null,all:ps.length>2?ps.slice(2):null},{w:1.5,x:{from:r.k(FROM[k]||FROM.village),why:r.k(WHY[k]||WHY.village),folk:fk[0]}});
    for(const p of ps){p.are=e.id;p.from=e.x.from}
    if(r()<.11){const kk=r.k(KEEPS[k]||KEEPS.village);thing(W,kk,KEEPN[kk]||kk,t,null,{to:ps[0],x:{from:e.x.from},tie:1})}
    left-=ps.length}}
const KEEPN={pot:'iron pot',knife:'bone-handled knife',shawl:'red shawl',bible:'family Bible',clock:'mantel clock',spoon:'christening spoon',icon:'painted icon',fiddle:'fiddle',photograph:'photograph of a house',radio:'radio',phone:'cracked phone',chip:'memory chip',jar:'jar of buttons'};
/* not remembered by name alone: the same name can be a girl's in one family and a boy's in another */
function sexOf(f,fk){let s='m';for(const x of FN)if(x[2].includes(f)&&!x[1].includes(f))s='f';if(fk&&fk[5]&&fk[5].includes(f))s='f';if(fk&&fk[4]&&fk[4].includes(f))s='m';return s}
function leavers(W,n){const r=W.R,k=kb(eraK(W,W.y));for(let i=0;i<n;i++){const p=cast(W,q=>!q.keep&&W.y-q.b>16&&q.d0>W.y+1&&!q.stay,14,q=>(k==='collapse'?(W.y-q.b>48?2.2:0)-(q.ch.length&&W.y-q.b<45?1.2:0):0)+(q.want&&q.want.k==='leave'?3:0)+(W.y-q.b<35?.6:0)-q.rel.length*.05-(q.runs&&q.runs.length?2:0));if(!p)return;
    const t=W.y+.1+r()*.8,sp=spouse(W,p);const why=r.k({village:['a better field','a quarrel','the coast'],town:['the coast','a soldier\'s pay','the capital'],smallcity:['the west','a job on the railway','the capital'],city:['the suburbs','a job out west','the coast','cheaper rent'],mega:['higher ground','a remote job','cheaper rent','the north'],cyber:['offshore','an outer stack','the north'],collapse:['the north','the river','the road']}[k]||['the road']);
    if(sp&&!sp.keep&&r()<.8){const kids=p.hh?p.hh.ms.filter(q=>(q.ma===p.id||q.pa===p.id||q.ma===sp.id||q.pa===sp.id)&&W.y-q.b<17&&!q.keep):[];depart(W,p,t,why,{together:1});depart(W,sp,t,why,{together:1,w:1});for(const c of kids)depart(W,c,t,why,{w:.5,takes:1});i+=kids.length+1}
    else depart(W,p,t,why)}}
function ages(W){const r=W.R,y=W.y,cy=can(W,y);
  for(const p of W.byB.get(y-15)||[])if(here(p)&&!p.job&&(cy<1912||cy>2168))takeJob(W,p,y+.4);
  for(const p of W.byB.get(y-19)||[])if(here(p)&&!p.job)takeJob(W,p,y+.4);
  for(const p of W.byB.get(y-67)||[])if(here(p)&&p.job&&cy>1935&&cy<2168&&!(p.runs&&p.runs.length))setJob(W,p,'',y+.5);
  for(const p of W.byB.get(y-17)||[])if(here(p)){friends(W,p,y+.3,1+r.i(3));p.want=wantOf(W,p)}
  /* the young move out: lodgings, a room, their own door */
  const k=kb(eraK(W,y)),q={village:.02,town:.05,smallcity:.16,city:.3,mega:.24,cyber:.3,collapse:.05}[k]||0;
  for(const d of[20,22,24])for(const p of W.byB.get(y-d)||[])if(here(p)&&!p.keep&&single(W,p)&&p.hh&&p.hh.ms.some(z=>z.id===p.ma||z.id===p.pa)&&r()<q)household(W,[p],y+.45)}
function friends(W,p,t,n){const r=W.R;for(let i=0;i<n;i++){const A=near(W,p,8).filter(q=>Math.abs(q.b-p.b)<9&&!related(W,p,q)&&!relTo(p,q));const q=A.length&&r()<.8?r.k(A):cast(W,q=>Math.abs(q.b-p.b)<7&&q!==p,20);if(q)bond(W,p,q,'friend',2+r()*4,t)}}
/* what somebody wants out of life; shapes which stories find them */
const WANTS=[['leave',CUR,1.1],['own',AMB,1.4],['child',WARM,1],['forgiven',GLO,.7],['remembered',AMB,1],['know',CUR,1],['quiet',GLO,.9],['love',WARM,1.3],['make',WIT,1.1],['god',PIE,.8],['even',TEMP,.9],['home',WARM,.9]];
function wantOf(W,p){return{k:W.R.w(WANTS.map(([k,i,w])=>[k,w*(.2+p.tr[i]/50)])),t:W.y}}

/* ---------- a roof for everyone ---------- */
function houseAll(W){
  const r=W.R,y=W.y,cy=can(W,y),k=eraK(W,y);const q=W.homeless.filter(h=>h.ms.length&&!h.u);W.homeless=[];
  for(const h of q){if(!h.ms.length||h.u)continue;const t=Math.max(h.t||y,y+.02)+.02;const poor=h.ms[0].cl,n=h.ms.length;
    let best=0,bs=-1e9;const m=Math.min(W.vac.length,14);for(let i=0;i<m;i++){const uid=W.vac[r.i(W.vac.length)],u=W.U[uid],b=W.B[u.b];if(b.y1<Infinity)continue;if(b.k==='hut'&&cy>1770&&kb(k)!=='collapse')continue;
      const s=r()*2-Math.abs(u.w*u.h-(n>4?2:1))*.4-(LAND.has(b.k)?1.4:0)+(b.k==='mansion'?(poor>=3?2:-3):0)-(b.y0<y-120?.5:0);if(s>bs){bs=s;best=uid}}
    if(k==='village'||(k==='town'&&W.vac.length<3)||!best||bs<-3){let kk=r.w(HOMEK[k]||HOMEK[kb(k)]);if(kk==='mansion'&&poor<3)kk='rowhouse';
      if(k==='village'&&best&&r()<.5){moveHH(W,h,best,Math.max(t,y+.02));continue}
      const b=build(W,kk,Math.min(t,y+.97),k==='village'?{empty:1,by:h.ms[0]}:{own:null})||({city:1,mega:1,cyber:1}[kb(k)]?build(W,{city:'slab',mega:'stack',cyber:'hive'}[kb(k)],Math.min(t,y+.97),{minAge:5}):null)||build(W,kb(k)==='collapse'||k==='village'?'hut':'rowhouse',Math.min(t,y+.97),{minAge:3});if(b&&b.us.length){moveHH(W,h,r.k(b.us),Math.min(t+.01,y+.98));continue}}
    if(best){moveHH(W,h,best,Math.min(t,y+.98))}else W.homeless.push(h)}
  /* cottages nobody lives in fall down */
  if(k==='village'||k==='town'||k==='smallcity')for(const uid of W.vac.slice()){const u=W.U[uid],b=W.B[u.b];if(b.y1===Infinity&&!b.keep&&!LAND.has(b.k)&&b.us.length<3&&b.us.every(i=>!W.U[i].hh)&&y-b.y0>14&&r()<.09)raze(W,b,y+r()*.9,'fell down')}
}
/* the skyline changes even when nobody needs a room */
const SKY={town:[['georgian',.12],['timber',.2],['farmhouse',.06]],smallcity:[['tenement',.16],['rowhouse',.2],['mansion',.04]],city:[['walkup',.16],['apartment',.2],['deco',.13],['office',.2],['slab',.045]],mega:[['tower',.3],['stack',.12],['office',.12]],cyber:[['hive',.3],['tower',.1]]};
function skyline(W){const r=W.R,k=eraK(W,W.y);for(const[kk,q]of SKY[k]||SKY[kb(k)]||[])if(r()<q)build(W,kk,W.y+r()*.9,{spread:kk==='deco'||kk==='office'||kk==='tower'||kk==='hive'?1.25:1,minAge:k==='mega'||k==='cyber'?30:36})}

/* ---------- places that belong to everyone, in the order they come ---------- */
function plan(W){const r=W.R,H=W.house,P=k=>W.P[H[k].cur];
  const put=(y,f)=>at(W,yr(W,y+.2+r()*.6),f);
  const o=(k,h,x)=>W.org[k]=org(W,k,W.y+.5,h,x);
  const own=(k,g)=>{H[k].org=g.id;g.hs=k;g.sur=H[k].sur};
  const S=(k,bk,nk,g,x={})=>construct(W,bk,0,x.n!==undefined?x.n:SPOT[nk][0],W.y+.5,{org:g,keep:1,by:g?orgCur(W,g):null,why:x.why||'to make way',...x});
  const saint=r.k(['St. Agnes','St. Hob','St. Alder','St. Brigid','St. Swithun','St. Amice','St. Eligius','St. Sidwell']);
  const hen=r.k(['Speckled Hen','Crooked Lantern','Drowned Fiddler','Blue Heron','Patient Mule','Two Moons','Honest Thief','Lost Spoon','Sleeping Dog','Last Goose']);
  put(1588,()=>{const g=o('church',P('word'),{nm:saint});own('word',g);S(0,'chapel','church',g)});
  put(1592,()=>{const g=o('mill',P('mill'));own('mill',g);S(0,'watermill','mill',g)});
  put(1595,()=>{const g=o('bakery',P('hearth'));own('hearth',g)});
  put(1597,()=>{const g=o('forge',P('forge'));own('forge',g)});
  put(1601,()=>{const h=cast(W,p=>W.y-p.b>24&&W.y-p.b<50&&!p.keep&&!p.runs,60,p=>p.tr[WARM]/50+p.tr[WIT]/50)||P('hearth');const g=o('inn',h,{nm:hen});S(0,'inn','inn',g)});
  put(1600,()=>{const g=o('healer',P('heal'));own('heal',g)});
  put(1621,()=>{const b=construct(W,'cottage',0,SPOT.hold[0],W.y+.5,{by:P('orchard'),keep:1,why:'to build it properly',w:1});H.orchard.home=b.id});
  put(1688,()=>{const b=construct(W,'oldhouse',0,SPOT.hold[0],W.y+.5,{by:P('orchard'),keep:1,why:'to build it in stone',w:3});H.orchard.home=b.id});
  put(1612+r.n(-3,6),()=>S(0,'church','church',W.org.church,{why:'to build it in stone'}));
  put(1690,()=>{const h=cast(W,p=>p.lit&&W.y-p.b>20&&W.y-p.b<50&&!p.keep&&!p.runs,80,p=>p.tr[CUR]/50);if(h){const g=o('school',h);build(W,'school',W.y+.5,{org:g,keep:1})}});
  put(1716,()=>{const h=heir(W,P('word'),W.y,q=>!q.keep&&!q.runs&&q.lit&&W.y-q.b>18)||cast(W,p=>p.lit&&!p.keep&&!p.runs&&W.y-p.b>20&&W.y-p.b<50,80,p=>p.tr[CUR]/50);if(h){const g=o('press',h);build(W,'press',W.y+.5,{org:g,keep:1})}});
  put(1722,()=>{const h=cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>35&&p.cl>=2,80,p=>p.tr[AMB]/40);const g=o('hall',h||cast(W,p=>!p.keep&&W.y-p.b>30));S(0,'hall','hall',g)});
  put(1724,()=>S(0,'inn2','inn',W.org.inn,{why:'to build bigger'}));
  put(1786+r.n(0,8),()=>S(0,'brickmill','mill',W.org.mill,{n:6,why:'to build in brick'}));
  put(1848+r.n(0,5),()=>S(0,'works','mill',W.org.mill,{n:6,why:'to put in steam'}));
  put(1852,()=>{const h=cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>26&&W.y-p.b<55,80,p=>p.tr[AMB]/40);const g=o('rail',h);build(W,'station',W.y+.5,{org:g,keep:1,cx:14})});
  put(1858,()=>{S(0,'cityhall','hall',W.org.hall,{why:'to build a bigger one'});});
  put(1861,()=>build(W,'hospital',W.y+.5,{org:W.org.healer,keep:1,cx:18}));
  put(1864,()=>{const h=cast(W,p=>!p.keep&&!p.runs&&p.cl>=3,90,p=>p.tr[AMB]/40)||cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>30);const g=o('bank',h,{nm:`${h?h.l:'Merchants'} Savings Bank`});build(W,'bank',W.y+.5,{org:g,keep:1,cx:-4})});
  put(1866,()=>o('police',cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>25&&W.y-p.b<50,60)));
  put(1868,()=>o('fire',cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>25&&W.y-p.b<45,60)));
  put(1871,()=>{const h=cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>25&&W.y-p.b<55,80,p=>p.tr[WIT]/40);const g=o('theater',h,{nm:`the ${r.k(['Orpheum','Lyceum','Rialto','Bijou','Majestic','Alhambra'])}`});build(W,'theater',W.y+.5,{org:g,keep:1,cx:-14})});
  put(1874,()=>S(0,'hotel','inn',W.org.inn,{why:'to build a hotel'}));
  put(1878,()=>build(W,'school2',W.y+.5,{org:W.org.school,keep:1,cx:10}));
  put(1924+r.n(-2,5),()=>S(0,'hq1','mill',W.org.mill,{n:6,why:'to build the tower'}));
  put(1931,()=>{const h=cast(W,p=>!p.keep&&!p.runs&&p.lit&&W.y-p.b>25&&W.y-p.b<50,80,p=>p.tr[CUR]/40);const g=o('library',h);build(W,'library',W.y+.5,{org:g,keep:1,cx:-18})});
  put(2032+r.n(-3,5),()=>S(0,'hq2','mill',W.org.mill,{n:6,why:'to build it taller'}));
  put(2101,()=>{const h=cast(W,p=>!p.keep&&!p.runs&&W.y-p.b>26&&W.y-p.b<50,90,p=>p.tr[AMB]/40+(100-p.tr[HON])/60);const g=o('ghost',h,{nm:r.k(['Evergreen','Afterward','Stillhere','Perennial','Second Voice','Keepsake'])});build(W,'office',W.y+.5,{org:g,fl:30,cx:-8})});
  put(2104+r.n(0,6),()=>{if(W.path==='neon'||W.path==='ash')S(0,'hq3','mill',W.org.mill,{n:6,why:'to build it taller again'})})}

function simYear(W){
  const y=W.y,cy=can(W,y),r=W.R,k=kb(eraK(W,y));
  const s=W.sched.get(y);if(s){for(let guardN=0;s.length&&guardN<4000;guardN++){let m=0;for(let i=1;i<s.length;i++)if(s[i][0]<s[m][0]||(s[i][0]===s[m][0]&&s[i][1]<s[m][1]))m=i;const j=s.splice(m,1)[0];W.now=j[0];j[2](W,j[0])}W.sched.delete(y)}
  for(const p of W.live.slice())if(p.d0<y+1&&here(p))kill(W,p,Math.max(p.d0,y+.001),p.dc||deathCause(W,p,p.d0));
  ages(W);pairings(W);births(W);
  if(cy>1912&&cy<2168)for(const u of W.un)if(u.end===Infinity&&y-u.t>2&&!W.P[u.a].cam&&r()<(cy<1965?.003:.011)){const a=W.P[u.a],b=W.P[u.b];if(here(a)&&here(b)&&a.d0>y+1&&b.d0>y+1){const t=y+r()*.9;const e=ev(W,'divorced',t,{a,b},{w:3,x:{yrs:Math.floor(t-u.t),why:r.k(['the silence','money','somebody else','the hours','the same argument for the fortieth time','nothing anybody could name','a job in another city','the drinking'])}});part(W,u,t,'divorce',e)}}
  const T=popTarget(W,y+.5),d=T-W.live.length;
  if(d>0&&y<W.EB[7])newcomers(W,Math.min(Math.ceil(d),Math.max(3,Math.ceil(T*.07))));else if(d<-2)leavers(W,Math.ceil(-d*(k==='collapse'?.8:.5)));
  else if(k==='collapse'&&r()<.12&&W.live.length>4&&W.live.length<200)newcomers(W,1);
  skyline(W);houseAll(W);
  lives(W);if(W.stories)W.stories(W);
}
/* run a whole cycle, a few years at a time so the page can keep drawing */
function*annals(W){
  W.y=W.EB[1];found(W);plan(W);if(W.sagas)W.sagas(W);houseAll(W);
  const end=Math.floor(W.EB[8]);
  for(let y=W.EB[1];y<=end+42;y++){W.y=y;if(y===W.EB[5]){setAside(W);for(const p of W.P)if(p){p.s5=p.star;p.g5=p.sgs?p.sgs.length:0}}if(y===end-1)ending(W,y+.72);simYear(W);W.bld.push(W.live.length);if((y&3)===3&&y<end)yield y}
  W.fin=1;finish(W);yield end}
/* how it ends: most go, one stays with the one who can't */
function ending(W,t){
  const r=W.R,L=W.live.filter(p=>p.d0>t+.1&&!p.cam);if(!L.length){newcomers(W,2);return ending(W,t)}
  const v=W.sg&&W.sg.sin?W.sg.sin.x.v:'left';const by=(f,s)=>{const A=L.filter(f);return A.length?A.reduce((a,b)=>s(b)>s(a)?b:a):null};
  let b=v==='spring'||v==='graves'?by(p=>t-p.b>38,p=>p.b*-1):by(p=>t-p.b<15&&t-p.b>4,p=>-Math.abs(t-p.b-9));
  if(!b){const g=r()<.5?'f':'m';b=person(W,{f:firstName(r,g,2225,null),l:L[0].l,g,b:t-r.r(6,11),tr:newTraits(r),look:newLook(r,null,null,FOLK[0]),cl:0,folk:FOLK[0]});b.arr=t-4;b.lit=1;enter(W,b,t-4);household(W,[b],t-4);const e=ev(W,'arrived',t-4,{a:b},{w:3,x:{from:'the road',why:'nobody asked',folk:'hill'}});b.are=e.id}
  const a=by(p=>p!==b&&t-p.b>12&&t-p.b<66,p=>p.star+p.tr[WARM]/8+h1(p.id,5)*3)||by(p=>p!==b,p=>p.star)||newStayer(W,b,t);
  a.stay=b.stay=1;a.d0=Math.max(t+r.r(9,15),a.d0>t+22?t+15:0);b.d0=t+80;b.lit=1;a.lit=1;a.nowed=b.nowed=1;a.star+=8;b.star+=8;
  const s=W.sg&&W.sg.sin,rest=W.live.filter(p=>p!==a&&p!==b&&!p.sam&&p.d0>t);
  const e=(s?sev(W,s,'stayed',t,{a,b,all:rest.slice(0,12)},{w:10,x:{v,n:rest.length}}):ev(W,'stayed',t,{a,b,all:rest.slice(0,12)},{w:10,x:{v,n:rest.length}}));W.stayed=e.id;
  for(const p of rest)if(here(p))depart(W,p,t+.02,'the north',{c:e,w:1.5,takes:1});
  if(a.hh!==b.hh&&a.hh)joinHH(W,b,a.hh,t+.03);
  const tEnd=t+r.r(24,31);W.last=b.id;
  at(W,tEnd,(W,t2)=>{for(const k in W.house)if(W.house[k].cur===b.id)W.house[k].cur=0;b.keep=0;
    const keep=W.O.filter(o=>o&&!o.gone&&o.saga&&o.at&&o.at.p).map(o=>o.id);for(const i of b.obj)if(!keep.includes(i))keep.push(i);
    const ob=thing(W,'lastbox','box buried under the apple tree',t2,b,{saga:'sin'});const e2=ev(W,'lastbox',t2,{a:b,b:a},{w:10,lot:lotAt(W,0,-1).i,c:e,x:{n:keep.length},o:ob});W.lastbox=ob.id;ob.x.in=keep;for(const i of keep){const o=W.O[i];give(W,o,{in:ob.id},'put in the box under the tree',t2)}ob.at={lot:lotAt(W,0,-1).i,wall:'buried'};ob.ch.push([t2,0,'buried',e2.id,lotAt(W,0,-1).i,0]);
    const e3=ev(W,'lastday',t2+.4,{a:b},{w:10,c:e2,lot:lotAt(W,0,-1).i});W.lastday=e3.id;b.d=t2+.4;b.d0=t2+.4;b.cause='walked into the trees';b.de=e3.id;exit(W,b);if(b.hh)leaveHH(W,b,t2+.4)})}
function newStayer(W,b,t){const a=arrival(W,t-1,{age:40});joinHH(W,a,b.hh||household(W,[b],t-1),t-1);return a}
