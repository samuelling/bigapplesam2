/* ============================================================
   Somebody to hold the camera.

   It looks a little way ahead in the record, picks the thing most
   worth seeing, goes to the window where it happens, slows the year
   down while it does, and says what it was in the words of somebody
   who was there.
   ============================================================ */
let capT=0,capId='';
/* A caption is a subtitle when the camera is close. It goes up, beside the little window or under it, when the whole valley is in view
   (so as not to stand in front of it), or when what is being looked at is down where the subtitle would be. */
function capPlace(){const c=$('cap'),h=$('hud'),r=h.hidden?{right:0,bottom:0}:h.getBoundingClientRect(),f=parseFloat(getComputedStyle($('capb')).fontSize)||13,s1=fly?fly.s1:AUTO?0:cam.s,wide=s1<(LOW?1.5:2*DPR);
  const low=!wide&&!!fly&&(Math.min(fly.c1.y+VH/2/s1,FOOT)-fly.c1.y)*s1/DPR<c.offsetHeight+22+14*s1/DPR,side=innerWidth-r.right-24>f*22,room=side||innerHeight-r.bottom>innerHeight*.3+f*8;
  c.classList.toggle('up',(wide||low)&&room);c.classList.toggle('side',side);c.style.setProperty('--cl',Math.round(side?r.right+12:12)+'px');c.style.setProperty('--cy',Math.round(side?12:r.bottom+10)+'px')}
function say_(h,id,dur=7){if(SAVER&&!SAVER.captions)return;const c=$('cap');capId=id||'';$('capb').innerHTML=h;c.hidden=false;after(0,()=>{capPlace();c.classList.add('on')});capT=NOW+dur}
function capStep(){if(capT&&NOW>capT){capT=0;$('cap').classList.remove('on')}}
const voiced=(e,skip)=>{/* a quote from somebody in it */const W=G,o=[];for(const k in e.r){const v=e.r[k];for(const i of Array.isArray(v)?v.slice(0,2):[v]){const q=W.P[i];if(!q||skip&&skip===q.id)continue;if(linesFor(e,k).length)o.push([q,k,k==='a'?4:3])}}if(!e.s&&linesFor(e,'w').length){const a=W.P[e.r.a]||W.P[e.r.b];if(a){const N=neighborsAt(W,a,e.t).filter(q=>e.t-q.b>10&&q.id!==skip);if(N.length)o.push([N[hx(e.id,3)%N.length],'w',2])}else{const A=LIVE.filter(q=>e.t-q.b>10);if(A.length)o.push([A[hx(e.id,4)%A.length],'w',3])}}const r=mk(hx(e.id,skip||1,441));while(o.length){const z=r.w(o.map(a=>[a,a[2]]));o.splice(o.indexOf(z),1);const s=inWords(W,z[0],e,{k:z[1]});if(s&&plain(s).length<230)return{q:z[0],s}}return null};
const capHtml=(e,v,t)=>`<span class="mo">Read it &rsaquo;</span><b>${Math.floor(t===undefined?e.t:t)}</b> ${esc(curl(plain(capt(G,e))))}${v?`<span class="q">&ldquo;${esc(curl(plain(v.s)))}&rdquo; <span class="by">${esc(v.q.f)}</span></span>`:''}`;
const DIR={on:true,st:'wide',ev:null,until:0,last:-20,hold:0,seen:new Set(),fam:{},
  reset(){this.st='wide';this.ev=null;this.until=0;this.last=NOW-3;AUTO=1;if($('cap')){$('cap').classList.remove('on');capT=0}},
  slow(){if(!this.on||!G)return 1;if(this.st==='go')return this.flew?this.rate:1;if(this.st==='close')return clamp(.03/SPD,.004,1);return 1},
  worth(e){if(e.ty==='pub')return e.w>3?5.5:4;let w=(e.w||0)*.42;if(e.sg!==undefined)w+=2.6;if(e.ty==='cam')w=3.2;if(e.ty==='leap')w=8;if(/^(born|died|arrived|left|ill|rumor|owed|evicted|bet)$/.test(e.ty))w*=.35;if(/^(saved|found|pined|stole|kind|madeup|camehome|vanished|secretchild|affair|confessed|deer|metsam|dream|haunted|wed)$/.test(e.ty))w+=1;w-=(this.fam[e.ty]||0)*1.3;return w+h1(e.id,451)*1.8},
  pick(){const A=G.ET,ahead=clamp(SPD*7,1.2,14),t0=T+Math.min(.5,SPD*.9);let b=null,bs=3.1;for(let i=EP;i<A.length;i++){const e=G.E[A[i]];if(e.t<t0)continue;if(e.t>T+ahead)break;if(this.seen.has(e.id))continue;const w=this.worth(e);if(w>bs&&TX[e.ty]&&(e.ty==='pub'||posOf(e))){bs=w;b=e}}return b},
  step(){if(!this.on||!G||READING||PAUSE)return;const now=NOW;
    if(this.st==='wide'){if(T<G.EB[1]-1||T>G.EB[7]+2&&!LIVE.length){if(now-this.last>11){this.last=now;this.wild()}return}if(SPD>3||SAVER&&!SAVER.people){/* too fast to go in, or asked not to */if(now-this.last>6){const e=this.pick();if(e&&(e.ty==='pub'||e.ty==='leap'||e.sg!==undefined)){this.last=now;this.seen.add(e.id);this.big=e}}if(this.big&&T>=this.big.t){say_(capHtml(this.big,null),'e'+this.big.id,4);this.big=null}return}
      if(now<this.hold||now-this.last<9)return;const e=this.pick();if(!e){return}this.ev=e;this.seen.add(e.id);this.fam[e.ty]=(this.fam[e.ty]||0)+1;for(const k in this.fam)this.fam[k]*=.93;this.st='go';this.t0=now;this.flew=0;return}
    const e=this.ev;if(this.st==='go'){/* wait for it in the wide view, set off a little before, and be there when it happens */if(!this.flew&&(e.t-T<SPD*2.5||now-this.t0>7)){this.flew=1;this.rate=clamp((e.t-T)/2.3/SPD,.05,14);const q=e.ty==='pub'?null:posOf(e,Math.max(T,e.t-.02))||posOf(e);if(q){AUTO=0;flyTo(q.x+(q.lot!==undefined?0:0),Math.min(q.y,-16),zoomFor(),2)}}if(T>=e.t||now-this.t0>12){if(T<e.t){stepEvents(e.t+.001);T=e.t+.001}this.st='close';this.v=voiced(e);say_(capHtml(e,this.v),'e'+e.id,8.5);if(e.ty!=='pub')markRoom(posOf(e)||null,8);this.until=now+(this.v?8:6);this.two=e.ty!=='pub'&&h1(e.id,452)<.5?1:0}return}
    if(this.st==='close'&&now>this.until){if(this.two){this.two=0;const w=voiced(e,this.v&&this.v.q.id);if(w&&(!this.v||w.q!==this.v.q)){const q=posOfPerson(w.q,T);if(q){flyTo(q.x,Math.min(q.y,-16),zoomFor(),1.8);after(1.1,()=>{if(this.st==='close'&&this.ev===e)markRoom(q,7),say_(capHtml(e,w),'e'+e.id,7.5)});this.until=now+8.5;return}}}this.st='wide';this.ev=null;this.last=now;AUTO=1;fly=null}},
  wild(){const A=wildItems(G,Math.floor(T));if(A.length){const z=A[Math.floor(NOW)%A.length];say_(`<b>${Math.floor(T)}</b> ${esc(curl(plain(z.tx)))}`,'n'+Math.floor(T),8);if(z.b&&SPD<1&&NOW>this.hold&&G.B[z.b]&&(!SAVER||SAVER.people)){const b=G.B[z.b],f=Math.max(1,Math.min(floorsAt(b,T),9)*.6);AUTO=0;flyTo(b.x+b.w/2,-f*CH-(b.row?HILL:0),clamp(zoomFor()*.55,sMin,sMax),2.4);after(8.2,()=>{if(this.st==='wide')AUTO=1})}}}};
