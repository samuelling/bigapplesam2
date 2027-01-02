/* ============================================================
   What the camera does in real time.

   Mostly nothing: it looks at the valley. Every minute or so it goes to
   somebody's window for a while and says what they are doing, which is
   what you can see them doing, and then what they will write down about
   today. Over the whole valley it says what happened lately, what
   happened years ago this week, and who is still up.
   ============================================================ */
const nowLabel=()=>NIGHT?'This evening':clockText();
const he=(p,k)=>PR[k][PGN(p)];
/* what somebody is doing, for a sentence that begins with their name */
function doing(p,w,R){const[,,,,act,prop]=w.s,c=eraS(T),d=dayOf(p),h=RC.h2,up=h-d.w,left=d.b-h,y=can(G,T),K=RM[R[w.i].k],fire_=K&&K.L==='fire',v=k=>h1(p.id,Math.floor(w.a),k),pk=A=>A[Math.floor(v(1)*A.length)],H=HOURS[c]||HOURS.v,
    meal=h<11.3?(up<2.6||h<9.6?'breakfast':''):h<14.3?('vtskh'.includes(c)?'dinner':'lunch'):h>H[1]-1.4&&h<H[1]+2.2?('mygze'.includes(c)?'dinner':'supper'):'',u=w.u,others=occNow(u,T).filter(q=>q!==p&&q._w&&q._w.u===u&&q._w.i===w.i&&q._w.st!=='sleep'&&q._w.s[4]!=='dream'&&T-q.b>2);
  switch(act){
    case'sleep':return'is asleep';
    case'sit':return fire_?pk(['is sitting by the fire','is sitting by the fire, doing nothing']):pk(['is sitting down','is sitting still, for once']);
    case'warm':return'is keeping warm by the fire';
    case'cook':return meal?`is getting ${meal}`:'is cooking something';
    case'bake':return'is baking';
    case'eat':return prop==='paper'?(meal?`is at ${meal}, with the paper`:'is reading the paper at the table'):meal?`is having ${meal}`:/cup|mug/.test(prop||'')?'is having something hot':'is having something to eat';
    case'drink':return'is having a drink';
    case'kid':return prop==='pad'?(y<1985?'is on the floor with a toy':'is on the floor with a screen'):prop==='blocks'?'is building something on the floor':'is playing on the floor';
    case'talk':return others.length?`is talking to ${others[hx(p.id,others.length)%others.length].f}`:'is standing at the window';
    case'sew':return fire_?pk(['is mending by the fire','is knitting by the fire']):pk(['is mending','is knitting']);
    case'weave':return'is at the loom';
    case'pray':return`is saying ${he(p,'his')} prayers`;
    case'read':return prop==='letter'?'is reading a letter again':prop==='paper'?'is reading the paper':prop==='pad'?'is reading off a screen':left<.6?'is reading in bed':'is reading';
    case'write':return prop==='letter'?'is writing a letter':'is writing something down';
    case'music':return prop==='keys'?'is playing the piano':'is playing the guitar';
    case'dance':return others.length?'is dancing':'is dancing alone';
    /* at the wardrobe: about the clothes in it, never about what they have on. This is a camera at a window */
    case'dress':return up<1.5?'is looking for the other shoe':left<1?'is putting out clothes for tomorrow':pk(['is putting the washing away','is hanging up a coat']);
    case'wash':return'is doing the dishes';
    case'phone':return y<2005?'is on the telephone':'is on the phone';
    case'phone2':return y<2005?'is lying awake':`is in bed with ${he(p,'his')} phone`;
    case'tv':return y<1951?'has the radio on':prop==='popcorn'?'is watching television, with popcorn':'is watching television';
    case'pc':return y<1982?'is typing':'is at the computer';
    case'yoga':return'is stretching';
    case'paint':return'is painting';
    case'water':return'is watering the plants';
    case'fix':return'is fixing something';
    case'ghost':return'is talking to somebody who is not there';
    case'dream':return'is having a rented dream';
    case'work':return'is working'}return'is at home'}
