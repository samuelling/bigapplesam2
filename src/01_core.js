/* ============================================================
   Big Apple Sam 2 — core: seeded randomness, dates, small helpers.
   Nothing in here (or anywhere in the simulation) uses Math.random,
   the clock, or sin/exp/pow, so a seed gives the same history in
   every browser.
   ============================================================ */
'use strict';
function hs(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function hx(a,b=0,c=0,d=0){let h=Math.imul((a|0)^0x9E3779B9,0x85EBCA6B);h^=h>>>13;h=Math.imul(h^(b|0),0xC2B2AE35);h^=h>>>16;h=Math.imul(h^(c|0),0x27D4EB2F);h^=h>>>15;h=Math.imul(h^(d|0),0x165667B1);h^=h>>>13;return h>>>0}
const h1=(a,b,c,d)=>hx(a,b,c,d)/4294967296;
/* a random stream with handy methods */
function mk(seed){
  let a=seed>>>0;
  const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  r.i=n=>Math.floor(r()*n);                       // 0..n-1
  r.p=q=>r()<q;                                   // chance
  r.k=A=>A[Math.floor(r()*A.length)];             // pick
  r.r=(x,y)=>x+(y-x)*r();                         // range
  r.n=(x,y)=>x+Math.floor(r()*(y-x+1));           // int range, inclusive
  r.w=A=>{let t=0;for(const x of A)t+=x[1];t*=r();for(const x of A)if((t-=x[1])<0)return x[0];return A[A.length-1][0]};
  r.b=()=>(r()+r()+r())/3;                        // bell-ish 0..1
  r.sh=A=>{const B=A.slice();for(let i=B.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const t=B[i];B[i]=B[j];B[j]=t}return B};
  r.ks=(A,n)=>{const B=A.slice(),o=[];while(o.length<n&&B.length)o.push(B.splice(Math.floor(r()*B.length),1)[0]);return o};
  return r}
const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const aan=s=>/^(a|an|the|some|somebody|two|three|four|five|six|seven) /i.test(s)?s:(/^[aeiou]/i.test(s)&&!/^(uni|one|eu|use)/i.test(s)?'an ':'a ')+s;
const list=(A,and='and')=>A.length<2?(A[0]||''):A.length===2?`${A[0]} ${and} ${A[1]}`:`${A.slice(0,-1).join(', ')}, ${and} ${A[A.length-1]}`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ORD=n=>{const a=n%100,b=n%10;return n+(a>10&&a<14?'th':b===1?'st':b===2?'nd':b===3?'rd':'th')};
const NUMW=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const numw=n=>n>=0&&n<=12?NUMW[n]:String(n);
/* ages and years in words, for people writing by hand */
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'],TEENS=['ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const nwords=n=>n<0||n>999?String(n):n<10?NUMW[n]:n<20?TEENS[n-10]:n<100?TENS[Math.floor(n/10)]+(n%10?'-'+NUMW[n%10]:''):NUMW[Math.floor(n/100)]+' hundred'+(n%100?' and '+nwords(n%100):'');
const ORDW=['zeroth','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
const ordw=n=>ORDW[n]||ORD(n);

/* ---------- dates: t is a year with a fraction ---------- */
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MDAY=[31,28,31,30,31,30,31,31,30,31,30,31];
const DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function ymd(t){const y=Math.floor(t+1e-9);let d=Math.min(364,Math.floor((t-y)*365+1e-6)),m=0;while(d>=MDAY[m]){d-=MDAY[m];m++}return[y,m,d+1]}
function tOf(y,m,d){let n=d-1;for(let i=0;i<m;i++)n+=MDAY[i];return y+(n+.5)/365}
const dow=t=>{const y=Math.floor(t+1e-9);return(y*365+Math.min(364,Math.floor((t-y)*365+1e-6)))%7};
function fdate(t,f='full'){const[y,m,d]=ymd(t);
  switch(f){case'full':return`${d} ${MON[m]} ${y}`;case'us':return`${MON[m]} ${d}, ${y}`;case'md':return`${MON[m]} ${d}`;case'dm':return`${d} ${MON[m]}`;
    case'my':return`${MON[m]} ${y}`;case'num':return`${m+1}/${d}/${String(y).slice(-2)}`;case'iso':return`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    case'dow':return`${DOW[dow(t)]}, ${MON[m]} ${d}`;case'old':return`${d}${['th','st','nd','rd'][d%10<4&&(d<11||d>13)?d%10:0]} ${MON[m]}`;case'y':return String(y)}}
const season=t=>{const f=t-Math.floor(t);return f<.16||f>=.92?'winter':f<.42?'spring':f<.67?'summer':'autumn'};
const ageAt=(p,t)=>Math.floor(t-p.b+1e-9);
const plur=n=>/(s|x|z|ch|sh)$/.test(n)?n+'es':n+'s';
