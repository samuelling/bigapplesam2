/* ============================================================
   The camera, and putting a frame together.
   ============================================================ */
let cv,ctx,DPR=1,VW=0,VH=0;const cam={x:-200,y:-120,s:3};let camT=null,sMin=.4,sMax=30,AUTO=1,bufF=-1,bufBox=null,frameN=0;
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);const w=Math.round(innerWidth*DPR),h=Math.round(innerHeight*DPR);if(w===VW&&h===VH)return;VW=w;VH=h;cv.width=VW;cv.height=VH;ctx.imageSmoothingEnabled=false;sMin=Math.max(.2,Math.min(VW/2300,VH*.8/1090));sMax=Math.max(24*DPR,Math.min(VW,VH)*.5/RW);bufF=-1;bufBox=null}
function clampCam(){cam.s=clamp(cam.s,sMin,sMax);const vw=VW/cam.s,vh=VH/cam.s;cam.x=vw>2240?-vw/2:clamp(cam.x,-1120,1120-vw);const maxY=Math.max(RIVER-vh,-vh*.86),minY=-1500;cam.y=clamp(cam.y,Math.min(minY,maxY),maxY)}
/* how much of the world there is to see this year */
let EXT={x0:-120,x1:120,top:40},extAt=-1e9;
function extent(t){if(Math.abs(t-extAt)<.4)return EXT;extAt=t;let x0=-70,x1=70,top=46;const W=G;if(t>=W.EB[1])for(const b of W.B){if(!b||b.y0>t||b.y1<=t||t>W.EB[7]&&floorsAt(b,t)<3)continue;if(b.x<x0)x0=b.x;if(b.x+b.w>x1)x1=b.x+b.w;const h=floorsAt(b,t)*CH+(b.row?HILL:0)+(b.k==='hq1'||b.k==='hq3'?90:b.k==='church'?72:26);if(h>top)top=h}if(t>W.EB[7]){const q=clamp((t-W.EB[7])/(W.EB[8]-W.EB[7]),0,1);x0=lerp(x0,-230,q*.0);x1=lerp(x1,230,q*.0)}
  if(t<W.EB[1]||t>W.EB[8]+2){x0=-240;x1=240;top=Math.max(60,top)}EXT={x0,x1,top};return EXT}
function autoCam(t){const e=extent(t),m=34;const s0=clamp(Math.min(VW/(e.x1-e.x0+2*m),VH*.8/(e.top+20)),sMin,4.6*DPR),late=t>G.EB[7]+4,near=late?0:lerp(2.3,lerp(1.75,0,smooth((t-G.EB[3]+20)/50)),clamp((popNow(t)-90)/420,0,1))*DPR,s=late?Math.min(s0,2.3*DPR):Math.max(s0,Math.min(2.3*DPR,near));let cx=t<G.EB[3]?lerp(APX+30,(e.x0+e.x1)/2,clamp(popNow(t)/500,0,1)):(e.x0+e.x1)/2;
  /* when it doesn't all fit, drift along the street and back */
  const room=Math.max(0,(e.x1-e.x0)/2-VW/s/2+20);if(room>0)cx+=Math.sin(NOW*.021)*Math.min(room,600)*(t<G.EB[1]+40?.3:.85);return{s,x:cx-VW/s/2,y:-(VH*.835)/s}}
let fly=null;
const ease=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;
function flyTo(wx,wy,s1,dur=1.3){fly={c0:{x:cam.x+VW/2/cam.s,y:cam.y+VH/2/cam.s},c1:{x:wx,y:wy},s0:cam.s,s1:clamp(s1,sMin,sMax),t0:NOW,dur:reduce?.01:dur}}
function stepCam(dt,t){if(CUT.size&&(AUTO||cam.s/DPR<2.4)&&!fly){CUT.clear();bufF=-1}if(fly){const e=Math.min(1,(NOW-fly.t0)/fly.dur),k=ease(e),s=Math.exp(Math.log(fly.s0)+(Math.log(fly.s1)-Math.log(fly.s0))*k);cam.s=s;cam.x=fly.c0.x+(fly.c1.x-fly.c0.x)*k-VW/2/s;cam.y=fly.c0.y+(fly.c1.y-fly.c0.y)*k-VH/2/s;clampCam();if(e>=1)fly=null;return}
  if(AUTO){const a=autoCam(t),k=1-Math.exp(-dt*(SPDNOW>6?2.4:.9));cam.s=Math.exp(Math.log(cam.s)+(Math.log(a.s)-Math.log(cam.s))*k);const cx=cam.x+VW/cam.s/2;void cx;cam.x+=(a.x-cam.x)*k;cam.y+=(a.y-cam.y)*k;clampCam()}}
