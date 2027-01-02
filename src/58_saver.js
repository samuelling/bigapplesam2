/* ============================================================
   As a Mac screen saver.

   The Mac side is in the first Big Apple Sam's repo, in saver2/, because that is where the keys are that sign it. It puts
   window.BAS2_SAVER on the page before anything runs:
     valley    a link from the web version, or a number, or '' for a valley of its own
     future    one of PATHS, or '' to let the valley decide
     speed     years a second, or 0 for real time (see 47_hours.js); night: always night, in real time; gfx, a card; captions, people,
               year: true or false
     go, goto  an age to go to, 0 (forest) to 8 (forest again), and a word that is different each time somebody asks for one: it goes
               there once, and remembers the word
     display   which screen this is (each has its own valley); preview, in the little window in System Settings
     state     what BAS2_STATE said last time
     motion    true: move, even where the computer asks for less of it (for the Mac's tests, whose Macs all do)
   There is no window, no pointer, no sound and no network here, and nothing waits for the browser's timers (see after()): the
   Mac calls BAS2_TICK 60 times a second, in case the browser takes the page for hidden and stops giving it frames. Fades are drawn in
   the picture, because CSS ones can stop too.

   Starting the page and growing the valley takes a few seconds. Rather than wait in the dark, the Mac puts up the last picture of
   the whole valley at once (an old card's picture is small enough to keep), behind the page, which is see-through until it has
   something to show. Then the page goes on from exactly there: the same year, season, stars and lights. The picture is part of
   what BAS2_STATE gives (`i`), with the clock (`n`), the year (`q`) and where the camera was (`x`), and how big a dot is (`e`).
   `still` in BAS2_SAVER says that it is up.
   ============================================================ */
let saverT0=-1,saverY='',saverV='',saverU='',saverOff=0,saverPic=null,saverPicAt=-1e9;
/* for the Mac's tests, how smooth it was: frames drawn while the camera moved, the seconds they took, the longest wait for one, and who
   asked for frames, the browser itself or the Mac */