/* mark the rooms of whoever is being talked about */
const markRoom=(q,dur)=>{FXS=FXS.filter(f=>f.k!=='focus');CUT.clear();if(q&&q.u&&q.b.row===1){const x0=q.b.x+SIDEW(q.b.cw)+q.u.c*CW,x1=x0+q.u.w*CW,y=q.u.f*CH+HILL;for(const b of G.B)if(b&&b.row===0&&b.y0<=T&&b.y1>T&&b.x<x1+30&&b.x+b.w>x0-30&&floorsAt(b,T)*CH+(b.fl<4?8:3)>y)CUT.add(b.id);bufF=-1}if(q&&q.u)addFx('focus',{x:q.b.x+SIDEW(q.b.cw)+q.u.c*CW+4,y:-(q.u.f+q.u.h)*CH+4-(q.b.row?HILL:0),w:q.u.w*CW-8,h:q.u.h*CH-8,dur})};
const zoomFor=()=>LOW?(VW>250?3:2):clamp(Math.min(VW/190,VH/118),3.2*DPR,9*DPR);
/* go and find one person, at home */
function visit(p,z){if(!p||!G)return false;let t=T,q=posOfPerson(p,T);if(!q&&p.d<=T){const h=p.homes[p.homes.length-1];if(h){const u=G.U[h[0]],b=G.B[u.b];if(b.y1>T)q={x:b.x+SIDEW(b.cw)+(u.c+u.w/2)*CW,y:-(u.f+.55)*CH-(b.row?HILL:0)}}}void t;if(!q)return false;AUTO=0;flyTo(q.x,Math.min(q.y,-12),z||zoomFor(),1.5);markRoom(q,9);return true}
