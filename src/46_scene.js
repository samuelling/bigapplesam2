/* ============================================================
   The camera, and putting a frame together.
   ============================================================ */
let cv,ctx,DPR=1,VW=0,VH=0;const cam={x:-200,y:-120,s:3};let camT=null,sMin=.4,sMax=30,AUTO=1,bufF=-1,bufBox=null,frameN=0;
function resize(){const d=window.devicePixelRatio||1;let w,h;
  if(LOW){PIXEL=Math.max(Math.round(Math.max(2,Math.sqrt(innerWidth*innerHeight/LOW.dots))*d),1)/d;DPR=1/PIXEL;w=Math.ceil(innerWidth/PIXEL);h=Math.ceil(innerHeight/PIXEL)}else{PIXEL=1;DPR=Math.min(2,d);w=Math.round(innerWidth*DPR);h=Math.round(innerHeight*DPR)}
  if(w===VW&&h===VH)return;VW=w;VH=h;cv.width=VW;cv.height=VH;if(cv!==scr){scr.width=VW;scr.height=VH}scr.style.width=LOW?VW*PIXEL+'px':'';scr.style.height=LOW?VH*PIXEL+'px':'';ctx.imageSmoothingEnabled=false;sMin=LOW?1/6:Math.max(.2,Math.min(VW/2300,VH*.8/1090));sMax=Math.max(24*DPR,Math.min(VW,VH)*.5/RW);if(LOW)sMax=STEPS.filter((k,i)=>!i||k<=sMax*1.001).pop();bufF=-1;bufBox=null}
function clampCam(){cam.s=clamp(cam.s,sMin,sMax);clampPos()}
function clampPos(){const vw=VW/cam.s,vh=VH/cam.s;cam.x=vw>2240?-vw/2:clamp(cam.x,-1120,1120-vw);const maxY=FOOT-vh,minY=-1500;cam.y=clamp(cam.y,Math.min(minY,maxY),maxY)}
/* how much of the world there is to see this year */
let EXT={x0:-120,x1:120,top:40},extAt=-1e9;
function extent(t){if(Math.abs(t-extAt)<.4)return EXT;extAt=t;let x0=-70,x1=70,top=46;const W=G;if(t>=W.EB[1])for(const b of W.B){if(!b||b.y0>t||b.y1<=t||t>W.EB[7]&&floorsAt(b,t)<3)continue;if(b.x<x0)x0=b.x;if(b.x+b.w>x1)x1=b.x+b.w;const h=floorsAt(b,t)*CH+(b.row?HILL:0)+(b.k==='hq1'||b.k==='hq3'?90:b.k==='church'?72:26);if(h>top)top=h}if(t>W.EB[7]){const q=clamp((t-W.EB[7])/(W.EB[8]-W.EB[7]),0,1);x0=lerp(x0,-230,q*.0);x1=lerp(x1,230,q*.0)}
  if(t<W.EB[1]||t>W.EB[8]+2){x0=-240;x1=240;top=Math.max(60,top)}EXT={x0,x1,top};return EXT}
/* ---------- standing still, and moving ----------
   On the old cards the picture stands still only at distances where every window comes out the same size (STEPS), and on whole dots.
   On the way from one to another it is drawn at every distance in between, so a zoom is a movement and not a few pictures in a row.
   cam is where the camera is, and what is on the screen; what was rounded off while it stands still waits in SUB. */
