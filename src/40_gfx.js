/* ============================================================
   The pixel engine, carried over from the first Big Apple Sam: a
   small buffer of world pixels that gets blown up, people four pixels
   wide, and furniture made of little rectangles.
   ============================================================ */
const RW=16,RH=12,CW=24,CH=20;
const hash=hx,hr=h1,mod=(a,n)=>((a%n)+n)%n;
function shade(h,k){const n=parseInt(h.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(k>=0?v+(255-v)*k:v*(1+k))));return'#'+((1<<24)|(f((n>>16)&255)<<16)|(f((n>>8)&255)<<8)|f(n&255)).toString(16).slice(1)}
const PC=new Map();
/* while a room is drawn in few colors, everything in it is one solid color, and never the color of the wall behind it */
let WALLI=-1;
function P(h){if(WALLI>=0)return PAL32[inkOf(h,WALLI)];let v=PC.get(h);if(v===undefined){const n=parseInt(h.slice(1),16);v=(0xff000000|((n&255)<<16)|(n&0xff00)|((n>>16)&255))>>>0;PC.set(h,v)}return v}
const LHC=new Map();
function LH(a,b,t){t=Math.round(t*32)/32;if(t<=0)return a;if(t>=1)return b;const k=a+b+t;let v=LHC.get(k);if(v)return v;const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)+(((B>>s)&255)-((A>>s)&255))*t);v='#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1);if(LHC.size>9000)LHC.clear();LHC.set(k,v);return v}
const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};

let BX=0,BY=0,BW=0,BH=0,B32=null,bufImg=null,bufCv=null,bctx=null,S=1,BWs=0;
let KX0=0,KY0=0,KX1=0,KY1=0;
function clipAll(){KX0=BX;KY0=BY;KX1=BX+BW;KY1=BY+BH}
function clipTo(x,y,w,h){KX0=Math.max(BX,x);KY0=Math.max(BY,y);KX1=Math.min(BX+BW,x+w);KY1=Math.min(BY+BH,y+h)}
function fr(x,y,w,h,c){const x0=x<KX0?KX0:x,y0=y<KY0?KY0:y,x1=x+w>KX1?KX1:x+w,y1=y+h>KY1?KY1:y+h;if(x0>=x1||y0>=y1)return;
  const a=(x0-BX)*S,b=(x1-BX)*S;for(let yy=(y0-BY)*S,ye=(y1-BY)*S;yy<ye;yy++){const o=yy*BWs;B32.fill(c,o+a,o+b)}}
let SIL=false,HIACC=null;
/* the era as the picture sees it: o is the long empty stretch after Ash, when nobody and nothing keeps house */
const eraS=t=>{const c=eraC(G,t);return c==='x'&&G.path!=='clockwork'?'o':c};
function blRaw(i,r,g,b,a){const v=B32[i],va=v>>>24;
  if(va===0){B32[i]=((((a*255)|0)<<24)|(b<<16)|(g<<8)|r)>>>0;return}
  const ia=1-a;B32[i]=((va<<24)|(((((v>>16)&255)*ia+b*a)|0)<<16)|(((((v>>8)&255)*ia+g*a)|0)<<8)|(((v&255)*ia+r*a)|0))>>>0}
function bl(x,y,r,g,b,a){if(x<KX0||x>=KX1||y<KY0||y>=KY1)return;
  if(S===1){blRaw((y-BY)*BW+x-BX,r,g,b,a);return}if(S===2){const o=(y-BY)*2*BWs+(x-BX)*2;blRaw(o,r,g,b,a);blRaw(o+1,r,g,b,a);blRaw(o+BWs,r,g,b,a);blRaw(o+BWs+1,r,g,b,a);return}
  const o=(y-BY)*S*BWs+(x-BX)*S;for(let j=0;j<S;j++)for(let k=0;k<S;k++)blRaw(o+j*BWs+k,r,g,b,a)}
function pp(x,y,c){if(x<KX0||x>=KX1||y<KY0||y>=KY1)return;if(SIL){bl(x,y,70,28,40,.55);return}
  if(S===1){B32[(y-BY)*BW+x-BX]=c;return}if(S===2){const o=(y-BY)*2*BWs+(x-BX)*2;B32[o]=c;B32[o+1]=c;B32[o+BWs]=c;B32[o+BWs+1]=c;return}
  const o=(y-BY)*S*BWs+(x-BX)*S;for(let j=0;j<S;j++)B32.fill(c,o+j*BWs,o+j*BWs+S)}
/* sub-pixel writes for the 3x close-up buffer (coordinates are world*S) */
function ps(sx,sy,c){const x=Math.floor(sx/S),y=Math.floor(sy/S);if(x<KX0||x>=KX1||y<KY0||y>=KY1)return;const i=(sy-BY*S)*BWs+(sx-BX*S);if(SIL){blRaw(i,70,28,40,.55);return}B32[i]=c}
function fs(sx,sy,sw,sh,c){const x0=Math.max(sx,KX0*S),y0=Math.max(sy,KY0*S),x1=Math.min(sx+sw,KX1*S),y1=Math.min(sy+sh,KY1*S);if(x0>=x1||y0>=y1)return;
  for(let yy=y0;yy<y1;yy++){const o=(yy-BY*S)*BWs-BX*S;B32.fill(c,o+x0,o+x1)}}
