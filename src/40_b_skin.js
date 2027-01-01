/* ============================================================
   The windows and the papers, on an old card.

   The page's own stylesheet is read and written out again for the
   card: every ink, paper and line goes to the nearest thing the
   card had, soft shadows turn hard, corners go square, slanted
   things stand up straight, and the lettering is the card's own.
   CGA's colors are written as --c0 to --c3, so that when the age
   changes its set, the windows change with it.
   ============================================================ */
const SKIN={src:'',k:'',u:1};
const NAMEC={white:'#ffffff',black:'#000000',gold:'#ffd700'};
function parseCol(s){s=s.trim().toLowerCase();s=NAMEC[s]||s;if(s[0]!=='#')return null;let h=s.slice(1);if(h.length<5)h=[...h].map(c=>c+c).join('');const n=parseInt(h.slice(0,6),16);return[n>>16,(n>>8)&255,n&255,h.length>6?parseInt(h.slice(6),16)/255:1]}
const lumC=c=>(c[0]*.299+c[1]*.587+c[2]*.114)/255,satC=c=>{const M=Math.max(c[0],c[1],c[2]);return M?(M-Math.min(c[0],c[1],c[2]))/M:0};
const hueC=c=>{const[r,g,b]=c,M=Math.max(r,g,b),d=M-Math.min(r,g,b)||1;return(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60};
const q18=c=>'#'+[0,1,2].map(i=>Math.round(Math.round(c[i]/255*63)*255/63).toString(16).padStart(2,'0')).join('');
const flat_=(c,dark)=>c[3]>=1?c:[0,1,2].map(i=>Math.round(c[i]*c[3]+(dark?18:244)*(1-c[3]))).concat(1);
const isCGA=()=>CARD.colors===4,cc_=i=>isCGA()?`var(--c${i})`:RGBI[i];
/* something written. Very light and very dark ink say by themselves what they are written on; for the rest it is the page that decides */
function inkTo(c,dark,hand){const l=lumC(c);if(l>.8)dark=true;else if(l<.25)dark=false;if(l<.2&&!hand&&!dark&&CARD.k!=='vga')return cc_(0);c=flat_(c,dark);if(CARD.k==='vga')return q18(c);const s=satC(c),h=hueC(c);if(isCGA())return cc_(dark?(s>.3?(h<33||h>=256?2:h<74?3:1):3):0);
  return RGBI[dark?(s>.28?(h<20||h>345?12:h<70?14:h<165?10:h<262?11:13):l>.62?15:7):s>.34?(h<15||h>345?4:h<75?6:h<165?2:h<265?1:5):l<.3?0:8]}
function lineTo(c,dark){if(c[3]<.15&&CARD.k!=='vga')return cc_(isCGA()?(dark?1:0):dark?8:7);c=flat_(c,dark);if(CARD.k==='vga')return q18(c);const l=lumC(c),s=satC(c);if(isCGA())return dark?inkTo(c,true):cc_(0);if(s<.3)return RGBI[dark?(l>.5?7:8):l>.7?7:l>.3?8:0];return inkTo(c,dark)}
/* something written on. In sixteen colors a pale paper is two light colors in a fine check, as it was done */
let EGAP=null;
function paperMix(c){const key=(c[0]<<16)|(c[1]<<8)|c[2];if(!EGAP)EGAP=new Map();let w=EGAP.get(key);if(w)return w;if(lumC(c)>.9&&satC(c)<.09){EGAP.set(key,w=[15,15,0]);return w}const light=lumC(c)>=.46,A=light?[7,15,14,11,10,13]:[0,1,2,4,5,6,8,3],z=lab(c[0],c[1],c[2]);let best=1e9;for(let a=0;a<A.length;a++)for(let b=a;b<A.length;b++){const p=rgb(RGBI[A[a]]),q=rgb(RGBI[A[b]]),L=Math.abs(lab(...p)[0]-lab(...q)[0]);if(L>.34)continue;for(const k of a===b?[0]:[4,8,12]){const m=k/16,y=lab(...[0,1,2].map(i=>p[i]+(q[i]-p[i])*m)),d=(y[0]-z[0])**2+((y[1]-z[1])**2+(y[2]-z[2])**2)*2.2+L*(k===8?.004:.007);if(d<best){best=d;w=[A[a],A[b],k]}}}EGAP.set(key,w);return w}
function paperTo(c){if(c[3]<.35)return'transparent';if(CARD.k==='vga')return q18(c);if(isCGA())return cc_(lumC(c)>=.46?3:0);const[a,b,k]=paperMix(c);return k?pat(a,b,k):RGBI[a]}
/* a little tile of k dots in sixteen, ready to go behind something */
const PATC=new Map();
function pat(a,b,k){const key=palK+a+'.'+b+'.'+k+'.'+SKIN.u;let v=PATC.get(key);if(!v){const d=Math.max(1,Math.round(SKIN.u*(devicePixelRatio||1))),c=document.createElement('canvas');c.width=c.height=4*d;const x=c.getContext('2d'),P_=isCGA()?pal:RGBI;for(let y=0;y<4;y++)for(let i=0;i<4;i++){x.fillStyle=P_[k>D44[y*4+i]?b:a];x.fillRect(i*d,y*d,d,d)}v=`${P_[a]} url(${c.toDataURL()}) 0 0/${4*SKIN.u}px ${4*SKIN.u}px`;PATC.set(key,v)}return v}
/* ---------- reading the stylesheet ---------- */
function declOf(s){const o=[];let a=0,d=0,q='';for(let i=0;i<=s.length;i++){const c=s[i];if(q){if(c===q)q='';continue}if(c==='"'||c==="'")q=c;else if(c==='(')d++;else if(c===')')d--;else if((c===';'&&!d)||i===s.length){const t=s.slice(a,i),k=t.indexOf(':');if(k>0){let v=t.slice(k+1).trim(),imp='';if(/!important$/.test(v)){imp='!important';v=v.slice(0,-10).trim()}o.push([t.slice(0,k).trim(),v,imp])}a=i+1}}return o}
function cssTree(s){const o=[];let i=0;while(i<s.length){const j=s.indexOf('{',i);if(j<0)break;const sel=s.slice(i,j).trim();let d=1,k=j+1;while(d&&k<s.length){const c=s[k];if(c==='{')d++;else if(c==='}')d--;else if(c==='"'||c==="'")k=s.indexOf(c,k+1);k++}const b=s.slice(j+1,k-1);o.push(sel[0]==='@'&&b.includes('{')?{at:sel,kids:cssTree(b)}:{sel,decl:declOf(b)});i=k}return o}
const COLRE=/#[0-9a-fA-F]{3,8}\b|\b(?:white|black|gold)\b/g;
/* pages that are light on dark */
const DARKP=/#load|\.ldin|\.ico\b|\.unwritten|\.s-3|\.s-y|\.ver\.un|\.under|\.forest|\.np-y|\.yard|\.g-[345y]|\.treep|\.bark|\.wild|\.bbs|\.msg|\.a[123]\b|\.ansi|\.term|\.strand|\.sh\b|\.st\b|\.sm\b|\.ec\b|\.sad|\.gt\b|\.gq|\.dk|\.ctr|\.yy/;
const parts=v=>{const o=[];let d=0,a=0;for(let i=0;i<=v.length;i++){const c=v[i];if(c==='(')d++;else if(c===')')d--;else if((c===','&&!d)||i===v.length){o.push(v.slice(a,i).trim());a=i+1}}return o};
const dotsOf=v=>v.replace(/(-?[\d.]+)px/g,(m,n)=>+n===0?'0':`calc(var(--l)*${Math.sign(n)*Math.max(1,Math.round(Math.abs(n)/1.6))})`);
const sizeOf=px=>px<22?'var(--f)':'var(--F)';
function fontTo(v){const m=/^((?:italic|bold|normal|oblique|\s)*)\s*((?:clamp\([^)]*\)|var\([^)]*\)|[\d.]+(?:px|em|rem)))(?:\/([\d.]+(?:px)?))?\s+(.+)$/.exec(v);if(!m)return v;const z=m[2],px=/^clamp/.test(z)?parseFloat(z.slice(6)):/px$/.test(z)?parseFloat(z):15,big=px>=22,lh=m[3]&&!/px$/.test(m[3])?+m[3]:1.4;return`${m[1].trim()} ${big?'var(--F)':'var(--f)'}/${lh<1.12&&!big?'var(--f)':big?'var(--LH)':'var(--lh)'} ${famTo(m[4])}`.trim()}
const famTo=v=>/Courier|Menlo|monospace/.test(v)?'var(--pm)':/^inherit$/.test(v)?v:'var(--pf)';
function skinRule(sel,D){let dark=DARKP.test(sel);for(const[p,v]of D)if(/^background(-color)?$/.test(p)){const m=v.match(COLRE),c=m&&parseCol(m[0]);if(c&&c[3]>.5)dark=lumC(c)<.46}
  const o=[],put=(p,v,i)=>o.push(p+':'+v+i);for(const[p,v,i]of D){
    if(p.startsWith('--')){if(p==='--sz')put(p,'var(--f)',i);else if(sel!==':root')put(p,v,i);else if(/^--sa/.test(p))put(p,v,i);continue}
    const ink=s=>s.replace(COLRE,m=>{const c=parseCol(m);return c?inkTo(c,dark):m}),line=s=>s.replace(COLRE,m=>{const c=parseCol(m);return c?lineTo(c,dark):m});
    switch(p){
      case'color':case'fill':case'stroke':put(p,/color-mix/.test(v)?'inherit':ink(v),i);break;
      case'background':case'background-color':{if(/url\(|currentColor|conic/.test(v)){put(p,v,i);break}const m=v.match(COLRE),c=m&&parseCol(m[0]);put(p,c?paperTo(c):/color-mix/.test(v)?'transparent':v,i);break}
      case'background-attachment':case'text-shadow':case'font-size-adjust':case'mask-image':case'-webkit-mask-image':case'text-rendering':break;
      case'border-radius':put(p,'0',i);break;
      case'box-shadow':{const A=parts(v).map(s=>{const inset=/inset/.test(s),n=(s.replace(COLRE,'').match(/-?[\d.]+/g)||[]).map(Number);if(v==='none')return v;if(n[2]>1)return inset?'':`var(--hard)`;return dotsOf(line(s))}).filter(Boolean);put(p,A.length?[...new Set(A)].join(','):'none',i);break}
      case'text-decoration-color':put(p,'currentColor',i);break;
      case'opacity':put(p,+v>0&&+v<1?'1':v,i);break;
      case'transform':put(p,/rotate/.test(v)?'none':v,i);break;case'transition':put(p,'none',i);break;
      case'font':put(p,fontTo(v),i);break;case'font-family':put(p,famTo(v),i);break;
      case'font-size':put(p,/em$/.test(v)?'1em':/^clamp/.test(v)?sizeOf(parseFloat(v.slice(6))):/px$/.test(v)?sizeOf(parseFloat(v)):v,i);if(/px|clamp/.test(v)&&parseFloat(v.replace('clamp(',''))>=22)put('line-height','var(--LH)',i);break;
      case'line-height':put(p,/^[\d.]+$/.test(v)?(+v<1.12?'1':+v>1.8?'calc(var(--lh)*1.5)':'var(--lh)'):v,i);break;
      case'letter-spacing':put(p,/em|px/.test(v)&&parseFloat(v)>0?'var(--u)':v,i);break;
      case'grid-template-columns':put(p,v.replace(/\b([\d.]+)px/g,(m,n)=>+n>=34?`calc(${n}px*var(--k))`:m),i);break;
      case'text-indent':case'padding-left':case'min-width':case'margin-left':put(p,/^-?[\d.]+px$/.test(v)&&Math.abs(parseFloat(v))>=40?`calc(${v}*var(--k))`:v,i);break;
      default:if(/^(border|outline|column-rule)/.test(p)&&!/radius|collapse|offset|spacing/.test(p))put(p,dotsOf(line(v.replace(/color-mix\((?:[^()]|\([^()]*\))*\)/g,'currentColor'))).replace(/\bridge\b/,'double').replace(/\b(outset|inset|groove)\b/,'solid').replace(/\bdotted\b/,'dashed'),i);else put(p,v,i)}}
  return o.length?`${sel}{${o.join(';')}}`:''}
const skinTree=T_=>T_.map(r=>r.at?/keyframes fl/.test(r.at)?'':`${r.at}{${/keyframes/.test(r.at)?r.kids.map(k=>`${k.sel}{${k.decl.map(d=>d[0]+':'+d[1]).join(';')}}`).join(''):skinTree(r.kids)}}`:skinRule(r.sel,r.decl)).join('\n');
/* a rounded top, cut in steps: how many dots round on the left, and on the right */
const stepTop=(l,r)=>{const u=n=>`calc(var(--u)*${n})`,o=['0 100%'],yOf=(n,x)=>n-Math.round(Math.sqrt(Math.max(0,n*n-(n-x-.5)**2)));let py=yOf(l,0);o.push('0 '+u(py));for(let x=1;x<=l;x++){const y=x<l?yOf(l,x):0;if(y!==py){o.push(u(x)+' '+u(py),u(x)+' '+u(y));py=y}}const R=[];py=yOf(r,0);R.push('100% '+u(py));for(let x=1;x<=r;x++){const y=x<r?yOf(r,x):0;if(y!==py){R.push(`calc(100% - var(--u)*${x}) ${u(py)}`,`calc(100% - var(--u)*${x}) ${u(y)}`);py=y}}return`clip-path:polygon(${o.concat(R.reverse(),['100% 100%']).join(',')})`};
/* ---------- what no rule can work out ---------- */
function skinHand(){const C=isCGA(),V=CARD.k==='vga',E=CARD.k==='ega',k=i=>cc_(i),hi=V||E;
  return`
html{-webkit-font-smoothing:none;font-smooth:never;text-rendering:optimizeSpeed}
body,button,input,label,legend,summary{font-synthesis:none;font-kerning:none}
body{font:var(--f)/var(--lh) var(--pf)}
::selection{background:var(--title);color:var(--titleInk)}
img,canvas,.hb{image-rendering:pixelated}
#load{background:${V?'#000':k(0)}}.ldin b{font:bold calc(var(--F)*2)/1.1 var(--pf);color:${V?'#fff':C?k(3):'#fff'}}.ldin{width:min(calc(var(--f)*26),84vw)}.ldbar{height:calc(var(--u)*8);border:var(--l) solid ${C?k(3):'#aaa'};padding:var(--u)}.ldbar i{background:repeating-linear-gradient(90deg,${C?k(1):E?'#0000aa':'#000080'} 0 calc(var(--u)*6),${C?k(0):'#000'} calc(var(--u)*6) calc(var(--u)*8))}
.win{border:var(--l) solid var(--ink);padding:calc(var(--u)*2);background:var(--face);transition:none}.win .in{border:var(--l) solid var(--ink)}
.tb{height:calc(var(--u)*${V?19:14});border-bottom:var(--l) solid var(--ink)}.tt{line-height:calc(var(--u)*${V?18:13})}
.sys,.mm{width:calc(var(--u)*${V?19:14})}.sys{border-right:var(--l) solid var(--ink)}.mm{border-left:var(--l) solid var(--ink);box-shadow:var(--bev);font:bold var(--f)/1 var(--pf);color:var(--ink);text-align:center}
.sys::after{left:50%;top:50%;width:calc(var(--u)*${V?11:6});height:calc(var(--u)*2);margin:calc(var(--u)*-2) 0 0 calc(var(--u)*${V?-6.5:-4});border:var(--l) solid var(--ink);box-shadow:none;background:var(--hi)}
.mm::after,.mm::before{display:none}.mm.min::after,.mm.max::after{display:block;position:static;border:0!important;content:"▼"}.mm.max::after{content:"▲"}.maxed .mm.max::after{content:"■"}
.btn{font:${C?'normal':'bold'} var(--f)/var(--lh) var(--pf);border:var(--l) solid var(--ink);padding:calc(var(--u)*${V?2:1.5}) calc(var(--u)*${V?8:5});min-height:0;box-shadow:var(--bev)}
.btn:active,.btn[aria-pressed="true"]{box-shadow:var(--bevIn);padding:calc(var(--u)*${V?2:1.5}) calc(var(--u)*${V?8:5})${C?';background:var(--ink);color:var(--paper)':''}}.btn:disabled{color:${C?k(2):'var(--shadow)'};text-shadow:none}.wbar .btn:active{padding:calc(var(--u)*1) calc(var(--u)*${V?7:4})}.wbar .btn{padding:calc(var(--u)*1) calc(var(--u)*${V?7:4});font-size:var(--f)}
#hud{width:min(calc(var(--f)*${V?25.5:41.8}),calc(100vw - 24px - var(--sal) - var(--sar)))}#hud .cl{padding:calc(var(--u)*5);gap:calc(var(--u)*4)}.row{gap:calc(var(--u)*3)}
.lcd{padding:calc(var(--u)*2) calc(var(--u)*5);border:var(--l) solid var(--ink);box-shadow:none${C?';background:'+k(0)+';color:'+k(1):''}}#clk{font:bold var(--F)/var(--LH) var(--pf);letter-spacing:0}#era{font-size:var(--f);line-height:calc(var(--f) + var(--u)*2);color:${C?k(3):'var(--mute)'}}
#tl{height:calc(var(--u)*30);border:var(--l) solid var(--ink);background:${V?'#000':k(0)}}
#hint{font-size:var(--f);line-height:calc(var(--f) + var(--u)*2)}
#cap{left:0;right:0;margin:0 auto;transform:none;width:min(calc(var(--f)*${V?33:47}),calc(100vw - 24px))}#cap .cl{font:var(--f)/var(--lh) var(--pf);padding:calc(var(--u)*4) calc(var(--u)*6)}#cap .q{font:italic var(--f)/var(--lh) var(--pf)}#cap .mo{color:${C?k(0):V?'#0000a8':'#0000aa'}}
.chk input,.rad input{appearance:none;-webkit-appearance:none;margin:0;flex:none;background:var(--paper);width:calc(var(--u)*${V?11:8});height:calc(var(--u)*${V?11:8});border:var(--l) solid var(--ink)}.chk input:checked,.rad input:checked{background:var(--ink);box-shadow:inset 0 0 0 calc(var(--u)*${V?2:1.34}) var(--paper)}.rad input{clip-path:polygon(var(--u) 0,calc(100% - var(--u)) 0,calc(100% - var(--u)) var(--u),100% var(--u),100% calc(100% - var(--u)),calc(100% - var(--u)) calc(100% - var(--u)),calc(100% - var(--u)) 100%,var(--u) 100%,var(--u) calc(100% - var(--u)),0 calc(100% - var(--u)),0 var(--u),var(--u) var(--u))}
.fld{font:var(--f)/var(--lh) var(--pf);padding:0 calc(var(--u)*3);border:var(--l) solid var(--ink);box-shadow:none}#wQ{height:auto;font-size:var(--f)}.lnk{color:${C?k(0):V?'#0000a8':'#0000aa'}}
#web{width:min(calc(var(--f)*${V?47:62}),calc(100vw - 24px))}.wst{gap:calc(var(--u)*7)}
.wview::-webkit-scrollbar{width:calc(var(--u)*11)}.wview::-webkit-scrollbar-track{background:${C?pat(3,0,8):E?pat(7,15,8):'repeating-conic-gradient(#fff 0 25%,#c0c0c0 0 50%) 0 0/2px 2px'};border-left:var(--l) solid var(--ink)}.wview::-webkit-scrollbar-thumb{background:var(--face);border:var(--l) solid var(--ink);box-shadow:var(--bev)}
#dlg{left:0;right:0;top:0;bottom:0;margin:auto;transform:none;height:fit-content;width:min(calc(var(--f)*${V?36:55}),calc(100vw - 24px))}.futs button{grid-template-columns:104px 1fr;border:var(--l) solid var(--ink);background:var(--paper);font:var(--f)/var(--lh) var(--pf)}.futs button[aria-pressed="true"]{outline:calc(var(--l)*2) solid var(--title);outline-offset:calc(var(--l)*-2)}fieldset.grp{border:var(--l) solid var(--ink);box-shadow:none}
.ico span{padding:0 calc(var(--u)*2)}
/* papers */
#pg{font:var(--f)/var(--lh) var(--pf);color:${V?'#202020':k(0)}}#pg h1,#pg h2,#pg .ev{font-family:var(--pf)}#pg a{text-underline-offset:calc(var(--u)*1);text-decoration-thickness:var(--l)${C?';text-decoration-color:currentColor':''}}#pg a:focus-visible,#pg button:focus-visible{outline:calc(var(--l)*2) solid ${C?k(2):E?'#5555ff':'#2850d8'}}
#pg small{font-size:var(--f)}
.ph .pface{border:var(--l) solid ${V?'#000':k(0)}}.tabs button{font:var(--f)/var(--lh) var(--pf);padding:calc(var(--u)*2) calc(var(--u)*5)}.tabs button.on{padding-bottom:calc(var(--u)*3)}#pg .tabs small{color:inherit}
.pencil{font:italic var(--f)/var(--lh) var(--pf);padding-left:calc(var(--u)*12)}
.book{line-height:var(--lh);padding:calc(var(--u)*16) calc(var(--u)*18) calc(var(--u)*26)}.book .en{grid-template-columns:calc(var(--f)*${V?7.6:8.9}) 1fr;gap:0 calc(var(--u)*8);margin:0 0 var(--lh)}.book .d{padding-top:0;font:var(--f)/var(--lh) var(--pf)}.book .tail{font:italic var(--f)/var(--lh) var(--pf)}
.stuck{max-width:none}.stuck,.tgm,.letter,.slip,.ver,.card,.stone{box-shadow:var(--hard)}
.ghostface{animation:none}.av,.av.big{border-radius:0}.po.draft{background:none}
.gab{border-radius:0;background:repeating-linear-gradient(90deg,${C?k(0)+' 0 8px,'+k(3)+' 8px 16px':'#555 0 8px,#aaa 8px 16px'})}
.cov{background:linear-gradient(90deg,var(--ca,#888) 0 34%,var(--cb,#aaa) 34% 67%,var(--cd,#ccc) 67%)}
.b-w .lv{background:linear-gradient(0deg,${V?'#589cb8':k(C?1:3)} var(--h),${V?'#eef6f8':k(C?3:15)} var(--h))}.b-w .lv b{color:${V?'#183848':k(0)}}
.wv{box-shadow:none;height:calc(var(--u)*2);background:linear-gradient(90deg,${V?'#3cf0ff':k(C?1:11)} 0 60%,${V?'#ff3cd8':k(C?2:13)} 60%)}
.sh{box-shadow:none}.stone{width:calc(var(--f)*${V?10:14});${stepTop(30,30)}}.g-v{${stepTop(14,26)}}.g-s{clip-path:none}.g-1,.g-2{${stepTop(9,9)}}.g-3,.g-4,.g-5{${stepTop(5,5)}}.g-m,.g-y,.g-k,.g-w,.g-z{clip-path:none}.g-g,.g-h,.g-e{${stepTop(40,40)}}.ynav.yy{background:none!important;border:0!important;color:${V?'#b8c0b4':k(C?3:15)}!important}svg{shape-rendering:crispEdges}.b-w .wl{grid-template-columns:calc(var(--f)*${V?5.5:7.6}) calc(var(--f)*${V?3:3.6}) 1fr}.bark{box-shadow:none}.card::before{border-radius:0;width:calc(var(--u)*4);height:calc(var(--u)*4);box-shadow:none}
.mq span{animation-timing-function:steps(600)}
@media(max-width:640px){.tb{height:calc(var(--u)*${V?25:20})}.tt{line-height:calc(var(--u)*${V?24:19})}.sys,.mm{width:calc(var(--u)*${V?27:21})}.book{padding:calc(var(--u)*10) calc(var(--u)*9) calc(var(--u)*18)}.book .en{grid-template-columns:1fr}#wQ{font-size:16px}#web{width:100vw}.row{gap:calc(var(--u)*2)}#hud .cl{padding:calc(var(--u)*${V?5:3})}#hud .btn,#hud .btn:active,#hud .btn[aria-pressed="true"]{padding:calc(var(--u)*${V?3:2.5}) calc(var(--u)*${V?5:3})}}
${C?skinCGA(k):E?skinEGA(k):''}`}
/* sixteen colors: what the rule gets wrong, or could do better */
function skinEGA(k){const rule=(a,c)=>`{background:repeating-linear-gradient(transparent 0 calc(var(--lh) - var(--l)),${k(c)} calc(var(--lh) - var(--l)) var(--lh)),${a.includes('url')?a.replace(/^#\w+ /,''):`linear-gradient(${a},${a})`}}`;
  return`.b-v{background:${pat(15,14,8)}}.b-t{background:${pat(15,7,4)}}.b-s${rule(k(15),7)}.b-1${rule(k(15),11)}.b-2${rule(k(15),11)}.b-1{border-left:calc(var(--u)*3) double ${k(12)}}.b-2{border-left:calc(var(--u)*14) solid ${k(15)};box-shadow:inset var(--l) 0 ${k(12)}}.letter.b-1,.letter.b-2{border-left:0}.b-g${rule(pat(15,10,4),10)}.b-k{background:${k(7)}}.b-h{background:${pat(15,10,4)}}.b-w{background:${pat(15,11,8)}}
.pencil{color:${k(5)}}.unwritten .pencil,.bbs .pencil,.strand .pencil{color:${k(13)}}.kn{color:${k(5)}}
.ph,.tabs,.ynav{background:${k(7)}}.tabs button{background:${pat(7,15,8)}}.tabs button.on{background:${k(15)}}.ph{color:${k(0)}}.ph .kin{color:${k(0)}}.wview{background:${k(7)}}
.doc.said{background:${pat(6,0,4)}}.bd{background:${pat(6,0,4)}}.hubdoc,.doc.plainrec,.np,.np-s,.np-1,.np-2{background:${k(15)}}.dk .rx,.dk small,.dk .ct{color:${k(7)}}.ver,.slip{background:${pat(15,14,8)}}.tgm{background:${k(14)}}.kit{background:${pat(15,14,8)};border-color:${k(6)}}
.hubdoc h3,.plainrec h3{color:${k(1)}}.np header h1{color:${k(0)}}.yard{background:${pat(0,2,4)}}.treep{background:${pat(0,6,8)}}.bark{background:${k(6)}}.bark a{color:${k(14)}!important}.doc.wild{background:${pat(0,2,4)}}.doc.unwritten{background:${pat(0,1,8)}}.doc.strand{background:${k(0)}}.np-y{background:${k(0)}}`}
/* four: black on the light one for anything to be read, and the other two for everything else */
function skinCGA(k){const rule=c=>`{background:repeating-linear-gradient(transparent 0 calc(var(--lh) - var(--l)),${k(c)} calc(var(--lh) - var(--l)) var(--lh)) ${k(3)}}`,bar=(i,j)=>`background:${k(i)};color:${k(j)}`;
  return`.b-s${rule(1)}.b-1${rule(1)}.b-2${rule(1)}.b-g${rule(1)}.b-1{border-left:calc(var(--u)*3) double ${k(2)}}.b-2{border-left:calc(var(--u)*14) solid ${k(3)};box-shadow:inset var(--l) 0 ${k(2)}}.letter.b-1,.letter.b-2{border-left:0}
.ph{${bar(1,0)};border-bottom:var(--l) solid ${k(0)}}.ph .kin{color:${k(0)}}.tabs{background:${k(1)}}.tabs button{${bar(3,0)}}.tabs button.on{${bar(0,3)}}.ynav{${bar(1,0)}}
.pencil{color:${k(0)}}.pencil::before{background:${k(2)};padding:0 var(--u);left:0}.unwritten .pencil,.bbs .pencil,.strand .pencil,.wild .pencil,.yard .pencil,.treep .pencil{color:${k(2)}}.unwritten .pencil::before,.bbs .pencil::before,.strand .pencil::before,.wild .pencil::before,.yard .pencil::before,.treep .pencil::before{background:none}
.hubdoc h3,.plainrec h3,.book h3,.np h3,.doc.journal .lt{${bar(2,0)};padding:0 calc(var(--u)*4);border:0}.doc.said{background:${pat(2,0,8)}}.bd{background:${pat(2,0,8)}}.ver,.slip,.letter,.stuck,.tgm,.card,.kit,.clip,.ad{border:var(--l) solid ${k(0)}}.tgm{${bar(1,0)}}.kit{${bar(3,0)}}.stone{${bar(3,0)}!important}.stone.g-1,.stone.g-2,.stone.g-k{background:${k(2)}}.stone.g-3,.stone.g-4,.stone.g-5,.stone.g-g,.stone.g-h,.stone.g-e,.stone.g-w{background:${k(1)}}.stone.g-y{background:${k(0)};color:${k(1)}!important}
.str.under{${bar(2,0)}}.str.under .y{color:${k(0)}}.bark{${bar(2,0)}}.bark a{color:${k(0)}!important}.chat{background:${pat(3,1,4)}}.bub p{border:var(--l) solid ${k(0)}}.chain .y,.turn .y,.occ .y,.signs .y,.rec span{color:${k(0)}}.str.on{background:${pat(3,1,4)}}
.futs button:hover,.futs button:focus-visible{${bar(0,3)}}.hs{border-color:${k(2)}}.dk .rx,.dk small,.dk .ct{color:${k(1)}}.cov{background:linear-gradient(90deg,${k(1)} 0 34%,${k(2)} 34% 67%,${k(3)} 67%)}`}
/* ---------- putting it on ---------- */
/* how big a dot of the lettering is: an exact number of the screen's own dots, close to what is comfortable to read */
const dotU=()=>{const d=devicePixelRatio||1;return CARD.k==='vga'?Math.max(1,Math.round(d))/d:Math.max(1,Math.round((d<1.3?2:innerWidth<500?1.4:1.55)*d))/d};
function skinVars(){const s=document.documentElement.style,V=CARD.k==='vga',C=isCGA(),u=SKIN.u,f=u*(V?16:8),set=o=>{for(const k in o)s.setProperty('--'+k,o[k])};
  set({u:u+'px',l:(V?Math.max(1,Math.round(devicePixelRatio))/devicePixelRatio:u)+'px',f:f+'px',F:f*2+'px',lh:Math.round(f*(V?1.3125:1.5)*8)/8+'px',LH:f*(V?2.25:2.5)+'px',k:V?1.08:(u/1.5*1.36).toFixed(3),pf:`'BAS ${V?'V':C?'C':'E'}',monospace`,pm:`'BAS ${V?'16m':'8m'}',monospace`});
  if(C){pal.forEach((c,i)=>s.setProperty('--c'+i,c));const c=i=>`var(--c${i})`;set({desk:c(0),face:c(3),shadow:c(0),hi:c(3),ink:c(0),title:c(1),titleInk:c(0),paper:c(3),mute:c(0),bev:`inset calc(var(--l)*-1) calc(var(--l)*-1) ${c(2)}`,bevIn:'none',hard:`calc(var(--u)*2) calc(var(--u)*2) 0 ${c(0)}`});return}
  const E={desk:'#000000',face:'#aaaaaa',shadow:'#555555',hi:'#ffffff',ink:'#000000',title:'#0000aa',titleInk:'#ffffff',paper:'#ffffff',mute:'#555555'},W={desk:'#000000',face:'#c0c0c0',shadow:'#808080',hi:'#ffffff',ink:'#000000',title:'#000080',titleInk:'#ffffff',paper:'#ffffff',mute:'#505050'};set({...(V?W:E),bev:'inset var(--l) var(--l) var(--hi),inset calc(var(--l)*-1) calc(var(--l)*-1) var(--shadow)',bevIn:'inset var(--l) var(--l) var(--shadow)',hard:`calc(var(--u)*2) calc(var(--u)*2) 0 ${V?'#00000055':'#555555'}`})}
function skinOn(){const css=$('css'),R_=document.documentElement;let st=$('skin');if(!LOW){css.disabled=false;if(st)st.textContent='';R_.removeAttribute('style');delete R_.dataset.card;SKIN.k='';return}
  if(!SKIN.src)SKIN.src=css.textContent.replace(/\/\*[\s\S]*?\*\//g,'');if(!st){st=document.createElement('style');st.id='skin';css.after(st)}SKIN.u=dotU();framePal(T);skinVars();const k=CARD.k+'|'+palK+'|'+SKIN.u;if(SKIN.k!==k){SKIN.k=k;st.textContent=skinTree(cssTree(SKIN.src))+skinHand()}css.disabled=true;R_.dataset.card=CARD.k}
/* colors written into a page itself */
function skinPage(root){if(!LOW)return;for(const e of root.querySelectorAll('[style]')){const s=e.style,g=k=>s.getPropertyValue('--'+k).trim();if(s.fontFamily)s.fontFamily='';if(s.transform)s.transform='';
    const P_=g('pan')||g('pa'),dk=P_?lumC(parseCol(P_)||[255,255,255])<.46:!!e.closest('.doc.unwritten,.doc.strand,.doc.bbs,.doc.wild,.yard,.treep,.np-y,.ver.un');
    for(const k of['pan','pa','bg','c']){const v=parseCol(g(k)||'');if(v)s.setProperty('--'+k,paperTo(v))}for(const k of['tx','lk']){const v=parseCol(g(k)||'');if(v)s.setProperty('--'+k,inkTo(v,dk))}{const v=parseCol(g('hd')||'');if(v)s.setProperty('--hd',isCGA()&&!dk&&e.classList.contains('blg')?cc_(0):inkTo(v,dk))}
    if(g('hu')){const h=+g('hu'),H=q=>{const a=((h+q)%360+360)%360,f=n=>{const z=(n+a/30)%12;return Math.round(255*(.58-.36*Math.max(-1,Math.min(z-3,9-z,1))))};return[f(0),f(8),f(4),1]};const N=CARD.k==='vga'?c=>q18(c):c=>pal[inkOf(q18(c),0)];s.setProperty('--ca',N(H(0)));s.setProperty('--cb',N(H(60)));s.setProperty('--cd',N(H(130)))}
    if(s.backgroundColor&&s.backgroundImage){const c=/(\d+),\s*(\d+),\s*(\d+)/.exec(s.backgroundColor);if(c)s.backgroundColor=CARD.k==='vga'?q18([+c[1],+c[2],+c[3]]):pal[inkOf(q18([+c[1],+c[2],+c[3]]))];if(!/px/.test(s.backgroundSize))s.backgroundSize=48*SKIN.u+'px'}
    if(s.color){const c=/(\d+),\s*(\d+),\s*(\d+)/.exec(s.color);if(c)s.color=inkTo([+c[1],+c[2],+c[3],1],dk,1)}}
  for(const e of root.querySelectorAll('svg [fill],svg [stroke]'))for(const k of['fill','stroke']){const c=parseCol(e.getAttribute(k)||'');if(c)e.setAttribute(k,CARD.k==='vga'?q18(c):pal[inkOf(q18(c))])}}
/* pictures: the same picture, in what the card has. Colors are matched as they are here, without the help the night gets: one plain
   color, or a fine pattern of two that are not too far apart. What was drawn in one ink stays in one ink. */
const PICC=new Map(),INKST={wood:0,sil:0,coal:0,print:2};
function picMix(r,g,b){const key=((r>>3)<<10)|((g>>3)<<5)|(b>>3);let w=PICC.get(key);if(w)return w;const c=[(r>>3)*8.226,(g>>3)*8.226,(b>>3)*8.226],l=lumC(c),s=satC(c);
  if(isCGA()){if(s<.32){const q=STEP(Math.pow(l,1.15)*1.04);w=q>=16?[3,3,0]:[0,3,q]}else w=solve4(...c)}
  else if(l<.1)w=[0,0,0];else if(l>.93&&s<.12)w=[15,15,0];else{const z=lab(...c),Gy=i=>i===0||i===7||i===8||i===15;let best=1e9;for(let a=0;a<16;a++)for(let e=a;e<16;e++){if(s<.11&&!(Gy(a)&&Gy(e)))continue;const p=palRGB[a],q=palRGB[e],L=Math.abs(SOLID[a][0]-SOLID[e][0]),C_=Math.hypot(SOLID[a][1]-SOLID[e][1],SOLID[a][2]-SOLID[e][2]);if(L>.46||!Gy(a)&&!Gy(e)&&C_>.2)continue;for(const k of a===e?[0]:[4,8,12]){const m=k/16,y=lab(p[0]+(q[0]-p[0])*m,p[1]+(q[1]-p[1])*m,p[2]+(q[2]-p[2])*m),d=(y[0]-z[0])**2+((y[1]-z[1])**2+(y[2]-z[2])**2)*1.7+(k?.0012+L*.006+C_*.004:0);if(d<best){best=d;w=[a,e,k]}}}}
  PICC.set(key,w);return w}
function dipCanvas(c,st){if(!LOW)return c;framePal(T);if(!few())return c;const x=c.getContext('2d'),w=c.width,h=c.height,im=x.getImageData(0,0,w,h),D=new Uint32Array(im.data.buffer),one=st in INKST;
  for(let y=0,i=0;y<h;y++)for(let j=0;j<w;j++,i++){const v=D[i];if(v>>>24<90){D[i]=0;continue}const r=v&255,g=(v>>8)&255,b=(v>>16)&255;if(one){D[i]=PAL32[(r*.3+g*.59+b*.11)<118?(isCGA()?0:INKST[st]):isCGA()?3:15];continue}const m=picMix(r,g,b);D[i]=PAL32[m[2]>D44[((y&3)<<2)|(j&3)]?m[1]:m[0]]}x.putImageData(im,0,0);return c}