const STEPS=[1/6,.25,.5,.75,1,2,3,6,9,12,18,24],SUB={on:0,x:0,y:0,a:0};
/* where to stop: the nearest step, or the next one in the direction it is going */
function stepFor(s,dir=0){let i=0;while(i<STEPS.length-1&&STEPS[i+1]<=sMax&&STEPS[i+1]<=s*1.0001)i++;const a=STEPS[i],b=STEPS[i+1];if(s<=a||!b||b>sMax)return a;return Math.log(s/a)/Math.log(b/a)>(dir>0?.12:dir<0?.88:.5)?b:a}
const onStep=s=>!LOW||STEPS.includes(s),zooming=()=>!!ZG||!!fly&&fly.z||!onStep(cam.s);
function unsnap(){if(!SUB.on)return;SUB.on=0;cam.x+=SUB.x;cam.y+=SUB.y}
function snapCam(){if(!LOW||zooming())return;const k=cam.s,x=cam.x,y=cam.y;cam.x=Math.round(x*k)/k;cam.y=Math.round(y*k)/k;SUB.on=1;SUB.x=x-cam.x;SUB.y=y-cam.y}
/* the step for the whole view: the biggest one that (nearly) fits */
function wideStep(s){let i=0;while(i<STEPS.length-1&&STEPS[i+1]<=s*1.2)i++;if(i===SUB.a+1&&STEPS[i]>s*1.14)i=SUB.a;SUB.a=i;return STEPS[i]}
/* Zoomed out: the whole valley from side to side, never less than WIDE of it, and the street on the bottom edge of the screen. */
const WIDE=1280;
function autoCam(t){const e=extent(t),w=Math.max(clamp(VW/DPR*1.1,720,WIDE),e.x1-e.x0+68),fit=Math.min(VW/w,VH*(LOW?.83:.92)/(e.top+FOOT)),s=LOW?wideStep(fit):clamp(fit,sMin,sMax);let cx=t<G.EB[3]?lerp(APX+30,(e.x0+e.x1)/2,clamp(popNow(t)/500,0,1)):(e.x0+e.x1)/2;
  /* when it doesn't all fit, drift along the street and back */
  const room=Math.max(0,(e.x1-e.x0)/2-VW/s/2+20);if(room>0)cx+=Math.sin(NOW*.021)*Math.min(room,600)*(t<G.EB[1]+40?.3:.85);return{s,x:cx-VW/s/2,y:FOOT-VH/s}}
/* ---------- flying somewhere ----------
   A zoom goes straight: the edges of the picture travel in straight lines from where they are to where they will be, so it never goes by
   way of the empty sky. To somebody far off at the same distance it goes up and over, like a hop, and not past every house on the way.
   It goes by the frames that are drawn, so a slow one makes it late but never makes it jump. */
let fly=null;
/* where the camera stops if it is to look at x, y from this close: inside the valley, and on whole dots */
function stopAt(x,y,s){const o={...cam};cam.s=s;cam.x=x-VW/2/s;cam.y=y-VH/2/s;clampPos();const r={s,x:LOW?Math.round(cam.x*s)/s:cam.x,y:LOW?Math.round(cam.y*s)/s:cam.y};Object.assign(cam,o);return r}
function flyTo(wx,wy,s1,dur=1.3){ZG=null;s1=clamp(s1,sMin,sMax);if(LOW)s1=stepFor(s1);const A={...cam},B=stopAt(wx,wy,s1),q=Math.abs(Math.log(s1/A.s)),far=Math.hypot((B.x+VW/2/s1-A.x-VW/2/A.s)*s1/VW,(B.y+VH/2/s1-A.y-VH/2/A.s)*s1/VH),hop=q<.3&&far>.9?Math.min(Math.log(1+(far-.9)*.9),Math.max(0,Math.log(Math.min(A.s,s1)/sMin))):0;
  fly={A,B,c1:{x:wx,y:wy},s1,hop,z:q>1e-9||hop>0,p:0,dur:reduce?.01:Math.max(dur,q*.72,hop?.9+hop*.8:0)}}
function stepFly(dt){const{A,B,hop}=fly;fly.p+=Math.min(dt,.04)/fly.dur;if(fly.p>=1){Object.assign(cam,B);fly=null;return}const k=smooth(fly.p);
  if(!hop&&Math.abs(Math.log(B.s/A.s))>.05){const s=A.s*Math.pow(B.s/A.s,k),w=(1/s-1/A.s)/(1/B.s-1/A.s);cam.s=s;cam.x=lerp(A.x,B.x,w);cam.y=lerp(A.y,B.y,w);return}
  const s=fly.z?A.s*Math.pow(B.s/A.s,k)*Math.exp(-hop*4*k*(1-k)):A.s;cam.s=s;cam.x=lerp(A.x+VW/2/A.s,B.x+VW/2/B.s,k)-VW/2/s;cam.y=lerp(A.y+VH/2/A.s,B.y+VH/2/B.s,k)-VH/2/s;clampPos()}