/* the rest of the house */
function theRest(p,u,R){const O=occNow(u,T).filter(q=>q!==p&&T-q.b>1.4);if(!O.length)return h1(p.id,RC.dn,61)<.3&&T-p.b>17?` ${cap(he(p,'he'))} lives alone.`:'';const S_=O.map(q=>[q,stateOf(q)]),kid=S_.filter(z=>T-z[0].b<13&&z[1]==='sleep'),big=S_.filter(z=>T-z[0].b>=13);const r=h1(p.id,Math.floor(NOW/20),62);
  if(stateOf(p)==='sleep'&&S_.every(z=>z[1]==='sleep'))return O.length===1?` So is ${O[0].f}.`:` So is everybody else in there.`;if(kid.length>1&&(r<.6||!big.length))return' The children are asleep.';if(!big.length)return kid.length?` ${kid[0][0].f} is asleep.`:'';const[q,s]=big[Math.floor(h1(p.id,Math.floor(NOW/20),63)*big.length)];
  if(s==='sleep')return` ${q.f} is asleep.`;if(atHome(s)){const w=whereIn(q,u,R);return w?` ${q.f} ${doing(q,w,R)}.`:''}if(s==='work')return` ${q.f} is ${RC.h2>19?'still ':''}at work.`;if(s==='school')return` ${q.f} is in school.`;return RC.h2>19?` ${q.f} is not home yet.`:` ${q.f} is out.`}