const PSC=new Map();function PS(h,k){if(WALLI>=0)return P(shade(h,k));const key=h+k;let v=PSC.get(key);if(v===undefined){v=P(shade(h,k));PSC.set(key,v)}return v}
function bev(x,y,w,h,c){if(w<=0||h<=0)return;fs(x*S,y*S,w*S,1,PS(c,.16));fs(x*S,(y+h)*S-1,w*S,1,PS(c,-.24));if(h*S>2)fs((x+w)*S-1,y*S+1,1,h*S-2,PS(c,-.1))}
/* half-pixel write, used for close-up people when the buffer is at double resolution */
function ph(hx,hy,c){const x=hx>>1,y=hy>>1;if(x<KX0||x>=KX1||y<KY0||y>=KY1)return;const i=(hy-BY*2)*BWs+(hx-BX*2);if(SIL){blRaw(i,70,28,40,.55);return}B32[i]=c}
function lit(x,y,w,h,mr,mg,mb){const x0=Math.max(x,KX0),y0=Math.max(y,KY0),x1=Math.min(x+w,KX1),y1=Math.min(y+h,KY1);
  for(let yy=(y0-BY)*S,ye=(y1-BY)*S;yy<ye;yy++){const o=yy*BWs;for(let xx=(x0-BX)*S,xe=(x1-BX)*S;xx<xe;xx++){const i=o+xx,v=B32[i];if(!v)continue;
    let r=((v&255)*mr)|0,g=(((v>>8)&255)*mg)|0,b=(((v>>16)&255)*mb)|0;if(r>255)r=255;if(g>255)g=255;if(b>255)b=255;
    B32[i]=(0xff000000|(b<<16)|(g<<8)|r)>>>0}}}

/* ---------- one way to draw a rectangle, whichever way we are drawing ----------
   Close up, rectangles go into the pixel buffer; far away they go straight to the screen. Everything outdoors is
   written once, with R2, and works for both. */
let R2=null,FAR=false,LOD=1;
const R2buf=(x,y,w,h,c,a)=>{x=Math.round(x);y=Math.round(y);w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));if(a===undefined||a>=1){fr(x,y,w,h,P(c));return}if(a<=.01)return;const[r,g,b]=rgb(c);const x0=Math.max(x,KX0),y0=Math.max(y,KY0),x1=Math.min(x+w,KX1),y1=Math.min(y+h,KY1);for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++)bl(xx,yy,r,g,b,a)};
const R2ov=(x,y,w,h,c,a)=>{const s=cam.s,x0=Math.round((x-cam.x)*s),y0=Math.round((y-cam.y)*s),x1=Math.round((x+w-cam.x)*s),y1=Math.round((y+h-cam.y)*s);if(x1<0||x0>VW||y1<0||y0>VH)return;if(few()&&(a===undefined||a>=.5)&&x1-x0<5&&y1-y0<5&&(x1-x0)*(y1-y0)<12){c=pal[inkOf(c)];a=1}if(a!==undefined&&a<1)ctx.globalAlpha=a<0?0:a;ctx.fillStyle=c;ctx.fillRect(x0,y0,Math.max(1,x1-x0),Math.max(1,y1-y0));if(a!==undefined&&a<1)ctx.globalAlpha=1};
/* little pictures: drawn once from strings or code, then stamped */
function sprite(w,h,f){const px=new Uint32Array(w*h);const put=(x,y,c,ww=1,hh=1)=>{x=Math.round(x);y=Math.round(y);for(let yy=y;yy<y+hh;yy++)for(let xx=x;xx<x+ww;xx++)if(xx>=0&&yy>=0&&xx<w&&yy<h)px[yy*w+xx]=c?P(c):0};const get=(x,y)=>x>=0&&y>=0&&x<w&&y<h?px[y*w+x]:0;f(put,get);return{w,h,px,cv:null}}
function sprCv(sp){if(sp.cv)return sp.cv;const c=document.createElement('canvas');c.width=sp.w;c.height=sp.h;const g=c.getContext('2d'),im=g.createImageData(sp.w,sp.h);new Uint32Array(im.data.buffer).set(sp.px);g.putImageData(im,0,0);return sp.cv=c}
function stamp(sp,x,y,a){if(FAR){const s=cam.s,x0=Math.round((x-cam.x)*s),y0=Math.round((y-cam.y)*s),x1=Math.round((x+sp.w-cam.x)*s),y1=Math.round((y+sp.h-cam.y)*s);if(x1<0||x0>VW||y1<0||y0>VH)return;if(a!==undefined)ctx.globalAlpha=a;ctx.drawImage(sprCv(sp),x0,y0,x1-x0,y1-y0);if(a!==undefined)ctx.globalAlpha=1;return}
  x=Math.round(x);y=Math.round(y);const x0=Math.max(0,KX0-x),x1=Math.min(sp.w,KX1-x),y0=Math.max(0,KY0-y),y1=Math.min(sp.h,KY1-y);if(x0>=x1||y0>=y1)return;
  for(let yy=y0;yy<y1;yy++){const row=yy*sp.w;for(let xx=x0;xx<x1;xx++){const c=sp.px[row+xx];if(!c)continue;if(a!==undefined&&a<1){bl(x+xx,y+yy,c&255,(c>>8)&255,(c>>16)&255,a);continue}if(S===1)B32[(y+yy-BY)*BW+x+xx-BX]=c;else{const o=(y+yy-BY)*S*BWs+(x+xx-BX)*S;for(let j=0;j<S;j++)B32.fill(c,o+j*BWs,o+j*BWs+S)}}}}