/* ---------- zooming by hand ----------
   The wheel and the keys say how far, and the camera goes there as if on a spring: it never starts, stops or turns round all at once. Two
   fingers have it in their hands. On an old card it ends at a distance it can stand still at, the next one in the direction it was going:
   at once for a notch of a mouse wheel, and out of the tail of a swipe. What is under the pointer stays under the pointer. */
let ZG=null,FINGERS=0;
function zoomAt(f,sx,sy,held){fly=null;const l=Math.log(f),a=Math.abs(l),o=ZG,dir=a>.002?Math.sign(l):o?o.dir:0,same=o&&!o.rest&&o.dir===dir,s=clamp((same?(dir<0?Math.min:Math.max)(o.s,cam.s):cam.s)*f,sMin,sMax),top=same?Math.max(o.top*.97,a):a,tail=same&&a<top*.35?o.tail+1:0;
  ZG={s,to:LOW&&!held&&(a>.1||tail>3)?stepFor(s,dir):s,v:o?o.v:0,w:a>.1?16:28,top,tail,sx,sy,wx:cam.x+sx/cam.s,wy:cam.y+sy/cam.s,at:NOW,dir,rest:0};if(held||reduce)stepZoom(0,1)}
function stepZoom(dt,now_){const z=ZG;if(LOW&&!z.rest&&FINGERS<2&&NOW-z.at>.13){z.rest=1;z.to=stepFor(z.s,z.dir)}
  /* so that it ends on whole dots */if(LOW&&onStep(z.to)){const k=z.to;z.wx=Math.round((z.wx-z.sx/k)*k)/k+z.sx/k;z.wy=Math.round((z.wy-z.sy/k)*k)/k+z.sy/k}
  const d=Math.log(cam.s/z.to),w=z.to===z.s&&!z.rest?z.w:11.5,c=z.v+w*d,e=Math.exp(-w*dt);let d1=(d+c*dt)*e;z.v=(z.v-w*c*dt)*e;const m=5.5*dt;if(Math.abs(d1-d)>m&&!now_){d1=d+Math.sign(d1-d)*m;z.v=clamp(z.v,-5.5,5.5)}
  if(now_||Math.abs(d1)<.006&&Math.abs(z.v)<.6){cam.s=z.to;z.v=0}else cam.s=z.to*Math.exp(d1);cam.x=z.wx-z.sx/cam.s;cam.y=z.wy-z.sy/cam.s;clampPos();if(cam.s===z.to&&(z.rest||!LOW))ZG=null}
function stepCam(dt,t){if(CUT.size&&(fly&&AUTO?!isNear():!fly&&(AUTO||cam.s/DPR<2.4))){CUT.clear();bufF=-1}if(AUTO)ZG=null;
  if(!ZG&&LOW&&!AUTO&&!fly&&!onStep(cam.s)){zoomAt(1,VW/2,VH/2);if(ZG){ZG.rest=1;ZG.to=stepFor(cam.s)}}if(ZG){stepZoom(dt,reduce);return}
  if(AUTO&&!fly){const a=autoCam(t),q=Math.abs(Math.log(a.s/cam.s));if(q>(LOW?1e-9:.5))flyTo(a.x+VW/2/a.s,a.y+VH/2/a.s,a.s,q>.5?2.2:1.3)}
  if(fly){stepFly(dt);return}
  if(AUTO){const a=autoCam(t),k=1-Math.exp(-dt*(SPDNOW>6?2.4:.9)),s0=cam.s,s=a.s===s0?s0:s0*Math.pow(a.s/s0,k),w=Math.abs(Math.log(a.s/s0))<.05?k:clamp((1/s-1/s0)/(1/a.s-1/s0),0,1),cx=cam.x+VW/2/s0,cy=cam.y+VH/2/s0;cam.s=s;cam.x=cx+(a.x+VW/2/a.s-cx)*w-VW/2/s;cam.y=cy+(a.y+VH/2/a.s-cy)*w-VH/2/s;clampCam()}}