function zoomAt(f,sx,sy){const wx=cam.x+sx/cam.s,wy=cam.y+sy/cam.s;cam.s=clamp(cam.s*f,sMin,sMax);cam.x=wx-sx/cam.s;cam.y=wy-sy/cam.s;clampCam()}
/* houses in front of the room being looked at are drawn as outlines, so you can see past them */
const CUT=new Set();
function drawGhostB(b,t){const v=floorsAt(b,t);if(v<=0)return;const h=v*CH,c=P('#3a3e54'),d=P('#23263a');fr(b.x,-h-2,b.w,1,c);fr(b.x,-h-2,1,h+2,c);fr(b.x+b.w-1,-h-2,1,h+2,c);for(let f=1;f<v;f++)for(let x=b.x+3;x<b.x+b.w-2;x+=6)fr(x,-f*CH,2,1,d)}
function outdoors(t,now,f8){ /* back to front */
  const B=G.B,x0=cam.x-40,x1=cam.x+VW/cam.s+40;const row=r=>{for(const b of B){if(!b||b.row!==r||b.y0>t||b.y1<=t||b.x+b.w<x0||b.x>x1)continue;if(r===0&&!FAR&&CUT.has(b.id)){drawGhostB(b,t);continue}drawB(b,t,now,f8)}};
  if(FAR||S){drawHill(t,now);onHill(()=>{drawForest(0,t,now);row(1);drawForest(3,t,now)})}drawForest(1,t,now);drawApple(t,now);row(0);drawGround(t,now);drawLamps(t,now);drawWild(t,now);drawTraffic(t,now);drawWalkers(t,now)}
function ensureBuf(t,now,f8){const z=cam.s/DPR,want=z>=9?3:z>=5?2:1,vw=VW/cam.s,vh=Math.min(VH/cam.s,SHORE+3-cam.y);if(vh<=0)return false;
  const inside=bufBox&&want===S&&cam.x>=BX&&cam.y>=BY&&cam.x+vw<=BX+BW&&cam.y+vh<=BY+BH;if(inside&&f8===bufF)return true;
  if(!inside||BW*BH>vw*vh*2.8){const m=Math.ceil(Math.max(10,vw*.1));BX=Math.floor(cam.x)-m;BY=Math.floor(cam.y)-m;const nw=Math.ceil(vw)+2*m,nh=Math.min(Math.ceil(vh)+2*m,SHORE+2-BY);if(nw!==BW||nh!==BH||want!==S){BW=nw;BH=Math.max(2,nh);S=want;BWs=BW*S;bufImg=new ImageData(BW*S,BH*S);B32=new Uint32Array(bufImg.data.buffer);if(bufCv.width<BW*S)bufCv.width=BW*S;if(bufCv.height<BH*S)bufCv.height=BH*S;bctx=bufCv.getContext('2d')}bufBox=1}
  B32.fill(0);clipAll();FAR=false;R2=R2buf;outdoors(t,now,f8);bctx.putImageData(bufImg,0,0);bufF=f8;return true}
function drawScene(t,now){frameN++;ctx.imageSmoothingEnabled=false;const f8=Math.floor(now*9);SEAS=seasonOf(now,t);refreshLive(t);R2=R2ov;FAR=true;drawSky(now,t);drawRidge(t,now);drawAir(t,now);
  const z=cam.s/DPR;if(z<1.35)outdoors(t,now,f8);else if(ensureBuf(t,now,f8))ctx.drawImage(bufCv,0,0,BW*S,BH*S,(BX-cam.x)*cam.s,(BY-cam.y)*cam.s,BW*cam.s,BH*cam.s);
  R2=R2ov;FAR=true;const dk=dimK();if(dk>0){const gy=(SHORE-cam.y)*cam.s;ctx.globalAlpha=.82*dk;ctx.fillStyle='#04050c';ctx.fillRect(0,0,VW,Math.max(0,gy));ctx.globalAlpha=1}
  drawRiver(now,t);drawBoats(t,now);drawForest(2,t,now);drawSea(now,t);if(seaAt(t)<-4)drawTraffic(t,now);drawFx(now,t);drawWeather(t,now)}
/* ---------- what is under the pointer ---------- */
function pick(sx,sy){const x=cam.x+sx/cam.s;let y=cam.y+sy/cam.s;const t=T,far=cam.s/DPR<1.35;for(const r of[0,1]){if(r)y+=HILL;for(const b of G.B){if(!b||b.row!==r||b.y0>t||b.y1<=t||!far&&CUT.has(b.id))continue;const v=floorsAt(b,t);if(x<b.x-2||x>b.x+b.w+2||y<-v*CH-(v<4?12:4)||y>1)continue;const f=clamp(Math.floor(-y/CH),0,v-1),c=clamp(Math.floor((x-b.x-SIDEW(b.cw))/CW),0,b.cw-1),q=cellsOf(b)[f*b.cw+c];
      if(!far&&q&&q.u._life){let best=null,bd=7;for(const k in q.u._life){const s=q.u._life[k];if(s.f!==f||!s.p)continue;const d=Math.abs(b.x+SIDEW(b.cw)+s.x-x);if(d<bd&&y>-(f+1)*CH+4){bd=d;best=s.p}}if(best&&bd<4)return{k:'person',p:best,b,u:q.u}}
      return{k:q?'home':'building',b,u:q&&q.u}}}
  y-=HILL;if(Math.abs(x-APX)<20&&y<4&&y>-46)return{k:'tree'};const sam=samAt(G,t);if(sam&&Math.abs(x-APX-10)<5&&y<2&&y>-12)return{k:'person',p:sam};return null}
