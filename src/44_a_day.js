/* ============================================================
   Daylight, for real time.

   Everything out of doors was painted for the night. By day it is the
   same paint with the sun on it (sunlit), with things further off paler;
   the land, which was nearly black, has colors of its own. DQ is how much
   day it is, in sixteenths: 0 is the picture as it always was, to the dot.
   ============================================================ */
const EXC=new Map();
/* a photographer's way of letting in more light: dark colors come up, and keep what color they have */
function sunlit(h,k=DQ){if(k<=0)return h;const key=h+k;let v=EXC.get(key);if(v===undefined){const g=1+1.75*k,f=x=>Math.round(255*(1-Math.pow(1-x/255,g))),[r,q,b]=rgb(h);v='#'+((1<<24)|(f(r)<<16)|(f(q)<<8)|f(b)).toString(16).slice(1);if(EXC.size>8000)EXC.clear();EXC.set(key,v)}return v}
/* this by night, that by day */
const byDay=(n,d)=>DQ>0?LH(n,d,DQ):n;
const HAZE='#a9b8c8';
/* trees are pictures, and making new ones takes a moment, so for them there are only five kinds of light */
const leafLight=()=>Math.round(DAYK*4)/4;
/* ---------- the colors of the land by day ---------- */
const DAYHILL={f:'#3f6e38',v:'#57803e',t:'#5d7c42',s:'#6c6c52',c:'#646c62',m:'#68746c',y:'#4c465a',g:'#4c8c4c',w:'#587a78',z:'#a4b0aa',e:'#5f8c4a',k:'#6c6c5c',h:'#587c46',x:'#98a69e',o:'#746a60'};
const DAYROAD={f:['#4c743a','#426a36','#3a6232'],v:['#82694a','#725a3e','#54793c'],t:['#8c867a','#7c766a','#5e7a4a'],s:['#8a847e','#726e68','#62625a'],c:['#9c9ca2','#62626a','#727a76'],m:['#a6a6ae','#666670','#76827c'],y:['#56526c','#353044','#444058'],g:['#86a66c','#96a67c','#4e8a48'],w:['#86868c','#62626a','#62787e'],z:['#ced2da','#b0b6c0','#bac4c4'],e:['#a88c70','#90765e','#5e8a52'],k:['#7c7a72','#64645c','#64704e'],h:['#788a54','#66764a','#527a46'],x:['#bcc2c8','#a0a6ae','#a8b4b0'],o:['#7a7068','#6a625c','#5e5852']};
/* what a window looks like from outside by day: an opening, old glass, new glass */
const PANE={v:'#33291e',t:'#56626c',s:'#5a6872',c:'#6a7f92',m:'#7894b0',y:'#3e3c5c',g:'#749ea2',w:'#688ea0',z:'#a4bac6',x:'#94a8b4',o:'#26262a',e:'#748c96',k:'#2c2c30',h:'#45534c',f:'#26262a'};
function paneOf(b,c,h,back,dead){let v=dead?'#1c1e22':/^(hut|longhouse|camp)$/.test(b.k)?PANE.v:b.k==='cottage'||b.k==='oldhouse'||b.k==='farmhouse'?PANE.t:PANE[c]||PANE.c;if(!dead){const q=h%11;v=q===0?shade(v,.34):q<3?shade(v,.14):q===3&&'scme'.includes(c)?LH(v,'#d8d0c0',.5):q>8?shade(v,-.12):v}return back?LH(v,HAZE,.24):v}
/* ---------- the sky ---------- */
const SKYK=[[-90,'#020309','#070a1c','#171c40'],[-14,'#020309','#070a1c','#171c40'],[-7,'#0a0f2e','#232a5c','#5a4466'],[-1,'#24306c','#6a5a98','#f09a5c'],[5,'#3a68bc','#7aa0d6','#f0c890'],[14,'#3a78d0','#6aa0e0','#bcd6ee'],[90,'#2f6cc8','#5e98dc','#b4d0ec']];
/* what the age has put in the air */
const AIR={s:['#a4988a',.26],c:['#aab0ba',.1],m:['#a4b0c0',.16],y:['#8c6a84',.55],k:['#a4a098',.2],w:['#a6c4ca',.24],z:['#e0e8f0',.32],x:['#d0dae4',.24],o:['#80705e',.6]};
function daySky(o,t){let i=0;while(i<SKYK.length-2&&ALTS>SKYK[i+1][0])i++;const a=SKYK[i],b=SKYK[i+1],q=clamp((ALTS-a[0])/(b[0]-a[0]),0,1),k=smooth((ALTS+16)/8),c=eraS(t),A=AIR[c],W=G,smog=W.path==='ash'&&t>W.EB[6]?clamp((t-W.EB[6])/(W.EB[7]-W.EB[6]),0,1)*clamp(1-(t-W.EB[7]-16)/46,0,1):0;
  return[1,2,3,3].map((n,j)=>{let v=LH(a[n],b[n],q);if(A)v=LH(v,LH(shade(A[0],-.6),A[0],DAYK),A[1]*(j===2?1.1:.9));if(smog)v=LH(v,LH('#241a12','#94785a',DAYK),smog*.66);if(WX.cl>.3)v=LH(v,LH(['#0c0e16','#151824','#22263a'][Math.min(j,2)],['#8a95a2','#a3adb8','#bcc4cc'][Math.min(j,2)],DAYK),(WX.cl-.3)*1.15*(ALTS<8?.8:1));return LH(o[j],v,k)})}