/* in few colors the light around a lamp is a ring of dots that thins out */
function glowFew(x,y,r,c,a){const q=Math.min(1,a*3.4);if(FAR){const s=cam.s,X=Math.round((x-cam.x)*s),Y=Math.round((y-cam.y)*s),n=Math.min(18,Math.round(r*s));if(n<2||X<-n||X>VW+n||Y<-n||Y>VH+n)return;ctx.fillStyle=pal[inkOf(c,0)];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=(i*i+j*j)/(n*n);if(d<1&&q*(1-d)*11>D44[((j&3)<<2)|(i&3)])ctx.fillRect(X+i,Y+j,1,1)}return}
  const k=PAL32[inkOf(c,0)],X=Math.round(x)*S,Y=Math.round(y)*S,n=Math.round(r*S);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=(i*i+j*j)/(n*n);if(d<1&&q*(1-d)*11>D44[((j&3)<<2)|(i&3)])ps(X+i,Y+j,k)}}
function glowAt(x,y,r,c,a){if(few())return glowFew(x,y,r,c,a);if(FAR){const s=cam.s,X=(x-cam.x)*s,Y=(y-cam.y)*s,R=r*s;if(X<-R||X>VW+R||Y<-R||Y>VH+R||R<1.5)return;const g=ctx.createRadialGradient(X,Y,0,X,Y,R),[q,w,e]=rgb(c);g.addColorStop(0,`rgba(${q},${w},${e},${a})`);g.addColorStop(1,`rgba(${q},${w},${e},0)`);ctx.fillStyle=g;ctx.fillRect(X-R,Y-R,R*2,R*2);return}
  const[q,w,e]=rgb(c),rr=r*r;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const d=dx*dx+dy*dy;if(d<rr)bl(Math.round(x+dx),Math.round(y+dy),q,w,e,a*(1-d/rr))}}

