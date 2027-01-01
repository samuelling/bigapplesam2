/* ============================================================
   Likenesses. The same face all through a life, and whatever the
   age had for keeping it: a woodcut, a cut-paper profile, a card
   from the photographer, a snapshot, 216 colors, a hologram, a bit
   of charcoal on a wall.
   ============================================================ */
const ARTC=new Map();
const pen=(ctx)=>({r(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},px(x,y,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),1,1)},
  oval(cx,cy,rx,ry,c){ctx.fillStyle=c;for(let y=Math.floor(cy-ry);y<=cy+ry;y++){const q=(y-cy)/ry;if(q*q>1)continue;const w=Math.sqrt(1-q*q)*rx;const a=Math.round(cx-w),b=Math.round(cx+w);ctx.fillRect(a,y,Math.max(1,b-a),1)}},
  line(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);ctx.fillStyle=c;for(let i=0;i<=n;i++)ctx.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1)}});
/* the things about a face that don't change */
function faceOf(p,t){const L=lookNow(p,t,1),c=eraC(G||{EB:[0],EK:['city']},t),a=t-p.b,q=k=>h1(p.look.s,k,71),m=p.g==='m',kid=a<13;
  const bp={v:.55,t:.04,s:.5,c:.14,m:.34,y:.12,k:.6,g:.34,h:.5,w:.5,z:.1,e:.34,x:.1,f:.5}[c]||.1,sp={s:.34,c:.14,t:.02}[c]||.06;
  const style=kid?(L.longHair?['long','pony','bangs','curly'][Math.floor(q(1)*4)]:['short','spiky','bangs','short'][Math.floor(q(1)*4)]):L.longHair?('vts'.includes(c)?['bun','bun','long','curly'][Math.floor(q(1)*4)]:['long','long','pony','bun','curly','bangs'][Math.floor(q(1)*6)]):m&&a>44&&q(2)<.38?'bald':t>0&&c==='t'&&m&&p.cl>=2?'wig':['short','side','short','curly','buzz','side'][Math.floor(q(3)*6)];
  return{...L,style,hat:L.hat,glasses:(c!=='v'&&c!=='f')&&q(4)<(a>55?.42:.15),beard:m&&a>21&&q(5)<bp&&!p.cam,stache:m&&a>22&&q(6)<sp,ear:p.g==='f'&&!kid&&q(7)<.4,freck:q(8)<.14,eye:['#1e1a1a','#2a4a8a','#3a6a3a','#5a3a1a','#1e1a1a'][Math.floor(q(9)*5)],old:a>62,age:a,era:c,g:p.g,scar:p.scar}}
