/* ============================================================
   The graphics card. CGA, EGA and VGA draw the whole valley in about
   320 by 200 dots and with no more colors than the real ones had;
   SVGA is the picture as it always was.
   ============================================================ */
const hexes=s=>s.split(' ').map(h=>'#'+h);
/* the sixteen colors IBM wired into the monitor */
const RGBI=hexes('000000 0000aa 00aa00 00aaaa aa0000 aa00aa aa5500 aaaaaa 555555 5555ff 55ff55 55ffff ff5555 ff55ff ffff55 ffffff');
/* CGA could show four at a time, out of a few fixed sets: dark, and three to go with it */
const CGAP={green:hexes('000000 55ff55 ff5555 ffff55'),pink:hexes('000000 55ffff ff55ff ffffff'),red:hexes('000000 55ffff ff5555 ffffff'),sea:hexes('0000aa 55ffff ff55ff ffffff')};
const CGAERA={f:'green',v:'green',t:'green',s:'green',c:'pink',m:'red',y:'pink',k:'green',g:'green',h:'green',w:'sea',z:'pink',e:'green',x:'pink',o:'green'};
const CARDS={cga:{k:'cga',nm:'CGA',dots:64000,colors:4},ega:{k:'ega',nm:'EGA',dots:64000,colors:16},vga:{k:'vga',nm:'VGA',dots:64000,colors:256},svga:{k:'svga',nm:'SVGA'}};
let CARD=CARDS.svga,LOW=null,PIXEL=1;        // LOW is the card when it is one of the old ones; PIXEL is how big one of its dots is, in page pixels
let palK='',pal=null,palRGB=null;
/* Every color the scene uses is matched once, by eye (in Oklab, where equal distances look equal), to one of the card's colors or to
   a pattern of two of them. Patterns of two colors that fight are avoided, and so is gray standing in for a color. */
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
function lab(r,g,b){r=lin(r);g=lin(g);b=lin(b);const l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.026*l+.7828*m-.8087*s]}
const LUTN=32768,LA=new Uint8Array(LUTN),LBb=new Uint8Array(LUTN),LV=new Uint8Array(LUTN),PAL32=new Uint32Array(256);
const D44=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v+.5);
/* gain and gam lift the dark, sat pushes the color, wc is how much color matters beside lightness, con how much a rough pattern is disliked */
const TUNE={cga:{gain:1.3,gam:.95,sat:1.3,vib:1.5,wc:1.2,con:.06,dark:.62,steps:[1,2,4,6,8,10,12,14]},ega:{gain:1.3,gam:.95,sat:1.3,vib:2,wc:2.2,con:.10,dark:.5,steps:[1,2,4,6,8,10,12,14]}};
let MIX=[],SOLID=[];
function usePal(k,cols){if(palK===k)return false;palK=k;pal=cols;palRGB=cols.map(rgb);cols.forEach((c,i)=>{PAL32[i]=P(c)});LV.fill(255);INKC.clear();TSPR.clear();TMIX.clear();LOOKS.clear();skyK='';bufF=-1;const U=TUNE[CARD.k],n=cols.length,L=palRGB.map(c=>lab(...c));SOLID=L;MIX=L.map((l,i)=>[i,i,0,l[0],l[1],l[2],0]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const p=palRGB[i],q=palRGB[j],f=(L[i][0]-L[j][0])**2+((L[i][1]-L[j][1])**2+(L[i][2]-L[j][2])**2)*1.5;for(const k of U.steps){const m=k/16,z=lab(p[0]+(q[0]-p[0])*m,p[1]+(q[1]-p[1])*m,p[2]+(q[2]-p[2])*m);MIX.push([i,j,k,z[0],z[1],z[2],f*m*(1-m)*U.con])}}return true}
/* a color as the card's artist would have read it */
function tone(r,g,b){const U=TUNE[CARD.k]||TUNE.ega,l0=r*.3+g*.59+b*.11,sat=U.sat+U.vib*Math.max(0,1-l0/110),f=v=>255*Math.pow(Math.min(1,Math.max(0,l0+(v-l0)*sat)*U.gain/255),U.gam);return lab(f(r),f(g),f(b))}
/* CGA is too few for matching by eye. Each color goes by what kind it is, warm, cool or neither, and how light: black, then more and
   more dots of the color for its kind, and the light color where it is pale */
