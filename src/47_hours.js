/* ============================================================
   Real time: the slowest speed there is, for sitting in one year.

   A year takes a year. The valley has the date and the hour of whoever
   is watching, the sun and the moon that go with them, and weather; and
   everybody in it keeps hours. They get up, go to work, come home, have
   supper and go to bed, each age at its own time, and a window is lit
   when somebody is up behind it.

   This is the picture's side of things: none of it is in the record, and
   the same seed still gives the same history. What people are up to on
   an ordinary evening is made up here, out of who they are, and lasts
   until they get up and do something else.
   ============================================================ */
let REAL=false,NIGHT=false,RYEAR=null,WALLOFF=0;
/* years in a second */
const RSPD=1/31557600;
/* the clock on the wall: year, month, day, the hour with its fraction, and the part of the year that is over. A day in the valley goes
   from three to three, so late evenings belong to the day before: h2 runs from 3 to 27, and dn is which day that is. */
const RC={ms:0,y:2027,mo:0,d:1,h0:20,h2:20,dn:0,f:0};
function readClock(){const ms=RC.ms=Date.now()+WALLOFF,D=new Date(ms),h=RC.h0=D.getHours()+D.getMinutes()/60+D.getSeconds()/3600;RC.y=D.getFullYear();RC.mo=D.getMonth();RC.d=D.getDate();
  let n=RC.d-1,q=h/24;for(let i=0;i<RC.mo;i++)n+=MDAY[i];/* the valley's years have no leap days: on a leap year's February 28th and 29th a day goes at half the speed */if(RC.mo===1&&RC.d>27&&new Date(RC.y,1,29).getMonth()===1){n=58;q=RC.d===28?q/2:.5+q/2}RC.f=(n+q)/365;
  const late=h<3&&!NIGHT,day=Math.floor((ms-D.getTimezoneOffset()*60000)/86400000)-(late?1:0);RC.h2=late?h+24:h;RC.dn=day;
  /* always night is always the evening, from supper until the lights go out: every four hours another one */if(NIGHT){const[,a,b]=HOURS[G?eraS(T):'c']||HOURS.c;RC.h2=a-.2+(h%4)/4*(b-a-.2);RC.dn=day*6+Math.floor(h/4)}}
/* the valley's year, with today's date in it. The years between here and there stay the same, so it is the right day when somebody comes
   back after a week, and New Year is New Year. */
function realT(){if(RYEAR===null){let y=Math.floor(T);const k=eraIx(G,T);for(const d of[0,1,-1])if(eraIx(G,y+d+RC.f)===k&&y+d+RC.f>G.EB[0]){y+=d;break}RYEAR=y-RC.y}return clamp(RC.y+RYEAR+RC.f,G.EB[0],G.EB[9])}
const H12=(()=>{try{return new Intl.DateTimeFormat(undefined,{hour:'numeric'}).resolvedOptions().hour12!==false}catch(e){return true}})();
const clockText=()=>{const h=Math.floor(RC.h0),m=String(Math.floor((RC.h0%1)*60+1e-6)).padStart(2,'0');return H12?`${(h+11)%12+1}:${m} ${h<12?'am':'pm'}`:`${h}:${m}`};
const dateText=()=>`${MON[RC.mo]} ${RC.d}`;
/* for under the year. In Always night it isn't the hour it says on the clock */
const whenText=()=>`${dateText()}, ${NIGHT?'evening':clockText()}`;
function goReal(v){if(v===REAL)return;REAL=v;RYEAR=null;RK.at=NOW;HRS.at=-1e9;WXK=null;if(!G&&v){/* the page opens in it: then it is already day, if it is day */readClock();sunNow(RC.ms);ALTS=NIGHT?-30:Math.max(-30,RALT);RK.at=-1e9;SEAP=RC.f}if(G){if(v){readClock();T=realT();seekEvents(T)}liveAt=extAt=-1e9;DIR.reset();DIR.hold=NOW+14;tlDirty=1}}
function goNight(v){NIGHT=v;HRS.at=-1e9;RK.at=NOW;readClock()}
/* somebody asked for another year: that year, but still today */
function realJump(){RYEAR=null;readClock();T=realT()}