function bust(P,cx,top,k,L,o={}){const S=L.cS,Sd=LH(S,'#000000',.24),H=L.cH,Hd=LH(H,'#000000',.28),sh=o.shirt||L.cT,c=L.era,st=L.style,f=L.g==='f';
  if(st==='long')P.oval(cx,top+k*1.7,k*1.1,k*1.55,H);if(st==='curly'&&L.longHair)P.oval(cx,top+k*1.35,k*1.28,k*1.28,H);if(st==='curly'&&!L.longHair)P.oval(cx,top+k*.75,k*1,k,H);if(st==='pony')P.oval(cx+k,top+k*1.4,k*.3,k*.75,H);if(st==='bun')P.oval(cx,top-k*.06,k*.42,k*.42,H);if(st==='wig')P.oval(cx,top+k*1.1,k*1.25,k*1.15,'#d8d4cc');
  P.oval(cx,top+k*3.5,k*2.05,k*1.6,sh);P.oval(cx,top+k*3.0,k*1.6,k*.7,sh);
  /* collars: a good half of what makes a century */
  const wh='#ece8dc';if(c==='v'){P.r(cx-k*1.05,top+k*2.1,k*2.1,k*.4,wh);P.r(cx-k*.7,top+k*2.4,k*1.4,k*.35,LH(wh,'#8a8070',.25))}else if(c==='t'){if(f)P.oval(cx,top+k*2.4,k*.95,k*.4,wh);else{P.r(cx-k*.3,top+k*2,k*.6,k*1.1,wh);P.r(cx-k*.45,top+k*2.05,k*.9,k*.3,wh)}}else if(c==='s'){if(f){P.r(cx-k*.45,top+k*1.95,k*.9,k*.35,wh);P.r(cx-1,top+k*2.3,2,2,'#c8a040')}else{P.r(cx-k*.45,top+k*1.95,k*.9,k*.4,wh);P.r(cx-k*.2,top+k*2.3,k*.4,k*1.1,'#1c1a20')}}else if(c==='c'&&!f&&L.age>18&&h1(L.id,5)<.5){P.r(cx-k*.45,top+k*2.05,k*.9,k*.3,wh);P.r(cx-k*.14,top+k*2.3,k*.28,k*1.1,['#8a2a2a','#2a3a6a','#3a5a3a'][L.id%3])}else if(c==='y'){P.r(cx-k*.9,top+k*2.05,k*.35,k*.7,LH(sh,'#000000',.3));P.r(cx+k*.55,top+k*2.05,k*.35,k*.7,LH(sh,'#000000',.3));P.r(cx-k*1.5,top+k*2.9,k*3,1,['#ff3ad8','#3af0ff','#b4ff3a'][L.id%3])}else if(c==='k')P.r(cx-k*.9,top+k*2,k*1.8,k*.55,LH(sh,'#c8a070',.4));
  P.r(cx-k*.32,top+k*1.75,k*.64,k*.5,Sd);P.oval(cx,top+k*1.1,k*.86,k*1.06,S);P.oval(cx-k*.9,top+k*1.15,k*.16,k*.2,S);P.oval(cx+k*.9,top+k*1.15,k*.16,k*.2,S);
  if(L.ear&&k>6){P.px(cx-k*.94,top+k*1.42,'#ffd040');P.px(cx+k*.9,top+k*1.42,'#ffd040')}
  if(st==='bald'){P.r(cx-k*.95,top+k*.75,k*.2,k*.55,H);P.r(cx+k*.75,top+k*.75,k*.2,k*.55,H)}else if(st==='buzz')P.oval(cx,top+k*.42,k*.84,k*.42,LH(H,S,.3));else if(st==='wig'){P.oval(cx,top+k*.35,k*.95,k*.5,'#e4e0d8');for(const s of[-1,1])for(let i=0;i<3;i++)P.oval(cx+s*k*1.02,top+k*(.8+i*.36),k*.24,k*.18,'#c8c4bc')}
  else{P.oval(cx,top+k*.42,k*.94,k*.5,H);if(st==='side')P.oval(cx-k*.35,top+k*.55,k*.6,k*.34,H);if(st==='bangs'||st==='long')P.r(cx-k*.76,top+k*.45,k*1.52,k*.3,H);if(st==='long'){P.r(cx-k*.97,top+k*.6,k*.22,k*1.35,H);P.r(cx+k*.75,top+k*.6,k*.22,k*1.35,H)}if(st==='spiky')for(let i=-2;i<=2;i++)P.r(cx+i*k*.36-1,top-k*.15,2,k*.35,H);if(st==='curly')for(let i=-2;i<=2;i++)P.oval(cx+i*k*.38,top+k*.25,k*.22,k*.22,Hd);if(st==='bun'){P.r(cx-1,top+1,1,k*.4,Hd)}}
  if(L.hat){const hc=L.hat;if(f&&'vt'.includes(c)){P.oval(cx,top+k*.5,k*1.06,k*.66,wh);P.r(cx-k*1.02,top+k*.7,k*.24,k*.8,wh);P.r(cx+k*.8,top+k*.7,k*.24,k*.8,wh)}else if(c==='t'){P.r(cx-k*1.3,top+k*.15,k*2.6,k*.34,hc);P.oval(cx,top-k*.02,k*.8,k*.45,hc);P.r(cx-k*1.3,top-k*.12,k*.34,k*.5,hc);P.r(cx+k*.96,top-k*.12,k*.34,k*.5,hc)}else if(c==='s'&&!f&&L.id%3===0){P.r(cx-k*.75,top-k*1.15,k*1.5,k*1.5,hc);P.r(cx-k*1.15,top+k*.28,k*2.3,k*.22,hc);P.r(cx-k*.75,top+k*.05,k*1.5,k*.2,LH(hc,'#6a5a4a',.4))}else{P.oval(cx,top+k*.3,k*.9,k*.55,hc);P.r(cx-k*1.2,top+k*.55,k*2.4,k*.18,LH(hc,'#000000',.22))}}
  const ey=top+k*1.08,ex=k*.36,es=Math.max(1,Math.round(k/7));
  for(const sx of[-1,1]){const x=cx+sx*ex;if(k>=7)P.r(x-es,ey-es+1,es*2+1,es+1,o.blink?S:'#f4f2ee');if(o.blink)P.r(x-es,ey,es*2+1,1,Sd);else{P.r(x,ey-es+1,es,es,o.red?'#e81818':L.visor?'#3af0ff':L.eye);if(k>=10)P.px(x,ey-es+1,'#ffffff')}if(k>=7)P.r(x-es,ey-es-k*.12,es*2+1,1,LH(H,'#000000',.3));
    if(L.glasses&&k>=5){const gw=Math.max(3,k*.5),gh=Math.max(2,k*.36),gx=x-gw/2,gy=ey-gh/2,gc=c==='s'||c==='t'?'#a89050':'#202024';P.r(gx,gy,gw,1,gc);P.r(gx,gy+gh,gw,1,gc);P.r(gx,gy,1,gh,gc);P.r(gx+gw,gy,1,gh+1,gc)}}
  if(L.visor&&k>6)P.r(cx-k*.8,ey-k*.2,k*1.6,k*.34,'#3af0ff');if(L.glasses&&k>=5)P.r(cx-k*.1,ey-1,k*.2,1,'#202020');
  P.r(cx,ey+k*.3,1,k*.18,Sd);if(L.freck&&k>=7)for(const d of[-.5,-.35,.35,.5])P.px(cx+d*k,ey+k*.38,LH(S,'#803000',.45));if(L.kid&&k>6)for(const s of[-1,1])P.r(cx+s*ex-1,ey+k*.32,2,1,LH(S,'#ff6070',.35));
  if(L.beard){P.oval(cx,top+k*1.75,k*.74,k*.44,H);if(c==='v'||c==='s'&&L.age>50)P.oval(cx,top+k*2.15,k*.5,k*.5,H)}const my=top+k*1.62;
  if(o.smile===0||c==='s'||c==='v'){P.r(cx-k*.24,my,k*.48,1,'#7a2a2a')}else if(o.smile>1){P.r(cx-k*.3,my-1,k*.6,k*.2,'#5a1a1a');if(k>=7)P.r(cx-k*.25,my-1,k*.5,1,'#ffffff')}else{P.r(cx-k*.26,my,k*.52,1,'#7a2a2a');P.px(cx-k*.32,my-1,'#7a2a2a');P.px(cx+k*.28,my-1,'#7a2a2a')}
  if(L.stache)P.r(cx-k*.34,my-Math.max(2,k*.18),k*.68,k*.14,H);if(L.old&&k>=8){P.px(cx-ex-es-1,ey+1,Sd);P.px(cx+ex+es+1,ey+1,Sd);P.px(cx-k*.4,my+1,Sd);P.px(cx+k*.38,my+1,Sd)}if(/cheek|brow|face/.test(L.scar||'')&&k>6)P.line(cx+k*.4,top+k*1.2,cx+k*.6,top+k*1.6,LH(S,'#a03030',.5))}