/* on the old cards: colors from the top of the sky to the roofs, with dots of one in the other in between. [how far down, color] */
const SKYD={cga:[[-20,[0,0],[.5,0],[1.7,2]],[-8,[0,0],[.5,0],[1.3,2]],[-3,[0,0],[.25,0],[1.1,2]],[-.8,[-.4,0],[.35,1],[.7,1],[1.3,3]],[6,[0,1],[.75,1],[1.6,3]]],
  ega:[[-20,[0,0],[.3,0],[1.15,1]],[-11,[0,0],[.5,1],[1.25,5]],[-6,[-.2,0],[.3,1],[.75,5],[1.2,12]],[-2,[-.4,0],[.15,1],[.55,5],[.9,12],[1.2,14]],[2,[-.3,1],[.35,9],[.8,13],[1.15,14]],[7,[-.3,1],[.2,9],[.75,11],[1.3,15]],[25,[-.9,1],[.1,9],[.85,11],[1.5,15]]]};
const CLOUDED={cga:[[-.4,1],[.5,3],[1.5,3]],ega:[[-.9,9],[.5,7],[1.05,7],[1.6,15]]};
/* which of those it is now: in real time only, and only when it is not simply night */
function skyBands(c){const K=SKYD[CARD.k];let i=0;while(i<K.length-1&&ALTS>=K[i+1][0])i++;if(c==='y'&&DAYK<=.5)return CARD.k==='cga'?[[0,0],[.3,0],[1.2,2]]:[[-.1,0],[.5,5],[1.15,13]];if(WX.cl>.72&&c!=='y'&&c!=='o'){if(CARD.k==='ega')return DAYK>=.5?CLOUDED.ega:DAYK>.12?[[-.2,0],[.35,8],[1.35,7]]:[[0,0],[1.35,8]];if(DAYK>=.5)return CLOUDED.cga}if(c==='y'&&DAYK>.5)return CARD.k==='cga'?[[0,2],[.6,2],[1.3,3]]:[[-.2,5],[.4,8],[1,7],[1.5,13]];if(c==='o'&&DAYK>.5)return CARD.k==='cga'?[[0,0],[1.2,3]]:[[-.2,8],[.7,6],[1.4,7]];return K[i].slice(1)}
function bandsInto(D,B,g){for(let y=0,i=0;y<VH;y++){const h=y/g;let n=0;while(n<B.length-2&&h>B[n+1][0])n++;const a=B[n],b=B[n+1],q=clamp((h-a[0])/(b[0]-a[0]),0,1)*16,r=(y&3)<<2,A=PAL32[a[1]],Z=PAL32[b[1]];for(let x=0;x<VW;x++,i++)D[i]=q>D44[r|(x&3)]?Z:A}}
/* ---------- what is in it ---------- */
/* where something in the sky is on the screen, looking south; also when it is just below the roofs */
function skyAt(o,half,k,cx,yh){const H=(RLST-o.ra)*Math.PI/180,sa=o.sd*sLat+o.cd*cLat*Math.cos(H),alt=Math.asin(sa)*57.2958,az=mod(Math.atan2(-o.cd*Math.sin(H),o.sd*cLat-o.cd*Math.cos(H)*sLat)*57.2958,360),dx=az-180;return alt<-4||Math.abs(dx)>half+6?null:[cx+dx*k,yh-alt*k,alt]}
/* when the sun comes up and goes down today, in hours of the clock on the wall */
function sunTimes(){const key=RC.y*400+RC.mo*32+RC.d;if(sunTimes.k===key)return sunTimes.v;const m0=RC.ms-RC.h0*3600000,alt=RALT,s0=SUN,l0=RLST,m1=MOON,o=[6,18];let a=-90;for(let k=0;k<=1440;k+=2){sunNow(m0+k*60000);if(k&&a<-.83&&RALT>=-.83)o[0]=k/60;if(k&&a>=-.83&&RALT<-.83)o[1]=k/60;a=RALT}RALT=alt;SUN=s0;RLST=l0;MOON=m1;sunTimes.k=key;return sunTimes.v=o}
function drawSun(half,k,cx,yh){if(!SUN||NIGHT||DAYK<=0)return;const a=clamp(1-Math.abs(ALTS-Math.max(-30,RALT))/14,0,1)*(1-.9*clamp((WX.cl-.35)*2.2,0,1))*smooth(DAYK*2.5);if(a<.04)return;const q=skyAt(SUN,half,k,cx,yh);if(!q)return;const x=Math.round(q[0]),y=Math.round(q[1]),R=LOW?5:6,ps=LOW?1:Math.max(2,Math.round(2.3*DPR)),low=clamp(1-q[2]/12,0,1);
  if(few()){if(a<.35)return;const c=LOW.colors===4?pal[low>.6?2:3]:pal[low>.7?12:low>.3?14:15],g=LOW.colors===4?pal[3]:pal[low>.5?14:15];ctx.fillStyle=g;for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const d=(i*i+j*j)/121;if(d<1&&(1-d)*9>D44[((j&3)<<2)|(i&3)])ctx.fillRect(x+i,y+j,1,1)}ctx.fillStyle=c;for(let j=-R;j<=R;j++){const w=Math.floor(Math.sqrt(R*R+R*.6-j*j));ctx.fillRect(x-w,y+j,w*2+1,1)}return}
  const r=R*ps*(5+low*3),g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,low>.3?`rgba(255,172,92,${.55*a})`:`rgba(255,250,218,${.5*a})`);g.addColorStop(1,'rgba(255,236,196,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.globalAlpha=a;ctx.fillStyle=LH('#fff8d2','#ff9a50',Math.round(low*10)/10);for(let j=-R;j<=R;j++){const w=Math.floor(Math.sqrt(R*R+R*.6-j*j));ctx.fillRect(x-w*ps,y+j*ps,(w*2+1)*ps,ps)}ctx.globalAlpha=1}
/* the moon as it really is tonight. By day there is only the lit part */
function drawMoon(a,half,k,cx,yh,o1){if(!MOON)return;const q=skyAt(MOON,half,k,cx,yh);if(!q)return;a*=(1-.55*DAYK)*(1-.85*clamp((WX.cl-.4)*2,0,1))*clamp((q[2]+1)/4,.25,1);if(a<.05||few()&&a<.3)return;const Fm=few(),ps=LOW?1:Math.max(2,Math.round(2.3*DPR)),R=LOW?5:7,f=MOON.age/29.530588,kk=Math.cos(2*Math.PI*f),x0=Math.round(q[0]),y0=Math.round(q[1]);ctx.globalAlpha=Fm?1:a;
  for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){if(x*x+y*y>R*R+R*.6)continue;const s=Math.sqrt(Math.max(0,R*R-y*y)),lt=f<.5?x>kk*s:x<-kk*s;if(!lt&&(STARK<.9||Fm&&WX.cl>.4))continue;ctx.fillStyle=Fm?pal[lt?pal.length-1:0]:lt?((x+y*2)%5===0?LH('#ddd2ab','#e8f0f8',DAYK):LH('#f1e6c2','#ffffff',DAYK)):LH(o1,'#161a2e',.6);ctx.fillRect(x0+x*ps,y0+y*ps,ps,ps)}ctx.globalAlpha=1}
