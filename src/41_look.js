/* ============================================================
   What people wear and what they are doing. Everybody drawn is
   somebody in the record, dressed for the year.
   ============================================================ */
const SKINS=['#f6dcc6','#f3cfb0','#e6b48c','#d9a478','#cf9466','#ad7048','#86512f','#6a4028','#4e3020'],HAIRS=['#17110d','#33231a','#5a3a20','#8a5a2c','#c99a52','#b8432a','#e2c88a'],GREYS=['#bdbdbd','#e2e2e2','#9a9a9a'];
const WEAR={
 v:{t:['#8a6a48','#6f5a3c','#7a6a58','#5f6b4a','#8a4a38','#b8a888','#4f5a6a','#a08050','#6a3a3a'],p:['#4a3a28','#3a3028','#5a4a38','#4a4234'],k:['#6a5a44','#7a4a38','#4f5a4a','#8a7a5a','#5a4a5a'],f:['#2a1e14','#3a2a1c'],hat:['#d8d0b8','#b8a888','#6a5a3a'],hq:.5,sk:1},
 t:{t:['#7a2f2f','#2f4a6a','#5a6a3a','#d8d0c0','#3a3a46','#8a6a3a','#5a3a5a','#a08060','#3a5a4a'],p:['#3a3430','#5a5040','#2a2a30','#c8bca0'],k:['#8a4a4a','#4a6a8a','#b8a070','#6a7a5a','#9a7a9a','#c8b8a8'],f:['#1c1612','#2a2018'],hat:['#26221e','#3a2a20','#d8d4c8'],hq:.42,sk:1},
 s:{t:['#2a2a30','#3a3430','#4a3a4a','#e8e4d8','#5a2a2a','#2a3a4a','#4a4a3a','#7a6a5a'],p:['#26262a','#3a342e','#2e2e36'],k:['#4a2a3a','#2a3a4a','#5a4a3a','#3a4a3a','#6a5a6a','#2a2a30'],f:['#141210','#221a14'],hat:['#1a1a1c','#2a241e','#4a3a2a'],hq:.45,sk:1},
 c:{t:['#d8473f','#3f6fd8','#e8c84a','#4aa86a','#e8e8e8','#8a4ab8','#e8884a','#2a2a33','#4ac8c8','#c84a8a','#7a9a3a','#f0a8b8'],p:['#2a3a6a','#3a3a40','#5a4a3a','#2a2a2a','#6a5a40','#3a5a8a','#5a2a2a'],k:['#c84a8a','#3a5a8a','#8a3a3a','#e8c84a','#4a7a5a'],f:['#1c1c1c','#3a2a1c','#e8e8e8','#5a2a1a'],hat:['#3a3a40','#5a4a3a','#8a2a2a'],hq:.12,sk:.35},
 m:{t:['#e8e8ea','#2a2a30','#c8b8a8','#7a8a9a','#e07a5a','#4a6a5a','#d8c84a','#5a5ad8','#b85a8a'],p:['#1e1e24','#3a3a44','#6a6a72','#b8b0a4','#2a3a5a'],k:['#2a2a30','#c8b8a8','#7a5a8a'],f:['#e8e8e8','#1c1c1c','#e07a5a'],hat:['#2a2a30','#d8c84a'],hq:.1,sk:.15},
 y:{t:['#16141c','#24123a','#0c2a30','#3a0c24','#c8c8d8','#d83a8a','#3ab8c8','#5a5a68'],p:['#121218','#1e1a28','#2a2a38'],k:['#3a0c3a','#0c3a3a'],f:['#0a0a0e','#3af0ff','#ff3ad8'],hat:['#121218'],hq:.06,sk:.15},
 k:{t:['#5a5a4a','#6a4a3a','#4a5a5a','#8a7a5a','#3a3a3a','#d85a2a','#7a7a8a'],p:['#3a3a34','#4a3a2a','#2a3a3a'],k:['#5a4a3a','#4a4a5a'],f:['#2a2420','#3a3a3a'],hat:['#4a3a2a','#8a2a2a','#5a6a3a'],hq:.45,sk:.25},
 g:{t:['#7aa05a','#c89a4a','#e8e0c8','#d87a4a','#5a8a8a','#b8c86a','#a85a6a'],p:['#6a5a40','#4a6a5a','#8a7a5a','#3a4a5a'],k:['#c87a5a','#7a9a6a','#e8d8a8'],f:['#6a4a2a','#8a6a4a'],hat:['#d8c080','#c8b070'],hq:.3,sk:.3},
 w:{t:['#e8c030','#d8a828','#2a5a8a','#3a7a8a','#e8e4d8','#c84a3a','#5a6a7a'],p:['#2a3a4a','#3a4a4a','#e8c030'],k:['#3a6a8a','#7a5a4a'],f:['#2a2a2a','#e8c030'],hat:['#e8c030','#2a3a4a','#c84a3a'],hq:.4,sk:.2},
 z:{t:['#e8e4ec','#c8d8e0','#e0d0c8','#d0e0d0','#e8d8b0'],p:['#a8b0b8','#b8b0a8','#8a98a8'],k:['#d8c8d8','#c8d8d0'],f:['#e8e8e8','#c8c8d0'],hat:['#e8e4ec'],hq:.05,sk:.3},
 e:{t:['#b85a3a','#3a5a7a','#d8b04a','#5a7a4a','#e8e0d0','#8a3a4a','#7a6a9a'],p:['#4a4038','#2a3a5a','#6a5a48'],k:['#8a4a3a','#4a6a5a','#c8a86a'],f:['#3a2a1c','#5a3a2a'],hat:['#8a3a4a','#3a5a7a'],hq:.25,sk:.35}};