/* what is behind them */
function back(P,r,sc,w,h,t){const sky=(a,b,n)=>{for(let y=0;y<n;y++)P.r(0,y,w,1,LH(a,b,y/n))};
  switch(sc){case'parlour':P.r(0,0,w,h,'#8a7a68');for(let x=0;x<w;x+=8)P.r(x,0,1,h,'#7a6a58');P.r(0,0,w*.26,h,'#5a2a2a');for(let x=2;x<w*.26;x+=4)P.r(x,0,1,h,'#3a1818');P.r(w*.78,h*.5,w*.16,h*.5,'#c8c0b0');P.r(w*.75,h*.46,w*.22,3,'#d8d0c0');P.oval(w*.86,h*.4,5,6,'#3a5a2a');break;
    case'tree':sky('#8ab8d8','#d8e8e8',h*.6);P.r(0,h*.6,w,h,'#5a8a3a');P.r(w*.46,h*.2,w*.08,h*.5,'#4a3424');P.oval(w*.5,h*.2,w*.42,h*.26,'#2f6a2f');P.oval(w*.34,h*.14,w*.2,h*.16,'#3a7a36');for(let i=0;i<16;i++)P.r(w*.14+r()*w*.72,h*.04+r()*h*.34,2,2,'#d83a2a');break;
    case'water':sky('#78a8d8','#d0e4f0',h*.42);P.r(0,h*.42,w,h*.2,'#3a6a9a');for(let i=0;i<14;i++)P.r(r()*w,h*.44+r()*h*.16,4,1,'#8ab8d8');P.r(0,h*.62,w,h,'#c8b080');break;
    case'street':sky('#a8b8c8','#d8dce0',h);for(let x=0;x<w;){const q=10+r()*12|0,z=h*.35+r()*h*.35;P.r(x,h*.8-z,q,z,['#6a4a3a','#7a6a5a','#5a4a4a'][Math.floor(r()*3)]);for(let y=h*.8-z+3;y<h*.76;y+=6)for(let k=x+2;k<x+q-2;k+=5)P.r(k,y,2,3,'#d8c890');x+=q+1}P.r(0,h*.8,w,h,'#8a8478');break;
    case'field':sky('#98b8c8','#e0e0c8',h*.5);P.r(0,h*.48,w,h,'#8a9a4a');P.r(0,h*.44,w,h*.05,'#3a5a3a');for(let i=0;i<30;i++)P.r(r()*w,h*.55+r()*h*.4,1,3,'#b8b060');break;
    case'party':P.r(0,0,w,h,'#3a2a4a');for(let k=0;k<22;k++)P.r(r()*w,r()*h*.6,2,2,['#ff4080','#40c0ff','#ffe040','#80ff60'][k%4]);for(let x=0;x<w;x+=12)P.line(x,0,x+6,8,'#ffe040');break;
    case'neon':P.r(0,0,w,h,'#120a1e');for(let x=0;x<w;){const q=6+r()*9|0,z=h*.4+r()*h*.55;P.r(x,h-z,q,z,'#1e1630');for(let y=h-z+2;y<h-4;y+=4)if(r()<.6)P.r(x+1+r()*(q-3),y,2,2,NEON_O[Math.floor(r()*5)]);x+=q+1}break;
    case'garden':P.r(0,0,w,h,'#3a5a4a');for(let i=0;i<60;i++)P.oval(r()*w,r()*h,3+r()*4,2+r()*3,['#4a8a4a','#3a7a4a','#6aa85a','#2a5a3a'][i%4]);for(let i=0;i<9;i++)P.r(r()*w,r()*h,2,2,['#f0a0c0','#f8e070'][i%2]);break;
    case'roof':sky('#1a2a4a','#4a6a8a',h*.6);P.r(0,h*.6,w,h,'#2a5a7a');for(let i=0;i<10;i++)P.r(r()*w,h*.62+r()*h*.3,5,1,'#6a9aba');P.r(0,h*.86,w,h,'#6a6a72');break;
    case'white':P.r(0,0,w,h,'#eceaf0');P.r(0,h*.8,w,h,'#dcdae4');break;case'wall':P.r(0,0,w,h,'#b8ac98');for(let i=0;i<40;i++)P.r(r()*w,r()*h,3+r()*6,1,'#a89c88');break;
    case'room':P.r(0,0,w,h,['#d8c8a8','#c8d0b8','#d0c0c8','#b8c8d8'][Math.floor(r()*4)]);P.r(w*.66,h*.14,w*.2,h*.24,'#6a4a2a');P.r(w*.68,h*.17,w*.16,h*.18,'#8ab0d0');P.r(0,h*.82,w,h,'#7a5a3a');break;
    default:for(let y=0;y<h;y++)P.r(0,y,w,1,LH(LH('#506070','#98a4ac',y/h),'#8a7a68',.3))}}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const STYLE={v:'wood',t:'sil',s:'sepia',1:'bw',2:'faded',3:'cga',4:'gif',5:'dig',m:'soft',y:'holo',k:'coal',g:'print',h:'print',w:'cyan',z:'clean',e:'faded',x:'clean',f:'wood'};