/* clouds: a few heaps with flat bottoms, each a list of rows from top to bottom: [where it begins, how long] */
const CLOUDS=[];for(let v=0;v<6;v++){const r=mk(hx(v,0xC10D)),w=26+r.i(26),h=6+r.i(5),L=[];const B=[];for(let n=0;n<4+r.i(3);n++)B.push([w*(.2+.6*r()),h*(.45+.5*r()),w*(.12+.14*r())]);for(let y=0;y<h;y++){let a=w,b=0;for(const[x,t,q]of B){const d=(h-y)/t;if(d<1){const z=q*Math.sqrt(1-d*d*.9);a=Math.min(a,x-z);b=Math.max(b,x+z)}}if(y>h-3){a=Math.min(a,w*.08+(h-y));b=Math.max(b,w*.92-(h-y))}if(b>a)L.push([y,Math.round(a),Math.round(b-a)])}CLOUDS.push({w,h,L})}
function drawClouds(now,gy,o,fade){const cl=WX.cl,Fm=few();if(cl<.05||Fm&&(DAYK<.06||fade<.5)||eraS(T)==='o')return;const n=Math.round(2+cl*12),ps=LOW?1:Math.max(2,Math.round(2.3*DPR)),grey=clamp((cl-.6)*2.2,0,1),top=LH(LH(o[1],'#3a4260',.35),LH(LH('#ffffff',o[2],.5*clamp(1-ALTS/12,0,1)),'#a8b0ba',grey*.8),DAYK),low=LH(LH(o[1],'#20263e',.35),LH(LH('#c6d4e6',o[2],.35),'#8d96a2',grey*.8),DAYK);
  for(let k=0;k<n;k++){const h=hx(k,0xC1),C=CLOUDS[h%6],z=(LOW?1:1)*ps*(1+((h>>>4)%3)*.5),w=C.w*z,x=Math.round(mod((h>>>6)%4001/4001*(VW+w*2)+now*(1.1+(h>>>9)%10*.09)*DPR*(1+2.5*WX.wind),VW+w*2)-w),y=Math.round(gy*(.06+.5*((h>>>14)%997)/997));ctx.globalAlpha=Fm?1:fade*(.5+.45*DAYK)*clamp(cl*12+2-k,0,1);
    for(const[r,a,l]of C.L){ctx.fillStyle=Fm?pal[LOW.colors===4?(DAYK<.5?0:grey>.5?1:3):DAYK<.25?8:DAYK<.6?(r>C.h*.5?8:7):r>C.h*.62||grey>.5?7:15]:r>C.h*.6?low:top;if(Fm&&LOW.colors===4&&r>C.h*.7&&grey<=.5&&DAYK>=.5){for(let i=a+((a+r)&1);i<a+l;i+=2)ctx.fillRect(x+Math.round(i*z),y+Math.round(r*z),Math.ceil(z),Math.ceil(z));continue}ctx.fillRect(x+Math.round(a*z),y+Math.round(r*z),Math.round(l*z),Math.ceil(z))}}ctx.globalAlpha=1}