const saverRun={f:0,s:0,w:0,own:0,asked:0};function saverCount(d){if(moving()&&d>0&&d<.5){saverRun.f++;saverRun.s+=d;saverRun.w=Math.max(saverRun.w,d)}}
/* the whole valley, and the camera staying where it is */
const saverWide=()=>!fly&&(LOW?cam.s<=.26:cam.s/DPR<1.35);
function saverStart(){const S=SAVER,k=S.display|0;document.body.classList.add('saver');setCard(CARDS[S.gfx]?S.gfx:'vga');SPD=[.04,.3,1.5,8].includes(+S.speed)?+S.speed:.3;if(S.speed===0||S.speed==='0'){SPD=RSPD;NIGHT=!!S.night;goReal(true)}addEventListener('resize',()=>{resize();if(LOW)skinOn()});
  saverV=String(S.valley||'').trim();saverU=PATHS[S.future]?S.future:'';const h=saverV?readHash(saverV.includes('#')?saverV.slice(saverV.indexOf('#')):'#'+saverV):null;
  let st=S.state;if(typeof st==='string')try{st=JSON.parse(st)}catch(e){st=null}
  let o;if(st&&st.s&&(st.v||'')===saverV){/* on from where it stopped */const b=st.c>1&&st.b&&Array.isArray(st.b.relics)?dated(st.b):null;o={seed:st.s,path:saverU&&saverU!==st.u?saverU:st.f,pace:st.p,t:REAL&&typeof st.r==='number'?RC.y+st.r+RC.f:st.t,cyc:b?st.c:1,prev:b}}
  else if(h)o=k?{seed:1+hx(h.seed,k,0x5A7E)%999998,path:saverU,pace:'',t:null}:{...h,path:saverU||h.path};
  else o={seed:1+Math.floor(Math.random()*999998),path:saverU,pace:'',t:null};
  const go=S.goto&&!(st&&st.a===S.goto)&&S.go>=0?clamp(S.go|0,0,8):-1;
  const yr=document.createElement('div');yr.id='yr';yr.hidden=!S.year;document.body.appendChild(yr);
  /* the browser's own frames come exactly when the screen can show them, so the Mac's only count when there are none */
  window.BAS2_TICK=()=>{const p=performance.now();if(p-rafAt>100){saverRun.asked++;frame_(p)}return G?FRAMES:0};
  window.BAS2_STATE=()=>{if(!G)return'';if(LOW&&!S.preview&&NOW-saverPicAt>9&&saverT0<NOW-2&&saverWide()&&!FXS.some(f=>/^(dark|quiet|flood|ice)$/.test(f.k))){saverPicAt=NOW;try{saverPic={i:scr.toDataURL('image/png'),n:Math.round(NOW*100)/100,z:SEAP,q:Math.round(T*100)/100,x:Math.round((cam.x+(SUB.on?SUB.x:0))*100)/100}}catch(e){}}
    return JSON.stringify({s:G.seed,f:G.path,p:G.pace,t:(REAL?Math.floor:Math.round)(T*100)/100,r:REAL&&RYEAR!==null?RYEAR:undefined,a:S.goto||undefined,c:G.cyc,b:G.prev||undefined,v:saverV,u:saverU,z:Math.round((LOW&&saverPic&&saverPic.z||SEAP)*1000)/1000,...(LOW&&saverPic?{i:saverPic.i,n:saverPic.n,q:saverPic.q,x:saverPic.x,w:VW,h:VH,e:PIXEL,g:CARD.k,y:saverLabel()}:{})})};
  /* is the picture behind this page the one it goes on from? */
  const still=!!(S.still&&LOW&&!REAL&&go<0&&st&&o.seed===st.s&&st.i&&st.w===VW&&st.h===VH&&st.g===CARD.k);if(still){saverPic={i:st.i,n:st.n,z:st.z,q:st.q,x:st.x};if(st.q<=st.t&&st.t-st.q<8)o.t=st.q;if(S.year&&st.y)yr.innerHTML=saverY=st.y}
  if(st&&st.z>=0&&st.z<1)SEAP=st.z;const at=window.BAS2_TIMES={start:performance.now(),ready:0,run:saverRun};
  begin(o.seed,o,o.t,()=>{at.ready=performance.now();if(go>=0){/* the age somebody asked for, somewhere in the middle of it */const y=G.EB[go],z=G.EB[go+1];jump(y+(z-y)*(.3+.4*Math.random()));const a=autoCam(T);cam.s=a.s;cam.x=a.x;cam.y=a.y;clampCam();DIR.hold=NOW+16}if(still){saverT0=-99;/* and now it moves */saverOff=st.n-performance.now()/1000;NOW=lastF=st.n-.033;const a=autoCam(T);cam.s=a.s;cam.x=st.x===undefined?a.x:st.x;cam.y=a.y;SUB.on=0;clampCam();DIR.hold=NOW+16;DIR.last=NOW-3}});run_()}
/* up out of the black, when there is something to see: as a fade, or on the old cards dot by dot, over whatever is behind */
function saverFade(now){if(saverT0===-1)saverT0=now;const q=(now-saverT0)/1.6;if(q>=1)return;ctx.globalAlpha=1-smooth(q);ctx.fillStyle='#000000';ctx.fillRect(0,0,VW,VH);ctx.globalAlpha=1}
function saverDots(D,now){if(saverT0===-1)saverT0=now;const q=(now-saverT0)/1.1*17;if(q>=17)return;for(let y=0,i=0;y<VH;y++){const r=(y&3)<<2;for(let x=0;x<VW;x++,i++)if(D44[r|(x&3)]>=q)D[i]=0}}
/* the year, while the whole valley is in view; the captions have their own */
const saverLabel=()=>`${Math.floor(T)}<small>${ERANAME[eraK(G,T)]}</small>${REAL?`<small>${dateText()}, ${clockText()}</small>`:''}`;
function saverStep(){if(!SAVER.year)return;const s=(LOW?cam.s<=.5:cam.s/DPR<1.35)?saverLabel():'';if(s!==saverY)$('yr').innerHTML=saverY=s}
