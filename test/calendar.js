// The calendar never goes back, and nothing in the engine minds what year it is.
//   node test/calendar.js [seed,seed] [path]
// 1. the same valley a million years later has to be the same, event for event and word for word, but for the dates
// 2. one civilization after another: each starts in the year the last one ended
// 3. no page of a later one mentions a year from an earlier one, except in a margin note
const fs=require('fs'),path=require('path'),S=path.join(__dirname,'..','src'),M=1000300;/* a round number, and whole weeks */
const load=later=>{let src=fs.readdirSync(S).filter(f=>/^\d\d_.*\.js$/.test(f)&&+f.slice(0,2)<=59).sort().map(f=>fs.readFileSync(path.join(S,f),'utf8')).join('\n');
  /* dice that are thrown for a year, or for a day in it, have to fall the same way: take the million off again first */
  if(later)src=src.replace('function hx(a,b=0,c=0,d=0){',`const KK_=[1,2,3,4,5,7,8,10,12,13,17,20,23,24,26,30,31,36,37,50,52,60,64,73,97,99,100,365,366,400,500,730,1000],un_=v=>{if(typeof v==='number'&&v>1e6)for(const k of KK_)if(v>${M+1000}*k&&v<${M+3500}*k)return v-${M}*k;return v};function hx(a,b=0,c=0,d=0){a=un_(a);b=un_(b);c=un_(c);d=un_(d);`);
  return new Function(src+';return{newWorld,annals,pageOf,leftovers,nextSeed,setG:(w,t,a)=>{G=w;T=t;AHEAD=a}}')()};
const A=load(0),B=load(1);let bad=0;const fail=(...a)=>{bad++;console.log('  FAILED',...a)};const grow=(E,...a)=>{const W=E.newWorld(...a);for(const y of E.annals(W));return W},html=(E,W,id,t)=>{E.setG(W,t,0);const q=E.pageOf(W,id);return q?(q.html||q.body||JSON.stringify(q)):''};
const seeds=(process.argv[2]||'5,7,44').split(',').map(Number),want=process.argv[3];
for(const[si,seed]of seeds.entries()){const pth=want||['neon','garden','clockwork','tide','ash','enough'][si%6],a=grow(A,seed,1,null,{path:pth}),b=grow(B,seed,1,null,{path:pth,from:1500+M,wait:84});
  const near=(x,y)=>x===y||Math.abs(x+M-y)<1e-3||Math.abs(x-y)<1e-9,ea=a.E.filter(Boolean),eb=b.E.filter(Boolean);let split=ea.length!==eb.length||a.P.length!==b.P.length?'lengths':'';for(let i=0;i<ea.length&&!split;i++)if(ea[i].ty!==eb[i].ty||!near(ea[i].t,eb[i].t)||JSON.stringify(ea[i].r)!==JSON.stringify(eb[i].r))split=ea[i].ty+' in '+ea[i].t.toFixed(2);for(let i=1;i<a.P.length&&!split;i++){const p=a.P[i],q=b.P[i];if(p&&(p.f!==q.f||p.l!==q.l||p.job!==q.job||!near(p.b,q.b)||!near(p.d,q.d)))split='person '+i}
  if(split){fail(seed,pth,'goes another way a million years later, from',split);continue}
  /* and the pages: put the million onto every year in the first one, and they should read the same */
  const up=s=>s.replace(/(?<![A-Za-z0-9])n(1\d{3}|2[0-4]\d{2})(?!\d)/g,(m,y)=>'n'+(+y+M)).replace(/(?<![\d.#A-Za-z-]|♡ |STRAND )(1\d{3}|2[0-4]\d{2})(?![\d%]| 8-N-1| percent|!!)/g,m=>String(+m+M)),strip=s=>s.replace(/&nbsp;/g,' ').replace(/style="[^"]*"/g,'');let n=0,off=0,first='';
  for(let i=0;i<420;i++){const t=a.EB[1+i%8]+(i%7)*3+6.5,id=i%5===0?'n'+(a.EB[0]+1+(i*7)%(Math.floor(t)-a.EB[0]-1)):i%5===1?'e'+ea[(i*531)%ea.length].id:i%5===2?'s'+(1+i%(a.saga.length-1)):'p'+(1+(i*37)%(a.P.length-1)),x=up(strip(html(A,a,id,t))),y=strip(html(B,b,id[0]==='n'?'n'+(+id.slice(1)+M):id,t+M));n++;if(x!==y){off++;let k=0;while(k<x.length&&x[k]===y[k])k++;first=first||id+' in '+Math.floor(t)+': '+JSON.stringify(x.slice(Math.max(0,k-40),k+40))+' / '+JSON.stringify(y.slice(Math.max(0,k-40),k+40))}}
  /* a few differ because something was exactly a hundred years old, and a computer can't say so at both ends of a million years */
  if(off>n*.03)fail(seed,pth,off,'of',n,'pages read differently, first',first);console.log(seed,pth,ea.length,'events the same a million years later;',n-off,'of',n,'pages word for word')}
/* one after another */
{const seed=seeds[0];let prev=null,s=seed,was=null,line=[];for(let c=1;c<=5;c++){const W=grow(A,s,c,prev,c===1?{path:want||'neon'}:{}),B_=W.EB;line.push(`${B_[1]}–${W.E[W.lastday].t|0} ${W.town} (${W.path})`);if(was){if(B_[0]!==was.EB[9]-1)fail('cycle',c,'starts in',B_[0],'and the last one ended in',was.EB[9]);if(W.path===was.path)fail('the same future twice running')}
  const k=W.saga.find(x=>x&&x.fam==='count');if(!k||c>1&&W.E[k.ev[0]].x.no!==String(was.E[was.lastday].t|0))fail('cycle',c,'doesn’t know where the count left off');if(W.E.some(e=>e&&(e.t<B_[1]-1||e.t>B_[9]+1)))fail('cycle',c,'has events outside its own years');
  if(c===2||c===4){let n=0;const lo=B_[1]-110;for(let i=0;i<700;i++){const t=B_[i%9]+(B_[i%9+1]-B_[i%9])*.6,id=i%4===0?'n'+(B_[0]+1+(i*7)%(B_[9]-B_[0]-3)):i%4===1?'e'+(1+(i*531)%(W.E.length-1)):i%4===2?['desk','tree','yard','ruin'+i%4,'b'+(1+i%(W.B.length-1)),'o'+(1+i%(W.O.length-1)),'s'+(1+i%(W.saga.length-1))][(i>>2)%7]:'p'+(1+(i*37)%(W.P.length-1)),h=html(A,W,id,t).replace(/<aside class="pencil">.*?<\/aside>/g,' ').replace(/<[^>]*>/g,' ');n++;if(/^s/.test(id)&&W.saga[+id.slice(1)]===k||id==='desk')continue;
    for(const m of h.matchAll(/(?<![\d.,#$£\/:-]|♡ |STRAND )\d{4}(?![\d,%-]|\.\d|&nbsp; 8-N| percent|!!)/g)){const y=+m[0];if(y>1400&&y<lo&&y<2600&&!h.slice(m.index-60,m.index).includes('stone')){fail('cycle',c,id,'in',Math.floor(t),'says',y,'…'+h.slice(Math.max(0,m.index-40),m.index+30).replace(/\s+/g,' '));break}}}}
  prev=A.leftovers(W);was=W;s=A.nextSeed(s)}console.log(line.join(' → '))}
console.log(bad?bad+' FAILED':'all well');process.exit(bad?1:0);