/* leaves by day, on the cards with few colors: in shadow, leaf, in the light, where it catches the light; the trunk; snow */
function dayLeaf(kind,se,dim){const m=mixHex;if(LOW.colors===4){const X=kind!=='pine'&&se===2?2:0;if(palK!=='cgared')return fewLeaf(kind,se,dim);if(dim)return X?[m(1,2,6),m(1,2,8),m(1,2,10),m(2,3,6),m(0,1,8),pal[3]]:[m(0,1,8),m(0,1,10),m(0,1,11),m(0,1,13),m(0,1,8),pal[3]];return X?[m(0,2,8),pal[2],pal[2],m(2,3,6),pal[0],pal[3]]:[pal[0],m(0,1,4),m(0,1,6),m(0,1,10),pal[0],pal[3]]}
  if(dim)return[...(kind!=='pine'&&se===2?[m(6,7,4),m(6,7,6),m(6,7,8),m(7,14,6)]:[m(2,3,8),m(3,2,4),m(3,7,6),m(3,7,8)]),m(8,7,4),pal[15]];return[...(kind==='pine'?[m(0,2,10),pal[2],pal[2],m(2,10,6)]:se===2?(kind==='birch'?[pal[6],m(6,14,8),pal[14],m(14,15,6)]:[pal[4],m(4,12,8),m(12,6,6),m(12,14,8)]):[pal[2],m(2,10,6),m(2,10,10),pal[10]]),kind==='birch'?pal[7]:pal[6],pal[15]]}