/* put it through the process of the age */
function develop(ctx,w,h,st,r,o={}){const im=ctx.getImageData(0,0,w,h),d=im.data;const duo=(a,b)=>{const A=rgb(a),B=rgb(b);for(let i=0;i<d.length;i+=4){let l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;l=clamp((l-.5)*1.15+.5+(r()-.5)*.05,0,1);for(let k=0;k<3;k++)d[i+k]=A[k]+(B[k]-A[k])*l}};
  /* where one thing ends and another begins, which is what somebody with a knife or a bit of charcoal would put down first */
  const edge=()=>{const E=new Uint8Array(w*h),f=(i,j)=>Math.abs(d[i]-d[j])+Math.abs(d[i+1]-d[j+1])+Math.abs(d[i+2]-d[j+2])>58;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(x<w-1&&f(i,i+4)||y<h-1&&f(i,i+w*4))E[y*w+x]=1}return E};
  switch(st){case'wood':{const ink=[38,28,20],pa=[226,212,180],E=edge();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,on=E[y*w+x]||l<.2||l<.42&&(x+y)%3===0||l<.6&&(x+y)%5===0&&y%2===0;const c=on?ink:pa;for(let k=0;k<3;k++)d[i+k]=c[k]+(r()-.5)*10}break}
    case'sepia':duo('#2a1a10','#ecdcbc');break;case'bw':duo('#16161a','#eceae4');break;case'cyan':duo('#0c2a52','#e4eef4');break;
    case'coal':{const E=edge();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,on=E[y*w+x]&&r()<.85||l<BAYER[(y%4)*4+x%4]/22+.12||l<.5&&r()<.3;d[i]=on?34:0;d[i+1]=on?32:0;d[i+2]=on?34:0;d[i+3]=on?225:0}break}
    case'cga':{const C=[[0,0,0],[85,255,255],[255,85,255],[255,255,255]];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,b=(BAYER[(y%4)*4+x%4]/16-.5)*90;let m=1e9,q=C[0];for(const c of C){const z=(d[i]+b-c[0])**2*.6+(d[i+1]+b-c[1])**2+(d[i+2]+b-c[2])**2*.5;if(z<m){m=z;q=c}}for(let k=0;k<3;k++)d[i+k]=q[k]}break}
    case'gif':for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,b=(BAYER[(y%4)*4+x%4]/16-.47)*44;for(let k=0;k<3;k++)d[i+k]=Math.round(clamp(d[i+k]+b,0,255)/51)*51}break;
    case'faded':{const T=o.tint||[[1.06,.98,.86,14],[.96,1,1.05,10],[1.08,.94,.9,18]][Math.floor(r()*3)];for(let i=0;i<d.length;i+=4){const g=(r()-.5)*14;for(let k=0;k<3;k++)d[i+k]=clamp(d[i+k]*.86*T[k]+T[3]+g+10,0,255)}break}
    case'dig':for(let i=0;i<d.length;i+=4){const g=(r()-.5)*9;for(let k=0;k<3;k++)d[i+k]=clamp((d[i+k]-118)*1.12+128+g,0,255)}break;
    case'soft':for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]+d[i+2])/3,y=Math.floor(i/4/w)/h;d[i]=clamp(d[i]*.82+l*.1+34*(1-y),0,255);d[i+1]=clamp(d[i+1]*.84+l*.08+16,0,255);d[i+2]=clamp(d[i+2]*.84+l*.08+34*y,0,255)}break;
    case'holo':for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,s=y%2?.62:1,q=x/w;d[i]=(40+200*l*q)*s;d[i+1]=(30+210*l*(1-q*.6))*s;d[i+2]=(80+175*l)*s;if(r()<.012)d[i]=d[i+1]=d[i+2]=255}break;
    case'print':{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,on=l<BAYER[(y%4)*4+x%4]/17+.06;const c=on?[42,82,58]:[236,232,208];for(let k=0;k<3;k++)d[i+k]=c[k]}break}
    case'clean':for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)d[i+k]=clamp(d[i+k]*.9+30,0,255);break}
  ctx.putImageData(im,0,0)}