const KIND=[2,1,3];
function kindOfC(r,g,b){const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;if(d<M*.16||d<9)return 2;let h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(palK==='cgagreen')return h<31||h>290?0:h<68?2:1;return h<33||h>=256?0:h<74?2:1}
const lightOf=(r,g,b)=>{const M=Math.max(r,g,b),t=(.55*(r*.3+g*.59+b*.11)+.45*M)/255;return Math.pow(Math.min(1,t*1.22),1.45)};
const STEP=f=>f<.05?0:f<.16?2:f<.3?4:f<.44?6:f<.6?8:f<.74?10:f<.9?12:16;
function solve4(r,g,b){const k=kindOfC(r,g,b),t=lightOf(r,g,b),X=KIND[k];if(k===2){const q=STEP(t*1.02);return q>=16?[3,3,0]:[0,3,q]}if(t<.42){const q=STEP(t/.42);return q>=16?[X,X,0]:[0,X,q]}const q=STEP((Math.min(r,g,b)/Math.max(r,g,b)-.5)/.38);return q>=16?[3,3,0]:[X,3,q]}
function solve(key){const r=((key>>10)&31)*8.226,g=((key>>5)&31)*8.226,b=(key&31)*8.226;for(let i=0;i<palRGB.length;i++){const p=palRGB[i];if(Math.abs(p[0]-r)+Math.abs(p[1]-g)+Math.abs(p[2]-b)<16){LA[key]=LBb[key]=i;LV[key]=0;return}}if(CARD.colors===4){const z=solve4(r,g,b);LA[key]=z[0];LBb[key]=z[1];LV[key]=z[2];return}
  const c=tone(r,g,b),{wc,dark}=TUNE[CARD.k],dk=c[0]<dark;let best=1e12,w=MIX[0];for(const m of MIX){if(dk&&m[0]!==0)continue;const e=m[3]-c[0],h=m[4]-c[1],i=m[5]-c[2],d=e*e+(h*h+i*i)*wc+m[6];if(d<best){best=d;w=m}}LA[key]=w[0];LBb[key]=w[1];LV[key]=w[2]}
/* the one color of the card nearest to this one, leaving some out: for things too small to carry a pattern */
const INKC=new Map();
function inkOf(h,not=-1){const k=h+not;let v=INKC.get(k);if(v!==undefined)return v;if(CARD.colors===4){const[r,g,b]=rgb(h),q=kindOfC(r,g,b),t=lightOf(r,g,b),X=KIND[q],w=Math.min(r,g,b)/Math.max(1,r,g,b);v=pal.indexOf(h);if(v<0)v=t<.1?0:q===2?(t>.3?3:0):t>.42&&w>.7?3:X;if(v===not)v=not===0?X:not===3?(q===2?(t>.6?1:0):X):t>.3?3:0;INKC.set(k,v);return v}const c=tone(...rgb(h)),wc=TUNE[CARD.k].wc;let best=1e9;v=0;for(let i=0;i<SOLID.length;i++){if(i===not)continue;const m=SOLID[i],e=m[0]-c[0],g=m[1]-c[1],b=m[2]-c[2],d=e*e+(g*g+b*b)*wc;if(d<best){best=d;v=i}}INKC.set(k,v);return v}
/* a pattern on purpose: k dots in sixteen of color j over color i */
const MIXH=new Map();
function mixHex(i,j,k){const n=palK+i+'.'+j+'.'+k;let h=MIXH.get(n);if(!h){const p=palRGB[i],q=palRGB[j],c=[0,1,2].map(a=>Math.round(p[a]+(q[a]-p[a])*k/16));h='#'+((1<<24)|(c[0]<<16)|(c[1]<<8)|c[2]).toString(16).slice(1);MIXH.set(n,h)}const[r,g,b]=rgb(h),key=((r&0xf8)<<7)|((g&0xf8)<<2)|(b>>3);LA[key]=i;LBb[key]=j;LV[key]=k;return h}
/* leaves, in what the card has: in shadow, leaf, in the light, and where it catches the light; then the trunk, and snow */
function fewLeaf(kind,se,dim){const m=mixHex;if(LOW.colors===4){const sea=palK==='cgasea',X=kind!=='pine'&&se===2?(kind==='birch'?3:2):1;if(dim)return[m(0,X,0),m(0,X,2),m(0,X,4),m(0,X,8),m(0,2,sea?6:4),m(0,3,6)];return[m(0,X,4),m(0,X,10),pal[X],X===3?pal[3]:m(X,3,6),m(0,2,12),pal[3]]}
  const g=kind==='pine'?[m(0,2,6),m(0,2,10),pal[2],m(2,3,8)]:se===2?(kind==='birch'?[m(0,6,12),pal[6],m(6,14,8),pal[14]]:[m(0,4,12),pal[4],m(4,6,10),m(6,14,4)]):kind==='birch'?[m(0,2,8),pal[2],m(2,10,6),m(2,10,10)]:[m(0,2,6),m(0,2,12),pal[2],m(2,10,6)];if(dim)return[m(0,kind!=='pine'&&se===2?4:2,2),m(0,kind!=='pine'&&se===2?4:2,4),m(0,kind!=='pine'&&se===2?6:2,6),m(0,kind!=='pine'&&se===2?6:3,8),m(0,8,6),m(0,7,6)];return[...g,kind==='birch'?pal[7]:m(0,6,10),pal[15]]}