WEAR.h=WEAR.e;WEAR.x=WEAR.z;WEAR.f=WEAR.v;
const NEONHAIR=['#ff3ad8','#3af0ff','#b4ff3a','#f4f4ff','#ff8a2a','#8a5aff'];
/* the families keep a little of themselves in every age */
const CAMWEAR={sam:{t:'#3a4a5a',hat:{v:'#6a5a3a',t:'#26221e',s:'#2a241e'}},emma:{t:'#7a3a4a',long:1},emmy:{t:'#5a4a8a',long:1},maya:{t:'#3a8a6a',long:1},everett:{t:'#d85a2a'},matt:{t:'#2a6a7a'},jenn:{t:'#a86a3a',long:1}};
const LOOKS=new Map();
/* nobody is five dots of brown: on the old cards a face is one color, hair another, and clothes two more */
function fewLook(L,p){const h=k=>hx(p.look.s,p.id,k,77);if(LOW.colors===4){L.cS=pal[2];L.cH=L.cH[1]>'a'?pal[3]:pal[0];L.cT=pal[[1,1,0,3][h(1)%4]];L.cP=pal[L.cT===pal[0]?1:0];L.cF=pal[0];L.cK=pal[L.cT===pal[1]?0:1];if(L.hat)L.hat=pal[L.cT===pal[1]?0:1];if(L.visor||L.android)L.cS=pal[L.android?1:2];return}
  L.cS=pal[L.android?11:p.look.sk<4?12:p.look.sk<7?6:8];const q=(c,...no)=>{let i=inkOf(c,inkOf(L.cS));if(no.includes(pal[i]))i=[9,2,14,5,3,15][h(no.length)%6];return pal[i]};L.cH=q(L.cH,L.cS);L.cT=q(L.cT,L.cS,L.cH);L.cP=q(L.cP,L.cS,L.cT);L.cF=pal[inkOf(L.cF)];L.cK=q(L.cK,L.cS,L.cT);if(L.hat)L.hat=q(L.hat,L.cS)}
/* tru: for a portrait, which has room (and, past CGA, colors enough) for how somebody really looks */
function lookNow(p,t,tru){const c=eraS(t),a=t-p.b,key=(p.id*64+('vtscmykfghwzex'.indexOf(c)+1)+(a>58?16:0)+(a<13?32:0))*(tru&&few()&&LOW.colors>4?-1:1);let L=LOOKS.get(key);if(L){L.small=a<11;L.tiny=a<4;return L}
  const E=WEAR[c]||WEAR.c,h=k=>hx(p.look.s,p.id,k,c.charCodeAt(0)),pk=(A,k)=>A[h(k)%A.length],q=k=>h(k)/4294967296,fem=p.g==='f',ck=p.cam;
  L={id:p.id,cS:SKINS[clamp(p.look.sk,0,8)],cH:a>58&&q(1)<.8?pk(GREYS,2):HAIRS[clamp(p.look.hr,0,6)],cT:pk(E.t,3),cP:pk(E.p,4),cF:pk(E.f,5),cK:pk(E.k,6),skirt:fem&&a>4&&q(7)<E.sk,longHair:fem?h1(p.look.s,8)<.8:h1(p.look.s,8)<.08,kid:a<13,small:a<11,tiny:a<4};
  if(q(9)<E.hq&&a>5)L.hat=pk(E.hat,10);
  if(c==='y'&&!ck){if(a>12&&q(11)<.07){L.cS='#b8c4d4';L.cH='#7a8696';L.android=1}else if(q(12)<.36)L.cH=pk(NEONHAIR,13);if(q(14)<.14)L.visor=1}
  if(ck){const k=CAMWEAR[ck];L.cT=c==='v'||c==='s'?shade(k.t,-.15):k.t;L.longHair=!!k.long;L.hat=k.hat&&k.hat[c]||null;if(ck==='emma'&&'vts'.includes(c))L.skirt=true;L.visor=0;L.android=0}
  if(few()&&!(tru&&LOW.colors>4))fewLook(L,p);
  LOOKS.set(key,L);if(LOOKS.size>6000)LOOKS.clear();return L}
function drawPerson(L,X,oy,pose,face,f8,row,o){const inf=drawPerson0(L,X,oy,pose,face,f8,row,o);
  if((L.visor||L.android)&&inf&&inf.hxw!==undefined&&!SIL){const c=P('#3af0ff'),ey=inf.hy+1;if(L.visor){pp(inf.hxw,ey,c);pp(inf.hxw+1,ey,c)}else pp(face>0?inf.hxw+1:inf.hxw,ey,c);for(let k=-1;k<=2;k++)bl(inf.hxw+k,ey,58,240,255,.18)}return inf}
const BIKEP={};