/* houses in front of the room being looked at are drawn as outlines, so you can see past them */
const CUT=new Set();
function drawGhostB(b,t){const v=floorsAt(b,t);if(v<=0)return;const h=v*CH,c=P('#3a3e54'),d=P('#23263a');fr(b.x,-h-2,b.w,1,c);fr(b.x,-h-2,1,h+2,c);fr(b.x+b.w-1,-h-2,1,h+2,c);for(let f=1;f<v;f++)for(let x=b.x+3;x<b.x+b.w-2;x+=6)fr(x,-f*CH,2,1,d)}
function outdoors(t,now,f8){ /* back to front */
  const B=G.B,x0=cam.x-40,x1=cam.x+VW/cam.s+40;const row=r=>{for(const b of B){if(!b||b.row!==r||b.y0>t||b.y1<=t||b.x+b.w<x0||b.x>x1)continue;if(r===0&&CUT.has(b.id)&&(!FAR||NK>.5)){if(!FAR)drawGhostB(b,t);continue}drawB(b,t,now,f8)}};
  if(FAR||S){drawHill(t,now);onHill(()=>{drawForest(0,t,now);drawStumps(t,now);row(1);drawForest(3,t,now)})}drawForest(1,t,now);drawApple(t,now);row(0);drawGround(t,now);drawLamps(t,now);drawWild(t,now);drawTraffic(t,now);drawWalkers(t,now)}
/* close enough to see into the rooms: on the old cards, when a dot of the picture is at most one dot of the world */
const isNear=()=>LOW?cam.s>=.97:cam.s/DPR>=1.35;
/* From far away a window is a light, from close by it is a room. NK says how much of a room: while the camera moves the one fades into
   the other, and when it stands still it is one of the two. Rooms are a lot to draw when there are hundreds of them, so with SVGA they
   come a little later on the way in, and go sooner on the way out. */
let NK=0,nkS=0,nkT=0;
function nearNow(now){const u=LOW?1:DPR,s=cam.s/u,to=(fly?fly.s1:ZG?ZG.to:0)/u,r=LOW?.97:1.35,on=s>=(!to||to>=r&&NK>0&&s>=r?r:to<r?(LOW?1.35:2.8):LOW?.8:2),dt=clamp(now-nkT,0,.05);
  if(!to&&cam.s!==nkS)NK=on?1:0;else if(!LOW&&to&&!on&&s<1.6)NK=0;else NK=clamp(NK+(on?dt:-dt)/.26,0,1);nkS=cam.s;nkT=now;return NK}
/* is anything on the move that should be drawn as often as the screen can show it? */
const moving=()=>!!fly||!!ZG||NK>0&&NK<1;
let bufMs=0,bufAt=0;
function ensureBuf(t,now,f8){const z=LOW?cam.s*3:cam.s/DPR,want=z>=9?3:z>=5?2:1,vw=VW/cam.s,vh=Math.min(VH/cam.s,SHORE+3-cam.y);if(vh<=0)return false;
  const inside=bufBox&&want===S&&cam.x>=BX&&cam.y>=BY&&cam.x+vw<=BX+BW&&cam.y+vh<=BY+BH;if(inside&&(f8===bufF||bufF>=0&&bufMs>5&&moving()&&now-bufAt<.5&&now>=bufAt))return true;const ms0=performance.now();
  if(!inside||BW*BH>vw*vh*2.8){const m=Math.ceil(Math.max(10,vw*.1));BX=Math.floor(cam.x)-m;BY=Math.floor(cam.y)-m;const nw=Math.ceil(vw)+2*m,nh=Math.min(Math.ceil(vh)+2*m,SHORE+2-BY);if(nw!==BW||nh!==BH||want!==S){BW=nw;BH=Math.max(2,nh);S=want;BWs=BW*S;bufImg=new ImageData(BW*S,BH*S);B32=new Uint32Array(bufImg.data.buffer);if(bufCv.width<BW*S)bufCv.width=BW*S;if(bufCv.height<BH*S)bufCv.height=BH*S;bctx=bufCv.getContext('2d')}bufBox=1}
  B32.fill(0);clipAll();FAR=false;R2=R2buf;outdoors(t,now,f8);bctx.putImageData(bufImg,0,0);bufF=f8;bufAt=now;bufMs=performance.now()-ms0;return true}