/* the wall of a lit room: one plain color, a different one behind every window */
function fewWall(L,wall,n){if(LOW.colors===4)return/fire|candle|oil|lamp/.test(L)?(palK==='cgagreen'?[2,2,3][n%3]:[2,3,2][n%3]):L==='neon'?[1,2,2,1,0][n%5]:/grow/.test(L)?2:/water|dark/.test(L)?1:/night|moon/.test(L)?0:[3,3,1,3,2,3][n%6];
  if(/night|moon/.test(L))return 1;if(L==='fire'||L==='candle')return[4,6,6][n%3];if(L==='neon')return[5,1,9,5,8,3][n%6];if(L==='grow')return 5;if(L==='water'||L==='dark')return[3,1][n%2];if(L==='office')return[7,15,7,3][n%4];if(L==='led'||L==='soft')return[7,15,11,7,13][n%5];
  const[r,g,b]=rgb(wall),M=Math.max(r,g,b),d=M-Math.min(r,g,b);if(d<M*.1)return[7,15,7][n%3];const h=(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60;if(L==='gas'||L==='oil'||L==='lamp')return h<70?[6,6,14][n%3]:h<170?2:h<260?3:5;return h<16||h>=335?[12,4,7][n%3]:h<48?[14,6,14,7][n%4]:h<72?[14,14,7][n%3]:h<165?[2,7,10][n%3]:h<205?[3,11,3][n%3]:h<262?[9,7,9][n%3]:[5,13,5][n%3]}
/* VGA: 256 at a time out of 262,144. The palette is picked from what is on the picture, the most different colors first, and picked
   again when something turns up that it has nothing close to */
const V18=new Int16Array(262144),VCNT=new Uint16Array(262144),VR=new Uint8Array(256),VG=new Uint8Array(256),VB=new Uint8Array(256);let vN=0,vBad=1,vAt=-1e9;
function vgaReset(){vN=0;vBad=1;vAt=-1e9}
const vKey=v=>((v&0xfc)<<10)|((v>>4)&0xfc0)|((v>>18)&63);
function vgaPick(D,n){const K=[];for(let i=0;i<n;i++){const k=vKey(D[i]);if(VCNT[k]===0)K.push(k);if(VCNT[k]<65535)VCNT[k]++}V18.fill(-1);const m=K.length,Rr=new Uint8Array(m),Gg=new Uint8Array(m),Bb=new Uint8Array(m),W=new Float32Array(m),D2=new Float32Array(m).fill(1e9);let w=0,bw=-1;for(let i=0;i<m;i++){const k=K[i];Rr[i]=k>>12;Gg[i]=(k>>6)&63;Bb[i]=k&63;W[i]=Math.pow(VCNT[k],.3);if(W[i]>bw){bw=W[i];w=i}VCNT[k]=0}
  vN=Math.min(256,m);for(let c=0;c<vN;c++){const r=VR[c]=Rr[w],g=VG[c]=Gg[w],b=VB[c]=Bb[w];PAL32[c]=(0xff000000|(Math.round(b*255/63)<<16)|(Math.round(g*255/63)<<8)|Math.round(r*255/63))>>>0;let bs=-1,nx=0;for(let i=0;i<m;i++){const e=Rr[i]-r,h=Gg[i]-g,q=Bb[i]-b,d=e*e*3+h*h*6+q*q*2;if(d<D2[i])D2[i]=d;const z=D2[i]*W[i];if(z>bs){bs=z;nx=i}}if(bs<=0){vN=c+1;break}w=nx}vBad=0}
function vgaIn(k){const r=k>>12,g=(k>>6)&63,b=k&63;let best=1e9,w=0;for(let i=0;i<vN;i++){const e=VR[i]-r,h=VG[i]-g,c=VB[i]-b,d=e*e*3+h*h*6+c*c*2;if(d<best){best=d;w=i}}if(best>24)vBad++;V18[k]=w;return w}
/* The night sky in few colors: black, more and more dots of one color toward the roofs, and the light of the place on top of that.
   [color, how much at the horizon, second color, how much] for each age */
const SKY16={f:[1,.8,0,0],v:[1,.8,6,.1],t:[1,.78,5,.16],s:[1,.7,5,.34],c:[1,.7,5,.56],m:[1,.95,9,.45],y:[5,.95,13,.8],g:[3,.55,2,.5],w:[1,.9,3,.5],z:[1,.8,9,.6],x:[1,.7,8,.4],e:[1,.8,5,.3],k:[1,.5,8,.2],h:[1,.7,3,.2],o:[8,.4,0,0],ash:[6,.5,4,.3]};
const SKY4={f:[1,.16,0,0],v:[2,.14,0,0],t:[2,.3,0,0],s:[2,.5,3,.1],c:[2,.55,0,0],m:[1,.45,0,0],y:[2,1,3,.14],g:[1,.6,0,0],w:[1,.4,0,0],z:[1,.5,0,0],x:[1,.3,0,0],e:[2,.4,0,0],k:[2,.1,0,0],h:[1,.2,0,0],o:[0,0,0,0],ash:[2,.7,3,.12]};
let skyCv=null,skyX=null,skyK='';
function skyFew(t,gy,dim){const c=eraS(t);if(ALTS>-16){const B=skyBands(c),g=Math.round(gy/2)*2,k=[palK,VW,VH,g,B].join();if(k===skyK)return skyCv;skyK=k;if(!skyCv){skyCv=document.createElement('canvas');skyX=skyCv.getContext('2d')}if(skyCv.width!==VW||skyCv.height!==VH){skyCv.width=VW;skyCv.height=VH}const im=skyX.createImageData(VW,VH);bandsInto(new Uint32Array(im.data.buffer),B,g);skyX.putImageData(im,0,0);return skyCv}
  const ash=G.path==='ash'&&t>G.EB[6]&&t<G.EB[7]+30,[a,p,b,q]=(LOW.colors===4?SKY4:SKY16)[ash?'ash':c]||SKY16.c,g=Math.round(gy/2)*2,d=1-Math.round(dim*8)/8,k=[palK,VW,VH,g,a,b,d].join();if(k===skyK)return skyCv;skyK=k;if(!skyCv){skyCv=document.createElement('canvas');skyX=skyCv.getContext('2d')}if(skyCv.width!==VW||skyCv.height!==VH){skyCv.width=VW;skyCv.height=VH}const im=skyX.createImageData(VW,VH),D=new Uint32Array(im.data.buffer),K=PAL32[0],A=PAL32[a],B=PAL32[b];
  for(let y=0,i=0;y<VH;y++){const h=clamp(1-(g-y)/Math.max(40,Math.min(g,VH*1.15)),0,1),la=p*Math.pow(clamp((h-.12)/.88,0,1),1.5)*16*d,lb=q*Math.pow(clamp((h-.45)/.55,0,1),1.6)*16*d,r=(y&3)<<2,r2=((y+2)&3)<<2;for(let x=0;x<VW;x++,i++)D[i]=lb>D44[r2|((x+1)&3)]?B:la>D44[r|(x&3)]?A:K}skyX.putImageData(im,0,0);return skyCv}
/* what is on the picture, as the card would show it */
function dipData(D,w,h,ox=0,oy=0){const n=w*h;if(CARD.k==='vga'){if(vBad>0&&NOW-vAt>.4){vAt=NOW;vgaPick(D,n)}for(let i=0;i<n;i++){const k=vKey(D[i]);let q=V18[k];if(q<0)q=vgaIn(k);D[i]=PAL32[q]}return}
  let i=0;for(let y=0;y<h;y++){const r=((y+oy)&3)<<2;for(let x=0;x<w;x++,i++){const v=D[i],k=((v&0xf8)<<7)|((v>>6)&0x3e0)|((v>>19)&31);if(LV[k]===255)solve(k);D[i]=PAL32[LV[k]>D44[r|((x+ox)&3)]?LBb[k]:LA[k]]}}}
let scr=null,scrX=null,loCv=null,loX=null;
/* four and sixteen colors need some things drawn differently; 256 is enough for everything */
const few=()=>LOW!==null&&LOW.colors<=16;
function setCard(k){const q=cam.s/DPR,mx=cam.x+VW/2/cam.s,my=cam.y+VH/2/cam.s;SUB.on=0;fly=null;ZG=null;PICC.clear();TSPR.clear();TMIX.clear();LOOKS.clear();ARTC.clear();TILEC.clear();tlBg=null;tlDirty=1;CARD=CARDS[k]||CARDS.svga;LOW=CARD.dots?CARD:null;palK='';vgaReset();VW=0;if(LOW){if(!loCv){loCv=document.createElement('canvas');loX=loCv.getContext('2d',{willReadFrequently:true});const f0=loX.fillRect.bind(loX);loX.fillRect=(x,y,w,h)=>{if(!(w>0&&h>0))return;const a=Math.round(x),b=Math.round(y);f0(a,b,Math.max(1,Math.round(x+w)-a),Math.max(1,Math.round(y+h)-b))}}cv=loCv;ctx=loX}else{cv=scr;ctx=scrX}resize();if(G){if(AUTO){const a=autoCam(T);cam.s=a.s;cam.x=a.x;cam.y=a.y}else{/* looking at somebody: still looking at them */cam.s=clamp(q*DPR,sMin,sMax);if(LOW)cam.s=stepFor(cam.s);cam.x=mx-VW/2/cam.s;cam.y=my-VH/2/cam.s}clampCam()}bufF=-1;bufBox=null;skinOn();if(READING)READ_.fresh();if(!$('dlg').hidden)dlgClose()}
/* the colors for this frame: CGA changes its set with the age, and everything on the screen changes with it */
let PALNEW=0;
function framePal(t){if(LOW.k==='cga'){const e=G?eraS(t):'f',c=DAYK>=.5&&!'yo'.includes(e)?'red':CGAERA[e]||'pink';if(usePal('cga'+c,CGAP[c]))PALNEW=1}else if(LOW.k==='ega'&&usePal('ega',RGBI))PALNEW=1}
function syncPal(t,quiet){framePal(t);if(!PALNEW)return;PALNEW=0;PICC.clear();ARTC.clear();TILEC.clear();tlBg=null;tlDirty=1;skinOn();if(READING&&!quiet)READ_.fresh()}
/* changing it by hand: the monitor goes dark for a moment, the way they did */
function pickCard(k,quiet){if(!CARDS[k])return;const go=()=>{setCard(k);store('gfx',k);cardMarks()};if(quiet||reduce){go();return}document.body.classList.add('sw');setTimeout(()=>{go();setTimeout(()=>document.body.classList.remove('sw'),110)},60)}
const cardMarks=()=>document.querySelectorAll('[data-card]').forEach(b=>{if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',b.dataset.card===CARD.k?'true':'false')});
/* where the patterns of dots begin: they go along with the picture when it slides, and stay where they are while it zooms, or they would swarm */
const DIP={s:0,x:0,y:0,X:0,Y:0};
function dipFrom(){const s=cam.s,x=Math.round(cam.x*s),y=Math.round(cam.y*s);if(s===DIP.s){DIP.X+=x-DIP.x;DIP.Y+=y-DIP.y}DIP.s=s;DIP.x=x;DIP.y=y}
/* hand the finished picture to the screen */
function showLow(){const im=loX.getImageData(0,0,VW,VH);const D=new Uint32Array(im.data.buffer);dipFrom();dipData(D,VW,VH,DIP.X&3,DIP.Y&3);if(SAVER)saverDots(D,NOW);scrX.putImageData(im,0,0)}