const canvasOf=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const DIG3=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
/* a likeness of one person, as made in year t */
function likeness(p,t,o={}){if(typeof document==='undefined')return'';const m=med(G,t),st=o.st||STYLE[m],w=o.w||44,h=o.h||54,key=['L',p.id,Math.floor((t-p.b)/4),st,w,h,o.sc||''].join('|');let u=ARTC.get(key);if(u)return u;
  const c=canvasOf(w,h),x=c.getContext('2d'),P=pen(x),r=mk(hx(p.id,Math.floor(t),77)),L=faceOf(p,t),k=Math.min(w,h)*.23;
  if(st==='sil'){x.fillStyle='#efe6d0';x.fillRect(0,0,w,h);const I='#1a1614',cx=w*.48,top=h*.16;/* a profile, looking left */
    P.oval(cx,top+k*1.05,k*.9,k*1.12,I);P.r(cx-k*1.12,top+k*1.1,k*.4,k*.28,I);P.px(cx-k*1.2,top+k*1.2,I);P.r(cx-k*.95,top+k*1.55,k*.3,k*.2,I);P.r(cx-k*.8,top+k*1.95,k*.5,k*.22,I);P.r(cx-k*.25,top+k*1.8,k*.7,k*.9,I);P.oval(cx+k*.1,top+k*3.6,k*1.9,k*1.3,I);if(L.longHair||L.style==='wig')P.oval(cx+k*.75,top+k*.9,k*.55,k*.6,I);if(L.style==='wig'||p.g==='m'&&L.age>14)P.r(cx+k*.7,top+k*1.5,k*.3,k*1.1,I);if(p.g==='f'&&L.age>14)P.oval(cx+k*.3,top+k*.1,k*.8,k*.5,I);if(L.hat&&p.g==='m')P.r(cx-k*1.3,top+k*.15,k*2.5,k*.2,I);if(p.g==='m')P.oval(cx-k*.6,top+k*2.5,k*.35,k*.3,I)}
  else{const sc=o.sc||{s:'parlour',y:'neon',g:'garden',z:'white',x:'white',k:'wall',w:'roof',h:'garden'}[m]||'studio';if(st==='coal'){x.fillStyle='#ffffff';x.fillRect(0,0,w,h)}else if(st==='wood'){x.fillStyle='#ffffff';x.fillRect(0,0,w,h)}else back(P,r,sc,w,h,t);bust(P,w/2,h*.2,k,L,{smile:'45mge'.includes(m)?1+(r()<.5):1,blink:r()<.05});develop(x,w,h,st,r)}
  u=dipCanvas(c,st).toDataURL();ARTC.set(key,u);if(ARTC.size>900)ARTC.clear();return u}