function drawPerson0(p,X,oy,pose,face,f8,row,o){
  if(S===3){HIACC=[];const inf=drawPersonCore(p,X,oy,pose,face,f8,row,o);const acc=HIACC;HIACC=null;renderHi3(p,acc,inf,face,pose,o);return inf}
  if(S!==2)return drawPersonCore(p,X,oy,pose,face,f8,row,o);
  HIACC=[];const inf=drawPersonCore(p,X,oy,pose,face,f8,row,o);const acc=HIACC;HIACC=null;renderHi(p,acc,inf,face,pose);return inf;
}
/* close-up renderer: each world pixel becomes 2x2, with a rounded head, an eye, shaded arms, hands and low shoes */
function renderHi(p,acc,inf,face,pose){
  const Sk=P(p.cS),Hc=P(p.cH),T=P(p.cT),Pn=P(p.cP),F=P(p.cF),Ht=p.hat?P(p.hat):0;const tk=few(),PT=tk?[0,Sk,Hc,T,Pn,F,Ht,P(p.cK||p.cP)]:null,kS=tk?1:Sk,kH=tk?2:Hc,kT=tk?3:T,kP=tk?4:Pn,kF=tk?5:F,kC=tk?6:Ht;
  if(few())p._ta=T;else if(!p._ta)p._ta=P(shade(p.cT,-.24));const Ta=p._ta;
  const hx=inf.hxw,hy=inf.hy,hasHead=hx!==undefined;
  let tx0=1e9,tx1=-1e9,ty0=1e9,ty1=-1e9;
  for(let i=0;i<acc.length;i+=3)if(acc[i+2]===kT){const x=acc[i],y=acc[i+1];if(x<tx0)tx0=x;if(x>tx1)tx1=x;if(y<ty0)ty0=y;if(y>ty1)ty1=y}
  const hasT=tx1>=tx0&&tx1-tx0<=3,hands=pose!=='pushup'&&pose!=='lieSofa';
  for(let i=0;i<acc.length;i+=3){
    const x=acc[i],y=acc[i+1],c=acc[i+2],cc=tk?PT[c]:c;
    if(hasHead&&y>=hy&&y<=hy+1&&x>=hx&&x<=hx+1&&(c===kH||c===kS||c===kC))continue;
    const X2=x*2,Y2=y*2;
    if(c===kF&&kF!==kP){ph(X2,Y2,Pn);ph(X2+1,Y2,Pn);ph(X2,Y2+1,F);ph(X2+1,Y2+1,F);continue}
    if(c===kT&&hasT){const L=x===tx0,R=x===tx1,top=y===ty0,bot=y===ty1;
      for(let sy=0;sy<2;sy++)for(let sx=0;sx<2;sx++){const edge=(L&&sx===0)||(R&&sx===1);
        if(top&&sy===0&&edge)continue;let col=T;if(edge)col=Ta;if(bot&&sy===1&&edge&&hands)col=Sk;ph(X2+sx,Y2+sy,col)}continue}
    if(c===kS&&hasT&&(x<tx0||x>tx1)){const sx=x<tx0?1:0;ph(X2+sx,Y2,Sk);ph(X2+sx,Y2+1,Sk);continue}
    ph(X2,Y2,cc);ph(X2+1,Y2,cc);ph(X2,Y2+1,cc);ph(X2+1,Y2+1,cc);
  }
  if(hasHead){const X2=hx*2,Y2=hy*2,A=Ht||Hc,E=inf.closed?P(shade(p.cS,-.35)):P('#1e1a1a');
    const back=p.longHair&&!Ht?Hc:0;
    const rows=[[0,A,A,0],[A,A,A,A],[Ht?Sk:Hc,Sk,E,Sk],[back,Sk,Sk,0]];
    for(let r=0;r<4;r++)for(let k=0;k<4;k++){const c=rows[r][k];if(!c)continue;ph(X2+(face>0?k:3-k),Y2+r,c)}
    if(Ht)ph(X2+(face>0?4:-1),Y2+1,Ht);
  }
}
/* SVGA close-ups: each world pixel becomes 3x3, with a proper little head and face */
const SMILE=new Set(['ha','heart','sparkle','note','idea']),FROWN=new Set(['tear','sigh','anger','sweat']);
function renderHi3(p,acc,inf,face,pose,o){
  const Sk=P(p.cS),Hc=P(p.cH),T=P(p.cT),Pn=P(p.cP),F=P(p.cF),Ht=p.hat?P(p.hat):0;const tk=few(),PT=tk?[0,Sk,Hc,T,Pn,F,Ht,P(p.cK||p.cP)]:null,kS=tk?1:Sk,kH=tk?2:Hc,kT=tk?3:T,kP=tk?4:Pn,kF=tk?5:F,kC=tk?6:Ht;
  const Fw=tk,Ta=Fw?T:PS(p.cT,-.22),Tc=Fw?T:PS(p.cT,-.1),Pd=Fw?Pn:PS(p.cP,-.25),SkD=Fw?Sk:PS(p.cS,-.22);
  const hx=inf.hxw,hy=inf.hy,hasHead=hx!==undefined;
  let tx0=1e9,tx1=-1e9,ty0=1e9,ty1=-1e9;
  for(let i=0;i<acc.length;i+=3)if(acc[i+2]===kT){const x=acc[i],y=acc[i+1];if(x<tx0)tx0=x;if(x>tx1)tx1=x;if(y<ty0)ty0=y;if(y>ty1)ty1=y}
  const upright=pose!=='lieSofa'&&pose!=='pushup'&&pose!=='lie';
  const hasT=upright&&tx1>=tx0&&tx1-tx0<=3,hands=upright,mid=(tx0+tx1)/2;
  for(let i=0;i<acc.length;i+=3){
    const x=acc[i],y=acc[i+1],c=acc[i+2],cc=tk?PT[c]:c;
    if(hasHead&&y>=hy&&y<=hy+1&&x>=hx&&x<=hx+1&&(c===kH||c===kS||c===kC))continue;
    const X3=x*3,Y3=y*3;
    if(c===kT&&hasT){const L=x===tx0,Rr=x===tx1,top=y===ty0,bot=y===ty1;
      for(let sy=0;sy<3;sy++)for(let sx=0;sx<3;sx++){const out=(L&&sx===0)||(Rr&&sx===2);
        if(top&&sy===0&&out)continue;let col=T;
        if(out)col=(bot&&sy===2&&hands)?Sk:Ta;
        else if(((L&&sx===1)||(Rr&&sx===1))&&!top)col=Tc;
        if(top&&sy===0&&!L&&!Rr&&sx===1)col=Sk;
        ps(X3+sx,Y3+sy,col)}continue}
    if(c===kF&&kF!==kP){for(let sx=0;sx<3;sx++){ps(X3+sx,Y3,Pn);ps(X3+sx,Y3+1,F);ps(X3+sx,Y3+2,F)}ps(X3+(face>0?3:-1),Y3+2,F);continue}
    if(c===kP&&upright){for(let sy=0;sy<3;sy++)for(let sx=0;sx<3;sx++){const inner=(x<mid&&sx===2)||(x>mid&&sx===0);ps(X3+sx,Y3+sy,inner?Pd:Pn)}continue}
    if(c===kS&&hasT&&(x<tx0||x>tx1||y<ty0)){for(let sy=0;sy<3;sy++)for(let sx=0;sx<3;sx++){if((sx!==1)&&(sy!==1))continue;ps(X3+sx,Y3+sy,Sk)}continue}
    for(let sy=0;sy<3;sy++)for(let sx=0;sx<3;sx++)ps(X3+sx,Y3+sy,cc);
  }
  if(!hasHead)return;
  const X3=hx*3,Y3=hy*3,A=Ht||Hc,emo=o&&o.emo,closed=inf.closed||(o&&o.blink);
  const st=p.hat?0:hash(p.id|0,91)%3,E=closed?SkD:P('#1e1a1a'),M=SMILE.has(emo)?P('#7a2a2a'):PS(p.cS,-.38);
  const g=[[0,A,A,A,A,0],[A,A,A,A,A,A],[A,st===1?A:Sk,st===1?A:Sk,Sk,Sk,st===2?A:Sk],[A,SkD,E,Sk,E,Sk],[p.longHair&&!Ht?Hc:0,Sk,Sk,Sk,Sk,Sk],[p.longHair&&!Ht?Hc:0,0,Sk,Sk,Sk,0]];
  if(st===2)g[0]=[A,A,A,A,A,A];
  if(emo==='anger'){g[2][2]=Hc;g[2][4]=Hc}
  if(SMILE.has(emo)){g[4][2]=M;g[4][3]=M;g[4][4]=M;if(emo==='ha')g[5][3]=M}else if(FROWN.has(emo)){g[4][3]=M;g[5][2]=SkD;g[5][4]=SkD}else g[4][3]=M;
  for(let r=0;r<6;r++)for(let k=0;k<6;k++){const c=g[r][k];if(!c)continue;ps(X3+(face>0?k:5-k),Y3+r,c)}
  if(Ht){ps(X3+(face>0?6:-1),Y3+1,Ht);ps(X3+(face>0?7:-2),Y3+1,Ht)}
}
function drawPersonCore(p,X,oy,pose,face,f8,row,o){
  const kid=p.small!==undefined?p.small:p.kid,ll=kid?1:2,tl=kid?2:3,tk=HIACC&&few(),S=tk?1:P(p.cS),Hc=tk?2:P(p.cH),T=tk?3:P(p.cT),Pn=tk?4:P(p.cP),F=tk?5:P(p.cF),Hh=p.hat?(tk?6:P(p.hat)):0;
  const yo=(o&&o.yo)||0;
  const put=(dx,dy,c)=>{if(HIACC)HIACC.push(X+dx,oy+dy+yo,c);else pp(X+dx,oy+dy+yo,c)};
  const hx=face>0?0:-1;
  const head=top=>{const hc=Hh||Hc;put(hx,top,hc);put(hx+1,top,hc);put(hx,top+1,S);put(hx+1,top+1,S);
    if(p.hat)put(face>0?hx+2:hx-1,top,hc);
    if(p.longHair&&!p.hat){const bk=face>0?hx:hx+1;put(bk,top+1,Hc);put(bk,top+2,Hc)}};
  const torso=(top,n)=>{for(let y=top;y<top+n;y++){put(-1,y,T);put(0,y,T);put(1,y,T)}if(p.belly)put(2*face,top+n-1,T)};
  const legs=(from,to,cols)=>{for(let y=from;y<=to;y++){const c=(y===to&&!kid)?F:Pn;for(const cx of cols)put(cx,y,c)}};
  switch(pose){
    case 'lie':put(0,row-1,Hc);put(1,row-1,Hc);put(0,row,S);put(1,row,S);return{tTop:row-1,head:row-1,hxw:X,hy:oy+row-1+yo,closed:true};
    case 'lieSofa':{put(0,row-1,Hc);put(1,row-1,Hc);put(0,row,S);put(1,row,S);const d=face>0?1:-1,b0=face>0?2:-1;
      for(let k=0;k<3;k++)put(b0+d*k,row,T);for(let k=3;k<5;k++)put(b0+d*k,row,Pn);return{tTop:row,head:row-1,hxw:X,hy:oy+row-1+yo,closed:true}}
    case 'sitbed':{const t0=kid?6:5;head(t0-2);torso(t0,kid?2:3);return{tTop:t0,head:t0-2,hxw:X+hx,hy:oy+t0-2+yo}}
    case 'sit':case 'sitbounce':{const r2=row-(pose==='sitbounce'&&f8%2?1:0);const tTop=r2-tl;head(tTop-2);torso(tTop,tl);put(-1,row,Pn);put(0,row,Pn);put(1,row,Pn);legs(row+1,10,[-1,1]);return{tTop,head:tTop-2,hxw:X+hx,hy:oy+tTop-2+yo}}
    case 'sitside':{const tTop=row-tl;head(tTop-2);torso(tTop,tl);put(-1,row,Pn);put(0,row,Pn);put(1,row,Pn);put(2*face,row,Pn);legs(row+1,10,[2*face]);return{tTop,head:tTop-2,hxw:X+hx,hy:oy+tTop-2+yo}}
    case 'bike':{const tTop=8-tl;head(tTop-2);torso(tTop,tl);put(0,8,Pn);put(face,8,Pn);const k=f8%2;
      if(k){put(face,9,Pn);put(face,10,F)}else{put(2*face,9,Pn);put(2*face,10,F)}put(2*face,tTop+1,S);return{tTop,head:tTop-2,hxw:X+hx,hy:oy+tTop-2+yo}}
    case 'floorsit':{const tTop=10-tl;head(tTop-2);torso(tTop,tl);put(-1,10,Pn);put(0,10,Pn);put(1,10,Pn);put(2*face,10,Pn);return{tTop,head:tTop-2,hxw:X+hx,hy:oy+tTop-2+yo}}
    case 'pushup':{const up=f8%4<2?0:1;const y=8+up;for(let k=-2;k<=2;k++)put(k*face,y,T);put(-3*face,y+1,Pn);put(-4*face,y+1,Pn);put(3*face,y-1,Hc);put(3*face,y,S);put(4*face,y,S);put(2*face,y+1,S);put(2*face,10,S);return{tTop:y,head:y-1}}
    default:{
      let dy=0;if(pose==='dance'||pose==='jump')dy=-(f8%2);if(pose==='jack'&&f8%2)dy=-1;
      let sx=0;if(pose==='slow')sx=(f8>>2)%2;
      const legTop=11-ll,tTop=legTop-tl+dy;
      const put2=(dx,dyy,c)=>put(dx+sx,dyy,c);
      const hx2=hx+sx;put2(hx,tTop-2,Hh||Hc);put2(hx+1,tTop-2,Hh||Hc);put2(hx,tTop-1,S);put2(hx+1,tTop-1,S);
      if(p.longHair&&!p.hat){const bk=face>0?hx:hx+1;put2(bk,tTop-1,Hc);put2(bk,tTop,Hc)}if(p.hat)put2(face>0?hx+2:hx-1,tTop-2,Hh);
      for(let y=tTop;y<tTop+tl;y++){put2(-1,y,T);put2(0,y,T);put2(1,y,T)}if(p.belly)put2(2*face,tTop+tl-1,T);
      let lc=[-1,1];if(pose==='walk'&&f8%2)lc=[0];
      if((pose==='jack'&&f8%2)||(pose==='yoga'&&f8%8>=4))lc=[-2,2];
      if(p.skirt){const K=tk?7:P(p.cK);put2(-1,legTop+dy,K);put2(0,legTop+dy,K);put2(1,legTop+dy,K);for(let y=legTop+dy+1;y<=10+dy;y++)for(const cx of lc)put2(cx,y,y===10+dy&&!kid?F:S)}
      else for(let y=legTop+dy;y<=10+dy;y++){const c=(y===10+dy&&!kid)?F:Pn;for(const cx of lc)put2(cx,y,c)}
      if(pose==='jack'&&f8%2){put2(-2,tTop-1,S);put2(2,tTop-1,S)}
      else if(pose==='dance'){put2(f8%4<2?-2:2,tTop-1,S)}
      else if(pose==='wave'){put2(2*face,tTop-(f8%2?2:1),S)}
      else if(pose==='argue'){put2(2*face,f8%3?tTop:tTop-2,S)}
      else if(pose==='hug'||pose==='slow'){put2(2*face,tTop+1,S);put2(2*face,tTop,S)}
      else if(pose==='yoga'){if(f8%8<4){put2(0,tTop-3,S);put2(0,tTop-4,S)}else{put2(-2,tTop,S);put2(2,tTop,S)}}
      return{tTop,head:tTop-2,dy,sx,hxw:X+hx+sx,hy:oy+tTop-2+yo};
    }
  }
}
function drawProps(p,X,oy,face,inf,f8,pose,b){
  if(!b||p.moving)return;
  const yo=b.yo||0;const put=(dx,dy,c)=>pp(X+dx,oy+dy+yo,P(c));
  if(b.arm&&f8%2&&pose!=='lie'&&pose!=='lieSofa')put(2*face,inf.tTop+1,p.cS);
  const row=p.row||8,low=pose==='sitbed'?6:pose==='floorsit'?9:pose==='sit'||pose==='sitbounce'||pose==='sitside'?row-1:inf.tTop+1;
  switch(b.prop){
    case 'book':put(face,low,'#f0e8d0');put(0,low,'#b83a3a');break;
    case 'yarn':put(2*face,row,'#d04a6a');put(face,row-1,'#c8c8c8');break;
    case 'guitar':{const y=pose==='stand'?inf.tTop+2:row;put(face,y-1,'#a8642c');put(face,y,'#a8642c');put(0,y-1,'#7a4520');put(-face,y-2,'#5a3518');put(-2*face,y-3,'#5a3518');break}
    case 'plate':put(2*face,7,'#f4f4f4');put(3*face,7,f8%4<2?'#c8642a':'#f4f4f4');break;
    case 'pizza':if(pose==='stand'){put(face,inf.tTop+1,'#d8a050');put(2*face,inf.tTop+1,'#d8a050')}else{put(2*face,7,'#e8b050');put(3*face,7,'#c83a2a')}break;
    case 'paper':put(2*face,7,'#f8f8f8');put(3*face,7,'#f8f8f8');break;
    case 'letter':put(2*face,7,'#f8f0d8');break;
    case 'pad':put(face,9,'#2e2e34');break;
    case 'phone':put(face>0?2:-2,inf.head+1,'#262626');break;
    case 'bundle':put(face,inf.tTop+1,'#bcd6f2');put(face*2,inf.tTop+1,'#bcd6f2');break;
    case 'vacuum':put(2*face,8,'#8a8a8a');put(3*face,9,'#8a8a8a');put(3*face,10,'#c0392b');put(4*face,10,'#c0392b');put(4*face,9,'#c0392b');break;
    case 'easel':{const e=3*face;put(e-1,10,'#7a5530');put(e+1,10,'#7a5530');put(e,9,'#7a5530');put(e,8,'#7a5530');
      for(let y=4;y<8;y++)for(let x=-1;x<=1;x++)put(e+x,y,'#f4efe2');put(e-1,5,p.cT);put(e+1,4,'#3a7ad8');put(e,6,'#e8c84a');break}
    case 'scope':{const s=2*face;put(s-1,10,'#555');put(s+1,10,'#555');put(s,9,'#555');put(s,8,'#555');put(s,7,'#c8c8d2');put(s+face,6,'#c8c8d2');put(s+2*face,5,'#c8c8d2');break}
    case 'mug':case 'cup':put(face*(pose==='stand'?2:1),low,b.prop==='mug'?'#e8e2d0':'#d83a3a');break;
    case 'glass':put(face*2,inf.tTop+1,'#bfe0f0');break;
    case 'wine':put(2*face,7,'#8a1a3a');put(2*face,6,'#d0d8e0');break;
    case 'popcorn':put(face,low,'#f8f0c8');put(face,low-1,'#ffffff');break;
    case 'icecream':put(face,low,'#f0c8d8');put(face,low+1,'#c8a080');break;
    case 'photo':put(face,low,'#c8b890');put(face*2,low,'#3a3a40');break;
    case 'tissue':put(face,inf.head+1,'#ffffff');break;
    case 'brush':put(face*2,inf.head+1,'#c87a3a');put(face*2,inf.head+2,'#5a3a20');break;
    case 'bag':put(face*2,inf.tTop+2,'#5a3a2a');put(face*2,inf.tTop+3,'#5a3a2a');break;
    case 'box':put(face,low,'#d84a6a');put(face*2,low,'#e8c84a');break;
    case 'roller':put(2*face,inf.tTop-2,'#f0e0c0');put(2*face,inf.tTop-1,'#8a8a8a');put(2*face,inf.tTop,'#8a8a8a');break;
    case 'wrench':put(2*face,10,'#9a9aa2');put(3*face,9,'#c8b088');put(4*face,9,'#c8b088');put(3*face,10,'#c8b088');break;
    case 'blocks':put(2*face,10,'#d84a3a');put(3*face,10,'#3a7ad8');put(2*face,9,'#e8c84a');break;
    case 'knife':put(2*face,inf.tTop+2,'#c8c8d0');break;
    case 'keys':{for(let k=1;k<=4;k++)put(k*face,7,k%2?'#f0f0f0':'#1a1a1a');put(face,6,'#3a3a40');put(4*face,6,'#ff5a3a');put(face,8,'#3a3a40');put(face,9,'#3a3a40');put(4*face,8,'#3a3a40');put(4*face,9,'#3a3a40');break}
    case 'rack':{for(let y=2;y<6;y++)for(let x=2;x<6;x++)put(x*face,y,(x+y+f8)%5===0?['#ff5a5a','#5aff8a','#ffe45a'][(x+y)%3]:'#2a2a30');put(3*face,6,'#e8c84a');put(4*face,7,'#3a8aff');put(5*face,6,'#ff5a3a');break}
    case 'grid':{for(let x=1;x<=4;x++)for(let y=6;y<8;y++)put(x*face,y,(x+y+(f8>>1))%4===0?'#fff2a0':'#4a4a50');put(face,8,'#3a3a40');put(4*face,8,'#3a3a40');break}
    case 'theremin':{const b=2*face;put(b,7,'#6a4a2a');put(b+face,7,'#6a4a2a');put(b+2*face,7,'#6a4a2a');put(b+face,8,'#3a3a40');put(b+face,9,'#3a3a40');put(b+face,10,'#3a3a40');
      for(let y=3;y<7;y++)put(b+2*face,y,'#c8c8d0');put(b-face,6,'#c8c8d0');put(b-face,7,'#c8c8d0');break}
    case 'camera':put(face*2,inf.head+1,'#2a2a2a');put(face*3,inf.head+1,'#9a9aa2');break;
    case 'negs':put(2*face,inf.tTop-1,'#3a2a1a');put(2*face,inf.tTop,'#c87a3a');put(2*face,inf.tTop+1,'#3a2a1a');put(2*face,inf.tTop+2,'#c87a3a');break;
    case 'can':put(2*face,inf.tTop+2,'#4a8a5a');put(3*face,inf.tTop+1,'#4a8a5a');put(4*face,inf.tTop+2,'#8ad0ff');break;
    case 'phones':put(face>0?-1:2,inf.head,'#2a2a2a');put(face>0?2:-1,inf.head,'#2a2a2a');break;
    case 'bike':{const fr='#3a3a40';put(0,9,fr);put(0,10,fr);put(-1,10,fr);put(face,10,fr);put(2*face,10,fr);put(3*face,9,'#6a6a72');put(3*face,10,'#6a6a72');put(3*face,8,fr);put(3*face,7,fr);put(3*face,inf.tTop+1,fr);put(4*face,inf.tTop+1,fr);break}
  }
}
const GLYPH={heart:['X.X','XXX','.X.'],note:['.XX','.X.','XX.'],'!':['X','X','.','X'],'?':['XX','.X','..','X.'],anger:['X.X','.X.','X.X'],
  idea:['.X.','XXX','.X.'],ha:['X.X','XXX'],sweat:['X','X'],sigh:['XX.','XXX'],sparkle:['.X.','X.X','.X.'],'...':['X.X.X']};
