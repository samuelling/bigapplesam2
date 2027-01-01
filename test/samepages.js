// whatever was written before the futures part has to read the same, word for word, in all of them
//   node test/samepages.js 5 neon,garden,ash [n]
const E=require('./lib')(['newWorld','annals','pageOf','hx','setG:(w,t,a)=>{G=w;T=t;AHEAD=a}'],59);
const[,,seeds='5',paths='neon,garden,ash,tide,clockwork,enough',n='300']=process.argv;let bad=0;
for(const seed of seeds.split(',')){const R=paths.split(',').map(path=>{const W=E.newWorld(+seed,1,null,{path});for(const y of E.annals(W));return W});const A=R[0],T=A.EB[5];
  /* the same event, thing or person can have a different number in another future, so pages are found by what they are */
  const ke=e=>e.ty+e.t.toFixed(4)+JSON.stringify(e.r).slice(0,60),ko=o=>o.nm+'|'+o.t,M=R.map(W=>({e:new Map(W.E.filter(Boolean).map(e=>[ke(e),e.id])),o:new Map(W.O.filter(Boolean).map(o=>[ko(o),o.id]))}));
  const L=[];const P=A.P.filter(p=>p&&!p.out&&p.b<T-16&&!(p.arr>=T-3));for(let i=0;i<+n;i++){const p=P[E.hx(i,+seed,81)%P.length];const t=Math.min(T-.01,Math.max(p.b+15,p.arr||0)+(Math.min(p.d+12,T)-p.b-15)*((i%10)/10));L.push(['p',p.id,'',t]);for(const k of['a','c','d0','m','w','l','s'])L.push(['p',p.id,'.'+k,t])}
  const V=A.E.filter(e=>e&&e.t<T-1);for(let i=0;i<+n;i++){const e=V[E.hx(i,+seed,82)%V.length];L.push(['e',ke(e),'',Math.min(T-.01,e.t+40)])}const O=A.O.filter(o=>o&&o.t<T-1&&o.ch.length&&o.ch[0][0]<T-1);for(let i=0;i<+n/3;i++){const o=O[E.hx(i,+seed,83)%O.length];L.push(['o',ko(o),'',Math.min(T-.01,o.t+150)])}
  for(let y=A.EB[1]+15;y<T-1;y+=11)for(const k of['n'+Math.floor(y),'desk','tree','sam'])L.push([k,'','',y]);for(let i=0;i<80;i++){const b=A.B[1+E.hx(i,+seed,84)%(A.B.length-1)];if(b&&b.y0<T-2)L.push(['b',b.id,'',Math.min(T-.01,b.y0+40)])}
  const clean=s=>s.replace(/data-go="[eo]\d+/g,'data-go="#').replace(/data-tune="[^"]*"/g,'').replace(/id="[^"]*"/g,'');
  R.forEach((W,j)=>{if(!j)return;let d=0;const by={},ex=[];for(const[a,id,x,t]of L){const ia=a==='e'?M[0].e.get(id):a==='o'?M[0].o.get(id):id,ib=a==='e'?M[j].e.get(id):a==='o'?M[j].o.get(id):id;E.setG(A,t,0);const u=E.pageOf(A,a+ia+x);E.setG(W,t,0);const v=ib===undefined?{title:'missing',body:'missing'}:E.pageOf(W,a+ib+x);const p=u?clean(u.title+u.body):'',q=v?clean(v.title+v.body):'';if(p!==q){d++;const k=a.replace(/\d+/,'#')+x;by[k]=(by[k]||0)+1;if(ex.length<14&&!(a==='p'&&x)){let i=0;while(p[i]===q[i])i++;ex.push(`     ${a}${ia}${x} at ${Math.floor(t)}\n       A …${p.slice(Math.max(0,i-110),i+110).replace(/\n/g,' ')}\n       B …${q.slice(Math.max(0,i-110),i+110).replace(/\n/g,' ')}`)}}}
    if(d)bad++;console.log(seed,A.path,'and',W.path,L.length,'pages before',T+',',d,'differ',d?JSON.stringify(by)+'\n'+ex.join('\n'):'')})}
process.exit(bad?1:0);