/* several people and a day */
function snapshot(who,t,o={}){if(typeof document==='undefined'||!who.length)return'';const m=med(G,t),st=o.st||STYLE[m],w=o.w||112,h=o.h||84,key=['S',who.map(p=>p.id).join('.'),Math.floor(t*20),st,o.sc||'',w].join('|');let u=ARTC.get(key);if(u)return u;
  const c=canvasOf(w,h),x=c.getContext('2d'),P=pen(x),r=mk(hx(who[0].id,Math.floor(t*50),78));back(P,r,o.sc||r.k(['room','street','tree']),w,h,t);const A=who.slice(0,6),n=A.length,big=n===1?h*.16:n===2?h*.135:n>=5?h*.085:h*.105,gap=w/(n+1);
  const Z=A.map((p,i)=>{const a=t-p.b,k=a<5?big*.62:a<13?big*.8:big;return[gap*(i+1)+(i%2?2:-2),h*.2+(big-k)*3+(a<13?h*.12:0),k,p]}).sort((a,b)=>(t-b[3].b)-(t-a[3].b));const red='245'.includes(m)&&r()<.35,bl=r()<.14;Z.forEach(([cx,top,k,p],i)=>bust(P,cx,top,k,faceOf(p,t),{smile:'sv1'.includes(m)?0:1+(r()<.55),red:red&&r()<.7,blink:bl&&i===Z.length-1}));
  if(o.baby){const z=Z[0];P.oval(z[0]+5,z[1]+z[2]*3,z[2]*1.15,z[2]*.75,'#e4ecf4');P.oval(z[0]+1,z[1]+z[2]*2.9,z[2]*.42,z[2]*.42,SKINS[clamp(o.baby.look.sk,0,8)])}
  if(o.cake){P.r(w*.36,h*.78,w*.28,h*.22,'#f4d0dc');P.r(w*.36,h*.78,w*.28,3,'#ffffff');for(let i=0;i<Math.min(9,o.cake);i++)P.r(w*.39+i*w*.027,h*.72,1,h*.06,'#70b0e8')}
  if(o.dog){const q=w*.84;P.oval(q,h*.86,7,6,o.dog);P.oval(q-5,h*.84,2,5,shade(o.dog,-.3));P.oval(q+5,h*.84,2,5,shade(o.dog,-.3));P.px(q-2,h*.84,'#000');P.px(q+2,h*.84,'#000');P.r(q-1,h*.89,2,1,'#000')}
  develop(x,w,h,st,r);if('45'.includes(m)){const[y,mo,d]=ymd(t),s=`'${String(y).slice(-2)} ${mo+1} ${d}`;let cx=w-3-s.length*4;for(const ch of s){if(ch>='0'&&ch<='9'){const g=DIG3[+ch];for(let i=0;i<15;i++)if(g[i]==='1')P.px(cx+i%3,h-8+Math.floor(i/3),'#ff9020')}else if(ch==="'")P.px(cx+1,h-8,'#ff9020');cx+=4}if(r()<.14)P.oval(-2,h-6,17,20,'#c87868')}
  u=dipCanvas(c,st).toDataURL();ARTC.set(key,u);return u}
/* somebody's mark: what you made if you could not write */
function markOf(p){const r=mk(hx(p.id,79)),k=r.i(9);const s=['<path d="M5 5L27 27M27 5L5 27"/>','<path d="M16 4V28M6 13H26"/>','<path d="M6 26L16 5L26 26M10 18H22"/>','<circle cx="16" cy="16" r="10"/><path d="M16 6V26"/>','<path d="M5 9H27M5 16H27M5 23H20"/>','<path d="M7 27V6L25 27V6"/>','<path d="M16 28V12M16 12L7 4M16 12L25 4"/>','<path d="M4 16Q10 4 16 16T28 16"/>','<path d="M8 6V26H24M8 15H19"/>'][k];return`<svg class="mk" viewBox="0 0 32 32" style="transform:rotate(${r.i(24)-12}deg)">${s}</svg>`}