/* The first rooms a browser draws take it several times as long as the next ones, and they used to come in the middle of the first zoom.
   So it gets a few small looks for practice while the whole valley stands still. Nobody sees them. */
let PRACT=0;
function practise(t,now,f8){if(PRACT>7||frameN%20||moving()||isNear()||!LIVE.length)return;const q=posOfPerson(LIVE[(PRACT*37+11)%LIVE.length],t);PRACT++;if(!q)return;const o={...cam};cam.s=LOW?[1.5,3,2.5][PRACT%3]:DPR*(PRACT%2?4.6:7);cam.x=q.x-VW/2/cam.s;cam.y=q.y-VH/2/cam.s;clampPos();bufF=-1;ensureBuf(t,now,f8);bufF=-1;bufBox=null;Object.assign(cam,o);R2=R2ov;FAR=true}
function drawScene(t,now){frameN++;if(LOW)syncPal(t);ctx.imageSmoothingEnabled=false;const f8=Math.floor(now*9);refreshLive(t);R2=R2ov;FAR=true;drawSky(now,t);drawRidge(t,now);drawAir(t,now);
  const nk=nearNow(now);if(nk===0)practise(t,now,f8);if(nk<1)outdoors(t,now,f8);if(nk>0&&ensureBuf(t,now,f8)){ctx.globalAlpha=few()?Math.ceil(nk*6)/6:nk;ctx.drawImage(bufCv,0,0,BW*S,BH*S,(BX-cam.x)*cam.s,(BY-cam.y)*cam.s,BW*cam.s,BH*cam.s);ctx.globalAlpha=1}
  R2=R2ov;FAR=true;const dk=dimK();if(dk>0){const gy=(SHORE-cam.y)*cam.s;ctx.globalAlpha=.82*dk;ctx.fillStyle='#04050c';ctx.fillRect(0,0,VW,Math.max(0,gy));ctx.globalAlpha=1}
  drawForest(2,t,now);drawSea(now,t);if(seaAt(t)<-4)drawTraffic(t,now);drawFx(now,t);drawWeather(t,now);if(SAVER&&!LOW)saverFade(now);if(LOW)showLow()}
/* ---------- what is under the pointer ---------- */
function pick(sx,sy){const x=cam.x+sx/cam.s;let y=cam.y+sy/cam.s;const t=T,far=!isNear();for(const r of[0,1]){if(r)y+=HILL;for(const b of G.B){if(!b||b.row!==r||b.y0>t||b.y1<=t||!far&&CUT.has(b.id))continue;const v=floorsAt(b,t);if(x<b.x-2||x>b.x+b.w+2||y<-v*CH-(v<4?12:4)||y>1)continue;const f=clamp(Math.floor(-y/CH),0,v-1),c=clamp(Math.floor((x-b.x-SIDEW(b.cw))/CW),0,b.cw-1),q=cellsOf(b)[f*b.cw+c];
      if(!far&&q&&q.u._life){let best=null,bd=7;for(const k in q.u._life){const s=q.u._life[k];if(s.f!==f||!s.p)continue;const d=Math.abs(b.x+SIDEW(b.cw)+s.x-x);if(d<bd&&y>-(f+1)*CH+4){bd=d;best=s.p}}if(best&&bd<4)return{k:'person',p:best,b,u:q.u}}
      return{k:q?'home':'building',b,u:q&&q.u}}}
  /* what is left from last time */if(t<=G.EB[7]+3)for(const q of oldStumps(G))if(x>q.x&&x<q.x+q.w&&y<0&&y>-stumpAt(G,q,t)*CH*.8)return{k:'ruin',i:q.i};
  y-=HILL;if(Math.abs(x-APX)<20&&y<4&&y>-46)return{k:'tree'};const sam=samAt(G,t);if(sam&&Math.abs(x-APX-10)<5&&y<2&&y>-12)return{k:'person',p:sam};return null}