/* where somebody is just now: at home, or wherever they have gone; nothing if they are on the way */
function spotNow(p){const s=stateOf(p);if(atHome(s))return posOfPerson(p,T);const z=HRS.place.get(p.id);if(!z)return null;const h=z.b.row?HILL:0;return{x:z.b.x+SIDEW(z.b.cw)+(z.k+.5)*CW,y:-(z.f+.55)*CH-h,b:z.b,u:{c:z.k,w:1,f:z.f,h:1},p}}
const placeName=b=>{const g=b.org&&G.G[b.org];return g?orgName(G,g,T):b.nm||''};
const SIT={st:'wide',until:0,next:0,two:0,cur:null,ev:null,said:new Map(),who:[],hops:0,
  reset(){this.st='wide';this.until=NOW+18;this.next=NOW+6;this.cur=null;this.ev=null;this.hops=0},
  /* something in the record that comes round while we watch. In real time that is a few times a week */
  happened(a,b){let w=2.2;for(let i=a;i<b;i++){const e=G.E[G.ET[i]],q=DIR.worth(e);if(TX[e.ty]&&q>w){w=q;this.ev=e}}},
  step(){const now=NOW,wide=!SAVER||SAVER.people;
    if(this.ev){const e=this.ev;this.ev=null;const q=e.ty==='pub'?null:posOf(e);if(q&&wide){this.st='close';this.cur={p:null};this.until=now+30;this.hops=0;this.two=0;AUTO=0;flyTo(q.x,Math.min(q.y,-16),zoomFor(),2.2);markRoom(q,10)}after(q?2.2:0,()=>say_(capHtml(e,voiced(e),e.t,NIGHT?'Just now':clockText()),'e'+e.id,11));return}
    if(this.st==='wide'){if(this.next&&now>this.next){this.next=0;const z=this.line();if(z)say_(z[0],z[1],9.5)}if(now>=this.until){const q=wide&&!capT?this.someone():null;if(q)this.go(q);else if(!capT){/* nobody to visit: a line now and then, and otherwise the trees */this.until=now+55+Math.random()*50;this.next=now+20+Math.random()*25}}return}
    if(this.two&&now>this.two){this.two=0;const q=this.cur,t=q&&q.p?this.words(q.p):'',o=this.said.get('q'+t);if(t&&(o===undefined||NOW-o>3000)){this.said.set('q'+t,NOW);say_(`<b>${esc(q.p.f)}</b><span class="q">&ldquo;${esc(curl(plain(t)))}&rdquo;</span>`,'p'+q.p.id,9.5);this.until=Math.max(this.until,now+12)}}
    if(now>this.until){const q=this.hops>0&&this.cur&&this.cur.b?this.someone(this.cur):null;if(q){this.hops--;this.go(q);return}this.st='wide';this.cur=null;AUTO=1;fly=null;this.until=now+40+Math.random()*26;this.next=now+8+Math.random()*9}},
  go(q){if(this.st==='wide')this.hops=h1(Math.floor(NOW),71)<.4?1:0;this.st='close';this.cur=q;const now=NOW;this.until=now+19;this.two=this.hasWords(q.p)&&h1(q.p.id,Math.floor(now),72)<.62?now+14:0;this.who.push(q.p.id);if(this.who.length>60)this.who.shift();AUTO=0;flyTo(q.x,Math.min(q.y,-16),zoomFor(),2.4);after(2.3,()=>{if(this.cur===q)this.tell(q)})},
  tell(q){const h=this.now(q.p);if(!h)return;markRoom(q,9);say_(`<span class="mo">Read more &rsaquo;</span><b>${nowLabel()}</b> ${h}`,'p'+q.p.id,10)},
  /* where they are and what they are doing there, in a sentence or two */
  now(p){const s=stateOf(p),n=`${esc(nameAt(G,p,T))}, ${Math.floor(T-p.b)}, `;if(atHome(s)){const u=homeAt(G,p,T);if(!u)return'';const R=roomsOf(u,T,occNow(u,T));const w=whereIn(p,u,R);if(!w)return'';w.z=Math.max(w.z,NOW+24);const d=doing(p,w,R);return n+esc(s==='up'?`can't sleep. ${cap(he(p,'he'))} ${d}.`:d+'.'+(RC.h2>dayOf(p).b-.7&&s!=='sleep'&&RC.h2>22.3&&!/bed|tomorrow/.test(d)?` ${cap(he(p,'he'))} ought to be in bed.`:this.rest(p,u,R)))}
    const q=HRS.place.get(p.id),at=q?placeName(q.b):'',j=jobAt(p,T);if(s==='work')return n+esc(`is at work${at?' at '+at:''}.${j?` ${cap(he(p,'he'))} is ${aan(j)}.`:''}`);const m=q?[...HRS.place.values()].filter(z=>z.b===q.b).length-1:0,w=m>1?`, with ${nwords(m)} others`:m===1?', with one other person':', and nobody else is';if(s==='inn')return n+esc(`is ${at?'at '+at:'out'}${q?w:''}.`);if(s==='show')return n+esc(`is ${at?'at '+at:'at a show'}${q?w:''}.`);if(s==='church')return n+'is in church.';if(s==='school')return n+'is in school.';return n+'is out.'},
  rest(p,u,R){return theRest(p,u,R)},
  /* what they will write down tonight. Not the children of the families who were asked to be in this */
  hasWords:p=>!!p&&T-p.b>9&&!(p.cam&&T-p.b<18),
  words(p){if(!this.hasWords(p))return'';const d=dayLine(G,p,T,{r:mk(hx(p.id,RC.dn,9))}),s=d&&plain(d.tx);return s&&s.length<210?s:''},
  /* somebody to look in on: awake if anybody is, at home more often than not, and not the same ones all the time */
  someone(by){if(!LIVE.length||G!==HRS.G)return null;const A=by?LIVE.filter(p=>{const u=homeAt(G,p,T);return u&&Math.abs(G.B[u.b].x-by.b.x)<70&&G.B[u.b].row===by.b.row}):LIVE;let b=null,bs=-1e9;for(let i=0;i<(by?24:70)&&A.length;i++){const p=A[Math.floor(Math.random()*A.length)];if(T-p.b<2.5||this.who.includes(p.id)&&LIVE.length>40)continue;const s=stateOf(p);if(s==='walk')continue;const q=spotNow(p);if(!q)continue;
      let v=Math.random()*1.6+(s==='sleep'?-2.2:s==='up'?2.4:s==='home'?.7:0)+Math.min(.6,starAt(G,p,T)*.06)+(p.cam?.35:0)-(T-p.b<6?.7:T-p.b<14?.35:0);if(v>bs){bs=v;b=q}}return b},
  /* ---------- a line over the whole valley ---------- */
  line(){const A=[];const old=(k,s=600)=>{const t=this.said.get(k);return t!==undefined&&NOW-t<s},add=(w,k,h,id)=>{if(h&&!old(k))A.push([[k,h,id||''],w])};
    if(!LIVE.length){const y=Math.floor(T),B=G.B&&G.EB,lo=T<B[1]?B[0]:B[7];for(let k=0;k<70&&y-k>=lo&&A.length<4;k++)for(const z of wildItems(G,y-k))if(z.t<T&&(z.k!=='fall'&&z.k!=='fall2'||k<9)&&!old('w'+plain(z.tx),2700))add(1,'w'+plain(z.tx),`<b>${k===0?'This year':k===1?'Last year':cap(nwords(k))+' years ago'}</b> ${esc(curl(plain(z.tx)))}`,'n'+(y-k))}
    const al=this.almanac();if(al)add(LIVE.length?.8:1,'al'+al,`<b>${NIGHT?dateText():clockText()}</b> ${al}`);const w=this.sky();if(w)add(1,'sky'+w,`<b>${nowLabel()}</b> ${w}`);
    if(LIVE.length){const e=this.lately();if(e)add(3,'e'+e.id,`<span class="mo">Read it &rsaquo;</span><b>${agoNow(e.t)}</b> ${esc(curl(plain(capt(G,e))))}`,'e'+e.id);const f=this.years();if(f)add(2.4,'e'+f.id,`<span class="mo">Read it &rsaquo;</span><b>${cap(nwords(Math.round(T-f.t)))} years ago this week</b> ${esc(curl(plain(capt(G,f))))}`,'e'+f.id);const c=this.count();if(c)add(2.2,'count',`<b>${nowLabel()}</b> ${c}`)}
    if(!A.length)return null;const z=mk(hx(Math.floor(NOW*7),73)).w(A);this.said.set(z[0],NOW);if(this.said.size>300)this.said.clear();return[z[1],z[2]]},
  /* what is in the sky today, worked out and not made up */
  almanac(){const y=eraS(T),h=RC.h0,at=sunTimes(),m=MOON?MOON.age:9,q=v=>{const a=Math.floor(v),b=String(Math.floor((v-a)*60)).padStart(2,'0');return H12?`${(a+11)%12+1}:${b}`:`${a}:${b}`};if(!SUN||y==='o')return'';if(RC.mo===11&&(RC.d===21||RC.d===22))return'It is the shortest day of the year.';if(RC.mo===5&&(RC.d===20||RC.d===21))return'It is the longest day of the year.';
    if(!NIGHT){if(at[1]>h&&at[1]-h<2.6)return`The sun goes down at ${q(at[1])}.`;if(at[0]>h)return`The sun comes up at ${q(at[0])}.`}if((RALT<-4||NIGHT)&&WX.cl<.6){if(Math.abs(m-14.77)<.8)return'The moon is full.';if(m<1.1||m>28.5)return'There is no moon.'}return''},
  /* the most worth telling of the last two months, as long as it is no secret */
  lately(){let b=null,bs=1.6;const A=G.ET;for(let i=EP-1;i>=0;i--){const e=G.E[A[i]];if(T-e.t>.17)break;if(!TX[e.ty]||!isOut(e,T)||this.said.has('e'+e.id))continue;const w=DIR.worth(e)-(T-e.t)*6;if(w>bs){bs=w;b=e}}return b},
  years(){const o=[],y=Math.floor(T);for(const k of[10,20,25,30,40,50,60,70,75,80,90,100,110,120,125,130,140,150,200,250,300]){if(y-k<G.EB[1])break;for(const yy of[y-k-1,y-k,y-k+1])for(const i of G.EY.get(yy)||[]){const e=G.E[i];if(!e||Math.abs(T-k-e.t)*365>3.4||!TX[e.ty]||!isOut(e,T)||this.said.has('e'+e.id))continue;const w=DIR.worth(e);if(w>2.4)o.push([e,w*w])}}return o.length?mk(hx(Math.floor(NOW),74)).w(o):null},
  /* who is up. All of it is counted, and nobody is left out of an `everybody` */
  count(){const n=HRS.n,h=RC.h2,up=n.home+n.up,out=n.inn+n.show,num=k=>k<100?nwords(k):k.toLocaleString('en-US'),say=(...A)=>{A=A.filter(z=>z[0]);return A.length?cap(list(A.map(([k,w],i)=>`${num(k)} ${i?'':k===1?'person ':'people '}${w}`)))+'.':''};
    if(h>=21.5||h<4.6){const about=out+n.church+n.school+n.walk;if(!up&&!about&&n.sleep)return!n.work?'Everybody is asleep.':n.work===1?'Everybody is asleep but one, who is at work.':`Everybody is asleep but the ${num(n.work)} people at work.`;if(up===1&&HRS.last&&!about&&!n.work)return`${esc(nameAt(G,HRS.last,T))} is the only one still up.`;return say([up,'still up'],[about,'out'],[n.work,'at work'],[n.sleep,'asleep'])}
    if(h<9.5)return say([up,'up'],[n.work,'at work already'],[n.church,'in church'],[n.sleep,'still in bed']);
    /* by day the most first; who is at home only when that is most of them, as on a Sunday */if(h<17)return say(...[[n.work,'at work'],[n.school,'in school'],[n.church,'in church'],[up>n.work?up:0,'at home']].sort((a,b)=>b[0]-a[0]),[n.sleep,'still in bed']);
    return say([up,'at home'],[n.work,'still at work'],[n.church,'in church'],[out,'out for the evening'],[n.sleep,'asleep already'])},
  sky(){const k=WX.k,d=ordw(WX.day),L={rain:`The ${d} day of rain.`,snow:`The ${d} day of snow.`,fog:`The ${d} day of fog.`,heat:`The ${d} day of the heat.`,frost:`The ${d} hard frost in a row.`,storm:`The ${d} day of storms.`,dry:`The ${d} day without rain.`,wind:`The ${d} day of wind.`}[k];return WX.day>1?L||'':''}};
/* how long ago, as people say it */
const agoNow=t=>{const d=Math.floor((T-t)*365+RC.h0/24*0),h=(T-t)*8760;return h<RC.h0?(RC.h0>=18&&h<RC.h0-12?'This evening':'Today'):h<RC.h0+24?'Yesterday':d<14?cap(nwords(Math.max(2,Math.round(h/24))))+' days ago':cap(nwords(Math.round(d/7)))+' weeks ago'};