/* ---------- the sun, the moon and the stars ----------
   As they are now over whoever is watching. How far north is the river's (42.4 degrees, the same as the stars in makeSky); how far east
   or west comes from the time zone. Where the first Big Apple Sam lives it is exact. */
const RK={at:-1e9,lst:0};
let SUN=null,MOON=null,RLST=0,RALT=-30,ALTS=-30,DAYK=0,DQ=0,STARK=1,sunAt=-1e9;
const LONG=(()=>{const y=new Date().getFullYear(),o=Math.max(new Date(y,0,1).getTimezoneOffset(),new Date(y,6,1).getTimezoneOffset());return 3.94-o/4})();
function sunNow(ms){const r=Math.PI/180,d=ms/86400000-10957.5,eps=23.44*r;RLST=mod(100.46+.985647*d+mod(ms/240000,360)+LONG,360);
  const ls=mod(280.46+.9856474*d,360),g=mod(357.528+.9856003*d,360)*r,lam=(ls+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,at=l=>{const dec=Math.asin(Math.sin(eps)*Math.sin(l));return{ra:mod(Math.atan2(Math.sin(l)*Math.cos(eps),Math.cos(l))/r,360),sd:Math.sin(dec),cd:Math.cos(dec)}};
  SUN=at(lam);RALT=Math.asin(SUN.sd*sLat+SUN.cd*cLat*Math.cos((RLST-SUN.ra)*r))/r;const age=mod(d-5.26,29.530588);MOON=at(mod(ls+age*12.19075,360)*r);MOON.age=age}
/* Switched on at noon it is night first, as it always was here, and then the sun comes up in a few seconds; switched off, it goes down. */
function sunStep(dt){if(REAL&&NOW-sunAt>.5){sunAt=NOW;sunNow(RC.ms)}const to=REAL&&!NIGHT?Math.max(-30,RALT):-30,g=to-ALTS;/* slowest at the horizon, where there is most to see */if(g)ALTS=Math.abs(g)<.2?to:ALTS+Math.sign(g)*Math.min(Math.abs(g),Math.min(dt,.1)*(4.5+.9*Math.max(0,Math.abs(ALTS+2)-7)));
  DAYK=smooth((ALTS+8)/14);DQ=Math.round(DAYK*16)/16;STARK=clamp((-ALTS-3)/9,0,1)}
/* how far the sky has turned. Otherwise it goes round much faster than the real one; from one to the other it takes a few seconds */
function skyTurn(now){const to=REAL?RLST:(now*.5+G.sky%360)%360;if(now-RK.at>5||now<RK.at||reduce)return RK.lst=to;const d=mod(to-RK.lst+180,360)-180;return RK.lst=mod(RK.lst+d*clamp((now-RK.at)/5,0,1)**2,360)}

/* ---------- weather ----------
   The same as in everybody's papers (weatherAt), with the hours filled in: a week of rain is not rain all day long. */
let WXK=null;const WX={k:'clear',cl:0,rain:0,snow:0,fog:0,wind:0,day:1};
const WXCL={snow:.9,frost:.12,clear:.04,grey:.95,storm:1,thaw:.6,rain:.95,wind:.5,bloom:.2,heat:.06,dry:.05,leaf:.3,fog:.7};
function weatherNow(dt){const k=weatherAt(G,T),d=ymd(T)[2],h=RC.h0,slot=Math.floor(h/2.5)+RC.dn*10,r=h1(G.seed,slot,77),s=eraS(T)==='o';WX.k=k;WX.day=d-Math.floor(d/8)*8+1;
  const to={cl:s?0:clamp(WXCL[k]*(.72+.4*r),0,1),rain:s?0:k==='rain'&&r<.6?.7:k==='storm'&&r<.5?1:k==='thaw'&&r<.15?.4:0,snow:k==='snow'&&r<.62?1:k==='grey'&&(SEAP>.93||SEAP<.15)&&r<.14?.4:0,fog:k==='fog'?(h>4&&h<11?1:h>19||h<=4?.6:.25):0,wind:k==='wind'||k==='storm'?1:.2};
  const q=WXK===G?1-Math.exp(-dt/9):1;WXK=G;for(const n in to)WX[n]+=(to[n]-WX[n])*q}

/* ---------- everybody's hours ----------
   When an age gets up, has supper and goes to bed. */
const HOURS={v:[5.1,17.4,20.7],t:[5.6,17.8,21.5],s:[6,18,22.1],c:[6.8,18.3,23],m:[7.2,19,23.6],y:[8.3,20,25.6],k:[5.6,17,20.9],g:[6.5,18.5,22.5],h:[6,18,21.6],w:[6.5,18,22.5],z:[7.5,19,23.1],e:[6.8,18.7,22.9]};HOURS.f=HOURS.v;HOURS.x=HOURS.o=HOURS.z;
/* the day of the week in the valley's own calendar, which is the one in everybody's papers; until three in the morning it is still the day before */
const weekday=()=>dow(T-(RC.h0<3&&!NIGHT?1/365:0));
/* when each sort of work begins and ends, and how many of them do it at night once there is light to do it by */
const WORKH={land:[6.4,17.4,0],mill:[7,17.6,.2],craft:[7.6,17.6,.04],shop:[8,18.6,0],serve:[9.5,19.5,0],desk:[8.7,17.4,.03],teach:[8,15.8,0],care:[7,18.6,.3],law:[7,18,.36],move:[6.3,17.2,.18],art:[10.5,16.5,0],god:[8,12.5,0]};
const WORKJ=[[/baker/,3.4,12.4],[/bartend|barkeep|innkeep|brewer/,13.5,23.2],[/cook|waiter|waitress|barista|noodle/,10.6,21.4],[/actor|musician|stage|fiddl|impresario/,17.4,23.1],[/lamplight/,16,22.4],[/milk|dairy/,4.6,14],[/mail|news/,5.2,14.5]];
/* one person's day: what they are doing from when. It is the same whoever asks, and another one tomorrow */
function dayOf(p){if(p._dn===RC.dn&&p._dw===G&&Math.abs(p._dt-T)<.05)return p._dl;p._dn=RC.dn;p._dw=G;p._dt=T;p._sz=-1;
  const n=RC.dn,c=eraS(T),H=HOURS[c]||HOURS.v,a=T-p.b,u=homeAt(G,p,T),hid=u?u.id:0,o=(h1(p.id,811)+h1(p.id,812)+h1(p.id,813))*.667-1,j=k=>h1(p.id,n,k)-.5,wd=weekday(),sun=wd===0,sat=wd===6,late='cmeyzw'.includes(c),old='vtkh'.includes(c),L=[[3,'sleep']];
  let w=H[0]+o*1.1+j(1)*.7,b=H[2]+o*1.3+j(2);if(old){const s=Math.cos((RC.f-.47)*6.283);w-=.5*s;b+=.35*s}if(a>15&&h1(p.id,814)<.07){w+=1.6;b+=2.2}if(late&&(sun||sat))w+=1.1;if(late&&(wd===5||sat))b+=.8;
  if(a<6){w=H[0]+.5+j(1);b=H[2]-2.5+j(2)*.6}else if(a<13)b=Math.min(b,H[2]-1.5+j(2)*.6);else if(a<18)b-=.2;if(a>68){w-=.6;b-=.9}w=clamp(w,3.15,11.5);b=clamp(b,18.4,26.85);
  const add=(x,y,s)=>{/* there and back takes a few minutes, out of doors */if(y-x<.3)return;L.push([x-.18,'walk'],[x,s],[y,'walk'],[y+.2,'home'])};
  const jb=a<12?'':jobAt(p,T),kd=jb?jobKind(jb):'none',J=kd!=='none'?WORKJ.find(z=>z[0].test(jb)):null,hr=J?[J[1],J[2],0]:WORKH[kd];let night=0,busy=0;
  if(hr){const shift=h1(p.id,Math.floor(n/14),821),nt=/night|watchman|lookout/.test(jb)?1:'scmyz'.includes(c)?hr[2]*(c==='y'?1.8:1):0,essential=/care|law|serve|move|shop|god/.test(kd)||J,home=(old&&kd==='craft'?h1(p.id,822)<.55:kd==='art'&&!J?h1(p.id,822)<.7:late&&kd==='desk'?h1(p.id,822)<(c==='m'||c==='e'?.34:.08):false),
      off=h1(p.id,n,823)<.03||(essential?h1(p.id,wd,824)<(sun?.45:.16):sun||sat&&late);if(!off&&!home){if(shift<nt)night=1;else{busy=1;const x=hr[0]+(h1(p.id,825)-.5)*.8+j(3)*.2,y=hr[1]+(h1(p.id,826)-.5)*1+j(4)*.5;w=Math.min(w,x-.55);if(w<3.15)w=3.15;b=Math.max(b,Math.min(y+.8,26.9));if(J&&J[1]<5)b=Math.min(b,20.2+j(5));add(Math.max(3.4,x),y,'work')}}}
  if(night){L.length=0;L.push([3,'work'],[6.1+j(3)*.4,'walk'],[6.4+j(3)*.4,'home'],[7.7+j(1)*.8,'sleep'],[14.9+j(2),'home'],[21.1+j(4)*.5,'walk'],[21.4+j(4)*.5,'work']);return p._dl={L,w:14.9+j(2),b:31.7,night}}
  if(a>=6&&a<15&&!busy&&!sun&&!(sat&&c!=='t')&&c!=='v'&&c!=='k'&&(c!=='t'||h1(p.id,831)<.6)){busy=1;w=Math.min(w,7.3+j(1)*.4);add(8.1+j(3)*.2,15.2+j(4)*.4,'school')}
  if(sun&&!busy&&a>3&&h1(hid,n>>3,832)<({v:.8,t:.75,s:.55,c:.28,m:.07,e:.12,k:.3,g:.06,h:.3,w:.12}[c]||0)){busy=1;w=Math.min(w,8.8);add(9.6+j(3)*.2,11.7+j(4)*.2,'church')}
  /* an errand, or only out */if(a>6&&!(busy&&!sun)&&h1(p.id,n,841)<(a<15?.5:.72)){const x=(a<15?14:9.6)+h1(p.id,n,842)*(a<15?2.4:5.6),y=x+.35+h1(p.id,n,843)*1.1;if(x>w+.5&&!(sun&&x<12.3))L.push([x,'walk'],[y,'home'])}
  /* and some evenings */const sm=p.ch.some(i=>G.P[i].b<=T&&T-G.P[i].b<9&&G.P[i].d>T);if(a>17&&h1(p.id,n,844)<(c==='v'||c==='k'?.13:c==='y'?.3:.19)*(wd===5||sat?1.7:1)*(sm?.45:1)){const x=Math.max(H[1]+.9+h1(p.id,n,845)*1.3,...L.filter(z=>z[1]==='home').map(z=>z[0]+.6)),y=Math.min(x+1.2+h1(p.id,n,846)*2,26.6);if(x<23){b=Math.max(b,y+.5);if(b>26.9)b=26.9;add(x,Math.min(y,b-.35),h1(p.id,n,847)<.22?'show':'inn')}}
  L.push([w,'home'],[b,'sleep']);
  /* and somebody, somewhere, can't sleep */if(a>20&&h1(p.id,n,851)<(a>65?.09:.045)){const e=h1(p.id,n,852),x=e<.5&&b<25.4?b+1+e*2*(25.6-b-.4):w>5?3.2+(e-.5)*2*(w-4.4):0;if(x)L.push([x,'up'],[Math.min(x+.4+h1(p.id,n,853)*.5,x<12?w-.3:26.9),'sleep'])}
  L.sort((x,y)=>x[0]-y[0]);return p._dl={L:L.filter(z=>!(z[0]<w&&/home|walk/.test(z[1]))&&!(z[0]>b&&/home|walk|inn|show/.test(z[1]))),w,b,night}}
/* sleep, home, up (in the middle of the night), walk, work, school, church, inn, show */
function stateOf(p){const h=RC.h2;if(p._dn===RC.dn&&p._dw===G&&h>=p._sa&&h<p._sz)return p._ss;const{L}=dayOf(p);let i=0;while(i<L.length-1&&L[i+1][0]<=h)i++;p._sa=i?L[i][0]:0;p._sz=i<L.length-1?L[i+1][0]:99;return p._ss=L[i][1]}
const atHome=s=>s==='home'||s==='up'||s==='sleep';

/* ---------- where in the house ----------
   The bed when it is bedtime, the stove before supper and the table at it. Everybody has one spot until they get up and take another. */
const ROLLS=[[1,'lie',1,10,'sleep','roll'],[8,'lie',1,10,'sleep','roll'],[4,'lie',1,10,'sleep','roll']];
function wanted(act,prop,p,d,sup,st){const h=RC.h2,up=h-d.w,left=d.b-h,kid=T-p.b<13,wk=weekday(),q=h-sup;let z=({eat:-.9,cook:-1,bake:-1.2,wash:-.7,dress:-1.7,pray:-1.3,yoga:-.7,dance:-.9,phone2:-1.3,dream:.1}[act]||0);
  if(st==='up')return/sit|drink|read|write|phone|pc|tv|warm|sew/.test(act)?1.2:-1.4;
  if(act==='eat'&&/cup|mug/.test(prop||''))z+=.45;
  if(up<.9&&up>=0)z+={eat:2.3,cook:1.4,dress:2,wash:1,yoga:1,pray:.8}[act]||-.3;else if(h>11.8&&h<13.2)z+={eat:1.9,cook:1.3}[act]||0;
  if(q>-.9&&q<0)z+={cook:2.5,bake:1.2,eat:-.3}[act]||0;else if(q>=0&&q<.8)z+={eat:2.9,talk:.3}[act]||-.2;else if(q>=.8&&q<1.3)z+={wash:2.3}[act]||.1;
  if(h>7.5&&h<17&&!(up<.9))z+=/weave|sew|work|fix|paint|write|water|pc|wash/.test(act)?.6:/sit|tv|drink|phone2/.test(act)?-.35:0;
  if(q>=.8){z+=/read|sew|sit|talk|music|tv|phone|pc|drink|write|warm|ghost/.test(act)?.6:0;if(/weave|work|fix|water/.test(act))z-=.5;if(/cook|bake/.test(act))z-=1.4;if(act==='dance'&&(wk===5||wk===6))z+=.9}
  if(left<.55){z+={dress:2.1,pray:1.9,phone2:1.9,read:.5,yoga:.2}[act]||0;if(/music|dance|cook|wash|work|weave/.test(act))z-=2}if(h>22&&/music|dance/.test(act))z-=.8;if(kid&&act==='kid')z+=left<.55?-.2:.9;return z}
const LASTS={sleep:[300,600],read:[80,140],tv:[90,140],pc:[80,120],sew:[80,120],weave:[80,120],write:[70,110],music:[60,80],paint:[90,120],work:[70,90],dream:[120,200],sit:[60,90],eat:[50,60],cook:[50,70],bake:[60,60],kid:[40,80],talk:[30,60],phone:[40,70],phone2:[60,90],dress:[18,20],wash:[30,30],pray:[24,20],yoga:[40,40],dance:[20,40]};
/* where somebody is, in this home; null when they are out */
function whereIn(p,u,R){const st=stateOf(p);if(!atHome(st))return p._w=null;const w=p._w;if(w&&w.u===u&&w.st===st&&w.R===R&&NOW<w.z&&NOW>w.a-1)return w;
  const d=dayOf(p),a=T-p.b,kid=a<13,occ=occNow(u,T),H=HOURS[eraS(T)]||HOURS.v,sup=H[1]+(h1(u.id,9)-.4)*1.1,bed=st==='sleep',sp=bed?spouseAt(G,p,T):null;let best=null,bs=-1e9;
  for(let i=0;i<R.length;i++){const K=RM[R[i].k];if(!K||!K.s)continue;for(const s of K.s){const act=s[4],lie=act==='sleep'||act==='phone2'&&s[1]==='lie';if(bed?!lie:act==='sleep')continue;let z=Math.random()*1.5;
    if(bed){if(R[i].k==='kids')z+=kid?2:-2;if(s[1]==='lieSofa')z-=1}else{if(kid){if(act==='kid')z+=1;if(/cook|write|work|pc|bake|serve|fix|drink/.test(act))z-=1.6}else if(act==='kid')z-=40;if(a>66&&/dance|yoga/.test(act))z-=1.2;z+=wanted(act,s[5],p,d,sup,st);if(act==='phone2'&&kid)z-=2}
    for(const q of occ){const o=q._w;if(q===p||!o||o.u!==u)continue;if(o.i===i&&(o.s===s||o.s[0]===s[0]&&o.s[1]===s[1]))z-=6;else if(bed&&q===sp&&o.i===i)z+=1.5;else if(o.i===i&&act==='talk'&&o.st!=='sleep')z+=.8;if(act===o.s[4]&&/cook|wash|bake/.test(act))z-=2.5;if(o.st==='sleep'&&o.i===i&&/music|dance|tv/.test(act))z-=1.5}
    if(z>bs){bs=z;best=[i,s]}}}
  if(bed&&(!best||bs<-2)){/* no bed left: something on the floor */const n=occ.filter(q=>q!==p&&q._w&&q._w.u===u&&q._w.s[5]==='roll').length;best=[(u.id+Math.floor(n/2))%R.length,ROLLS[n%ROLLS.length]]}
  if(!best)return p._w=null;const[lo,mo]=LASTS[best[1][4]]||[40,70];u._lz=-1;return p._w={u,R,i:best[0],s:best[1],st,a:NOW,z:NOW+lo+Math.random()*mo}}
/* the rooms somebody is up in, one bit for each */
function litIn(u,R){if(NOW<u._lz&&u._lR===R&&NOW>u._lz-20)return u._lm;let m=0,n=0;for(const p of occNow(u,T)){if(T-p.b<1.4)continue;const w=whereIn(p,u,R);if(w&&w.st!=='sleep'){m|=1<<w.i;n++}}
  /* somebody always leaves one on */if(n&&R.length>1&&'cmyzew'.includes(eraS(T))&&h1(u.id,RC.dn,Math.floor(RC.h2*2))<.3)m|=1<<hx(u.id,RC.dn)%R.length;u._lR=R;u._lz=NOW+5+u.id%7;return u._lm=m}
/* is it dark enough in there for a lamp? They don't all think so at the same moment */
const lampAtDusk=(a,b)=>DAYK<.3+.45*h1(a,b,3);
/* what gives light of its own, at any hour */
const GLOWS=/cook|warm|bake|tv|pc|ghost|dream/;

/* ---------- everywhere else ----------
   When places are open: from, to, how many of their windows are lit then, and how many afterwards; and w: not at the weekend, s: not on
   Sundays. */
const OPENH={chap:[9.2,12.2,.95,.02],inn:[10,23.4,.95,.04],mill:[6.3,18,.85,.02,'s'],loomr:[5.9,19.6,.85,.1,'s'],offs:[8.3,18.2,.5,.05,'w'],lib:[9.2,19,.8,.04,'s'],sch:[7.7,15.9,.8,.03,'w'],hosp:[6.5,21,.8,.42],lobby:[0,30,.7,.7],stage:[18.4,23.3,.95,.05],bankr:[8.5,16.7,.85,.06,'w'],press:[7,20.5,.8,.25],off:[7.7,18.8,.62,.1,'w'],k_store:[7,18.5,.5,.03],shop:[8,18.7,.85,.05,'s'],bake:[3.4,14.5,.95,.03],forge:[6.6,18.2,.95,.02,'s'],g_kitchen:[10,22,.9,.06],g_work:[8,18,.8,.06],z_kitchen:[7,22,.9,.2],y_rig:[0,30,.6,.6],y_noodle:[10,28,.95,.3],y_holo:[11,29,.9,.3]};
function openNow(kind,id){const o=OPENH[kind];if(!o)return .5;const c=eraS(T),h=RC.h2,wd=weekday(),x=h1(id,RC.dn,5)-.5,late=c==='y'?.45:c==='m'||c==='c'?1:.5;if(kind==='chap')return wd===0&&h>o[0]&&h<o[1]||h>17.6&&h<19&&(wd===0||'vt'.includes(c)&&wd%2)?.95:.02;if(kind==='loomr'&&c==='c')return h>5.9+x*.4&&h<22.6+x?.85:.3;
  const shut=o[4]&&'vtscmewgz'.includes(c)&&(wd===0||o[4]==='w'&&wd===6&&!'vt'.includes(c)),q=h-o[0]-x*.5,z=o[1]+x*.9-h;return!shut&&q>0&&z>0?o[2]:z<=0&&z>-3?o[3]*(1+3*late*(1+z/3)):o[3]*(c==='y'?2:1)}
/* who is out, and where: looked at again every quarter of a minute */
const HRS={at:-1e9,G:null,n:{},out:[],seat:new Map(),place:new Map(),last:null,fires:new Set()};
function refreshHours(){if(NOW-HRS.at<15&&HRS.at<=NOW&&HRS.G===G)return;HRS.at=NOW;HRS.G=G;refreshLive(T);const n=HRS.n={sleep:0,home:0,up:0,walk:0,work:0,school:0,church:0,inn:0,show:0},by={};HRS.out=[];HRS.seat=new Map();HRS.place=new Map();HRS.fires=new Set();HRS.last=null;
  for(const p of LIVE){if(T-p.b<1.4)continue;const s=stateOf(p);n[s]++;if(s==='walk')HRS.out.push(p);else if(!atHome(s))(by[s]||(by[s]=[])).push(p);else if(s!=='sleep'){HRS.last=p;const u=homeAt(G,p,T);if(u)HRS.fires.add(u.b)}}
  if(!LIVE.length)return;const C={},org=new Map(),c=eraS(T);for(const b of G.B){if(!b||b.y0>T||b.y1<=T)continue;if(b.org&&PUBR[b.k])org.set(b.org,b);for(const q of pubCells(b)){const kind=pubKind(b,q[1],q[2],c);if(kind)(C[kind]||(C[kind]=[])).push(q)}}
  const sit=(p,L,i)=>{if(!L||!L.length)return;const[b,f,k]=L[i%L.length],id=b.id*997+f*13+k;let A=HRS.seat.get(id);if(!A)HRS.seat.set(id,A=[]);if(A.length<5){A.push(p);HRS.place.set(p.id,{b,f,k,id})}};
  for(const s in by){const A=by[s];if(s==='work'){const m=new Map();for(const p of A){const o=orgAt(p,T),b=o&&org.get(o);if(b){const q=m.get(b.id)||0,L=pubCells(b);m.set(b.id,q+1);sit(p,L,q*(L.length>7?5:1)+hx(b.id,RC.dn)%Math.max(1,L.length))}else{const g=o?G.G[o].k:'';sit(p,C[{bakery:'bake',forge:'forge',shop:'shop',bank:'bankr',library:'lib',inn:'inn',theater:'stage'}[g]],hx(p.id,o))}}}
    else{const L=C[{inn:'inn',show:'stage',church:'chap',school:'sch'}[s]]||s==='inn'&&(C.y_noodle||C.g_kitchen||C.z_kitchen);A.forEach((p,i)=>sit(p,L,s==='inn'||s==='school'?hx(p.id,RC.dn):i))}}}
/* the rooms of a building that nobody lives in */
function pubCells(b){const v=floorsAt(b,T);if(b._pc&&b._pv===v)return b._pc;const A=cellsOf(b),L=[];for(let f=0;f<v;f++)for(let k=0;k<b.cw;k++)if(!A[f*b.cw+k])L.push([b,f,k]);b._pv=v;return b._pc=L}
/* what is behind a window nobody lives behind */
function pubKind(b,f,k,c){const P_=PUBR[b.k];let kind=null;if(b.shop&&f===0)kind=b.k.startsWith('inn')||b.k==='hotel'?'inn':shopKind(b,k,c);else if(P_)kind=P_[hx(b.id,f)%P_.length];return kind==='off'&&'stv'.includes(c)?'offs':kind}
/* the people in a public room just now, each at something to do there */
function seated(id,kind,x0,now){const A=HRS.seat.get(id),K=RM[kind],o=[];if(!A||!K||!K.s||!K.s.length)return o;for(const p of A){const st=stateOf(p);if(atHome(st)||st==='walk')continue;const a=T-p.b,S_=K.s.filter(s=>!o.some(z=>z.s===s)&&(a<13?/kid|read|talk|pray|eat|shop|sit/.test(s[4]):s[4]!=='kid')&&(st==='work'||!/serve|preach|teach|nurse|bake/.test(s[4])));if(!S_.length)continue;const m=st==='work'?S_.filter(s=>/serve|preach|teach|nurse|bake|work|fix|write|pc|act|weave/.test(s[4])):[],L=m.length?m:S_,s=L[hx(p.id,Math.floor(now/70+h1(p.id,3)),RC.dn)%L.length];o.push({p,s,x:x0+s[0],face:s[2],i:0,mv:0,emo:s[4]==='music'?'note':null,pub:1})}return o}
/* wheels: how much there is on the road, by the hour */
function roadNowK(){const h=RC.h2,c=eraS(T),q=h<4.5?.06:h<6?.25:h<7?.6:h<9.5?1:h<15.5?.75:h<19?1:h<21?.55:h<23?.3:.12;return c==='y'?Math.max(.55,q):'vtkh'.includes(c)?(h<5.3||h>20.3?0:q):q}
const ONROAD=[];
/* A cart that is on the road stays on it until it is out of sight. w says how many times it has been across. */
function onRoad(k,w){const o=ONROAD[k];if(o&&o.w===w&&o.G===G)return o.on;const on=h1(k,w,G.seed)<roadNowK();ONROAD[k]={w,G,on};return on}
const AFOOT=[];
/* and the same for somebody walking by */
function afoot(k,slot){const o=AFOOT[k];if(o&&o.slot===slot&&o.G===G)return o.p;const A=HRS.out,n=Math.min(34,Math.ceil(A.length*.75)),p=k<n&&A.length?A[hx(k,slot,G.seed)%A.length]:null;AFOOT[k]={slot,G,p};return p}
/* the years go by at their own speed now, and things happen when they happen */
function realTick(now){readClock();SPDNOW=PAUSE||!G?0:RSPD;if(!SPDNOW)return;const t=realT(),e0=EP;/* a longer gap is somebody coming back to it: what happened in the meantime is told later, not acted out */if(t<T-1e-6||t>T+2e-5)seekEvents(t);else{stepEvents(t);if(EP>e0)SIT.happened(e0,EP)}T=t;if(T>=G.EB[9]-.5&&!nextCycle())T=G.EB[9]-.5}
/* one frame of it */
function hoursStep(dt){if(REAL&&G){weatherNow(dt);refreshHours()}sunStep(dt)}