const GCOL={heart:'#ff5a7a',note:'#ffe27a','!':'#ffffff','?':'#ffffff',anger:'#ff4a3a',idea:'#ffe45a',ha:'#ffe45a',sweat:'#8fd0ff',sigh:'#b8b8c8',sparkle:'#fff6c0','...':'#ffffff'};
function drawEmote(kind,X,oy,head,face,f8,id,now,sx){
  if(!kind)return;
  if(kind==='zzz'){if(((f8+id)%6)<4){const k=f8%3;pp(X+2+(k>1?1:0),oy+head-1-k,P('#b8c4ff'))}return}
  if(kind==='tear'){const c=P('#7fc0ff');const ex=X+(face>0?1:-1)+(sx||0);pp(ex,oy+head+2+(f8%3),c);pp(ex+face,oy+head+3+((f8+1)%3),c);return}
  const ph=(now*.9+id*.37)%2.6;if(ph>1.7)return;
  const g=GLYPH[kind];if(!g)return;const c=P(GCOL[kind]);const w=g[0].length,h=g.length;
  const x0=X+(face>0?1:-1)-Math.floor(w/2)+(sx||0),y0=Math.max(oy,oy+head-h-1-(kind==='sweat'?-1:0));
  const xx=kind==='sweat'?X+(face>0?-2:2):x0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(g[y][x]==='X')pp(xx+x,y0+y,c);
}
function drawPet(a,X,oy,f8){
  const c=P(a.col),d=P(shade(a.col,-.35)),fc=a.face>=0?1:-1;oy+=a.yo||0;
  const put=(dx,dy,col)=>pp(X+dx*fc,oy+dy,col);
  const st=a.mv?'walk':a.state;
  if(a.kind==='cat'){
    if(st==='sleep'){put(-1,10,c);put(0,10,c);put(1,10,c);put(-1,9,c);put(0,9,c);put(1,10,d);return}
    if(st==='sit'){put(0,10,c);put(0,9,c);put(1,9,c);put(1,8,c);put(1,7,d);put(0,7,d);put(-1,10,c);return}
    put(-2,9,c);put(-1,9,c);put(0,9,c);put(1,9,c);put(1,8,c);put(2,8,c);put(1,7,d);put(2,7,d);put(-3,8,c);
    if(f8%2){put(-2,10,c);put(1,10,c)}else{put(-1,10,c);put(0,10,c)}
  }else{
    if(st==='sleep'){for(let x=-2;x<=2;x++)put(x,10,c);put(-1,9,c);put(0,9,c);put(1,9,c);put(2,9,d);return}
    for(let x=-2;x<=1;x++){put(x,8,c);put(x,9,c)}put(2,7,c);put(3,7,c);put(2,8,c);put(3,8,d);put(2,6,d);put(-3,7,c);
    if(st==='walk'&&f8%2){put(-1,10,c);put(1,10,c)}else{put(-2,10,c);put(1,10,c)}
  }
}
